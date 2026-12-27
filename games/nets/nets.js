// てんかいず（くうかん しかくか：ひらいた かたちを あたまの なかで おりたたむ）
// 1 ひらいて みよう：てんかいずを えらぶと、はこに とじたり ひらいたり する（こたえ なし）
// 2 はこに なるのは どれ？：3つの かたちから はこに なる ものを えらぶ
// 3 ふたは どこ？：くまさんが すわって いる そこ の ちょうど うえに くる ふた（むかいがわ）を おす
// 4 どの はこに なる？：いろの ついた てんかいずを とじると どの はこ？（ななめうえから みた え）
// 5 どの かたちに なる？：はこ いがいも（つつ・とんがりぼうし・ピラミッド など）。てんかいずを みて りったいを えらぶ
// 6 この かたちの てんかいずは？：りったいを みて てんかいずを えらぶ
// はこ いがいの りったいの けいさん・え は solids.js
// けいさんは geometry.js。たちたいの うごきは CSS の 3D（めんを おりめで いれこに して まわす）。
import { runGame } from "../../js/core/game.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, pick, shuffle, later, capHTML } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
import * as G from "./geometry.js";
import { SOLIDS, solidById, flatNetSVG, foldSolid, solidPic } from "./solids.js";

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
    /** とじた はこを まわして、めんの むき n0・n1・n2 を みぎまえ・ひだりまえ・うえ に むける（えと おなじ みえかたに する） */
    turn(n0, n1, n2) {
      const b = 1 / Math.sqrt(3), a = Math.sqrt(2 / 3), d = 1 / Math.sqrt(6), c = Math.SQRT1_2;
      const R = [c, d, b], L = [-c, d, b], U = [0, -a, b]; // がめんでの むき（CSS：みぎ・した・てまえ）
      const A = [0, 1, 2].map((i) => [0, 1, 2].map((j) => R[i] * n0[j] + L[i] * n1[j] + U[i] * n2[j]));
      const m = [A[0][0], A[1][0], A[2][0], 0, A[0][1], A[1][1], A[2][1], 0, A[0][2], A[1][2], A[2][2], 0, 0, 0, 0, 1];
      scene.style.transform = `matrix3d(${m.map((x) => x.toFixed(5)).join(",")}) translate3d(0, 0, ${-S / 2}px)`;
    },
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
    holdMs: 3800, // くみたてる うごきを みせる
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
    holdMs: 3800, // くみたてる うごきを みせる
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
  // まちがい：となりに ならない 2まい（むかいあわせの 2まい）が ならんで みえる はこ。
  // 3まいの うち 1まいを、のこりの 1まいの むかいがわの いろに かえる（ほんとうは むかいあわせ なので、いっしょには みえない）。
  // ※ 1まいを じぶんの むかいがわに かえるだけ だと、ほんとうに ある かど（かがみうつし）に なって しまうので しない
  const bad = (k, j) => v.map((f, idx) => (idx === k ? G.oppositeOf(net, v[j]) : f));
  const pairs = shuffle([[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]]);
  const ckey0 = (vw) => vw.join("/");
  const wrongs = [];
  for (const [k, j] of pairs) { const w = bad(k, j); if (wrongs.length < 2 && !wrongs.some((x) => ckey0(x) === ckey0(w))) wrongs.push(w); }
  const opts = [v, ...wrongs];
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
    // こたえあわせ：くみたてて から、はこを まわして えと おなじ みえかた（みぎまえ・ひだりまえ・うえ）に する
    onCorrect() {
      if (!lower) return;
      const view = showFold(lower, net, { colors });
      const { faces } = G.fold(net, 0);
      later(() => view.turn(faces[v[0]].n, faces[v[1]].n, faces[v[2]].n), 1500);
    },
    holdMs: 5200, // くみたてて まわす うごきを さいごまで みせる
  };
}

