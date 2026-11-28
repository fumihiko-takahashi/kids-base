// 星を集めるともらえる「しーる」。
export const STARS_PER_STICKER = 5;

export const STICKERS = [
  "🐶", "🐱", "🐰", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷",
  "🐸", "🐵", "🐤", "🐧", "🐳", "🐬", "🐙", "🦋", "🐞", "🐢",
  "🦖", "🦄", "🚀", "🚂", "🚒", "🌈", "🌻", "🍓", "🍰", "👑",
];

export function stickerCount(totalStars) {
  return Math.min(STICKERS.length, Math.floor(totalStars / STARS_PER_STICKER));
}

/** starsBefore → starsAfter の間に新しくもらえたしーる */
export function newStickers(starsBefore, starsAfter) {
  return STICKERS.slice(stickerCount(starsBefore), stickerCount(starsAfter));
}
