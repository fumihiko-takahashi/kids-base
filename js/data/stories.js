// おはなしの データ。ばめんは 3つ（え と よみあげる ぶん）。
// what：なにが おきた？／why：どうして？（ばめん cause の あとに きく）／feel：どんな きもち？（ばめん at まで みせて きく）
import { kid, animal, sun, cloud, umbrella, icecream, ball, basket, box, present, plant, can, tower, house, fish, cookie, jar, scene, item, moodFace } from "./story-art.js";

// えらぶ ための こもの（40×40 の なかに おさまる ように おく）
const I = {
  umbrella: item(umbrella(20, 18, true)),
  ball: item(ball(20, 20, "#fa5252", 10)),
  basket: item(basket(20, 20)),
  box: item(box(20, 18)),
  jar: item(jar(20, 18)),
  rain: item(cloud(20, 14, true)),
  sun: item(sun(20, 20)),
  icecream: item(icecream(20, 16)),
  dropped: item(icecream(16, 22, true)),
  flower: item(plant(20, 36, 2)),
  can: item(can(16, 22)),
  cat: item(animal("cat", 20, 22)),
  present: item(present(20, 26)),
  fish: item(fish(20, 20)),
  cookie: item(cookie(20, 20)),
};

export const STORIES = [
  {
    id: "rain",
    scenes: [
      { art: scene("sky", sun(18, 15) + cloud(88, 18) + kid(55, 42, { mood: "happy", arm: "hold" }) + umbrella(72, 50, false)), say: "おさんぽに でかけたよ。くもが でて きた。" },
      { art: scene("rain", cloud(28, 14, true) + cloud(88, 16, true) + kid(55, 44, { arm: "up" }) + umbrella(70, 30, true)), say: "あめが ふって きたので、かさを さしたよ。" },
      { art: scene("sky", sun(18, 15) + house(88, 58) + kid(48, 42, { mood: "happy" })), say: "おうちに ついたよ。ぬれなかったね。" },
    ],
    what: { q: "なにを さした？", choices: ["umbrella", "ball", "basket"], answer: "umbrella" },
    why: { at: 1, q: "どうして かさを さしたの？", choices: ["rain", "sun", "icecream"], answer: "rain", note: "あめが ふって きたからだね" },
  },
  {
    id: "icecream",
    scenes: [
      { art: scene("sky", sun(100, 14) + kid(50, 42, { mood: "happy", arm: "hold" }) + icecream(66, 40)), say: "アイスを かって もらったよ。" },
      { art: scene("sky", sun(100, 14) + kid(50, 42, { mood: "surprised" }) + icecream(64, 66, true)), say: "あっ！ アイスを おとしちゃった。" },
      { art: scene("sky", kid(50, 42, { mood: "sad" }) + icecream(66, 66, true)), say: "かなしくて、なみだが でたよ。" },
    ],
    what: { q: "なにを おとした？", choices: ["icecream", "ball", "cookie"], answer: "icecream" },
    why: { at: 2, q: "どうして かなしいの？", choices: ["dropped", "present", "sun"], answer: "dropped", note: "アイスを おとしちゃったからだね" },
    // きもち：かおは ふつうに して、できごと だけで かんがえる。ok は どれも せいかい（きもちは ひとつ とは かぎらない）
    feel: { who: "おとこのこ", ok: ["sad"], choices: ["happy", "sad", "angry"], note: "たのしみに していた アイスを おとしたら、かなしいね",
      art: scene("sky", kid(50, 42) + icecream(66, 66, true)), say: "アイスは じめんに おちて、もう たべられない。" },
  },
  {
    id: "seed",
    scenes: [
      { art: scene("sky", sun(18, 15) + plant(70, 66, 0) + kid(45, 42, { arm: "hold", shirt: "#ff922b" }) + can(60, 46)), say: "たねを うえて、みずを あげたよ。" },
      { art: scene("sky", sun(18, 15) + plant(70, 66, 1) + kid(45, 42, { mood: "surprised", shirt: "#ff922b" })), say: "まいにち みずを あげたら、めが でたよ。" },
      { art: scene("sky", sun(18, 15) + plant(70, 66, 2) + kid(45, 42, { mood: "happy", shirt: "#ff922b" })), say: "きれいな おはなが さいたよ！" },
    ],
    what: { q: "なにが さいた？", choices: ["flower", "ball", "icecream"], answer: "flower" },
    why: { at: 2, q: "どうして おはなが さいたの？", choices: ["can", "umbrella", "cat"], answer: "can", note: "まいにち みずを あげたからだね" },
    feel: { who: "おんなのこ", ok: ["happy"], choices: ["happy", "sad", "angry"], note: "そだてた おはなが さいたら、うれしいね",
      art: scene("sky", sun(18, 15) + plant(70, 66, 2) + kid(45, 42, { shirt: "#ff922b" })), say: "まいにち みずを あげて そだてた たねから、おはなが さいたよ。" },
  },
  {
    id: "tower",
    scenes: [
      { art: scene("room", tower(70, 66) + kid(42, 42, { mood: "happy", shirt: "#20c997" })), say: "つみきを たかく つんだよ。" },
      { art: scene("room", tower(70, 66) + kid(42, 42, { shirt: "#20c997" }) + animal("cat", 100, 50)), say: "そこへ ねこが はしって きた。" },
      { art: scene("room", tower(74, 70, true) + kid(42, 42, { mood: "surprised", shirt: "#20c997" }) + animal("cat", 104, 50)), say: "つみきが くずれちゃった！" },
    ],
    what: { q: "なにが はしって きた？", choices: ["cat", "ball", "present"], answer: "cat" },
    why: { at: 2, q: "どうして くずれたの？", choices: ["cat", "sun", "present"], answer: "cat", note: "ねこが ぶつかったからだね" },
    feel: { who: "おとこのこ", ok: ["sad", "surprised"], choices: ["happy", "sad", "surprised"], note: "がんばって つんだのに くずれたら、かなしいし、びっくり するね",
      art: scene("room", tower(74, 70, true) + kid(42, 42, { shirt: "#20c997" }) + animal("cat", 104, 50)), say: "がんばって たかく つんだ つみきが、ねこに ぶつかって くずれちゃった。" },
  },
  {
    id: "present",
    scenes: [
      { art: scene("room", kid(40, 42, { shirt: "#f06595" }) + animal("bear", 84, 48, { mood: "happy" }) + present(62, 60)), say: "くまさんが プレゼントを くれたよ。" },
      { art: scene("room", kid(40, 42, { mood: "surprised", shirt: "#f06595" }) + present(62, 62, true) + ball(62, 46, "#fab005", 7)), say: "あけて みると…ボールだ！" },
      { art: scene("sky", kid(40, 42, { mood: "happy", shirt: "#f06595", arm: "up" }) + animal("bear", 88, 48, { mood: "happy" }) + ball(64, 28, "#fab005", 7)), say: "くまさんと いっしょに ボールで あそんだよ。" },
    ],
    what: { q: "なにが はいって いた？", choices: ["ball", "icecream", "fish"], answer: "ball" },
    why: { at: 2, q: "どうして ボールで あそべたの？", choices: ["present", "rain", "cat"], answer: "present", note: "くまさんが プレゼントを くれたからだね" },
    feel: { who: "おんなのこ", ok: ["happy", "surprised"], choices: ["happy", "sad", "angry"], note: "プレゼントを もらって いっしょに あそべたら、うれしいね",
      art: scene("sky", kid(40, 42, { shirt: "#f06595" }) + animal("bear", 88, 48) + ball(64, 28, "#fab005", 7)), say: "くまさんが くれた プレゼントの ボールで、いっしょに あそんだよ。" },
  },
];

