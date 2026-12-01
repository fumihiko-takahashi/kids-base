// てんかいず（くうかん しかくか：ひらいた かたちを あたまの なかで おりたたむ）
// 1 ひらいて みよう：てんかいずを えらぶと、はこに とじたり ひらいたり する（こたえ なし）
// 2 はこに なるのは どれ？：3つの かたちから はこに なる ものを えらぶ
// 3 ふたは どこ？：くまさんが すわって いる そこ の ちょうど うえに くる ふた（むかいがわ）を おす
// 4 どの はこに なる？：いろの ついた てんかいずを とじると どの はこ？（ななめうえから みた え）
// けいさんは geometry.js。たちたいの うごきは CSS の 3D（めんを おりめで いれこに して まわす）。
import { runGame } from "../../js/core/game.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, pick, shuffle, later } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
import * as G from "./geometry.js";

const COLORS = ["#ff6b6b", "#4dabf7", "#ffd43b", "#69db7c", "#b197fc", "#ffa94d"];
const PLAIN = "#f6d9a8", PLAIN_DARK = "#e6bf84";
const S = 46; // たちたいの ます の おおきさ（px）

/** ひらたい てんかいず（えらぶ ボタンの なか・おせる ます） */
function flatNet(cells, { cell = 22, colors = null, marks = {}, tappable = false } = {}) {
  const { w, h } = G.size(cells);
  const box = el("div", { class: "flat", style: `width:${w * cell}px;height:${h * cell}px` });
  cells.forEach((c, i) => {
    const e = el(tappable ? "button" : "span", { class: "sq", style: `left:${c.x * cell}px;top:${c.y * cell}px;width:${cell}px;height:${cell}px;background:${colors ? colors[i] : PLAIN}`, "data-i": i }, marks[i] || "");
    box.append(e);
  });
  return box;
}

/**
 * たちたいの てんかいず。fold(true) で はこに、fold(false) で ひらく。
 * ます 0 を そこ に して、となりの ますを おりめ ごとに いれこに する。
 */
function foldView(cells, { colors = null, marks = {} } = {}) {
  const { tree } = G.fold(cells, 0);
  const wrap = el("div", { class: "fold-wrap" });
  const scene = el("div", { class: "fold-scene" });
  wrap.append(scene);
  const faces = cells.map((c, i) => el("div", { class: "face", style: `width:${S}px;height:${S}px;background:${colors ? colors[i] : PLAIN}` }, marks[i] || ""));
  scene.append(faces[0]);
  // そこの ます を まんなかに
  const cx = cells[0].x, cy = cells[0].y;
  const { w, h } = G.size(cells);
  faces[0].style.left = `${-S / 2}px`; faces[0].style.top = `${-S / 2}px`;
  scene.style.setProperty("--shift", `${((cx + 0.5 - w / 2) * S).toFixed(1)}px, ${((cy + 0.5 - h / 2) * S).toFixed(1)}px`); // ひらいた ときは てんかいず ぜんたいを まんなかに
  const hinges = [];
  tree.forEach((t, j) => {
    if (t.parent < 0) return;
    const f = faces[j];
    // おやの めんの となりに おいて、くっついて いる へん を おりめに する
    if (t.dx === 1) Object.assign(f.style, { left: `${S}px`, top: "0px", transformOrigin: "0 50%" });
    if (t.dx === -1) Object.assign(f.style, { left: `${-S}px`, top: "0px", transformOrigin: "100% 50%" });
    if (t.dy === 1) Object.assign(f.style, { left: "0px", top: `${S}px`, transformOrigin: "50% 0" });
    if (t.dy === -1) Object.assign(f.style, { left: "0px", top: `${-S}px`, transformOrigin: "50% 100%" });
    hinges.push({ f, t });
  });
  // いれこ にする（おやの めんの なかに こどもの めん）。じゅんばんに いれる
  const order = [...tree.keys()].filter((j) => tree[j].parent >= 0);
  for (const j of order) faces[tree[j].parent].append(faces[j]);
  const setAngle = (deg) => {
    for (const { f, t } of hinges) {
      f.style.transform = t.dx === 1 ? `rotateY(${-deg}deg)` : t.dx === -1 ? `rotateY(${deg}deg)` : t.dy === 1 ? `rotateX(${deg}deg)` : `rotateX(${-deg}deg)`;
    }
  };
  setAngle(0);
  let closed = false;
  return {
    el: wrap,
    fold(on) { closed = on; setAngle(on ? 90 : 0); scene.classList.toggle("closed", on); },
    get closed() { return closed; },
  };
}

