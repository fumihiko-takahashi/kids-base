// おはなしの データ。ばめんは 3つ（え と よみあげる ぶん）。
// what：なにが おきた？／why：どうして？（ばめん cause の あとに きく）／feel：どんな きもち？（ばめん at まで みせて きく）
import { kid, animal, sun, umbrella, icecream, ball, basket, box, present, plant, can, tower, fish, cookie, jar, snowman, snowflakes, cake, fork, table, scene, item, moodFace } from "./story-art.js";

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
    why: { at: 2, q: "どうして おはなが さいたの？", choices: ["can", "umbrella", "cat"], answer: "can", note: "まいにち みずを あげたからだね" },
    // きもち：かおは ふつうに して、できごと だけで かんがえる。ok は どれも せいかい（きもちは ひとつ とは かぎらない）
    feel: { who: "おんなのこ", ok: ["happy"], choices: ["happy", "sad", "angry"], note: "そだてた おはなが さいたら、うれしいね",
      art: scene("sky", sun(18, 15) + plant(72, 66, 2) + kid(44, 42, { shirt: "#ff922b" })), say: "まいにち みずを あげて そだてた たねから、おはなが さいたよ。" },
  },
  {
    id: "snowman", order: true, next: true,
    nextWrong: scene("snow", snowflakes() + snowman(80, 66) + snowman(100, 66) + kid(40, 40, { mood: "happy", shirt: "#e64980" }) + cake(64, 70, 4)),
    scenes: [
      { art: scene("snow", snowflakes() + kid(44, 40, { mood: "happy", shirt: "#e64980" })), say: "ゆきが たくさん つもったよ。" },
      { art: scene("snow", sun(104, 14) + snowman(78, 66) + kid(40, 40, { mood: "happy", shirt: "#e64980", arm: "up" })), say: "ゆきだるまを つくったよ。おひさまが でて きた。" },
      { art: scene("melt", sun(104, 14) + snowman(76, 70, true) + kid(40, 42, { mood: "sad", shirt: "#e64980" })), say: "あたたかく なって、ゆきだるまが とけちゃった。" },
    ],
    what: { q: "なにを つくった？", choices: ["snowman", "cake", "present"], answer: "snowman" },
    why: { at: 2, q: "どうして ゆきだるまが とけたの？", choices: ["sun", "cat", "cake"], answer: "sun", note: "おひさまで あたたかく なったからだね" },
    feel: { who: "おんなのこ", ok: ["sad"], choices: ["happy", "sad", "angry"], note: "つくった ゆきだるまが とけたら、かなしいね",
      art: scene("melt", sun(104, 14) + snowman(76, 70, true) + kid(40, 42, { shirt: "#e64980" })), say: "がんばって つくった ゆきだるまが、とけて なくなっちゃった。" },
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
    why: { at: 2, q: "どうして かなしい かお なの？", choices: ["dropped", "sun", "present"], answer: "dropped", note: "アイスを おとしちゃったからだね" },
    feel: { who: "おとこのこ", ok: ["sad"], choices: ["happy", "sad", "angry"], note: "たのしみに していた アイスを おとしたら、かなしいね",
      art: scene("sky", kid(50, 42) + icecream(68, 66, true)), say: "アイスは じめんに おちて、もう たべられない。" },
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
    feel: { who: "おとこのこ", ok: ["happy"], choices: ["happy", "sad", "angry"], note: "おいしい ケーキで おなかが いっぱい。うれしいね",
      art: scene("room", table(74, 60) + cake(74, 56, 0) + kid(36, 42, { shirt: "#40c057" })), say: "おいしい ケーキを ぜんぶ たべて、おなかが いっぱいに なったよ。" },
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
    feel: { who: "おんなのこ", ok: ["happy", "surprised"], choices: ["happy", "sad", "angry"], note: "プレゼントを もらって いっしょに あそべたら、うれしいね",
      art: scene("sky", present(18, 70, true) + kid(42, 42, { shirt: "#f06595" }) + animal("bear", 92, 46) + ball(66, 26, "#fab005", 7)), say: "くまさんが くれた ボールで、いっしょに あそんだよ。" },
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
    feel: { who: "おとこのこ", ok: ["sad", "surprised"], choices: ["happy", "sad", "surprised"], note: "がんばって つんだのに くずれたら、かなしいし、びっくり するね",
      art: scene("room", tower(78, 70, true) + kid(40, 42, { shirt: "#20c997" }) + animal("cat", 106, 46)), say: "がんばって たかく つんだ つみきが、ねこに ぶつかって くずれちゃった。" },
  },
];

/**
 * こころを よもう（ごしんねん）：A が ものを いれもの1 に いれて でかける → B が いれもの2 に うごかす → A は どこを さがす？
 * A は うごかした ところを みて いないので、いれもの1 を さがす。
 */
const WHO = { bear: "くまさん", rabbit: "うさぎさん", cat: "ねこさん" };
const THING = { ball: { name: "ボール", draw: (x, y) => ball(x, y, "#fa5252", 6) }, cookie: { name: "クッキー", draw: cookie }, fish: { name: "おさかな", draw: fish } };
// in：ものを いれた ときの たかさ（いれものの ふちから すこし みえる ところ）
const CONT = { basket: { name: "かご", draw: basket, in: 51 }, box: { name: "はこ", draw: box, in: 50 }, jar: { name: "びん", draw: jar, in: 43 } };
export function beliefStory(a, b, thing, c1, c2, swap = Math.random() < 0.5) {
  const T = THING[thing], C1 = CONT[c1], C2 = CONT[c2];
  // いれものの ひだり・みぎは ランダム（「いつも ひだりが せいかい」に ならない ように）
  const x1 = swap ? 96 : 62, x2 = swap ? 62 : 96;
  return {
    id: `belief-${a}-${b}-${thing}-${c1}-${c2}`,
    scenes: [
      { art: scene("room", animal(a, 30, 46) + T.draw(x1, C1.in) + C1.draw(x1, 58) + C2.draw(x2, 58)), say: `${WHO[a]}が ${T.name}を ${C1.name}に いれて、おそとへ でかけたよ。` },
      { art: scene("room", animal(b, 30, 46) + T.draw(x2, C2.in) + C1.draw(x1, 58) + C2.draw(x2, 58) + `<path d="M${x1} 44 Q${(x1 + x2) / 2} 26 ${x2} 44" fill="none" stroke="#495057" stroke-width="1.6" stroke-dasharray="2 2"/>`), say: `${WHO[a]}が いない あいだに、${WHO[b]}が ${T.name}を ${C2.name}に うつしたよ。` },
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

export const ITEMS = I;
export const MOODS = { happy: "うれしい", sad: "かなしい", surprised: "びっくり", angry: "おこってる" };
export { moodFace };
