// きおく（みた もの・ばしょ・じゅんばん・おと・ことばを おぼえる）
// - さいしょは すくなく、だんだん おぼえる かずが ふえる（1レベルの なかで 2 → 4 など）
// - えらんで こたえる「再認」（なにが きえた？・おつかい）と、じぶんで おもいだす「再生」（どこに・じゅんばん）を わける
// - まちがえたら もう いちど みせて（きかせて）から やりなおし
import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
const ic = (name) => iconHTML(`svg:${name}`); // オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがう）
import { speak, speechDone } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { getSettings } from "../../js/core/storage.js";
import { el, randInt, pick, shuffle, later } from "../../js/core/util.js";
import { SHAPES, COLORS, tok, tokSVG, sameTok } from "../../js/core/tokens.js";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
/** ちがう トークンを n こ（いろも かたちも ばらばら） */
function distinctToks(n) {
  const out = [];
  while (out.length < n) {
    const t = tok({ color: pick(COLORS).id, shape: pick(SHAPES).id });
    if (!out.some((o) => sameTok(o, t) || (o.color === t.color && o.shape === t.shape))) out.push(t);
  }
  return out;
}
const tokSay = (t) => `${COLORS.find((c) => c.id === t.color).adj} ${SHAPES.find((s) => s.id === t.shape).name}`;
const spans = (list, i) => list[Math.min(i, list.length - 1)];

/** 「おぼえてね」の じかん バー */
function timerBar(ms) {
  const bar = el("div", { class: "timebar" }, "<i></i>");
  requestAnimationFrame(() => { bar.firstChild.style.transition = `width ${ms}ms linear`; bar.firstChild.style.width = "0%"; });
  return bar;
}

// ---------- 1. なにが きえた？（しかく きおく・さいにん） ----------
function goneQ(n) {
  const items = distinctToks(n + 2);
  const shown = items.slice(0, n);
  const gone = randInt(0, n - 1);
  const choices = shuffle([shown[gone], items[n], items[n + 1]]);
  let slots = [];
  return {
    speech: "よく 見{み}て 覚{~おぼ}えてね",
    prompt: `よく 見{み}て 覚{~おぼ}えてね<span class="hint">隠{~かく}れたら、なくなった ものを 当{あ}ててね</span>`,
    deferChoices: true,
    choiceClass: "toks",
    choices: choices.map((t, i) => ({ value: i, label: tokSVG(t) })),
    answer: choices.indexOf(shown[gone]),
    render(stage, ctx) {
      const row = el("div", { class: "mem-row" });
      slots = shown.map((t) => { const c = el("span", { class: "cell" }, tokSVG(t)); row.appendChild(c); return c; });
      const bar = timerBar(n * 900);
      stage.append(row, bar);
      const t1 = setTimeout(() => { row.classList.add("covered"); bar.remove(); }, n * 900);
      const t2 = setTimeout(() => {
        row.classList.remove("covered");
        slots[gone].innerHTML = "？"; slots[gone].classList.add("q");
        speak("何{=なに}が なくなったかな？");
        ctx.ready();
      }, n * 900 + 700);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    },
    onCorrect() { slots[gone].classList.remove("q"); slots[gone].classList.add("fill"); slots[gone].innerHTML = tokSVG(shown[gone]); },
  };
}

