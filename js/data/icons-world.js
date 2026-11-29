// せかいちず の アイコン（くにの ゆうめいな もの・ものしり）。ぶひんは icon-parts.js
import {
  svg, ground, sky, water, sun, cloud, castle, mountain, waterfall, lake, islands, beach,
  noodleBowl, pot, plateOf, meat, fish, roundFruit, dancer,
} from "./icon-parts.js";
import { JAPAN_ICONS } from "./icons-japan.js";

const person = ({ skin = "#f8dcc0", hair = "#2d2a28", body = "#3c79d6", body2 = "#2f63b5", extra = "" } = {}) => `
  <path d="M18 62 L22 38 L42 38 L46 62Z" fill="${body}"/><path d="M32 38 L42 38 L46 62 L32 62Z" fill="${body2}"/>
  <circle cx="32" cy="26" r="10" fill="${skin}"/><path d="M22 24 Q22 14 32 14 Q42 14 42 24 Q37 19 32 20 Q27 19 22 24Z" fill="${hair}"/>
  <circle cx="28" cy="27" r="1.4" fill="#1d1d1d"/><circle cx="36" cy="27" r="1.4" fill="#1d1d1d"/><path d="M29 31 Q32 33 35 31" stroke="#1d1d1d" stroke-width="1.2" fill="none"/>${extra}`;

