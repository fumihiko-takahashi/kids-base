// にほんちず の アイコン（めいぶつ・ものしり）。ぶひんは icon-parts.js
import {
  svg, ground, sky, water, sun, cloud, castle, torii, shrine, pagoda, suspensionBridge,
  mountain, fuji, volcano, waterfall, lake, islands, beach, tree, flowerField,
  noodleBowl, pot, plateOf, meat, fish, roundFruit, dancer, mask,
} from "./icon-parts.js";

const BLACK_CASTLE = { wall: "#2f2f33", shade: "#232326", roof: "#1d1d1f", win: "#f4f1ea" };

export const JAPAN_ICONS = {
  // ================= めいぶつ =================
  "corn": svg(`
    <path d="M32 6 Q46 10 44 40 Q42 54 32 58 Q22 54 20 40 Q18 10 32 6Z" fill="#f6c431"/>
    <g fill="#e8a91c">${[14, 20, 26, 32, 38, 44].map((y) => `<circle cx="27" cy="${y}" r="2"/><circle cx="32" cy="${y + 2}" r="2"/><circle cx="37" cy="${y}" r="2"/>`).join("")}</g>
    <path d="M32 60 Q12 52 14 26 Q22 42 32 60Z" fill="#6cc04a"/><path d="M32 60 Q52 52 50 26 Q42 42 32 60Z" fill="#4caf50"/>`),
  "apple": roundFruit({ color: "#e53935", shade: "#b71c1c" }),
  "wanko-soba": svg(`
    <ellipse cx="22" cy="54" rx="14" ry="4" fill="#9b2a22"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M10 ${52 - i * 6} Q10 ${58 - i * 6} 22 ${58 - i * 6} Q34 ${58 - i * 6} 34 ${52 - i * 6}Z" fill="${i % 2 ? "#c9372f" : "#e2453b"}"/>`).join("")}
    <path d="M30 34 Q30 48 44 48 Q58 48 58 34Z" fill="#e2453b"/><ellipse cx="44" cy="34" rx="14" ry="4" fill="#8a6a4a"/>
    <path d="M34 34 Q40 31 46 34 T56 34" stroke="#c9a77a" stroke-width="2" fill="none"/>
    <rect x="44" y="8" width="2" height="26" rx="1" fill="#c49a6c" transform="rotate(-20 45 20)"/><rect x="48" y="8" width="2" height="26" rx="1" fill="#b5895a" transform="rotate(-14 49 20)"/>`),
  "tanabata": svg(`${sky()}
    <path d="M0 5 L64 5" stroke="#4caf50" stroke-width="3.4"/><path d="M12 3.4 L12 6.6 M32 3.4 L32 6.6 M52 3.4 L52 6.6" stroke="#2f8a3a" stroke-width="1.6"/>
    ${[[12, 17, "#ff8fb1", ["#ff8fb1", "#ffd34d", "#ff8fb1", "#ffd34d", "#ff8fb1"]], [52, 17, "#7ec8f0", ["#7ec8f0", "#fff", "#7ec8f0", "#fff", "#7ec8f0"]], [32, 21, "#ffd34d", ["#e2453b", "#ffd34d", "#8fd6a8", "#ffd34d", "#e2453b"]]].map(([x, y, c, s]) => `<path d="M${x} 5 L${x} ${y - 7}" stroke="#8a7d6d" stroke-width="1"/>
      ${s.map((k, i) => `<path d="M${x - 8 + i * 3.4} ${y + 3} L${x - 5 + i * 3.4} ${y + 3} L${x - 5 + i * 3.6} ${y + 38 + (i % 2) * 3} L${x - 9 + i * 3.8} ${y + 38 + (i % 2) * 3}Z" fill="${k}"/>`).join("")}
      <circle cx="${x}" cy="${y}" r="8.6" fill="${c}"/>${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${(x + 5.2 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(y + 5.2 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="2.4" fill="#fff" opacity=".65"/>`).join("")}<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join("")}`),
  "akita-dog": svg(`
    <path d="M14 26 L12 6 L26 16Z M50 26 L52 6 L38 16Z" fill="#e8994a"/>
    <path d="M16 18 L14 9 L22 15Z M48 18 L50 9 L42 15Z" fill="#fbe3c8"/>
    <path d="M10 34 Q10 14 32 14 Q54 14 54 34 Q54 56 32 58 Q10 56 10 34Z" fill="#e8994a"/>
    <path d="M16 38 Q18 30 26 32 Q32 34 38 32 Q46 30 48 38 Q46 56 32 56 Q18 56 16 38Z" fill="#fff3e3"/>
    <circle cx="24" cy="30" r="2.6" fill="#1d1d1d"/><circle cx="40" cy="30" r="2.6" fill="#1d1d1d"/>
    <ellipse cx="32" cy="40" rx="4" ry="3" fill="#1d1d1d"/>
    <path d="M28 46 Q32 49 36 46" stroke="#1d1d1d" stroke-width="1.6" fill="none"/>`),
  "cherry": svg(`
    <path d="M22 44 Q26 20 40 8 M42 42 Q40 24 40 8" stroke="#5d8a3a" stroke-width="2.4" fill="none"/>
    <path d="M40 8 Q52 4 56 14 Q46 16 40 8Z" fill="#4caf50"/>
    <circle cx="20" cy="46" r="12" fill="#e53935"/><circle cx="44" cy="46" r="12" fill="#d32f2f"/>
    <ellipse cx="15" cy="42" rx="3" ry="2" fill="#fff" opacity=".6"/><ellipse cx="39" cy="42" rx="3" ry="2" fill="#fff" opacity=".6"/>`),
  "peach": svg(`
    <path d="M32 14 Q54 12 54 36 Q54 58 32 58 Q10 58 10 36 Q10 12 32 14Z" fill="#ffb4a8"/>
    <path d="M32 14 Q54 12 54 36 Q54 58 32 58Q40 36 32 14Z" fill="#ff8f86"/>
    <path d="M32 16 Q28 36 32 56" stroke="#f06d64" stroke-width="1.6" fill="none"/>
    <path d="M32 14 Q40 2 52 8 Q44 16 32 14Z" fill="#4caf50"/>`),
  "melon": svg(`
    <circle cx="32" cy="36" r="24" fill="#9ccc65"/><path d="M32 12 A24 24 0 0 1 32 60 Q48 36 32 12Z" fill="#7cb342"/>
    <path d="M14 26 Q32 34 50 22 M10 38 Q32 46 54 34 M14 50 Q32 54 50 46 M24 14 Q20 36 26 58 M40 14 Q44 36 38 58" stroke="#e8f5c8" stroke-width="1.4" fill="none"/>
    <path d="M32 12 L32 4 M26 6 L38 6" stroke="#6b8e23" stroke-width="2.6"/>`),
  "strawberry": svg(`
    <path d="M32 58 Q10 40 12 24 Q14 16 32 18 Q50 16 52 24 Q54 40 32 58Z" fill="#e53935"/>
    <path d="M32 58 Q54 40 52 24 Q50 16 32 18 Q42 36 32 58Z" fill="#c62828"/>
    <g fill="#ffe082">${[[22, 28], [32, 26], [42, 28], [26, 38], [38, 38], [32, 48], [20, 32], [44, 32]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.2" ry="1.8"/>`).join("")}</g>
    <path d="M18 18 Q26 22 32 14 Q38 22 46 18 Q40 12 32 10 Q24 12 18 18Z" fill="#43a047"/>`),
  "cabbage": svg(`<path d="M32 10 Q40 4 46 11 Q56 11 56 21 Q63 28 58 36 Q61 47 51 51 Q46 61 35 58 Q25 63 17 55 Q6 53 7 42 Q0 34 6 26 Q5 15 16 13 Q23 4 32 10Z" fill="#6fb53f"/>
    <path d="M12 30 Q10 18 22 17 Q31 9 41 16 Q54 18 52 32 Q56 44 44 49 Q35 57 25 51 Q11 48 12 30Z" fill="#a5d66b"/>
    <path d="M18 34 Q17 22 30 20 Q46 20 46 34 Q45 48 32 48 Q19 47 18 34Z" fill="#cdeb9c"/>
    <path d="M32 48 Q30 34 34 22 M32 42 Q25 38 22 30 M32 36 Q39 33 43 27 M31 44 Q40 43 44 37" stroke="#f3fbe0" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M9 40 Q14 44 16 52 M55 38 Q50 42 49 48 M12 20 Q16 22 18 20 M50 16 Q47 20 48 22" stroke="#a5d66b" stroke-width="1.6" stroke-linecap="round" fill="none"/>`),
  "koinobori": svg(`${sky()}
    <rect x="8" y="4" width="3" height="60" fill="#8a6533"/><circle cx="9.5" cy="5" r="3" fill="#f2c94c"/>
    ${[["#2d2a28", 12, 22], ["#e2453b", 26, 18], ["#3c79d6", 40, 14]].map(([c, y, w]) => `<path d="M11 ${y} L${11 + w * 2} ${y} L${11 + w * 2 - 6} ${y + 6} L${11 + w * 2} ${y + 12} L11 ${y + 12}Z" fill="${c}"/>
      <circle cx="17" cy="${y + 5}" r="2.6" fill="#fff"/><circle cx="17" cy="${y + 5}" r="1.3" fill="#1d1d1d"/>
      <path d="M24 ${y + 3} q3 3 0 6 M30 ${y + 3} q3 3 0 6 M36 ${y + 3} q3 3 0 6" stroke="rgba(255,255,255,.5)" stroke-width="1.4" fill="none"/>`).join("")}`),
  "peanut": svg(`
    <g transform="rotate(-30 32 32)">
      <path d="M32 6 Q46 6 46 20 Q46 28 40 32 Q46 36 46 44 Q46 58 32 58 Q18 58 18 44 Q18 36 24 32 Q18 28 18 20 Q18 6 32 6Z" fill="#d9b27c"/>
      <path d="M32 6 Q46 6 46 20 Q46 28 40 32 Q46 36 46 44 Q46 58 32 58Z" fill="#c49a62"/>
      <path d="M22 16 L42 16 M21 22 L43 22 M22 42 L42 42 M21 48 L43 48 M26 10 L26 54 M38 10 L38 54" stroke="#b08550" stroke-width="1" opacity=".7"/>
    </g>`),
  "tokyo-tower": svg(`
    <path d="M14 62 Q24 46 28 26 L36 26 Q40 46 50 62 L42 62 Q36 50 32 50 Q28 50 22 62Z" fill="#ff5a1f"/>
    <rect x="17" y="44" width="30" height="4" fill="#fff"/>
    <path d="M28 26 L30 6 L34 6 L36 26Z" fill="#ff5a1f"/>
    <rect x="24" y="24" width="16" height="4" fill="#fff"/><rect x="29" y="14" width="6" height="3" fill="#fff"/>
    <rect x="31.2" y="0" width="1.6" height="7" fill="#ff5a1f"/>
    <path d="M24 40 L40 40 M26 34 L38 34" stroke="#c43e0f" stroke-width="1.2"/>`),
  "shumai": svg(`
    <ellipse cx="32" cy="52" rx="28" ry="8" fill="#b5895a"/><rect x="4" y="40" width="56" height="12" fill="#c9a06f"/><ellipse cx="32" cy="40" rx="28" ry="8" fill="#e8d3ad"/>
    ${[[18, 34], [32, 30], [46, 34]].map(([x, y]) => `<path d="M${x - 8} ${y + 6} L${x - 7} ${y - 4} Q${x} ${y - 9} ${x + 7} ${y - 4} L${x + 8} ${y + 6}Z" fill="#f6e3b4"/><ellipse cx="${x}" cy="${y - 4}" rx="6" ry="2.6" fill="#e9a37f"/><circle cx="${x}" cy="${y - 5}" r="1.6" fill="#6cc04a"/>`).join("")}`),
  "rice-bowl": svg(`
    <path d="M9 34 Q8 25 15 22 Q18 13 27 14 Q34 9 41 14 Q50 14 51 23 Q57 26 55 34Z" fill="#fff" stroke="#d9d4c7" stroke-width="1.4"/>
    <g fill="#e6e1d5"><ellipse cx="22" cy="23" rx="2.4" ry="1.2"/><ellipse cx="31" cy="18" rx="2.4" ry="1.2"/><ellipse cx="41" cy="22" rx="2.4" ry="1.2"/><ellipse cx="29" cy="27" rx="2.4" ry="1.2"/><ellipse cx="46" cy="28" rx="2.4" ry="1.2"/><ellipse cx="16" cy="29" rx="2.4" ry="1.2"/></g>
    <path d="M6 32 Q6 56 32 56 Q58 56 58 32Z" fill="#3c79d6"/><path d="M32 32 L58 32 Q58 56 32 56Z" fill="#2f63b5"/><path d="M22 55 L42 55 L40 60 L24 60Z" fill="#2f63b5"/>
    <path d="M14 44 Q22 40 30 44 M34 46 Q42 42 50 46" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>`),
  "firefly-squid": svg(`<circle cx="32" cy="32" r="30" fill="#14284a"/>
    <path d="M32 8 Q44 18 42 34 L22 34 Q20 18 32 8Z" fill="#6a7fb0"/>
    <path d="M24 34 Q20 46 16 56 M28 34 Q26 48 24 58 M32 34 L32 58 M36 34 Q38 48 40 58 M40 34 Q44 46 48 56" stroke="#6a7fb0" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <circle cx="28" cy="28" r="2" fill="#fff"/><circle cx="36" cy="28" r="2" fill="#fff"/>
    <g fill="#7fe7ff">${[[26, 16], [38, 16], [32, 22], [24, 24], [40, 24], [18, 52], [26, 54], [32, 50], [40, 54], [46, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>`),
  "crab": svg(`
    <path d="M10 24 Q4 14 12 8 Q12 16 18 18Z M54 24 Q60 14 52 8 Q52 16 46 18Z" fill="#e53935"/>
    <path d="M14 26 Q10 34 4 34 M14 34 Q8 42 4 44 M16 40 Q12 48 8 52 M50 26 Q54 34 60 34 M50 34 Q56 42 60 44 M48 40 Q52 48 56 52" stroke="#e53935" stroke-width="3" stroke-linecap="round" fill="none"/>
    <ellipse cx="32" cy="36" rx="20" ry="14" fill="#e53935"/><path d="M32 22 Q52 24 52 36 Q50 48 32 50Z" fill="#c62828"/>
    <path d="M26 24 L24 16 M38 24 L40 16" stroke="#e53935" stroke-width="2.4"/>
    <circle cx="24" cy="15" r="3" fill="#fff"/><circle cx="40" cy="15" r="3" fill="#fff"/><circle cx="24" cy="15" r="1.5" fill="#1d1d1d"/><circle cx="40" cy="15" r="1.5" fill="#1d1d1d"/>`),
  "dinosaur": svg(`${ground("#a5d66b", 56)}
    <path d="M8 46 Q10 30 26 30 L40 30 Q44 16 52 12 Q60 12 58 20 Q54 22 50 22 Q50 34 46 44 L44 56 L38 56 L38 46 L24 46 L24 56 L18 56 L18 46 Q12 48 4 54 Q6 48 8 46Z" fill="#4caf50"/>
    <path d="M26 30 Q34 28 40 30 L40 46 L24 46Z" fill="#3f9a43"/>
    <path d="M20 30 L22 24 L26 30 M28 30 L30 23 L34 30 M36 30 L38 24 L40 30" fill="#f2c94c"/>
    <circle cx="53" cy="16" r="1.6" fill="#1d1d1d"/>`),
  "grapes": svg(`
    <path d="M32 4 Q34 10 32 14" stroke="#6b4f2a" stroke-width="2.4" fill="none"/>
    <path d="M33 10 Q44 4 50 12 Q42 16 33 10Z" fill="#4caf50"/>
    ${[[22, 20], [32, 20], [42, 20], [17, 30], [27, 30], [37, 30], [47, 30], [22, 40], [32, 40], [42, 40], [27, 50], [37, 50], [32, 59]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#7b3fa0"/><circle cx="${x - 2}" cy="${y - 2}" r="1.5" fill="#b388d6"/>`).join("")}`),
  "ski": svg(`${sky()}
    <path d="M0 64 L0 40 Q32 20 64 30 L64 64Z" fill="#f4f7fb"/><path d="M0 52 Q32 34 64 42" stroke="#dbe5ef" stroke-width="2" fill="none"/>
    <path d="M14 50 L52 34 M18 54 L56 38" stroke="#e2453b" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="36" cy="18" r="4" fill="#f8dcc0"/><path d="M33 15 Q36 11 40 15" fill="#3c79d6"/>
    <path d="M34 22 L30 34 L38 40 M30 34 L24 44 M34 26 L44 24 M34 26 L26 30" stroke="#3c79d6" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M44 24 L50 44 M26 30 L20 46" stroke="#5b6573" stroke-width="1.4"/>`),
  "green-tea": svg(`
    <path d="M14 22 L50 22 L46 56 Q32 60 18 56Z" fill="#e9e1cf"/><path d="M32 22 L50 22 L46 56 Q40 58 32 58Z" fill="#d8cdb4"/>
    <ellipse cx="32" cy="22" rx="18" ry="5" fill="#8bc34a"/><ellipse cx="32" cy="22" rx="14" ry="3.4" fill="#a5d66b"/>
    <path d="M18 34 L46 34" stroke="#6b8e5a" stroke-width="2"/>
    <path d="M24 16 Q22 10 26 6 M34 15 Q32 9 36 5" stroke="#dcdcdc" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M48 12 Q60 8 60 20 Q50 22 48 12Z" fill="#4caf50"/>`),
  "car": svg(`
    <path d="M6 42 Q6 32 18 30 L24 18 Q26 14 32 14 L44 14 Q50 14 52 20 L56 30 Q60 32 60 40 L60 46 Q60 48 56 48 L8 48 Q6 48 6 46Z" fill="#e53935"/>
    <path d="M27 20 Q28 18 31 18 L36 18 L36 30 L22 30Z M40 18 L44 18 Q47 18 48 21 L51 30 L40 30Z" fill="#d6f0ff"/>
    <rect x="6" y="38" width="54" height="3" fill="#c62828"/>
    <circle cx="18" cy="48" r="7" fill="#333"/><circle cx="18" cy="48" r="3" fill="#bbb"/><circle cx="48" cy="48" r="7" fill="#333"/><circle cx="48" cy="48" r="3" fill="#bbb"/>
    <circle cx="58" cy="36" r="2" fill="#fff6b0"/>`),
  "lobster": svg(`
    <path d="M40 24 Q56 6 62 4 M38 24 Q50 4 52 2" stroke="#c62828" stroke-width="1.6" fill="none"/>
    <path d="M10 46 Q4 54 8 60 Q14 56 16 50 Q22 58 26 56 Q22 50 22 46Z" fill="#d84315"/>
    <path d="M18 48 Q14 36 22 30 Q30 24 42 24 Q52 26 50 34 Q46 44 34 48 Q26 52 18 48Z" fill="#e64a19"/>
    <path d="M24 30 Q26 40 22 48 M30 27 Q32 38 29 50 M36 25 Q38 36 36 48" stroke="#bf360c" stroke-width="1.6" fill="none"/>
    <path d="M42 34 L52 42 M38 40 L46 50 M34 44 L40 54" stroke="#e64a19" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="46" cy="27" r="1.8" fill="#1d1d1d"/>`),
  "biwako": lake({ far: `${cloud(10, 10, 0.8)}` }),
  "torii-row": svg(`<rect width="64" height="64" fill="#dcefd2"/><g fill="#7fb868"><circle cx="4" cy="20" r="13"/><circle cx="60" cy="20" r="13"/><circle cx="3" cy="42" r="10"/><circle cx="61" cy="42" r="10"/></g><path d="M26 34 L38 34 L52 64 L12 64Z" fill="#cfc6b4"/>
    ${[[0.36, "#b5342b", 37], [0.52, "#c93a30", 43], [0.73, "#d8402f", 50], [1, "#e94b38", 62]].map(([s, c, b]) => `<g transform="translate(${32 - 32 * s} ${b - 60 * s}) scale(${s})"><rect x="11" y="16" width="6.5" height="44" fill="${c}"/><rect x="46.5" y="16" width="6.5" height="44" fill="${c}"/><rect x="11" y="54" width="6.5" height="6" fill="#2d2a28"/><rect x="46.5" y="54" width="6.5" height="6" fill="#2d2a28"/><path d="M2 5 Q32 11 62 5 L60 11 Q32 16 4 11Z" fill="#2d2a28"/><path d="M5 11 Q32 16 59 11 L58 15 Q32 19 6 15Z" fill="${c}"/><rect x="7" y="22" width="50" height="4.6" fill="${c}"/><rect x="29.5" y="15" width="5" height="8" fill="${c}"/></g>`).join("")}`),
  "takoyaki": svg(`
    <path d="M4 40 L60 40 L54 54 L10 54Z" fill="#c49a6c"/><path d="M4 40 L60 40 L58 44 L6 44Z" fill="#a57c50"/>
    ${[[16, 34], [32, 34], [48, 34], [24, 26], [40, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#d9a05b"/><path d="M${x - 7} ${y - 2} Q${x} ${y - 8} ${x + 7} ${y - 2} Q${x} ${y + 2} ${x - 7} ${y - 2}Z" fill="#5a3218"/>`).join("")}
    <path d="M12 28 L20 24 M22 22 L30 18 M34 22 L42 18 M44 28 L52 24 M28 30 L36 30" stroke="#fff" stroke-width="1.4"/>
    <g fill="#6cc04a"><circle cx="18" cy="30" r=".9"/><circle cx="34" cy="24" r=".9"/><circle cx="46" cy="30" r=".9"/><circle cx="26" cy="22" r=".9"/></g>`),
  "castle-white": castle({}),
  "deer": svg(`${ground("#a5d66b", 56)}
    <path d="M38 14 L36 4 M38 10 L42 6 M44 14 L46 4 M44 10 L40 6" stroke="#8a6533" stroke-width="2" stroke-linecap="round"/>
    <path d="M14 32 Q14 24 24 24 L40 24 Q44 24 44 30 L44 36 Q44 40 40 40 L18 40 Q14 40 14 36Z" fill="#c48a58"/>
    <path d="M38 26 L40 14 Q46 12 50 18 Q52 24 46 26 L44 34Z" fill="#c48a58"/>
    <path d="M18 40 L18 56 M24 40 L24 56 M36 40 L36 56 M42 40 L42 56" stroke="#a8713f" stroke-width="3.4"/>
    <g fill="#f4e1c8"><circle cx="20" cy="28" r="1.4"/><circle cx="26" cy="31" r="1.4"/><circle cx="32" cy="28" r="1.4"/><circle cx="24" cy="35" r="1.4"/><circle cx="34" cy="34" r="1.4"/></g>
    <circle cx="46" cy="18" r="1.6" fill="#1d1d1d"/><circle cx="51" cy="22" r="1.4" fill="#3d2a1a"/>`),
  "mikan": roundFruit({ color: "#ff9800", shade: "#ef6c00", dots: `<g fill="#ffb74d"><circle cx="24" cy="30" r="1"/><circle cx="38" cy="26" r="1"/><circle cx="40" cy="44" r="1"/><circle cx="26" cy="46" r="1"/></g>` }),
  "pear": roundFruit({ color: "#e3c16f", shade: "#c9a14f", leaf: "#7cb342", dots: `<g fill="#b8903f">${[[22, 30], [30, 26], [40, 32], [26, 42], [36, 46], [44, 40], [18, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1"/>`).join("")}</g>` }),
  "orochi": svg(`
    <path d="M10 60 Q24 44 30 52 Q38 60 52 48 L56 56 Q40 66 28 60 Q22 56 10 60Z" fill="#3f9a43"/>
    ${[[12, 18, -20], [32, 10, 0], [52, 18, 20]].map(([x, y, r]) => `<path d="M32 52 Q${(x + 32) / 2} ${y + 24} ${x} ${y + 8}" stroke="#4caf50" stroke-width="7" fill="none" stroke-linecap="round"/>
      <g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="#4caf50"/><circle cx="${x - 3}" cy="${y - 2}" r="1.8" fill="#ffd34d"/><circle cx="${x + 3}" cy="${y - 2}" r="1.8" fill="#ffd34d"/><path d="M${x} ${y + 5} L${x - 2} ${y + 10} M${x} ${y + 5} L${x + 2} ${y + 10}" stroke="#e2453b" stroke-width="1.2"/></g>`).join("")}`),
  "dango": svg(`<rect x="30.4" y="2" width="3.2" height="60" rx="1.6" fill="#c49a6c"/>
    ${[13, 29, 45].map((y, i) => `<circle cx="32" cy="${y}" r="9" fill="${i % 2 ? "#f0dca6" : "#f6e8be"}" stroke="#d9bd7c" stroke-width="1"/><path d="M26 ${y - 3} Q28 ${y - 6} 32 ${y - 6}" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>`).join("")}`),
  "momiji-manju": svg(`
    <path d="M32 6 L37 20 L52 14 L44 28 L60 32 L44 38 L50 52 L36 44 L32 58 L28 44 L14 52 L20 38 L4 32 L20 28 L12 14 L27 20Z" fill="#c98a4b"/>
    <path d="M32 58 L28 44 L14 52 L20 38 L4 32 L20 28 L12 14 L27 20 L32 6Z" fill="#d99c5c"/>
    <path d="M32 18 L32 48 M20 26 L32 36 L44 26 M18 42 L32 36 L46 42" stroke="#a96a33" stroke-width="1.4" fill="none"/>`),
  "fugu": svg(`
    <path d="M50 32 L62 22 L60 32 L62 42Z" fill="#c9a15f"/>
    <circle cx="30" cy="32" r="22" fill="#e8c77a"/><path d="M10 36 Q30 58 50 36 Q40 48 30 48 Q16 48 10 36Z" fill="#fff6e0"/>
    <g fill="#b88a3a">${[[18, 18], [30, 12], [42, 18], [12, 28], [48, 28], [20, 26], [38, 24]].map(([x, y]) => `<path d="M${x} ${y} l2 -4 l2 4Z"/>`).join("")}</g>
    <g fill="#8a6a2a"><circle cx="24" cy="22" r="1.5"/><circle cx="34" cy="20" r="1.5"/><circle cx="40" cy="28" r="1.5"/></g>
    <circle cx="16" cy="30" r="4" fill="#fff"/><circle cx="15" cy="30" r="2" fill="#1d1d1d"/>
    <ellipse cx="9" cy="38" rx="2" ry="1.4" fill="#d06a5a"/>`),
  "awa-odori": dancer({ robe: "#3c79d6", robe2: "#2f63b5", hat: `<path d="M14 22 Q32 2 50 22 Q32 16 14 22Z" fill="#e8c97a"/><path d="M14 22 Q32 18 50 22" stroke="#c9a54f" stroke-width="1.4" fill="none"/>` }),
  "udon": noodleBowl({ soup: "#efd9a7", noodle: "#fff8e1", bowl: "#2f2f33", bowl2: "#1d1d1f", toppings: ["naruto", "negi"], thick: true }),
  "juice": svg(`
    <path d="M18 14 L46 14 L42 58 L22 58Z" fill="#ffb74d"/><path d="M32 14 L46 14 L42 58 L32 58Z" fill="#ffa726"/>
    <path d="M18 14 L46 14 L45 22 L19 22Z" fill="#fff" opacity=".35"/>
    <rect x="34" y="2" width="3" height="20" fill="#e2453b" transform="rotate(14 35 12)"/>
    <circle cx="48" cy="16" r="9" fill="#ff9800"/><path d="M48 7 L48 25 M39 16 L57 16 M42 10 L54 22 M54 10 L42 22" stroke="#ffe0b2" stroke-width="1.2"/>`),
  "katsuo": fish({ body: "#3d5a80", belly: "#d9e4ee", fin: "#2c4766", stripes: `<path d="M12 38 Q30 42 48 38 M14 41 Q30 45 46 41" stroke="#6c7fa0" stroke-width="1.4" fill="none"/>` }),
  "yatai": svg(`
    <rect x="6" y="18" width="52" height="6" fill="#8a5a2b"/><path d="M4 18 L32 8 L60 18Z" fill="#a06a35"/>
    <rect x="10" y="24" width="44" height="12" fill="#e2453b"/><path d="M21 24 L21 36 M32 24 L32 36 M43 24 L43 36" stroke="#fff" stroke-width="1.4"/>
    <rect x="8" y="36" width="48" height="18" fill="#c48a58"/><rect x="8" y="36" width="48" height="4" fill="#a8713f"/>
    <circle cx="16" cy="56" r="6" fill="#4a4e57"/><circle cx="48" cy="56" r="6" fill="#4a4e57"/>
    <ellipse cx="56" cy="30" rx="5" ry="7" fill="#ffd34d"/><rect x="54" y="22" width="4" height="2" fill="#2d2a28"/>`),
  "castella": svg(`
    <path d="M6 30 L40 20 L58 28 L24 40Z" fill="#7a4a24"/>
    <path d="M6 30 L24 40 L24 56 L6 46Z" fill="#f6d36b"/><path d="M24 40 L58 28 L58 44 L24 56Z" fill="#f2c443"/>
    <path d="M6 44 L24 54 L58 42" stroke="#c89a3a" stroke-width="2" fill="none"/>
    <path d="M6 30 L24 40 L58 28" stroke="#5a3418" stroke-width="2" fill="none"/>`),
  "watermelon": svg(`
    <path d="M4 22 A28 28 0 0 0 60 22 Z" fill="#43a047"/><path d="M8 22 A24 24 0 0 0 56 22 Z" fill="#f4f1ea"/><path d="M11 22 A21 21 0 0 0 53 22 Z" fill="#ef5350"/>
    <g fill="#2b2b2b"><ellipse cx="22" cy="26" rx="1.3" ry="2.1"/><ellipse cx="32" cy="29" rx="1.3" ry="2.1"/><ellipse cx="42" cy="26" rx="1.3" ry="2.1"/><ellipse cx="27" cy="35" rx="1.3" ry="2.1"/><ellipse cx="37" cy="35" rx="1.3" ry="2.1"/></g>`),
  "onsen": svg(`
    <ellipse cx="32" cy="50" rx="28" ry="10" fill="#8a8f96"/><ellipse cx="32" cy="48" rx="24" ry="7" fill="#7fd0e8"/>
    <ellipse cx="32" cy="38" rx="10" ry="5" fill="none" stroke="#e2453b" stroke-width="3.4"/>
    <path d="M22 30 Q18 22 22 16 Q26 10 22 4 M32 30 Q28 22 32 16 Q36 10 32 4 M42 30 Q38 22 42 16 Q46 10 42 4" stroke="#e2453b" stroke-width="3.4" fill="none" stroke-linecap="round"/>`),
  "mango": svg(`
    <path d="M14 40 Q10 18 30 12 Q52 8 54 30 Q56 52 34 56 Q16 58 14 40Z" fill="#ffb300"/>
    <path d="M30 12 Q52 8 54 30 Q56 52 34 56 Q46 34 30 12Z" fill="#e53935" opacity=".75"/>
    <path d="M30 12 Q30 6 34 4" stroke="#6b4f2a" stroke-width="2.4" fill="none"/><path d="M33 7 Q44 2 50 8 Q42 12 33 7Z" fill="#4caf50"/>`),
  "sakurajima": volcano({ bg: `${sky()}${water(50)}`, front: "" }),
  "pineapple": svg(`
    <path d="M32 22 L24 4 L30 12 L32 2 L34 12 L40 4Z" fill="#43a047"/><path d="M32 22 L18 10 L28 20 M32 22 L46 10 L36 20" stroke="#43a047" stroke-width="3" fill="none"/>
    <ellipse cx="32" cy="42" rx="17" ry="20" fill="#f6b62d"/><path d="M32 22 Q49 22 49 42 Q49 62 32 62Z" fill="#e8a218"/>
    <path d="M18 32 L42 60 M16 44 L32 62 M22 24 L48 52 M46 32 L22 60 M48 44 L32 62 M42 24 L16 52" stroke="#c78512" stroke-width="1.4"/>`),

  // ================= ものしり（にほん） =================
  "snow-sculpture": svg(`${sky("#dbeefc")}
    <rect x="4" y="54" width="56" height="10" fill="#f4f8fc"/>
    <path d="M10 54 L10 30 L22 30 L22 22 L42 22 L42 30 L54 30 L54 54Z" fill="#ffffff"/>
    <path d="M42 22 L42 30 L54 30 L54 54 L42 54Z" fill="#dbe8f4"/>
    <path d="M10 30 L10 26 L14 26 L14 30 M18 30 L18 26 L22 26 M42 26 L46 26 L46 30 M50 30 L50 26 L54 26 L54 30 M26 22 L26 16 L38 16 L38 22" fill="#fff" stroke="#dbe8f4"/>
    <path d="M28 54 L28 42 Q32 36 36 42 L36 54Z" fill="#b9d3ea"/>
    <g fill="#fff"><circle cx="8" cy="10" r="1.6"/><circle cx="20" cy="6" r="1.4"/><circle cx="48" cy="8" r="1.6"/><circle cx="58" cy="16" r="1.4"/></g>`),
  "bear": svg(`
    <circle cx="14" cy="16" r="8" fill="#8d5a32"/><circle cx="50" cy="16" r="8" fill="#8d5a32"/><circle cx="14" cy="16" r="4" fill="#c48a58"/><circle cx="50" cy="16" r="4" fill="#c48a58"/>
    <circle cx="32" cy="36" r="24" fill="#8d5a32"/><path d="M32 12 A24 24 0 0 1 32 60 Q48 36 32 12Z" fill="#7a4b28" opacity=".6"/>
    <ellipse cx="32" cy="44" rx="11" ry="8" fill="#d9a873"/><ellipse cx="32" cy="40" rx="4" ry="3" fill="#2d1d12"/>
    <circle cx="23" cy="32" r="2.6" fill="#1d1d1d"/><circle cx="41" cy="32" r="2.6" fill="#1d1d1d"/>`),
  "potato": svg(`
    <path d="M10 36 Q8 20 26 18 Q44 14 54 26 Q60 40 46 50 Q30 58 16 50 Q10 46 10 36Z" fill="#c99a5f"/>
    <path d="M46 50 Q60 40 54 26 Q50 40 34 50 Q24 54 16 50 Q30 58 46 50Z" fill="#b3854b"/>
    <g fill="#9a6e3a"><circle cx="22" cy="30" r="1.6"/><circle cx="36" cy="26" r="1.6"/><circle cx="44" cy="36" r="1.6"/><circle cx="26" cy="42" r="1.6"/></g>`),
  "jomon-house": svg(`${sky()}${ground("#a5d66b", 52)}
    <path d="M6 54 L32 12 L58 54Z" fill="#b08a55"/><path d="M32 12 L58 54 L40 54Z" fill="#94723f"/>
    <path d="M14 44 L50 44 M18 36 L46 36 M22 28 L42 28" stroke="#8a6a3a" stroke-width="1.4"/>
    <path d="M26 54 L26 44 Q32 40 38 44 L38 54Z" fill="#4a3424"/>
    <path d="M28 12 L32 6 L36 12" stroke="#8a6a3a" stroke-width="2" fill="none"/>`),
  "nebuta": svg(`<rect width="64" height="64" fill="#1c2240"/>
    <rect x="6" y="50" width="52" height="8" fill="#5b4636"/>
    <path d="M8 50 Q6 20 32 12 Q58 20 56 50Z" fill="#f6e3a0"/>
    <path d="M18 24 Q24 18 30 24 M34 24 Q40 18 46 24" stroke="#1d1d1d" stroke-width="3" fill="none"/>
    <circle cx="24" cy="30" r="4" fill="#fff"/><circle cx="40" cy="30" r="4" fill="#fff"/><circle cx="24" cy="30" r="2" fill="#1d1d1d"/><circle cx="40" cy="30" r="2" fill="#1d1d1d"/>
    <path d="M14 22 Q20 30 16 40 M50 22 Q44 30 48 40" stroke="#e2453b" stroke-width="3" fill="none"/>
    <path d="M22 42 Q32 50 42 42" stroke="#e2453b" stroke-width="3" fill="#7a1a1a"/>
    <path d="M10 16 L4 6 M54 16 L60 6" stroke="#3c79d6" stroke-width="3"/>`),
  "beech-forest": svg(`${sky()}
    ${[[12, 30, "#3f8f4a"], [52, 28, "#3f8f4a"], [32, 22, "#5fae5a"], [22, 36, "#4c9f50"], [44, 38, "#4c9f50"]].map(([x, y, c]) => `<rect x="${x - 2}" y="${y}" width="4" height="${60 - y}" fill="#a39a8a"/><circle cx="${x}" cy="${y}" r="12" fill="${c}"/>`).join("")}
    ${ground("#7fbf6a", 58)}`),
  "garlic": svg(`
    <path d="M32 4 Q34 14 34 18" stroke="#c9c3b8" stroke-width="4" fill="none"/>
    <path d="M32 18 Q54 22 52 42 Q50 58 32 58 Q14 58 12 42 Q10 22 32 18Z" fill="#f7f3ec"/>
    <path d="M32 18 Q54 22 52 42 Q50 58 32 58 Q42 38 32 18Z" fill="#e8e1d4"/>
    <path d="M32 18 Q22 38 32 58 M32 18 Q44 36 40 56 M32 18 Q20 34 22 54" stroke="#e2d6c4" stroke-width="1.4" fill="none"/>
    <path d="M24 58 L24 62 M32 58 L32 62 M40 58 L40 62" stroke="#c9b9a0" stroke-width="1.4"/>`),
  "iron-kettle": svg(`
    <path d="M14 30 Q14 5 32 5 Q50 5 50 30" stroke="#3a3a3a" stroke-width="3.4" fill="none"/>
    <path d="M50 46 Q58 42 58 29 L63 27 Q64 46 52 53Z" fill="#2c2c2e"/>
    <path d="M8 42 Q8 26 32 26 Q56 26 56 42 Q56 58 32 58 Q8 58 8 42Z" fill="#3d3d40"/>
    <path d="M32 26 Q56 26 56 42 Q56 58 32 58Z" fill="#2c2c2e"/>
    <ellipse cx="32" cy="27" rx="11" ry="3.4" fill="#55555a"/><circle cx="32" cy="22" r="2.8" fill="#55555a"/>
    <g fill="#66666b">${[[14, 38], [20, 36], [26, 35], [32, 35], [38, 35], [44, 36], [50, 38], [13, 44], [19, 43], [26, 42], [32, 42], [38, 42], [45, 43], [51, 44], [17, 50], [24, 49], [32, 49], [40, 49], [47, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5"/>`).join("")}</g>`),
  "white-rocks-beach": svg(`${sky()}<rect y="38" width="64" height="26" fill="#2f9fd6"/>
    <path d="M2 42 L7 24 L12 28 L17 12 L23 22 L27 18 L33 42Z" fill="#fbf9f4"/><path d="M17 12 L23 22 L27 18 L33 42 L20 42Z" fill="#dcd8cd"/>
    <path d="M34 42 L39 26 L44 31 L49 17 L55 27 L61 42Z" fill="#fbf9f4"/><path d="M49 17 L55 27 L61 42 L48 42Z" fill="#dcd8cd"/>
    <g fill="#2f7a3c"><circle cx="15" cy="11" r="4"/><circle cx="20" cy="9" r="4.4"/><circle cx="25" cy="16" r="3.4"/><circle cx="47" cy="15" r="3.8"/><circle cx="52" cy="17" r="3.8"/><circle cx="8" cy="23" r="2.8"/></g>
    <path d="M0 45 Q8 43 16 45 T32 45 T48 45 T64 45" stroke="#9fe0f2" stroke-width="1.5" fill="none"/>
    <path d="M0 54 Q32 47 64 56 L64 64 L0 64Z" fill="#f1ede2"/><g fill="#cfc9ba"><circle cx="10" cy="59" r="1.4"/><circle cx="24" cy="57" r="1.2"/><circle cx="38" cy="60" r="1.6"/><circle cx="52" cy="59" r="1.2"/></g>`),
  "reimen": noodleBowl({ soup: "#d9c9a8", noodle: "#efe6d0", bowl: "#c9d1da", bowl2: "#aab4bf", toppings: ["beef", "kimchi", "egg", "ice"] }),
  "horse-statue": svg(`${sky()}<rect x="12" y="55" width="42" height="9" fill="#a9a399"/><rect x="8" y="60" width="50" height="4" fill="#8e887c"/>
    <path d="M14 34 Q6 38 7 50 Q12 48 15 40Z" fill="#33403a"/>
    <path d="M12 38 Q12 31 22 31 L36 31 Q42 26 44 17 L46 12 L49 16 Q55 19 58 26 L55 30 L49 28 Q50 36 45 42 L46 47 L44 55 L40 55 L41 47 L37 43 L25 43 L21 47 L22 55 L18 55 L17 47 Q12 44 12 38Z" fill="#5a6b60"/>
    <path d="M44 17 Q40 22 37 30 L41 28 Q44 23 46 18Z" fill="#33403a"/><circle cx="51" cy="21.5" r="1" fill="#1d1d1d"/>
    <path d="M24 33 L26 45 L31 47 L31 33Z" fill="#33403a"/>
    <path d="M22 34 L24 19 Q29 16 34 19 L36 34Z" fill="#3f4d46"/><path d="M32 22 L40 28 L46 25" stroke="#3f4d46" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="29.5" cy="13" r="4.2" fill="#7d8f84"/><path d="M23 14 Q22 6 29.5 6 Q37 6 36 13 L33 11 L25 11Z" fill="#33403a"/>
    <path d="M25 7 Q27 -1 41 2 Q32 2 29.5 8Z" fill="#e8b923"/>`),
  "pine-islands": islands({ tree: "#2f7a3c", rock: "#c4b9a4", count: 4 }),
  "gyutan": plateOf(`${[[18, 40], [32, 36], [46, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="#d98a7a"/><path d="M${x - 6} ${y - 2} L${x + 6} ${y - 2} M${x - 6} ${y + 2} L${x + 6} ${y + 2}" stroke="#8a4a3a" stroke-width="1.4"/>`).join("")}<circle cx="48" cy="30" r="5" fill="#ffd34d"/>`),
  "samurai-house": svg(`${sky()}${ground("#a5d66b", 55)}
    <path d="M8 28 L56 28 L56 44 L8 44Z" fill="#efe7d6"/><path d="M8 34 L56 34 M20 28 L20 44 M44 28 L44 44" stroke="#5a4632" stroke-width="1.6"/>
    <path d="M1 30 L14 14 L50 14 L63 30Z" fill="#5b5146"/><path d="M12 16 L52 16" stroke="#3d362e" stroke-width="3"/>
    <rect x="0" y="42" width="64" height="15" fill="#2f2f33"/><rect x="0" y="40" width="64" height="3" fill="#4a4e57"/><path d="M6 43 L6 57 M13 43 L13 57 M20 43 L20 57 M27 43 L27 57 M34 43 L34 57" stroke="#48484d" stroke-width="1"/>
    <path d="M50 60 Q48 40 51 20" stroke="#6b4f2a" stroke-width="3.4" fill="none"/>
    <path d="M36 26 Q38 8 51 8 Q64 8 64 24 L64 30 Q56 22 50 24 Q42 22 36 26Z" fill="#ffc1d6"/>
    ${[[37, 24, 44], [41, 22, 50], [45, 22, 46], [54, 22, 48], [58, 23, 52], [62, 24, 44]].map(([x, a, b], i) => `<path d="M${x} ${a} L${x - (i < 3 ? 1 : -0.6)} ${b}" stroke="${i % 2 ? "#ffa9c6" : "#ffc1d6"}" stroke-width="3.2" stroke-linecap="round"/>`).join("")}`),
  "namahage": mask({ face: "#d23b2f", shade: "#a92a22", hair: "#c9b48a", horns: true }),
  "tazawako": svg(`${sky()}<path d="M0 32 Q12 20 24 28 Q40 14 64 29 L64 38 L0 38Z" fill="#5a9a4c"/><path d="M28 27 Q44 16 64 29 L64 38 L34 38Z" fill="#4a8a40"/>
    <rect y="36" width="64" height="28" fill="#2566b0"/><path d="M0 42 Q8 40 16 42 T32 42 T48 42 T64 42 M0 58 Q8 56 16 58 T32 58 T48 58 T64 58" stroke="#7fb4e8" stroke-width="1.5" fill="none"/>
    <path d="M22 58 L25 52 L41 52 L44 58Z" fill="#c9c3b6"/>
    <path d="M27 53 Q26 40 29 33 Q28 27 30 25 L36 25 Q39 27 37 34 Q40 42 38 53Z" fill="#e8b923"/><path d="M33 25 L36 25 Q39 27 37 34 Q40 42 38 53 L33 53Z" fill="#c4900f"/>
    <path d="M37 28 L43 24 L41 17 M29 28 L25 34 L27 40" stroke="#d9a51c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="33" cy="20" r="4.6" fill="#f2c94c"/><path d="M28.4 20 Q28 14.6 33 14.4 Q38 14.6 37.6 20 Q38 25 36 27 L35 18 L31 17Z" fill="#c4900f"/>`),
  "kiritanpo": svg(`
    ${[[-16, "#f1e2b8"], [0, "#f6e8c2"], [16, "#f1e2b8"]].map(([dx, c]) => `<g transform="translate(${dx} 0) rotate(${dx / 2} 32 32)"><rect x="31" y="2" width="2.4" height="60" fill="#c49a6c"/><rect x="26" y="12" width="12" height="36" rx="6" fill="${c}"/><path d="M26 20 L38 20 M26 28 L38 28 M26 36 L38 36" stroke="#d9a05b" stroke-width="2"/></g>`).join("")}`),
  "yamadera": svg(`${sky()}
    <path d="M10 64 L18 30 Q24 18 34 20 Q46 22 50 40 L56 64Z" fill="#8a8f7a"/>
    <path d="M34 20 Q46 22 50 40 L56 64 L40 64Z" fill="#75796a"/>
    <circle cx="16" cy="40" r="8" fill="#4c9f50"/><circle cx="50" cy="52" r="8" fill="#4c9f50"/>
    <rect x="26" y="12" width="14" height="8" fill="#c0392b"/><path d="M22 14 L33 6 L44 14Z" fill="#4a3a2a"/>
    <path d="M24 60 L26 50 L28 42 L30 34 L32 26" stroke="#c9b9a0" stroke-width="2.4" stroke-dasharray="2 1.5" fill="none"/>`),
  "hanagasa": svg(`<path d="M12 40 Q8 52 14 62 M52 38 Q57 50 51 61" stroke="#e2453b" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <ellipse cx="32" cy="33" rx="30" ry="21" fill="#e8c97a"/><ellipse cx="32" cy="33" rx="30" ry="21" fill="none" stroke="#c9a54f" stroke-width="2"/>
    <path d="M32 33 L4 27 M32 33 L10 46 M32 33 L22 53 M32 33 L44 53 M32 33 L54 46 M32 33 L60 27 M32 33 L50 17 M32 33 L32 12 M32 33 L14 18" stroke="#c9a54f" stroke-width="1"/>
    ${[[32, 17], [47, 22], [52, 34], [44, 45], [32, 49], [20, 45], [12, 34], [17, 22], [32, 33]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="-3.2" r="3" fill="#e2302b" transform="rotate(${a})"/>`).join("")}<circle r="1.9" fill="#ffd34d"/></g>`).join("")}`),
  "snow-monster": svg(`<rect width="64" height="64" fill="#8fc1ea"/>
    <path d="M0 44 Q32 32 64 42 L64 64 L0 64Z" fill="#e6f0f9"/>
    ${[[50, 20, 0.62], [15, 20, 0.86], [36, 6, 1.12]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q6 1 6 7 Q11 8 9 15 Q15 17 12 25 Q18 29 13 37 L-13 37 Q-17 30 -12 25 Q-15 18 -9 15 Q-11 8 -6 7 Q-6 1 0 0Z" fill="#fff"/><path d="M0 0 Q6 1 6 7 Q11 8 9 15 Q15 17 12 25 Q18 29 13 37 L3 37 Q9 27 4 20 Q6 10 0 0Z" fill="#c9dcee"/><path d="M-6 8 Q-2 11 2 9 M-9 17 Q-3 20 3 18 M-11 27 Q-4 30 4 28" stroke="#b5cde4" stroke-width="1.4" fill="none"/></g>`).join("")}
    <path d="M0 56 Q32 44 64 54 L64 64 L0 64Z" fill="#fff"/>`),
  "imoni": pot({ soup: "#c9a074", items: `<circle cx="22" cy="29" r="4" fill="#efe6d0"/><circle cx="34" cy="27" r="4" fill="#efe6d0"/><path d="M38 30 Q44 26 50 30" stroke="#a85a3a" stroke-width="3"/><path d="M14 30 L22 26" stroke="#57b34d" stroke-width="2"/>` }),
  "castle-red-roof": castle({ roof: "#b8473b" }),
  "inawashiro": lake({ hill: "#5c8a4c", hill2: "#4a7a3c", far: `<path d="M10 40 L28 14 L46 40Z" fill="#7d8fa0"/><path d="M28 14 L46 40 L34 40Z" fill="#6a7c8c"/>` }),
  "ramen-shoyu": noodleBowl({ soup: "#a86a32", noodle: "#f2d88a", toppings: ["chashu", "naruto", "negi", "nori"] }),
  "inro": svg(`
    <path d="M32 2 L32 14" stroke="#e2453b" stroke-width="2"/><circle cx="32" cy="14" r="3" fill="#c9a24a"/>
    <rect x="14" y="18" width="36" height="42" rx="6" fill="#2d2a28"/>
    <path d="M14 30 L50 30 M14 42 L50 42" stroke="#4a4642" stroke-width="1.4"/>
    <circle cx="32" cy="38" r="9" fill="none" stroke="#e8b923" stroke-width="2"/>
    <path d="M32 31 Q28 36 32 38 Q36 36 32 31Z M25 41 Q30 39 32 38 Q30 42 25 41Z M39 41 Q34 39 32 38 Q34 42 39 41Z" fill="#e8b923"/>`),
  "plum-blossom": svg(`${sky("#f2f7ec")}
    <path d="M4 60 Q20 40 30 36 Q44 30 60 8" stroke="#5a3f2a" stroke-width="4" fill="none"/>
    <path d="M30 36 Q30 22 22 12" stroke="#5a3f2a" stroke-width="3" fill="none"/>
    ${[[22, 12], [30, 36], [44, 26], [56, 12], [14, 50], [36, 32]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="-4" r="3.4" fill="${i % 2 ? "#ff8fb1" : "#fff"}" transform="rotate(${a})"/>`).join("")}<circle r="2" fill="#ffd34d"/></g>`).join("")}`),
  "natto": svg(`
    <path d="M6 30 Q6 54 32 54 Q58 54 58 30Z" fill="#d9c08a"/><path d="M6 30 Q6 54 32 54 Q58 54 58 30" stroke="#b89a5a" stroke-width="1.6" fill="none"/>
    <ellipse cx="32" cy="30" rx="26" ry="8" fill="#c99a52"/>
    <g fill="#b5823c">${[[18, 28], [26, 26], [34, 27], [42, 26], [48, 30], [22, 32], [30, 32], [38, 32], [44, 34]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="2.4"/>`).join("")}</g>
    <path d="M20 26 Q26 16 32 26 M36 26 Q42 14 46 28" stroke="#f4f1ea" stroke-width="1" fill="none"/>
    <rect x="38" y="4" width="2" height="26" fill="#c49a6c" transform="rotate(24 39 17)"/>`),
  "yomeimon": svg(`
    <rect x="4" y="56" width="56" height="6" fill="#c9c3b8"/>
    <rect x="10" y="28" width="44" height="28" fill="#f7f4ec"/>
    <rect x="14" y="30" width="5" height="26" fill="#e8e3d6"/><rect x="45" y="30" width="5" height="26" fill="#e8e3d6"/>
    <path d="M24 56 L24 40 Q32 32 40 40 L40 56Z" fill="#3d3226"/>
    <rect x="10" y="24" width="44" height="5" fill="#e8b923"/>
    <g fill="#3aa37f"><rect x="12" y="25" width="4" height="3"/><rect x="22" y="25" width="4" height="3"/><rect x="32" y="25" width="4" height="3"/><rect x="42" y="25" width="4" height="3"/></g>
    <path d="M2 26 Q12 23 16 12 L48 12 Q52 23 62 26 L56 27.6 Q32 22 8 27.6Z" fill="#2d2a28"/>
    <path d="M24 12 L32 4 L40 12" fill="#e8b923"/>
    <circle cx="20" cy="20" r="1.6" fill="#e8b923"/><circle cx="44" cy="20" r="1.6" fill="#e8b923"/>`),
  "pottery-jar": svg(`
    <path d="M22 8 L42 8 L40 16 Q54 22 54 38 Q54 58 32 58 Q10 58 10 38 Q10 22 24 16Z" fill="#9a6a44"/>
    <path d="M32 8 L42 8 L40 16 Q54 22 54 38 Q54 58 32 58Z" fill="#84593a"/>
    <path d="M12 34 Q32 30 52 34" stroke="#d9c2a0" stroke-width="5" fill="none"/>
    <path d="M14 34 Q22 40 30 34 Q38 40 46 34" stroke="#3d5a80" stroke-width="2" fill="none"/>`),
  "kegon-falls": waterfall({}),
  "gyoza": plateOf(`${[[20, 30], [44, 30], [13, 41], [33, 42], [52, 41]].map(([x, y]) => `<path d="M${x - 11} ${y + 4} Q${x - 9} ${y - 10} ${x} ${y - 10} Q${x + 9} ${y - 10} ${x + 11} ${y + 4} Q${x} ${y + 9} ${x - 11} ${y + 4}Z" fill="#f3e0b5" stroke="#d9b978" stroke-width=".8"/><path d="M${x - 11} ${y + 4} Q${x} ${y} ${x + 11} ${y + 4} Q${x} ${y + 9} ${x - 11} ${y + 4}Z" fill="#c07a2c"/><path d="M${x - 6} ${y - 6} L${x - 5} ${y - 2} M${x - 2} ${y - 9} L${x - 1.6} ${y - 4} M${x + 2.4} ${y - 9} L${x + 2} ${y - 4} M${x + 6} ${y - 6} L${x + 5} ${y - 2}" stroke="#cfa964" stroke-width="1.2" stroke-linecap="round"/>`).join("")}`),
  "silk-mill": svg(`${sky()}${ground("#a5d66b", 56)}
    <rect x="2" y="30" width="60" height="26" fill="#b5654a"/>
    <path d="M0 32 L32 18 L64 32Z" fill="#5b6573"/>
    <g fill="#f4f1ea">${[6, 14, 22, 38, 46, 54].map((x) => `<rect x="${x}" y="36" width="5" height="8"/><rect x="${x}" y="46" width="5" height="7"/>`).join("")}</g>
    <path d="M28 56 L28 42 Q32 38 36 42 L36 56Z" fill="#5a3a24"/>
    <path d="M2 34 L62 34 M2 45 L62 45" stroke="#9a5038" stroke-width="1"/>`),
  "konnyaku": svg(`<path d="M2 48 L50 48 L62 56 L14 56Z" fill="#d6b27a"/><path d="M14 56 L62 56 L62 60 L14 60Z M2 48 L14 56 L14 60 L2 52Z" fill="#b08a52"/>
    <path d="M6 28 L34 28 L34 48 L6 48Z" fill="#8f9198"/><path d="M6 28 L14 20 L42 20 L34 28Z" fill="#a9abb2"/><path d="M34 28 L42 20 L42 40 L34 48Z" fill="#75777e"/>
    ${[[42, 0], [52, 2]].map(([x, d]) => `<g transform="rotate(${8 + d * 4} ${x} 48)"><path d="M${x - 1} 30 L${x + 3} 30 L${x + 3} 50 L${x - 1} 50Z" fill="#8f9198"/><path d="M${x - 1} 30 L${x + 5} 24 L${x + 9} 24 L${x + 3} 30Z" fill="#a9abb2"/><path d="M${x + 3} 30 L${x + 9} 24 L${x + 9} 44 L${x + 3} 50Z" fill="#75777e"/></g>`).join("")}
    <g fill="#4a4c52">${[[10, 32], [16, 36], [23, 31], [29, 35], [11, 42], [19, 44], [27, 42], [31, 45], [18, 24], [28, 23], [36, 23], [38, 32], [37, 41]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1"/>`).join("")}</g>`),
  "bell-tower": svg(`${sky()}
    <rect x="24" y="22" width="16" height="40" fill="#5a4636"/><rect x="32" y="22" width="8" height="40" fill="#4a3a2c"/>
    <path d="M24 30 L40 30 M24 40 L40 40 M24 50 L40 50" stroke="#3d2f24" stroke-width="1.4"/>
    <path d="M18 24 L32 10 L46 24Z" fill="#3d3a36"/><rect x="31" y="2" width="2" height="9" fill="#3d3a36"/>
    <rect x="26" y="14" width="12" height="9" fill="#2d241c"/>
    <path d="M28 22 Q28 15 32 15 Q36 15 36 22Z" fill="#c9a24a"/>`),
  "hina-dolls": svg(`
    <rect x="2" y="50" width="60" height="12" fill="#e2453b"/><rect x="2" y="50" width="60" height="3" fill="#c9372f"/>
    <path d="M8 50 Q10 30 20 28 Q30 30 32 50Z" fill="#2f4a8c"/><path d="M14 36 L26 36" stroke="#e8b923" stroke-width="2"/>
    <circle cx="20" cy="22" r="6" fill="#fff6ea"/><path d="M15 18 Q20 12 25 18 L20 8Z" fill="#1d1d1d"/>
    <path d="M32 50 Q34 28 44 26 Q54 28 56 50Z" fill="#e2453b"/><path d="M36 38 Q44 34 52 38" stroke="#ffd34d" stroke-width="2" fill="none"/>
    <circle cx="44" cy="20" r="6" fill="#fff6ea"/><path d="M38 20 Q38 12 44 12 Q50 12 50 20 Q50 30 52 34 Q44 26 38 34 Q40 28 38 20Z" fill="#1d1d1d"/>
    <path d="M40 10 L48 10 L44 6Z" fill="#e8b923"/>`),
  "shibazakura": flowerField({ petal: "#ff8fb1", center: "#fff", bg: `${sky()}<path d="M0 34 L16 18 L30 30 L44 14 L64 30 L64 40 L0 40Z" fill="#6f9c7a"/>` }),
  "senbei": svg(`
    <circle cx="26" cy="38" r="20" fill="#c98a3a"/><circle cx="26" cy="38" r="20" fill="none" stroke="#a96a24" stroke-width="2"/>
    <circle cx="42" cy="30" r="18" fill="#d99c4c"/>
    <rect x="34" y="18" width="16" height="24" rx="2" fill="#22352a"/>
    <g fill="#b07a32"><circle cx="18" cy="44" r="1.4"/><circle cx="24" cy="50" r="1.4"/><circle cx="12" cy="36" r="1.4"/></g>`),
  "airplane": svg(`${sky()}${cloud(6, 48, 1)}
    <g transform="rotate(-30 32 32)">
      <path d="M6 30 Q6 26 12 26 L52 26 Q60 26 62 32 Q60 38 52 38 L12 38 Q6 38 6 34Z" fill="#f4f7fb"/>
      <path d="M28 26 L20 4 L28 4 L40 26Z M28 38 L20 60 L28 60 L40 38Z" fill="#dbe3ec"/>
      <path d="M8 26 L4 14 L10 14 L16 26Z" fill="#3c79d6"/>
      <g fill="#3c79d6"><circle cx="46" cy="32" r="1.6"/><circle cx="40" cy="32" r="1.6"/><circle cx="34" cy="32" r="1.6"/><circle cx="28" cy="32" r="1.6"/></g>
      <path d="M54 29 Q58 30 59 32 L54 32Z" fill="#3c79d6"/>
    </g>`),
  "soy-sauce": svg(`
    <rect x="22" y="4" width="10" height="8" rx="2" fill="#e2453b"/>
    <path d="M22 12 L32 12 L34 20 Q44 24 44 34 L44 58 L12 58 L12 34 Q12 24 22 20Z" fill="#3a1f12"/>
    <path d="M28 12 L32 12 L34 20 Q44 24 44 34 L44 58 L28 58Z" fill="#2a160c"/>
    <rect x="12" y="34" width="32" height="16" fill="#f4f1ea"/><circle cx="28" cy="42" r="5" fill="#e2453b"/>
    <ellipse cx="52" cy="56" rx="10" ry="3" fill="#e9e6de"/><ellipse cx="52" cy="55" rx="6" ry="1.8" fill="#3a1f12"/>`),
  "kujukuri": beach({ palm: false, sea: "#2f9fd6", sand: "#f2dc9b" }),
  "futomaki": svg(`
    <circle cx="32" cy="34" r="26" fill="#22352a"/><circle cx="32" cy="34" r="22" fill="#fff"/>
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="32" cy="24" rx="5.5" ry="7.5" fill="#ff8fb1" transform="rotate(${a} 32 34)"/>`).join("")}
    <circle cx="32" cy="34" r="5" fill="#ffd34d"/>
    <path d="M14 46 Q20 50 26 46 M38 50 Q44 52 50 46" stroke="#57b34d" stroke-width="2.4" fill="none"/>`),
  "kaminarimon": svg(`
    <rect x="4" y="58" width="56" height="6" fill="#c9c3b8"/>
    <rect x="8" y="24" width="7" height="34" fill="#c0392b"/><rect x="49" y="24" width="7" height="34" fill="#c0392b"/>
    <path d="M0 26 Q10 24 14 12 L50 12 Q54 24 64 26 L56 22 Q50 18 50 16 L14 16 Q14 18 8 22Z" fill="#3d3a36"/>
    <rect x="8" y="22" width="48" height="5" fill="#c0392b"/>
    <path d="M20 28 Q20 26 32 26 Q44 26 44 28 L44 50 Q44 54 32 54 Q20 54 20 50Z" fill="#e2453b"/>
    <rect x="20" y="27" width="24" height="3" fill="#2d2a28"/><rect x="20" y="50" width="24" height="3" fill="#2d2a28"/>
    <path d="M26 34 L38 34 M26 40 L38 40 M28 46 L36 46" stroke="#1d1d1d" stroke-width="2.6"/>`),
  "kabuki": svg(`
    <path d="M10 26 Q8 4 32 4 Q56 4 54 26 Q54 56 32 60 Q10 56 10 26Z" fill="#fbf7f0"/>
    <path d="M10 20 Q14 2 32 2 Q50 2 54 20 Q48 12 32 12 Q16 12 10 20Z" fill="#1d1d1d"/>
    <path d="M14 26 Q20 18 28 24 M50 26 Q44 18 36 24" stroke="#d61f26" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M18 30 Q24 26 28 30 M46 30 Q40 26 36 30" stroke="#1d1d1d" stroke-width="2.4" fill="none"/>
    <path d="M14 34 Q18 46 24 42 M50 34 Q46 46 40 42" stroke="#d61f26" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M26 48 Q32 44 38 48 Q32 52 26 48Z" fill="#d61f26"/>`),
  "dolphin": svg(`${sky()}${water(48)}
    <path d="M10 42 Q3 43 1 52 Q7 49 11 49 Q15 54 22 55 Q20 46 14 41Z" fill="#4a7ab0"/>
    <path d="M36 14 Q31 7 20 5 Q25 11 23 20Z" fill="#4a7ab0"/>
    <path d="M9 44 Q14 20 36 13 Q48 10 54 20 L62 25 Q63 28 59 28 L53 28 Q44 34 32 33 Q18 34 13 46Z" fill="#5b8fc7"/>
    <path d="M57 28 L53 28 Q44 34 32 33 Q18 34 13 46 Q14 34 30 29 Q44 26 57 28Z" fill="#dbe8f5"/>
    <path d="M42 30 Q42 39 32 44 Q32 36 35 30Z" fill="#4a7ab0"/>
    <circle cx="49" cy="20.5" r="1.7" fill="#1d1d1d"/><path d="M53 25.4 L60 26" stroke="#3f6b9b" stroke-width="1"/>
    <path d="M4 51 Q8 46 6 42 M24 52 Q27 48 26 44" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/>`),
  "monja": svg(`
    <rect x="4" y="34" width="56" height="22" rx="4" fill="#4a4e57"/><rect x="4" y="30" width="56" height="20" rx="4" fill="#6a6f78"/>
    <path d="M14 38 Q16 30 26 32 Q34 28 42 32 Q52 32 50 40 Q48 46 36 44 Q24 48 18 44 Q12 44 14 38Z" fill="#b5803a"/>
    <g fill="#57b34d"><circle cx="24" cy="36" r="1.4"/><circle cx="36" cy="38" r="1.4"/><circle cx="42" cy="36" r="1.4"/></g>
    <g fill="#ff8a5c"><circle cx="30" cy="40" r="1.4"/><circle cx="20" cy="40" r="1.4"/></g>
    <rect x="44" y="10" width="4" height="22" rx="2" fill="#c49a6c" transform="rotate(30 46 21)"/><rect x="46" y="28" width="10" height="6" rx="1" fill="#c9d1da" transform="rotate(30 51 31)"/>`),
  "chinatown-gate": svg(`
    <rect x="10" y="26" width="5" height="36" fill="#d32f2f"/><rect x="49" y="26" width="5" height="36" fill="#d32f2f"/>
    <rect x="22" y="30" width="4" height="32" fill="#d32f2f"/><rect x="38" y="30" width="4" height="32" fill="#d32f2f"/>
    <rect x="6" y="22" width="52" height="7" fill="#2e7d6a"/><rect x="22" y="23" width="20" height="5" fill="#e8b923"/>
    <path d="M2 19 Q9 19 13 10 L51 10 Q55 19 62 19 L56 22 L8 22Z" fill="#2e7d6a"/>
    <path d="M18 10 Q22 4 32 4 Q42 4 46 10Z" fill="#e8b923"/>
    <circle cx="16" cy="36" r="4" fill="#e2453b"/><circle cx="48" cy="36" r="4" fill="#e2453b"/>`),
  "hakone": svg(`${sky()}
    <path d="M20 40 L40 10 L60 40Z" fill="#6f8fa8"/><path d="M34 18 L40 10 L46 18 L42 17 L40 20 L37 17Z" fill="#fff"/>
    ${water(38, "#3f8fd2")}
    <rect x="9" y="30" width="3" height="20" fill="#e2453b"/><rect x="23" y="30" width="3" height="20" fill="#e2453b"/>
    <path d="M4 26 Q17 30 30 26 L29 29 Q17 32 5 29Z" fill="#2d2a28"/><rect x="6" y="30" width="22" height="2" fill="#e2453b"/>
`),
  "kamaboko": svg(`
    <rect x="4" y="44" width="56" height="10" rx="2" fill="#c49a6c"/><rect x="4" y="44" width="56" height="3" fill="#a8803f"/>
    <path d="M8 44 Q10 14 32 14 Q54 14 56 44Z" fill="#ff8fa3"/><path d="M12 44 Q14 20 32 20 Q50 20 52 44Z" fill="#fbf7f0"/>`),
  "gold-mine": svg(`${sky()}
    <path d="M0 64 L0 42 L16 14 Q22 6 26 10 L31 34 L37 8 Q44 5 49 15 L64 42 L64 64Z" fill="#8a7a62"/><path d="M37 8 Q44 5 49 15 L64 42 L64 64 L40 64 L33 34Z" fill="#76674f"/>
    <path d="M18 64 L18 44 Q32 34 46 44 L46 64Z" fill="#2d241c"/>
    <path d="M17 64 L17 43 M47 64 L47 43" stroke="#8a5a2b" stroke-width="4"/><rect x="13" y="40" width="38" height="5" fill="#a06a35"/>
    <g fill="#f2c94c"><path d="M21 62 L24 55 L31 54 L34 62Z"/><path d="M31 63 L35 56 L42 58 L44 63Z"/><path d="M27 52 L30 48 L35 50 L33 55Z"/></g><path d="M40 47 L41 50 L44 51 L41 52 L40 55 L39 52 L36 51 L39 50Z" fill="#fff3b8"/>`),
  "koi": svg(`${water(0, "#3f8fd2")}
    <g transform="rotate(-20 32 32)"><path d="M50 32 L62 22 L60 32 L62 42Z" fill="#f4f1ea"/>
    <path d="M4 32 Q16 18 36 20 Q50 22 52 32 Q50 42 36 44 Q16 46 4 32Z" fill="#fbf7f0"/>
    <path d="M14 24 Q22 20 28 26 Q22 34 14 30Z M32 30 Q40 26 44 34 Q36 40 30 36Z" fill="#e2453b"/>
    <circle cx="10" cy="30" r="1.8" fill="#1d1d1d"/><path d="M5 34 Q2 38 4 40" stroke="#f4f1ea" stroke-width="1.2" fill="none"/></g>`),
  "toki": svg(`${sky()}
    <path d="M20 26 Q24 33 34 30 Q50 28 61 42 Q50 50 34 49 Q18 48 13 32Z" fill="#fdf5f3"/>
    <path d="M30 33 Q46 30 61 42 Q48 42 34 43 Q30 38 30 33Z" fill="#f7b9b2"/>
    <path d="M16 15 Q24 13 31 24 Q27 23 26 25 Q30 27 30 32 Q24 28 20 27Z" fill="#fdf5f3"/>
    <path d="M9 21 Q9 14 16 14 Q22 15 21 22 Q20 28 14 27 Q9 26 9 21Z" fill="#e2453b"/><circle cx="14" cy="19.6" r="1.6" fill="#ffd34d"/><circle cx="14" cy="19.6" r=".9" fill="#1d1d1d"/>
    <path d="M10 22 Q2 28 2 42" stroke="#2d2a28" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M2 40 L2 43" stroke="#e2453b" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M30 48 L29 60 L25 61 M39 49 L40 60 L36 61" stroke="#e2453b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  "sasa-dango": svg(`
    <g transform="rotate(-12 32 20)"><path d="M1 13 L15 16 Q32 2 49 16 L63 13 L58 21 L63 29 L49 26 Q32 40 15 26 L1 29 L6 21Z" fill="#6fae3f"/><path d="M15 26 Q32 40 49 26 L63 29 L58 21 Q32 26 6 21 L1 29Z" fill="#588f30"/>
    <path d="M8 21 Q32 16 56 21 M16 18 Q32 8 48 18" stroke="#9ccc65" stroke-width="1.2" fill="none"/>
    <path d="M15 15 L15 27 M49 15 L49 27" stroke="#e8d9a8" stroke-width="3"/><path d="M15 21 L26 10 M15 21 L26 32 M26 10 L38 32 M26 32 L38 10 M38 10 L49 21 M38 32 L49 21" stroke="#e8d9a8" stroke-width="1.8"/></g>
    <path d="M2 53 Q18 41 32 45 Q46 41 62 51 Q48 62 32 60 Q16 63 2 53Z" fill="#6fae3f"/><path d="M4 53 Q32 47 60 51" stroke="#9ccc65" stroke-width="1.2" fill="none"/>
    <ellipse cx="32" cy="48" rx="13" ry="9.4" fill="#4f7a34"/><ellipse cx="28" cy="44.6" rx="5" ry="2.4" fill="#7ba75a"/><path d="M37 42 Q45 43 45 49 Q43 55 37 54 Q33 48 37 42Z" fill="#5a2d28"/>`),
  "owara": dancer({ robe: "#ff8fb1", robe2: "#f07299", obi: "#3c79d6", hat: `<path d="M20 26 Q20 10 32 10 Q44 10 44 26 Q32 22 20 26Z" fill="#d9b46a"/><path d="M18 26 Q32 22 46 26" stroke="#b08a40" stroke-width="2" fill="none"/>` }),
  "snow-wall": svg(`${sky()}
    <path d="M0 64 L0 6 L20 10 L24 64Z" fill="#ffffff"/><path d="M64 64 L64 6 L44 10 L40 64Z" fill="#eef4fa"/>
    <path d="M0 20 L20 22 M0 34 L22 36 M0 48 L23 50 M64 20 L44 22 M64 34 L42 36 M64 48 L41 50" stroke="#d6e2ee" stroke-width="1.4"/>
    <path d="M24 64 L28 30 L36 30 L40 64Z" fill="#8a8f96"/>
    <rect x="26" y="36" width="12" height="14" rx="2" fill="#e2453b"/><rect x="27" y="38" width="10" height="5" fill="#d6f0ff"/>`),
  "masu-sushi": svg(`<ellipse cx="32" cy="46" rx="29" ry="14" fill="#a9804c"/><rect x="3" y="36" width="58" height="10" fill="#c49a62"/><ellipse cx="32" cy="36" rx="29" ry="14" fill="#d6b27a"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="translate(32 35) scale(1 .5)"><path d="M0 0 L-11 -26 L0 -36 L11 -26Z" fill="${a % 90 ? "#5fa83e" : "#4c9636"}" transform="rotate(${a})"/></g>`).join("")}
    <ellipse cx="32" cy="34" rx="20" ry="9.4" fill="#fdfaf2"/><ellipse cx="32" cy="31.4" rx="20" ry="9.4" fill="#ff9a76"/>
    <path d="M15 28 Q24 25 32 26 M14 33 Q28 29 48 28 M20 37 Q34 33 50 33" stroke="#ffc9b0" stroke-width="1.4" fill="none"/>
    <path d="M32 31.4 L52 31.4 Q51 37 43 39.6Z" fill="#4c9636"/><path d="M32 31.4 L43 39.6 L43 42.2 L32 34Z" fill="#fdfaf2"/>`),
  "castle-kanazawa": castle({ roof: "#b9c0c8", wall: "#fbf9f4" }),
  "gold-leaf": svg(`
    <rect x="8" y="16" width="34" height="34" rx="2" fill="#e8b923" transform="rotate(-8 25 33)"/>
    <rect x="22" y="12" width="34" height="34" rx="2" fill="#f6d35c"/>
    <path d="M24 14 L54 44" stroke="#fff3b0" stroke-width="3" opacity=".7"/>
    <path d="M52 52 L54 58 L56 52 L62 50 L56 48 L54 42 L52 48 L46 50Z M10 6 L11 10 L12 6 L16 5 L12 4 L11 0 L10 4 L6 5Z" fill="#ffd34d"/>`),
  "kotoji-lantern": svg(`${sky()}${water(44, "#4fa0d8")}
    <rect x="18" y="20" width="4" height="34" fill="#8e887c" transform="rotate(-8 20 37)"/><rect x="40" y="26" width="4" height="30" fill="#8e887c"/>
    <path d="M10 14 L52 14 L46 6 L16 6Z" fill="#7a7468"/><rect x="22" y="14" width="18" height="10" fill="#a9a399"/><rect x="27" y="16" width="8" height="6" fill="#ffe9a0"/>
    <path d="M26 6 L36 6 L31 0Z" fill="#7a7468"/>
    <path d="M44 36 Q54 26 62 34 M50 30 Q56 16 64 18" stroke="#3f7a3a" stroke-width="3" fill="none"/>`),
  "jibuni": svg(`
    <path d="M6 30 Q6 56 32 56 Q58 56 58 30Z" fill="#2d2a28"/><path d="M6 30 Q6 56 32 56 Q58 56 58 30" stroke="#c9372f" stroke-width="2" fill="none"/>
    <ellipse cx="32" cy="30" rx="26" ry="8" fill="#a8703a"/>
    <path d="M14 30 Q22 24 30 30 Q22 34 14 30Z" fill="#c98a5a"/><path d="M32 28 Q40 22 48 28 Q40 32 32 28Z" fill="#c98a5a"/>
    <circle cx="26" cy="33" r="3" fill="#57b34d"/><rect x="40" y="30" width="8" height="4" rx="2" fill="#f3e2b0"/>
    <path d="M44 26 L52 24" stroke="#57b34d" stroke-width="2"/>`),
  "castle-maruoka": castle({ roof: "#6b6f78", wall: "#ece6da", shade: "#d9d2c4" }),
  "glasses": svg(`
    <path d="M10 26 L4 18 M54 26 L60 18" stroke="#2d2a28" stroke-width="3" stroke-linecap="round"/>
    <circle cx="20" cy="34" r="12" fill="#d6f0ff" stroke="#2d2a28" stroke-width="4"/><circle cx="44" cy="34" r="12" fill="#d6f0ff" stroke="#2d2a28" stroke-width="4"/>
    <path d="M30 32 Q32 28 34 32" stroke="#2d2a28" stroke-width="3" fill="none"/>
    <path d="M14 28 L20 24 M38 28 L44 24" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`),
  "tojinbo": svg(`${sky()}${water(46, "#2f7fc0")}
    <path d="M0 64 L0 18 L10 16 L12 28 L20 24 L22 34 L30 30 L30 64Z" fill="#7a7a72"/>
    <path d="M6 18 L6 64 M14 26 L14 64 M22 30 L22 64" stroke="#5f5f58" stroke-width="2"/>
    <path d="M28 56 Q34 50 42 56 Q36 60 28 56Z" fill="#fff"/><path d="M30 46 Q36 40 40 46" stroke="#fff" stroke-width="2" fill="none"/>`),
  "oroshi-soba": noodleBowl({ soup: "#7a5a3a", noodle: "#a89070", bowl: "#2f2f33", bowl2: "#1d1d1f", toppings: ["daikon", "negi"] }),
  "kabuto": svg(`
    <path d="M14 36 Q14 16 32 14 Q50 16 50 36Z" fill="#5a3a2a"/>
    <path d="M32 14 Q50 16 50 36 L32 36Z" fill="#4a2e20"/>
    <path d="M6 38 Q32 30 58 38 L54 48 Q32 42 10 48Z" fill="#2d2a28"/>
    <path d="M24 16 Q12 4 10 0 Q22 4 30 14Z M40 16 Q52 4 54 0 Q42 4 34 14Z" fill="#e8b923"/>
    <path d="M26 28 L32 20 L38 28 L32 34Z" fill="#e8b923"/>
    <path d="M10 48 L6 58 L18 52 M54 48 L58 58 L46 52" fill="#c0392b"/>`),
  "fujigoko": fuji({ front: water(46, "#3f8fd2") }),
  "hoto": pot({ soup: "#b88a4a", items: `<path d="M14 28 Q22 24 30 28 T46 28" stroke="#f3e2b0" stroke-width="4" fill="none"/><path d="M20 32 Q24 26 30 30 Q26 34 20 32Z" fill="#ff9800"/><circle cx="42" cy="31" r="3" fill="#57b34d"/>`, pot: "#2d2a28" }),
  "castle-matsumoto": castle(BLACK_CASTLE),
  "onbashira": svg(`${sky()}<path d="M0 64 L0 29 L64 57 L64 64Z" fill="#8a7a62"/><path d="M0 36 L64 64 L0 64Z" fill="#76674f"/>
    <g transform="translate(1 3) rotate(23.6 32 34)">
    ${[[15, "#e2453b"], [27, "#3c79d6"], [39, "#e2453b"]].map(([x, c]) => `<path d="M${x - 4} 27 L${x - 3} 17 L${x + 3} 17 L${x + 4} 27Z" fill="${c}"/><path d="M${x - 3} 18 L${x - 7} 9 M${x + 3} 18 L${x + 7} 9" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${x}" cy="12.6" r="4" fill="#f8dcc0"/><path d="M${x - 4} 11.6 Q${x} 7 ${x + 4} 11.6Z" fill="#fff"/>`).join("")}
    <rect x="-2" y="25" width="58" height="13" rx="4" fill="#c49a6c"/><rect x="-2" y="32" width="58" height="6" rx="3" fill="#a87c4c"/><ellipse cx="56" cy="31.5" rx="4" ry="6.5" fill="#ecd0a4"/><ellipse cx="56" cy="31.5" rx="2" ry="3.4" fill="none" stroke="#b5895a" stroke-width="1"/>
    <path d="M49 24 L49 39" stroke="#fff" stroke-width="2.6"/><path d="M49 24 L49 39" stroke="#e2453b" stroke-width="1.2"/></g>`),
  "kamikochi": svg(`${sky()}
    <path d="M0 40 L14 12 L26 30 L38 8 L52 28 L64 14 L64 44 L0 44Z" fill="#7d8fa0"/>
    <path d="M10 20 L14 12 L18 20Z M34 16 L38 8 L42 16Z M60 22 L64 14 L64 22Z" fill="#fff"/>
    <path d="M0 44 L64 44 L64 50 L0 50Z" fill="#4f9a4a"/>${water(50, "#6ec4e8")}
    <path d="M4 44 Q32 52 60 44" stroke="#8a6533" stroke-width="2.4" fill="none"/><path d="M4 40 Q32 48 60 40" stroke="#8a6533" stroke-width="1.4" fill="none"/>`),
  "soba": svg(`<path d="M3 34 L45 34 L45 54 L3 54Z" fill="#7a2e22"/><path d="M3 34 L10 24 L52 24 L45 34Z" fill="#9b3f30"/><path d="M45 34 L52 24 L52 44 L45 54Z" fill="#5f2119"/><path d="M8 32 L13 26 L48 26 L43 32Z" fill="#d6b27a"/>
    <path d="M8 31 Q9 14 27 13 Q46 13 47 28 Q40 35 26 34 Q12 35 8 31Z" fill="#a89176"/>
    <path d="M11 30 Q14 18 26 17 M15 32 Q18 21 30 17 M21 33 Q24 23 38 18 M28 33 Q30 24 43 21 M36 32 Q38 27 46 25 M10 26 Q20 28 26 22" stroke="#cdb99c" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <path d="M20 13 L24 19 M27 11 L27 18 M34 13 L30 19 M23 17 L31 14 M30 16 L36 18" stroke="#1f3a2c" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M42 42 L63 42 L60 60 Q52.5 62 45 60Z" fill="#f4f1ea"/><path d="M42.6 46 L62.4 46 L61.8 50 L43.2 50Z" fill="#3c79d6"/><ellipse cx="52.5" cy="42" rx="10.5" ry="3.4" fill="#d8d2c4"/><ellipse cx="52.5" cy="42.3" rx="8.6" ry="2.4" fill="#4a2a18"/><g fill="#8fd06a"><circle cx="50" cy="42" r="1"/><circle cx="54" cy="43" r="1"/><circle cx="56" cy="41.6" r="1"/></g>`),
  "castle-gifu": castle({ hill: "#4f9a4a" }),
  "ukai": svg(`<rect width="64" height="64" fill="#1c2240"/>${water(40, "#26407a")}
    <path d="M2 44 L54 44 L48 52 L8 52Z" fill="#8a5a2b"/>
    <path d="M44 44 L46 24" stroke="#5a3a24" stroke-width="2"/><path d="M40 22 L52 22 L50 28 L42 28Z" fill="#5a3a24"/>
    <path d="M42 22 Q44 12 46 18 Q48 10 50 22Z" fill="#ff9f43"/><circle cx="46" cy="14" r="6" fill="#ffd34d" opacity=".35"/>
    <path d="M14 48 Q12 38 20 34 Q28 34 28 40 Q24 40 22 44 Q20 50 14 48Z" fill="#2d2a28"/><circle cx="24" cy="36" r="1" fill="#fff"/>
    <path d="M28 38 L32 38" stroke="#e8b923" stroke-width="1.6"/>`),
  "yoro-falls": waterfall({ leaf: "#e8892f", rock: "#8a8070", rockShade: "#766c5e" }),
  "hida-beef": plateOf(`<path d="M7 38 Q4 22 22 18 Q42 12 54 22 Q62 32 52 41 Q40 48 26 46 Q10 46 7 38Z" fill="#fbeadf"/><path d="M11 37 Q9 25 23 22 Q42 16 51 24 Q57 32 49 38 Q38 44 26 42 Q13 42 11 37Z" fill="#d8433c"/>
    <path d="M16 30 Q22 26 26 30 T36 28 T46 27 M17 36 Q23 33 28 37 T39 35 T48 33 M27 24 Q30 28 33 23 M38 21 Q39 26 43 23 M21 33 Q24 30 23 27 M32 33 Q35 31 34 40 M42 31 Q44 35 43 38" stroke="#fbeadf" stroke-width="1.6" stroke-linecap="round" fill="none"/>`),
  "furnace": svg(`${sky()}${ground("#a5d66b", 56)}
    <rect x="10" y="12" width="12" height="44" fill="#b5654a"/><rect x="26" y="8" width="12" height="48" fill="#a8583f"/><rect x="42" y="12" width="12" height="44" fill="#b5654a"/>
    <rect x="6" y="40" width="52" height="16" fill="#9a8a72"/>
    <path d="M10 20 L22 20 M10 28 L22 28 M26 18 L38 18 M26 26 L38 26 M42 20 L54 20 M42 28 L54 28" stroke="#8a4a36" stroke-width="1.2"/>
    <path d="M28 52 L28 46 Q32 42 36 46 L36 52Z" fill="#2d241c"/>`),
  "kite": svg(`${sky()}
    <g transform="rotate(8 30 26)"><rect x="12" y="8" width="36" height="36" fill="#f4f1ea"/>
    <circle cx="30" cy="26" r="11" fill="#e2453b"/><path d="M12 8 L48 44 M48 8 L12 44" stroke="#c49a6c" stroke-width="1.4"/>
    <path d="M22 26 L38 26 M30 18 L30 34" stroke="#fff" stroke-width="2.6"/></g>
    <path d="M30 46 Q34 54 28 62 M30 46 Q40 50 44 62" stroke="#3c79d6" stroke-width="1.4" fill="none"/>`),
  "fuji": fuji({ front: ground("#7fbf6a", 52) }),
  "unagi": svg(`
    <rect x="4" y="22" width="56" height="34" rx="4" fill="#2d2a28"/><rect x="4" y="22" width="56" height="5" fill="#c0392b"/>
    <rect x="8" y="28" width="48" height="24" fill="#fbf7f0"/>
    ${[12, 24, 36].map((x) => `<rect x="${x}" y="30" width="12" height="20" rx="2" fill="#8a4a22"/><path d="M${x + 2} 34 L${x + 10} 34 M${x + 2} 40 L${x + 10} 40 M${x + 2} 46 L${x + 10} 46" stroke="#5a2a10" stroke-width="1.4"/>`).join("")}
    <rect x="48" y="30" width="6" height="20" rx="2" fill="#57b34d"/>`),
  "castle-nagoya": castle({ roof: "#3f8f7a", shachi: true }),
  "seto-plate": svg(`
    <ellipse cx="32" cy="36" rx="28" ry="22" fill="#e8e6f0"/><ellipse cx="32" cy="36" rx="24" ry="18" fill="#fbfbfd"/>
    <ellipse cx="32" cy="36" rx="12" ry="9" fill="none" stroke="#2f4fa0" stroke-width="2"/>
    <path d="M10 30 Q20 24 24 32 M54 30 Q44 24 40 32 M18 50 Q24 44 30 50 M46 50 Q40 44 34 50" stroke="#2f4fa0" stroke-width="2" fill="none"/>
    <circle cx="32" cy="36" r="3" fill="#2f4fa0"/>`),
  "irago": svg(`${sky("#ffd9a8")}${sun(46, 34, 10, "#ff8a3d")}${water(40, "#e9906a")}
    <path d="M0 64 L0 36 Q14 32 30 42 L40 48 L36 54 Q20 52 0 64Z" fill="#5a6a4a"/>
    <rect x="22" y="22" width="4" height="18" fill="#f4f1ea"/><path d="M20 22 L28 22 L24 16Z" fill="#e2453b"/>`),
  "tebasaki": plateOf(`${[[1, 13, -4], [26, 10, 3], [14, 25, 0]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r} 17 11)">
      <path d="M2 11 Q-1 4 5 1 Q12 -2 17 4 Q20 9 24 8 Q27 6 28 -1 Q29 -6 32 -8 Q36 -1 34 9 Q32 19 22 20 Q9 21 2 11Z" fill="#b5561c" stroke="#7a340c" stroke-width="1"/>
      <path d="M4 13 Q12 20 22 19 Q31 18 33 9 Q34 3 33 -2 Q32 11 22 14 Q12 17 4 13Z" fill="#8a3d10"/>
      <path d="M7 5 Q11 3 14 7 Q18 13 24 11.5" stroke="#efa65c" stroke-width="2" stroke-linecap="round" fill="none"/>
      <g fill="#fff3d0"><circle cx="8" cy="10" r="1"/><circle cx="14" cy="13" r="1"/><circle cx="21" cy="15.5" r="1"/><circle cx="28" cy="11" r="1"/><circle cx="31" cy="4" r="1"/></g></g>`).join("")}`),
  "ise-jingu": svg(`${sky()}${ground("#d6cfc2", 56)}
    <rect x="12" y="34" width="40" height="22" fill="#d9b98a"/><rect x="34" y="34" width="18" height="22" fill="#c9a77a"/>
    <path d="M14 34 L14 56 M24 34 L24 56 M40 34 L40 56 M50 34 L50 56" stroke="#b08a5a" stroke-width="1.6"/>
    <path d="M4 36 L32 16 L60 36Z" fill="#8a7a5a"/><path d="M32 16 L60 36 L44 36Z" fill="#76684a"/>
    <path d="M24 22 L18 8 M40 22 L46 8 M28 20 L22 8 M36 20 L42 8" stroke="#a8803f" stroke-width="2.4" stroke-linecap="round"/>
    <g fill="#e8b923"><rect x="24" y="17" width="2" height="3"/><rect x="30" y="15" width="2" height="3"/><rect x="36" y="17" width="2" height="3"/></g>`),
  "ninja": svg(`
    <path d="M18 62 L20 40 L44 40 L46 62Z" fill="#2d3550"/>
    <circle cx="32" cy="26" r="16" fill="#2d3550"/><path d="M32 10 A16 16 0 0 1 32 42 Q42 26 32 10Z" fill="#232a42"/>
    <rect x="18" y="20" width="28" height="10" rx="5" fill="#f8dcc0"/>
    <path d="M22 24 L28 26 M42 24 L36 26" stroke="#1d1d1d" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M44 14 Q54 10 58 16 Q52 14 46 18Z" fill="#2d3550"/>
    <path d="M8 50 L14 44 L20 50 L14 56Z" fill="#9aa5b1"/><circle cx="14" cy="50" r="1.6" fill="#2d3550"/>`),
  "meoto-iwa": svg(`${sky()}${sun(47, 18, 7, "#ff9f43")}<path d="M3 48 Q6 22 18 14 Q30 14 34 48Z" fill="#8a8172"/><path d="M18 14 Q30 14 34 48 L20 48 Q26 30 18 14Z" fill="#756c5e"/><path d="M42 48 Q44 32 51 30 Q58 32 60 48Z" fill="#8a8172"/><path d="M51 30 Q58 32 60 48 L51 48Z" fill="#756c5e"/>
    <path d="M14 6 L24 6 M15.5 9 L22.5 9 M16.5 6 L16.5 15 M21.5 6 L21.5 15" stroke="#7a4a32" stroke-width="1.8"/>
    <path d="M21 23 Q38 44 50 35" stroke="#e8d48a" stroke-width="4.4" stroke-linecap="round" fill="none"/><path d="M21 23 Q38 44 50 35" stroke="#b89a4a" stroke-width="4.4" stroke-dasharray="1 3.2" fill="none"/>
    <path d="M29 33 L28 40 L31 40 L30 45 M37 38.5 L36 44 L39 44 L38 49 M44 38.5 L43.5 43 L46 43 L45.5 47" stroke="#fff" stroke-width="1.7" fill="none"/>${water(46)}`),
  "matsusaka-beef": svg(`<path d="M2 30 Q4 54 32 55 Q60 54 62 30Z" fill="#2f2f33"/><path d="M32 30 L62 30 Q60 54 32 55Z" fill="#232326"/><ellipse cx="32" cy="30" rx="30" ry="12" fill="#3d3d42"/><ellipse cx="32" cy="30.5" rx="27" ry="10" fill="#8a5427"/>
    ${[[14, 28, -8], [30, 25, 4], [22, 34, 0]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 9} ${y} Q${x - 5} ${y - 6} ${x} ${y - 1} Q${x + 5} ${y - 6} ${x + 10} ${y} Q${x + 4} ${y + 5} ${x} ${y + 3} Q${x - 5} ${y + 6} ${x - 9} ${y}Z" fill="#e06a62"/><path d="M${x - 6} ${y - 1} Q${x - 3} ${y + 2} ${x} ${y} T${x + 7} ${y}" stroke="#ffe3dc" stroke-width="1.4" fill="none"/></g>`).join("")}
    <ellipse cx="46" cy="28" rx="7" ry="4.6" fill="#fff"/><circle cx="46" cy="27.6" r="3" fill="#f9a825"/><rect x="35" y="33" width="8" height="5" rx=".8" fill="#fbf6e6" stroke="#d8cba4" stroke-width=".7"/><path d="M47 36 L54 33 M49 38 L55 35" stroke="#57b34d" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M20 13 Q17 8 21 3 M32 12 Q29 7 33 2 M44 13 Q41 8 45 3" stroke="#dcdcdc" stroke-width="2.2" fill="none" stroke-linecap="round"/>`),
  "castle-hikone": castle({ gold: true }),
  "tanuki": svg(`
    <path d="M14 60 Q8 44 18 34 L46 34 Q56 44 50 60Z" fill="#a0784a"/>
    <ellipse cx="32" cy="48" rx="12" ry="10" fill="#e8d3ad"/>
    <circle cx="32" cy="24" r="14" fill="#a0784a"/>
    <path d="M18 14 Q32 2 46 14 Q32 10 18 14Z" fill="#d9b46a"/><path d="M14 16 Q32 8 50 16" stroke="#b08a40" stroke-width="2.4" fill="none"/>
    <ellipse cx="26" cy="26" rx="4" ry="3" fill="#5a3a24"/><ellipse cx="38" cy="26" rx="4" ry="3" fill="#5a3a24"/>
    <circle cx="26" cy="26" r="1.4" fill="#fff"/><circle cx="38" cy="26" r="1.4" fill="#fff"/><ellipse cx="32" cy="31" rx="3" ry="2" fill="#2d1d12"/>
    <path d="M50 42 L58 40 L58 56 L50 56Z" fill="#c49a6c"/><rect x="51" y="44" width="6" height="5" fill="#f4f1ea"/>`),
  "metasequoia": svg(`${sky()}
    <path d="M26 64 L30 30 L34 30 L38 64Z" fill="#a39a8a"/>
    ${[6, 16, 48, 58, 22, 42].map((x, i) => `<path d="M${x} ${i < 4 ? 52 : 44} L${x - (i < 4 ? 6 : 4)} ${i < 4 ? 52 : 44} L${x} ${i < 4 ? 14 : 24} L${x + (i < 4 ? 6 : 4)} ${i < 4 ? 52 : 44}Z" fill="${i < 4 ? "#3f8f4a" : "#5fae5a"}"/>`).join("")}
    ${ground("#7fbf6a", 56)}`),
  "funazushi": svg(`<path d="M2 40 L62 40 L58 54 L6 54Z" fill="#3d3a38"/><path d="M2 40 L62 40 L60.5 45 L3.5 45Z" fill="#5a5552"/>
    <path d="M1 32 Q5 22 14 23 L15 41 Q5 41 1 32Z" fill="#8b9088"/><path d="M4 35 Q9 38 15 37 L15 41 Q8 41 4 35Z" fill="#c9ccc2"/><circle cx="7.5" cy="29.5" r="2" fill="#fff"/><circle cx="7.5" cy="29.5" r="1.1" fill="#1d1d1d"/><path d="M12 25 Q10 32 12 39" stroke="#6b7068" stroke-width="1.2" fill="none"/>
    ${[20, 28.5, 37, 45.5].map((x) => `<ellipse cx="${x}" cy="31" rx="5.6" ry="10.5" fill="#8b9088"/><ellipse cx="${x + 1}" cy="31.2" rx="4.6" ry="9.2" fill="#f2dfc0"/><ellipse cx="${x + 1.2}" cy="32" rx="3" ry="6" fill="#f08a24"/><g fill="#ffc067"><circle cx="${x + 0.4}" cy="30" r=".8"/><circle cx="${x + 2}" cy="32.5" r=".8"/><circle cx="${x + 0.6}" cy="35" r=".8"/></g>`).join("")}
    <path d="M51 31 L63 21 L60 31 L63 41Z" fill="#7a7f77"/>`),
  "maiko": svg(`
    <path d="M10 26 Q10 4 32 4 Q54 4 54 26 Q54 32 50 34 L14 34 Q10 32 10 26Z" fill="#1d1d1d"/>
    <path d="M12 62 L16 40 L48 40 L52 62Z" fill="#e2453b"/><path d="M24 40 L32 50 L40 40" fill="#f4f1ea"/>
    <ellipse cx="32" cy="30" rx="13" ry="15" fill="#fbf7f0"/>
    <path d="M26 28 Q28 26 30 28 M34 28 Q36 26 38 28" stroke="#1d1d1d" stroke-width="1.6" fill="none"/>
    <path d="M30 37 Q32 39 34 37" stroke="#d61f26" stroke-width="2.4" fill="none"/>
    ${[[14, 12, "#ff8fb1"], [18, 6, "#ffd34d"], [48, 10, "#ff8fb1"], [52, 16, "#7ec8f0"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join("")}
    <path d="M14 14 L10 26 M50 14 L54 26" stroke="#e8b923" stroke-width="1.4"/>`),
  "bamboo": svg(`${sky("#e9f5e4")}
    ${[8, 22, 36, 50].map((x, i) => `<rect x="${x}" y="0" width="7" height="64" fill="${i % 2 ? "#5fae5a" : "#4c9f50"}"/>${[12, 30, 48].map((y) => `<rect x="${x}" y="${y + i * 2}" width="7" height="2" fill="#3f8a43"/>`).join("")}`).join("")}
    <path d="M15 14 Q22 10 26 14 M43 32 Q50 28 54 32 M29 46 Q36 42 40 46" stroke="#7fbf6a" stroke-width="3" fill="none"/>`),
  "yatsuhashi": svg(`
    ${[[16, 40, -10, "#f6e3b4"], [36, 38, 6, "#cbe6a3"], [26, 26, 0, "#f6e3b4"]].map(([x, y, r, c]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 14} ${y + 8} L${x} ${y - 10} L${x + 14} ${y + 8}Z" fill="${c}"/><path d="M${x - 14} ${y + 8} L${x + 14} ${y + 8} L${x} ${y + 2}Z" fill="#00000010"/><circle cx="${x}" cy="${y + 2}" r="3" fill="#8a4a3a"/></g>`).join("")}`),
  "castle-osaka": castle({ roof: "#3f8f7a", gold: true, wall: "#fbf9f4" }),
  "bunraku": svg(`
    <path d="M40 8 Q54 8 56 22 L56 60 L36 60 L36 22 Q36 8 40 8Z" fill="#2d2a28"/>
    <circle cx="46" cy="16" r="7" fill="#2d2a28"/>
    <path d="M8 62 L12 36 L32 36 L34 62Z" fill="#e2453b"/><path d="M14 44 L30 44" stroke="#ffd34d" stroke-width="3"/>
    <circle cx="22" cy="26" r="9" fill="#fbf7f0"/><path d="M13 24 Q14 14 22 14 Q30 14 31 24 Q26 18 22 20 Q18 18 13 24Z" fill="#1d1d1d"/>
    <path d="M18 28 L20 28 M24 28 L26 28" stroke="#1d1d1d" stroke-width="1.4"/><path d="M20 31 Q22 33 24 31" stroke="#d61f26" stroke-width="1.6" fill="none"/>
    <path d="M36 30 L28 34 M36 44 L32 48" stroke="#2d2a28" stroke-width="3" stroke-linecap="round"/>`),
  "minoo-falls": waterfall({ leaf: "#e2453b", accent: `<circle cx="10" cy="22" r="4" fill="#ff9f43"/><circle cx="56" cy="22" r="4" fill="#ff9f43"/>` }),
  "okonomiyaki": plateOf(`<ellipse cx="32" cy="38" rx="22" ry="12" fill="#c98a3a"/><ellipse cx="32" cy="37" rx="19" ry="10" fill="#6a3a1a"/>
    <path d="M16 34 Q20 30 24 34 Q28 38 32 34 Q36 30 40 34 Q44 38 48 34" stroke="#fff" stroke-width="1.6" fill="none"/>
    <g fill="#e9c5a0"><path d="M22 38 l3 -2 l2 3Z"/><path d="M36 40 l3 -2 l2 3Z"/><path d="M30 36 l3 -2 l2 3Z"/></g><g fill="#57b34d"><circle cx="26" cy="40" r=".9"/><circle cx="40" cy="36" r=".9"/></g>`),
  "akashi-bridge": suspensionBridge({}),
  "takarazuka": svg(`<rect width="64" height="64" fill="#3b2355"/><path d="M12 0 L40 64 L24 64 L0 6Z M52 0 L24 64 L40 64 L64 6Z" fill="#fff" opacity=".12"/>
    ${[-84, -63, -42, -21, 0, 21, 42, 63, 84].map((a, i) => `<g transform="translate(32 40) rotate(${a})"><path d="M-1.5 -4 Q-8 -24 0 -38 Q8 -24 1.5 -4Z" fill="${i % 2 ? "#ffc1d6" : "#ff7fab"}"/><path d="M0 -6 L0 -34" stroke="#fff" stroke-width=".9"/></g>`).join("")}
    <path d="M10 52 L54 52 L54 56 L10 56Z" fill="#ffd34d"/><path d="M5 56 L59 56 L59 60 L5 60Z" fill="#f2c94c"/><path d="M0 60 L64 60 L64 64 L0 64Z" fill="#e0a91c"/><g fill="#fff">${[14, 23, 32, 41, 50].map((x) => `<circle cx="${x}" cy="54" r="1"/>`).join("")}${[10, 21, 32, 43, 54].map((x) => `<circle cx="${x}" cy="58" r="1"/>`).join("")}</g>
    <path d="M27 34 Q32 31 37 34 L38 43 L37 53 L33 53 L32 45 L31 53 L27 53 L26 43Z" fill="#fff"/><path d="M29 34 L32 40 L35 34" stroke="#ffd34d" stroke-width="1.4" fill="none"/><path d="M27 36 L17 29 M37 36 L47 29" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="32" cy="27" r="5" fill="#f8dcc0"/><path d="M26.8 27 Q26 20.5 32 20.5 Q38 20.5 37.2 27 Q35 23.5 32 24 Q29 23.5 26.8 27Z" fill="#6b4326"/><circle cx="30.2" cy="27.6" r=".8" fill="#1d1d1d"/><circle cx="33.8" cy="27.6" r=".8" fill="#1d1d1d"/><path d="M30.6 29.8 Q32 31 33.4 29.8" stroke="#c0392b" stroke-width=".9" fill="none"/>`),
  "rokko": svg(`${sky()}
    <path d="M0 40 Q20 10 40 22 Q52 14 64 24 L64 46 L0 46Z" fill="#4f9a4a"/><path d="M30 18 Q44 10 64 24 L64 46 L36 46Z" fill="#3f8a3a"/>
    ${water(54)}
    ${[[4, 44, 6, 10], [12, 40, 6, 14], [20, 46, 6, 8], [28, 42, 6, 12], [38, 44, 6, 10], [46, 38, 6, 16], [56, 44, 6, 10]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#dfe5ec"/>`).join("")}`),
  "kobe-beef": svg(`<path d="M2 40 L62 40 L56 54 L8 54Z" fill="#a8713f"/><path d="M2 40 L62 40 L60 45 L4 45Z" fill="#c49a6c"/><ellipse cx="32" cy="39" rx="28" ry="8" fill="#2f2f33"/>
    ${[11, 19.5, 28, 36.5].map((x) => `<g transform="rotate(-8 ${x + 5} 34)"><path d="M${x} 40 L${x} 26 Q${x + 5} 22 ${x + 10} 26 L${x + 10} 40 Q${x + 5} 43 ${x} 40Z" fill="#6a3a22"/><path d="M${x + 1.6} 38.5 L${x + 1.6} 28 Q${x + 5} 25.5 ${x + 8.4} 28 L${x + 8.4} 38.5 Q${x + 5} 40.5 ${x + 1.6} 38.500Z" fill="#e0685f"/><path d="M${x + 3} 30 Q${x + 5} 33 ${x + 7} 30.5 M${x + 3} 35.5 Q${x + 5} 38 ${x + 7} 35.5" stroke="#ffd9d0" stroke-width="1.2" fill="none"/></g>`).join("")}
    <circle cx="52" cy="36" r="4" fill="#57a04a"/><circle cx="55" cy="39" r="3" fill="#6cc04a"/><circle cx="49.5" cy="40" r="2.6" fill="#6cc04a"/>
    <path d="M18 17 Q15 12 19 7 M31 16 Q28 11 32 6 M44 17 Q41 12 45 7" stroke="#dcdcdc" stroke-width="2.2" fill="none" stroke-linecap="round"/>`),
  "sumi": svg(`<path d="M4 34 Q4 30 8 30 L48 30 Q52 30 52 34 L52 56 Q52 60 48 60 L8 60 Q4 60 4 56Z" fill="#55555a"/><path d="M9 38 Q9 35 12 35 L44 35 Q47 35 47 38 L47 52 Q47 55 44 55 L12 55 Q9 55 9 52Z" fill="#3a3a3f"/><path d="M9 45 Q9 35 14 35 L22 35 Q17 45 21 55 L12 55 Q9 55 9 52Z" fill="#121214"/><path d="M12 40 Q12 38 15 38" stroke="#6d8fb5" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <g transform="rotate(28 40 26)"><rect x="33" y="2" width="14" height="42" rx="2.5" fill="#1d1d1f"/><rect x="42" y="2" width="5" height="42" rx="2.5" fill="#0c0c0d"/><rect x="35.5" y="5" width="9" height="28" rx="1.5" fill="none" stroke="#e8b923" stroke-width="1.2"/>
    <circle cx="40" cy="11.5" r="2.6" fill="#e8b923"/><path d="M37 19 Q40 16 43 19 Q40 22 37 19Z M40 21 L40 30 M37.5 24.5 L42.5 24.5 M37.5 28 L42.5 28" fill="#e8b923" stroke="#e8b923" stroke-width="1.2"/></g>`),
  "yoshino": svg(`${sky()}<path d="M0 64 L0 30 Q14 10 30 18 Q46 6 64 24 L64 64Z" fill="#7fb868"/><path d="M0 64 L0 48 Q20 36 40 44 Q54 38 64 44 L64 64Z" fill="#69a455"/>
    ${[[9, 27, 0.7], [24, 20, 0.72], [40, 17, 0.72], [55, 24, 0.7], [16, 38, 0.86], [34, 33, 0.88], [52, 38, 0.86], [8, 52, 1], [28, 51, 1.04], [48, 53, 1.04]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 2 L0 12" stroke="#6b4f2a" stroke-width="2.4"/><circle cx="-5" cy="0" r="5.4" fill="#ffb1cc"/><circle cx="5" cy="0" r="5.4" fill="#ff9fc0"/><circle cx="0" cy="-4.5" r="6" fill="#ffc9dc"/><circle cx="-2" cy="-5.5" r="2.2" fill="#ffe6ef"/></g>`).join("")}`),
  "kakinoha-sushi": svg(`
    ${[[14, 36, -10], [32, 30, 0], [50, 36, 10]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 12} ${y + 10} Q${x - 14} ${y - 10} ${x} ${y - 14} Q${x + 14} ${y - 10} ${x + 12} ${y + 10} Q${x} ${y + 16} ${x - 12} ${y + 10}Z" fill="#5a9a3a"/><path d="M${x} ${y - 14} L${x} ${y + 14}" stroke="#3f7a2a" stroke-width="1.4"/><rect x="${x - 7}" y="${y - 4}" width="14" height="10" rx="2" fill="#ff8a65" opacity=".85"/></g>`).join("")}`),
  "daito": svg(`${sky()}${ground("#d6cfc2", 56)}
    <rect x="14" y="40" width="36" height="16" fill="#d23b2f"/><path d="M6 42 Q14 40 18 34 L46 34 Q50 40 58 42 L50 38 L14 38Z" fill="#4a4e57"/>
    <path d="M20 34 Q20 18 32 16 Q44 18 44 34Z" fill="#fbf7f0"/>
    <rect x="24" y="22" width="16" height="8" fill="#d23b2f"/><path d="M14 22 Q22 20 26 14 L38 14 Q42 20 50 22 L42 18 L22 18Z" fill="#4a4e57"/>
    <rect x="31" y="2" width="2" height="12" fill="#b8892f"/><circle cx="32" cy="6" r="1.4" fill="#b8892f"/>
    <path d="M24 56 L24 46 L40 46 L40 56" fill="#f2e6c8"/>`),
  "kumano-kodo": svg(`${sky("#e9f2e4")}
    ${[6, 18, 46, 58].map((x) => `<rect x="${x - 2}" y="4" width="5" height="56" fill="#7a5a3a"/><path d="M${x - 8} 30 L${x} 6 L${x + 8} 30Z" fill="#2f6a3a"/>`).join("")}
    <path d="M22 64 L26 50 L28 40 L30 30 L32 20 L36 20 L38 30 L40 40 L42 50 L46 64Z" fill="#a9a399"/>
    <path d="M24 58 L44 58 M25 52 L43 52 M27 46 L41 46 M28 40 L40 40 M29 34 L39 34 M30 28 L38 28" stroke="#8e887c" stroke-width="1.4"/>`),
  "nachi-falls": svg(`${sky()}
    <path d="M28 0 L28 64 L40 64 L40 0Z" fill="#bfe6fb"/><path d="M31 0 L31 62 M37 0 L37 62" stroke="#e9f7ff" stroke-width="2"/>
    <path d="M40 0 L64 0 L64 64 L40 64Z" fill="#6a7660"/><path d="M0 0 L28 0 L28 64 L0 64Z" fill="#4f9a4a"/>
    <rect x="8" y="34" width="12" height="22" fill="#d23b2f"/>
    ${[0, 1, 2].map((i) => `<path d="M${4 + i * 2} ${50 - i * 8} L${24 - i * 2} ${50 - i * 8} L${20 - i * 2} ${46 - i * 8} L${8 + i * 2} ${46 - i * 8}Z" fill="#3d3a36"/>`).join("")}
    <rect x="13.2" y="20" width="1.6" height="8" fill="#b8892f"/>`),
  "yokai": svg(`
    <path d="M12 60 Q10 46 12 30 Q14 8 32 8 Q50 8 52 30 Q54 46 52 60 L46 54 L40 60 L32 54 L24 60 L18 54Z" fill="#f4f7fb"/>
    <path d="M32 8 Q50 8 52 30 Q54 46 52 60 L46 54 L40 60 L32 54 Q46 34 32 8Z" fill="#dbe5ef"/>
    <ellipse cx="25" cy="28" rx="4" ry="6" fill="#2d2a28"/><ellipse cx="39" cy="28" rx="4" ry="6" fill="#2d2a28"/>
    <circle cx="26" cy="26" r="1.4" fill="#fff"/><circle cx="40" cy="26" r="1.4" fill="#fff"/>
    <ellipse cx="32" cy="42" rx="5" ry="4" fill="#ff8fa3"/>`),
  "shanshan": svg(`<path d="M32 30 L32 62" stroke="#8a5a2b" stroke-width="3"/><path d="M32 1 L32 8" stroke="#8a5a2b" stroke-width="3"/>
    <path d="M3 32 Q6 6 32 6 Q58 6 61 32Z" fill="#e2453b"/><path d="M12 32 Q17 9 32 6 Q22 14 22 32Z M42 32 Q42 14 32 6 Q47 9 52 32Z" fill="#fff"/><path d="M22 32 Q22 14 32 6 Q42 14 42 32Z" fill="#3c79d6"/>
    <path d="M3 32 Q8 27 12 32 Q17 27 22 32 Q32 26 42 32 Q47 27 52 32 Q56 27 61 32" stroke="#ffd34d" stroke-width="3" fill="none"/>
    ${[[5, "#ffd34d"], [14, "#ff8fb1"], [23, "#ffd34d"], [41, "#ffd34d"], [50, "#ff8fb1"], [59, "#ffd34d"]].map(([x, c]) => `<path d="M${x} 33 L${x} 46" stroke="${c}" stroke-width="2.4"/><circle cx="${x}" cy="48" r="2.9" fill="#e8b923"/><path d="M${x - 1.4} 49.2 L${x + 1.4} 49.2" stroke="#8a6a10" stroke-width=".9"/>`).join("")}`),
  "sakyu": svg(`${sky()}${sun(10, 10, 5)}<path d="M0 64 L0 34 Q18 20 38 30 Q52 24 64 30 L64 64Z" fill="#f2d58a"/><path d="M38 30 Q52 24 64 30 L64 64 L24 64 Q44 46 38 30Z" fill="#e6c26f"/>
    <path d="M4 58 Q18 53 30 58 M36 61 Q48 56 60 60" stroke="#d6b05a" stroke-width="1.6" fill="none"/>
    <path d="M15 40 L14 56 M21 42 L22 56 M34 42 L33 56 M39 40 L41 56" stroke="#a06f2e" stroke-width="3" stroke-linecap="round"/>
    <path d="M12 38 Q11 31 19 30 Q21 17 27 17 Q33 17 35 30 Q41 31 43 27 Q46 21 46 14 Q46 9 51 9 L57 12 Q59 14 57 16 L51 16 Q51 30 46 37 Q42 44 32 43 L20 43 Q13 43 12 38Z" fill="#c28a42"/>
    <path d="M12 38 Q13 43 20 43 L32 43 Q42 44 46 37 Q38 40 26 39 Q16 40 12 38Z" fill="#a06f2e"/><path d="M12 35 Q8 38 9 44" stroke="#a06f2e" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M47 10 L46 6 L50 9Z" fill="#a06f2e"/><circle cx="51.6" cy="11.8" r="1" fill="#1d1d1d"/><path d="M19 30 Q27 26 35 30 L34 36 Q27 33 20 36Z" fill="#e2453b"/><path d="M19.6 33 Q27 29.5 34.6 33" stroke="#ffd34d" stroke-width="1.2" fill="none"/>`),
  "matsuba-crab": null,
  "shimenawa": svg(`
    <rect x="4" y="54" width="56" height="8" fill="#d6cfc2"/>
    <rect x="10" y="30" width="44" height="24" fill="#c9a77a"/><path d="M14 30 L14 54 M50 30 L50 54" stroke="#a8803f" stroke-width="2"/>
    <path d="M2 26 L32 8 L62 26Z" fill="#5a4a3a"/>
    <path d="M6 34 Q32 46 58 34 Q58 40 32 50 Q6 40 6 34Z" fill="#e8d39a"/>
    <path d="M10 36 Q32 46 54 36" stroke="#c9a54f" stroke-width="1.6" fill="none"/>
    <path d="M18 44 L18 50 M32 48 L32 56 M46 44 L46 50" stroke="#f4f1ea" stroke-width="3"/>`),
  "iwami-kagura": mask({ face: "#3f8f4a", shade: "#2f6a3a", hair: "#e2453b", horns: true, eyes: "#ffd34d" }),
  "shinjiko": svg(`${sky("#ffc58a")}${sun(32, 36, 10, "#ff6b2b")}${water(40, "#d9775a")}
    <path d="M44 42 Q48 38 54 42Z" fill="#3d3226"/><circle cx="49" cy="38" r="3" fill="#2f4a2a"/>
    <path d="M18 50 L46 50 M24 56 L40 56" stroke="#ffb07a" stroke-width="2"/>`),
  "shijimi": svg(`<ellipse cx="32" cy="50" rx="30" ry="9" fill="#d8d2c4"/><ellipse cx="32" cy="48" rx="28" ry="7.4" fill="#f4f1ea"/>
    ${[[22, 24, -14, "#4a3d2e"], [44, 25, 12, "#3d3226"], [14, 40, -4, "#3d3226"], [50, 40, 6, "#4a3d2e"], [32, 43, 0, "#2f271e"]].map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-13 6 Q-13 -6 -3 -10.5 Q0 -12 3 -10.5 Q13 -6 13 6 Q0 13 -13 6Z" fill="${c}" stroke="#f4f1ea" stroke-width=".8"/><path d="M-10 5.4 Q-9 -4 0 -7 Q9 -4 10 5.4 M-7 6.6 Q-6 -1 0 -3.4 Q6 -1 7 6.6 M-3.6 7.4 Q-3 2.6 0 1.4 Q3 2.6 3.6 7.4" stroke="#94805f" stroke-width="1.2" fill="none"/></g>`).join("")}`),
  "castle-okayama": castle({ ...BLACK_CASTLE, gold: true }),
  "momotaro": svg(`
    <path d="M32 30 L32 62 Q58 62 60 42 Q60 30 54 26 L46 34 L40 28Z" fill="#ff8f86"/><path d="M32 30 L32 62 Q6 62 4 42 Q4 30 10 26 L18 34 L24 28Z" fill="#ffb4a8"/>
    <path d="M7 32 Q3 48 16 56" stroke="#fff" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>
    <path d="M17 46 Q18 34 32 34 Q46 34 47 46 L44 50 L40 46 L36 51 L32 47 L28 51 L24 46 L20 50Z" fill="#3c79d6"/><path d="M27 34 L32 42 L37 34" stroke="#fff" stroke-width="2.4" fill="none"/>
    <path d="M18 40 L8 28 M46 40 L56 28" stroke="#3c79d6" stroke-width="5" stroke-linecap="round"/><circle cx="7" cy="26" r="3.4" fill="#f8dcc0"/><circle cx="57" cy="26" r="3.4" fill="#f8dcc0"/>
    <circle cx="32" cy="22" r="13" fill="#f8dcc0"/><path d="M19 21 Q18 8 32 8 Q46 8 45 21 L42 14 L22 14Z" fill="#2d2a28"/><path d="M29 8 Q28 1 32 1 Q36 1 35 8Z" fill="#2d2a28"/>
    <rect x="18.6" y="12.5" width="26.8" height="5" rx="1" fill="#fff" stroke="#ddd6c8" stroke-width=".6"/><path d="M32 12.4 Q36.6 14.2 35 16.6 Q33.6 18 32 17.4 Q30.4 18 29 16.6 Q27.4 14.2 32 12.4Z" fill="#ff7f92"/>
    <circle cx="27" cy="23.5" r="1.7" fill="#1d1d1d"/><circle cx="37" cy="23.5" r="1.7" fill="#1d1d1d"/><path d="M28.5 28.5 Q32 32 35.5 28.5" stroke="#c0392b" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="23.5" cy="27.5" r="2" fill="#ffb3a7"/><circle cx="40.5" cy="27.5" r="2" fill="#ffb3a7"/>`),
  "korakuen": svg(`${sky()}
    <path d="M0 40 Q32 30 64 40 L64 64 L0 64Z" fill="#8bc86a"/>
    <path d="M14 52 Q26 44 40 48 Q50 52 44 58 Q28 62 14 52Z" fill="#4fa0d8"/>
    <rect x="44" y="34" width="14" height="8" fill="#e9dcc2"/><path d="M40 36 L51 28 L62 36Z" fill="#6a5a44"/>
    <path d="M10 44 Q12 30 6 24 M10 36 Q2 32 2 28 M10 32 Q18 26 22 28" stroke="#5a3f2a" stroke-width="2.4" fill="none"/>
    <ellipse cx="4" cy="26" rx="6" ry="3" fill="#2f7a3c"/><ellipse cx="20" cy="27" rx="6" ry="3" fill="#2f7a3c"/><ellipse cx="10" cy="22" rx="5" ry="3" fill="#2f7a3c"/>`),
  "muscat": svg(`
    <path d="M32 4 Q34 10 32 14" stroke="#6b4f2a" stroke-width="2.4" fill="none"/>
    <path d="M33 10 Q44 4 50 12 Q42 16 33 10Z" fill="#4caf50"/>
    ${[[22, 20], [32, 20], [42, 20], [17, 30], [27, 30], [37, 30], [47, 30], [22, 40], [32, 40], [42, 40], [27, 50], [37, 50], [32, 59]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#a8d66a"/><circle cx="${x - 2}" cy="${y - 2}" r="1.5" fill="#e3f5c6"/>`).join("")}`),
  "itsukushima": torii({ bg: `${sky()}${water(38, "#3f8fd2")}` }),
  "dove": svg(`${sky()}
    <path d="M8 34 Q14 20 30 22 Q46 22 52 32 Q44 44 28 44 Q16 44 8 34Z" fill="#ffffff"/>
    <path d="M24 26 Q30 4 50 6 Q44 18 36 28Z" fill="#f1f4f8"/>
    <path d="M52 32 L62 28 L58 36Z" fill="#f1f4f8"/>
    <circle cx="14" cy="30" r="1.6" fill="#1d1d1d"/><path d="M8 32 L2 34 L8 36Z" fill="#ff9f43"/>
    <path d="M2 38 Q10 36 14 44" stroke="#5d8a3a" stroke-width="1.6" fill="none"/>
    <ellipse cx="6" cy="40" rx="3" ry="1.6" fill="#6cc04a" transform="rotate(-30 6 40)"/><ellipse cx="12" cy="42" rx="3" ry="1.6" fill="#6cc04a" transform="rotate(20 12 42)"/>`),
  "setonaikai": islands({ tree: "#4c9f50", rock: "#a89f8e", count: 4 }),
  "oyster": svg(`
    <path d="M6 40 Q4 22 24 16 Q48 10 58 28 Q62 46 40 52 Q18 56 6 40Z" fill="#a39a8d"/>
    <path d="M12 38 Q12 26 26 22 Q44 18 50 30 Q52 42 38 46 Q22 48 12 38Z" fill="#f4efe6"/>
    <path d="M18 36 Q20 28 30 27 Q42 26 44 34 Q42 40 32 41 Q22 42 18 36Z" fill="#e6dccb"/>
    <path d="M8 44 Q20 52 40 52" stroke="#8a8174" stroke-width="2" fill="none"/>`),
  "hagi-chawan": svg(`
    <path d="M8 24 L56 24 Q56 52 32 56 Q8 52 8 24Z" fill="#e8cdb6"/><path d="M32 24 L56 24 Q56 52 32 56Z" fill="#d9b89c"/>
    <ellipse cx="32" cy="24" rx="24" ry="6" fill="#f2dccb"/><ellipse cx="32" cy="24" rx="20" ry="4" fill="#8bc34a"/>
    <path d="M24 56 L40 56 L38 60 L26 60Z" fill="#c9a888"/>
    <path d="M14 34 Q18 40 16 48 M48 32 Q46 40 50 46" stroke="#f6e8dc" stroke-width="2" fill="none"/>`),
  "akiyoshido": svg(`<rect width="64" height="64" fill="#3d3226"/>
    <path d="M6 64 Q6 20 32 16 Q58 20 58 64Z" fill="#6a5a46"/>
    <path d="M12 64 Q14 30 32 26 Q50 30 52 64Z" fill="#1d1712"/>
    <path d="M18 30 L20 40 L22 30 M30 26 L32 38 L34 26 M42 30 L44 42 L46 30" fill="#cfc3a6"/>
    <path d="M20 64 L22 54 L24 64 M40 64 L43 50 L46 64" fill="#cfc3a6"/>
    <path d="M24 46 Q32 42 40 46 Q32 50 24 46Z" fill="#5aa9e6"/>`),
  "kawara-soba": svg(`
    <path d="M4 30 Q32 16 60 30 L60 48 Q32 34 4 48Z" fill="#8a8f96"/><path d="M4 48 Q32 34 60 48 L60 52 Q32 38 4 52Z" fill="#6a6f78"/>
    <path d="M10 36 Q20 28 30 34 T52 32" stroke="#7a8a4a" stroke-width="5" fill="none"/>
    <path d="M18 34 Q24 30 30 34" stroke="#ffd34d" stroke-width="3" fill="none"/><path d="M34 30 Q40 28 46 32" stroke="#a85a3a" stroke-width="3" fill="none"/>
    <circle cx="48" cy="28" r="5" fill="#ffe082"/><path d="M48 23 L48 33 M43 28 L53 28" stroke="#fff" stroke-width="1"/>
    <path d="M24 26 Q30 24 32 28" stroke="#22352a" stroke-width="2.4" fill="none"/>`),
  "kazurabashi": svg(`${sky()}
    <path d="M0 0 L16 0 L12 64 L0 64Z" fill="#4f9a4a"/><path d="M48 0 L64 0 L64 64 L52 64Z" fill="#3f8a3a"/>
    <rect x="12" y="50" width="40" height="14" fill="#5aa9e6"/>
    <path d="M12 22 Q32 40 52 22 M12 30 Q32 48 52 30" stroke="#8a6a3a" stroke-width="3" fill="none"/>
    <path d="M18 27 L18 34 M24 31 L24 39 M32 32 L32 40 M40 31 L40 39 M46 27 L46 34" stroke="#a8803f" stroke-width="1.6"/>`),
  "naruto-whirlpool": svg(`${water(0, "#2f7fc0")}
    <path d="M32 32 m-4 0 a4 4 0 1 1 8 0 a8 8 0 1 1 -16 0 a12 12 0 1 1 24 0 a16 16 0 1 1 -32 0 a20 20 0 1 1 40 0" stroke="#bfe6fb" stroke-width="3" fill="none"/>
    <path d="M2 10 Q8 6 14 10 M50 56 Q56 52 62 56" stroke="#fff" stroke-width="2" fill="none"/>`),
  "sudachi": svg(`
    <circle cx="24" cy="38" r="16" fill="#7cb342"/><circle cx="24" cy="38" r="16" fill="none" stroke="#558b2f" stroke-width="1.4"/>
    <circle cx="44" cy="34" r="14" fill="#d4e157"/><circle cx="44" cy="34" r="11" fill="#e6ee9c"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M44 34 L${44 + 10 * Math.cos((a * Math.PI) / 180)} ${34 + 10 * Math.sin((a * Math.PI) / 180)}" stroke="#d4e157" stroke-width="1.4"/>`).join("")}
    <path d="M24 22 Q30 14 36 18 Q30 22 24 22Z" fill="#4caf50"/>`),
  "konpira": svg(`${sky()}
    <path d="M0 64 L20 20 L44 20 L64 64Z" fill="#9a9488"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${22 - i * 2.5}" y="${22 + i * 5}" width="${20 + i * 5}" height="2" fill="#7a7468"/>`).join("")}
    <rect x="22" y="8" width="20" height="10" fill="#d23b2f"/><path d="M18 10 L32 2 L46 10Z" fill="#4a4e57"/>
    <circle cx="8" cy="30" r="7" fill="#4c9f50"/><circle cx="56" cy="30" r="7" fill="#4c9f50"/>`),
  "bonsai": svg(`
    <path d="M8 50 L56 50 L50 60 L14 60Z" fill="#2f63b5"/>
    <path d="M30 50 Q26 38 32 30 Q40 22 34 14" stroke="#6b4f2a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M30 34 Q20 32 14 26 M34 22 Q44 20 50 24" stroke="#6b4f2a" stroke-width="3" fill="none"/>
    <ellipse cx="14" cy="24" rx="10" ry="5" fill="#2f7a3c"/><ellipse cx="50" cy="22" rx="10" ry="5" fill="#2f7a3c"/><ellipse cx="34" cy="12" rx="12" ry="6" fill="#3f8f4a"/>`),
  "olive": svg(`
    <path d="M6 54 Q30 40 58 12" stroke="#7a6a4a" stroke-width="2.4" fill="none"/>
    ${[[18, 44, -50], [30, 36, 40], [40, 28, -40], [50, 20, 30]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="3" fill="#7a9a4a" transform="rotate(${r} ${x} ${y})"/>`).join("")}
    <ellipse cx="24" cy="50" rx="6" ry="8" fill="#3f4a2a"/><ellipse cx="38" cy="44" rx="6" ry="8" fill="#6a8a3a"/>
    <ellipse cx="22" cy="47" rx="1.6" ry="2.4" fill="#fff" opacity=".4"/>`),
  "honetsukidori": plateOf(`<path d="M14 42 Q10 30 22 26 Q36 22 44 32 Q48 42 36 46 Q22 50 14 42Z" fill="#c9762f"/>
    <path d="M42 34 L56 22" stroke="#f4f1ea" stroke-width="4" stroke-linecap="round"/><circle cx="57" cy="20" r="3" fill="#f4f1ea"/><circle cx="54" cy="19" r="2.4" fill="#f4f1ea"/>
    <path d="M20 34 Q26 30 32 32" stroke="#e9a35a" stroke-width="2" fill="none"/><g fill="#1d1d1d"><circle cx="24" cy="40" r=".8"/><circle cx="32" cy="38" r=".8"/><circle cx="28" cy="44" r=".8"/></g>`),
  "dogo-onsen": svg(`${sky()}${ground("#c9c3b8", 56)}
    <rect x="10" y="42" width="44" height="14" fill="#a8713f"/><rect x="14" y="30" width="36" height="12" fill="#b5804a"/><rect x="22" y="18" width="20" height="12" fill="#c48a58"/>
    <path d="M4 44 L60 44 L54 38 L10 38Z M8 32 L56 32 L50 26 L14 26Z M16 20 L48 20 L42 14 L22 14Z" fill="#4a4e57"/>
    <path d="M30 14 Q32 6 34 14" fill="#fff"/><circle cx="32" cy="8" r="2.4" fill="#fff"/>
    <g fill="#ffe9a0"><rect x="18" y="46" width="6" height="6"/><rect x="29" y="46" width="6" height="6"/><rect x="40" y="46" width="6" height="6"/><rect x="26" y="33" width="5" height="5"/><rect x="34" y="33" width="5" height="5"/></g>`),
  "ishizuchi": mountain({ color: "#7d8a72", shade: "#6a7660", snow: false, front: `<path d="M30 16 L36 30" stroke="#5b6573" stroke-width="1.4" stroke-dasharray="2 2"/><rect x="31" y="6" width="2" height="6" fill="#e2453b"/>` }),
  "taimeshi": pot({ pot: "#2d2a28", soup: "#f4efe6", items: `<path d="M12 28 Q20 20 36 22 Q46 24 48 28 Q46 32 36 34 Q20 36 12 28Z" fill="#ef6c6c"/><path d="M48 28 L56 22 L56 34Z" fill="#ef6c6c"/><circle cx="18" cy="27" r="1.4" fill="#1d1d1d"/>` }),
  "castle-kochi": castle({ roof: "#4a4e57", wall: "#fbf9f4" }),
  "naruko": svg(`
    ${[[22, -16, "#e2453b"], [42, 16, "#ffd34d"]].map(([x, r, c]) => `<g transform="rotate(${r} ${x} 32)"><rect x="${x - 2}" y="34" width="4" height="26" rx="2" fill="#c49a6c"/><rect x="${x - 10}" y="8" width="20" height="28" rx="3" fill="${c}"/><rect x="${x - 9}" y="13" width="18" height="5" fill="#2d2a28"/><rect x="${x - 9}" y="23" width="18" height="5" fill="#2d2a28"/></g>`).join("")}`),
  "shimanto": svg(`${sky()}
    <path d="M0 30 Q20 18 40 26 Q52 20 64 26 L64 40 L0 40Z" fill="#4f9a4a"/>
    <rect x="0" y="40" width="64" height="24" fill="#6ec4e8"/><path d="M4 50 Q16 46 28 50 T52 50" stroke="#b7e6f7" stroke-width="2" fill="none"/>
    <rect x="0" y="38" width="64" height="5" fill="#a9a399"/>
    ${[8, 22, 36, 50].map((x) => `<rect x="${x}" y="43" width="5" height="9" fill="#8e887c"/>`).join("")}`),
  "buntan": roundFruit({ color: "#f6e07a", shade: "#e3c64f", leaf: "#7cb342", r: 24 }),
  "dazaifu": svg(`
    ${shrine({ wall: "#f7f4ec", roof: "#4a4e57", gold: true }).replace(/^<svg[^>]*>|<\/svg>$/g, "")}
    ${[[6, 12], [58, 14], [12, 4], [52, 4]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="-3" r="2.6" fill="#ff8fb1" transform="rotate(${a})"/>`).join("")}<circle r="1.4" fill="#ffd34d"/></g>`).join("")}`),
  "yamakasa": svg(`
    <rect x="4" y="50" width="56" height="5" fill="#8a5a2b"/><rect x="2" y="46" width="60" height="4" fill="#a06a35"/>
    <path d="M14 46 L18 20 L46 20 L50 46Z" fill="#e2453b"/>
    <path d="M18 20 L22 4 L42 4 L46 20Z" fill="#3c79d6"/>
    <circle cx="32" cy="14" r="5" fill="#fbf7f0"/><path d="M27 12 Q32 6 37 12" fill="#1d1d1d"/>
    <path d="M22 26 L42 26 M20 34 L44 34" stroke="#ffd34d" stroke-width="2.4"/>
    ${[10, 22, 42, 54].map((x) => `<circle cx="${x}" cy="58" r="3" fill="#f8dcc0"/><rect x="${x - 3}" y="60" width="6" height="4" fill="#f4f1ea"/>`).join("")}`),
  "yanagawa": svg(`${water(36, "#4f8f7a")}
    <path d="M0 0 L64 0 L64 36 L0 36Z" fill="#cfe9fb"/>
    <path d="M50 0 Q46 20 52 36 M56 0 Q52 18 58 34 M44 0 Q42 16 46 30" stroke="#6fae5f" stroke-width="2" fill="none"/>
    <path d="M6 46 L52 46 Q48 54 40 54 L14 54 Q8 54 6 46Z" fill="#8a5a2b"/>
    <path d="M24 46 L26 26 L30 26 L30 46" fill="#3c79d6"/><circle cx="28" cy="22" r="4" fill="#f8dcc0"/>
    <path d="M22 20 Q28 14 34 20Z" fill="#d9b46a"/><path d="M32 28 L44 58" stroke="#8a6533" stroke-width="2"/>`),
  "ramen-hakata": noodleBowl({ soup: "#f3ead8", noodle: "#f8edc8", toppings: ["chashu", "negi", "nori"] }),
  "watchtower": svg(`${sky()}${ground("#a5d66b", 56)}
    <path d="M18 56 L20 30 M46 56 L44 30 M26 56 L28 30 M38 56 L36 30" stroke="#8a6533" stroke-width="3"/>
    <path d="M14 40 L50 40 M16 48 L48 48" stroke="#a8803f" stroke-width="1.6"/>
    <rect x="16" y="24" width="32" height="8" fill="#c49a6c"/>
    <path d="M10 26 L32 6 L54 26Z" fill="#a8905a"/><path d="M32 6 L54 26 L40 26Z" fill="#94804c"/>`),
  "arita-plate": svg(`
    <ellipse cx="32" cy="36" rx="28" ry="22" fill="#e6e6ee"/><ellipse cx="32" cy="36" rx="24" ry="18" fill="#fbfbfd"/>
    <circle cx="32" cy="36" r="8" fill="#e2453b"/><circle cx="32" cy="36" r="4" fill="#e8b923"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="32" cy="22" rx="3" ry="5" fill="#2f4fa0" transform="rotate(${a} 32 36)"/>`).join("")}
    <ellipse cx="32" cy="36" rx="22" ry="16" fill="none" stroke="#2f4fa0" stroke-width="1.4"/>`),
  "mutsugoro": svg(`${sky()}<path d="M0 42 Q32 35 64 42 L64 64 L0 64Z" fill="#8a7a62"/><path d="M4 56 Q18 52 32 56 M36 61 Q48 57 60 60" stroke="#a8977a" stroke-width="2" fill="none"/>
    <path d="M26 30 Q25 8 38 5 Q34 11 41 9 Q39 15 46 14 Q42 20 48 31Z" fill="#5f8fb0"/><g fill="#bfe9ff"><circle cx="34" cy="14" r="1.3"/><circle cx="32" cy="21" r="1.3"/><circle cx="38" cy="19" r="1.3"/><circle cx="38" cy="26" r="1.3"/></g>
    <path d="M56 38 Q62 32 63 38 Q63 46 55 45Z" fill="#6f7f5c"/>
    <path d="M4 40 Q4 28 18 28 Q40 27 58 39 Q58 46 48 47 Q30 50 14 49 Q4 48 4 40Z" fill="#7f8f69"/><path d="M4 42 Q6 48 14 49 Q30 50 48 47 Q58 46 58 41 Q30 47 4 42Z" fill="#a9b48f"/>
    <path d="M20 44 Q24 54 16 56 Q13 50 16 44Z" fill="#6f7f5c"/>
    <g fill="#7fe0ff"><circle cx="24" cy="35" r="1.3"/><circle cx="31" cy="38" r="1.3"/><circle cx="38" cy="36" r="1.3"/><circle cx="45" cy="40" r="1.3"/><circle cx="17" cy="38" r="1.3"/></g>
    ${[9, 18].map((x) => `<circle cx="${x}" cy="26" r="5" fill="#7f8f69"/><circle cx="${x}" cy="25.4" r="3.4" fill="#fff"/><circle cx="${x - 0.4}" cy="25.4" r="1.9" fill="#1d1d1d"/>`).join("")}
    <path d="M4 41 Q8 44 13 42.5" stroke="#4d5a3c" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  "nori": svg(`
    <rect x="10" y="10" width="40" height="40" rx="2" fill="#2e3b2c" transform="rotate(-8 30 30)"/>
    <rect x="16" y="14" width="40" height="40" rx="2" fill="#22352a"/>
    <path d="M20 22 L52 22 M20 30 L52 30 M20 38 L52 38 M20 46 L52 46" stroke="#34493a" stroke-width="1.4"/>
    <path d="M44 18 L50 50" stroke="#4a6a50" stroke-width="2" opacity=".6"/>`),
  "oura-church": svg(`${sky()}${ground("#a5d66b", 56)}
    <rect x="12" y="32" width="40" height="24" fill="#fbf9f4"/><path d="M8 34 L32 20 L56 34Z" fill="#6a7c8c"/>
    <rect x="26" y="12" width="12" height="26" fill="#fbf9f4"/><path d="M24 14 L32 2 L40 14Z" fill="#6a7c8c"/>
    <path d="M32 0 L32 6 M30 2 L34 2" stroke="#e8b923" stroke-width="1.6"/>
    <path d="M28 56 L28 44 Q32 38 36 44 L36 56Z" fill="#5a4636"/>
    <path d="M16 46 L16 40 Q19 36 22 40 L22 46Z M42 46 L42 40 Q45 36 48 40 L48 46Z M29 30 L29 24 Q32 20 35 24 L35 30Z" fill="#7fa6c9"/>`),
  "lantern-festival": svg(`<rect width="64" height="64" fill="#2a2140"/>
    <path d="M0 12 Q32 22 64 12 M0 34 Q32 44 64 34" stroke="#8a6a3a" stroke-width="1.4" fill="none"/>
    ${[[8, 14, "#e2453b"], [24, 18, "#ffd34d"], [40, 18, "#e2453b"], [56, 14, "#ffd34d"], [12, 36, "#ffd34d"], [28, 40, "#e2453b"], [44, 40, "#ffd34d"], [58, 36, "#e2453b"]].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y + 7}" rx="6" ry="7" fill="${c}"/><rect x="${x - 4}" y="${y - 1}" width="8" height="2" fill="#e8b923"/><rect x="${x - 4}" y="${y + 13}" width="8" height="2" fill="#e8b923"/>`).join("")}`),
  "kujukushima": islands({ tree: "#3f8f4a", rock: "#9a8f7a", count: 4, bg: sky("#d9f0fb") }),
  "champon": noodleBowl({ soup: "#f2ebdd", noodle: "#f6e3a8", bowl: "#f4f1ea", bowl2: "#dcd6c8", toppings: ["veg", "shrimp", "clam"], thick: true }),
  "castle-kumamoto": castle({ ...BLACK_CASTLE, stone: true, base: "#9d968a" }),
  "aso": svg(`${sky()}
    <path d="M0 56 L10 30 Q32 22 54 30 L64 56Z" fill="#6fae5f"/><path d="M14 32 Q32 26 50 32 Q32 38 14 32Z" fill="#8a7a62"/>
    <path d="M24 32 Q32 30 40 32 Q32 35 24 32Z" fill="#7fd0c8"/>
    <circle cx="34" cy="20" r="5" fill="#e6e6e6"/><circle cx="40" cy="14" r="4" fill="#eeeeee"/>
    ${ground("#8bc86a", 56)}`),
  "taipien": noodleBowl({ soup: "#efe6cf", noodle: "#ffffff", bowl: "#f4f1ea", bowl2: "#dcd6c8", toppings: ["egg", "veg", "shrimp"] }),
  "usa-jingu": shrine({ wall: "#e2453b", roof: "#3d3a36", gold: true }),
  "bamboo-basket": svg(`
    <path d="M18 24 Q32 2 46 24" stroke="#c9a54f" stroke-width="3" fill="none"/>
    <path d="M8 26 L56 26 L50 58 L14 58Z" fill="#d9b46a"/><path d="M32 26 L56 26 L50 58 L32 58Z" fill="#c9a054"/>
    <path d="M10 34 L54 34 M12 42 L52 42 M13 50 L51 50 M18 26 L20 58 M28 26 L28 58 M36 26 L36 58 M46 26 L44 58" stroke="#a8803f" stroke-width="1.4"/>`),
  "yufudake": mountain({ color: "#6f8a5c", shade: "#5c7a4c", snow: false, bg: `${sky()}<path d="M24 56 L44 14 L64 56Z" fill="#5c7a4c"/>` }),
  "toriten": plateOf(`${[[16, 38], [28, 34], [40, 38], [24, 44], [38, 45]].map(([x, y]) => `<path d="M${x - 7} ${y} Q${x - 8} ${y - 7} ${x} ${y - 7} Q${x + 8} ${y - 7} ${x + 7} ${y} Q${x} ${y + 6} ${x - 7} ${y}Z" fill="#f2cf7a"/><g fill="#e3b04f"><circle cx="${x - 2}" cy="${y - 3}" r="1"/><circle cx="${x + 3}" cy="${y - 1}" r="1"/></g>`).join("")}<path d="M50 34 L58 34 L56 44 L52 44Z" fill="#3a1f12"/>`),
  "aoshima": svg(`${sky()}${water(36)}
    <path d="M0 60 L64 54 M0 56 L64 50 M0 64 L64 58" stroke="#8a8070" stroke-width="3"/>
    <path d="M14 42 Q32 30 50 42Z" fill="#e9d9a8"/>
    <path d="M30 40 Q32 26 36 18" stroke="#8a6533" stroke-width="2.4" fill="none"/>
    <path d="M36 18 Q28 14 24 20 M36 18 Q40 10 48 14 M36 18 Q44 20 46 26" stroke="#3f9a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="20" y="34" width="2" height="6" fill="#e2453b"/><rect x="26" y="34" width="2" height="6" fill="#e2453b"/><rect x="18" y="33" width="12" height="2" fill="#e2453b"/>`),
  "takachiho-kagura": svg(`
    <path d="M10 30 Q8 6 32 6 Q56 6 54 30 Q54 58 32 58 Q10 58 10 30Z" fill="#fbf2e4"/>
    <path d="M10 22 Q16 4 32 4 Q48 4 54 22 Q46 12 32 14 Q18 12 10 22Z" fill="#1d1d1d"/>
    <circle cx="18" cy="40" r="6" fill="#ffb4b4"/><circle cx="46" cy="40" r="6" fill="#ffb4b4"/>
    <path d="M20 30 Q24 26 28 30 M36 30 Q40 26 44 30" stroke="#1d1d1d" stroke-width="2" fill="none"/>
    <path d="M26 46 Q32 50 38 46" stroke="#d61f26" stroke-width="2.4" fill="none"/>
    <circle cx="24" cy="18" r="2" fill="#1d1d1d"/><circle cx="40" cy="18" r="2" fill="#1d1d1d"/>`),
  "takachiho-gorge": svg(`
    <path d="M0 0 L22 0 L18 64 L0 64Z" fill="#6a7660"/><path d="M42 0 L64 0 L64 64 L46 64Z" fill="#7d8a72"/>
    <rect x="18" y="0" width="28" height="64" fill="#cfe9fb"/>
    <path d="M42 8 L40 44" stroke="#e9f7ff" stroke-width="4"/>
    <rect x="18" y="44" width="28" height="20" fill="#3fa68f"/>
    <path d="M22 54 L38 54 Q36 58 32 58 L26 58 Q22 58 22 54Z" fill="#e2453b"/>
    <circle cx="6" cy="14" r="6" fill="#4f9a4a"/><circle cx="58" cy="20" r="6" fill="#4f9a4a"/><circle cx="10" cy="36" r="5" fill="#4f9a4a"/>`),
  "chicken-nanban": plateOf(`<path d="M4 34 Q6 24 14 27 Q16 20 23 25 Q28 22 28 32 L12 42Z" fill="#8bc34a"/><path d="M8 36 Q14 30 22 30" stroke="#d6f0a8" stroke-width="1.4" fill="none"/>
    ${[17, 27, 37, 47].map((x) => `<path d="M${x - 6} 44 Q${x - 9} 27 ${x + 3} 24 Q${x + 11} 25 ${x + 8} 44 Q${x + 1} 49 ${x - 6} 44Z" fill="#c9771f"/><path d="M${x - 4.5} 43 Q${x - 7} 30 ${x} 28.5 Q${x + 5} 30 ${x + 3.5} 43 Q${x} 46 ${x - 4.5} 43Z" fill="#fbeedb"/>`).join("")}
    <path d="M10 27 Q18 18 30 21 Q44 17 56 27 Q58 33 52 32 Q51 39 47 33 Q42 31 40 35 Q38 42 34 34 Q29 31 26 35 Q23 40 20 33 Q15 34 13 32 Q8 32 10 27Z" fill="#fff8dc" stroke="#e6d9a8" stroke-width=".9"/>
    <g fill="#57b34d"><circle cx="19" cy="26" r="1.2"/><circle cx="29" cy="25" r="1.2"/><circle cx="38" cy="28" r="1.2"/><circle cx="48" cy="26" r="1.2"/></g><g fill="#f2c94c"><circle cx="24" cy="29" r="1.2"/><circle cx="34" cy="24" r="1.2"/><circle cx="44" cy="24" r="1.2"/><circle cx="50" cy="30" r="1.2"/></g>`),
  "sengan-en": volcano({ bg: `${sky()}`, front: `<path d="M0 64 L0 48 Q32 42 64 48 L64 64Z" fill="#6fae5f"/><rect x="8" y="44" width="16" height="8" fill="#f4f1ea"/><path d="M6 45 L16 38 L26 45Z" fill="#4a4e57"/><path d="M38 56 Q46 48 56 52" stroke="#4fa0d8" stroke-width="4" fill="none"/>` }),
  "satsuma-kiriko": svg(`
    <path d="M14 10 L50 10 L44 56 L20 56Z" fill="#c0392b"/><path d="M32 10 L50 10 L44 56 L32 56Z" fill="#a52e22"/>
    <path d="M16 22 L48 22 M18 36 L46 36 M19 48 L45 48 M20 10 L26 56 M32 10 L32 56 M44 10 L38 56" stroke="#f6c6c0" stroke-width="1.6"/>
    <path d="M22 26 L28 32 L22 34Z M36 26 L42 30 L38 34Z M24 40 L30 44 L26 46Z" fill="#fff" opacity=".7"/>
    <ellipse cx="32" cy="10" rx="18" ry="3" fill="#e05a4b"/>`),
  "jomonsugi": svg(`${sky("#e9f2e4")}
    <path d="M20 64 Q22 44 18 30 Q24 34 28 26 Q30 18 36 22 Q40 30 46 28 Q42 44 44 64Z" fill="#7a5236"/>
    <path d="M28 64 Q30 44 26 34 M36 64 Q36 46 40 34" stroke="#5a3a24" stroke-width="2" fill="none"/>
    <circle cx="16" cy="18" r="10" fill="#2f6a3a"/><circle cx="32" cy="10" r="11" fill="#3f8a4a"/><circle cx="48" cy="18" r="10" fill="#2f6a3a"/>
    <path d="M10 64 Q20 56 30 64 M34 64 Q44 56 54 64" fill="#4f9a4a"/>`),
  "kurobuta": svg(`
    <path d="M6 32 Q0 32 1 26 Q3 22 6 25 Q7 28 3.5 28" stroke="#2d2a28" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M6 34 Q6 20 26 20 Q36 20 40 22 L42 13 L49 19 Q57 21 58 28 L62 29 Q64 33 62 38 L56 39 Q52 44 46 45 L46 58 L38 58 L37 47 L23 47 L22 58 L14 58 L13 45 Q6 42 6 34Z" fill="#2d2a28"/>
    <path d="M40 22 L42 13 L48 19 Q43 18 40 22Z" fill="#4a4543"/><path d="M58 28 L62 29 Q64 33 62 38 L57 38.500Z" fill="#f2a5a5"/><circle cx="60" cy="31.5" r=".9" fill="#7a3a3a"/><circle cx="60" cy="35" r=".9" fill="#7a3a3a"/>
    <circle cx="51" cy="27" r="1.9" fill="#fff"/><circle cx="51.4" cy="27" r="1" fill="#1d1d1d"/><path d="M52 36 Q54 38 57 37" stroke="#f2a5a5" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <rect x="14" y="54" width="8" height="6" fill="#fff" stroke="#d8d2c4" stroke-width=".7"/><rect x="38" y="54" width="8" height="6" fill="#fff" stroke="#d8d2c4" stroke-width=".7"/><path d="M12 28 Q20 23 30 25" stroke="#57514e" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  "eisa": svg(`${sky("#cfe9fb")}${ground("#f2dc9b", 57)}
    <path d="M23 58 L22 44 L40 44 L39 58 L33 58 L31 49 L29 58Z" fill="#fff"/><path d="M23 54 L29 54 L29 60 L23 60Z M33 54 L39 54 L39 60 L33 60Z" fill="#2d2a28"/><path d="M23 55.5 L29 55.5 M23 58 L29 58 M33 55.5 L39 55.5 M33 58 L39 58" stroke="#fff" stroke-width=".8"/>
    <path d="M21 47 L23 26 L39 26 L41 47Z" fill="#3b2f8f"/><path d="M31 26 L31 47" stroke="#ffd34d" stroke-width="1.6"/><path d="M39 28 L49 21 L51 11" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="51" cy="10" r="2.8" fill="#e9b98d"/><path d="M47 12 L60 3" stroke="#a8713f" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="31" cy="17" r="8" fill="#e9b98d"/><path d="M23 16 Q22 7 31 7 Q40 7 39 16 Q36 12 31 12 Q26 12 23 16Z" fill="#7a3f9e"/><path d="M39 13 Q45 14 46 21 L41 19Z" fill="#7a3f9e"/><circle cx="28" cy="17.5" r="1.1" fill="#1d1d1d"/><circle cx="34" cy="17.5" r="1.1" fill="#1d1d1d"/><path d="M28 21 Q31 24 34 21" stroke="#a8362a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M23 28 L15 32" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>
    <g transform="rotate(-14 17 41)"><path d="M4 34 L30 34 L30 49 L4 49Z" fill="#d23b2f"/><path d="M4 34 L30 34 M4 49 L30 49" stroke="#8a2018" stroke-width="2"/><ellipse cx="4.5" cy="41.5" rx="4" ry="8.5" fill="#fbf6ea"/><ellipse cx="4.5" cy="41.5" rx="4" ry="8.5" fill="none" stroke="#2d2a28" stroke-width="1.3"/><ellipse cx="30" cy="41.5" rx="3.5" ry="8.2" fill="#8a2018"/><path d="M12 35 L14 48 M20 35 L22 48" stroke="#fbf6ea" stroke-width="1.3"/></g>`),
  "coral-reef": svg(`${water(0, "#2fa8d8")}
    <path d="M0 64 L0 54 Q32 48 64 54 L64 64Z" fill="#f2dc9b"/>
    <path d="M10 56 L10 40 M10 46 L4 38 M10 44 L16 34 M50 56 L50 36 M50 44 L58 34 M50 42 L44 32" stroke="#ff7a7a" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M28 56 Q24 44 30 40 Q36 44 32 56Z" fill="#c9a6ef"/>
    <g transform="translate(20 14)"><path d="M0 8 Q8 0 18 4 Q22 8 18 12 Q8 16 0 8Z" fill="#ffd34d"/><path d="M18 8 L26 2 L26 14Z" fill="#ffd34d"/><path d="M6 4 L6 12 M11 3 L11 13" stroke="#2d2a28" stroke-width="2"/><circle cx="3" cy="7" r="1" fill="#1d1d1d"/></g>
    <g transform="translate(38 26)"><path d="M0 6 Q6 0 14 3 Q16 6 14 9 Q6 12 0 6Z" fill="#ff7a3c"/><path d="M14 6 L20 2 L20 10Z" fill="#ff7a3c"/><path d="M6 2 L6 10" stroke="#fff" stroke-width="2"/></g>`),
  "goya": svg(`
    <path d="M12 52 Q4 40 16 26 Q30 10 52 6 Q58 8 54 14 Q46 34 30 46 Q20 54 12 52Z" fill="#5fae4a"/>
    <path d="M52 6 Q58 8 54 14 Q46 34 30 46 Q20 54 12 52 Q36 40 52 6Z" fill="#4a9a3a"/>
    <g fill="#7cc865">${[[20, 40], [26, 32], [32, 26], [38, 20], [44, 14], [24, 44], [30, 38], [36, 32], [42, 24], [16, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g>
    <path d="M52 6 L58 2" stroke="#6b4f2a" stroke-width="2.4"/>`),
  "yumomi": svg(`<rect width="64" height="64" fill="#f3e3c6"/><path d="M0 9 L64 9 M10 0 L10 34 M54 0 L54 34" stroke="#c9a06f" stroke-width="3"/>
    <path d="M20 8 Q16 4 20 0 M34 8 Q30 4 34 0 M46 8 Q42 4 46 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[17, "#e2453b"], [45, "#3c79d6"]].map(([x, c]) => `<path d="M${x - 9} 42 L${x - 7} 27 Q${x} 23 ${x + 7} 27 L${x + 9} 42Z" fill="${c}"/><path d="M${x - 3} 25 L${x} 31 L${x + 3} 25" stroke="#fff" stroke-width="1.6" fill="none"/>
      <circle cx="${x}" cy="18" r="6.4" fill="#f8dcc0"/><path d="M${x - 7} 18 Q${x - 7} 10 ${x} 10 Q${x + 7} 10 ${x + 7} 18 Q${x + 4} 14 ${x} 14 Q${x - 4} 14 ${x - 7} 18Z" fill="#2d2a28"/><circle cx="${x}" cy="9" r="2.8" fill="#2d2a28"/>
      <circle cx="${x - 2.4}" cy="18.6" r=".9" fill="#1d1d1d"/><circle cx="${x + 2.4}" cy="18.6" r=".9" fill="#1d1d1d"/><path d="M${x - 1.6} 21.4 Q${x} 22.8 ${x + 1.6} 21.4" stroke="#c0392b" stroke-width="1" fill="none"/>`).join("")}
    <path d="M4 40 L60 40 L64 64 L0 64Z" fill="#9a6a3a"/><path d="M8 43 L56 43 L59 60 L5 60Z" fill="#6fd0c4"/>
    <path d="M12 49 Q18 46 24 49 T36 49 T48 49 M10 55 Q17 52 24 55 T38 55 T54 55" stroke="#d6f5ef" stroke-width="1.6" fill="none"/>
    <path d="M25 22 L14 55" stroke="#d9a860" stroke-width="4.4" stroke-linecap="round"/><path d="M37 22 L48 55" stroke="#d9a860" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M10 30 L21.5 32 M24 31 L21 37 M52 30 L41 32 M38 31 L42 38" stroke="#f8dcc0" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 44 Q26 38 30 32 Q34 27 31 21" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>`),
  "konjikido": svg(`${sky("#2f4a3a")}<path d="M0 64 L0 54 L64 54 L64 64Z" fill="#5b7a4c"/>
    <g fill="#24392d"><circle cx="4" cy="18" r="11"/><circle cx="60" cy="16" r="12"/><circle cx="12" cy="4" r="8"/><circle cx="50" cy="2" r="8"/></g>
    <rect x="7" y="51" width="50" height="6" fill="#b8b2a6"/><rect x="11" y="48" width="42" height="4" fill="#8a6a2a"/>
    <rect x="14" y="31" width="36" height="17" fill="#f2c730"/>
    <path d="M14 31 L14 48 M26 31 L26 48 M38 31 L38 48 M50 31 L50 48" stroke="#c4900f" stroke-width="2.4"/><rect x="28" y="35" width="8" height="13" fill="#a8740c"/><path d="M32 35 L32 48" stroke="#f2c730" stroke-width="1"/>
    <path d="M17 39.5 L23 39.5 M41 39.5 L47 39.5" stroke="#c4900f" stroke-width="1.4"/>
    <path d="M3 33 Q20 27 30 11 L34 11 Q44 27 61 33 L58 35 Q32 30 6 35Z" fill="#d9a21c"/><path d="M32 11 L34 11 Q44 27 61 33 L58 35 Q45 32 32 32Z" fill="#b8860f"/>
    <path d="M30 11 L34 11 L33 8 L31 8Z" fill="#ffe071"/><circle cx="32" cy="6" r="2.6" fill="#ffe071"/>
    <path d="M10 13 L11.4 17 L15.4 18.4 L11.4 19.8 L10 24 L8.6 19.8 L4.6 18.4 L8.6 17Z M54 10 L55 13 L58 14 L55 15 L54 18 L53 15 L50 14 L53 13Z" fill="#fff3b8"/>`),
  "todaiji-buddha": svg(`<rect width="64" height="64" fill="#4a3524"/><ellipse cx="32" cy="29" rx="28" ry="28" fill="#c4900f"/><ellipse cx="32" cy="29" rx="24" ry="24" fill="#f2c730"/>
    <g fill="#fff0a8">${[-150, -125, -100, -80, -55, -30, 180, 0].map((a) => `<circle cx="${(32 + 26 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(29 + 26 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="2.3"/>`).join("")}</g>
    <path d="M8 62 Q9 40 21 35 L43 35 Q55 40 56 62Z" fill="#6d6a55"/><path d="M32 35 L43 35 Q55 40 56 62 L32 62Z" fill="#5a5745"/>
    <path d="M25 35 Q32 44 39 35 L43 52 Q32 57 21 52Z" fill="#8c876c"/><path d="M12 54 Q32 47 52 54 L54 60 L10 60Z" fill="#7c785f"/>
    <path d="M18 46 L16 34 L21 34 L23 46Z" fill="#8c876c"/><path d="M16 35 L16 26 M18.6 35 L18.6 25 M21 35 L21 26.5" stroke="#8c876c" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="42" cy="53" rx="6" ry="2.6" fill="#9c977b"/>
    <path d="M22 19 Q22 10 32 10 Q42 10 42 19 Q42 32 32 33 Q22 32 22 19Z" fill="#8c876c"/><path d="M21 19 Q20 8 28 7 Q32 1 36 7 Q44 8 43 19 Q40 13 32 13 Q24 13 21 19Z" fill="#3f4a55"/><rect x="19.5" y="17" width="3" height="11" rx="1.5" fill="#8c876c"/><rect x="41.5" y="17" width="3" height="11" rx="1.5" fill="#8c876c"/>
    <path d="M25.5 21 Q28 22.5 30.5 21 M33.5 21 Q36 22.5 38.5 21 M29.5 28 L34.5 28" stroke="#3d3a2c" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="32" cy="16.5" r="1.2" fill="#f2c730"/>
    <path d="M4 58 L60 58 L62 64 L2 64Z" fill="#a8740c"/>`),
  "kibidango": svg(`<path d="M32 12 Q30 18 34 20 L54 20 Q58 18 56 12 Q50 16 44 12 Q38 16 32 12Z" fill="#e2453b"/><path d="M34 21 Q22 32 25 46 Q28 55 44 55 Q60 55 63 46 Q65 32 54 21Z" fill="#e2453b"/><path d="M44 21 L54 21 Q65 32 63 46 Q60 55 44 55Z" fill="#c62f2a"/>
    <path d="M32 20.5 L56 20.5" stroke="#ffd34d" stroke-width="2.8" stroke-linecap="round"/><path d="M44 21 Q38 26 39 31 M44 21 Q50 26 49 31" stroke="#ffd34d" stroke-width="1.6" fill="none"/>
    <path d="M45 32 Q55 36 53 43 Q50 48 45 46 Q40 48 37 43 Q35 36 45 32Z" fill="#ffc1c8"/><path d="M45 33 Q43.4 39 45 45.5" stroke="#f08a96" stroke-width="1" fill="none"/><path d="M45 46 Q49 45 52 49 Q47 50 45 46Z M45 46 Q41 45 38 49 Q43 50 45 46Z" fill="#6cc04a"/>
    <ellipse cx="22" cy="57" rx="21" ry="5" fill="#d8d2c4"/>${[[11, 50], [23, 51], [34, 51], [17, 41.5], [28, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f3e0ae" stroke="#d3b56e" stroke-width="1"/><path d="M${x - 4} ${y - 2} Q${x - 2.5} ${y - 4.6} ${x} ${y - 4.6}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/>`).join("")}`),
  "yamaga-toro": svg(`<rect width="64" height="64" fill="#1f2547"/><circle cx="32" cy="14" r="22" fill="#ffd34d" opacity=".18"/><g fill="#ffe9a0"><circle cx="6" cy="10" r="1"/><circle cx="58" cy="14" r="1"/><circle cx="10" cy="30" r="1"/><circle cx="55" cy="33" r="1"/></g>
    <path d="M10 64 Q12 46 26 43 L38 43 Q52 46 54 64Z" fill="#ff8fb1"/><path d="M38 43 Q52 46 54 64 L34 64Z" fill="#f07299"/><path d="M26 43 L32 54 L38 43" stroke="#fff" stroke-width="3" fill="none"/><path d="M19 60 L45 60 L46 64 L18 64Z" fill="#3c79d6"/>
    <path d="M17 32 Q16 18 32 18 Q48 18 47 32 Q48 42 42 44 L22 44 Q16 42 17 32Z" fill="#1d1d1f"/><path d="M21 32 Q21 24 32 24 Q43 24 43 32 Q43 45 32 46 Q21 45 21 32Z" fill="#fbe6d2"/><path d="M20 32 Q22 23 32 25 Q42 23 44 32 Q41 28 32 28.5 Q23 28 20 32Z" fill="#1d1d1f"/>
    <path d="M25.5 35 Q27.5 33.4 29.5 35 M34.5 35 Q36.5 33.4 38.5 35" stroke="#1d1d1d" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M29.6 40.5 Q32 42.6 34.4 40.5" stroke="#d61f26" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="24.6" cy="38.6" r="2" fill="#ffb3b0"/><circle cx="39.4" cy="38.6" r="2" fill="#ffb3b0"/>
    <path d="M19 21 L45 21 L42 17 L22 17Z" fill="#c4900f"/><rect x="24" y="9" width="16" height="8" fill="#fff0a8"/><path d="M24 9 L24 17 M29.3 9 L29.3 17 M34.7 9 L34.7 17 M40 9 L40 17" stroke="#d9a21c" stroke-width="1.6"/><path d="M18 10 Q25 8 28 3 L36 3 Q39 8 46 10 L44 11.5 L20 11.500Z" fill="#f2c730"/><path d="M30.5 3 L32 -1 L33.5 3Z" fill="#f2c730"/>
    <path d="M22 21 Q19 30 24 41 M42 21 Q45 30 40 41" stroke="#e2453b" stroke-width="1.2" fill="none"/>`),
  "goya-champuru": plateOf(`<path d="M7 42 Q8 24 32 20 Q56 24 57 42 Q46 50 32 50 Q18 50 7 42Z" fill="#f6cf4a"/><path d="M12 40 Q16 32 22 36 Q26 30 34 34 Q42 30 52 40" stroke="#ffe48a" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[17, 27, 0], [47, 27, 0], [15, 39, 10], [32, 23, 0], [50, 39, -10], [33, 42, 0]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 8} ${y + 4} Q${x - 9} ${y - 7} ${x} ${y - 7} Q${x + 9} ${y - 7} ${x + 8} ${y + 4} L${x + 4} ${y + 3} Q${x + 4} ${y - 2} ${x} ${y - 2} Q${x - 4} ${y - 2} ${x - 4} ${y + 3}Z" fill="#8ccf62"/><path d="M${x - 8} ${y + 4} Q${x - 9} ${y - 7} ${x} ${y - 7} Q${x + 9} ${y - 7} ${x + 8} ${y + 4}" stroke="#3f8f33" stroke-width="2.6" stroke-dasharray="2.6 .9" fill="none"/></g>`).join("")}
    ${[[25, 33], [41, 34], [24, 45]].map(([x, y]) => `<path d="M${x - 4.5} ${y - 3} L${x + 4} ${y - 4} L${x + 5} ${y + 3} L${x - 4} ${y + 4}Z" fill="#fffdf6" stroke="#dcc894" stroke-width=".9"/>`).join("")}<path d="M28 28 Q32 26 37 29 M41 45 Q45 42 48 46" stroke="#f2938c" stroke-width="3.4" stroke-linecap="round" fill="none"/>`),
};

// おなじ え を つかう もの
JAPAN_ICONS["matsuba-crab"] = JAPAN_ICONS["crab"];
