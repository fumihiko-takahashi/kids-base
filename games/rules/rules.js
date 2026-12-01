// しんごうと ルール（じっこう きのう：がまんする・ルールを きりかえる）
// - あおで すすめ／あかは とまれ：Go/No-Go を もとにした あそび（すぐ おしたく なる きもちを おさえる）
// - いろで・かたちで わけよう、ルール チェンジ、ふたつの ルール：DCCS（ルールで わけかたが かわる）を もとにした あそび
// - あべこべ：おひさまが でたら つき、つきが でたら おひさま（みた ものと はんたいを えらぶ）
// ⚠️ けんきゅうの かだいを あそびに した もの。これで じっこう きのう ぜんぶが のびる とは いえない（docs/LEARNING_DESIGN.md）。
import { runGame } from "../../js/core/game.js";
import { sound } from "../../js/core/sound.js";
import { speechDone } from "../../js/core/speech.js";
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
    speech: first ? (mode === "wait" ? "信号{~しんごう}が 青{あお}に なったら、進{~すす}む ボタンを 押{~お}してね" : "青{あお}なら 押{~お}す。赤{あか}は 押{~お}さずに 待{~ま}ってね") : "",
    prompt: mode === "wait"
      ? `青{あお}に なったら 押{~お}してね<span class="hint">早{はや}く 押{~お}しすぎない ように</span>`
      : `青{あお}は 押{~お}す・赤{あか}は 待{~ま}つ<span class="hint">赤{あか}の ときは 我慢{~がまん}！</span>`,
    choices: [],
    answer: kind,
    quiet: true,
    quietText: kind === "go" ? "〇 進{~すす}めた！" : "〇 止{と}まれたね！",
    wrongSpeech: (v) => (v === "early" ? "青{あお}に なってから 押{~お}してね" : v === "go" ? "赤{あか}は 止{と}まってね" : v === "slow" ? "青{あお}の ときは すぐ 押{~お}そう" : ""),
    render(stage, ctx) {
      const light = el("div", { class: "signal-box" }, signalSVG("off"));
      const road = el("div", { class: "lane" }, `<span class="mini-car">${carSVG()}</span>`);
      const btn = el("button", { class: "go-btn" }, "▶ 進{~すす}む");
      stage.append(light, road, btn);
      let state = "off";
      const timers = [];
      const turn = (s) => { state = s; light.innerHTML = signalSVG(s); if (s !== "off") sound.tap(); };
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        if (state === "go") { clearTimeout(slowT); road.classList.add("drive"); ctx.answer("go"); btn.disabled = true; return; }
        ctx.answer(state === "off" ? "early" : "go"); // まだ（はやすぎ）／あかで おした
        if (state === "stop") btn.disabled = true; // あかでは もう おせない（まてば 〇）
      });
      let slowT = 0;
      // さいしょの せつめいを よみおわってから しんごうを はじめる（よんでいる あいだに おして × に ならない ように）
      const start = () => {
        if (!alive) return;
        const at = mode === "wait" ? randInt(900, 2600) : randInt(700, 1300);
        timers.push(setTimeout(() => {
          turn(kind);
          // あかは 2.6びょう まてたら 〇。あおは 2.2びょう いないに おす（おそいと 1かい ×、そのあと おせば すすむ）
          if (kind === "stop") timers.push(setTimeout(() => ctx.answer("stop"), 2600));
          else if (mode === "gonogo") { slowT = setTimeout(() => ctx.answer("slow"), 2200); timers.push(slowT); }
        }, at));
      };
      let alive = true;
      if (first) speechDone().then(start); else start();
      timers.push({ stop: () => (alive = false) });
      return () => timers.forEach((t) => (t && t.stop ? t.stop() : clearTimeout(t)));
    },
  };
  return q;
}

function carSVG() {
  // すすむ むき（みぎ）に まえを むける：ながい ボンネットと ライトが みぎ
  return `<svg viewBox="0 0 60 34" aria-hidden="true"><g transform="translate(61 0) scale(-1 1)"><path d="M4 22 Q4 16 10 15 L17 14 L23 6 Q25 4 28 4 L40 4 Q44 4 46 7 L51 14 Q57 15 57 21 L57 25 Q57 28 54 28 L7 28 Q4 28 4 25Z" fill="#3b82f6"/>
    <path d="M20 14 L25 8 L32 8 L32 14Z M35 8 L41 8 L46 14 L35 14Z" fill="#d6f0ff"/><circle cx="16" cy="28" r="5" fill="#333"/><circle cx="45" cy="28" r="5" fill="#333"/><circle cx="7" cy="19.5" r="2.2" fill="#ffd43b"/></g></svg>`;
}