export const WORLD_ICONS = {
  // ================= くにの ゆうめいな もの =================
  "kimchi": plateOf(`<path d="M12 42 Q10 28 22 26 Q34 20 44 26 Q54 30 52 40 Q46 48 32 48 Q16 48 12 42Z" fill="#e2453b"/>
    <path d="M18 36 Q26 30 34 34 M30 40 Q38 34 46 38 M20 42 Q28 40 34 44" stroke="#f6e3b4" stroke-width="3" fill="none"/>
    <g fill="#b71c1c"><circle cx="24" cy="32" r="1.2"/><circle cx="40" cy="30" r="1.2"/><circle cx="36" cy="42" r="1.2"/></g>`),
  "panda": svg(`
    <circle cx="14" cy="16" r="9" fill="#1d1d1d"/><circle cx="50" cy="16" r="9" fill="#1d1d1d"/>
    <circle cx="32" cy="36" r="25" fill="#ffffff"/><circle cx="32" cy="36" r="25" fill="none" stroke="#e6e6e6" stroke-width="1.4"/>
    <ellipse cx="22" cy="34" rx="7" ry="9" fill="#1d1d1d" transform="rotate(-20 22 34)"/><ellipse cx="42" cy="34" rx="7" ry="9" fill="#1d1d1d" transform="rotate(20 42 34)"/>
    <circle cx="23" cy="33" r="2.6" fill="#fff"/><circle cx="41" cy="33" r="2.6" fill="#fff"/><circle cx="23.5" cy="33" r="1.4" fill="#1d1d1d"/><circle cx="40.5" cy="33" r="1.4" fill="#1d1d1d"/>
    <ellipse cx="32" cy="45" rx="4" ry="3" fill="#1d1d1d"/><path d="M28 50 Q32 53 36 50" stroke="#1d1d1d" stroke-width="1.6" fill="none"/>`),
  "curry": svg(`
    <ellipse cx="32" cy="44" rx="30" ry="14" fill="#d8d2c4"/><ellipse cx="32" cy="42" rx="28" ry="12" fill="#fbf9f4"/>
    <path d="M6 42 Q8 30 30 30 Q34 42 30 54 Q8 54 6 42Z" fill="#ffffff"/><g fill="#efebe3"><ellipse cx="14" cy="38" rx="2" ry="1"/><ellipse cx="20" cy="44" rx="2" ry="1"/><ellipse cx="22" cy="36" rx="2" ry="1"/></g>
    <path d="M30 30 Q56 30 58 42 Q56 54 30 54 Q34 42 30 30Z" fill="#c8811f"/>
    <rect x="38" y="36" width="6" height="5" rx="1" fill="#ff9800"/><rect x="46" y="42" width="5" height="5" rx="1" fill="#f6e3b4"/><rect x="38" y="45" width="5" height="4" rx="1" fill="#a85a3a"/>`),
  "elephant": svg(`${ground("#a5d66b", 56)}
    <path d="M10 44 Q8 24 28 22 L40 22 Q48 22 50 30 Q56 32 56 42 Q56 50 54 56 L50 56 Q50 50 48 46 Q46 52 46 56 L40 56 L40 46 L24 46 L24 56 L18 56 L18 46 Q12 48 10 44Z" fill="#9aa5b1"/>
    <path d="M44 28 Q36 26 34 36 Q38 42 46 40Z" fill="#b8c1cc"/>
    <path d="M52 34 Q60 40 58 50 Q56 56 60 58" stroke="#9aa5b1" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="30" r="1.6" fill="#1d1d1d"/><path d="M54 38 L60 36" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`),
  "komodo": svg(`${ground("#d9c38a", 52)}
    <path d="M4 48 Q10 42 20 42 L40 40 Q50 38 58 42 Q62 46 56 48 L44 48 Q30 52 20 50 Q10 54 4 48Z" fill="#7a7a5a"/>
    <path d="M20 42 Q30 36 40 40 L44 48 Q30 52 20 50Z" fill="#6a6a4a"/>
    <path d="M22 48 L18 58 M30 50 L32 60 M42 48 L40 58 M50 46 L54 56" stroke="#6a6a4a" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="54" cy="42" r="1.4" fill="#1d1d1d"/><path d="M60 46 L64 46 L64 48" stroke="#e2453b" stroke-width="1.4" fill="none"/>
    <g fill="#8a8a6a"><circle cx="26" cy="44" r="1"/><circle cx="34" cy="43" r="1"/><circle cx="40" cy="44" r="1"/></g>`),
  "croissant": svg(`
    <path d="M6 44 Q4 30 14 26 Q20 34 24 44 Q14 50 6 44Z" fill="#d99a3a"/>
    <path d="M58 44 Q60 30 50 26 Q44 34 40 44 Q50 50 58 44Z" fill="#d99a3a"/>
    <path d="M14 26 Q20 14 32 14 Q44 14 50 26 Q46 40 40 44 L24 44 Q18 40 14 26Z" fill="#e8b04f"/>
    <path d="M20 22 Q24 34 26 44 M32 16 L32 44 M44 22 Q40 34 38 44" stroke="#c4822a" stroke-width="2" fill="none"/>`),
  "pretzel": svg(`
    <path d="M32 54 Q8 54 8 32 Q8 12 24 14 Q36 16 32 30 Q28 44 18 48 M32 54 Q56 54 56 32 Q56 12 40 14 Q28 16 32 30 Q36 44 46 48" stroke="#a8541f" stroke-width="8" fill="none" stroke-linecap="round"/>
    <g fill="#fff"><circle cx="14" cy="24" r="1.2"/><circle cx="24" cy="16" r="1.2"/><circle cx="50" cy="24" r="1.2"/><circle cx="40" cy="16" r="1.2"/><circle cx="20" cy="50" r="1.2"/><circle cx="44" cy="50" r="1.2"/><circle cx="32" cy="30" r="1.2"/></g>`),
  "pizza": svg(`
    <path d="M32 60 L4 10 Q32 0 60 10Z" fill="#f2c45a"/><path d="M4 10 Q32 0 60 10 L58 14 Q32 4 6 14Z" fill="#d99a3a"/>
    <path d="M32 54 L9 14 Q32 6 55 14Z" fill="#f6d77a"/>
    ${[[24, 20], [38, 22], [30, 34], [22, 28], [34, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#d32f2f"/>`).join("")}
    <g fill="#4caf50"><circle cx="30" cy="22" r="1.6"/><circle cx="40" cy="30" r="1.6"/><circle cx="26" cy="38" r="1.6"/></g>`),
  "paella": svg(`
    <ellipse cx="32" cy="40" rx="30" ry="16" fill="#3d3d40"/><rect x="0" y="36" width="6" height="4" rx="2" fill="#3d3d40"/><rect x="58" y="36" width="6" height="4" rx="2" fill="#3d3d40"/>
    <ellipse cx="32" cy="38" rx="26" ry="12" fill="#f2b43a"/>
    <path d="M14 36 Q20 30 24 36Z M40 34 Q46 28 50 34Z" fill="#ff7043"/>
    <path d="M26 42 Q30 38 34 42 Q30 46 26 42Z M18 42 Q22 40 24 44Z" fill="#3d3226"/>
    <g fill="#57b34d"><circle cx="34" cy="34" r="1.6"/><circle cx="20" cy="40" r="1.6"/><circle cx="44" cy="42" r="1.6"/></g>
    <path d="M42 42 L50 40 L46 46Z" fill="#ffe082"/><g fill="#e53935"><rect x="30" y="30" width="4" height="2"/><rect x="38" y="44" width="4" height="2"/></g>`),
  "tulip": svg(`
    <path d="M32 62 L32 34" stroke="#4caf50" stroke-width="3"/><path d="M32 54 Q18 50 14 36 Q26 40 32 50Z" fill="#66bb6a"/><path d="M32 50 Q46 46 50 32 Q38 36 32 46Z" fill="#4caf50"/>
    <path d="M20 14 L26 22 L32 10 L38 22 L44 14 Q46 34 32 36 Q18 34 20 14Z" fill="#e53935"/>
    <path d="M32 10 L38 22 L44 14 Q46 34 32 36Z" fill="#c62828"/>`),
  "matryoshka": svg(`
    <path d="M32 6 Q48 6 48 22 Q54 30 52 46 Q50 60 32 60 Q14 60 12 46 Q10 30 16 22 Q16 6 32 6Z" fill="#d32f2f"/>
    <path d="M32 6 Q48 6 48 22 Q54 30 52 46 Q50 60 32 60Z" fill="#b71c1c"/>
    <ellipse cx="32" cy="20" rx="11" ry="10" fill="#fde8d0"/>
    <path d="M21 18 Q32 6 43 18 Q38 12 32 12 Q26 12 21 18Z" fill="#f2c94c"/>
    <circle cx="28" cy="20" r="1.4" fill="#1d1d1d"/><circle cx="36" cy="20" r="1.4" fill="#1d1d1d"/><circle cx="25" cy="24" r="2" fill="#ff9e9e"/><circle cx="39" cy="24" r="2" fill="#ff9e9e"/>
    <path d="M30 26 Q32 27 34 26" stroke="#d61f26" stroke-width="1.4" fill="none"/>
    <ellipse cx="32" cy="44" rx="10" ry="10" fill="#fff"/>
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="32" cy="39" rx="3" ry="4.5" fill="#f2c94c" transform="rotate(${a} 32 44)"/>`).join("")}<circle cx="32" cy="44" r="3" fill="#e53935"/>`),
  "camel": svg(`${sky()}${sun(52, 12)}${ground("#f0d293", 54)}
    <g fill="#c98a4b">
      <rect x="15" y="40" width="3.6" height="16" rx="1.6"/><rect x="21" y="40" width="3.6" height="16" rx="1.6"/>
      <rect x="35" y="40" width="3.6" height="16" rx="1.6"/><rect x="41" y="40" width="3.6" height="16" rx="1.6"/>
      <path d="M12 38 Q12 30 19 29 Q22 16 30 16 Q38 16 40 28 Q46 29 47 34 L50 22 Q51 16 56 16 L60 18 Q61 21 58 22 L55 23 L52 38 Q50 44 44 44 L18 44 Q12 44 12 38Z"/>
      <path d="M12 34 Q7 36 8 44" stroke="#c98a4b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </g>
    <path d="M24 24 Q30 19 36 24" stroke="#a96f37" stroke-width="1.4" fill="none"/>
    <circle cx="56" cy="19" r="1.3" fill="#1d1d1d"/><path d="M58.5 21.5 L60 21" stroke="#1d1d1d" stroke-width="1"/>
    <g fill="#a96f37"><ellipse cx="16.8" cy="56" rx="2.6" ry="1.4"/><ellipse cx="22.8" cy="56" rx="2.6" ry="1.4"/><ellipse cx="36.8" cy="56" rx="2.6" ry="1.4"/><ellipse cx="42.8" cy="56" rx="2.6" ry="1.4"/></g>`),
  "giraffe": svg(`${sky()}${ground("#c9d88a", 56)}
    <path d="M18 34 Q18 28 26 28 L40 28 L42 10 Q42 4 48 4 Q54 4 54 10 L48 14 L46 36 Q46 42 40 42 L40 56 L36 56 L36 44 L26 44 L26 56 L22 56 L22 42 Q18 40 18 34Z" fill="#f2c45a"/>
    <g fill="#c4822a"><rect x="22" y="31" width="5" height="4" rx="1"/><rect x="30" y="30" width="5" height="5" rx="1"/><rect x="38" y="32" width="4" height="5" rx="1"/><rect x="42" y="20" width="3" height="4" rx="1"/><rect x="43" y="12" width="3" height="3" rx="1"/><rect x="26" y="37" width="5" height="4" rx="1"/></g>
    <path d="M46 4 L46 0 M50 4 L50 0" stroke="#c4822a" stroke-width="2"/><circle cx="50" cy="8" r="1.4" fill="#1d1d1d"/>`),
  "penguin": svg(`
    <path d="M32 4 Q48 6 50 30 Q52 50 44 58 L20 58 Q12 50 14 30 Q16 6 32 4Z" fill="#2d2a28"/>
    <path d="M32 18 Q44 20 44 36 Q44 54 32 56 Q20 54 20 36 Q20 20 32 18Z" fill="#fff"/>
    <circle cx="26" cy="16" r="2" fill="#fff"/><circle cx="38" cy="16" r="2" fill="#fff"/><circle cx="26" cy="16" r="1" fill="#1d1d1d"/><circle cx="38" cy="16" r="1" fill="#1d1d1d"/>
    <path d="M28 21 L36 21 L32 26Z" fill="#ff9f43"/>
    <path d="M14 30 Q6 40 10 48 M50 30 Q58 40 54 48" stroke="#2d2a28" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M22 58 L18 62 L28 62Z M42 58 L46 62 L36 62Z" fill="#ff9f43"/>`),
  "liberty": svg(`${sky()}${water(54)}
    <path d="M22 54 L24 46 L40 46 L42 54Z" fill="#a9a399"/>
    <path d="M24 46 L26 24 L38 24 L40 46Z" fill="#6fbfa8"/><path d="M32 24 L38 24 L40 46 L32 46Z" fill="#5aa892"/>
    <circle cx="32" cy="18" r="6" fill="#6fbfa8"/>
    <path d="M26 14 L24 8 M29 12 L28 6 M32 12 L32 5 M35 12 L36 6 M38 14 L40 8" stroke="#6fbfa8" stroke-width="2"/>
    <path d="M38 26 L44 8" stroke="#6fbfa8" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 8 Q44 0 47 6 Q45 4 46 8Z" fill="#ffb300"/>
    <rect x="22" y="30" width="6" height="8" fill="#5aa892"/>`),
  "maple-syrup": svg(`
    <path d="M24 4 L40 4 L40 14 Q52 18 52 30 L52 58 L12 58 L12 30 Q12 18 24 14Z" fill="#c9771f"/>
    <path d="M32 4 L40 4 L40 14 Q52 18 52 30 L52 58 L32 58Z" fill="#b0641a"/>
    <rect x="24" y="2" width="16" height="6" rx="2" fill="#e2453b"/>
    <rect x="12" y="32" width="40" height="18" fill="#fff4e0"/>
    <path d="M32 34 L34 39 L39 37 L37 41 L42 42 L37 44 L38 48 L33 46 L32 49 L31 46 L26 48 L27 44 L22 42 L27 41 L25 37 L30 39Z" fill="#e53935"/>`),
  "taco": svg(`
    <path d="M6 50 Q6 18 32 18 Q58 18 58 50Z" fill="#f2c45a"/>
    <path d="M10 46 Q14 30 32 26 Q50 30 54 46 Q48 36 32 34 Q16 36 10 46Z" fill="#7cb342"/>
    <path d="M14 42 Q20 32 32 32 Q44 32 50 42" stroke="#a85a3a" stroke-width="5" fill="none"/>
    <g fill="#e53935"><circle cx="22" cy="34" r="2.4"/><circle cx="34" cy="30" r="2.4"/><circle cx="44" cy="34" r="2.4"/></g>
    <g fill="#ffd34d"><rect x="26" y="34" width="4" height="2"/><rect x="38" y="36" width="4" height="2"/></g>
    <path d="M6 50 Q32 46 58 50" stroke="#d99a3a" stroke-width="2" fill="none"/>`),
  "soccer": svg(`
    <defs><clipPath id="soccer-clip"><circle cx="32" cy="32" r="26"/></clipPath></defs>
    <circle cx="32" cy="32" r="26" fill="#fff"/>
    <g clip-path="url(#soccer-clip)" fill="#2b2b2b"><path d="M32.0 23.5 L40.1 29.4 L37.0 38.9 L27.0 38.9 L23.9 29.4Z"/><path d="M45.5 21.9 L37.4 16.0 L40.5 6.5 L50.5 6.5 L53.6 16.0Z"/><path d="M45.8 41.7 L48.9 32.2 L58.9 32.2 L62.0 41.7 L53.9 47.6Z"/><path d="M27.0 48.1 L37.0 48.1 L40.1 57.6 L32.0 63.5 L23.9 57.6Z"/><path d="M15.1 32.2 L18.2 41.7 L10.1 47.6 L2.0 41.7 L5.1 32.2Z"/><path d="M26.6 16.0 L18.5 21.9 L10.4 16.0 L13.5 6.5 L23.5 6.5Z"/></g>
    <path d="M32.0 23.5 L32.0 15.0 M40.1 29.4 L48.2 26.7 M37.0 38.9 L42.0 45.8 M27.0 38.9 L22.0 45.8 M23.9 29.4 L15.8 26.7" stroke="#2b2b2b" stroke-width="1.6" fill="none"/>
    <circle cx="32" cy="32" r="26" fill="none" stroke="#2b2b2b" stroke-width="2"/>
    <ellipse cx="22" cy="17" rx="5" ry="2.6" fill="#fff" opacity=".7" transform="rotate(-30 22 17)"/>`),
  "tango": svg(`
    <path d="M14 62 L18 36 L28 36 L28 62Z" fill="#2d2a28"/><circle cx="23" cy="24" r="8" fill="#f8dcc0"/><path d="M15 22 Q16 14 23 14 Q30 14 31 22Q26 18 23 19 Q19 18 15 22Z" fill="#1d1d1d"/>
    <path d="M28 40 L40 32" stroke="#2d2a28" stroke-width="5" stroke-linecap="round"/>
    <path d="M36 62 Q34 50 40 38 L50 38 Q52 50 56 62Z" fill="#e53935"/><path d="M40 38 L50 38 L48 46 L42 46Z" fill="#c62828"/>
    <circle cx="44" cy="28" r="7" fill="#f8dcc0"/><path d="M37 28 Q36 18 44 18 Q52 18 52 26 Q50 22 44 22 Q40 22 37 28Z" fill="#1d1d1d"/>
    <circle cx="51" cy="22" r="3" fill="#e53935"/>`),
  "alpaca": svg(`${ground("#a5d66b", 56)}
    <path d="M14 40 Q12 30 22 28 L36 28 L38 14 Q38 6 44 6 Q50 6 50 14 L48 34 Q48 42 42 44 L42 56 L38 56 L38 46 L24 46 L24 56 L20 56 L20 44 Q14 44 14 40Z" fill="#e3c9a0"/>
    ${[[20, 32], [26, 30], [32, 32], [28, 38], [22, 40], [36, 36], [42, 20], [44, 28], [42, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#efdcbc"/>`).join("")}
    <path d="M40 6 L40 0 M46 6 L48 0" stroke="#e8d9bf" stroke-width="2.4"/>
    <circle cx="46" cy="12" r="1.4" fill="#1d1d1d"/><path d="M48 16 Q50 17 49 18" stroke="#1d1d1d" stroke-width="1" fill="none"/>`),
  "kangaroo": svg(`${ground("#e8b46a", 56)}
    <path d="M18 54 Q14 40 22 30 Q28 24 36 26 L40 14 Q42 8 46 10 L48 6 L50 12 Q54 14 52 20 L46 24 Q48 34 44 42 L48 54 L40 54 L38 46 L28 48 Q30 52 34 54 Z" fill="#c4743a"/>
    <path d="M18 54 Q6 54 2 60" stroke="#c4743a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M30 38 Q36 36 38 42 Q34 46 30 44Z" fill="#e0a06a"/><circle cx="34" cy="38" r="3" fill="#c4743a"/>
    <circle cx="48" cy="14" r="1.4" fill="#1d1d1d"/>`),
  "sheep": svg(`${ground("#a5d66b", 56)}
    ${[[18, 30], [28, 24], [40, 26], [46, 36], [36, 40], [22, 40], [14, 38], [30, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fbf9f4"/>`).join("")}
    <ellipse cx="52" cy="28" rx="7" ry="8" fill="#3d3a38"/><ellipse cx="46" cy="22" rx="4" ry="2" fill="#3d3a38" transform="rotate(-30 46 22)"/>
    <circle cx="54" cy="26" r="1.4" fill="#fff"/>
    <path d="M20 46 L20 56 M28 48 L28 56 M38 48 L38 56 M44 46 L44 56" stroke="#3d3a38" stroke-width="3.4"/>`),

  // ================= ものしり（せかい） =================
  "kimono": svg(`
    <path d="M6 22 L22 10 L32 20 L42 10 L58 22 L50 32 L46 28 L46 60 L18 60 L18 28 L14 32Z" fill="#e57399"/>
    <path d="M22 10 L32 30 L42 10" stroke="#fff" stroke-width="3" fill="none"/>
    <rect x="18" y="34" width="28" height="8" fill="#f2c94c"/><path d="M28 38 L36 38" stroke="#e2453b" stroke-width="2"/>
    ${[[24, 50], [38, 52], [30, 24]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="-2.4" r="1.8" fill="#fff" transform="rotate(${a})"/>`).join("")}</g>`).join("")}`),
  "sakura": svg(`${sky("#eaf5fd")}
    <path d="M4 60 Q22 44 30 30 Q40 16 60 6" stroke="#6b4f2a" stroke-width="4" fill="none"/>
    ${[[14, 48], [24, 36], [36, 22], [50, 12], [34, 40], [46, 28], [20, 22]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<path d="M0 0 Q-3 -5 0 -7 Q3 -5 0 0Z" fill="#ffb7cc" transform="rotate(${a}) scale(1.3)"/>`).join("")}<circle r="1.6" fill="#ff7aa2"/></g>`).join("")}`),
  "sushi": svg(`
    ${[[18, 38, "#ff8a65", "#fbe0d3"], [44, 40, "#e53935", "#ffb4a8"]].map(([x, y, c, l]) => `<ellipse cx="${x}" cy="${y + 8}" rx="13" ry="7" fill="#fbf9f4"/><path d="M${x - 15} ${y + 2} Q${x} ${y - 8} ${x + 15} ${y + 2} Q${x} ${y + 8} ${x - 15} ${y + 2}Z" fill="${c}"/><path d="M${x - 10} ${y} L${x + 10} ${y - 3} M${x - 10} ${y + 3} L${x + 10} ${y}" stroke="${l}" stroke-width="1.6"/>`).join("")}
    <ellipse cx="32" cy="22" rx="8" ry="6" fill="#22352a"/><ellipse cx="32" cy="20" rx="6" ry="3" fill="#ff7043"/>`),
  "hanbok": svg(`
    <path d="M20 22 L32 16 L44 22 L46 30 L18 30Z" fill="#ffd34d"/>
    <path d="M18 22 L8 34 L14 38 L20 30Z M46 22 L56 34 L50 38 L44 30Z" fill="#7ec8f0"/>
    <path d="M12 34 L14 38 M52 34 L50 38" stroke="#e2453b" stroke-width="3"/>
    <path d="M18 30 L46 30 L58 62 L6 62Z" fill="#e57399"/><path d="M32 30 L46 30 L58 62 L32 62Z" fill="#d1567f"/>
    <path d="M28 22 L32 34 L36 22" stroke="#fff" stroke-width="2" fill="none"/><path d="M32 30 L28 44 M32 30 L36 46" stroke="#e2453b" stroke-width="2"/>`),
  "jeju": svg(`${sky()}${water(42)}
    <path d="M2 48 Q16 34 32 36 Q48 34 62 48Z" fill="#5f9a4a"/>
    <path d="M18 40 L32 12 L46 40Z" fill="#6f8a5c"/><path d="M28 18 L32 12 L36 18Z" fill="#fff"/>
    <path d="M10 50 Q10 42 14 40 Q18 42 18 50Z" fill="#7a7468"/><circle cx="14" cy="38" r="3.4" fill="#7a7468"/><path d="M11 36 Q14 32 17 36" fill="#5f5a50"/>`),
  "bibimbap": svg(`
    <path d="M4 30 Q4 56 32 56 Q60 56 60 30Z" fill="#3d3d40"/><path d="M32 30 L60 30 Q60 56 32 56Z" fill="#2c2c2e"/>
    <ellipse cx="32" cy="30" rx="28" ry="9" fill="#fbf9f4"/>
    <path d="M10 30 L22 23 L22 37Z" fill="#ff9800"/><path d="M54 30 L42 23 L42 37Z" fill="#4caf50"/>
    <path d="M22 23 L32 22 L42 23 L32 30Z" fill="#a85a3a"/><path d="M22 37 L32 38 L42 37 L32 30Z" fill="#e53935"/>
    <ellipse cx="32" cy="29" rx="6" ry="4" fill="#fff"/><circle cx="32" cy="29" r="2.6" fill="#ffb300"/>`),
  "red-envelope": svg(`
    <rect x="12" y="6" width="40" height="54" rx="4" fill="#d32f2f"/><path d="M12 6 L52 6 L52 18 L32 28 L12 18Z" fill="#b71c1c"/>
    <circle cx="32" cy="38" r="10" fill="none" stroke="#f2c94c" stroke-width="2.4"/>
    <path d="M26 34 L38 34 M28 38 L36 38 M32 30 L32 46 M26 42 L38 42" stroke="#f2c94c" stroke-width="2"/>
    <circle cx="32" cy="24" r="3" fill="#f2c94c"/>`),
  "karst": svg(`${sky()}
    ${[[4, 46, 16, 14], [18, 44, 26, 10], [34, 46, 18, 18], [48, 44, 24, 12]].map(([x, b, h, w]) => `<path d="M${x} ${b} Q${x} ${b - h} ${x + w / 2} ${b - h - 4} Q${x + w} ${b - h} ${x + w} ${b}Z" fill="#5f9a6a"/>`).join("")}
    ${[[10, 46, 30, 12], [30, 46, 36, 12], [46, 46, 28, 12]].map(([x, b, h, w]) => `<path d="M${x} ${b} Q${x} ${b - h} ${x + w / 2} ${b - h - 4} Q${x + w} ${b - h} ${x + w} ${b}Z" fill="#3f7a4a"/>`).join("")}
    ${water(46, "#5fb0c8")}
    <path d="M24 54 L40 54 L38 57 L26 57Z" fill="#8a5a2b"/>`),
  "xiaolongbao": svg(`
    <ellipse cx="32" cy="52" rx="28" ry="8" fill="#b5895a"/><rect x="4" y="42" width="56" height="10" fill="#c9a06f"/><ellipse cx="32" cy="42" rx="28" ry="8" fill="#e8d3ad"/>
    ${[[18, 34], [32, 30], [46, 34]].map(([x, y]) => `<path d="M${x - 10} ${y + 6} Q${x - 10} ${y - 6} ${x} ${y - 8} Q${x + 10} ${y - 6} ${x + 10} ${y + 6}Z" fill="#fbf6ec"/>${[-6, -2, 2, 6].map((d) => `<path d="M${x} ${y - 8} Q${x + d} ${y - 2} ${x + d * 1.4} ${y + 6}" stroke="#e6dccb" stroke-width="1" fill="none"/>`).join("")}<circle cx="${x}" cy="${y - 8}" r="1.6" fill="#e6dccb"/>`).join("")}`),
  "taj-mahal": svg(`${sky()}${ground("#a5d66b", 56)}
    <rect x="12" y="38" width="40" height="18" fill="#fbf9f4"/><rect x="34" y="38" width="18" height="18" fill="#efebe3"/>
    <path d="M18 38 Q18 22 32 18 Q46 22 46 38Z" fill="#ffffff"/><path d="M32 18 Q46 22 46 38 L32 38Z" fill="#efebe3"/>
    <path d="M32 18 L32 10" stroke="#e8b923" stroke-width="2"/><circle cx="32" cy="9" r="1.6" fill="#e8b923"/>
    <path d="M26 56 L26 46 Q32 40 38 46 L38 56Z" fill="#c9d1da"/>
    <rect x="4" y="22" width="4" height="34" fill="#fbf9f4"/><rect x="56" y="22" width="4" height="34" fill="#fbf9f4"/>
    <path d="M3 22 Q6 16 9 22Z M55 22 Q58 16 61 22Z" fill="#fbf9f4"/>`),
  "yoga": svg(`
    <rect x="6" y="56" width="52" height="5" rx="2" fill="#c9a6ef"/>
    <circle cx="32" cy="14" r="7" fill="#c4874f"/><path d="M25 12 Q26 6 32 6 Q38 6 39 12Q35 9 32 10 Q29 9 25 12Z" fill="#2d2a28"/>
    <path d="M24 22 L40 22 L38 42 L26 42Z" fill="#ff9f43"/>
    <path d="M24 24 L12 36 L20 38 M40 24 L52 36 L44 38" stroke="#c4874f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M26 42 Q12 46 14 54 L50 54 Q52 46 38 42Z" fill="#3c79d6"/>
    <circle cx="20" cy="38" r="2.4" fill="#c4874f"/><circle cx="44" cy="38" r="2.4" fill="#c4874f"/>`),
  "ganges": svg(`${sky("#ffe2b8")}${sun(50, 14, 7, "#ff9f43")}
    ${water(34, "#7aa8b8")}
    ${[[4, 22, 10, 12], [16, 18, 10, 16], [28, 24, 8, 10]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e8c9a0"/><path d="M${x} ${y} L${x + w / 2} ${y - 6} L${x + w} ${y}Z" fill="#d99a5a"/>`).join("")}
    <path d="M0 34 L40 34 L36 40 L0 40Z" fill="#c9a77a"/><path d="M0 40 L36 40 M0 37 L38 37" stroke="#a8875a" stroke-width="1"/>
    <path d="M36 50 L54 50 L50 55 L40 55Z" fill="#8a5a2b"/><circle cx="46" cy="46" r="2" fill="#ffb300"/>`),
  "naan": svg(`
    <path d="M10 50 Q4 30 16 14 Q28 2 40 10 Q56 22 54 42 Q50 60 30 60 Q16 60 10 50Z" fill="#f2d39a"/>
    <path d="M40 10 Q56 22 54 42 Q50 60 30 60 Q46 40 40 10Z" fill="#e8c07a"/>
    <g fill="#c4822a">${[[20, 22], [30, 18], [24, 34], [36, 30], [18, 44], [30, 46], [42, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="2"/>`).join("")}</g>`),
  "boxing-glove": svg(`
    <path d="M14 34 Q10 14 30 10 Q50 8 52 26 Q54 42 44 46 L20 46 Q14 44 14 34Z" fill="#e53935"/>
    <path d="M30 10 Q50 8 52 26 Q54 42 44 46 L34 46 Q46 30 30 10Z" fill="#c62828"/>
    <path d="M14 30 Q10 26 12 20 Q20 18 24 26 Q20 32 14 30Z" fill="#ef5350"/>
    <rect x="18" y="46" width="28" height="12" rx="3" fill="#fbf9f4"/><path d="M22 50 L42 50 M22 54 L42 54" stroke="#3c79d6" stroke-width="2"/>`),
  "tropical-beach": beach({ palm: true, sea: "#2fc0d8", sand: "#f6e3b0" }),
  "tomyum": pot({ pot: "#e2453b", soup: "#f08a3a", items: `<path d="M16 28 Q22 22 28 28 Q22 32 16 28Z M36 28 Q42 22 48 28 Q42 32 36 28Z" fill="#ff7043"/><circle cx="30" cy="31" r="2" fill="#4caf50"/><path d="M40 32 L46 34" stroke="#4caf50" stroke-width="2"/><circle cx="24" cy="32" r="1.6" fill="#d32f2f"/>` }),
  "batik": svg(`
    <rect x="6" y="8" width="52" height="48" rx="3" fill="#8a4a24"/>
    ${[[18, 20], [46, 20], [32, 32], [18, 44], [46, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#f2d39a" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.4" fill="#f2d39a"/>`).join("")}
    <path d="M6 32 Q18 26 26 32 M38 32 Q46 38 58 32 M32 8 Q26 20 32 26 M32 38 Q38 46 32 56" stroke="#d9a05b" stroke-width="2" fill="none"/>`),
  "rice-terrace": svg(`${sky()}
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M0 ${20 + i * 9} Q32 ${12 + i * 9} 64 ${22 + i * 9} L64 ${30 + i * 9} Q32 ${20 + i * 9} 0 ${28 + i * 9}Z" fill="${i % 2 ? "#6fbf4a" : "#8fd06d"}"/><path d="M0 ${28 + i * 9} Q32 ${20 + i * 9} 64 ${30 + i * 9}" stroke="#4f9a3a" stroke-width="1.4" fill="none"/>`).join("")}
    <path d="M50 22 Q52 10 56 4" stroke="#8a6533" stroke-width="2" fill="none"/><path d="M56 4 Q48 2 46 8 M56 4 Q62 0 64 6" stroke="#3f9a4a" stroke-width="3" fill="none"/>`),
  "nasi-goreng": plateOf(`<path d="M10 42 Q12 28 32 26 Q52 28 54 42 Q32 48 10 42Z" fill="#c9883a"/>
    <g fill="#a8661f"><circle cx="22" cy="36" r="1.2"/><circle cx="30" cy="32" r="1.2"/><circle cx="40" cy="36" r="1.2"/><circle cx="34" cy="40" r="1.2"/></g>
    <g fill="#57b34d"><circle cx="26" cy="38" r="1.2"/><circle cx="42" cy="32" r="1.2"/></g>
    <ellipse cx="32" cy="28" rx="10" ry="6" fill="#fff"/><circle cx="32" cy="28" r="3.6" fill="#ffb300"/>
    <path d="M48 38 L56 36 L56 40Z" fill="#ff8a5c"/>`),
  "buckingham": svg(`${sky()}${ground("#7fbf6a", 56)}
    <rect x="4" y="30" width="56" height="26" fill="#e9dcc2"/><rect x="4" y="30" width="56" height="4" fill="#d6c8aa"/>
    <path d="M22 30 L32 22 L42 30Z" fill="#e9dcc2"/>
    <g fill="#8a9fb5">${[8, 14, 20, 26, 34, 40, 46, 52].map((x) => `<rect x="${x}" y="38" width="3" height="5"/><rect x="${x}" y="47" width="3" height="5"/>`).join("")}</g>
    <rect x="31.4" y="12" width="1.2" height="12" fill="#5b6573"/>
    <rect x="32.6" y="12" width="9" height="6" fill="#3c5aa6"/><path d="M32.6 12 L41.6 18 M41.6 12 L32.6 18" stroke="#fff" stroke-width="1.4"/><path d="M32.6 15 L41.6 15 M37 12 L37 18" stroke="#e2453b" stroke-width="1.4"/>
    <circle cx="12" cy="58" r="2.4" fill="#2d2a28"/><rect x="10" y="58" width="4" height="6" fill="#e2453b"/>`),
  "afternoon-tea": svg(`
    <path d="M32 6 L32 58" stroke="#c9a24a" stroke-width="2"/>
    ${[[16, 52, 28], [24, 36, 20], [32, 22, 13]].map(([y0, , w]) => "").join("")}
    <ellipse cx="32" cy="54" rx="26" ry="5" fill="#fbf9f4" stroke="#e8b923" stroke-width="1.4"/>
    <ellipse cx="32" cy="38" rx="20" ry="4" fill="#fbf9f4" stroke="#e8b923" stroke-width="1.4"/>
    <ellipse cx="32" cy="22" rx="14" ry="3" fill="#fbf9f4" stroke="#e8b923" stroke-width="1.4"/>
    <g><circle cx="20" cy="49" r="4" fill="#e8b04f"/><circle cx="32" cy="48" r="4" fill="#ff8fb1"/><circle cx="44" cy="49" r="4" fill="#e8b04f"/>
    <rect x="22" y="32" width="8" height="4" fill="#f6e3b4"/><rect x="34" y="32" width="8" height="4" fill="#f6e3b4"/><rect x="22" y="31" width="8" height="1.4" fill="#57b34d"/>
    <circle cx="28" cy="18" r="3" fill="#e53935"/><circle cx="36" cy="18" r="3" fill="#c9a6ef"/></g>
    <circle cx="32" cy="5" r="2.4" fill="#e8b923"/>`),
  "nessie": svg(`${sky()}
    <path d="M0 36 Q14 24 28 32 Q44 22 64 34 L64 42 L0 42Z" fill="#5f8a5a"/>
    ${water(40, "#3f6a8f")}
    <path d="M10 48 Q14 40 20 48Z M26 48 Q30 40 34 48Z" fill="#4caf7a"/>
    <path d="M38 48 Q40 30 46 22 Q52 18 54 24 Q50 24 48 28 Q46 38 46 48Z" fill="#4caf7a"/>
    <circle cx="51" cy="22" r="1.4" fill="#1d1d1d"/>`),
  "fish-chips": svg(`
    <path d="M10 22 L54 22 L48 60 L16 60Z" fill="#f4f1ea"/><path d="M10 22 L54 22 L52 30 L12 30Z" fill="#3c79d6"/>
    ${[18, 24, 30, 36, 42].map((x, i) => `<rect x="${x}" y="${8 + (i % 2) * 4}" width="5" height="20" rx="1" fill="#f6c443" transform="rotate(${(i - 2) * 6} ${x} 20)"/>`).join("")}
    <path d="M14 40 Q20 30 40 32 Q52 34 54 42 Q48 50 34 50 Q18 50 14 40Z" fill="#d99a3a"/>
    <path d="M20 40 Q30 36 40 40" stroke="#b5741d" stroke-width="1.4" fill="none"/>
    <path d="M44 46 L52 40 L54 48Z" fill="#ffe082"/>`),
  "louvre": svg(`${sky()}${ground("#d6cfc2", 56)}
    <rect x="0" y="40" width="64" height="16" fill="#c9bfa8"/>
    <path d="M14 56 L32 20 L50 56Z" fill="#a8d4ec" opacity=".9"/>
    <path d="M14 56 L32 20 L50 56 M20 44 L44 44 M24 36 L40 36 M28 28 L36 28 M32 20 L23 56 M32 20 L41 56" stroke="#5b8aa8" stroke-width="1.2" fill="none"/>`),
  "mont-blanc": mountain({ color: "#8a9fb5", shade: "#6f86a0", snow: true, bg: `${sky()}<path d="M0 48 L14 28 L26 48Z" fill="#9fb3c8"/><path d="M42 48 L54 30 L64 48Z" fill="#9fb3c8"/>`, front: `<path d="M18 30 L32 10 L46 30 L42 28 L38 32 L34 27 L30 32 L26 27 L22 31Z" fill="#fff"/>` }),
  "baguette": svg(`
    <g transform="rotate(-35 32 32)"><rect x="2" y="24" width="60" height="16" rx="8" fill="#d99a3a"/><rect x="2" y="24" width="60" height="7" rx="3.5" fill="#e8b04f"/>
    ${[12, 24, 36, 48].map((x) => `<path d="M${x} 26 Q${x + 5} 30 ${x + 2} 36" stroke="#f6d77a" stroke-width="2.4" fill="none"/>`).join("")}</g>`),
  "neuschwanstein": svg(`${sky()}
    <path d="M0 64 L0 48 Q20 36 32 42 Q48 36 64 48 L64 64Z" fill="#4f9a4a"/>
    <rect x="16" y="26" width="32" height="20" fill="#f4f1ea"/><rect x="34" y="26" width="14" height="20" fill="#e2ddd2"/>
    <rect x="10" y="20" width="8" height="26" fill="#f4f1ea"/><path d="M9 20 L14 6 L19 20Z" fill="#3c5aa6"/>
    <rect x="26" y="14" width="10" height="32" fill="#f4f1ea"/><path d="M25 14 L31 0 L37 14Z" fill="#3c5aa6"/>
    <rect x="44" y="22" width="8" height="24" fill="#e2ddd2"/><path d="M43 22 L48 10 L53 22Z" fill="#2f4a8c"/>
    <path d="M16 26 L32 18 L48 26Z" fill="#3c5aa6"/>
    <g fill="#5b6573"><rect x="12" y="26" width="3" height="4"/><rect x="29" y="20" width="4" height="5"/><rect x="21" y="32" width="3" height="4"/><rect x="40" y="32" width="3" height="4"/></g>`),
  "xmas-market": svg(`<rect width="64" height="64" fill="#1c2a4a"/>
    <path d="M32 6 L46 30 L40 30 L50 46 L14 46 L24 30 L18 30Z" fill="#2f8a4a"/>
    <rect x="29" y="46" width="6" height="8" fill="#8a5a2b"/>
    <path d="M32 2 L33.5 6 L37 6 L34 8 L35 12 L32 10 L29 12 L30 8 L27 6 L30.5 6Z" fill="#ffd34d"/>
    <g fill="#e53935"><circle cx="28" cy="22" r="2"/><circle cx="38" cy="36" r="2"/><circle cx="24" cy="40" r="2"/></g>
    <g fill="#ffd34d"><circle cx="36" cy="24" r="1.6"/><circle cx="28" cy="34" r="1.6"/><circle cx="42" cy="42" r="1.6"/></g>
    <path d="M2 56 L14 50 L26 56Z M38 56 L50 50 L62 56Z" fill="#a06a35"/><rect x="4" y="56" width="20" height="8" fill="#c48a58"/><rect x="40" y="56" width="20" height="8" fill="#c48a58"/>`),
  "black-forest": svg(`${sky("#d9e8e0")}
    ${[[6, 54, 20], [16, 56, 26], [28, 54, 30], [40, 56, 26], [52, 54, 24], [60, 58, 18]].map(([x, b, h], i) => `<path d="M${x - 8} ${b} L${x} ${b - h} L${x + 8} ${b}Z" fill="${i % 2 ? "#1f4a2a" : "#2a5a34"}"/>`).join("")}
    ${ground("#3f6a3a", 54)}`),
  "sausage": plateOf(`${[[14, 34, -10], [28, 38, 6], [40, 32, -4]].map(([x, y, r]) => `<g transform="rotate(${r} ${x + 8} ${y})"><rect x="${x}" y="${y - 5}" width="18" height="10" rx="5" fill="#b5532f"/><path d="M${x + 4} ${y - 2} L${x + 6} ${y + 2} M${x + 9} ${y - 2} L${x + 11} ${y + 2} M${x + 14} ${y - 2} L${x + 16} ${y + 2}" stroke="#8a3a20" stroke-width="1.4"/></g>`).join("")}<circle cx="50" cy="44" r="5" fill="#ffd34d"/>`),
  "opera-masks": svg(`
    <g transform="rotate(-14 22 30)"><path d="M8 14 Q22 8 36 14 Q38 36 22 46 Q6 36 8 14Z" fill="#ffd34d"/><path d="M14 24 Q17 20 20 24 M24 24 Q27 20 30 24" stroke="#1d1d1d" stroke-width="2" fill="none"/><path d="M14 32 Q22 40 30 32" stroke="#1d1d1d" stroke-width="2.4" fill="#e2453b"/></g>
    <g transform="rotate(14 42 34)"><path d="M28 18 Q42 12 56 18 Q58 40 42 50 Q26 40 28 18Z" fill="#7ec8f0"/><path d="M34 30 Q37 26 40 30 M44 30 Q47 26 50 30" stroke="#1d1d1d" stroke-width="2" fill="none"/><path d="M34 42 Q42 34 50 42" stroke="#1d1d1d" stroke-width="2.4" fill="none"/></g>`),
  "dolomites": svg(`${sky()}
    <path d="M0 52 L8 24 L14 30 L20 10 L28 28 L34 14 L42 30 L48 18 L56 34 L64 26 L64 52Z" fill="#c9a88a"/>
    <path d="M20 10 L28 28 L24 52 L16 52Z M34 14 L42 30 L38 52 L32 52Z M48 18 L56 34 L54 52 L46 52Z" fill="#b08e70"/>
    <path d="M18 16 L20 10 L22 16Z M32 18 L34 14 L36 18Z M46 22 L48 18 L50 22Z" fill="#fff"/>
    <path d="M0 52 Q32 44 64 52 L64 64 L0 64Z" fill="#6fae5f"/>`),
  "gelato": svg(`
    <path d="M19 36 L45 36 L32 62Z" fill="#e8b04f"/><path d="M22 41 L42 41 M26 48 L38 48 M29 54 L35 54" stroke="#c4822a" stroke-width="1.3"/><path d="M25 36 L33 58 M39 36 L31 58" stroke="#c4822a" stroke-width="1.1"/>
    <path d="M16 36 Q16 24 32 24 Q48 24 48 36 Q44 34 41 37 Q38 34 35 37 Q32 34 29 37 Q26 34 23 37 Q20 34 16 36Z" fill="#ffb4c8"/>
    <path d="M21 25 Q21 12 32 12 Q43 12 43 25 Q39 23 36 26 Q33 23 30 26 Q27 23 24 26 Q22 24 21 25Z" fill="#8a5a3a"/>
    <circle cx="27" cy="17" r="2" fill="#fff" opacity=".5"/><circle cx="22" cy="29" r="2.2" fill="#fff" opacity=".5"/>`),
  "flamenco": svg(`
    <circle cx="32" cy="14" r="7" fill="#f2c9a0"/><path d="M25 12 Q25 4 32 4 Q39 4 39 12 Q36 8 32 9 Q28 8 25 12Z" fill="#1d1d1d"/>
    <circle cx="38" cy="8" r="3" fill="#e53935"/>
    <path d="M26 22 L38 22 L36 36 L28 36Z" fill="#e53935"/>
    <path d="M26 24 L14 14 M38 24 L50 30" stroke="#f2c9a0" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M28 36 Q8 48 10 62 Q20 56 24 62 Q30 56 34 62 Q40 56 44 62 Q54 56 58 60 Q52 46 36 36Z" fill="#e53935"/>
    <path d="M12 60 Q22 54 30 60 Q38 54 46 60 Q52 56 56 58" stroke="#1d1d1d" stroke-width="2" fill="none"/>`),
  "canary": islands({ tree: "#3f8f4a", rock: "#8a6a4a", count: 3, bg: `${sky()}${sun(50, 12)}` }),
  "bicycle": svg(`
    <circle cx="16" cy="42" r="12" fill="none" stroke="#2d2a28" stroke-width="3"/><circle cx="48" cy="42" r="12" fill="none" stroke="#2d2a28" stroke-width="3"/>
    <path d="M16 42 L26 26 L44 26 L48 42 M26 26 L32 42 L44 26 M32 42 L16 42" stroke="#e53935" stroke-width="3" fill="none" stroke-linejoin="round"/>
    <path d="M24 22 L30 22 M44 26 L42 18 L48 16" stroke="#2d2a28" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M44 20 Q52 18 56 24 L46 30Z" fill="#c49a6c"/><g fill="#ff8fb1"><circle cx="48" cy="20" r="2"/><circle cx="52" cy="22" r="2"/></g>`),
  "polder": svg(`${sky()}
    <rect x="0" y="22" width="64" height="12" fill="#3f8fd2"/><path d="M0 34 L64 34 L64 38 L0 38Z" fill="#6f8a5c"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="0" y="${38 + i * 6.5}" width="64" height="6.5" fill="${i % 2 ? "#8fd06d" : "#a5d66b"}"/>`).join("")}
    <path d="M0 44 L64 44 M0 51 L64 51 M0 57 L64 57" stroke="#5aa9e6" stroke-width="1.4"/>
    <rect x="44" y="20" width="6" height="18" fill="#8a5a2b"/><path d="M47 20 L38 10 M47 20 L56 10 M47 20 L40 30 M47 20 L54 30" stroke="#f2ede2" stroke-width="2"/>`),
  "cheese": svg(`
    <path d="M6 36 L58 22 L58 50 L6 60Z" fill="#f6c443"/><path d="M6 36 L58 22 L46 14 L6 30Z" fill="#fbd96b"/>
    <path d="M58 22 L58 50 L52 48 L52 24Z" fill="#e8aa22"/>
    <g fill="#e8aa22"><ellipse cx="20" cy="46" rx="4" ry="3"/><ellipse cx="36" cy="42" rx="3" ry="2.4"/><ellipse cx="46" cy="48" rx="3.4" ry="2.6"/><ellipse cx="28" cy="54" rx="2.4" ry="1.8"/></g>
    <path d="M6 36 L6 60" stroke="#e8aa22" stroke-width="2"/>`),
  "ballet": svg(`
    <path d="M14 30 Q12 50 22 54 Q32 56 32 46 L30 28 Q22 24 14 30Z" fill="#ffc1d6"/>
    <path d="M34 26 Q32 46 42 50 Q52 52 52 42 L50 24 Q42 20 34 26Z" fill="#ffb0c8"/>
    <path d="M20 28 Q24 10 32 8 M42 24 Q44 10 36 6" stroke="#ff8fb1" stroke-width="2.4" fill="none"/>
    <path d="M18 50 Q24 52 28 50 M38 46 Q44 48 48 46" stroke="#ff8fb1" stroke-width="2" fill="none"/>`),
  "baikal": lake({ hill: "#5c7a8c", hill2: "#4a687a", far: `<path d="M0 40 L12 22 L22 34 L34 18 L48 34 L64 20 L64 40Z" fill="#8aa0b0"/>` }),
  "pirozhki": plateOf(`${[[18, 38], [34, 34], [46, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#d99a3a"/><ellipse cx="${x - 2}" cy="${y - 2}" rx="7" ry="3" fill="#e8b04f"/>`).join("")}`),
  "hieroglyph": svg(`
    <rect x="10" y="4" width="44" height="56" rx="2" fill="#e8d3a3"/><path d="M10 4 L54 4 L54 10 L10 10Z M10 54 L54 54 L54 60 L10 60Z" fill="#d9bd85"/>
    <g fill="#8a5a2b">
      <ellipse cx="22" cy="18" rx="5" ry="3"/><circle cx="22" cy="18" r="1.4" fill="#e8d3a3"/>
      <path d="M36 14 Q42 12 44 18 Q40 22 36 20Z"/><path d="M40 22 L38 26 M42 22 L44 26" stroke="#8a5a2b" stroke-width="1.4"/>
      <path d="M18 30 L26 30 L22 38Z"/><circle cx="40" cy="32" r="4"/><path d="M40 36 L40 42" stroke="#8a5a2b" stroke-width="2"/>
      <path d="M16 46 Q20 42 24 46 Q28 50 32 46" stroke="#8a5a2b" stroke-width="2" fill="none"/><rect x="38" y="44" width="8" height="6"/></g>`),
  "nile": svg(`${sky()}${sun(50, 12)}
    <path d="M0 64 L0 30 L64 30 L64 64Z" fill="#f0d293"/>
    <path d="M20 64 Q26 46 22 30 L36 30 Q38 46 34 64Z" fill="#3f8fd2"/>
    <path d="M14 64 Q20 46 18 30 M40 64 Q42 46 40 30" stroke="#6fbf4a" stroke-width="4" fill="none"/>
    <path d="M44 30 L52 14 L60 30Z" fill="#e6b864"/><path d="M52 14 L60 30 L52 30Z" fill="#c9954a"/>
    <path d="M24 44 L32 44 L34 38 L30 34Z" fill="#fff"/><path d="M28 44 L28 34" stroke="#8a5a2b" stroke-width="1"/>`),
  "koshari": svg(`
    <path d="M6 30 Q6 56 32 56 Q58 56 58 30Z" fill="#3c79d6"/><path d="M32 30 L58 30 Q58 56 32 56Z" fill="#2f63b5"/>
    <path d="M8 31 Q10 14 32 12 Q54 14 56 31Z" fill="#c9883a"/>
    <g fill="#f2d39a"><rect x="18" y="20" width="6" height="2" rx="1"/><rect x="28" y="16" width="6" height="2" rx="1"/><rect x="38" y="22" width="6" height="2" rx="1"/></g>
    <g fill="#8a5a2b"><circle cx="24" cy="26" r="1.6"/><circle cx="34" cy="24" r="1.6"/><circle cx="42" cy="28" r="1.6"/><circle cx="28" cy="28" r="1.6"/></g>
    <path d="M20 18 Q26 12 32 18 Q38 12 44 18" stroke="#5a3218" stroke-width="2.4" fill="none"/>`),
  "lamu": svg(`${sky()}${water(48)}
    ${[[4, 26, 14, 22], [18, 20, 14, 28], [32, 28, 12, 20], [44, 22, 16, 26]].map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${["#f4f1ea", "#e9dcc2", "#f4f1ea", "#efe3c8"][i]}"/><rect x="${x + w / 2 - 2}" y="${y + h - 8}" width="4" height="8" fill="#8a5a2b"/><rect x="${x + 2}" y="${y + 4}" width="3" height="4" fill="#5b8aa8"/>`).join("")}
    <path d="M10 52 L26 52 L22 58 L14 58Z" fill="#8a5a2b"/><path d="M18 52 L18 36 L26 50Z" fill="#fff"/>`),
  "maasai": svg(`
    <path d="M22 62 L24 34 L40 34 L42 62Z" fill="#d32f2f"/><path d="M24 40 L40 40 M24 48 L40 48 M24 56 L40 56" stroke="#1d3a8c" stroke-width="2"/>
    <circle cx="32" cy="22" r="9" fill="#6b3f22"/>
    <path d="M22 30 Q32 38 42 30 L42 34 Q32 42 22 34Z" fill="#ffd34d"/><path d="M24 33 Q32 39 40 33" stroke="#e53935" stroke-width="1.4" fill="none"/>
    <path d="M24 36 L14 22 M40 36 L50 22" stroke="#6b3f22" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 4 L30 12 M34 4 L34 12" stroke="#bbb" stroke-width="1" opacity="0"/>
    <path d="M16 58 L12 62 M48 58 L52 62" stroke="#6b3f22" stroke-width="3"/>
    <path d="M10 4 Q32 0 54 4" stroke="#c9d1da" stroke-width="1" fill="none" stroke-dasharray="2 3"/>`),
  "lion": svg(`
    <circle cx="32" cy="34" r="27" fill="#c4743a"/>
    ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<circle cx="${32 + 24 * Math.cos((a * Math.PI) / 180)}" cy="${34 + 24 * Math.sin((a * Math.PI) / 180)}" r="6" fill="#a85a28"/>`).join("")}
    <circle cx="32" cy="34" r="17" fill="#f2c45a"/>
    <circle cx="26" cy="30" r="2.4" fill="#1d1d1d"/><circle cx="38" cy="30" r="2.4" fill="#1d1d1d"/>
    <path d="M28 38 L36 38 L32 42Z" fill="#6b3f22"/><path d="M32 42 L32 45 M32 45 Q28 48 26 46 M32 45 Q36 48 38 46" stroke="#6b3f22" stroke-width="1.6" fill="none"/>`),
  "ugali": plateOf(`<path d="M16 42 Q14 24 32 22 Q50 24 48 42Z" fill="#fbf6e6"/><path d="M32 22 Q50 24 48 42 L36 42 Q42 32 32 22Z" fill="#efe6cc"/>
    <path d="M48 36 Q54 32 58 38 Q54 44 48 42Z" fill="#4caf50"/><path d="M8 40 Q12 34 18 38Z" fill="#a85a3a"/>`),
  "bokaap": svg(`${sky()}${ground("#c9c3b8", 54)}
    ${[["#ff8fb1", 2], ["#ffd34d", 16], ["#7ec8f0", 30], ["#8fd6a8", 44]].map(([c, x]) => `<rect x="${x}" y="24" width="14" height="30" fill="${c}"/><rect x="${x}" y="22" width="14" height="3" fill="#fff"/><rect x="${x + 5}" y="42" width="4" height="12" fill="#6b4f2a"/><rect x="${x + 2}" y="30" width="4" height="5" fill="#fff"/><rect x="${x + 8}" y="30" width="4" height="5" fill="#fff"/>`).join("")}
    <rect x="58" y="24" width="6" height="30" fill="#c9a6ef"/>
    <path d="M0 22 L20 6 L34 18 L50 4 L64 16 L64 22Z" fill="#6f7f8f"/>`),
  "rugby-ball": svg(`
    <g transform="rotate(-30 32 32)"><ellipse cx="32" cy="32" rx="26" ry="15" fill="#a8541f"/><ellipse cx="32" cy="32" rx="26" ry="15" fill="none" stroke="#8a3f14" stroke-width="1.4"/>
    <path d="M14 26 Q32 20 50 26" stroke="#fff" stroke-width="1.4" fill="none"/><path d="M22 32 L42 32" stroke="#fff" stroke-width="2"/>
    ${[24, 28, 32, 36, 40].map((x) => `<path d="M${x} 29 L${x} 35" stroke="#fff" stroke-width="1.6"/>`).join("")}</g>`),
  "rooibos": svg(`
    <path d="M12 26 L48 26 L46 52 Q30 58 14 52Z" fill="#fbf9f4"/><path d="M30 26 L48 26 L46 52 Q38 56 30 56Z" fill="#ece7de"/>
    <ellipse cx="30" cy="26" rx="18" ry="4.5" fill="#c0392b"/><ellipse cx="30" cy="26" rx="14" ry="3" fill="#d9573e"/>
    <path d="M48 32 Q58 32 58 40 Q58 48 46 46" stroke="#fbf9f4" stroke-width="4" fill="none"/>
    <path d="M22 18 Q20 12 24 8 M32 17 Q30 11 34 7" stroke="#dcdcdc" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M6 58 Q16 54 22 58 M8 60 L12 52 M16 60 L18 52" stroke="#a8541f" stroke-width="1.6" fill="none"/>`),
  "jazz": svg(`
    <path d="M40 6 L44 6 L44 40 Q44 58 28 58 Q14 58 14 46 Q14 40 20 40 L24 40 Q24 50 30 50 Q36 50 36 40 L36 12Z" fill="#e8b923"/>
    <path d="M36 12 L44 6 L44 40 Q44 58 28 58 Q38 50 36 12Z" fill="#c99a12"/>
    <ellipse cx="20" cy="42" rx="7" ry="4" fill="#a87a0a"/>
    <g fill="#fff4c0"><circle cx="40" cy="18" r="1.6"/><circle cx="40" cy="24" r="1.6"/><circle cx="40" cy="30" r="1.6"/><circle cx="40" cy="36" r="1.6"/></g>
    <path d="M44 6 L52 2" stroke="#2d2a28" stroke-width="2.4"/>
    <path d="M52 20 L52 32 M52 20 L58 18 L58 30" stroke="#2d2a28" stroke-width="2" fill="none"/><circle cx="50" cy="32" r="2.4" fill="#2d2a28"/><circle cx="56" cy="30" r="2.4" fill="#2d2a28"/>`),
  "grand-canyon": svg(`${sky("#ffe2b8")}
    <path d="M0 22 L22 22 L24 30 L18 34 L22 44 L18 64 L0 64Z" fill="#c8562e"/>
    <path d="M64 20 L42 20 L40 28 L46 34 L42 44 L46 64 L64 64Z" fill="#b5482a"/>
    <path d="M0 30 L20 30 M0 40 L20 40 M64 28 L44 28 M64 38 L44 38" stroke="#e08a5a" stroke-width="2"/>
    <path d="M22 44 L42 44 L46 64 L18 64Z" fill="#a8401f"/>
    <path d="M28 64 Q32 54 30 46" stroke="#3f8fd2" stroke-width="3" fill="none"/>`),
  "burger": svg(`
    <path d="M8 30 Q8 10 32 10 Q56 10 56 30Z" fill="#e8a64a"/>
    <g fill="#fff4d0"><ellipse cx="22" cy="18" rx="1.6" ry="1"/><ellipse cx="32" cy="14" rx="1.6" ry="1"/><ellipse cx="42" cy="18" rx="1.6" ry="1"/><ellipse cx="28" cy="22" rx="1.6" ry="1"/><ellipse cx="38" cy="22" rx="1.6" ry="1"/></g>
    <path d="M6 32 Q16 28 22 34 Q30 28 38 34 Q46 28 58 32 L58 34 L6 34Z" fill="#6cc04a"/>
    <rect x="6" y="34" width="52" height="4" fill="#e53935"/>
    <path d="M8 38 L56 38 L52 44 L12 44Z" fill="#ffd34d"/>
    <rect x="6" y="42" width="52" height="8" rx="4" fill="#7a4a24"/>
    <path d="M8 50 L56 50 Q56 58 32 58 Q8 58 8 50Z" fill="#e8a64a"/>`),
  "hockey": svg(`
    <ellipse cx="32" cy="54" rx="28" ry="6" fill="#dbeefc"/>
    <path d="M42 4 L28 44 Q26 50 18 50 L8 50 L8 44 L22 44 Z" fill="#c49a6c"/><path d="M8 44 L22 44 L20 50 L8 50Z" fill="#2d2a28"/>
    <path d="M38 14 L44 16 M36 20 L42 22" stroke="#2d2a28" stroke-width="2"/>
    <ellipse cx="44" cy="50" rx="8" ry="3" fill="#1d1d1d"/><rect x="36" y="46" width="16" height="4" fill="#1d1d1d"/><ellipse cx="44" cy="46" rx="8" ry="3" fill="#3d3d40"/>`),
  "niagara": svg(`${sky()}
    <path d="M0 18 Q32 14 64 18 L64 26 L0 26Z" fill="#4f9a4a"/>
    <path d="M0 26 L64 26 L64 50 L0 50Z" fill="#9fd8f2"/>
    <path d="M6 26 L6 48 M14 26 L14 50 M22 26 L22 48 M30 26 L30 50 M38 26 L38 48 M46 26 L46 50 M54 26 L54 48" stroke="#e9f7ff" stroke-width="2.4"/>
    <path d="M0 46 Q8 40 16 46 Q24 40 32 46 Q40 40 48 46 Q56 40 64 46 L64 54 L0 54Z" fill="#ffffff"/>
    ${water(54, "#3f8fd2")}
    <path d="M44 56 L54 56 L52 60 L46 60Z" fill="#3c79d6"/>`),
  "poutine": svg(`
    <path d="M6 30 L58 30 L52 56 L12 56Z" fill="#e2453b"/><path d="M6 30 L58 30 L57 34 L7 34Z" fill="#fff"/>
    ${[12, 18, 24, 30, 36, 42, 48].map((x, i) => `<rect x="${x}" y="${16 + (i % 3) * 3}" width="5" height="16" rx="1" fill="#f6c443" transform="rotate(${(i - 3) * 8} ${x} 26)"/>`).join("")}
    <path d="M10 26 Q20 18 32 24 Q44 18 54 26 Q48 34 32 32 Q16 34 10 26Z" fill="#7a4a24" opacity=".9"/>
    <g fill="#fbf6e6"><circle cx="20" cy="24" r="3"/><circle cx="32" cy="22" r="3"/><circle cx="44" cy="25" r="3"/><circle cx="26" cy="28" r="2.4"/></g>`),
  "mariachi": svg(`
    <ellipse cx="32" cy="22" rx="28" ry="7" fill="#e8c97a"/><path d="M20 22 Q20 4 32 4 Q44 4 44 22Z" fill="#d9b46a"/>
    <path d="M20 18 L44 18" stroke="#e53935" stroke-width="3"/>
    <path d="M6 22 Q32 30 58 22" stroke="#c9a54f" stroke-width="2" fill="none"/>
    <circle cx="32" cy="32" r="8" fill="#c48a5a"/><path d="M26 36 Q32 40 38 36" stroke="#2d2a28" stroke-width="2.4" fill="none"/>
    <path d="M20 62 L22 42 L42 42 L44 62Z" fill="#2d2a28"/><path d="M26 44 L26 62 M38 44 L38 62" stroke="#e8b923" stroke-width="1.6" stroke-dasharray="2 2"/>
    <path d="M44 50 L56 44 L60 50 L48 56Z" fill="#e8b923"/><circle cx="58" cy="47" r="4" fill="#e8b923"/>`),
  "cactus": svg(`${sky("#ffe9c8")}${sun(50, 12, 7, "#ff9f43")}
    <path d="M0 56 Q32 50 64 56 L64 64 L0 64Z" fill="#e8b46a"/>
    <rect x="26" y="14" width="12" height="44" rx="6" fill="#4caf50"/>
    <path d="M26 36 L18 36 Q14 36 14 30 L14 22 Q14 18 18 18 Q20 18 20 22 L20 30 L26 30Z" fill="#43a047"/>
    <path d="M38 30 L46 30 Q50 30 50 24 L50 16 Q50 12 46 12 Q44 12 44 16 L44 24 L38 24Z" fill="#43a047"/>
    <path d="M32 18 L32 56" stroke="#3a8a3e" stroke-width="1.4"/><circle cx="32" cy="12" r="3" fill="#ff8fb1"/>`),
  "avocado": svg(`
    <path d="M32 4 Q46 6 48 30 Q52 56 32 60 Q12 56 16 30 Q18 6 32 4Z" fill="#3f6a2a"/>
    <path d="M32 9 Q43 11 44 31 Q47 52 32 55 Q17 52 20 31 Q21 11 32 9Z" fill="#cde58a"/>
    <path d="M32 9 Q43 11 44 31 Q47 52 32 55 Q38 32 32 9Z" fill="#b8d470"/>
    <circle cx="32" cy="40" r="9" fill="#8a5a2b"/><circle cx="29" cy="37" r="2.4" fill="#a8763f"/>`),
  "samba": svg(`
    <path d="M16 20 Q8 4 18 2 Q22 12 24 18Z M48 20 Q56 4 46 2 Q42 12 40 18Z M32 16 Q28 0 32 0 Q36 0 32 16Z" fill="#ffd34d"/>
    <path d="M22 18 Q18 6 24 4 Q26 12 28 16Z M42 18 Q46 6 40 4 Q38 12 36 16Z" fill="#43a047"/>
    <circle cx="32" cy="22" r="7" fill="#c48a5a"/><path d="M22 18 Q32 10 42 18" stroke="#e53935" stroke-width="3" fill="none"/>
    <path d="M24 30 L40 30 L38 40 L26 40Z" fill="#e8b923"/>
    <path d="M26 30 L14 20 M38 30 L50 20" stroke="#c48a5a" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M26 40 Q16 50 18 62 L46 62 Q48 50 38 40Z" fill="#43a047"/><path d="M20 52 L44 52 M18 58 L46 58" stroke="#ffd34d" stroke-width="2"/>`),
  "amazon": svg(`${sky()}
    <path d="M0 18 Q10 10 20 16 Q30 8 40 14 Q50 8 64 14 L64 34 L0 34Z" fill="#2f7a3c"/>
    ${[[6, 20], [18, 16], [30, 18], [42, 14], [54, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#3f8f4a"/>`).join("")}
    <path d="M0 34 L64 34 L64 64 L0 64Z" fill="#8a7a4a"/>
    <path d="M0 40 Q20 36 32 44 Q46 52 64 46 L64 58 Q46 64 32 56 Q18 48 0 52Z" fill="#5a8a6a"/>
    <path d="M24 48 Q30 44 40 48 Q34 50 28 50Z" fill="#4a6a3a"/><circle cx="26" cy="47" r="1" fill="#ffd34d"/>`),
  "churrasco": svg(`
    <rect x="30" y="2" width="4" height="60" fill="#9aa5b1"/><rect x="28" y="56" width="8" height="6" rx="2" fill="#6b4f2a"/>
    ${[[10, "#a8401f"], [24, "#c2553b"], [38, "#a8401f"]].map(([y, c]) => `<path d="M14 ${y} Q32 ${y - 4} 50 ${y} L48 ${y + 12} Q32 ${y + 16} 16 ${y + 12}Z" fill="${c}"/><path d="M18 ${y + 4} L46 ${y + 4} M18 ${y + 8} L46 ${y + 8}" stroke="#6a2a10" stroke-width="1.4"/>`).join("")}`),
  "teatro": svg(`
    <rect x="4" y="6" width="56" height="54" fill="#8a1a1a"/>
    <path d="M4 6 Q12 30 8 60 L4 60Z M60 6 Q52 30 56 60 L60 60Z" fill="#c62828"/>
    <path d="M4 6 L60 6 L60 14 Q46 20 32 14 Q18 20 4 14Z" fill="#c62828"/>
    <path d="M4 14 Q18 20 32 14 Q46 20 60 14" stroke="#e8b923" stroke-width="2" fill="none"/>
    <rect x="12" y="50" width="40" height="10" fill="#e8b923"/>
    <path d="M24 30 L32 24 L40 30 L38 42 L26 42Z" fill="#ffd34d" opacity=".7"/><circle cx="32" cy="36" r="4" fill="#fff" opacity=".6"/>`),
  "gaucho": svg(`${ground("#c9d88a", 56)}
    <path d="M10 44 Q12 34 24 34 L42 34 Q48 26 54 26 L58 30 Q54 32 52 36 L50 44 L50 56 L46 56 L46 46 L22 46 L22 56 L18 56 L18 46 Q12 48 10 44Z" fill="#8a5a2b"/>
    <path d="M24 34 L24 22 L36 22 L36 34Z" fill="#e2453b"/>
    <circle cx="30" cy="16" r="5" fill="#c48a5a"/>
    <ellipse cx="30" cy="11" rx="10" ry="2.4" fill="#2d2a28"/><rect x="25" y="6" width="10" height="5" rx="2" fill="#2d2a28"/>
    <path d="M36 26 Q46 20 50 14" stroke="#c49a6c" stroke-width="2" fill="none"/><ellipse cx="52" cy="12" rx="5" ry="3" fill="none" stroke="#c49a6c" stroke-width="1.6"/>`),
  "iguazu": svg(`${sky()}
    <path d="M0 20 Q32 12 64 20 L64 28 L0 28Z" fill="#3f8f4a"/>
    ${[4, 16, 28, 40, 52].map((x) => `<rect x="${x}" y="26" width="8" height="${18 + (x % 3) * 4}" fill="#bfe6fb"/><path d="M${x + 2} 26 L${x + 2} 44 M${x + 6} 26 L${x + 6} 46" stroke="#e9f7ff" stroke-width="1.4"/>`).join("")}
    <path d="M0 44 Q16 38 32 46 Q48 38 64 44 L64 52 L0 52Z" fill="#fff"/>
    ${water(50, "#8a7a52")}
    <path d="M8 30 Q20 40 30 30 Q40 40 56 30" stroke="#ff8fb1" stroke-width="1.6" fill="none" opacity=".7"/>`),
  "asado": svg(`
    <rect x="4" y="44" width="56" height="6" fill="#4a4e57"/><path d="M8 50 L6 62 M56 50 L58 62" stroke="#4a4e57" stroke-width="3"/>
    <path d="M6 44 Q10 38 14 44 Q18 36 22 44 Q26 38 30 44 Q34 36 38 44 Q42 38 46 44 Q50 36 54 44 Q58 38 60 44Z" fill="#ff7a3c"/>
    <rect x="6" y="38" width="52" height="2" fill="#9aa5b1"/>
    <path d="M10 36 Q20 28 32 32 Q40 26 52 32 L50 38 L12 38Z" fill="#a8401f"/>
    <path d="M14 34 L48 34" stroke="#6a2a10" stroke-width="1.4"/>
    <rect x="40" y="20" width="16" height="8" rx="4" fill="#b5532f"/>`),
  "machu-picchu": svg(`${sky()}
    <path d="M30 40 Q36 6 44 4 Q52 6 56 40Z" fill="#3f8f4a"/><path d="M44 4 Q52 6 56 40 L46 40Z" fill="#2f7a3c"/>
    <path d="M0 64 L0 40 Q20 34 40 40 Q54 44 64 42 L64 64Z" fill="#6fae5f"/>
    ${[[6, 44], [14, 42], [22, 44], [30, 42], [10, 50], [18, 50], [26, 50], [34, 48], [42, 48]].map(([x, y]) => `<rect x="${x}" y="${y}" width="7" height="5" fill="#a9a399"/><path d="M${x - 1} ${y} L${x + 3.5} ${y - 3} L${x + 8} ${y}Z" fill="#8a7a62"/>`).join("")}
    <path d="M0 58 Q32 52 64 58" stroke="#a9a399" stroke-width="2" fill="none"/>`),
  "nazca": svg(`
    <rect width="64" height="64" fill="#e3b989"/>
    <path d="M20 44 Q12 44 12 36 Q12 28 20 28 Q28 28 28 36 L28 20 Q28 12 36 12 Q44 12 44 20 Q44 28 36 28" stroke="#8a5a2b" stroke-width="2" fill="none"/>
    <path d="M28 36 Q36 36 40 44 L48 52 M40 44 L36 56 M20 44 L16 54 M20 44 L26 54" stroke="#8a5a2b" stroke-width="2" fill="none"/>
    <path d="M44 20 Q52 20 54 28 Q56 36 50 38" stroke="#8a5a2b" stroke-width="2" fill="none"/>
    <path d="M4 60 L60 4" stroke="#c99a68" stroke-width="1" opacity=".7"/>`),
  "titicaca": svg(`${sky()}
    <path d="M0 34 L14 14 L26 30 L40 10 L54 28 L64 18 L64 36 L0 36Z" fill="#8a9fb5"/><path d="M10 20 L14 14 L18 20Z M36 16 L40 10 L44 16Z" fill="#fff"/>
    ${water(36, "#2f7fc0")}
    <path d="M10 48 Q32 58 54 48 Q52 54 44 56 L20 56 Q12 54 10 48Z" fill="#e3c66a"/><path d="M10 48 Q8 42 4 40 M54 48 Q58 42 62 42" stroke="#e3c66a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M16 50 L48 50 M18 53 L46 53" stroke="#c9a54f" stroke-width="1.4"/>`),
  "ceviche": svg(`
    <path d="M6 30 Q6 56 32 56 Q58 56 58 30Z" fill="#fbf9f4"/><path d="M32 30 L58 30 Q58 56 32 56Z" fill="#ece7de"/>
    <ellipse cx="32" cy="30" rx="26" ry="8" fill="#f4efe6"/>
    ${[[20, 28], [30, 26], [40, 28], [26, 32], [36, 32]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 2}" width="7" height="5" rx="1.4" fill="#fbf1e8"/>`).join("")}
    <path d="M14 28 Q18 24 22 28 M42 26 Q46 22 50 26" stroke="#9c27b0" stroke-width="2" fill="none"/>
    <g fill="#4caf50"><circle cx="26" cy="26" r="1.2"/><circle cx="34" cy="30" r="1.2"/><circle cx="44" cy="30" r="1.2"/></g>
    <path d="M48 22 A6 6 0 0 1 58 26 L52 28Z" fill="#c5e15a"/>`),
  "boomerang": svg(`
    <path d="M10 50 Q8 20 34 10 Q40 8 42 14 Q22 24 22 48 Q20 56 14 56 Q10 56 10 50Z" fill="#c48a58"/>
    <path d="M34 10 Q40 8 42 14 Q48 30 58 40 Q60 46 54 48 Q42 40 34 10Z" fill="#b07a48"/>
    <g fill="#fbf2e2"><circle cx="18" cy="44" r="1.6"/><circle cx="20" cy="36" r="1.6"/><circle cx="24" cy="28" r="1.6"/><circle cx="30" cy="20" r="1.6"/><circle cx="44" cy="26" r="1.6"/><circle cx="50" cy="36" r="1.6"/></g>`),
  "meat-pie": svg(`
    <path d="M6 32 L58 32 L52 54 L12 54Z" fill="#c9883a"/>
    <path d="M6 32 L12 54 M14 32 L18 54 M22 32 L24 54 M30 32 L30 54 M38 32 L36 54 M46 32 L42 54 M54 32 L48 54" stroke="#a8661f" stroke-width="1.2"/>
    <ellipse cx="32" cy="30" rx="28" ry="9" fill="#e8b04f"/><ellipse cx="32" cy="28" rx="22" ry="6" fill="#f2c45a"/>
    <path d="M24 26 L28 30 M34 26 L38 30" stroke="#a8661f" stroke-width="1.6"/>
    <path d="M40 18 Q48 10 50 20 Q46 26 40 22Z" fill="#e53935"/>`),
  "haka": svg(`
    <path d="M14 62 L18 34 L46 34 L50 62Z" fill="#1d1d1d"/>
    <path d="M18 36 L4 26 L2 32 M46 36 L60 26 L62 32" stroke="#6b3f22" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="32" cy="22" r="10" fill="#6b3f22"/>
    <circle cx="28" cy="20" r="2.4" fill="#fff"/><circle cx="36" cy="20" r="2.4" fill="#fff"/><circle cx="28" cy="20" r="1.2" fill="#1d1d1d"/><circle cx="36" cy="20" r="1.2" fill="#1d1d1d"/>
    <path d="M27 27 Q32 34 37 27Z" fill="#7a1a1a"/><path d="M30 30 L30 34 Q32 36 34 34 L34 30" fill="#e53935"/>
    <path d="M24 44 L40 44" stroke="#fff" stroke-width="2"/><path d="M30 48 L34 48 L32 52Z" fill="#fff"/>`),
  "fjord": svg(`${sky()}
    <path d="M0 64 L0 14 L10 10 L18 20 L22 64Z" fill="#4a6a5a"/><path d="M64 64 L64 12 L52 8 L44 22 L40 64Z" fill="#3f5a4c"/>
    <path d="M20 10 L30 4 L42 12 L36 22 L26 22Z" fill="#6a8a7a"/>
    <path d="M12 14 L12 44" stroke="#e9f7ff" stroke-width="2"/>
    <rect x="22" y="40" width="18" height="24" fill="#2f6a8a"/>
    <path d="M26 50 L36 50 L34 54 L28 54Z" fill="#f4f1ea"/>`),
  "kiwi": svg(`
    <circle cx="26" cy="38" r="20" fill="#8a6a3a"/><circle cx="26" cy="38" r="17" fill="#9ccc3a"/>
    <circle cx="26" cy="38" r="7" fill="#f4f6d8"/>
    ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<ellipse cx="${26 + 10 * Math.cos((a * Math.PI) / 180)}" cy="${38 + 10 * Math.sin((a * Math.PI) / 180)}" rx="1" ry="1.6" fill="#2d2a28" transform="rotate(${a + 90} ${26 + 10 * Math.cos((a * Math.PI) / 180)} ${38 + 10 * Math.sin((a * Math.PI) / 180)})"/>`).join("")}
    <ellipse cx="48" cy="26" rx="13" ry="16" fill="#8a6a3a"/><path d="M48 10 Q62 14 60 30" stroke="#6b4f2a" stroke-width="1" fill="none" opacity=".5"/>`),
};

// にほん の アイコンを つかう もの
WORLD_ICONS["fuji"] = JAPAN_ICONS["fuji"];
WORLD_ICONS["castle-white"] = JAPAN_ICONS["castle-white"];
