// クイズ（ものしり）：たくさんの 問題から 5問 ランダムに 出す。問題は js/data/quiz.js。
// - 問題は 読み上げる。答えは 絵と 名前か、文字。1つずつ 光らせて 読み上げる
//   （名前を 言うと 答えが わかって しまう 問題 H( ) だけは 絵だけで 出して、正解の あとに 名前を 見せる）
// - 正解の あと、ひとこと（なぜ そうなのか）を 読み上げて 出す
import { runGame } from "../../js/core/game.js";
import { drawN, mixChoices, nameOf, showSay } from "../../js/core/quizkit.js";
import { QUIZ_EASY, QUIZ_USE, QUIZ_LIVING, QUIZ_SEASON, QUIZ_ORIGIN, QUIZ_MOST, QUIZ_WHY, QUIZ_JAPAN, QUIZ_WORLD, QUIZ_CARS, QUIZ_BUGS, QUIZ_SPACE, QUIZ_DINO, QUIZ_CARS_PRO } from "../../js/data/quiz.js";

function toQuestion(d) {
  const { answer, all, cls } = mixChoices(d.a, d.x, d.hide);
  const say = d.say || (nameOf(d.a) ? `${nameOf(d.a)} だね` : "");
  return {
    speech: d.q,
    prompt: d.q,
    choiceClass: cls,
    choices: all.map((c) => ({ value: c.value, label: c.label })),
    answer: answer.value,
    readChoices: d.hide ? undefined : all.map((c) => c.read),
    correctSpeech: say,
    onCorrect() { showSay(say); },
  };
}

const level = (key, pool) => ({ questionCount: 5, makeQuestions: (n) => drawN(`quiz:${key}`, pool, n).map(toQuestion) });

runGame("quiz", {
  "1": level("1", QUIZ_EASY),
  "2": level("2", QUIZ_USE),
  "3": level("3", QUIZ_LIVING),
  "4": level("4", QUIZ_SEASON),
  "5": level("5", QUIZ_ORIGIN),
  "6": level("6", QUIZ_MOST),
  "7": level("7", QUIZ_WHY),
  "8": level("8", QUIZ_JAPAN),
  "9": level("9", QUIZ_WORLD),
  "10": level("10", QUIZ_CARS),
  "11": level("11", QUIZ_BUGS),
  "12": level("12", QUIZ_SPACE),
  "13": level("13", QUIZ_DINO),
  "14": level("14", QUIZ_CARS_PRO),
});