// ---------- 1 ひらいて みよう（こたえ なし） ----------
// はこ・つつ・とんがりぼうし・ピラミッド など 6つの りったいから えらんで、とじたり ひらいたり する。6つ ぜんぶ とじたら おわり
function makeExplore({ stage, promptText, speakBtn, feedback }, done) {
  promptText.innerHTML = `とじたり 開{~ひら}いたり しよう<span class="hint">上{うえ}の 形{かたち}を 選{~えら}んでね</span>`;
  const intro = "上{うえ}の 形{かたち}を 選{~えら}んで、閉{~と}じる ボタンを 押{~お}してね。広{~ひろ}げた 紙{かみ}が 形{かたち}に なるよ。6つ ぜんぶ 作{つく}って みよう";
  speak(intro);
  speakBtn.onclick = () => speak(intro);
  const view = el("div", { class: "fold-area big" });
  const btn = el("button", { class: "btn", style: "min-height:56px" }, "閉{~と}じる");
  const list = el("div", { class: "pick-row" });
  stage.append(list, view, btn);
  const seen = new Set();
  let cur = null, curId = "", hint = null, freeTimer = 0;
  const show = (solid) => {
    clearTimeout(freeTimer);
    if (hint) hint.hidden = true;
    view.innerHTML = "";
    cur = foldSolid(solid);
    curId = solid.id;
    view.append(cur.el);
    btn.textContent = "閉{~と}じる";
  };
  SOLIDS.forEach((solid, k) => {
    const b = el("button", { class: "pick", "aria-label": solid.name, "data-id": solid.id }, solidPic(solid.id));
    b.addEventListener("click", () => { sound.tap(); list.querySelectorAll(".pick").forEach((x) => x.classList.toggle("on", x === b)); show(solid); speak(solid.say); });
    list.append(b);
    if (k === 0) b.classList.add("on");
  });
  show(SOLIDS[0]);
  // とじたら 指{ゆび}で じゆうに まわせる（いろいろな むきから みられる）
  hint = el("div", { class: "turn-hint", hidden: "" }, "指{~ゆび}で ひっぱると 回{まわ}せるよ");
  view.after(hint);
  btn.addEventListener("click", () => {
    sound.tap();
    clearTimeout(freeTimer);
    if (cur.closed) { cur.unfree(); hint.hidden = true; }
    cur.fold(!cur.closed);
    btn.textContent = cur.closed ? "開{~ひら}く" : "閉{~と}じる";
    if (cur.closed) {
      const mine = cur;
      // くみたての うごきが おわってから まわせる ように する
      freeTimer = setTimeout(() => { if (cur === mine && mine.closed) { mine.free({ rx: 56, rz: -28 }); hint.hidden = false; } }, 1000);
      seen.add(curId);
      speak(`${solidById(curId).say}が できた`);
      feedback.className = "feedback good";
      // ぜんぶの かたちを さわって もらう（できた かたちには しるし）
      list.querySelector(`[data-id="${curId}"]`)?.classList.add("done");
      const n = SOLIDS.length;
      feedback.textContent = seen.size >= n ? "ぜんぶの 形{かたち}が できたね！" : `できた！（${seen.size}/${n}）ほかの 形{かたち}も 作{つく}って みよう`;
      if (seen.size >= n) { later(() => speak("ぜんぶの 形{かたち}が できたね！"), 1200); later(done, 2600); }
    }
  });
}

// ---------- 5 どの かたちに なる？・6 この かたちの てんかいずは？ ----------
// まちがいやすい くみ（あとの もんだいで いっしょに だす）
// クイズの いろ（ぜんぶ おなじ いろ。いろで こたえが わからない ように）
const QUIZ_COLOR = "#74c0fc";
const ALIKE = [["cylinder", "cone"], ["tetra", "pyramid"], ["cube", "tprism"], ["pyramid", "cone"]];
/**
 * えらぶ 3つ（こたえ ＋ 2つ）。avoid：いっしょに ださない くみ
 * （どの 形に なる？ では、選択肢は ちいさな え なので 四角すい と 四面体 を いっしょに だすと 見分けが つかない）
 */
