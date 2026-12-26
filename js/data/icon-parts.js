// アイコンの ぶひん（いろや かたちを かえて つかいまわす）。viewBox は 0 0 64 64。
// てーすと：ふちどり なしの ひらたい いろ ＋ すこしの かげ（えもじに あわせる）

export const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// ---------- はいけい ----------
export const ground = (c = "#7fbf6a", y = 56) => `<rect x="0" y="${y}" width="64" height="${64 - y}" fill="${c}"/>`;
export const sky = (c = "#cfe9fb", h = 64) => `<rect x="0" y="0" width="64" height="${h}" fill="${c}"/>`;
export const water = (y = 48, c = "#5aa9e6") =>
  `<rect x="0" y="${y}" width="64" height="${64 - y}" fill="${c}"/><path d="M0 ${y + 6} Q8 ${y + 4} 16 ${y + 6} T32 ${y + 6} T48 ${y + 6} T64 ${y + 6}" stroke="#a7d7f5" stroke-width="1.5" fill="none"/>`;
export const sun = (x = 51, y = 12, r = 6, c = "#ffd34d") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
export const cloud = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="5" fill="#fff"/><circle cx="6" cy="-2" r="6" fill="#fff"/><circle cx="12" cy="0" r="5" fill="#fff"/><rect x="0" y="0" width="12" height="5" fill="#fff"/></g>`;

// ---------- たてもの ----------
/** にほんの おしろ */
export function castle({ wall = "#f6f3ec", roof = "#5b6573", gold = false, base = "#b8b2a6", shade = "#e6e1d6", hill = null, stone = false, win = "#3d3a36", shachi = false } = {}) {
  const g = gold ? "#e8b923" : roof;
  return svg(`
    ${hill ? `<path d="M0 64 L0 50 Q20 36 32 40 Q46 36 64 50 L64 64Z" fill="${hill}"/>` : ""}
    <path d="M8 60 L13 46 L51 46 L56 60Z" fill="${base}"/>
    ${stone ? `<path d="M10 54 L54 54 M12 50 L52 50 M20 46 L18 60 M32 46 L32 60 M44 46 L46 60" stroke="#8e887c" stroke-width="1"/>` : ""}
    <rect x="15" y="35" width="34" height="11" fill="${wall}"/>
    <rect x="34" y="35" width="15" height="11" fill="${shade}"/>
    <path d="M9 37 Q14 37 16 33 L48 33 Q50 37 55 37 L49 34 L15 34Z" fill="${roof}"/>
    <rect x="19" y="25" width="26" height="9" fill="${wall}"/>
    <rect x="34" y="25" width="11" height="9" fill="${shade}"/>
    <path d="M13 27 Q18 27 20 23 L44 23 Q46 27 51 27 L45 24 L19 24Z" fill="${roof}"/>
    <path d="M26 23 L32 17 L38 23Z" fill="${roof}"/>
    <rect x="23" y="15" width="18" height="8" fill="${wall}"/>
    <path d="M18 16 Q22 16 24 12 L40 12 Q42 16 46 16 L41 13 L23 13Z" fill="${roof}"/>
    ${shachi
      ? `<path d="M22 12 Q18 9 20 4 Q24 6 24 12Z M42 12 Q46 9 44 4 Q40 6 40 12Z" fill="#e8b923"/>`
      : `<path d="M24 12 L22 8 M40 12 L42 8" stroke="${g}" stroke-width="2.4" stroke-linecap="round"/>`}
    <g fill="${win}"><rect x="20" y="39" width="3" height="3"/><rect x="27" y="39" width="3" height="3"/><rect x="36" y="39" width="3" height="3"/><rect x="43" y="39" width="3" height="3"/>
    <rect x="25" y="28" width="3" height="3"/><rect x="36" y="28" width="3" height="3"/><rect x="30" y="18" width="4" height="3"/></g>`);
}

/** とりい */
export function torii({ color = "#e2453b", bg = "", rows = 1 } = {}) {
  let t = "";
  for (let i = rows - 1; i >= 0; i--) {
    const s = 1 - i * 0.18, dx = 32 - 32 * s + i * 4, dy = 6 * i;
    t += `<g transform="translate(${dx} ${dy}) scale(${s})" opacity="${1 - i * 0.12}">
      <rect x="15" y="20" width="5" height="40" fill="${color}"/><rect x="44" y="20" width="5" height="40" fill="${color}"/>
      <path d="M6 12 Q32 18 58 12 L56 18 Q32 22 8 18Z" fill="#2d2a28"/>
      <rect x="10" y="17" width="44" height="4" fill="${color}"/>
      <rect x="12" y="26" width="40" height="4" fill="${color}"/>
      <rect x="30" y="21" width="4" height="5" fill="${color}"/></g>`;
  }
  return svg(bg + t);
}

/** じんじゃ・おてらの たてもの（かわら やね） */
export function shrine({ wall = "#e2453b", roof = "#4a4e57", base = "#d6cfc2", gold = false } = {}) {
  return svg(`
    <rect x="6" y="54" width="52" height="6" fill="${base}"/>
    <rect x="14" y="34" width="36" height="20" fill="${wall}"/>
    <path d="M18 34 L18 54 M26 34 L26 54 M38 34 L38 54 M46 34 L46 54" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
    <rect x="26" y="40" width="12" height="14" fill="#f2e6c8"/>
    <path d="M2 36 Q12 34 16 22 L48 22 Q52 34 62 36 L56 38 Q32 33 8 38Z" fill="${roof}"/>
    <path d="M16 22 L48 22" stroke="${gold ? "#e8b923" : "#2d2a28"}" stroke-width="2.4"/>`);
}

