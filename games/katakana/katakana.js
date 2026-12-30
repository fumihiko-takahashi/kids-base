// カタカナ（書く 向きの ちがい・ひらがなとの つながり・線の 組み立て・のばす 音・暗号）
// - がめんの カタカナは data-raw（表記の 設定で ひらがなに かえない）。
// - 字が 読めなくても あそべるように、字と 絵の 名前は 読み上げる。
import { runGame } from "../../js/core/game.js";
import { speak, speechSettled } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, pick, shuffle, later, capHTML } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
import { drawN } from "../../js/core/quizkit.js";
import { makeTracer } from "../../js/core/trace.js";
import { strokePath } from "../../js/core/strokes.js";
import { KATA_STROKES } from "../../js/data/kata-strokes.js";
import { PLAIN_WORDS, TRACE_SETS, TWINS, ADDS, LINE_NAME, LONG_SETS, wordFor, toHira, beats } from "../../js/data/kata-words.js";
import { pairBoards, addPicks, STEPS, ciphers } from "./make.js";

const ic = (name) => iconHTML(`svg:${name}`);
const pic = (w) => `<span class="kpic">${iconHTML(w.icon)}</span>`;
const raw = (t) => `<span data-raw>${t}</span>`;
/** 文の 中の「ア」を、がめんで カタカナの まま 見せる */
const keep = (t) => t.replace(/「([ァ-ヶー]+)」/g, (_, k) => `「${raw(k)}」`);
/** 字の ある ことば。その 字だけ 色を つける（いちばん はじめの 1つ） */
const lit = (w, c) => w.k.replace(c, `<b>${c}</b>`);
/** 自分で 書いた 線の 字。hot：色を つける 線（書く 順に うごく）、dash：点線に する 線、hide：出さない 線 */
const glyph = (c, { hot = -1, dash = -1, hide = -1 } = {}) => `<svg class="gy" viewBox="-7 -7 114 114" aria-hidden="true">${KATA_STROKES[c].map((s, i) => (i === hide ? "" : `<path d="${strokePath(s)}"${i === hot ? ' class="hot" pathLength="100"' : i === dash ? ' class="dash"' : ""}/>`)).join("")}</svg>`;

// ---------- 1. なぞって 書こう ----------
/** なぞる 板と お手本の ボタン */
function board(stage, c, onDone) {
  let said = 0;
  const tell = (t) => { const n = Date.now(); if (n - said < 2600) return; said = n; speak(t); }; // おなじ ひとことを つづけて 言わない
  const tracer = makeTracer(KATA_STROKES[c], {
    onStroke: () => sound.tap(),
    onFar: () => tell("光{ひか}る 丸{まる}から 始{~はじ}めよう"),
    onStray: () => { sound.miss(); tell("もう一度{いちど}、この 線{せん}を なぞろう"); },
    onDone,
  });
  const demo = el("button", { class: "mini-btn" }, `${ic("point-hand")}お手本{てほん}`);
  demo.addEventListener("click", () => { sound.tap(); tracer.demo(); });
  const row = el("div", { class: "tr-row" }, `<span class="hc">ひらがなの <b data-raw>${toHira(c)}</b></span>`);
  row.appendChild(demo);
  stage.append(tracer.el, row);
  return tracer;
}
function traceQ(c) {
  const w = wordFor(c), of = w ? `${w.k}の 「${c}」` : "ひらがなの 「を」と 同{おな}じ 音{おと}だよ";
  let tracer = null;
  return {
    speech: `カタカナの 「${c}」を 書{か}こう。 ${of}`,
    prompt: `<span class="tw">${w ? pic(w) : ""}<span class="w" data-raw style="--n:${w ? w.k.length : 1}">${w ? lit(w, c) : `<b>${c}</b>`}</span></span><span class="hint">光{ひか}る 丸{まる}から、線{せん}を なぞってね</span>`,
    choices: [],
    answer: "ok",
    render(stage, ctx) {
      tracer = board(stage, c, () => later(() => ctx.answer("ok"), 350));
      return () => tracer.stop();
    },
    replay: () => tracer && tracer.demo(),
    correctSpeech: `「${c}」が 書{か}けたね。 ${of}`,
    holdMs: 1800,
  };
}
/** そっくりさん：2つ つづけて 書いて、ならべて ちがいを 見る */
function twinQ(t) {
  let tracer = null, area = null;
  const q = {
    speech: `「${t.a}」と 「${t.b}」は そっくりさん。 どこが ちがうかな？ まず 「${t.a}」を 書{か}こう`,
    prompt: `<span class="tn-tabs" data-raw><b class="now">${t.a}</b><b>${t.b}</b></span><span class="hint">そっくりさんの ちがいを 見{み}つけよう</span>`,
    choices: [],
    answer: "ok",
    render(stage, ctx) {
      area = el("div", { class: "stage" });
      stage.appendChild(area);
      const tabs = document.querySelectorAll(".tn-tabs b");
      tracer = board(area, t.a, () => later(() => {
        tabs[0].className = "ok"; tabs[1].className = "now";
        area.innerHTML = ""; sound.pickup();
        speak(`次{つぎ}は 「${t.b}」。 どこが ちがうかな？`);
        q.speech = `「${t.b}」を 書{か}こう。 「${t.a}」と どこが ちがうかな？`; // 🔊で いま 書く 字を 言う
        tracer = board(area, t.b, () => later(() => { tabs[1].className = "ok"; ctx.answer("ok"); }, 350));
      }, 500));
      return () => tracer.stop();
    },
    replay: () => tracer && tracer.demo(),
    onCorrect() {
      tracer.stop();
      q.speech = t.note;
      q.replay = null;
      area.innerHTML = `<div class="tn-cmp">${[t.a, t.b].map((c, i) => `<div>${glyph(c, { hot: t.diff[i] ?? -1 })}<span class="nm" data-raw>${toHira(c)}</span></div>`).join("")}</div>`;
    },
    correctSpeech: t.note,
    correctNote: `<div>${keep(t.note)}</div>`,
  };
  return q;
}

