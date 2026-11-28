import { runGame } from "../../js/core/game.js";
import { speak, NUMBERS_JA } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { randInt, shuffle, numberChoices, el, pick } from "../../js/core/util.js";

const COLORS = [
  { id: "red", hex: "#ef4444", adj: "赤{あか}い" },
  { id: "blue", hex: "#3b82f6", adj: "青{あお}い" },
  { id: "yellow", hex: "#facc15", adj: "黄色{きいろ}い" },
  { id: "green", hex: "#22c55e", adj: "緑{みどり}の" },
];

function carSVG(color) {
  // 絵は左向きに描いて、右向き（ひだり→みぎに はしる むき）に反転する
  return `<svg viewBox="0 0 120 72" aria-hidden="true"><g transform="translate(124 0) scale(-1 1)">
    <path d="M8 46 Q8 36 20 34 L34 31 L46 15 Q50 10 57 10 L82 10 Q89 10 93 16 L104 31 Q116 33 116 44 L116 52 Q116 57 111 57 L13 57 Q8 57 8 52Z" fill="${color}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>
    <path d="M40 31 L50 17 Q52 15 56 15 L67 15 L67 31Z M72 15 L82 15 Q86 15 88 18 L98 31 L72 31Z" fill="#d6f0ff"/>
    <circle cx="12" cy="42" r="3.5" fill="#fff6b0"/>
    <rect x="112" y="38" width="4" height="7" rx="2" fill="#c0262d"/>
    <circle cx="32" cy="57" r="11" fill="#333"/><circle cx="32" cy="57" r="4.5" fill="#bbb"/>
    <circle cx="90" cy="57" r="11" fill="#333"/><circle cx="90" cy="57" r="4.5" fill="#bbb"/>
  </g></svg>`;
}

/** ちゅうしゃじょうに くるまを ならべる。さわると「いち、に…」と かぞえてくれる */
function parking(stage, cars, slots = 12) {
  const lot = el("div", { class: "lot" });
  const places = shuffle([...Array(slots).keys()]).slice(0, cars.length);
  const cells = Array(slots).fill(null);
  places.forEach((p, i) => (cells[p] = cars[i]));
  let counted = 0;
  const marks = [];
  cells.forEach((color) => {
    const cell = el("div", { class: "slot" });
    if (color) {
      const car = el("button", { class: "car", "aria-label": "くるま" }, carSVG(color));
      if (Math.random() < 0.5) car.classList.add("flip");
      car.addEventListener("click", () => {
        if (car.dataset.n) return;
        counted++;
        car.dataset.n = counted;
        const badge = el("span", { class: "badge" }, counted);
        car.appendChild(badge);
        marks.push(car);
        sound.tap();
        speak(NUMBERS_JA[counted] || String(counted));
      });
      cell.appendChild(car);
    }
    lot.appendChild(cell);
  });
  const reset = el("button", { class: "mini-btn" }, "↺ 数{かぞ}えなおす");
  reset.addEventListener("click", () => {
    counted = 0;
    marks.splice(0).forEach((c) => { delete c.dataset.n; c.querySelector(".badge")?.remove(); });
    sound.tap();
  });
  stage.append(lot, reset);
}

const countQuestion = (min, max) => () => {
  const n = randInt(min, max);
  const cars = Array.from({ length: n }, () => pick(COLORS).hex);
  return {
    speech: "くるまは なんだい あるかな？",
    prompt: `車{くるま}は 何台{なんだい}？<span class="hint">車{くるま}を さわって 数{かぞ}えてね</span>`,
    render: (stage) => parking(stage, cars),
    choices: numberChoices(n, 3, 1, max).map((v) => ({ value: v, label: v })),
    answer: n,
  };
};

function colorQuestion() {
  const [target, ...others] = shuffle(COLORS);
  const n = randInt(1, 5);
  const otherCount = randInt(2, 9 - n);
  const cars = shuffle([
    ...Array(n).fill(target.hex),
    ...Array.from({ length: otherCount }, () => pick(others.slice(0, 2)).hex),
  ]);
  return {
    speech: `${target.adj} くるまは なんだい あるかな？`,
    prompt: `<span class="color-chip" style="background:${target.hex}"></span>${target.adj} 車{くるま}は 何台{なんだい}？<span class="hint">ほかの 色{いろ}は 数{かぞ}えないよ</span>`,
    render: (stage) => parking(stage, cars),
    choices: numberChoices(n, 3, 1, 9).map((v) => ({ value: v, label: v })),
    answer: n,
  };
}

