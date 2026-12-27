import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
const ic = (name) => iconHTML(`svg:${name}`); // オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがう）
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { shuffle, el, pickApart, similarItem, capHTML } from "../../js/core/util.js";
import { createSvgMap } from "../../js/core/svgmap.js";
import { COUNTRIES, CONTINENTS } from "../../js/data/countries.js";
import { VIEWBOX, PATHS, BACKDROP } from "../../js/data/world-map.js";
import { makeZukan, makeFactQuiz } from "../../js/core/facts.js";
import { COUNTRY_FACTS } from "../../js/data/country-facts.js";

const byCode = Object.fromEntries(COUNTRIES.map((c) => [c.code, c]));
const colorOf = Object.fromEntries(CONTINENTS.map((r) => [r.id, r.color]));
const continentName = (id) => CONTINENTS.find((r) => r.id === id).name;
const EXPLORE_GOAL = 8;

function createWorldMap(box, onTap) {
  return createSvgMap(box, {
    viewBox: VIEWBOX,
    paths: PATHS,
    backdrop: BACKDROP,
    groupOf: (code) => byCode[code].continent,
    colorOf: (code) => colorOf[byCode[code].continent],
    noFit: ["RUS"], // ろしあは おおきすぎるので、よーろっぱを かくだい する ときは はんいに いれない
    onTap,
    label: "せかいちず",
  });
}

/** その くにの もんだいで かくだい する ところ */
function zoom(map, c) {
  if (c.code === "RUS") map.show(["europe", "asia"], { fit: ["RUS", "GBR", "JPN"] });
  else map.show([c.continent]);
}
const zoomLabel = (c) => (c.code === "RUS" ? "ヨーロッパ・アジア" : continentName(c.continent));

/** せいかいの あとに みせる せつめい */
const note = (c) => `<span class="note-emoji">${iconHTML(c.flag)} ${iconHTML(c.emoji)}</span><span>${c.kana}で 有名{ゆうめい}なのは「${c.meibutsu}」<br>${c.setsumei}</span>`;

// 1. ちずを みてみよう
function explore({ stage, promptText, speakBtn, feedback }, done) {
  const touched = new Set();
  let current = null;
  const sayCountry = (c) => speak(`${c.kana}。 ${c.meibutsu}が 有名{ゆうめい}だよ。 ${c.setsumei}`);
  const map = mapWithTabs(stage, (code) => {
    const c = byCode[code];
    sound.tap();
    if (current) map.unmark(current.code, "target");
    current = c;
    map.mark(code, "target");
    map.mark(code, "seen");
    touched.add(code);
    promptText.innerHTML = `<span class="pin-emoji">${iconHTML(c.flag)}</span> ${c.kana}<span class="hint">${iconHTML(c.emoji)} <b>${c.meibutsu}</b>：${c.setsumei}</span>`;
    sayCountry(c);
    const left = EXPLORE_GOAL - touched.size;
    if (left > 0) { feedback.textContent = `あと ${left}か国{こく} さわってみよう`; feedback.className = "feedback"; }
    else { feedback.textContent = `${touched.size}か国{こく} さわったよ！`; feedback.className = "feedback good"; }
    if (left === 0) setTimeout(done, 2600);
  });

  promptText.innerHTML = `色{いろ}の ついた 国{くに}を さわってみよう！<span class="hint">上{うえ}の ボタンで 大{おお}きく できるよ</span>`;
  speakBtn.onclick = () => (current ? sayCountry(current) : speak("色{いろ}の 付{~つ}いた 国{くに}を 触{~さわ}ってみよう"));
  feedback.textContent = `あと ${EXPLORE_GOAL}か国{こく} さわってみよう`;
  speak("色{いろ}の 付{~つ}いた 国{くに}を 触{~さわ}ってみよう！");
}

/** たいりくの たぶ つきの ちず（「ちずを みてみよう」と「ものしり ずかん」で つかう） */
function mapWithTabs(stage, onTap) {
  const tabs = el("div", { class: "region-tabs" });
  const box = el("div", { class: "map-box tall" });
  stage.append(tabs, box);
  const map = createWorldMap(box, onTap);
  [{ id: null, name: "世界{せかい}" }, ...CONTINENTS].forEach((r) => {
    const b = el("button", { class: "region-tab" + (r.id ? "" : " on") }, r.name);
    if (r.id) b.style.setProperty("--c", r.color);
    b.addEventListener("click", () => {
      sound.tap();
      tabs.querySelectorAll(".region-tab").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      map.show(r.id ? [r.id] : null);
      speak(r.id ? r.name : "世界{せかい}の 地図{ちず}");
    });
    tabs.appendChild(b);
  });
  return map;
}

/** その くにの まわりを かくだいした ちず */
function zoomedMap(stage, c, onTap) {
  const label = el("div", { class: "region-label" }, zoomLabel(c));
  const box = el("div", { class: "map-box" + (onTap ? " tall" : "") });
  stage.append(label, box);
  const map = createWorldMap(box, onTap);
  zoom(map, c);
  return map;
}

