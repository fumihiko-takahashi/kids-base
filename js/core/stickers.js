// 星を集めるともらえる「しーる」。持っている枚数は「あつめた星 ÷ STARS_PER_STICKER」で決まる。
//
// ⚠️ 記録を引き継ぐためのルール
//   - しーるを増やすときは STICKERS の「最後」に足す。
//   - 並び替えたり途中を消したりすると、子どもが持っているしーるの絵柄が入れ替わる。
//   - STARS_PER_STICKER を変えると、持っている枚数が変わる。
export const STARS_PER_STICKER = 5;

export const STICKERS = [
  "🐶", "🐱", "🐰", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷",
  "🐸", "🐵", "🐤", "🐧", "🐳", "🐬", "🐙", "🦋", "🐞", "🐢",
  "🦖", "🦄", "🚀", "🚂", "🚒", "🌈", "🌻", "🍓", "🍰", "👑",
  // 31〜100まい め
  "🦊", "🐹", "🐭", "🐔", "🦉", "🦆", "🐝", "🐌", "🐠", "🦀",
  "🐘", "🦒", "🦓", "🐿️", "🦔", "🦦", "🦩", "🦜", "🐪", "🦕",
  "🍎", "🍌", "🍇", "🍉", "🍑", "🍍", "🥕", "🌽", "🍙", "🍩",
  "🍦", "🍪", "🧁", "🍭", "🎂", "🍕", "🌷", "🌸", "🍀", "🍄",
  "⭐", "🌙", "☀️", "⛄", "🌊", "🎈", "🎁", "🎀", "🧸", "🪁",
  "⚽", "🏀", "🎨", "🎵", "🥁", "🎺", "🚗", "🚌", "🚑", "🚓",
  "🚜", "🚁", "✈️", "⛵", "🚲", "🎡", "🏰", "🗻", "💎", "🧩",
];

export function stickerCount(totalStars) {
  return Math.min(STICKERS.length, Math.floor(totalStars / STARS_PER_STICKER));
}

/** starsBefore → starsAfter の間に新しくもらえたしーる */
export function newStickers(starsBefore, starsAfter) {
  return STICKERS.slice(stickerCount(starsBefore), stickerCount(starsAfter));
}
