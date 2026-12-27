#!/usr/bin/env python3
"""画面の文章・読み上げの文の チェック（開発用。サイトでは使わない）。

  python3 tools/check_text.py            # 問題を一覧にする
  python3 tools/check_text.py --fix-eq   # 読みが食いちがう「漢字{よみ}」を「漢字{=よみ}」に直す（{~よみ} は ひらがなに）
                                         # ⚠️ {=よみ} は 読みだけを 渡すので、イントネーションが 変わる・となりの 言葉と くっつく ことが ある
                                         #    （「雨の 日{=ひ}に」→「火に」の 言い方）。まず 言い換える・区切る ことを 考え、直したら check_speech.py で 確かめる

調べること（games/ と js/ の .js の 文字列）
  bare    記法のない漢字（ひらがな表示のときに 漢字が そのまま出てしまう）
  syntax  { } の書きまちがい（漢字のすぐ後ろでない {よみ} など）
  reading 読み上げで 漢字を渡したとき、音声エンジンが 記法の読みと ちがう読みを しそうなもの
          （日本語の形態素解析 MeCab + UniDic で 読みを 予想して くらべる。iPhone などの 音声エンジンも
           同じような 辞書で 読みを 決めるので、ここで 食いちがう ものは 読みまちがえる おそれが ある）
  counter 数字の あとの 数え方の 読みが まちがい（6本{ぽん}・3本{ぼん}・2本{ほん}・1分{ぷん}）。
          「6本{=ろっぽん}」のように 数まで 読みに 入れると、画面が「6ろっぽん」に なる

reading を 調べるには fugashi と unidic-lite が いる：
  python3 -m venv .venv && .venv/bin/pip install fugashi unidic-lite && .venv/bin/python tools/check_text.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KANJI = "㐀-鿿豈-﫿々〆ヵヶ"
RUBY = re.compile(f"([{KANJI}]+)\\{{([~=]?)([^{{}}]+)\\}}")
JP = "、-ヿ㐀-鿿豈-﫿！-｠"
GAP = re.compile(f"([{JP}}}])[ 　]+(?=[{JP}])")
HAS_KANJI = re.compile(f"[{KANJI}]")
# 文字列（'' "" ``）。テンプレートの ${...} は 区切りとして あつかう
STR = re.compile(r"""(["'`])((?:\\.|(?!\1).)*?)\1""", re.S)
# 記法の 対象外（おうちの方むけ・開発用・記法の説明そのもの）
SKIP_FILES = {"js/core/text.js", "js/data/skills.js", "js/core/settings.js"}  # 記法の説明・おうちの方むけ
SKIP_LINE = re.compile(r"^\s*(//|\*|/\*)")


def kata2hira(s):
    return "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)


GLYPH_LINE = re.compile(r'^\s*show: \{ glyph: \[[^\]]*\], result: "[^"]*" \}, // 字形\s*$')
BAD_GLYPH = []  # 「// 字形」を show の glyph いがいの 行に 付けた ところ


def literals(path):
    """(行番号, 文字列) を かえす。コメントの 行は とばす"""
    text = path.read_text(encoding="utf-8")
    # 「// 字形」で 終わる 行は 漢字の 形 そのものを 見せる（なぞなぞの 漢字の 問題。表記の 設定で 変えない）ので とばす
    #   とばすのは「show: { glyph: [...], result: "..." }, // 字形」だけ（ほかの 行に 付けても とばさず、まちがいと して 知らせる）
    lines = text.split("\n")
    for i, l in enumerate(lines):
        if l.rstrip().endswith("// 字形"):
            if GLYPH_LINE.match(l):
                lines[i] = ""
            else:
                BAD_GLYPH.append((path, i + 1))
    text = "\n".join(lines)
    # コメントを けす（行の 数は のこす）
    text = re.sub(r"/\*.*?\*/", lambda m: re.sub(r"[^\n]", " ", m.group(0)), text, flags=re.S)
    text = "\n".join(("" if SKIP_LINE.match(l) else re.sub(r"(^|[^:\"'`])//.*$", r"\1", l)) for l in text.split("\n"))
    for m in STR.finditer(text):
        body = m.group(2)
        if not re.search("[぀-ヿ㐀-鿿]", body):
            continue
        line = text.count("\n", 0, m.start()) + 1
        for chunk in re.split(r"\$\{[^}]*\}", body) if m.group(1) == "`" else [body]:
            # 《字|よみ》は 漢字の 形 そのものを 見せる 記法（なぞなぞ）。画面は その 字、読み上げは よみ
            yield line, re.sub(r"《([^|》]+)\|([^》]+)》", r"\2", chunk)


# UniDic だけが 読みまちがえる 語（音声合成の OpenJTalk は 正しく 読む。{=よみ} に すると かえって 抑揚が おかしく なる）
OK_READING = {("五重塔", "ごじゅうのとう"), ("北極星", "ほっきょくせい"), ("北斗七星", "ほくとしちせい"), ("実", "み"), ("箱", "はこ")}
# 数字の あとの 数え方：数の 1の 位 → 読み（UniDic は「2本」を「2ぽん」と 読むなど 弱いので、表で しらべる）
def _hon(d): return "ぽん" if d in "1680" else "ぼん" if d == "3" else "ほん"
def _hiki(d): return "ぴき" if d in "1680" else "びき" if d == "3" else "ひき"
def _hai(d): return "ぱい" if d in "1680" else "ばい" if d == "3" else "はい"
def _fun(d): return "ぷん" if d in "134680" else "ふん"
COUNTER = {"本": _hon, "匹": _hiki, "杯": _hai, "分": _fun}
COUNTED = re.compile(f"([0-9]*[0-9])([{KANJI}])\\{{[~=]?([^{{}}]+)\\}}")
NUM_YOMI = re.compile("^(いち|いっ|さん|よん|ろく|ろっ|なな|しち|はち|はっ|きゅう|じゅう|じゅっ|じっ|ひと|ふた).")


def bad_counters(s):
    """数字の あとの 数え方の まちがい"""
    for m in COUNTED.finditer(s):
        n, k, r = m.groups()
        if NUM_YOMI.match(r) or (k in COUNTER and COUNTER[k](n[-1]) != r):
            yield m.group(0)


def speech_blocks(s):
    """読み上げに わたす 文字列と、文字ごとの ブロック（記法なら 読み、ほかは その文字）"""
    s = GAP.sub(r"\1", s)
    out, blocks, last = [], [], 0
    for m in RUBY.finditer(s):
        for c in s[last:m.start()]:
            out.append(c); blocks.append((c, kata2hira(c), None))
        k, flag, r = m.groups()
        if flag == "=":  # 読み上げは 読みで わたす
            for c in r:
                out.append(c); blocks.append((c, kata2hira(c), None))
        else:
            out.append(k); blocks.append((k, r, m.group(0)))
        last = m.end()
    for c in s[last:]:
        out.append(c); blocks.append((c, kata2hira(c), None))
    return "".join(out), blocks


def check_reading(tagger, s):
    """記法の 読みと 解析の 読みが ちがう 記法を かえす"""
    s = re.sub(r"<[^>]*>", "。", s)  # HTML の タグは 区切りに
    s = COUNTED.sub(lambda m: m.group(1) + m.group(3) if m.group(2) in COUNTER else m.group(0), s)  # 数え方は bad_counters で しらべる
    text, blocks = speech_blocks(s)
    # 文字の 位置 → ブロックの 番号
    owner, pos = [], 0
    for bi, (surf, _, _) in enumerate(blocks):
        owner += [bi] * len(surf)
    bad = []
    toks = list(tagger(text))
    i, p = 0, 0
    while i < len(toks):
        g_start, actual = p, ""
        # ブロックの 切れめで そろうまで トークンを まとめる
        while i < len(toks):
            t = toks[i]
            if p == g_start and actual == "":
                p += len(t.white_space or ""); g_start = p  # トークンの まえの 空白
            k = t.feature.kana if getattr(t.feature, "kana", None) not in (None, "*") else t.surface
            actual += kata2hira(k); p += len(t.surface); i += 1
            if p >= len(owner) or owner[p] != owner[p - 1]:
                break
        if g_start >= len(owner):
            break
        bis = sorted(set(owner[g_start:p]))
        notes = [blocks[b][2] for b in bis if blocks[b][2]]
        if not notes:
            continue
        expected = "".join(blocks[b][1] for b in bis)
        norm = lambda x: re.sub(r"[\s、。！？!?「」（）()・…ー〜]", "", x)
        if norm(actual) != norm(expected) and not all(RUBY.fullmatch(n).group(1, 3) in OK_READING for n in notes):
            bad.append((notes, expected, actual))
    return bad


def main():
    fix = "--fix-eq" in sys.argv
    files = sorted(p for p in list(ROOT.glob("games/**/*.js")) + list(ROOT.glob("js/**/*.js")) + [ROOT / "print/sheets.js", ROOT / "print/world-sheets.js"]
                   if str(p.relative_to(ROOT)) not in SKIP_FILES)
    try:
        import fugashi
        tagger = fugashi.Tagger()
    except Exception:
        tagger = None
        print("（fugashi が ないので reading は しらべない）")
    counts = {"bare": 0, "syntax": 0, "counter": 0, "reading": 0}
    fixes = {}
    for f in files:
        rel = f.relative_to(ROOT)
        src = f.read_text(encoding="utf-8").split("\n")
        for line, s in literals(f):
            if "console." in src[line - 1]:
                continue  # 開発者むけの メッセージ
            if "credit: " in src[line - 1] and s in re.findall(r'credit: "([^"]*)"', src[line - 1]):
                continue  # 地図の 紙の はしに 書く 注記（おうちの 方むけ。漢字の まま）
            rest = RUBY.sub("", s)
            # かなの ない 漢字だけの 文字列は キー（県の なまえの id など）として つかって いる
            if HAS_KANJI.search(rest) and re.search("[\u3040-\u30FF]", rest):
                counts["bare"] += 1
                print(f"{rel}:{line}: bare: {s[:80]}")
            if re.search(r"(^|[^" + KANJI + r"])\{[~=]?[぀-ヿ]", s):
                counts["syntax"] += 1
                print(f"{rel}:{line}: syntax: {s[:80]}")
            for c in bad_counters(s):
                counts["counter"] += 1
                print(f"{rel}:{line}: counter: {c}")
            if tagger:
                for notes, exp, act in check_reading(tagger, s):
                    counts["reading"] += 1
                    print(f"{rel}:{line}: reading: {'・'.join(notes)}  記法={exp} 予想={act}")
                    fixes.setdefault(f, set()).update(notes)
    if fix:
        for f, notes in fixes.items():
            t = f.read_text(encoding="utf-8")
            for n in sorted(notes, key=len, reverse=True):
                # {~よみ}（画面は よみ）は 読み上げも よみで よいので ひらがなに する。ほかは {=よみ}
                t = t.replace(n, RUBY.fullmatch(n).group(3) if "{~" in n else n.replace("{", "{=", 1))
            f.write_text(t, encoding="utf-8")
            print(f"fixed {f.relative_to(ROOT)}: {len(notes)}")
    counts["syntax"] += len(BAD_GLYPH)
    for f, line in BAD_GLYPH:
        print(f"{f.relative_to(ROOT)}:{line}: syntax: 「// 字形」は show の glyph だけの 行に 付ける")
    print("合計", counts)
    return 1 if counts["bare"] or counts["syntax"] or counts["counter"] else 0


if __name__ == "__main__":
    sys.exit(main())
