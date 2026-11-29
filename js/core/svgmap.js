// SVG ちず の きょうつう ぶひん（にほんちず・せかいちず）。
// ぐるーぷ（ちほう・たいりく）ごとに かくだい・たっぷ・いろづけ ができる。
const SVGNS = "http://www.w3.org/2000/svg";

/**
 * createSvgMap(container, {
 *   viewBox: [x, y, w, h],        // ぜんたいを みせる ときの はんい
 *   paths: { [code]: d },         // さわれる ところ（けん・くに）
 *   backdrop?: d,                 // さわれない はいけい（ゲームで つかわない くに など）
 *   groupOf(code), colorOf(code), // ぐるーぷ と いろ
 *   noFit?: [code],               // かくだいの はんいを きめる ときに いれない もの（ろしあ など おおきすぎる もの）
 *   inset?: { rect: [x, y, w, h], group },  // うつした ばしょの わく（おきなわ）
 *   onTap?(code), label?,
 * })
 *  .show(groups | null, { fit? })  … null で ぜんたい。ほかの ぐるーぷは うすく して さわれなく する
 *  .mark(code, cls) / .unmark(code, cls) / .flashWrong(code)
 *    cls: "target"（もんだい）, "seen", "right", "wrong", "hint"
 */
export function createSvgMap(container, { viewBox, paths: pathData, backdrop, groupOf, colorOf, noFit = [], inset, onTap, label = "ちず" }) {
  const svg = document.createElementNS(SVGNS, "svg");
  svg.setAttribute("class", "svg-map");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", label);
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

  if (backdrop) {
    const b = document.createElementNS(SVGNS, "path");
    b.setAttribute("d", backdrop);
    b.setAttribute("class", "backdrop");
    svg.appendChild(b);
  }
  let insetEl = null;
  if (inset) {
    insetEl = document.createElementNS(SVGNS, "rect");
    const [ix, iy, iw, ih] = inset.rect;
    Object.entries({ x: ix, y: iy, width: iw, height: ih, rx: 6, class: "inset" }).forEach(([k, v]) => insetEl.setAttribute(k, v));
    svg.appendChild(insetEl);
  }

  const paths = {};
  for (const [code, d] of Object.entries(pathData)) {
    const p = document.createElementNS(SVGNS, "path");
    p.setAttribute("d", d);
    p.setAttribute("fill-rule", "evenodd");
    p.setAttribute("class", "area");
    p.style.setProperty("--fill", colorOf(code));
    p.dataset.code = code;
    p.addEventListener("click", () => { if (!p.classList.contains("off") && onTap) onTap(code); });
    svg.appendChild(p);
    paths[code] = p;
  }
  container.appendChild(svg);

  // ちいさい くに・けん（11px など）は ゆびで おしにくい。どこにも あたらなかった タップは、
  // ちかく（がめんで 22px いない）の いちばん ちかい ところを おした ことに する
  const NEAR_PX = 22;
  svg.addEventListener("click", (e) => {
    if (e.target.classList && e.target.classList.contains("area")) return; // ちゃんと あたった
    if (!onTap) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    const scale = Math.hypot(ctm.a, ctm.b) || 1; // svg の 1 が がめんで なん px か
    // そとがわの しかく（bbox）は しまの ある くにでは とても おおきいので、ふるい おとし だけに つかう。
    // ほんとうの きょりは、ふとい ふちどりを いちじてきに つけて、その ふちに タップが はいるか（isPointInStroke）で しらべる。
    const near = [];
    for (const [code, p] of Object.entries(paths)) {
      if (p.classList.contains("off")) continue;
      const bb = p.getBBox();
      const dx = Math.max(bb.x - pt.x, 0, pt.x - (bb.x + bb.width));
      const dy = Math.max(bb.y - pt.y, 0, pt.y - (bb.y + bb.height));
      if (Math.hypot(dx, dy) * scale <= NEAR_PX) near.push([code, p]);
    }
    if (!near.length) return;
    const sp = svg.createSVGPoint(); sp.x = pt.x; sp.y = pt.y;
    for (const r of [6, 12, 18, NEAR_PX]) { // ちかい じゅんに しらべる
      for (const [code, p] of near) {
        const old = p.style.strokeWidth;
        p.style.strokeWidth = String((2 * r) / scale);
        let hit = false;
        try { hit = p.isPointInFill(sp) || p.isPointInStroke(sp); } catch {}
        p.style.strokeWidth = old;
        if (hit) { onTap(code); return; }
      }
    }
  });

  function show(groups, { fit } = {}) {
    const active = [];
    for (const [code, p] of Object.entries(paths)) {
      const on = !groups || groups.includes(groupOf(code));
      p.classList.toggle("off", !on);
      if (on) active.push(code);
    }
    if (insetEl) insetEl.classList.toggle("off", !!groups && !groups.includes(inset.group));
    let vb = viewBox;
    if (groups) {
      const ids = fit || active.filter((c) => !noFit.includes(c));
      let box = null;
      for (const code of ids) {
        const b = paths[code].getBBox();
        box = box
          ? { x1: Math.min(box.x1, b.x), y1: Math.min(box.y1, b.y), x2: Math.max(box.x2, b.x + b.width), y2: Math.max(box.y2, b.y + b.height) }
          : { x1: b.x, y1: b.y, x2: b.x + b.width, y2: b.y + b.height };
      }
      if (box) {
        const pad = Math.max(box.x2 - box.x1, box.y2 - box.y1) * 0.05;
        vb = [box.x1 - pad, box.y1 - pad, box.x2 - box.x1 + pad * 2, box.y2 - box.y1 + pad * 2];
      }
    }
    svg.setAttribute("viewBox", vb.join(" "));
    // たてながの ばしょ（きゅうしゅう など）は わくを たかく して おおきく みせる。
    // たかさの じょうげんは css の --map-max（がめんの たかさから きめる）
    const w = container.clientWidth || 358;
    container.style.height = `min(${Math.round((w * vb[3]) / vb[2])}px, var(--map-max))`;
  }

  const mark = (code, cls) => paths[code] && paths[code].classList.add(cls);
  const unmark = (code, cls) => paths[code] && paths[code].classList.remove(cls);
  /** たっぷした ところを いっしゅん はいいろに する */
  const flashWrong = (code) => { mark(code, "wrong"); setTimeout(() => unmark(code, "wrong"), 700); };

  show(null);
  return { svg, show, mark, unmark, flashWrong };
}
