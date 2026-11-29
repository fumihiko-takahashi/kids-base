// よく みよう・よく きこう（ちかく・かんさつ）
// - みる：おなじ ものを みわける・たくさんの なかから さがす・2つを くらべる・かたち（かげ）だけで わかる・すこしだけ みえる ものを あてる
// - きく：2つの おとの たかさを くらべる・リズムの ちがい
// え は すでに ある オリジナルの アイコン と、いろ・かたちの トークン。おとは Web Audio で つくる（おとの ファイルは つかわない）。
import { runGame } from "../../js/core/game.js";
import { speechDone } from "../../js/core/speech.js";
import { el, pick, shuffle, randInt, later, pickApart } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
import { SHAPES, COLORS, tok, tokSVG, tokKey } from "../../js/core/tokens.js";

const sampleN = (arr, n) => shuffle(arr).slice(0, n);
/** せつめいを ききおわってから えらべる ように する（deferChoices と いっしょに つかう） */
const readyAfterSpeech = (ctx) => later(() => speechDone().then(() => ctx.ready()), 60);
/** れべるの なかで おなじ もんだいが つづかない ように つくる */
const many = (fn) => (n) => {
  const out = [];
  for (let g = 0; out.length < n && g < 300; g++) {
    const q = fn(out.length);
    if (out.some((o) => o.key === q.key)) continue;
    out.push(q);
  }
  return out;
};

// ---------- え ----------
// かげに しても かたちで わかる アイコン（はいけいの しかくが ある ものは いれない）
// （ぞう・カンガルー・きょうりゅう・しか・アルパカは じめんの おびが かげに でるので いれない）
const PICS = ["penguin", "bicycle", "car", "tulip", "pineapple", "crab", "glasses", "gelato", "dango",
  "corn", "croissant", "lion", "bear", "grapes", "strawberry", "apple", "boomerang", "tokyo-tower", "kabuto",
  "matryoshka", "cheese", "lobster", "maple-syrup", "akita-dog", "pretzel", "taco"];
// かげが にている もの（おなじ もんだいの せんたくしに しない。むずかしい もんだいで だけ わざと まぜる）
const LOOKALIKE = [["bear", "akita-dog", "lion"], ["apple", "strawberry", "matryoshka", "grapes"], ["crab", "lobster"], ["matryoshka", "corn"], ["lion", "apple"], ["gelato", "corn", "pineapple"], ["cheese", "taco", "croissant"]];
const alike = (a, b) => a === b || LOOKALIKE.some((g) => g.includes(a) && g.includes(b));
const twinOf = (a) => (LOOKALIKE.find((g) => g.includes(a)) || []).filter((x) => x !== a);
const pic = (name, cls = "") => `<span class="lpic ${cls}">${iconHTML(`svg:${name}`)}</span>`;


// ---------- おと（Web Audio）----------
// おとの もんだいは おと そのものが もんだいなので、こうかおんの せってい に かかわらず ならす
let actx = null;
function audio() {
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    return actx;
  } catch { return null; }
}
// iOS は タップの なかで おとを ゆうこうに する ひつようが ある
window.addEventListener("pointerdown", () => audio(), { capture: true });

function note(a, t, freq, dur, { type = "sine", vol = 0.3, slide = 0 } = {}) {
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.setValueAtTime(vol, t + Math.max(0.03, dur - 0.08));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.05);
}
/** てを たたく ような みじかい おと */
function clap(a, t) {
  const len = Math.floor(a.sampleRate * 0.09);
  const buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = buf; f.type = "bandpass"; f.frequency.value = 1500; f.Q.value = 0.8; g.gain.value = 0.9;
  src.connect(f).connect(g).connect(a.destination);
  src.start(t);
  note(a, t, 900, 0.06, { type: "triangle", vol: 0.2 });
}

/**
 * おとの もんだいの きょうつう：よみあげの あとに おとを ならす。ならして いる あいだは ボタンが うごく。
 * play(a, t0) は おとを ならして、ながさ（びょう）を かえす。
 */
