// おはなしの え（オリジナル）。ばめん は viewBox 0 0 120 90 の SVG。
// にんげん・どうぶつ・こもの を くみあわせて ばめんを つくる。
const S = 'stroke="#3d3d3d" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';

/** かお（ひょうじょう）。cx, cy：かおの まんなか、r：おおきさ。め には ひかりを いれて やさしい かおに する */
function face(cx, cy, r, mood) {
  const ex = r * 0.36, ey = cy - r * 0.05, er = r * 0.13;
  const eye = (x) => mood === "happy"
    ? `<path d="M${x - er * 1.2} ${ey + er * 0.4} Q${x} ${ey - er * 1.3} ${x + er * 1.2} ${ey + er * 0.4}" fill="none" stroke="#3d3d3d" stroke-width="${Math.max(1.4, r * 0.11)}" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="${ey}" rx="${er}" ry="${er * (mood === "surprised" ? 1.45 : 1.2)}" fill="#3d3d3d"/><circle cx="${x + er * 0.35}" cy="${ey - er * 0.45}" r="${er * 0.38}" fill="#fff"/>`;
  const my = cy + r * 0.4, mw = r * 0.26;
  let mouth = "", extra = "";
  if (mood === "happy") mouth = `<path d="M${cx - mw} ${my - 1} Q${cx} ${my + r * 0.34} ${cx + mw} ${my - 1} Z" fill="#e8590c"/>`;
  else if (mood === "sad") { mouth = `<path d="M${cx - mw} ${my + 2} Q${cx} ${my - r * 0.18} ${cx + mw} ${my + 2}" fill="none" stroke="#3d3d3d" stroke-width="1.5" stroke-linecap="round"/>`; extra = `<path d="M${cx + ex + er * 0.2} ${ey + er * 1.6} q-1.6 3.6 0 5 q1.6 -1.4 0 -5" fill="#74c0fc"/>`; }
  else if (mood === "surprised") mouth = `<ellipse cx="${cx}" cy="${my}" rx="${r * 0.12}" ry="${r * 0.17}" fill="#e8590c"/>`;
  else if (mood === "angry") { mouth = `<path d="M${cx - mw * 0.8} ${my + 1.5} Q${cx} ${my - 1} ${cx + mw * 0.8} ${my + 1.5}" fill="none" stroke="#3d3d3d" stroke-width="1.5" stroke-linecap="round"/>`; extra = `<path d="M${cx - ex - er * 1.5} ${ey - er * 2.3} L${cx - ex + er} ${ey - er * 1.5} M${cx + ex + er * 1.5} ${ey - er * 2.3} L${cx + ex - er} ${ey - er * 1.5}" stroke="#3d3d3d" stroke-width="1.5" stroke-linecap="round"/>`; }
  else mouth = `<path d="M${cx - mw * 0.6} ${my} Q${cx} ${my + r * 0.12} ${cx + mw * 0.6} ${my}" fill="none" stroke="#3d3d3d" stroke-width="1.5" stroke-linecap="round"/>`;
  const cheeks = `<ellipse cx="${cx - r * 0.6}" cy="${my - r * 0.12}" rx="${r * 0.15}" ry="${r * 0.1}" fill="#ff8787" opacity="${mood === "sad" ? 0.25 : 0.45}"/><ellipse cx="${cx + r * 0.6}" cy="${my - r * 0.12}" rx="${r * 0.15}" ry="${r * 0.1}" fill="#ff8787" opacity="${mood === "sad" ? 0.25 : 0.45}"/>`;
  return eye(cx - ex) + eye(cx + ex) + cheeks + mouth + extra;
}

