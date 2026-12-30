// ひらがな・漢字の ゲームの データの 点検（node tools/check_kana.mjs）
// - 字の 線：46字 ぜんぶ ある・わくから 出て いない・絵→漢字の 線の 数が 同じ
// - なぞる 判定：ずれたり 角を まるくしても 終わりまで 書ける・まだ なぞって いない 先へ とばない
// - ことば：絵が ある・ひらがなだけ・「゛」「゜」の 付け外しで もとに もどる
// - しりとりの 盤：答えの 道が 1つだけ・近道が ない・行き止まりの 数（たくさん 作って 調べる）
// - 漢字：選択肢が 3つ 作れる・部品と 場所の 数・仲間の しるしの 境目・答えが 1つに きまる
// - 名前：画面の ひらがなと 読み上げの よみが 同じ
import { hasIcon } from "../js/core/icon.js";
import { sampleStroke } from "../js/core/strokes.js";
import { makeFollower } from "../js/core/trace.js";
import { KANA_STROKES } from "../js/data/kana-strokes.js";
import { KANA_WORDS, TRACE_SETS, wordFor, bare, markOf, withMark } from "../js/data/kana-words.js";
import { COLS, STAGES, makeShiritori, around } from "../games/hiragana/shiritori.js";
import { PICTO, PART_STROKES, SCENE } from "../js/data/kanji-art.js";
import { PICTO_CLASH, COMBOS, PARTS, SIGNS, SIGN_CLASH, LOOKALIKE, mixed } from "../js/data/kanji.js";
import { CUTS } from "../js/data/kanji-cuts.js";

const bad = [];
const ok = (t, msg) => { if (!t) bad.push(msg); };
const icon = (ref, who) => ok(!ref.startsWith("svg:") || hasIcon(ref.slice(4)), `${who}: 絵 ${ref} が ない`);
const strokes = (list, who) => list.forEach((s, i) => {
  ok(s.length >= 2, `${who} ${i + 1}画目: 点が たりない`);
  ok(s.every(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100), `${who} ${i + 1}画目: わくの 外`);
});

