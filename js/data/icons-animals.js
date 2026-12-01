// どうぶつ・いきもの（と じょおう・はな）の オリジナル アイコン（SVG）。えもじの かわりに つかう。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// くろい め ＋ しろい ひかり
const eye = (x, y, r = 2.8) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1d1d"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.38}" r="${r * 0.38}" fill="#fff"/>`;
// ほっぺ
const cheeks = (x1, x2, y, r = 3.6, c = "#ff8fa3") =>
  `<circle cx="${x1}" cy="${y}" r="${r}" fill="${c}" opacity=".55"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${c}" opacity=".55"/>`;

// うまの あたま（よこがお・ひだりむき）。うまと ユニコーンで つかう
const horseHead = ({ body, shade, muzzle, mane, ear, horn = "" }) => `
    <path d="M44 8 Q56 18 59 40 Q60 52 58 60 L46 60 Q46 50 42 44 Z" fill="${mane}"/>
    <path d="M40 4 L46 16 L36 15 Z" fill="${body}"/><path d="M40.5 8 L43 14 L38.5 14 Z" fill="${ear}"/>
    <path d="M38 12 Q24 11 18 24 L9 40 Q5 49 12 53 Q19 57 25 50 L30 45 Q34 51 35 60 L54 60 Q56 34 48 20 Q44 12 38 12 Z" fill="${body}"/>
    <path d="M48 20 Q56 34 54 60 L46 60 Q50 40 44 24 Z" fill="${shade}"/>
    <path d="M9 40 Q5 49 12 53 Q19 57 25 50 L28 46 Q20 44 13 37 Z" fill="${muzzle}"/>
    <ellipse cx="12" cy="45" rx="1.8" ry="2.4" fill="#5a3a2a" transform="rotate(-25 12 45)"/>
    <path d="M15 51 Q19 52 21 49" stroke="#5a3a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${eye(29, 26, 3.2)}${horn}`;

