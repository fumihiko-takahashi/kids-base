// きまりを みつけよう（ろんりてき すいろん）
// もんだいの つくりかたは logic.js。ここは え と うごき。
import { runGame } from "../../js/core/game.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el } from "../../js/core/util.js";
import * as L from "./logic.js";

// ---------- え ----------
const SHAPE_PATH = {
  circle: '<circle cx="20" cy="20" r="16"/>',
  triangle: '<path d="M20 4 L36.5 34 L3.5 34 Z"/>',
  square: '<rect x="5" y="5" width="30" height="30" rx="4"/>',
  star: '<path d="M20 3 L24.7 14.6 L37 15.2 L27.4 23.1 L30.6 35.2 L20 28.3 L9.4 35.2 L12.6 23.1 L3 15.2 L15.3 14.6 Z"/>',
  heart: '<path d="M20 35 C6 25 2 17 7 10 C11 5 18 6 20 12 C22 6 29 5 33 10 C38 17 34 25 20 35 Z"/>',
};
const SCALE = [0.42, 0.62, 0.82, 1];
const POS = { 1: [[20, 20]], 2: [[12, 20], [28, 20]], 3: [[12, 13], [28, 13], [20, 28]], 4: [[12, 12], [28, 12], [12, 28], [28, 28]], 5: [[11, 11], [29, 11], [20, 20], [11, 29], [29, 29]], 6: [[10, 12], [20, 12], [30, 12], [10, 28], [20, 28], [30, 28]] };
const hex = (id) => L.COLORS.find((c) => c.id === id).hex;

/** トークンの え（SVG） */
function tokSVG(t) {
  const fill = `fill="${hex(t.color)}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"`;
  const n = Math.min(t.count || 1, 6);
  const s = n > 1 ? (n > 4 ? 0.3 : 0.4) : SCALE[t.size];
  const body = POS[n].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-20 -20)" ${fill}>${SHAPE_PATH[t.shape]}</g>`).join("");
  return `<svg class="tok" viewBox="0 0 40 40" aria-hidden="true">${body}</svg>`;
}
const qCell = () => `<span class="cell q">？</span>`;

/** ならび（くりかえしの まとまりごとに いろの おびを つけられる） */
function rowEl(seq, { hole = -1, tail = false } = {}) {
  const row = el("div", { class: "pat-row" });
  seq.forEach((t, i) => row.appendChild(el("span", { class: "cell" + (i === hole ? " q" : "") }, i === hole ? "？" : tokSVG(t))));
  if (tail) row.insertAdjacentHTML("beforeend", qCell());
  return row;
}
/** せいかいの あと：？を うめて、くりかえしの ひとまとまりごとに おびを つける */
function fillAndBand(row, answer, unitLen) {
  const q = row.querySelector(".cell.q");
  if (q) { q.classList.remove("q"); q.classList.add("fill"); q.innerHTML = tokSVG(answer); }
  if (unitLen) [...row.children].forEach((c, i) => { c.classList.add(`band${Math.floor(i / unitLen) % 2}`); if (i % unitLen === 0) c.classList.add("band-start"); });
}

const say = (seq, dim) => seq.map((t) => L.tokName(t, dim)).join("、");
const choiceOf = (cs) => cs.map((t) => ({ value: L.tokKey(t), label: tokSVG(t) }));

// ---------- もんだい ----------
function nextQ(opts) {
  const q = L.nextQuestion(opts);
  let row = null;
  return {
    speech: `${say(q.seq, q.dim)}。 つぎは なにかな？`,
    prompt: `つぎは どれ？<span class="hint">くりかえしの きまりを 見{み}つけてね</span>`,
    choiceClass: "toks",
    choices: choiceOf(q.choices),
    answer: L.tokKey(q.answer),
    correctSpeech: `${q.unitName.length}つずつ くりかえして いるね`,
    render(stage) { row = rowEl(q.seq, { tail: true }); stage.append(row); },
    onCorrect() { fillAndBand(row, q.answer, q.unitLen); },
  };
}

