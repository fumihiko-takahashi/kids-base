// くらしの もの の アイコン（クイズ・なぞなぞ で つかう）。
// 画風は ほかと おなじ「ふちどり なしの 平らな 色＋少しの 影、viewBox 0 0 64 64、id・グラデーション なし」。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

export const DAILY_ICONS = {
  // たまご：しろい ニワトリの たまご
  egg: svg(`
    <ellipse cx="32" cy="58" rx="15" ry="3" fill="#000" opacity=".08"/>
    <path d="M32 5 C47 5 52 30 52 38 C52 50 43 57 32 57 C21 57 12 50 12 38 C12 30 17 5 32 5Z" fill="#fbf3e4"/>
    <path d="M44 14 C50 22 52 33 52 38 C52 50 43 57 32 57 C42 52 47 44 46 32 C45 24 44 18 44 14Z" fill="#ead9bb"/>
    <ellipse cx="24" cy="22" rx="4" ry="7" fill="#fff" opacity=".8" transform="rotate(18 24 22)"/>`),

  // ぎゅうにゅう：パック（やねの かたち）
  milk: svg(`
    <ellipse cx="32" cy="60" rx="17" ry="3" fill="#000" opacity=".08"/>
    <path d="M18 22 L26 10 L46 10 L46 59 L18 59Z" fill="#f4f8fc"/>
    <path d="M38 10 L46 10 L46 59 L38 59Z" fill="#dbe5ef"/>
    <path d="M26 10 L46 10 L38 22 L18 22Z" fill="#e3ecf5"/>
    <rect x="26" y="5" width="12" height="5" rx="1" fill="#cfdbe8"/>
    <rect x="18" y="30" width="20" height="18" fill="#3c79d6"/>
    <rect x="38" y="30" width="8" height="18" fill="#2f63b5"/>
    <path d="M28 32 Q35 41 35 43 A7 7 0 0 1 21 43 Q21 41 28 32Z" fill="#fff"/>`),

  // はブラシ：ななめの はブラシ
  toothbrush: svg(`
    <g transform="rotate(-40 32 32)">
      <rect x="6" y="29" width="40" height="7" rx="3.5" fill="#4dabf7"/>
      <rect x="6" y="33" width="40" height="3" rx="1.5" fill="#339af0"/>
      <rect x="44" y="28" width="15" height="8" rx="2" fill="#4dabf7"/>
      <path d="M45 28 L45 18 M48 28 L48 18 M51 28 L51 18 M54 28 L54 18 M57 28 L57 18" stroke="#f1f3f5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M45 22 L45 18 M48 22 L48 18 M51 22 L51 18 M54 22 L54 18 M57 22 L57 18" stroke="#74c0fc" stroke-width="2.4" stroke-linecap="round"/>
    </g>`),

  // はさみ：あかい もちての はさみ
  scissors: svg(`
    <path d="M30 34 L54 6" stroke="#adb5bd" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 34 L10 6" stroke="#ced4da" stroke-width="5" stroke-linecap="round"/>
    <circle cx="32" cy="31" r="2.6" fill="#5b6573"/>
    <circle cx="22" cy="47" r="10" fill="#e53935"/><circle cx="22" cy="47" r="5" fill="#fff"/>
    <circle cx="42" cy="47" r="10" fill="#c62828"/><circle cx="42" cy="47" r="5" fill="#fff"/>
    <path d="M27 39 L30 34 M37 39 L34 34" stroke="#c62828" stroke-width="5" stroke-linecap="round"/>`),

  // くつ：あおい うんどうぐつ（よこから）
  shoe: svg(`
    <ellipse cx="32" cy="55" rx="27" ry="3" fill="#000" opacity=".08"/>
    <path d="M6 50 L6 30 Q6 24 12 24 L24 24 Q28 34 38 36 L52 39 Q60 41 60 48 L60 50Z" fill="#3c79d6"/>
    <path d="M24 24 Q28 34 38 36 L40 40 Q28 38 22 28Z" fill="#2f63b5"/>
    <path d="M27 30 L33 27 M30 34 L36 31 M34 37 L39 34" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="4" y="48" width="57" height="6" rx="3" fill="#f1f3f5"/>
    <rect x="4" y="51" width="57" height="3" rx="1.5" fill="#ced4da"/>`),

  // スプーン
  spoon: svg(`
    <g transform="rotate(35 32 32)">
      <ellipse cx="32" cy="16" rx="9" ry="12" fill="#ced4da"/>
      <ellipse cx="30" cy="14" rx="5" ry="8" fill="#e9ecef"/>
      <rect x="29.5" y="26" width="5" height="34" rx="2.5" fill="#adb5bd"/>
    </g>`),

  // えんぴつ：ななめの きいろい えんぴつ
  pencil: svg(`
    <g transform="rotate(-45 32 32)">
      <rect x="10" y="26" width="34" height="12" fill="#f6c443"/>
      <rect x="10" y="32" width="34" height="6" fill="#e0a92a"/>
      <rect x="4" y="26" width="7" height="12" rx="2" fill="#f48fb1"/>
      <rect x="10" y="26" width="3" height="12" fill="#adb5bd"/>
      <path d="M44 26 L58 32 L44 38Z" fill="#f3d9b1"/>
      <path d="M53 29.8 L58 32 L53 34.2Z" fill="#333c48"/>
    </g>`),

  // こおり：しかくい こおり
  ice: svg(`
    <ellipse cx="32" cy="57" rx="22" ry="3" fill="#000" opacity=".06"/>
    <path d="M10 22 L32 12 L54 22 L54 46 L32 56 L10 46Z" fill="#a5d8ff"/>
    <path d="M10 22 L32 12 L54 22 L32 32Z" fill="#d0ebff"/>
    <path d="M32 32 L54 22 L54 46 L32 56Z" fill="#74c0fc"/>
    <path d="M16 26 L16 38" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M24 18 L34 15" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`),

  // いし：はいいろの まるい いし
  rock: svg(`
    <ellipse cx="32" cy="54" rx="26" ry="4" fill="#000" opacity=".08"/>
    <path d="M8 50 Q4 36 14 28 Q20 16 34 17 Q50 16 56 30 Q62 44 54 51 Q32 56 8 50Z" fill="#9aa3ad"/>
    <path d="M40 18 Q50 18 56 30 Q62 44 54 51 Q44 54 34 54 Q50 44 40 18Z" fill="#7d8792"/>
    <ellipse cx="22" cy="30" rx="6" ry="3" fill="#c3cad1" transform="rotate(-20 22 30)"/>`),

  // フライパン：くろい フライパン（よこから）
  frypan: svg(`
    <ellipse cx="24" cy="50" rx="21" ry="3" fill="#000" opacity=".08"/>
    <rect x="40" y="30" width="22" height="6" rx="3" fill="#8d5a2b"/>
    <rect x="40" y="33" width="22" height="3" rx="1.5" fill="#6e4b26"/>
    <path d="M4 30 L44 30 Q42 46 24 46 Q6 46 4 30Z" fill="#3a3f47"/>
    <ellipse cx="24" cy="30" rx="20" ry="5" fill="#5b6573"/>
    <ellipse cx="24" cy="30" rx="16" ry="3.4" fill="#454c56"/>`),

  // れいぞうこ：しろい 2ドアの れいぞうこ
  fridge: svg(`
    <ellipse cx="32" cy="61" rx="18" ry="2.5" fill="#000" opacity=".08"/>
    <rect x="14" y="3" width="36" height="57" rx="5" fill="#eef3f8"/>
    <rect x="40" y="3" width="10" height="57" rx="4" fill="#d6e0ea"/>
    <rect x="14" y="23" width="36" height="2.4" fill="#c3cfdb"/>
    <rect x="18" y="10" width="3" height="9" rx="1.5" fill="#9fb3c8"/>
    <rect x="18" y="30" width="3" height="14" rx="1.5" fill="#9fb3c8"/>
    <path d="M30 10 L36 10 M33 7 L33 13 M31 8 L35 12 M35 8 L31 12" stroke="#74c0fc" stroke-width="1.6" stroke-linecap="round"/>`),

  // ゲームの アイコン：クイズ（「？」の ふきだし）
  "game-quiz": svg(`
    <path d="M10 8 L54 8 Q60 8 60 14 L60 42 Q60 48 54 48 L30 48 L18 59 L20 48 L10 48 Q4 48 4 42 L4 14 Q4 8 10 8Z" fill="#f03e3e"/>
    <path d="M60 22 L60 42 Q60 48 54 48 L30 48 L18 59 L20 48 L14 48 Q44 44 60 22Z" fill="#c92a2a"/>
    <path d="M24 22 Q24 14 32 14 Q40 14 40 21 Q40 26 35 28 Q32 29.5 32 33 L32 35" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32" cy="42" r="3.4" fill="#fff"/>`),

  // ゲームの アイコン：なぞなぞ（ひらめきの でんきゅう）
  "game-riddle": svg(`
    <path d="M32 2 L32 7 M10 12 L14 16 M54 12 L50 16 M4 32 L9 32 M60 32 L55 32" stroke="#fcc419" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 11 Q48 11 48 27 Q48 35 41 41 Q39 43 39 47 L25 47 Q25 43 23 41 Q16 35 16 27 Q16 11 32 11Z" fill="#ffd43b"/>
    <path d="M40 13 Q48 18 48 27 Q48 35 41 41 Q39 43 39 47 L33 47 Q34 42 37 39 Q44 32 40 13Z" fill="#fab005"/>
    <ellipse cx="25" cy="23" rx="3.6" ry="6" fill="#fff" opacity=".7" transform="rotate(25 25 23)"/>
    <path d="M28 47 L28 37 Q28 33 32 33 Q36 33 36 37 L36 47" stroke="#e67700" stroke-width="2" fill="none"/>
    <rect x="24" y="47" width="16" height="5" rx="2" fill="#868e96"/>
    <rect x="25" y="52" width="14" height="5" rx="2" fill="#adb5bd"/>
    <path d="M28 57 L36 57 Q36 62 32 62 Q28 62 28 57Z" fill="#5b6573"/>`),
};
