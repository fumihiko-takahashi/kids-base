"""Natural Earth（パブリックドメイン）から、印刷用の世界地図データを作る。

ゲームの地図（tools/build_world_map.py → js/data/world-map.js）とは別。壁に貼る地図なので、こまかい形で、学校の地図に近くする:
  - 日本から見た国境データ（admin_0_countries_jpn）を使う（北方領土は日本）
  - 南樺太と、千島列島の ウルップ島より北は、日本の学校の地図と同じく どこの国の色も ぬらない（WHITE）
  - 太平洋が まん中。左はしは 西経26度。グリーンランドは 右に 1つに まとめて かく
  - 図法は パターソン図法（ミラー図法に にた 円筒図法で、北極の 近くが のびすぎない）
  - 南極は 省く。フランスは ヨーロッパの 本土と コルシカだけ（フランス領ギアナなどは「ほかの国」にする）
  - 小さな島は 省く（MIN_AREA。太平洋の まん中の 島は、国の 四角を 置くので 大きめの ものも 省く）

使い方（shapely 2.1 以上が いる: pip install shapely）:
  1. https://github.com/nvkelso/natural-earth-vector/tree/master/geojson から
     ne_10m_admin_0_countries_jpn.geojson・ne_10m_lakes.geojson をダウンロード
  2. python3 tools/build_print_world.py <admin_0_countries_jpn のパス> <lakes のパス> > print/world-data.js

座標は 1度 = 10（よこ）。経度・緯度から 座標への 式は print/world-sheets.js の lonlat と 同じ。
"""
import json
import math
import sys

import shapely
from shapely.geometry import box, shape
from shapely.ops import polylabel, unary_union

GAME = (
    "JPN KOR CHN IND THA IDN GBR FRA DEU ITA ESP NLD RUS "
    "EGY KEN ZAF USA CAN MEX BRA ARG PER AUS NZL"
).split()
CUT = -26.0          # この経度より西は右側（+360）へ
K = 10.0             # 1度あたりの座標（よこ）
SIMPLIFY = 0.1       # 線を かんたんに する ていど（度。shapely の coverage_simplify）
MIN_AREA = {True: 0.012, False: 0.03}   # のこす島の大きさ（度²）。ゲームの国 / ほかの国
PACIFIC = box(166, -30, 260, 17)        # 太平洋の まん中（ここの 島は 0.3度² より 大きい ものだけ）
SKIP = {"ATA", "ATF", "HMD", "SGS"}     # 南極と、その まわりの 島
LAKES = {
    "Lake Superior", "Lake Michigan", "Lake Huron", "Lake Erie", "Lake Ontario", "Great Bear Lake", "Great Slave Lake",
    "Lake Winnipeg", "Lake Baikal", "Lake Victoria", "Lake Tanganyika", "Lake Malawi", "Lake Ladoga", "Lago Titicaca",
}
CONTINENT = {"Asia": "asia", "Europe": "europe", "Africa": "africa", "North America": "namerica", "South America": "samerica", "Oceania": "oceania"}
SEVEN_SEAS = {"MUS": "africa", "SYC": "africa", "SHN": "africa", "MDV": "asia", "IOT": "asia"}
# 南樺太（北緯50度より南）と、ウルップ島より北の千島列島
KARAFUTO = box(141.5, 45.5, 145.5, 50.0)
CHISHIMA = box(148.9, 45.5, 156.7, 51.2)


def patterson(lat):
    r = math.radians(lat)
    r2 = r * r
    r4 = r2 * r2
    return r * (1.0148 + r4 * (0.23185 + r2 * (-0.14499 + r2 * 0.02406)))


def project(geom):
    return shapely.transform(geom, lambda x, y: ([(v - CUT) * K for v in x], [-math.degrees(patterson(v)) * K for v in y]), interleaved=False)


def polys_of(g):
    if g.is_empty:
        return []
    return [p for p in getattr(g, "geoms", [g]) if p.geom_type == "Polygon"]


def pacific(poly):
    """右側（+360）へ うつす"""
    return shapely.transform(poly, lambda x, y: (x + 360, y), interleaved=False) if poly.centroid.x < CUT else poly


def area_deg(poly):
    """大きさ（度²。緯度で よこを 縮めて かぞえる）"""
    return poly.area * math.cos(math.radians(poly.centroid.y))


def to_d(geom, nd=1):
    d = ""
    for p in polys_of(geom):
        for ring in [p.exterior, *p.interiors]:
            pts = []
            for x, y in ring.coords[:-1]:
                q = (round(x, nd), round(y, nd))
                if not pts or pts[-1] != q:
                    pts.append(q)
            if len(pts) >= 3:
                d += "M" + "L".join(f"{x:g},{y:g}" for x, y in pts) + "Z"
    return d


