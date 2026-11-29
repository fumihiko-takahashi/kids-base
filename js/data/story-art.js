// おはなしの え（オリジナル）。ばめん は viewBox 0 0 120 90 の SVG。
// にんげん・どうぶつ・こもの を くみあわせて ばめんを つくる。
const S = 'stroke="#3d3d3d" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';

/** かお（ひょうじょう）。cx, cy：かおの まんなか、r：おおきさ */
function face(cx, cy, r, mood) {
  const ex = r * 0.38, ey = cy - r * 0.08;
  let eyes = `<circle cx="${cx - ex}" cy="${ey}" r="${r * 0.11}" fill="#3d3d3d"/><circle cx="${cx + ex}" cy="${ey}" r="${r * 0.11}" fill="#3d3d3d"/>`;
  let mouth = "", extra = "";
  const my = cy + r * 0.38, mw = r * 0.38;
  if (mood === "happy") mouth = `<path d="M${cx - mw} ${my - 2} Q${cx} ${my + r * 0.32} ${cx + mw} ${my - 2}" fill="#e8590c" ${S}/>`;
  else if (mood === "sad") { mouth = `<path d="M${cx - mw} ${my + 3} Q${cx} ${my - r * 0.22} ${cx + mw} ${my + 3}" fill="none" ${S}/>`; extra = `<path d="M${cx + ex} ${ey + r * 0.18} q-2 5 0 7 q2 -2 0 -7" fill="#74c0fc"/>`; }
  else if (mood === "surprised") { mouth = `<ellipse cx="${cx}" cy="${my}" rx="${r * 0.16}" ry="${r * 0.22}" fill="#e8590c" ${S}/>`; eyes = `<circle cx="${cx - ex}" cy="${ey}" r="${r * 0.15}" fill="#fff" ${S}/><circle cx="${cx + ex}" cy="${ey}" r="${r * 0.15}" fill="#fff" ${S}/>`; }
  else if (mood === "angry") { mouth = `<path d="M${cx - mw * 0.8} ${my + 2} L${cx + mw * 0.8} ${my + 2}" ${S}/>`; extra = `<path d="M${cx - ex - 4} ${ey - 6} L${cx - ex + 3} ${ey - 3} M${cx + ex + 4} ${ey - 6} L${cx + ex - 3} ${ey - 3}" ${S}/>`; }
  else mouth = `<path d="M${cx - mw * 0.7} ${my} L${cx + mw * 0.7} ${my}" ${S}/>`;
  const cheeks = mood === "happy" ? `<circle cx="${cx - r * 0.62}" cy="${my - 3}" r="${r * 0.13}" fill="#ffa8a8" opacity=".7"/><circle cx="${cx + r * 0.62}" cy="${my - 3}" r="${r * 0.13}" fill="#ffa8a8" opacity=".7"/>` : "";
  return eyes + mouth + cheeks + extra;
}

/** こども。arm：down / up（かたてを あげる）/ hold（まえに だす） */
export function kid(x, y, { mood = "neutral", shirt = "#4dabf7", arm = "down" } = {}) {
  const armR = arm === "up" ? `<path d="M${x + 7} ${y + 4} L${x + 15} ${y - 6}" ${S} stroke-width="3.2" stroke="#ffd8a8"/>` : arm === "hold" ? `<path d="M${x + 7} ${y + 5} L${x + 15} ${y + 3}" ${S} stroke-width="3.2" stroke="#ffd8a8"/>` : `<path d="M${x + 7} ${y + 4} L${x + 10} ${y + 13}" ${S} stroke-width="3.2" stroke="#ffd8a8"/>`;
  return `<g>
    <path d="M${x - 4} ${y + 18} L${x - 4} ${y + 27} M${x + 4} ${y + 18} L${x + 4} ${y + 27}" stroke="#495057" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M${x - 7} ${y + 4} L${x - 10} ${y + 13}" stroke="#ffd8a8" stroke-width="3.2" stroke-linecap="round"/>${armR}
    <rect x="${x - 8}" y="${y + 1}" width="16" height="19" rx="5" fill="${shirt}" ${S}/>
    <circle cx="${x}" cy="${y - 8}" r="10" fill="#ffe3c4" ${S}/>
    <path d="M${x - 10} ${y - 9} Q${x - 9} ${y - 20} ${x} ${y - 19} Q${x + 10} ${y - 20} ${x + 10} ${y - 9} Q${x + 3} ${y - 14} ${x - 10} ${y - 9} Z" fill="#5c3d2e"/>
    ${face(x, y - 7, 10, mood)}
  </g>`;
}

