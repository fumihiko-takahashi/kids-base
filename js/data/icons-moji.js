// ひらがな・漢字の ゲームで つかう オリジナル アイコン（SVG）。viewBox は 0 0 64 64。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const eye = (x, y, r = 2.6) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1d1d"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.38}" r="${r * 0.38}" fill="#fff"/>`;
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
  // ワニ：長い 口に ギザギザの は、せなかと しっぽも ギザギザ
  crocodile: svg(`
    <path d="M44 32 Q55 34 57 26 Q57 20 62 17 Q63 17 63 19 Q64 34 57 42 Q51 48 43 47Z" fill="#4c9a4f"/>
    <path d="M27 47 Q26 53 23 55 H33 Q36 52 36 47Z M43 46 Q43 53 40 55 H50 Q53 51 52 44Z" fill="#4c9a4f"/>
    <path d="M24 29 Q38 23 50 31 Q56 36 54 43 Q50 49 40 49 H26 Q18 46 20 36Z" fill="#5fb562"/>
    <path d="M21 43 Q34 48 53 44 Q50 49 40 49 H26 Q22 48 21 43Z" fill="#d8f0b8"/>
    <path d="M30 27.6 L32.4 22 L36 26.4 L39 21.6 L42 27 L45.6 23 L47.4 29.4 L51.6 27 L52 33 Q42 25 30 27.6Z M57.6 25 L61 23.4 L58.4 30 L61 31 L56 35Z" fill="#37763b"/>
    <path d="M3 41 Q14 42 24 39 L32 40 Q30 49 21 49 H8 Q2 48 3 41Z" fill="#5fb562"/>
    <path d="M3 37 H27 V43 H3.4Z" fill="#7a2331"/>
    <path d="M4 36.8 L6 40.4 L8.2 37 L10.4 40.6 L12.6 37 L14.8 40.6 L17 37 L19.2 40.4 L21.4 36.8Z M5 43.4 L7 40.6 L9.2 43.6 L11.4 40.6 L13.6 43.4 L15.8 40.4 L18 43Z" fill="#fff"/>
    <path d="M1 34 Q0 29.4 4 28.4 Q8 27 11 30 Q15 31.6 19 29 Q19 20.6 26 20.6 Q33 21 33 29 V41 H25 Q24 38 20 37.6 H4 Q1.4 37 1 34Z" fill="#6cc46f"/>
    <circle cx="25.6" cy="26.4" r="4.4" fill="#fff"/>${eye(25, 26.4, 2.8)}<ellipse cx="5.4" cy="31" rx="1.4" ry="1" fill="#2c5c2e"/>
    <path d="M36 34 q2 2 0 4 M42 34 q2 2 0 4 M48 36 q2 2 0 4" stroke="#4c9a4f" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  // ツル：白い からだ、赤い あたま、長い くび、くろい おばね
  crane: svg(`
    <path d="M32 44 V60 M39 44 V60" stroke="#495057" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M27 60 H34 M34 60 H41" stroke="#495057" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M46 28 Q61 31 62 47 Q62 49 60 48 Q52 41 42 44Z" fill="#343a40"/><path d="M50 32 Q56 37 58 43" stroke="#5c636b" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M14 25 L21.4 23 Q23 28 28 27 Q38 22 47 26 Q55 31 55 38 Q48 48 35 48 Q22 47 17 37 Q13 31 14 25Z" fill="#fff" stroke="#ced4da" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M30 33 Q42 30 53 38 Q44 44 33 41Z" fill="#e9ecef"/><path d="M36 36 Q43 35 49 38" stroke="#ced4da" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M14.4 9 Q12.6 13 13.2 18 Q13 23 14 28 Q18 30.4 22 27 Q20.4 22 21 17 Q21.6 12 20.6 8.4Z" fill="#343a40"/>
    <circle cx="16.6" cy="9" r="5" fill="#fff"/><path d="M20 5.6 Q23.4 11 21 18 Q20.6 22 22.4 27 L19.6 28.6 Q17 21 18.6 13Z" fill="#fff"/>
    <path d="M11.8 7 Q12.6 2.6 17 2.8 Q21 3.2 21.6 7 Q17 5 11.8 7Z" fill="#e03131"/>
    <path d="M12 8.4 L1 12.4 Q0.6 13 1.4 13.2 L12.6 12Z" fill="#d9a21b"/>${eye(15.4, 9.2, 1.5)}`),
  // ことり：みずいろの とり
  bird: svg(`
    <path d="M42 34 L62 26 L58 38 L62 46 L42 44Z" fill="#339af0"/>
    <path d="M6 28 Q6 10 24 10 Q38 10 42 24 Q50 30 48 42 Q44 54 30 54 Q14 54 11 40 Q6 36 6 28Z" fill="#74c0fc"/>
    <path d="M12 38 Q14 54 30 54 Q38 54 43 49 Q30 48 26 38 Q18 34 12 38Z" fill="#e7f5ff"/>
    <path d="M24 32 Q38 26 50 36 Q42 48 28 44 Q22 40 24 32Z" fill="#228be6"/>
    <path d="M31 38 Q38 37 43 38 M30 42 Q35 42 39 42" stroke="#a5d8ff" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M7 24 L-1 28 L7 31Z" fill="#f59f00" transform="translate(1.5 0)"/>${eye(17, 23, 3.2)}<circle cx="15" cy="31" r="3" fill="#ff8fa3" opacity=".6"/>
    <path d="M26 54 V60 M33 54 V60 M22 60 H28 M30 60 H36" stroke="#f08c00" stroke-width="2.6" stroke-linecap="round"/>`),
  // タイ：赤くて 丸い からだ、とげとげの せびれ
  "fish-tai": svg(`
    <path d="M46 33 Q54 27 60 14 Q62 13 62 16 Q58 26 57 33 Q58 41 62 51 Q62 54 60 52 Q54 40 46 33Z" fill="#d6304a"/>
    <path d="M15 20 L16 12 Q17 10 19 12 L21 15 L23 7 Q24 5 26 7 L28 11 L31 4 Q32 3 33 5 L35 10 L39 6 Q40 5 41 7 L42.6 13 L45.6 12 Q47.6 12 47.4 14 L47 18 L50 18.6 Q51 19.6 50 21 L48 29Z" fill="#e8455d"/>
    <path d="M30 50 L33 59 Q36 60 38 56 L44 45Z M18 50 L17 58 Q20 60 23 56 L27 51Z" fill="#e8455d"/>
    <path d="M3 37 Q3 32 8 26 Q14 15 27 14 Q41 14 49 32 Q50 34 48 36 Q41 52 26 53 Q12 53 5 43 Q3 40 3 37Z" fill="#f4657a"/>
    <path d="M3 37 Q10 44 24 43 Q38 42 49 33 Q50 34 48 36 Q41 52 26 53 Q12 53 5 43 Q3 40 3 37Z" fill="#ffd3d6"/>
    <path d="M20 19 Q26 31 20 46" stroke="#d6304a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M25 35 Q35 31 38 37 Q35 43 25 40Z" fill="#e8455d"/>
    ${[[28, 20], [35, 21], [41, 26], [30, 26], [37, 28], [43, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#7cc4f5"/>`).join("")}
    <circle cx="12.6" cy="30" r="4" fill="#fff"/>${eye(12.2, 30, 2.7)}
    <path d="M3.6 38.4 Q7 40 9.6 38.4" stroke="#8c2f39" stroke-width="1.7" fill="none" stroke-linecap="round"/>`),
  // サケ：ほそ長い ぎんいろの からだに、もも色の もよう
  "fish-sake": svg(`<g transform="rotate(-6 32 32)">
    <path d="M52 32 L62 21 Q63 20 63 23 Q60 32 63 42 Q63 45 61 44Z" fill="#5f7688"/>
    <path d="M27 23 L33 13 Q35 12 36 14 L40 24Z M47 27 L52 21 L53 30Z M36 41 L42 49 Q44 50 44 47 L46 38Z M24 43 L29 50 Q31 50 31 48 L32 42Z" fill="#5f7688"/>
    <path d="M1 33 Q1 31 5 29 Q20 20 36 22 Q47 24 55 31 Q56 32 55 33 Q46 41 34 43 Q20 44 8 40 Q4 39 3 37 L7 35Z" fill="#9db0bf"/>
    <path d="M5 29 Q20 20 36 22 Q47 24 55 31 Q40 27 26 28 Q14 28 5 29Z" fill="#647c8e"/>
    <path d="M7 35 Q28 39 55 33 Q46 41 34 43 Q20 44 8 40 Q4 39 3 37Z" fill="#f3f6f8"/>
    <path d="M21 30 Q19 34 22 38 M28 29 Q26 33 29 38 M35 29.4 Q33 33 36 37.6 M42 30 Q40 33 43 36" stroke="#f0806c" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M15 26 Q18 32 15 39" stroke="#647c8e" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${[[22, 25], [28, 24.4], [34, 25], [40, 26.4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#3f5666"/>`).join("")}
    <circle cx="9.6" cy="31.4" r="2.8" fill="#fff"/>${eye(9.4, 31.4, 2)}
    <path d="M1.6 33 L8 35.4" stroke="#3f5666" stroke-width="1.5" stroke-linecap="round"/></g>`),
  // マグロ：こい 青の ふとい からだ、三日月の しっぽ、黄色い ひれ
  "fish-maguro": svg(`
    <path d="M50 32 Q56 24 59 9 Q60 7 62 9 Q62 22 57 32 Q62 43 62 55 Q60 57 59 55 Q56 40 50 32Z" fill="#14315c"/>
    <path d="M20 19 L24 9 Q26 8 27 10 L31 18Z" fill="#14315c"/>
    <path d="M33 19 Q35 11 40 8 Q42 8 41 10 Q39 15 40 21Z M33 46 Q35 54 40 57 Q42 57 41 55 Q39 50 40 44Z" fill="#fcc419"/>
    <path d="M43 22.4 L46 19 L46.6 25Z M48 25.6 L51 22.6 L51.4 28.6Z M43 42.6 L46 46 L46.6 40Z M48 39.4 L51 42.4 L51.4 36.4Z" fill="#fcc419"/>
    <path d="M1 34 Q8 17 27 16 Q42 16 55 31 Q56 32 55 33 Q42 48 27 49 Q8 49 1 34Z" fill="#20549a"/>
    <path d="M1 34 Q8 17 27 16 Q42 16 55 31 Q42 25 26 25 Q10 26 1 34Z" fill="#14396e"/>
    <path d="M1 34 Q14 39 28 38 Q44 37 55 33 Q42 48 27 49 Q8 49 1 34Z" fill="#e6edf3"/>
    <path d="M17 24 Q22 33 17 43" stroke="#14315c" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M20 33 Q32 31 41 38 Q30 40 20 37Z" fill="#14315c"/>
    <circle cx="10.4" cy="31" r="3.8" fill="#fff"/>${eye(10, 31, 2.7)}
    <path d="M2 35.6 Q6 38 9 37" stroke="#14315c" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  // サメ：大きな せびれと、ギザギザの は
  shark: svg(`
    <path d="M51 31 Q57 22 60 9 Q61 7 62 9 Q63 20 59 31 Q61 38 62 45 Q61 47 60 46 Q57 39 51 35Z" fill="#5c7a94"/>
    <path d="M27 20 Q31 9 38 4 Q40 3 40 6 Q39 14 44 23Z" fill="#5c7a94"/>
    <path d="M1 28 Q14 16 32 17 Q48 19 57 31 Q58 33 56 34 Q46 44 30 46 Q17 47 10 42 L8 36 Q3 32 1 28Z" fill="#7d9bb5"/>
    <path d="M8 36 Q26 38 57 32 Q46 44 30 46 Q17 47 10 42Z" fill="#f1f5f8"/>
    <path d="M28 41 Q31 51 41 58 Q43 58 42 55 Q39 47 40 40Z" fill="#5c7a94"/>
    <path d="M6.6 34 Q15 37 25 33.4 Q23 42 13 42.4 Q10 40 6.6 34Z" fill="#8c2f39"/>
    <path d="M7.6 34.3 L9.8 38 L12.4 35.4 L14.6 39 L17.2 35.4 L19.4 38.4 L22 34.4 Q15 37 7.6 34.3Z" fill="#fff"/><path d="M12.6 42.2 L14.4 39.8 L16.4 41.8 L18.4 39.2 L20 40.6 Q17 42.6 12.6 42.2Z" fill="#fff"/>
    ${eye(15, 27, 2.6)}<path d="M29 26 Q27 30 29 34 M33 26 Q31 30 33 34 M37 26.6 Q35.4 30 37 33.6" stroke="#4d687f" stroke-width="1.9" fill="none" stroke-linecap="round"/>`),
  // マツ：まがった みき、とがった 葉の かたまり、まつぼっくり
  pine: svg(`
    <path d="M10 61 Q32 53 54 61Z" fill="#8fd694"/>
    <path d="M24 60 Q34 52 30 42 Q25 32 33 22 L39 25 Q34 33 38 41 Q42 52 41 60Z" fill="#8d5524"/><path d="M34 60 Q38 50 34 41 Q31 33 36 24 L39 25 Q34 33 38 41 Q42 52 41 60Z" fill="#6f4019"/>
    <path d="M31 44 Q24 43 18 37 M37 40 Q44 40 49 35" stroke="#8d5524" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[[34, 24, 1.1], [16, 38, 0.86], [50, 36, 0.78]].map(([x, y, n]) => `<g transform="translate(${x} ${y}) scale(${n})">
      <path d="M-18 1 Q-20 -5 -14 -7 Q-13 -14 -5 -14 Q0 -20 7 -15 Q15 -15 15 -8 Q21 -5 18 1 Q9 4 0 2 Q-9 4 -18 1Z" fill="#1f6b3a"/>
      <path d="M-15 -2 Q-16 -6 -11 -8 Q-10 -13 -4 -12.4 Q0 -17 6 -13.4 Q12 -13 12 -8 Q17 -6 15 -2 Q8 0 0 -1.4 Q-8 0 -15 -2Z" fill="#2f9e55"/>
      <path d="M-9 -3 l-3 -4 M-9 -3 v-5 M-9 -3 l3 -4 M0 -5 l-3 -4 M0 -5 v-5 M0 -5 l3 -4 M9 -3 l-3 -4 M9 -3 v-5 M9 -3 l3 -4" stroke="#8ce99a" stroke-width="1.5" stroke-linecap="round"/></g>`).join("")}
    ${[[11, 39.4], [55, 37]].map(([x, y]) => `<path d="M${x} ${y - 1} q4 3 0 8 q-4 -5 0 -8Z" fill="#a4662f"/><path d="M${x - 1.8} ${y + 2} h3.6 M${x - 1.4} ${y + 4.4} h2.8" stroke="#6f4019" stroke-width=".9"/>`).join("")}`),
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
  // きり：山と 木が 白く かすむ
  fog: svg(`
    <rect x="1" y="3" width="62" height="58" rx="11" fill="#dbe5ed"/>
    <path d="M1 44 L18 18 L30 34 L42 14 L63 42 V50 H1Z" fill="#b4c5d2"/>
    ${[[13, 50, 1], [31, 54, 1.25], [51, 51, 1.05]].map(([x, y, n]) => `<g transform="translate(${x} ${y}) scale(${n})"><path d="M-1.6 0 H1.6 V-6 H-1.6Z" fill="#6b5a4a"/><path d="M0 -30 L6 -19 H3.4 L8.4 -11 H5 L10 -3 H-10 L-5 -11 H-8.4 L-3.4 -19 H-6Z" fill="#5f8a78"/></g>`).join("")}
    <g fill="#fff"><path d="M1 28 Q9 24 16 28 Q26 32 36 28 Q42 26 46 29 Q48 32 44 33 Q34 34 26 34 Q12 35 1 33Z" opacity=".88"/><path d="M63 36 Q54 33 46 37 Q36 41 24 38 Q17 36 13 39 Q11 42 16 43 Q30 45 42 44 Q54 44 63 43Z" opacity=".9"/><path d="M1 46 Q12 43 22 47 Q36 51 48 47 Q56 45 63 48 V50 Q63 61 52 61 H12 Q1 61 1 50Z" opacity=".94"/><path d="M40 20 Q48 17 56 20 Q59 22 56 24 Q48 25 41 24 Q37 22 40 20Z M7 14 Q13 11 20 14 Q22 16 19 17.6 Q13 18 8 17.6 Q5 16 7 14Z" opacity=".8"/></g>
    <path d="M10 53 Q20 51 30 54 M38 56 Q46 53 55 55" stroke="#c5d3de" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  // いけ：石に かこまれた 小さな 水と はすの はっぱ、花
  pond: svg(`
    <ellipse cx="32" cy="38" rx="30" ry="20" fill="#8fd694"/>
    <ellipse cx="32" cy="38" rx="24" ry="14.5" fill="#339af0"/><ellipse cx="32" cy="37" rx="24" ry="13.6" fill="#74c0fc"/>
    ${[[9, 32], [14, 47], [26, 53], [40, 53], [52, 46], [56, 34], [48, 25], [33, 22], [18, 25]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${i % 2 ? 5 : 6}" ry="4" fill="#adb5bd"/><ellipse cx="${x - 0.8}" cy="${y - 1}" rx="${i % 2 ? 3.4 : 4.2}" ry="2.2" fill="#ced4da"/>`).join("")}
    <path d="M22 40 m-7 0 a7 4 0 1 0 14 0 a7 4 0 1 0 -14 0 M22 40 L30 37" fill="#40a35a" stroke="#74c0fc" stroke-width="1.6"/>
    <ellipse cx="42" cy="34" rx="6" ry="3.4" fill="#51b96b"/>
    <path d="M42 33 Q36 31 37 25 Q40 26 42 30 Q40 24 42 20 Q45 24 42.6 30 Q45 26 48 25 Q48 31 42 33Z" fill="#ff8fab"/>
    <path d="M30 45 Q36 43 40 46" stroke="#d0ebff" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  // でんしゃ：青い おびの 電車（右むき。うしろにも つながって いる）
  densha: svg(`
    <path d="M0 9 H64" stroke="#868e96" stroke-width="1.4"/><path d="M33 17 L39 12 L35 9 M41 17 L37 13" stroke="#495057" stroke-width="1.8" fill="none" stroke-linejoin="round"/><path d="M30 9 H42" stroke="#495057" stroke-width="2" stroke-linecap="round"/>
    <path d="M0 19 H17 V48 H0Z" fill="#f1f3f5"/><path d="M0 16.6 H15 Q17 17 17 20 H0Z" fill="#adb5bd"/><path d="M0 36 H17 V41 H0Z" fill="#1c7ed6"/><path d="M0 43.4 H17 V48 H0Z" fill="#ced4da"/><rect x="3" y="23" width="10" height="9" rx="1.6" fill="#495c75"/><path d="M4.4 30 L9 24.4 H11.6 L6.6 30.6Z" fill="#a5d8ff"/>
    <path d="M17 24 H21 V46 H17Z" fill="#495057"/>
    <path d="M21 20 Q21 17 24 17 H52 Q58 17 60 25 L63 38 V45 Q63 48 60 48 H21Z" fill="#fff"/><path d="M21 20 Q21 16.4 24 16.4 H52 Q56 16.4 58 20.4 H21Z" fill="#adb5bd"/>
    <path d="M21 36 H62.6 L63 38 V41 H21Z" fill="#1c7ed6"/><path d="M21 43.4 H63 V45 Q63 48 60 48 H21Z" fill="#ced4da"/>
    <path d="M52.6 22.4 H57 Q58.6 23 59.4 27 L60.6 32.6 H52.6Z" fill="#2b3a4d"/><path d="M54 31 L57 24 L58 25.6 L56 31Z" fill="#a5d8ff"/>
    <rect x="24" y="23" width="8" height="9" rx="1.6" fill="#495c75"/><path d="M25.2 30 L29 24.4 H31 L27 30.6Z" fill="#a5d8ff"/>
    <rect x="35" y="22" width="13.6" height="24" rx="1.4" fill="#dee2e6" stroke="#adb5bd" stroke-width="1"/><path d="M41.8 22 V46" stroke="#868e96" stroke-width="1.2"/><rect x="36.8" y="24.4" width="3.6" height="9" rx="1" fill="#495c75"/><rect x="43.2" y="24.4" width="3.6" height="9" rx="1" fill="#495c75"/>
    <circle cx="59.6" cy="38.6" r="1.9" fill="#ffe066"/>
    <path d="M22 48 H61 V50.4 H22Z M0 48 H16 V50.4 H0Z" fill="#495057"/>${[4, 12, 28, 36, 48, 56].map((x) => `<circle cx="${x}" cy="52" r="3.6" fill="#343a40"/><circle cx="${x}" cy="52" r="1.4" fill="#adb5bd"/>`).join("")}
    <path d="M0 56.6 H64" stroke="#868e96" stroke-width="2.2"/><path d="M4 59.6 H9 M16 59.6 H21 M28 59.6 H33 M40 59.6 H45 M52 59.6 H57" stroke="#a47148" stroke-width="3" stroke-linecap="round"/>`),
  // だいこん：白くて 長い 根、みどりの 葉
  daikon: svg(`<g transform="translate(5 8) scale(.84) rotate(38 32 32)">
    <path d="M31 17 Q20 14 15 3 Q15 0 18 1 Q28 5 32 15Z M33 17 Q44 14 49 3 Q49 0 46 1 Q36 5 32 15Z" fill="#40a35a"/><path d="M29.6 17 Q25 6 30 -3 Q32 -6 34 -3 Q39 6 34.4 17Z" fill="#69c36f"/><path d="M32 15 V1 M30 14 Q23 11 19 5 M34 14 Q41 11 45 5" stroke="#c3f0ca" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M21 22 Q21 15 32 15 Q43 15 43 22 Q44 42 37 54 Q34 62 31 66 Q30 60 27 54 Q20 42 21 22Z" fill="#fff" stroke="#d5dbe0" stroke-width="1.5"/>
    <path d="M21.4 26 Q21 15 32 15 Q43 15 42.6 26 Q32 30 21.4 26Z" fill="#cfeeb0"/><path d="M37 28 Q38 42 33 54 Q31 60 31 66 Q34 62 37 54 Q43 42 43 27Z" fill="#e9edf0"/>
    <path d="M24 33 H28 M25 41 H29 M33 37 H37 M31 47 H34.6" stroke="#c3cbd1" stroke-width="1.5" stroke-linecap="round"/></g>`),
  // かぼちゃ：みどりの かわ、ふかい みぞ
  kabocha: svg(`
    <ellipse cx="32" cy="57" rx="25" ry="3.6" fill="#000" opacity=".08"/>
    <path d="M32 18 Q46 12 55 20 Q63 28 60 41 Q56 56 44 57 Q32 60 20 57 Q8 56 4 41 Q1 28 9 20 Q18 12 32 18Z" fill="#2b6b3f"/>
    <path d="M32 18 Q22 14 14 20 Q7 28 10 42 Q13 54 20 57 Q12 40 18 26 Q23 18 32 18Z M32 18 Q42 14 50 20 Q57 28 54 42 Q51 54 44 57 Q52 40 46 26 Q41 18 32 18Z" fill="#3f8a55"/>
    <path d="M32 18 Q24 20 23 36 Q23 52 32 58.6 Q41 52 41 36 Q40 20 32 18Z" fill="#4c9b62"/>
    <path d="M15 28 l1.6 3 M12.6 38 l1 3 M29 27 l0 3 M35 34 l0 3 M29.6 43 l0.4 3 M49 27 l-1.6 3 M51.4 38 l-1 3 M35 50 l-0.6 2.6 M7 32 l0.4 3 M57 32 l-0.4 3" stroke="#a9d8a0" stroke-width="2" stroke-linecap="round"/>
    <path d="M26 20 Q28 15 27 8 Q31 5 36 7 Q35 14 38 20 Q32 23 26 20Z" fill="#c9a36a"/><path d="M33 21.4 Q35 14 34 6.4 L36 7 Q35 14 38 20 Q36 21.4 33 21.4Z" fill="#a67f48"/><ellipse cx="31.6" cy="7.4" rx="4.6" ry="1.9" fill="#e6cb9b"/>`),
  // どんぐり：うろこもようの ぼうし
  donguri: svg(`
    <path d="M13 28 Q14 48 26 55 Q30 57 32 61 Q34 57 38 55 Q50 48 51 28Z" fill="#c98a45"/><path d="M41 28 Q42 47 32 61 Q34 57 38 55 Q50 48 51 28Z" fill="#a66a2c"/>
    <path d="M20 34 Q20 42 25 48" stroke="#efc58c" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M32 11 Q31 5 34 2" stroke="#6b4423" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M7 27 Q8 10 32 9 Q56 10 57 27 Q57 32 52 32 H12 Q7 32 7 27Z" fill="#8a5a34"/><path d="M44 11.4 Q56 15 57 27 Q57 32 52 32 H38 Q48 24 44 11.4Z" fill="#6f4526"/>
    <path d="M10 25 Q14 21 18 25 Q22 29 26 25 Q30 21 34 25 Q38 29 42 25 Q46 21 50 25 Q52 27 54 25 M15 17 Q19 14 23 17 Q27 20 31 17 Q35 14 39 17 Q43 20 48 17" stroke="#b98556" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  // ザリガニ：赤い からだ、大きな はさみ（上から 見た ところ）
  zarigani: svg(`
    <path d="M27 14 Q20 6 8 4 M37 14 Q44 6 56 4" stroke="#c92a2a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M22 30 L12 27 L6 31 M22 34 L11 35 L6 40 M23 38 L13 42 L10 48 M42 30 L52 27 L58 31 M42 34 L53 35 L58 40 M41 38 L51 42 L54 48" stroke="#c92a2a" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M25 25 Q18 26 15 21 M39 25 Q46 26 49 21" stroke="#e03131" stroke-width="4.6" fill="none" stroke-linecap="round"/>
    <path d="M16 23 Q5 24 4 14 Q4 8 9 7 Q9 12 12 14 Q12 8 17 7 Q22 12 20 18 Q19 22 16 23Z M48 23 Q59 24 60 14 Q60 8 55 7 Q55 12 52 14 Q52 8 47 7 Q42 12 44 18 Q45 22 48 23Z" fill="#f03e3e" stroke="#c92a2a" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M32 55 L20 57 Q18 62 23 62 L32 60 L41 62 Q46 62 44 57Z M32 54 Q24 58 29 63 H35 Q40 58 32 54Z" fill="#c92a2a"/>
    ${[52, 48, 44, 40].map((y, i) => `<ellipse cx="32" cy="${y}" rx="${6.4 + i * 0.9}" ry="4.2" fill="${i % 2 ? "#f03e3e" : "#e03131"}" stroke="#c92a2a" stroke-width="1"/>`).join("")}
    <path d="M32 11 Q36 14 39 19 Q43 27 41.6 36 Q37 41 32 41 Q27 41 22.4 36 Q21 27 25 19 Q28 14 32 11Z" fill="#f03e3e"/><path d="M32 11 Q36 14 39 19 Q43 27 41.6 36 Q37 41 32 41 Q38 32 36 22Z" fill="#d6302f"/>
    <path d="M25 31 Q32 27 39 31" stroke="#b02525" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M27 20 Q26 23 27 26" stroke="#ff9d97" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <circle cx="26" cy="16" r="3" fill="#fff"/><circle cx="38" cy="16" r="3" fill="#fff"/>${eye(26, 15.8, 2)}${eye(38, 15.8, 2)}`),
  // すべりだい：はしごと やねの ついた 黄色い すべり台
  slide: svg(`
    <ellipse cx="33" cy="60" rx="29" ry="3" fill="#8fd694"/>
    <path d="M9 60 L13 22 M20 60 L22 22" stroke="#1c7ed6" stroke-width="3.6" stroke-linecap="round"/><path d="M11 53 H20 M11.6 45.6 H20.6 M12.4 38 H21 M13 30.6 H21.4" stroke="#74c0fc" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 60 V26" stroke="#1c7ed6" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M28 21 Q40 25 45 39 Q49 51 59 51 Q62 51 62 54 Q62 57.6 59 57.6 Q46 58 40 44 Q36 31 26 29Z" fill="#ffd43b"/><path d="M28 21 Q40 25 45 39 Q49 51 59 51 Q62 51 62 53 Q47 55 42 41 Q38 28 27 25Z" fill="#fff0a8"/>
    <path d="M26 29 Q36 31 40 44 Q46 58 59 57.6" stroke="#f59f00" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M10 22 H31 V28 H10Z" fill="#f59f00"/>
    <path d="M12 22 V13 M29.6 22 V13" stroke="#e8364f" stroke-width="3.4" stroke-linecap="round"/><path d="M6.6 14 Q8 3 21 3 Q34 3 35.4 14Z" fill="#f4657a"/><path d="M21 3 Q34 3 35.4 14 H26 Q26 6 21 3Z" fill="#d6304a"/><path d="M21 3 Q15 7 15.6 14 H26 Q26 6 21 3Z" fill="#fff"/>`),
};
