// リズムと おんがく（おとを きく・かぞえる・くらべる・おぼえて たたく・きごうを よむ・あわせる・つくる）
// 1 いくつ なった？：てを たたく おとを かぞえる（かず）
// 2 おなじ リズム：きこえた リズムを ● の しるしから えらぶ（もとは「よく 見よう・よく 聞こう」の レベル 7）
// 3 まねっこ たいこ：きいた リズムを おぼえて、たいこで おなじように たたく
// 4 よんで たたこう：● の しるしを みて、たいこで たたく（きごう → うごき）
// 5 おとに あわせて：いっていの はやさで なる おとに あわせて たたく
// 6 どっちが たかい おと？：2つの ベルの おとの たかさを くらべる（もとは「よく 見よう」の レベル 8）
// 7 おんがくを つくろう：たいこと ベルを ならべて じぶんの きょくを つくる（こたえ なし）
// 8 リズムを つくろう：たいこの おと（ドン・タン・カッ）だけで じぶんの リズムを つくる（こたえ なし）
// 9 つくって たたこう：じぶんで つくった リズムに あわせて たいこを たたく
// おとは Web Audio で つくる（おとの ファイルは つかわない）。おとの もんだいなので こうかおんの せっていに かかわらず ならす。
import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
const ic = (name) => iconHTML(`svg:${name}`); // オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがう）
import { speechDone, speak as speechSay } from "../../js/core/speech.js";
import { audioContext, sound } from "../../js/core/sound.js";
import { el, pick, shuffle, randInt, later } from "../../js/core/util.js";

const sampleN = (arr, n) => shuffle(arr).slice(0, n);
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
/** いまの よみあげが ほんとうに おわってから fn（とちゅうで べつの よみあげが はじまったら、それを まつ） */
function afterSpeech(fn, wait, alive) {
  const p = speechDone();
  p.then(() => {
    if (!alive()) return;
    if (speechDone() !== p) return afterSpeech(fn, wait, alive);
    later(() => alive() && fn(), wait);
  });
}

// ---------- おと ----------
const audio = audioContext;
// おとは みんな この「バス」を とおす。もんだいを ぬけた とき（もどる・つぎの もんだい）に hush() で
// まだ なって いない よやくずみの おとも ぜんぶ けす（Web Audio に よやくした おとは タイマーを とめても なる）。
let bus = null;
function out(a) {
  if (!bus || bus.context !== a) { bus = a.createGain(); bus.connect(a.destination); }
  return bus;
}
function hush() {
  if (!bus) return;
  try { bus.gain.setValueAtTime(0, bus.context.currentTime); bus.disconnect(); } catch {}
  bus = null;
}
/**
 * おとが まだ だせない とき（ページを ひらいて まだ いちども さわって いない：おすすめの リンクから きた とき など）は
 * おおきな「はじめる」ボタンを だし、おして おとが でる ように なってから go() する。
 */
function whenAudioReady(stage, go) {
  const a = audio();
  if (!a || a.state === "running") { go(); return () => {}; }
  const b = el("button", { class: "btn start-audio", "data-raw": "" }, "▶ はじめる");
  let gone = false;
  b.addEventListener("click", () => {
    const start = () => { if (gone) return; gone = true; b.remove(); go(); };
    a.resume().then(start, start);
    later(start, 600); // resume が おわらない たんまつでも すすむ
  });
  stage.prepend(b);
  return () => { gone = true; };
}

function note(a, t, freq, dur, { type = "sine", vol = 0.3, slide = 0 } = {}) {
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out(a));
  o.start(t); o.stop(t + dur + 0.05);
}
function noise(a, t, dur, freq, vol) {
  const len = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = buf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 0.8; g.gain.value = vol;
  src.connect(f).connect(g).connect(out(a));
  src.start(t);
}
/** のびる おと（ベル・メロディ）：たちあがって のびて きえる */
function tone(a, t, freq, dur, { type = "triangle", vol = 0.3 } = {}) {
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.setValueAtTime(vol, t + Math.max(0.03, dur - 0.08));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out(a));
  o.start(t); o.stop(t + dur + 0.05);
}
/** てを たたく ような みじかい おと */
function clap(a, t) { noise(a, t, 0.09, 1500, 0.9); note(a, t, 900, 0.06, { type: "triangle", vol: 0.2 }); }
/** たいこの おと（ドン） */
function drum(a, t) { note(a, t, 170, 0.28, { vol: 0.7, slide: 0.45 }); noise(a, t, 0.05, 700, 0.35); }
/** はやさの めやすの おと（カッ） */
function tick(a, t, strong) { note(a, t, strong ? 1320 : 1050, 0.05, { type: "triangle", vol: 0.28 }); }

