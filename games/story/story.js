// おはなし（ぶんしょうの りかい・じゅんばん・りゆう・よそく・きもち・こころ）
// え は オリジナル（js/data/story-art.js）、おはなしは js/data/stories.js。
// ⚠️ きもちは ひょうじょう だけで きめつけない：かならず ばめん（なにが おきたか）を みせてから きく。
import { runGame } from "../../js/core/game.js";
import { speak, estimateMs } from "../../js/core/speech.js";
import { getSettings } from "../../js/core/storage.js";
import { sound } from "../../js/core/sound.js";
import { el, shuffle } from "../../js/core/util.js";
import { STORIES, ITEMS, MOODS, moodFace, beliefStory, BELIEFS } from "../../js/data/stories.js";

const PANEL_MS = 3200;

/**
 * ばめんを 1まいずつ おおきく だして よみあげる（count まいめ まで）。おわったら done()。
 * したに 3まいの ちいさい え（おすと その ばめんを おおきく みせて よみあげる）。
 */
function player(stage, story, count, done) {
  const big = el("div", { class: "big-view" });
  const strip = el("div", { class: "strip" });
  const scenes = story.scenes.slice(0, count);
  const thumbs = scenes.map((sc, i) => {
    const t = el("button", { class: "panel" }, `<span class="num">${i + 1}</span>${sc.art}`);
    t.addEventListener("click", () => { if (!t.classList.contains("show")) return; sound.tap(); focus(i, true); });
    strip.appendChild(t); return t;
  });
  const again = el("button", { class: "mini-btn" }, "🔊 もう 一回{いっかい} きく");
  stage.append(big, strip, again);
  const focus = (i, say) => {
    big.innerHTML = `<span class="num">${i + 1}</span>${scenes[i].art}<span class="cap">${scenes[i].say}</span>`;
    thumbs.forEach((t, k) => t.classList.toggle("now", k === i));
    thumbs[i].classList.add("show");
    if (say) speak(scenes[i].say);
  };
  // よみあげが おわってから つぎの ばめんへ（よみあげ オフ なら、ぶんを よむ じかん だけ まつ）
  let run = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let pending = done; // しつもんを だす（1かい だけ。「もう一回」で ききなおしても かならず よぶ）
  const play = async () => {
    const my = ++run;
    for (let i = 0; i < scenes.length; i++) {
      if (my !== run) return;
      focus(i, false);
      const said = speak(scenes[i].say);
      await Promise.all([said, wait(getSettings().speech ? 1200 : estimateMs(scenes[i].say))]);
      await wait(500);
    }
    if (my === run && pending) { const d = pending; pending = null; d(); }
  };
  again.addEventListener("click", () => { sound.tap(); play(); });
  play();
  return () => { run++; };
}
const itemChoice = (k) => ({ value: k, label: `<span class="pick">${ITEMS[k]}</span>` });
const noteNow = (text) => { const fb = document.querySelector(".feedback"); if (fb) fb.textContent = text; };

// ---------- 1. なにが おきた？ ----------
function whatQ(story) {
  const q = {
    speech: "",
    prompt: `おはなしを きいてね<span class="hint">さいごに しつもんが あるよ</span>`,
    deferChoices: true,
    choiceClass: "picks",
    choices: shuffle(story.what.choices).map(itemChoice),
    answer: story.what.answer,
    render(stage, ctx) {
      return player(stage, story, 3, () => ask(q, ctx, story.what.q));
    },
  };
  return q;
}
/** しつもんを だす：もんだいぶん・よみあげ・🔊 で ききなおし（q.speech）・せんたくし */
function ask(q, ctx, text, say = text) { setPrompt(text); q.speech = say; speak(say); ctx.ready(); }
function setPrompt(text) {
  const pt = document.querySelector(".prompt-text"); if (pt) pt.innerHTML = text;
  // えらぶ ボタンが みえる ように すこし スクロール
  setTimeout(() => document.querySelector(".choices")?.scrollIntoView({ behavior: "smooth", block: "end" }), 100);
}