/** こども。arm：down / up（かたてを あげる）/ hold（まえに だす） */
export function kid(x, y, { mood = "neutral", shirt = "#4dabf7", arm = "down" } = {}) {
  // かおの ふちは はだと おなじ いろ（こい ふちは もみあげの ように みえるので つかわない）
  const skin = "#ffe0bd", line = 'stroke="#f5cda4" stroke-width="0.8"';
  const armR = arm === "up" ? `M${x + 7} ${y + 5} Q${x + 13} ${y} ${x + 14} ${y - 6}` : arm === "hold" ? `M${x + 7} ${y + 6} Q${x + 12} ${y + 6} ${x + 15} ${y + 3}` : `M${x + 7} ${y + 5} Q${x + 10} ${y + 9} ${x + 10} ${y + 13}`;
  return `<g>
    <rect x="${x - 6}" y="${y + 17}" width="5" height="10" rx="2.5" fill="#5c6f8a"/><rect x="${x + 1}" y="${y + 17}" width="5" height="10" rx="2.5" fill="#5c6f8a"/>
    <ellipse cx="${x - 3.5}" cy="${y + 27.5}" rx="3.6" ry="2" fill="#495057"/><ellipse cx="${x + 3.5}" cy="${y + 27.5}" rx="3.6" ry="2" fill="#495057"/>
    <path d="M${x - 7} ${y + 5} Q${x - 10} ${y + 9} ${x - 10} ${y + 13}" stroke="${skin}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="${armR}" stroke="${skin}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M${x - 8} ${y + 19} L${x - 8} ${y + 6} Q${x - 8} ${y + 1} ${x - 3} ${y + 1} L${x + 3} ${y + 1} Q${x + 8} ${y + 1} ${x + 8} ${y + 6} L${x + 8} ${y + 19} Z" fill="${shirt}"/>
    <circle cx="${x}" cy="${y - 8}" r="10.5" fill="${skin}" ${line}/>
    <path d="M${x - 10.4} ${y - 11} Q${x - 10.5} ${y - 20} ${x} ${y - 19.5} Q${x + 10.5} ${y - 20} ${x + 10.4} ${y - 11} Q${x + 7} ${y - 14.5} ${x + 1} ${y - 13.5} Q${x - 5} ${y - 15.5} ${x - 10.4} ${y - 11} Z" fill="#6b4532"/>
    ${face(x, y - 6, 10, mood)}
  </g>`;
}

/** どうぶつ（くま・うさぎ・ねこ）。ちいさい こどもの ような まるい からだ */
export function animal(kind, x, y, { mood = "neutral" } = {}) {
  const C = {
    bear: { body: "#c08552", belly: "#f3d9b8", inner: "#f3c4a8" },
    rabbit: { body: "#f8f9fa", belly: "#ffffff", inner: "#ffc9c9" },
    cat: { body: "#ffc078", belly: "#fff4e6", inner: "#ffc9c9" },
  }[kind];
  const out = 'stroke="#8a6a52" stroke-width="1.2"';
  const ears = kind === "bear"
    ? `<circle cx="${x - 9}" cy="${y - 16}" r="5" fill="${C.body}" ${out}/><circle cx="${x + 9}" cy="${y - 16}" r="5" fill="${C.body}" ${out}/><circle cx="${x - 9}" cy="${y - 16}" r="2.6" fill="${C.inner}"/><circle cx="${x + 9}" cy="${y - 16}" r="2.6" fill="${C.inner}"/>`
    : kind === "rabbit"
      ? `<ellipse cx="${x - 5}" cy="${y - 25}" rx="3.8" ry="9.5" fill="${C.body}" ${out}/><ellipse cx="${x + 5}" cy="${y - 25}" rx="3.8" ry="9.5" fill="${C.body}" ${out}/><ellipse cx="${x - 5}" cy="${y - 25}" rx="1.8" ry="7" fill="${C.inner}"/><ellipse cx="${x + 5}" cy="${y - 25}" rx="1.8" ry="7" fill="${C.inner}"/>`
      : `<path d="M${x - 11} ${y - 11} L${x - 9} ${y - 23} L${x - 2} ${y - 17} Z M${x + 11} ${y - 11} L${x + 9} ${y - 23} L${x + 2} ${y - 17} Z" fill="${C.body}" ${out} stroke-linejoin="round"/><path d="M${x - 9} ${y - 14} L${x - 8.4} ${y - 20} L${x - 4.5} ${y - 16.6} Z M${x + 9} ${y - 14} L${x + 8.4} ${y - 20} L${x + 4.5} ${y - 16.6} Z" fill="${C.inner}"/>`;
  const tail = kind === "cat" ? `<path d="M${x + 8} ${y + 18} Q${x + 19} ${y + 17} ${x + 17} ${y + 6}" fill="none" stroke="${C.body}" stroke-width="3.6" stroke-linecap="round"/>`
    : kind === "rabbit" ? `<circle cx="${x + 9}" cy="${y + 17}" r="3" fill="#fff" ${out}/>` : "";
  // くまの はなの まわり（くち より さきに かく）
  const muzzle = kind === "bear" ? `<ellipse cx="${x}" cy="${y - 3.2}" rx="5.8" ry="4.4" fill="${C.belly}"/>` : "";
  const nose = kind === "bear" ? `<ellipse cx="${x}" cy="${y - 5.4}" rx="1.9" ry="1.3" fill="#5c3d2e"/>` : `<ellipse cx="${x}" cy="${y - 5.2}" rx="1.4" ry="1" fill="#f783ac"/>`;
  const whisk = kind === "cat" ? `<path d="M${x - 5} ${y - 4} L${x - 11} ${y - 5} M${x - 5} ${y - 2.6} L${x - 11} ${y - 1.6} M${x + 5} ${y - 4} L${x + 11} ${y - 5} M${x + 5} ${y - 2.6} L${x + 11} ${y - 1.6}" stroke="#c08552" stroke-width=".8"/>` : "";
  return `<g>${tail}
    <ellipse cx="${x - 5}" cy="${y + 22}" rx="4" ry="2.6" fill="${C.body}" ${out}/><ellipse cx="${x + 5}" cy="${y + 22}" rx="4" ry="2.6" fill="${C.body}" ${out}/>
    <ellipse cx="${x}" cy="${y + 13}" rx="9.5" ry="9.5" fill="${C.body}" ${out}/>
    <ellipse cx="${x}" cy="${y + 14.5}" rx="5.5" ry="6" fill="${C.belly}"/>
    <ellipse cx="${x - 8.5}" cy="${y + 11}" rx="2.6" ry="4" fill="${C.body}" ${out} transform="rotate(20 ${x - 8.5} ${y + 11})"/><ellipse cx="${x + 8.5}" cy="${y + 11}" rx="2.6" ry="4" fill="${C.body}" ${out} transform="rotate(-20 ${x + 8.5} ${y + 11})"/>
    ${ears}<circle cx="${x}" cy="${y - 7}" r="11.5" fill="${C.body}" ${out}/>
    ${muzzle}${face(x, y - 8.5, 10, mood)}${nose}${whisk}
  </g>`;
}

