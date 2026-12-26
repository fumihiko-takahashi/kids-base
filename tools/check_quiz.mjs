// クイズの 問題データを しらべる。つかいかた：node tools/check_quiz.mjs
// - 絵（アイコン）が あるか・名前（quiz-names.js）が あるか
// - 1つの 問題の 選択肢に 同じ ものが ないか・正解が まちがいに まざって いないか
// - 同じ 問題文が 2回 ないか
// - よく みよう（games/look/look.js の PICS）の 絵に、背景の ある 絵が まざって いないか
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

let total = 0;
for (const [name, pool] of Object.entries(QZ)) {
  if (!Array.isArray(pool)) continue;
  const seen = new Set();
  pool.forEach((d, i) => {
    const where = `${name}[${i}] ${plain(d.q)}`;
    if (seen.has(d.q)) ng(where, "同じ 問題文"); seen.add(d.q);
    checkChoices(where, d.a, d.x);
  });
  console.log(name, pool.length); total += pool.length;
}
// よく みよう（かげあて など）の 絵：背景の ある 絵は、かげに すると 四角に なって しまうので つかわない
const look = readFileSync(new URL("../games/look/look.js", import.meta.url), "utf8");
const pics = [...look.match(/const PICS = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
for (const n of pics) {
  if (!hasIcon(n)) { ng("よく みよう", "アイコンが ない:", n); continue; }
  if (/border-radius/.test(iconHTML(`svg:${n}`))) ng("よく みよう", "背景の ある 絵:", n);
}

console.log(bad ? `NG: ${bad}` : "OK", "問題の 数:", total);
process.exit(bad ? 1 : 0);
