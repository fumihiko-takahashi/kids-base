import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { shuffle, el, pickApart, similarItem } from "../../js/core/util.js";
import { PREFECTURES, REGIONS } from "../../js/data/prefectures.js";
import { createMap, zoomFor, prefsIn, regionName } from "./map.js";
import { makeZukan, makeFactQuiz } from "../../js/core/facts.js";
import { PREFECTURE_FACTS } from "../../js/data/prefecture-facts.js";

const byCode = Object.fromEntries(PREFECTURES.map((p) => [p.code, p]));

/** せいかいの あとに みせる めいぶつの せつめい */
const note = (p) => `<span class="note-emoji">${iconHTML(p.emoji)}</span><span>${p.kana}の 名物{めいぶつ}は「${p.meibutsu}」<br>${p.setsumei}</span>`;
const EXPLORE_GOAL = 10;

// 1. ちずを みてみよう：さわると なまえと めいぶつを おしえてくれる
function explore({ stage, promptText, speakBtn, feedback }, done) {
  const touched = new Set();
  let current = null;
  const sayPref = (p) => speak(`${p.kana}。 ${p.meibutsu}が 有名{ゆうめい}だよ。 ${p.setsumei}`);
  const map = mapWithTabs(stage, (code) => {
      const p = byCode[code];
      sound.tap();
      if (current) map.unmark(current.code, "target");
      current = p;
      map.mark(code, "target");
      map.mark(code, "seen");
      touched.add(code);
      promptText.innerHTML = `<span class="pin-emoji">${iconHTML(p.emoji)}</span> ${p.kana}<span class="hint"><b>${p.meibutsu}</b>：${p.setsumei}</span>`;
      sayPref(p);
      const left = EXPLORE_GOAL - touched.size;
      if (left > 0) { feedback.textContent = `あと ${left}個{こ} さわってみよう`; feedback.className = "feedback"; }
      else { feedback.textContent = `${touched.size}個{こ} さわったよ！`; feedback.className = "feedback good"; }
      if (left === 0) setTimeout(done, 2600);
  });

  promptText.innerHTML = `地図{ちず}を さわってみよう！<span class="hint">上{うえ}の ボタンで 地方{ちほう}を 大{おお}きく できるよ</span>`;
  speakBtn.onclick = () => (current ? sayPref(current) : speak("地図{ちず}を 触{~さわ}ってみよう"));
  feedback.textContent = `あと ${EXPLORE_GOAL}個{こ} さわってみよう`;
  speak("地図{ちず}を 触{~さわ}ってみよう！");
}

/** ちほうの たぶ つきの ちず（「ちずを みてみよう」と「ものしり ずかん」で つかう） */
function mapWithTabs(stage, onTap) {
  const tabs = el("div", { class: "region-tabs" });
  const box = el("div", { class: "map-box tall" });
  stage.append(tabs, box);
  const map = createMap(box, { onTap });
  const tabDefs = [{ id: null, name: "全国{ぜんこく}" }, ...REGIONS];
  tabDefs.forEach((r) => {
    const b = el("button", { class: "region-tab" + (r.id ? "" : " on") }, r.name);
    if (r.id) b.style.setProperty("--c", r.color);
    b.addEventListener("click", () => {
      sound.tap();
      tabs.querySelectorAll(".region-tab").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      map.show(r.id ? zoomFor(r.id).slice(0, 1) : null);
      speak(r.id ? `${r.name} 地方{ちほう}` : "日本{=にほん} 全国{ぜんこく}");
    });
    tabs.appendChild(b);
  });
  return map;
}

/** ちほうを かくだいした ちずを stage に だす */
function regionMap(stage, regions, onTap) {
  const label = el("div", { class: "region-label" }, `${regions.map(regionName).join("・")} 地方{ちほう}`);
  // ちずを さわって こたえる もんだい（せんたくしが ない）は ちずを おおきく
  const box = el("div", { class: "map-box" + (onTap ? " tall" : "") });
  stage.append(label, box);
  const map = createMap(box, { onTap });
  map.show(regions);
  return map;
}

