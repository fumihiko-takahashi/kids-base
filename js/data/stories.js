// おはなしの データ。ばめんは 3つ（え と よみあげる ぶん）。
// what：なにが おきた？／why：どうして？（ばめん cause の あとに きく）
import { kid, animal, sun, umbrella, icecream, ball, basket, box, present, plant, can, tower, fish, cookie, jar, snowman, snowflakes, cake, fork, table, paper, crayons, balloon, pop, egg, nest, appleTree, apple, sandCastle, wave, bucket, scene, item } from "./story-art.js";
import { shuffle, pick } from "../core/util.js";

// えらぶ ための こもの（40×40 の なかに おさまる ように おく）
const I = {
  ball: item(ball(20, 20, "#fa5252", 10)),
  basket: item(basket(20, 20)),
  box: item(box(20, 18)),
  jar: item(jar(20, 18)),
  sun: item(sun(20, 20)),
  umbrella: item(umbrella(20, 18, true)),
  icecream: item(icecream(20, 16)),
  dropped: item(icecream(16, 22, true)),
  flower: item(plant(20, 36, 2)),
  can: item(can(16, 22)),
  cat: item(animal("cat", 20, 16)),
  present: item(present(20, 26)),
  fish: item(fish(20, 20)),
  snowman: item(snowman(20, 36)),
  cake: item(cake(22, 24, 4)),
  fork: item(fork(20, 20)),
  crayons: item(crayons(10, 12)),
  balloon: item(balloon(20, 14, { r: 9, string: 12 })),
  away: item(`<rect width="40" height="40" fill="#d0ebff" rx="6"/>${balloon(26, 10, { r: 4, string: 6 })}<path d="M8 34 Q14 30 20 34" stroke="#adb5bd" fill="none"/>`),
  bigBalloon: item(balloon(20, 16, { r: 12, string: 6 })),
  egg: item(egg(20, 22)),
  chick: item(egg(20, 22, 2)),
  apple: item(apple(20, 22, 9)),
  flowers: item(appleTree(20, 40, 0)),
  castle: item(sandCastle(20, 34)),
  // うみ と まるく まく おおきな なみ（ちいさい えでも なみと わかる ように）
  wave: item(`<rect x="0" y="28" width="40" height="12" fill="#74c0fc"/><path d="M3 30 C6 12 22 4 33 12 C35 14 35 18 32 19 C29 15 22 15 21 21 C20 25 24 28 28 28 L38 28 L38 34 L3 34 Z" fill="#339af0"/><path d="M12 15 C18 9 27 8 32 13" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M6 36 q3 -2 6 0 q3 2 6 0 M22 37 q3 -2 6 0 q3 2 6 0" fill="none" stroke="#fff" stroke-width="1.3"/>`),
};

