// ボタンや ラベルの なかに だす ちいさな アイコンと、トップの ゲームカードの アイコン（SVG）。viewBox は 0 0 64 64。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// ほしの かたち（cx, cy を まんなかに、そとの はんけい R、うちの はんけい r）
const star = (cx, cy, R, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const d = i % 2 ? r : R;
    return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

// はだの いろ
const SKIN = "#f4b183";
const SKIN_D = "#e0956a";

// いりょうめの ひとつ（め）
const eye = (cx) => `
  <ellipse cx="${cx}" cy="32" rx="13" ry="17" fill="#fff" stroke="#343a40" stroke-width="3.5"/>
  <circle cx="${cx + 1}" cy="34" r="8.5" fill="#1c7ed6"/>
  <circle cx="${cx + 1}" cy="34" r="4.5" fill="#212529"/>
  <circle cx="${cx - 2}" cy="30.5" r="2.6" fill="#fff"/>`;

// つみきの キューブ（a は ひとへんの はば、x,y は うえの かど）
const cube = (x, y, a, top, left, right) => `
  <path d="M${x} ${y} L${x + a} ${y + a / 2} L${x} ${y + a} L${x - a} ${y + a / 2} Z" fill="${top}"/>
  <path d="M${x - a} ${y + a / 2} L${x} ${y + a} L${x} ${y + 2 * a} L${x - a} ${y + 1.5 * a} Z" fill="${left}"/>
  <path d="M${x} ${y + a} L${x + a} ${y + a / 2} L${x + a} ${y + 1.5 * a} L${x} ${y + 2 * a} Z" fill="${right}"/>`;

// りんご（ちいさめ）
const apple = (cx, cy) => `
  <path d="M${cx} ${cy - 8} Q${cx - 4} ${cy - 11} ${cx - 8} ${cy - 10} Q${cx - 14} ${cy - 8} ${cx - 14} ${cy} Q${cx - 13} ${cy + 12} ${cx - 4} ${cy + 13} Q${cx} ${cy + 13} ${cx} ${cy + 11} Q${cx} ${cy + 13} ${cx + 4} ${cy + 13} Q${cx + 13} ${cy + 12} ${cx + 14} ${cy} Q${cx + 14} ${cy - 8} ${cx + 8} ${cy - 10} Q${cx + 4} ${cy - 11} ${cx} ${cy - 8} Z" fill="#e53935"/>
  <path d="M${cx + 4} ${cy + 13} Q${cx + 13} ${cy + 12} ${cx + 14} ${cy} Q${cx + 14} ${cy - 6} ${cx + 10} ${cy - 9} Q${cx + 11} ${cy + 6} ${cx + 1} ${cy + 12} Z" fill="#b71c1c"/>
  <ellipse cx="${cx - 7}" cy="${cy - 3}" rx="2.5" ry="4" fill="#ff8a80"/>
  <path d="M${cx} ${cy - 8} Q${cx} ${cy - 13} ${cx + 2} ${cy - 15}" stroke="#6d4c2f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M${cx + 1} ${cy - 12} Q${cx + 7} ${cy - 17} ${cx + 11} ${cy - 13} Q${cx + 6} ${cy - 9} ${cx + 1} ${cy - 12} Z" fill="#43a047"/>`;

export const UI_ICONS = {
  // スピーカー：スピーカーと おとの なみ（もういちど きく）
  speaker: svg(`
    <path d="M7 23 H17 L31 11 Q34 9 34 13 V51 Q34 55 31 53 L17 41 H7 Q4 41 4 38 V26 Q4 23 7 23 Z" fill="#868e96"/>
    <path d="M17 23 L31 11 Q34 9 34 13 V51 Q34 55 31 53 L17 41 Z" fill="#5c636a"/>
    <path d="M41 24 Q45 32 41 40" stroke="#868e96" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M48 17 Q56 32 48 47" stroke="#868e96" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M55 10 Q66 32 55 54" stroke="#868e96" stroke-width="5" fill="none" stroke-linecap="round"/>`),
  // みみ：みぎの みみと きこえる おと（きいてね）
  ear: svg(`
    <path d="M22 26 Q21 5 40 5 Q58 6 57 25 Q56 35 48 41 Q43 45 43 51 Q42 61 32 61 Q23 61 22 53 Q22 46 26 42 Q22 36 22 26 Z" fill="${SKIN}"/>
    <path d="M57 25 Q56 35 48 41 Q43 45 43 51 Q42 61 32 61 Q38 57 38 50 Q38 42 45 37 Q52 31 52 22 Q52 12 44 8 Q57 10 57 25 Z" fill="${SKIN_D}"/>
    <path d="M32 27 Q32 15 40 15 Q48 15 47 24 Q46 30 40 33 Q35 36 36 43" stroke="${SKIN_D}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M12 24 Q8 32 12 40" stroke="#4c6ef5" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M5 18 Q-1 32 5 46" stroke="#4c6ef5" stroke-width="4" fill="none" stroke-linecap="round" transform="translate(1 0)"/>`),
  // りょうめ：ふたつの め（みてね）
  eyes: svg(`${eye(17)}${eye(47)}`),
  // ゆび：ひとさしゆびで ボタンを おす て（おしてね）
  finger: svg(`
    <ellipse cx="30" cy="56" rx="20" ry="6" fill="#c92a2a"/>
    <path d="M10 56 V52 H50 V56 Z" fill="#c92a2a"/>
    <ellipse cx="30" cy="52" rx="20" ry="6" fill="#ff6b6b"/>
    <path d="M10 40 L15 43 M50 40 L45 43 M30 46 L30 46" stroke="#fab005" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="24" y="10" width="12" height="40" rx="6" fill="${SKIN}"/>
    <rect x="27" y="40" width="6" height="7" rx="2.5" fill="#fde3d3"/>
    <rect x="22" y="4" width="32" height="24" rx="10" fill="${SKIN}"/>
    <path d="M38 4 H44 Q54 4 54 14 V18 Q54 28 44 28 H38 Z" fill="${SKIN_D}"/>
    <path d="M38 12 H51 M38 20 H51" stroke="#c97a52" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="33" cy="25" rx="9" ry="4.5" fill="${SKIN_D}"/>`),
  // トロフィー：きんの カップ（きろく）
  trophy: svg(`
    <path d="M17 13 Q5 13 6 23 Q7 32 19 33" stroke="#f59f00" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M47 13 Q59 13 58 23 Q57 32 45 33" stroke="#f59f00" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M14 6 H50 V20 Q50 39 32 41 Q14 39 14 20 Z" fill="#fcc419"/>
    <path d="M32 6 H50 V20 Q50 39 32 41 Z" fill="#f59f00"/>
    <path d="M20 12 V21 Q20 29 25 33" stroke="#ffe066" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <polygon points="${star(32, 21, 8, 3.5)}" fill="#fff3bf"/>
    <rect x="27" y="40" width="10" height="9" fill="#e67700"/>
    <rect x="16" y="48" width="32" height="12" rx="3" fill="#8d5524"/>
    <rect x="23" y="51" width="18" height="5" rx="1.5" fill="#fcc419"/>`),
  // メダル：リボンと きんの メダル（ほし みっつ とった しるし）
  medal: svg(`
    <path d="M12 2 H27 L39 30 H25 Z" fill="#339af0"/>
    <path d="M52 2 H37 L25 30 H39 Z" fill="#f03e3e"/>
    <path d="M37 2 H52 L42 26 Z" fill="#c92a2a"/>
    <circle cx="32" cy="42" r="19" fill="#f59f00"/>
    <circle cx="32" cy="42" r="14" fill="#fcc419"/>
    <polygon points="${star(32, 43, 10, 4.3)}" fill="#fff3bf"/>`),
  // クラッカー：はじける クラッカーと かみふぶき（さいこう きろく）
  party: svg(`
    <path d="M6 59 L19 23 L41 45 Z" fill="#f783ac"/>
    <path d="M6 59 L30 34 L41 45 Z" fill="#e64980"/>
    <path d="M11 45 L20 54 M15 34 L30 49" stroke="#fcc419" stroke-width="4.5"/>
    <ellipse cx="30" cy="34" rx="15.5" ry="5" fill="#a61e4d" transform="rotate(45 30 34)"/>
    <path d="M31 28 Q37 18 30 9" stroke="#339af0" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M36 31 Q46 26 50 15" stroke="#51cf66" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M37 36 Q49 39 58 31" stroke="#fab005" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <rect x="18" y="8" width="6" height="6" rx="1" fill="#fab005" transform="rotate(20 21 11)"/>
    <circle cx="42" cy="7" r="3.2" fill="#f03e3e"/>
    <rect x="54" y="18" width="6" height="6" rx="1" fill="#845ef7" transform="rotate(-25 57 21)"/>
    <circle cx="58" cy="45" r="3.2" fill="#339af0"/>
    <rect x="45" y="50" width="6" height="6" rx="1" fill="#51cf66" transform="rotate(30 48 53)"/>`),
  // シールちょう：ひらいた ノートに シールが はってある
  // かべに はる ちず：プリンターから 日本の 地図が 出てくる
  "print-map": svg(`
    <rect x="16" y="4" width="32" height="20" rx="2" fill="#dee2e6"/>
    <path d="M10 20 H54 Q60 20 60 26 V43 Q60 48 55 48 H9 Q4 48 4 43 V26 Q4 20 10 20 Z" fill="#5c6b7d"/>
    <path d="M10 20 H54 Q60 20 60 26 V29 H4 V26 Q4 20 10 20 Z" fill="#7a8a9e"/>
    <circle cx="52" cy="35" r="2.6" fill="#69db7c"/>
    <rect x="10" y="37" width="44" height="5" rx="2.5" fill="#36414f"/>
    <path d="M13 39 H51 V59 Q51 61 49 61 H15 Q13 61 13 59 Z" fill="#dff1fb"/>
    <path d="M38 42 L44 41 L46 45 L41 47 Z" fill="#74c0fc"/><path d="M39 48 L42 48 L42 53 L36 56 L34 54 Z" fill="#69db7c"/>
    <path d="M34 54.6 L35.4 56.6 L26 59 L25 57 Z" fill="#ffa94d"/><path d="M21 57 L24 57 L23.4 60.4 L20.6 60 Z" fill="#f783ac"/>
    <circle cx="19.5" cy="46.5" r="3" fill="#ffd43b"/>`),
  "sticker-book": svg(`
    <rect x="3" y="10" width="58" height="48" rx="5" fill="#1971c2"/>
    <path d="M30.5 13 H9 Q6 13 6 16 V51 Q6 54 9 54 H30.5 Z" fill="#fff9db"/>
    <path d="M33.5 13 H55 Q58 13 58 16 V51 Q58 54 55 54 H33.5 Z" fill="#fff9db"/>
    <path d="M32 12 V56" stroke="#1864ab" stroke-width="3"/>
    <polygon points="${star(18.5, 24, 8.5, 3.8)}" fill="#fcc419" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <path d="M18.5 50 Q8 43 9.5 37 Q11 32 15.5 33 Q17.5 33.5 18.5 36 Q19.5 33.5 21.5 33 Q26 32 27.5 37 Q29 43 18.5 50 Z" fill="#f06595" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="45.5" cy="24" r="7.5" fill="#51cf66" stroke="#fff" stroke-width="2"/>
    <circle cx="43" cy="22" r="2" fill="#fff"/>
    <g stroke="#fff" stroke-width="2"><circle cx="45.5" cy="36.5" r="3.6" fill="#ff922b"/><circle cx="50.5" cy="40.5" r="3.6" fill="#ff922b"/><circle cx="48.5" cy="46.5" r="3.6" fill="#ff922b"/><circle cx="42.5" cy="46.5" r="3.6" fill="#ff922b"/><circle cx="40.5" cy="40.5" r="3.6" fill="#ff922b"/></g>
    <circle cx="45.5" cy="42" r="3" fill="#ffe066"/>`),
  // ゴールの はた：チェックもようの はた
  "goal-flag": svg(`
    <rect x="9" y="6" width="5" height="56" rx="2.5" fill="#868e96"/>
    <circle cx="11.5" cy="6" r="4" fill="#fcc419"/>
    <path d="M14 9 Q24 5 35 9 Q46 13 58 9 V39 Q46 43 35 39 Q24 35 14 39 Z" fill="#343a40"/>
    <g fill="#fff">
      <path d="M21 7.3 Q24.5 6.6 28 6.9 V16.9 Q24.5 16.6 21 17.3 Z"/>
      <path d="M35 9 Q38.5 10.3 42 11.1 V21.1 Q38.5 20.3 35 19 Z"/>
      <path d="M49 11.3 Q52.5 10.8 56 9.6 V19.6 Q52.5 20.8 49 21.3 Z"/>
      <path d="M14 19 Q17.5 17.8 21 17.3 V27.3 Q17.5 27.8 14 29 Z"/>
      <path d="M28 16.9 Q31.5 17.6 35 19 V29 Q31.5 27.6 28 26.9 Z"/>
      <path d="M42 21.1 Q45.5 21.6 49 21.3 V31.3 Q45.5 31.6 42 31.1 Z"/>
      <path d="M21 27.3 Q24.5 26.6 28 26.9 V36.9 Q24.5 36.6 21 37.3 Z"/>
      <path d="M35 29 Q38.5 30.3 42 31.1 V41.1 Q38.5 40.3 35 39 Z"/>
      <path d="M49 31.3 Q52.5 30.8 56 29.6 V39.6 Q52.5 40.8 49 41.3 Z"/>
    </g>
    <path d="M14 9 Q24 5 35 9 Q46 13 58 9 V39 Q46 43 35 39 Q24 35 14 39 Z" fill="none" stroke="#343a40" stroke-width="2.5" stroke-linejoin="round"/>`),
  // て：てのひらを みせた て（ひろう）
  hand: svg(`
    <rect x="5" y="30" width="9" height="24" rx="4.5" fill="${SKIN_D}" transform="rotate(-38 9.5 42)"/>
    <rect x="16" y="13" width="7.5" height="28" rx="3.75" fill="${SKIN}"/>
    <rect x="24.5" y="6" width="7.5" height="34" rx="3.75" fill="${SKIN}"/>
    <rect x="33" y="8" width="7.5" height="32" rx="3.75" fill="${SKIN}"/>
    <rect x="41.5" y="15" width="7" height="26" rx="3.5" fill="${SKIN}"/>
    <rect x="16" y="28" width="32.5" height="31" rx="13" fill="${SKIN}"/>
    <path d="M40 30 Q48.5 30 48.5 40 V46 Q48.5 59 35.5 59 H32 Q44 55 44 44 Q44 34 40 30 Z" fill="${SKIN_D}"/>
    <path d="M23.5 40 Q32 44 41 38 M24 49 Q30 46 36 50" stroke="${SKIN_D}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`),
  // うえむきの やじるし（ロボットの「まえ」）
  "arrow-up": svg(`
    <path d="M32 5 L57 31 H42 V58 H22 V31 H7 Z" fill="#1c7ed6" stroke="#1c7ed6" stroke-width="5" stroke-linejoin="round"/>
    <path d="M32 5 L57 31 H42 V58 H32 Z" fill="#1864ab" stroke="#1864ab" stroke-width="5" stroke-linejoin="round"/>`),
  // したむきの やじるし（ロボットの「うしろ」）
  "arrow-down": svg(`
    <path d="M32 59 L57 33 H42 V6 H22 V33 H7 Z" fill="#f76707" stroke="#f76707" stroke-width="5" stroke-linejoin="round"/>
    <path d="M32 59 L57 33 H42 V6 H32 Z" fill="#d9480f" stroke="#d9480f" stroke-width="5" stroke-linejoin="round"/>`),
  // あかい まる（はじめて クリアした しるし）
  "ok-circle": svg(`
    <circle cx="32" cy="32" r="24" fill="none" stroke="#e03131" stroke-width="10"/>
    <path d="M17 18 Q22 12 30 10" stroke="#ff8787" stroke-width="3.5" fill="none" stroke-linecap="round"/>`),
  // みどりの チェック
  check: svg(`
    <path d="M9 34 L25 50 L55 15" stroke="#2f9e44" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),

  // ---------- トップの ゲームカード ----------
  // ABC：A・B・C の もじの つみき
  "game-abc": svg(`
    <rect x="7" y="35" width="25" height="25" rx="4" fill="#c92a2a"/><rect x="4" y="32" width="25" height="25" rx="4" fill="#fa5252"/>
    <rect x="37" y="35" width="25" height="25" rx="4" fill="#1864ab"/><rect x="34" y="32" width="25" height="25" rx="4" fill="#339af0"/>
    <rect x="22" y="6" width="25" height="25" rx="4" fill="#2b8a3e"/><rect x="19" y="3" width="25" height="25" rx="4" fill="#51cf66"/>
    <g stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M25.5 23 L31.5 9 L37.5 23 M28 18 H35"/>
      <path d="M11 37.5 V51.5 H17.5 Q22 51.5 22 47.5 Q22 44.2 17.5 44.2 H11 M11 37.5 H17 Q21 37.5 21 41 Q21 44.2 17 44.2"/>
      <path d="M52 40 Q49.5 37.3 46.5 37.5 Q40.5 38 40.5 44.5 Q40.5 51 46.5 51.5 Q49.5 51.7 52 49"/>
    </g>`),
  // つみき：つみかさねた キューブ
  "game-cubes": svg(`
    ${cube(18, 26, 14, "#ffa8a8", "#fa5252", "#c92a2a")}
    ${cube(46, 26, 14, "#74c0fc", "#339af0", "#1864ab")}
    ${cube(32, 5, 14, "#ffe066", "#fcc419", "#e67700")}`),
  // たしざん：たす きごうと りんご ふたつ
  "game-plus": svg(`
    <circle cx="32" cy="15" r="12" fill="#ffd8a8"/>
    <path d="M32 7 V23 M24 15 H40" stroke="#f76707" stroke-width="6" stroke-linecap="round"/>
    ${apple(17, 45)}
    ${apple(47, 45)}`),
  // にほん：みどりの にほんちず（おおまか）
  "game-japan": svg(`
    <g stroke-linejoin="round">
      <path d="M44 5 L50 8 L57 5 L60 9 L56 14 L51 16 L47 19 L43 15 L45 11 Z" fill="#40c057" stroke="#40c057" stroke-width="4"/>
      <path d="M44 22 L49 23 L51 30 L50 37 L45 42 L37 46 L29 47 L21 49 L14 51 L11 47 L18 43 L26 41 L33 38 L39 34 L43 28 Z" fill="#40c057" stroke="#40c057" stroke-width="4"/>
      <path d="M45 30 L50 37 L45 42 L37 46 L29 47 L21 49 L14 51 L13 49 L22 46 L31 44 L40 40 Z" fill="#2f9e44" stroke="#2f9e44" stroke-width="2"/>
      <path d="M22 53 L31 51 L32 55 L24 57 Z" fill="#40c057" stroke="#40c057" stroke-width="4"/>
      <path d="M6 52 L12 54 L13 59 L9 61 L5 57 Z" fill="#40c057" stroke="#40c057" stroke-width="4"/>
    </g>`),
  // とけい：かわいい めざましどけい
  "game-clock": svg(`
    <path d="M17 52 L12 60 M47 52 L52 60" stroke="#495057" stroke-width="5" stroke-linecap="round"/>
    <path d="M6 18 Q6 6 18 6 Z" fill="#fcc419" transform="rotate(-10 12 12)"/>
    <path d="M58 18 Q58 6 46 6 Z" fill="#fcc419" transform="rotate(10 52 12)"/>
    <rect x="29" y="6" width="6" height="7" rx="2" fill="#495057"/>
    <circle cx="32" cy="35" r="24" fill="#fa5252"/>
    <path d="M32 11 A24 24 0 0 1 32 59 Q50 50 50 35 Q50 20 32 11 Z" fill="#e03131"/>
    <circle cx="32" cy="35" r="18" fill="#fff"/>
    <g fill="#adb5bd"><circle cx="32" cy="21" r="2"/><circle cx="46" cy="35" r="2"/><circle cx="32" cy="49" r="2"/><circle cx="18" cy="35" r="2"/></g>
    <path d="M32 35 L32 24 M32 35 L24 30" stroke="#343a40" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="32" cy="35" r="2.5" fill="#343a40"/>
    <ellipse cx="22" cy="43" rx="3" ry="2" fill="#ffc9c9"/><ellipse cx="42" cy="43" rx="3" ry="2" fill="#ffc9c9"/>
    <path d="M17 19 Q21 15 26 14" stroke="#ff8787" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  // ちきゅうぎ：だいりくは おおまか
  "game-globe": svg(`
    <path d="M32 52 A24 24 0 0 1 32 4" stroke="#adb5bd" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="32" cy="28" r="20" fill="#4dabf7"/>
    <path d="M32 8 A20 20 0 0 1 32 48 Q46 40 46 28 Q46 16 32 8 Z" fill="#339af0"/>
    <path d="M20 13 Q26 12 28 17 Q27 23 22 25 Q24 31 26 37 Q22 41 19 35 Q15 28 15 22 Q16 15 20 13 Z" fill="#69db7c"/>
    <path d="M34 15 Q42 12 46 18 Q48 24 42 26 Q44 32 40 38 Q36 36 36 30 Q32 26 34 15 Z" fill="#51cf66"/>
    <path d="M24 44 Q30 42 36 45 Q31 47.5 24 44 Z" fill="#f8f9fa"/>
    <rect x="29" y="52" width="6" height="6" fill="#868e96"/>
    <ellipse cx="32" cy="59" rx="14" ry="4" fill="#495057"/>`),
  // てんかいず：じゅうじの かたちに ひらいた はこ（いちまいが おきあがって いる）
  "game-nets": svg(`
    <rect x="22" y="22" width="18" height="18" rx="2" fill="#69db7c"/>
    <rect x="4" y="22" width="18" height="18" rx="2" fill="#4dabf7"/>
    <rect x="40" y="22" width="18" height="18" rx="2" fill="#ffd43b"/>
    <rect x="22" y="40" width="18" height="18" rx="2" fill="#ff6b6b"/>
    <path d="M22 22 L40 22 L46 6 L28 6 Z" fill="#b197fc"/>
    <path d="M22 22 L40 22 L46 6 L28 6 Z" fill="#000" opacity=".08"/>
    <g fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"><rect x="22" y="22" width="18" height="18" rx="2"/><rect x="4" y="22" width="18" height="18" rx="2"/><rect x="40" y="22" width="18" height="18" rx="2"/><rect x="22" y="40" width="18" height="18" rx="2"/><path d="M22 22 L40 22 L46 6 L28 6 Z"/></g>
    <rect x="58" y="22" width="0" height="0"/>`),
  // めいろ（みどりの いけがき の めいろと、ゴールへ つづく みち）
  "game-maze": svg(`
    <rect x="4" y="4" width="56" height="56" rx="8" fill="#d3f9d8"/>
    <path d="M12 16 V52 H32 M22 12 V40 H42 M32 12 H52 V30 M52 40 V52 H42" fill="none" stroke="#2f9e44" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17 8 V46 H27 V34 H37 V46 H47 V35" fill="none" stroke="#ff922b" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="17" cy="9" r="4.5" fill="#ffd43b" stroke="#fab005" stroke-width="2"/>
    <path d="M47 35 V22" stroke="#495057" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M47 22 H57 V30 H47 Z" fill="#ff6b6b"/>`),
  // 組み合わせ（2つの アイスと、くみあわせを しめす ×）
  "game-combos": svg(`
    <path d="M8 30 L16 50 L24 30 Z" fill="#e8a65d" stroke="#b5733a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M5 31 Q4 14 16 14 Q28 14 27 31 Z" fill="#ff8fab" stroke="#e64980" stroke-width="2"/>
    <path d="M37 32 H59 L56 52 H40 Z" fill="#fff" stroke="#adb5bd" stroke-width="2" stroke-linejoin="round"/>
    <path d="M38.5 38 H57.5 M39.4 44 H56.6" stroke="#ffa94d" stroke-width="3"/>
    <path d="M37 32 Q36 15 48 15 Q60 15 59 32 Z" fill="#8ce99a" stroke="#2f9e44" stroke-width="2"/>
    <path d="M26 55 L38 55 M32 49 V61" stroke="#e64980" stroke-width="3.5" stroke-linecap="round" transform="rotate(45 32 55)"/>`),
  // なぞなぞ（ふきだしの なかの ？ と ひらめきの きらきら）
  "game-riddle": svg(`
    <path d="M8 10 H50 Q56 10 56 16 V40 Q56 46 50 46 H26 L14 56 L17 46 H8 Q2 46 2 40 V16 Q2 10 8 10Z" fill="#ffe8cc"/>
    <path d="M56 26 V40 Q56 46 50 46 H26 L14 56 L17 46 Q46 44 56 26Z" fill="#ffd8a8"/>
    <path d="M21 23 Q21 15 29 15 Q37 15 37 22 Q37 27 31 29 Q29 30 29 34" fill="none" stroke="#d9480f" stroke-width="5" stroke-linecap="round"/>
    <circle cx="29" cy="40" r="3.2" fill="#d9480f"/>
    <path d="M54 2 L56 7 L61 9 L56 11 L54 16 L52 11 L47 9 L52 7Z" fill="#fab005"/>
    <path d="M60 18 L61 20.5 L63.5 21.5 L61 22.5 L60 25 L59 22.5 L56.5 21.5 L59 20.5Z" fill="#fab005"/>`),
};
