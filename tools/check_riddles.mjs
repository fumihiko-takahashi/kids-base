// なぞなぞ（js/data/riddles.js）を 機械的に 点検する。つかいかた：node tools/check_riddles.mjs
// - 絵（アイコン）が あるか、答えと まちがいの 選択肢が 重ならないか、れべるの 中で 答えが 重ならないか
// - 名前の 中（tiles + marks）：光らせる 音を つなぐと 答えの 読みに なるか。まちがいの 選択肢が 同じ 言葉の 中に かくれて いないか（別解）
// - 逆さ読み（from → to）：from を 逆に すると to に なり、to が 答えの 読みか。まちがいの 選択肢が 同じ 操作で できないか
// - 記法の かっこが そろっているか
import { RIDDLE_LEVELS } from "../js/data/riddles.js";
import { hasIcon } from "../js/core/icon.js";

const hira = (s) => String(s).replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
let bad = 0;
const ng = (r, msg) => { console.log(`NG ${r.id}: ${msg}`); bad++; };
const iconOk = (c) => (c.icon.startsWith("#") ? /^#\d+$/.test(c.icon) : hasIcon(c.icon));
const texts = (r) => [r.q, r.explain, ...r.hints, r.answer.label, ...r.others.map((o) => o.label), ...((r.show && r.show.pair) || []).map((p) => p.label)];

for (const [lv, list] of Object.entries(RIDDLE_LEVELS)) {
  const seen = new Set();
  if (list.length < 5) console.log(`NG level ${lv}: 問題が 5問より 少ない`), bad++;
  for (const r of list) {
    if (seen.has(r.answer.reading)) ng(r, `れべる ${lv} で 答え「${r.answer.reading}」が 重なる`);
    seen.add(r.answer.reading);
    for (const c of [r.answer, ...r.others]) if (!iconOk(c)) ng(r, `絵が ない：${c.icon}`);
    if (r.others.length !== 2) ng(r, "まちがいの 選択肢は 2つ");
    const all = [r.answer, ...r.others];
    if (new Set(all.map((c) => c.icon)).size !== 3 || new Set(all.map((c) => c.reading)).size !== 3) ng(r, "選択肢が 重なる");
    if (!r.hints || !r.hints.length) ng(r, "ヒントが ない");
    for (const t of texts(r)) if ((t.match(/\{/g) || []).length !== (t.match(/\}/g) || []).length) ng(r, `かっこ：${t}`);
    const s = r.show || {};
    if (s.tiles) {
      const word = hira(s.tiles.join(""));
      const parts = s.marks.map(([a, n]) => hira(s.tiles.slice(a, a + n).join("")));
      const key = hira(s.key || r.answer.reading);
      if (s.marks.length === 1 && parts[0] !== key) ng(r, `「${word}」の ${parts[0]} は ${key} と ちがう`);
      if (s.marks.length > 1 && hira(r.answer.reading) === parts.join("")) ng(r, "2つの 区切りは 答えと べつ");
      for (const o of r.others) if (!o.icon.startsWith("#") && word.includes(hira(o.reading))) ng(r, `別解：「${word}」に ${o.reading} も かくれている`);
    }
    if (s.from) {
      const rev = [...s.from].reverse().join("");
      if (hira(rev) !== hira(s.to.join(""))) ng(r, `逆さ：${s.from.join("")} → ${rev}（to は ${s.to.join("")}）`);
      if (hira(s.to.join("")) !== hira(r.answer.reading)) ng(r, `逆さの 結果 ${s.to.join("")} が 答え ${r.answer.reading} と ちがう`);
      for (const o of r.others) {
        const or = [...hira(o.reading)].reverse().join("");
        if (or === hira(s.from.join("")) || (s.from.join("") === s.to.join("") && or === hira(o.reading))) ng(r, `別解：${o.reading} も 同じ 操作で 成り立つ`);
      }
    }
  }
}
console.log(bad ? `NG: ${bad}` : `OK（${Object.entries(RIDDLE_LEVELS).map(([k, v]) => `れべる${k}: ${v.length}問`).join("、")}）`);
process.exit(bad ? 1 : 0);
