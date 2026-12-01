import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
const ic = (name) => iconHTML(`svg:${name}`); // オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがう）
import { speak, NUMBERS_JA } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { randInt, shuffle, numberChoices, el, pick, later } from "../../js/core/util.js";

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
  const reset = el("button", { class: "mini-btn" }, "↺ 数{かぞ}え直{なお}す");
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
    speech: "車{くるま}は 何台{なんだい} あるかな？",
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
    speech: `${target.adj} 車{くるま}は 何台{なんだい} あるかな？`,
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
    speech: "車{くるま}が 何台{なんだい} 通{とお}るかな？ よく 見{み}ててね",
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
        timers.push(setTimeout(() => { ctx.ready(); speak("何台{なんだい} だった？"); }, t + 2400));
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
  const fastWord = speed === "fast" ? "速{~はや}い " : "";
  return {
    speech: two
      ? `${fastWord}車{くるま}が 両方{~りょうほう}から 来{く}るよ。 全部{ぜんぶ}で 何台{なんだい} 通{とお}るかな？`
      : `${fastWord}車{くるま}が 何台{なんだい} 通{とお}るかな？ よく 見{み}ててね`,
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
        timers.push(setTimeout(() => { ctx.ready(); speak("全部{ぜんぶ}で 何台{なんだい} だった？"); }, t + DURATION));
      };
      again.addEventListener("click", () => { sound.tap(); run(); });
      run();
      return () => timers.forEach(clearTimeout);
    },
    choices: numberChoices(n, 3, 1, 10).map((v) => ({ value: v, label: v })),
    answer: n,
  };
};

// ---------- パッと 見{み}て いくつ？（そっかんてきな かずの にんしき） ----------
// 1〜4台を すこしだけ みせて、しゃったーを しめる。かぞえる ひまが ないので「ぱっと みて わかる」ちからを つかう。
// こたえたら しゃったーが あいて、1台ずつ かぞえて たしかめる。
const flashQuestion = ({ max, ms }) => () => {
  const n = randInt(1, max);
  const color = pick(COLORS).hex;
  const slots = 6;
  const places = shuffle([...Array(slots).keys()]).slice(0, n);
  let lot = null, cover = null, carEls = [], peeks = 0, closeT = 0;
  const show = (time) => {
    cover.classList.remove("closed");
    clearTimeout(closeT); closeT = later(() => cover.classList.add("closed"), time);
  };
  return {
    speech: "ぱっと 見{み}て！ 車{くるま}は 何台{なんだい}？",
    prompt: `パッと 見{み}て！ 車{くるま}は 何台{なんだい}？<span class="hint">すぐに 隠{~かく}れるよ。数{かぞ}えずに 当{あ}ててね</span>`,
    deferChoices: true,
    choices: numberChoices(n, 3, 1, max + 1).map((v) => ({ value: v, label: v })),
    answer: n,
    revealText: { during: "見{み}て みよう", ok: `正解{せいかい}！ ${n}台{だい}`, ng: `${n}台{だい} だったね` },
    render(stage, ctx) {
      lot = el("div", { class: "lot flash" });
      for (let i = 0; i < slots; i++) {
        const cell = el("div", { class: "slot" });
        if (places.includes(i)) { const c = el("div", { class: "car" }, carSVG(color)); carEls.push(c); cell.appendChild(c); }
        lot.appendChild(cell);
      }
      cover = el("div", { class: "shutter closed" }, "<span>？</span>"); // さいしょは しまっている
      const box = el("div", { class: "flash-box" });
      box.append(lot, cover);
      // もういちど みる（1かい だけ）
      const again = el("button", { class: "mini-btn" }, `${ic("eyes")} もう 一回{=いっかい} 見{み}る`);
      again.addEventListener("click", () => { if (peeks++ >= 1) return; sound.tap(); show(ms); if (peeks >= 1) again.disabled = true; });
      stage.append(box, again);
      // すこし まってから みせる（よみあげの あいだ）
      const t1 = setTimeout(() => { sound.tap(); show(ms); }, 900);
      const t2 = setTimeout(() => ctx.ready(), 900 + ms + 200);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    },
    reveal() {
      clearTimeout(closeT); // 「もう一回 見る」の しまる タイマーで、こたえあわせ中に しまらない ように
      cover.classList.remove("closed");
      return new Promise((resolve) => {
        carEls.forEach((c, i) => later(() => {
          c.appendChild(el("span", { class: "badge" }, i + 1));
          sound.tap(); speak(NUMBERS_JA[i + 1]);
        }, 400 + i * 500));
        later(resolve, 600 + carEls.length * 500);
      });
    },
  };
};