// ---------- わけよう（いろ／かたち） ----------
const RULE_NAME = { color: "色{いろ}", shape: "形{かたち}" };
const RULE_SAY = { color: "色{いろ}", shape: "形{かたち}" };
/** ルールの しるし（いろ＝3つの いろの まる、かたち＝はいいろの 3つの かたち） */
function ruleIcon(rule) {
  return rule === "color"
    ? `<span class="rule-icon">${["red", "blue", "yellow"].map((c) => tokSVG(tok({ color: c, shape: "circle", size: 1 }))).join("")}</span>`
    : `<span class="rule-icon gray">${["circle", "triangle", "star"].map((s) => tokSVG(tok({ color: "purple", shape: s, size: 1 }))).join("")}</span>`;
}

/**
 * わけよう の 1かい ぶん。はこ2つ（あかい まる／あおい ほし など）に、いろと かたちが ぎゃくの カード（あおい まる など）を いれる。
 * ルールが いろ なら いろが おなじ はこ、かたち なら かたちが おなじ はこ。
 * sign：カードの うえに ルールの かんばんを だす（ふたつの ルール：まいかい かんばんを みて きりかえる）
 */
function sortTrial({ rule, announce, intro = "", sign = false }) {
  const [c1, c2] = shuffle(COLORS).slice(0, 2).map((c) => c.id);
  const [s1, s2] = shuffle(SHAPES).slice(0, 2).map((s) => s.id);
  const boxes = [tok({ color: c1, shape: s1 }), tok({ color: c2, shape: s2 })];
  const k = randInt(0, 1);
  // カードは、いろは はこ k と おなじ・かたちは もう ひとつの はこと おなじ
  const card = tok({ color: boxes[k].color, shape: boxes[1 - k].shape });
  const answer = rule === "color" ? k : 1 - k;
  return {
    speech: intro || (announce ? `今度{~こんど}は ${RULE_SAY[rule]}で 分{わ}けよう！` : sign ? `${RULE_SAY[rule]}！` : ""),
    // ふたつの ルール：もんだいぶんでは なく、カードの うえの かんばんで ルールを しらせる
    prompt: sign
      ? `看板{~かんばん}の ルールで 分{わ}けよう<span class="hint">色{いろ} の 看板{~かんばん} → 同{おな}じ 色{いろ}へ／形{かたち} の 看板{~かんばん} → 同{おな}じ 形{かたち}へ</span>`
      : `${ruleIcon(rule)}<span>${RULE_NAME[rule]}で 分{わ}けよう</span>${announce ? `<span class="hint switch">ルールが 変{~か}わったよ！</span>` : `<span class="hint">同{おな}じ ${RULE_NAME[rule]}の 箱{~はこ}に 入{い}れてね</span>`}`,
    choiceClass: "boxes",
    choices: boxes.map((b, i) => ({ value: i, label: `<span class="box">${tokSVG(b)}</span>` })),
    answer,
    quiet: true,
    wrongSpeech: () => `${RULE_SAY[rule]}で 分{わ}けるよ`,
    render(stage) {
      stage.append(el("div", { class: "card-area" }, `${sign ? ruleSign(rule) : ""}<span class="sort-card">${tokSVG(card)}</span>`));
      if (announce) { const pl = stage.closest(".play"); pl?.classList.add("flash-rule"); setTimeout(() => pl?.classList.remove("flash-rule"), 1600); }
    },
  };
}

