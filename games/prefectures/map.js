// 日本ちず（SVG）。ちほうごとに かくだい・たっぷ・いろづけ ができる。
import { VIEWBOX, PATHS, OKINAWA_INSET } from "../../js/data/japan-map.js";
import { PREFECTURES, REGIONS } from "../../js/data/prefectures.js";

const SVGNS = "http://www.w3.org/2000/svg";
const regionOf = Object.fromEntries(PREFECTURES.map((p) => [p.code, p.region]));
const colorOf = Object.fromEntries(REGIONS.map((r) => [r.id, r.color]));

/**
 * createMap(container, { onTap(code) })
 *  .show(regionIds | null)  … null で ぜんこく。ほかの ちほうは うすく して さわれなく する
 *  .mark(code, cls) / .unmark(code, cls) / .clearMarks()
 *    cls: "target"（もんだいの けん）, "seen", "right", "wrong", "hint"
 */
export function createMap(container, { onTap } = {}) {
  const svg = document.createElementNS(SVGNS, "svg");
  svg.setAttribute("class", "japan-map");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "にほんちず");
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

  const inset = document.createElementNS(SVGNS, "rect");
  const [ix, iy, iw, ih] = OKINAWA_INSET;
  Object.entries({ x: ix, y: iy, width: iw, height: ih, rx: 6, class: "inset" }).forEach(([k, v]) => inset.setAttribute(k, v));
  svg.appendChild(inset);

  const paths = {};
  for (const [code, d] of Object.entries(PATHS)) {
    const p = document.createElementNS(SVGNS, "path");
    p.setAttribute("d", d);
    p.setAttribute("fill-rule", "evenodd");
    p.setAttribute("class", "pref");
    p.style.setProperty("--fill", colorOf[regionOf[code]]);
    p.dataset.code = code;
    p.addEventListener("click", () => { if (!p.classList.contains("off") && onTap) onTap(code); });
    svg.appendChild(p);
    paths[code] = p;
  }
  container.appendChild(svg);

  function show(regionIds) {
    let box = null;
    for (const [code, p] of Object.entries(paths)) {
      const on = !regionIds || regionIds.includes(regionOf[code]);
      p.classList.toggle("off", !on);
      if (!on) continue;
      if (!regionIds) continue;
      const b = p.getBBox();
      box = box
        ? { x1: Math.min(box.x1, b.x), y1: Math.min(box.y1, b.y), x2: Math.max(box.x2, b.x + b.width), y2: Math.max(box.y2, b.y + b.height) }
        : { x1: b.x, y1: b.y, x2: b.x + b.width, y2: b.y + b.height };
    }
    inset.classList.toggle("off", !!regionIds && !regionIds.includes("kyushu"));
    let vb = VIEWBOX;
    if (box) {
      const pad = Math.max(box.x2 - box.x1, box.y2 - box.y1) * 0.04;
      vb = [box.x1 - pad, box.y1 - pad, box.x2 - box.x1 + pad * 2, box.y2 - box.y1 + pad * 2];
    }
    svg.setAttribute("viewBox", vb.join(" "));
    // たてながの ちほう（きゅうしゅう など）は わくを たかく して おおきく みせる。
    // たかさの じょうげんは css の --map-max（がめんの たかさから きめる）
    const w = container.clientWidth || 358;
    container.style.height = `min(${Math.round((w * vb[3]) / vb[2])}px, var(--map-max))`;
  }

  const mark = (code, cls) => paths[code] && paths[code].classList.add(cls);
  const unmark = (code, cls) => paths[code] && paths[code].classList.remove(cls);
  const clearMarks = () => Object.values(paths).forEach((p) => p.classList.remove("target", "seen", "right", "wrong", "hint"));
  /** たっぷした ところを いっしゅん あかく する */
  const flashWrong = (code) => { mark(code, "wrong"); setTimeout(() => unmark(code, "wrong"), 700); };

  show(null);
  return { svg, show, mark, unmark, clearMarks, flashWrong };
}

/** もんだいで かくだい する ちほう（ほっかいどうは 1つだけ なので とうほくと いっしょに） */
export function zoomFor(region) {
  return region === "hokkaido" ? ["hokkaido", "tohoku"] : [region];
}
export const prefsIn = (regionIds) => PREFECTURES.filter((p) => regionIds.includes(p.region));
export const regionName = (id) => REGIONS.find((r) => r.id === id).name;
