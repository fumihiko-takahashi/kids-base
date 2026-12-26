"""Natural Earth（パブリックドメイン）から、印刷用の日本地図データを作る。

ゲームの地図（tools/build_japan_map.py → js/data/japan-map.js）とは別。
家に貼る地図は「本当の日本の形」と受け取られやすいので、学校の地図に近い形にする:
  - 北方領土（択捉島・国後島・色丹島・歯舞群島）は北海道に入れる
    （Natural Earth の州データではロシアのサハリン州なので、そこから取り出す）
  - 竹島は島根県に入れる（州データに無いので、日本から見た国境データ admin_0_countries_jpn から取る）
  - 尖閣諸島は沖縄県（州データに入っている）
  - 伊豆諸島・小笠原諸島・奄美・先島諸島も省かない
  - まわりの国の陸地は、灰色の背景として入れる（日本から見た国境データ）
  - 琵琶湖を入れる（湖のデータ。日本の湖は、ほかには入っていない）

使い方:
  1. https://github.com/nvkelso/natural-earth-vector/tree/master/geojson から
     ne_10m_admin_1_states_provinces.geojson・ne_10m_admin_0_countries_jpn.geojson・ne_10m_lakes.geojson をダウンロード
  2. python3 tools/build_print_map.py <admin_1 のパス> <admin_0_countries_jpn のパス> <lakes のパス> > print/map-data.js

座標はゲームの地図と同じ投影（1度=60px、緯度36度で横を縮める）。沖縄を動かしたりはしない。
地図の「わく」（どこを切り出して並べるか）は印刷ページ（print/）が決める。
"""
import json
import math
import sys

K = 60.0
LAT0 = math.radians(36)
LON_MIN, LAT_MAX = 122.0, 46.5


def project(lon, lat):
    return ((lon - LON_MIN) * math.cos(LAT0) * K, (LAT_MAX - lat) * K)


def polys_of(geom):
    return geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]


def centroid(ring):
    return (sum(p[0] for p in ring) / len(ring), sum(p[1] for p in ring) / len(ring))


def in_box(lon, lat, box):
    return box[0] < lon < box[1] and box[2] < lat < box[3]


HOPPO = (145.3, 148.9, 43.2, 45.6)       # 北方領土（ウルップ島より南）
TAKESHIMA = (131.7, 132.0, 37.1, 37.4)
SENKAKU = (123.3, 124.7, 25.6, 26.1)
LAKES = {"Biwa Ko": ("biwa", "25")}       # 湖の名前 → (キー, 県)
OGASAWARA_LON_MAX = 150                  # 南鳥島（東の はし）は遠すぎるので入れない


def part_of(code, lon, lat):
    """その島が どの「わく」に入るか。main（本土の地図）/ izu / ogasawara / nansei（南西諸島）"""
    if code == "13":
        if lat > 35.3:
            return "main"
        if lat > 30:
            return "izu"
        return "ogasawara" if lon < OGASAWARA_LON_MAX else None
    if code == "46":
        return "main" if lat > 30.2 else "nansei"
    if code == "47":
        return "nansei"
    return "main"


def fix_code(code, lon, lat):
    """Natural Earth は奄美群島（奄美大島・喜界島・徳之島・沖永良部島・与論島 など）を沖縄県に入れているので、鹿児島県に直す。
    伊平屋島（東経127.97度）・硫黄鳥島（128.23度）は沖縄県のまま"""
    return "46" if code == "47" and lat > 27.0 and lon > 128.3 else code


def ring_pts(ring, tol=0.35):
    """投影して、近すぎる点を間引く"""
    pts = []
    for lon, lat in ring:
        x, y = project(lon, lat)
        if pts and abs(pts[-1][0] - x) < tol and abs(pts[-1][1] - y) < tol:
            continue
        pts.append((x, y))
    return pts


def to_d(rings):
    d = ""
    for pts in rings:
        if len(pts) < 3:
            continue
        d += "M" + "L".join(f"{round(x, 1):g},{round(y, 1):g}" for x, y in pts) + "Z"
    return d