// ---------- リズム ----------
// うつ ばしょ（0,1,2…）。となりは みじかい ま、1つ とばすと ながい ま
const RHYTHMS = [[0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 3], [0, 2, 3], [0, 2, 4], [0, 1, 3, 4], [0, 2, 3, 4], [0, 1, 2, 4]];
const SHORT = 0.3, LONG = 0.8;
const rKey = (r) => r.join("");
/** ●●● と ● ● ● は はやさが ちがう だけで おなじ リズムに きこえる（ぜんぶ おなじ ま） */
const evenR = (r) => r.every((x, k) => !k || x - r[k - 1] === r[1] - r[0]);
/** ならす じこく（0 から、びょう） */
const rTimes = (r) => { let at = 0; return r.map((x, k) => (k ? (at += x - r[k - 1] > 1 ? LONG : SHORT) : 0)); };
const beatsHTML = (r, cls = "") => `<span class="beats ${cls}" aria-hidden="true">${r.map((x, k) => (k ? `<b class="${x - r[k - 1] > 1 ? "gap" : ""}"></b>` : "") + "<i></i>").join("")}</span>`;

/**
 * たたいた じこく が リズム r と おなじか。
 * はやさは とわない。ながい ま と みじかい ま の ならびが おなじなら 〇（こどもの たたく はやさは ばらつくので ゆるめ）。
 * かえりち："ok" ／ "count"（かずが ちがう）／ "gap"（まの とりかたが ちがう）
 */
function judgeTaps(times, r) {
  if (times.length !== r.length) return "count";
  if (r.length < 2) return "ok";
  const g = times.slice(1).map((t, k) => t - times[k]);
  const mn = Math.min(...g), mx = Math.max(...g);
  if (evenR(r)) return mx <= Math.max(mn * 2.2, mn + 0.25) ? "ok" : "gap";
  const long = r.slice(1).map((x, k) => x - r[k] > 1);
  const L = g.filter((_, k) => long[k]), S = g.filter((_, k) => !long[k]);
  return Math.min(...L) > Math.max(...S) * 1.35 ? "ok" : "gap";
}

// ---------- おとの もんだい（きいて えらぶ）----------
/** よみあげの あとに おとを ならす。👂 で もう いちど。ならしおわったら せんたくしを だす */
function soundQuestion(play) {
  let btn = null, busy = false, firstDone = null, alive = false;
  const run = () => {
    if (busy || !alive) return;
    const a = audio();
    busy = true;
    if (btn) btn.classList.add("on");
    const sec = a ? play(a, a.currentTime + 0.05) : 1;
    later(() => { busy = false; if (btn) btn.classList.remove("on"); if (firstDone) { firstDone(); firstDone = null; } }, sec * 1000 + 250);
  };
  return {
    deferChoices: true,
    render(stage, ctx) {
      alive = true;
      btn = el("button", { class: "listen", "aria-label": "もう いちど きく", "data-raw": "" }, ic("ear"));
      btn.addEventListener("click", run);
      stage.append(btn, el("div", { class: "listen-note" }, "おすと もう 一度{いちど} 聞{き}けるよ"));
      firstDone = ctx.ready;
      const stopGate = whenAudioReady(stage, () => later(() => afterSpeech(run, 400, () => alive), 60));
      return () => { alive = false; stopGate(); hush(); }; // もどる・つぎの もんだい：よやくずみの おとも けす
    },
    replay: () => later(() => afterSpeech(run, 300, () => alive), 60),
  };
}

// ---------- 1 いくつ なった？ ----------
function countQ(i) {
  // こえに だして かぞえられる はやさ（3〜4さいは 1びょうに 1かい くらい）。おおい かずは あとの もんだい だけ
  const n = i < 2 ? randInt(2, 3) : i < 4 ? randInt(3, 4) : randInt(4, 6);
  const gap = i < 2 ? 0.8 : 0.7;
  const play = (a, t) => { for (let k = 0; k < n; k++) clap(a, t + k * gap); return (n - 1) * gap + 0.2; };
  const near = shuffle([n - 1, n + 1, n + 2, n - 2].filter((x) => x >= 1 && x <= 7)).slice(0, 2);
  const nums = [n, ...near].sort((x, y) => x - y);
  // すうじが よめなくても えらべる ように、すうじの したに その かずの ● を ならべる
  const dots = (x) => `<span class="cdots">${"<i></i>".repeat(x)}</span>`;
  return {
    key: `${i < 2 ? 0 : i < 4 ? 1 : 2}:${n}`,
    speech: i === 0 ? "手{て}を たたく 音{おと}が するよ。何回{なんかい} 鳴{な}ったか 数{かぞ}えてね" : "何回{なんかい} 鳴{な}ったかな？",
    prompt: "何回{なんかい} 鳴{な}った？",
    choices: nums.map((x) => ({ value: x, label: `<b class="cnum">${x}</b>${dots(x)}` })),
    answer: n,
    correctSpeech: `${n}回{かい} だったね`,
    ...soundQuestion(play),
  };
}