// ---------- こもの ----------
export const sun = (x, y) => `<g><circle cx="${x}" cy="${y}" r="7" fill="#ffd43b"/>${[0, 60, 120, 180, 240, 300].map((a) => `<line x1="${x}" y1="${y - 10}" x2="${x}" y2="${y - 13}" stroke="#fab005" stroke-width="2" stroke-linecap="round" transform="rotate(${a} ${x} ${y})"/>`).join("")}</g>`;
export const cloud = (x, y, rain = false) => `<g><path d="M${x - 14} ${y + 5} Q${x - 18} ${y - 3} ${x - 9} ${y - 4} Q${x - 6} ${y - 12} ${x + 3} ${y - 9} Q${x + 13} ${y - 11} ${x + 13} ${y - 2} Q${x + 19} ${y + 1} ${x + 14} ${y + 5} Z" fill="#ced4da" ${S}/>${rain ? [-10, -3, 4, 11].map((d, i) => `<line x1="${x + d}" y1="${y + 9 + (i % 2) * 3}" x2="${x + d - 2}" y2="${y + 15 + (i % 2) * 3}" stroke="#4dabf7" stroke-width="2" stroke-linecap="round"/>`).join("") : ""}</g>`;
export const umbrella = (x, y, open = true) => open
  ? `<g><path d="M${x - 15} ${y} Q${x} ${y - 16} ${x + 15} ${y} Q${x + 10} ${y - 3} ${x + 5} ${y} Q${x} ${y - 3} ${x - 5} ${y} Q${x - 10} ${y - 3} ${x - 15} ${y} Z" fill="#f03e3e" ${S}/><path d="M${x} ${y - 1} L${x} ${y + 16} q0 4 -4 3" fill="none" ${S}/></g>`
  : `<g><path d="M${x} ${y - 10} L${x + 3} ${y + 6} L${x - 3} ${y + 6} Z" fill="#f03e3e" ${S}/><path d="M${x} ${y + 6} L${x} ${y + 14} q0 3 -3 2" fill="none" ${S}/></g>`;