/** くるまが みちを はしっていく。とおりすぎた かずを こたえる */
function driveQuestion() {
  const n = randInt(1, 5);
  const colors = Array.from({ length: n }, () => pick(COLORS).hex);
  return {
    speech: "くるまが なんだい とおるかな？ よく みててね",
    prompt: `車{くるま}が 何台{なんだい} 通{とお}るかな？<span class="hint">よく 見{み}ててね</span>`,
    deferChoices: true,
    render(stage, ctx) {
      const road = el("div", { class: "road" });
      const again = el("button", { class: "mini-btn" }, "▶ もう一度{いちど} 見{み}る");
      stage.append(road, again);
      let timers = [];
      const run = () => {
        timers.forEach(clearTimeout); timers = [];
        road.innerHTML = "";
        let t = 400;
        colors.forEach((c) => {
          timers.push(setTimeout(() => {
            const car = el("div", { class: "driving" }, carSVG(c));
            road.appendChild(car);
            timers.push(setTimeout(() => car.remove(), 3200));
          }, t));
          t += randInt(1100, 1700);
        });
        timers.push(setTimeout(() => { ctx.ready(); speak("なんだい だった？"); }, t + 2400));
      };
      again.addEventListener("click", () => { sound.tap(); run(); });
      run();
      return () => timers.forEach(clearTimeout);
    },
    choices: numberChoices(n, 3, 1, 6).map((v) => ({ value: v, label: v })),
    answer: n,
  };
}

/** くるまの はやさ（DURATION：がめんを よこぎる じかん、GAP：つぎの くるままでの あいだ） */
const SPEED = {
  normal: { duration: 3000, gap: [1100, 1700] },
  fast: { duration: 1500, gap: [450, 950] },
};

/**
 * はしる くるまを かぞえる（レベル5〜7）。
 * lanes: 1 … ひだり→みぎ だけ / 2 … したの しゃせんは ひだり→みぎ、うえの しゃせんは みぎ→ひだり（くるまも そっちを むく）
 */
const laneQuestion = ({ lanes, speed, count }) => () => {
  const n = randInt(count[0], count[1]);
  const two = lanes === 2;
  const cars = Array.from({ length: n }, () => ({ color: pick(COLORS).hex, toLeft: two && Math.random() < 0.5 }));
  if (two && (cars.every((c) => c.toLeft) || cars.every((c) => !c.toLeft))) cars[0].toLeft = !cars[0].toLeft; // りょうほうから くる
  const DURATION = SPEED[speed].duration;
  const fastWord = speed === "fast" ? "はやい " : "";
  return {
    speech: two
      ? `${fastWord}くるまが りょうほうから くるよ。 ぜんぶで なんだい とおるかな？`
      : `${fastWord}くるまが なんだい とおるかな？ よく みててね`,
    prompt: two
      ? `全部{ぜんぶ}で 何台{なんだい} 通{とお}るかな？<span class="hint">左{ひだり}からも 右{みぎ}からも 来{く}るよ</span>`
      : `車{くるま}が 何台{なんだい} 通{とお}るかな？<span class="hint">${speed === "fast" ? "速{はや}いよ！ よく 見{み}ててね" : "よく 見{み}ててね"}</span>`,
    deferChoices: true,
    render(stage, ctx) {
      const road = el("div", { class: "road two" + (two ? "" : " one") });
      const again = el("button", { class: "mini-btn" }, "▶ もう一度{いちど} 見{み}る");
      stage.append(road, again);
      let timers = [];
      const run = () => {
        timers.forEach(clearTimeout); timers = [];
        road.innerHTML = "";
        const w = road.clientWidth;
        let t = 500;
        cars.forEach((c) => {
          timers.push(setTimeout(() => {
            const car = el("div", { class: "driving lane " + (c.toLeft ? "upper" : "lower") }, carSVG(c.color));
            road.appendChild(car);
            const [from, to] = c.toLeft ? [w + 10, -110] : [-110, w + 10];
            car.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: DURATION, easing: "linear", fill: "forwards" });
            timers.push(setTimeout(() => car.remove(), DURATION + 100));
          }, t));
          t += randInt(SPEED[speed].gap[0], SPEED[speed].gap[1]);
        });
        timers.push(setTimeout(() => { ctx.ready(); speak("ぜんぶで なんだい だった？"); }, t + DURATION));
      };
      again.addEventListener("click", () => { sound.tap(); run(); });
      run();
      return () => timers.forEach(clearTimeout);
    },
    choices: numberChoices(n, 3, 1, 10).map((v) => ({ value: v, label: v })),
    answer: n,
  };
};

/** 同じ答えが続きすぎないように作る */
const make = (fn) => (count) => {
  const qs = [];
  while (qs.length < count) {
    const q = fn();
    if (qs.length && qs[qs.length - 1].answer === q.answer) continue;
    qs.push(q);
  }
  return qs;
};

runGame("counting", {
  "1": { questionCount: 5, makeQuestions: make(countQuestion(1, 5)) },
  "2": { questionCount: 5, makeQuestions: make(countQuestion(3, 10)) },
  "3": { questionCount: 5, makeQuestions: make(colorQuestion) },
  "4": { questionCount: 5, makeQuestions: make(driveQuestion) },
  // ⚠️ レベルの ならびは js/data/games.js で きめる（4 → 6 → 7 → 5 の じゅん）
  "6": { questionCount: 5, makeQuestions: make(laneQuestion({ lanes: 1, speed: "fast", count: [3, 6] })) },
  "7": { questionCount: 5, makeQuestions: make(laneQuestion({ lanes: 2, speed: "normal", count: [3, 7] })) },
  "5": { questionCount: 5, makeQuestions: make(laneQuestion({ lanes: 2, speed: "fast", count: [3, 8] })) },
});
