// ひらがな・漢字の ゲームの データの 点検（node tools/check_kana.mjs）
// - 字の 線：46字 ぜんぶ ある・わくから 出て いない・絵→漢字の 線の 数が 同じ
// - ことば：絵が ある・ひらがなだけ・「゛」「゜」の 付け外しで もとに もどる
// - しりとりの 盤：答えの 道が 1つだけ・近道が ない・行き止まりの 数（たくさん 作って 調べる）
// - 漢字：選択肢が 3つ 作れる・部品と 場所の 数・仲間の しるしの 境目
import { hasIcon } from "../js/core/icon.js";
import { KANA_STROKES } from "../js/data/kana-strokes.js";
import { KANA_WORDS, TRACE_SETS, wordFor, bare, markOf, withMark } from "../js/data/kana-words.js";
import { makeShiritori, around } from "../games/hiragana/shiritori.js";
import { PICTO, PART_STROKES, SCENE } from "../js/data/kanji-art.js";
import { PICTO_CLASH, COMBOS, PARTS, SIGNS, SIGN_CLASH } from "../js/data/kanji.js";
import { CUTS } from "../js/data/kanji-cuts.js";

const bad = [];
const ok = (t, msg) => { if (!t) bad.push(msg); };
const icon = (ref, who) => ok(!ref.startsWith("svg:") || hasIcon(ref.slice(4)), `${who}: 絵 ${ref} が ない`);
const strokes = (list, who) => list.forEach((s, i) => {
  ok(s.length >= 2, `${who} ${i + 1}画目: 点が たりない`);
  ok(s.every(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100), `${who} ${i + 1}画目: わくの 外`);
});

// ---------- 字の 線・ことば ----------
const ALL = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
for (const c of ALL) { ok(KANA_STROKES[c], `${c}: 線が ない`); if (KANA_STROKES[c]) strokes(KANA_STROKES[c], c); }
for (const c of TRACE_SETS.flat()) { ok(KANA_STROKES[c], `なぞる字 ${c}: 線が ない`); const w = wordFor(c); ok(w && w.k.includes(c), `なぞる字 ${c}: ことばが ない`); }
ok(new Set(TRACE_SETS.flat()).size === TRACE_SETS.flat().length, "なぞる字が 重なって いる");
for (const w of KANA_WORDS) {
  icon(w.icon, w.k); ok(/^[ぁ-んー]+$/.test(w.k), `${w.k}: ひらがなでは ない`);
  for (const c of w.k) ok(!markOf(c) || withMark(bare(c), markOf(c)) === c, `${w.k}: ${c} の しるしが もとに もどらない`);
}
ok(new Set(KANA_WORDS.map((w) => w.k)).size === KANA_WORDS.length, "ことばが 重なって いる");

// ---------- しりとりの 盤 ----------
const STAGES = [[3, 4, 0], [3, 5, 0], [3, 5, 1], [4, 6, 1], [4, 7, 2]];
for (let n = 0; n < 60; n++) {
  const used = new Set();
  for (const [rows, len, forks] of STAGES) {
    const { cells, path } = makeShiritori(KANA_WORDS, { rows, len, forks, used });
    path.forEach((k) => used.add(cells[k].k));
    const goal = path[path.length - 1]; let sols = 0, dead = 0;
    const go = (k, r) => {
      if (k === goal) { sols++; ok(r.length === len, `しりとり: 近道 ${r.map((x) => cells[x].k).join("→")}`); return; }
      const nx = around(k, rows).filter((x) => !r.includes(x) && cells[x].k[0] === cells[k].k.slice(-1));
      if (!nx.length) dead++;
      nx.forEach((x) => go(x, [...r, x]));
    };
    go(path[0], [path[0]]);
    ok(sols === 1, `しりとり: 答えの 道が ${sols}つ`); ok(dead >= forks, `しりとり: 行き止まりが ${dead}（${forks} の はず）`);
    ok(new Set(cells.map((c) => c.k)).size === cells.length, "しりとり: 同じ 絵が 2つ");
  }
}

// ---------- 漢字 ----------
const clash = (list, a, b) => a !== b && list.some((g) => g.includes(a) && g.includes(b));
const ks = Object.keys(PICTO);
for (const k of ks) {
  const o = PICTO[k];
  ok(o.from.length === o.to.length, `${k}: 絵の 線 ${o.from.length} と 漢字の 線 ${o.to.length} が ちがう`);
  strokes(o.from, `${k}（絵）`); strokes(o.to, k);
  // どの 順で えらんでも 3つ そろう（にて いない もの どうし）
  for (const x of ks) if (x !== k && !clash(PICTO_CLASH, k, x)) ok(ks.some((y) => ![k, x].includes(y) && !clash(PICTO_CLASH, k, y) && !clash(PICTO_CLASH, x, y)), `${k}・${x}: 3つ目が ない`);
}
for (const c of COMBOS) {
  ok(SCENE[c.k], `${c.k}: 絵が ない`); ok(c.parts.length === c.place.length, `${c.k}: 部品と 場所の 数が ちがう`);
  for (const p of c.parts) { ok(PARTS[p], `${c.k}: 部品 ${p} が ない`); ok(PICTO[p] || PART_STROKES[p], `${p}: 線が ない`); }
}
for (const [k, p] of Object.entries(PARTS)) { if (p.art[0] === "@") ok(PICTO[p.art.slice(1)], `部品 ${k}: 絵が ない`); else icon(p.art, `部品 ${k}`); }
Object.entries(PART_STROKES).forEach(([k, s]) => strokes(s, k));
const all = SIGNS.flatMap((s) => s.members);
ok(new Set(all.map((m) => m.k)).size === all.length, "しるしの 漢字が 重なって いる");
for (const s of SIGNS) {
  ok(s.members.length >= 4, `${s.id}: 漢字が 4つ いる（例 3つと 問題 1つ）`);
  ok(SIGNS.filter((x) => x !== s && !clash(SIGN_CLASH, s.id, x.id)).some((x, _, a) => a.some((y) => x !== y && !clash(SIGN_CLASH, x.id, y.id))), `${s.id}: ちがう 仲間が 2つ ない`);
  for (const m of s.members) { icon(m.icon, m.k); ok(CUTS[m.k]?.length === 12, `${m.k}: しるしの 境目が ない（tools/kanji_cuts.py）`); }
}

if (bad.length) { console.log([...new Set(bad)].join("\n")); process.exit(1); }
console.log(`OK（ひらがな ${ALL.length}字・ことば ${KANA_WORDS.length}・絵から 漢字 ${ks.length}・合体 ${COMBOS.length}・しるし ${SIGNS.length}組 ${all.length}字・しりとりの 盤 300面）`);