// ---------- どっちが 多{おお}い？（かずの ひかく） ----------
// 2つの ちゅうしゃじょうの うち、くるまが おおい ほうを えらぶ。
// くるまの おおきさを かえて「ひろく みえる ほう＝おおい」とは かぎらないように する。
// こたえたら、両方{りょうほう}の くるまに 1、2、3… と じゅんに ばんごうを つけて、あまった くるまで くらべる。
const compareQuestion = ({ min, max }) => () => {
  let a, b;
  do { a = randInt(min, max); b = randInt(min, max); } while (a === b);
  const more = a > b ? 0 : 1;
  // すくない ほうを おおきい くるまに する（50%）／おなじ おおきさ（50%）
  const bigFew = Math.random() < 0.5;
  const sides = [a, b].map((n, i) => ({ n, big: bigFew && i !== more, color: pick(COLORS).hex }));
  const lotHTML = (sd, i) => {
    const cols = sd.big ? 3 : 5;
    return `<span class="cmp-lot" data-side="${i}" style="--cols:${cols}">${Array.from({ length: sd.n }, () => `<span class="car">${carSVG(sd.color)}</span>`).join("")}</span>`;
  };
  return {
    speech: "車{くるま}が 多{おお}いのは どっちかな？",
    prompt: `車{くるま}が 多{おお}いのは どっち？<span class="hint">大{おお}きさに 騙{~だま}されないでね</span>`,
    choiceClass: "compare",
    choices: sides.map((sd, i) => ({ value: i, label: lotHTML(sd, i) })),
    answer: more,
    revealText: { during: "比{~くら}べて みよう", ok: "正解{せいかい}！ こっちが 多{おお}いね", ng: "こっちの ほうが 多{おお}かったね", wait: 2800 },
    reveal() {
      const lots = [...document.querySelectorAll(".cmp-lot")];
      const cars = lots.map((l) => [...l.querySelectorAll(".car")]);
      const top = Math.max(a, b);
      return new Promise((resolve) => {
        for (let k = 0; k < top; k++) {
          later(() => {
            cars.forEach((cs) => { if (cs[k]) cs[k].appendChild(el("span", { class: "badge" + (k >= Math.min(a, b) ? " extra" : "") }, k + 1)); });
            sound.tap(); speak(NUMBERS_JA[k + 1]);
          }, 300 + k * 450);
        }
        later(resolve, 600 + top * 450);
      });
    },
  };
};