// 2. どこかな？：ちずを さわって こたえる
function whereQuestions(n) {
  return shuffle(PREFECTURES).slice(0, n).map((p) => {
    let map;
    return {
      speech: `${p.kana}は どこかな？`,
      prompt: `${p.kana}は どこ？<span class="hint">地図{ちず}を さわってね</span>`,
      choices: [],
      answer: p.code,
      wrongSpeech: (code) => `そこは ${byCode[code].kana}。`,
      hint: () => map.mark(p.code, "hint"),
      correctNote: note(p),
      correctSpeech: `${p.meibutsu}が 有名{ゆうめい}だよ。 ${p.setsumei}`,
      render(stage, ctx) {
        map = regionMap(stage, zoomFor(p.region), (code) => {
          if (ctx.answer(code)) { map.unmark(p.code, "hint"); map.mark(code, "right"); }
          else map.flashWrong(code);
        });
      },
    };
  });
}

/** 正解と、おなじ ちほうから ちがう けんを えらぶ（たりなければ となりから） */
function others(p, count) {
  const near = shuffle(prefsIn(zoomFor(p.region)).filter((x) => x !== p));
  const far = shuffle(PREFECTURES.filter((x) => x !== p && !near.includes(x)));
  return [...near, ...far].slice(0, count);
}

// 3. これは どこ？：いろの ついた けんの なまえを えらぶ
function nameQuestions(n) {
  return shuffle(PREFECTURES).slice(0, n).map((p) => {
    const opts = shuffle([p, ...others(p, 2)]);
    return {
    speech: "色{いろ}が 付{~つ}いている ところは どこかな？",
    prompt: `色{いろ}が ついている ところは どこ？`,
    choiceClass: "list",
    choices: opts.map((x) => ({ value: x.code, label: x.kana })),
    readChoices: opts.map((x) => x.kana), // もじが よめなくても えらべる ように よみあげる
    answer: p.code,
    correctSpeech: `${p.kana}！ ${p.meibutsu}が 有名{ゆうめい}だよ。 ${p.setsumei}`,
    correctNote: note(p),
    wrongSpeech: (code) => `${byCode[code].kana}じゃ ないよ。`,
    render(stage) {
      const map = regionMap(stage, zoomFor(p.region));
      map.mark(p.code, "target");
    },
  };
  });
}

// 4. めいぶつ くいず：その けんで ゆうめいな ものを えらぶ
function meibutsuQuestions(n) {
  return shuffle(PREFECTURES).slice(0, n).map((p) => {
    // おなじ え・なまえが かさなる めいぶつ（みかん と みかんジュース）は いっしょに ださない
    const item = (x) => ({ icon: x.emoji, name: x.meibutsu });
    const wrong = pickApart(PREFECTURES.filter((x) => x !== p), 2, (a, b) => similarItem(item(a), item(b)), [p]);
    return {
      speech: `${p.kana}で 有名{ゆうめい}な ものは どれかな？`,
      prompt: `${p.kana}で 有名{ゆうめい}な ものは どれ？`,
      choiceClass: "pictures",
      choices: shuffle([p, ...wrong]).map((x) => ({ value: x.code, label: `<span class="emoji-choice">${iconHTML(x.emoji)}</span><span class="choice-name">${x.meibutsu}</span>` })),
      answer: p.code,
      correctSpeech: `${p.meibutsu}！ ${p.setsumei}`,
      correctNote: note(p),
      wrongSpeech: (code) => `${byCode[code].meibutsu}は ${byCode[code].kana}。`,
      render(stage) {
        const map = regionMap(stage, zoomFor(p.region));
        map.mark(p.code, "target");
      },
    };
  });
}

// 5・6. ものしり ずかん・くいず（たてもの・ぶんか・しぜん・たべもの）
const factsOf = (code) => PREFECTURE_FACTS[code];
const zukan = makeZukan({ goal: 8, byCode, factsOf, setupMap: mapWithTabs, placeWord: "県{けん}" });
const factQuiz = makeFactQuiz({
  places: PREFECTURES,
  factsOf,
  renderMap(stage, p) { regionMap(stage, zoomFor(p.region)).mark(p.code, "target"); },
});

runGame("prefectures", {
  // ⚠️ ならびは js/data/games.js（1 → 5 → 2 → 3 → 4 → 6）
  "1": { explore },
  "5": { explore: zukan },
  "6": { questionCount: 5, makeQuestions: factQuiz },
  "2": { questionCount: 5, makeQuestions: whereQuestions },
  "3": { questionCount: 5, makeQuestions: nameQuestions },
  "4": { questionCount: 5, makeQuestions: meibutsuQuestions },
});
