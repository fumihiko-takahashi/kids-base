// 星を集めるともらえる「しーる」。絵は オリジナルの SVG（"svg:なまえ"。絵文字は 端末ごとに 絵が ちがうので つかわない）。持っている枚数は「あつめた星 ÷ STARS_PER_STICKER」で決まる。
//
// ⚠️ 記録を引き継ぐためのルール
//   - しーるを増やすときは STICKERS の「最後」に足す。
//   - 並び替えたり途中を消したりすると、子どもが持っているしーるの絵柄が入れ替わる。
//   - STARS_PER_STICKER を変えると、持っている枚数が変わる。
export const STARS_PER_STICKER = 5;

export const STICKERS = [
  "svg:dog", "svg:cat", "svg:rabbit", "svg:bear", "svg:panda", "svg:koala", "svg:tiger", "svg:lion", "svg:cow", "svg:pig",
  "svg:frog", "svg:monkey", "svg:chick", "svg:penguin", "svg:whale", "svg:st-dolphin", "svg:octopus", "svg:butterfly", "svg:ladybug", "svg:turtle",
  "svg:st-trex", "svg:unicorn", "svg:rocket", "svg:train", "svg:fire-truck", "svg:rainbow", "svg:sunflower", "svg:strawberry", "svg:cake", "svg:crown",
  // 31〜100まい め
  "svg:fox", "svg:hamster", "svg:mouse", "svg:chicken", "svg:owl", "svg:duck", "svg:bee", "svg:snail", "svg:tropical-fish", "svg:crab",
  "svg:st-elephant", "svg:st-giraffe", "svg:zebra", "svg:squirrel", "svg:hedgehog", "svg:otter", "svg:flamingo", "svg:parrot", "svg:st-camel", "svg:sauropod",
  "svg:apple", "svg:banana", "svg:grapes", "svg:watermelon", "svg:peach", "svg:pineapple", "svg:carrot", "svg:corn", "svg:rice-ball", "svg:donut",
  "svg:soft-cream", "svg:cookie", "svg:cupcake", "svg:lollipop", "svg:birthday-cake", "svg:pizza", "svg:tulip", "svg:st-blossom", "svg:clover", "svg:mushroom",
  "svg:star", "svg:moon", "svg:sun", "svg:snowman", "svg:wave", "svg:balloon", "svg:gift", "svg:ribbon", "svg:teddy", "svg:st-kite",
  "svg:soccer", "svg:basketball", "svg:palette", "svg:music-note", "svg:drum", "svg:trumpet", "svg:car", "svg:bus", "svg:ambulance", "svg:police-car",
  "svg:tractor", "svg:helicopter", "svg:st-airplane", "svg:sailboat", "svg:bicycle", "svg:ferris-wheel", "svg:st-castle", "svg:st-mountain", "svg:gem", "svg:puzzle",
  // 101〜120まい め（ずかん クイズの 絵）
  "svg:excavator", "svg:crane-truck", "svg:mixer-truck", "svg:dump-truck", "svg:beetle", "svg:stag", "svg:cicada", "svg:grasshopper", "svg:mantis", "svg:dragonfly",
  "svg:ant", "svg:spider", "svg:earth", "svg:mars", "svg:saturn", "svg:jupiter", "svg:trex", "svg:triceratops", "svg:stegosaurus", "svg:pteranodon",
];

export function stickerCount(totalStars) {
  return Math.min(STICKERS.length, Math.floor(totalStars / STARS_PER_STICKER));
}

/** starsBefore → starsAfter の間に新しくもらえたしーる */
export function newStickers(starsBefore, starsAfter) {
  return STICKERS.slice(stickerCount(starsBefore), stickerCount(starsAfter));
}
