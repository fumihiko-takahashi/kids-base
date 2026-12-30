#!/usr/bin/env python3
"""漢字の「なかまの しるし」（js/data/kanji.js の SIGNS）で 色を つける ところの 境目を 計算する。

画面と おなじ フォント（M PLUS Rounded 1c Medium。Google Fonts）の ttf を わたすと、字ごとに
「しるし」と「のこり」の あいだを 通る 線（12だんの 場所。0〜100）を js/data/kanji-cuts.js に 書く。
使い方: python3 tools/kanji_cuts.py MPLUSRounded1c-Medium.ttf   （pillow・numpy が いる）
しるしの ある がわ（SIGNS の side）と だいたいの はば（cut）を 見て、つながった かたまりごとに どちらかを きめる。
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
N, SZ, G = 12, 1440, 480  # だんの 数・かく 大きさ・調べる ます目
# しるしの 点や はらいの 先が となりに くっついて いて 計算では わけられない ところ：目で 見て きめた 場所 {だん: 場所}
FIX = {"鯛": {8: 38.5, 9: 39.5, 10: 41, 11: 42}, "鯉": {8: 41, 9: 43, 10: 44, 11: 44.5}, "鳩": {9: 60.5, 10: 64, 11: 66},
       "鶴": {9: 55, 10: 57, 11: 58}, "鴎": {9: 59, 10: 61, 11: 62}, "狸": {0: 38.5, 1: 35.5}, "猿": {0: 38.5, 1: 37}}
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
        im = Image.new("L", (SZ, SZ)); ImageDraw.Draw(im).text((0, top), k, font=font, fill=255)
        a = np.array(im.resize((G, G), Image.BOX)) > 235  # 高め：となりの かたまりと くっつかない ように
        if s["side"] == "T": a = a.T          # 上 → 左に そろえる
        if s["side"] == "R": a = a[:, ::-1]   # 右 → 左に そろえる
        lab, n = blobs(a); lim = s["cut"] * G / 100
        sign = np.zeros(a.shape, bool)
        for i in range(1, n + 1):
            m = lab == i; xs = np.nonzero(m)[1]
            if xs.min() < lim * 0.5 and xs.max() > lim * 1.3:  # しるしと のこりが くっついて いる：いちばん 細い たてで わける
                r = range(int(lim * 0.8), int(lim * 1.1)); c = min(r, key=lambda x: m[:, x].sum())
                sign |= m & (np.arange(a.shape[1]) < c)
            elif xs.mean() < lim and xs.max() < lim * 1.3: sign |= m
        rest = a & ~sign; row, bad = [], 0
        for b in range(N):
            sl = slice(b * G // N, (b + 1) * G // N)
            sx, rx = np.nonzero(sign[sl])[1], np.nonzero(rest[sl])[1]
            lo, hi = (sx.max() if len(sx) else None), (rx.min() if len(rx) else None)
            if lo is None and hi is None: v = lim
            elif lo is None: v = min(lim, hi - 6)
            elif hi is None: v = max(lim, lo + 6)
            else: v = (lo + hi) / 2 + 0.5; bad = max(bad, lo - hi)
            row.append(round(v * 100 / G, 1))
        for b, v in FIX.get(k, {}).items(): row[b] = v
        out[k] = row
        if k in FIX: continue
        if bad > G / 60 or not sign.any(): warn.append(f"{k}（かさなり {bad * 100 / G:.1f}）")
(ROOT / "js/data/kanji-cuts.js").write_text(
    "// tools/kanji_cuts.py が 作る（手で 直さない）。漢字の「しるし」と「のこり」の 境目（はしから 12だんの 場所。0〜100）\nexport const CUTS = {\n"
    + "".join(f"  {k}: [{', '.join(f'{v:g}' for v in r)}],\n" for k, r in out.items()) + "};\n", encoding="utf-8")
print(len(out), "字", "／ 見て たしかめる:", " ".join(warn) or "なし")
