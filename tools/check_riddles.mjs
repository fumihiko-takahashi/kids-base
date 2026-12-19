// なぞなぞ（js/data/riddles.js）を 機械的に 点検する。つかいかた：node tools/check_riddles.mjs
// - 絵（アイコン）が あるか（show の 絵も）、選択肢が 重ならないか、れべるの 中で 答えが 重ならないか
// - 名前の 中（tiles + marks）：光らせる 音を つなぐと 答え（key）の 読みに なるか。
//     数の 答え（"#7"・"#10"・"#1と5"）は、光らせる 音が それぞれ その 数の 読みか（7＝なな/しち など）
//     まちがいの 選択肢が 同じ 言葉の 中に かくれて いないか（別解。数の 選択肢も 読みで 調べる）
// - 逆さ読み（from → to）：from を 逆に すると to に なり、to が 答えの 読みか。まちがいの 選択肢が 同じ 操作で できないか
//     op: "rotate" は 先頭の 音を いちばん うしろへ 回す
// - 選択肢は 3つとも 同じ 種類（絵・数・文字）か。文字の 選択肢は label と reading が あるか
// - 漢字の 形（glyph）：部品と できる 字が あるか（字の 組み立てが 正しいかは 人が 見る）
// - 同じ 音（pair）：2つ 以上 あり、どの label の 読みも 答えの 読みと 同じか
// - 言い回しの 型（frame）を 2問までに しても、5問 選べるか
// - 記法の かっこが そろっているか
// 文字列の 一致は 調べられるが、別解が ないこと・子どもが 納得するかは 試遊で 確かめる（RIDDLES.md 第9節）。
import { RIDDLE_LEVELS } from "../js/data/riddles.js";
import { hasIcon } from "../js/core/icon.js";

const hira = (s) => String(s).replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
/** 記法を 読みに（漢字{よみ}・{~よみ}・{=よみ} → よみ）して ひらがなに */
const reading = (s) => hira(String(s).replace(/[^\s{}]+?\{[~=]?([^{}]+)\}/g, "$1").replace(/\s/g, ""));
const NUM = { 1: ["いち"], 2: ["に"], 3: ["さん"], 4: ["よん", "し"], 5: ["ご"], 6: ["ろく"], 7: ["なな", "しち"], 8: ["はち"], 9: ["きゅう", "く"], 10: ["じゅう", "とお"] };
const digits = (icon) => icon.slice(1).match(/\d+/g).map(Number);
const isNum = (c) => !!c.icon && c.icon.startsWith("#");
const isText = (c) => !c.icon;
const kind = (c) => (isNum(c) ? "num" : isText(c) ? "text" : "icon");
const key = (c) => c.icon || `t:${hira(c.reading)}`;
const FRAME_MAX = 2, PER_GAME = 5;

