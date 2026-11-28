import { runGame } from "../../js/core/game.js";
import { speak, numJa } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { randInt, numberChoices, pick, el } from "../../js/core/util.js";

const FRUITS = ["🍎", "🍊", "🍓", "🍌", "🍇", "🍑", "🍒", "🍋"];

/**
 * くだものの え。さわると「いち、に、さん…」と ぜんぶを とおして かぞえてくれる。
 * nums: たす かず（2こ または 3こ）
 * frame: true で 10この わく（5×2）に いれる（くりあがりの れんしゅう。2こ の ときだけ）
 */
function pictures(stage, nums, { frame = false } = {}) {
  if (nums.length > 2) frame = false;
  const wrap = el("div", { class: "sum-pics" + (frame ? " framed" : "") + (nums.length > 2 ? " three" : "") });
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
  nums.forEach((n, i) => {
    if (i) wrap.appendChild(el("span", { class: "plus" }, "+"));
    wrap.appendChild(group(n, pick(FRUITS)));
  });
  const reset = el("button", { class: "mini-btn" }, "↺ 数{かぞ}えなおす");
  reset.addEventListener("click", () => {
    counted = 0;
    items.splice(0).forEach((it) => { delete it.dataset.n; it.querySelector(".badge")?.remove(); });
    sound.tap();
  });
  stage.append(wrap, reset);
}

function question(nums, { pics = true, frame = false, max }) {
  const sum = nums.reduce((x, y) => x + y, 0);
  const said = nums.map(numJa).join(" たす ");
  let stageRef = null, shown = pics;
  return {
    speech: `${said} は いくつ？`,
    // ながい しき（みっつの かず・2けた）は もじを ちいさく して 1ぎょうに おさめる
    prompt: `<span class="big"${nums.join("").length > 2 ? ' style="font-size:46px"' : ""}>${nums.join(" + ")}</span><span class="hint">${pics ? "果物{くだもの}を さわって 数{かぞ}えても いいよ" : "わからなかったら 絵{え}が 出{で}るよ"}</span>`,
    choices: numberChoices(sum, 3, 1, max).map((v) => ({ value: v, label: v })),
    answer: sum,
    correctSpeech: `${said} は ${numJa(sum)}！`,
    render(stage) {
      stageRef = stage;
      if (pics) pictures(stage, nums, { frame });
    },
    // 2かい まちがえたら えを だす
    hint() {
      if (shown || !stageRef) return;
      shown = true;
      pictures(stageRef, nums, { frame: sum > 10 });
    },
  };
}

/** もんだいを つくる（おなじ もんだいが つづかない ように） */
const make = (gen, opts) => (count) => {
  const qs = [], seen = new Set();
  let guard = 0;
  while (qs.length < count && guard++ < 500) {
    const nums = gen();
    const sum = nums.reduce((x, y) => x + y, 0);
    const k = nums.join("+");
    if (seen.has(k) || (qs.length && qs[qs.length - 1].answer === sum)) continue;
    seen.add(k);
    qs.push(question(nums, opts));
  }
  return qs;
};

const upTo = (max) => () => { const s = randInt(2, max); const a = randInt(1, s - 1); return [a, s - a]; };
const carry = () => { const a = randInt(3, 9); const b = randInt(Math.max(2, 11 - a), 9); return [a, b]; };
/** ふたつの かず（どちらも 10まで、こたえ 11〜20） */
const upTo20 = () => { const s = randInt(11, 20); const a = randInt(s - 10, 10); return [a, s - a]; };
/** みっつの かず（こたえ 6〜20） */
const three = () => {
  for (;;) {
    const nums = [randInt(1, 9), randInt(1, 9), randInt(1, 9)];
    const sum = nums[0] + nums[1] + nums[2];
    if (sum >= 6 && sum <= 20) return nums;
  }
};

runGame("addition", {
  "1": { questionCount: 5, makeQuestions: make(upTo(5), { max: 6 }) },
  "2": { questionCount: 5, makeQuestions: make(upTo(10), { max: 11 }) },
  "3": { questionCount: 5, makeQuestions: make(upTo(10), { pics: false, max: 11 }) },
  "4": { questionCount: 5, makeQuestions: make(carry, { frame: true, max: 19 }) },
  // ⚠️ レベルの ならびは js/data/games.js で きめる（4 → 6 → 5 の じゅん）
  "6": { questionCount: 5, makeQuestions: make(upTo20, { pics: false, max: 21 }) },
  "5": { questionCount: 5, makeQuestions: make(three, { pics: false, max: 21 }) },
});