// 2. どこかな？：ちずを さわって こたえる
function whereQuestions(n) {
  return shuffle(COUNTRIES).slice(0, n).map((c) => {
    let map;
    return {
      speech: `${c.kana}は どこかな？`,
      prompt: `${iconHTML(c.flag)} ${c.kana}は どこ？<span class="hint">地図{ちず}を さわってね</span>`,
      choices: [],
      answer: c.code,
      wrongSpeech: (code) => `そこは ${byCode[code].kana}。`,
      hint: () => map.mark(c.code, "hint"),
      correctNote: note(c),
      correctSpeech: `${c.meibutsu}が 有名{ゆうめい}だよ。 ${c.setsumei}`,
      render(stage, ctx) {
        map = zoomedMap(stage, c, (code) => {
          if (ctx.answer(code)) { map.unmark(c.code, "hint"); map.mark(code, "right"); }
          else map.flashWrong(code);
        });
      },
    };
  });
}

/** おなじ たいりくから ちがう くにを えらぶ（たりなければ ほかから） */
function others(c, count) {
  const near = shuffle(COUNTRIES.filter((x) => x !== c && x.continent === c.continent));
  const far = shuffle(COUNTRIES.filter((x) => x !== c && x.continent !== c.continent));
  return [...near, ...far].slice(0, count);
}

// 3. これは どこ？
function nameQuestions(n) {
  return shuffle(COUNTRIES).slice(0, n).map((c) => {
    const opts = shuffle([c, ...others(c, 2)]);
    return {
    speech: "色{いろ}が 付{~つ}いている 国{くに}は どこかな？",
    prompt: `色{いろ}が ついている 国{くに}は どこ？`,
    choiceClass: "list",
    choices: opts.map((x) => ({ value: x.code, label: x.kana })),
    readChoices: opts.map((x) => x.kana),
    answer: c.code,
    correctSpeech: `${c.kana}！ ${c.meibutsu}が 有名{ゆうめい}だよ。 ${c.setsumei}`,
    correctNote: note(c),
    wrongSpeech: (code) => `${byCode[code].kana}じゃ ないよ。`,
    render(stage) {
      const map = zoomedMap(stage, c);
      map.mark(c.code, "target");
    },
  };
  });
}

// 4. ゆうめいな もの くいず
function meibutsuQuestions(n) {
  return shuffle(COUNTRIES).slice(0, n).map((c) => {
    const item = (x) => ({ icon: x.emoji, name: x.meibutsu });
    const wrong = pickApart(COUNTRIES.filter((x) => x !== c), 2, (a, b) => similarItem(item(a), item(b)), [c]);
    return {
      speech: `${c.kana}で 有名{ゆうめい}な ものは どれかな？`,
      prompt: `${iconHTML(c.flag)} ${c.kana}で 有名{ゆうめい}な ものは どれ？`,
      choiceClass: "pictures",
      choices: shuffle([c, ...wrong]).map((x) => ({ value: x.code, label: `<span class="emoji-choice">${iconHTML(x.emoji)}</span><span class="choice-name">${x.meibutsu}</span>` })),
      answer: c.code,
      correctSpeech: `${c.meibutsu}！ ${c.setsumei}`,
      correctNote: note(c),
      wrongSpeech: (code) => `${byCode[code].meibutsu}は ${byCode[code].kana}。`,
      render(stage) {
        const map = zoomedMap(stage, c);
        map.mark(c.code, "target");
      },
    };
  });
}

// 5. こっき くいず：くにの なまえを きいて はたを えらぶ（もじが よめなくても あそべる ように）
function flagQuestions(n) {
  return shuffle(COUNTRIES).slice(0, n).map((c) => ({
    speech: `${c.kana}の 旗{はた}は どれかな？`,
    prompt: `${c.kana}の 旗{はた}は どれ？`,
    choiceClass: "flags",
    choices: shuffle([c, ...shuffle(COUNTRIES.filter((x) => x !== c)).slice(0, 2)]).map((x) => ({ value: x.code, label: `<span class="flag-choice">${iconHTML(x.flag)}</span>${capHTML(x.kana, true)}` })), // 国の 名前を 出すと 答えが わかるので、正解の あとに 見せる
    answer: c.code,
    correctSpeech: `${c.kana}の 旗{はた}だよ！`,
    correctNote: note(c),
    wrongSpeech: (code) => `${byCode[code].kana}の 旗{はた}じゃ ないよ。`,
    render(stage) {
      stage.appendChild(el("div", { class: "flag-ask" }, `${ic("speaker")} ${c.kana}`));
    },
  }));
}

// 6・7. ものしり ずかん・くいず（たてもの・ぶんか・しぜん・たべもの）
const factsOf = (code) => COUNTRY_FACTS[code];
const flag = (c) => iconHTML(c.flag);
const zukan = makeZukan({ goal: 6, byCode, factsOf, badge: flag, setupMap: mapWithTabs, placeWord: "か国{こく}" });
const factQuiz = makeFactQuiz({
  places: COUNTRIES,
  factsOf,
  badge: flag,
  renderMap(stage, c) { zoomedMap(stage, c).mark(c.code, "target"); },
});

runGame("world", {
  // ⚠️ ならびは js/data/games.js（1 → 6 → 2 → 3 → 4 → 7 → 5）
  "1": { explore },
  "6": { explore: zukan },
  "7": { questionCount: 5, makeQuestions: factQuiz },
  "2": { questionCount: 5, makeQuestions: whereQuestions },
  "3": { questionCount: 5, makeQuestions: nameQuestions },
  "4": { questionCount: 5, makeQuestions: meibutsuQuestions },
  "5": { questionCount: 5, makeQuestions: flagQuestions },
});
