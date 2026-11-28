"""Natural Earth（パブリックドメイン）の都道府県データから、こども向けの日本地図 SVG パスを作る。

使い方:
  1. ne_10m_admin_1_states_provinces.geojson をダウンロード
     https://github.com/nvkelso/natural-earth-vector/tree/master/geojson
  2. python3 tools/build_japan_map.py <geojson のパス> > js/data/japan-map.js

こども向けにするための加工:
  - 東京都：小笠原・伊豆諸島は省き、本土だけ
  - 鹿児島県：奄美より南は省く（種子島・屋久島までは残す）
  - 沖縄県：沖縄本島とその周辺だけ。1.8倍にして九州の左下に「わく」付きで移動して表示
    （Natural Earth は奄美の島々を沖縄県に入れているので、それも省く）
"""
import json
import math
import sys

K = 60.0                      # 1度あたりの px
LAT0 = math.radians(36)       # 横方向の縮み（緯度36度基準）
LON_MIN, LAT_MAX = 128.0, 46.0
# 沖縄本島を 1.8 倍にして、九州のすぐ左下（この経度・緯度が中心）に移す。
# 九州・沖縄地方を拡大したときに大きく見えるよう、なるべく九州に近づけている
OKINAWA_CENTER = (127.97, 26.48)
OKINAWA_SCALE = 1.8
OKINAWA_TO = (128.85, 31.25)


def keep(code, lon, lat):
    if code == "13":
        return lat > 35.3
    if code == "46":
        return lat > 30.2
    if code == "47":
        return 26.0 < lat < 27.0 and 127.5 < lon < 128.4
    return True


def project(lon, lat, code):
    if code == "47":
        lon = OKINAWA_TO[0] + (lon - OKINAWA_CENTER[0]) * OKINAWA_SCALE
        lat = OKINAWA_TO[1] + (lat - OKINAWA_CENTER[1]) * OKINAWA_SCALE
    return ((lon - LON_MIN) * math.cos(LAT0) * K, (LAT_MAX - lat) * K)


def ring_to_path(ring, code):
    pts = []
    for lon, lat in ring:
        x, y = project(lon, lat, code)
        p = (round(x, 1), round(y, 1))
        if not pts or pts[-1] != p:
            pts.append(p)
    if len(pts) < 4:
        return ""
    return "M" + "L".join(f"{x:g},{y:g}" for x, y in pts) + "Z"


def main(path):
    data = json.load(open(path, encoding="utf-8"))
    paths = {}
    minx = miny = 1e9
    maxx = maxy = -1e9
    okinawa = [1e9, 1e9, -1e9, -1e9]
    for f in data["features"]:
        props = f["properties"]
        if props.get("adm0_a3") != "JPN":
            continue
        code = props["iso_3166_2"].split("-")[1]
        g = f["geometry"]
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        d = ""
        for poly in polys:
            outer = poly[0]
            clon = sum(p[0] for p in outer) / len(outer)
            clat = sum(p[1] for p in outer) / len(outer)
            if not keep(code, clon, clat):
                continue
            for ring in poly:
                d += ring_to_path(ring, code)
            for lon, lat in outer:
                x, y = project(lon, lat, code)
                minx, miny, maxx, maxy = min(minx, x), min(miny, y), max(maxx, x), max(maxy, y)
                if code == "47":
                    okinawa = [min(okinawa[0], x), min(okinawa[1], y), max(okinawa[2], x), max(okinawa[3], y)]
        paths[code] = d

    pad = 10
    view = [round(minx - pad), round(miny - pad), round(maxx - minx + pad * 2), round(maxy - miny + pad * 2)]
    ip = 8
    inset = [round(okinawa[0] - ip), round(okinawa[1] - ip), round(okinawa[2] - okinawa[0] + ip * 2), round(okinawa[3] - okinawa[1] + ip * 2)]

    out = sys.stdout
    out.write("// 自動生成ファイル（tools/build_japan_map.py）。手で編集しない。\n")
    out.write("// 地図データ: Made with Natural Earth（パブリックドメイン） https://www.naturalearthdata.com/\n")
    out.write(f"export const VIEWBOX = {json.dumps(view)};\n")
    out.write(f"/** 沖縄県を移動して表示している「わく」 [x, y, w, h] */\nexport const OKINAWA_INSET = {json.dumps(inset)};\n")
    out.write("export const PATHS = {\n")
    for code in sorted(paths):
        out.write(f'  "{code}": "{paths[code]}",\n')
    out.write("};\n")


if __name__ == "__main__":
    main(sys.argv[1])
