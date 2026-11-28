import { runGame } from "../../js/core/game.js";
import { speak, NUMBERS_JA } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { randInt, numberChoices, pick, el } from "../../js/core/util.js";

const FRUITS = ["🍎", "🍊", "🍓", "🍌", "🍇", "🍑", "🍒", "🍋"];

/** 0〜20 を ひらがなで よむ */
export function numJa(n) {
  if (n <= 10) return NUMBERS_JA[n];
  if (n < 20) return "じゅう" + NUMBERS_JA[n - 10];
  return "にじゅう";
}

/**
 * くだものの え。さわると「いち、に、さん…」と ぜんぶを とおして かぞえてくれる。
 * frame: true で 10この わく（5×2）に いれる（くりあがりの れんしゅう）
 */
function pictures(stage, a, b, { frame = false } = {}) {
  const [fa, fb] = [pick(FRUITS), pick(FRUITS)];
  const wrap = el("div", { class: "sum-pics" + (frame ? " framed" : "") });
  let counted = 0;
  const items = [];
  const group = (n, fruit) => {
    const g = el("div", { class: "group" });
    const cells = frame ? 10 : n;
    for (let i = 0; i < cells; i++) {
      if (i >= n) { g.appendChild(el("span", { class: "cell empty" })); continue; }
      const it = el("button", { class: "cell", "aria-label": "くだもの" }, fruit);
      it.addEventListener("click", () => {
        if (it.dataset.n) return;
        counted++;
        it.dataset.n = counted;
        it.appendChild(el("span", { class: "badge" }, counted));
        items.push(it);
        sound.tap();
        speak(numJa(counted));
      });
      g.appendChild(it);
    }
    return g;
  };
  wrap.append(group(a, fa), el("span", { class: "plus" }, "+"), group(b, fb));
  const reset = el("button", { class: "mini-btn" }, "↺ かぞえなおす");
  reset.addEventListener("click", () => {
    counted = 0;
    items.splice(0).forEach((it) => { delete it.dataset.n; it.querySelector(".badge")?.remove(); });
    sound.tap();
  });
  stage.append(wrap, reset);
}

function question(a, b, { pics = true, frame = false, max }) {
  const sum = a + b;
  let stageRef = null, shown = pics;
  return {
    speech: `${numJa(a)} たす ${numJa(b)} は いくつ？`,
    prompt: `<span class="big">${a} + ${b}</span><span class="hint">${pics ? "くだものを さわって かぞえても いいよ" : "わからなかったら えが でるよ"}</span>`,
    choices: numberChoices(sum, 3, 1, max).map((v) => ({ value: v, label: v })),
    answer: sum,
    correctSpeech: `${numJa(a)} たす ${numJa(b)} は ${numJa(sum)}！`,
    render(stage) {
      stageRef = stage;
      if (pics) pictures(stage, a, b, { frame });
    },
    // 2かい まちがえたら えを だす
    hint() {
      if (shown || !stageRef) return;
      shown = true;
      pictures(stageRef, a, b, { frame: sum > 10 });
    },
  };
}

/** a + b を つくる（おなじ もんだいが つづかない ように） */
const make = (gen, opts) => (count) => {
  const qs = [], seen = new Set();
  let guard = 0;
  while (qs.length < count && guard++ < 500) {
    const [a, b] = gen();
    const k = `${a}+${b}`;
    if (seen.has(k) || (qs.length && qs[qs.length - 1].answer === a + b)) continue;
    seen.add(k);
    qs.push(question(a, b, opts));
  }
  return qs;
};

const upTo = (max) => () => { const s = randInt(2, max); const a = randInt(1, s - 1); return [a, s - a]; };
const carry = () => { const a = randInt(3, 9); const b = randInt(Math.max(2, 11 - a), 9); return [a, b]; };

runGame("addition", {
  "1": { questionCount: 5, makeQuestions: make(upTo(5), { max: 6 }) },
  "2": { questionCount: 5, makeQuestions: make(upTo(10), { max: 11 }) },
  "3": { questionCount: 5, makeQuestions: make(upTo(10), { pics: false, max: 11 }) },
  "4": { questionCount: 5, makeQuestions: make(carry, { frame: true, max: 19 }) },
});
