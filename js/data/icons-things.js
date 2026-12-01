// もの の アイコン（のりもの・がっき・おもちゃ など）。のりものは すすむ むき（みぎ）を むく
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// くるまの タイヤ（くろい わ と はいいろの まんなか）
const wheel = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#333"/><circle cx="${x}" cy="${y}" r="${r * 0.43}" fill="#bbb"/>`;

export const THING_ICONS = {
  // ロケット：みぎうえに むかって とぶ ロケット
  rocket: svg(`<g transform="translate(32 32) rotate(45) scale(1.1) translate(-32 -33)">
    <path d="M27 44 Q32 64 37 44Z" fill="#ff9800"/><path d="M29.5 44 Q32 56 34.5 44Z" fill="#ffd34d"/>
    <path d="M22 30 L13 46 L23 43Z" fill="#e53935"/><path d="M42 30 L51 46 L41 43Z" fill="#c62828"/>
    <rect x="25" y="40" width="14" height="5" rx="1.5" fill="#5b6573"/>
    <path d="M32 3 Q45 14 42 42 L22 42 Q19 14 32 3Z" fill="#eef1f5"/>
    <path d="M32 3 Q45 14 42 42 L35 42 Q39 16 32 3Z" fill="#d3d9e2"/>
    <path d="M32 3 Q39 8 41.5 17 L22.5 17 Q25 8 32 3Z" fill="#e53935"/>
    <path d="M32 3 Q39 8 41.5 17 L36 17 Q35 9 32 3Z" fill="#c62828"/>
    <circle cx="32" cy="27" r="6.5" fill="#9fb3c8"/><circle cx="32" cy="27" r="4.6" fill="#3c79d6"/>
    <circle cx="30.4" cy="25.4" r="1.4" fill="#d6f0ff"/></g>`),

  // きかんしゃ：けむりを だして みぎへ はしる じょうき きかんしゃ
  train: svg(`
    <circle cx="40" cy="7" r="4" fill="#e6e6e6"/><circle cx="32" cy="5" r="3" fill="#ececec"/>
    <path d="M44 25 L42 11 L52 11 L50 25Z" fill="#333c48"/>
    <rect x="22" y="24" width="35" height="20" rx="4" fill="#3c79d6"/><rect x="22" y="37" width="35" height="7" fill="#2f63b5"/>
    <path d="M32 24 L32 44 M42 24 L42 44" stroke="#2f63b5" stroke-width="2"/>
    <ellipse cx="36" cy="24" rx="4" ry="3" fill="#f2c94c"/>
    <rect x="5" y="14" width="21" height="31" rx="2" fill="#e53935"/><rect x="5" y="38" width="21" height="7" fill="#c62828"/>
    <rect x="3" y="10" width="25" height="6" rx="2" fill="#333c48"/>
    <rect x="9" y="19" width="13" height="11" rx="2" fill="#d6f0ff"/>
    <circle cx="57" cy="30" r="3" fill="#fff6b0"/>
    <rect x="3" y="44" width="55" height="4" rx="1" fill="#333c48"/><path d="M56 44 L62 53 L54 53Z" fill="#5b6573"/>
    <circle cx="16" cy="50" r="9" fill="#333"/><circle cx="16" cy="50" r="3.6" fill="#bbb"/>
    ${wheel(35, 54, 6)}${wheel(49, 54, 6)}
    <path d="M16 50 L49 54" stroke="#c9ced6" stroke-width="2.2" stroke-linecap="round"/>`),

  // しょうぼうしゃ：はしごを のせた あかい くるま（みぎむき）
  "fire-truck": svg(`
    <rect x="4" y="22" width="39" height="24" rx="2" fill="#e53935"/>
    <path d="M42 46 L42 18 Q42 15 45 15 L52 15 Q55 15 57 19 L60 29 Q61 31 61 34 L61 46Z" fill="#e53935"/>
    <path d="M46 19 L52 19 Q54 19 55 21 L57.5 29 L46 29Z" fill="#d6f0ff"/>
    <rect x="47" y="10" width="7" height="5" rx="1.5" fill="#ffb300"/>
    <rect x="8" y="25" width="13" height="9" rx="1" fill="#c62828"/><rect x="25" y="25" width="13" height="9" rx="1" fill="#c62828"/>
    <rect x="4" y="36" width="57" height="3.4" fill="#f4f1ea"/>
    <rect x="10" y="18" width="3" height="5" fill="#9aa5b1"/><rect x="34" y="18" width="3" height="5" fill="#9aa5b1"/>
    <rect x="3" y="12" width="40" height="2.6" rx="1" fill="#cfd6de"/><rect x="3" y="18" width="40" height="2.6" rx="1" fill="#cfd6de"/>
    <path d="M7 13 L7 20 M13 13 L13 20 M19 13 L19 20 M25 13 L25 20 M31 13 L31 20 M37 13 L37 20" stroke="#cfd6de" stroke-width="2"/>
    <rect x="4" y="43" width="57" height="4" fill="#c62828"/>
    <circle cx="59.5" cy="41" r="1.8" fill="#fff6b0"/>
    ${wheel(16, 48)}${wheel(50, 48)}`),

  // おうかん：きんいろの かんむりに ほうせき
  crown: svg(`
    <path d="M10 46 L7 18 L21 31 L32 12 L43 31 L57 18 L54 46Z" fill="#f6c443"/>
    <path d="M32 12 L43 31 L57 18 L54 46 L36 46Z" fill="#eab232"/>
    <circle cx="7" cy="17" r="4" fill="#fbd96b"/><circle cx="32" cy="10" r="4" fill="#fbd96b"/><circle cx="57" cy="17" r="4" fill="#fbd96b"/>
    <rect x="9" y="42" width="46" height="13" rx="2.5" fill="#f2b632"/><rect x="9" y="51" width="46" height="4" rx="2" fill="#d99a1e"/>
    <circle cx="20" cy="48" r="3.4" fill="#e53935"/><path d="M32 43.5 L36.5 48 L32 52.5 L27.5 48Z" fill="#3c79d6"/><circle cx="44" cy="48" r="3.4" fill="#4caf50"/>
    <path d="M13 24 L15 40" stroke="#fff3c4" stroke-width="2" stroke-linecap="round"/>`),

  // ふうせん：ひもの ついた あかい ふうせん
  balloon: svg(`
    <path d="M32 47 Q25 53 32 57 Q38 60 31 63" stroke="#8a8a8a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="32" cy="24" rx="19" ry="22" fill="#e53935"/>
    <path d="M32 2 Q51 2 51 24 Q51 44 32 46 Q45 38 45 24 Q45 8 32 2Z" fill="#c62828"/>
    <path d="M28.5 45 L35.5 45 L33.5 49 L30.5 49Z" fill="#c62828"/>
    <ellipse cx="24" cy="15" rx="4" ry="7" fill="#fff" opacity=".55" transform="rotate(25 24 15)"/>`),

  // プレゼントの はこ：リボンを かけた はこ
  gift: svg(`
    <path d="M32 20 Q18 4 12 12 Q9 20 32 20Z" fill="#f6c443"/><path d="M32 20 Q46 4 52 12 Q55 20 32 20Z" fill="#f6c443"/>
    <path d="M32 20 Q20 10 15 14 Q17 18 32 20Z" fill="#e0a92a"/><path d="M32 20 Q44 10 49 14 Q47 18 32 20Z" fill="#e0a92a"/>
    <rect x="10" y="28" width="44" height="31" rx="2" fill="#3c79d6"/><rect x="40" y="28" width="14" height="31" fill="#2f63b5"/>
    <rect x="10" y="28" width="44" height="3" fill="#2a58a3"/>
    <rect x="6" y="19" width="52" height="10" rx="2" fill="#5a95e8"/>
    <rect x="10" y="40" width="44" height="7" fill="#f2c94c"/>
    <rect x="28" y="19" width="8" height="40" fill="#f6c443"/>
    <circle cx="32" cy="19" r="4" fill="#e0a92a"/>`),

  // リボン：ピンクの ちょうちょ むすび
  ribbon: svg(`
    <path d="M29 33 L16 56 L23 54 L26 61 L35 36Z" fill="#e05585"/>
    <path d="M35 33 L48 56 L41 54 L38 61 L29 36Z" fill="#d6467a"/>
    <path d="M32 30 Q14 10 6 18 Q1 30 9 40 Q18 45 32 30Z" fill="#ff7fa8"/>
    <path d="M32 30 Q50 10 58 18 Q63 30 55 40 Q46 45 32 30Z" fill="#ff7fa8"/>
    <path d="M32 30 Q18 21 11 25 Q15 33 32 30Z" fill="#e05585"/><path d="M32 30 Q46 21 53 25 Q49 33 32 30Z" fill="#e05585"/>
    <path d="M10 22 Q12 18 16 18" stroke="#ffd1e0" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="26.5" y="24" width="11" height="13" rx="3.5" fill="#ff6b9a"/>`),

  // くまの ぬいぐるみ：つぎはぎと ちょうネクタイの ある すわった くま
  teddy: svg(`
    <circle cx="19" cy="9" r="6.5" fill="#d9a066"/><circle cx="45" cy="9" r="6.5" fill="#d9a066"/>
    <circle cx="19" cy="9" r="3.4" fill="#f2c9a0"/><circle cx="45" cy="9" r="3.4" fill="#f2c9a0"/>
    <ellipse cx="15" cy="42" rx="6" ry="9" fill="#c98f55" transform="rotate(30 15 42)"/>
    <ellipse cx="49" cy="42" rx="6" ry="9" fill="#c98f55" transform="rotate(-30 49 42)"/>
    <ellipse cx="32" cy="45" rx="15" ry="14" fill="#d9a066"/>
    <circle cx="20" cy="55" r="7.5" fill="#d9a066"/><circle cx="44" cy="55" r="7.5" fill="#d9a066"/>
    <circle cx="20" cy="56" r="4" fill="#f2d7b0"/><circle cx="44" cy="56" r="4" fill="#f2d7b0"/>
    <rect x="33" y="42" width="9" height="9" rx="1" fill="#7fb3e0" transform="rotate(12 37.5 46.5)"/>
    <rect x="34.5" y="43.5" width="6" height="6" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="1.6 1.4" transform="rotate(12 37.5 46.5)"/>
    <circle cx="32" cy="21" r="14" fill="#d9a066"/>
    <path d="M32 7 L32 13" stroke="#a8743f" stroke-width="1.4" stroke-dasharray="1.6 1.6"/>
    <ellipse cx="32" cy="26" rx="6.5" ry="5" fill="#f2d7b0"/><ellipse cx="32" cy="24" rx="2.6" ry="1.9" fill="#3a2a1e"/>
    <path d="M32 26 L32 28.5" stroke="#3a2a1e" stroke-width="1.2"/>
    <circle cx="25.5" cy="18.5" r="2.4" fill="#1d1d1d"/><circle cx="38.5" cy="18.5" r="2.4" fill="#1d1d1d"/>
    <circle cx="26.3" cy="17.7" r=".8" fill="#fff"/><circle cx="39.3" cy="17.7" r=".8" fill="#fff"/>
    <path d="M32 35 L24 31 L24 39Z M32 35 L40 31 L40 39Z" fill="#e53935"/><circle cx="32" cy="35" r="2.4" fill="#c62828"/>`),

  // バスケットボール：すじの はいった オレンジの ボール
  basketball: svg(`
    <circle cx="32" cy="32" r="28" fill="#f28b30"/>
    <path d="M32 4 A28 28 0 0 1 32 60 A22 28 0 0 0 32 4Z" fill="#e0731d"/>
    <path d="M32 4 L32 60 M4 32 L60 32 M13 11.5 Q25 32 13 52.5 M51 11.5 Q39 32 51 52.5" stroke="#6e3510" stroke-width="2.2" fill="none"/>
    <ellipse cx="20" cy="16" rx="4" ry="2.4" fill="#ffb877" transform="rotate(-35 20 16)"/>`),

  // えのぐの パレット：いろいろな いろの えのぐと ふで
  palette: svg(`
    <path fill-rule="evenodd" d="M32 6 Q57 6 60 27 Q62 43 48 44 Q41 44 41 51 Q41 60 29 58 Q5 54 4 33 Q4 8 32 6Z M17 44 a4.5 4.5 0 1 0 9 0 a4.5 4.5 0 1 0 -9 0Z" fill="#d9a873"/>
    <path d="M60 27 Q62 43 48 44 Q41 44 41 51 Q41 60 29 58 Q42 56 38 48 Q38 40 50 40 Q58 38 60 27Z" fill="#c4915c"/>
    <circle cx="17" cy="24" r="5" fill="#e53935"/><circle cx="29" cy="15" r="5" fill="#f2c94c"/>
    <circle cx="43" cy="15" r="5" fill="#3c79d6"/><circle cx="52" cy="27" r="5" fill="#4caf50"/><circle cx="13" cy="36" r="4.5" fill="#ff8fb1"/>
    <path d="M61 62 L46 45" stroke="#c0392b" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M46 45 L41.5 40" stroke="#b8bec6" stroke-width="5"/>
    <path d="M42.5 41.5 Q36 37 31 30 Q37 33 43.5 40.5Z" fill="#3c79d6"/>
    <path d="M44 42 Q37 37 30.5 29.5 Q34 37 41 43Z" fill="#2f63b5"/>`),

  // おんぷ：ふたつ つながった おんぷ
  "music-note": svg(`
    <path d="M24 16 L56 7 L56 15 L24 24Z" fill="#5b4bc4"/>
    <rect x="23.5" y="16" width="4.5" height="34" fill="#5b4bc4"/><rect x="51.5" y="8" width="4.5" height="34" fill="#5b4bc4"/>
    <ellipse cx="18" cy="50" rx="10" ry="7.5" fill="#5b4bc4" transform="rotate(-22 18 50)"/>
    <ellipse cx="46" cy="42" rx="10" ry="7.5" fill="#5b4bc4" transform="rotate(-22 46 42)"/>
    <ellipse cx="15" cy="48" rx="3.4" ry="1.8" fill="#a99cf0" transform="rotate(-22 15 48)"/>
    <ellipse cx="43" cy="40" rx="3.4" ry="1.8" fill="#a99cf0" transform="rotate(-22 43 40)"/>`),

  // たいこ：ばちが 2ほん ついた たいこ
  drum: svg(`
    <path d="M7 28 L7 50 A25 8.5 0 0 0 57 50 L57 28Z" fill="#e53935"/>
    <path d="M42 34 L57 30 L57 50 A25 8.5 0 0 1 42 57.5Z" fill="#c62828"/>
    <path d="M9 36 L17 54 L25 37 L33 57 L41 37 L49 54 L55 36" stroke="#fff3c4" stroke-width="2" fill="none" stroke-linejoin="round"/>
    <path d="M7 48 A25 8.5 0 0 0 57 48 L57 52 A25 8.5 0 0 1 7 52Z" fill="#f2b632"/>
    <ellipse cx="32" cy="28" rx="25" ry="9" fill="#f2b632"/><ellipse cx="32" cy="27" rx="22.5" ry="7" fill="#fbf6ea"/>
    <path d="M8 4 L36 23 M56 4 L28 23" stroke="#c49a6c" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="37" cy="24" r="3.4" fill="#e6c79c"/><circle cx="27" cy="24" r="3.4" fill="#e6c79c"/>`),

  // ラッパ：きんいろの トランペット（みぎに ひらく）
  trumpet: svg(`
    <path d="M14 33 L14 43 Q14 48 19 48 L33 48 Q38 48 38 43 L38 33" stroke="#e0a92a" stroke-width="5" fill="none"/>
    <rect x="17" y="16" width="5" height="14" fill="#e0a92a"/><rect x="25" y="16" width="5" height="14" fill="#e0a92a"/><rect x="33" y="16" width="5" height="14" fill="#e0a92a"/>
    <rect x="15.5" y="12" width="8" height="5" rx="2" fill="#f6c443"/><rect x="23.5" y="12" width="8" height="5" rx="2" fill="#f6c443"/><rect x="31.5" y="12" width="8" height="5" rx="2" fill="#f6c443"/>
    <rect x="7" y="27" width="33" height="6" rx="2" fill="#f2b632"/>
    <path d="M38 27 Q49 24 56 12 L58 12 Q63 30.5 58 49 L56 49 Q49 37 38 33Z" fill="#f6c443"/>
    <path d="M38 30 Q49 33 56 49 L58 49 Q60 42 60 30.5 L38 30Z" fill="#e8b02c"/>
    <ellipse cx="58" cy="30.5" rx="3.2" ry="18.5" fill="#d99a1e"/>
    <rect x="2" y="26.5" width="7" height="7" rx="2.5" fill="#d99a1e"/>
    <path d="M10 28.8 L36 28.8" stroke="#fff3c4" stroke-width="1.2" stroke-linecap="round"/>`),

  // バイオリン：ゆみと いっしょの バイオリン
  violin: svg(`<g transform="rotate(35 32 34)">
    <path d="M32 21 Q44 21 43 32 Q38 38 41 42 Q47 44 45 54 Q42 61 32 61 Q22 61 19 54 Q17 44 23 42 Q26 38 21 32 Q20 21 32 21Z" fill="#c06a2c"/>
    <path d="M32 21 Q44 21 43 32 Q38 38 41 42 Q47 44 45 54 Q42 61 32 61 Q40 56 40 48 Q38 40 36 36 Q40 26 32 21Z" fill="#a0541f"/>
    <path d="M25 40 Q23 44 26 49 M39 40 Q41 44 38 49" stroke="#3a2a1e" stroke-width="1.5" fill="none"/>
    <rect x="29.5" y="5" width="5" height="34" rx="1.5" fill="#2d2a28"/>
    <circle cx="32" cy="4" r="3.6" fill="#8a4a1c"/><rect x="28" y="7" width="8" height="2.4" rx="1" fill="#3a2a1e"/>
    <path d="M30.5 8 L30.5 52 M33.5 8 L33.5 52" stroke="#f4f1ea" stroke-width=".8"/>
    <rect x="26" y="45" width="12" height="2.4" rx="1" fill="#e6c79c"/>
    <path d="M29 51 L35 51 L34 59 L30 59Z" fill="#2d2a28"/></g>
    <path d="M4 33 L52 62" stroke="#6e4b26" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M7 37 L48 62" stroke="#f4f1ea" stroke-width="1.4"/>
    <path d="M4 33 L7 37.5" stroke="#6e4b26" stroke-width="2"/>`),

  // バス：まどが たくさん ある きいろい バス（みぎむき）
  bus: svg(`
    <path d="M4 16 Q4 11 9 11 L54 11 Q60 11 60 19 L60 46 Q60 48 58 48 L6 48 Q4 48 4 46Z" fill="#f6c443"/>
    <rect x="8" y="17" width="9" height="12" rx="1.5" fill="#d6f0ff"/><rect x="20" y="17" width="9" height="12" rx="1.5" fill="#d6f0ff"/><rect x="32" y="17" width="9" height="12" rx="1.5" fill="#d6f0ff"/>
    <rect x="44" y="17" width="7" height="27" rx="1" fill="#d6f0ff"/><path d="M47.5 17 L47.5 44" stroke="#9fc4dc" stroke-width="1.2"/>
    <path d="M53 17 L56 17 Q58 17 58 20 L58 31 L53 31Z" fill="#d6f0ff"/>
    <rect x="4" y="34" width="40" height="3" fill="#e0a92a"/><rect x="51" y="34" width="9" height="3" fill="#e0a92a"/>
    <rect x="4" y="44" width="56" height="4" fill="#e0a92a"/>
    <circle cx="58" cy="41" r="1.8" fill="#fff6b0"/>
    ${wheel(16, 48)}${wheel(50, 48)}`),

  // きゅうきゅうしゃ：あかい せんと あかい ランプの しろい くるま（みぎむき）
  ambulance: svg(`
    <rect x="18" y="7" width="12" height="6" rx="2" fill="#e53935"/><rect x="21" y="8" width="3" height="3" rx="1" fill="#ff9c96"/>
    <rect x="4" y="13" width="40" height="33" rx="3" fill="#fbfbfb"/>
    <path d="M43 46 L43 21 Q43 18 46 18 L52 18 Q55 18 57 22 L60 31 Q61 33 61 36 L61 46Z" fill="#fbfbfb"/>
    <path d="M47 22 L52 22 Q54 22 55 24 L57.5 32 L47 32Z" fill="#d6f0ff"/>
    <rect x="31" y="17" width="9" height="9" rx="1.5" fill="#d6f0ff"/>
    <rect x="4" y="13" width="2" height="33" fill="#e3e6ea"/><path d="M24 15 L24 44" stroke="#e3e6ea" stroke-width="1.4"/>
    <rect x="4" y="31" width="57" height="5" fill="#e53935"/>
    <rect x="4" y="42" width="57" height="5" fill="#cfd4da"/>
    <circle cx="59.5" cy="39.5" r="1.8" fill="#ffd34d"/>
    ${wheel(16, 48)}${wheel(50, 48)}`),

  // パトカー：うえが しろ・したが くろの くるまに あかい ランプ（みぎむき）
  "police-car": svg(`
    <rect x="30" y="8" width="16" height="6" rx="2" fill="#e53935"/><rect x="33" y="9" width="4" height="3" rx="1" fill="#ff9c96"/>
    <path d="M6 42 Q6 32 18 30 L24 18 Q26 14 32 14 L44 14 Q50 14 52 20 L56 30 Q60 32 60 40 L60 46 Q60 48 56 48 L8 48 Q6 48 6 46Z" fill="#fbfbfb"/>
    <path d="M27 20 Q28 18 31 18 L36 18 L36 30 L22 30Z M40 18 L44 18 Q47 18 48 21 L51 30 L40 30Z" fill="#d6f0ff"/>
    <path d="M6.3 37 L59.7 37 Q60 38.5 60 40 L60 46 Q60 48 56 48 L8 48 Q6 48 6 46 L6 42 Q6 39 6.3 37Z" fill="#2d2f36"/>
    <path d="M38 31 L38 37" stroke="#d6d9de" stroke-width="1.2"/>
    <circle cx="58" cy="34" r="2" fill="#fff6b0"/>
    ${wheel(18, 48)}${wheel(48, 48)}`),

  // トラクター：うしろが おおきい タイヤの みどりの トラクター（みぎむき）
  tractor: svg(`
    <rect x="27" y="29" width="31" height="15" rx="3" fill="#4caf50"/><rect x="27" y="39" width="31" height="5" fill="#3f8f4a"/>
    <rect x="54" y="31" width="4" height="9" rx="1" fill="#3f8f4a"/>
    <rect x="47" y="16" width="3.4" height="14" rx="1" fill="#5b6573"/>
    <rect x="16" y="12" width="16" height="16" fill="#d6f0ff"/>
    <rect x="10" y="7" width="27" height="5" rx="1.5" fill="#3f8f4a"/>
    <rect x="12" y="11" width="4" height="22" fill="#3f8f4a"/><rect x="31" y="11" width="4" height="22" fill="#3f8f4a"/>
    <rect x="9" y="27" width="27" height="13" rx="1" fill="#4caf50"/>
    <circle cx="20" cy="46" r="15.5" fill="none" stroke="#333" stroke-width="3" stroke-dasharray="3.2 2.4"/>
    <circle cx="20" cy="46" r="14" fill="#333"/><circle cx="20" cy="46" r="7" fill="#f2c94c"/><circle cx="20" cy="46" r="2.6" fill="#c9a02a"/>
    <circle cx="50" cy="52" r="9" fill="#333"/><circle cx="50" cy="52" r="4.2" fill="#f2c94c"/><circle cx="50" cy="52" r="1.6" fill="#c9a02a"/>`),

  // ヘリコプター：うえに プロペラの ある あかい ヘリコプター（みぎむき）
  helicopter: svg(`
    <path d="M4 15 L10 15 L12 30 L6 30Z" fill="#c62828"/>
    <path d="M6 24 L26 29 L26 38 L8 31Z" fill="#e53935"/>
    <path d="M3 14 L11 22 M11 14 L3 22" stroke="#5b6573" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M31 51 L33 57 M49 51 L47 57" stroke="#5b6573" stroke-width="2.6"/>
    <path d="M24 57 L54 57 Q58 57 59 53" stroke="#5b6573" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="40" cy="38" rx="19" ry="14" fill="#e53935"/>
    <path d="M21 40 Q22 52 40 52 Q56 52 59 40Z" fill="#c62828"/>
    <path d="M43 26 Q57 26 58.5 38 L44 38 Q40 32 43 26Z" fill="#d6f0ff"/>
    <rect x="37" y="18" width="5" height="7" fill="#5b6573"/>
    <path d="M8 17 L61 17" stroke="#5b6573" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="39.5" cy="17" r="3" fill="#333c48"/>`),

  // ヨット：しろい ほと きいろい ほの ふね（みぎむき）
  sailboat: svg(`
    <path d="M33 4 L42 7 L33 10Z" fill="#e53935"/>
    <path d="M29 9 Q16 24 7 42 L29 42Z" fill="#fbfbfb"/><path d="M29 9 Q22 30 20 42 L29 42Z" fill="#e3e6ea"/>
    <path d="M35 13 L35 42 L56 42 Q46 30 35 13Z" fill="#f6c443"/><path d="M35 13 L35 42 L41 42 Q40 26 35 13Z" fill="#e0a92a"/>
    <rect x="30" y="4" width="3.4" height="41" fill="#8a5a2b"/>
    <path d="M3 44 L61 44 L52 58 L12 58Z" fill="#3c79d6"/>
    <path d="M3 44 L61 44 L59.5 47 L4.5 47Z" fill="#f4f1ea"/>
    <path d="M10 54 L54 54 L52 58 L12 58Z" fill="#2f63b5"/>`),

  // かんらんしゃ：いろいろな いろの ゴンドラの かんらんしゃ
  "ferris-wheel": svg(`
    <path d="M32 29 L17 59 M32 29 L47 59" stroke="#8a95a5" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="12" y="57" width="40" height="5" rx="2" fill="#8a95a5"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; return `<path d="M32 29 L${(32 + 21 * Math.cos(a)).toFixed(1)} ${(29 + 21 * Math.sin(a)).toFixed(1)}" stroke="#9fc4dc" stroke-width="1.6"/>`; }).join("")}
    <circle cx="32" cy="29" r="21" fill="none" stroke="#5aa9e6" stroke-width="3"/>
    <circle cx="32" cy="29" r="13" fill="none" stroke="#9fc4dc" stroke-width="1.4"/>
    ${["#e53935", "#f2c94c", "#4caf50", "#3c79d6", "#ff8fb1", "#ff9800", "#9c6ade", "#26c6da"].map((c, i) => { const a = (i * Math.PI) / 4; const x = 32 + 21 * Math.cos(a); const y = 29 + 21 * Math.sin(a); return `<rect x="${(x - 4).toFixed(1)}" y="${(y - 1).toFixed(1)}" width="8" height="7" rx="2.5" fill="${c}"/>`; }).join("")}
    <circle cx="32" cy="29" r="4" fill="#f2c94c"/>`),

  // ほうせき：ダイヤの かたちの あおい ほうせき
  gem: svg(`
    <path d="M18 10 L24 25 L3 25Z" fill="#7fc0f5"/>
    <path d="M18 10 L46 10 L40 25 L24 25Z" fill="#a8d8fa"/>
    <path d="M46 10 L61 25 L40 25Z" fill="#5aa3eb"/>
    <path d="M3 25 L24 25 L32 59Z" fill="#3c8be0"/>
    <path d="M24 25 L40 25 L32 59Z" fill="#5aa3eb"/>
    <path d="M40 25 L61 25 L32 59Z" fill="#2a6bb8"/>
    <path d="M22 13 L30 13 L27 20Z" fill="#fff" opacity=".75"/>
    <path d="M10 29 L18 29 L26 46Z" fill="#7fc0f5" opacity=".8"/>`),

  // パズルの ピース：でっぱりと へこみの ある ピース
  puzzle: svg(`<g transform="translate(-3.5 0) scale(1.06)">
    <path transform="translate(0 3)" d="M10 18 L23 18 A6 6 0 1 1 33 18 L46 18 L46 31 A6 6 0 1 1 46 41 L46 54 L33 54 A6 6 0 1 0 23 54 L10 54 L10 41 A6 6 0 1 0 10 31Z" fill="#3f8f4a"/>
    <path d="M10 18 L23 18 A6 6 0 1 1 33 18 L46 18 L46 31 A6 6 0 1 1 46 41 L46 54 L33 54 A6 6 0 1 0 23 54 L10 54 L10 41 A6 6 0 1 0 10 31Z" fill="#5fbf5a"/>
    <path d="M14 26 L14 22 L19 22" stroke="#a5e09a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`),

  // かさ：ひらいた あかと きいろの かさ
  umbrella: svg(`
    <rect x="31" y="2" width="2.4" height="6" rx="1" fill="#5b6573"/>
    <path d="M32.2 32 L32.2 54 Q32.2 60 27 60 Q22 60 22 55" stroke="#6e4b26" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M3 32 Q3 8 32 6 Q61 8 61 32 Q54 27 47 32 Q40 27 32 32 Q24 27 17 32 Q10 27 3 32Z" fill="#e53935"/>
    <path d="M17 32 Q19 10 32 6 Q45 10 47 32 Q40 27 32 32 Q24 27 17 32Z" fill="#f6c443"/>
    <path d="M47 32 Q45 10 32 6 Q55 9 61 32 Q54 27 47 32Z" fill="#c62828"/>
    <path d="M32 6 Q42 12 47 32 Q40 27 32 32Z" fill="#e0a92a"/>
    <path d="M9 24 Q12 15 20 11" stroke="#ff8a80" stroke-width="2" fill="none" stroke-linecap="round"/>`),

  // ヨーヨー：ひもの ついた あかい ヨーヨー
  yoyo: svg(`
    <circle cx="32" cy="6" r="3.6" fill="none" stroke="#8a8a8a" stroke-width="1.8"/>
    <path d="M32 9.6 L32 40" stroke="#8a8a8a" stroke-width="1.8"/>
    <circle cx="35.5" cy="41" r="21" fill="#a82424"/>
    <circle cx="31" cy="41" r="21" fill="#e53935"/>
    <circle cx="31" cy="41" r="13" fill="#f6c443"/><circle cx="31" cy="41" r="9" fill="#e53935"/>
    <circle cx="31" cy="41" r="3.4" fill="#fbfbfb"/>
    <path d="M17 32 Q19 25 26 22" stroke="#ff8a80" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
};
