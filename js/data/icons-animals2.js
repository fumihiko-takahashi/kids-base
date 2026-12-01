// どうぶつの オリジナル アイコン（その2）。えもじの かわりに つかう。viewBox は 0 0 64 64。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// め：くろい まる ＋ しろい てん
const eye = (x, y, r = 2.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1d1d"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.38}" fill="#fff"/>`;

// はりねずみの せなかの はり（ぎざぎざ）
const spikes = (() => {
  const pts = [];
  const n = 15;
  for (let i = 0; i <= n * 2; i++) {
    const a = Math.PI * (1.08 - (1.16 * i) / (n * 2));
    const r = i % 2 ? 27 : 20;
    pts.push(`${(36 + r * Math.cos(a)).toFixed(1)} ${(44 - r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
})();

export const ANIMAL2_ICONS = {
  // きつね：とがった みみと しろい ほっぺの きつねの かお
  fox: svg(`
    <path d="M8 34 L10 4 L30 18Z" fill="#ee7d2a"/><path d="M56 34 L54 4 L34 18Z" fill="#ee7d2a"/>
    <path d="M13 26 L14 11 L25 19Z" fill="#5a3a2a"/><path d="M51 26 L50 11 L39 19Z" fill="#5a3a2a"/>
    <path d="M6 32 Q6 16 32 16 Q58 16 58 32 Q58 42 46 50 L32 60 L18 50 Q6 42 6 32Z" fill="#f28c38"/>
    <path d="M32 16 Q58 16 58 32 Q58 42 46 50 L32 60 Q50 40 32 16Z" fill="#e0782a" opacity=".5"/>
    <path d="M7 36 Q20 36 32 46 Q44 36 57 36 Q54 44 46 50 L32 60 L18 50 Q10 44 7 36Z" fill="#fff8ee"/>
    ${eye(22, 32, 3)}${eye(42, 32, 3)}
    <ellipse cx="32" cy="55" rx="4" ry="3" fill="#2d1d12"/>`),
  // ハムスター：ほっぺが ふくらんだ まるい ハムスター
  hamster: svg(`
    <circle cx="13" cy="15" r="8" fill="#e9a55a"/><circle cx="51" cy="15" r="8" fill="#e9a55a"/>
    <circle cx="13" cy="15" r="4.5" fill="#f7b6c2"/><circle cx="51" cy="15" r="4.5" fill="#f7b6c2"/>
    <ellipse cx="32" cy="36" rx="27" ry="25" fill="#f0b36b"/>
    <path d="M32 11 Q59 12 59 36 Q58 56 32 61 Q52 44 32 11Z" fill="#e09a50" opacity=".5"/>
    <path d="M8 40 Q14 30 24 34 Q32 30 40 34 Q50 30 56 40 Q54 58 32 60 Q10 58 8 40Z" fill="#fff7ea"/>
    <circle cx="14" cy="40" r="4" fill="#f9a8b8" opacity=".8"/><circle cx="50" cy="40" r="4" fill="#f9a8b8" opacity=".8"/>
    ${eye(23, 29, 3)}${eye(41, 29, 3)}
    <ellipse cx="32" cy="35" rx="2.4" ry="1.8" fill="#e5738a"/><path d="M29 38 Q32 40 35 38" stroke="#b05a40" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="25" cy="50" rx="4" ry="3.2" fill="#f7c2a2"/><ellipse cx="39" cy="50" rx="4" ry="3.2" fill="#f7c2a2"/>`),
  // ねずみ：おおきな まるい みみと ながい しっぽの はいいろの ねずみ（よこむき）
  mouse: svg(`
    <path d="M52 46 Q64 48 62 56 Q60 62 52 60 Q46 58 48 54" stroke="#f2a0b4" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="36" cy="43" rx="19" ry="14" fill="#a9b0ba"/>
    <path d="M36 29 Q55 30 55 43 Q55 55 40 57 Q52 46 36 29Z" fill="#959ca7"/>
    <path d="M4 40 Q8 28 22 27 Q34 28 34 40 Q32 49 20 49 Q8 47 4 40Z" fill="#a9b0ba"/>
    <circle cx="26" cy="21" r="12" fill="#a9b0ba"/><circle cx="26" cy="21" r="7.5" fill="#f6b3c4"/>
    <ellipse cx="18" cy="56" rx="4" ry="2.4" fill="#f2a0b4"/><ellipse cx="38" cy="57" rx="4" ry="2.4" fill="#f2a0b4"/>
    ${eye(17, 36, 2.8)}
    <circle cx="5" cy="40" r="3" fill="#e5738a"/>
    <circle cx="20" cy="43" r="2.5" fill="#f6b3c4" opacity=".7"/>`),
  // にわとり：あかい とさかの しろい にわとり（よこむき）
  chicken: svg(`
    <path d="M40 34 Q44 14 52 8 Q60 14 60 30 Q60 40 54 44Z" fill="#e9e3d6"/>
    <path d="M46 34 Q50 18 56 14 Q60 22 58 36Z" fill="#d8d0bf"/>
    <path d="M14 30 Q10 14 22 12 Q32 12 32 26 Q34 34 46 32 Q58 32 58 42 Q56 56 36 57 Q16 57 14 30Z" fill="#fff"/>
    <path d="M14 30 Q10 14 22 12 Q32 12 32 26 Q34 34 46 32 Q58 32 58 42 Q56 56 36 57 Q16 57 14 30Z" fill="none" stroke="#e2dccf" stroke-width="1.4"/>
    <path d="M28 40 Q40 36 50 42 Q44 52 32 50 Q26 46 28 40Z" fill="#ece6d9"/>
    <circle cx="16" cy="10" r="4.5" fill="#e53935"/><circle cx="22" cy="7" r="5" fill="#e53935"/><circle cx="28" cy="10" r="4.5" fill="#e53935"/>
    <path d="M13 19 L3 23 L13 27Z" fill="#f5a623"/>
    <ellipse cx="14" cy="31" rx="3" ry="4.5" fill="#e53935"/>
    ${eye(20, 20, 2.6)}
    <path d="M30 57 V62 M26 62 H34 M42 56 V62 M38 62 H46" stroke="#f08c00" stroke-width="2.6" stroke-linecap="round"/>`),
  // ふくろう：おおきな めと みみの ような はねの ふくろう
  owl: svg(`
    <path d="M10 22 L8 4 L24 14Z" fill="#7a4e2d"/><path d="M54 22 L56 4 L40 14Z" fill="#7a4e2d"/>
    <ellipse cx="32" cy="34" rx="25" ry="27" fill="#8b5e3c"/>
    <path d="M32 7 Q57 8 57 34 Q57 56 32 61 Q50 40 32 7Z" fill="#744b2e" opacity=".6"/>
    <path d="M7 36 Q6 52 20 56 Q14 46 16 34Z" fill="#6b4428"/><path d="M57 36 Q58 52 44 56 Q50 46 48 34Z" fill="#6b4428"/>
    <ellipse cx="32" cy="46" rx="13" ry="13" fill="#d9b48a"/>
    <path d="M26 42 L28 44 L30 42 M34 42 L36 44 L38 42 M28 49 L30 51 L32 49 M32 49 L34 51 L36 49" stroke="#a87b50" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="22" cy="26" r="10" fill="#f6e7c8"/><circle cx="42" cy="26" r="10" fill="#f6e7c8"/>
    ${eye(22, 26, 5.5)}${eye(42, 26, 5.5)}
    <path d="M28 33 L36 33 L32 40Z" fill="#f59f00"/>
    <path d="M24 60 L24 63 M28 60 L28 63 M36 60 L36 63 M40 60 L40 63" stroke="#f59f00" stroke-width="2.4" stroke-linecap="round"/>`),
  // あひる：ひらたい オレンジの くちばしの しろい あひる（よこむき）
  duck: svg(`
    <path d="M8 40 Q8 30 22 30 L38 30 Q50 30 56 18 Q64 30 58 42 Q52 54 32 54 Q10 54 8 40Z" fill="#fff"/>
    <path d="M8 40 Q8 30 22 30 L38 30 Q50 30 56 18 Q64 30 58 42 Q52 54 32 54 Q10 54 8 40Z" fill="none" stroke="#e2dccf" stroke-width="1.4"/>
    <path d="M26 38 Q40 34 50 38 Q46 48 34 48 Q26 46 26 38Z" fill="#ece6d9"/>
    <circle cx="22" cy="19" r="12" fill="#fff"/><circle cx="22" cy="19" r="12" fill="none" stroke="#e2dccf" stroke-width="1.4"/>
    <rect x="16" y="24" width="12" height="10" fill="#fff"/>
    <path d="M12 17 Q2 16 1 21 Q1 26 12 25Z" fill="#f59f00"/><path d="M1 22 Q4 25 12 25 L12 22Z" fill="#e07b00"/>
    ${eye(20, 15, 2.6)}
    <path d="M22 54 L16 62 L30 62Z M38 54 L34 62 L46 62Z" fill="#f59f00"/>`),
  // はち：きいろと くろの しまの まるい はち
  bee: svg(`
    <ellipse cx="32" cy="17" rx="8" ry="12" fill="#d6efff" transform="rotate(-25 32 17)"/>
    <ellipse cx="45" cy="17" rx="8" ry="12" fill="#c4e6fb" transform="rotate(20 45 17)"/>
    <path d="M58 38 L64 38 L58 42Z" fill="#3a3a3a"/>
    <ellipse cx="38" cy="39" rx="21" ry="16" fill="#ffcf33"/>
    <path d="M30 24 Q26 39 30 54 L37 55 Q33 39 37 23Z" fill="#3a3a3a"/>
    <path d="M44 24 Q40 39 44 54 L50 51 Q47 39 50 27Z" fill="#3a3a3a"/>
    <path d="M14 22 Q10 12 6 10 M20 22 Q22 12 26 8" stroke="#3a3a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="6" cy="10" r="3" fill="#3a3a3a"/><circle cx="26" cy="8" r="3" fill="#3a3a3a"/>
    <circle cx="17" cy="35" r="13" fill="#ffd84d"/>
    ${eye(12, 33, 2.4)}${eye(21, 33, 2.4)}
    <circle cx="9" cy="39" r="2.4" fill="#ff9aa2" opacity=".8"/><circle cx="24" cy="39" r="2.4" fill="#ff9aa2" opacity=".8"/>
    <path d="M14 40 Q16.5 43 19 40" stroke="#5a3a1a" stroke-width="1.5" fill="none" stroke-linecap="round"/>`),
  // かたつむり：うずまきの からを せおった かたつむり
  snail: svg(`
    <path d="M4 57 Q2 50 9 47 L12 36 Q14 28 22 30 L25 47 L52 47 Q62 49 61 56 Q60 60 54 60 L10 60 Q5 60 4 57Z" fill="#c4dc7e"/>
    <path d="M10 56 H58" stroke="#aac466" stroke-width="2" stroke-linecap="round"/>
    <path d="M13 32 L8 18 M19 30 L21 16" stroke="#c4dc7e" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="8" cy="17" r="4" fill="#c4dc7e"/><circle cx="21" cy="15" r="4" fill="#c4dc7e"/>
    ${eye(8, 17, 2.4)}${eye(21, 15, 2.4)}
    <path d="M12 40 Q15 43 18 40" stroke="#6b7a3a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="41" cy="31" r="19" fill="#f08a5d"/>
    <path d="M41 12 A19 19 0 0 1 41 50 Q56 31 41 12Z" fill="#d9734a" opacity=".6"/>
    <path d="M41 31 A3 3 0 0 1 47 31 A6 6 0 0 1 35 31 A9 9 0 0 1 53 31 A12 12 0 0 1 29 31 A14 14 0 0 1 56 31" stroke="#a8502c" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  // ねったいぎょ：あおい しまの ある きいろい さかな
  "tropical-fish": svg(`
    <path d="M48 32 L62 16 Q58 32 62 48Z" fill="#ff7a45"/>
    <path d="M20 16 Q32 0 46 18Z" fill="#ff7a45"/><path d="M24 48 Q32 60 40 48Z" fill="#ff7a45"/>
    <path d="M4 32 Q14 12 34 13 Q48 15 52 32 Q48 49 34 51 Q14 52 4 32Z" fill="#ffd43b"/>
    <path d="M34 13 Q48 15 52 32 Q48 49 34 51 Q44 32 34 13Z" fill="#f5b800" opacity=".5"/>
    <path d="M17 18 Q14 32 17 47 L23 49 Q20 32 23 15Z" fill="#2f7de1"/>
    <path d="M30 13 Q27 32 30 51 L36 51 Q33 32 36 13Z" fill="#2f7de1"/>
    <path d="M42 17 Q40 32 42 47 L47 43 Q45 32 47 21Z" fill="#2f7de1"/>
    <circle cx="11" cy="28" r="4.2" fill="#fff"/>${eye(11, 28, 2.6)}
    <path d="M5 35 Q8 37 10 35" stroke="#c77700" stroke-width="1.5" fill="none" stroke-linecap="round"/>`),
  // しまうま：くろい しまの ある しまうまの かお
  zebra: svg(`
    <ellipse cx="16" cy="13" rx="5" ry="9" fill="#fff" stroke="#d9d9d9" stroke-width="1.4" transform="rotate(-30 16 13)"/>
    <ellipse cx="48" cy="13" rx="5" ry="9" fill="#fff" stroke="#d9d9d9" stroke-width="1.4" transform="rotate(30 48 13)"/>
    <ellipse cx="16" cy="13" rx="2" ry="5" fill="#3a3a3a" transform="rotate(-30 16 13)"/>
    <ellipse cx="48" cy="13" rx="2" ry="5" fill="#3a3a3a" transform="rotate(30 48 13)"/>
    <path d="M32 2 Q24 4 24 12 L40 12 Q40 4 32 2Z" fill="#2b2b2b"/>
    <ellipse cx="32" cy="33" rx="18" ry="24" fill="#fff"/>
    <ellipse cx="32" cy="33" rx="18" ry="24" fill="none" stroke="#d9d9d9" stroke-width="1.4"/>
    <path d="M23 14 Q32 20 41 14 M18 21 Q32 29 46 21" stroke="#2b2b2b" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M15 35 L21 37 M16 42 L22 43 M49 35 L43 37 M48 42 L42 43" stroke="#2b2b2b" stroke-width="3.2" stroke-linecap="round"/>
    ${eye(22, 30, 3)}${eye(42, 30, 3)}
    <ellipse cx="32" cy="49" rx="13" ry="9" fill="#555"/>
    <ellipse cx="27" cy="48" rx="2" ry="2.6" fill="#2b2b2b"/><ellipse cx="37" cy="48" rx="2" ry="2.6" fill="#2b2b2b"/>
    <path d="M28 54 Q32 56 36 54" stroke="#2b2b2b" stroke-width="1.5" fill="none" stroke-linecap="round"/>`),
  // りす：ふさふさの しっぽの りすが どんぐりを もつ（よこむき）
  squirrel: svg(`
    <path d="M36 58 Q62 56 60 30 Q58 6 42 6 Q28 8 32 20 Q44 20 46 32 Q48 46 34 50Z" fill="#c8763a"/>
    <path d="M40 52 Q56 48 54 30 Q52 14 42 12 Q48 22 50 32 Q50 46 40 52Z" fill="#e09a5a"/>
    <ellipse cx="26" cy="45" rx="13" ry="15" fill="#b5652d"/>
    <ellipse cx="22" cy="48" rx="7" ry="10" fill="#f3d9b5"/>
    <path d="M15 16 L17 4 L25 14Z" fill="#b5652d"/>
    <circle cx="22" cy="25" r="12" fill="#b5652d"/>
    <path d="M10 28 Q12 34 20 34 Q16 30 16 26Z" fill="#f3d9b5"/>
    ${eye(17, 22, 2.8)}
    <circle cx="10.5" cy="27" r="1.8" fill="#3a2516"/>
    <ellipse cx="17" cy="45" rx="5" ry="6" fill="#9a6a3a"/><path d="M12 42 Q17 36 22 42Z" fill="#6b4a2a"/>
    <ellipse cx="13" cy="46" rx="3" ry="2.4" fill="#b5652d"/><ellipse cx="21" cy="46" rx="3" ry="2.4" fill="#b5652d"/>
    <ellipse cx="22" cy="60" rx="6" ry="2.4" fill="#9a5426"/>`),
  // はりねずみ：せなかが ちくちくの はりねずみ（よこむき）
  hedgehog: svg(`
    <path d="${spikes}" fill="#8a6440"/>
    <path d="M14 46 Q16 24 36 22 Q56 22 58 44 Q50 54 34 54 Q20 54 14 46Z" fill="#a47a50"/>
    <path d="M22 30 L26 34 M32 26 L34 31 M42 27 L42 32 M50 32 L48 36 M28 40 L31 43 M40 37 L41 42" stroke="#7a5534" stroke-width="2" stroke-linecap="round"/>
    <path d="M3 46 Q6 32 20 32 Q30 34 30 46 Q28 56 16 56 Q6 54 3 46Z" fill="#f3dcb6"/>
    <ellipse cx="30" cy="55" rx="18" ry="5" fill="#e9caa0"/>
    ${eye(16, 41, 2.8)}
    <circle cx="4" cy="45" r="3" fill="#2d1d12"/>
    <circle cx="19" cy="48" r="2.6" fill="#f7a8b0" opacity=".8"/>
    <ellipse cx="18" cy="59" rx="4" ry="2.4" fill="#d9b48a"/><ellipse cx="42" cy="59" rx="4" ry="2.4" fill="#d9b48a"/>`),
  // かわうそ（ラッコ）：かいがらを もった ラッコ
  otter: svg(`
    <ellipse cx="32" cy="46" rx="21" ry="17" fill="#7d5236"/>
    <circle cx="17" cy="13" r="5" fill="#7d5236"/><circle cx="47" cy="13" r="5" fill="#7d5236"/>
    <circle cx="32" cy="27" r="20" fill="#8a5c3d"/>
    <path d="M32 7 A20 20 0 0 1 32 47 Q46 27 32 7Z" fill="#74492e" opacity=".5"/>
    <ellipse cx="32" cy="30" rx="15" ry="12" fill="#ead6b8"/>
    ${eye(25, 25, 2.8)}${eye(39, 25, 2.8)}
    <ellipse cx="32" cy="31" rx="4" ry="2.8" fill="#2d1d12"/>
    <path d="M32 34 V36 M28 37 Q32 40 36 37" stroke="#5a3a26" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <g fill="#a08060"><circle cx="24" cy="33" r=".9"/><circle cx="22" cy="36" r=".9"/><circle cx="40" cy="33" r=".9"/><circle cx="42" cy="36" r=".9"/></g>
    <path d="M24 56 L22 46 Q32 40 42 46 L40 56Z" fill="#f4a3b4"/>
    <path d="M26 54 L25 47 M30 55 L29.5 45 M34 55 L34.5 45 M38 54 L39 47" stroke="#e07a92" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="21" cy="50" rx="5" ry="4" fill="#6a4329"/><ellipse cx="43" cy="50" rx="5" ry="4" fill="#6a4329"/>`),
  // フラミンゴ：かたあしで たつ ピンクの フラミンゴ
  flamingo: svg(`
    <path d="M36 40 L36 62" stroke="#e8628c" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M38 42 L48 48 L40 52" stroke="#e8628c" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 32 Q30 20 44 22 Q58 24 60 30 Q58 40 46 42 Q32 44 24 32Z" fill="#f78fb3"/>
    <path d="M30 32 Q38 26 50 30 Q46 38 36 38 Q30 36 30 32Z" fill="#f06f9c"/>
    <path d="M27 32 Q14 24 18 14 Q22 6 16 6" stroke="#f78fb3" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="17" cy="9" r="7" fill="#f78fb3"/>
    <path d="M11 8 Q3 9 5 20 L7 19 Q7 13 12 13Z" fill="#fff3e6"/>
    <path d="M5 16 Q4 19 5 20 L7 19 Q6.5 17.5 7 16Z" fill="#2d2a28"/>
    ${eye(17, 7, 2)}`),
  // オウム：あかい あたまと みどりの はねの オウムが えだに とまる
  parrot: svg(`
    <path d="M30 46 L40 62 L46 60 L38 44Z" fill="#2f7de1"/><path d="M34 46 L48 60 L52 56 L40 44Z" fill="#e8423f"/>
    <path d="M6 50 L58 46" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="32" cy="34" rx="13" ry="16" fill="#e8423f"/>
    <path d="M30 26 Q46 22 46 38 Q44 48 36 50 Q36 36 30 26Z" fill="#2fa84f"/>
    <path d="M36 42 Q44 42 44 46 L38 50Z" fill="#2f7de1"/>
    <circle cx="25" cy="18" r="12" fill="#e8423f"/>
    <ellipse cx="23" cy="16" rx="5.5" ry="4.5" fill="#fff"/>
    ${eye(23, 16, 2.4)}
    <path d="M14 12 Q5 12 7 24 Q10 20 14 22Z" fill="#f2e2c4"/><path d="M8 20 Q10 18 14 20 L14 22 Q10 21 8 22Z" fill="#3a3a3a"/>
    <path d="M28 47 L28 50 M34 46 L34 49" stroke="#7a7a7a" stroke-width="2.4" stroke-linecap="round"/>`),
  // くびの ながい きょうりゅう：ながい くびと しっぽの やさしい きょうりゅう
  sauropod: svg(`
    <path d="M50 38 Q62 42 63 58 Q58 50 48 48Z" fill="#4fa3b8"/>
    <rect x="26" y="44" width="7" height="16" rx="3" fill="#4fa3b8"/><rect x="44" y="44" width="7" height="16" rx="3" fill="#4fa3b8"/>
    <path d="M26 36 Q14 28 14 12 L24 12 Q24 26 34 30Z" fill="#5fb7cc"/>
    <ellipse cx="38" cy="40" rx="18" ry="13" fill="#5fb7cc"/>
    <rect x="22" y="46" width="7" height="16" rx="3" fill="#5fb7cc"/><rect x="40" y="46" width="7" height="16" rx="3" fill="#5fb7cc"/>
    <path d="M24 44 Q38 54 54 44 Q52 52 38 53 Q26 52 24 44Z" fill="#bfe6ee"/>
    <g fill="#3f8fa3"><circle cx="34" cy="33" r="2.4"/><circle cx="42" cy="31" r="2.2"/><circle cx="48" cy="36" r="2"/></g>
    <ellipse cx="17" cy="9" rx="10" ry="6.5" fill="#5fb7cc"/>
    ${eye(15, 7, 2.2)}
    <path d="M8 11 Q11 13 14 12" stroke="#2f6f80" stroke-width="1.4" fill="none" stroke-linecap="round"/>`),
};