def clip(pts, box):
    """長方形でポリゴンを切る（Sutherland–Hodgman）。box = (x0, y0, x1, y1)"""
    x0, y0, x1, y1 = box
    edges = [
        (lambda p: p[0] >= x0, lambda a, b: (x0, a[1] + (b[1] - a[1]) * (x0 - a[0]) / (b[0] - a[0]))),
        (lambda p: p[0] <= x1, lambda a, b: (x1, a[1] + (b[1] - a[1]) * (x1 - a[0]) / (b[0] - a[0]))),
        (lambda p: p[1] >= y0, lambda a, b: (a[0] + (b[0] - a[0]) * (y0 - a[1]) / (b[1] - a[1]), y0)),
        (lambda p: p[1] <= y1, lambda a, b: (a[0] + (b[0] - a[0]) * (y1 - a[1]) / (b[1] - a[1]), y1)),
    ]
    out = pts
    for inside, cut in edges:
        src, out = out, []
        if not src:
            break
        prev = src[-1]
        for cur in src:
            if inside(cur):
                if not inside(prev):
                    out.append(cut(prev, cur))
                out.append(cur)
            elif inside(prev):
                out.append(cut(prev, cur))
            prev = cur
    return out


def bbox(rings):
    xs = [x for r in rings for x, _ in r]
    ys = [y for r in rings for _, y in r]
    return [round(min(xs), 1), round(min(ys), 1), round(max(xs), 1), round(max(ys), 1)]


def seg_dist(px, py, a, b):
    ax, ay = a
    bx, by = b
    dx, dy = bx - ax, by - ay
    t = 0 if dx == dy == 0 else max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - ax - t * dx, py - ay - t * dy)


def inside_poly(px, py, rings):
    c = False
    for r in rings:
        n = len(r)
        for i in range(n):
            (ax, ay), (bx, by) = r[i], r[i - 1]
            if (ay > py) != (by > py) and px < (bx - ax) * (py - ay) / (by - ay) + ax:
                c = not c
    return c


def label_point(rings):
    """名前を置く点：形の中で、ふちから いちばん遠い点（あらい格子 → こまかい格子）"""
    x0, y0, x1, y1 = bbox(rings)
    best, bd = ((x0 + x1) / 2, (y0 + y1) / 2), -1
    segs = [(r[i - 1], r[i]) for r in rings for i in range(len(r))]

    def score(x, y):
        if not inside_poly(x, y, rings):
            return -1
        return min(seg_dist(x, y, a, b) for a, b in segs)

    step = max(x1 - x0, y1 - y0) / 30
    for i in range(31):
        for j in range(31):
            x, y = x0 + i * step, y0 + j * step
            s = score(x, y)
            if s > bd:
                best, bd = (x, y), s
    for _ in range(3):
        step /= 5
        cx, cy = best
        for i in range(-5, 6):
            for j in range(-5, 6):
                x, y = cx + i * step, cy + j * step
                s = score(x, y)
                if s > bd:
                    best, bd = (x, y), s
    return [round(best[0], 1), round(best[1], 1), round(bd, 1)]


