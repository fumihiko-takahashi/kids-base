#!/usr/bin/env python3
"""読み上げが おかしく ならないかを、音声合成の 前処理（OpenJTalk）で 確かめる（開発用。サイトでは使わない）。

  python3 -m venv .venv && .venv/bin/pip install pyopenjtalk-plus
  .venv/bin/python tools/check_speech.py                  # 全部の ファイルの 読みまちがい
  .venv/bin/python tools/check_speech.py --join js/data/quiz.js   # {=よみ} が となりの 言葉と くっついて いないか
  echo "木の中に いるよ" | .venv/bin/python tools/check_speech.py --say     # 文の 読みと 抑揚を 見る

check_text.py（UniDic）との ちがい：文ぜんたいの 読みと、抑揚（どこで 音が 下がるか・どこで 切れるか）が わかる。
  - 抑揚の しるし  [ 上がる  ] 下がる  # 言葉の 切れめ  _ 間
  - --join：{=よみ}（読みだけを 渡す）は ひらがなに なるので「真っ暗なはこ」→「真っ暗なは・こ」、「大きなつのが」→「大き・な・つのが」の
    ように 切れめが ずれる ことが ある。同じ 読みを カタカナに した ときと 切れめが ちがう ものを 出す。
    出たら：{よみ} に もどす・カタカナで 書く（ツノ）・「、」で 区切る・言い換える
端末の 声（iPhone・Android など）は これとは 別の エンジンなので、同じに なるとは かぎらない（目安）。
"""
import re
import sys

import pyopenjtalk

import check_text as C

SIL = re.compile(r"[\s　、。，．！？!?「」『』（）()・…〜▶＝：／ー]")


def norm(s):
    """くらべる ための 形（記号・のばす 音・を/お などの ちがいを なくす）"""
    return SIL.sub("", C.kata2hira(s)).replace("を", "お").replace("づ", "ず").replace("ぢ", "じ")


def spoken(s):
    """記法 → 読み上げに 渡す 文（js/core/text.js の toSpeech と 同じ）"""
    return C.RUBY.sub(lambda m: m.group(3) if m.group(2) == "=" else m.group(1), C.GAP.sub(r"\1", s))


def read(s):
    return "".join(f["read"] for f in pyopenjtalk.run_frontend(s))


def prosody(s):
    """抑揚を しるしで あらわす"""
    labels = pyopenjtalk.extract_fullcontext(s)
    num = lambda pat, l: int(m.group(1)) if (m := re.search(pat, l)) else -50
    out = []
    for i, l in enumerate(labels):
        ph = re.search(r"\-(.*?)\+", l).group(1)
        if ph == "sil":
            continue
        if ph == "pau":
            out.append("_")
            continue
        out.append(ph.lower() if ph in "AEIOU" else ph)
        a1, a2, a3, f1 = num(r"/A:([0-9\-]+)\+", l), num(r"\+(\d+)\+", l), num(r"\+(\d+)/", l), num(r"/F:(\d+)_", l)
        nxt = num(r"\+(\d+)\+", labels[i + 1]) if i + 1 < len(labels) else -50
        if a3 == 1 and nxt == 1 and (ph in "aeiouAEIOUN" or ph == "cl"):
            out.append("#")
        elif a1 == 0 and nxt == a2 + 1 and a2 != f1:
            out.append("]")
        elif a2 == 1 and nxt == 2:
            out.append("[")
    return "".join(out)


def breaks(s):
    """言葉の 切れめ だけを のこす"""
    return re.sub(r"[\[\]]", "", prosody(s))


def katakana(s):
    return "".join(chr(ord(c) + 0x60) if "ぁ" <= c <= "ゖ" else c for c in s)


def texts(files):
    seen = set()
    for f in files:
        for line, s in C.literals(f):
            s = re.sub(r"<[^>]*>", "。", s)
            if s not in seen and not re.search(r"[{}]", C.RUBY.sub("", s)) and (C.HAS_KANJI.search(s) or re.search("[ぁ-ん]", s)):
                seen.add(s)
                yield f.relative_to(C.ROOT), line, s


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if "--say" in sys.argv:
        for s in sys.stdin.read().split("\n"):
            if s.strip():
                print(spoken(s), "\n  ", read(spoken(s)), "\n  ", prosody(spoken(s)))
        return
    files = [C.ROOT / a for a in args] or sorted(p for p in [*C.ROOT.glob("games/**/*.js"), *C.ROOT.glob("js/**/*.js")] if str(p.relative_to(C.ROOT)) not in C.SKIP_FILES)
    n = 0
    for f, line, s in texts(files):
        say = spoken(s)
        if "--join" in sys.argv:
            t = C.GAP.sub(r"\1", s)
            for m in C.RUBY.finditer(t):
                if m.group(2) == "=" and breaks(say) != breaks(spoken(t[:m.start()] + katakana(m.group(3)) + t[m.end():])):
                    n += 1
                    print(f"{f}:{line}: join: {m.group(0)}  {say}\n    {prosody(say)}")
            continue
        want, got = norm(C.RUBY.sub(r"\3", s)), norm(read(say))
        if want != got and not re.search("[0-9A-Za-z]", want):  # 数字・英字の 入った 文は くらべられない（--say で 見る）
            n += 1
            print(f"{f}:{line}: {say}\n    書いた 読み={want}\n    予想＝　　　{got}")
    print("合計", n)


if __name__ == "__main__":
    main()
