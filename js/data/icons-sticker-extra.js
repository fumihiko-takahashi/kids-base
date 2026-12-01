// シールよう の きりぬき アイコン（そら・じめん・うみ の はいけい なし。シーンの アイコンの シールばん）
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

export const STICKER_EXTRA_ICONS = {
  // ぞう：まるい からだ・おおきな みみ・はなを くるんと あげた こぞう
  "st-elephant": svg(`
    <path d="M9 36 Q4 38 5 43" stroke="#8d9eb1" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <rect x="13" y="42" width="9" height="16" rx="4" fill="#8d9eb1"/><rect x="33" y="42" width="9" height="16" rx="4" fill="#8d9eb1"/>
    <ellipse cx="28" cy="38" rx="20" ry="16" fill="#a9b9ca"/>
    <path d="M10 42 Q28 58 46 42 Q40 52 28 53 Q16 52 10 42Z" fill="#97a8ba"/>
    <rect x="22" y="44" width="9" height="15" rx="4" fill="#a9b9ca"/><rect x="40" y="42" width="9" height="17" rx="4" fill="#a9b9ca"/>
    <g fill="#e9edf2"><ellipse cx="26.5" cy="58" rx="3" ry="1.4"/><ellipse cx="44.5" cy="58" rx="3" ry="1.4"/></g>
    <path d="M54 32 Q60 40 57 46 Q55 51 60 51" stroke="#b5c4d3" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="44" cy="25" r="14" fill="#b5c4d3"/>
    <ellipse cx="35" cy="27" rx="10" ry="13" fill="#97a8ba"/><ellipse cx="35.5" cy="27.5" rx="6.5" ry="9" fill="#f5bfcb"/>
    <circle cx="48" cy="22" r="2.6" fill="#1d1d1d"/><circle cx="48.9" cy="21.1" r="0.9" fill="#fff"/>
    <circle cx="51" cy="29" r="2.4" fill="#f5a9b8"/>
    <path d="M42 12 Q46 10 50 12" stroke="#d3dde7" stroke-width="2" fill="none" stroke-linecap="round"/>`),

  // きりん：ながい くびと もようの ある きりん
  "st-giraffe": svg(`
    <path d="M14 34 Q9 40 10 47" stroke="#e0ad45" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="10" cy="48" r="2.2" fill="#8a5a2b"/>
    <g fill="#e0ad45"><rect x="17" y="38" width="5" height="20" rx="2.2"/><rect x="34" y="38" width="5" height="20" rx="2.2"/></g>
    <ellipse cx="29" cy="37" rx="16" ry="10" fill="#f2c45a"/>
    <path d="M36 34 L41 14 L51 14 L47 38Z" fill="#f2c45a"/>
    <g fill="#f2c45a"><rect x="23" y="40" width="5" height="19" rx="2.2"/><rect x="40" y="38" width="5" height="21" rx="2.2"/></g>
    <g fill="#8a5a2b"><rect x="17" y="56" width="5" height="3" rx="1.2"/><rect x="34" y="56" width="5" height="3" rx="1.2"/><rect x="23" y="57" width="5" height="3" rx="1.2"/><rect x="40" y="57" width="5" height="3" rx="1.2"/></g>
    <g fill="#d18a3a"><circle cx="21" cy="34" r="3"/><circle cx="29" cy="32" r="3.2"/><circle cx="25" cy="41" r="2.6"/><circle cx="35" cy="40" r="2.8"/><circle cx="38" cy="31" r="2.4"/><circle cx="44" cy="28" r="2.2"/><circle cx="46" cy="21" r="2"/><circle cx="17" cy="40" r="1.8"/></g>
    <path d="M44 8 L43 3 M50 7 L50 2.5" stroke="#c4822a" stroke-width="2.4" stroke-linecap="round"/><circle cx="43" cy="3" r="2" fill="#8a5a2b"/><circle cx="50" cy="2.8" r="2" fill="#8a5a2b"/>
    <ellipse cx="39" cy="10" rx="4" ry="2.2" fill="#e0ad45" transform="rotate(-20 39 10)"/>
    <ellipse cx="48" cy="12" rx="9" ry="7" fill="#f2c45a"/>
    <ellipse cx="54" cy="14.5" rx="6" ry="4.5" fill="#f8dc9a"/>
    <circle cx="48" cy="10" r="2" fill="#1d1d1d"/><circle cx="48.7" cy="9.3" r="0.7" fill="#fff"/>
    <g fill="#c4822a"><circle cx="55" cy="13" r="0.9"/><circle cx="58" cy="13.4" r="0.9"/></g>
    <path d="M53 17 Q56 18.5 59 16.5" stroke="#c4822a" stroke-width="1" fill="none" stroke-linecap="round"/>`),

  // らくだ：こぶが ふたつ ある らくだ
  "st-camel": svg(`
    <path d="M12 36 Q7 39 8 46" stroke="#c08850" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <g fill="#c08850"><rect x="15" y="40" width="4.6" height="18" rx="2"/><rect x="35" y="40" width="4.6" height="18" rx="2"/></g>
    <path d="M44 36 Q53 33 53 18" stroke="#d9a066" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M12 40 Q10 30 18 30 Q19 17 25 17 Q31 17 32 27 Q34 17 39 17 Q46 17 46 30 Q50 33 50 40 Q50 46 43 46 L18 46 Q12 46 12 40Z" fill="#d9a066"/>
    <path d="M14 42 Q30 50 48 42 Q46 46 43 46 L18 46 Q14 46 14 42Z" fill="#c99358"/>
    <path d="M21 22 Q25 19 28 22 M35 22 Q39 19 42 22" stroke="#ecc08f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <g fill="#d9a066"><rect x="21" y="42" width="4.6" height="17" rx="2"/><rect x="41" y="42" width="4.6" height="17" rx="2"/></g>
    <g fill="#9a6a3a"><rect x="15" y="56" width="4.6" height="2.6" rx="1.2"/><rect x="35" y="56" width="4.6" height="2.6" rx="1.2"/><rect x="21" y="57" width="4.6" height="2.6" rx="1.2"/><rect x="41" y="57" width="4.6" height="2.6" rx="1.2"/></g>
    <ellipse cx="50" cy="11" rx="2.2" ry="3" fill="#c08850" transform="rotate(-25 50 11)"/>
    <ellipse cx="55" cy="16" rx="7.5" ry="6" fill="#d9a066"/>
    <ellipse cx="59.5" cy="18" rx="3.5" ry="3.5" fill="#ecc08f"/>
    <circle cx="55" cy="14" r="1.9" fill="#1d1d1d"/><circle cx="55.6" cy="13.4" r="0.7" fill="#fff"/>
    <path d="M53 12 Q55 10.5 57.5 12" stroke="#9a6a3a" stroke-width="0.9" fill="none" stroke-linecap="round"/>
    <circle cx="61" cy="17" r="0.8" fill="#9a6a3a"/>`),

  // いるか：ぴょんと ジャンプ している いるか
  "st-dolphin": svg(`
    <path d="M15 49 Q6 49 3 58 Q10 54 15 55 Q16 61 22 62 Q21 55 18 50Z" fill="#4a7ab0"/>
    <path d="M26 21 Q27 7 38 9 Q34 13 34 18Z" fill="#4a7ab0"/>
    <path d="M60 22 Q56 26 48 26 Q28 28 19 51 L12 48 Q17 20 44 11 Q54 9 58 15 Q62 18 60 22Z" fill="#5b95d0"/>
    <path d="M59 22.5 Q55 26 48 26 Q30 28 19 51 L16.5 50 Q24 30 40 24 Q50 21.5 59 22.5Z" fill="#cfe3f5"/>
    <path d="M38 25 Q37 34 30 35 Q32 29 33 26Z" fill="#4a7ab0"/>
    <path d="M20 40 Q24 26 38 18" stroke="#78aee0" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="16.5" r="2.2" fill="#1d1d1d"/><circle cx="50.8" cy="15.8" r="0.8" fill="#fff"/>
    <path d="M53 22.5 Q56 23.5 59 21.5" stroke="#3d6a9e" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <circle cx="52" cy="20" r="1.6" fill="#f5b5c4"/>`),

  // きょうりゅう：あたまの おおきな かわいい ティラノサウルス
  "st-trex": svg(`
    <path d="M22 42 Q10 46 3 58 Q14 56 26 52Z" fill="#5fa851"/>
    <rect x="31" y="48" width="9" height="11" rx="4" fill="#5fa851"/><ellipse cx="37" cy="59" rx="5" ry="2.4" fill="#5fa851"/>
    <g fill="#f6a04d"><path d="M32 9 L25 2.5 L26 13Z"/><path d="M26 14 L17 11 L23 21Z"/><path d="M22 26 L13 25 L19 33Z"/><path d="M18 35 L10 37 L16 42Z"/></g>
    <ellipse cx="28" cy="42" rx="13" ry="14" fill="#7cc66b"/>
    <ellipse cx="32" cy="45" rx="7" ry="9.5" fill="#d9f0b8"/>
    <rect x="19" y="49" width="9" height="11" rx="4" fill="#7cc66b"/><ellipse cx="25" cy="59.5" rx="5" ry="2.4" fill="#7cc66b"/>
    <ellipse cx="40" cy="20" rx="18" ry="13" fill="#7cc66b"/>
    <path d="M24 26 Q40 36 57 22 Q56 30 46 32 Q32 34 24 26Z" fill="#6bb65b"/>
    <path d="M44 26 Q50 29 56 23" stroke="#3f7a34" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M47 27.6 L48.5 30 L50 27.8Z" fill="#fff"/>
    <circle cx="42" cy="16" r="3.2" fill="#1d1d1d"/><circle cx="43.1" cy="14.9" r="1.1" fill="#fff"/>
    <circle cx="53" cy="15" r="1" fill="#3f7a34"/>
    <circle cx="44" cy="23" r="2.4" fill="#f5a9b8"/>
    <path d="M37 37 Q42 38 43 41" stroke="#6bb65b" stroke-width="3" fill="none" stroke-linecap="round"/>`),

  // たこ：ひもと しっぽの ついた ひしがたの たこ
  "st-kite": svg(`
    <path d="M38 22 Q26 40 18 48 Q10 56 4 60" stroke="#8a7a66" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M38 40 Q32 46 38 51 Q44 56 38 62" stroke="#e5534b" stroke-width="1.6" fill="none"/>
    <path d="M38 47 L33 44 L33 50Z M38 47 L43 44 L43 50Z" fill="#f6c344"/><circle cx="38" cy="47" r="1.3" fill="#e0a52a"/>
    <path d="M40 57 L35 54 L35 60Z M40 57 L45 54 L45 60Z" fill="#4a90d9"/><circle cx="40" cy="57" r="1.3" fill="#3a78bd"/>
    <path d="M38 3 L21 20 L38 22Z" fill="#e5534b"/><path d="M38 3 L57 20 L38 22Z" fill="#f6c344"/>
    <path d="M21 20 L38 41 L38 22Z" fill="#4a90d9"/><path d="M57 20 L38 41 L38 22Z" fill="#5cb85c"/>
    <path d="M38 4 L38 40 M22 20 L56 20" stroke="#fdf3dc" stroke-width="1.4" opacity="0.8"/>
    <circle cx="38" cy="21" r="2" fill="#fdf3dc"/>`),

  // さくら：５まいの はなびらの さくらの はな
  "st-blossom": svg(`
    ${[0, 72, 144, 216, 288].map((a) => `<path d="M32 33 Q17 21 22 8 Q27 3 32 8 Q37 3 42 8 Q47 21 32 33Z" fill="#ffb7c9" transform="rotate(${a} 32 33)"/>`).join("")}
    ${[0, 72, 144, 216, 288].map((a) => `<path d="M32 33 Q25 25 28 17 Q32 21 32 21 Q32 21 36 17 Q39 25 32 33Z" fill="#fbd3dd" transform="rotate(${a} 32 33)"/>`).join("")}
    <circle cx="32" cy="33" r="6" fill="#f37b9b"/>
    ${[36, 108, 180, 252, 324].map((a) => {
      const r = (a * Math.PI) / 180, x = 32 + 9 * Math.sin(r), y = 33 - 9 * Math.cos(r);
      return `<path d="M32 33 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#e05a80" stroke-width="1.2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="#ffd54f"/>`;
    }).join("")}
    <circle cx="32" cy="33" r="2.4" fill="#ffd54f"/>`),

  // おしろ：とんがりやねの とうが ある せいようの おしろ
  "st-castle": svg(`
    <path d="M12 9 L12 3 L17 5 L12 7" fill="#e5534b" stroke="#8a7a66" stroke-width="1"/><path d="M52 9 L52 3 L57 5 L52 7" fill="#e5534b" stroke="#8a7a66" stroke-width="1"/>
    <rect x="17" y="32" width="30" height="27" fill="#f3eff7"/><rect x="34" y="32" width="13" height="27" fill="#e2dceb"/>
    <g fill="#f3eff7"><rect x="17" y="29" width="5" height="4"/><rect x="25" y="29" width="5" height="4"/><rect x="34" y="29" width="5" height="4"/><rect x="42" y="29" width="5" height="4"/></g>
    <rect x="25" y="19" width="14" height="14" fill="#f3eff7"/><rect x="32" y="19" width="7" height="14" fill="#e2dceb"/>
    <path d="M22 20 L32 3 L42 20Z" fill="#4f7fd0"/><path d="M32 3 L42 20 L32 20Z" fill="#3f68b0"/>
    <rect x="6" y="24" width="12" height="35" fill="#f3eff7"/><rect x="12" y="24" width="6" height="35" fill="#e2dceb"/>
    <rect x="46" y="24" width="12" height="35" fill="#f3eff7"/><rect x="52" y="24" width="6" height="35" fill="#e2dceb"/>
    <path d="M3 26 L12 8 L21 26Z" fill="#4f7fd0"/><path d="M12 8 L21 26 L12 26Z" fill="#3f68b0"/>
    <path d="M43 26 L52 8 L61 26Z" fill="#4f7fd0"/><path d="M52 8 L61 26 L52 26Z" fill="#3f68b0"/>
    <path d="M26 59 L26 49 Q32 42 38 49 L38 59Z" fill="#9a6a3a"/><path d="M32 45 L32 59" stroke="#7a5228" stroke-width="1"/>
    <g fill="#5b6fa8"><path d="M10 42 L10 37 Q12 34 14 37 L14 42Z"/><path d="M50 42 L50 37 Q52 34 54 37 L54 42Z"/><path d="M30 29 L30 25 Q32 22 34 25 L34 29Z"/></g>
    <rect x="3" y="58" width="58" height="2" rx="1" fill="#cfc6dc"/>`),

  // やま：ゆきを かぶった ふじさんの ような やま
  "st-mountain": svg(`
    <path d="M2 56 L24 14 Q32 9 40 14 L62 56 Q32 59 2 56Z" fill="#5b85c9"/>
    <path d="M40 14 L62 56 Q54 57.5 44 57.8 Q42 36 36 22Z" fill="#4a6fae"/>
    <path d="M24 14 Q32 9 40 14 L47 27 Q43 31 40 27 Q37 33 32 28 Q27 33 24 27 Q21 31 17 27Z" fill="#ffffff"/>
    <path d="M40 14 L47 27 Q43 31 40 27 Q39 22 36 20Z" fill="#e3ecf7"/>
    <path d="M10 48 Q14 44 18 47 M46 48 Q50 44 54 47" stroke="#7ba1db" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  // ひこうき：そらの はいけい なし。白い 機体に 青い しっぽと まど（ななめ うえに とぶ）
  "st-airplane": svg(`
    <g transform="rotate(-30 32 32)">
      <path d="M28 25 L18 3 L27 3 L41 25Z M28 39 L18 61 L27 61 L41 39Z" fill="#c9d4e2"/>
      <path d="M4 30 Q4 25 11 25 L51 25 Q61 25 63 32 Q61 39 51 39 L11 39 Q4 39 4 34Z" fill="#f4f7fb"/>
      <path d="M4 33 Q4 39 11 39 L51 39 Q61 39 63 32 L4 32Z" fill="#dfe6ef"/>
      <path d="M6 25 L2 12 L9 12 L16 25Z" fill="#3c79d6"/>
      <g fill="#3c79d6"><circle cx="45" cy="30" r="1.8"/><circle cx="39" cy="30" r="1.8"/><circle cx="33" cy="30" r="1.8"/><circle cx="27" cy="30" r="1.8"/></g>
      <path d="M54 27 Q59 28 60.5 31 L54 31Z" fill="#3c79d6"/>
    </g>`),
};