def main(admin0, lakes_path):
    keys, geoms = [], []          # key: ゲームの国の code / "other:大陸" / "white"
    for f in json.load(open(admin0, encoding="utf-8"))["features"]:
        p = f["properties"]
        code = p["ADM0_A3"]
        if code in SKIP:
            continue
        cont = CONTINENT.get(p["CONTINENT"]) or SEVEN_SEAS.get(code)
        if not cont:
            print(f"大陸が わからない: {code}（省く）", file=sys.stderr)
            continue
        by = {}
        for poly in polys_of(shapely.make_valid(shape(f["geometry"]))):
            key = code if code in GAME else f"other:{cont}"
            c = poly.centroid
            if code == "FRA" and not (-6 < c.x < 10 and 41 < c.y < 52):
                key = "other:" + ("samerica" if c.y > 0 and c.x > -56 and c.x < -50 else "namerica" if c.x < 0 else "africa")
            if code == "NLD" and c.x < 0:
                key = "other:namerica"
            q = pacific(poly)
            if code == "RUS" and CHISHIMA.contains(c):
                key = "white"
            elif code == "RUS" and q.intersects(KARAFUTO) and c.x > 141.5 and c.y < 54 and c.x < 145.5:
                by.setdefault("white", []).extend(polys_of(q.intersection(KARAFUTO)))
                q = q.difference(KARAFUTO)
            by.setdefault(key, []).extend(polys_of(q))
        for key, ps in by.items():
            u = unary_union(ps)   # 経度180度の つぎ目を けす
            keep = [q for q in polys_of(u) if area_deg(q) >= (0.3 if PACIFIC.contains(q.centroid) and key != "USA" else MIN_AREA[key in GAME or key == "white"])]
            if keep:
                keys.append(key)
                geoms.append(shapely.MultiPolygon(keep))

    # どこの 国にも 入って いない 小さな すきま（国境が 決まって いない ところ。アビエイなど）は「ほかの 国」の 色で うめる
    for poly in polys_of(shapely.union_all(geoms, grid_size=1e-6)):
        for ring in poly.interiors:
            gap = shapely.Polygon(ring)
            x, y = gap.centroid.x, gap.centroid.y
            if 0.003 < gap.area < 5:
                keys.append("other:" + ("samerica" if x > 270 else "asia" if y > 30 else "africa"))
                geoms.append(shapely.MultiPolygon([gap]))

    simple = shapely.coverage_simplify(geoms, SIMPLIFY)
    parts, others, white = {}, {}, []
    for key, g in zip(keys, simple):
        g = project(g)
        if key == "white":
            white.append(g)
        elif key.startswith("other:"):
            others.setdefault(key[6:], []).append(g)
        else:
            parts[key] = g
    missing = [c for c in GAME if c not in parts]
    if missing:
        raise SystemExit(f"missing: {missing}")

    lakes = []
    for f in json.load(open(lakes_path, encoding="utf-8"))["features"]:
        if f["properties"].get("name") in LAKES:
            lakes.append(project(shapely.simplify(shapely.union_all([pacific(q) for q in polys_of(shapely.make_valid(shape(f["geometry"])))]), SIMPLIFY)))

    out = sys.stdout
    out.write("// 自動生成ファイル（tools/build_print_world.py）。手で編集しない。\n")
    out.write("// 地図データ: Made with Natural Earth（パブリックドメイン） https://www.naturalearthdata.com/\n")
    out.write("// 印刷用の 世界地図（太平洋が まん中。1度 = 10）。\n")
    out.write("// PARTS[国の code].main = { d, box: [x0, y0, x1, y1], label: [x, y, ふちまでの きょり] }\n")
    out.write("export const PARTS = {\n")
    for code in GAME:
        g = parts[code]
        # 名前の 場所：いちばん 大きい 陸の 中で、ふちから いちばん 遠い 点（湖の 上は さける）
        big = max(polys_of(g), key=lambda q: q.area)
        for l in lakes:
            big = max(polys_of(big.difference(l)), key=lambda q: q.area)
        c = polylabel(big, 0.5)
        lp = [round(c.x, 1), round(c.y, 1), round(big.exterior.distance(c), 1)]
        out.write(f'  "{code}": {{ main: {{ box: {json.dumps([round(v, 1) for v in g.bounds])}, label: {json.dumps(lp)}, d: "{to_d(g)}" }} }},\n')
    out.write("};\n")
    out.write("/** ほかの 国（国ごとの 形。大陸べつ） */\n")
    out.write("export const OTHERS = {\n")
    for k in ("asia", "europe", "africa", "namerica", "samerica", "oceania"):
        out.write(f'  {k}: [{", ".join(json.dumps(d) for d in (to_d(g) for g in others[k]) if d)}],\n')
    out.write("};\n")
    out.write("/** どこの 国の 色も ぬらない ところ（南樺太・千島列島の 北） */\n")
    out.write(f'export const WHITE = "{"".join(to_d(g) for g in white)}";\n')
    out.write("/** 大きな 湖 */\n")
    out.write(f'export const LAKES = "{"".join(to_d(g) for g in lakes)}";\n')


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
