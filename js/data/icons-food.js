// たべもの・おかし・しぜん（ほし・つき・たいよう など）の オリジナル アイコン（SVG）。viewBox は 0 0 64 64。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// ほしの かたち（とがりを まるく する ため、おなじ いろの ふとい ふちを つける）
const starPath = (cx, cy, ro, ri) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? ri : ro;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
};
const star = (cx, cy, ro, ri, c, sw = 4) =>
  `<path d="${starPath(cx, cy, ro, ri)}" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round"/>`;

// くも（ふっくら）
const puff = (x, y, s = 1, c = "#ffffff", sh = "#e3eef7") => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="3" rx="14" ry="6" fill="${sh}"/>
  <circle cx="-7" cy="0" r="6" fill="${c}"/><circle cx="1" cy="-4" r="8" fill="${c}"/><circle cx="9" cy="0" r="6" fill="${c}"/>
  <rect x="-13" y="0" width="28" height="5" rx="2.5" fill="${c}"/></g>`;

// たいようの ひかりの せん
const rays = (cx, cy, r1, r2, n, c, w) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((Math.PI * 2) / n) * i;
    return `<path d="M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)} L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  }).join("");

export const FOOD_ICONS = {
  // ================= くだもの・やさい =================
  // バナナ：ふとい きいろの バナナ 2ほん（ふさ）
  banana: svg(`
    <path d="M13 10 Q8 38 28 52 Q44 61 58 50 Q56 46 50 47 Q34 48 26 36 Q19 24 20 10Z" fill="#f4c02f"/>
    <path d="M9 14 Q4 42 24 55 Q40 64 54 56 Q52 52 46 52 Q30 52 22 40 Q15 28 16 14Z" fill="#ffd84d"/>
    <path d="M16 18 Q14 38 28 48 Q38 54 48 53" stroke="#fff3b0" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M24 55 Q40 64 54 56 Q52 52 46 52 Q42 58 24 55Z" fill="#e8ac1c"/>
    <rect x="9" y="5" width="9" height="11" rx="3" fill="#8d6e3f"/>
    <circle cx="56" cy="54" r="2.4" fill="#6d4c2a"/>`),
  // にんじん：オレンジいろの にんじんと みどりの は
  carrot: svg(`
    <path d="M28 18 Q20 14 16 4 Q26 6 31 16Z" fill="#5fb547"/>
    <path d="M33 16 Q32 6 38 2 Q42 10 36 18Z" fill="#4caf50"/>
    <path d="M36 19 Q44 10 54 12 Q50 22 39 22Z" fill="#6cc04a"/>
    <path d="M22 20 Q34 12 44 22 Q50 30 42 36 L12 60 Q8 62 8 58 L18 28 Q19 23 22 20Z" fill="#ff8a1c"/>
    <path d="M44 22 Q50 30 42 36 L12 60 Q8 62 8 58 Q28 42 44 22Z" fill="#ef6c00"/>
    <path d="M22 30 L28 32 M18 40 L24 42 M30 44 L34 40 M15 50 L20 51" stroke="#d45d00" stroke-width="2" stroke-linecap="round"/>`),
  // おにぎり：さんかくの しろい ごはんと のり
  "rice-ball": svg(`
    <path d="M32 6 Q38 6 44 16 L57 40 Q62 52 50 56 L14 56 Q2 52 7 40 L20 16 Q26 6 32 6Z" fill="#ffffff"/>
    <path d="M32 6 Q38 6 44 16 L57 40 Q62 52 50 56 L40 56 Q54 46 32 6Z" fill="#eef0f2"/>
    <ellipse cx="24" cy="20" rx="3" ry="5" fill="#fff" transform="rotate(30 24 20)"/>
    <path d="M22 38 L42 38 L44 58 L20 58Z" fill="#2e3b33"/>
    <path d="M36 38 L42 38 L44 58 L38 58Z" fill="#1f2a23"/>
    <g fill="#e9ecef"><ellipse cx="18" cy="30" rx="1.4" ry="1"/><ellipse cx="44" cy="28" rx="1.4" ry="1"/><ellipse cx="30" cy="26" rx="1.4" ry="1"/><ellipse cx="50" cy="42" rx="1.4" ry="1"/></g>`),
  // ドーナツ：ピンクの チョコが かかった わっかの ドーナツ
  donut: svg(`
    <circle cx="32" cy="33" r="18" fill="none" stroke="#c98a4b" stroke-width="18"/>
    <circle cx="32" cy="31" r="17" fill="none" stroke="#ff8fb8" stroke-width="15"/>
    <path d="M20 22 Q26 18 30 19" stroke="#ffc4da" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g stroke-width="2.4" stroke-linecap="round">
      <path d="M40 18 L43 20" stroke="#fff"/><path d="M47 30 L48 34" stroke="#7ec8f0"/><path d="M44 42 L41 44" stroke="#ffd34d"/>
      <path d="M30 46 L26 45" stroke="#fff"/><path d="M18 40 L16 37" stroke="#8fd6a8"/><path d="M16 28 L18 25" stroke="#ffd34d"/>
      <path d="M33 16 L36 16" stroke="#7ec8f0"/><path d="M47 24 L48 21" stroke="#8fd6a8"/><path d="M37 46 L40 47" stroke="#c9a6ef"/></g>`),
  // ソフトクリーム：コーンの うえに しろい くるくる クリーム
  "soft-cream": svg(`
    <path d="M20 34 L44 34 L33 62 Q32 63 31 62Z" fill="#e0a85a"/>
    <path d="M32 34 L44 34 L33 62 Q32 63 32 62Z" fill="#c98a3d"/>
    <path d="M24 38 L36 54 M30 36 L40 46 M38 36 L28 56 M44 38 L32 52 M22 40 L26 46" stroke="#b67a32" stroke-width="1.4"/>
    <path d="M14 34 Q14 26 22 26 L42 26 Q50 26 50 34 Q50 37 46 37 L18 37 Q14 37 14 34Z" fill="#ffffff"/>
    <path d="M18 26 Q18 18 26 18 L38 18 Q46 18 46 26Z" fill="#fbfbf7"/>
    <path d="M23 18 Q23 11 30 10 Q38 9 40 16 L40 18Z" fill="#ffffff"/>
    <path d="M30 10 Q32 4 38 4 Q36 8 36 11Z" fill="#ffffff"/>
    <path d="M42 26 Q50 26 50 34 Q50 37 46 37 L40 37 Q48 34 42 26Z M38 18 Q46 18 46 26 L42 26 Q44 20 38 18Z" fill="#e7e4dc"/>
    <ellipse cx="24" cy="30" rx="4" ry="1.6" fill="#fff" />`),
  // クッキー：まるい クッキーと チョコチップ
  cookie: svg(`
    <circle cx="32" cy="33" r="26" fill="#d9a35b"/>
    <path d="M32 7 A26 26 0 0 1 32 59 Q50 33 32 7Z" fill="#c48a43" opacity=".6"/>
    <circle cx="32" cy="33" r="21" fill="none" stroke="#e8bb76" stroke-width="2" opacity=".6"/>
    <g fill="#5d3a22"><circle cx="22" cy="22" r="3.6"/><circle cx="38" cy="18" r="3"/><circle cx="44" cy="34" r="3.8"/><circle cx="28" cy="34" r="3.2"/><circle cx="20" cy="44" r="3"/><circle cx="36" cy="47" r="3.6"/></g>
    <g fill="#8a5a36"><circle cx="21" cy="21" r="1.2"/><circle cx="43" cy="33" r="1.2"/><circle cx="35" cy="46" r="1.2"/></g>`),
  // カップケーキ：しましまの カップに ピンクの クリームと さくらんぼ
  cupcake: svg(`
    <path d="M14 34 L50 34 L45 60 L19 60Z" fill="#7ec8f0"/>
    <path d="M22 34 L24 60 M30 34 L30.5 60 M38 34 L37 60 M46 34 L42 60" stroke="#5aa9e6" stroke-width="3"/>
    <path d="M10 36 Q8 28 16 27 Q14 18 24 18 Q26 10 34 12 Q42 12 42 20 Q52 20 50 28 Q58 30 54 37Z" fill="#ffb3cf"/>
    <path d="M42 20 Q52 20 50 28 Q58 30 54 37 L44 37 Q52 30 44 28 Q48 22 42 20Z" fill="#ff8fb8"/>
    <path d="M16 28 Q20 26 24 28 M24 19 Q28 17 31 19" stroke="#ffd6e6" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M34 11 Q36 4 42 3" stroke="#5d8a3a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="33" cy="12" r="6" fill="#e53935"/><circle cx="31" cy="10" r="1.6" fill="#fff" opacity=".7"/>
    <g fill="#ffffff"><circle cx="22" cy="30" r="1.2"/><circle cx="38" cy="24" r="1.2"/><circle cx="46" cy="32" r="1.2"/><circle cx="30" cy="22" r="1.2"/></g>`),
  // ぺろぺろキャンディ：うずまきの まるい あめと ぼう
  lollipop: svg(`
    <rect x="29.5" y="36" width="5" height="26" rx="2.5" fill="#f2ece0"/>
    <circle cx="32" cy="26" r="22" fill="#ff8fb8"/>
    <path d="M32 26 Q32 22 36 22 Q41 23 40 28 Q39 34 32 34 Q24 33 24 26 Q24 16 34 16 Q46 17 46 28 Q45 40 32 42 Q18 41 16 28 Q16 10 32 8" stroke="#ffffff" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M32 4 A22 22 0 0 1 32 48 Q48 26 32 4Z" fill="#e2457d" opacity=".25"/>
    <path d="M26 44 Q32 50 38 44 L36 50 L28 50Z" fill="#7ec8f0"/>`),
  // ショートケーキ：いちごの のった さんかくの ケーキ 1きれ
  cake: svg(`
    <path d="M6 30 L40 20 L58 28 L24 40Z" fill="#fffdf8"/>
    <path d="M6 30 L24 40 L24 60 L6 50Z" fill="#f7e7c4"/>
    <path d="M24 40 L58 28 L58 48 L24 60Z" fill="#f2d79e"/>
    <path d="M6 37 L24 47 L24 52 L6 42Z" fill="#ffffff"/>
    <path d="M24 47 L58 35 L58 40 L24 52Z" fill="#ffffff"/>
    <g fill="#e53935"><circle cx="31" cy="48" r="2.2"/><circle cx="40" cy="45" r="2.2"/><circle cx="49" cy="42" r="2.2"/></g>
    <path d="M24 40 L58 28 L58 31 L24 43Z" fill="#fbf3e2"/>
    <path d="M40 30 Q28 26 30 18 Q32 12 40 14 Q48 12 50 18 Q52 26 40 30Z" fill="#e53935"/>
    <path d="M40 30 Q52 26 50 18 Q48 12 40 14 Q46 22 40 30Z" fill="#c62828"/>
    <path d="M33 15 Q37 17 40 12 Q43 17 47 15 Q44 9 40 9 Q36 9 33 15Z" fill="#43a047"/>
    <g fill="#ffe082"><ellipse cx="35" cy="20" rx="0.9" ry="1.3"/><ellipse cx="40" cy="22" rx="0.9" ry="1.3"/><ellipse cx="45" cy="20" rx="0.9" ry="1.3"/><ellipse cx="38" cy="26" rx="0.9" ry="1.3"/></g>`),
  // たんじょうびケーキ：ろうそくの たった まるい ケーキ
  "birthday-cake": svg(`
    <ellipse cx="32" cy="56" rx="28" ry="5" fill="#d8d2c4"/>
    <path d="M8 34 L8 52 Q8 58 32 58 Q56 58 56 52 L56 34Z" fill="#fff3e3"/>
    <path d="M40 34 L56 34 L56 52 Q56 57 40 58Z" fill="#f3dfc4"/>
    <path d="M8 44 Q8 50 32 50 Q56 50 56 44 L56 48 Q56 54 32 54 Q8 54 8 48Z" fill="#ff8fb8"/>
    <ellipse cx="32" cy="34" rx="24" ry="7" fill="#ffffff"/>
    <path d="M8 34 Q8 40 12 40 Q14 44 16 40 Q20 42 22 40 Q26 44 28 41 Q32 43 36 41 Q38 44 42 40 Q46 42 48 40 Q50 44 52 40 Q56 40 56 34Z" fill="#ffffff"/>
    <g fill="#e53935"><circle cx="16" cy="34" r="3"/><circle cx="48" cy="34" r="3"/><circle cx="32" cy="38" r="3"/></g>
    <rect x="19" y="16" width="4" height="16" rx="1" fill="#7ec8f0"/><rect x="30" y="13" width="4" height="20" rx="1" fill="#ffd34d"/><rect x="41" y="16" width="4" height="16" rx="1" fill="#c9a6ef"/>
    <g fill="#ff9f43"><path d="M21 6 Q25 11 21 14 Q17 11 21 6Z"/><path d="M32 3 Q36 8 32 11 Q28 8 32 3Z"/><path d="M43 6 Q47 11 43 14 Q39 11 43 6Z"/></g>
    <g fill="#ffe082"><ellipse cx="21" cy="11.5" rx="1.4" ry="2"/><ellipse cx="32" cy="8.5" rx="1.4" ry="2"/><ellipse cx="43" cy="11.5" rx="1.4" ry="2"/></g>`),
  // レモン：はしが とがった ラグビーボールがたの きいろい レモン（ななめ）
  lemon: svg(`
    <g transform="rotate(-35 32 34)">
      <path d="M4 34 Q8 30 12 30 Q18 16 32 16 Q46 16 52 30 Q56 30 60 34 Q56 38 52 38 Q46 52 32 52 Q18 52 12 38 Q8 38 4 34Z" fill="#ffe14d"/>
      <path d="M60 34 Q56 38 52 38 Q46 52 32 52 Q18 52 12 38 Q8 38 4 34 Q30 46 60 34Z" fill="#f5cc28"/>
      <ellipse cx="24" cy="25" rx="7" ry="3" fill="#fff8c4" opacity=".85"/>
      <g fill="#f5cf2a"><circle cx="38" cy="24" r=".9"/><circle cx="44" cy="30" r=".9"/><circle cx="30" cy="40" r=".9"/><circle cx="20" cy="34" r=".9"/></g>
    </g>
    <path d="M47 14 Q50 4 60 4 Q58 14 47 14Z" fill="#5fb547"/>`),
  // オレンジ：まるい こい オレンジいろの くだもの と はっぱ 2まい
  orange: svg(`
    <circle cx="32" cy="36" r="24" fill="#fb8c00"/>
    <path d="M32 12 A24 24 0 0 1 32 60 Q48 36 32 12Z" fill="#e65100" opacity=".45"/>
    <ellipse cx="22" cy="26" rx="6" ry="3.6" fill="#fff" opacity=".5" transform="rotate(-30 22 26)"/>
    <g fill="#ffa940"><circle cx="20" cy="40" r="1"/><circle cx="28" cy="48" r="1"/><circle cx="42" cy="44" r="1"/><circle cx="44" cy="28" r="1"/><circle cx="34" cy="30" r="1"/><circle cx="16" cy="32" r="1"/></g>
    <circle cx="32" cy="13" r="2.4" fill="#7a5230"/>
    <path d="M33 12 Q40 2 52 6 Q46 16 33 12Z" fill="#43a047"/>
    <path d="M31 12 Q24 2 14 6 Q20 14 31 12Z" fill="#5fb547"/>
    <path d="M34 11 Q42 7 48 7" stroke="#2e7d32" stroke-width="1" fill="none"/>`),
  // パックジュース：ストローの ささった かみパック
  "juice-box": svg(`
    <path d="M40 16 L44 2 L48 3" stroke="#ff8fb8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14 16 L38 16 L50 10 L26 10Z" fill="#fff3a0"/>
    <rect x="14" y="16" width="24" height="44" fill="#ffd34d"/>
    <path d="M38 16 L50 10 L50 54 L38 60Z" fill="#f2b81e"/>
    <rect x="17" y="28" width="18" height="22" rx="3" fill="#ffffff"/>
    <circle cx="26" cy="39" r="7" fill="#fb8c00"/>
    <path d="M26 32 L26 46 M19 39 L33 39 M21 34 L31 44 M31 34 L21 44" stroke="#ffb74d" stroke-width="1.2"/>
    <circle cx="26" cy="39" r="2" fill="#ffd8a0"/>
    <path d="M27 31 Q30 26 34 28 Q31 32 27 31Z" fill="#43a047"/>`),

  // ================= しぜん =================
  // よつばの クローバー：ハートの は 4まい
  clover: svg(`
    <path d="M32 34 Q36 48 44 60" stroke="#3f8f4a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    ${[0, 90, 180, 270].map((r) => `<g transform="rotate(${r} 32 32)"><path d="M32 30 Q22 26 20 16 Q20 8 26 8 Q31 8 32 14 Q33 8 38 8 Q44 8 44 16 Q42 26 32 30Z" fill="#5cbf5a"/>
      <path d="M32 30 Q42 26 44 16 Q44 8 38 8 Q42 18 32 30Z" fill="#43a047"/><path d="M32 28 L32 16" stroke="#9ad98f" stroke-width="1.4" stroke-linecap="round"/></g>`).join("")}
    <circle cx="32" cy="32" r="2.6" fill="#3f8f4a"/>`),
  // きのこ：あかい かさに しろい みずたま
  mushroom: svg(`
    <path d="M22 40 Q20 54 24 60 L40 60 Q44 54 42 40Z" fill="#fff3e3"/>
    <path d="M34 40 L42 40 Q44 54 40 60 L34 60Z" fill="#f1dfc6"/>
    <path d="M4 38 Q4 8 32 6 Q60 8 60 38 Q60 44 52 44 L12 44 Q4 44 4 38Z" fill="#e53935"/>
    <path d="M32 6 Q60 8 60 38 Q60 44 52 44 L44 44 Q56 36 52 24 Q46 10 32 6Z" fill="#c62828"/>
    <g fill="#ffffff"><circle cx="20" cy="22" r="5"/><circle cx="36" cy="15" r="4"/><circle cx="46" cy="30" r="5"/><circle cx="28" cy="34" r="4"/><circle cx="11" cy="35" r="3"/><circle cx="53" cy="19" r="2.6"/></g>`),
  // ひまわり：きいろい はなびらと ちゃいろの まんなか
  sunflower: svg(`
    <path d="M32 40 L32 62" stroke="#4caf50" stroke-width="4" stroke-linecap="round"/>
    <path d="M32 54 Q22 44 12 50 Q20 60 32 54Z" fill="#5fb547"/><path d="M32 50 Q44 40 54 46 Q46 56 32 50Z" fill="#4caf50"/>
    ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="32" cy="10" rx="5.5" ry="10" fill="${i % 2 ? "#ffc107" : "#ffd34d"}" transform="rotate(${i * 30} 32 26)"/>`).join("")}
    <circle cx="32" cy="26" r="10" fill="#7a4a24"/>
    <circle cx="32" cy="26" r="7" fill="#5d3519"/>
    <g fill="#8d5a2e"><circle cx="29" cy="23" r="1.2"/><circle cx="35" cy="24" r="1.2"/><circle cx="31" cy="29" r="1.2"/><circle cx="36" cy="29" r="1.2"/><circle cx="27" cy="27" r="1.2"/></g>`),
  // にじ：なないろの にじと りょうはしの くも
  rainbow: svg(`
    ${[["#ef5350", 26], ["#ff9f43", 22.5], ["#ffd34d", 19], ["#66bb6a", 15.5], ["#42a5f5", 12], ["#9575cd", 8.5]].map(([c, r]) => `<path d="M${32 - r} 46 A${r} ${r} 0 0 1 ${32 + r} 46" stroke="${c}" stroke-width="4" fill="none"/>`).join("")}
    ${puff(11, 47, 0.75)}${puff(53, 47, 0.75)}`),
  // ほし：きいろい まるっこい ほし
  star: svg(`
    ${star(32, 34, 26, 12, "#ffd84d", 7)}
    <path d="M32 12 L36.5 24 L32 34Z M10 26 L21 26 L32 34Z" fill="#ffe680" opacity=".8"/>
    <path d="M32 34 L49 54 L45 40 L54 26 L42 26Z" fill="#f5b21f" opacity=".5"/>`),
  // つき：きいろい みかづき
  moon: svg(`
    <path d="M40 4 Q14 8 12 32 Q14 56 40 60 Q50 60 56 54 Q32 54 28 32 Q32 10 56 10 Q50 4 40 4Z" fill="#ffd84d"/>
    <path d="M40 60 Q50 60 56 54 Q32 54 28 32 Q26 46 40 60Z" fill="#f5b21f" opacity=".7"/>
    <path d="M22 18 Q18 26 18 32" stroke="#fff1a8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g fill="#f2c94c" opacity=".7"><circle cx="20" cy="40" r="2"/><circle cx="26" cy="48" r="1.4"/></g>`),
  // たいよう：まるい たいようと ひかりの せん（かお なし）
  sun: svg(`
    ${rays(32, 32, 21, 29, 12, "#ffb627", 4.5)}
    <circle cx="32" cy="32" r="17" fill="#ffd34d"/>
    <path d="M32 15 A17 17 0 0 1 32 49 Q44 32 32 15Z" fill="#ffb627" opacity=".5"/>
    <ellipse cx="25" cy="24" rx="5" ry="3" fill="#fff6c2" opacity=".8" transform="rotate(-35 25 24)"/>`),
  // ゆきだるま：ふたつの ゆきだまと あかい マフラー
  snowman: svg(`
    <circle cx="32" cy="45" r="17" fill="#ffffff"/>
    <path d="M32 28 A17 17 0 0 1 32 62 Q46 45 32 28Z" fill="#dfe9f3"/>
    <circle cx="32" cy="21" r="12" fill="#ffffff"/>
    <path d="M32 9 A12 12 0 0 1 32 33 Q42 21 32 9Z" fill="#dfe9f3"/>
    <path d="M22 9 Q22 2 32 2 Q42 2 42 9 Q42 12 32 12 Q22 12 22 9Z" fill="#3c79d6"/><circle cx="32" cy="2.6" r="2.4" fill="#ffffff"/>
    <circle cx="27.5" cy="19" r="1.9" fill="#1d1d1d"/><circle cx="36.5" cy="19" r="1.9" fill="#1d1d1d"/>
    <circle cx="28" cy="18.4" r=".6" fill="#fff"/><circle cx="37" cy="18.4" r=".6" fill="#fff"/>
    <path d="M32 22 L40 24 L32 25.4Z" fill="#ff8a1c"/>
    <path d="M20 31 Q32 36 44 31 L44 35 Q32 40 20 35Z" fill="#e53935"/>
    <path d="M38 35 L42 46 L36 46 L34 36Z" fill="#c62828"/>
    <g fill="#5d4037"><circle cx="32" cy="43" r="1.8"/><circle cx="32" cy="50" r="1.8"/></g>`),
  // なみ：くるっと まく あおい なみと しろい あわ
  wave: svg(`
    <path d="M4 58 Q4 30 22 16 Q36 6 50 10 Q60 14 58 24 Q56 32 48 30 Q44 22 36 24 Q28 28 30 38 Q34 50 60 50 L60 58Z" fill="#3c8fd8"/>
    <path d="M4 58 Q8 40 18 30 Q14 46 30 56 L60 58Z" fill="#2c74b8"/>
    <path d="M50 10 Q60 14 58 24 Q56 32 48 30 Q50 24 46 18 Q42 14 34 14 Q42 8 50 10Z" fill="#7ec8f0"/>
    <path d="M30 38 Q34 50 60 50 L60 54 Q38 56 30 38Z" fill="#7ec8f0"/>
    <g fill="#ffffff"><circle cx="50" cy="30" r="3"/><circle cx="56" cy="27" r="2.6"/><circle cx="44" cy="27" r="2.2"/><circle cx="59" cy="22" r="2"/></g>`),
  // き：みどりの まるい き（もりの しるし）
  tree: svg(`
    <path d="M28 40 L36 40 L37 60 L27 60Z" fill="#8d6038"/>
    <path d="M32 40 L36 40 L37 60 L32 60Z" fill="#75502e"/>
    <circle cx="32" cy="26" r="22" fill="#5cbf5a"/>
    <path d="M32 4 A22 22 0 0 1 32 48 Q48 26 32 4Z" fill="#43a047" opacity=".7"/>
    <circle cx="23" cy="18" r="5" fill="#8fd88a" opacity=".8"/>`),
  // クリスマスツリー：みどりの もみの きと ほし と かざり
  "xmas-tree": svg(`
    <rect x="28" y="52" width="8" height="9" fill="#8d6038"/>
    <path d="M32 14 L46 30 L18 30Z" fill="#43a047"/>
    <path d="M32 22 L50 42 L14 42Z" fill="#3c9a42"/>
    <path d="M32 32 L56 54 L8 54Z" fill="#2e8b3a"/>
    <path d="M32 14 L46 30 L38 30Z M32 22 L50 42 L42 42Z M32 32 L56 54 L46 54Z" fill="#256f2f" opacity=".6"/>
    <path d="M22 37 Q32 41 44 35 M16 50 Q30 52 48 46" stroke="#ffd34d" stroke-width="1.8" fill="none"/>
    <g><circle cx="27" cy="27" r="2.4" fill="#e53935"/><circle cx="38" cy="29" r="2.2" fill="#7ec8f0"/><circle cx="24" cy="44" r="2.6" fill="#7ec8f0"/><circle cx="40" cy="40" r="2.6" fill="#e53935"/><circle cx="34" cy="49" r="2.4" fill="#ffd34d"/><circle cx="16" cy="52" r="2" fill="#e53935"/><circle cx="48" cy="52" r="2.2" fill="#ff8fb8"/></g>
    ${star(32, 11, 9, 4, "#ffd34d", 2.4)}`),
  // そら：はれの そら（たいようと しろい くも）
  sky: svg(`
    ${rays(40, 24, 15, 21, 10, "#ffb627", 3.6)}
    <circle cx="40" cy="24" r="12" fill="#ffd34d"/>
    <ellipse cx="35" cy="19" rx="3.6" ry="2.2" fill="#fff6c2" opacity=".8" transform="rotate(-35 35 19)"/>
    <g transform="translate(26 44) scale(1.5)">
      <ellipse cx="0" cy="4" rx="15" ry="5" fill="#cfe2f3"/>
      <circle cx="-8" cy="0" r="6" fill="#fff"/><circle cx="1" cy="-5" r="8.5" fill="#fff"/><circle cx="10" cy="0" r="6" fill="#fff"/>
      <rect x="-14" y="0" width="30" height="6" rx="3" fill="#fff"/></g>`),
};
