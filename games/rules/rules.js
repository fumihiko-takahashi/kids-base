// しんごうと ルール（じっこう きのう：がまんする・ルールを きりかえる）
// - あおで すすめ／あかは とまれ：Go/No-Go を もとにした あそび（すぐ おしたく なる きもちを おさえる）
// - いろで・かたちで わけよう、ルール チェンジ、ふたつの ルール：DCCS（ルールで わけかたが かわる）を もとにした あそび
// - あべこべ：おひさまが でたら つき、つきが でたら おひさま（みた ものと はんたいを えらぶ）
// ⚠️ けんきゅうの かだいを あそびに した もの。これで じっこう きのう ぜんぶが のびる とは いえない（docs/LEARNING_DESIGN.md）。
import { runGame } from "../../js/core/game.js";
import { sound } from "../../js/core/sound.js";
import { el, randInt, pick, shuffle } from "../../js/core/util.js";
import { SHAPES, COLORS, tok, tokSVG } from "../../js/core/tokens.js";

const TRIALS = 8;

// ---------- しんごう ----------
/** よこ ならびの しんごう（ひだりから あお・きいろ・あか） */
function signalSVG(state) {
  const lamp = (cx, color, on) => `<circle cx="${cx}" cy="30" r="15" fill="${on ? color : "#4b5563"}"${on ? ` filter="url(#glow)"` : ""}/>`;
  return `<svg class="signal" viewBox="0 0 150 60" aria-hidden="true">
    <defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <rect x="4" y="6" width="142" height="48" rx="24" fill="#1f2937"/>
    ${lamp(35, "#22c55e", state === "go")}${lamp(75, "#facc15", false)}${lamp(115, "#ef4444", state === "stop")}
  </svg>`;
}

/**
 * しんごうの 1かい ぶん。
 * mode "wait"：さいしょは きえていて、あおに なったら おす（はやく おすと ×）
 * mode "gonogo"：あお なら おす／あか なら おさずに まつ（まてたら 〇）
 */
function signalTrial({ mode, first }) {
  const kind = mode === "wait" ? "go" : Math.random() < 0.68 ? "go" : "stop";
  const q = {
    speech: first ? (mode === "wait" ? "しんごうが あおに なったら、すすむ ボタンを おしてね" : "あおなら おす。あかは おさずに まってね") : "",
    prompt: mode === "wait"
      ? `青{あお}に なったら おしてね<span class="hint">はやく おしすぎない ように</span>`
      : `青{あお}は おす・赤{あか}は まつ<span class="hint">赤{あか}の ときは がまん！</span>`,
    choices: [],
    answer: kind,
    quiet: true,
    quietText: kind === "go" ? "〇 すすめた！" : "〇 とまれたね！",
    wrongSpeech: (v) => (v === "early" ? "あおに なってから おしてね" : v === "go" ? "あかは とまってね" : ""),
    render(stage, ctx) {
      const light = el("div", { class: "signal-box" }, signalSVG("off"));
      const road = el("div", { class: "lane" }, `<span class="mini-car">${carSVG()}</span>`);
      const btn = el("button", { class: "go-btn" }, "▶ すすむ");
      stage.append(light, road, btn);
      let state = "off";
      const timers = [];
      const turn = (s) => { state = s; light.innerHTML = signalSVG(s); if (s !== "off") sound.tap(); };
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        if (state === "go") { road.classList.add("drive"); ctx.answer("go"); btn.disabled = true; return; }
        ctx.answer(state === "off" ? "early" : "go"); // まだ（はやすぎ）／あかで おした
        if (state === "stop") btn.disabled = true; // あかでは もう おせない（まてば 〇）
      });
      timers.push(setTimeout(() => turn(kind), mode === "wait" ? randInt(900, 2600) : randInt(700, 1300)));
      if (kind === "stop") timers.push(setTimeout(() => ctx.answer("stop"), 700 + 1300 + 2000));
      return () => timers.forEach(clearTimeout);
    },
  };
  return q;
}

function carSVG() {
  return `<svg viewBox="0 0 60 34" aria-hidden="true"><path d="M4 22 Q4 16 10 15 L17 14 L23 6 Q25 4 28 4 L40 4 Q44 4 46 7 L51 14 Q57 15 57 21 L57 25 Q57 28 54 28 L7 28 Q4 28 4 25Z" fill="#3b82f6"/>
    <path d="M20 14 L25 8 L32 8 L32 14Z M35 8 L41 8 L46 14 L35 14Z" fill="#d6f0ff"/><circle cx="16" cy="28" r="5" fill="#333"/><circle cx="45" cy="28" r="5" fill="#333"/></svg>`;
}

// ---------- わけよう（いろ／かたち） ----------
const RULE_NAME = { color: "色{いろ}", shape: "形{かたち}" };
const RULE_SAY = { color: "いろ", shape: "かたち" };
/** ルールの しるし（いろ＝3つの いろの まる、かたち＝はいいろの 3つの かたち） */
function ruleIcon(rule) {
  return rule === "color"
    ? `<span class="rule-icon">${["red", "blue", "yellow"].map((c) => tokSVG(tok({ color: c, shape: "circle", size: 1 }))).join("")}</span>`
    : `<span class="rule-icon gray">${["circle", "triangle", "star"].map((s) => tokSVG(tok({ color: "purple", shape: s, size: 1 }))).join("")}</span>`;
}

/**
 * わけよう の 1かい ぶん。はこ2つ（あかい まる／あおい ほし など）に、いろと かたちが ぎゃくの カード（あおい まる など）を いれる。
 * ルールが いろ なら いろが おなじ はこ、かたち なら かたちが おなじ はこ。
 * framed：カードに わくが ある（ふたつの ルールの とき、わくあり＝かたち）
 */