// ---------- 2. どこに あった？（くうかん きおく・さいせい） ----------
function whereQ(k) {
  const N = 9;
  const places = shuffle([...Array(N).keys()]).slice(0, k).sort((a, b) => a - b);
  const item = tok({ color: pick(COLORS).id, shape: "star" });
  let cells = [], picked = new Set(), showPlaces = () => {}, done = false;
  return {
    speech: "星{ほし}が ある 場所{~ばしょ}を 覚{~おぼ}えてね",
    prompt: `★の 場所{~ばしょ}を 覚{~おぼ}えてね<span class="hint">隠{~かく}れたら、あった ところを ${k}つ 押{~お}してね</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => "違{~ちが}う ところが あったよ。もう 一度{いちど} 見{み}てね",
    render(stage, ctx) {
      const grid = el("div", { class: "mem-grid" });
      cells = Array.from({ length: N }, (_, i) => {
        const c = el("button", { class: "gcell" });
        c.addEventListener("click", () => {
          if (!grid.classList.contains("input") || picked.has(i) || done) return;
          picked.add(i); c.classList.add("picked"); sound.tap();
          if (picked.size === k) {
            const ok = places.every((p) => picked.has(p));
            grid.classList.remove("input");
            cells.forEach((cc, j) => { if (picked.has(j)) cc.classList.add(places.includes(j) ? "good" : "bad"); if (places.includes(j)) cc.innerHTML = tokSVG(item); });
            if (ok) done = true;
            ctx.answer(ok ? "ok" : "ng");
          }
        });
        grid.appendChild(c); return c;
      });
      stage.append(grid);
      const timers = [];
      showPlaces = (ms) => {
        picked.clear(); grid.classList.remove("input");
        cells.forEach((c, j) => { c.className = "gcell"; c.innerHTML = places.includes(j) ? tokSVG(item) : ""; });
        const bar = timerBar(ms); stage.append(bar);
        timers.push(setTimeout(() => { cells.forEach((c) => (c.innerHTML = "")); bar.remove(); grid.classList.add("input"); speak("どこに あったかな？ 押{~お}してね"); }, ms));
      };
      timers.push(setTimeout(() => showPlaces(1200 + k * 500), 600));
      return () => timers.forEach(clearTimeout);
    },
    onWrong() { later(() => showPlaces(1500 + k * 500), 1800); },
  };
}

// ---------- 3・6. ひかった じゅんばん（けいれつ きおく）／ぎゃくの じゅんばん（わーきんぐ めもり） ----------
const PADS = [
  { color: "#ef4444", f: 523 }, { color: "#3b82f6", f: 659 }, { color: "#facc15", f: 784 }, { color: "#22c55e", f: 988 },
];
/**
 * mode: "light"（ひかって おとも なる）・"sound"（おとだけ。ひからない）
 * reverse: さいごから じゅんに おす
 */
function seqQ(len, { mode = "light", reverse = false, intro = false } = {}) {
  const seq = [];
  while (seq.length < len) { const v = randInt(0, 3); if (seq[seq.length - 1] !== v) seq.push(v); }
  const target = reverse ? seq.slice().reverse() : seq;
  // おとが でない せっていの ときは、ひかりで みせる
  const audioOnly = mode === "sound" && getSettings().sound;
  let pads = [], play = async () => {}, input = [];
  const title = reverse ? "逆{~ぎゃく}の 順番{~じゅんばん}で 押{~お}してね" : mode === "sound" ? "聞{き}こえた 順番{~じゅんばん}で 押{~お}してね" : "光{ひか}った 順番{~じゅんばん}で 押{~お}してね";
  return {
    speech: intro ? (audioOnly ? "音{おと}を よく 聞{き}いてね。聞{き}こえた 順番{~じゅんばん}に 押{~お}してね" : reverse ? "光{ひか}った 順番{~じゅんばん}の、逆{~ぎゃく}から 押{~お}してね" : "光{ひか}った 順番{~じゅんばん}に 押{~お}してね") : "",
    prompt: `${reverse ? "逆{~ぎゃく}の 順番{~じゅんばん}！" : audioOnly ? "音{おと}の 順番{~じゅんばん}" : "光{ひか}った 順番{~じゅんばん}"}<span class="hint">${reverse ? "最後{~さいご}に 光{ひか}った ものから 押{~お}してね" : audioOnly ? "よく 聞{き}いてね（光{ひか}らないよ）" : "よく 見{み}てね"}・${len}つ</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => "もう 一度{いちど}",
    render(stage, ctx) {
      const box = el("div", { class: "pads" });
      let busy = true;
      pads = PADS.map((p, i) => {
        const b = el("button", { class: "pad" });
        b.style.setProperty("--c", p.color);
        b.addEventListener("click", () => {
          if (busy) return;
          flash(i, 220); input.push(i);
          const k = input.length - 1;
          if (input[k] !== target[k]) { busy = true; ctx.answer("ng"); return; }
          if (input.length === target.length) { busy = true; ctx.answer("ok"); }
        });
        box.appendChild(b); return b;
      });
      const status = el("div", { class: "pad-status" }, "");
      stage.append(box, status);
      const flash = (i, ms, light = true) => {
        sound.note(PADS[i].f);
        if (!light) return;
        pads[i].classList.add("on");
        setTimeout(() => pads[i].classList.remove("on"), ms);
      };
      let alive = true;
      play = async () => {
        busy = true; input = [];
        status.innerHTML = audioOnly ? `${ic("ear")} 聞{き}いてね…` : `${ic("eyes")} 見{み}てね…`;
        await wait(700);
        // はじめての ときは、おとと いろの くみあわせを いちど きかせる
        if (intro && audioOnly) { for (let i = 0; i < 4 && alive; i++) { flash(i, 300); await wait(450); } await wait(600); }
        for (const i of seq) { if (!alive) return; flash(i, 450, !audioOnly); await wait(700); }
        if (!alive) return;
        status.innerHTML = `${ic("finger")} 押{~お}してね`;
        busy = false;
      };
      play();
      return () => { alive = false; };
    },
    onWrong() { later(() => play(), 1200); },
  };
}

