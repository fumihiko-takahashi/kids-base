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
  // ---------- たてもの（せかい） ----------
  "cn-tower": svg(`
    <path d="M25 62 L30.5 40 L33.5 40 L39 62Z" fill="#9aa5b1"/>
    <path d="M30 41 L31 14 L33 14 L34 41Z" fill="#c9d1da"/>
    <path d="M32 14 L33 14 L34 41 L32 41Z" fill="#aab4bf"/>
    <ellipse cx="32" cy="25" rx="10" ry="4.5" fill="#dfe5ec"/>
    <rect x="22.5" y="23" width="19" height="4" rx="2" fill="#4a5a6c"/>
    <ellipse cx="32" cy="33" rx="3.5" ry="2" fill="#dfe5ec"/>
    <rect x="31.2" y="2" width="1.6" height="13" fill="#7c8794"/>
    <circle cx="32" cy="2.5" r="1.5" fill="#ff5a5a"/>`),
  "sky-tower": svg(`
    <path d="M28 62 L30 34 L34 34 L36 62Z" fill="#e9edf2"/>
    <path d="M32 34 L34 34 L36 62 L32 62Z" fill="#cdd5de"/>
    <path d="M21 30 Q32 22 43 30 L41 35 Q32 31 23 35Z" fill="#dfe5ec"/>
    <rect x="22" y="29" width="20" height="3" rx="1.5" fill="#3f6b8f"/>
    <rect x="29" y="18" width="6" height="12" rx="2" fill="#e9edf2"/>
    <rect x="31.3" y="2" width="1.4" height="17" fill="#9aa5b1"/>
    <circle cx="32" cy="2.5" r="1.4" fill="#ff5a5a"/>`),
  "eiffel": svg(`
    <path d="M14 62 Q24 46 28 26 L36 26 Q40 46 50 62 L42 62 Q36 50 32 50 Q28 50 22 62Z" fill="#a8714a"/>
    <path d="M32 50 Q36 50 42 62 L50 62 Q40 46 36 26 L32 26Z" fill="#8c5a38"/>
    <rect x="18" y="44" width="28" height="3.5" rx="1" fill="#6e4329"/>
    <path d="M28 26 L30 8 L34 8 L36 26Z" fill="#a8714a"/>
    <rect x="25" y="25" width="14" height="3" rx="1" fill="#6e4329"/>
    <rect x="31.2" y="1" width="1.6" height="8" fill="#6e4329"/>
    <path d="M24 40 L40 40 M26 34 L38 34 M29 16 L35 16" stroke="#6e4329" stroke-width="1.2"/>`),
  "christ-statue": svg(`
    <rect x="0" y="0" width="64" height="64" fill="#cfe9fb"/>
    <path d="M0 64 L0 56 Q14 44 26 46 L32 42 L38 46 Q50 44 64 56 L64 64Z" fill="#5fae5a"/>
    <rect x="27" y="40" width="10" height="6" fill="#bdb6a9"/>
    <path d="M26 41 L28 20 L36 20 L38 41Z" fill="#f1ece3"/>
    <path d="M32 20 L36 20 L38 41 L32 41Z" fill="#dcd5c8"/>
    <path d="M12 20 L52 20 L52 25 L36 25 L28 25 L12 25Z" fill="#f1ece3"/>
    <path d="M36 20 L52 20 L52 25 L36 25Z" fill="#dcd5c8"/>
    <circle cx="32" cy="14" r="5.5" fill="#f1ece3"/>
    <path d="M32 8.5 A5.5 5.5 0 0 1 37.5 14 L32 14Z" fill="#dcd5c8"/>`),
  "pyramid": svg(`
    <circle cx="51" cy="13" r="7" fill="#ffd34d"/>
    <rect x="0" y="54" width="64" height="10" fill="#f0d293"/>
    <path d="M4 56 L32 14 L32 56Z" fill="#e6b864"/>
    <path d="M32 14 L60 56 L32 56Z" fill="#c9954a"/>
    <path d="M10 47 L32 47 M15 39 L32 39 M20 31 L32 31 M25 23 L32 23" stroke="#c9954a" stroke-width="1.4"/>
    <path d="M32 47 L54 47 M32 39 L49 39 M32 31 L44 31 M32 23 L39 23" stroke="#ad7c38" stroke-width="1.4"/>`),
  "step-pyramid": svg(`
    <rect x="0" y="56" width="64" height="8" fill="#7fbf6a"/>
    <rect x="4" y="48" width="56" height="9" fill="#cfc3a6"/>
    <rect x="9" y="40" width="46" height="9" fill="#d9ceb2"/>
    <rect x="14" y="32" width="36" height="9" fill="#cfc3a6"/>
    <rect x="19" y="24" width="26" height="9" fill="#d9ceb2"/>
    <rect x="24" y="12" width="16" height="13" fill="#bfb194"/>
    <rect x="29" y="16" width="6" height="9" fill="#6b5a40"/>
    <path d="M27 57 L29 25 L35 25 L37 57Z" fill="#b2a384"/>
    <path d="M29 57 L30 25 M35 57 L34 25" stroke="#9a8b6c" stroke-width="1"/>`),
  "onion-domes": svg(`
    <rect x="8" y="44" width="48" height="18" fill="#c8553d"/>
    <rect x="8" y="44" width="48" height="4" fill="#e9d8b4"/>
    <rect x="27" y="22" width="10" height="24" fill="#e9d8b4"/>
    <path d="M32 6 Q40 14 38 20 Q36 24 32 24 Q28 24 26 20 Q24 14 32 6Z" fill="#3aa36c"/>
    <path d="M32 6 Q34 15 32 24 M28 10 Q31 17 29 23 M36 10 Q33 17 35 23" stroke="#f3c43c" stroke-width="1.6" fill="none"/>
    <rect x="14" y="34" width="8" height="12" fill="#e9d8b4"/>
    <path d="M18 22 Q24 28 22 32 Q20 35 18 35 Q16 35 14 32 Q12 28 18 22Z" fill="#e2453b"/>
    <path d="M14 30 Q18 26 22 30 M14 26 Q18 22 22 26" stroke="#fff" stroke-width="1.4" fill="none"/>
    <rect x="42" y="34" width="8" height="12" fill="#e9d8b4"/>
    <path d="M46 22 Q52 28 50 32 Q48 35 46 35 Q44 35 42 32 Q40 28 46 22Z" fill="#3c79d6"/>
    <path d="M42 28 L50 28 M42 32 L50 32" stroke="#f3c43c" stroke-width="1.4"/>
    <path d="M32 1 L32 6 M46 17 L46 22 M18 17 L18 22" stroke="#f3c43c" stroke-width="1.6"/>
    <path d="M24 62 L24 54 Q32 48 40 54 L40 62Z" fill="#7a2e22"/>`),
  "sagrada": svg(`
    <rect x="6" y="46" width="52" height="16" fill="#c9a878"/>
    <path d="M12 46 L15 12 L18 46Z M22 46 L25 6 L28 46Z M36 46 L39 6 L42 46Z M46 46 L49 12 L52 46Z" fill="#d8bb8c"/>
    <path d="M15 46 L15 12 L18 46Z M25 46 L25 6 L28 46Z M39 46 L39 6 L42 46Z M49 46 L49 12 L52 46Z" fill="#b8955f"/>
    <circle cx="15" cy="11" r="2" fill="#f2c94c"/><circle cx="25" cy="5" r="2" fill="#e2453b"/>
    <circle cx="39" cy="5" r="2" fill="#3aa36c"/><circle cx="49" cy="11" r="2" fill="#f2c94c"/>
    <path d="M15 22 L15 38 M25 18 L25 38 M39 18 L39 38 M49 22 L49 38" stroke="#8a6a3e" stroke-width="1.2" stroke-dasharray="2 2"/>
    <path d="M26 62 L26 52 Q32 46 38 52 L38 62Z" fill="#7a5a32"/>`),
  "korean-palace": svg(`
    <rect x="4" y="50" width="56" height="8" fill="#c7c2b8"/>
    <rect x="0" y="57" width="64" height="7" fill="#a9a399"/>
    <rect x="12" y="34" width="40" height="16" fill="#c0392b"/>
    <path d="M14 36 L14 50 M22 36 L22 50 M32 36 L32 50 M42 36 L42 50 M50 36 L50 50" stroke="#8e2a1f" stroke-width="2"/>
    <rect x="12" y="32" width="40" height="4" fill="#3aa37f"/>
    <path d="M2 30 Q8 32 14 24 L50 24 Q56 32 62 30 L56 34 L8 34Z" fill="#4a4e57"/>
    <path d="M10 18 Q14 20 18 14 L46 14 Q50 20 54 18 L50 24 L14 24Z" fill="#5a5f69"/>
    <rect x="16" y="22" width="32" height="2.5" fill="#3aa37f"/>`),
  "wat-arun": svg(`
    <rect x="4" y="54" width="56" height="8" fill="#e8dcc2"/>
    <path d="M23 54 Q24 34 28 22 Q30 12 32 4 Q34 12 36 22 Q40 34 41 54Z" fill="#f1ece2"/>
    <path d="M32 4 Q34 12 36 22 Q40 34 41 54 L32 54Z" fill="#d9d2c4"/>
    <path d="M25 46 L39 46 M26 38 L38 38 M28 30 L36 30 M30 22 L34 22" stroke="#e2453b" stroke-width="2"/>
    <path d="M25 42 L39 42 M27 34 L37 34 M29 26 L35 26" stroke="#3c79d6" stroke-width="1.6"/>
    <path d="M6 54 Q7 44 10 36 Q11 32 12 28 Q13 32 14 36 Q17 44 18 54Z" fill="#ebe4d6"/>
    <path d="M46 54 Q47 44 50 36 Q51 32 52 28 Q53 32 54 36 Q57 44 58 54Z" fill="#ebe4d6"/>
    <path d="M8 46 L16 46 M48 46 L56 46" stroke="#e2453b" stroke-width="1.6"/>`),
  "borobudur": svg(`
    <rect x="0" y="56" width="64" height="8" fill="#7fbf6a"/>
    <rect x="2" y="48" width="60" height="9" fill="#8d8478"/>
    <rect x="7" y="40" width="50" height="9" fill="#a39a8d"/>
    <rect x="12" y="32" width="40" height="9" fill="#8d8478"/>
    <path d="M17 32 Q19 26 21 32Z M27 32 Q29 26 31 32Z M35 32 Q37 26 39 32Z M44 32 Q46 26 48 32Z" fill="#b5ad9f"/>
    <path d="M22 32 Q22 18 32 16 Q42 18 42 32Z" fill="#b5ad9f"/>
    <rect x="30.5" y="7" width="3" height="10" fill="#9b9285"/>
    <path d="M30 57 L30 32 L34 32 L34 57Z" fill="#6f675c"/>`),
  "big-ben": svg(`
    <rect x="22" y="22" width="20" height="40" fill="#c9a66b"/>
    <rect x="32" y="22" width="10" height="40" fill="#b08d52"/>
    <rect x="20" y="20" width="24" height="18" fill="#d8b77c"/>
    <circle cx="32" cy="29" r="7" fill="#fff8e6"/>
    <path d="M32 29 L32 24.5 M32 29 L35 30" stroke="#3d3226" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M20 20 L32 4 L44 20Z" fill="#4d6a5c"/>
    <path d="M32 4 L44 20 L32 20Z" fill="#3c5649"/>
    <rect x="31.2" y="0" width="1.6" height="5" fill="#c9a66b"/>
    <path d="M25 42 L25 60 M30 42 L30 60 M35 42 L35 60 M40 42 L40 60" stroke="#9c7a43" stroke-width="1.2"/>`),
  "colosseum": svg(`
    <rect x="0" y="56" width="64" height="8" fill="#e8d8b0"/>
    <path d="M4 56 L4 22 Q32 12 60 30 L60 56Z" fill="#d6b98a"/>
    <path d="M44 22 Q54 25 60 30 L60 56 L44 56Z" fill="#c4a473"/>
    <g fill="#8c6b3f">
      <path d="M8 34 h5 v-4 q-2.5 -3 -5 0Z M17 33 h5 v-4 q-2.5 -3 -5 0Z M26 32 h5 v-4 q-2.5 -3 -5 0Z M35 32 h5 v-4 q-2.5 -3 -5 0Z M44 33 h5 v-4 q-2.5 -3 -5 0Z M53 35 h5 v-4 q-2.5 -3 -5 0Z"/>
      <path d="M8 45 h5 v-5 q-2.5 -3 -5 0Z M17 45 h5 v-5 q-2.5 -3 -5 0Z M26 45 h5 v-5 q-2.5 -3 -5 0Z M35 45 h5 v-5 q-2.5 -3 -5 0Z M44 45 h5 v-5 q-2.5 -3 -5 0Z M53 45 h5 v-5 q-2.5 -3 -5 0Z"/>
      <path d="M8 56 h5 v-6 q-2.5 -3 -5 0Z M17 56 h5 v-6 q-2.5 -3 -5 0Z M26 56 h5 v-6 q-2.5 -3 -5 0Z M35 56 h5 v-6 q-2.5 -3 -5 0Z M44 56 h5 v-6 q-2.5 -3 -5 0Z M53 56 h5 v-6 q-2.5 -3 -5 0Z"/>
    </g>
    <path d="M4 22 Q32 12 60 30" stroke="#b39466" stroke-width="2" fill="none"/>`),
  "white-house": svg(`
    <rect x="0" y="56" width="64" height="8" fill="#7fbf6a"/>
    <rect x="4" y="32" width="56" height="25" fill="#f4f4f0"/>
    <rect x="4" y="30" width="56" height="3" fill="#dcdcd4"/>
    <path d="M20 30 L32 20 L44 30Z" fill="#e8e8e2"/>
    <rect x="20" y="30" width="24" height="27" fill="#ececE6"/>
    <path d="M22 32 L22 57 M27 32 L27 57 M32 32 L32 57 M37 32 L37 57 M42 32 L42 57" stroke="#c9c9c0" stroke-width="1.8"/>
    <g fill="#8fb0d4"><rect x="8" y="37" width="4" height="6"/><rect x="14" y="37" width="4" height="6"/><rect x="46" y="37" width="4" height="6"/><rect x="52" y="37" width="4" height="6"/>
    <rect x="8" y="47" width="4" height="6"/><rect x="14" y="47" width="4" height="6"/><rect x="46" y="47" width="4" height="6"/><rect x="52" y="47" width="4" height="6"/></g>
    <rect x="31.4" y="8" width="1.2" height="13" fill="#9aa5b1"/>
    <rect x="32.6" y="8" width="9" height="6" fill="#e2453b"/><rect x="32.6" y="8" width="4" height="3" fill="#3c5aa6"/>`),
  "opera-house": svg(`
    <rect x="0" y="50" width="64" height="14" fill="#5aa9e6"/>
    <path d="M0 54 Q8 52 16 54 T32 54 T48 54 T64 54" stroke="#8fcaf3" stroke-width="1.5" fill="none"/>
    <rect x="4" y="44" width="56" height="7" fill="#d9c7a3"/>
    <path d="M8 44 Q12 24 26 18 Q22 32 24 44Z" fill="#f6f4ee"/>
    <path d="M22 44 Q28 20 42 14 Q37 30 40 44Z" fill="#fbfaf6"/>
    <path d="M38 44 Q44 28 56 26 Q51 36 54 44Z" fill="#f1eee6"/>
    <path d="M24 44 Q22 32 26 18 M40 44 Q37 30 42 14 M54 44 Q51 36 56 26" stroke="#d6d1c4" stroke-width="1.4" fill="none"/>`),
  "windmill": svg(`
    <rect x="0" y="56" width="64" height="8" fill="#7fbf6a"/>
    <path d="M22 58 L26 26 L38 26 L42 58Z" fill="#9b6a43"/>
    <path d="M32 26 L38 26 L42 58 L32 58Z" fill="#83573a"/>
    <path d="M24 28 Q32 16 40 28Z" fill="#4a4e57"/>
    <rect x="29" y="46" width="6" height="12" rx="3" fill="#4a3424"/>
    <g transform="rotate(20 32 25)">
      <rect x="30.5" y="1" width="3" height="48" fill="#5b4636"/>
      <rect x="8" y="23.5" width="48" height="3" fill="#5b4636"/>
      <rect x="33.5" y="3" width="6" height="18" fill="#f2ede2" stroke="#5b4636" stroke-width=".8"/>
      <rect x="24.5" y="29" width="6" height="18" fill="#f2ede2" stroke="#5b4636" stroke-width=".8"/>
      <rect x="10" y="17.5" width="18" height="6" fill="#f2ede2" stroke="#5b4636" stroke-width=".8"/>
      <rect x="36" y="26.5" width="18" height="6" fill="#f2ede2" stroke="#5b4636" stroke-width=".8"/>
    </g>
    <circle cx="32" cy="25" r="2.5" fill="#3d3226"/>`),
  "great-wall": svg(`
    <path d="M0 64 L0 44 Q16 30 30 40 Q46 50 64 28 L64 64Z" fill="#6fb35f"/>
    <path d="M0 50 Q16 36 30 46 Q46 56 64 34 L64 40 Q46 62 30 52 Q16 42 0 56Z" fill="#c9b48a"/>
    <path d="M0 50 Q16 36 30 46 Q46 56 64 34" stroke="#a8946a" stroke-width="2" stroke-dasharray="3 2" fill="none"/>
    <rect x="10" y="32" width="9" height="12" fill="#c9b48a"/><rect x="10" y="30" width="9" height="3" fill="#a8946a"/>
    <rect x="44" y="34" width="9" height="13" fill="#c9b48a"/><rect x="44" y="32" width="9" height="3" fill="#a8946a"/>
    <rect x="13" y="36" width="3" height="4" fill="#6b5a40"/><rect x="47" y="38" width="3" height="4" fill="#6b5a40"/>`),
  // ---------- しぜん（せかい） ----------
  "uluru": svg(`
    <rect x="0" y="0" width="64" height="46" fill="#bfe3f7"/>
    <rect x="0" y="44" width="64" height="20" fill="#e8b46a"/>
    <path d="M6 48 Q8 30 22 28 L44 27 Q58 28 60 48Z" fill="#c8562e"/>
    <path d="M40 27 Q58 28 60 48 L44 48 Q46 36 40 27Z" fill="#a84423"/>
    <path d="M16 34 Q18 42 16 48 M28 30 Q30 40 28 48" stroke="#a84423" stroke-width="1.5" fill="none"/>`),
  "table-mountain": svg(`
    <rect x="0" y="0" width="64" height="52" fill="#cfe9fb"/>
    <rect x="0" y="50" width="64" height="14" fill="#5aa9e6"/>
    <path d="M0 56 Q8 54 16 56 T32 56 T48 56 T64 56" stroke="#8fcaf3" stroke-width="1.5" fill="none"/>
    <path d="M2 52 L12 26 L52 26 L62 52Z" fill="#6f7f8f"/>
    <path d="M44 26 L52 26 L62 52 L50 52Z" fill="#5c6b7a"/>
    <path d="M8 27 Q12 20 20 23 Q26 16 34 21 Q42 16 48 22 Q56 20 57 28 L8 28Z" fill="#ffffff"/>`),
  // ---------- たべもの（せかい） ----------
  "churros": svg(`
    <g transform="rotate(-14 32 32)">
      <rect x="18" y="6" width="9" height="40" rx="4.5" fill="#d9952f"/>
      <rect x="29" y="2" width="9" height="44" rx="4.5" fill="#e4a33d"/>
      <path d="M20 10 L20 44 M23 8 L23 44 M31 6 L31 44 M34 4 L34 44" stroke="#b5741d" stroke-width="1.2"/>
      <g fill="#fff"><circle cx="22" cy="14" r="1"/><circle cx="25" cy="22" r="1"/><circle cx="21" cy="30" r="1"/><circle cx="33" cy="10" r="1"/><circle cx="36" cy="18" r="1"/><circle cx="32" cy="26" r="1"/></g>
    </g>
    <path d="M14 34 L50 34 L44 62 L20 62Z" fill="#e2453b"/>
    <path d="M14 34 L50 34 L49 39 L15 39Z" fill="#fff"/>`),
  // ---------- にほん ----------
  "sapporo-clock": svg(`
    <rect x="0" y="56" width="64" height="8" fill="#7fbf6a"/>
    <rect x="8" y="34" width="48" height="23" fill="#f7f4ec"/>
    <path d="M4 36 L32 22 L60 36Z" fill="#d64541"/>
    <rect x="24" y="14" width="16" height="16" fill="#f7f4ec"/>
    <circle cx="32" cy="22" r="5.5" fill="#fff"/>
    <circle cx="32" cy="22" r="5.5" fill="none" stroke="#3d3226" stroke-width="1"/>
    <path d="M32 22 L32 18.5 M32 22 L34.5 23" stroke="#3d3226" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M22 15 L32 4 L42 15Z" fill="#d64541"/>
    <rect x="31.3" y="0" width="1.4" height="5" fill="#3d3226"/>
    <g fill="#7fa6c9"><rect x="13" y="40" width="5" height="8"/><rect x="21" y="40" width="5" height="8"/><rect x="38" y="40" width="5" height="8"/><rect x="46" y="40" width="5" height="8"/></g>
    <rect x="29" y="44" width="6" height="13" fill="#9b6a43"/>`),
  "gold-temple": svg(`
    <rect x="0" y="50" width="64" height="14" fill="#5aa9e6"/>
    <path d="M0 56 Q10 54 20 56 T40 56 T64 56" stroke="#8fcaf3" stroke-width="1.5" fill="none"/>
    <rect x="12" y="38" width="40" height="13" fill="#f6f1e4"/>
    <rect x="16" y="26" width="32" height="10" fill="#f2c94c"/>
    <rect x="22" y="15" width="20" height="9" fill="#f6d35c"/>
    <path d="M6 39 Q12 40 14 35 L50 35 Q52 40 58 39 L52 36 L12 36Z" fill="#4a3a2a"/>
    <path d="M10 27 Q16 28 18 24 L46 24 Q48 28 54 27 L48 25 L16 25Z" fill="#4a3a2a"/>
    <path d="M16 16 Q22 17 24 12 L40 12 Q42 17 48 16 L42 14 L22 14Z" fill="#4a3a2a"/>
    <path d="M31 12 L32 5 L33 12Z" fill="#e8b923"/>
    <path d="M18 40 L18 50 M26 40 L26 50 M38 40 L38 50 M46 40 L46 50" stroke="#7a5836" stroke-width="1.6"/>`),
  "standing-buddha": svg(`
    <rect x="0" y="56" width="64" height="8" fill="#7fbf6a"/>
    <rect x="22" y="50" width="20" height="7" fill="#9aa5b1"/>
    <path d="M22 50 L24 22 Q32 16 40 22 L42 50Z" fill="#7f8f86"/>
    <path d="M32 18 Q40 20 40 22 L42 50 L32 50Z" fill="#6b7b72"/>
    <path d="M26 34 Q30 30 32 30" stroke="#5c6b63" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <circle cx="32" cy="12" r="6" fill="#7f8f86"/>
    <circle cx="32" cy="7.5" r="3.6" fill="#6b7b72"/>
    <path d="M29 13 L31 13 M33 13 L35 13" stroke="#4d5a53" stroke-width="1.2" stroke-linecap="round"/>`),
  "seated-buddha": svg(`
    <rect x="6" y="54" width="52" height="8" rx="2" fill="#8e8576"/>
    <path d="M10 54 Q12 40 22 38 L42 38 Q52 40 54 54Z" fill="#5f8a7a"/>
    <path d="M32 38 L42 38 Q52 40 54 54 L32 54Z" fill="#4f7768"/>
    <path d="M20 38 Q20 24 32 22 Q44 24 44 38Z" fill="#6a9686"/>
    <ellipse cx="32" cy="48" rx="8" ry="3.5" fill="#4f7768"/>
    <circle cx="32" cy="15" r="8" fill="#6a9686"/>
    <circle cx="32" cy="8" r="4.5" fill="#5f8a7a"/>
    <path d="M27.5 16 L30.5 16 M33.5 16 L36.5 16" stroke="#3f5f53" stroke-width="1.3" stroke-linecap="round"/>
    <rect x="22.5" y="13" width="2.5" height="9" rx="1.2" fill="#5f8a7a"/><rect x="39" y="13" width="2.5" height="9" rx="1.2" fill="#5f8a7a"/>`),
  "daruma": svg(`
    <path d="M32 6 Q52 6 54 34 Q56 58 32 60 Q8 58 10 34 Q12 6 32 6Z" fill="#e2302b"/>
    <path d="M32 6 Q52 6 54 34 Q56 58 32 60Z" fill="#c92521"/>
    <path d="M32 14 Q46 14 46 30 Q46 42 32 42 Q18 42 18 30 Q18 14 32 14Z" fill="#fde9d4"/>
    <circle cx="26" cy="27" r="4.5" fill="#fff" stroke="#1d1d1d" stroke-width="1.4"/>
    <circle cx="26" cy="27" r="2.4" fill="#1d1d1d"/>
    <circle cx="38" cy="27" r="4.5" fill="#fff" stroke="#1d1d1d" stroke-width="1.4"/>
    <path d="M21 21 Q26 18 30 21 M34 21 Q38 18 43 21" stroke="#1d1d1d" stroke-width="2" fill="none"/>
    <path d="M26 36 Q32 40 38 36" stroke="#1d1d1d" stroke-width="1.6" fill="none"/>
    <path d="M22 50 Q32 46 42 50" stroke="#f2c94c" stroke-width="2.4" fill="none"/>`),
  "dam": svg(`
    <rect x="0" y="0" width="64" height="64" fill="#bfe3f7"/>
    <path d="M0 26 L16 14 L26 24 L38 12 L52 22 L64 16 L64 30 L0 30Z" fill="#6fa36a"/>
    <rect x="0" y="28" width="64" height="8" fill="#3f86c9"/>
    <path d="M6 36 Q32 30 58 36 L52 64 L12 64Z" fill="#cfd5db"/>
    <path d="M32 33 Q45 33 58 36 L52 64 L32 64Z" fill="#b7bfc7"/>
    <path d="M22 40 Q20 52 24 64 L40 64 Q44 52 42 40Z" fill="#e6f5ff"/>
    <path d="M26 42 L27 62 M32 41 L32 62 M38 42 L37 62" stroke="#a7d7f5" stroke-width="1.4"/>`),
  "pagoda": svg(`
    <rect x="0" y="58" width="64" height="6" fill="#7fbf6a"/>
    <rect x="26" y="50" width="12" height="9" fill="#d9603b"/>
    <path d="M14 51 L50 51 L44 47 L20 47Z" fill="#5a3a2a"/>
    <rect x="27" y="41" width="10" height="7" fill="#d9603b"/>
    <path d="M16 42 L48 42 L43 38 L21 38Z" fill="#5a3a2a"/>
    <rect x="28" y="32" width="8" height="7" fill="#d9603b"/>
    <path d="M18 33 L46 33 L41 29 L23 29Z" fill="#5a3a2a"/>
    <rect x="28.5" y="23" width="7" height="7" fill="#d9603b"/>
    <path d="M20 24 L44 24 L40 20 L24 20Z" fill="#5a3a2a"/>
    <rect x="29" y="15" width="6" height="6" fill="#d9603b"/>
    <path d="M22 16 L42 16 L38 12 L26 12Z" fill="#5a3a2a"/>
    <rect x="31.2" y="2" width="1.6" height="11" fill="#b8892f"/>
    <circle cx="32" cy="5" r="1.4" fill="#b8892f"/><circle cx="32" cy="8.5" r="1.4" fill="#b8892f"/>`),
  "kintaikyo": svg(`
    <rect x="0" y="40" width="64" height="24" fill="#5aa9e6"/>
    <path d="M0 50 Q8 48 16 50 T32 50 T48 50 T64 50" stroke="#8fcaf3" stroke-width="1.5" fill="none"/>
    <path d="M0 38 Q6 26 13 38 Q19 26 26 38 Q32 26 38 38 Q45 26 51 38 Q58 26 64 38" stroke="#9b6a43" stroke-width="4" fill="none"/>
    <path d="M0 35 Q6 23 13 35 Q19 23 26 35 Q32 23 38 35 Q45 23 51 35 Q58 23 64 35" stroke="#c48a58" stroke-width="2" fill="none"/>
    <g fill="#a9a399"><rect x="10" y="38" width="6" height="12"/><rect x="23" y="38" width="6" height="12"/><rect x="35" y="38" width="6" height="12"/><rect x="48" y="38" width="6" height="12"/></g>`),
  "towel": svg(`
    <rect x="10" y="40" width="44" height="12" rx="4" fill="#7fb8e8"/>
    <rect x="12" y="28" width="40" height="13" rx="4" fill="#f4f6f8"/>
    <rect x="14" y="16" width="36" height="13" rx="4" fill="#f7c6d0"/>
    <path d="M14 22 L50 22 M12 34 L52 34 M10 46 L54 46" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2"/>
    <path d="M10 52 L54 52" stroke="#5c9bd3" stroke-width="2"/>
    <path d="M14 29 L50 29 M12 41 L52 41" stroke="#d8dde3" stroke-width="1.2"/>`),
  "shuri-castle": svg(`
    <rect x="0" y="56" width="64" height="8" fill="#d9d2c4"/>
    <rect x="6" y="36" width="52" height="21" fill="#d23b2f"/>
    <path d="M10 38 L10 57 M18 38 L18 57 M46 38 L46 57 M54 38 L54 57" stroke="#a82a20" stroke-width="2"/>
    <rect x="24" y="42" width="16" height="15" fill="#f2c94c"/>
    <path d="M24 46 L40 46 M32 42 L32 57" stroke="#d23b2f" stroke-width="1.4"/>
    <path d="M0 36 Q8 38 10 30 L54 30 Q56 38 64 36 L58 38 L6 38Z" fill="#c2362b"/>
    <path d="M12 30 Q20 18 32 16 Q44 18 52 30Z" fill="#d84a3c"/>
    <path d="M22 26 Q32 14 42 26 Q32 22 22 26Z" fill="#f2c94c"/>
    <path d="M10 30 L54 30" stroke="#9c2a20" stroke-width="1.6"/>`),
  "umeboshi": svg(`
    <ellipse cx="32" cy="50" rx="24" ry="8" fill="#f4f1ea"/>
    <ellipse cx="32" cy="48" rx="20" ry="5.5" fill="#e3ddd1"/>
    <circle cx="25" cy="38" r="11" fill="#d62f4a"/>
    <circle cx="41" cy="40" r="10" fill="#c4283f"/>
    <path d="M19 34 Q24 31 27 36 M22 42 Q26 39 30 43 M36 37 Q40 34 44 38 M38 44 Q42 41 46 45" stroke="#9e1d31" stroke-width="1.2" fill="none"/>
    <ellipse cx="21" cy="33" rx="3" ry="1.8" fill="#f07a8c"/>`),
  "aizome": svg(`
    <rect x="6" y="6" width="52" height="4" rx="2" fill="#9b6a43"/>
    <path d="M10 10 L54 10 L54 54 Q42 58 32 54 Q22 58 10 54Z" fill="#244a8c"/>
    <path d="M32 10 L54 10 L54 54 Q42 58 32 54Z" fill="#1d3d75"/>
    <g fill="none" stroke="#e6eefb" stroke-width="2">
      <circle cx="22" cy="22" r="5"/><circle cx="42" cy="22" r="5"/><circle cx="22" cy="40" r="5"/><circle cx="42" cy="40" r="5"/>
      <path d="M32 26 L32 36 M27 31 L37 31"/>
    </g>`),
  "akabeko": svg(`
    <rect x="8" y="52" width="46" height="5" rx="2.5" fill="#9b6a43"/>
    <rect x="13" y="40" width="5" height="12" rx="2" fill="#b52722"/><rect x="21" y="40" width="5" height="12" rx="2" fill="#b52722"/>
    <rect x="34" y="40" width="5" height="12" rx="2" fill="#b52722"/><rect x="42" y="40" width="5" height="12" rx="2" fill="#b52722"/>
    <rect x="9" y="24" width="40" height="20" rx="10" fill="#d8302a"/>
    <path d="M15 30 Q22 27 26 32 Q21 36 15 34Z" fill="#1d1d1d"/>
    <circle cx="33" cy="30" r="2.6" fill="#f2c94c"/><circle cx="40" cy="36" r="2" fill="#f2c94c"/><circle cx="25" cy="38" r="1.8" fill="#f2c94c"/>
    <path d="M6 28 Q2 26 3 21" stroke="#1d1d1d" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="22" r="11" fill="#d8302a"/>
    <ellipse cx="54" cy="27" rx="6.5" ry="5" fill="#f6d9c3"/>
    <circle cx="52" cy="27" r="1" fill="#8a5a4a"/><circle cx="56" cy="27" r="1" fill="#8a5a4a"/>
    <circle cx="47" cy="19" r="2.2" fill="#1d1d1d"/><circle cx="55" cy="18" r="2.2" fill="#1d1d1d"/>
    <path d="M43 13 Q40 7 44 8 M57 12 Q60 6 56 7" stroke="#1d1d1d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M40 26 L60 26" stroke="#f2c94c" stroke-width="0" />`),
  "kokeshi": svg(`
    <rect x="22" y="58" width="20" height="4" rx="2" fill="#c49a6c"/>
    <path d="M21 32 Q21 28 32 28 Q43 28 43 32 L42 58 L22 58Z" fill="#f3dfb9"/>
    <path d="M32 28 Q43 28 43 32 L42 58 L32 58Z" fill="#e6cfa3"/>
    <circle cx="27" cy="40" r="4" fill="#e2453b"/><circle cx="37" cy="47" r="4" fill="#e2453b"/>
    <circle cx="27" cy="40" r="1.5" fill="#f2c94c"/><circle cx="37" cy="47" r="1.5" fill="#f2c94c"/>
    <path d="M24 52 Q28 49 32 52 Q36 55 40 52" stroke="#3aa36c" stroke-width="2" fill="none"/>
    <circle cx="32" cy="17" r="12" fill="#f8ead2"/>
    <path d="M20 16 Q20 4 32 4 Q44 4 44 16 Q38 9 32 12 Q26 9 20 16Z" fill="#1d1d1d"/>
    <path d="M27 18 Q28.5 17 30 18 M34 18 Q35.5 17 37 18" stroke="#1d1d1d" stroke-width="1.4" fill="none"/>
    <circle cx="32" cy="23" r="1.6" fill="#e2453b"/>
    <circle cx="25" cy="21" r="2" fill="#f7b3b3"/><circle cx="39" cy="21" r="2" fill="#f7b3b3"/>`),
  "gassho": svg(`<rect x="0" y="0" width="64" height="64" fill="#cfe9fb"/><path d="M0 44 Q14 26 30 38 Q46 24 64 40 L64 64 L0 64Z" fill="#6fae5f"/><rect x="0" y="56" width="64" height="8" fill="#a5d66b"/>
    <rect x="13" y="42" width="38" height="16" fill="#8a6533"/><rect x="17" y="46" width="8" height="8" fill="#f2e6c8"/><rect x="28" y="46" width="8" height="12" fill="#4a3420"/><rect x="39" y="46" width="8" height="8" fill="#f2e6c8"/><path d="M21 46 L21 54 M17 50 L25 50 M43 46 L43 54 M39 50 L47 50" stroke="#8a6533" stroke-width="1"/>
    <path d="M32 10 L51 43 L13 43Z" fill="#eadcbc"/><path d="M20 32 L44 32 M25 23 L39 23 M32 12 L32 43" stroke="#7a5836" stroke-width="1.6"/><g fill="#5a4632"><rect x="22" y="35" width="7" height="5"/><rect x="35" y="35" width="7" height="5"/><rect x="27" y="25.5" width="4" height="4.5"/><rect x="33" y="25.5" width="4" height="4.5"/></g>
    <path d="M32 1 L61 45 L52 47 L32 13 L12 47 L3 45Z" fill="#8f7146"/><path d="M32 1 L61 45 L52 47 L32 13Z" fill="#755a35"/><path d="M29 2 L35 2 L36 6 L28 6Z" fill="#5a4326"/>
    <path d="M27 11 L8 43 M37 11 L56 43" stroke="#a98a5a" stroke-width="1.2"/>`),
  "hot-air-balloon": svg(`
    <path d="M32 4 Q52 4 52 24 Q52 36 38 46 L26 46 Q12 36 12 24 Q12 4 32 4Z" fill="#e2453b"/>
    <path d="M32 4 Q40 4 40 24 Q40 36 35 46 L29 46 Q24 36 24 24 Q24 4 32 4Z" fill="#f2c94c"/>
    <path d="M32 4 Q34 4 34 24 Q34 36 32 46 Q30 36 30 24 Q30 4 32 4Z" fill="#3c79d6"/>
    <path d="M27 46 L28 52 M37 46 L36 52" stroke="#6e4b26" stroke-width="1.4"/>
    <rect x="26" y="52" width="12" height="9" rx="2" fill="#9b6a43"/>
    <path d="M26 55 L38 55" stroke="#6e4b26" stroke-width="1.2"/>`),
};