/** ななめうえから みた はこ（みぎまえ・ひだりまえ・うえ の 3まい） */
function cubePic([right, left, top]) {
  return `<svg class="cube-pic" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 6 L56 18 L32 30 L8 18 Z" fill="${top}"/>
    <path d="M8 18 L32 30 L32 58 L8 46 Z" fill="${left}"/>
    <path d="M32 30 L56 18 L56 46 L32 58 Z" fill="${right}"/>
    <path d="M8 18 L32 30 L32 58 L8 46 Z" fill="#000" opacity=".08"/>
    <path d="M32 30 L56 18 L56 46 L32 58 Z" fill="#000" opacity=".18"/>
    <path d="M32 6 L56 18 L32 30 L8 18 Z M8 18 L8 46 L32 58 L56 46 L56 18 M32 30 L32 58" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`;
}

const many = (fn) => (n) => {
  const out = [];
  for (let g = 0; out.length < n && g < 300; g++) {
    const q = fn(out.length);
    if (out.some((o) => o.key === q.key)) continue;
    out.push(q);
  }
  return out;
};

/** せいかいの あと：したの ほうで はこに とじて みせる */
function showFold(stage, cells, opts) {
  const v = foldView(cells, opts);
  stage.append(v.el);
  later(() => v.fold(true), 400);
  return v;
}

// ---------- 2 はこに なるのは どれ？ ----------
function netQ(i) {
  const good = pick(G.NETS);
  // はじめは ひと目で わかる まちがい（2×2 の かたまり・5こ まっすぐ）、あとは にて いる まちがい
  const pool = G.NOT_NETS.filter((c) => (i < 2 ? G.obviouslyBad(c) : !G.obviouslyBad(c)));
  const bad = shuffle(pool).slice(0, 2);
  const opts = shuffle([good, ...bad]);
  let lower = null;
  return {
    key: G.shapeKey(good),
    speech: i === 0 ? "ますを 折{~お}って はこを 作{つく}るよ。ふたも 底{~そこ}も ある はこに なるのは どれかな？" : "はこに なるのは どれ？",
    prompt: `はこに なるのは どれ？<span class="hint">頭{あたま}の 中{なか}で 折{~お}って みよう</span>`,
    choiceClass: "nets",
    choices: opts.map((c) => ({ value: G.shapeKey(c), label: flatNet(c, { cell: 18 }).outerHTML })),
    answer: G.shapeKey(good),
    correctSpeech: "折{~お}ると ぴったり はこに なるね",
    wrongSpeech: () => "それは 折{~お}ると 重{~かさ}なったり、穴{~あな}が 空{あ}いたり するよ",
    render(stage) { lower = el("div", { class: "fold-area" }); stage.append(lower); },
    onCorrect() { if (lower) showFold(lower, good, { colors: COLORS }); },
  };
}

// ---------- 3 ふたは どこ？ ----------
const BEAR = iconHTML("svg:bear");
function lidQ(i) {
  const cells = pick(G.NETS);
  const root = Math.floor(Math.random() * 6);
  // そこ（root）を ます 0 に して おりたたむ ため、ならびを いれかえる
  const order = [root, ...[0, 1, 2, 3, 4, 5].filter((k) => k !== root)];
  const net = order.map((k) => cells[k]);
  const lid = G.lidOf(net, 0);
  let lower = null, flat = null;
  return {
    key: `${G.shapeKey(cells)}:${root}`,
    speech: i === 0
      ? "くまさんの はこを 作{つく}るよ。くまさんが 座{~すわ}って いる ところが はこの 底{~そこ} だよ。閉{~と}じた とき、くまさんの 頭{あたま}の 上{うえ}に 来{く}る ふたは どこかな？ ますを 押{~お}してね"
      : "くまさんの 頭{あたま}の 上{うえ}に 来{く}る ふたは どこ？",
    prompt: `ふたに なるのは どこ？<span class="hint">くまさんが いる ところが 底{~そこ} だよ</span>`,
    choices: [],
    answer: String(lid),
    correctSpeech: "閉{~と}じると くまさんの 上{うえ}に ふたが 来{く}るね",
    wrongSpeech: () => "そこは ふたの 隣{~となり}に なるよ",
    render(stage, ctx) {
      flat = flatNet(net, { cell: 46, marks: { 0: BEAR }, tappable: true });
      let solved = false;
      flat.addEventListener("click", (e) => {
        const b = e.target.closest(".sq");
        if (solved || !b || b.dataset.i === "0") return;
        sound.tap();
        if (!ctx.answer(b.dataset.i)) b.classList.add("wrong");
        else { b.classList.add("right"); solved = true; }
      });
      lower = el("div", { class: "fold-area" });
      stage.append(flat, lower);
    },
    onCorrect() {
      const colors = net.map((_, k) => (k === 0 ? PLAIN : k === lid ? "#ff8787" : PLAIN));
      if (lower) showFold(lower, net, { colors, marks: { 0: BEAR } });
    },
  };
}

