// ひらがな・漢字の ゲームで つかう オリジナル アイコン（SVG）。viewBox は 0 0 64 64。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const eye = (x, y, r = 2.6) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1d1d"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.38}" r="${r * 0.38}" fill="#fff"/>`;
/** よこむきの 魚（左むき）。c：からだ、b：おなか、f：ひれ */
const fish = (c, b, f, extra = "") => svg(`
    <path d="M46 33 L61 18 Q57 33 61 48 Z" fill="${f}"/>
    <path d="M22 20 Q32 4 45 22 Z M26 48 Q32 58 41 45 Z" fill="${f}"/>
    <path d="M3 34 Q16 14 34 17 Q46 20 52 33 Q46 46 34 49 Q16 52 3 34Z" fill="${c}"/>
    <path d="M3 34 Q16 52 34 49 Q46 46 52 33 Q38 42 24 41 Q12 40 3 34Z" fill="${b}"/>
    <path d="M20 22 Q26 33 20 45" stroke="${f}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M29 30 Q38 27 38 35 Q34 40 28 37Z" fill="${f}"/>${extra}
    <circle cx="13" cy="30" r="4" fill="#fff"/>${eye(12.6, 30, 2.6)}
    <path d="M4 36 Q8 38 10 37" stroke="#5b2b1f" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
const cloud = (y = 0, c = "#e7edf3", d = "#c9d4df") => `<g transform="translate(0 ${y})">
    <path d="M16 36 Q5 36 5 26 Q5 17 14 16 Q17 6 29 6 Q40 6 43 15 Q58 14 59 26 Q59 36 48 36Z" fill="${c}"/>
    <path d="M16 36 Q5 36 5 26 Q10 32 22 31 Q34 33 44 30 Q54 30 59 24 Q60 36 48 36Z" fill="${d}"/></g>`;

export const MOJI_ICONS = {
  // ひらがな：えんぴつで 書いた「あ」
  "game-hiragana": svg(`
    <rect x="4" y="6" width="50" height="52" rx="8" fill="#fff"/>
    <rect x="5.5" y="7.5" width="47" height="49" rx="6.5" fill="none" stroke="#ffa8a8" stroke-width="3"/>
    <path d="M29 12 V52 M10 32 H48" stroke="#ffe3e3" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M15 22 Q28 22 41 19 M26 14 Q23 32 26 47 M36 27 Q32 42 20 46 Q12 47 14 39 Q18 30 30 29 Q43 29 43 38 Q43 46 33 50" fill="none" stroke="#e8364f" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(35 51) rotate(-48)"><path d="M0 0 L8 -4 V4Z" fill="#ffd8a8"/><path d="M0 0 L3 -1.5 V1.5Z" fill="#343a40"/><rect x="8" y="-4" width="19" height="8" fill="#fcc419"/><rect x="8" y="0.6" width="19" height="3.4" fill="#f59f00"/><rect x="27" y="-4" width="4" height="8" fill="#ced4da"/><rect x="31" y="-4" width="5" height="8" rx="2" fill="#ff8787"/></g>`),
  // 漢字：山の 絵と「山」
  "game-kanji": svg(`
    <rect x="3" y="4" width="36" height="36" rx="8" fill="#d0ebff"/>
    <path d="M6 34 L15 20 L18 24 L23 12 L29 24 L31 21 L37 34 Q37 37 34 37 H9 Q6 37 6 34Z" fill="#40a35a"/>
    <path d="M23 12 L26.6 19.4 L23.4 18 L20.4 20.4Z" fill="#fff"/>
    <path d="M38 14 Q50 12 51 21 M47 18 L51 22.5 L55 17.5" fill="none" stroke="#f59f00" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="25" y="26" width="36" height="35" rx="8" fill="#fff" stroke="#8a5a2b" stroke-width="3"/>
    <path d="M43 32 V53 M33 40 V53.5 H53 V40" fill="none" stroke="#3b2a1a" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>`),
  // なぞる 手：ひとさしゆびの 先が 左上（22, 5）
  "point-hand": svg(`
    <path d="M17 9 Q17 3 22 3 Q27 3 27 9 V27 Q28 23 32 24 Q36 24 36 29 Q37 26 41 27 Q45 28 45 32 Q46 30 49 31 Q53 32 53 38 V46 Q53 61 38 61 H32 Q23 61 18 53 L8 38 Q6 34 9 32 Q12 30 15 33 L17 36Z" fill="#ffd9b8" stroke="#8d5524" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M27 27 V37 M36 29 V38 M45 33 V39" stroke="#8d5524" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <path d="M19.6 8.4 Q19.6 5.4 22 5.4 Q24.4 5.4 24.4 8.4 V10.6 H19.6Z" fill="#fff0e4"/>`),
  // ヘビ：とぐろを まいて、あたまを あげた みどりの ヘビ
  snake: svg(`
    <ellipse cx="32" cy="55" rx="26" ry="6.5" fill="#2f8f46"/>
    <ellipse cx="32" cy="51" rx="26" ry="7.5" fill="#51b464"/>
    <ellipse cx="33" cy="43" rx="19" ry="6.5" fill="#2f8f46"/><ellipse cx="33" cy="40" rx="19" ry="6.5" fill="#5fc472"/>
    <path d="M56 50 Q64 47 60 40 Q58 46 52 46Z" fill="#51b464"/>
    <path d="M40 40 Q48 34 40 27 Q34 22 36 16 L22 16 Q22 26 28 31 Q32 35 27 40Z" fill="#5fc472"/>
    <path d="M40 40 Q48 34 40 27 Q34 22 36 16 L31 16 Q30 24 36 30 Q40 35 35 41Z" fill="#43a558"/>
    <path d="M9 14 Q10 4 25 4 Q38 4 38 13 Q38 22 25 22 Q10 22 9 14Z" fill="#6fd183"/>
    <path d="M9 14 Q10 22 25 22 Q38 22 38 13 Q32 18 24 18 Q14 18 9 14Z" fill="#c5edc4"/>
    ${eye(20, 10.5, 3)}
    <path d="M10 17 L3 19 M5.4 18.3 L2 15.6" stroke="#e03131" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <path d="M14 52 L18 49 L22 52 L18 55Z M29 53.4 L33 50.4 L37 53.4 L33 56.4Z M44 52 L48 49 L52 52 L48 55Z M22 40 L25.5 37.6 L29 40 L25.5 42.4Z M37 40 L40.5 37.6 L44 40 L40.5 42.4Z" fill="#ffe066"/>`),
  // はっぱ：1まいの みどりの は
  leaf: svg(`
    <path d="M10 56 Q18 48 24 40" stroke="#6b8e23" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M16 46 Q8 24 26 12 Q40 4 58 5 Q59 24 50 37 Q38 53 16 46Z" fill="#51cf66"/>
    <path d="M58 5 Q59 24 50 37 Q38 53 16 46 Q36 30 58 5Z" fill="#37b24d"/>
    <path d="M17 46 Q34 32 54 9 M27 37 L25 22 M37 27.5 L37 12 M29 35.4 L44 38 M39 25.6 L52 27" stroke="#d3f9d8" stroke-width="2.4" stroke-linecap="round" fill="none"/>`),
  // たんぽぽ：きいろい 花と ギザギザの 葉
  dandelion: svg(`
    <path d="M32 30 Q34 46 32 60" stroke="#74b816" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    <path d="M32 60 Q26 54 20 56 L20 51 L13 53 L13 48 L4 48 Q8 40 15 43 L17 39 L22 45 L26 43 Q32 50 32 60Z M32 60 Q38 54 44 56 L44 51 L51 53 L51 48 L60 48 Q56 40 49 43 L47 39 L42 45 L38 43 Q32 50 32 60Z" fill="#5c940d"/>
    ${[...Array(18)].map((_, i) => `<path d="M32 21 L${(32 + 16.5 * Math.cos((i * Math.PI) / 9)).toFixed(1)} ${(21 + 16.5 * Math.sin((i * Math.PI) / 9)).toFixed(1)}" stroke="#fcc419" stroke-width="6.4" stroke-linecap="round"/>`).join("")}
    ${[...Array(12)].map((_, i) => `<path d="M32 21 L${(32 + 11 * Math.cos((i * Math.PI) / 6 + 0.2)).toFixed(1)} ${(21 + 11 * Math.sin((i * Math.PI) / 6 + 0.2)).toFixed(1)}" stroke="#ffe066" stroke-width="4.4" stroke-linecap="round"/>`).join("")}
    <circle cx="32" cy="21" r="5.5" fill="#f08c00"/><circle cx="30.6" cy="19.6" r="2" fill="#ffd43b"/>`),
  // ワニ：よこむき
  crocodile: svg(`
    <path d="M40 30 Q56 28 62 46 Q54 42 46 46Z" fill="#4c9a4f"/>
    <path d="M22 28 Q30 20 42 26 Q52 32 48 46 L46 54 H39 V48 H29 V54 H21 L20 44Z" fill="#5fb562"/>
    <path d="M22 42 Q34 50 48 45 L47 49 H22Z" fill="#d8f0b8"/>
    <path d="M26 25 L29 19 L32 24 L36 19 L38.4 25 L43 22 L44 28 L49 27 L49 33" fill="#3d8241"/>
    <path d="M3 33 Q2 27 9 27 L18 26 Q18 19 24 19 Q31 19 31 27 V39 H20 L3 35Z" fill="#6cc46f"/>
    <path d="M4 38 L20 39 H31 Q29 46 21 46 H9 Q3 45 4 38Z" fill="#5fb562"/>
    <path d="M4 35 H29 V39 H4Z" fill="#7a2331"/>
    <path d="M6 34.4 L8 38 L10 34.6 L12 38.2 L14 34.8 L16 38.4 L18 35 L20 38.6 L22 35.2 L24 38.6 L26 35.2Z" fill="#fff"/>
    <circle cx="24" cy="25" r="4.4" fill="#fff"/>${eye(23.4, 25, 2.8)}<circle cx="6.4" cy="30" r="1.2" fill="#2c5c2e"/>`),
  // ツル：白い からだ、赤い あたま、くろい おばね
  crane: svg(`
    <path d="M30 44 V60 M36 44 V60" stroke="#495057" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M26 60 H32 M33 60 H39" stroke="#495057" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M44 28 Q60 30 60 46 Q52 38 42 42Z" fill="#343a40"/>
    <path d="M20 34 Q22 22 38 24 Q52 28 54 38 Q46 48 34 47 Q21 45 20 34Z" fill="#fff" stroke="#ced4da" stroke-width="1.6"/>
    <path d="M30 31 Q42 29 52 38 Q42 42 32 38Z" fill="#e9ecef"/>
    <path d="M21 38 Q12 28 18 16 Q20 11 17 8" stroke="#343a40" stroke-width="6.4" fill="none" stroke-linecap="round"/>
    <path d="M23 40 Q17 34 17 27" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="17.5" cy="9.4" r="5.4" fill="#fff" stroke="#ced4da" stroke-width="1"/><path d="M12.6 7.4 Q14 3.2 18 3.6 Q22 4 22.8 8 Q18 5.6 12.6 7.4Z" fill="#e03131"/>
    <path d="M12.8 9 L2 12.4 L13 12.6Z" fill="#f59f00"/><circle cx="16.4" cy="9.6" r="1.3" fill="#1d1d1d"/>`),
  // ことり：みずいろの とり
  bird: svg(`
    <path d="M42 34 L62 26 L58 38 L62 46 L42 44Z" fill="#339af0"/>
    <path d="M6 28 Q6 10 24 10 Q38 10 42 24 Q50 30 48 42 Q44 54 30 54 Q14 54 11 40 Q6 36 6 28Z" fill="#74c0fc"/>
    <path d="M12 38 Q14 54 30 54 Q38 54 43 49 Q30 48 26 38 Q18 34 12 38Z" fill="#e7f5ff"/>
    <path d="M24 32 Q38 26 50 36 Q42 48 28 44 Q22 40 24 32Z" fill="#228be6"/>
    <path d="M31 38 Q38 37 43 38 M30 42 Q35 42 39 42" stroke="#a5d8ff" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M7 24 L-1 28 L7 31Z" fill="#f59f00" transform="translate(1.5 0)"/>${eye(17, 23, 3.2)}<circle cx="15" cy="31" r="3" fill="#ff8fa3" opacity=".6"/>
    <path d="M26 54 V60 M33 54 V60 M22 60 H28 M30 60 H36" stroke="#f08c00" stroke-width="2.6" stroke-linecap="round"/>`),
  // タイ：赤い 魚
  "fish-tai": fish("#f76707", "#ffc9a8", "#e03131", `<circle cx="30" cy="24" r="1.4" fill="#74c0fc"/><circle cx="36" cy="25" r="1.4" fill="#74c0fc"/><circle cx="41" cy="30" r="1.4" fill="#74c0fc"/>`),
  // サケ：ぎんいろ、あかい もよう
  "fish-sake": fish("#8aa0b2", "#eef2f5", "#5f7688", `<path d="M26 22 Q32 28 40 24 M42 28 Q44 34 40 39" stroke="#e8785a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`),
  // マグロ：こい 青、ほそい しっぽ
  "fish-maguro": fish("#1c4f8c", "#dbe4ec", "#163a66", `<path d="M44 26 L48 21 L49 28Z M44 41 L48 46 L49 38Z" fill="#fcc419"/>`),
  // サメ：せびれと ギザギザの は
  shark: svg(`
    <path d="M50 30 L62 12 Q60 28 63 46 L50 37Z" fill="#5c7a94"/>
    <path d="M24 20 L36 3 Q38 14 43 22Z" fill="#5c7a94"/>
    <path d="M2 30 Q18 14 36 19 Q48 22 56 33 Q46 45 32 46 Q14 46 8 40Z" fill="#7d9bb5"/>
    <path d="M8 40 Q14 46 32 46 Q46 45 56 33 Q40 40 26 37 L8 36Z" fill="#edf2f6"/>
    <path d="M30 40 L42 57 Q28 56 24 41Z" fill="#5c7a94"/>
    <path d="M7 36 H24 Q22 43 13 42Z" fill="#8c2f39"/><path d="M8 36 L10.4 39.4 L12.8 36 L15.2 39.4 L17.6 36 L20 39.4 L22.4 36Z" fill="#fff"/>
    ${eye(17, 27, 2.6)}<path d="M29 26 V34 M33 26.4 V33.6 M37 27 V33" stroke="#4d687f" stroke-width="2" stroke-linecap="round"/>`),
  // マツ：だんだんの みどりと まがった みき
  pine: svg(`
    <path d="M28 60 Q36 48 30 38 Q26 28 34 18" stroke="#8d5524" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M31 40 Q42 38 48 34" stroke="#8d5524" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    <path d="M18 60 H46" stroke="#a47148" stroke-width="4" stroke-linecap="round"/>
    ${[[33, 13, 17, 8], [16, 30, 14, 7], [49, 32, 13, 6.6]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y + 1.6}" rx="${a}" ry="${b}" fill="#1f6b3a"/><ellipse cx="${x}" cy="${y - 1}" rx="${a - 1}" ry="${b - 1.4}" fill="#2f9e55"/><path d="M${x - a + 6} ${y} l2 -4 M${x - 3} ${y - 1} l1 -4 M${x + 4} ${y - 1} l0 -4 M${x + a - 6} ${y} l-2 -4" stroke="#8ce99a" stroke-width="1.8" stroke-linecap="round"/>`).join("")}`),
  // カキ：オレンジの 実と 4まいの へた
  persimmon: svg(`
    <path d="M32 14 Q58 10 58 34 Q58 58 32 58 Q6 58 6 34 Q6 10 32 14Z" fill="#f76707"/>
    <path d="M58 34 Q58 58 32 58 Q18 58 11 48 Q40 56 50 20 Q58 24 58 34Z" fill="#d9480f"/>
    <path d="M14 32 Q15 24 22 21" stroke="#ffc078" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    <path d="M32 18 Q24 8 14 14 Q20 22 32 18Z M32 18 Q40 8 50 14 Q44 22 32 18Z M32 17 Q24 22 26 30 Q34 28 32 17Z M32 17 Q40 22 40 29 Q31 28 32 17Z" fill="#5c940d"/>
    <path d="M32 17 V6" stroke="#7f5539" stroke-width="4.4" stroke-linecap="round"/>`),
  // かみなり：くろい くもと いなずま
  thunder: svg(`${cloud(-2, "#8a97a8", "#6b7889")}
    <path d="M34 28 L20 45 H30 L25 61 L45 40 H34 L41 28Z" fill="#ffd43b" stroke="#f08c00" stroke-width="2" stroke-linejoin="round"/>`),
  // ゆき：くもから ゆきの つぶ
  snowfall: svg(`${cloud(-2)}
    ${[[14, 44], [32, 41], [50, 44], [23, 55], [42, 55]].map(([x, y]) => `<path d="M${x - 5} ${y} H${x + 5} M${x - 2.5} ${y - 4.4} L${x + 2.5} ${y + 4.4} M${x + 2.5} ${y - 4.4} L${x - 2.5} ${y + 4.4}" stroke="#4dabf7" stroke-width="2.2" stroke-linecap="round"/>`).join("")}`),
  // みずの しずく
  "water-drop": svg(`
    <path d="M32 4 Q52 30 52 42 Q52 60 32 60 Q12 60 12 42 Q12 30 32 4Z" fill="#4dabf7"/>
    <path d="M32 4 Q52 30 52 42 Q52 60 32 60 Q24 60 19 56 Q44 54 40 30 Q38 18 32 4Z" fill="#228be6"/>
    <path d="M20 42 Q20 36 24 30" stroke="#d0ebff" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  // カモメ：白い からだ、はいいろの つばさを ひろげて とぶ
  seagull: svg(`
    <path d="M30 32 Q20 10 3 8 Q8 24 22 38Z" fill="#adb5bd"/><path d="M3 8 Q8 13 13 19 L7 17Z" fill="#343a40"/>
    <path d="M36 32 Q46 10 61 10 Q58 26 44 38Z" fill="#ced4da"/><path d="M61 10 Q56 14 52 20 L58 18Z" fill="#343a40"/>
    <path d="M48 40 L62 44 L58 50 L46 47Z" fill="#e9ecef"/>
    <path d="M10 36 Q10 27 20 28 Q36 28 50 40 Q50 50 34 51 Q20 51 16 43 Q10 42 10 36Z" fill="#fff" stroke="#dee2e6" stroke-width="1.4"/>
    <path d="M11 34 L1 38 L11 40Z" fill="#fab005"/><path d="M3.6 37 L1 38 L4 38.8Z" fill="#e03131"/>
    ${eye(17, 34, 2.2)}<path d="M28 50 L26 57 M34 51 L33 58" stroke="#fab005" stroke-width="2.4" stroke-linecap="round"/>`),
  // くも：しろい くもが 2つ
  clouds: svg(`
    <g fill="#dbe7f3"><circle cx="40" cy="18" r="8"/><circle cx="50" cy="15" r="9.5"/><circle cx="58" cy="21" r="6"/><rect x="33" y="18" width="30" height="9" rx="4.5"/></g>
    <path d="M12 52 a9.6 9.6 0 0 1 0 -19 a12 12 0 0 1 16 -10 a14 14 0 0 1 21 11 a9.2 9.2 0 0 1 2 18Z" fill="#fff" stroke="#b7cde2" stroke-width="2" stroke-linejoin="round"/>
    <path d="M12 51 a9 9 0 0 1 -7 -6 q12 3 22 0 q12 3 30 -5 a9 9 0 0 1 -6 11Z" fill="#cfe0f0"/>`),
  // きり：山が しろく かすむ
  fog: svg(`
    <rect x="2" y="4" width="60" height="56" rx="10" fill="#cfd9e3"/>
    <path d="M4 50 L22 18 L36 40 L44 28 L60 50Z" fill="#8fa5b5"/>
    <path d="M10 26 H36 M22 34 H56 M6 42 H42 M20 50 H58" stroke="#fff" stroke-width="5.4" stroke-linecap="round"/>
    <path d="M44 20 H54 M50 42 H56 M8 50 H12" stroke="#fff" stroke-width="5.4" stroke-linecap="round" opacity=".8"/>`),
  // いけ：石に かこまれた 小さな 水と はすの はっぱ、花
  pond: svg(`
    <ellipse cx="32" cy="38" rx="30" ry="20" fill="#8fd694"/>
    <ellipse cx="32" cy="38" rx="24" ry="14.5" fill="#339af0"/><ellipse cx="32" cy="37" rx="24" ry="13.6" fill="#74c0fc"/>
    ${[[9, 32], [14, 47], [26, 53], [40, 53], [52, 46], [56, 34], [48, 25], [33, 22], [18, 25]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${i % 2 ? 5 : 6}" ry="4" fill="#adb5bd"/><ellipse cx="${x - 0.8}" cy="${y - 1}" rx="${i % 2 ? 3.4 : 4.2}" ry="2.2" fill="#ced4da"/>`).join("")}
    <path d="M22 40 m-7 0 a7 4 0 1 0 14 0 a7 4 0 1 0 -14 0 M22 40 L30 37" fill="#40a35a" stroke="#74c0fc" stroke-width="1.6"/>
    <ellipse cx="42" cy="34" rx="6" ry="3.4" fill="#51b96b"/>
    <path d="M42 33 Q36 31 37 25 Q40 26 42 30 Q40 24 42 20 Q45 24 42.6 30 Q45 26 48 25 Q48 31 42 33Z" fill="#ff8fab"/>
    <path d="M30 45 Q36 43 40 46" stroke="#d0ebff" stroke-width="2" fill="none" stroke-linecap="round"/>`),
};