export const icecream = (x, y, dropped = false) => dropped
  ? `<g><ellipse cx="${x}" cy="${y + 4}" rx="9" ry="3.5" fill="#ffc9c9" ${S}/><path d="M${x + 4} ${y} L${x + 14} ${y - 4} L${x + 12} ${y + 3} Z" fill="#e9b872" ${S}/></g>`
  : `<g><path d="M${x - 5} ${y} L${x} ${y + 13} L${x + 5} ${y} Z" fill="#e9b872" ${S}/><circle cx="${x}" cy="${y - 3}" r="6" fill="#ffc9c9" ${S}/></g>`;
// ボール：まるい ふちどり ＋ しろい おび ＋ ひかり（どの おおきさでも ボールに みえる ように）
export const ball = (x, y, c = "#fa5252", r = 6) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${S}/><path d="M${x - r * 0.95} ${y - r * 0.28} Q${x} ${y - r * 0.02} ${x + r * 0.95} ${y - r * 0.28} L${x + r * 0.95} ${y + r * 0.28} Q${x} ${y + r * 0.55} ${x - r * 0.95} ${y + r * 0.28} Z" fill="#fff" opacity=".9"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" ${S}/><circle cx="${x - r * 0.4}" cy="${y - r * 0.55}" r="${r * 0.17}" fill="#fff" opacity=".9"/></g>`;
export const basket = (x, y) => `<g><path d="M${x - 12} ${y - 2} L${x + 12} ${y - 2} L${x + 9} ${y + 12} L${x - 9} ${y + 12} Z" fill="#d9a066" ${S}/><path d="M${x - 10} ${y - 2} Q${x} ${y - 16} ${x + 10} ${y - 2}" fill="none" ${S} stroke="#a0662f" stroke-width="2.4"/><path d="M${x - 10} ${y + 4} L${x + 10} ${y + 4}" stroke="#a0662f" stroke-width="1.2"/></g>`;
export const box = (x, y, open = false) => `<g><rect x="${x - 11}" y="${y - 2}" width="22" height="15" rx="1.5" fill="#4dabf7" ${S}/>${open ? `<path d="M${x - 11} ${y - 2} L${x - 15} ${y - 10} L${x - 4} ${y - 9}" fill="#74c0fc" ${S}/>` : `<rect x="${x - 12.5}" y="${y - 6}" width="25" height="5" rx="1.5" fill="#74c0fc" ${S}/>`}</g>`;
export const present = (x, y, open = false) => `<g>${open ? "" : `<path d="M${x - 5} ${y - 13} Q${x - 11} ${y - 19} ${x} ${y - 13} Q${x + 11} ${y - 19} ${x + 5} ${y - 13}" fill="none" stroke="#f76707" stroke-width="2.4"/>`}<rect x="${x - 11}" y="${y - 10}" width="22" height="18" rx="2" fill="#da77f2" ${S}/><rect x="${x - 2}" y="${y - 10}" width="4" height="18" fill="#ffd43b"/>${open ? "" : `<rect x="${x - 13}" y="${y - 13}" width="26" height="5" rx="1.5" fill="#cc5de8" ${S}/>`}</g>`;
export const plant = (x, y, stage) => {
  const soil = `<ellipse cx="${x}" cy="${y + 2}" rx="12" ry="3.5" fill="#8d6748"/>`;
  if (stage === 0) return `<g>${soil}<ellipse cx="${x}" cy="${y - 1}" rx="2.6" ry="1.8" fill="#6b4226"/></g>`;
  if (stage === 1) return `<g>${soil}<path d="M${x} ${y} L${x} ${y - 9}" stroke="#40c057" stroke-width="2.4"/><path d="M${x} ${y - 7} Q${x - 7} ${y - 12} ${x - 8} ${y - 7} Q${x - 4} ${y - 5} ${x} ${y - 7} M${x} ${y - 8} Q${x + 7} ${y - 14} ${x + 8} ${y - 9} Q${x + 4} ${y - 6} ${x} ${y - 8}" fill="#51cf66"/></g>`;
  return `<g>${soil}<path d="M${x} ${y} L${x} ${y - 22}" stroke="#40c057" stroke-width="2.6"/><path d="M${x} ${y - 9} Q${x - 9} ${y - 14} ${x - 10} ${y - 8} Q${x - 5} ${y - 5} ${x} ${y - 9}" fill="#51cf66"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${x}" cy="${y - 29}" r="4.2" fill="#ff8787" transform="rotate(${a} ${x} ${y - 24})"/>`).join("")}<circle cx="${x}" cy="${y - 24}" r="3.6" fill="#ffd43b"/></g>`;
};
export const can = (x, y) => `<g><path d="M${x - 7} ${y - 6} L${x + 5} ${y - 6} L${x + 4} ${y + 6} L${x - 6} ${y + 6} Z" fill="#20c997" ${S}/><path d="M${x + 5} ${y - 3} L${x + 13} ${y - 9}" ${S} stroke-width="2.4"/><path d="M${x + 14} ${y - 7} l2 4 m1 -5 l3 3" stroke="#4dabf7" stroke-width="1.6" stroke-linecap="round"/></g>`;
export const tower = (x, y, fallen = false) => {
  const cols = ["#ff6b6b", "#ffd43b", "#4dabf7", "#69db7c"];
  if (!fallen) return `<g>${cols.map((c, i) => `<rect x="${x - 6}" y="${y - 10 - i * 10}" width="12" height="10" fill="${c}" ${S}/>`).join("")}</g>`;
  return `<g>${cols.map((c, i) => `<rect x="${x - 18 + i * 10}" y="${y - 9 + (i % 2) * 2}" width="10" height="9" fill="${c}" ${S} transform="rotate(${[-15, 10, 25, -8][i]} ${x - 13 + i * 10} ${y - 5})"/>`).join("")}</g>`;
};
export const house = (x, y) => `<g><rect x="${x - 15}" y="${y - 14}" width="30" height="22" fill="#fff3bf" ${S}/><path d="M${x - 19} ${y - 13} L${x} ${y - 30} L${x + 19} ${y - 13} Z" fill="#e8590c" ${S}/><rect x="${x - 4}" y="${y - 3}" width="8" height="11" fill="#a9744f" ${S}/></g>`;
export const fish = (x, y) => `<g><path d="M${x - 8} ${y} Q${x - 2} ${y - 6} ${x + 5} ${y} Q${x - 2} ${y + 6} ${x - 8} ${y} Z M${x + 5} ${y} L${x + 10} ${y - 4} L${x + 10} ${y + 4} Z" fill="#74c0fc" ${S}/></g>`;
export const cookie = (x, y) => `<g><circle cx="${x}" cy="${y}" r="6" fill="#e9b872" ${S}/><circle cx="${x - 2}" cy="${y - 2}" r="1" fill="#6b4226"/><circle cx="${x + 2}" cy="${y + 1}" r="1" fill="#6b4226"/></g>`;
export const jar = (x, y) => `<g><rect x="${x - 9}" y="${y - 6}" width="18" height="18" rx="4" fill="#ffe8cc" ${S}/><rect x="${x - 10}" y="${y - 10}" width="20" height="5" rx="1.5" fill="#f08c00" ${S}/></g>`;

export const snowman = (x, y, melted = false) => melted
  ? `<g><ellipse cx="${x}" cy="${y + 2}" rx="15" ry="4" fill="#d0ebff" stroke="#a5d8ff" stroke-width="1.2"/><path d="M${x - 9} ${y - 2} L${x + 1} ${y - 2} L${x - 1} ${y - 9} L${x - 7} ${y - 9} Z" fill="#495057"/><path d="M${x + 5} ${y} L${x + 12} ${y - 2}" stroke="#f76707" stroke-width="2.4" stroke-linecap="round"/></g>`
  : `<g><circle cx="${x}" cy="${y - 6}" r="10" fill="#fff" stroke="#a5d8ff" stroke-width="1.2"/><circle cx="${x}" cy="${y - 21}" r="7" fill="#fff" stroke="#a5d8ff" stroke-width="1.2"/><circle cx="${x - 2.4}" cy="${y - 22}" r="1" fill="#3d3d3d"/><circle cx="${x + 2.4}" cy="${y - 22}" r="1" fill="#3d3d3d"/><path d="M${x} ${y - 20} L${x + 6} ${y - 19}" stroke="#f76707" stroke-width="2" stroke-linecap="round"/><path d="M${x - 5} ${y - 27} L${x + 5} ${y - 27} L${x + 3} ${y - 34} L${x - 3} ${y - 34} Z" fill="#495057"/><circle cx="${x}" cy="${y - 8}" r="1" fill="#3d3d3d"/><circle cx="${x}" cy="${y - 4}" r="1" fill="#3d3d3d"/></g>`;
export const snowflakes = () => [[14, 18], [34, 30], [58, 12], [80, 26], [104, 16], [96, 40], [22, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join("");
/** ケーキ：left＝のこりの かず（4〜0） */
export const cake = (x, y, left = 4) => {
  const plate = `<ellipse cx="${x}" cy="${y + 4}" rx="16" ry="4" fill="#fff" stroke="#ced4da" stroke-width="1.2"/>`;
  if (left === 0) return `<g>${plate}<circle cx="${x - 4}" cy="${y + 2}" r=".9" fill="#e9b872"/><circle cx="${x + 3}" cy="${y + 3}" r=".9" fill="#e9b872"/></g>`;
  const w = 6 * left;
  return `<g>${plate}<rect x="${x - 12}" y="${y - 8}" width="${w}" height="11" rx="2" fill="#ffe8cc" stroke="#e9b872" stroke-width="1.2"/><rect x="${x - 12}" y="${y - 10}" width="${w}" height="4" rx="2" fill="#ffc9c9"/>${Array.from({ length: left }, (_, i) => `<circle cx="${x - 9 + i * 6}" cy="${y - 11}" r="2" fill="#fa5252"/>`).join("")}</g>`;
};
export const fork = (x, y) => `<g><path d="M${x} ${y - 10} L${x} ${y + 10}" stroke="#868e96" stroke-width="2.4" stroke-linecap="round"/><path d="M${x - 3} ${y - 12} L${x - 3} ${y - 5} Q${x} ${y - 2} ${x + 3} ${y - 5} L${x + 3} ${y - 12}" fill="none" stroke="#868e96" stroke-width="1.6" stroke-linecap="round"/></g>`;
export const table = (x, y) => `<g><rect x="${x - 26}" y="${y}" width="52" height="5" rx="2" fill="#c08552"/><rect x="${x - 22}" y="${y + 5}" width="4" height="14" fill="#a9744f"/><rect x="${x + 18}" y="${y + 5}" width="4" height="14" fill="#a9744f"/></g>`;

// ---- おえかき ----
/** かみ と えの すすみぐあい（0：まっしろ／1：おひさまだけ／2：おひさま＋おうち） */
export const paper = (x, y, step = 0, alt = false) => {
  let pic = "";
  if (alt) pic = `<path d="M${x - 8} ${y} Q${x} ${y - 7} ${x + 6} ${y} Q${x} ${y + 7} ${x - 8} ${y} Z M${x + 6} ${y} L${x + 11} ${y - 4} L${x + 11} ${y + 4} Z" fill="none" stroke="#1971c2" stroke-width="1.6"/>`;
  else {
    if (step >= 1) pic += `<circle cx="${x - 7}" cy="${y - 5}" r="4" fill="none" stroke="#f59f00" stroke-width="1.6"/><path d="M${x - 7} ${y - 11} l0 -2 M${x - 1} ${y - 5} l2 0 M${x - 13} ${y - 5} l-2 0" stroke="#f59f00" stroke-width="1.4"/>`;
    if (step >= 2) pic += `<path d="M${x + 1} ${y + 7} L${x + 1} ${y} L${x + 6} ${y - 5} L${x + 11} ${y} L${x + 11} ${y + 7} Z" fill="none" stroke="#e03131" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  return `<g><rect x="${x - 17}" y="${y - 13}" width="34" height="24" rx="1.5" fill="#fff" stroke="#adb5bd" stroke-width="1.2"/>${pic}</g>`;
};
export const crayons = (x, y) => `<g>${["#e03131", "#1971c2", "#f59f00"].map((c, i) => `<rect x="${x + i * 5}" y="${y}" width="3.4" height="12" rx="1" fill="${c}" transform="rotate(${-20 + i * 6} ${x + i * 5} ${y})"/>`).join("")}</g>`;

