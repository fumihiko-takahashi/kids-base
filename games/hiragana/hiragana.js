// ひらがな（字を 書く・音の ちがいに 気づく・ことばを つなぐ）
// - がめんの ひらがなの 字は data-raw（表記の 設定で かえない。いつも ひらがな）。
// - 字が 読めなくても あそべるように、絵の 名前は 読み上げる。
import { runGame } from "../../js/core/game.js";
import { speak, speechSettled } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, later } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
import { drawN } from "../../js/core/quizkit.js";
import { makeTracer } from "../../js/core/trace.js";
import { KANA_STROKES } from "../../js/data/kana-strokes.js";
import { KANA_WORDS, TRACE_SETS, wordFor, bare, markOf, withMark } from "../../js/data/kana-words.js";
import { makeShiritori, around } from "./shiritori.js";

const ic = (name) => iconHTML(`svg:${name}`);
/** 読み上げに わたす 字・ことば。カタカナに する（ひらがなの「は」「へ」1字は「わ」「え」と 読まれる） */
const snd = (t) => t.replace(/[ぁ-ん]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
const pic = (w) => `<span class="kpic">${iconHTML(w.icon)}</span>`;

// ---------- 1. なぞって 書こう ----------
function traceQ(c) {
  const w = wordFor(c);
  const shown = [...w.k].map((x) => (x === c ? `<b>${x}</b>` : x)).join("");
  let tracer = null, said = 0;
  /** おなじ ひとことを つづけて 言わない */
  const tell = (t) => { const n = Date.now(); if (n - said < 2600) return; said = n; speak(t); };
  return {
    speech: `${w.pre || ""}「${snd(c)}」を 書{か}こう。 ${w.say} の 「${snd(c)}」`,
    prompt: `<span class="tw">${pic(w)}<span class="w" data-raw>${shown}</span></span><span class="hint">光{ひか}る 丸{まる}から、線{せん}を なぞってね</span>`,
    choices: [],
    answer: "ok",
    render(stage, ctx) {
      tracer = makeTracer(KANA_STROKES[c], {
        onStroke: () => sound.tap(),
        onFar: () => tell("光{ひか}る 丸{まる}から 始{~はじ}めよう"),
        onStray: () => { sound.miss(); tell("もう一度{いちど}、この 線{せん}を なぞろう"); },
        onDone: () => later(() => ctx.answer("ok"), 350),
      });
      const demo = el("button", { class: "mini-btn" }, `${ic("point-hand")}お手本{てほん}を 見{み}る`);
      demo.addEventListener("click", () => { sound.tap(); tracer.demo(); });
      stage.append(tracer.el, demo);
      return () => tracer.stop();
    },
    replay: () => tracer && tracer.demo(),
    correctSpeech: `「${snd(c)}」が 書{か}けたね。 ${w.say} の 「${snd(c)}」`,
    holdMs: 1800,
  };
}

// ---------- 2. てんてんの 魔法 ----------
const marked = (w) => [...w.k].filter((c) => markOf(c)).length;
const canMark = (w) => [...w.k].filter((c) => withMark(bare(c), "゛")).length; // てんてんを つけられる 字の 数
const hasMaru = (w) => [...w.k].some((c) => markOf(c) === "゜");
// だんだん：1つだけ つける（つけられる 字が 1〜2こ → 3こ いじょう）→ 2つ つける → 「゛」か「゜」かも えらぶ
const MARK_SETS = [
  KANA_WORDS.filter((w) => marked(w) === 1 && !hasMaru(w) && canMark(w) <= 2 && w.k.length <= 4),
  KANA_WORDS.filter((w) => marked(w) === 1 && !hasMaru(w) && (canMark(w) >= 3 || w.k.length > 4)),
  KANA_WORDS.filter((w) => marked(w) === 2 && !hasMaru(w)),
  KANA_WORDS.filter(hasMaru),
];
const MARK_NAME = { "゛": "てんてん", "゜": "丸{まる}" };
/** しるしの 絵（゛゜の 字は 端末で 小さく なるので 図で かく） */
const MARK_ART = {
  "゛": '<svg viewBox="0 0 40 40"><path d="M9 10 L17 26 M22 7 L30 23" stroke="#e8364f" stroke-width="7" stroke-linecap="round"/></svg>',
  "゜": '<svg viewBox="0 0 40 40"><circle cx="20" cy="18" r="10" fill="none" stroke="#1c7ed6" stroke-width="6.4"/></svg>',
};
function markQ(w, two) {
  const letters = [...w.k];
  const now = letters.map(bare); // いま 画面に 出ている 字
  let tool = two ? null : "゛", busy = false, why = "";
  const left = () => letters.filter((c, i) => c !== now[i]).length;
  const odd = now.join("");
  return {
    speech: `これは ${w.say}。 でも、字{じ}が 「${snd(odd)}」に なっているよ。 ${two ? "てんてんか 丸{まる}を" : "てんてんを"} 付{~つ}けて 直{~なお}そう`,
    prompt: `正{ただ}しい 字{じ}に 直{~なお}そう<span class="hint">${two ? "てんてんか 丸{まる}を 選{~えら}んで、字{じ}を 押{~お}してね" : "てんてんを 付{~つ}ける 字{じ}を 押{~お}してね"}</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => why,
    render(stage, ctx) {
      const card = el("button", { class: "mk-pic", "aria-label": "なまえを きく" }, iconHTML(w.icon));
      card.addEventListener("click", () => { sound.tap(); speak(w.say); });
      const row = el("div", { class: "mk-row", "data-raw": "" });
      const tools = el("div", { class: "mk-tools" + (two ? "" : " one") });
      const setTool = (m) => { tool = m; for (const b of tools.children) b.classList.toggle("on", b.dataset.m === m); };
      for (const m of two ? ["゛", "゜"] : ["゛"]) {
        const b = el("button", { class: "mk-tool", "data-m": m }, `${MARK_ART[m]}${MARK_NAME[m]}`);
        b.addEventListener("click", () => { sound.tap(); if (two) { setTool(m); speak(MARK_NAME[m]); } else ctx.tell("てんてんを 付{~つ}ける 字{じ}を 押{~お}してね"); });
        tools.appendChild(b);
      }
      setTool(tool);
      now.forEach((c, i) => {
        const b = el("button", { class: "mk-tile" }, c);
        b.addEventListener("click", () => {
          if (busy || b.classList.contains("ok")) return;
          if (!tool) { sound.tap(); ctx.tell("先{さき}に、てんてんか 丸{まる}を 選{~えら}んでね"); return; }
          const t = withMark(bare(letters[i]), tool);
          if (!t) { sound.tap(); ctx.tell(`「${snd(now[i])}」には ${MARK_NAME[tool]}は 付{~つ}かないよ`); return; } // まちがいには かぞえない
          b.textContent = t;
          if (t === letters[i]) {
            now[i] = t; b.classList.add("ok"); sound.pickup();
            if (!left()) { busy = true; later(() => ctx.answer("ok"), 450); }
            else ctx.tell(`「${snd(t)}」に なった！ あと ${left()}つ`);
            return;
          }
          // ちがう 字に つけたら、その ことばを 読んで 音の ちがいを 聞かせて、もとに もどす
          busy = true; b.classList.add("ng");
          why = `「${snd(now.map((x, j) => (j === i ? t : x)).join(""))}」に なっちゃった。`;
          ctx.answer("ng");
          later(() => { b.textContent = now[i]; b.classList.remove("ng"); busy = false; }, 1500);
        });
        row.appendChild(b);
      });
      stage.append(card, row, tools);
      this.onWrong = (n) => { if (n >= 2) hint(row); };
    },
    correctSpeech: `${w.say}！`,
  };
  /** 2かい まちがえたら、つける 字を ひかせる */
  function hint(row) {
    const i = letters.findIndex((c, j) => c !== now[j]);
    if (i >= 0) later(() => { row.children[i].animate([{ transform: "scale(1)" }, { transform: "scale(1.15)", borderColor: "#34c77b" }, { transform: "scale(1)" }], { duration: 800, iterations: 3 }); }, 1600);
  }
}

// ---------- 3. しりとりの 道 ----------
const STAGES = [ // 列は 3。rows：だん、len：とおる 絵の 数、forks：まよう 道（つながるけれど 行き止まり）の 数
  { rows: 3, len: 4, forks: 0 }, { rows: 3, len: 5, forks: 0 }, { rows: 3, len: 5, forks: 1 }, { rows: 4, len: 6, forks: 1 }, { rows: 4, len: 7, forks: 2 },
];
function shiritoriQ(i, used) {
  const { rows, len, forks } = STAGES[i];
  const { cells, path } = makeShiritori(KANA_WORDS, { rows, len, forks, used });
  for (const k of path) used.add(cells[k].k);
  const start = path[0], goal = path[path.length - 1];
  const route = [start]; // とおった マス
  const at = () => route[route.length - 1];
  const lastOf = (w) => w.k[w.k.length - 1];
  const next = () => around(at(), rows).filter((k) => !route.includes(k));
  let why = "", over = false, tick = 0, wrongAt = -1, wrongTime = 0, boxes = [], line, bubble;
  const say = `しりとりで、となりの 絵{え}へ 進{すす}もう。 ${cells[start].say}から、旗{~はた}の ${cells[goal].say}まで 行{い}けるかな？`;
  function paint() {
    boxes.forEach((b, k) => {
      b.classList.toggle("went", route.includes(k)); b.classList.toggle("now", k === at() && !over);
      b.classList.toggle("near", !over && next().includes(k));
    });
    const c = (k) => `${boxes[k].offsetLeft + boxes[k].offsetWidth / 2},${boxes[k].offsetTop + boxes[k].offsetHeight / 2}`;
    line.innerHTML = `<polyline points="${route.map(c).join(" ")}"/>`;
    bubble.innerHTML = over ? "" : `次{つぎ}は <b data-raw>${lastOf(cells[at()])}</b> から`;
  }
  /** となりの 絵の 名前を 1つずつ 読む（🔊。字が 読めない ときの たすけ） */
  async function readNear() {
    const mine = ++tick;
    await speechSettled();
    for (const k of next()) {
      if (mine !== tick || over) return;
      boxes[k].classList.add("reading");
      await speak(cells[k].say);
      boxes[k].classList.remove("reading");
    }
  }
  const q = {
    speech: say,
    prompt: `旗{~はた}まで しりとり！<span class="hint">${ic("speaker")} で となりの 名前{なまえ}が 聞{き}けるよ</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => why,
    replay: readNear,
    render(stage, ctx) {
      bubble = el("div", { class: "st-next" });
      const grid = el("div", { class: "st-grid" });
      line = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      line.setAttribute("class", "st-line");
      grid.appendChild(line);
      boxes = cells.map((w, k) => {
        const b = el("button", { class: "st-cell" + (k === goal ? " goal" : "") }, `${pic(w)}<span class="nm" data-raw style="--n:${Math.max(4, w.k.length)}">${w.k.slice(0, -1)}<i>${lastOf(w)}</i></span>${k === goal ? `<span class="flag">${iconHTML("svg:goal-flag")}</span>` : ""}`);
        b.addEventListener("click", () => tap(k, ctx));
        grid.appendChild(b);
        return b;
      });
      stage.append(bubble, grid);
      paint();
      window.addEventListener("resize", paint);
      return () => { tick++; window.removeEventListener("resize", paint); };
    },
    correctSpeech: "",
    onCorrect() { over = true; paint(); },
    // 2かい まちがえたら、つぎの マス（行き止まりの ときは もどる マス）を ひからせる
    onWrong(n) {
      if (n < 2) return;
      const mine = tick, off = route.findIndex((k, i) => k !== path[i]);
      later(() => { if (mine === tick && !over) boxes[off < 0 ? path[route.length] : path[off - 1]].classList.add("hint"); }, 900);
    },
    holdMs: 2400,
  };
  return q;
  function tap(k, ctx) {
    if (over || (k === wrongAt && Date.now() - wrongTime < 900)) return; // おなじ まちがいの 2度おしは 1かいに かぞえる
    tick++;
    boxes.forEach((b) => b.classList.remove("ng", "hint"));
    ctx.clearFeedback();
    const w = cells[k];
    if (k === at()) { speak(`${w.say}。 次{つぎ}は 「${snd(lastOf(w))}」から`); return; }
    const back = route.indexOf(k);
    if (back >= 0) { route.length = back + 1; sound.tap(); paint(); speak(`${w.say}に 戻{~もど}ったよ`); return; } // もどるのは まちがいに しない
    if (!next().includes(k)) { sound.tap(); ctx.tell(`${w.say}。 となりの 絵{え}へ 進{すす}もう`); return; } // はなれた マス：まちがいには しない
    const need = lastOf(cells[at()]);
    if (w.k[0] !== need) {
      why = `${w.say}は 「${snd(w.k[0])}」から。 「${snd(need)}」から 始{~はじ}まる 絵{え}は どれかな？`;
      wrongAt = k; wrongTime = Date.now();
      void boxes[k].offsetWidth; boxes[k].classList.add("ng");
      later(() => boxes[k].classList.remove("ng"), 1500);
      ctx.answer("ng");
      return;
    }
    route.push(k); sound.pickup();
    if (k === goal) {
      q.correctSpeech = route.map((r) => cells[r].say).join("、");
      paint(); ctx.answer("ok");
      return;
    }
    paint();
    if (!next().some((n) => cells[n].k[0] === lastOf(w))) ctx.tell(`${w.say}。 あれ、行{い}き止{~ど}まりだ。 通{とお}った マスを 押{~お}して 戻{~もど}ろう`);
    else speak(w.say);
  }
}
runGame("hiragana", {
  "1": { questionCount: 5, makeQuestions: () => [[0, 2], [1, 2], [2, 1]].flatMap(([s, n]) => drawN(`trace${s}`, TRACE_SETS[s], n)).map(traceQ) },
  "2": { questionCount: 5, makeQuestions: () => MARK_SETS.flatMap((set, s) => drawN(`mark${s}`, set, s === 3 ? 2 : 1).map((w) => markQ(w, s === 3))) },
  "3": { questionCount: 5, makeQuestions: (n) => { const used = new Set(); return [...Array(n).keys()].map((i) => shiritoriQ(i, used)); } },
});
