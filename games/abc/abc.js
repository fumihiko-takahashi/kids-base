import { runGame } from "../../js/core/game.js";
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
      ? `<span class="big">${a.letter} ${a.letter.toLowerCase()}</span> <span style="font-size:44px">${a.emoji}</span>
         <span class="hint">${a.word}（${a.imi}）</span>`
      : `もじを さわってみよう！<span class="hint">ぜんぶ さわったら くりあ</span>`;
  };
  const sayCard = (a) => speak([say(a), { text: a.word, lang: "en-US", fallback: "" }, { text: a.imi }]);
  showCard(null);
  speakBtn.onclick = () => (current ? sayCard(current) : speak("もじを さわってみよう"));
  speak("もじを さわってみよう！");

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
      feedback.textContent = left ? `あと ${left}こ` : "ぜんぶ さわれたね！";
      feedback.className = "feedback" + (left ? "" : " good");
      if (!left) setTimeout(done, 1800);
    });
    grid.appendChild(b);
  });
  stage.appendChild(grid);
  feedback.textContent = `あと ${ALPHABET.length}こ`;
}

runGame({
  id: "abc",
  levels: [
    {
      id: "1", name: "もじを みてみよう", desc: "さわると よんでくれるよ",
      explore,
    },
    {
      id: "2", name: "どれかな？", desc: "きこえた もじを えらぼう",
      questionCount: 5,
      makeQuestions: (n) => deck(n).map((a) => ({
        speech: [say(a), { text: "は どれかな？" }],
        prompt: `<span class="big">？</span> <span class="hint">🔊を おすと もういちど きけるよ</span>`,
        choices: withOthers(a).map((x) => ({ value: x.letter, label: x.letter })),
        answer: a.letter,
      })),
    },
    {
      id: "3", name: "おおきい もじ ちいさい もじ", desc: "おなじ もじの ちいさい もじは どれ？",
      questionCount: 5,
      makeQuestions: (n) => deck(n).map((a) => ({
        speech: [say(a), { text: "の ちいさい もじは どれかな？" }],
        prompt: `<span class="big">${a.letter}</span> <span class="hint">ちいさい もじは どれかな？</span>`,
        choices: withOthers(a).map((x) => ({ value: x.letter, label: x.letter.toLowerCase() })),
        answer: a.letter,
      })),
    },
    {
      id: "4", name: "つぎは なにかな？", desc: "ABCの じゅんばん",
      questionCount: 5,
      makeQuestions: (n) => shuffle(ALPHABET.slice(0, 24).map((_, i) => i)).slice(0, n).map((start) => {
        const seq = ALPHABET.slice(start, start + 3);
        const hole = Math.floor(Math.random() * 3);
        const ans = seq[hole];
        const shown = seq.map((x, i) => (i === hole ? "？" : x.letter)).join(" ");
        return {
          speech: [...seq.map((x, i) => (i === hole ? { text: "なにかな" } : say(x)))],
          prompt: `<span class="big">${shown}</span> <span class="hint">？に はいる もじは どれ？</span>`,
          choices: withOthers(ans, 3, seq).map((x) => ({ value: x.letter, label: x.letter })),
          answer: ans.letter,
        };
      }),
    },
  ],
});
