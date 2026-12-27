// きまりを みつけよう（ろんりてき すいろん）
// もんだいの つくりかたは logic.js。ここは え と うごき。
import { runGame } from "../../js/core/game.js";
import { speak, speechDone } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el } from "../../js/core/util.js";
import * as L from "./logic.js";
import { tokSVG } from "../../js/core/tokens.js";
import { animal } from "../../js/data/story-art.js";
import { shuffle, pick, later, capHTML } from "../../js/core/util.js";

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
    speech: `${say(q.seq, q.dim)}。 次{~つぎ}は 何{=なに}かな？`,
    prompt: `次{~つぎ}は どれ？<span class="hint">繰{~く}り返{~かえ}しの きまりを 見{み}つけてね</span>`,
    choiceClass: "toks",
    choices: choiceOf(q.choices),
    answer: L.tokKey(q.answer),
    correctSpeech: `${q.unitName.length}つずつ 繰{~く}り返{~かえ}して いるね`,
    render(stage) { row = rowEl(q.seq, { tail: true }); stage.append(row); },
    onCorrect() { fillAndBand(row, q.answer, q.unitLen); },
  };
}

function missingQ(opts) {
  const q = L.missingQuestion(opts);
  let row = null;
  return {
    speech: "抜{~ぬ}けている ところに 入{はい}るのは どれかな？",
    prompt: `？に 入{はい}るのは どれ？<span class="hint">前{まえ}と 後{うし}ろを 見{み}てね</span>`,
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
    speech: q.dim === "size" ? "だんだん 変{~か}わって いくよ。次{~つぎ}は どれかな？" : "だんだん 増{~ふ}えて いくよ。次{~つぎ}は どれかな？",
    prompt: `次{~つぎ}は どれ？<span class="hint">${q.dim === "size" ? "大{おお}きさが どう 変{~か}わって いるかな" : "数{=かず}が どう 変{~か}わって いるかな"}</span>`,
    choiceClass: "toks",
    choices: choiceOf(q.choices),
    answer: L.tokKey(q.answer),
    correctSpeech: q.dim === "size" ? "大{おお}きさが 順番{~じゅんばん}に 変{~か}わって いるね" : "一{ひと}つずつ 増{~ふ}えて いるね",
    render(stage) { row = rowEl(q.seq, { tail: true }); row.classList.add("grow"); stage.append(row); },
    onCorrect() { fillAndBand(row, q.answer, 0); },
  };
}

