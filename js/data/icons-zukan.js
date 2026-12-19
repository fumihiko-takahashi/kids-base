// ずかん クイズ（車・虫・宇宙・恐竜）の アイコン。
// 画風は ほかと おなじ「ふちどり なしの 平らな 色＋少しの 影、viewBox 0 0 64 64、id・グラデーション なし」。
// 虫は 足の 数を 正しく かく（昆虫は 6本、クモは 8本）。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const eye = (x, y, r = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1d1d"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.38}" fill="#fff"/>`;
const shadow = (cx = 32, cy = 60, rx = 24) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="2.6" fill="#000" opacity=".08"/>`;
const wheel = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#343a40"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="#adb5bd"/>`;
// 虫の 足（ひざで 曲がる 線）
const leg = (d) => `<path d="${d}" stroke="#3b2a1a" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

export const ZUKAN_ICONS = {
  // ---------- はたらく 車 ----------
  // ショベルカー：うでと バケット、キャタピラ
  excavator: svg(`${shadow()}
    <rect x="6" y="46" width="38" height="12" rx="6" fill="#495057"/>
    <g fill="#868e96"><circle cx="12" cy="52" r="3"/><circle cx="21" cy="52" r="3"/><circle cx="30" cy="52" r="3"/><circle cx="39" cy="52" r="3"/></g>
    <rect x="8" y="34" width="34" height="12" rx="2" fill="#fab005"/>
    <rect x="10" y="20" width="16" height="16" rx="2" fill="#fcc419"/>
    <rect x="13" y="23" width="10" height="8" rx="1" fill="#a5d8ff"/>
    <path d="M30 36 L44 14 L50 17 L36 39Z" fill="#f59f00"/>
    <path d="M44 14 L58 30 L53 34 L42 20Z" fill="#fab005"/>
    <path d="M51 32 L62 34 L60 46 Q52 46 49 40Z" fill="#495057"/>
    <circle cx="44" cy="15" r="2.4" fill="#495057"/>`),

  // クレーン車：のびる うでと フック
  "crane-truck": svg(`${shadow()}
    <rect x="4" y="40" width="46" height="10" rx="2" fill="#e8590c"/>
    <rect x="44" y="32" width="14" height="18" rx="2" fill="#fd7e14"/>
    <rect x="47" y="35" width="8" height="7" rx="1" fill="#a5d8ff"/>
    <path d="M14 40 L46 6 L50 9 L20 41Z" fill="#fab005"/>
    <rect x="10" y="34" width="12" height="7" rx="2" fill="#f08c00"/>
    <path d="M48 8 V26" stroke="#495057" stroke-width="1.6"/>
    <path d="M48 26 Q44 26 44 30 Q44 33 47 33" stroke="#495057" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    ${wheel(13, 52)}${wheel(28, 52)}${wheel(50, 52)}`),

  // ミキサー車：ななめの しましまの タンク
  "mixer-truck": svg(`${shadow()}
    <rect x="4" y="42" width="56" height="7" rx="2" fill="#495057"/>
    <rect x="44" y="26" width="16" height="18" rx="3" fill="#228be6"/>
    <rect x="47" y="29" width="10" height="7" rx="1" fill="#d0ebff"/>
    <g transform="rotate(-12 24 32)">
      <ellipse cx="24" cy="32" rx="20" ry="12" fill="#e9ecef"/>
      <path d="M10 24 L16 41 M20 21 L26 43 M30 21 L35 42" stroke="#fa5252" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="24" cy="38" rx="17" ry="5" fill="#000" opacity=".06"/>
    </g>
    ${wheel(13, 52)}${wheel(27, 52)}${wheel(51, 52)}`),

  // ダンプカー：かたむいた 荷台と 土
  "dump-truck": svg(`${shadow()}
    <path d="M4 22 L36 30 L34 44 L6 44Z" fill="#fab005" transform="rotate(-14 34 44)"/>
    <path d="M8 22 Q14 12 24 18 Q30 14 34 22Z" fill="#a0703c" transform="rotate(-14 34 44)"/>
    <rect x="6" y="42" width="54" height="7" rx="2" fill="#495057"/>
    <rect x="40" y="26" width="20" height="18" rx="3" fill="#fcc419"/>
    <rect x="47" y="29" width="10" height="8" rx="1" fill="#a5d8ff"/>
    ${wheel(14, 52)}${wheel(28, 52)}${wheel(51, 52)}`),

  // ---------- 虫 ----------
  // カブトムシ：大きな つの 1本（オス）、足 6本
  beetle: svg(`${shadow(32, 61, 20)}
    ${leg("M22 36 L12 32 L8 26 M22 44 L10 46 L6 52 M24 52 L16 58 L14 62")}
    ${leg("M42 36 L52 32 L56 26 M42 44 L54 46 L58 52 M40 52 L48 58 L50 62")}
    <ellipse cx="32" cy="44" rx="14" ry="17" fill="#6b3a1e"/>
    <path d="M32 28 V61" stroke="#3b1f0f" stroke-width="1.6"/>
    <ellipse cx="26" cy="38" rx="3" ry="6" fill="#fff" opacity=".2"/>
    <ellipse cx="32" cy="24" rx="10" ry="7" fill="#4a2512"/>
    <path d="M30 20 Q28 10 32 2 Q36 10 34 20Z" fill="#4a2512"/>
    <path d="M32 6 L27 4 M32 6 L37 4" stroke="#4a2512" stroke-width="2.4" stroke-linecap="round"/>
    ${eye(26, 25, 1.8)}${eye(38, 25, 1.8)}`),

  // クワガタ：大きな あごが 2本、足 6本
  stag: svg(`${shadow(32, 61, 20)}
    ${leg("M22 38 L12 34 L8 28 M22 46 L10 48 L6 54 M24 54 L16 60")}
    ${leg("M42 38 L52 34 L56 28 M42 46 L54 48 L58 54 M40 54 L48 60")}
    <ellipse cx="32" cy="46" rx="13" ry="15" fill="#2b1d14"/>
    <path d="M32 32 V61" stroke="#000" stroke-width="1.4"/>
    <ellipse cx="27" cy="41" rx="2.6" ry="5" fill="#fff" opacity=".18"/>
    <ellipse cx="32" cy="27" rx="11" ry="6" fill="#3a271b"/>
    <path d="M24 24 Q16 14 22 4 Q22 12 28 22Z" fill="#3a271b"/>
    <path d="M40 24 Q48 14 42 4 Q42 12 36 22Z" fill="#3a271b"/>
    <path d="M20 13 L17 12 M44 13 L47 12" stroke="#3a271b" stroke-width="2.2" stroke-linecap="round"/>
    ${eye(25, 27, 1.7)}${eye(39, 27, 1.7)}`),

  // セミ：すきとおった はね
  cicada: svg(`${shadow(32, 61, 18)}
    ${leg("M26 26 L18 24 M26 29 L17 32 M27 32 L20 38")}
    ${leg("M38 26 L46 24 M38 29 L47 32 M37 32 L44 38")}
    <path d="M27 22 Q8 34 18 58 Q28 52 31 30Z" fill="#d0ebff" opacity=".85"/>
    <path d="M37 22 Q56 34 46 58 Q36 52 33 30Z" fill="#d0ebff" opacity=".85"/>
    <path d="M27 24 Q15 36 20 54 M37 24 Q49 36 44 54" stroke="#74a9cf" stroke-width="1" fill="none"/>
    <ellipse cx="32" cy="38" rx="7" ry="16" fill="#5c4033"/>
    <path d="M26 42 H38 M26 47 H38" stroke="#3b2a1a" stroke-width="1.4"/>
    <ellipse cx="32" cy="20" rx="10" ry="6" fill="#4a7c59"/>
    <circle cx="23" cy="19" r="3.4" fill="#3b2a1a"/><circle cx="41" cy="19" r="3.4" fill="#3b2a1a"/>
    <circle cx="22" cy="18" r="1.1" fill="#fff"/><circle cx="40" cy="18" r="1.1" fill="#fff"/>`),

  // バッタ：長い うしろ足
  grasshopper: svg(`${shadow(32, 60, 26)}
    ${leg("M24 40 L22 50 L18 56 M30 41 L30 52 L26 57")}
    <path d="M38 38 L52 20 L58 56" stroke="#4c9a2a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 34 Q30 26 54 36 Q34 46 14 42Z" fill="#69b33b"/>
    <path d="M18 33 Q34 28 52 35" stroke="#4c9a2a" stroke-width="1.6" fill="none"/>
    <ellipse cx="13" cy="36" rx="8" ry="7" fill="#82c91e"/>
    <path d="M9 30 Q4 16 2 12 M12 29 Q12 16 16 8" stroke="#4c9a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${eye(10, 34, 2)}`),

  // カマキリ：かまの 前足 2本＋歩く 足 4本（どれも 胸から）、三角の 頭
  mantis: svg(`${shadow(34, 61, 20)}
    ${leg("M31 26 L22 34 L20 44 M32 28 L26 40 L26 52 M34 26 L42 34 L46 44 M34 28 L38 40 L40 52").replace(/#3b2a1a/g, "#5c940d")}
    <path d="M30 26 Q34 44 46 58 Q50 56 48 52 Q40 40 36 26Z" fill="#82c91e"/>
    <path d="M28 14 L30 30 L36 30 L34 14Z" fill="#94d82d"/>
    <path d="M30 20 L20 26 L22 12 M22 12 L18 16" stroke="#5c940d" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M34 20 L44 26 L42 12 M42 12 L46 16" stroke="#5c940d" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 6 L40 6 L32 15Z" fill="#94d82d"/>
    <path d="M27 5 Q22 0 18 0 M37 5 Q42 0 46 0" stroke="#5c940d" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <circle cx="25" cy="7" r="2.4" fill="#5c940d"/><circle cx="39" cy="7" r="2.4" fill="#5c940d"/>`),

  // トンボ：はね 4枚、細長い しっぽ
  dragonfly: svg(`${shadow(32, 61, 14)}
    <ellipse cx="18" cy="20" rx="15" ry="5" fill="#d0ebff" opacity=".9" transform="rotate(-12 18 20)"/>
    <ellipse cx="46" cy="20" rx="15" ry="5" fill="#d0ebff" opacity=".9" transform="rotate(12 46 20)"/>
    <ellipse cx="19" cy="30" rx="14" ry="4.6" fill="#c5e3fb" opacity=".9" transform="rotate(10 19 30)"/>
    <ellipse cx="45" cy="30" rx="14" ry="4.6" fill="#c5e3fb" opacity=".9" transform="rotate(-10 45 30)"/>
    <rect x="29" y="16" width="6" height="16" rx="3" fill="#1c7ed6"/>
    <rect x="30" y="30" width="4" height="30" rx="2" fill="#339af0"/>
    <path d="M30 38 H34 M30 45 H34 M30 52 H34" stroke="#1864ab" stroke-width="1"/>
    <circle cx="27" cy="12" r="4.6" fill="#1864ab"/><circle cx="37" cy="12" r="4.6" fill="#1864ab"/>
    <circle cx="26" cy="10.5" r="1.4" fill="#fff"/><circle cx="36" cy="10.5" r="1.4" fill="#fff"/>`),

  // アリ：あたま・むね・はら（横から 見て 足 3本。反対側の 3本は かくれて いる）
  ant: svg(`${shadow(32, 60, 24)}
    ${leg("M30 34 L24 44 L20 50 M32 35 L32 46 L30 52 M34 34 L40 44 L44 50")}
    <ellipse cx="48" cy="33" rx="12" ry="10" fill="#2b2b2b"/>
    <ellipse cx="32" cy="32" rx="6" ry="5" fill="#2b2b2b"/>
    <circle cx="16" cy="30" r="9" fill="#2b2b2b"/>
    <path d="M12 22 Q8 12 2 10 M17 21 Q18 12 22 6" stroke="#2b2b2b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="12" cy="28" r="2" fill="#fff"/><circle cx="12.4" cy="28.4" r="1" fill="#1d1d1d"/>
    <ellipse cx="44" cy="29" rx="4" ry="2" fill="#fff" opacity=".2"/>`),

  // クモ：足 8本（昆虫では ない）
  spider: svg(`${shadow(32, 60, 22)}
    <path d="M26 28 L16 18 L8 22 M25 32 L12 28 L4 34 M25 37 L12 40 L6 48 M27 41 L18 50 L14 58
             M38 28 L48 18 L56 22 M39 32 L52 28 L60 34 M39 37 L52 40 L58 48 M37 41 L46 50 L50 58"
      stroke="#3a3a3a" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="32" cy="42" rx="11" ry="12" fill="#495057"/>
    <circle cx="32" cy="27" r="8" fill="#343a40"/>
    ${eye(29, 26, 2)}${eye(35, 26, 2)}
    <path d="M32 36 L28 44 H36Z" fill="#fab005"/>`),

  // ---------- 宇宙 ----------
  // 地球：青い 海と 緑の 陸
  earth: svg(`
    <circle cx="32" cy="32" r="26" fill="#339af0"/>
    <path d="M16 18 Q24 12 30 18 Q28 26 20 26 Q14 30 10 26 Q11 21 16 18Z" fill="#51cf66"/>
    <path d="M34 30 Q44 26 48 34 Q46 46 38 50 Q34 42 36 38 Q32 34 34 30Z" fill="#51cf66"/>
    <path d="M14 40 Q20 38 22 44 Q18 48 14 46Z" fill="#51cf66"/>
    <path d="M22 10 Q32 8 40 12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M36 58 A26 26 0 0 0 58 32 A26 26 0 0 1 32 58Z" fill="#000" opacity=".12"/>`),

  // 火星：赤い 星
  mars: svg(`
    <circle cx="32" cy="32" r="24" fill="#e8590c"/>
    <circle cx="24" cy="24" r="4" fill="#c2410c"/><circle cx="38" cy="38" r="5" fill="#c2410c"/><circle cx="40" cy="20" r="2.6" fill="#c2410c"/><circle cx="22" cy="42" r="2.6" fill="#c2410c"/>
    <path d="M24 9 Q32 7 40 9" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M36 56 A24 24 0 0 0 56 32 A24 24 0 0 1 32 56Z" fill="#000" opacity=".14"/>`),

  // 土星：大きな 輪
  saturn: svg(`
    <ellipse cx="32" cy="34" rx="30" ry="9" fill="none" stroke="#c9a86a" stroke-width="5" transform="rotate(-14 32 34)"/>
    <circle cx="32" cy="32" r="17" fill="#f2c879"/>
    <path d="M16 27 Q32 23 48 27 M15 35 Q32 31 49 35" stroke="#d9a74a" stroke-width="3" fill="none"/>
    <path d="M37 48 A17 17 0 0 0 49 32 A17 17 0 0 1 32 49Z" fill="#000" opacity=".1"/>
    <path d="M7 41 Q32 36 57 24" stroke="#e8cd96" stroke-width="5" fill="none" stroke-linecap="round"/>`),

  // 木星：しまもようと 大きな 赤い 点
  jupiter: svg(`
    <circle cx="32" cy="32" r="27" fill="#e9c9a3"/>
    <path d="M7 22 H57 M5 32 H59 M7 42 H57" stroke="#c08a5a" stroke-width="5"/>
    <path d="M10 27 H54 M10 37 H54" stroke="#f3dfc6" stroke-width="2.4"/>
    <ellipse cx="40" cy="44" rx="6" ry="3.6" fill="#c0392b"/>
    <path d="M38 58 A27 27 0 0 0 59 32 A27 27 0 0 1 32 59Z" fill="#000" opacity=".12"/>`),

  // ---------- 恐竜・大昔の 生き物 ----------
  // ティラノサウルス：大きな 頭、短い 前足、2本足
  trex: svg(`${shadow(32, 60, 22)}
    <path d="M22 40 Q8 40 2 52 Q14 50 24 46Z" fill="#6c8e3a"/>
    <rect x="26" y="44" width="7" height="14" rx="3" fill="#5f7f31"/><rect x="34" y="44" width="7" height="14" rx="3" fill="#6c8e3a"/>
    <path d="M24 58 H34 M32 58 H42" stroke="#4d6a27" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="32" cy="38" rx="13" ry="12" fill="#7ba142"/>
    <ellipse cx="36" cy="42" rx="7" ry="6" fill="#c3d98f"/>
    <path d="M40 36 L46 38 L45 41" stroke="#5f7f31" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 28 Q30 12 44 10 Q60 10 61 20 Q61 28 50 28 L38 30Z" fill="#7ba142"/>
    <path d="M40 24 L60 23 Q58 29 48 29 L38 30Z" fill="#5f7f31"/>
    <path d="M44 24 L45.5 27 L47 24 M50 24 L51.5 27 L53 24 M56 24 L57 26.5 L58 24" fill="#fff"/>
    ${eye(44, 15, 2.2)}`),

  // トリケラトプス：角 3本と えりかざり、4本足
  triceratops: svg(`${shadow(32, 60, 26)}
    <path d="M44 34 Q60 34 63 44 Q54 42 46 42Z" fill="#c9773b"/>
    <rect x="18" y="44" width="8" height="14" rx="3" fill="#c9773b"/><rect x="40" y="44" width="8" height="14" rx="3" fill="#c9773b"/>
    <ellipse cx="34" cy="38" rx="19" ry="12" fill="#e08a46"/>
    <rect x="14" y="46" width="8" height="13" rx="3" fill="#e08a46"/><rect x="36" y="46" width="8" height="13" rx="3" fill="#e08a46"/>
    <path d="M24 16 A15 15 0 0 1 30 44 L20 40Z" fill="#f2b278"/>
    <g fill="#e08a46"><circle cx="27" cy="17" r="1.8"/><circle cx="32" cy="24" r="1.8"/><circle cx="33" cy="32" r="1.8"/></g>
    <ellipse cx="16" cy="34" rx="12" ry="8.5" fill="#e08a46"/>
    <path d="M8 30 L0 13 L15 27Z" fill="#d9c49a"/>
    <path d="M16 27 L11 9 L23 27Z" fill="#d9c49a"/>
    <path d="M5 34 L1 28 L8 33Z" fill="#d9c49a"/>
    <path d="M4 37 Q5 41 10 40" stroke="#a9622e" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${eye(16, 32, 2)}`),

  // ステゴサウルス：せなかの 板と しっぽの とげ
  stegosaurus: svg(`${shadow(32, 60, 26)}
    <path d="M48 40 Q58 40 62 34" stroke="#5c9e8e" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M57 35 L61 27 M60 36 L64 30" stroke="#e67700" stroke-width="3" stroke-linecap="round"/>
    <g fill="#f08c00"><path d="M18 30 L20 18 L26 28Z"/><path d="M24 26 L28 10 L34 24Z"/><path d="M32 24 L38 8 L42 24Z"/><path d="M40 26 L46 14 L48 30Z"/></g>
    <ellipse cx="34" cy="38" rx="19" ry="11" fill="#6cb5a4"/>
    <rect x="18" y="44" width="7" height="14" rx="3" fill="#5c9e8e"/><rect x="40" y="44" width="7" height="14" rx="3" fill="#5c9e8e"/>
    <rect x="23" y="45" width="7" height="14" rx="3" fill="#6cb5a4"/><rect x="45" y="44" width="7" height="14" rx="3" fill="#6cb5a4"/>
    <path d="M17 38 Q8 40 6 46 Q8 50 14 48 Q18 46 20 42Z" fill="#6cb5a4"/>
    ${eye(10, 44, 1.6)}`),

  // プテラノドン：大きな つばさ、頭の うしろの とさか（恐竜では なく 翼竜）
  pteranodon: svg(`
    <path d="M32 28 Q16 18 2 26 Q14 30 22 38 Z" fill="#9775fa"/>
    <path d="M32 28 Q48 18 62 26 Q50 30 42 38 Z" fill="#845ef7"/>
    <ellipse cx="32" cy="36" rx="6" ry="10" fill="#b197fc"/>
    <path d="M28 46 L26 54 M36 46 L38 54" stroke="#7048e8" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="32" cy="22" r="6" fill="#b197fc"/>
    <path d="M34 20 L46 14 L36 24Z" fill="#9775fa"/>
    <path d="M28 22 L12 18 L28 26Z" fill="#fcc419"/>
    ${eye(31, 20, 1.6)}`),
};