// ⚠️ order：じゅんばんが 1つに きまる おはなし だけ true（もとに もどらない へんか：めが でる・とける・たべて へる・あける…）。
//    「はれ → あめ」の ように ぎゃくでも なりたつ おはなしは じゅんばんの もんだいに つかわない。
// ⚠️ next：はじめの 2まいから つづきが 1つに きまる おはなし だけ true。
export const STORIES = [
  {
    id: "seed", order: true, next: true,
    nextWrong: scene("sky", sun(18, 15) + plant(72, 66, 0) + kid(44, 42, { shirt: "#ff922b" }) + snowman(98, 66)), // めが きえて ゆきだるま？
    scenes: [
      { art: scene("sky", sun(18, 15) + plant(72, 66, 0) + kid(44, 42, { arm: "hold", shirt: "#ff922b" }) + can(60, 46)), say: "たねを うえて、みずを あげたよ。" },
      { art: scene("sky", sun(18, 15) + plant(72, 66, 1) + kid(44, 42, { mood: "surprised", shirt: "#ff922b" })), say: "まいにち みずを あげたら、めが でたよ。" },
      { art: scene("sky", sun(18, 15) + plant(72, 66, 2) + kid(44, 42, { mood: "happy", shirt: "#ff922b" })), say: "きれいな おはなが さいたよ！" },
    ],
    what: { q: "なにが さいた？", choices: ["flower", "ball", "icecream"], answer: "flower" },
    why: { at: 2, q: "どうして おはなが さいたの？", choices: ["can", "ball", "cat"], answer: "can", note: "まいにち みずを あげたからだね" },
    // きもち：かおは ふつうに して、できごと だけで かんがえる。ok は どれも せいかい（きもちは ひとつ とは かぎらない）
  },
  {
    id: "snowman", order: true, next: true,
    nextWrong: scene("snow", sun(104, 14) + cake(78, 64, 4) + kid(40, 40, { mood: "happy", shirt: "#e64980" })), // ゆきだるまが ケーキに？（ありえない）
    scenes: [
      { art: scene("snow", snowflakes() + kid(44, 40, { mood: "happy", shirt: "#e64980" })), say: "ゆきが たくさん つもったよ。" },
      { art: scene("snow", sun(104, 14) + snowman(78, 66) + kid(40, 40, { mood: "happy", shirt: "#e64980", arm: "up" })), say: "ゆきだるまを つくったよ。おひさまが でて きた。" },
      { art: scene("melt", sun(104, 14) + snowman(76, 70, true) + kid(40, 42, { mood: "sad", shirt: "#e64980" })), say: "あたたかく なって、ゆきだるまが とけちゃった。" },
    ],
    what: { q: "なにを つくった？", choices: ["snowman", "cake", "present"], answer: "snowman" },
    why: { at: 2, q: "どうして ゆきだるまが とけたの？", choices: ["sun", "cat", "cake"], answer: "sun", note: "おひさまで あたたかく なったからだね" },
  },
  {
    id: "icecream", order: true, next: true,
    nextWrong: scene("sky", sun(100, 14) + kid(50, 42, { mood: "happy", arm: "hold" }) + `<g transform="translate(66 40) scale(2.2) translate(-66 -40)">${icecream(66, 40)}</g>`),
    scenes: [
      { art: scene("sky", sun(100, 14) + kid(50, 42, { mood: "happy", arm: "hold" }) + icecream(66, 40)), say: "アイスを かって もらったよ。" },
      { art: scene("sky", sun(100, 14) + kid(46, 42, { mood: "surprised", arm: "up" }) + `<g transform="rotate(35 70 42)">${icecream(70, 42)}</g>`), say: "あっ！ つまずいて、アイスが とんで いった。" },
      { art: scene("sky", kid(50, 42, { mood: "sad" }) + icecream(68, 66, true)), say: "アイスが じめんに おちちゃった。" },
    ],
    what: { q: "なにを おとした？", choices: ["icecream", "ball", "fish"], answer: "icecream" },
    why: { at: 2, q: "どうして アイスが なくなったの？", choices: ["dropped", "sun", "present"], answer: "dropped", note: "アイスを おとしちゃったからだね" },
  },
  {
    id: "cake", order: true, next: true,
    nextWrong: scene("room", table(74, 60) + cake(74, 56, 4) + cake(74, 42, 4) + kid(36, 42, { mood: "happy", shirt: "#40c057" })),
    scenes: [
      { art: scene("room", table(74, 60) + cake(74, 56, 4) + kid(36, 42, { mood: "happy", shirt: "#40c057" })), say: "おおきな ケーキが あるよ。いただきます！" },
      { art: scene("room", table(74, 60) + cake(74, 56, 2) + kid(36, 42, { mood: "happy", shirt: "#40c057", arm: "hold" }) + fork(52, 46)), say: "もぐもぐ。はんぶん たべたよ。" },
      { art: scene("room", table(74, 60) + cake(74, 56, 0) + kid(36, 42, { mood: "happy", shirt: "#40c057" })), say: "ぜんぶ たべて、おなかが いっぱい。ごちそうさま。" },
    ],
    what: { q: "なにを たべた？", choices: ["cake", "fish", "ball"], answer: "cake" },
    why: { at: 2, q: "どうして おなかが いっぱい なの？", choices: ["cake", "umbrella", "ball"], answer: "cake", note: "おおきな ケーキを ぜんぶ たべたからだね" },
  },
  {
    id: "present", order: true, next: true,
    nextWrong: scene("room", kid(38, 42, { shirt: "#f06595" }) + animal("bear", 88, 46) + present(64, 62) + present(64, 44)),
    scenes: [
      { art: scene("room", kid(38, 42, { shirt: "#f06595" }) + animal("bear", 88, 46, { mood: "happy" }) + present(64, 62)), say: "くまさんが プレゼントを くれたよ。" },
      { art: scene("room", kid(38, 42, { mood: "surprised", shirt: "#f06595" }) + animal("bear", 90, 46, { mood: "happy" }) + present(64, 64, true) + ball(64, 48, "#fab005", 7)), say: "あけて みると…ボールが はいって いた！" },
      { art: scene("sky", present(18, 70, true) + kid(42, 42, { mood: "happy", shirt: "#f06595", arm: "up" }) + animal("bear", 92, 46, { mood: "happy" }) + ball(66, 26, "#fab005", 7)), say: "くまさんと いっしょに、もらった ボールで あそんだよ。" },
    ],
    what: { q: "なにが はいって いた？", choices: ["ball", "icecream", "fish"], answer: "ball" },
    why: { at: 2, q: "どうして ボールで あそべたの？", choices: ["present", "sun", "cat"], answer: "present", note: "くまさんが プレゼントを くれたからだね" },
  },
  {
    id: "drawing", order: true, next: true,
    nextWrong: scene("room", table(76, 60) + paper(76, 46, 0, true) + kid(36, 42, { shirt: "#7950f2", arm: "hold" })), // かいていた えが べつの えに？
    scenes: [
      { art: scene("room", table(76, 60) + paper(76, 46, 0) + crayons(92, 56) + kid(36, 42, { shirt: "#7950f2" })), say: "まっしろな かみと クレヨンを よういしたよ。" },
      { art: scene("room", table(76, 60) + paper(76, 46, 1) + crayons(92, 56) + kid(36, 42, { shirt: "#7950f2", arm: "hold" })), say: "まず、おひさまを かいたよ。" },
      { art: scene("room", table(76, 60) + paper(76, 46, 2) + crayons(92, 56) + kid(36, 42, { mood: "happy", shirt: "#7950f2" })), say: "おうちも かいて、えが できあがり！" },
    ],
    what: { q: "なにで かいた？", choices: ["crayons", "fork", "umbrella"], answer: "crayons" },
    why: { at: 2, q: "どうして えが できたの？", choices: ["crayons", "fish", "cat"], answer: "crayons", note: "クレヨンで かいたからだね" },
  },
  {
    id: "balloon", order: true, next: true,
    nextWrong: scene("sky", sun(100, 14) + kid(50, 42, { mood: "happy", arm: "up", shirt: "#f76707" }) + balloon(58, 14, { r: 6, string: 16 }) + balloon(70, 12, { r: 6, color: "#4dabf7", string: 18 }) + balloon(82, 16, { r: 6, color: "#ffd43b", string: 16 })),
    scenes: [
      { art: scene("sky", sun(100, 14) + kid(50, 42, { mood: "happy", arm: "up", shirt: "#f76707" }) + balloon(64, 16, { string: 18 })), say: "あかい ふうせんを もらったよ。" },
      { art: scene("sky", sun(100, 14) + kid(50, 42, { mood: "surprised", arm: "up", shirt: "#f76707" }) + balloon(84, 7, { r: 6, string: 12 })), say: "あっ！ ひもから てを はなしちゃった。" },
      { art: scene("sky", sun(100, 14) + kid(50, 42, { mood: "sad", shirt: "#f76707" }) + balloon(96, 30, { r: 3, string: 6 })), say: "ふうせんは、とおくへ とんで いっちゃった。" },
    ],
    what: { q: "なにを もらった？", choices: ["balloon", "ball", "cake"], answer: "balloon" },
    why: { at: 2, q: "どうして ふうせんが なくなったの？", choices: ["away", "present", "sun"], answer: "away", note: "ふうせんが とんで いっちゃったからだね" },
  },
  {
    id: "egg", order: true, next: true,
    nextWrong: scene("sky", nest(76, 66) + ball(76, 58, "#4dabf7", 7) + kid(38, 42, { shirt: "#12b886" })), // たまごが ボールに？
    scenes: [
      { art: scene("sky", nest(76, 66) + egg(76, 56) + kid(38, 42, { shirt: "#12b886" })), say: "とりの すに、たまごが あったよ。" },
      { art: scene("sky", nest(76, 66) + egg(76, 56, 1) + kid(38, 42, { mood: "surprised", shirt: "#12b886" })), say: "たまごに、ぴしっと ひびが はいったよ。" },
      { art: scene("sky", nest(76, 66) + egg(76, 58, 2) + kid(38, 42, { mood: "happy", shirt: "#12b886" })), say: "ひよこが うまれたよ！" },
    ],
    what: { q: "なにが うまれた？", choices: ["chick", "fish", "cat"], answer: "chick" },
    why: { at: 2, q: "ひよこは どこから でて きたの？", choices: ["egg", "box", "present"], answer: "egg", note: "たまごの なかから うまれたんだね" },
  },
  {
    id: "apple", order: true, next: true,
    nextWrong: scene("sky", sun(18, 15) + appleTree(70, 66, 1) + balloon(60, 30, { r: 4, string: 6 }) + balloon(80, 34, { r: 4, color: "#4dabf7", string: 6 }) + kid(30, 42, { shirt: "#e64980" })), // きに ふうせんが なる？
    scenes: [
      { art: scene("sky", sun(18, 15) + appleTree(70, 66, 0) + kid(30, 42, { shirt: "#e64980" })), say: "りんごの きに、しろい はなが さいたよ。" },
      { art: scene("sky", sun(18, 15) + appleTree(70, 66, 1) + kid(30, 42, { mood: "surprised", shirt: "#e64980" })), say: "はなの あとに、ちいさな みどりの みが できたよ。" },
      { art: scene("sky", sun(18, 15) + appleTree(70, 66, 2, 1) + basket(42, 62) + apple(42, 55) + kid(24, 42, { mood: "happy", shirt: "#e64980" })), say: "あかい りんごに なったよ。とって かごに いれたよ。" },
    ],
    what: { q: "なにが できた？", choices: ["apple", "cake", "fish"], answer: "apple" },
    why: { at: 2, q: "りんごに なる まえは なにが さいて いた？", choices: ["flowers", "snowman", "balloon"], answer: "flowers", note: "はなが さいて、その あとに りんごが できたね" },
  },
  {
    id: "sand", order: true, next: true,
    nextWrong: scene("beach", sandCastle(70, 72) + cake(70, 52, 4) + kid(36, 46, { shirt: "#1098ad" })), // おしろが ケーキに？
    scenes: [
      { art: scene("beach", sandCastle(72, 74, 0) + bucket(94, 74) + kid(36, 46, { arm: "hold", shirt: "#1098ad" })), say: "すなはまで、すなを あつめたよ。" },
      { art: scene("beach", sandCastle(72, 74) + wave(104, 60) + kid(36, 46, { mood: "happy", shirt: "#1098ad" })), say: "すなの おしろが できた！ なみが ちかづいて きたよ。" },
      { art: scene("beach", sandCastle(72, 74, 3) + `<path d="M74 72 l8 -2 l-1 -4 Z" fill="#ff6b6b"/>` + wave(110, 62) + kid(36, 46, { mood: "surprised", shirt: "#1098ad" })), say: "なみが きて、おしろが ながされちゃった。" },
    ],
    what: { q: "なにを つくった？", choices: ["castle", "cake", "ball"], answer: "castle" },
    why: { at: 2, q: "どうして おしろが なくなったの？", choices: ["wave", "sun", "cat"], answer: "wave", note: "なみが きて、すなを ながしたからだね" },
  },
  {
    // ⚠️ おおきく した あと、われずに とめる ことも あるので、つづきの よそくには つかわない
    id: "pop", order: true, next: false,
    scenes: [
      { art: scene("room", kid(40, 42, { shirt: "#fab005", arm: "hold" }) + balloon(58, 46, { r: 3, string: 4 })), say: "ふうせんを ふくらませるよ。" },
      { art: scene("room", kid(40, 42, { shirt: "#fab005", arm: "hold" }) + balloon(64, 38, { r: 10, string: 4 })), say: "ぷーっ。どんどん おおきく なったよ。" },
      { art: scene("room", kid(40, 42, { mood: "surprised", shirt: "#fab005" }) + pop(66, 38)), say: "ふくらませすぎて、パン！と われちゃった。" },
    ],
    what: { q: "なにが われた？", choices: ["balloon", "egg", "ball"], answer: "balloon" },
    why: { at: 2, q: "どうして われたの？", choices: ["bigBalloon", "fish", "cake"], answer: "bigBalloon", note: "ふくらませすぎたからだね" },
  },
  {
    // ⚠️ くずれた → また つむ → ねこが くる とも よめるので、じゅんばんの もんだいには つかわない
    id: "tower", order: false, next: false, // ねこが とおりすぎて たおれない ことも あるので よそくにも つかわない
    scenes: [
      { art: scene("room", tower(74, 66) + kid(40, 42, { mood: "happy", shirt: "#20c997" })), say: "つみきを たかく つんだよ。" },
      { art: scene("room", tower(74, 66) + kid(40, 42, { shirt: "#20c997" }) + animal("cat", 104, 46)), say: "そこへ ねこが いきおいよく はしって きた。" },
      { art: scene("room", tower(78, 70, true) + kid(40, 42, { mood: "surprised", shirt: "#20c997" }) + animal("cat", 106, 46)), say: "ねこが ぶつかって、つみきが くずれちゃった！" },
    ],
    what: { q: "なにが はしって きた？", choices: ["cat", "ball", "present"], answer: "cat" },
    why: { at: 2, q: "どうして くずれたの？", choices: ["cat", "sun", "present"], answer: "cat", note: "ねこが ぶつかったからだね" },
  },
];