const FEATURE = { color: (v) => L.COLORS.find((c) => c.id === v).name, shape: (v) => L.SHAPES.find((s) => s.id === v).name, size: (v) => (v === 3 ? "大{おお}きい" : "小{ちい}さい") };
function oddQ() {
  const q = L.oddQuestion();
  const common = FEATURE[q.key](q.same);
  return {
    speech: "一{ひと}つだけ 仲間{~なかま}じゃ ない ものは どれかな？",
    prompt: `仲間外{~なかまはず}れは どれ？<span class="hint">色{いろ}・形{かたち}・大{おお}きさを よく 見{み}てね</span>`,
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
    speech: "上{うえ}の ように 変{~か}わると、下{した}は どう なるかな？",
    prompt: `同{おな}じ ように 変{~か}わると？<span class="hint">上{うえ}の 変化{~へんか}を 下{した}にも</span>`,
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
    speech: "色{いろ}の 並{~なら}びと 同{おな}じ きまりの 形{かたち}の 並{~なら}びは どれかな？",
    prompt: `同{おな}じ きまりは どれ？<span class="hint">色{いろ}と 形{かたち}で もの は ちがうけど、きまりは 同{おな}じ</span>`,
    choiceClass: "rows",
    choices: q.rows.map((r) => ({ value: r.unitName, label: rowEl(r.seq).outerHTML })),
    answer: q.unitName,
    correctSpeech: "同{おな}じ 繰{~く}り返{~かえ}しの きまり だね",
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
  promptText.innerHTML = `自分{~じぶん}で きまりを 作{~つく}ろう！<span class="hint">下{した}の ボタンで 並{~なら}べてね。繰{~く}り返{~かえ}しが できたら 教{おし}えるよ</span>`;
  const intro = "好{~す}きな ものを 並{~なら}べて、繰{~く}り返{~かえ}しの きまりを 作{~つく}って みよう";
  speak(intro);
  speakBtn.onclick = () => speak(intro);
  const seq = [];
  const made = new Set();
  const row = el("div", { class: "pat-row build" });
  const pal = el("div", { class: "palette" });
  const tools = el("div", { class: "tools" });
  const draw = () => {
    row.innerHTML = seq.length ? seq.map((t) => `<span class="cell">${tokSVG(t)}</span>`).join("") : `<span class="empty">ここに 並{~なら}ぶよ</span>`;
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
        feedback.textContent = `「${r.name}」の きまり！ ${r.p}つずつ 繰{~く}り返{~かえ}し`;
        if (!made.has(key) && seq.length === r.p * 2) {
          made.add(key);
          sound.correct();
          speak(`${r.p}つずつ 繰{~く}り返{~かえ}す きまり が できたね！`);
          if (made.size >= 2) { feedback.textContent += "　2つ できたね！"; setTimeout(done, 2200); }
        }
      } else { feedback.className = "feedback"; feedback.textContent = made.size ? `作{~つく}った きまり ${made.size}個{こ}。違{~ちが}う きまりも 作{~つく}れるかな？` : ""; }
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

// ---------- 9 だれの いえ？（えんえき：ヒントを あわせて きめる）----------
// 「くまさんの いえは あか」「うさぎさんの いえは あお じゃない」→ のこりから きまる。
// はじめは 2ひき・2けん（ヒント 1つ）、あとは 3びき・3けん（ヒント 2つ）。
// 「みんな ちがう いえに すむ（1ぴきに 1けん）」が まえおき。いつも さいしょに よむ。
// ✕ は「まちがい」の ✕ と まぎれない ように、いえの うえに のせて いえを はいいろに する。
const WHO = { bear: "くまさん", rabbit: "うさぎさん", cat: "ねこさん" };
const HOUSES = { red: { name: "赤{あか}", hex: "#ff6b6b", dark: "#c92a2a" }, blue: { name: "青{あお}", hex: "#4dabf7", dark: "#1864ab" }, yellow: { name: "黄色{きいろ}", hex: "#ffd43b", dark: "#e67700" } };
const houseSVG = (c) => `<svg class="house" viewBox="0 0 60 56" aria-hidden="true"><path d="M6 26 L30 6 L54 26 Z" fill="${HOUSES[c].dark}"/><rect x="11" y="25" width="38" height="27" rx="3" fill="${HOUSES[c].hex}"/><rect x="25" y="35" width="11" height="17" rx="2" fill="#fff" opacity=".85"/></svg>`;
const animalSVG = (k) => `<svg class="who" viewBox="6 12 48 50" aria-hidden="true">${animal(k, 30, 44)}</svg>`;
function houseQ(i) {
  const n = i < 2 ? 2 : 3;
  const kids = shuffle(Object.keys(WHO)).slice(0, n);
  const cols = shuffle(Object.keys(HOUSES)).slice(0, n);
  const home = Object.fromEntries(kids.map((k, j) => [k, cols[j]])); // こたえの くみあわせ
  let clues, ask, answer, askHouse = false;
  if (n === 2) {
    const [a, b] = kids;
    if (i === 0) { clues = [{ who: a, c: home[a], yes: true }]; ask = b; }
    else { const other = cols.find((c) => c !== home[a]); clues = [{ who: a, c: other, yes: false }]; ask = a; }
    answer = home[ask];
  } else {
    const [a, b, c] = kids;
    const kind = i % 3;
    if (kind === 2) {
      // 「どの いえに すんで いる のは だれ？」：2ひきが その いえ では ない
      const x = home[c];
      clues = [{ who: a, c: x, yes: false }, { who: b, c: x, yes: false }];
      ask = x; askHouse = true; answer = c;
    } else {
      // a は X。b は（c の いえ）じゃない → b は のこり、c は …
      clues = [{ who: a, c: home[a], yes: true }, { who: b, c: home[c], yes: false }];
      ask = kind === 0 ? c : b; answer = home[ask];
    }
  }
  const clueSay = clues.map((k) => `${WHO[k.who]}の 家{いえ}は ${HOUSES[k.c].name}${k.yes ? "" : " じゃない"}`).join("。");
  let boxEl = null;
  const qSay = askHouse ? `${HOUSES[ask].name}の 家{いえ}に 住{~す}んで いるのは だれ？` : `${WHO[ask]}の 家{いえ}は どれ？`;
  const q = {
    key: `${i < 2 ? i : 2 + (i % 3)}:${kids.join()}:${cols.join()}`,
    speech: `動物{~どうぶつ}は みんな 違{~ちが}う 家{いえ}に 住{~す}んで いるよ。${clueSay}。${qSay}`,
    deferChoices: true, // ヒントを さいごまで きいてから えらぶ
    prompt: `${qSay}<span class="hint">ヒントを 合{あ}わせて 考{かんが}えよう</span>`,
    choiceClass: "houses",
    choices: askHouse
      ? kids.map((k) => ({ value: k, label: animalSVG(k) + capHTML(WHO[k]) }))
      : cols.map((c) => ({ value: c, label: houseSVG(c) + capHTML(HOUSES[c].name) })),
    answer,
    correctSpeech: askHouse ? `${WHO[answer]}だね` : `${HOUSES[answer].name}の 家{いえ} だね`,
    render(stage, ctx) {
      const box = el("div", { class: "clues" });
      box.append(el("div", { class: "row-homes" }, cols.map((c) => `<span class="home">${houseSVG(c)}<i class="slot"></i></span>`).join("")));
      clues.forEach((k) => box.append(el("div", { class: "clue" + (k.yes ? "" : " no") }, `${animalSVG(k.who)}<span class="arrow">→</span><span class="hx">${houseSVG(k.c)}<b>${k.yes ? "○" : "✕"}</b></span>`)));
      const askRow = el("div", { class: "clue ask" }, askHouse ? `<span class="qm">？</span><span class="arrow">→</span>${houseSVG(ask)}` : `${animalSVG(ask)}<span class="arrow">→</span><span class="qm">？</span>`);
      box.append(askRow);
      stage.append(box);
      // よみあげが ほんとうに おわってから えらべる。せんたくしの 名前は、だした あとに よむ（さきに いれると まつ ところが おわらない）
      const show = () => { ctx.ready(); q.readChoices = askHouse ? kids.map((k) => WHO[k]) : cols.map((c) => HOUSES[c].name); ctx.readAll(); };
      const wait = () => { const p = speechDone(); p.then(() => (speechDone() === p ? later(show, 150) : wait())); };
      later(wait, 60);
      boxEl = box;
    },
    // せいかいの あと：どの いえに だれが すんで いるかを ぜんぶ みせる（りゆうが わかる ように）
    onCorrect() {
      const homes = boxEl && boxEl.querySelectorAll(".row-homes .home .slot");
      if (homes) cols.forEach((c, j) => { const who = kids.find((k) => home[k] === c); homes[j].innerHTML = animalSVG(who); homes[j].classList.add("in"); });
    },
  };
  return q;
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
  "9": { questionCount: 5, makeQuestions: (n) => { const out = []; for (let g = 0; out.length < n && g < 300; g++) { const q = houseQ(out.length); if (!out.some((o) => o.key === q.key)) out.push(q); } return out; } },
  "8": { explore: makeExplore, exploreDone: "きまりを 2つ 作{~つく}れたね！" },
});