function solidOptions(i, answer, avoid = []) {
  const bad = new Set(avoid.filter((g) => g.includes(answer)).flat().filter((x) => x !== answer));
  const others = SOLIDS.map((x) => x.id).filter((id) => id !== answer && !bad.has(id));
  let picks;
  const twins = ALIKE.filter((g) => g.includes(answer)).map((g) => g.find((x) => x !== answer)).filter((t) => !bad.has(t));
  if (i >= 2 && twins.length) { const t = pick(twins); picks = [t, pick(others.filter((x) => x !== t))]; }
  else picks = shuffle(others).slice(0, 2);
  return shuffle([answer, ...picks]);
}
function toSolidQ(i) {
  const solid = pick(SOLIDS);
  const opts = solidOptions(i, solid.id, [["pyramid", "tetra"]]);
  let lower = null;
  return {
    key: `${i < 2 ? 0 : 1}:${solid.id}`,
    speech: i === 0 ? "この 紙{かみ}を 組{~く}み立{~た}てると、どの 形{かたち}に なるかな？" : "組{~く}み立{~た}てると どの 形{かたち}に なる？",
    prompt: `組{~く}み立{~た}てると どの 形{かたち}に なる？<span class="hint">まるや さんかくの 数{かず}を 見{み}てね</span>`,
    choiceClass: "cubes3",
    choices: opts.map((id) => ({ value: id, label: solidPic(id, QUIZ_COLOR) + capHTML(solidById(id).say) })),
    readChoices: opts.map((id) => solidById(id).say),
    answer: solid.id,
    correctSpeech: `${solid.say}に なるね`,
    holdMs: 3800, // くみたてる うごきを みせる
    render(stage) {
      lower = el("div", { class: "net-big" }, flatNetSVG(solid, 220, 150, QUIZ_COLOR));
      stage.append(lower);
    },
    // せいかいの あと：もんだいの ところで くみたてて みせる
    onCorrect() { if (lower) { const v = foldSolid(solid, { color: QUIZ_COLOR, maxW: 200, maxH: 130 }); lower.innerHTML = ""; lower.append(v.el); later(() => v.fold(true), 300); } },
  };
}
function toNetQ(i) {
  const solid = pick(SOLIDS);
  let lower = null;
  return {
    key: `${i < 2 ? 0 : 1}:${solid.id}`,
    speech: i === 0 ? `この 形{かたち}を 開{~ひら}くと、どんな 紙{かみ}に なるかな？ 指{~ゆび}で 回{まわ}して、下{した}の 形{かたち}も 見{み}て みてね` : "開{~ひら}くと どれに なる？",
    prompt: `開{~ひら}くと どれに なる？<span class="hint">回{まわ}して 下{した}の 形{かたち}も 見{み}てね</span>`,
    choiceClass: "nets",
    choices: solidOptions(i, solid.id).map((id) => ({ value: id, label: flatNetSVG(solidById(id), 84, 70, QUIZ_COLOR) })),
    answer: solid.id,
    correctSpeech: `${solid.say}を 開{~ひら}くと この 形{かたち}だね`,
    holdMs: 3800, // くみたてる うごきを みせる
    render(stage) {
      // りったいは ゆびで じゆうに まわせる（そこが さんかくか しかくか なども みられる ように）
      lower = el("div", { class: "solid-big turnable" });
      const v = foldSolid(solid, { color: QUIZ_COLOR, maxW: 330, maxH: 250 }); // とじた かたちを おおきく みせる（ひらいた ずは つかわない）
      lower.append(v.el);
      v.free();
      stage.append(lower, el("div", { class: "turn-hint" }, "指{~ゆび}で ひっぱると 回{まわ}せるよ"));
    },
    // せいかいの あと：もんだいの りったいが その ばで ひらいて てんかいずに なる
    onCorrect() { if (lower) { const v = foldSolid(solid, { color: QUIZ_COLOR, maxW: 200, maxH: 130 }); lower.innerHTML = ""; lower.append(v.el); v.openFromClosed(500); } },
  };
}

runGame("nets", {
  "1": { explore: makeExplore, exploreDone: "ぜんぶの 形{かたち}が できたね！" },
  "2": { questionCount: 5, makeQuestions: many((i) => netQ(i)) },
  "3": { questionCount: 5, makeQuestions: many((i) => lidQ(i)) },
  "4": { questionCount: 5, makeQuestions: many((i) => cubeQ(i)) },
  "5": { questionCount: 5, makeQuestions: many((i) => toSolidQ(i)) },
  "6": { questionCount: 5, makeQuestions: many((i) => toNetQ(i)) },
});