/**
 * どう おもうかな（ごしんねん）：A が ものを いれもの1 に いれて でかける → B が いれもの2 に うごかす → A は どこを さがす？
 * A は うごかした ところを みて いないので、いれもの1 を さがす。
 */
const WHO = { bear: "くまさん", rabbit: "うさぎさん", cat: "ねこさん" };
const THING = { ball: { name: "ボール", draw: (x, y) => ball(x, y, "#fa5252", 6) }, cookie: { name: "クッキー", draw: cookie }, fish: { name: "おさかな", draw: fish } };
// in：ものを いれた ときの たかさ（いれものの ふちから すこし みえる ところ）
const CONT = { basket: { name: "かご", draw: basket, in: 51 }, box: { name: "はこ", draw: box, in: 50 }, jar: { name: "つぼ", draw: jar, in: 43 } };
/** うごかした みち（てんせん ＋ さきに やじるし） */
function moveArrow(x1, x2) {
  const mx = (x1 + x2) / 2, ex = x2 + (x2 > x1 ? -4 : 4), ey = 33; // ものの すこし てまえで とまる
  const dx = ex - mx, dy = ey - 18, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; // さきの むき
  const bx = ex - ux * 6, by = ey - uy * 6, px = -uy * 4, py = ux * 4;
  return `<path d="M${x1} 40 Q${mx} 18 ${bx} ${by}" fill="none" stroke="#495057" stroke-width="1.6" stroke-dasharray="2 2"/><path d="M${ex} ${ey} L${bx + px} ${by + py} L${bx - px} ${by - py} Z" fill="#495057"/>`;
}
export function beliefStory(a, b, thing, c1, c2, swap = Math.random() < 0.5) {
  const T = THING[thing], C1 = CONT[c1], C2 = CONT[c2];
  // いれものの ひだり・みぎは ランダム（「いつも ひだりが せいかい」に ならない ように）
  const x1 = swap ? 96 : 62, x2 = swap ? 62 : 96;
  return {
    id: `belief-${a}-${b}-${thing}-${c1}-${c2}`,
    scenes: [
      { art: scene("room", animal(a, 30, 46) + T.draw(x1, C1.in) + C1.draw(x1, 58) + C2.draw(x2, 58)), say: `${WHO[a]}が ${T.name}を ${C1.name}に いれて、おそとへ でかけたよ。` },
      { art: scene("room", animal(b, 30, 46) + T.draw(x2, C2.in) + C1.draw(x1, 58) + C2.draw(x2, 58) + moveArrow(x1, x2)), say: `${WHO[a]}が いない あいだに、${WHO[b]}が ${T.name}を ${C2.name}に うつしたよ。` },
      { art: scene("room", animal(a, 30, 46) + C1.draw(x1, 58) + C2.draw(x2, 58) + `<text x="40" y="22" font-size="14" font-weight="bold" fill="#9c36b5">？</text>`), say: `${WHO[a]}が かえって きたよ。${T.name}で あそぼう。` },
    ],
    belief: { q: `${WHO[a]}は どこを さがすかな？`, choices: [c1, c2], answer: c1, note: `${WHO[a]}は、${T.name}を うごかした ところを みて いないね。だから ${C1.name}を さがすよ` },
    contItems: { [c1]: item(C1.draw(20, 18)), [c2]: item(C2.draw(20, 18)) },
  };
}
export const BELIEFS = [
  ["bear", "rabbit", "ball", "basket", "box"],
  ["rabbit", "cat", "cookie", "jar", "basket"],
  ["cat", "bear", "fish", "box", "jar"],
  ["bear", "cat", "cookie", "box", "basket"],
  ["rabbit", "bear", "ball", "jar", "box"],
];

