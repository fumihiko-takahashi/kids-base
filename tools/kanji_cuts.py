#!/usr/bin/env python3
"""漢字の「なかまの しるし」（js/data/kanji.js の SIGNS）で 色を つける ところの 境目を 計算する。

画面と おなじ フォント（M PLUS Rounded 1c Medium。Google Fonts）の ttf を わたすと、字ごとに
「しるし」と「のこり」の あいだを 通る 線（40だんの 場所。0〜100）を js/data/kanji-cuts.js に 書く。
使い方: python3 tools/kanji_cuts.py MPLUSRounded1c-Medium.ttf   （pillow・numpy が いる）
しるしの ある がわ（SIGNS の side）と だいたいの はば（cut）を 見て、つながった かたまりごとに どちらかを きめる。
しるしと のこりが くっついて いる 字は、LINE に 境目の 線を 書く。
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
N, SZ, G = 40, 1440, 480  # だんの 数・かく 大きさ・調べる ます目
# しるしと のこりが くっついて いる（か、とても 近い）字の 境目：拡大した 字を 見て きめた 点。左上が 0、右下が 100。
# 左・右の しるしは [(上からの 高さ, 左からの 場所)]、上の しるしは [(左からの 場所, 上からの 高さ)]
LINE = {
    "桜": [(0, 34), (15, 35.5), (20, 37.5), (27, 39), (33, 41), (39, 38), (45, 36.5), (49, 36.6), (53, 38), (58, 39.2), (62, 40), (66, 37), (75, 36), (85, 32.5), (100, 32)],
    "桃": [(0, 31), (16, 31.5), (20, 31), (23, 32.5), (25, 34.5), (30, 36), (35, 38), (45, 38), (52, 37), (57, 35.5), (59, 33), (62, 30), (65, 29.3), (75, 31), (90, 30), (100, 30)],
    "柿": [(0, 36), (16, 35.5), (22, 35.8), (24, 37.5), (26, 39.6), (33, 39.6), (36, 38), (40, 38.6), (63, 38.8), (70, 37), (100, 36)],
    "梅": [(0, 38), (15, 40), (22, 38.5), (27, 35.5), (30, 34.5), (33, 32.6), (36, 31), (40, 33), (45, 36), (52, 36.4), (60, 36.8), (64, 36), (70, 34), (80, 32), (100, 31)],
    "蝶": [(0, 34), (13, 34), (17, 35.6), (19, 36), (21, 37), (23, 39), (25, 40.3), (57, 40.6), (62, 39), (66, 39.2), (70, 40), (76, 41.4), (81, 42), (84, 42.6), (86, 41.8), (90, 40), (100, 39.6)],
    "蜂": [(0, 39), (55, 39), (62, 40), (70, 41.2), (78, 42), (80, 42.2), (88, 43), (100, 43)],
    "蝉": [(0, 40.5), (66, 40.5), (72, 40.8), (77, 41.4), (81, 42.2), (83, 44), (92, 44.5), (100, 44)],
    "猿": [(0, 38), (8, 37.2), (11, 36.4), (13, 35.4), (16, 35), (20, 33), (24, 28.5), (30, 28.5), (36, 31), (40, 33), (60, 33), (66, 32), (69, 30.6), (80, 30.6), (88, 31.4), (91, 30.5), (100, 30)],
    "狸": [(0, 38), (8, 37.2), (11, 36.3), (14, 35.6), (20, 34), (60, 33.5), (80, 33), (84, 31), (92, 30.8), (100, 31)],
    "鯛": [(0, 40), (66, 40.5), (71, 40.3), (78, 40.4), (84, 40.8), (90, 40.6), (100, 40)],
    "鮪": [(0, 39), (14, 39.5), (19, 41), (24, 42), (32, 43), (63, 43.5), (70, 45.5), (88, 47.5), (100, 47.5)],
    "鯉": [(0, 44.8), (72, 45), (80, 45.9), (84, 46.4), (87, 46.2), (90, 45.2), (100, 45)],
    "鮫": [(0, 39), (14, 39.6), (20, 40.6), (24, 41.6), (30, 42.8), (45, 42.7), (66, 43), (78, 43.2), (82, 44), (85, 44.6), (88, 43), (91, 42.2), (100, 42)],
    "鶏": [(0, 47), (68, 46.5), (72, 44), (76, 41.8), (82, 40), (86, 38.8), (92, 38), (100, 38)],
    "鳩": [(0, 43.6), (68, 43.6), (72, 41.6), (76, 40.6), (77.5, 38.5), (82, 36), (90, 34.5), (100, 34)],
    "鶴": [(0, 48.6), (70, 48), (73, 47), (75, 46.3), (79, 44.9), (82, 44.2), (86, 43), (90, 41.9), (100, 41)],
    "鴎": [(0, 45.2), (66, 45.3), (70, 44.6), (72.5, 41), (74, 39.8), (79, 39.2), (84, 38.2), (88, 37), (92, 36.6), (100, 36)],
    "霧": [(0, 46.5), (45, 46.4), (54, 46), (57, 46.2), (60, 45.2), (64, 44.7), (67, 45.8), (80, 46.8), (100, 46.8)],
    "葉": [(0, 23), (27, 24.4), (29, 25.9), (38, 25.9), (40, 24.4), (60, 24.3), (63, 25.7), (71, 25.7), (73.5, 24.6), (76, 24.4), (100, 24)],
}
js = "import('%s').then(m=>console.log(JSON.stringify(m.SIGNS.map(s=>({side:s.side,cut:s.cut,ks:s.members.map(x=>x.k)})))))" % (ROOT / "js/data/kanji.js").as_uri()
signs = json.loads(subprocess.run(["node", "--input-type=module", "-e", js], capture_output=True, text=True, check=True).stdout)
font = ImageFont.truetype(sys.argv[1], SZ)
asc, desc = font.getmetrics()
top = (SZ - (asc + desc)) / 2  # CSS の line-height: 1 と おなじ 置き方


def blobs(a):
    """つながった かたまりごとの 番号（となり 8方向）"""
    lab = np.zeros(a.shape, int); n = 0
    for y, x in zip(*np.nonzero(a)):
        if lab[y, x]: continue
        n += 1; st = [(y, x)]; lab[y, x] = n
        while st:
            cy, cx = st.pop()
            for ny in range(max(0, cy - 1), min(a.shape[0], cy + 2)):
                for nx in range(max(0, cx - 1), min(a.shape[1], cx + 2)):
                    if a[ny, nx] and not lab[ny, nx]: lab[ny, nx] = n; st.append((ny, nx))
    return lab, n


out, warn = {}, []
for s in signs:
    for k in s["ks"]:
        if k in LINE:
            xs, ys = zip(*LINE[k])
            row = [float(np.interp((b + 0.5) * 100 / N, xs, ys)) for b in range(N)]
            out[k] = [round(100 - v if s["side"] == "R" else v, 1) for v in row]
            continue
        im = Image.new("L", (SZ, SZ)); ImageDraw.Draw(im).text((0, top), k, font=font, fill=255)
        a = np.array(im.resize((G, G), Image.BOX)) > 160
        if s["side"] == "T": a = a.T          # 上 → 左に そろえる
        if s["side"] == "R": a = a[:, ::-1]   # 右 → 左に そろえる
        lab, n = blobs(a); lim = s["cut"] * G / 100
        sign = np.zeros(a.shape, bool)
        for i in range(1, n + 1):
            m = lab == i; xs = np.nonzero(m)[1]
            if xs.min() < lim * 0.6 and xs.max() > lim * 1.35: warn.append(f"{k}（くっついて いる → LINE に 書く）")
            elif xs.mean() < lim: sign |= m
        rest = a & ~sign; row, bad = [], 0
        for b in range(N):
            sl = slice(b * G // N, (b + 1) * G // N)
            sx, rx = np.nonzero(sign[sl])[1], np.nonzero(rest[sl])[1]
            lo, hi = (sx.max() if len(sx) else None), (rx.min() if len(rx) else None)
            if lo is None and hi is None: v = lim
            elif lo is None: v = min(lim, hi - 3)
            elif hi is None: v = max(lim, lo + 4)
            else: v = (lo + hi) / 2 + 0.5; bad = max(bad, lo - hi)
            row.append(round(v * 100 / G, 1))
        out[k] = row
        if bad > 0 or not sign.any(): warn.append(f"{k}（かさなり {bad * 100 / G:.1f}）")
(ROOT / "js/data/kanji-cuts.js").write_text(
    f"// tools/kanji_cuts.py が 作る（手で 直さない）。漢字の「しるし」と「のこり」の 境目（はしから {N}だんの 場所。0〜100）\nexport const CUTS = {{\n"
    + "".join(f"  {k}: [{', '.join(f'{v:g}' for v in r)}],\n" for k, r in out.items()) + "};\n", encoding="utf-8")
print(len(out), "字", "／ 見て たしかめる:", " ".join(warn) or "なし")