export const ANIMAL_ICONS = {
  // いぬ：たれみみの 子いぬの かお
  dog: svg(`
    <circle cx="32" cy="34" r="22" fill="#f0c48a"/>
    <path d="M32 12 A22 22 0 0 1 32 56 Q48 34 32 12Z" fill="#e2b077" opacity=".7"/>
    <circle cx="41" cy="29" r="7.5" fill="#c98a50"/>
    <ellipse cx="11" cy="34" rx="8" ry="15" fill="#a8693a" transform="rotate(18 11 34)"/>
    <ellipse cx="53" cy="34" rx="8" ry="15" fill="#a8693a" transform="rotate(-18 53 34)"/>
    <ellipse cx="32" cy="45" rx="12" ry="9" fill="#fff6e8"/>
    <path d="M29 48 Q32 57 35 48Z" fill="#ff7a90"/>
    <path d="M32 42 V46 M32 46 Q28 50 25 47 M32 46 Q36 50 39 47" stroke="#3a2618" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <ellipse cx="32" cy="40" rx="4.6" ry="3.3" fill="#2d1d12"/><ellipse cx="30.8" cy="39" rx="1.4" ry=".9" fill="#fff" opacity=".8"/>
    ${eye(24, 30)}${eye(41, 30)}`),
  // ねこ：とがった みみの はいいろ ねこの かお
  cat: svg(`
    <path d="M9 30 L11 5 L30 17Z M55 30 L53 5 L34 17Z" fill="#a3adb8"/>
    <path d="M14 22 L15 11 L24 17Z M50 22 L49 11 L40 17Z" fill="#ffb3c1"/>
    <ellipse cx="32" cy="37" rx="25" ry="21" fill="#a3adb8"/>
    <path d="M32 16 Q60 18 56 42 Q50 56 32 58 Q48 46 32 16Z" fill="#949eaa" opacity=".6"/>
    <path d="M27 18 L28 25 M32 17 V25 M37 18 L36 25" stroke="#7d8794" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="32" cy="46" rx="10" ry="7" fill="#eef1f4"/>
    ${eye(22, 35, 3.2)}${eye(42, 35, 3.2)}
    <path d="M29 41 L35 41 L32 44.5Z" fill="#ff8fa3"/>
    <path d="M32 44 Q29 48 26 46 M32 44 Q35 48 38 46" stroke="#4a4f57" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M15 41 L4 39 M15 45 L5 48 M49 41 L60 39 M49 45 L59 48" stroke="#5c6470" stroke-width="1.6" stroke-linecap="round"/>`),
  // うさぎ：ながい みみの しろい うさぎの かお
  rabbit: svg(`
    <ellipse cx="22" cy="18" rx="7" ry="16" fill="#f8f4f1" transform="rotate(-10 22 18)"/>
    <ellipse cx="42" cy="18" rx="7" ry="16" fill="#f8f4f1" transform="rotate(10 42 18)"/>
    <ellipse cx="22" cy="19" rx="3.5" ry="11" fill="#ffb3c1" transform="rotate(-10 22 19)"/>
    <ellipse cx="42" cy="19" rx="3.5" ry="11" fill="#ffb3c1" transform="rotate(10 42 19)"/>
    <ellipse cx="32" cy="43" rx="21" ry="18" fill="#f8f4f1"/>
    <path d="M32 25 Q58 28 52 46 Q46 60 32 61 Q46 48 32 25Z" fill="#ece5e1" opacity=".6"/>
    ${eye(24, 41, 3)}${eye(40, 41, 3)}${cheeks(18, 46, 49)}
    <ellipse cx="32" cy="47" rx="2.8" ry="2" fill="#ff7a90"/>
    <path d="M32 49 Q29 53 26.5 51 M32 49 Q35 53 37.5 51" stroke="#8a7a74" stroke-width="1.5" fill="none" stroke-linecap="round"/>`),
  // コアラ：まるい ふわふわの みみと おおきな はな
  koala: svg(`
    <circle cx="11" cy="24" r="10" fill="#9aa1aa"/><circle cx="53" cy="24" r="10" fill="#9aa1aa"/>
    <circle cx="11" cy="25" r="6" fill="#f1f3f5"/><circle cx="53" cy="25" r="6" fill="#f1f3f5"/>
    <ellipse cx="32" cy="38" rx="21" ry="20" fill="#9aa1aa"/>
    <path d="M32 18 Q58 22 52 42 Q46 58 32 58 Q46 44 32 18Z" fill="#868e96" opacity=".6"/>
    <ellipse cx="32" cy="50" rx="10" ry="6" fill="#ced4da"/>
    ${eye(22, 35)}${eye(42, 35)}
    <path d="M26 38 Q26 33 32 33 Q38 33 38 38 Q38 47 32 47 Q26 47 26 38Z" fill="#343a40"/>
    <ellipse cx="30" cy="36" rx="1.6" ry="2.2" fill="#fff" opacity=".5"/>
    <path d="M29 51 Q32 53.5 35 51" stroke="#495057" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  // トラ：しまもようの オレンジの かお
  tiger: svg(`
    <circle cx="14" cy="15" r="8" fill="#f59f3a"/><circle cx="50" cy="15" r="8" fill="#f59f3a"/>
    <circle cx="14" cy="15" r="4" fill="#3b2a1e"/><circle cx="50" cy="15" r="4" fill="#3b2a1e"/>
    <circle cx="32" cy="36" r="24" fill="#f59f3a"/>
    <path d="M32 12 A24 24 0 0 1 32 60 Q50 36 32 12Z" fill="#e8892a" opacity=".6"/>
    <path d="M26 13 Q29 18 26 23 M32 12 V21 M38 13 Q35 18 38 23 M9 30 L18 32 M9 38 L17 38 M55 30 L46 32 M55 38 L47 38" stroke="#3b2a1e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="26.5" cy="46" rx="7.5" ry="6.5" fill="#fff"/><ellipse cx="37.5" cy="46" rx="7.5" ry="6.5" fill="#fff"/>
    <ellipse cx="32" cy="51" rx="5" ry="4" fill="#fff"/>
    ${eye(24, 32)}${eye(40, 32)}
    <path d="M28 40 L36 40 L32 44Z" fill="#c4505a"/>
    <path d="M32 44 V46 M32 46 Q28.5 50 26 48 M32 46 Q35.5 50 38 48" stroke="#3b2a1e" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  // うし：しろと くろの もようの うしの かお
  cow: svg(`
    <path d="M19 15 Q13 8 18 3 Q20 9 25 12Z M45 15 Q51 8 46 3 Q44 9 39 12Z" fill="#f2e3c0"/>
    <ellipse cx="9" cy="27" rx="8" ry="4.5" fill="#fbfaf7" transform="rotate(20 9 27)"/>
    <ellipse cx="55" cy="27" rx="8" ry="4.5" fill="#fbfaf7" transform="rotate(-20 55 27)"/>
    <ellipse cx="9" cy="27" rx="4.5" ry="2.2" fill="#ffb3c1" transform="rotate(20 9 27)"/>
    <ellipse cx="55" cy="27" rx="4.5" ry="2.2" fill="#ffb3c1" transform="rotate(-20 55 27)"/>
    <rect x="13" y="10" width="38" height="42" rx="17" fill="#fbfaf7"/>
    <path d="M42 12 Q51 14 51 26 L51 34 Q46 30 46 22 Q40 22 38 16Z" fill="#3d3a38"/>
    <ellipse cx="17" cy="38" rx="3.5" ry="6" fill="#3d3a38"/>
    ${eye(24, 29)}${eye(40, 29)}
    <ellipse cx="32" cy="48" rx="17" ry="11" fill="#f7b6c2"/>
    <ellipse cx="25.5" cy="48" rx="2.6" ry="3.4" fill="#d9748a"/><ellipse cx="38.5" cy="48" rx="2.6" ry="3.4" fill="#d9748a"/>
    <path d="M28 54.5 Q32 57 36 54.5" stroke="#d9748a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  // ぶた：ピンクの まるい かおと はな
  pig: svg(`
    <path d="M11 26 L9 6 L27 15Z M53 26 L55 6 L37 15Z" fill="#f598ac"/>
    <circle cx="32" cy="36" r="23" fill="#ffb3c1"/>
    <path d="M32 13 A23 23 0 0 1 32 59 Q48 36 32 13Z" fill="#f9a3b5" opacity=".8"/>
    ${eye(22, 30)}${eye(42, 30)}${cheeks(15, 49, 41, 4, "#f76d8b")}
    <ellipse cx="32" cy="42" rx="10.5" ry="7.5" fill="#ff8fa8"/>
    <ellipse cx="28" cy="42" rx="2" ry="3.2" fill="#d9607a"/><ellipse cx="36" cy="42" rx="2" ry="3.2" fill="#d9607a"/>
    <path d="M28 53 Q32 56 36 53" stroke="#d9607a" stroke-width="1.7" fill="none" stroke-linecap="round"/>`),
  // かえる：めが ぽこっと でた みどりの かえる
  frog: svg(`
    <circle cx="18" cy="20" r="11" fill="#6cc24a"/><circle cx="46" cy="20" r="11" fill="#6cc24a"/>
    <ellipse cx="32" cy="40" rx="28" ry="19" fill="#6cc24a"/>
    <path d="M10 48 Q32 62 54 48 Q50 58 32 59 Q14 58 10 48Z" fill="#58a83a"/>
    <circle cx="18" cy="19" r="7" fill="#fff"/><circle cx="46" cy="19" r="7" fill="#fff"/>
    ${eye(18, 20, 4)}${eye(46, 20, 4)}
    <circle cx="29" cy="33" r="1.2" fill="#2f6b1e"/><circle cx="35" cy="33" r="1.2" fill="#2f6b1e"/>
    <path d="M15 40 Q32 54 49 40" stroke="#2f6b1e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${cheeks(11, 53, 42, 4)}`),
  // さる：ちゃいろの かおと はだいろの おめん
  monkey: svg(`
    <circle cx="10" cy="34" r="7.5" fill="#9a6136"/><circle cx="54" cy="34" r="7.5" fill="#9a6136"/>
    <circle cx="10" cy="34" r="4.5" fill="#f2c9a0"/><circle cx="54" cy="34" r="4.5" fill="#f2c9a0"/>
    <circle cx="32" cy="33" r="23" fill="#9a6136"/>
    <path d="M27 11 Q32 3 37 11" fill="#9a6136"/>
    <path d="M32 23 Q22 15 16 25 Q12 35 18 43 Q24 55 32 55 Q40 55 46 43 Q52 35 48 25 Q42 15 32 23Z" fill="#f2c9a0"/>
    ${eye(25, 31)}${eye(39, 31)}
    <circle cx="30" cy="40" r="1.3" fill="#6b3f22"/><circle cx="34" cy="40" r="1.3" fill="#6b3f22"/>
    <path d="M25 45 Q32 51 39 45" stroke="#6b3f22" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ${cheeks(20, 44, 41, 3, "#f08a7a")}`),
  // ひよこ：まるい きいろの ひよこ
  chick: svg(`
    <path d="M30 15 Q27 7 31 3 Q32 9 34 7 Q37 12 34 15Z" fill="#fab005"/>
    <path d="M23 54 V60 M19 61 H27 M41 54 V60 M37 61 H45" stroke="#ff922b" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="32" cy="35" r="22" fill="#ffd43b"/>
    <path d="M32 13 A22 22 0 0 1 32 57 Q48 35 32 13Z" fill="#fcc419" opacity=".8"/>
    <ellipse cx="11" cy="40" rx="5" ry="8" fill="#fab005" transform="rotate(25 11 40)"/>
    <ellipse cx="53" cy="40" rx="5" ry="8" fill="#fab005" transform="rotate(-25 53 40)"/>
    ${eye(24, 31)}${eye(40, 31)}${cheeks(19, 45, 39)}
    <path d="M27 36 L32 33 L37 36 L32 41Z" fill="#ff922b"/>`),
  // くじら：しおを ふく あおい くじら
  whale: svg(`
    <path d="M24 17 V9 M24 11 Q19 4 14 7 M24 11 Q29 4 34 7" stroke="#74c0fc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M40 36 Q50 36 53 26 L48 17 Q55 19 57 24 Q59 17 63 15 Q63 27 56 33 Q50 43 40 45Z" fill="#4263eb"/>
    <path d="M4 38 Q4 19 25 19 Q42 19 47 35 Q48 40 46 44 Q40 54 24 54 Q4 54 4 38Z" fill="#4c6ef5"/>
    <path d="M5 42 Q9 54 25 54 Q40 54 46 44 Q26 50 5 42Z" fill="#dbe4ff"/>
    <path d="M26 44 Q30 50 36 48 Q32 44 26 44Z" fill="#4263eb"/>
    ${eye(16, 33, 2.8)}
    <path d="M8 40 Q13 44 19 41" stroke="#2b3a8c" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="20" cy="38" r="2.8" fill="#ff8fa3" opacity=".5"/>`),
  // たこ：あかい まるい あたまと くねくねの あし
  octopus: svg(`
    <path d="M17 36 Q12 49 5 52 M24 40 Q22 52 16 58 M32 41 Q32 52 31 60 M40 40 Q42 52 48 58 M47 36 Q52 49 59 52" stroke="#f76b6b" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g fill="#ffc9c9"><circle cx="11" cy="48" r="1.3"/><circle cx="21" cy="52" r="1.3"/><circle cx="31.6" cy="52" r="1.3"/><circle cx="43" cy="52" r="1.3"/><circle cx="53" cy="48" r="1.3"/></g>
    <ellipse cx="32" cy="24" rx="21" ry="19" fill="#ff6b6b"/>
    <path d="M32 5 A21 19 0 0 1 32 43 Q48 24 32 5Z" fill="#f03e3e" opacity=".35"/>
    <ellipse cx="23" cy="13" rx="5" ry="3" fill="#fff" opacity=".4" transform="rotate(-25 23 13)"/>
    ${eye(24, 25, 3)}${eye(40, 25, 3)}${cheeks(17, 47, 32)}
    <ellipse cx="32" cy="34" rx="3.2" ry="2.6" fill="#c92a2a"/>`),
  // ちょうちょ：むらさきと ピンクの はね
  butterfly: svg(`
    <path d="M30 13 Q27 5 21 4 M34 13 Q37 5 43 4" stroke="#5c3d2e" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="21" cy="4" r="2.2" fill="#5c3d2e"/><circle cx="43" cy="4" r="2.2" fill="#5c3d2e"/>
    <path d="M31 26 Q20 6 8 12 Q0 18 6 30 Q12 38 31 34Z" fill="#9775fa"/>
    <path d="M33 26 Q44 6 56 12 Q64 18 58 30 Q52 38 33 34Z" fill="#9775fa"/>
    <path d="M31 34 Q14 34 12 46 Q12 56 22 54 Q30 52 31 40Z" fill="#f783ac"/>
    <path d="M33 34 Q50 34 52 46 Q52 56 42 54 Q34 52 33 40Z" fill="#f783ac"/>
    <circle cx="16" cy="22" r="4.5" fill="#ffe066"/><circle cx="48" cy="22" r="4.5" fill="#ffe066"/>
    <circle cx="21" cy="46" r="3" fill="#fff"/><circle cx="43" cy="46" r="3" fill="#fff"/>
    <ellipse cx="32" cy="35" rx="3.6" ry="17" fill="#5c3d2e"/>
    <circle cx="32" cy="16" r="5" fill="#5c3d2e"/>`),
  // てんとうむし：あかに くろい ほしの てんとうむし（うえから みた え）
  ladybug: svg(`
    <path d="M28 8 Q25 3 21 3 M36 8 Q39 3 43 3" stroke="#1d1d1d" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M10 30 L5 27 M9 40 L4 41 M11 50 L6 54 M54 30 L59 27 M55 40 L60 41 M53 50 L58 54" stroke="#1d1d1d" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="32" cy="17" r="11" fill="#2b2b2b"/>
    <circle cx="27" cy="14" r="3" fill="#fff"/><circle cx="37" cy="14" r="3" fill="#fff"/>
    <circle cx="27.5" cy="14.5" r="1.6" fill="#1d1d1d"/><circle cx="36.5" cy="14.5" r="1.6" fill="#1d1d1d"/>
    <circle cx="32" cy="39" r="22" fill="#f03e3e"/>
    <path d="M32 17 A22 22 0 0 1 32 61 Z" fill="#e03131"/>
    <path d="M32 18 V60" stroke="#1d1d1d" stroke-width="2.2"/>
    <circle cx="21" cy="31" r="5" fill="#1d1d1d"/><circle cx="43" cy="31" r="5" fill="#1d1d1d"/>
    <circle cx="20" cy="47" r="4.5" fill="#1d1d1d"/><circle cx="44" cy="47" r="4.5" fill="#1d1d1d"/>
    <ellipse cx="22" cy="23" rx="4" ry="2.2" fill="#fff" opacity=".45" transform="rotate(-30 22 23)"/>`),
  // かめ：こうらの もようが ある みどりの かめ（よこから）
  turtle: svg(`<g transform="translate(0 4)">
    <path d="M14 38 Q8 36 6 32" stroke="#94c96a" stroke-width="7" stroke-linecap="round"/>
    <circle cx="10" cy="30" r="8.5" fill="#94c96a"/>
    ${eye(8, 28, 2.4)}
    <path d="M4 33 Q7 35 10 34" stroke="#4d7a2e" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <circle cx="11" cy="34" r="2" fill="#ff8fa3" opacity=".55"/>
    <path d="M58 40 L63 42 L58 44Z" fill="#94c96a"/>
    <ellipse cx="22" cy="46" rx="5.5" ry="7" fill="#94c96a"/><ellipse cx="48" cy="46" rx="5.5" ry="7" fill="#94c96a"/>
    <path d="M14 42 Q14 14 37 14 Q60 14 60 42Z" fill="#3f8f3a"/>
    <path d="M37 14 Q60 14 60 42 L46 42 Q50 24 37 14Z" fill="#357a31"/>
    <path d="M30 22 L44 22 L48 32 L44 42 L30 42 L26 32Z" fill="#5fb04f"/>
    <path d="M20 30 L24 26 L26 32 L24 40 L18 40 Q18 34 20 30Z M50 26 L54 30 Q57 35 57 40 L50 40 L48 32Z" fill="#5fb04f"/>
    <rect x="12" y="40" width="50" height="6" rx="3" fill="#2f6f2a"/></g>`),
  // ユニコーン：きんいろの つのと パステルの たてがみの しろい うま
  unicorn: svg(horseHead({
    body: "#fbf8f5", shade: "#ebe3ee", muzzle: "#f6dfe6", ear: "#ffc9d6", mane: "#c5a3f5",
    horn: `<path d="M44 8 Q51 14 55 26 Q58 34 59 44" stroke="#ff9cc0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M51 22 Q57 32 58 50" stroke="#8fd3f5" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M30 15 L23 2 L36 13Z" fill="#fcc419"/>
    <path d="M26.5 8 L32 10.5 M28.5 11.5 L33.5 13" stroke="#f59f00" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="24" cy="32" r="3" fill="#ff8fa3" opacity=".5"/>`,
  })),
  // うま：ちゃいろの うまの あたま（よこがお）
  horse: svg(horseHead({
    body: "#b5733f", shade: "#9c5f30", muzzle: "#d9a06e", ear: "#8a522a", mane: "#4a2f1d",
    horn: `<path d="M38 12 Q34 15 34 20 Q30 14 25 15 Q30 10 38 12Z" fill="#4a2f1d"/>`,
  })),
  // さかな：シンプルな あおい さかな
  fish: svg(`
    <path d="M42 32 L60 16 Q57 32 60 48Z" fill="#339af0"/>
    <path d="M18 20 Q28 9 38 20Z" fill="#339af0"/>
    <ellipse cx="27" cy="32" rx="23" ry="15" fill="#4dabf7"/>
    <path d="M6 36 Q20 48 44 38 Q40 47 27 47 Q12 47 6 36Z" fill="#a5d8ff"/>
    <path d="M22 22 Q17 32 22 42" stroke="#339af0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M30 28 Q33 31 30 34 M37 26 Q40 29 37 32 M36 34 Q39 37 36 40" stroke="#339af0" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ${eye(13, 29, 3.2)}
    <path d="M5 35 Q8 37 11 35.5" stroke="#1c5f99" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  // じょおう：おうかんを かぶった やさしい おんなの ひとの かお
  queen: svg(`
    <path d="M10 40 Q8 16 32 16 Q56 16 54 40 Q56 54 52 60 L12 60 Q8 54 10 40Z" fill="#8d5524"/>
    <path d="M14 62 Q18 52 32 53 Q46 52 50 62Z" fill="#9775fa"/>
    <rect x="28" y="48" width="8" height="7" fill="#f6c9a6"/>
    <ellipse cx="32" cy="37" rx="15" ry="16" fill="#fde0c5"/>
    <path d="M17 34 Q17 20 32 20 Q47 20 47 34 Q41 26 32 27 Q23 26 17 34Z" fill="#8d5524"/>
    <path d="M17 22 L15 7 L24 14 L32 3 L40 14 L49 7 L47 22Z" fill="#fcc419"/>
    <path d="M17 19 H47 L47 22 H17Z" fill="#f59f00"/>
    <circle cx="15" cy="7" r="2" fill="#fcc419"/><circle cx="32" cy="3.5" r="2" fill="#fcc419"/><circle cx="49" cy="7" r="2" fill="#fcc419"/>
    <circle cx="32" cy="14" r="2.8" fill="#e03131"/><circle cx="24" cy="17" r="1.8" fill="#4dabf7"/><circle cx="40" cy="17" r="1.8" fill="#4dabf7"/>
    ${eye(26, 37, 2.4)}${eye(38, 37, 2.4)}
    <path d="M22.5 34 L21 32.5 M41.5 34 L43 32.5" stroke="#1d1d1d" stroke-width="1.3" stroke-linecap="round"/>
    ${cheeks(22, 42, 43, 3)}
    <path d="M28 45 Q32 49 36 45" stroke="#e03131" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  // はな：はなを ゆびで さしている こどもの かお
  nose: svg(`
    <circle cx="8" cy="34" r="5" fill="#f6c9a6"/><circle cx="52" cy="34" r="5" fill="#f6c9a6"/>
    <circle cx="30" cy="32" r="22" fill="#fde0c5"/>
    <path d="M8 30 Q7 8 30 8 Q53 8 52 30 Q46 17 34 18 Q31 22 24 20 Q14 20 8 30Z" fill="#5c3d2e"/>
    ${eye(21, 28, 2.6)}${eye(39, 28, 2.6)}${cheeks(15, 45, 40, 3.4)}
    <ellipse cx="30" cy="36" rx="5.5" ry="5" fill="#f4a98a"/>
    <ellipse cx="28.3" cy="34.3" rx="1.8" ry="1.4" fill="#fff" opacity=".75"/>
    <path d="M24 46 Q30 50 36 46" stroke="#c2410c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M51 53 L39 40" stroke="#e8a06e" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M51 53 L39.5 40.5" stroke="#f2b48a" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="39.6" cy="40.6" rx="1.8" ry="1.4" fill="#fde6d8" transform="rotate(45 39.6 40.6)"/>
    <path d="M45 50 Q44 60 52 61 Q60 61 60 53 Q60 46 52 46 Q46 46 45 50Z" fill="#f2b48a"/>
    <path d="M48 52 H55 M48 55.5 H55" stroke="#d98a5c" stroke-width="1.4" stroke-linecap="round"/>`),
};