def main(admin1, admin0, lakes_path):
    a1 = json.load(open(admin1, encoding="utf-8"))
    a0 = json.load(open(admin0, encoding="utf-8"))

    parts = {}   # code -> part -> [rings]
    marks = {}   # 小さくて見えにくい島（名前と まるで示す）

    def add(code, part, poly, mark=None):
        rings = [ring_pts(r, 0.01 if mark else 0.35) for r in poly]
        rings = [r for r in rings if len(r) >= 3]
        if not rings:
            return
        parts.setdefault(code, {}).setdefault(part, []).extend(rings)
        if mark:
            m = marks.setdefault(mark, {"code": code, "part": part, "rings": []})
            m["rings"].extend(rings)

    for f in a1["features"]:
        p = f["properties"]
        if p.get("adm0_a3") == "JPN":
            code = p["iso_3166_2"].split("-")[1]
            for poly in polys_of(f["geometry"]):
                lon, lat = centroid(poly[0])
                c = fix_code(code, lon, lat)
                part = part_of(c, lon, lat)
                if part:
                    add(c, part, poly, "senkaku" if c == "47" and in_box(lon, lat, SENKAKU) else None)
        elif p.get("iso_3166_2") == "RU-SAK":
            for poly in polys_of(f["geometry"]):
                lon, lat = centroid(poly[0])
                if in_box(lon, lat, HOPPO):
                    add("01", "main", poly, "hoppo")

    neighbors = []
    for f in a0["features"]:
        p = f["properties"]
        a3 = p["ADM0_A3"]
        for poly in polys_of(f["geometry"]):
            lon, lat = centroid(poly[0])
            if a3 == "JPN":
                if in_box(lon, lat, TAKESHIMA):
                    add("32", "main", poly, "takeshima")
                continue
            neighbors.append(poly[0])

    # まわりの国（灰色）。日本のまわりだけ切り出す
    view = project(118.0, 48.0) + project(152.0, 23.0)
    nb_rings = []
    for ring in neighbors:
        lons = [q[0] for q in ring]
        lats = [q[1] for q in ring]
        if max(lons) < 118 or min(lons) > 152 or max(lats) < 23 or min(lats) > 48:
            continue
        pts = clip(ring_pts(ring, 0.6), view)
        if len(pts) >= 3:
            nb_rings.append(pts)

    lakes = {}   # キー -> (県, [rings])
    for f in json.load(open(lakes_path, encoding="utf-8"))["features"]:
        if f["properties"].get("name") in LAKES:
            key, code = LAKES[f["properties"]["name"]]
            lakes[key] = (code, [ring_pts(r, 0.2) for poly in polys_of(f["geometry"]) for r in poly])

    out = sys.stdout
    out.write("// 自動生成ファイル（tools/build_print_map.py）。手で編集しない。\n")
    out.write("// 地図データ: Made with Natural Earth（パブリックドメイン） https://www.naturalearthdata.com/\n")
    out.write("// 印刷用（学校の地図に近い形：北方領土・竹島・尖閣諸島・伊豆諸島・小笠原諸島・南西諸島を入れる）。\n")
    out.write("// PARTS[code][part] = { d, box: [x0, y0, x1, y1], label: [x, y, ふちまでの きょり] }\n")
    out.write("//   part: main（本土の地図）/ izu（伊豆諸島）/ ogasawara（小笠原諸島）/ nansei（奄美・沖縄・先島・尖閣）\n")
    out.write("export const PARTS = {\n")
    for code in sorted(parts):
        out.write(f'  "{code}": {{\n')
        for part, rings in parts[code].items():
            main_rings = rings
            if part == "main" and code in ("01", "32"):
                # 名前の位置は 本島で きめる（北方領土・竹島に ひっぱられない ように）
                main_rings = [max(rings, key=lambda r: len(r))]
            # 湖の 上にも 名前を 置かない（湖は 穴として 入れる）
            holes = [r for c, rs in lakes.values() if c == code and part == "main" for r in rs]
            lp = label_point([max(main_rings, key=lambda r: len(r))] + holes)
            out.write(f'    {part}: {{ box: {json.dumps(bbox(rings))}, label: {json.dumps(lp)}, d: "{to_d(rings)}" }},\n')
        out.write("  },\n")
    out.write("};\n")
    out.write("/** 小さくて見えにくい島：まるで かこんで 名前を 書く。box は その島の はんい */\n")
    out.write("export const MARKS = {\n")
    for k, m in marks.items():
        out.write(f'  {k}: {{ code: "{m["code"]}", part: "{m["part"]}", box: {json.dumps(bbox(m["rings"]))} }},\n')
    out.write("};\n")
    out.write("/** 湖（県の 上に 水色で かく） */\n")
    out.write("export const LAKES = {\n")
    for k, (code, rings) in lakes.items():
        out.write(f'  {k}: {{ code: "{code}", box: {json.dumps(bbox(rings))}, d: "{to_d(rings)}" }},\n')
    out.write("};\n")
    out.write("/** まわりの国の陸地（灰色の背景） */\n")
    out.write(f'export const NEIGHBORS = "{to_d(nb_rings)}";\n')


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3])