// ---- ふうせん ----
/** ふうせん：size（おおきさ）、string（ひもの ながさ） */
export const balloon = (x, y, { r = 7, color = "#ff6b6b", string = 14 } = {}) => `<g><path d="M${x} ${y + r} q-2 ${string / 2} 1 ${string}" fill="none" stroke="#868e96" stroke-width="1"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${color}" stroke="rgba(0,0,0,.2)" stroke-width="1"/><path d="M${x - 1.5} ${y + r * 1.15} l1.5 2 l1.5 -2 Z" fill="${color}"/><ellipse cx="${x - r * 0.35}" cy="${y - r * 0.45}" rx="${r * 0.2}" ry="${r * 0.3}" fill="#fff" opacity=".6"/></g>`;
export const pop = (x, y) => `<g>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="${x}" y1="${y - 6}" x2="${x}" y2="${y - 12}" stroke="#ff6b6b" stroke-width="2" stroke-linecap="round" transform="rotate(${a} ${x} ${y})"/>`).join("")}<path d="M${x - 3} ${y + 2} q2 -3 4 0 q2 3 4 0" fill="none" stroke="#ff6b6b" stroke-width="1.4"/></g>`;

// ---- たまご ----
export const egg = (x, y, step = 0) => {
  if (step === 0) return `<g><ellipse cx="${x}" cy="${y}" rx="8" ry="10" fill="#fff9db" stroke="#e9c46a" stroke-width="1.2"/></g>`;
  if (step === 1) return `<g><ellipse cx="${x}" cy="${y}" rx="8" ry="10" fill="#fff9db" stroke="#e9c46a" stroke-width="1.2"/><path d="M${x - 6} ${y - 2} l3 -3 l2 3 l3 -4 l2 3 l3 -2" fill="none" stroke="#adb5bd" stroke-width="1.2"/></g>`;
  // ひよこ と われた から
  return `<g><path d="M${x - 9} ${y + 2} q0 9 9 9 q9 0 9 -9 l-3 3 l-3 -3 l-3 3 l-3 -3 l-3 3 Z" fill="#fff9db" stroke="#e9c46a" stroke-width="1.2"/><circle cx="${x}" cy="${y - 4}" r="7" fill="#ffd43b"/><circle cx="${x - 2.4}" cy="${y - 5}" r="1" fill="#3d3d3d"/><circle cx="${x + 2.4}" cy="${y - 5}" r="1" fill="#3d3d3d"/><path d="M${x - 1.5} ${y - 2.5} l1.5 1.6 l1.5 -1.6 Z" fill="#f76707"/></g>`;
};
export const nest = (x, y) => `<g><ellipse cx="${x}" cy="${y}" rx="14" ry="5" fill="#a9744f"/><path d="M${x - 13} ${y - 1} q6 3 12 0 q6 3 13 0" fill="none" stroke="#7a4a1e" stroke-width="1"/></g>`;

// ---- りんごの き ----
/** step 0：はな／1：ちいさい あおい み／2：あかい りんご */
export const appleTree = (x, y, step = 0, picked = 0) => {
  const spots = [[-9, -26], [6, -30], [10, -20], [-3, -18], [-12, -16]];
  const fruit = spots.slice(picked).map(([dx, dy]) => step === 0
    ? `<g>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${x + dx}" cy="${y + dy - 2}" r="1.5" fill="#fff" transform="rotate(${a} ${x + dx} ${y + dy})"/>`).join("")}<circle cx="${x + dx}" cy="${y + dy}" r="1" fill="#ffd43b"/></g>`
    : step === 1
      // ちいさい あおい み：はっぱ（みどり）と まざらない ように、きみどり ＋ こい ふちどり ＋ ひかり
      ? `<g><circle cx="${x + dx}" cy="${y + dy}" r="2.8" fill="#d8f5a2" stroke="#2b8a3e" stroke-width="1"/><circle cx="${x + dx - 0.9}" cy="${y + dy - 0.9}" r="0.8" fill="#fff"/></g>`
      : `<circle cx="${x + dx}" cy="${y + dy}" r="3.4" fill="#e03131"/>`).join("");
  return `<g><rect x="${x - 3}" y="${y - 14}" width="6" height="16" fill="#a9744f"/><circle cx="${x}" cy="${y - 23}" r="17" fill="#69db7c"/>${fruit}</g>`;
};
export const apple = (x, y, r = 4) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#e03131"/><path d="M${x} ${y - r} l1 -2" stroke="#6b4226" stroke-width="1"/><ellipse cx="${x + 2}" cy="${y - r - 1}" rx="1.8" ry="1" fill="#40c057"/></g>`;