/** ごじゅうのとう */
export function pagoda({ wall = "#d9603b", roof = "#4a3a2a", bg = "" } = {}) {
  let t = "";
  for (let i = 0; i < 5; i++) {
    const y = 50 - i * 9, w = 34 - i * 4;
    t += `<rect x="${32 - (w - 14) / 2}" y="${y - 3}" width="${w - 14}" height="${6}" fill="${wall}"/>
      <path d="M${32 - w / 2} ${y + 1} L${32 + w / 2} ${y + 1} L${32 + w / 2 - 5} ${y - 4} L${32 - w / 2 + 5} ${y - 4}Z" fill="${roof}"/>`;
  }
  return svg(`${bg}<rect x="27" y="51" width="10" height="9" fill="${wall}"/>${t}<rect x="31.2" y="2" width="1.6" height="12" fill="#b8892f"/><circle cx="32" cy="6" r="1.4" fill="#b8892f"/><circle cx="32" cy="9.5" r="1.4" fill="#b8892f"/>`);
}

/** つりばし（ロープは 塔の 上から、まん中は ゆるく たれ、りょうはしは 橋の はしへ ななめに おりる） */
export function suspensionBridge({ tower = "#9fb3c8", cable = "#5b6573", bg = water(48) } = {}) {
  const mid = (x) => 32 - 20 * ((x - 32) / 17) ** 2, side = (x) => 12 + 25 * ((x - 49) / 15) ** 0.85; // ロープの 高さ
  const hang = [18, 21, 24, 27, 30, 34, 37, 40, 43, 46].map((x) => [x, mid(x)]).concat([52, 56, 60].flatMap((x) => [[x, side(x)], [64 - x, side(x)]]));
  return svg(`${sky()}${bg}
    <path d="M12 38 L18 38 L18 54 L12 54Z M46 38 L52 38 L52 54 L46 54Z" fill="#8a97a6"/>
    <path d="${hang.map(([x, y]) => `M${x} ${y.toFixed(1)} L${x} 38`).join(" ")}" stroke="${cable}" stroke-width=".8"/>
    <rect x="0" y="37" width="64" height="4" fill="#7c8794"/>
    <path d="M13 8 L13 40 M17 8 L17 40 M47 8 L47 40 M51 8 L51 40" stroke="${tower}" stroke-width="2.2"/><path d="M13 10 L17 10 M13 18 L17 18 M13 26 L17 26 M47 10 L51 10 M47 18 L51 18 M47 26 L51 26" stroke="${tower}" stroke-width="1.6"/>
    <path d="M0 37 Q9 25 15 12 Q32 52 49 12 Q55 25 64 37" stroke="${cable}" stroke-width="2" fill="none"/>`);
}