// ---------- 4 どの はこに なる？ ----------
function cubeQ(i) {
  const net = pick(G.NETS);
  const colors = shuffle(COLORS);
  const views = G.cornerViews(net);
  const v = pick(views);
  // まちがい：1まいを むかいがわの いろに かえる（むかいあう 2まいは いっしょに みえない）
  const swap = (view, k) => view.map((f, j) => (j === k ? G.oppositeOf(net, f) : f));
  const ks = shuffle([0, 1, 2]).slice(0, 2);
  const opts = [v, swap(v, ks[0]), swap(v, ks[1])];
  const ckey = (vw) => vw.map((f) => colors[f]).join("/");
  let lower = null;
  return {
    key: G.shapeKey(net) + ckey(v),
    speech: i === 0 ? "色{いろ}の ついた ますを 折{~お}って はこを 作{つく}るよ。できる はこは どれかな？" : "折{~お}ると どの はこに なる？",
    prompt: `折{~お}ると どの はこに なる？<span class="hint">隣{~となり}に なる 色{いろ}を よく 見{み}てね</span>`,
    choiceClass: "cubes3",
    choices: shuffle(opts).map((vw) => ({ value: ckey(vw), label: cubePic(vw.map((f) => colors[f])) })),
    answer: ckey(v),
    correctSpeech: "折{~お}ると この はこに なるね",
    wrongSpeech: () => "その 2つの 色{いろ}は 向{~む}かい合{~あ}わせ だから、一緒{~いっしょ}には 見{み}えないよ",
    render(stage) {
      stage.append(flatNet(net, { cell: 34, colors }));
      lower = el("div", { class: "fold-area" });
      stage.append(lower);
    },
    onCorrect() { if (lower) showFold(lower, net, { colors }); },
  };
}

// ---------- 1 ひらいて みよう（こたえ なし） ----------
function makeExplore({ stage, promptText, speakBtn, feedback }, done) {
  promptText.innerHTML = `はこを 閉{~と}じたり 開{~ひら}いたり しよう<span class="hint">下{した}の 形{かたち}を 選{~えら}んでね</span>`;
  const intro = "下{した}の 形{かたち}を 選{~えら}んで、閉{~と}じる ボタンを 押{~お}すと はこに なるよ。いろいろな 形{かたち}で 試{~ため}して みよう";
  speak(intro);
  speakBtn.onclick = () => speak(intro);
  // いろいろな かたちの てんかいずを 3つ（にた かたちが つづかない ように）。3つ とも はこに したら おわり
  const picks = [];
  for (const c of shuffle(G.NETS)) { if (picks.length >= 3) break; if (!picks.some((p) => G.shapeKey(p) === G.shapeKey(c))) picks.push(c); }
  const view = el("div", { class: "fold-area big" });
  const btn = el("button", { class: "btn", style: "min-height:56px" }, "閉{~と}じる");
  const list = el("div", { class: "pick-row" });
  stage.append(list, view, btn);
  const seen = new Set();
  let cur = null, curKey = "";
  const show = (c) => {
    view.innerHTML = "";
    cur = foldView(c, { colors: COLORS });
    curKey = G.shapeKey(c);
    view.append(cur.el);
    btn.textContent = "閉{~と}じる";
  };
  picks.forEach((c, k) => {
    const b = el("button", { class: "pick" }, flatNet(c, { cell: 12, colors: COLORS }).outerHTML);
    b.addEventListener("click", () => { sound.tap(); list.querySelectorAll(".pick").forEach((x) => x.classList.toggle("on", x === b)); show(c); });
    list.append(b);
    if (k === 0) b.classList.add("on");
  });
  show(picks[0]);
  btn.addEventListener("click", () => {
    sound.tap();
    cur.fold(!cur.closed);
    btn.textContent = cur.closed ? "開{~ひら}く" : "閉{~と}じる";
    if (cur.closed) {
      seen.add(curKey);
      feedback.className = "feedback good";
      feedback.textContent = seen.size >= 3 ? "3つの 形{かたち}で はこが できたね！" : `はこが できた！（${seen.size}/3）ほかの 形{かたち}も 試{~ため}して みよう`;
      if (seen.size >= 3) { speak("3つの 形{かたち}で はこが できたね！"); later(done, 1800); }
    }
  });
}

runGame("nets", {
  "1": { explore: makeExplore, exploreDone: "いろいろな 形{かたち}で はこが できたね！" },
  "2": { questionCount: 5, makeQuestions: many((i) => netQ(i)) },
  "3": { questionCount: 5, makeQuestions: many((i) => lidQ(i)) },
  "4": { questionCount: 5, makeQuestions: many((i) => cubeQ(i)) },
});
