// おはなし（ぶんしょうの りかい・じゅんばん・りゆう・よそく・こころ）
// え は オリジナル（js/data/story-art.js）、おはなしは js/data/stories.js。
// ⚠️ きもちを あてる もんだいは つくらない（ほうしん）。りゆうを きく もんだいも できごとで きく。
import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
const ic = (name) => iconHTML(`svg:${name}`); // オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがう）
import { speak, estimateMs } from "../../js/core/speech.js";
import { getSettings } from "../../js/core/storage.js";
import { sound } from "../../js/core/sound.js";
import { el, shuffle, capHTML } from "../../js/core/util.js";
import { STORIES, ITEMS, ITEM_NAMES, beliefSet } from "../../js/data/stories.js";

const PANEL_MS = 3200;

/**
 * ばめんを 1まいずつ おおきく だして よみあげる（count まいめ まで）。おわったら done()。
 * したに 3まいの ちいさい え（おすと その ばめんを おおきく みせて よみあげる）。
 * ききなおす ときは、せんたくしの よみあげを とめる（ctx.stopReading。とめないと おはなしが とちゅうで きれる）
 */
function player(stage, ctx, story, count, done) {
  const big = el("div", { class: "big-view" });
  const strip = el("div", { class: "strip" });
  const scenes = story.scenes.slice(0, count);
  const thumbs = scenes.map((sc, i) => {
    const t = el("button", { class: "panel" }, `<span class="num">${i + 1}</span>${sc.art}`);
    t.addEventListener("click", () => { if (!t.classList.contains("show")) return; sound.tap(); ctx.stopReading(); focus(i, true); });
    strip.appendChild(t); return t;
  });
  const again = el("button", { class: "mini-btn" }, `${ic("speaker")} もう 一回{=いっかい} 聞{き}く`);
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
  again.addEventListener("click", () => { sound.tap(); ctx.stopReading(); play(); });
  play();
  return () => { run++; };
}
/** 絵と 名前の 選択肢（read：しつもんの あとに 読み上げる） */
const itemChoice = (k) => ({ value: k, label: `<span class="pick">${ITEMS[k]}${capHTML(ITEM_NAMES[k])}</span>`, read: ITEM_NAMES[k] });
const noteNow = (text) => { const fb = document.querySelector(".feedback"); if (fb) fb.textContent = text; };