// ---- すなの おしろ ----
export const sandCastle = (x, y, step = 2) => {
  if (step === 0) return `<g><path d="M${x - 16} ${y} Q${x - 8} ${y - 16} ${x} ${y - 16} Q${x + 8} ${y - 16} ${x + 16} ${y} Z" fill="#e9c46a" stroke="#c9a227" stroke-width="1"/></g>`; // こんもりした すなの やま
  if (step === 3) return `<g><path d="M${x - 16} ${y} Q${x} ${y - 4} ${x + 16} ${y} Z" fill="#e9c46a" opacity=".8"/></g>`; // ながされた あと
  return `<g><rect x="${x - 12}" y="${y - 10}" width="24" height="10" fill="#e9c46a" stroke="#c9a227" stroke-width="1"/><rect x="${x - 6}" y="${y - 18}" width="12" height="8" fill="#e9c46a" stroke="#c9a227" stroke-width="1"/>${[-12, -6, 0, 6].map((d) => `<rect x="${x + d}" y="${y - 12}" width="3" height="2" fill="#e9c46a" stroke="#c9a227" stroke-width=".6"/>`).join("")}<path d="M${x} ${y - 18} l0 -6 l5 2 l-5 2" fill="#ff6b6b" stroke="#868e96" stroke-width=".6"/></g>`;
};
export const wave = (x, y, big = false) => `<g><path d="M${x - (big ? 30 : 18)} ${y} q${big ? 10 : 6} ${big ? -18 : -10} ${big ? 24 : 14} -${big ? 6 : 3} q-6 ${big ? 4 : 2} -2 ${big ? 10 : 6} q${big ? 8 : 4} -${big ? 6 : 3} ${big ? 22 : 12} -${big ? 2 : 1} l0 ${big ? 8 : 4} Z" fill="#4dabf7" opacity=".9"/><path d="M${x - (big ? 22 : 13)} ${y - (big ? 8 : 4)} q4 -4 8 -2" fill="none" stroke="#fff" stroke-width="1.6"/></g>`;
export const bucket = (x, y) => `<g><path d="M${x - 6} ${y - 7} L${x + 6} ${y - 7} L${x + 5} ${y + 3} L${x - 5} ${y + 3} Z" fill="#ff922b"/><path d="M${x - 6} ${y - 7} Q${x} ${y - 15} ${x + 6} ${y - 7}" fill="none" stroke="#495057" stroke-width="1"/></g>`;

