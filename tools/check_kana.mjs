// ひらがな・カタカナ・漢字の ゲームの データの 点検（node tools/check_kana.mjs）
// - 字の 線：46字 ぜんぶ ある・わくから 出て いない・絵→漢字の 線の 数が 同じ
// - なぞる 判定：ずれたり 角を まるくしても 終わりまで 書ける・まだ なぞって いない 先へ とばない
// - ことば：絵が ある・ひらがなだけ・「゛」「゜」の 付け外しで もとに もどる
// - しりとりの 盤：答えの 道が 1つだけ・近道が ない・行き止まりの 数（たくさん 作って 調べる）
// - カタカナ：そっくりさんの 線・ペアの 盤・1本 足すと 本当に その 字に なる・のばす 音が もとに もどる・暗号が 解けて 答えが 1つ
// - 漢字：選択肢が 3つ 作れる・部品と 場所の 数・仲間の しるしの 境目・答えが 1つに きまる
// - 名前：画面の ひらがなと 読み上げの よみが 同じ
import { hasIcon } from "../js/core/icon.js";
import { sampleStroke } from "../js/core/strokes.js";
import { makeFollower } from "../js/core/trace.js";
import { KANA_STROKES } from "../js/data/kana-strokes.js";
import { KANA_WORDS, TRACE_SETS, wordFor, bare, markOf, withMark } from "../js/data/kana-words.js";
import { COLS, STAGES, makeBoards, around } from "../games/hiragana/shiritori.js";
import { KATA_STROKES } from "../js/data/kata-strokes.js";
import * as kata from "../js/data/kata-words.js";
import { apart, pairBoards, addPicks, STEPS, ciphers, mixedAt } from "../games/katakana/make.js";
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
let again = 0;
for (let n = 0; n < 60; n++) {
  const used = new Set();
  for (const [i, { cells, path }] of makeBoards(KANA_WORDS).entries()) {
    const { rows, len, forks, far } = STAGES[i];
    ok(path.length === len, `しりとり: 道の 長さ ${path.length}`);
    for (const k of path) { if (used.has(cells[k].k)) again++; used.add(cells[k].k); }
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

ok(again / 60 < 9, `しりとり: 1回に 同じ ことばが 平均 ${(again / 60).toFixed(1)}回 また 出る`);

// ---------- カタカナ ----------
const KATA = [...ALL].map((c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
for (const c of KATA) { ok(KATA_STROKES[c], `${c}: 線が ない`); if (KATA_STROKES[c]) { strokes(KATA_STROKES[c], c); traceable(KATA_STROKES[c], c); } }
for (const w of kata.KATA_WORDS) { icon(w.icon, w.k); ok(/^[ァ-ヶー]+$/.test(w.k), `${w.k}: カタカナでは ない`); ok(kata.beats(w.k).map((b) => b.t + b.mark).join("") === w.k, `${w.k}: 「ー」「ッ」を ぬくと もとに もどらない`); }
ok(new Set(kata.KATA_WORDS.map((w) => w.k)).size === kata.KATA_WORDS.length, "カタカナの ことばが 重なって いる");
{ // なぞる 字：46字 ぜんぶ 出る・重ならない・ことばに その 字が ある
  const list = kata.TRACE_SETS.flat(), twins = kata.TWINS.flatMap((t) => [t.a, t.b]);
  ok(new Set(list).size === list.length, "カタカナ: なぞる字が 重なって いる");
  for (const c of KATA) { ok(list.includes(c) || twins.includes(c), `${c}: なぞる 問題に ない`); const w = kata.wordFor(c); ok(c === "ヲ" || w?.k.includes(c), `${c}: ことばが ない`); ok(!w || kata.beats(w.k).some((b) => b.t === c), `${c}: 「${w?.k}」の その 字は 小さい 字と いっしょの 音`); }
  for (const t of kata.TWINS) { ok(t.diff.every((d, i) => d === null || KATA_STROKES[[t.a, t.b][i]][d]), `${t.a}・${t.b}: ちがう 線が ない`); if (t.way) ok(t.diff.every((d, i) => d === KATA_STROKES[[t.a, t.b][i]].length - 1), `${t.a}・${t.b}: 書く 向きが ちがうのは さいごの 長い 線`);
    if (t.diff.includes(null)) ok(KATA_STROKES[t.b].length === KATA_STROKES[t.a].length + 1, `${t.a}・${t.b}: 多い 線の 数`); }
  ok([true, undefined].every((w) => kata.TWINS.some((t) => t.way === w)), "そっくりさんの 2問が 作れない");
}
{ // ペア：ひらがなと 重ならない 分けかた・どの 回も 盤が 5つ できる・にた 字が いっしょに 出ない
  const list = kata.PAIR_SETS.flat();
  ok(new Set(list).size === list.length, "ペア: 字が 重なって いる"); list.forEach((c) => ok(kata.wordFor(c), `ペア ${c}: ことばが ない`));
  for (let n = 0; n < 500; n++) { const b = pairBoards(); ok(b.map((l) => l.length).join() === "2,3,3,4,4", `ペア: 盤の 数が ${b.map((l) => l.length)}`); for (const l of b) l.forEach((c, i) => ok(apart(c, l.slice(i + 1)), `ペア: にた 字が いっしょ（${l.join("")}）`)); }
}
{ // 1本 足すと：のこりの 線の 数と 向きが 同じ・まちがいの 字が 答えに ならない
  // add 画目を ぬいた のこりが from に いちばん 近い（ほかの 画を ぬくより）。足す 線の かたむきが line と 合う
  const ANGLE = { h: [-20, 20], v: [75, 100], l: [100, 160], r: [20, 75] };
  const far = (x, y) => { const p = sampleStroke(x).pts, q = sampleStroke(y).pts; return [0, 0.25, 0.5, 0.75, 1].reduce((t, k) => { const a = p[Math.round(k * (p.length - 1))], b = q[Math.round(k * (q.length - 1))]; return t + Math.hypot(a[0] - b[0], a[1] - b[1]); }, 0) / 5; };
  const gap = (from, to, skip) => to.filter((_, i) => i !== skip).reduce((t, s, i) => t + far(s, from[i]), 0);
  const turn = (s) => { const a = s[0], b = s[s.length - 1], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / h, (b[1] - a[1]) / h]; };
  const along = (from, to, skip) => to.filter((_, i) => i !== skip).every((s, i) => { const p = turn(s), q = turn(from[i]); return p[0] * q[0] + p[1] * q[1] > 0.85; });
  for (const a of kata.ADDS) {
    const from = KATA_STROKES[a.from], to = KATA_STROKES[a.to], who = `${a.from}→${a.to}`;
    ok(to.length === from.length + 1 && to[a.add], `${who}: 線の 数`);
    ok(along(from, to, a.add), `${who}: のこりの 線の 向きが ちがう`);
    ok(kata.LINE_NAME[a.line], `${who}: 線の 名前`);
    if (to.length === from.length + 1) ok(to.every((_, i) => i === a.add || !along(from, to, i) || gap(from, to, i) > gap(from, to, a.add)), `${who}: 足す 線が ${a.add} 画目では ない`);
    const add = to[a.add] || to[0], deg = (Math.atan2(add[add.length - 1][1] - add[0][1], add[add.length - 1][0] - add[0][0]) * 180) / Math.PI;
    ok(!ANGLE[a.line] || (deg >= ANGLE[a.line][0] && deg <= ANGLE[a.line][1]), `${who}: 線の しゅるい ${a.line} と かたむき ${Math.round(deg)}° が 合わない`);
    ok(new Set(a.not).size === a.not.length && a.not.length >= 2 && ![a.from, a.to].some((c) => a.not.includes(c)), `${who}: まちがいの 字`);
    for (const c of a.not) { ok(KATA_STROKES[c], `${who}: ${c} の 線が ない`); ok(!kata.ADDS.some((x) => x.from === a.from && x.to === c && x.line === a.line), `${who}: ${c} も 答えに なる`); }
  }
  for (let n = 0; n < 500; n++) { const p = addPicks(); ok(p.which.length === 2 && p.add.length === 3, `線を 足す: ${p.which.length}＋${p.add.length}問`); }
}
kata.LONG_SETS.forEach((l, i) => ok(l.length >= 5, `のばす 音 ${i + 1}: ことばが ${l.length}`));
let codes = 0;
for (const step of STEPS) for (let n = 0; n < 3; n++) { // 暗号：ヒントに ぜんぶの 字が ある・どの ヒントも いる・選択肢は ちがう ことば 3つ・まぎらわしい 字の 数
  const list = ciphers(kata.PLAIN_WORDS, step), who = `暗号 ${step.len}字・ヒント${step.keys}`;
  ok(list.length >= 7, `${who}: ことばが ${list.length}`); if (!n) codes += list.length;
  for (const { w, keys, fools } of list) {
    const all = [w, ...fools], solve = (ks) => [...w.k].every((c) => ks.some((k) => k.k.includes(c)));
    ok(keys.length === step.keys && solve(keys), `${who} ${w.k}: ヒントに ない 字が ある`);
    ok(keys.every((k) => !solve(keys.filter((x) => x !== k))), `${who} ${w.k}: なくても よい ヒントが ある`);
    ok(all.length === 3 && new Set(all.map((x) => x.k)).size === 3 && new Set(all.map((x) => x.icon)).size === 3 && fools.every((x) => x.k.length === step.len), `${who} ${w.k}: 選択肢`);
    ok(!all.some((x) => keys.includes(x)), `${who} ${w.k}: ヒントの 絵が 選択肢に ある`);
    const m = mixedAt(w, fools); ok(m.filter(Boolean).length >= step.mix && (step.mix > 1 || m[0]), `${who} ${w.k}: 1字だけで 決まる（${fools.map((x) => x.k)}）`);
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
console.log(`OK（ひらがな ${ALL.length}字・ことば ${KANA_WORDS.length}・絵から 漢字 ${ks.length}・合体 ${COMBOS.length}・しるし ${SIGNS.length}組 ${all.length}字・しりとりの 盤 300面・カタカナ ${KATA.length}字・ことば ${kata.KATA_WORDS.length}・線を 足す ${kata.ADDS.length}・暗号 ${codes}）`);