// ---------- 2. ひらがなと ペア ----------
function pairQ(list, n) {
  // 上の だん：ひらがな、下の だん：カタカナ。まっすぐ 下が ペアに なる 所は 1つまで
  let rows;
  do rows = [shuffle(list), shuffle(list)]; while (rows[0].filter((c, i) => c === rows[1][i]).length > (n > 2 ? 1 : 0));
  const seen = [new Set(), new Set()], open = [-1, -1];
  let cards, info, left = n, misses = 0, busy = false, alive = true, why = "";
  const wait = (ms) => new Promise((r) => later(r, ms));
  const face = (row, i, up) => cards[row][i].classList.toggle("up", up);
  async function tap(row, i, ctx) {
    const c = rows[row][i], card = cards[row][i];
    if (busy) return;
    if (card.classList.contains("up")) { speak(c); return; } // めくれて いる カードは 音だけ
    if (open[row] >= 0) { sound.tap(); ctx.tell(row ? "次{つぎ}は、上{=うえ}の カードを めくってね" : "次{つぎ}は、下{した}の カードを めくってね"); return; }
    ctx.clearFeedback();
    const known = seen[1 - row].has(c); // ペアの 場所を もう 見た
    face(row, i, true); open[row] = i; seen[row].add(c); sound.tap();
    cards.flat().forEach((x) => x.classList.remove("hint"));
    if (open[1 - row] < 0) {
      speak(c);
      if (misses > n + 1 && known) cards[1 - row][rows[1 - row].indexOf(c)].classList.add("hint"); // なんども まちがえたら、もう 見た ペアを ひからせる
      return;
    }
    busy = true;
    await Promise.all([speak(c), wait(650)]);
    if (!alive) return;
    const [a, b] = open.map((k, r) => rows[r][k]);
    if (a === b) {
      const w = wordFor(a);
      open.forEach((k, r) => cards[r][k].classList.add("ok"));
      open.fill(-1); left--; sound.pickup();
      info.innerHTML = `<span data-raw><b>${toHira(a)}</b>＝<b class="k">${a}</b></span>${pic(w)}<span class="w" data-raw style="--n:${w.k.length}">${lit(w, a)}</span>`;
      info.classList.remove("in"); void info.offsetWidth; info.classList.add("in");
      const end = left === 0; // さいごの ペア（まつ 間に つぎの ペアが そろう ことも ある）
      busy = end;
      await Promise.all([speak(`同{おな}じ 「${a}」！ ${w.k}の 「${a}」`), wait(900)]);
      if (alive && end) ctx.answer("ok");
      return;
    }
    misses++;
    why = `「${a}」と 「${b}」。 ちがう 音{おと}だね。`;
    // はじめて めくる カードが 合わないのは しかたが ない。カードの 数より たくさん まちがえた ぶんだけ 数える
    if (misses > n) ctx.answer("ng"); else ctx.tell(why);
    await Promise.all([speechSettled(), wait(1300)]);
    if (!alive) return;
    open.forEach((k, r) => face(r, k, false));
    open.fill(-1); busy = false;
  }
  return {
    speech: "上{うえ}と 下{した}の カードを 1枚{まい}ずつ めくって、同{おな}じ 音{おと}の ペアを 見{み}つけよう",
    prompt: `同{おな}じ 音{おと}の ペアは？<span class="hint">上{=うえ}：ひらがな 下{=した}：カタカナ</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => why,
    onWrong() {},
    render(stage, ctx) {
      info = el("div", { class: "pr-info" }, "");
      cards = rows.map((list, row) => list.map((c, i) => {
        const b = el("button", { class: `pr-card r${row}`, "aria-label": `${row ? "カタカナ" : "ひらがな"} ${i + 1}` }, `<span class="in"><i class="bk">${ic(row ? "star" : "moon")}</i><i class="fr" data-raw>${row ? c : toHira(c)}</i></span>`);
        b.addEventListener("click", () => tap(row, i, ctx));
        return b;
      }));
      const box = el("div", { class: "pr-box", style: `--n:${n}` });
      cards.forEach((list, row) => { const r = el("div", { class: "pr-row" }); r.append(...list); box.append(r); if (!row) box.append(info); });
      stage.append(box);
      return () => { alive = false; };
    },
    correctSpeech: "全部{ぜんぶ} そろったね",
    holdMs: 1600,
  };
}
// ---------- 3. 線を 1本 足すと？ ----------
/** 足す 線だけ（場所が わからない ように、まん中に おく） */
function stick(a) {
  const s = KATA_STROKES[a.to][a.add], mid = [0, 1].map((k) => (Math.min(...s.map((p) => p[k])) + Math.max(...s.map((p) => p[k]))) / 2);
  return `<svg class="gy stick" viewBox="-7 -7 114 114" aria-hidden="true"><path class="hot" pathLength="100" d="${strokePath(s.map(([x, y, c]) => [x - mid[0] + 50, y - mid[1] + 50, c]))}"/></svg>`;
}
const box = (html, cls = "") => `<span class="ad-box ${cls}">${html}</span>`;
const became = (a) => `「${a.from}」に 線{せん}を 1本{ぽん} 足{た}すと、「${a.to}」だね`;
/** くらべて、足した 線を 見つける */
function whichQ(a) {
  const kinds = shuffle(["h", "v", "l", "r"].filter((k) => k !== a.line)).slice(0, 2);
  const opts = shuffle([a, ...kinds.map((k) => pick(ADDS.filter((x) => x.line === k)))]);
  let row;
  return {
    speech: `「${a.from}」が 「${a.to}」に 変身{~へんしん}したよ。 どの 線{せん}を 足{た}したのかな？`,
    prompt: `どの 線{せん}を 足{た}した？<span class="hint">2つの 字{じ}を よく くらべてね</span>`,
    choices: opts.map((x) => ({ value: x.line, label: stick(x) })),
    answer: a.line,
    wrongSpeech: () => `その 線{せん}を 足{た}しても、「${a.to}」には ならないよ。`,
    render(stage) {
      row = el("div", { class: "ad-row" }, `${box(glyph(a.from))}<span class="sg">➜</span>${box(glyph(a.to))}`);
      stage.appendChild(row);
    },
    onWrong(n) { if (n >= 2) document.querySelectorAll(".choices .choice")[opts.indexOf(a)]?.classList.add("hint"); },
    onCorrect() { row.lastElementChild.innerHTML = glyph(a.to, { hot: a.add }); },
    correctSpeech: became(a),
    holdMs: 3000,
  };
}
/** 頭の 中で 線を 足して、できる 字を 選ぶ */
function addQ(a) {
  const opts = shuffle([a.to, ...shuffle([...a.not]).slice(0, 2)]);
  let row;
  return {
    speech: `「${a.from}」に、この 線{せん}を 1本{ぽん} 足{た}すよ。 どの 字{じ}に 変身{~へんしん}するかな？`,
    prompt: `足{た}すと どの 字{じ}に なる？<span class="hint">頭{あたま}の 中{なか}で くっつけてみよう</span>`,
    choices: opts.map((c) => ({ value: c, label: glyph(c) + raw(capHTML(toHira(c), true)) })),
    readChoices: opts,
    answer: a.to,
    wrongSpeech: (v) => {
      const x = ADDS.find((y) => y.from === a.from && y.to === v);
      if (!x) return `「${v}」には ならないみたい。`;
      const lean = "lr".includes(x.line) && "lr".includes(a.line); // どちらも ななめ：向きの ちがいを 言う
      return `「${v}」は、${lean ? "ななめの 向{~む}きが 反対{はんたい}の 線{せん}" : LINE_NAME[x.line]}を 足{た}した 形{かたち}だよ。`;
    },
    render(stage) {
      row = el("div", { class: "ad-row" }, `${box(glyph(a.from))}<span class="sg">＋</span>${box(stick(a), "st")}<span class="sg">＝</span>${box("？", "q")}`);
      stage.appendChild(row);
    },
    // 1かいめ：足す 場所を 点線で 見せる（2かいめには 答えしか のこらないので、考えなおせる うちに）
    onWrong(n) {
      row.lastElementChild.innerHTML = glyph(a.to, { dash: a.add });
      if (n < 2) return;
      document.querySelectorAll(".choices .choice")[opts.indexOf(a.to)]?.classList.add("hint");
    },
    onCorrect() { row.lastElementChild.innerHTML = glyph(a.to, { hot: a.add }); },
    correctSpeech: became(a),
    holdMs: 3000,
  };
}
const addSet = () => { const { which, add } = addPicks(); return [...which.map(whichQ), ...add.map(addQ)]; };

// ---------- 4. のばす 音 ----------
const MARK_NAME = { ー: "のばす 棒{~ぼう}", ッ: "小{ちい}さい 「ッ」" };
const MARK_DO = { ー: "のばす 音{おと}", ッ: "つまる 音{おと}" };
/** marks：つかう しるし（1つ：えらばない・2つ：「ー」か「ッ」かも 選ぶ） */
function longQ(w, two) {
  const parts = beats(w.k), now = parts.map(() => ""); // now：いま 字の うしろに 付いて いる しるし
  const word = (i = -1, m = "") => parts.map((p, j) => p.t + (j === i ? m : now[j])).join("");
  const left = () => parts.filter((p, i) => p.mark !== now[i]).length;
  let tool = two ? null : "ー", busy = false, why = "", tiles = [];
  const what = two ? "のばす 棒{~ぼう}か、小{ちい}さい 「ッ」" : "のばす 棒{~ぼう}";
  return {
    speech: `これは ${w.k}。 でも、字{じ}が 「${word()}」に なっているよ。 ${what}を ${left() > 1 ? `${left()}つ ` : ""}入{い}れて 直{~なお}そう`,
    prompt: `ことばを 直{~なお}そう<span class="hint">${two ? "どちらかを 選{~えら}んで、字{じ}を 押{~お}してね" : "のばす 字{じ}を 押{~お}してね"}</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => why,
    render(stage, ctx) {
      const card = el("button", { class: "mk-pic", "aria-label": "なまえを きく" }, iconHTML(w.icon));
      card.addEventListener("click", () => { sound.tap(); speak(w.k); });
      const row = el("div", { class: "mk-row", "data-raw": "", style: `--n:${parts.length};--l:${w.k.length + 1}` });
      const tools = el("div", { class: "mk-tools" + (two ? "" : " one") });
      const setTool = (m) => { tool = m; for (const b of tools.children) b.classList.toggle("on", b.dataset.m === m); };
      for (const m of two ? ["ー", "ッ"] : ["ー"]) {
        const b = el("button", { class: "mk-tool", "data-m": m }, `<b class="lg" data-raw>${m}</b>${m === "ー" ? "のばす" : "つまる"}`);
        b.addEventListener("click", () => { sound.tap(); if (two) { setTool(m); speak(MARK_NAME[m]); } else ctx.tell("のばす 字{じ}を 押{~お}してね"); });
        tools.appendChild(b);
      }
      setTool(tool);
      const show = (i, m) => { tiles[i].innerHTML = `${parts[i].t}${m ? `<u>${m}</u>` : ""}`; tiles[i].classList.toggle("long", !!m); };
      tiles = parts.map((p, i) => {
        const b = el("button", { class: "mk-tile" }, p.t);
        b.addEventListener("click", () => {
          if (busy || now[i]) return;
          if (!tool) { sound.tap(); ctx.tell("先{さき}に、下{した}の どちらかを 選{~えら}んでね"); return; }
          if (tool === "ッ" && i === parts.length - 1) { sound.tap(); ctx.tell("小{ちい}さい 「ッ」は、終{~お}わりには 入{はい}らないよ"); return; } // まちがいには かぞえない
          show(i, tool);
          if (p.mark === tool) {
            now[i] = tool; b.classList.add("ok"); sound.pickup();
            if (!left()) { busy = true; later(() => ctx.answer("ok"), 450); }
            else ctx.tell(`${MARK_DO[tool]}が 入{はい}った！ あと ${left()}つ`);
            return;
          }
          // ちがう 所に 入れたら、その ことばを 読んで 音の ちがいを 聞かせて、もとに もどす
          busy = true; b.classList.add("ng");
          why = `「${word(i, tool)}」に なっちゃった。`;
          ctx.answer("ng");
          later(() => { show(i, ""); b.classList.remove("ng"); busy = false; }, 1500);
        });
        return b;
      });
      row.append(...tiles);
      stage.append(card, row, tools);
    },
    onWrong(n) { // 2かい まちがえたら、入れる 字を ひからせる
      if (n < 2) return;
      const i = parts.findIndex((p, j) => p.mark !== now[j]);
      later(() => { tiles[i].animate([{ transform: "scale(1)" }, { transform: "scale(1.15)", borderColor: "#34c77b" }, { transform: "scale(1)" }], { duration: 800, iterations: 3 }); }, 1600);
    },
    correctSpeech: `${w.k}！`,
  };
}

