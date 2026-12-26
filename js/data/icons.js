// えもじに ない もの・えもじだと まちがえやすい ものの オリジナル アイコン（SVG）。
// でーたの emoji に "svg:なまえ" と かくと、ここの アイコンが でる（js/core/icon.js）。
// てーすと：えもじに あわせて、ふちどり なしの ひらたい いろ ＋ すこしの かげ。viewBox は 0 0 64 64。

import { front as robotFront } from "./robot-art.js";

const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

export const ICONS = {
  // ことば：ふきだしと「あ」
  words: svg(`
    <path d="M8 10 H56 Q60 10 60 14 V42 Q60 46 56 46 H26 L14 56 L16 46 H8 Q4 46 4 42 V14 Q4 10 8 10 Z" fill="#1971c2"/>
    <path d="M22 21 H40 M31 16 V39 M38 26 Q20 26 21 35 Q22 41 30 38 Q40 34 41 27 Q47 31 43 37" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  // よく みよう：むしめがねと め
  look: svg(`<g transform="translate(5 2)">
    <path d="M30 40 L50 58" stroke="#5c3d1e" stroke-width="8" stroke-linecap="round"/>
    <circle cx="24" cy="26" r="18" fill="#e9fac8" stroke="#74b816" stroke-width="5"/>
    <path d="M12 26 Q24 15 36 26 Q24 37 12 26 Z" fill="#fff" stroke="#2b8a3e" stroke-width="2"/>
    <circle cx="24" cy="26" r="5.5" fill="#2b8a3e"/><circle cx="22" cy="24" r="1.8" fill="#fff"/></g>`),
  // リズム：たいこと ばち、おんぷ
  rhythm: svg(`
    <path d="M44 6 V22 M44 6 L56 10 V18" stroke="#f76707" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="41" cy="23" rx="4.5" ry="3.5" fill="#f76707"/><ellipse cx="53" cy="19" rx="4.5" ry="3.5" fill="#f76707"/>
    <path d="M8 18 L26 34 M34 14 L28 32" stroke="#8d5524" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="8" cy="18" r="3.5" fill="#f1c27d"/><circle cx="34" cy="14" r="3.5" fill="#f1c27d"/>
    <ellipse cx="30" cy="54" rx="24" ry="7" fill="#c2410c"/>
    <rect x="6" y="36" width="48" height="18" fill="#ea580c"/>
    <path d="M6 39 L16 52 L26 39 L36 52 L46 39 L54 49" stroke="#fde68a" stroke-width="3" fill="none" stroke-linejoin="round"/>
    <ellipse cx="30" cy="36" rx="24" ry="7" fill="#fff7ed" stroke="#9a3412" stroke-width="2.5"/>`),
  // おはなし：ひらいた えほん
  story: svg(`
    <path d="M32 16 Q20 8 5 11 V51 Q20 48 32 56 Z" fill="#f3d9fa" stroke="#9c36b5" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M32 16 Q44 8 59 11 V51 Q44 48 32 56 Z" fill="#fff" stroke="#9c36b5" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="18" cy="26" r="5" fill="#ffd43b"/><path d="M9 44 Q15 34 21 40 Q25 36 29 42 V48 Q20 46 9 47 Z" fill="#69db7c"/>
    <path d="M38 22 H53 M38 29 H53 M38 36 H50 M38 43 H52" stroke="#cc5de8" stroke-width="2.5" stroke-linecap="round"/>`),
  // きおく：ふせた カードと めくれた カード
  memory: svg(`
    <rect x="6" y="14" width="24" height="34" rx="5" fill="#d6336c" transform="rotate(-8 18 31)"/>
    <path d="M12 24 L24 24 M12 31 L24 31 M12 38 L24 38" stroke="#faa2c1" stroke-width="2.5" stroke-linecap="round" transform="rotate(-8 18 31)"/>
    <rect x="32" y="12" width="26" height="36" rx="5" fill="#fff" stroke="#d6336c" stroke-width="3" transform="rotate(8 45 30)"/>
    <path d="M45 21 L48.5 28.5 L56.5 29.3 L50.5 34.6 L52.3 42.5 L45 38.4 L37.7 42.5 L39.5 34.6 L33.5 29.3 L41.5 28.5 Z" fill="#facc15" transform="rotate(8 45 30)"/>`),
  // しんごうと ルール：あおが ついた しんごう
  signal: svg(`
    <rect x="28" y="40" width="8" height="22" rx="2" fill="#6b7280"/>
    <rect x="3" y="14" width="58" height="28" rx="14" fill="#1f2937"/>
    <circle cx="17" cy="28" r="8.5" fill="#22c55e"/>
    <circle cx="17" cy="28" r="12" fill="#22c55e" opacity=".25"/>
    <circle cx="32" cy="28" r="8" fill="#4b5563"/>
    <circle cx="47" cy="28" r="8" fill="#4b5563"/>`),
  // きまりを みつけよう：くりかえしの ならび と ？
  pattern: svg(`
    <rect x="3" y="14" width="58" height="36" rx="9" fill="#e6fcf5" stroke="#12b886" stroke-width="2.5"/>
    <circle cx="14" cy="32" r="7" fill="#ef4444"/>
    <path d="M26 39 L32 25 L38 39 Z" fill="#3b82f6"/>
    <circle cx="50" cy="32" r="7" fill="#ef4444"/>
    <rect x="42" y="2" width="20" height="16" rx="5" fill="#12b886"/>
    <path d="M49 7.5 Q49 5 52 5 Q55 5 55 7.5 Q55 9.5 52.5 10.5 L52.5 12" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <circle cx="52.5" cy="15" r="1.3" fill="#fff"/>`),
  // ロボット ゲームの しょうめんの ロボット（ゲームの なかと おなじ え）
  robot: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${robotFront()}</svg>`,
};