function soundQuestion(play) {
  let btn = null, busy = false, firstDone = null, alive = true;
  const run = () => {
    if (busy || !alive) return;
    const a = audio();
    busy = true;
    if (btn) btn.classList.add("on");
    const sec = a ? play(a, a.currentTime + 0.05) : 1;
    later(() => { busy = false; if (btn) btn.classList.remove("on"); if (firstDone) { firstDone(); firstDone = null; } }, sec * 1000 + 250);
  };
  /** いまの よみあげが ほんとうに おわってから ならす（とちゅうで べつの よみあげが はじまったら、それを まつ） */
  const afterSpeech = (wait) => {
    const p = speechDone();
    p.then(() => {
      if (!alive) return;
      if (speechDone() !== p) return afterSpeech(wait); // あたらしい よみあげが はじまった
      later(run, wait);
    });
  };
  return {
    render(stage, ctx) {
      alive = true;
      btn = el("button", { class: "listen", "aria-label": "もう いちど きく", "data-raw": "" }, "👂");
      btn.addEventListener("click", run);
      stage.append(btn, el("div", { class: "listen-note" }, "おすと もう 一度{いちど} 聞{き}けるよ"));
      firstDone = ctx.ready;
      // よみあげが おわってから ならす（よみあげ の おとと かさならない ように）
      later(() => afterSpeech(400), 60);
      return () => { alive = false; }; // もどる ぼたんで ぬけたら ならさない
    },
    replay: () => later(() => afterSpeech(300), 60),
  };
}

// ---------- 1 おなじ ものは どれ？ ----------
function sameQ(i) {
  const target = tok({ shape: pick(SHAPES).id, color: pick(COLORS).id, count: randInt(1, 3) });
  const change = (t, what) => {
    if (what === "color") return { ...t, color: pick(COLORS.filter((c) => c.id !== t.color)).id };
    if (what === "shape") return { ...t, shape: pick(SHAPES.filter((s) => s.id !== t.shape)).id };
    return { ...t, count: pick([1, 2, 3].filter((c) => c !== t.count)) };
  };
  // はじめは 2つ ちがう（すぐ わかる）。だんだん 1つだけ ちがう（よく みないと わからない）
  const feats = ["color", "shape", "count"];
  const seen = new Set([tokKey(target)]);
  const others = [];
  for (let g = 0; others.length < 3 && g < 100; g++) {
    let t;
    if (i < 2) { const [x, y] = sampleN(feats, 2); t = change(change(target, x), y); }
    else t = change(target, i < 4 ? pick(["color", "shape", "count"]) : pick(["shape", "count"]));
    if (seen.has(tokKey(t))) continue;
    seen.add(tokKey(t)); others.push(t);
  }
  const opts = shuffle([target, ...others]);
  return {
    key: tokKey(target),
    speech: "これと 同{おな}じ ものは どれ？",
    prompt: "これと 同{おな}じ ものは どれ？",
    choiceClass: "toks two",
    deferChoices: i < 2, // はじめの 2もんは、きいてから えらぶ
    choices: opts.map((t) => ({ value: tokKey(t), label: tokSVG(t) })),
    answer: tokKey(target),
    render(stage, ctx) { stage.append(el("div", { class: "target" }, `${tokSVG(target)}<span>これと 同{おな}じ</span>`)); if (i < 2) readyAfterSpeech(ctx); },
  };
}

// ---------- 2 かくれんぼ ----------
function findQ(i) {
  const size = [9, 9, 12, 12, 16][i] || 16;
  const target = pick(PICS);
  // むずかしい もんだいでは にている ものも まぜる
  const twins = i >= 2 ? sampleN(twinOf(target), 2) : [];
  const rest = pickApart(PICS.filter((p) => p !== target && !twins.includes(p)), size - 1 - twins.length, (a, b) => a === b, [target]);
  const cells = shuffle([target, ...twins, ...rest]).slice(0, size);
  if (!cells.includes(target)) cells[randInt(0, size - 1)] = target;
  const turn = () => (i >= 3 ? pick(["", "turn1", "turn2"]) : "");
  return {
    key: `${target}:${size}`,
    speech: "これは どこに かくれてる？",
    prompt: "これは どこに かくれてる？",
    choiceClass: `find ${size > 12 || size === 12 ? "c4" : "c3"}`,
    choices: cells.map((c, k) => ({ value: c === target ? "hit" : `x${k}`, label: pic(c, turn()) })),
    answer: "hit",
    render(stage) { stage.append(el("div", { class: "target" }, `${pic(target)}<span>これを さがそう</span>`)); },
  };
}