// ---------- どう おもうかな：ほかの かたち（いつも「いれかえ」に ならない ように） ----------
const Q_MARK = (x = 40) => `<text x="${x}" y="22" font-size="14" font-weight="bold" fill="#9c36b5">？</text>`;
/** クッキーの えが ついた はこ。open なら なかの もの（inside）が みえる */
const cookieBox = (x, y, open = false, inside = null) =>
  (open && inside ? inside(x, y - 6) : "") + box(x, y, open) + `<rect x="${x - 7}" y="${y}" width="14" height="11" rx="2" fill="#fff"/>${cookie(x, y + 5.5)}`; // まえに クッキーの え（ラベル）
const plate = (x, y, food = false) => `<g><ellipse cx="${x}" cy="${y}" rx="12" ry="3.2" fill="#fff" stroke="#adb5bd" stroke-width="1.2"/>${food ? cookie(x, y - 5) : ""}</g>`;
/** どうぶつを えらぶ ボタンの え */
const animalItem = (k) => item(`<g transform="translate(20 25) scale(.72) translate(-30 -46)">${animal(k, 30, 46)}</g>`);
const INSIDE = { ball: THING.ball, fish: THING.fish };

/** はこの なかみ：クッキーの はこに ちがう ものが はいって いる。みて いない ひとは なにが あると おもう？ */
export function contentsStory(a, b, thing) {
  const T = INSIDE[thing];
  return {
    id: `contents-${a}-${b}-${thing}`,
    scenes: [
      { art: scene("room", animal(a, 30, 46) + cookieBox(80, 56)), say: `${WHO[a]}が クッキーの えが ついた はこを みつけたよ。` },
      { art: scene("room", animal(a, 30, 46) + cookieBox(80, 56, true, T.draw)), say: `あけて みたら、なかは ${T.name} だった！ ${WHO[a]}は ふたを しめたよ。` },
      { art: scene("room", animal(b, 30, 46) + cookieBox(80, 56) + Q_MARK()), say: `${WHO[b]}が きたよ。${WHO[b]}は はこの なかを みて いないよ。` },
    ],
    belief: { q: `${WHO[b]}は、はこの なかに なにが あると おもうかな？`, choices: ["cookie", thing], answer: "cookie",
      note: `${WHO[b]}は なかを みて いないね。はこの えを みて、クッキーが はいって いると おもうよ`,
      wrong: `なかに あるのは ${T.name} だけど…${WHO[b]}は なかを みたかな？` },
    contItems: { cookie: item(cookie(20, 20)), [thing]: item(T.draw(20, 20)) },
  };
}

