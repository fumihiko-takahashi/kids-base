// クイズ・なぞなぞ の 問題データを しらべる。つかいかた：node tools/check_quiz.mjs
// - 絵（アイコン）が あるか・名前（quiz-names.js）が あるか
// - 1つの 問題の 選択肢に 同じ ものが ないか・正解が まちがいに まざって いないか
// - 同じ 問題文が 2回 ないか
// - 言葉の まほう：つなげる・とる・反対 の 結果が 答えの 名前の 読みと 合うか
import { hasIcon } from "../js/core/icon.js";
import { NAMES } from "../js/data/quiz-names.js";
import * as QZ from "../js/data/quiz.js";
import * as RD from "../js/data/riddles.js";

let bad = 0;
const ng = (...a) => { console.log("NG", ...a); bad++; };
const plain = (s) => String(s).replace(/([^{}\s]+)\{[~=]?([^{}]+)\}/g, "$2").replace(/\s/g, "");
const kata2hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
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
for (const [name, pool] of Object.entries(RD)) {
  if (!Array.isArray(pool)) continue;
  const seen = new Set();
  pool.forEach((d, i) => {
    const text = d.hints ? d.hints.join("/") : `${d.kind}:${d.word}`;
    const where = `${name}[${i}] ${plain(text)}`;
    if (seen.has(text)) ng(where, "同じ 問題"); seen.add(text);
    checkChoices(where, d.a, d.x);
    if (d.kind) {
      const want = kata2hira(plain(NAMES[d.a]));
      const got = d.kind === "join" ? d.word : d.kind === "flip" ? [...d.word].reverse().join("") : (() => { const at = d.word.lastIndexOf(d.del); return at < 0 ? "?" : d.word.slice(0, at) + d.word.slice(at + d.del.length); })();
      if (got !== want) ng(where, `答えの 読み「${want}」と ちがう: ${got}`);
      for (const o of d.x) if (kata2hira(plain(NAMES[o])) === got) ng(where, "まちがいの 選択肢も 同じ 読み:", o);
    }
  });
  console.log(name, pool.length); total += pool.length;
}
console.log(bad ? `NG: ${bad}` : "OK", "問題の 数:", total);
process.exit(bad ? 1 : 0);