// ---------- 3 どこが ちがう？ ----------
function spotQ(i) {
  const n = i < 2 ? 6 : 9;
  const left = Array.from({ length: n }, () => tok({ shape: pick(SHAPES).id, color: pick(COLORS).id }));
  const at = randInt(0, n - 1);
  const what = i < 2 ? "color" : i < 4 ? "shape" : "count";
  const right = left.map((t) => ({ ...t }));
  if (what === "color") right[at].color = pick(COLORS.filter((c) => c.id !== left[at].color)).id;
  else if (what === "shape") right[at].shape = pick(SHAPES.filter((s) => s.id !== left[at].shape)).id;
  else right[at].count = 2;
  return {
    key: left.map(tokKey).join(",") + at,
    speech: i < 2 ? "上{うえ}と 下{した}で 1つだけ ちがう ところが あるよ。下{した}の どこが ちがう？" : "どこが ちがう？",
    prompt: "1つだけ ちがう ところは どこ？",
    choiceClass: "spot",
    deferChoices: i < 2, // はじめの 2もんは、せつめいを きいてから
    choices: right.map((t, k) => ({ value: k, label: tokSVG(t) })),
    answer: at,
    render(stage, ctx) {
      if (i < 2) readyAfterSpeech(ctx);
      const box = el("div", { class: "sample", style: "grid-template-columns:repeat(3, 56px)" }, left.map((t) => `<span>${tokSVG(t)}</span>`).join(""));
      stage.append(el("div", { class: "spot-label" }, "上{うえ}の 絵{え}"), box, el("div", { class: "spot-label" }, "下{した}の 絵{え}の ちがう ところを さわってね ▼"));
    },
    onCorrect() {
      const b = document.querySelectorAll(".choices.spot .choice")[at];
      const s = document.querySelectorAll(".sample span")[at];
      if (s) s.style.outline = "4px solid var(--good)";
      if (b) b.style.outline = "4px solid var(--good)";
    },
  };
}

// ---------- 4 かげは どれ？ ----------
function shadowQ(i) {
  const target = pick(PICS);
  const reverse = i >= 3; // はじめは「え → かげ」、あとから「かげ → え」
  let others = pickApart(PICS.filter((p) => p !== target), 2, alike, [target]);
  const twin = twinOf(target);
  if (i >= 4 && twin.length) others = [pick(twin), others[0]]; // さいごは にている かたちも まぜる
  const opts = shuffle([target, ...others]);
  return {
    key: target,
    speech: reverse ? "この かげは どれ かな？" : "これの かげは どれ？",
    prompt: reverse ? "この かげは どれ かな？" : "これの かげは どれ？",
    choiceClass: "pics",
    choices: opts.map((p) => ({ value: p, label: pic(p, reverse ? "" : "sil") })),
    answer: target,
    render(stage) { stage.append(el("div", { class: "target" }, pic(target, `big ${reverse ? "sil" : ""}`))); },
    onCorrect() { if (reverse) document.querySelector(".target .lpic").classList.remove("sil"); },
  };
}

// ---------- 5 なにが かくれてる？ ----------
function peekQ() {
  const target = pick(PICS);
  const opts = shuffle([target, ...pickApart(PICS.filter((p) => p !== target), 2, alike, [target])]);
  let tiles = [];
  return {
    key: target,
    speech: "なにが かくれてる かな？ わかったら おしてね",
    prompt: "なにが かくれてる？",
    choiceClass: "pics",
    choices: opts.map((p) => ({ value: p, label: pic(p) })),
    answer: target,
    render(stage) {
      const box = el("div", { class: "peek" }, `${pic(target)}<div class="tiles">${"<i></i>".repeat(9)}</div>`);
      stage.append(box);
      const all = [...box.querySelectorAll(".tiles i")];
      tiles = [all[4], ...shuffle(all.filter((_, k) => k !== 4))]; // え の ある まんなか から あける
      // はじめに 1まい あけて、あとは すこしずつ（はやく わかった ほうが たのしい。まちがえても すすむ）
      let k = 0;
      const step = () => { if (k < tiles.length - 1) { tiles[k++].classList.add("off"); t = setTimeout(step, 1800); } };
      let t = setTimeout(step, 600);
      return () => clearTimeout(t);
    },
    onCorrect() { tiles.forEach((x) => x.classList.add("off")); },
  };
}

// ---------- 8 どっちが たかい おと？（id 6 の「たかい おと・ひくい おと」の つくりなおし） ----------
// おとの たかさは くらべて きまる もの なので、1つの おとだけ きいて「たかい？ ひくい？」とは きかない。
// あかい ベル → あおい ベル の じゅんに おなじ ねいろで ならし、たかい ほうを えらぶ。ならして いる ベルは ゆれる。
// はじめは たかさの ちがいが おおきく（2オクターブ）、だんだん ちいさく（1オクターブ → 5ど）。
const bellSVG = (fill, dark) => `<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M32 8 C20 8 15 18 15 30 L15 40 L9 48 L55 48 L49 40 L49 30 C49 18 44 8 32 8 Z" fill="${fill}" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="32" cy="7" r="4" fill="${dark}"/><circle cx="32" cy="52" r="5" fill="${dark}"/>
  <path d="M23 20 Q25 15 30 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></svg>`;