function sortTrial({ rule, announce, framed = false, intro = "", hideRule = false }) {
  const [c1, c2] = shuffle(COLORS).slice(0, 2).map((c) => c.id);
  const [s1, s2] = shuffle(SHAPES).slice(0, 2).map((s) => s.id);
  const boxes = [tok({ color: c1, shape: s1 }), tok({ color: c2, shape: s2 })];
  const k = randInt(0, 1);
  // カードは、いろは はこ k と おなじ・かたちは もう ひとつの はこと おなじ
  const card = tok({ color: boxes[k].color, shape: boxes[1 - k].shape });
  const answer = rule === "color" ? k : 1 - k;
  return {
    speech: intro || (announce ? `こんどは ${RULE_SAY[rule]}で わけよう！` : ""),
    // ふたつの ルール：どちらの ルールかは かかない（わくを みて じぶんで きめる）
    prompt: hideRule
      ? `どっちの ルール？<span class="legend"><span class="sort-card mini">${tokSVG(tok({ color: "green", shape: "circle", size: 1 }))}</span>わく なし ＝ ${RULE_NAME.color}　<span class="sort-card mini framed">${tokSVG(tok({ color: "green", shape: "circle", size: 1 }))}</span>わく あり ＝ ${RULE_NAME.shape}</span>`
      : `${ruleIcon(rule)}<span>${RULE_NAME[rule]}で わけよう</span>${announce ? `<span class="hint switch">ルールが かわったよ！</span>` : `<span class="hint">同{おな}じ ${RULE_NAME[rule]}の はこに 入{い}れてね</span>`}`,
    choiceClass: "boxes",
    choices: boxes.map((b, i) => ({ value: i, label: `<span class="box">${tokSVG(b)}</span>` })),
    answer,
    quiet: true,
    wrongSpeech: () => `${RULE_SAY[rule]}で わけるよ`,
    render(stage) {
      stage.append(el("div", { class: "card-area" }, `<span class="sort-card${framed ? " framed" : ""}">${tokSVG(card)}</span>`));
      if (announce) { const pl = stage.closest(".play"); pl?.classList.add("flash-rule"); setTimeout(() => pl?.classList.remove("flash-rule"), 1600); }
    },
  };
}

// ---------- あべこべ（おひさま と つき） ----------
const SUN = `<svg viewBox="0 0 60 60" aria-hidden="true"><g stroke="#f59f00" stroke-width="4" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="30" y1="5" x2="30" y2="12" transform="rotate(${a} 30 30)"/>`).join("")}</g><circle cx="30" cy="30" r="13" fill="#ffd43b"/></svg>`;
const MOON = `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M38 8 A23 23 0 1 0 52 40 A18 18 0 1 1 38 8 Z" fill="#ffe066" stroke="#f2c94c" stroke-width="2"/><circle cx="14" cy="14" r="2" fill="#ffe066"/><circle cx="50" cy="12" r="1.6" fill="#ffe066"/></svg>`;
function oppositeTrial({ first }) {
  const show = pick(["sun", "moon"]);
  return {
    speech: first ? "おひさまが でたら つきを、つきが でたら おひさまを おしてね。 はんたいだよ！" : "",
    prompt: `あべこべ！ はんたいを おそう<span class="hint">おひさま → つき、つき → おひさま</span>`,
    choiceClass: "sky",
    choices: [{ value: "sun", label: `<span class="sky-btn day">${SUN}</span>` }, { value: "moon", label: `<span class="sky-btn night">${MOON}</span>` }],
    answer: show === "sun" ? "moon" : "sun",
    quiet: true,
    wrongSpeech: () => "はんたいだよ",
    render(stage) { stage.append(el("div", { class: "sky-card " + (show === "sun" ? "day" : "night") }, show === "sun" ? SUN : MOON)); },
  };
}

// ---------- れべる ----------
const seq = (fn) => () => Array.from({ length: TRIALS }, (_, i) => fn(i));
runGame("rules", {
  "1": { questionCount: TRIALS, makeQuestions: seq((i) => signalTrial({ mode: "wait", first: i === 0 })) },
  "2": { questionCount: TRIALS, makeQuestions: seq((i) => signalTrial({ mode: "gonogo", first: i === 0 })) },
  "3": { questionCount: TRIALS, makeQuestions: seq((i) => sortTrial({ rule: "color", intro: i === 0 ? "いろが おなじ はこに いれてね" : "" })) },
  "4": { questionCount: TRIALS, makeQuestions: seq((i) => sortTrial({ rule: "shape", intro: i === 0 ? "かたちが おなじ はこに いれてね" : "" })) },
  // さいしょは いろ、5かいめから かたちに きりかわる
  "5": { questionCount: TRIALS, makeQuestions: seq((i) => sortTrial({ rule: i < 4 ? "color" : "shape", announce: i === 4, intro: i === 0 ? "まずは いろで わけよう" : "" })) },
  "6": { questionCount: TRIALS, makeQuestions: seq((i) => oppositeTrial({ first: i === 0 })) },
  // わくが ある カードは かたち、わくが ない カードは いろ
  "7": {
    questionCount: TRIALS,
    makeQuestions: seq((i) => {
      const framed = i === 0 ? false : i === 1 ? true : Math.random() < 0.5;
      return sortTrial({ rule: framed ? "shape" : "color", framed, hideRule: true, intro: i === 0 ? "わくの ない カードは いろで、わくの ある カードは かたちで わけてね" : "" });
    }),
  },
});