/** たべちゃった：いない あいだに なくなった。もどって きた ひとは おさらに なにが あると おもう？ */
export function eatenStory(a, b) {
  return {
    id: `eaten-${a}-${b}`,
    scenes: [
      { art: scene("room", animal(a, 30, 46) + table(80, 58) + plate(80, 56, true)), say: `${WHO[a]}が おさらに クッキーを おいて、てを あらいに いったよ。` },
      { art: scene("room", animal(b, 36, 46) + table(82, 58) + plate(82, 56)), say: `${WHO[a]}が いない あいだに、${WHO[b]}が クッキーを たべちゃった。` },
      { art: scene("room", animal(a, 22, 46) + table(86, 58) + plate(86, 56) + Q_MARK(34)), say: `${WHO[a]}が もどって くるよ。まだ おさらは みて いないよ。` },
    ],
    belief: { q: `${WHO[a]}は、おさらに なにが あると おもって いるかな？`, choices: ["cookie", "empty"], answer: "cookie",
      note: `${WHO[a]}は たべた ところを みて いないね。だから クッキーが あると おもって いるよ`,
      wrong: `いまは からっぽ だけど…${WHO[a]}は たべた ところを みたかな？` },
    contItems: { cookie: item(plate(20, 26, true)), empty: item(plate(20, 26)) },
  };
}

