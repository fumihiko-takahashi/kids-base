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

/** 選択肢・説明の 絵（"#7" は 数） */
const pic = (icon, cls = "") => (icon.startsWith("#")
  ? `<span class="rnum ${cls}">${icon.slice(1)}</span>`
  : `<span class="rpic ${cls}">${ic(icon)}</span>`);
const choiceLabel = (c) => (c.icon.startsWith("#") ? pic(c.icon) : `${pic(c.icon)}<span class="rlabel">${c.label}</span>`);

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
  return {
    speech: r.q,
    prompt: `<span class="rq">${r.q}</span>`,
    choiceClass: "pics",
    choices: choices.map((c) => ({ value: c.icon, label: choiceLabel(c) })),
    answer: r.answer.icon,
    deferChoices: true,
    // まちがえたら 次の ヒントを 1つ（読み上げも）
    wrongSpeech: () => (shown < r.hints.length ? `ヒント。${r.hints[shown]}` : ""),
    onWrong: () => reveal(),
    correctSpeech: r.explain,
    correctNote: noteHTML(r),
    render(stage, ctx) {
      stage.appendChild(el("div", { class: "rbubble" }, ic("game-riddle")));
      hintBox = el("ul", { class: "rhints" });
      hintBtn = el("button", { class: "mini-btn" }, "ヒント");
      hintBtn.addEventListener("click", () => {
        sound.tap();
        const t = reveal();
        if (t) speak(t);
      });
      stage.append(hintBtn, hintBox);
      // 問題を 読み終わってから 選択肢を 出す（よく 聞いて 考えてから 選ぶ）
      later(() => speechDone().then(() => later(ctx.ready, 200)), 50);
    },
  };
}

/** れべるの 問題から n問（答えが 重ならない。毎回 ちがう 組み合わせ） */
const fromPool = (pool) => (n) => shuffle(pool).slice(0, n).map(riddleQ);

runGame("riddles", Object.fromEntries(Object.entries(RIDDLE_LEVELS).map(([id, pool]) => [id, { questionCount: 5, makeQuestions: fromPool(pool) }])));
