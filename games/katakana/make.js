// カタカナの 問題を 選ぶ・作る（画面なし。tools/check_kana.mjs でも つかう）
import { shuffle } from "../../js/core/util.js";
import { drawN } from "../../js/core/quizkit.js";
import { PAIR_SETS, PAIR_CLASH, ADDS } from "../../js/data/kata-words.js";

// ---------- 2. ひらがなと ペア ----------
/** 同じ 盤に 出して よいか（にた 字は いっしょに 出さない） */
export const apart = (x, got) => !got.some((y) => PAIR_CLASH.some((g) => g.includes(x) && g.includes(y)));
/** 5つの 盤の 字：2・3（ひらがなと にた 字）→ 3・4・4（ほかの 字） */
export function pairBoards() {
  const near = drawN("pair0", PAIR_SETS[0], 5, apart), far = drawN("pair1", PAIR_SETS[1], 11, (x, got) => {
    const at = got.length < 3 ? 0 : got.length < 7 ? 3 : 7; // いま 作って いる 盤の はじめ
    return apart(x, got.slice(at));
  });
  return [near.slice(0, 2), near.slice(2, 5), far.slice(0, 3), far.slice(3, 7), far.slice(7, 11)];
}

// ---------- 3. 線を 1本 足すと？ ----------
/** おなじ 字ばかりに ならない ように 選ぶ */
const mixed = (x, got) => !got.some((y) => y.to === x.to || y.from === x.from || y.from === x.to || y.to === x.from);
/** which：くらべて 足した 線を 見つける 2問（「まがった 線」は 出さない）、add：頭の 中で 足す 3問 */
export function addPicks() {
  const all = drawN("adds", ADDS, 5, mixed), which = all.filter((a) => a.line !== "t").slice(0, 2);
  return { which, add: all.filter((a) => !which.includes(a)) };
}

// ---------- 5. 暗号を 解こう ----------

/**
 * もんだいごとの：len 暗号の字の 数、keys ヒントの ことばの 数、short ヒントの ことばは この 字数まで（できる ときは）
 * mix：まちがいの 絵の 名前と 同じ 所に 同じ 字が ある 数（暗号の 何字を まぎらわしく するか）。1字 読めた だけでは 決まらない ように。1 のときは はじめの 字
 */
export const STEPS = [{ len: 2, keys: 2, short: 3, mix: 1 }, { len: 3, keys: 2, short: 3, mix: 2 }, { len: 3, keys: 2, mix: 2 }, { len: 3, keys: 3, mix: 2 }, { len: 4, keys: 3, mix: 2 }];
const has = (w, c) => w.k.includes(c);
const letters = (w) => [...new Set(w.k)];
const inside = (a, b) => a.k.includes(b.k) || b.k.includes(a.k);

/** 暗号 w の 字が ぜんぶ 出て くる、n こ の ヒントの ことば（どれも なくては ならない。used は つかわない）。なければ null */
function keysFor(w, words, n, used = []) {
  const need = letters(w), pool = shuffle(words.filter((x) => x.k !== w.k && !used.includes(x) && x.k.length <= 4 && !inside(x, w) && need.some((c) => has(x, c))));
  const got = (list) => need.filter((c) => list.some((x) => has(x, c))).length;
  const go = (list, from) => {
    if (list.length === n) return got(list) === need.length && list.every((x) => got(list.filter((y) => y !== x)) < need.length) ? list : null;
    for (let i = from; i < pool.length; i++) {
      const next = [...list, pool[i]];
      if (got(next) === got(list)) continue;
      const r = go(next, i + 1);
      if (r) return r;
    }
    return null;
  };
  return go([], 0);
}
/** 暗号の どの 字が、まちがいの ことばの 同じ 所にも あるか */
export const mixedAt = (w, fools) => [...w.k].map((c, i) => fools.some((x) => x.k[i] === c));
/** 暗号 w の 問題 { w, keys, fools }（ヒントの ことばと、まちがいの ことば 2つ）。作れなければ null */
function cipherFor(w, words, { keys: n, short, mix }) {
  if (!keysFor(w, words, n)) return null;
  const same = shuffle(words.filter((x) => x !== w && x.k.length === w.k.length)), pairs = [];
  same.forEach((a, i) => same.slice(i + 1).forEach((b) => {
    const m = mixedAt(w, [a, b]), c = m.filter(Boolean).length;
    if (c >= mix && (mix > 1 || m[0])) pairs.push({ fools: [a, b], score: m[0] ? 1 : 0 });
  }));
  pairs.sort((p, q) => q.score - p.score); // はじめの 字が まぎらわしい ものを 先に
  for (const { fools } of pairs) {
    const keys = (short && keysFor(w, words.filter((x) => x.k.length <= short), n, fools)) || keysFor(w, words, n, fools);
    if (keys) return { w, keys, fools };
  }
  return null;
}
/** その 段で 出せる 暗号 ぜんぶ */
export const ciphers = (words, step) => words.filter((w) => w.k.length === step.len).map((w) => cipherFor(w, words, step)).filter(Boolean);
