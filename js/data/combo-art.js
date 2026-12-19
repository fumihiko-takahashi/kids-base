// 組み合わせ（場合の数）の え（オリジナル。viewBox は 0 0 64 64）
// いろだけで なく もようや かたちでも ちがいが わかる ように する
const svg = (body, vb = "0 0 64 64") => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// ---- アイス ----
export const CONES = [
  { name: "コーン", say: "コーン" },
  { name: "カップ", say: "カップ" },
];
export const FLAVORS = [
  { name: "イチゴ", say: "イチゴ", fill: "#ff8fab", dark: "#e64980" },
  { name: "メロン", say: "メロン", fill: "#8ce99a", dark: "#2f9e44" },
  { name: "ソーダ", say: "ソーダ", fill: "#74c0fc", dark: "#1971c2" },
];

const coneBody = (c) =>
  c === 0
    ? `<path d="M18 34 L32 62 L46 34 Z" fill="#e8a65d" stroke="#b5733a" stroke-width="2" stroke-linejoin="round"/>
       <path d="M22 40 L40 40 M25 47 L38 47 M28 54 L35 54 M24 36 L36 58 M40 36 L28 58" stroke="#b5733a" stroke-width="1.6" opacity=".7"/>`
    : `<path d="M14 36 H50 L45 60 H19 Z" fill="#fff" stroke="#adb5bd" stroke-width="2" stroke-linejoin="round"/>
       <path d="M16 43 H48 M17.5 50 H46.5" stroke="#ffa94d" stroke-width="3.5"/>
       <rect x="12" y="33" width="40" height="5" rx="2.5" fill="#ffa94d"/>`;

// もよう：イチゴ＝つぶつぶ、メロン＝あみめ、ソーダ＝あわ
const scoopBody = (f, cx = 32, cy = 25) => {
  const m = FLAVORS[f];
  const deco = [
    `<g fill="#fff" opacity=".9"><ellipse cx="${cx - 8}" cy="${cy - 3}" rx="1.6" ry="2.4"/><ellipse cx="${cx + 2}" cy="${cy - 8}" rx="1.6" ry="2.4"/><ellipse cx="${cx + 9}" cy="${cy}" rx="1.6" ry="2.4"/><ellipse cx="${cx - 2}" cy="${cy + 3}" rx="1.6" ry="2.4"/></g>`,
    `<path d="M${cx - 10} ${cy - 6} L${cx + 6} ${cy + 8} M${cx - 4} ${cy - 11} L${cx + 11} ${cy + 3} M${cx + 10} ${cy - 6} L${cx - 6} ${cy + 8} M${cx + 4} ${cy - 11} L${cx - 11} ${cy + 3}" stroke="#fff" stroke-width="1.8" opacity=".8"/>`,
    `<g fill="none" stroke="#fff" stroke-width="1.8" opacity=".95"><circle cx="${cx - 7}" cy="${cy - 4}" r="3"/><circle cx="${cx + 6}" cy="${cy - 7}" r="2.2"/><circle cx="${cx + 4}" cy="${cy + 3}" r="3.4"/></g>`,
  ][f];
  return `<path d="M${cx - 17} ${cy + 9} Q${cx - 19} ${cy - 15} ${cx} ${cy - 15} Q${cx + 19} ${cy - 15} ${cx + 17} ${cy + 9} Q${cx + 12} ${cy + 13} ${cx + 6} ${cy + 9} Q${cx} ${cy + 14} ${cx - 6} ${cy + 9} Q${cx - 12} ${cy + 13} ${cx - 17} ${cy + 9} Z" fill="${m.fill}" stroke="${m.dark}" stroke-width="2.2" stroke-linejoin="round"/>${deco}`;
};

/** アイス（cone・flavor の どちらかが null なら その ぶぶんを うすく） */
export function iceSVG(c, f) {
  const ghostScoop = `<path d="M15 34 Q13 10 32 10 Q51 10 49 34 Z" fill="none" stroke="#ced4da" stroke-width="2.2" stroke-dasharray="4 3"/>`;
  const ghostCone = `<path d="M18 34 L32 62 L46 34 Z" fill="none" stroke="#ced4da" stroke-width="2.2" stroke-dasharray="4 3"/>`;
  return svg(`${c == null ? ghostCone : coneBody(c)}${f == null ? ghostScoop : scoopBody(f)}`);
}
export const coneSVG = (c) => svg(coneBody(c), "8 29 48 36");
export const scoopSVG = (f) => svg(scoopBody(f, 32, 34), "11 15 42 36");

// ---- ふく ----
export const SHIRTS = [
  { name: "赤{あか}い シャツ", say: "赤{あか}い シャツ", fill: "#ff6b6b", dark: "#c92a2a" },
  { name: "黄色{きいろ}い シャツ", say: "黄色{きいろ}い シャツ", fill: "#ffd43b", dark: "#e8a200" },
  { name: "緑{~みどり}の シャツ", say: "緑{~みどり}の シャツ", fill: "#69db7c", dark: "#2b8a3e" },
];
export const BOTTOMS = [
  { name: "ズボン", say: "ズボン" },
  { name: "スカート", say: "スカート" },
  { name: "半{はん}ズボン", say: "半{はん}ズボン" },
];