let bad = 0;
const ng = (r, msg) => { console.log(`NG ${r.id}: ${msg}`); bad++; };
const iconOk = (c) => (isNum(c) ? /^#[1-9]\d?(と[1-9]\d?)*$/.test(c.icon) : isText(c) ? !!c.label && !!c.reading : hasIcon(c.icon));
const texts = (r) => [r.q, r.explain, ...r.hints, r.answer.label, ...r.others.map((o) => o.label), ...((r.show && r.show.pair) || []).map((p) => p.word || p.label)];

for (const [lv, list] of Object.entries(RIDDLE_LEVELS)) {
  const seen = new Set();
  // 型を 2問までに した とき 選べる 数
  const frames = {};
  for (const r of list) if (r.frame) frames[r.frame] = (frames[r.frame] || 0) + 1;
  const room = list.filter((r) => !r.frame).length + Object.values(frames).reduce((a, n) => a + Math.min(n, FRAME_MAX), 0);
  if (room < PER_GAME) console.log(`NG level ${lv}: 型を ${FRAME_MAX}問までに すると ${room}問 しか 選べない`), bad++;
  for (const r of list) {
    if (seen.has(r.answer.reading)) ng(r, `れべる ${lv} で 答え「${r.answer.reading}」が 重なる`);
    seen.add(r.answer.reading);
    for (const c of [r.answer, ...r.others]) if (!iconOk(c)) ng(r, isText(c) ? `文字の 選択肢に label・reading が ない` : `絵が ない：${c.icon}`);
    if (r.others.length !== 2) ng(r, "まちがいの 選択肢は 2つ");
    const all = [r.answer, ...r.others];
    if (new Set(all.map(key)).size !== 3 || new Set(all.map((c) => c.reading)).size !== 3) ng(r, "選択肢が 重なる");
    if (new Set(all.map(kind)).size !== 1) ng(r, "選択肢の 種類（絵・数・文字）が まざっている");
    if (!r.hints || !r.hints.length) ng(r, "ヒントが ない");
    for (const t of texts(r)) if ((t.match(/\{/g) || []).length !== (t.match(/\}/g) || []).length) ng(r, `かっこ：${t}`);
    // 《字|よみ》（漢字の 形を そのまま 見せる）は 漢字の 問題（G）だけ、形も そろえる
    for (const t of texts(r)) {
      const open = (t.match(/《/g) || []).length;
      if (open !== (t.match(/《[^|》]+\|[^》]+》/g) || []).length) ng(r, `《字|よみ》の 書き方：${t}`);
      if (open && r.type !== "G") ng(r, "《字|よみ》は type G の 問題だけ");
    }
    const s = r.show || {};
    if (s.tiles) {
      const word = hira(s.tiles.join(""));
      const parts = s.marks.map(([a, n]) => hira(s.tiles.slice(a, a + n).join("")));
      if (isNum(r.answer)) {
        const ds = digits(r.answer.icon);
        if (ds.length !== parts.length || ds.some((d, i) => !NUM[d].includes(parts[i]))) ng(r, `光らせる 音 ${parts.join("・")} が 数 ${ds.join("・")} の 読みと ちがう`);
      } else {
        // 2つ 光らせる とき（カモ・シカ）は つないで 答えの 読み
        const want = hira(s.key || r.answer.reading);
        if (parts.join("") !== want) ng(r, `「${word}」の ${parts.join("・")} は ${want} と ちがう`);
      }
      for (const o of r.others) {
        const found = isNum(o) ? digits(o.icon).every((d) => NUM[d].some((y) => word.includes(y))) : word.includes(hira(o.reading));
        if (found) ng(r, `別解：「${word}」に ${o.label} も かくれている`);
      }
    }
    if (s.from) {
      const rotate = s.op === "rotate";
      if (s.op && !rotate) ng(r, `知らない 操作：${s.op}`);
      const rev = rotate ? [...s.from.slice(1), s.from[0]].join("") : [...s.from].reverse().join("");
      if (hira(rev) !== hira(s.to.join(""))) ng(r, `${rotate ? "回す" : "逆さ"}：${s.from.join("")} → ${rev}（to は ${s.to.join("")}）`);
      if (hira(s.to.join("")) !== hira(r.answer.reading)) ng(r, `逆さの 結果 ${s.to.join("")} が 答え ${r.answer.reading} と ちがう`);
      const palindrome = hira(s.from.join("")) === hira(s.to.join(""));
      for (const o of r.others) {
        if (rotate) continue; // 回した 結果は 1つに 決まる（答えと 同じかは 上で 調べた）
        const or = [...hira(o.reading)].reverse().join("");
        if (or === hira(s.from.join("")) || (palindrome && or === hira(o.reading))) ng(r, `別解：${o.reading} も 同じ 操作で 成り立つ`);
      }
    }
    if (s.pair) {
      if (s.pair.length < 2) ng(r, "同じ 音の ものは 2つ 以上");
      for (const p of s.pair) {
        if (p.icon && !hasIcon(p.icon)) ng(r, `絵が ない：${p.icon}`);
        const t = p.word || p.label;
        if (reading(t) !== hira(r.answer.reading)) ng(r, `同じ 音：${t} の 読みが 答え ${r.answer.reading} と ちがう`);
      }
    }
    if (s.icon && !hasIcon(s.icon)) ng(r, `絵が ない：${s.icon}`);
    if (s.glyph) {
      // 部品を 組む（木＋一）か、1つの 字を 回す（十 ↷）
      const parts = s.glyph.filter((g) => !/^[＋−↷]$/.test(g));
      const turn = s.glyph.includes("↷");
      if (parts.length < (turn ? 1 : 2) || !s.result || [...s.result].length !== 1) ng(r, "漢字の 形：部品 2つ 以上（回す ときは 1つ）と、できる 字 1つ");
      if (r.type !== "G") ng(r, "glyph は type G の 問題だけ");
    }
  }
  // 同じ 回に 出さない 組（片方の 答えが もう片方の まちがいの 選択肢）。ゲームは これを さけて 選ぶ
  const pairs = [];
  for (const a of list) for (const b of list) if (a !== b && !isNum(b.answer) && a.others.some((o) => key(o) === key(b.answer))) pairs.push(`${a.id}→${b.id}`);
  if (pairs.length) console.log(`れべる ${lv}：いっしょに 出さない 組 ${pairs.join("、")}`);
}
console.log(bad ? `NG: ${bad}` : `OK（${Object.entries(RIDDLE_LEVELS).map(([k, v]) => `れべる${k}: ${v.length}問`).join("、")}）`);
process.exit(bad ? 1 : 0);
