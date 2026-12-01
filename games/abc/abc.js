import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
const ic = (name) => iconHTML(`svg:${name}`); // オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがう）
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { shuffle, el } from "../../js/core/util.js";
import { ALPHABET } from "../../js/data/alphabet.js";

const say = (a) => ({ text: a.letter, lang: "en-US", fallback: a.yomi });

/** 正解 a と、ちがう文字 n-1 こ */
function withOthers(a, n = 3, exclude = []) {
  return shuffle([a, ...shuffle(ALPHABET.filter((x) => x !== a && !exclude.includes(x))).slice(0, n - 1)]);
}

/** 重ならないように count 文字えらぶ */
const deck = (count, pool = ALPHABET) => shuffle(pool).slice(0, count);

// 1. みてみよう：ぜんぶの もじを さわったら くりあ
function explore({ stage, promptText, speakBtn, feedback }, done) {
  const touched = new Set();
  let current = null;
  const showCard = (a) => {
    promptText.innerHTML = a
      ? `<span class="big">${a.letter} ${a.letter.toLowerCase()}</span> <span style="font-size:44px">${iconHTML(a.emoji)}</span>
         <span class="hint">${a.word}（${a.imi}）</span>`
      : `文字{もじ}を さわってみよう！<span class="hint">全部{ぜんぶ} さわったら クリア</span>`;
  };
  const sayCard = (a) => speak([say(a), { text: a.word, lang: "en-US", fallback: "" }, { text: a.imi }]);
  showCard(null);
  speakBtn.onclick = () => (current ? sayCard(current) : speak("文字{もじ}を 触{~さわ}ってみよう"));
  speak("文字{もじ}を 触{~さわ}ってみよう！");

  const grid = el("div", { class: "abc-grid" });
  ALPHABET.forEach((a) => {
    const b = el("button", { class: "abc-tile" }, a.letter);
    b.addEventListener("click", () => {
      sound.tap();
      current = a;
      touched.add(a.letter);
      b.classList.add("seen");
      showCard(a);
      sayCard(a);
      const left = ALPHABET.length - touched.size;
      feedback.textContent = left ? `あと ${left}個{こ}` : "全部{ぜんぶ} さわれたね！";
      feedback.className = "feedback" + (left ? "" : " good");
      if (!left) setTimeout(done, 1800);
    });
    grid.appendChild(b);
  });
  stage.appendChild(grid);
  feedback.textContent = `あと ${ALPHABET.length}個{こ}`;
}

runGame("abc", {
  "1": {
    explore,
  },
  "2": {
    questionCount: 5,
    makeQuestions: (n) => deck(n).map((a) => ({
      speech: [say(a), { text: "は どれかな？" }],
      prompt: `<span class="big">？</span> <span class="hint">${ic("speaker")}を おすと もう一度{いちど} 聞{き}けるよ</span>`,
      choices: withOthers(a).map((x) => ({ value: x.letter, label: x.letter })),
      answer: a.letter,
    })),
  },
  "3": {
    questionCount: 5,
    makeQuestions: (n) => deck(n).map((a) => ({
      speech: [say(a), { text: "の 小{ちい}さい 文字{もじ}は どれかな？" }],
      prompt: `<span class="big">${a.letter}</span> <span class="hint">小{ちい}さい 文字{もじ}は どれかな？</span>`,
      choices: withOthers(a).map((x) => ({ value: x.letter, label: x.letter.toLowerCase() })),
      answer: a.letter,
    })),
  },
  "4": {
    questionCount: 5,
    makeQuestions: (n) => shuffle(ALPHABET.slice(0, 24).map((_, i) => i)).slice(0, n).map((start) => {
      const seq = ALPHABET.slice(start, start + 3);
      const hole = Math.floor(Math.random() * 3);
      const ans = seq[hole];
      const shown = seq.map((x, i) => (i === hole ? "？" : x.letter)).join(" ");
      return {
        speech: [...seq.map((x, i) => (i === hole ? { text: "何{=なに}かな" } : say(x)))],
        prompt: `<span class="big">${shown}</span> <span class="hint">？に 入{はい}る 文字{もじ}は どれ？</span>`,
        choices: withOthers(ans, 3, seq).map((x) => ({ value: x.letter, label: x.letter })),
        answer: ans.letter,
      };
    }),
  },
});