// ---------- 5. 暗号を 解こう ----------
const INK = ["#e8364f", "#1c7ed6", "#2b8a3e", "#e8590c"]; // おなじ 字には おなじ 色
function cipherQ({ w, keys, fools }) {
  const opts = shuffle([w, ...fools]);
  const kinds = [...new Set(w.k)];
  const cells = (k) => [...k].map((c) => `<span class="cl${kinds.includes(c) ? " m" : ""}" data-c="${c}" style="--c:${INK[kinds.indexOf(c)] || "inherit"}">${c}<small>${toHira(c)}</small></span>`).join("");
  let tick = 0, misses = 0, area, code, cards;
  /** 1字ずつ ひからせて 読む */
  async function spell(node, mine) {
    for (const c of node.querySelectorAll(".cl")) {
      if (mine !== tick) return;
      c.classList.add("on");
      await Promise.all([speak(c.dataset.c), new Promise((r) => setTimeout(r, 450))]);
      c.classList.remove("on");
    }
  }
  async function intro(ctx) { // ヒントの ことば → 選択肢の じゅんに 読む
    const mine = ++tick;
    ctx.stopReading();
    await speechSettled();
    for (const [i, k] of keys.entries()) {
      if (mine !== tick) return;
      cards[i].classList.add("reading");
      await Promise.all([speak(k.k), new Promise((r) => setTimeout(r, 700))]);
      cards[i].classList.remove("reading");
    }
    if (mine !== tick) return;
    q.readChoices = opts.map((x) => x.k); // はじめから 入れて おくと、ヒントの 読みと まざる
    ctx.readAll();
  }
  const q = {
    speech: "カタカナの 暗号{~あんごう}だよ。 ヒントの ことばから 同{おな}じ 字{じ}を 見{み}つけて、読{よ}んでみよう",
    prompt: `暗号{~あんごう}を 読{よ}もう<span class="hint">字{じ}を 押{~お}すと、1字{じ}ずつ 読{よ}むよ</span>`,
    choiceClass: "pics",
    choices: opts.map((x) => ({ value: x.k, label: `<span class="kpic">${iconHTML(x.icon)}</span>${raw(capHTML(toHira(x.k)))}` })),
    answer: w.k,
    // 1かいめ：暗号の 字を 押すと ヒントが 光る ことを 教える
    wrongSpeech: (v) => `${v}じゃ ないみたい。 ${misses++ ? "同{おな}じ 色{いろ}の 字{じ}を くらべてみよう" : "黄色{きいろ}い わくの 字{じ}を 押{~お}すと、ヒントが 光{ひか}るよ"}。`,
    render(stage, ctx) {
      const say = async (node, word) => { const mine = ++tick; ctx.stopReading(); sound.tap(); await spell(node, mine); if (mine === tick) speak(word); };
      cards = keys.map((k) => {
        const b = el("button", { class: "cp-key" }, `${pic(k)}<span class="ls" data-raw style="--n:${k.k.length};--k:${keys.length}">${cells(k.k)}</span>`);
        b.addEventListener("click", () => say(b, k.k));
        return b;
      });
      code = el("div", { class: "cp-code", "data-raw": "" }, cells(w.k));
      // 暗号の 字を 押すと、その 字が ある ヒントを 教える
      for (const c of code.children) c.addEventListener("click", () => {
        const i = keys.findIndex((k) => k.k.includes(c.dataset.c));
        const mate = cards[i].querySelector(`[data-c="${c.dataset.c}"]`);
        for (const x of [c, mate]) { x.classList.add("same"); setTimeout(() => x.classList.remove("same"), 2600); }
        say(cards[i], keys[i].k);
      });
      area = el("div", { class: "cp" });
      const row = el("div", { class: "cp-keys" });
      row.append(...cards);
      area.append(row, code);
      stage.appendChild(area);
      q.replay = () => intro(ctx);
      intro(ctx);
      return () => { tick++; };
    },
    // 1かいめ：おなじ 字に おなじ 色。2かいめ：ひらがなの 読みも 見せる
    onWrong(n) {
      tick++;
      area.classList.add("tint");
      if (n < 2) return;
      area.classList.add("yomi");
      document.querySelectorAll(".choices .choice")[opts.indexOf(w)]?.classList.add("hint");
    },
    onCorrect() { tick++; area.classList.add("tint", "yomi"); code.insertAdjacentHTML("beforeend", `<span class="ans">＝${pic(w)}</span>`); },
    correctSpeech: `${[...w.k].join("、")}。 ${w.k}！`,
    holdMs: 3000,
  };
  return q;
}
function cipherSet() {
  const used = [];
  return STEPS.map((step) => {
    const [c] = drawN(`cipher${step.len}${step.keys}`, ciphers(PLAIN_WORDS, step), 1, (x) => !used.includes(x.w));
    used.push(c.w);
    return cipherQ(c);
  });
}

runGame("katakana", {
  "1": { questionCount: 5, makeQuestions: () => {
    const twins = [...drawN("twin1", TWINS.filter((t) => !t.way), 1), ...drawN("twin2", TWINS.filter((t) => t.way), 1)];
    const fresh = (c) => !twins.some((t) => t.a === c || t.b === c); // そっくりさんで 書く 字は、その 回の はじめの 3問に 出さない
    return [...TRACE_SETS.flatMap((set, i) => drawN(`kata-trace${i}`, set, 1, fresh)).map(traceQ), ...twins.map(twinQ)];
  } },
  "2": { questionCount: 5, makeQuestions: () => pairBoards().map((l) => pairQ(l, l.length)) },
  "3": { questionCount: 5, makeQuestions: addSet },
  "4": { questionCount: 5, makeQuestions: () => LONG_SETS.map((set, i) => longQ(drawN(`long${i}`, set, 1)[0], i >= 3)) },
  "5": { questionCount: 5, makeQuestions: cipherSet },
});