// ---------- 1. なにが おきた？ ----------
function whatQ(story) {
  const q = {
    speech: "",
    prompt: `お話{はなし}を 聞{き}いてね<span class="hint">最後{~さいご}に 質問{~しつもん}が あるよ</span>`,
    deferChoices: true,
    choiceClass: "picks",
    choices: shuffle(story.what.choices).map(itemChoice),
    answer: story.what.answer,
    render(stage, ctx) {
      return player(stage, ctx, story, 3, () => ask(q, ctx, story.what.q));
    },
  };
  return q;
}
/** しつもんを だす：もんだいぶん・よみあげ・🔊 で ききなおし（q.speech）・せんたくし（1つずつ よみあげる） */
function ask(q, ctx, text, say = text) {
  setPrompt(text); q.speech = say; speak(say); ctx.ready();
  q.readChoices = q.choices.map((c) => c.read); ctx.readAll();
}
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
    speech: "お話{はなし}の 順番{~じゅんばん}に、絵{え}を 押{~お}してね。押{~お}すと その 絵{え}の お話{はなし}を 読{よ}むよ",
    prompt: `順番{~じゅんばん}に 並{~なら}べよう<span class="hint">最初{~さいしょ}の 絵{え} から 順{~じゅん}に 押{~お}してね</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => "違{~ちが}う 順番{~じゅんばん} みたい。もう 一度{いちど}",
    correctSpeech: story.scenes.map((s) => s.say).join(" "),
    render(stage, ctx) {
      const grid = el("div", { class: "order-grid" });
      const cards = order.map((k) => {
        const c = el("button", { class: "panel show pickable" }, `<span class="num"></span>${story.scenes[k].art}${capHTML(story.scenes[k].cap)}`);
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
    prompt: `お話{はなし}を 聞{き}いてね`,
    deferChoices: true,
    choiceClass: "picks",
    choices: shuffle(w.choices).map(itemChoice),
    answer: w.answer,
    correctSpeech: w.note,
    onCorrect() { noteNow(w.note); },
    render(stage, ctx) { return player(stage, ctx, story, w.at + 1, () => ask(q, ctx, w.q)); },
  };
  return q;
}

// ---------- 4. つぎは どうなる？ ----------
function nextQ(story) {
  // まちがいは おなじ おはなしの ひと・ばしょで つくる（ふくの いろや はいけいで あてられない ように）：
  // さいしょに もどる え（もとに もどらない へんか なので ありえない）と、ありえない つづき
  const opts = shuffle([{ v: "ok", ...story.scenes[2] }, { v: "back", ...story.scenes[0] }, { v: "odd", art: story.nextWrong, cap: story.nextCap }]);
  const q = {
    speech: "",
    prompt: `お話{はなし}を 聞{き}いてね`,
    deferChoices: true,
    choiceClass: "scenes",
    choices: opts.map((o) => ({ value: o.v, label: `<span class="mini-scene">${o.art}${capHTML(o.cap)}</span>`, read: o.cap })),
    answer: "ok",
    correctSpeech: story.scenes[2].say,
    render(stage, ctx) { return player(stage, ctx, story, 2, () => ask(q, ctx, "次{~つぎ}は どうなる？", "次{~つぎ}は どう なるかな？")); },
  };
  return q;
}

// ---------- 6. どう おもうかな（ごしんねん） ----------
function beliefQ(st) {
  const b = st.belief;
  const q = {
    speech: "",
    prompt: `お話{はなし}を 聞{き}いてね`,
    deferChoices: true,
    choiceClass: "picks two",
    choices: shuffle(b.choices).map((k) => ({ value: k, label: `<span class="pick">${st.contItems[k]}${capHTML(st.contNames[k])}</span>`, read: st.contNames[k] })),
    answer: b.answer,
    correctSpeech: b.note,
    wrongSpeech: () => b.wrong || "そこに あるのは 知{し}って いるけど…探{~さが}す 人{ひと}は 見{み}て いたかな？",
    onCorrect() { noteNow(b.note); },
    render(stage, ctx) { return player(stage, ctx, st, st.count || 3, () => ask(q, ctx, b.q)); },
  };
  return q;
}

// ---------- 7. おはなしを つくろう（じゆう） ----------
function makeExplore({ stage, promptText, speakBtn, feedback }, done) {
  promptText.innerHTML = `お話{はなし}を 作{つく}ろう！<span class="hint">絵{え}を 3枚{~まい} 選{~えら}んで 並{~なら}べたら、▶で 読{よ}むよ</span>`;
  const intro = "好{~す}きな 絵{え}を 3枚{~まい} 選{~えら}んで、自分{じぶん}の お話{はなし}を 作{つく}ろう";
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
    const b = el("button", { class: "panel show pickable" }, sc.art + capHTML(sc.cap));
    // おなじ えは 1かい だけ（えらんだ えは しるしを つけて おせなく する）
    b.addEventListener("click", () => { if (chosen.length >= 3 || chosen.includes(sc)) return; sound.tap(); chosen.push(sc); draw(); });
    b.dataset.say = sc.say;
    palette.appendChild(b);
  });
  const read = el("button", { class: "ctl run" }, "▶ 読{よ}む");
  const clear = el("button", { class: "ctl" }, "やり直{なお}す");
  read.addEventListener("click", () => {
    if (chosen.length < 3) { speak("絵{え}を 3枚{~まい} 選{~えら}んでね"); return; }
    sound.tap();
    const text = ["昔{~むかし} 昔{~むかし}。", ...chosen.map((c) => c.say), "おしまい。"].join(" ");
    made++;
    feedback.className = "feedback good";
    feedback.textContent = made >= 2 ? "お話{はなし}を 2つ 作{つく}れたね！" : "すてきな お話{はなし}！ もう 1つ 作{つく}って みよう";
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
runGame("story", {
  "1": { questionCount: 5, makeQuestions: () => order5().map(whatQ) },
  "2": { questionCount: 5, makeQuestions: () => orderable().map(orderQ) },
  "3": { questionCount: 5, makeQuestions: () => order5().map(whyQ) },
  "4": { questionCount: 5, makeQuestions: () => nextable().map(nextQ) },
  // うつした・なかみが ちがう・たべちゃった・みた ひとは しってる の 4つの かたちを 1つずつ
  "6": { questionCount: 4, makeQuestions: () => beliefSet().map(beliefQ) },
  "7": { explore: makeExplore, exploreDone: "お話{はなし}を 2つ 作{つく}れたね！" },
});