function missingQ(opts) {
  const q = L.missingQuestion(opts);
  let row = null;
  return {
    speech: "ぬけている ところに はいるのは どれかな？",
    prompt: `？に 入{はい}るのは どれ？<span class="hint">まえと うしろを 見{み}てね</span>`,
    choiceClass: "toks",
    choices: choiceOf(q.choices),
    answer: L.tokKey(q.answer),
    render(stage) { row = rowEl(q.seq, { hole: q.hole }); stage.append(row); },
    onCorrect() { fillAndBand(row, q.answer, q.unitLen); },
  };
}

function growQ() {
  const q = L.growQuestion();
  let row = null;
  return {
    speech: q.dim === "size" ? "だんだん かわって いくよ。つぎは どれかな？" : "だんだん ふえて いくよ。つぎは どれかな？",
    prompt: `つぎは どれ？<span class="hint">${q.dim === "size" ? "大{おお}きさが どう かわって いるかな" : "数{かず}が どう かわって いるかな"}</span>`,
    choiceClass: "toks",
    choices: choiceOf(q.choices),
    answer: L.tokKey(q.answer),
    correctSpeech: q.dim === "size" ? "おおきさが じゅんばんに かわって いるね" : "ひとつずつ ふえて いるね",
    render(stage) { row = rowEl(q.seq, { tail: true }); row.classList.add("grow"); stage.append(row); },
    onCorrect() { fillAndBand(row, q.answer, 0); },
  };
}

const FEATURE = { color: (v) => L.COLORS.find((c) => c.id === v).name, shape: (v) => L.SHAPES.find((s) => s.id === v).name, size: (v) => (v === 3 ? "おおきい" : "ちいさい") };
function oddQ() {
  const q = L.oddQuestion();
  const common = FEATURE[q.key](q.same);
  return {
    speech: "ひとつだけ なかまじゃ ない ものは どれかな？",
    prompt: `なかまはずれは どれ？<span class="hint">色{いろ}・形{かたち}・大{おお}きさを よく 見{み}てね</span>`,
    choiceClass: "toks four",
    choices: q.items.map((t, i) => ({ value: i, label: tokSVG(t) })),
    answer: q.answer,
    correctSpeech: `ほかは みんな ${common} だね`,
    onCorrect() {
      const fb = document.querySelector(".feedback");
      if (fb) fb.textContent = `ほかは みんな「${common}」`;
    },
  };
}

function analogyQ() {
  const q = L.analogyQuestion();
  let slot = null;
  return {
    speech: "うえの ように かわると、したは どう なるかな？",
    prompt: `同{おな}じ ように かわると？<span class="hint">上{うえ}の へんかを 下{した}にも</span>`,
    choiceClass: "toks",
    choices: choiceOf(q.choices),
    answer: L.tokKey(q.answer),
    render(stage) {
      const box = el("div", { class: "analogy" });
      box.innerHTML = `<div class="pair"><span class="cell">${tokSVG(q.A)}</span><span class="arrow">→</span><span class="cell">${tokSVG(q.A2)}</span></div>
        <div class="pair"><span class="cell">${tokSVG(q.B)}</span><span class="arrow">→</span><span class="cell q">？</span></div>`;
      slot = box.querySelector(".cell.q");
      stage.append(box);
    },
    onCorrect() { slot.classList.remove("q"); slot.classList.add("fill"); slot.innerHTML = tokSVG(q.answer); },
  };
}

function abstractQ() {
  const q = L.abstractQuestion();
  return {
    speech: "いろの ならびと おなじ きまりの かたちの ならびは どれかな？",
    prompt: `同{おな}じ きまりは どれ？<span class="hint">色{いろ}と 形{かたち}で もの は ちがうけど、きまりは 同{おな}じ</span>`,
    choiceClass: "rows",
    choices: q.rows.map((r) => ({ value: r.unitName, label: rowEl(r.seq).outerHTML })),
    answer: q.unitName,
    correctSpeech: "おなじ くりかえしの きまり だね",
    render(stage) {
      const r = rowEl(q.sample);
      r.classList.add("sample");
      stage.append(r);
    },
    onCorrect() {
      const len = q.unitName.length;
      const right = [...document.querySelectorAll(".choices .choice")].find((b) => b.classList.contains("correct"));
      [document.querySelector(".pat-row.sample"), right && right.querySelector(".pat-row")].forEach((row) => row && fillAndBand(row, null, len));
    },
  };
}

