import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
import { speak, numJa } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { randInt, numberChoices, pick, el } from "../../js/core/util.js";

// さくらんぼは 1つの 絵に 実が 2つ あって 数えまちがえやすいので 使わない
// ぶどう（1つの 絵に たくさん 実が ある）も かぞえにくいので つかわない
// くだものは オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがうので つかわない）。かずを かぞえる ので かたちと いろが はっきり ちがう もの
const FRUITS = ["apple", "orange", "strawberry", "banana", "peach", "lemon"].map((n) => iconHTML(`svg:${n}`));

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
  const reset = el("button", { class: "mini-btn" }, "↺ 数{かぞ}え直{なお}す");
  reset.addEventListener("click", () => {
    counted = 0;
    items.splice(0).forEach((it) => { delete it.dataset.n; it.querySelector(".badge")?.remove(); });
    sound.tap();
  });
  stage.append(wrap, reset);
}

function question(nums, { pics = true, frame = false, max }) {
  const sum = nums.reduce((x, y) => x + y, 0);
  const said = nums.map(numJa).join(" 足{た}す ");
  let stageRef = null, shown = pics;
  return {
    speech: `${said} は いくつ？`,
    // ながい しき（みっつの かず・2けた）は もじを ちいさく して 1ぎょうに おさめる
    prompt: `<span class="big"${nums.join("").length > 2 ? ' style="font-size:46px"' : ""}>${nums.join(" + ")}</span><span class="hint">${pics ? "果物{くだもの}を さわって 数{かぞ}えても いいよ" : "分{わ}からなかったら 絵{え}が 出{で}るよ"}</span>`,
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

// ---------- かずの ごうせい・ぶんかい（5を つくろう・10を つくろう） ----------
// 5（または 10）の わくに くだものが いくつか はいっている。「あと いくつで いっぱい？」
// こたえたら あいた ますに べつの くだものが はいって「3と 2で 5」と みせる。
function frameQuestion(total) {
  const a = randInt(1, total - 1), b = total - a;
  const [f1, f2] = pickTwo(FRUITS);
  let frame = null;
  return {
    key: `${total}:${a}`,
    speech: `${numJa(a)}個{こ} 入{はい}っているよ。あと いくつで ${numJa(total)}個{こ} かな？`,
    prompt: `あと いくつで <span class="num-big">${total}</span>？<span class="hint">空{あ}いている ますを 見{み}てね</span>`,
    choices: numberChoices(b, 3, 1, total).map((v) => ({ value: v, label: v })),
    answer: b,
    correctSpeech: `${numJa(a)} と ${numJa(b)} で ${numJa(total)}！`,
    render(stage) {
      frame = el("div", { class: "ten-frame" + (total === 5 ? " five" : "") });
      for (let i = 0; i < total; i++) frame.appendChild(el("span", { class: "cell" + (i < a ? "" : " empty") }, i < a ? f1 : ""));
      const eq = el("div", { class: "eq" }, `<b>${a}</b> と <b class="q">？</b> で <b>${total}</b>`);
      stage.append(frame, eq);
    },
    onCorrect() {
      // あいた ますを うめて、しきを みせる
      [...frame.querySelectorAll(".cell.empty")].forEach((c, i) => setTimeout(() => { c.innerHTML = f2; c.classList.remove("empty"); c.classList.add("fill"); }, i * 120));
      const q = document.querySelector(".eq .q"); if (q) { q.textContent = b; q.classList.add("ok"); }
    },
  };
}

// ---------- あと いくつ？（ぬけている かず） ----------
// 「3 + ？ = 7」。くだもの 3こ と、なかが みえない はこ。ぜんぶで 7こ なら、はこには いくつ？
// （○を ならべると からの ○を かぞえるだけで とけるので、はこに かくす）。せいかいすると はこが あく。
function missingQuestion() {
  const total = randInt(4, 10), a = randInt(1, total - 1), b = total - a;
  const fruit = pick(FRUITS);
  let boxEl = null;
  return {
    key: `m${total}:${a}`,
    speech: `${numJa(a)}個{こ} と、はこの 中{なか}。全部{~ぜんぶ}で ${numJa(total)}個{こ} だよ。はこの 中{なか}は いくつ かな？`,
    prompt: `<span class="big" style="font-size:clamp(28px, 10vw, 44px);white-space:nowrap">${a} + <span class="qbox">？</span> = ${total}</span><span class="hint">全部{~ぜんぶ}で ${total}個{こ}。はこの 中{なか}は いくつ？</span>`,
    choices: numberChoices(b, 3, 1, 10).map((v) => ({ value: v, label: v })),
    answer: b,
    correctSpeech: `${numJa(a)} 足{た}す ${numJa(b)} は ${numJa(total)}！`,
    render(stage) {
      const row = el("div", { class: "missing-row" });
      const seen = el("div", { class: "seen-fruits" }, Array.from({ length: a }, () => `<span class="dot has">${fruit}</span>`).join(""));
      boxEl = el("div", { class: "mystery-box" }, `<span class="lid">？</span><span class="inside">${Array.from({ length: b }, () => `<span class="dot has">${fruit}</span>`).join("")}</span>`);
      row.append(seen, el("span", { class: "plus" }, "+"), boxEl);
      stage.append(row, el("div", { class: "total-tag" }, `全部{~ぜんぶ}で <b>${total}</b>個{こ}`));
    },
    onCorrect() {
      boxEl.classList.add("open");
      const q = document.querySelector(".qbox"); if (q) q.textContent = b;
    },
  };
}

// ---------- へったら いくつ？（ひきざんの いみ） ----------
// くだものを みせて かぞえたら、ふたを かぶせる。ふたの したから いくつか とんで いく。のこりは いくつ？
// （のこりが みえて いると かぞえるだけで とけるので、こたえる まで ふたを あけない）
function takeAwayQuestion() {
  const n = randInt(3, 7), k = randInt(1, n - 1), left = n - k;
  const fruit = pick(FRUITS);
  let plate = null;
  const q = {
    key: `t${n}:${k}`,
    speech: `${numJa(n)}個{こ} あるよ。蓋{~ふた}を するね。`,
    prompt: `<span class="big">${n} − ${k}</span><span class="hint">${n}個{こ} から ${k}個{こ} 飛{~と}んで いったら、残{~のこ}りは いくつ？</span>`,
    deferChoices: true,
    choices: numberChoices(left, 3, 0, 7).map((v) => ({ value: v, label: v })),
    answer: left,
    correctSpeech: `${numJa(n)} 引{ひ}く ${numJa(k)} は ${numJa(left)}！`,
    render(stage, ctx) {
      plate = el("div", { class: "plate" });
      const row = el("div", { class: "holes take" });
      const items = Array.from({ length: n }, () => el("span", { class: "dot has" }, fruit));
      items.forEach((d) => row.appendChild(d));
      const cover = el("div", { class: "cover" }, "<span>？</span>");
      const fly = el("div", { class: "fly" });
      plate.append(row, cover, fly);
      stage.append(plate);
      const ts = [];
      // 1. みせる → 2. ふたを する → 3. k こ とびだす（ふたの うえに でて とんで いく） → 4. きく
      ts.push(setTimeout(() => { plate.classList.add("covered"); sound.tap(); }, 2200));
      items.slice(n - k).forEach((d, i) => ts.push(setTimeout(() => {
        d.classList.add("gone");
        const f = el("span", { class: "flyer" }, fruit);
        f.style.left = `${12 + ((i * 23) % 70)}%`;
        fly.appendChild(f);
        sound.tap(); speak(numJa(i + 1));
      }, 3000 + i * 700)));
      ts.push(setTimeout(() => {
        q.speech = `${numJa(k)}個{こ} 飛{~と}んで いったよ。残{~のこ}りは いくつ？`; // 🔊 で きき なおすと しつもんを よむ
        // しつもんを よみおわってから えらべる ように する
        speak(q.speech).then(() => { if (plate.isConnected) ctx.ready(); });
      }, 3000 + k * 700 + 400));
      return () => ts.forEach(clearTimeout);
    },
    onCorrect() {
      plate.classList.remove("covered");
      [...plate.querySelectorAll(".dot:not(.gone)")].forEach((d, i) => d.appendChild(el("span", { class: "badge" }, i + 1)));
    },
  };
  return q;
}

function pickTwo(arr) { const a = pick(arr); let b; do { b = pick(arr); } while (b === a); return [a, b]; }

/** かんけいの もんだい（おなじ ものが つづかない ように） */
const makeRel = (gen) => (count) => {
  const qs = [], seen = new Set();
  for (let g = 0; qs.length < count && g < 600; g++) {
    const q = gen();
    // おなじ もんだいは なるべく ださない（かずが すくなくて たりない ときは、つづけて ださなければ よい）
    if ((g < 300 && seen.has(q.key)) || (qs.length && (qs[qs.length - 1].answer === q.answer || qs[qs.length - 1].key === q.key))) continue;
    seen.add(q.key); qs.push(q);
  }
  return qs;
};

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
  "7": { questionCount: 5, makeQuestions: makeRel(() => frameQuestion(5)) },
  "8": { questionCount: 5, makeQuestions: makeRel(() => frameQuestion(10)) },
  "9": { questionCount: 5, makeQuestions: makeRel(missingQuestion) },
  "10": { questionCount: 5, makeQuestions: makeRel(takeAwayQuestion) },
});