// もよう：あか＝むじ、きいろ＝みずたま、みどり＝しましま
const shirtBody = (s, y = 0) => {
  const m = SHIRTS[s];
  const deco = [
    "",
    `<g fill="#fff" opacity=".85"><circle cx="26" cy="${y + 16}" r="2.2"/><circle cx="38" cy="${y + 15}" r="2.2"/><circle cx="31" cy="${y + 23}" r="2.2"/><circle cx="40" cy="${y + 25}" r="2.2"/><circle cx="24" cy="${y + 27}" r="2.2"/></g>`,
    `<path d="M21 ${y + 15} H43 M21 ${y + 21} H43 M21 ${y + 27} H43" stroke="#fff" stroke-width="2.4" opacity=".8"/>`,
  ][s];
  return `<path d="M24 ${y + 6} L18 ${y + 8} L9 ${y + 17} L15 ${y + 24} L20 ${y + 20} V${y + 32} H44 V${y + 20} L49 ${y + 24} L55 ${y + 17} L46 ${y + 8} L40 ${y + 6} Q32 ${y + 12} 24 ${y + 6} Z" fill="${m.fill}" stroke="${m.dark}" stroke-width="2.2" stroke-linejoin="round"/>${deco}`;
};
const bottomBody = (b, y = 32) => {
  if (b === 0) return `<path d="M20 ${y} H44 L45 ${y + 28} H34 L32 ${y + 9} L30 ${y + 28} H19 Z" fill="#4263eb" stroke="#364fc7" stroke-width="2.2" stroke-linejoin="round"/>`;
  if (b === 1) return `<path d="M21 ${y} H43 L51 ${y + 21} Q32 ${y + 26} 13 ${y + 21} Z" fill="#cc5de8" stroke="#9c36b5" stroke-width="2.2" stroke-linejoin="round"/><path d="M26 ${y + 4} L22 ${y + 20} M32 ${y + 4} V${y + 22} M38 ${y + 4} L42 ${y + 20}" stroke="#9c36b5" stroke-width="1.6" opacity=".6"/>`;
  return `<path d="M20 ${y} H44 L46 ${y + 15} H34 L32 ${y + 7} L30 ${y + 15} H18 Z" fill="#a9733b" stroke="#7f5226" stroke-width="2.2" stroke-linejoin="round"/>`;
};

/** ふくの くみあわせ（shirt・bottom の どちらかが null なら てんせん） */
export function outfitSVG(s, b) {
  const ghostShirt = `<path d="M24 6 L18 8 L9 17 L15 24 L20 20 V32 H44 V20 L49 24 L55 17 L46 8 L40 6 Q32 12 24 6 Z" fill="none" stroke="#ced4da" stroke-width="2.2" stroke-dasharray="4 3"/>`;
  const ghostBottom = `<path d="M20 32 H44 L45 60 H19 Z" fill="none" stroke="#ced4da" stroke-width="2.2" stroke-dasharray="4 3"/>`;
  return svg(`${b == null ? ghostBottom : bottomBody(b)}${s == null ? ghostShirt : shirtBody(s)}`);
}
export const shirtSVG = (s) => svg(shirtBody(s), "6 2 52 34");
export const bottomSVG = (b) => svg(bottomBody(b), "8 29 48 34");

// ---- でんしゃ（ならびかた） ----
export const ANIMALS = [
  { icon: "rabbit", say: "ウサギ" },
  { icon: "cat", say: "猫{~ねこ}" },
  { icon: "dog", say: "犬{いぬ}" },
  { icon: "pig", say: "豚{~ぶた}" },
  { icon: "frog", say: "カエル" },
];

/** せんとうの きかんしゃ（左むき：左が まえ。のる じゅんばんが 左から 右に ならぶ） */
export const engineSVG = svg(`
  <rect x="6" y="22" width="40" height="26" rx="5" fill="#ff922b" stroke="#d9480f" stroke-width="2.2"/>
  <rect x="30" y="10" width="20" height="38" rx="4" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.2"/>
  <rect x="35" y="15" width="11" height="10" rx="2" fill="#d0ebff"/>
  <rect x="10" y="12" width="8" height="12" rx="2" fill="#495057"/>
  <path d="M6 38 L0 47 H6 Z" fill="#868e96"/>
  <circle cx="16" cy="50" r="6" fill="#343a40"/><circle cx="38" cy="50" r="6" fill="#343a40"/>
  <circle cx="16" cy="50" r="2" fill="#adb5bd"/><circle cx="38" cy="50" r="2" fill="#adb5bd"/>`);
