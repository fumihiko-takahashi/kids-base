// 絵（アイコン）を かく ための みじかい 道具。viewBox は 0 0 64 64。
// かきかた：ふちどりなし。左上から 光が あたる（右下を こく、左上に つや）。
const xy = (x) => (x ? ` ${x}` : "");
/** ぬった かたち */
export const p = (d, f, x) => `<path d="${d}" fill="${f}"${xy(x)}/>`;
/** 線 */
export const l = (d, s, w = 1.5, x) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${xy(x)}/>`;
/** まる・だえん（a: かたむき）・四角 */
export const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
export const e = (x, y, rx, ry, f, a = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${a ? ` transform="rotate(${a} ${x} ${y})"` : ""}/>`;
export const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${rx ? ` rx="${rx}"` : ""}/>`;
export const g = (t, ...b) => `<g transform="${t}">${b.join("")}</g>`;
/** くりかえし */
export const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export const at = (list, fn) => list.map((a, i) => fn(...a, i)).join("");
/** 物の 絵（はいけい なし）／けしきの 絵（かどの まるい はいけい） */
export const obj = (...b) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${b.join("")}</svg>`;
export const scene = (bg, ...b) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="border-radius:14%">${r(0, 0, 64, 64, bg)}${b.join("")}</svg>`;

// ---------- しぜん ----------
export const SKY = "#cfe9fb", GRASS = "#8ccb6b", SEA = "#4fa3e0", WAVE = "#b5defa";
export const waves = (ys, s = WAVE, w = 1.3) => ys.map(([x, y, n = 1]) => l(`M${x} ${y} ${"q3 -2 6 0 t6 0 ".repeat(n)}`, s, w)).join("");
export const cloud = (x, y, k = 1, f = "#fff") => g(`translate(${x} ${y}) scale(${k})`, c(0, 0, 4, f), c(5.5, -2.5, 5, f), c(11, 0, 4, f), r(0, -1, 11, 5, f));
export const steam = (xs, y, s = "#d9dde2") => xs.map((x) => l(`M${x} ${y} q-3 -3 0 -6 t0 -6`, s, 2.2)).join("");
/** 松の 木 */
export const pine = (x, y, k = 1) => g(`translate(${x} ${y}) scale(${k})`, l("M0 0 Q-3 -6 1 -10 Q3 -13 1 -17", "#7a5233", 2.6), e(-4, -9, 6.5, 2.8, "#2f7d46"), e(5, -13, 6.5, 2.8, "#388c50"), e(0, -18, 7, 3.2, "#2f7d46"), e(-1, -19, 5, 1.6, "#5cab6b"));
/** 杉の 木 */
export const cedar = (x, y, k = 1, f = "#2f7d46", f2 = "#25663a") => g(`translate(${x} ${y}) scale(${k})`, r(-1.3, -5, 2.6, 5, "#7a5233"), p("M0 -30 L-8 -14 L-4.5 -14 L-10 -4 L10 -4 L4.5 -14 L8 -14Z", f), p("M0 -30 L8 -14 L4.5 -14 L10 -4 L0 -4Z", f2));
/** 花（5まいの 花びら） */
export const flower = (x, y, k, f, m = "#ffd54a", a = 0) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, rep(5, (i) => e(0, -2.6, 1.9, 2.6, f, 0).replace("/>", ` transform="rotate(${i * 72})"/>`)), c(0, 0, 1.4, m));

// ---------- 食器 ----------
/** どんぶり。soup: 汁の 色 / top: のせる もの（ふちは y=26 を まん中に した だえん） */
export const bowl = ({ f = "#e5443b", d = "#b92f2a", rim = f, soup = "#c98a4b", band = "" }, ...top) => [
  r(23, 55, 18, 5, d, 1.5), p("M4 27 Q5 50 22 57 L42 57 Q59 50 60 27Z", f), p("M44 30 Q46 48 32 57 L42 57 Q59 50 60 27Z", d), band,
  e(32, 27, 28, 11.5, rim), e(32, 27.6, 25, 9.4, soup), ...top].join("");
export const sticks = (x = 40, y = 24) => l(`M${x} ${y} L${x + 14} ${y - 21}`, "#a86f3d", 2.2) + l(`M${x + 4} ${y + 1} L${x + 19} ${y - 19}`, "#c98e56", 2.2);
/** お皿（まん中 cy） */
export const plate = (cy = 46, rx = 29, f = "#f4f1ec", d = "#d3cdc2") => e(32, cy + 2.2, rx, rx * 0.36, d) + e(32, cy, rx, rx * 0.34, f) + e(32, cy + 0.6, rx * 0.74, rx * 0.22, "#e6e1d8");
/** ねぎ */
export const negi = (...pts) => pts.map(([x, y]) => c(x, y, 1.5, "#6cc04a") + c(x, y, 0.6, "#d8f2c2")).join("");
/** 湯気の たつ 土なべ・鉄なべ */
export const pot = ({ f = "#4a4f58", d = "#33373e", soup = "#c9945a" }, ...top) => [
  r(0.5, 28, 9, 5, d, 2.5), r(54.5, 28, 9, 5, d, 2.5), p("M5 30 L9 53 Q10 59 18 59 L46 59 Q54 59 55 53 L59 30Z", f), p("M46 32 Q48 50 38 59 L46 59 Q54 59 55 53 L59 30Z", d),
  e(32, 30, 27, 10.5, d), e(32, 30.4, 24.5, 8.8, soup), ...top].join("");