// ---------- はいけい ----------
export function scene(bg, body) {
  const back = bg === "room"
    ? `<rect width="120" height="90" fill="#fff4e6"/><rect y="66" width="120" height="24" fill="#e9c9a8"/><rect x="86" y="14" width="22" height="18" rx="2" fill="#d0ebff" stroke="#c0a080" stroke-width="2"/>`
    : bg === "rain"
      ? `<rect width="120" height="90" fill="#c5d4e0"/><rect y="66" width="120" height="24" fill="#8ce99a"/>`
      : bg === "snow"
        ? `<rect width="120" height="90" fill="#dbe4ee"/><rect y="64" width="120" height="26" fill="#fff"/>`
        : bg === "beach"
          ? `<rect width="120" height="90" fill="#d0ebff"/><rect y="48" width="120" height="16" fill="#74c0fc"/><rect y="62" width="120" height="28" fill="#ffe8a3"/>`
        : bg === "melt"
          ? `<rect width="120" height="90" fill="#d0ebff"/><rect y="66" width="120" height="24" fill="#a9e34b"/><ellipse cx="20" cy="72" rx="9" ry="2.5" fill="#fff" opacity=".8"/>`
          : `<rect width="120" height="90" fill="#d0ebff"/><rect y="66" width="120" height="24" fill="#8ce99a"/>`;
  return `<svg class="scene" viewBox="0 0 120 90" aria-hidden="true">${back}${body}</svg>`;
}

/** えらぶ ための かお だけの え（きもちの もんだい） */
export const moodFace = (mood) => `<svg class="mood" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#ffe3c4" ${S}/>${face(20, 21, 17, mood)}</svg>`;
/** ひとつの こもの だけの え（えらぶ ため） */
export const item = (svgBody) => `<svg class="item" viewBox="0 0 40 40" aria-hidden="true">${svgBody}</svg>`;