// ---------- きまりを つくろう（じゆう） ----------
// すきな ものを ならべて、くりかえしが できたら いっしょに よろこぶ。せいかいは ない。2つ つくれたら おわり。
const PALETTE = [L.tok({ color: "red", shape: "circle" }), L.tok({ color: "blue", shape: "triangle" }), L.tok({ color: "yellow", shape: "star" }), L.tok({ color: "green", shape: "square" })];
const PITCH = [523, 659, 784, 988];
function makeExplore({ stage, promptText, speakBtn, feedback }, done) {
  promptText.innerHTML = `じぶんで きまりを つくろう！<span class="hint">下{した}の ボタンで ならべてね。くりかえしが できたら 教{おし}えるよ</span>`;
  const intro = "すきな ものを ならべて、くりかえしの きまりを つくって みよう";
  speak(intro);
  speakBtn.onclick = () => speak(intro);
  const seq = [];
  const made = new Set();
  const row = el("div", { class: "pat-row build" });
  const pal = el("div", { class: "palette" });
  const tools = el("div", { class: "tools" });
  const draw = () => {
    row.innerHTML = seq.length ? seq.map((t) => `<span class="cell">${tokSVG(t)}</span>`).join("") : `<span class="empty">ここに ならぶよ</span>`;
    const r = L.findRepeat(seq);
    if (r && seq.length >= r.p * 2) {
      [...row.children].forEach((c, i) => { c.classList.add(`band${Math.floor(i / r.p) % 2}`); if (i % r.p === 0) c.classList.add("band-start"); });
      return r;
    }
    return null;
  };
  PALETTE.forEach((t, i) => {
    const b = el("button", { class: "choice pal" }, tokSVG(t));
    b.addEventListener("click", () => {
      if (seq.length >= 12) return;
      seq.push(t);
      sound.note(PITCH[i]);
      const r = draw();
      if (r) {
        const key = r.name;
        feedback.className = "feedback good";
        feedback.textContent = `「${r.name}」の きまり！ ${r.p}つずつ くりかえし`;
        if (!made.has(key) && seq.length === r.p * 2) {
          made.add(key);
          sound.correct();
          speak(`${r.p}つずつ くりかえす きまり が できたね！`);
          if (made.size >= 2) { feedback.textContent += "　2つ できたね！"; setTimeout(done, 2200); }
        }
      } else { feedback.className = "feedback"; feedback.textContent = made.size ? `つくった きまり ${made.size}こ。ちがう きまりも つくれるかな？` : ""; }
    });
    pal.appendChild(b);
  });
  const undo = el("button", { class: "ctl" }, "⌫ 消{け}す");
  const clear = el("button", { class: "ctl" }, "全部{ぜんぶ} 消{け}す");
  undo.addEventListener("click", () => { seq.pop(); sound.tap(); draw(); });
  clear.addEventListener("click", () => { seq.length = 0; sound.tap(); draw(); feedback.textContent = ""; });
  tools.append(undo, clear);
  draw();
  stage.append(row, pal, tools);
}

// ---------- れべる ----------
const many = (fn) => (n) => Array.from({ length: n }, (_, i) => fn(i));
runGame("patterns", {
  "1": { questionCount: 5, makeQuestions: many((i) => nextQ({ dim: "color", units: i < 2 ? ["AB"] : ["AB", "AAB", "ABB"] })) },
  "2": { questionCount: 5, makeQuestions: many((i) => nextQ({ dim: "shape", units: i < 2 ? ["AB", "AAB"] : ["AAB", "ABB", "ABC"] })) },
  "3": { questionCount: 5, makeQuestions: many((i) => missingQ({ units: i < 2 ? ["AB", "AAB", "ABB"] : ["AAB", "ABB", "ABC", "AABB"] })) },
  "4": { questionCount: 5, makeQuestions: many(() => growQ()) },
  "5": { questionCount: 5, makeQuestions: many(() => oddQ()) },
  "6": { questionCount: 5, makeQuestions: many(() => analogyQ()) },
  "7": { questionCount: 5, makeQuestions: many(() => abstractQ()) },
  "8": { explore: makeExplore, exploreDone: "きまりを 2つ つくれたね！" },
});
