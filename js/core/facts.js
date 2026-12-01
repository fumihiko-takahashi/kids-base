// ものしり（たてもの・ぶんか・しぜん・たべもの）の ずかん と くいず。にほんちず・せかいちず で つかう。
import { speak } from "./speech.js";
import { iconHTML } from "./icon.js";
import { sound } from "./sound.js";
import { shuffle, el, pickApart, similarItem } from "./util.js";
import { FACT_CATEGORIES } from "../data/facts-categories.js";

/**
 * place: { code, kana, ... }、factsOf(code) → [たてもの, ぶんか, しぜん, たべもの]
 * badge(place) → なまえの まえに だす もの（こっき など）
 */

/** ずかんの かーど（したから でてくる） */
function openSheet(stage, place, facts, badge) {
  stage.querySelector(".fact-sheet")?.remove();
  const sheet = el("div", { class: "fact-sheet", role: "dialog", "aria-label": `${place.kana}の ずかん` });
  sheet.innerHTML = `<div class="fact-head"><span class="fact-title">${badge(place)} ${place.kana}</span></div>`;
  const close = el("button", { class: "fact-close", "aria-label": "とじる" }, "✕");
  close.addEventListener("click", () => { sound.tap(); sheet.remove(); });
  sheet.querySelector(".fact-head").appendChild(close);
  FACT_CATEGORIES.forEach((cat, i) => {
    const f = facts[i];
    const row = el("button", { class: "fact-row" }, `
      <span class="fact-emoji sticker-art">${iconHTML(f.emoji)}</span>
      <span class="fact-body"><span class="fact-cat">${cat.name}</span><b>${f.name}</b><span class="fact-text">${f.setsumei}</span></span>`);
    row.addEventListener("click", () => { sound.tap(); speak(`${cat.name}。 ${f.name}。 ${f.setsumei}`); });
    sheet.appendChild(row);
  });
  stage.appendChild(sheet);
  return sheet;
}

/**
 * ずかん れべる（explore）を つくる。
 * setupMap(stage, onTap) → map … ちほう/たいりくの たぶ つきの ちずを つくる（げーむ ごと）
 */
export function makeZukan({ goal, byCode, factsOf, badge = () => "", setupMap, placeWord }) {
  return function zukan({ stage, promptText, speakBtn, feedback }, done) {
    const opened = new Set();
    let current = null;
    const show = (code) => {
      const p = byCode[code];
      sound.tap();
      if (current) map.unmark(current.code, "target");
      current = p;
      map.mark(code, "target");
      map.mark(code, "seen");
      opened.add(code);
      openSheet(stage, p, factsOf(code), badge);
      speak(`${p.kana}。 知{し}りたい ものを 触{~さわ}ってね`);
      const left = goal - opened.size;
      if (left > 0) { feedback.textContent = `あと ${left}${placeWord}`; feedback.className = "feedback"; }
      else { feedback.textContent = `${opened.size}${placeWord} 調{しら}べたよ！`; feedback.className = "feedback good"; }
      if (left === 0) setTimeout(done, 3500);
    };
    const map = setupMap(stage, show);
    promptText.innerHTML = `地図{ちず}を さわって 図鑑{ずかん}を 開{ひら}こう<span class="hint">建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの}が わかるよ</span>`;
    speakBtn.onclick = () => speak("地図{ちず}を 触{~さわ}って 図鑑{ずかん}を 開{ひら}こう");
    feedback.textContent = `あと ${goal}${placeWord}`;
    speak("地図{ちず}を 触{~さわ}って、図鑑{ずかん}を 開{ひら}こう！");
  };
}

/**
 * ものしり くいず：「◯◯の たべものは どれ？」
 * renderMap(stage, place) … その ばしょに いろを つけた ちずを だす
 */
export function makeFactQuiz({ places, factsOf, badge = () => "", renderMap }) {
  return function (n) {
    const cats = shuffle([0, 1, 2, 3]);
    return shuffle(places).slice(0, n).map((p, qi) => {
      const ci = cats[qi % 4];
      const cat = FACT_CATEGORIES[ci];
      const answer = factsOf(p.code)[ci];
      // おなじ え（おしろ・ぎゅうにく など）や なまえが かさなる ものは いっしょに ださない
      const it = (x) => ({ icon: factsOf(x.code)[ci].emoji, name: factsOf(x.code)[ci].name });
      const others = pickApart(places.filter((x) => x !== p), 2, (a, b) => similarItem(it(a), it(b)), [p]).map((x) => ({ place: x, fact: factsOf(x.code)[ci] }));
      const opts = shuffle([{ place: p, fact: answer }, ...others]);
      return {
        speech: `${p.kana}の ${cat.name}は どれかな？`,
        prompt: `${badge(p)} ${p.kana}の <span class="fact-cat-big">${cat.name}</span>は どれ？`,
        choiceClass: "pictures",
        choices: opts.map((o) => ({ value: o.place.code, label: `<span class="emoji-choice">${iconHTML(o.fact.emoji)}</span><span class="choice-name">${o.fact.name}</span>` })),
        answer: p.code,
        correctSpeech: `${answer.name}！ ${answer.setsumei}`,
        correctNote: `<span class="note-emoji">${iconHTML(answer.emoji)}</span><span>${p.kana}の ${cat.name}「${answer.name}」<br>${answer.setsumei}</span>`,
        wrongSpeech: (code) => {
          const o = opts.find((x) => x.place.code === code);
          return o ? `${o.fact.name}は ${o.place.kana}の ${cat.name}だよ。` : "";
        },
        render(stage) { renderMap(stage, p); },
      };
    });
  };
}
