// めいろの え（オリジナル。viewBox は 0 0 64 64）
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// いろの じゅんばんの ます：いろだけで なく かたちでも わかる ように（あか＝まる・あお＝さんかく・きいろ＝ほし）
export const MARKS = [
  { name: "赤{あか}い 丸{まる}", say: "赤{あか}い 丸{まる}", fill: "#ff6b6b", dark: "#e03131", bg: "#ffe3e3" },
  { name: "青{あお}い 三角{さんかく}", say: "青{あお}い 三角{さんかく}", fill: "#4dabf7", dark: "#1971c2", bg: "#dbeefe" },
  { name: "黄色{きいろ}い 星{ほし}", say: "黄色{きいろ}い 星{ほし}", fill: "#fcc419", dark: "#e8a200", bg: "#fff3bf" },
];

const starPts = (cx, cy, R, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const d = i % 2 ? r : R;
    return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

/** かたちだけ（ます・かぎ・ドアの しるしに つかう） */
export function shapePath(i, cx = 32, cy = 32, s = 1) {
  const m = MARKS[i];
  if (i === 0) return `<circle cx="${cx}" cy="${cy}" r="${18 * s}" fill="${m.fill}" stroke="${m.dark}" stroke-width="${3 * s}"/>`;
  if (i === 1) return `<path d="M${cx} ${cy - 19 * s} L${cx + 20 * s} ${cy + 15 * s} H${cx - 20 * s} Z" fill="${m.fill}" stroke="${m.dark}" stroke-width="${3 * s}" stroke-linejoin="round"/>`;
  return `<polygon points="${starPts(cx, cy + 1 * s, 21 * s, 9 * s)}" fill="${m.fill}" stroke="${m.dark}" stroke-width="${3 * s}" stroke-linejoin="round"/>`;
}
export const markSVG = (i) => svg(shapePath(i));

/** かぎ（i：いろ。もちての なかに かたちの しるし） */
export const keySVG = (i) => {
  const m = MARKS[i];
  return svg(`
    <rect x="30" y="27" width="28" height="9" rx="3" fill="${m.fill}" stroke="${m.dark}" stroke-width="2.5"/>
    <rect x="44" y="34" width="6" height="11" rx="2" fill="${m.fill}" stroke="${m.dark}" stroke-width="2.5"/>
    <rect x="52" y="34" width="6" height="8" rx="2" fill="${m.fill}" stroke="${m.dark}" stroke-width="2.5"/>
    <circle cx="20" cy="31.5" r="16" fill="${m.fill}" stroke="${m.dark}" stroke-width="3"/>
    <circle cx="20" cy="31.5" r="9.5" fill="#fff"/>
    ${shapePath(i, 20, 31.5, 0.38)}`);
};

/** ドア（open：かぎを もっている＝あいている） */
export const doorSVG = (i, open) => {
  const m = MARKS[i];
  if (open) {
    return svg(`
      <rect x="10" y="6" width="44" height="54" rx="4" fill="#5c4033"/>
      <rect x="14" y="10" width="36" height="50" fill="#fff8e7"/>
      <path d="M14 10 L30 15 V60 L14 60 Z" fill="${m.fill}" stroke="${m.dark}" stroke-width="2.5" stroke-linejoin="round"/>
      ${shapePath(i, 22, 30, 0.3)}`);
  }
  return svg(`
    <rect x="10" y="6" width="44" height="54" rx="4" fill="#5c4033"/>
    <rect x="14" y="10" width="36" height="50" rx="2" fill="${m.fill}" stroke="${m.dark}" stroke-width="2.5"/>
    <rect x="19" y="15" width="26" height="17" rx="2" fill="none" stroke="${m.dark}" stroke-width="2" opacity=".5"/>
    <circle cx="32" cy="44" r="8" fill="#fff"/>
    ${shapePath(i, 32, 44.5, 0.3)}
    <rect x="41" y="34" width="5" height="7" rx="2" fill="#ffd43b" stroke="#e8a200" stroke-width="1.5"/>`);
};

/** いわ（とおれない ます） */
export const rockSVG = svg(`
  <path d="M8 50 Q6 34 18 26 Q24 12 38 14 Q52 16 56 30 Q62 44 54 52 Q32 58 8 50Z" fill="#868e96"/>
  <path d="M18 26 Q24 12 38 14 Q50 16 54 28 Q40 22 28 30 Q20 34 18 26Z" fill="#adb5bd"/>
  <path d="M30 40 Q38 36 46 42" fill="none" stroke="#495057" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`);

/** やじるし（d：0=うえ 1=みぎ 2=した 3=ひだり） */
export const arrowSVG = (d) => svg(`
  <g transform="rotate(${d * 90} 32 32)">
    <path d="M32 8 L54 32 H41 V56 H23 V32 H10 Z" fill="#f76707" stroke="#d9480f" stroke-width="3" stroke-linejoin="round"/>
  </g>`);