// ---------- 2. じゅんばんに ならべよう ----------
function orderQ(story) {
  const order = shuffle([0, 1, 2]);
  let picked = [];
  return {
    speech: "おはなしの じゅんばんに、えを おしてね。おすと その えの おはなしを よむよ",
    prompt: `じゅんばんに ならべよう<span class="hint">さいしょの え から じゅんに おしてね</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => "ちがう じゅんばん みたい。もう いちど",
    correctSpeech: story.scenes.map((s) => s.say).join(" "),
    render(stage, ctx) {
      const grid = el("div", { class: "order-grid" });
      const cards = order.map((k) => {
        const c = el("button", { class: "panel show pickable" }, `<span class="num"></span>${story.scenes[k].art}`);
        c.addEventListener("click", () => {
          if (c.classList.contains("chosen")) return;
          sound.tap();
          picked.push(k); c.classList.add("chosen"); c.querySelector(".num").textContent = picked.length;
          if (picked.length < 3) speak(story.scenes[k].say); // もじが よめなくても、おした え の ばめんを きいて たしかめられる
          if (picked.length === 3) {
            const ok = picked.every((v, i) => v === i);
            if (ok) { ctx.answer("ok"); return; }
            ctx.answer("ng");
            setTimeout(() => { picked = []; cards.forEach((x) => { x.classList.remove("chosen"); x.querySelector(".num").textContent = ""; }); }, 900);
          }
        });
        grid.appendChild(c); return c;
      });
      stage.append(grid);
    },
  };
}

// ---------- 3. どうして かな？ ----------
function whyQ(story) {
  const w = story.why;
  const q = {
    speech: "",
    prompt: `おはなしを きいてね`,
    deferChoices: true,
    choiceClass: "picks",
    choices: shuffle(w.choices).map(itemChoice),
    answer: w.answer,
    correctSpeech: w.note,
    onCorrect() { noteNow(w.note); },
    render(stage, ctx) { return player(stage, story, w.at + 1, () => ask(q, ctx, w.q)); },
  };
  return q;
}

// ---------- 4. つぎは どうなる？ ----------
function nextQ(story) {
  // まちがいは おなじ おはなしの ひと・ばしょで つくる（ふくの いろや はいけいで あてられない ように）：
  // さいしょに もどる え（もとに もどらない へんか なので ありえない）と、ありえない つづき
  const opts = shuffle([{ v: "ok", art: story.scenes[2].art }, { v: "back", art: story.scenes[0].art }, { v: "odd", art: story.nextWrong }]);
  const q = {
    speech: "",
    prompt: `おはなしを きいてね`,
    deferChoices: true,
    choiceClass: "scenes",
    choices: opts.map((o) => ({ value: o.v, label: `<span class="mini-scene">${o.art}</span>` })),
    answer: "ok",
    correctSpeech: story.scenes[2].say,
    render(stage, ctx) { return player(stage, story, 2, () => ask(q, ctx, "つぎは どうなる？", "つぎは どう なるかな？")); },
  };
  return q;
}

// ---------- 5. どんな きもち？ ----------
function feelQ(story) {
  const f = story.feel;
  // ばめん：さいしょの 2まい ＋ きもちを きく ばめん（かおは ふつう）。f.ok に ある きもちは どれも せいかい
  const sc = { scenes: [story.scenes[0], story.scenes[1], { art: f.art, say: f.say }] };
  const q = {
    speech: "",
    prompt: `おはなしを きいてね`,
    deferChoices: true,
    choiceClass: "picks",
    choices: shuffle(f.choices).map((m) => ({ value: f.ok.includes(m) ? "ok" : m, label: `<span class="pick">${moodFace(m)}<b>${MOODS[m]}</b></span>` })),
    answer: "ok",
    correctSpeech: f.note,
    onCorrect() { noteNow(f.note); },
    render(stage, ctx) {
      return player(stage, sc, 3, () => ask(q, ctx, `${f.who}は どんな きもち かな？`));
    },
  };
  return q;
}

// ---------- 6. こころを よもう（ごしんねん） ----------
function beliefQ(args) {
  const st = beliefStory(...args);
  const b = st.belief;
  const q = {
    speech: "",
    prompt: `おはなしを きいてね`,
    deferChoices: true,
    choiceClass: "picks two",
    choices: shuffle(b.choices).map((k) => ({ value: k, label: `<span class="pick">${st.contItems[k]}</span>` })),
    answer: b.answer,
    correctSpeech: b.note,
    wrongSpeech: () => "そこに あるのは しって いるけど…さがす ひとは みて いたかな？",
    onCorrect() { noteNow(b.note); },
    render(stage, ctx) { return player(stage, st, 3, () => ask(q, ctx, b.q)); },
  };
  return q;
}

// ---------- 7. おはなしを つくろう（じゆう） ----------
function makeExplore({ stage, promptText, speakBtn, feedback }, done) {
  promptText.innerHTML = `おはなしを つくろう！<span class="hint">えを 3まい えらんで ならべたら、▶で よむよ</span>`;
  const intro = "すきな えを 3まい えらんで、じぶんの おはなしを つくろう";
  speak(intro); speakBtn.onclick = () => speak(intro);
  const pool = shuffle(STORIES.flatMap((s) => s.scenes)).slice(0, 6);
  const chosen = [];
  let made = 0;
  const slots = el("div", { class: "strip build" });
  const palette = el("div", { class: "order-grid six" });
  const tools = el("div", { class: "tools" });
  const draw = () => {
    palette.querySelectorAll(".pickable").forEach((x) => x.classList.toggle("chosen", chosen.some((c) => c.say === x.dataset.say)));
    slots.innerHTML = [0, 1, 2].map((i) => (chosen[i] ? `<div class="panel show"><span class="num">${i + 1}</span>${chosen[i].art}</div>` : `<div class="panel empty"><span class="num">${i + 1}</span></div>`)).join("");
  };
  pool.forEach((sc) => {
    const b = el("button", { class: "panel show pickable" }, sc.art);
    // おなじ えは 1かい だけ（えらんだ えは しるしを つけて おせなく する）
    b.addEventListener("click", () => { if (chosen.length >= 3 || chosen.includes(sc)) return; sound.tap(); chosen.push(sc); draw(); });
    b.dataset.say = sc.say;
    palette.appendChild(b);
  });
  const read = el("button", { class: "ctl run" }, "▶ よむ");
  const clear = el("button", { class: "ctl" }, "やりなおす");
  read.addEventListener("click", () => {
    if (chosen.length < 3) { speak("えを 3まい えらんでね"); return; }
    sound.tap();
    const text = ["むかし むかし。", ...chosen.map((c) => c.say), "おしまい。"].join(" ");
    made++;
    feedback.className = "feedback good";
    feedback.textContent = made >= 2 ? "おはなしを 2つ つくれたね！" : "すてきな おはなし！ もう 1つ つくって みよう";
    read.disabled = true;
    // よみおわってから つぎへ（よみあげ オフ なら ぶんを よむ じかん）
    Promise.all([speak(text), new Promise((r) => setTimeout(r, getSettings().speech ? 800 : estimateMs(text)))]).then(() => {
      read.disabled = false;
      if (made >= 2) done(); else { chosen.length = 0; draw(); }
    });
  });
  clear.addEventListener("click", () => { chosen.length = 0; sound.tap(); draw(); });
  tools.append(clear, read);
  draw();
  stage.append(slots, tools, palette);
}

// ---------- れべる ----------
const order5 = () => shuffle(STORIES).slice(0, 5);
// じゅんばんが 1つに きまる おはなし／つづきが 1つに きまる おはなし だけ
const orderable = () => shuffle(STORIES.filter((s) => s.order)).slice(0, 5);
const nextable = () => shuffle(STORIES.filter((s) => s.next && s.nextWrong)).slice(0, 5);
const withFeel = () => shuffle(STORIES.filter((s) => s.feel)).slice(0, 4);
runGame("story", {
  "1": { questionCount: 5, makeQuestions: () => order5().map(whatQ) },
  "2": { questionCount: 5, makeQuestions: () => orderable().map(orderQ) },
  "3": { questionCount: 5, makeQuestions: () => order5().map(whyQ) },
  "4": { questionCount: 5, makeQuestions: () => nextable().map(nextQ) },
  "5": { questionCount: 4, makeQuestions: () => withFeel().map(feelQ) },
  "6": { questionCount: 3, makeQuestions: () => shuffle(BELIEFS).slice(0, 3).map(beliefQ) },
  "7": { explore: makeExplore, exploreDone: "おはなしを 2つ つくれたね！" },
});