// ---------- 2 おなじ リズム ----------
function sameRhythmQ(i) {
  let set;
  if (i < 2) set = shuffle([[0, 1], [0, 1, 2], [0, 1, 2, 3]]); // かずが ちがう
  else {
    const n = i < 4 ? 3 : 4; // かずは おなじ で まの とりかたが ちがう
    // （●●● と ● ● ● は はやさが ちがう だけで おなじ リズムに きこえるので いっしょに しない）
    do set = sampleN(RHYTHMS.filter((r) => r.length === n), 3);
    while (set.filter(evenR).length > 1);
  }
  const ans = pick(set);
  const play = (a, t) => { const ts = rTimes(ans); ts.forEach((x) => clap(a, t + x)); return ts.at(-1) + 0.2; };
  return {
    key: `${i < 2 ? 0 : i < 4 ? 1 : 2}:${rKey(ans)}:${set.map(rKey).sort().join("/")}`, // おなじ もんだいは 2かい ださない
    speech: "よく 聞{き}いてね。同{おな}じ リズムは どれ？",
    prompt: "同{おな}じ リズムは どれ？",
    choiceClass: "list",
    choices: set.map((r) => ({ value: rKey(r), label: beatsHTML(r) })),
    answer: rKey(ans),
    ...soundQuestion(play),
  };
}

// ---------- 6 どっちが たかい おと？（もとは「よく 見よう」の id 8） ----------
// おとの たかさは くらべて きまる もの なので、1つの おとだけ きいて「たかい？ ひくい？」とは きかない。
// あかい ベル → あおい ベル の じゅんに おなじ ねいろで ならし、たかい ほうを えらぶ。ならして いる ベルは ゆれる。
// はじめは たかさの ちがいが おおきく（2オクターブ）、だんだん ちいさく（1オクターブ → 5ど）。
const bellSVG = (fill, dark) => `<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M32 8 C20 8 15 18 15 30 L15 40 L9 48 L55 48 L49 40 L49 30 C49 18 44 8 32 8 Z" fill="${fill}" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="32" cy="7" r="4" fill="${dark}"/><circle cx="32" cy="52" r="5" fill="${dark}"/>
  <path d="M23 20 Q25 15 30 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></svg>`;
const BELLS = [
  { value: "red", word: "赤{あか}い ベル", label: `<span class="animal bell"><span class="lpic">${bellSVG("#ff8787", "#c92a2a")}</span>赤{あか}</span>` },
  { value: "blue", word: "青{あお}い ベル", label: `<span class="animal bell"><span class="lpic">${bellSVG("#74c0fc", "#1864ab")}</span>青{あお}</span>` },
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
      tone(a, t + k * GAP, f, LEN, { type: "triangle", vol: f < 400 ? 0.45 : 0.28 });
      later(() => ring(k, true), (t - a.currentTime + k * GAP) * 1000);
      later(() => ring(k, false), (t - a.currentTime + k * GAP + LEN) * 1000);
    });
    return GAP + LEN;
  };
  const answer = firstHigh ? "red" : "blue";
  return {
    key: `${i}${firstHigh}`,
    speech: i === 0 ? "赤{あか}い ベルと 青{あお}い ベルが 順番{~じゅんばん}に 鳴{な}るよ。高{たか}い 音{おと}が したのは どっち？" : "高{たか}い 音{おと}は どっち？",
    prompt: "高{たか}い 音{おと}は どっち？",
    deferChoices: true,
    choiceClass: "two bells",
    choices: BELLS.map((b) => ({ value: b.value, label: b.label })),
    answer,
    correctSpeech: `${BELLS.find((b) => b.value === answer).word}の ほうが 高{たか}い 音{おと} だったね`,
    ...soundQuestion(play),
  };
}

