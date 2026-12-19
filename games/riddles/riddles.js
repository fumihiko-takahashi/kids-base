// なぞなぞ（前もって 作った 問題 js/data/riddles.js から 出す）
// - 問題を 読み上げて、読み終わってから 3つの 絵の 選択肢を 出す（まず 考えてから 選ぶ）。
// - ヒントは 少しずつ：「ヒント」ボタン（まちがいに 数えない）と、まちがえた とき に 1つずつ。
// - 正解の あとは「どの ことばの 見方が 変わったか」を 絵と 一言で 見せる（名前の 中の 音を 光らせる・逆さに 並べる・同じ 音の 二つの もの）。
import { runGame } from "../../js/core/game.js";
import { speak, speechDone } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, shuffle, later } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
import { RIDDLE_LEVELS } from "../../js/data/riddles.js";

const ic = (name) => iconHTML(`svg:${name}`);

/** 選択肢・説明の 絵（"#7"・"#1と5" は 数） */
const pic = (icon, cls = "") => (icon.startsWith("#")
  ? `<span class="rnum ${cls}${icon.length > 3 ? " wide" : ""}">${icon.slice(1)}</span>`
  : `<span class="rpic ${cls}">${ic(icon)}</span>`);
const isNum = (c) => c.icon.startsWith("#");
const choiceLabel = (c) => (isNum(c) ? pic(c.icon) : `${pic(c.icon)}<span class="rlabel">${c.label}</span>`);
// 数の 読み上げ（数字の まま だと 7＝しち・4＝し などと 読みが ゆれるので、漢字と 読みで 渡す）
const NUM_SPEECH = { 1: "一{=いち}", 2: "二{=に}", 3: "三{=さん}", 4: "四{=よん}", 5: "五{=ご}", 6: "六{=ろく}", 7: "七{=なな}", 8: "八{=はち}", 9: "九{=きゅう}", 10: "十{=じゅう}" };
const numSpeech = (c) => c.icon.slice(1).replace(/\d+/g, (d) => NUM_SPEECH[d]);

/** 拍の タイル。marks の 中の 音を 光らせる */
function tilesHTML(tiles, marks = []) {
  const cls = (i) => { const k = marks.findIndex(([a, n]) => i >= a && i < a + n); return k < 0 ? "" : ` on on${k}`; };
  return `<span class="rtiles">${tiles.map((t, i) => `<span class="rtile${cls(i)}">${t}</span>`).join("")}</span>`;
}

/** 正解の あとに 見せる 絵と 一言 */
function noteHTML(r) {
  const s = r.show || {};
  let art = "";
  if (s.pair) {
    art = `<div class="rpair">${s.pair.map((p) => `<span class="ritem">${p.text ? `<span class="rnum">${p.text}</span>` : pic(p.icon)}<span class="rlabel">${p.label}</span></span>`).join(`<span class="req">＝</span>`)}</div>`;
  } else if (s.tiles) {
    art = `<div class="rpart">${tilesHTML(s.tiles, s.marks)}<span class="rarrow">▶</span>${pic(r.answer.icon)}</div>`;
  } else if (s.from) {
    const n = s.from.length;
    art = `<div class="rflip">${tilesHTML(s.from)}<span class="rarrow">${ic("arrow-down")}</span>${tilesHTML(s.to, [[0, n]])}</div>
      <div class="rpart">${pic(r.answer.icon)}</div>`;
  } else {
    art = `<div class="rpart">${pic(r.answer.icon, "big")}</div>`;
  }
  return `${art}<p class="rexplain">${r.explain}</p>`;
}

function riddleQ(r) {
  let shown = 0; // 見せた ヒントの 数
  let hintBox = null, hintBtn = null;
  const reveal = () => {
    if (!hintBox || shown >= r.hints.length) return "";
    const text = r.hints[shown++];
    hintBox.appendChild(el("li", { class: "rhint" }, text));
    if (shown >= r.hints.length && hintBtn) hintBtn.disabled = true;
    return text;
  };
  const choices = shuffle([r.answer, ...r.others]);
  const numbers = choices.every(isNum);
  return {
    speech: r.q,
    prompt: `<span class="rq">${r.q}</span>`,
    choiceClass: "pics",
    choices: choices.map((c) => ({ value: c.icon, label: choiceLabel(c) })),
    // 数だけの 選択肢は 1つずつ 光らせて 読む（文字が 読めなくても 選べる ように）
    readChoices: numbers ? choices.map(numSpeech) : undefined,
    answer: r.answer.icon,
    deferChoices: true,
    // まちがえたら 次の ヒントを 1つ（読み上げも）
    wrongSpeech: () => (shown < r.hints.length ? `ヒント。${r.hints[shown]}` : ""),
    onWrong: () => reveal(),
    correctSpeech: r.explain,
    correctNote: noteHTML(r),
    // 正解の あとは ヒントを 押せない（解説の 読み上げが 切れる）
    onCorrect: () => { if (hintBtn) hintBtn.disabled = true; },
    render(stage, ctx) {
      stage.appendChild(el("div", { class: "rbubble" }, ic("game-riddle")));
      hintBox = el("ul", { class: "rhints" });
      // 問題を 読み終わる まで ヒントは 押せない（読み上げが 途中で 切れて、選択肢も 早く 出て しまう）
      hintBtn = el("button", { class: "mini-btn", disabled: "" }, "ヒント");
      hintBtn.addEventListener("click", () => {
        sound.tap();
        const t = reveal();
        if (t) speak(t);
      });
      stage.append(hintBtn, hintBox);
      // 問題を 読み終わってから 選択肢を 出す（よく 聞いて 考えてから 選ぶ）
      const ready = () => { ctx.ready(); if (shown < r.hints.length) hintBtn.disabled = false; };
      later(() => speechDone().then(() => later(ready, 200)), 50);
    },
  };
}

/** 同じ 回に 出すと こまる 2問：片方の 答え（絵）が もう片方の まちがいの 選択肢（前の 答えに 引っぱられる）。数は 問題ごとに 意味が ちがうので 見ない */
const leads = (a, b) => !isNum(b.answer) && a.others.some((o) => o.icon === b.answer.icon);
const clash = (a, b) => leads(a, b) || leads(b, a);
const FRAME_MAX = 2; // 同じ 言い回しの 型は 2問まで（RIDDLES.md 第5節8：仕組み・言い回しを 続けない）

/** れべるの 問題から n問。毎回 ちがう 組み合わせ。ぶつかる 問題・同じ 型の 続きを さける（足りなければ ゆるめる） */
function pickRiddles(pool, n) {
  const out = [];
  const ok = (r, strict) => !out.includes(r) && (!strict || (!out.some((o) => clash(o, r)) && (!r.frame || out.filter((o) => o.frame === r.frame).length < FRAME_MAX)));
  const order = shuffle(pool);
  for (const strict of [true, false]) for (const r of order) if (out.length < n && ok(r, strict)) out.push(r);
  return shuffle(out);
}
const fromPool = (pool) => (n) => pickRiddles(pool, n).map(riddleQ);

runGame("riddles", Object.fromEntries(Object.entries(RIDDLE_LEVELS).map(([id, pool]) => [id, { questionCount: 5, makeQuestions: fromPool(pool) }])));
