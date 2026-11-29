// ろぼっとの え（むきごとに ちがう え）。dir: 0=うえ（うしろすがた） 1=みぎ 2=した（しょうめん） 3=ひだり
const STROKE = 'stroke="#3d4a5c" stroke-width="3" stroke-linejoin="round"';
const HEAD = "#a9bdd3", BODY = "#8299b3", DARK = "#5f7591", LIGHT = "#ffd43b";

/** しょうめん（したを むいている）。トップの ゲームの アイコンにも つかう */
export function front() {
  return `
    <line x1="50" y1="6" x2="50" y2="18" ${STROKE}/><circle cx="50" cy="6" r="5" fill="${LIGHT}" ${STROKE}/>
    <rect x="16" y="18" width="68" height="44" rx="13" fill="${HEAD}" ${STROKE}/>
    <circle cx="36" cy="38" r="9" fill="#fff" ${STROKE}/><circle cx="64" cy="38" r="9" fill="#fff" ${STROKE}/>
    <circle cx="36" cy="40" r="4.5" fill="#1d2633"/><circle cx="64" cy="40" r="4.5" fill="#1d2633"/>
    <rect x="38" y="51" width="24" height="5" rx="2.5" fill="#1d2633"/>
    <rect x="9" y="32" width="7" height="14" rx="3" fill="#ff6b6b" ${STROKE}/><rect x="84" y="32" width="7" height="14" rx="3" fill="#ff6b6b" ${STROKE}/>
    <rect x="28" y="64" width="44" height="26" rx="7" fill="${BODY}" ${STROKE}/>
    <circle cx="50" cy="77" r="5" fill="${LIGHT}" ${STROKE}/>
    <rect x="30" y="90" width="14" height="7" rx="3" fill="${DARK}" ${STROKE}/><rect x="56" y="90" width="14" height="7" rx="3" fill="${DARK}" ${STROKE}/>`;
}

/** うしろすがた（うえを むいている）：かおは みえない。せなかに ふた と ねじ */
function back() {
  return `
    <line x1="50" y1="6" x2="50" y2="18" ${STROKE}/><circle cx="50" cy="6" r="5" fill="${LIGHT}" ${STROKE}/>
    <rect x="16" y="18" width="68" height="44" rx="13" fill="${HEAD}" ${STROKE}/>
    <rect x="32" y="28" width="36" height="24" rx="5" fill="${BODY}" ${STROKE}/>
    <circle cx="38" cy="34" r="2" fill="#3d4a5c"/><circle cx="62" cy="34" r="2" fill="#3d4a5c"/>
    <circle cx="38" cy="46" r="2" fill="#3d4a5c"/><circle cx="62" cy="46" r="2" fill="#3d4a5c"/>
    <rect x="9" y="32" width="7" height="14" rx="3" fill="#ff6b6b" ${STROKE}/><rect x="84" y="32" width="7" height="14" rx="3" fill="#ff6b6b" ${STROKE}/>
    <rect x="28" y="64" width="44" height="26" rx="7" fill="${BODY}" ${STROKE}/>
    <rect x="38" y="68" width="24" height="16" rx="4" fill="${DARK}" ${STROKE}/>
    <rect x="30" y="90" width="14" height="7" rx="3" fill="${DARK}" ${STROKE}/><rect x="56" y="90" width="14" height="7" rx="3" fill="${DARK}" ${STROKE}/>`;
}

/** よこがお（みぎを むいている）：め は みぎがわ に 1つ、みぎに はなと うで */
function side() {
  return `
    <line x1="46" y1="6" x2="46" y2="18" ${STROKE}/><circle cx="46" cy="6" r="5" fill="${LIGHT}" ${STROKE}/>
    <rect x="20" y="18" width="60" height="44" rx="13" fill="${HEAD}" ${STROKE}/>
    <rect x="78" y="34" width="12" height="10" rx="4" fill="${HEAD}" ${STROKE}/>
    <circle cx="64" cy="37" r="9" fill="#fff" ${STROKE}/><circle cx="68" cy="38" r="4.5" fill="#1d2633"/>
    <rect x="58" y="51" width="16" height="5" rx="2.5" fill="#1d2633"/>
    <circle cx="34" cy="40" r="6" fill="#ff6b6b" ${STROKE}/>
    <rect x="30" y="64" width="40" height="26" rx="7" fill="${BODY}" ${STROKE}/>
    <rect x="56" y="70" width="30" height="8" rx="4" fill="${DARK}" ${STROKE}/>
    <rect x="34" y="90" width="30" height="7" rx="3" fill="${DARK}" ${STROKE}/>`;
}

export function robotSVG(dir) {
  const d = ((dir % 4) + 4) % 4;
  const body = d === 0 ? back() : d === 2 ? front() : side();
  // ひだりむきは みぎむきを はんてん
  const flip = d === 3 ? ' transform="translate(100 0) scale(-1 1)"' : "";
  return `<svg viewBox="0 0 100 100" class="robot-svg" aria-hidden="true"><g${flip}>${body}</g></svg>`;
}
