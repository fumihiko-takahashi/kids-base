// カタカナの ゲームで つかう オリジナル アイコン（SVG）。viewBox は 0 0 64 64。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

export const KATA_ICONS = {
  // カタカナ：ます目の 紙の「ア」と 虫めがね
  "game-katakana": svg(`
    <rect x="4" y="6" width="50" height="52" rx="8" fill="#fff"/>
    <rect x="5.5" y="7.5" width="47" height="49" rx="6.5" fill="none" stroke="#66d9e8" stroke-width="3"/>
    <path d="M29 12 V52 M10 32 H48" stroke="#c5f6fa" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M14 19 L43 18 Q39 26 31 31 M27 27 Q26 41 15 49" fill="none" stroke="#0b7285" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="44" cy="44" r="10.5" fill="#e3fafc" stroke="#f59f00" stroke-width="4"/><path d="M52 52 L60 60" stroke="#e8890c" stroke-width="6" stroke-linecap="round"/><path d="M38.6 43 Q40 38.6 44.4 38" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/>`),
  // カメラ：正面。レンズと シャッター
  camera: svg(`
    <path d="M20 16 L24 9 H40 L44 16Z" fill="#495057"/><rect x="10" y="12" width="8" height="6" rx="2" fill="#e03131"/>
    <rect x="4" y="16" width="56" height="38" rx="7" fill="#343a40"/><path d="M4 26 H60 V44 H4Z" fill="#868e96"/>
    <circle cx="32" cy="35" r="15" fill="#f1f3f5"/><circle cx="32" cy="35" r="11.6" fill="#212529"/><circle cx="32" cy="35" r="7.4" fill="#1c7ed6"/><circle cx="32" cy="35" r="3.6" fill="#0b3d68"/>
    <circle cx="28.4" cy="31" r="2.6" fill="#fff"/><rect x="47" y="19.4" width="9" height="4.6" rx="1.6" fill="#ffe066"/>`),
  // テレビ：うすい テレビ。画面に 山と お日さま
  tv: svg(`
    <path d="M22 58 H42 L38 50 H26Z" fill="#495057"/><rect x="2" y="9" width="60" height="42" rx="5" fill="#343a40"/>
    <rect x="6" y="13" width="52" height="34" rx="2" fill="#a5d8ff"/><circle cx="47" cy="22" r="5" fill="#ffd43b"/>
    <path d="M6 45 L20 26 L29 38 L36 30 L50 45 V47 H6Z" fill="#40c057"/><path d="M6 41 Q30 36 58 42 V45 Q58 47 56 47 H8 Q6 47 6 45Z" fill="#2f9e44"/>
    <path d="M10 16 H22 L12 28 H10Z" fill="#fff" opacity=".45"/>`),
  // ピアノ：グランドピアノを 上ななめから。ふたを ひらいて、けんばんが 見える
  piano: svg(`
    <path d="M10 30 L16 5 Q34 2 42 10 Q46 17 58 18 L58 30Z" fill="#343a40"/><path d="M15 27 L20 10 Q33 7 39 13.6 Q44 20 53 21.4 L53 27Z" fill="#c98a4b"/>
    <path d="M22 26 L24 13 M28 26 L29 11.4 M34 26 V12.4 M40 26 V16.6 M46 26 V21" stroke="#ffe8cc" stroke-width="1.4"/>
    <path d="M10 58 V44 H15 V58Z M49 58 V44 H54 V58Z" fill="#212529"/>
    <rect x="4" y="28" width="56" height="18" rx="4" fill="#212529"/><rect x="8" y="33" width="48" height="10" fill="#fff"/>
    <path d="M14.8 33 V43 M21.6 33 V43 M28.4 33 V43 M35.2 33 V43 M42 33 V43 M48.8 33 V43" stroke="#adb5bd" stroke-width="1.2"/>
    <path d="M12.8 33 H16.8 V39 H12.8Z M19.6 33 H23.6 V39 H19.6Z M33.2 33 H37.2 V39 H33.2Z M40 33 H44 V39 H40Z M46.8 33 H50.8 V39 H46.8Z" fill="#212529"/>`),
  // ギター
  guitar: svg(`<g transform="translate(5 4) rotate(40 32 32) translate(2.6 3) scale(.86)">
    <rect x="29" y="-6" width="6" height="34" fill="#7a4b22"/><path d="M27 -13 H37 L36 -4 H28Z" fill="#5c3617"/>
    <path d="M26 -11 H23 M26 -7 H23 M38 -11 H41 M38 -7 H41" stroke="#ced4da" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M32 21 Q44 19 45 28 Q45 33 43 36 Q50 41 50 51 Q49 65 32 65 Q15 65 14 51 Q14 41 21 36 Q19 33 19 28 Q20 19 32 21Z" fill="#e8890c"/>
    <path d="M32 24.4 Q41 22.6 41.8 28.6 Q41.6 32.4 38.6 36.4 Q46.6 41 46.6 51 Q46 61.6 32 61.6 Q18 61.6 17.4 51 Q17.4 41 25.4 36.4 Q22.4 32.4 22.2 28.6 Q23 22.6 32 24.4Z" fill="#ffa94d"/>
    <circle cx="32" cy="40" r="6.4" fill="#5c3617"/><rect x="25" y="52" width="14" height="4" rx="1.6" fill="#5c3617"/>
    <path d="M30.4 -6 V53 M32 -6 V53 M33.6 -6 V53" stroke="#fff4e6" stroke-width=".8"/></g>`),
  // ポップコーン：しましまの 入れ物に 山もり
  popcorn: svg(`
    <g fill="#fff3bf" stroke="#f2c14e" stroke-width="1.6"><circle cx="16" cy="25" r="7"/><circle cx="48" cy="25" r="7"/><circle cx="23" cy="16" r="7.6"/><circle cx="41" cy="16" r="7.6"/><circle cx="32" cy="9.6" r="7"/></g>
    <g fill="#fffbe6" stroke="#f2c14e" stroke-width="1.6"><circle cx="32" cy="21" r="8"/><circle cx="23" cy="26.4" r="6.6"/><circle cx="41" cy="26.4" r="6.6"/></g>
    <path d="M21 13 Q24 11 25.4 14 M39.6 13.4 Q42.6 11.4 44 14.6 M29.4 7.6 Q32 5.6 34 8.4 M29 19 Q32 16.4 34.6 19.6 M14 23 Q16 21.4 18 23.6 M46.4 23.4 Q48.6 21.4 50.4 24" fill="none" stroke="#e8a317" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M9 29 H55 L49.4 62 H14.6Z" fill="#fff"/><path d="M9 29 H18.2 L21.6 62 H14.6Z M27.4 29 H36.6 L35.5 62 H28.5Z M45.8 29 H55 L49.4 62 H42.4Z" fill="#e03131"/>
    <path d="M9 29 H55 L54.2 33.6 H9.8Z" fill="#000" opacity=".1"/><path d="M9 29 H55 L49.4 62 H14.6Z" fill="none" stroke="#c92a2a" stroke-width="1.6" stroke-linejoin="round"/>`),
  // シーソー：公園の シーソー（いすと もつ 所が 両がわに）
  seesaw: svg(`
    <ellipse cx="32" cy="57" rx="28" ry="4" fill="#8ce99a"/><path d="M32 30 L43 57 H21Z" fill="#1c7ed6"/><path d="M32 30 L36 57 H21Z" fill="#339af0"/>
    <g transform="rotate(-15 32 32)"><rect x="1" y="29" width="62" height="6.4" rx="3" fill="#ffa94d"/><rect x="1" y="32.6" width="62" height="2.8" rx="1.4" fill="#e8790c"/>
    <rect x="2" y="24.6" width="13" height="5" rx="2.4" fill="#e03131"/><rect x="49" y="24.6" width="13" height="5" rx="2.4" fill="#e03131"/>
    <path d="M19.6 29.6 V19 M16.4 19 H22.8 M44.4 29.6 V19 M41.2 19 H47.6" stroke="#495057" stroke-width="3" stroke-linecap="round" fill="none"/></g>
    <circle cx="32" cy="32" r="3.6" fill="#ffd43b" stroke="#e8790c" stroke-width="1.6"/>`),
  // コップ：水の 入った ガラスの コップ
  cup: svg(`
    <path d="M13 8 H51 L46 56 Q45.6 59 42 59 H22 Q18.4 59 18 56Z" fill="#e7f5ff" stroke="#74c0fc" stroke-width="3" stroke-linejoin="round"/>
    <path d="M16.4 24 H47.6 L44.4 54 Q44 56 42 56 H22 Q20 56 19.6 54Z" fill="#4dabf7" opacity=".75"/><ellipse cx="32" cy="24" rx="15.6" ry="3" fill="#a5d8ff"/>
    <path d="M20 14 L22.6 46" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>`),
  // ベッド：よこから。まくらと ふとん
  bed: svg(`
    <rect x="3" y="14" width="6" height="42" rx="3" fill="#8d5524"/><rect x="55" y="28" width="6" height="28" rx="3" fill="#8d5524"/><rect x="6" y="40" width="52" height="9" fill="#a9713a"/>
    <path d="M9 34 H56 V42 H9Z" fill="#fff"/><path d="M10 34 Q9 25 16 25 H22 Q28 25 27 34Z" fill="#f1f3f5" stroke="#ced4da" stroke-width="1.6"/>
    <path d="M24 42 V33 Q26 26 33 27 H50 Q56 27 56 34 V42Z" fill="#4dabf7"/><path d="M24 42 V33 Q24.8 29.4 28.6 27.8 Q30 34 29 42Z" fill="#d0ebff"/>
    <path d="M38 33 l1.4 2.8 3 .4 -2.2 2.1 .5 3 -2.7 -1.4 -2.7 1.4 .5 -3 -2.2 -2.1 3 -.4Z M49 31 l1 2 2.2 .3 -1.6 1.5 .4 2.2 -2 -1 -2 1 .4 -2.2 -1.6 -1.5 2.2 -.3Z" fill="#ffe066"/>`),
  // ノート：リングの ノート。線の ある 紙
  notebook: svg(`
    <rect x="12" y="5" width="46" height="54" rx="5" fill="#1c7ed6"/><rect x="17" y="9" width="37" height="46" rx="2" fill="#fff"/>
    <path d="M22 19 H50 M22 27 H50 M22 35 H50 M22 43 H50" stroke="#a5d8ff" stroke-width="2.4" stroke-linecap="round"/><path d="M25.6 9 V55" stroke="#ffa8a8" stroke-width="1.6"/>
    ${[12, 21, 30, 39, 48].map((y) => `<path d="M7 ${y + 3} Q5 ${y} 9 ${y} H17" stroke="#868e96" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="18" cy="${y}" r="1.7" fill="#495057"/>`).join("")}`),
  // フォーク
  fork: svg(`<g transform="rotate(28 32 32)">
    <path d="M22 16 Q21 28 28.6 31 L28.2 56 Q28.2 61 32 61 Q35.8 61 35.8 56 L35.4 31 Q43 28 42 16Z" fill="#ced4da"/>
    <path d="M23.8 4.6 V18 M29.3 4.6 V18 M34.7 4.6 V18 M40.2 4.6 V18" stroke="#ced4da" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M22.4 20 Q24 28 31 29" stroke="#adb5bd" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M31 35 V55" stroke="#f1f3f5" stroke-width="2.2" stroke-linecap="round"/></g>`),
  // タクシー：きいろい 車。やねに あかり、よこに しま
  taxi: svg(`
    <rect x="25" y="9" width="15" height="7" rx="2.4" fill="#fff3bf" stroke="#f08c00" stroke-width="2"/>
    <path d="M11 34 L18 19 Q19.4 16 23 16 H42 Q45 16 47 18.6 L56 32Z" fill="#fcc419"/><path d="M17 32 L22 21 H30.6 V32Z M34 21 H41.6 Q43 21 44 22.4 L50 32 H34Z" fill="#a5d8ff"/>
    <path d="M4 37 Q4 32 9 32 H54 Q61 33 61 40 V46 Q61 49 58 49 H7 Q4 49 4 46Z" fill="#ffd43b"/>
    ${[...Array(9)].map((_, i) => `<rect x="${9 + i * 5.2}" y="${i % 2 ? 41 : 38.4}" width="5.2" height="2.6" fill="#343a40"/>`).join("")}
    <circle cx="17" cy="49" r="7" fill="#343a40"/><circle cx="17" cy="49" r="3" fill="#dee2e6"/><circle cx="48" cy="49" r="7" fill="#343a40"/><circle cx="48" cy="49" r="3" fill="#dee2e6"/>
    <rect x="57" y="36" width="4" height="5" rx="1.6" fill="#fff9db"/>`),
  // ヨット：大きい 三角の ほが 2まい
  yacht: svg(`
    <path d="M32 4 V46" stroke="#8d5524" stroke-width="3" stroke-linecap="round"/><path d="M35 7 Q54 26 56 42 H35Z" fill="#ff6b6b"/><path d="M29 12 Q14 28 11 42 H29Z" fill="#fff" stroke="#ced4da" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M35 30 H51.4 Q54 35 55 38 H35Z" fill="#fff"/><path d="M6 45 H58 Q56 56 46 57 H18 Q9 56 6 45Z" fill="#1971c2"/><path d="M6 45 H58 L57.2 48.4 H6.9Z" fill="#fff"/>
    <path d="M0 58 Q6 53 12 58 Q18 63 24 58 Q30 53 36 58 Q42 63 48 58 Q54 53 64 58 V64 H0Z" fill="#4dabf7"/>`),
  // テント：キャンプの テント
  tent: svg(`
    <ellipse cx="32" cy="55" rx="31" ry="6" fill="#8ce99a"/><path d="M32 9 L61 55 H3Z" fill="#f76707"/><path d="M32 9 L61 55 H46Z" fill="#d9480f"/>
    <path d="M32 22 L46 55 H18Z" fill="#5c2e0c"/><path d="M32 22 L18 55 H26 Q32 42 32 22Z" fill="#ffc078"/><path d="M32 22 L46 55 H38 Q32 42 32 22Z" fill="#ffa94d"/>
    <path d="M28.6 5 L33.6 13 M35.4 5 L30.4 13" stroke="#8d5524" stroke-width="2.8" stroke-linecap="round"/><path d="M9 47 L3 58 M55 47 L61 58" stroke="#868e96" stroke-width="2" stroke-linecap="round"/>`),
  // マイク
  mic: svg(`<g transform="rotate(38 32 32)">
    <path d="M25 27 H39 L36 60 Q35.6 63 32 63 Q28.4 63 28 60Z" fill="#343a40"/><path d="M26 30 L28.6 58" stroke="#868e96" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <rect x="29.6" y="36" width="4.8" height="8" rx="2.4" fill="#ff6b6b"/><circle cx="32" cy="13" r="14" fill="#adb5bd"/>
    <path d="M19 8 Q32 14 45 8 M18.2 14 Q32 20 45.8 14 M20 20 Q32 26 44 20 M26 1 Q21 13 26 26 M32 -1 V27 M38 1 Q43 13 38 26" stroke="#dee2e6" stroke-width="1.8" fill="none"/>
    <rect x="21" y="23" width="22" height="6" rx="3" fill="#ffd43b"/></g>`),
  // タイヤ：1つの タイヤ（ホイールつき）
  tire: svg(`
    <circle cx="32" cy="32" r="28" fill="#2b3035"/>${[...Array(20)].map((_, i) => `<path d="M32 2 V8" stroke="#2b3035" stroke-width="5.4" transform="rotate(${i * 18} 32 32)"/>`).join("")}
    <circle cx="32" cy="32" r="22.6" fill="none" stroke="#495057" stroke-width="2"/><circle cx="32" cy="32" r="17" fill="#dee2e6"/>
    ${[0, 72, 144, 216, 288].map((a) => `<path d="M29.6 28 L27 17.6 Q32 15.4 37 17.6 L34.4 28Z" fill="#868e96" transform="rotate(${a} 32 32)"/>`).join("")}
    <circle cx="32" cy="32" r="5.4" fill="#495057"/><circle cx="32" cy="32" r="2.2" fill="#dee2e6"/>`),
  // ホットケーキ：3だん。バターと シロップ
  pancakes: svg(`
    <ellipse cx="32" cy="53" rx="30" ry="7.6" fill="#ced4da"/><ellipse cx="32" cy="51" rx="30" ry="7.6" fill="#f8f9fa"/>
    ${[47, 38, 29].map((y) => `<path d="M9 ${y - 4} V${y} Q9 ${y + 8} 32 ${y + 8} Q55 ${y + 8} 55 ${y} V${y - 4}Z" fill="#ffd8a8"/><ellipse cx="32" cy="${y - 4}" rx="23" ry="8" fill="#d9813a"/>`).join("")}
    <ellipse cx="32" cy="24" rx="20" ry="6.4" fill="#e8954a"/><path d="M17 23 Q22 17 32 18 Q45 17 48 24 Q50 27 49 34 Q48 38 46 34 V30 Q40 33 36 31 Q35 40 32.6 40 Q30 40 30 31 Q18 30 17 23Z" fill="#a34a00"/>
    <path d="M24 17 L33 13.4 L42 17 L33 21Z" fill="#fff3bf"/><path d="M24 17 L33 21 V25.6 L24 21.4Z" fill="#ffe066"/><path d="M42 17 L33 21 V25.6 L42 21.4Z" fill="#fcc419"/>`),
  // ゴリラ：正面の 顔と 大きい かた
  gorilla: svg(`
    <path d="M2 64 Q2 44 16 41 H48 Q62 44 62 64Z" fill="#3b3f45"/><path d="M20 64 Q20 50 32 50 Q44 50 44 64Z" fill="#6b7178"/>
    <circle cx="11.6" cy="26" r="5" fill="#6b7178"/><circle cx="52.4" cy="26" r="5" fill="#6b7178"/>
    <path d="M32 2 Q50 4 51 24 Q53 48 32 49 Q11 48 13 24 Q14 4 32 2Z" fill="#3b3f45"/>
    <path d="M16 24 Q16 15 24 16 Q29 16 32 19 Q35 16 40 16 Q48 15 48 24 Q48 29 45 31 Q51 46 32 46 Q13 46 19 31 Q16 29 16 24Z" fill="#8d949c"/>
    <path d="M17 20.4 Q24 15 31 20.4 M33 20.4 Q40 15 47 20.4" stroke="#2b2e33" stroke-width="3.4" stroke-linecap="round" fill="none"/>
    <circle cx="24.4" cy="25" r="2.8" fill="#1d1d1d"/><circle cx="39.6" cy="25" r="2.8" fill="#1d1d1d"/><circle cx="23.6" cy="24.2" r="1" fill="#fff"/><circle cx="38.8" cy="24.2" r="1" fill="#fff"/>
    <path d="M25 34 Q26 29.6 32 30 Q38 29.6 39 34 Q36 36 32 34.6 Q28 36 25 34Z" fill="#4a4f55"/><circle cx="28.8" cy="33" r="1.4" fill="#1d1d1d"/><circle cx="35.2" cy="33" r="1.4" fill="#1d1d1d"/>
    <path d="M23 39.6 Q32 44.6 41 39.6" stroke="#3b3f45" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
  // ブランコ：すわる 板が 2つ
  swing: svg(`
    <path d="M12 7 L3 59 M12 7 L20 59 M52 7 L44 59 M52 7 L61 59" stroke="#1c7ed6" stroke-width="4.4" stroke-linecap="round"/><path d="M9 7 H55" stroke="#1971c2" stroke-width="5.4" stroke-linecap="round"/>
    <path d="M22.6 8 V42 M30 8 V42 M35 8 L40.6 38 M42.4 8 L48 36.4" stroke="#868e96" stroke-width="1.8" stroke-dasharray="3 1.6"/>
    <rect x="19.6" y="41" width="13.4" height="4.4" rx="2" fill="#e8890c"/><rect x="37.6" y="36" width="13.4" height="4.4" rx="2" fill="#f03e3e" transform="rotate(-11 44 38)"/>
    <path d="M1 60 H63" stroke="#b2f2bb" stroke-width="5" stroke-linecap="round"/>`),
  // スカート：ひだの ある 赤い スカート
  skirt: svg(`
    <path d="M20 13 H44 L60 50 Q48 57 32 57 Q16 57 4 50Z" fill="#f06595"/><path d="M25 18 L16.4 49 M30 18 L27 50 M34.6 18 L37.4 50 M39.4 18 L48.2 49" stroke="#c2255c" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M4 50 Q16 57 32 57 Q48 57 60 50 L58 45.4 Q46 52 32 52 Q18 52 6 45.4Z" fill="#fcc2d7"/><rect x="18.6" y="7" width="26.8" height="8" rx="3" fill="#c2255c"/><circle cx="32" cy="11" r="2.4" fill="#ffe066"/>`),
  // クレヨン：赤い クレヨンと かいた 線
  crayon: svg(`
    <path d="M5 57 Q12 47 18 55 Q24 62 31 53 Q35 48 40 54" fill="none" stroke="#e8364f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(17 48) rotate(-45)"><path d="M0 -3 Q-2 0 0 3 L10 7 V-7Z" fill="#c92a2a"/><rect x="10" y="-8.6" width="40" height="17.2" rx="2" fill="#f03e3e"/><path d="M16 -8.6 V8.6 M44 -8.6 V8.6" stroke="#212529" stroke-width="2.4"/>
      <path d="M21 0 Q23.5 -5 26 0 T31 0 T36 0 T39.6 0" stroke="#212529" stroke-width="2" fill="none"/><rect x="10" y="3" width="40" height="5.6" rx="2" fill="#a51111" opacity=".35"/></g>`),
  // アイロン
  iron: svg(`
    <path d="M5 48 Q8 25 34 24 H52 Q58 24 58 30 V48Z" fill="#4dabf7"/><path d="M5 48 Q8 25 34 24 H40 Q18 28 14 48Z" fill="#a5d8ff"/><path d="M3 47 H60 V53 Q60 55 58 55 H4 Q1 55 3 47Z" fill="#adb5bd"/>
    <path d="M22 26 Q24 11 38 11 H52 Q58 11 58 17 V26" fill="none" stroke="#1864ab" stroke-width="6.4" stroke-linecap="round"/><circle cx="43" cy="37" r="5.6" fill="#fff"/><path d="M43 37 V33.4" stroke="#e03131" stroke-width="2" stroke-linecap="round"/>
    <path d="M58 13 Q64 9 61 3" stroke="#343a40" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),
  // ネクタイ
  necktie: svg(`
    <path d="M25 4 H39 L42 13 L36.6 19 H27.4 L22 13Z" fill="#1864ab"/><path d="M27.4 19 H36.6 L45 51 L32 62 L19 51Z" fill="#1c7ed6"/>
    <path d="M26 24.4 L38.6 30 L40.4 36.6 L24.2 31Z M22.4 38.4 L42.4 44.4 L44.2 50.6 L20.6 44.4Z M24 55 L30 50 L36.6 58 L32 62Z" fill="#ffe066"/><path d="M25 4 H39 L40 7 H24Z" fill="#124a80"/>`),
  // マスク：耳に かける 白い マスク
  mask: svg(`
    <path d="M13 22 Q-3 20 2 34 Q5 44 15 43 M51 22 Q67 20 62 34 Q59 44 49 43" fill="none" stroke="#adb5bd" stroke-width="3"/>
    <path d="M11 18 Q32 9 53 18 V40 Q48 54 32 54 Q16 54 11 40Z" fill="#fff" stroke="#adb5bd" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M12 25 Q32 19 52 25 M12 32.6 Q32 28.6 52 32.6 M13.6 40.6 Q32 39 50.4 40.6" stroke="#ced4da" stroke-width="2.4" fill="none"/><path d="M25 15.4 Q32 13.4 39 15.4" stroke="#74c0fc" stroke-width="3" stroke-linecap="round" fill="none"/>`),
};