/** どうぶつ（くま・うさぎ・ねこ）。からだ ごと */
export function animal(kind, x, y, { mood = "neutral" } = {}) {
  const col = { bear: "#a9744f", rabbit: "#f1f3f5", cat: "#ffc078" }[kind];
  const ears = kind === "bear" ? `<circle cx="${x - 8}" cy="${y - 17}" r="4.5" fill="${col}" ${S}/><circle cx="${x + 8}" cy="${y - 17}" r="4.5" fill="${col}" ${S}/>`
    : kind === "rabbit" ? `<ellipse cx="${x - 5}" cy="${y - 25}" rx="3.5" ry="9" fill="${col}" ${S}/><ellipse cx="${x + 5}" cy="${y - 25}" rx="3.5" ry="9" fill="${col}" ${S}/>`
    : `<path d="M${x - 10} ${y - 12} L${x - 8} ${y - 22} L${x - 2} ${y - 16} Z M${x + 10} ${y - 12} L${x + 8} ${y - 22} L${x + 2} ${y - 16} Z" fill="${col}" ${S}/>`;
  const tail = kind === "cat" ? `<path d="M${x + 9} ${y + 16} Q${x + 20} ${y + 14} ${x + 17} ${y + 4}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/>` : "";
  return `<g>${tail}
    <ellipse cx="${x}" cy="${y + 13}" rx="10" ry="11" fill="${col}" ${S}/>
    ${ears}<circle cx="${x}" cy="${y - 7}" r="11" fill="${col}" ${S}/>
    ${kind === "bear" ? `<ellipse cx="${x}" cy="${y - 3}" rx="5" ry="3.5" fill="#e9c9a8"/>` : ""}
    ${face(x, y - 7, 11, mood)}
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
export const ball = (x, y, c = "#fa5252", r = 6) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${S}/><path d="M${x - r} ${y} Q${x} ${y + r * 0.6} ${x + r} ${y}" fill="none" stroke="#fff" stroke-width="1.4"/></g>`;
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

// ---------- はいけい ----------
export function scene(bg, body) {
  const back = bg === "room"
    ? `<rect width="120" height="90" fill="#fff4e6"/><rect y="66" width="120" height="24" fill="#e9c9a8"/><rect x="86" y="14" width="22" height="18" rx="2" fill="#d0ebff" stroke="#c0a080" stroke-width="2"/>`
    : bg === "rain"
      ? `<rect width="120" height="90" fill="#c5d4e0"/><rect y="66" width="120" height="24" fill="#8ce99a"/>`
      : `<rect width="120" height="90" fill="#d0ebff"/><rect y="66" width="120" height="24" fill="#8ce99a"/>`;
  return `<svg class="scene" viewBox="0 0 120 90" aria-hidden="true">${back}${body}</svg>`;
}

/** えらぶ ための かお だけの え（きもちの もんだい） */
export const moodFace = (mood) => `<svg class="mood" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#ffe3c4" ${S}/>${face(20, 21, 17, mood)}</svg>`;
/** ひとつの こもの だけの え（えらぶ ため） */
export const item = (svgBody) => `<svg class="item" viewBox="0 0 40 40" aria-hidden="true">${svgBody}</svg>`;
