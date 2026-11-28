"""Natural Earth（パブリックドメイン）の国データから、こども向けの世界地図 SVG パスを作る。

使い方:
  1. ne_110m_admin_0_countries.geojson をダウンロード
     https://github.com/nvkelso/natural-earth-vector/tree/master/geojson
  2. python3 tools/build_world_map.py <geojson のパス> > js/data/world-map.js

加工:
  - 日本の世界地図と同じく、太平洋が真ん中（日本が中央付近）になるようにする。
    （経度 -25° より西の島・大陸は +360° して右側に置く）
  - 投影はミラー図法（高緯度が大きくなりすぎない円筒図法）
  - 南極は省く
  - ゲームで使う国（js/data/countries.js と同じコード）は国ごとのパス、それ以外はまとめて背景のパス
  - フランスはヨーロッパの本土とコルシカだけ（南アメリカのフランス領ギアナは省く）
"""
import json
import math
import sys

GAME_COUNTRIES = (
    "JPN KOR CHN IND THA IDN GBR FRA DEU ITA ESP NLD RUS "
    "EGY KEN ZAF USA CAN MEX BRA ARG PER AUS NZL"
).split()

CUT = -25.0          # この経度より西は右側（+360）へ
K = 2.4              # 1度あたりの px（横）


def miller(lat):
    r = math.radians(lat)
    return 1.25 * math.log(math.tan(math.pi / 4 + 0.4 * r))


def project(lon, lat, shift):
    x = (lon + shift - CUT) * K
    y = -miller(lat) * K * 180 / math.pi
    return x, y


def keep(code, outer):
    if code == "FRA":
        return sum(p[0] for p in outer) / len(outer) > -20
    return True


def main(path):
    data = json.load(open(path, encoding="utf-8"))
    paths, backdrop = {}, []
    xs, ys = [], []
    for f in data["features"]:
        props = f["properties"]
        code = props["ADM0_A3"]
        if code == "ATA":
            continue
        g = f["geometry"]
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        d = ""
        for poly in polys:
            outer = poly[0]
            if not keep(code, outer):
                continue
            mean_lon = sum(p[0] for p in outer) / len(outer)
            shift = 360 if mean_lon < CUT else 0
            for ring in poly:
                pts = []
                for lon, lat in ring:
                    x, y = project(lon, lat, shift)
                    xs.append(x); ys.append(y)
                    p = (round(x, 1), round(y, 1))
                    if not pts or pts[-1] != p:
                        pts.append(p)
                if len(pts) >= 4:
                    d += "M" + "L".join(f"{x:g},{y:g}" for x, y in pts) + "Z"
        if code in GAME_COUNTRIES:
            paths[code] = d
        else:
            backdrop.append(d)

    missing = [c for c in GAME_COUNTRIES if c not in paths]
    if missing:
        raise SystemExit(f"missing: {missing}")
    pad = 6
    view = [round(min(xs) - pad), round(min(ys) - pad), round(max(xs) - min(xs) + pad * 2), round(max(ys) - min(ys) + pad * 2)]
    out = sys.stdout
    out.write("// 自動生成ファイル（tools/build_world_map.py）。手で編集しない。\n")
    out.write("// 地図データ: Made with Natural Earth（パブリックドメイン） https://www.naturalearthdata.com/\n")
    out.write(f"export const VIEWBOX = {json.dumps(view)};\n")
    out.write("/** ゲームで つかわない くにを まとめた はいけい */\n")
    out.write(f'export const BACKDROP = "{"".join(backdrop)}";\n')
    out.write("export const PATHS = {\n")
    for code in GAME_COUNTRIES:
        out.write(f'  "{code}": "{paths[code]}",\n')
    out.write("};\n")


if __name__ == "__main__":
    main(sys.argv[1])