// ---------- あべこべ（はんたいを おす） ----------
// 「おおきい ⇄ ちいさい」「うえ ⇄ した」「ひだり ⇄ みぎ」「たくさん ⇄ ひとつ」。
// でた ものと おなじ ものを おしたく なる きもちを おさえて、はんたいを おす。くみあわせは まいかい かわる。
const ARROW = (rot) => `<svg viewBox="0 0 60 60" aria-hidden="true"><g transform="rotate(${rot} 30 30)"><path d="M30 6 L50 28 L37 28 L37 54 L23 54 L23 28 L10 28 Z" fill="#4dabf7" stroke="#1c7ed6" stroke-width="2" stroke-linejoin="round"/></g></svg>`;
const DOTS = (n) => `<svg viewBox="0 0 60 60" aria-hidden="true">${(n === 1 ? [[30, 30]] : [[16, 16], [44, 16], [30, 30], [16, 44], [44, 44]]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${n === 1 ? 11 : 9}" fill="#f783ac"/>`).join("")}</svg>`;
const BALL = (r) => `<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="${r}" fill="#ffa94d" stroke="#e8590c" stroke-width="2"/></svg>`;
const PAIRS = [
  { id: "size", a: { word: "大{おお}きい", art: BALL(26) }, b: { word: "小{ちい}さい", art: BALL(10) } },
  { id: "updown", a: { word: "上{うえ}", art: ARROW(0) }, b: { word: "下{した}", art: ARROW(180) } },
  // ひだり⇄みぎ は 3〜5さいには まだ むずかしいので いれない（こたえられないのが がまんの せい では なく なる）
  { id: "many", a: { word: "たくさん", art: DOTS(5) }, b: { word: "一{ひと}つ", art: DOTS(1) } },
];
function oppositeTrial({ first, pair }) {
  const showA = Math.random() < 0.5;
  const shown = showA ? pair.a : pair.b, other = showA ? pair.b : pair.a;
  return {
    speech: first ? `出{で}た ものの 反対{~はんたい}を 押{~お}してね。${pair.a.word} が 出{で}たら ${pair.b.word}。 ${shown.word}！` : `${shown.word}！`,
    prompt: `あべこべ！ 反対{~はんたい}を 押{~お}そう<span class="hint">${pair.a.word} ⇄ ${pair.b.word}</span>`,
    choiceClass: "opp",
    choices: [pair.a, pair.b].map((x) => ({ value: x.word, label: `<span class="opp-btn">${x.art}<b>${x.word}</b></span>` })),
    answer: other.word,
    quiet: true,
    quietText: `〇 ${shown.word} の 反対{~はんたい}は ${other.word}`,
    wrongSpeech: () => `${shown.word} の 反対{~はんたい}は ${other.word} だよ`,
    render(stage) { stage.append(el("div", { class: "opp-card" }, `${shown.art}<b>${shown.word}</b>`)); },
  };
}
/** くみあわせを まぜる（おなじ くみあわせが 3かい つづかない） */
function oppositeSet(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    let p;
    do { p = pick(PAIRS); } while (out.length >= 2 && out[out.length - 1] === p && out[out.length - 2] === p);
    out.push(p);
  }
  return out.map((pair, i) => oppositeTrial({ first: i === 0 || pair !== out[i - 1], pair }));
}

// ---------- ルールの かんばん（ふたつの ルール） ----------
/** カードの うえに だす かんばん：いろ（いろの まる3つ）／かたち（はいいろの かたち3つ） */
function ruleSign(rule) {
  return `<span class="rule-sign ${rule}">${ruleIcon(rule)}<b>${rule === "color" ? "色{いろ}" : "形{かたち}"}</b></span>`;
}

/** ルール チェンジ：10かいの うちに 2〜3かい ルールが かわる（1つの まとまりは 2かい いじょう） */
function changeSet(n = 10) {
  const switches = randInt(2, 3);
  const cuts = new Set();
  while (cuts.size < switches) { const c = randInt(2, n - 2); if ([...cuts].every((x) => Math.abs(x - c) >= 2)) cuts.add(c); }
  let rule = pick(["color", "shape"]);
  return Array.from({ length: n }, (_, i) => {
    const announce = cuts.has(i);
    if (announce) rule = rule === "color" ? "shape" : "color";
    return sortTrial({ rule, announce, intro: i === 0 ? `まずは ${RULE_SAY[rule]}で 分{わ}けよう。途中{~とちゅう}で ルールが 変{~か}わるよ` : "" });
  });
}

// ---------- れべる ----------
const seq = (fn) => () => Array.from({ length: TRIALS }, (_, i) => fn(i));
runGame("rules", {
  "1": { questionCount: TRIALS, makeQuestions: seq((i) => signalTrial({ mode: "wait", first: i === 0 })) },
  "2": { questionCount: TRIALS, makeQuestions: seq((i) => signalTrial({ mode: "gonogo", first: i === 0 })) },
  "3": { questionCount: TRIALS, makeQuestions: seq((i) => sortTrial({ rule: "color", intro: i === 0 ? "色{いろ}が 同{おな}じ 箱{~はこ}に 入{い}れてね" : "" })) },
  "4": { questionCount: TRIALS, makeQuestions: seq((i) => sortTrial({ rule: "shape", intro: i === 0 ? "形{かたち}が 同{おな}じ 箱{~はこ}に 入{い}れてね" : "" })) },
  // 10かいの うちに 2〜3かい ルールが かわる
  "5": { questionCount: 10, makeQuestions: () => changeSet(10) },
  "6": { questionCount: TRIALS, makeQuestions: () => oppositeSet(TRIALS) },
  // カードの うえの かんばんで ルールが きまる（まいかい かわる かも）
  "7": {
    questionCount: TRIALS,
    makeQuestions: () => {
      // かんばんが かわる かいすうを 3かい いじょうに する
      let rules;
      do { rules = Array.from({ length: TRIALS }, () => pick(["color", "shape"])); } while (rules.filter((r, i) => i && r !== rules[i - 1]).length < 3);
      return rules.map((rule, i) => sortTrial({ rule, sign: true, intro: i === 0 ? `カードの 上{うえ}の 看板{~かんばん}を 見{み}てね。色{いろ} なら 同{おな}じ 色{いろ}、形{かたち} なら 同{おな}じ 形{かたち}の 箱{~はこ}に 入{い}れよう。${RULE_SAY[rule]}！` : "" }));
    },
  },
});