// ---------- しぜん ----------
export function mountain({ color = "#6f8fa8", shade = "#5a7a92", snow = true, bg = sky(), front = "" } = {}) {
  return svg(`${bg}
    <path d="M2 56 L32 10 L62 56Z" fill="${color}"/>
    <path d="M32 10 L62 56 L40 56Z" fill="${shade}"/>
    ${snow ? `<path d="M23 24 L32 10 L41 24 L37 22 L34 26 L30 22 L27 25Z" fill="#fff"/>` : ""}
    ${front}${ground("#7fbf6a", 54)}`);
}
export function fuji({ bg = sky(), front = "" } = {}) {
  return svg(`${bg}
    <path d="M0 52 L24 16 Q32 12 40 16 L64 52Z" fill="#4f7fb3"/>
    <path d="M32 14 Q36 14 40 16 L64 52 L44 52Z" fill="#3f6b9b"/>
    <path d="M17 27 L24 16 Q32 12 40 16 L47 27 L42 25 L38 29 L33 25 L28 29 L23 25Z" fill="#fff"/>
    ${front}`);
}
export function volcano({ color = "#7a6a5c", shade = "#655649", smoke = true, bg = sky(), front = "" } = {}) {
  return svg(`${bg}
    ${smoke ? `<circle cx="34" cy="12" r="6" fill="#d9d9d9"/><circle cx="41" cy="7" r="5" fill="#e6e6e6"/><circle cx="28" cy="8" r="4" fill="#ececec"/>` : ""}
    <path d="M2 56 L24 20 L40 20 L62 56Z" fill="${color}"/>
    <path d="M32 20 L40 20 L62 56 L42 56Z" fill="${shade}"/>
    <path d="M24 20 Q32 24 40 20" stroke="#4d4036" stroke-width="2" fill="none"/>
    ${front}`);
}
export function waterfall({ rock = "#7d8a72", rockShade = "#6a7660", leaf = "#5fae5a", accent = "" } = {}) {
  return svg(`${sky()}
    <path d="M0 64 L0 10 Q8 6 16 10 L22 64Z" fill="${rock}"/>
    <path d="M42 64 L48 10 Q56 6 64 10 L64 64Z" fill="${rockShade}"/>
    <rect x="20" y="8" width="24" height="46" fill="#bfe6fb"/>
    <path d="M24 8 L24 52 M30 8 L30 54 M36 8 L36 54 M41 8 L41 52" stroke="#e9f7ff" stroke-width="2"/>
    <ellipse cx="32" cy="56" rx="20" ry="6" fill="#ffffff"/>
    <rect x="0" y="58" width="64" height="6" fill="#5aa9e6"/>
    <circle cx="6" cy="10" r="7" fill="${leaf}"/><circle cx="58" cy="9" r="7" fill="${leaf}"/>
    ${accent}`);
}
export function lake({ hill = "#6fae5f", hill2 = "#5a9a4c", far = "" } = {}) {
  return svg(`${sky()}${far}
    <path d="M0 40 Q14 24 26 34 Q40 20 64 36 L64 44 L0 44Z" fill="${hill}"/>
    <path d="M30 32 Q44 22 64 36 L64 44 L36 44Z" fill="${hill2}"/>
    ${water(42, "#3f8fd2")}`);
}
export function islands({ tree = "#3f8f4a", rock = "#a89f8e", count = 3, bg = sky() } = {}) {
  const pos = [[14, 44, 9], [36, 40, 12], [54, 46, 7], [26, 50, 6]].slice(0, count);
  return svg(`${bg}${water(40)}${pos.map(([x, y, r]) => `<path d="M${x - r} ${y + 3} Q${x} ${y - r * 0.6} ${x + r} ${y + 3}Z" fill="${rock}"/><circle cx="${x}" cy="${y - r * 0.55}" r="${r * 0.55}" fill="${tree}"/>`).join("")}`);
}
export function beach({ sand = "#f2dc9b", sea = "#3fb6d9", palm = true, rocks = false } = {}) {
  return svg(`${sky()}${sun(50, 12)}
    <rect x="0" y="30" width="64" height="18" fill="${sea}"/>
    <path d="M0 36 Q16 33 32 36 T64 36" stroke="#9fe0f2" stroke-width="1.5" fill="none"/>
    <path d="M0 44 Q32 38 64 46 L64 64 L0 64Z" fill="${sand}"/>
    ${palm ? `<path d="M14 58 Q16 40 20 28" stroke="#8a6533" stroke-width="3" fill="none"/><path d="M20 28 Q10 24 6 30 M20 28 Q24 20 32 24 M20 28 Q12 18 10 18 M20 28 Q28 28 30 34" stroke="#3f9a4a" stroke-width="4" fill="none" stroke-linecap="round"/>` : ""}
    ${rocks ? `<path d="M34 36 Q38 22 44 36Z M46 36 Q50 26 54 36Z" fill="#f4f1ea"/>` : ""}`);
}
export function tree({ leaf = "#3f8f4a", leaf2 = "#5fae5a", trunk = "#8a6533", bg = "" } = {}) {
  return svg(`${bg}<rect x="28" y="38" width="8" height="20" fill="${trunk}"/><circle cx="32" cy="24" r="18" fill="${leaf}"/><circle cx="24" cy="20" r="9" fill="${leaf2}"/><circle cx="40" cy="28" r="8" fill="${leaf2}"/>${ground("#7fbf6a", 56)}`);
}
export function flowerField({ petal = "#ff8fb1", center = "#ffd34d", bg = sky() } = {}) {
  let f = "";
  const spots = [[8, 50], [20, 46], [32, 52], [44, 47], [56, 51], [14, 58], [27, 59], [39, 59], [51, 58], [3, 58], [61, 44]];
  for (const [x, y] of spots) f += `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-3" rx="2.2" ry="3.2" fill="${petal}" transform="rotate(${a})"/>`).join("")}<circle r="1.6" fill="${center}"/></g>`;
  return svg(`${bg}<path d="M0 40 Q32 30 64 40 L64 64 L0 64Z" fill="#7fbf6a"/>${f}`);
}

// ---------- たべもの ----------
/** めんの おわん。toppings: "egg","naruto","chashu","negi","nori","shrimp","ice","kimchi","veg","clam","daikon","beef" */
export function noodleBowl({ soup = "#e8b56a", noodle = "#f6df9a", bowl = "#e2453b", bowl2 = "#c9372f", toppings = [], thick = false, plate = false } = {}) {
  const T = {
    egg: `<ellipse cx="22" cy="28" rx="6" ry="4" fill="#fff"/><ellipse cx="22" cy="28" rx="3" ry="2.2" fill="#f5a623"/>`,
    naruto: `<ellipse cx="42" cy="27" rx="5.5" ry="3.6" fill="#fff"/><path d="M40 27 Q42 25 44 27 Q42 29 41 27" stroke="#ff7a9a" stroke-width="1.2" fill="none"/>`,
    chashu: `<ellipse cx="32" cy="25" rx="8" ry="4" fill="#b5794c"/><ellipse cx="32" cy="25" rx="5" ry="2.4" fill="#d9a074"/>`,
    negi: `<g fill="#57b34d"><circle cx="28" cy="31" r="1.2"/><circle cx="31" cy="32" r="1.2"/><circle cx="36" cy="31" r="1.2"/><circle cx="26" cy="29" r="1.2"/><circle cx="38" cy="29" r="1.2"/></g>`,
    nori: `<rect x="44" y="18" width="7" height="12" fill="#22352a" transform="rotate(12 47 24)"/>`,
    shrimp: `<path d="M38 30 Q44 24 48 28 Q44 30 40 33Z" fill="#ff8a5c"/>`,
    ice: `<rect x="36" y="22" width="6" height="6" rx="1" fill="#e6f6ff" stroke="#b7e3fa" stroke-width=".8"/>`,
    kimchi: `<path d="M24 26 Q28 22 32 26 Q28 29 24 26Z" fill="#e2453b"/>`,
    veg: `<path d="M20 27 Q24 23 28 27Z M34 30 Q38 26 42 30Z" fill="#6cc04a"/><circle cx="31" cy="25" r="2" fill="#ff9f43"/>`,
    clam: `<path d="M40 30 Q44 24 48 30Z" fill="#8a7a6a"/>`,
    daikon: `<ellipse cx="32" cy="26" rx="7" ry="3" fill="#f4f1ea"/>`,
    beef: `<path d="M18 26 Q26 22 34 26 Q26 29 18 26Z" fill="#a85a3a"/>`,
  };
  const n = thick ? 3 : 2;
  return svg(`
    ${plate ? `<ellipse cx="32" cy="50" rx="28" ry="8" fill="#9aa5b1"/>` : ""}
    <path d="M6 30 Q6 56 32 56 Q58 56 58 30Z" fill="${bowl}"/>
    <path d="M32 30 L58 30 Q58 56 32 56Z" fill="${bowl2}"/>
    <ellipse cx="32" cy="30" rx="26" ry="8" fill="${soup}"/>
    <path d="M12 31 Q20 27 28 31 T44 31 T54 30 M14 33 Q22 29 30 33 T46 33" stroke="${noodle}" stroke-width="${n}" fill="none"/>
    ${toppings.map((t) => T[t] || "").join("")}
    <rect x="44" y="6" width="2.2" height="28" rx="1" fill="#c49a6c" transform="rotate(18 45 20)"/><rect x="48" y="6" width="2.2" height="28" rx="1" fill="#b5895a" transform="rotate(22 49 20)"/>`);
}
/** おなべ */
export function pot({ soup = "#d9a074", items = "", pot = "#4a4e57" } = {}) {
  return svg(`<path d="M6 30 L58 30 L54 54 Q32 60 10 54Z" fill="${pot}"/><rect x="2" y="30" width="8" height="4" rx="2" fill="${pot}"/><rect x="54" y="30" width="8" height="4" rx="2" fill="${pot}"/>
    <ellipse cx="32" cy="30" rx="26" ry="7" fill="${soup}"/>${items}
    <path d="M22 18 Q20 12 24 8 M32 16 Q30 10 34 6 M42 18 Q40 12 44 8" stroke="#dcdcdc" stroke-width="2" fill="none" stroke-linecap="round"/>`);
}
/** おさら に のった もの */
export function plateOf(food, { plate = "#f4f1ea", rim = "#d8d2c4" } = {}) {
  return svg(`<ellipse cx="32" cy="46" rx="28" ry="10" fill="${rim}"/><ellipse cx="32" cy="44" rx="26" ry="8" fill="${plate}"/>${food}`);
}
export const meat = ({ color = "#c2553b", fat = "#f4d9c8", marbled = false } = {}) =>
  plateOf(`<path d="M12 40 Q10 26 28 24 Q48 22 52 34 Q54 44 36 46 Q16 48 12 40Z" fill="${color}"/>
    ${marbled ? `<path d="M18 32 Q26 30 30 36 M34 30 Q40 32 44 38 M22 40 Q30 38 34 42" stroke="${fat}" stroke-width="1.6" fill="none"/>` : `<path d="M14 38 Q16 30 26 28" stroke="${fat}" stroke-width="3" fill="none"/>`}`);
export function fish({ body = "#7fa9c9", belly = "#dbe9f3", fin = "#5f8fb3", stripes = "", eye = "#1d1d1d", flip = false } = {}) {
  return svg(`<g${flip ? ' transform="translate(64 0) scale(-1 1)"' : ""}>
    <path d="M50 32 L62 22 L60 32 L62 42Z" fill="${fin}"/>
    <path d="M4 32 Q16 16 36 18 Q50 20 52 32 Q50 44 36 46 Q16 48 4 32Z" fill="${body}"/>
    <path d="M6 33 Q18 44 36 44 Q48 42 51 34 Q30 38 6 33Z" fill="${belly}"/>
    ${stripes}
    <path d="M26 18 Q32 10 40 19Z" fill="${fin}"/>
    <circle cx="14" cy="29" r="2.6" fill="#fff"/><circle cx="13.5" cy="29" r="1.5" fill="${eye}"/></g>`);
}
export function roundFruit({ color = "#e2453b", shade = "#c62f2a", leaf = "#4caf50", stem = "#7a5230", shine = true, r = 22, dots = "" } = {}) {
  return svg(`<circle cx="32" cy="36" r="${r}" fill="${color}"/><path d="M32 ${36 - r} A${r} ${r} 0 0 1 32 ${36 + r} Q${32 + r * 0.6} 36 32 ${36 - r}Z" fill="${shade}" opacity=".55"/>
    ${dots}${shine ? `<ellipse cx="${32 - r * 0.45}" cy="${36 - r * 0.4}" rx="${r * 0.22}" ry="${r * 0.14}" fill="#fff" opacity=".6"/>` : ""}
    <path d="M32 ${36 - r} Q31 ${30 - r} 33 ${26 - r * 0.6}" stroke="${stem}" stroke-width="2.4" fill="none"/>
    <path d="M33 ${32 - r} Q42 ${22 - r * 0.4} 48 ${30 - r * 0.6} Q40 ${34 - r * 0.6} 33 ${32 - r}Z" fill="${leaf}"/>`);
}

// ---------- ひと・どうぶつ ----------
/** おどる ひと（きもの） */
export function dancer({ robe = "#3c79d6", robe2 = "#2f63b5", hat = "", item = "", obi = "#f2c94c", face = "#f8dcc0" } = {}) {
  return svg(`
    <path d="M22 62 L26 34 L38 34 L44 62Z" fill="${robe}"/>
    <path d="M32 34 L38 34 L44 62 L32 62Z" fill="${robe2}"/>
    <rect x="25" y="40" width="14" height="5" fill="${obi}"/>
    <path d="M26 36 L12 22 M38 36 L52 22" stroke="${robe}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="11" cy="21" r="3" fill="${face}"/><circle cx="53" cy="21" r="3" fill="${face}"/>
    <circle cx="32" cy="26" r="8" fill="${face}"/>
    <path d="M24 24 Q24 16 32 16 Q40 16 40 24 Q36 20 32 21 Q28 20 24 24Z" fill="#2d2a28"/>
    ${hat}${item}`);
}
/** おめん */
export function mask({ face = "#e2453b", shade = "#c62f2a", hair = "#f4f1ea", horns = false, nose = false, teeth = true, eyes = "#f2c94c" } = {}) {
  return svg(`
    <path d="M6 30 Q2 6 20 4 Q32 0 44 4 Q62 6 58 30 Q62 50 50 58 L14 58 Q2 50 6 30Z" fill="${hair}"/>
    ${horns ? `<path d="M18 12 L14 0 L24 10Z M46 12 L50 0 L40 10Z" fill="#f2e6c8"/>` : ""}
    <path d="M14 22 Q14 10 32 10 Q50 10 50 22 L50 40 Q50 56 32 56 Q14 56 14 40Z" fill="${face}"/>
    <path d="M32 10 Q50 10 50 22 L50 40 Q50 56 32 56Z" fill="${shade}" opacity=".5"/>
    <path d="M18 22 L28 26 M46 22 L36 26" stroke="#1d1d1d" stroke-width="3" stroke-linecap="round"/>
    <circle cx="24" cy="30" r="4" fill="${eyes}"/><circle cx="40" cy="30" r="4" fill="${eyes}"/>
    <circle cx="24" cy="30" r="1.8" fill="#1d1d1d"/><circle cx="40" cy="30" r="1.8" fill="#1d1d1d"/>
    ${nose ? `<path d="M32 30 Q40 40 32 42 Q30 36 32 30Z" fill="${shade}"/>` : `<ellipse cx="32" cy="38" rx="3" ry="2.4" fill="${shade}"/>`}
    <path d="M22 46 Q32 52 42 46" stroke="#1d1d1d" stroke-width="2.4" fill="#5a1a1a"/>
    ${teeth ? `<path d="M24 46 L26 50 L28 47 M36 47 L38 50 L40 46" fill="#fff"/>` : ""}`);
}