// ---------- たいこ ----------
function drumSVG() {
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <ellipse cx="60" cy="88" rx="50" ry="16" fill="#c2410c"/>
    <rect x="10" y="44" width="100" height="44" fill="#ea580c"/>
    <path d="M10 50 L30 84 L50 50 L70 84 L90 50 L110 84" stroke="#fde68a" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <ellipse cx="60" cy="44" rx="50" ry="16" fill="#fff7ed" stroke="#9a3412" stroke-width="4"/>
    <ellipse cx="60" cy="44" rx="20" ry="6" fill="#fed7aa"/>
  </svg>`;
}
/**
 * たいこを たたく ばしょ。enable(true) の あいだだけ たたける。
 * たたくと ドンと なって、onTap(じこく〔びょう〕) が よばれる。
 */
function makeDrum(onTap) {
  const btn = el("button", { class: "drum", "aria-label": "たいこ", "data-raw": "" }, drumSVG());
  btn.disabled = true;
  const bump = () => { btn.classList.remove("hit"); void btn.offsetWidth; btn.classList.add("hit"); };
  // ゆびが ふれた しゅんかんに ならす（はなす まで まつと おくれる）
  btn.addEventListener("pointerdown", (e) => {
    if (btn.disabled) return;
    e.preventDefault();
    const a = audio();
    const t = a ? a.currentTime : performance.now() / 1000;
    if (a) drum(a, t);
    bump();
    onTap(t);
  });
  return { btn, bump, enable(on) { btn.disabled = !on; btn.classList.toggle("turn", on); } };
}

/**
 * たいこで リズムを たたく もんだい（3 まねっこ・4 よんで たたこう）。
 * listen：さきに おてほんを きく（まねっこ）。きかない ときは ● の しるしを みて たたく。
 */
function drumQ(r, { listen, first, key }) {
  let alive = false;
  return {
    key,
    speech: listen
      ? (first ? "音{おと}を よく 聞{き}いてね。終{~お}わったら、同{おな}じ ように 太鼓{~たいこ}を たたいてね" : "よく 聞{き}いてね")
      : (first ? "丸{まる}が 音{おと}の 印{~しるし} だよ。間{=あいだ}が 広{ひろ}い ところは 少{すこ}し 待{~ま}ってね。この リズムで 太鼓{~たいこ}を たたこう" : "この リズムで たたこう"),
    prompt: listen ? "同{おな}じ ように たたこう" : "この リズムで たたこう",
    choices: [],
    answer: "ok",
    wrongSpeech: (v) => (v === "count" ? "たたいた 数{かず}が 違{~ちが}ったよ。" : "待{~ま}つ ところが 違{~ちが}ったよ。") + (listen ? "もう 一度{いちど} 聞{き}いてね" : "お手本{てほん}を 聞{き}いてね"),
    render(stage, ctx) {
      alive = true;
      const isAlive = () => alive;
      stage.dataset.r = rKey(r); // てすと よう
      const sign = listen ? null : el("div", {}, beatsHTML(r, "big"));
      const dots = () => (sign ? [...sign.querySelectorAll("i")] : []);
      const label = el("div", { class: "turn-label" }, "");
      let taps = [], idle = 0, mine = false;
      const d = makeDrum((t) => {
        if (!mine) return;
        taps.push(t);
        dots().forEach((e, k) => e.classList.toggle("lit", k < taps.length));
        clearTimeout(idle);
        // かずが そろっても すこし まつ（おおく たたいた ときも わかる ように）。とちゅうで やめたら 2びょう ちょっとで おわり
        idle = setTimeout(finish, taps.length >= r.length ? 700 : 2200);
      });
      const replayBtn = el("button", { class: "btn sub", style: "min-height:48px" }, listen ? `${ic("ear")} もう 一度{いちど} 聞{き}く` : `${ic("ear")} お手本{てほん}`);
      // よんで たたこう：しるしを よむ もんだい なので、おてほんは 1かい まちがえて から（きいて まねすれば とける ように しない）
      if (!listen) replayBtn.hidden = true;
      if (sign) stage.append(sign);
      stage.append(label, d.btn, replayBtn);

      let solved = false;
      const myTurn = () => {
        if (!alive || solved || playing) return;
        clearTimeout(idle);
        taps = []; mine = true;
        dots().forEach((e) => e.classList.remove("lit"));
        label.textContent = "どうぞ！"; label.className = "turn-label go";
        d.enable(true);
      };
      // おてほん：たいこが ひとりでに なる（しるしも じゅんに ひかる）
      let playing = false;
      const demo = (then) => {
        const a = audio();
        if (playing || !alive || solved) return;
        playing = true; mine = false; clearTimeout(idle);
        d.enable(false);
        label.textContent = "聞{き}いてね"; label.className = "turn-label";
        const ts = rTimes(r), t0 = a ? a.currentTime + 0.1 : 0;
        dots().forEach((e) => e.classList.remove("lit"));
        ts.forEach((x, k) => {
          if (a) drum(a, t0 + x);
          later(() => { if (!alive) return; d.bump(); dots().forEach((e, j) => e.classList.toggle("lit", j <= k)); }, 100 + x * 1000);
        });
        later(() => { playing = false; if (then) then(); }, 100 + ts.at(-1) * 1000 + 500);
      };
      function finish() {
        if (!mine) return;
        mine = false; clearTimeout(idle); d.enable(false);
        const v = judgeTaps(taps, r);
        label.textContent = ""; label.className = "turn-label";
        if (ctx.answer(v)) { solved = true; replayBtn.disabled = true; return; }
        // まちがえたら おてほんを きいて もう いちど
        replayBtn.hidden = false;
        later(() => afterSpeech(() => demo(myTurn), 300, isAlive), 60);
      }
      replayBtn.addEventListener("click", () => { if (!solved) demo(myTurn); });
      const stopGate = whenAudioReady(stage, () => later(() => afterSpeech(() => (listen ? demo(myTurn) : myTurn()), listen ? 400 : 100, isAlive), 60));
      return () => { alive = false; clearTimeout(idle); stopGate(); hush(); };
    },
  };
}
function echoQ(i) {
  // さいしょは ぜんぶ おなじ ま、だんだん ながい ま が はいる
  const pool = i < 2 ? RHYTHMS.filter((r) => evenR(r) && r.length <= 3) : i < 4 ? RHYTHMS.filter((r) => r.length === 3 && !evenR(r)) : RHYTHMS.filter((r) => r.length === 4 && !evenR(r));
  const r = pick(pool);
  return drumQ(r, { listen: true, first: i === 0, key: `${i < 2 ? 0 : i < 4 ? 1 : 2}:${rKey(r)}` });
}
function readQ(i) {
  const pool = i < 1 ? RHYTHMS.filter((r) => evenR(r) && r.length <= 3) : i < 3 ? RHYTHMS.filter((r) => r.length === 3 && !evenR(r)) : RHYTHMS.filter((r) => r.length === 4 && !evenR(r));
  const r = pick(pool);
  return drumQ(r, { listen: false, first: i === 0, key: rKey(r) });
}

// ---------- 5 おとに あわせて ----------
const BEATS = 8;
/**
 * カッ・カッ… と おなじ はやさで なる おとに あわせて たたく。
 * 3つめ からの 6つの おとの うち 4つ いじょう あえば 〇（さいしょの 2つは きいて あわせる ための もの）。
 * たたいて から おとが でるまでの おくれは たんまつで ちがうので、ずれの まんなか を ひいてから くらべる。
 */
function beatQ(i, interval, blind = false) {
  let alive = false;
  return {
    key: `${i}`,
    speech: i === 0 ? "ピッ ピッ と 鳴{な}る 音{おと}に 合{あ}わせて、太鼓{~たいこ}を たたいてね" : blind && i === 2 ? "今度{~こんど}は 途中{~とちゅう}で 光{ひか}りが 消{~き}えるよ。音{おと}を よく 聞{き}いて たたいてね" : "音{おと}に 合{あ}わせて たたこう",
    prompt: "音{おと}に 合{あ}わせて たたこう",
    choices: [],
    answer: "ok",
    wrongSpeech: (v) => (v === "few" ? "音{おと}を よく 聞{き}いて、一緒{~いっしょ}に たたいてね。" : "音{おと}より 早{はや}く たたきすぎたかな。音{おと}を 聞{き}いてから たたいてね。") + "もう 一度{いちど}",
    render(stage, ctx) {
      alive = true;
      const isAlive = () => alive;
      const row = el("div", { class: "metro" }, Array.from({ length: BEATS }, () => "<i></i>").join(""));
      const lamps = [...row.children];
      const label = el("div", { class: "turn-label" }, "");
      let taps = [], beats = [], on = false;
      const d = makeDrum((t) => { if (on) taps.push(t); });
      stage.append(row, label, d.btn);
      const start = () => {
        const a = audio();
        if (!alive) return;
        taps = []; lamps.forEach((e) => (e.className = ""));
        const t0 = (a ? a.currentTime : performance.now() / 1000) + 0.3;
        beats = Array.from({ length: BEATS }, (_, k) => t0 + k * interval);
        beats.forEach((t, k) => {
          if (a) tick(a, t, k % 4 === 0);
          // blind：3つめ からは ひからない（おとだけで あわせる。むずかしく する ときは はやさ では なく これで）
          if (!blind || k < 2) later(() => { if (!alive) return; lamps.forEach((e, j) => e.classList.toggle("now", j === k)); }, 300 + k * interval * 1000);
          else later(() => { if (alive) lamps.forEach((e) => e.classList.remove("now")); }, 300 + k * interval * 1000);
        });
        label.textContent = "一緒{~いっしょ}に たたいてね"; label.className = "turn-label go";
        on = true; d.enable(true);
        later(finish, 300 + (BEATS - 1) * interval * 1000 + interval * 600);
      };
      function finish() {
        if (!alive) return;
        on = false; d.enable(false);
        lamps.forEach((e) => e.classList.remove("now"));
        const tol = Math.min(0.15, interval * 0.22);
        const near = (t) => beats.reduce((b, x, k) => (Math.abs(t - x) < Math.abs(t - beats[b]) ? k : b), 0);
        const judged = taps.filter((t) => near(t) >= 2); // 3つめ からの おとに むけて たたいた もの
        const offs = judged.map((t) => t - beats[near(t)]).sort((x, y) => x - y);
        const mid = offs.length ? offs[Math.floor(offs.length / 2)] : 0;
        const shift = Math.max(-0.05, Math.min(0.15, mid)); // おくれ（たんまつ・こども）を すこし ゆるす
        const hit = new Set();
        for (const t of judged) { const k = near(t); if (Math.abs(t - beats[k] - shift) <= tol) hit.add(k); }
        // じぶんの はやさで たたきつづけたり、でたらめに たくさん たたいたり しても 〇に ならない ように：
        // あった かずが 4つ いじょう、たたいた かずは 8かい まで、たたいた うちの 6わり いじょうが あって いる
        const v = hit.size >= 4 && judged.length <= 8 && hit.size / Math.max(1, judged.length) >= 0.6 ? "ok" : judged.length > 8 ? "many" : "few";
        label.textContent = ""; label.className = "turn-label";
        if (!ctx.answer(v)) later(() => afterSpeech(start, 500, isAlive), 60);
      }
      const stopGate = whenAudioReady(stage, () => later(() => afterSpeech(start, 300, isAlive), 60));
      return () => { alive = false; stopGate(); hush(); };
    },
  };
}

// ---------- 7 おんがくを つくろう（こたえ なし） ----------
// ベル 3つ（ド・ミ・ソ）と たいこ の 4だん × 6ます。ますを おすと おとが でて しるしが つく。▶ で 2かい くりかえして きく。
// 4つ いじょう おとを ならべた きょくを 2つ（ちがう もの）きいたら おわり。
const MELODY = [
  { id: "so", label: "ソ", color: "#4dabf7", play: (a, t) => tone(a, t, 392, 0.38, { vol: 0.28 }) },
  { id: "mi", label: "ミ", color: "#69db7c", play: (a, t) => tone(a, t, 329.6, 0.38, { vol: 0.3 }) },
  { id: "do", label: "ド", color: "#ffd43b", play: (a, t) => tone(a, t, 261.6, 0.38, { vol: 0.34 }) },
  { id: "drum", label: ic("drum"), color: "#ff8787", play: (a, t) => drum(a, t) },
];

// ---------- 8 リズムを つくろう（こたえ なし） ----------
// たいこの おとだけ（ドン・タン・カッ）の 3だん × 8ます で、じぶんの リズムを つくる。つくりかたは 7 と おなじ。
/** こだいこ（タン）：ドンより たかくて みじかい */
function snare(a, t) { note(a, t, 330, 0.12, { vol: 0.35, slide: 0.6 }); noise(a, t, 0.1, 2200, 0.5); }
/** ふち（カッ）：かたい みじかい おと */
function rim(a, t) { note(a, t, 1400, 0.04, { type: "square", vol: 0.12 }); noise(a, t, 0.03, 3500, 0.4); }
const DRUMS = [
  { id: "kat", label: "カッ", color: "#ffd43b", play: (a, t) => rim(a, t) },
  { id: "tan", label: "タン", color: "#ffa94d", play: (a, t) => snare(a, t) },
  { id: "don", label: "ドン", color: "#ff8787", play: (a, t) => drum(a, t) },
];

/**
 * ますを おして おとを ならべる「つくろう」の レベルを つくる。
 * voices：だん（うえから）、steps：ますの かず、stepSec：1ますの じかん、words：ことば
 */
const makeComposer = ({ voices, steps, stepSec, cls, words, wrap = 0 }) => ({ stage, promptText, speakBtn, feedback }, done) => {
  const VOICES = voices, STEPS = steps, STEP_SEC = stepSec;
  promptText.innerHTML = words.prompt;
  const intro = words.intro;
  speechSay(intro);
  speakBtn.onclick = () => speechSay(intro);
  const on = VOICES.map(() => Array(STEPS).fill(false));
  const per = wrap || STEPS; // 1ぎょうの ますの かず（ますが おおい ときは 2ぎょうに わけて おおきく する）
  const grid = el("div", { class: `compose ${cls}`, style: `--steps:${per}` });
  const cells = VOICES.map(() => []);
  for (let from = 0; from < STEPS; from += per) VOICES.forEach((v, r) => {
    if (from && !r) grid.append(el("i", { class: "sep" })); // 1ぎょうめ と 2ぎょうめ の あいだ（つづけて ならす）
    grid.append(el("span", { class: "vlabel", style: `--c:${v.color}` }, v.label));
    for (let c = from; c < from + per; c++) {
      const b = el("button", { class: "cell", style: `--c:${v.color}`, "aria-label": `${v.label} ${c + 1}` }, "");
      b.addEventListener("click", () => {
        if (playing) return; // きいて いる あいだは かえない
        on[r][c] = !on[r][c];
        b.classList.toggle("on", on[r][c]);
        const a = audio();
        if (on[r][c] && a) v.play(a, a.currentTime + 0.01);
      });
      cells[r][c] = b;
      grid.append(b);
    }
  });
  const playBtn = el("button", { class: "btn", style: "min-height:56px" }, "▶ 聞{き}く");
  const clearBtn = el("button", { class: "btn sub", style: "min-height:56px" }, "消{~け}す");
  const tools = el("div", { class: "compose-tools" });
  tools.append(playBtn, clearBtn);
  stage.append(tools, grid); // ▶ は うえ（ちいさい がめんでも スクロール しないで おせる）
  const made = new Set();
  let playing = false;
  playBtn.addEventListener("click", () => {
    const a = audio();
    if (playing) return;
    const count = on.flat().filter(Boolean).length;
    if (!count) { speechSay("先{さき}に ますを 押{~お}して 音{おと}を 並{~なら}べてね"); return; }
    playing = true; playBtn.disabled = true; clearBtn.disabled = true;
    const key = on.map((row) => row.map(Number).join("")).join("/"); // ならしはじめ の きょく（とちゅうで かえても かわらない）
    // がめんを はなれたら（もどる）よやくずみの おとを けす
    const watch = () => { if (!playing) return; if (!grid.isConnected) { hush(); playing = false; return; } later(watch, 200); };
    later(watch, 200);
    const t0 = (a ? a.currentTime : 0) + 0.1;
    for (let rep = 0; rep < 2; rep++) for (let c = 0; c < STEPS; c++) {
      const t = t0 + (rep * STEPS + c) * STEP_SEC;
      VOICES.forEach((v, r) => { if (on[r][c] && a) v.play(a, t); });
      later(() => { cells.forEach((row) => row.forEach((b, j) => b.classList.toggle("now", j === c))); }, (t - t0 + 0.1) * 1000);
    }
    later(() => {
      if (!playing) return;
      playing = false; playBtn.disabled = false; clearBtn.disabled = false;
      cells.forEach((row) => row.forEach((b) => b.classList.remove("now")));
      if (count >= 4 && !made.has(key)) {
        made.add(key);
        feedback.className = "feedback good";
        if (made.size >= 2) { feedback.textContent = `${words.thing}が 2つ できたね！`; speechSay(`すてきな ${words.thing}が 2つ できたね！`); later(done, 1500); }
        else { feedback.textContent = `すてきな ${words.thing}！ 違{~ちが}う ${words.thing}も 作{つく}って みよう`; speechSay(`すてきな ${words.thing}！ 今度{~こんど}は 違{~ちが}う ${words.thing}も 作{つく}って みよう`); }
      } else if (count < 4) {
        feedback.className = "feedback"; feedback.textContent = "音{おと}を 4つ 以上{~いじょう} 並{~なら}べて みよう";
      }
    }, (2 * STEPS * STEP_SEC + 0.3) * 1000);
  });
  clearBtn.addEventListener("click", () => { if (playing) return; on.forEach((row) => row.fill(false)); cells.flat().forEach((b) => b.classList.remove("on")); });
};
const makeCompose = makeComposer({
  voices: MELODY, steps: 6, stepSec: 0.42, cls: "melody",
  words: {
    prompt: `自分{じぶん}の 曲{~きょく}を 作{つく}ろう！<span class="hint">ますを 押{~お}して、▶ で 聞{き}いてね</span>`,
    intro: "ますを 押{~お}すと 音{おと}が 並{~なら}ぶよ。好{~す}きに 並{~なら}べて、最後{~さいご}に 三角{さんかく}の ボタンで 聞{き}いて みてね",
    thing: "曲{~きょく}",
  },
});
const makeBeat = makeComposer({
  voices: DRUMS, steps: 8, wrap: 4, stepSec: 0.3, cls: "beat",
  words: {
    prompt: `太鼓{~たいこ}の リズムを 作{つく}ろう！<span class="hint">ドン・タン・カッ を 並{~なら}べて、▶ で 聞{き}いてね</span>`,
    intro: "太鼓{~たいこ}の 音{おと}は ドン、タン、カッ の 3つ。ますを 押{~お}して 並{~なら}べて、自分{じぶん}の リズムを 作{つく}ろう。最後{~さいご}に 三角{さんかく}の ボタンで 聞{き}いて みてね",
    thing: "リズム",
  },
});

// ---------- 9 つくって たたこう（じぶんで つくった リズムに あわせて たたく）----------
// ドンの 8ます（4ますずつ 2ぎょう）で リズムを つくる → ▶ で 3かい くりかえし ならす。
// 1かいめは きくだけ、2・3かいめは いっしょに たたく。2・3かいめの おとの 6わり いじょうに あい、
// たたいた うちの 6わり いじょうが あって いれば 〇。ちがう リズムで 2かい できたら おわり。
const PLAY_STEPS = 8, PLAY_STEP = 0.4, PLAY_REPS = 3;
function makePlayAlong({ stage, promptText, speakBtn, feedback }, done) {
  promptText.innerHTML = `作{つく}って たたこう！<span class="hint">ますで リズムを 作{つく}って、▶ で 一緒{~いっしょ}に たたこう</span>`;
  const intro = "ますを 押{~お}して ドンの リズムを 作{つく}ろう。できたら 三角{さんかく}の ボタンを 押{~お}してね。1回目{かいめ}は 聞{き}いて、2回目{かいめ}から 一緒{~いっしょ}に 太鼓{~たいこ}を たたこう";
  speechSay(intro);
  speakBtn.onclick = () => speechSay(intro);
  const on = Array(PLAY_STEPS).fill(false);
  const grid = el("div", { class: "compose playalong", style: "--steps:4" });
  const cells = [];
  for (let c = 0; c < PLAY_STEPS; c++) {
    if (c === 4) grid.append(el("i", { class: "sep" }));
    if (c % 4 === 0) grid.append(el("span", { class: "vlabel", style: "--c:#ff8787" }, "ドン"));
    const b = el("button", { class: "cell", style: "--c:#ff8787", "aria-label": `ドン ${c + 1}` }, "");
    b.addEventListener("click", () => {
      if (playing) return;
      on[c] = !on[c];
      b.classList.toggle("on", on[c]);
      const a = audio();
      if (on[c] && a) drum(a, a.currentTime + 0.01);
    });
    cells.push(b);
    grid.append(b);
  }
  const label = el("div", { class: "turn-label" }, "");
  let taps = [], listening = false;
  const d = makeDrum((t) => { if (listening) taps.push(t); });
  const playBtn = el("button", { class: "btn", style: "min-height:56px" }, "▶ たたく");
  const clearBtn = el("button", { class: "btn sub", style: "min-height:56px" }, "消{~け}す");
  const tools = el("div", { class: "compose-tools" });
  tools.append(playBtn, clearBtn);
  stage.append(tools, grid, label, d.btn);
  const made = new Set();
  let playing = false;
  const unlock = () => { playing = false; listening = false; playBtn.disabled = false; clearBtn.disabled = false; d.enable(false); cells.forEach((b) => b.classList.remove("now")); };
  playBtn.addEventListener("click", () => {
    const a = audio();
    if (playing || !a) return;
    const steps = on.map((x, c) => (x ? c : -1)).filter((c) => c >= 0);
    if (steps.length < 3) { feedback.className = "feedback"; feedback.textContent = "ドンを 3つ 以上{~いじょう} 並{~なら}べてね"; speechSay("ドンを 3つ 以上{~いじょう} 並{~なら}べてね"); return; }
    playing = true; playBtn.disabled = true; clearBtn.disabled = true; taps = [];
    feedback.className = "feedback"; feedback.textContent = "";
    const key = on.map(Number).join("");
    const t0 = a.currentTime + 0.3, loop = PLAY_STEPS * PLAY_STEP;
    const notes = []; // 2・3かいめの おとの じこく（あわせる ところ）
    for (let rep = 0; rep < PLAY_REPS; rep++) {
      for (const c of steps) { const t = t0 + rep * loop + c * PLAY_STEP; drum(a, t); if (rep) notes.push(t); }
      for (let c = 0; c < PLAY_STEPS; c++) later(() => { if (playing) cells.forEach((b, j) => b.classList.toggle("now", j === c)); }, (0.3 + rep * loop + c * PLAY_STEP) * 1000);
      later(() => {
        if (!playing) return;
        if (rep === 0) { label.textContent = "聞{き}いてね"; label.className = "turn-label"; }
        else { label.textContent = "一緒{~いっしょ}に たたいてね"; label.className = "turn-label go"; listening = true; d.enable(true); }
      }, (0.3 + rep * loop - (rep ? 0.25 : 0)) * 1000);
    }
    // がめんを はなれたら（もどる）よやくずみの おとを けす
    const watch = () => { if (!playing) return; if (!grid.isConnected) { hush(); playing = false; return; } later(watch, 200); };
    later(watch, 200);
    later(() => {
      if (!playing) return;
      const mine = taps.filter((t) => t >= notes[0] - 0.25);
      const nearN = (t) => notes.reduce((b, x, k) => (Math.abs(t - x) < Math.abs(t - notes[b]) ? k : b), 0);
      const offs = mine.map((t) => t - notes[nearN(t)]).sort((x, y) => x - y);
      const shift = Math.max(-0.05, Math.min(0.15, offs.length ? offs[Math.floor(offs.length / 2)] : 0));
      const hit = new Set();
      for (const t of mine) { const k = nearN(t); if (Math.abs(t - notes[k] - shift) <= 0.18) hit.add(k); }
      unlock();
      label.textContent = ""; label.className = "turn-label";
      const ok = hit.size >= Math.ceil(notes.length * 0.6) && hit.size / Math.max(1, mine.length) >= 0.6;
      if (ok) {
        sound.correct();
        made.add(key);
        feedback.className = "feedback good";
        if (made.size >= 2) { feedback.textContent = "2つの リズムで たたけたね！"; speechSay("自分{じぶん}の リズムで 2回{かい} たたけたね！ すごい！"); later(done, 1500); }
        else { feedback.textContent = "ぴったり！ 違{~ちが}う リズムも 作{つく}って たたこう"; speechSay("ぴったり！ 今度{~こんど}は 違{~ちが}う リズムを 作{つく}って たたいて みよう"); }
      } else {
        feedback.className = "feedback bad";
        feedback.textContent = "音{おと}を よく 聞{き}いて もう 一度{いちど}";
        speechSay(mine.length ? "おしい！ 音{おと}を よく 聞{き}いて、もう 一度{いちど} たたいて みよう" : "2回目{かいめ}から 一緒{~いっしょ}に 太鼓{~たいこ}を たたいてね");
      }
    }, (0.3 + PLAY_REPS * loop + 0.3) * 1000);
  });
  clearBtn.addEventListener("click", () => { if (playing) return; on.fill(false); cells.forEach((b) => b.classList.remove("on")); });
}

runGame("rhythm", {
  "1": { questionCount: 6, makeQuestions: many((i) => countQ(i)) },
  "2": { questionCount: 5, makeQuestions: many((i) => sameRhythmQ(i)) },
  "3": { questionCount: 5, makeQuestions: many((i) => echoQ(i)) },
  "4": { questionCount: 5, makeQuestions: many((i) => readQ(i)) },
  // だんだん はやく（0.8 → 0.6 びょう ごと）
  // あか・あお の どちらが たかいかは はんぶんずつ（ぜんぶ おなじ こたえ に ならない ように）
  "6": { questionCount: 6, makeQuestions: (n) => { const order = shuffle(Array.from({ length: n }, (_, k) => k % 2 === 0)); return Array.from({ length: n }, (_, i) => pitchCompareQ(i, order)); } },
  "7": { explore: makeCompose, exploreDone: "曲{~きょく}を 2つ 作{つく}れたね！" },
  "8": { explore: makeBeat, exploreDone: "リズムを 2つ 作{つく}れたね！" },
  "9": { explore: makePlayAlong, exploreDone: "自分{じぶん}の リズムで たたけたね！" },
  // こどもが しぜんに たたく はやさ（0.5〜0.6びょう）に ちかい ほうが あわせやすい。おそすぎる はやさ（0.8びょう）は つかわない。
  // むずかしく する ときは、とちゅうから ひかりを けして おとだけで あわせる
  "5": { questionCount: 4, makeQuestions: (n) => Array.from({ length: n }, (_, i) => beatQ(i, [0.6, 0.55, 0.6, 0.5][i] || 0.55, i >= 2)) },
});