// ---------- 同{おな}じ 数{かず}に しよう（いったいいち たいおう） ----------
// まっている くるまと、あいている ちゅうしゃばしょ。ぜんぶ とめられる？
// くるまの ならびと ばしょの ならびの ながさを わざと ちがえて、「ながい ほうが おおい」と おもわせない。
// こたえたら くるまが 1台ずつ ばしょに はいって、あまりが わかる。
const matchQuestion = ({ max }) => () => {
  const cars = randInt(2, max);
  const kind = pick(["same", "cars", "slots"]);
  const slots = kind === "same" ? cars : kind === "cars" ? randInt(1, cars - 1) : Math.min(max + 1, cars + randInt(1, 2));
  const color = pick(COLORS).hex;
  const spreadCars = Math.random() < 0.5; // くるまの ならびを ひろく するか
  let carEls = [], slotEls = [];
  return {
    speech: "車{くるま}を 全部{ぜんぶ} 駐車場{~ちゅうしゃじょう}に 止{と}められるかな？",
    prompt: `車{くるま}を 全部{ぜんぶ} 止{と}められる？<span class="hint">1台{だい}に 1つずつ 場所{ばしょ}が いるよ</span>`,
    choiceClass: "words",
    choices: [
      { value: "same", label: "ぴったり" },
      { value: "cars", label: "車{くるま}が 余{~あま}る" },
      { value: "slots", label: "場所{ばしょ}が 余{~あま}る" },
    ],
    answer: kind,
    revealText: {
      during: "止{と}めて みよう",
      ok: kind === "same" ? "正解{せいかい}！ ぴったりだね" : kind === "cars" ? "正解{せいかい}！ 車{くるま}が 余{~あま}ったね" : "正解{せいかい}！ 場所{ばしょ}が 余{~あま}ったね",
      ng: kind === "same" ? "ぴったり だったね" : kind === "cars" ? "車{くるま}が 余{~あま}ったね" : "場所{ばしょ}が 余{~あま}ったね",
      wait: 2800,
    },
    render(stage) {
      const lot = el("div", { class: "match-lot" + (spreadCars ? " tight" : " wide") });
      for (let i = 0; i < slots; i++) { const sl = el("div", { class: "pslot" }, "P"); slotEls.push(sl); lot.appendChild(sl); }
      const queue = el("div", { class: "queue" + (spreadCars ? " wide" : " tight") });
      for (let i = 0; i < cars; i++) { const c = el("div", { class: "car" }, carSVG(color)); carEls.push(c); queue.appendChild(c); }
      stage.append(el("div", { class: "match-label" }, "駐車場{~ちゅうしゃじょう}"), lot, el("div", { class: "match-label" }, "待{~ま}っている 車{くるま}"), queue);
    },
    reveal() {
      return new Promise((resolve) => {
        const pairs = Math.min(cars, slots);
        for (let i = 0; i < pairs; i++) later(() => {
          const c = carEls[i];
          c.classList.add("parked");
          slotEls[i].textContent = "";
          slotEls[i].appendChild(c);
          sound.tap(); speak(NUMBERS_JA[i + 1]);
        }, 300 + i * 450);
        later(() => {
          carEls.slice(pairs).forEach((c) => c.classList.add("left-over"));
          slotEls.slice(pairs).forEach((sl) => sl.classList.add("left-over"));
          resolve();
        }, 400 + pairs * 450);
      });
    },
  };
};

// ---------- 数{かず}の じゅんばん（すうちょくせん） ----------
// 0から 10までの めもりが ある みち。くるまが とまっている めもりは いくつ？
// さいしょは ほとんどの めもりに かずが ある。あとの もんだいは 0・5・10 だけ。
const lineQuestion = () => {
  let i = 0;
  return () => {
    const few = i++ >= 2;
    const n = randInt(1, 9);
    const labeled = (k) => k !== n && (!few || k === 0 || k === 5 || k === 10);
    let ticks = [];
    return {
      speech: "車{くるま}が 止{と}まっている ところは いくつ かな？",
      prompt: `車{くるま}が いるのは いくつの ところ？<span class="hint">${few ? "0と 5と 10を 目{め}じるしに してね" : "隣{~となり}の 数{かず}を 見{み}てね"}</span>`,
      choices: numberChoices(n, 3, 1, 9).map((v) => ({ value: v, label: v })),
      answer: n,
      correctSpeech: `${NUMBERS_JA[n]}！`,
      render(stage) {
        const line = el("div", { class: "numline" });
        const car = el("div", { class: "car nl-car" }, carSVG(pick(COLORS).hex));
        car.style.left = `${(n / 10) * 100}%`;
        line.appendChild(car);
        for (let k = 0; k <= 10; k++) {
          const t = el("div", { class: "tick" + (k % 5 === 0 ? " major" : "") }, `<span>${labeled(k) ? k : ""}</span>`);
          t.style.left = `${(k / 10) * 100}%`;
          ticks.push(t); line.appendChild(t);
        }
        const wrap = el("div", { class: "numline-wrap" });
        wrap.appendChild(line);
        stage.append(wrap);
      },
      onCorrect() {
        ticks.forEach((t, k) => { const sp = t.querySelector("span"); if (!sp.textContent) { sp.textContent = k; t.classList.add(k === n ? "hit" : "shown"); } });
      },
    };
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
  "8": { questionCount: 5, makeQuestions: make(flashQuestion({ max: 4, ms: 1200 })) },
  "9": { questionCount: 5, makeQuestions: make(compareQuestion({ min: 2, max: 8 })) },
  "10": { questionCount: 5, makeQuestions: make(matchQuestion({ max: 6 })) },
  "11": { questionCount: 5, makeQuestions: (n) => make(lineQuestion())(n) },
});
