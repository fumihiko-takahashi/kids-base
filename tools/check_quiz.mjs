// クイズの 問題データを しらべる。つかいかた：node tools/check_quiz.mjs
// - 絵（アイコン）が あるか・名前（quiz-names.js）が あるか
// - 1つの 問題の 選択肢に 同じ ものが ないか・正解が まちがいに まざって いないか
// - 同じ 問題文が 2回 ないか
// - 絵の 選択肢には 名前を 出すので、名前を 見ると 答えが わかって しまう 問題は H( )（名前は 正解の あと）に なって いるか
//   （答えの 名前と 問題文に 同じ 言葉が ある：丸ごと・3文字 いじょう・はじめの 2文字）。わかって しまわない ものは NAME_OK に 書く
// - H( ) は 選択肢が ぜんぶ 絵の 問題だけか（文字の 選択肢は 読まないと 選べない）
// - よく みよう（games/look/look.js の PICS・PEEK_SETS）の 絵に、背景の ある 絵が まざって いないか
//   PEEK_SETS（何が 隠れてる？ の 色の 組）は 3つ いじょうで、同じ 絵・同じ 名前が 重ならないか
import { readFileSync } from "node:fs";
import { hasIcon, iconHTML } from "../js/core/icon.js";
import { NAMES } from "../js/data/quiz-names.js";
import * as QZ from "../js/data/quiz.js";

let bad = 0;
const ng = (...a) => { console.log("NG", ...a); bad++; };
const plain = (s) => String(s).replace(/[㐀-鿿々〆ヵヶ]+\{[~=]?([^{}]+)\}/g, "$1").replace(/\s/g, "");
const keyOf = (c) => (typeof c === "string" ? c : c.t);
function checkChoices(where, a, x) {
  const all = [a, ...x];
  for (const c of all) {
    if (typeof c === "string") {
      if (!hasIcon(c)) ng(where, "アイコンが ない:", c);
      if (!NAMES[c]) ng(where, "名前が ない:", c);
    } else if (c.icon && !hasIcon(c.icon)) ng(where, "アイコンが ない:", c.icon);
  }
  const keys = all.map(keyOf);
  if (new Set(keys).size !== keys.length) ng(where, "同じ 選択肢:", keys.join(","));
}

const hira = (s) => plain(s).replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const nameOf = (c) => (typeof c === "string" ? NAMES[c] || "" : c.t);
/** 名前と 問題文の 同じ 言葉（なければ ""） */
function sameWord(c, q) {
  const a = hira(nameOf(c)), t = hira(q);
  if (a && t.includes(a)) return a;
  for (let n = a.length - 1; n >= 3; n--) for (let i = 0; i + n <= a.length; i++) if (t.includes(a.slice(i, i + n))) return a.slice(i, i + n);
  return a.length > 2 && t.includes(a.slice(0, 2)) ? a.slice(0, 2) : "";
}
// 同じ 言葉が あるが、答えが わかって しまう わけでは ない もの（「正解の 名前：同じ 言葉」）
const NAME_OK = new Set(["とんぼ：とん", "かぶと：かぶ", "き：き", "さくら：さく", "もくせい：くせい", "めがね：めが", "おうかん：おう"]);

let total = 0;
for (const [name, pool] of Object.entries(QZ)) {
  if (!Array.isArray(pool)) continue;
  const seen = new Set();
  pool.forEach((d, i) => {
    const where = `${name}[${i}] ${plain(d.q)}`;
    if (seen.has(d.q)) ng(where, "同じ 問題文"); seen.add(d.q);
    checkChoices(where, d.a, d.x);
    const icons = [d.a, ...d.x].every((c) => typeof c === "string" || c.icon);
    if (d.hide && !icons) ng(where, "H( ) は 選択肢が ぜんぶ 絵の 問題だけ");
    if (!d.hide && (typeof d.a === "string" || d.a.icon)) {
      const w = sameWord(d.a, d.q);
      if (w && !NAME_OK.has(`${hira(nameOf(d.a))}：${w}`) && !d.x.some((c) => sameWord(c, d.q) === w)) ng(where, `名前で 答えが わかる「${w}」→ H( ) に する（絵で 選ぶ）か 言いかえる`);
    }
  });
  console.log(name, pool.length); total += pool.length;
}
// よく みよう（かげあて など）の 絵：背景の ある 絵は、かげに すると 四角に なって しまうので つかわない
const look = readFileSync(new URL("../games/look/look.js", import.meta.url), "utf8");
const pics = [...look.match(/const PICS = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const sets = [...look.match(/const PEEK_SETS = \[([\s\S]*?)\n\];/)[1].matchAll(/^\s*\[(.*?)\]/gm)].map((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]));
if (!sets.length) ng("何が 隠れてる？", "PEEK_SETS が 読めない");
const inSets = sets.flat();
for (const n of new Set(inSets)) if (inSets.filter((x) => x === n).length > 1) ng("何が 隠れてる？", "同じ 絵が 2つの 組に ある:", n);
for (const s of sets) {
  if (s.length < 3) ng("何が 隠れてる？", "組が 3つ より 少ない:", s.join());
  if (new Set(s.map((n) => NAMES[n])).size !== s.length) ng("何が 隠れてる？", "同じ 名前が ある:", s.join());
}
for (const n of new Set([...pics, ...inSets])) {
  if (!hasIcon(n)) { ng("よく みよう", "アイコンが ない:", n); continue; }
  if (!NAMES[n]) ng("よく みよう", "名前が ない:", n);
  if (/border-radius/.test(iconHTML(`svg:${n}`))) ng("よく みよう", "背景の ある 絵:", n);
}

console.log(bad ? `NG: ${bad}` : "OK", "問題の 数:", total);
process.exit(bad ? 1 : 0);
