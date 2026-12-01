// いろ と かたちの「トークン」（きまりを みつけよう・しんごう ルール で つかう）。
// トークン＝ { shape, color, size, count }
//   shape: circle / triangle / square / star / heart
//   color: red / blue / yellow / green / purple
//   size : 0〜3（ちいさい → おおきい。ふつうは 2）
//   count: その ますに いくつ ならぶか（ふつうは 1）
// えは オリジナルの SVG。

export const SHAPES = [
  { id: "circle", name: "丸{まる}" },
  { id: "triangle", name: "三角{さんかく}" },
  { id: "square", name: "四角{しかく}" },
  { id: "star", name: "星{ほし}" },
  { id: "heart", name: "ハート" },
];
export const COLORS = [
  { id: "red", name: "赤{あか}", adj: "赤{あか}い", hex: "#ef4444" },
  { id: "blue", name: "青{あお}", adj: "青{あお}い", hex: "#3b82f6" },
  { id: "yellow", name: "黄色{きいろ}", adj: "黄色{きいろ}い", hex: "#facc15" },
  { id: "green", name: "緑{~みどり}", adj: "緑{~みどり}の", hex: "#22c55e" },
  { id: "purple", name: "紫{~むらさき}", adj: "紫{~むらさき}の", hex: "#a855f7" },
];
export const tok = (o = {}) => ({ shape: "circle", color: "red", size: 2, count: 1, ...o });
export const sameTok = (a, b) => a.shape === b.shape && a.color === b.color && a.size === b.size && a.count === b.count;
export const tokKey = (t) => `${t.shape}/${t.color}/${t.size}/${t.count}`;


// ---------- え ----------
const SHAPE_PATH = {
  circle: '<circle cx="20" cy="20" r="16"/>',
  triangle: '<path d="M20 4 L36.5 34 L3.5 34 Z"/>',
  square: '<rect x="5" y="5" width="30" height="30" rx="4"/>',
  star: '<path d="M20 3 L24.7 14.6 L37 15.2 L27.4 23.1 L30.6 35.2 L20 28.3 L9.4 35.2 L12.6 23.1 L3 15.2 L15.3 14.6 Z"/>',
  heart: '<path d="M20 35 C6 25 2 17 7 10 C11 5 18 6 20 12 C22 6 29 5 33 10 C38 17 34 25 20 35 Z"/>',
};
const SCALE = [0.42, 0.62, 0.82, 1];
const POS = { 1: [[20, 20]], 2: [[12, 20], [28, 20]], 3: [[12, 13], [28, 13], [20, 28]], 4: [[12, 12], [28, 12], [12, 28], [28, 28]], 5: [[11, 11], [29, 11], [20, 20], [11, 29], [29, 29]], 6: [[10, 12], [20, 12], [30, 12], [10, 28], [20, 28], [30, 28]] };
const hex = (id) => COLORS.find((c) => c.id === id).hex;

/** トークンの え（SVG） */
export function tokSVG(t) {
  const fill = `fill="${hex(t.color)}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"`;
  const n = Math.min(t.count || 1, 6);
  const s = n > 1 ? (n > 4 ? 0.3 : 0.4) : SCALE[t.size];
  const body = POS[n].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-20 -20)" ${fill}>${SHAPE_PATH[t.shape]}</g>`).join("");
  return `<svg class="tok" viewBox="0 0 40 40" aria-hidden="true">${body}</svg>`;
}
