// なぞなぞ の こたえ・せんたくし で つかう アイコン（オリジナル）。viewBox 0 0 64 64、ふちどり なしの ひらたい いろ。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

export const RIDDLE_ICONS = {
  // イカ：さんかくの みみ と ながい からだ、したに あし
  squid: svg(`<g transform="translate(32 0) scale(1.35 1) translate(-32 0)">
    <path d="M32 3 L46 16 L42 18 Q44 30 42 40 L22 40 Q20 30 22 18 L18 16 Z" fill="#f6e7d8"/>
    <path d="M32 3 L46 16 L42 18 Q44 30 42 40 L34 40 Q38 22 32 3Z" fill="#e6cdb4"/>
    <g fill="none" stroke="#e6cdb4" stroke-width="3.2" stroke-linecap="round">
      <path d="M24 40 Q20 50 16 56"/><path d="M28 40 Q26 52 24 60"/><path d="M32 40 V58"/>
      <path d="M36 40 Q38 52 40 60"/><path d="M40 40 Q44 50 48 56"/></g>
    <g fill="none" stroke="#f6e7d8" stroke-width="2.4" stroke-linecap="round">
      <path d="M26 40 Q22 54 12 60"/><path d="M38 40 Q42 54 52 60"/></g>
    <circle cx="27" cy="34" r="3" fill="#fff"/><circle cx="37" cy="34" r="3" fill="#fff"/>
    <circle cx="27.6" cy="34.6" r="1.7" fill="#333"/><circle cx="37.6" cy="34.6" r="1.7" fill="#333"/>
    <circle cx="29" cy="22" r="1.6" fill="#d9a77f"/><circle cx="35" cy="26" r="1.4" fill="#d9a77f"/></g>`),

  // トマト：まるい あかい み と みどりの へた
  tomato: svg(`
    <ellipse cx="32" cy="37" rx="25" ry="22" fill="#e53935"/>
    <path d="M57 37 Q57 59 32 59 Q50 52 52 30 Z" fill="#c62828"/>
    <ellipse cx="21" cy="29" rx="5" ry="3" fill="#ff8a80" transform="rotate(-30 21 29)"/>
    <path d="M32 17 L24 12 L28 19 L18 20 L27 22 L24 28 L32 23 L40 28 L37 22 L46 20 L36 19 L40 12 Z" fill="#43a047"/>
    <path d="M32 18 Q31 10 35 6" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round"/>`),

  // ナス：むらさきの ながい み と みどりの へた
  eggplant: svg(`
    <path d="M40 14 Q54 20 52 36 Q50 56 30 59 Q10 61 9 48 Q9 38 22 34 Q30 31 32 22 Q34 14 40 14Z" fill="#6a3d9a"/>
    <path d="M52 36 Q50 56 30 59 Q10 61 9 48 Q22 56 38 48 Q50 40 52 36Z" fill="#4e2a77"/>
    <path d="M20 42 Q24 38 28 38" stroke="#9c6ad0" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M30 22 Q36 10 46 12 Q52 14 52 22 Q46 18 42 22 Q38 18 30 22Z" fill="#43a047"/>
    <path d="M44 13 Q46 6 52 4" stroke="#2e7d32" stroke-width="3.2" fill="none" stroke-linecap="round"/>`),

  // アリ：くろい まるが 3つ と ほそい あし・しょっかく
  ant: svg(`
    <g stroke="#3b2f2f" stroke-width="2.4" fill="none" stroke-linecap="round">
      <path d="M30 34 L22 24 L16 26"/><path d="M32 36 L28 46 L22 52"/><path d="M34 35 L40 46 L46 50"/>
      <path d="M31 34 L24 40 L14 40"/><path d="M33 34 L38 26 L44 22"/><path d="M35 35 L44 38 L52 36"/>
      <path d="M14 22 Q8 14 4 14"/><path d="M16 20 Q14 10 18 6"/></g>
    <ellipse cx="46" cy="40" rx="13" ry="10" fill="#4a3b3b"/>
    <ellipse cx="32" cy="34" rx="6" ry="5" fill="#4a3b3b"/>
    <circle cx="18" cy="27" r="8" fill="#4a3b3b"/>
    <ellipse cx="42" cy="36" rx="5" ry="2.5" fill="#7a6767"/>
    <circle cx="15" cy="25" r="2.2" fill="#fff"/><circle cx="14.6" cy="25.4" r="1.2" fill="#222"/>`),

  // おはし：ななめに ならんだ 2ほんの はし と はしおき
  chopsticks: svg(`
    <path d="M10 50 L54 8" stroke="#c0843d" stroke-width="5" stroke-linecap="round"/>
    <path d="M14 56 L58 16" stroke="#a86b2a" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 18 L54 8 M48 26 L58 16" stroke="#e53935" stroke-width="5.4" stroke-linecap="round"/>
    <ellipse cx="17" cy="55" rx="10" ry="4.5" fill="#90caf9"/>
    <ellipse cx="17" cy="53.5" rx="8" ry="2.6" fill="#bbdefb"/>`),

  // えんぴつ：きいろい じく・けずった き・くろい しん
  pencil: svg(`
    <g transform="rotate(-45 32 32)">
      <rect x="10" y="25" width="34" height="14" fill="#ffca28"/>
      <rect x="10" y="32" width="34" height="7" fill="#f9a825"/>
      <rect x="4" y="25" width="7" height="14" rx="2" fill="#f48fb1"/>
      <rect x="10" y="25" width="3" height="14" fill="#b0bec5"/>
      <path d="M44 25 L58 32 L44 39 Z" fill="#f5d6a8"/>
      <path d="M53 29.4 L58 32 L53 34.6 Z" fill="#333"/></g>`),

  // ちょきんばこ：ピンクの ブタの 形、せなかに お金を 入れる すきま と 金の コイン
  "piggy-bank": svg(`
    <ellipse cx="32" cy="38" rx="23" ry="17" fill="#f8a5c2"/>
    <path d="M55 38 Q55 55 32 55 Q46 50 50 34 Z" fill="#ef86ab"/>
    <rect x="16" y="50" width="7" height="9" rx="2" fill="#ef86ab"/><rect x="40" y="50" width="7" height="9" rx="2" fill="#ef86ab"/>
    <path d="M16 26 L13 15 L24 22 Z" fill="#ef86ab"/>
    <ellipse cx="9" cy="40" rx="5.5" ry="6.5" fill="#f48fb1"/>
    <circle cx="7.5" cy="38.5" r="1.3" fill="#c2185b"/><circle cx="7.5" cy="42" r="1.3" fill="#c2185b"/>
    <circle cx="19" cy="33" r="2.2" fill="#333"/>
    <path d="M56 36 Q62 34 59 30 Q57 28 60 26" fill="none" stroke="#ef86ab" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="28" y="20" width="14" height="3.6" rx="1.8" fill="#8e3b5c"/>
    <circle cx="35" cy="12" r="7" fill="#fcc419"/><circle cx="35" cy="12" r="4.4" fill="none" stroke="#e67700" stroke-width="1.6"/>`),
};
