// なぞなぞ：たくさんの 問題から 5問 ランダムに 出す。問題は js/data/riddles.js。
// - ヒントは カードに して 見せ、読み上げる（字が 読めなくても あそべる）
// - 音の なぞなぞ・言葉の まほう・とんち は 名前の 音で 考えるので、選択肢の 名前を 1つずつ 読み上げる
import { runGame } from "../../js/core/game.js";
import { el } from "../../js/core/util.js";
import { drawN, mixChoices, nameOf, showSay } from "../../js/core/quizkit.js";
import { RIDDLE_EASY, RIDDLE_TWO, RIDDLE_THREE, RIDDLE_SOUND, RIDDLE_MAGIC, RIDDLE_WIT } from "../../js/data/riddles.js";

/** ヒントの カード（1、2、3 の 番号つき。1つだけの ときは 番号なし） */
function hintCards(stage, hints) {
  const box = el("div", { class: "hints" + (hints.length === 1 ? " one" : "") });
  hints.forEach((h, i) => {
    const card = el("div", { class: "hint-card" }, `${hints.length > 1 ? `<span class="no">${i + 1}</span>` : ""}<span class="ht">${h}</span>`);
    card.style.animationDelay = `${i * 0.25}s`;
    box.appendChild(card);
  });
  stage.appendChild(box);
}

/** ヒントの なぞなぞ（ヒントを 合わせて 答えを 決める） */
function hintQuestion(d, { readNames = false, ask = "なあに？" } = {}) {
  const { answer, all, cls } = mixChoices(d.a, d.x);
  const say = d.say || `${nameOf(d.a)}！`;
  const wit = d.hints.length === 1;
  return {
    speech: wit ? d.hints[0] : `なぞなぞ だよ。 ${d.hints.join("。 ")}。 ${ask}`,
    prompt: wit ? "とんち なぞなぞ" : `なぞなぞ ${ask}`,
    render: (stage) => { hintCards(stage, d.hints); },
    choiceClass: cls,
    choices: all.map((c) => ({ value: c.value, label: c.label })),
    answer: answer.value,
    readChoices: readNames ? all.map((c) => c.read) : undefined,
    correctSpeech: say,
    onCorrect() { showSay(say); },
  };
}

/** 言葉の まほう：音を つなげる・とる・反対から 読む */
const tiles = (s, del = "") => {
  // del（とる 音）は 言葉の 終わりか 途中の 1か所。その 音の タイルに ✕ を つける
  const at = del ? s.lastIndexOf(del) : -1;
  return [...s].map((ch, i) => `<span class="kt${at >= 0 && i >= at && i < at + del.length ? " del" : ""}" data-raw>${ch}</span>`).join("");
};
function magicQuestion(d) {
  const { answer, all, cls } = mixChoices(d.a, d.x);
  let speech, show;
  if (d.kind === "join") {
    const parts = [...d.word];
    speech = `${parts.map((p) => `「${p}」`).join(" ")}。 つなげると 何{=なに}に なる？`;
    show = parts.map((p) => `<span class="kt" data-raw>${p}</span>`).join(`<span class="op">＋</span>`);
  } else if (d.kind === "drop") {
    speech = `「${d.word}」から 「${d.del}」を とると 何{=なに}に なる？`;
    show = tiles(d.word, d.del);
  } else {
    speech = `「${d.word}」を 反対{~はんたい}から 読{よ}むと 何{=なに}に なる？`;
    show = `${tiles(d.word)}<span class="op flip">⇄</span>`;
  }
  const title = { join: "音{おと}を つなげると？", drop: "音{おと}を とると？", flip: "反対{~はんたい}から 読{よ}むと？" }[d.kind];
  const say = `${nameOf(d.a)}！`;
  return {
    speech,
    prompt: title,
    render: (stage) => { stage.appendChild(el("div", { class: "magic" }, show)); },
    choiceClass: cls,
    choices: all.map((c) => ({ value: c.value, label: c.label })),
    answer: answer.value,
    readChoices: all.map((c) => c.read),
    correctSpeech: say,
    onCorrect() { showSay(say); },
  };
}

const level = (key, pool, fn) => ({ questionCount: 5, makeQuestions: (n) => drawN(`riddle:${key}`, pool, n).map(fn) });

runGame("riddle", {
  "1": level("1", RIDDLE_EASY, (d) => hintQuestion(d)),
  "2": level("2", RIDDLE_TWO, (d) => hintQuestion(d)),
  "3": level("3", RIDDLE_THREE, (d) => hintQuestion(d)),
  "4": level("4", RIDDLE_SOUND, (d) => hintQuestion(d, { readNames: true, ask: "どれかな？" })),
  "5": level("5", RIDDLE_MAGIC, magicQuestion),
  "6": level("6", RIDDLE_WIT, (d) => hintQuestion(d, { readNames: true })),
});
