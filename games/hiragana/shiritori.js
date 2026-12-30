// しりとりの 道の ますを 作る（画面なし。tools/check_kana.mjs でも つかう）
import { shuffle } from "../../js/core/util.js";
export const COLS = 4;
/** もんだいごとの 盤（4×4）。len：とおる 絵の 数、forks：まよう 道（つながるけれど 行き止まり）の 数、far：旗までの 遠さ（たて＋よこ。盤を ひろく つかう） */
export const STAGES = [
  { rows: 4, len: 5, forks: 0, far: 4 }, { rows: 4, len: 6, forks: 1, far: 5 }, { rows: 4, len: 7, forks: 1, far: 4 }, { rows: 4, len: 8, forks: 2, far: 5 }, { rows: 4, len: 9, forks: 3, far: 6 },
];

/** となりの ます（上下左右） */
export function around(k, rows) {
  const c = k % COLS, r = Math.floor(k / COLS), out = [];
  if (r > 0) out.push(k - COLS);
  if (c > 0) out.push(k - 1);
  if (c < COLS - 1) out.push(k + 1);
  if (r < rows - 1) out.push(k + COLS);
  return out;
}
const first = (w) => w.k[0], last = (w) => w.k[w.k.length - 1];
/** しりとりに つかえる ことば：2〜6字で、「ん」「ー」・小さい 字で おわらない */
export const chainable = (w) => w.k.length >= 2 && w.k.length <= 6 && !/[んーゃゅょっ]$/.test(w.k);

/**
 * rows × 4 の ますに、しりとりで つながる 道（len 個）を おく。
 *   forks：つながるけれど ゴールに つかない（行き止まりの）となりの 数。ほかの ますは 道から つながらない ことば
 *   used：前の 問題の 道で つかった ことば（なるべく つかわない）
 * → { cells: [ことば], path: [ますの 番号] }
 */
export function makeShiritori(words, { rows, len, forks = 0, far = 0, used = new Set() }) {
  const pool = words.filter(chainable), n = rows * COLS;
  for (let tries = 0; ; tries++) {
    const path = walk(rows, len, far);
    // まだ 出て いない ことばだけで 作れなければ、出た ことばも 後ろに 足す（はじめに ためすのは いつも 新しい ことば）
    const fresh = shuffle(pool.filter((w) => !used.has(w.k)));
    const chain = path && chainOf(tries < 40 ? fresh : [...fresh, ...shuffle(pool.filter((w) => used.has(w.k)))], len);
    if (!chain) { if (tries > 5000) throw new Error("shiritori: no board"); continue; }
    const cells = Array(n).fill(null);
    path.forEach((k, i) => (cells[k] = chain[i]));
    // 道の とちゅうで ちかみち（となりの 先の ことばへ つながる）が できたら やりなおし
    if (path.some((k, i) => around(k, rows).some((m) => { const j = path.indexOf(m); return j > i + 1 && last(chain[i]) === first(chain[j]); }))) continue;
    let left = forks, ok = true;
    for (const k of shuffle([...Array(n).keys()].filter((x) => !cells[x]))) {
      const near = around(k, rows);
      const taken = new Set(cells.filter(Boolean).map((w) => w.k));
      // この ますへ 入って しまう 道の ます（ゴールは のぞく）
      const joins = (w) => near.filter((m) => cells[m] && path.includes(m) && m !== path[len - 1] && last(cells[m]) === first(w));
      // この ますから ほかの ますへ つながる（行き止まりに する ため ふせぐ）
      const leads = (w) => near.some((m) => cells[m] && last(w) === first(cells[m])) || near.some((m) => cells[m] && !path.includes(m) && last(cells[m]) === first(w));
      const cand = shuffle(pool.filter((w) => !taken.has(w.k) && !leads(w)));
      const fork = left > 0 && near.some((m) => path.includes(m) && m !== path[len - 1]) ? cand.find((w) => joins(w).length) : null;
      const w = fork || cand.find((x) => !joins(x).length);
      if (!w) { ok = false; break; }
      if (fork) left--;
      cells[k] = w;
    }
    if (ok && (left === 0 || tries > 3000)) return { cells, path };
  }
}
/** 1回ぶんの 盤。長い 道から 先に 作る（ことばが えらべる うちに 作ると、同じ ことばが くり返し 出にくい） */
export function makeBoards(words) {
  const used = new Set(), out = [];
  for (const [i, s] of [...STAGES.entries()].sort((a, b) => b[1].len - a[1].len)) {
    const b = makeShiritori(words, { ...s, used });
    b.path.forEach((k) => used.add(b.cells[k].k));
    out[i] = b;
  }
  return out;
}
/** おなじ ますを とおらない 道。左上から はじめて、たて＋よこ far ます いじょう はなれた ところで おわる */
function walk(rows, len, far) {
  const path = [0];
  const go = () => {
    if (path.length === len) { const k = path[len - 1]; return (k % COLS) + Math.floor(k / COLS) >= far; }
    for (const m of shuffle(around(path[path.length - 1], rows))) { if (path.includes(m)) continue; path.push(m); if (go()) return true; path.pop(); }
    return false;
  };
  return go() ? path : null;
}
function chainOf(pool, len) {
  const out = [];
  const go = () => {
    if (out.length === len) return true;
    for (const w of pool) {
      if (out.includes(w) || (out.length && last(out[out.length - 1]) !== first(w))) continue;
      out.push(w);
      if (go()) return true;
      out.pop();
    }
    return false;
  };
  return go() ? out : null;
}