// ---------- 5. おつかい（ことばの きおく） ----------
function errandQ(k) {
  const shelf = distinctToks(6);
  const want = shuffle(shelf).slice(0, k);
  const listen = getSettings().speech && typeof window !== "undefined" && "speechSynthesis" in window;
  const words = want.map(tokSay).join("と、");
  let items = [], picked = new Set(), sayList = () => {}, replayList = () => {}, done = false;
  return {
    speech: listen ? `お使{~つか}いを 頼{~たの}むね。${words}を 買{か}ってきてね` : "",
    prompt: `お使{~つか}い：${k}つ 買{か}ってきてね<span class="hint">${listen ? "よく 聞{き}いて 覚{~おぼ}えてね" : "見{み}せる ものを 覚{~おぼ}えてね"}</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => `${words}だよ`,
    render(stage, ctx) {
      const memo = el("div", { class: "memo" });
      const shelfEl = el("div", { class: "shelf" });
      items = shelf.map((t, i) => {
        const b = el("button", { class: "shelf-item" }, tokSVG(t));
        b.addEventListener("click", () => {
          if (done || picked.has(i) || !shelfEl.classList.contains("input")) return;
          picked.add(i); b.classList.add("picked"); sound.tap();
          if (picked.size === k) {
            const ok = want.every((w) => picked.has(shelf.indexOf(w)));
            items.forEach((it, j) => { if (picked.has(j)) it.classList.add(want.includes(shelf[j]) ? "good" : "bad"); });
            if (ok) { done = true; shelfEl.classList.add("done"); }
            ctx.answer(ok ? "ok" : "ng");
          }
        });
        shelfEl.appendChild(b); return b;
      });
      const again = el("button", { class: "mini-btn" }, listen ? `${ic("ear")} もう 一回{=いっかい} 聞{き}く` : `${ic("eyes")} もう 一回{=いっかい} 見{み}る`);
      stage.append(memo, shelfEl, again);
      const timers = [];
      // いまの よみあげが ほんとうに おわって 1びょう してから たなを だす。
      // （とちゅうで 🔊 や「もう 一回」で よみなおすと、まえの よみあげは とちゅうで おわる ので、あたらしい ほうを まつ）
      let gen = 0;
      const openAfterSpeech = () => {
        const my = ++gen;
        const wait = () => { const p = speechDone(); p.then(() => { if (my !== gen) return; if (speechDone() !== p) return wait(); later(() => { if (my === gen && speechDone() === p) shelfEl.classList.add("input"); }, 1000); }); };
        wait();
      };
      replayList = () => { if (done || !listen) return; shelfEl.classList.remove("input"); later(openAfterSpeech, 60); };
      sayList = () => {
        picked.clear(); items.forEach((it) => (it.className = "shelf-item"));
        if (listen) { shelfEl.classList.remove("input"); speak(`${words}を 買{か}ってきてね`); later(openAfterSpeech, 60); return; }
        // よみあげが ない ときは メモを みせて かくす
        memo.innerHTML = want.map(tokSVG).join(""); memo.classList.add("show"); shelfEl.classList.remove("input");
        timers.push(setTimeout(() => { memo.classList.remove("show"); memo.innerHTML = ""; shelfEl.classList.add("input"); }, 1500 + k * 700));
      };
      let used = 0;
      again.addEventListener("click", () => { if (used++ >= 1 || done) return; again.disabled = true; sound.tap(); sayList(); });
      // よみあげが おわって 1びょう してから えらべる（きいている あいだに えらぶと おぼえる ひつようが なく なる）
      // （もんだいの よみあげは がめんを かいた あとに はじまるので、すこし まってから「よみおわり」を まつ）
      if (listen) later(openAfterSpeech, 60); else sayList();
      return () => timers.forEach(clearTimeout);
    },
    onWrong() { later(() => sayList(), 1800); },
    replay: () => replayList(), // 🔊 で よみなおす あいだも たなを かくす
  };
}

// ---------- れべる ----------
const levels = (lens, fn) => (n) => Array.from({ length: n }, (_, i) => fn(spans(lens, i), i));
runGame("memory", {
  // おぼえる かずは さいだいでも 3つ（2つから はじめる）
  "1": { questionCount: 5, makeQuestions: levels([2, 2, 3, 3, 3], (n) => goneQ(n)) },
  "2": { questionCount: 5, makeQuestions: levels([2, 2, 2, 3, 3], (k) => whereQ(k)) },
  "3": { questionCount: 5, makeQuestions: levels([2, 2, 3, 3, 3], (len, i) => seqQ(len, { intro: i === 0 })) },
  "5": { questionCount: 5, makeQuestions: levels([2, 2, 2, 3, 3], (k) => errandQ(k)) },
  "6": { questionCount: 5, makeQuestions: levels([2, 2, 2, 3, 3], (len, i) => seqQ(len, { reverse: true, intro: i === 0 })) },
});