/**
 * こころを よもう（ごしんねん）：A が ものを いれもの1 に いれて でかける → B が いれもの2 に うごかす → A は どこを さがす？
 * A は うごかした ところを みて いないので、いれもの1 を さがす。
 */
const WHO = { bear: "くまさん", rabbit: "うさぎさん", cat: "ねこさん" };
const THING = { ball: { name: "ボール", draw: (x, y) => ball(x, y, "#fa5252", 6) }, cookie: { name: "クッキー", draw: cookie }, fish: { name: "おさかな", draw: fish } };
const CONT = { basket: { name: "かご", draw: basket }, box: { name: "はこ", draw: box }, jar: { name: "かん", draw: jar } };
export function beliefStory(a, b, thing, c1, c2) {
  const T = THING[thing], C1 = CONT[c1], C2 = CONT[c2];
  return {
    id: `belief-${a}-${b}-${thing}-${c1}-${c2}`,
    scenes: [
      { art: scene("room", animal(a, 30, 46) + C1.draw(62, 58) + C2.draw(96, 58) + T.draw(62, 40) + `<path d="M62 47 L62 53" stroke="#495057" stroke-width="1.6" marker-end="none"/>`), say: `${WHO[a]}が ${T.name}を ${C1.name}に いれて、おそとへ でかけたよ。` },
      { art: scene("room", animal(b, 30, 46) + C1.draw(62, 58) + C2.draw(96, 58) + T.draw(96, 40) + `<path d="M66 44 Q80 30 92 40" fill="none" stroke="#495057" stroke-width="1.6" stroke-dasharray="2 2"/>`), say: `${WHO[a]}が いない あいだに、${WHO[b]}が ${T.name}を ${C2.name}に うつしたよ。` },
      { art: scene("room", animal(a, 30, 46) + C1.draw(62, 58) + C2.draw(96, 58) + `<text x="40" y="22" font-size="14" font-weight="bold" fill="#9c36b5">？</text>`), say: `${WHO[a]}が かえって きたよ。${T.name}で あそぼう。` },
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