const BELLS = [
  { value: "red", word: "あかい ベル", label: `<span class="animal bell"><span class="lpic">${bellSVG("#ff8787", "#c92a2a")}</span>あか</span>` },
  { value: "blue", word: "あおい ベル", label: `<span class="animal bell"><span class="lpic">${bellSVG("#74c0fc", "#1864ab")}</span>あお</span>` },
];
function pitchCompareQ(i, order) {
  const firstHigh = order[i]; // あか（さき）が たかいか
  const ratio = i < 2 ? 4 : i < 4 ? 2 : 1.5;
  const low = pick([196, 220, 247, 262]), high = low * ratio;
  const freqs = firstHigh ? [high, low] : [low, high];
  const GAP = 1.3, LEN = 0.8;
  const ring = (k, on) => { const b = document.querySelectorAll(".choices.bells .choice")[k]; if (b) b.classList.toggle("ringing", on); };
  const play = (a, t) => {
    freqs.forEach((f, k) => {
      // ひくい おとは ちいさく きこえやすいので すこし おおきく
      note(a, t + k * GAP, f, LEN, { type: "triangle", vol: f < 400 ? 0.45 : 0.28 });
      later(() => ring(k, true), (t - a.currentTime + k * GAP) * 1000);
      later(() => ring(k, false), (t - a.currentTime + k * GAP + LEN) * 1000);
    });
    return GAP + LEN;
  };
  const answer = firstHigh ? "red" : "blue";
  return {
    key: `${i}${firstHigh}`,
    speech: i === 0 ? "あかい ベルと あおい ベルが なるよ。ことりの こえ みたいに、たかい おとが したのは どっち？" : "たかい おとは どっち？",
    prompt: "たかい おとは どっち？",
    deferChoices: true,
    choiceClass: "two bells",
    choices: BELLS.map((b) => ({ value: b.value, label: b.label })),
    answer,
    correctSpeech: `${BELLS.find((b) => b.value === answer).word}の ほうが たかい おと だったね`,
    ...soundQuestion(play),
  };
}

// ---------- 7 おなじ リズム ----------
// うつ ばしょ（0,1,2…）。となりは みじかい ま、1つ とばすと ながい ま
const RHYTHMS = [[0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 3], [0, 2, 3], [0, 2, 4], [0, 1, 3, 4], [0, 2, 3, 4], [0, 1, 2, 4]];
const SHORT = 0.3, LONG = 0.8;
const rKey = (r) => r.join("");
const beatsHTML = (r) => `<span class="beats" aria-hidden="true">${r.map((x, k) => (k ? `<b class="${x - r[k - 1] > 1 ? "gap" : ""}"></b>` : "") + "<i></i>").join("")}</span>`;
function rhythmQ(i) {
  let set;
  if (i < 2) set = shuffle([[0, 1], [0, 1, 2], [0, 1, 2, 3]]); // かずが ちがう
  else {
    const n = i < 4 ? 3 : 4; // かずは おなじ で まの とりかたが ちがう
    // （●●● と ● ● ● は はやさが ちがう だけで おなじ リズムに きこえるので いっしょに しない）
    do set = sampleN(RHYTHMS.filter((r) => r.length === n), 3);
    while (set.some((r) => rKey(r) === "012") && set.some((r) => rKey(r) === "024"));
  }
  const ans = pick(set);
  const play = (a, t) => {
    let at = 0;
    ans.forEach((x, k) => { if (k) at += x - ans[k - 1] > 1 ? LONG : SHORT; clap(a, t + at); });
    return at + 0.2;
  };
  return {
    key: `${i}:${rKey(ans)}:${set.map(rKey).sort().join("/")}`,
    speech: "よく 聞{き}いてね。おなじ リズムは どれ？",
    prompt: "おなじ リズムは どれ？",
    deferChoices: true,
    choiceClass: "list",
    choices: set.map((r) => ({ value: rKey(r), label: beatsHTML(r) })),
    answer: rKey(ans),
    ...soundQuestion(play),
  };
}

runGame("look", {
  "1": { questionCount: 6, makeQuestions: many((i) => sameQ(i)) },
  "2": { questionCount: 5, makeQuestions: many((i) => findQ(i)) },
  "3": { questionCount: 5, makeQuestions: many((i) => spotQ(i)) },
  "4": { questionCount: 5, makeQuestions: many((i) => shadowQ(i)) },
  "5": { questionCount: 5, makeQuestions: many(() => peekQ()) },
  // あか・あお の どちらが たかいかは はんぶんずつ（ぜんぶ おなじ こたえ に ならない ように）
  "8": { questionCount: 6, makeQuestions: (n) => { const order = shuffle(Array.from({ length: n }, (_, k) => k % 2 === 0)); return Array.from({ length: n }, (_, i) => pitchCompareQ(i, order)); } },
  "7": { questionCount: 5, makeQuestions: many((i) => rhythmQ(i)) },
});
