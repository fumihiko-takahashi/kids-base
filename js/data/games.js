// ゲームとレベルの一覧（ここが唯一の定義元）。
// トップ画面・きろく画面・各ゲームはすべてここを読む。
//
// ⚠️ 記録を引き継ぐためのルール（記録は id にひもづいて保存される）
//   1. ゲームの id（"abc" など）は一度公開したら変えない。
//   2. レベルの id は一度公開したら変えない・使い回さない。
//      新しいレベルは並び順のどこに入れてもよいが、id は新しい番号にする
//      （例：1,2,3,4 の間に入れるなら id: "5"）。画面に出る番号は並び順で決まる。
//   3. レベルを削除しても記録は残る（画面には出ない）。同じ id は二度と使わない。
//   4. ゲームを削除しても、あつめた星・しーるは減らない。

export const GAMES = [
  {
    id: "abc",
    name: "ABC",
    sub: "えーびーしー",
    emoji: "🔤",
    color: "#ff9f43",
    path: "games/abc/index.html",
    levels: [
      { id: "1", name: "もじを みてみよう", desc: "さわると よんでくれるよ" },
      { id: "2", name: "どれかな？", desc: "きこえた もじを えらぼう" },
      { id: "3", name: "おおきい もじ ちいさい もじ", desc: "おなじ もじの ちいさい もじは どれ？" },
      { id: "4", name: "つぎは なにかな？", desc: "ABCの じゅんばん" },
    ],
  },
  {
    id: "counting",
    name: "かぞえよう",
    sub: "くるまは なんだい？",
    emoji: "🚗",
    color: "#ff6b6b",
    path: "games/counting/index.html",
    levels: [
      { id: "1", name: "いくつ あるかな？", desc: "くるまを かぞえよう（5まで）" },
      { id: "2", name: "10まで かぞえよう", desc: "たくさんの くるま" },
      { id: "3", name: "いろで かぞえよう", desc: "あかい くるまは なんだい？" },
      { id: "4", name: "はしる くるま", desc: "とおった くるまを かぞえよう" },
      { id: "6", name: "はやい くるま", desc: "くるまが はやく はしるよ" },
      { id: "7", name: "にしゃせんの みち", desc: "ひだりからも みぎからも くるよ" },
      { id: "5", name: "はやい にしゃせん", desc: "はやい くるまが りょうほうから くるよ" },
    ],
  },
  {
    id: "cubes",
    name: "きゅーぶ",
    sub: "いくつ つんで あるかな？",
    emoji: "🧊",
    color: "#8b7cf6",
    path: "games/cubes/index.html",
    levels: [
      { id: "1", name: "きゅーぶを かぞえよう", desc: "まわして みてね" },
      { id: "2", name: "うしろも みてね", desc: "うしろや したにも あるよ" },
      { id: "3", name: "かくれた きゅーぶ", desc: "みえない きゅーぶを そうぞう しよう" },
      { id: "4", name: "たかい やま", desc: "たくさん つんだ きゅーぶ" },
      { id: "5", name: "おおきな やま", desc: "かくれた きゅーぶが いっぱい" },
    ],
  },
  {
    id: "addition",
    name: "たしざん",
    sub: "あわせて いくつ？",
    emoji: "➕",
    color: "#4dabf7",
    path: "games/addition/index.html",
    levels: [
      { id: "1", name: "くだもので たしざん", desc: "こたえが 5まで" },
      { id: "2", name: "10までの たしざん", desc: "えを みて かぞえよう" },
      { id: "3", name: "すうじで たしざん", desc: "えが なくても できるかな？" },
      { id: "4", name: "くりあがり", desc: "こたえが 10より おおきい" },
      { id: "6", name: "20までの たしざん", desc: "すうじだけで こたえが 20まで" },
      { id: "5", name: "みっつの たしざん", desc: "みっつの かずで こたえが 20まで" },
    ],
  },
  {
    id: "prefectures",
    name: "にほんちず",
    sub: "とどうふけん",
    emoji: "🗾",
    color: "#3fb67f",
    path: "games/prefectures/index.html",
    levels: [
      { id: "1", name: "ちずを みてみよう", desc: "さわると おしえてくれるよ" },
      { id: "5", name: "ものしり ずかん", desc: "たてもの・ぶんか・しぜん・たべもの" },
      { id: "2", name: "どこかな？", desc: "ちずを さわって こたえよう" },
      { id: "3", name: "これは どこ？", desc: "いろの ついた ところの なまえ" },
      { id: "4", name: "めいぶつ くいず", desc: "なにが ゆうめいかな？" },
      { id: "6", name: "ものしり くいず", desc: "たてもの・ぶんか・しぜん・たべもの くいず" },
    ],
  },
  {
    id: "clock",
    name: "とけい",
    sub: "いま なんじ？",
    emoji: "🕐",
    color: "#f59f00",
    path: "games/clock/index.html",
    levels: [
      { id: "1", name: "なんじ かな？", desc: "ちょうどの じかん" },
      { id: "2", name: "なんじはん かな？", desc: "「はん」も あるよ" },
      { id: "3", name: "とけいを えらぼう", desc: "いわれた じかんの とけいは どれ？" },
      { id: "4", name: "はりを うごかそう", desc: "とけいを あわせてね" },
    ],
  },
  {
    id: "world",
    name: "せかいちず",
    sub: "ゆうめいな くに",
    emoji: "🌏",
    color: "#1c9fc4",
    path: "games/world/index.html",
    levels: [
      { id: "1", name: "ちずを みてみよう", desc: "さわると おしえてくれるよ" },
      { id: "6", name: "ものしり ずかん", desc: "たてもの・ぶんか・しぜん・たべもの" },
      { id: "2", name: "どこかな？", desc: "ちずを さわって こたえよう" },
      { id: "3", name: "これは どこ？", desc: "いろの ついた くにの なまえ" },
      { id: "4", name: "ゆうめいな もの くいず", desc: "なにが ゆうめいかな？" },
      { id: "7", name: "ものしり くいず", desc: "たてもの・ぶんか・しぜん・たべもの くいず" },
      { id: "5", name: "こっき くいず", desc: "はたを みて くにを あてよう" },
    ],
  },
  {
    id: "robot",
    name: "ろぼっと",
    sub: "めいれいを ならべて うごかそう",
    emoji: "🤖",
    color: "#5c7cfa",
    path: "games/robot/index.html",
    levels: [
      { id: "1", name: "うごかしてみよう", desc: "3×3の ちいさな ばん" },
      { id: "2", name: "まがって すすもう", desc: "4×4の ばん" },
      { id: "3", name: "かべを よけよう", desc: "かべの むこうへ いけるかな？" },
      { id: "4", name: "ほしを ひろおう", desc: "「ひろう」めいれいが ふえるよ" },
      { id: "5", name: "ろぼっと めいじん", desc: "5×5・かべ・ほし 2こ" },
    ],
  },
];

/** トップ画面に「じゅんびちゅう」として出すもの（記録はない） */
export const COMING_SOON = [];

export function getGame(id) {
  const g = GAMES.find((x) => x.id === id);
  if (!g) throw new Error(`games.js に "${id}" がありません`);
  return g;
}