/** みた ひとは しって いる：はこの なかを のぞいた のは だれ？ */
export function seeingStory(a, b, thing) {
  const T = INSIDE[thing];
  return {
    id: `seeing-${a}-${b}-${thing}`,
    scenes: [
      { art: scene("room", animal(a, 44, 46) + T.draw(84, 50) + box(84, 58, true)), say: `${WHO[a]}は はこの なかを のぞいたよ。${T.name}が はいって いた。` },
      { art: scene("room", animal(a, 26, 46) + animal(b, 50, 46) + box(86, 58)), say: `${WHO[b]}が きたよ。${WHO[b]}は はこの なかを みて いないよ。` },
    ],
    count: 2,
    belief: { q: `はこの なかに なにが あるか、しって いるのは どっち？`, choices: [a, b], answer: a,
      note: `${WHO[a]}は なかを みたから しって いるね。${WHO[b]}は みて いないから、まだ しらないね`,
      wrong: `${WHO[b]}は なかを みたかな？` },
    contItems: { [a]: animalItem(a), [b]: animalItem(b) },
  };
}

/** どう おもうかな の もんだい：4つの かたちを 1つずつ（じゅんばんは ばらばら） */
export function beliefSet() {
  const two = () => shuffle(["bear", "rabbit", "cat"]).slice(0, 2);
  const [a1, b1] = two(), [a2, b2] = two(), [a3, b3] = two();
  return shuffle([
    beliefStory(...pick(BELIEFS)),
    contentsStory(a1, b1, pick(["ball", "fish"])),
    eatenStory(a2, b2),
    seeingStory(a3, b3, pick(["ball", "fish"])),
  ]);
}

export const ITEMS = I;
