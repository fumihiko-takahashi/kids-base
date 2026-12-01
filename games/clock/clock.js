import { runGame } from "../../js/core/game.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { randInt, shuffle, el } from "../../js/core/util.js";

// じかんは「12じ からの ふん」（0〜719）で あつかう
const HOURS_JA = ["", "いちじ", "にじ", "さんじ", "よじ", "ごじ", "ろくじ", "しちじ", "はちじ", "くじ", "じゅうじ", "じゅういちじ", "じゅうにじ"];
const hourOf = (t) => Math.floor(t / 60) % 12 || 12;
const minOf = (t) => t % 60;
/** よみかた（ひらがな） */
const sayTime = (t) => HOURS_JA[hourOf(t)] + (minOf(t) === 30 ? "はん" : "");
/** ひょうじ（すうじ＋ひらがな） */
const showTime = (t) => `${hourOf(t)}時{じ}${minOf(t) === 30 ? "半{はん}" : ""}`;

/** とけいの え（SVG）。t：じかん */
function clockSVG(t, { size = 220, cls = "" } = {}) {
  const nums = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1, a = (n * 30 * Math.PI) / 180;
    return `<text x="${100 + 72 * Math.sin(a)}" y="${100 - 72 * Math.cos(a) + 7}" text-anchor="middle">${n}</text>`;
  }).join("");
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i * 6 * Math.PI) / 180, big = i % 5 === 0;
    const r1 = big ? 86 : 89, r2 = 93;
    return `<line x1="${100 + r1 * Math.sin(a)}" y1="${100 - r1 * Math.cos(a)}" x2="${100 + r2 * Math.sin(a)}" y2="${100 - r2 * Math.cos(a)}" class="${big ? "tick big" : "tick"}"/>`;
  }).join("");
  return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" class="clock ${cls}" aria-label="とけい">
    <circle cx="100" cy="100" r="97" class="rim"/>
    <circle cx="100" cy="100" r="92" class="face"/>
    ${ticks}${nums}
    <line x1="100" y1="100" x2="100" y2="52" class="hand hour" transform="rotate(${(hourOf(t) % 12) * 30 + minOf(t) * 0.5} 100 100)"/>
    <line x1="100" y1="100" x2="100" y2="24" class="hand minute" transform="rotate(${minOf(t) * 6} 100 100)"/>
    <circle cx="100" cy="100" r="6" class="pin"/>
  </svg>`;
}

/** ちがう じかんを えらぶ（こたえと かさならない） */
function otherTimes(t, n, halves) {
  const pool = [];
  for (let h = 1; h <= 12; h++) {
    pool.push(h * 60 % 720);
    if (halves) pool.push((h * 60 + 30) % 720);
  }
  // まぎらわしい もの（となりの じかん・おなじ じの はん）を すこし まぜる
  const near = [t + 60, t - 60, t + 30, t - 30].map((x) => (x + 720) % 720).filter((x) => halves || x % 60 === 0);
  const rest = shuffle(pool.filter((x) => x !== t));
  return [...new Set([...shuffle(near).slice(0, 1), ...rest])].filter((x) => x !== t).slice(0, n);
}

/** おなじ じかんが つづかない ように n もん */
function times(n, halves) {
  const all = [];
  for (let h = 1; h <= 12; h++) { all.push(h * 60 % 720); if (halves) all.push((h * 60 + 30) % 720); }
  let list = shuffle(all);
  // はん を まぜる れべるでは、はんを すくなくとも 2もん
  if (halves) {
    const hs = list.filter((t) => t % 60 === 30), os = list.filter((t) => t % 60 === 0);
    list = shuffle([...hs.slice(0, 3), ...os.slice(0, n - 3)]);
  }
  return list.slice(0, n);
}

// 1・2：とけいを みて よむ
const readLevel = (halves) => (n) => times(n, halves).map((t) => ({
  speech: "この 時計{とけい}は 何時{=なんじ} かな？",
  prompt: `何時{=なんじ} かな？<span class="hint">${halves ? "長{なが}い 針{はり}が 真下{ました}を 向{む}いていたら「半{はん}」だよ" : "短{みじか}い 針{はり}が さしている 数字{すうじ}を 見{み}てね"}</span>`,
  choiceClass: halves ? "two" : "",
  choices: shuffle([t, ...otherTimes(t, 2, halves)]).map((x) => ({ value: x, label: `<span class="time-label">${showTime(x)}</span>` })),
  answer: t,
  correctSpeech: `${sayTime(t)}！`,
  wrongSpeech: (x) => `${sayTime(x)}じゃ ないよ。`,
  render(stage) { stage.innerHTML = `<div class="clock-box">${clockSVG(t)}</div>`; },
}));

// 3：いわれた じかんの とけいを えらぶ
const pickLevel = (n) => times(n, true).map((t) => ({
  speech: `${sayTime(t)}の 時計{とけい}は どれかな？`,
  prompt: `<span class="big-time">${showTime(t)}</span>の 時計{とけい}は どれ？`,
  choiceClass: "clocks",
  choices: shuffle([t, ...otherTimes(t, 2, true)]).map((x) => ({ value: x, label: clockSVG(x, { size: 96 }) })),
  answer: t,
  correctSpeech: `${sayTime(t)}！`,
}));

// 4：はりを うごかして あわせる
const setLevel = (n) => times(n, true).map((target) => ({
  speech: `針{~はり}を 動{~うご}かして ${sayTime(target)}に してね`,
  prompt: `<span class="big-time">${showTime(target)}</span>に しよう<span class="hint">長{なが}い 針{はり}を 指{ゆび}で 回{まわ}してね</span>`,
  choices: [],
  answer: target,
  wrongSpeech: (x) => (minOf(x) % 30 === 0 ? `今{いま}は ${sayTime(x)}。` : "長{なが}い 針{はり}を よく 見{み}てね。"),
  correctSpeech: `${sayTime(target)}！`,
  hint() {
    // 2かい まちがえたら おてほんの とけいを みせる
    const stage = document.querySelector(".stage");
    if (!stage || stage.querySelector(".sample")) return;
    stage.appendChild(el("div", { class: "sample" }, `<span>お手本{てほん}</span>${clockSVG(target, { size: 70 })}`));
  },
  render(stage, ctx) {
    // はじめの じかん：こたえから 1〜5じかん ずらす
    let total = (target + 60 * randInt(1, 5) + (Math.random() < 0.5 ? 30 : 0)) % 720; // ふん（0〜719）
    const box = el("div", { class: "clock-box drag" });
    const ctrl = el("div", { class: "clock-ctrl" });
    const back = el("button", { class: "mini-btn", "aria-label": "もどす" }, "⟲");
    const now = el("div", { class: "now-time" });
    const fwd = el("button", { class: "mini-btn", "aria-label": "すすめる" }, "⟳");
    const done = el("button", { class: "btn" }, "できた！");
    ctrl.append(back, now, fwd);
    stage.append(box, ctrl, done);

    // いまの じかんの もじは、うごかしている あいだは かくす（もじを あわせるだけで とけない ように）。
    // 「できた！」を おした あとに だけ「いまは 3じはん」と みせる
    let showNow = false;
    const draw = () => {
      box.innerHTML = clockSVG(Math.round(total / 5) * 5 % 720);
      const t = Math.round(total / 5) * 5 % 720;
      now.textContent = showNow && minOf(t) % 30 === 0 ? `今{いま}は ${showTime(t)}` : "";
    };
    draw();

    // ⟲ ⟳：30ぷん ずつ。はりが うごいていく ようすを みせる（つづけて おすと たまっていく）
    const ANIM_MS = 600;
    const mod = (t) => ((t % 720) + 720) % 720;
    let anim = null, raf = 0;
    const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    const frame = (nowMs) => {
      const k = Math.min(1, (nowMs - anim.start) / ANIM_MS);
      const t = anim.from + (anim.to - anim.from) * ease(k);
      anim.shown = t;
      box.innerHTML = clockSVG(mod(t));
      if (k < 1) { raf = requestAnimationFrame(frame); return; }
      total = mod(anim.to);
      anim = null;
      draw();
    };
    const turnBy = (delta) => {
      sound.tap();
      showNow = false;
      now.textContent = "";
      const from = anim ? anim.shown : total;
      const to = (anim ? anim.to : total) + delta;
      anim = { from, to, shown: from, start: performance.now() };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };
    /** うごいている とちゅうでも、さいごの じかんで かんがえる */
    const settle = () => {
      if (!anim) return;
      cancelAnimationFrame(raf);
      total = mod(anim.to);
      anim = null;
      draw();
    };
    back.addEventListener("click", () => turnBy(-30));
    fwd.addEventListener("click", () => turnBy(30));

    // ながい はりを ゆびで まわす（1しゅう で 1じかん すすむ）
    let lastAngle = null;
    const angleAt = (e) => {
      const r = box.getBoundingClientRect();
      return (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    };
    box.addEventListener("pointerdown", (e) => { settle(); showNow = false; lastAngle = angleAt(e); box.setPointerCapture(e.pointerId); });
    box.addEventListener("pointermove", (e) => {
      if (lastAngle === null) return;
      const a = angleAt(e);
      let d = a - lastAngle;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      lastAngle = a;
      total = (total + d / 6 + 720) % 720;
      draw();
    });
    const end = () => {
      if (lastAngle === null) return;
      lastAngle = null;
      total = Math.round(total / 5) * 5 % 720;
      draw();
    };
    box.addEventListener("pointerup", end);
    box.addEventListener("pointercancel", end);

    done.addEventListener("click", () => {
      settle();
      const t = Math.round(total / 5) * 5 % 720;
      showNow = true; draw();
      if (ctx.answer(t)) done.disabled = true;
    });
    return () => cancelAnimationFrame(raf);
  },
}));

runGame("clock", {
  "1": { questionCount: 5, makeQuestions: readLevel(false) },
  "2": { questionCount: 5, makeQuestions: readLevel(true) },
  "3": { questionCount: 5, makeQuestions: pickLevel },
  "4": { questionCount: 5, makeQuestions: setLevel },
});