/** 指で なぞった つもりで 判定を うごかす。ずれ 5・角を まるく（前後 8 の 平均）でも 書けて、本当の 場所より 先へ とばない */
function traceable(list, who) {
  const FINGERS = {
    まんなか: (l, j) => l.pts[j],
    左に: (l, j) => aside(l, j, 5), 右に: (l, j) => aside(l, j, -5),
    "角を まるく": (l, j) => { const w = Array.from({ length: 17 }, (_, i) => l.pts[Math.max(0, Math.min(l.pts.length - 1, j - 8 + i))]); return [0, 1].map((k) => w.reduce((t, q) => t + q[k], 0) / 17); },
  };
  function aside(l, j, d) { const a = l.pts[Math.max(0, j - 1)], b = l.pts[Math.min(l.pts.length - 1, j + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [l.pts[j][0] - ((b[1] - a[1]) / h) * d, l.pts[j][1] + ((b[0] - a[0]) / h) * d]; }
  list.forEach((s, i) => {
    const l = sampleStroke(s), n = l.pts.length;
    for (const [how, at] of Object.entries(FINGERS)) for (const step of [1, 3, 7]) {
      const f = makeFollower(l); let r = "ok", lead = 0;
      f.down(at(l, 0));
      for (let j = step; r === "ok"; j += step) { const k = Math.min(j, n - 1); r = f.move(at(l, k)); lead = Math.max(lead, l.len[f.at] - l.len[k]); if (k === n - 1) break; }
      ok(r === "end", `${who} ${i + 1}画目: ${how}（${step}ずつ）なぞると 終わらない（${r}）`);
      ok(lead <= 13, `${who} ${i + 1}画目: ${how}（${step}ずつ）なぞると ${Math.round(lead)} 先へ とぶ`);
    }
  });
}

/** 読み上げの 文の よみ（ひらがな） */
const reading = (t) => t.replace(/[㐀-鿿々]+\{[~=]?([^{}]+)\}/g, "$1").replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/\s/g, "");
const same = (k, say) => ok(reading(say) === k, `${k}: 読み上げ「${reading(say)}」と ちがう`);

// ---------- 字の 線・ことば ----------
const ALL = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
for (const c of ALL) { ok(KANA_STROKES[c], `${c}: 線が ない`); if (KANA_STROKES[c]) { strokes(KANA_STROKES[c], c); traceable(KANA_STROKES[c], c); } }
for (const c of TRACE_SETS.flat()) { ok(KANA_STROKES[c], `なぞる字 ${c}: 線が ない`); const w = wordFor(c); ok(w && w.k.includes(c), `なぞる字 ${c}: ことばが ない`); }
ok(new Set(TRACE_SETS.flat()).size === TRACE_SETS.flat().length, "なぞる字が 重なって いる");
for (const w of KANA_WORDS) {
  icon(w.icon, w.k); same(w.k, w.say); ok(/^[ぁ-んー]+$/.test(w.k), `${w.k}: ひらがなでは ない`);
  for (const c of w.k) ok(!markOf(c) || withMark(bare(c), markOf(c)) === c, `${w.k}: ${c} の しるしが もとに もどらない`);
}
ok(new Set(KANA_WORDS.map((w) => w.k)).size === KANA_WORDS.length, "ことばが 重なって いる");

// ---------- しりとりの 盤 ----------
for (let n = 0; n < 60; n++) {
  const used = new Set();
  for (const { rows, len, forks, far } of STAGES) {
    const { cells, path } = makeShiritori(KANA_WORDS, { rows, len, forks, far, used });
    path.forEach((k) => used.add(cells[k].k));
    const goal = path[path.length - 1]; let sols = 0, dead = 0;
    const go = (k, r) => {
      if (k === goal) { sols++; ok(r.length === len, `しりとり: 近道 ${r.map((x) => cells[x].k).join("→")}`); return; }
      const nx = around(k, rows).filter((x) => !r.includes(x) && cells[x].k[0] === cells[k].k.slice(-1));
      if (!nx.length) dead++;
      nx.forEach((x) => go(x, [...r, x]));
    };
    go(path[0], [path[0]]);
    ok((goal % COLS) + Math.floor(goal / COLS) >= far, "しりとり: 旗が 近すぎる");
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
  ok(!c.avoid?.some((p) => c.parts.includes(p)), `${c.k}: 使う 部品を さけて いる`);
  ok(Object.keys(PARTS).filter((p) => !c.parts.includes(p) && !c.avoid?.includes(p) && !c.parts.some((q) => PARTS[q].yomi === PARTS[p].yomi)).length >= 4, `${c.k}: まちがいの 札が たりない`);
  for (const p of c.parts) { ok(PARTS[p], `${c.k}: 部品 ${p} が ない`); ok(PICTO[p] || PART_STROKES[p], `${p}: 線が ない`); }
}
for (const [k, p] of Object.entries(PARTS)) { if (p.art[0] === "@") ok(PICTO[p.art.slice(1)], `部品 ${k}: 絵が ない`); else icon(p.art, `部品 ${k}`); }
Object.entries(PART_STROKES).forEach(([k, s]) => strokes(s, k));
const all = SIGNS.flatMap((s) => s.members);
ok(new Set(all.map((m) => m.k)).size === all.length, "しるしの 漢字が 重なって いる");
for (const s of SIGNS) {
  ok(s.members.length >= 4, `${s.id}: 漢字が 4つ いる（例 3つと 問題 1つ）`);
  ok(SIGNS.filter((x) => x !== s && !clash(SIGN_CLASH, s.id, x.id)).some((x, _, a) => a.some((y) => x !== y && !clash(SIGN_CLASH, x.id, y.id))), `${s.id}: ちがう 仲間が 2つ ない`);
  for (const m of s.members) { icon(m.icon, m.k); same(m.yomi, m.say); ok(CUTS[m.k]?.length === 40, `${m.k}: しるしの 境目が ない（tools/kanji_cuts.py）`); }
}

for (const [a, b] of LOOKALIKE) for (const x of [a, b]) ok(all.some((m) => m.k === x) || SIGNS.some((s) => s.id === x), `まぎらわしい 組: ${x} が ない`);
// どの 字が 問題でも、まぎらわしい 組を さけて 例と 選択肢を ならべられる（2つの 仲間の 例を 出す 問題）
for (const s of SIGNS) for (const t of s.members) {
  const mine = s.members.filter((m) => m !== t && !mixed([[t.k, s.id], [m.k, s.id]]));
  const fine = (x) => !clash(SIGN_CLASH, s.id, x.id) && x !== s && x.members.filter((m) => !mixed([[t.k, s.id], [m.k, x.id]])).length >= 3;
  ok(mine.length >= 2 && SIGNS.filter(fine).length >= 2, `${t.k}: 問題が 作れない`);
}

if (bad.length) { console.log([...new Set(bad)].join("\n")); process.exit(1); }
console.log(`OK（ひらがな ${ALL.length}字・ことば ${KANA_WORDS.length}・絵から 漢字 ${ks.length}・合体 ${COMBOS.length}・しるし ${SIGNS.length}組 ${all.length}字・しりとりの 盤 300面）`);
