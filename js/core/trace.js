// 字を 指で なぞる 板（ひらがなの「なぞって 書こう」）。
// - 1かくずつ。光る 丸から はじめて、線の 上を なぞると 色が つく。
// - とちゅうで 指を はなしても、そこから つづけられる（小さい 子は よく はなす）。
// - 線から 大きく はなれたら、その 線だけ やりなおし。きれいさに 点数は つけない。
import { strokePath, sampleStroke } from "./strokes.js";
import { iconHTML } from "./icon.js";

const NEAR = 14;   // この 中なら 線の 上に いる（100×100 の ますで）
const STRAY = 27;  // これより はなれたら やりなおし
const LOOK = 20;   // 先の 線を さがす 長さ（重なる ところで 先の 線へ とばない ように）
const SLACK = 2;   // いちばん 近い 点と この くらいしか ちがわなければ、先の 点へ すすむ（とがった 角で とまらない ように）
const NS = "http://www.w3.org/2000/svg";

/**
 * makeTracer(strokes, { onStroke(i), onStray(i), onFar(i), onDone() }) → { el, demo(), stop() }
 *   onFar：はじめる 場所が ちがった とき
 */
export function makeTracer(strokes, { onStroke, onStray, onFar, onDone } = {}) {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "-4 -4 108 108");
  svg.setAttribute("class", "tracer");
  const lines = strokes.map((s) => ({ d: strokePath(s), ...sampleStroke(s) }));
  svg.innerHTML = `
    <path class="cross" d="M50 -1V101M-1 50H101"/>
    <g class="ghost">${lines.map((l) => `<path d="${l.d}"/>`).join("")}</g>
    <g class="now"><path class="road"/><path class="center"/></g>
    <g class="ink">${lines.map((l) => `<path d="${l.d}" style="stroke-dasharray:0 999;opacity:0"/>`).join("")}</g>
    <g class="start"><circle class="ring" r="8"/><circle class="dot" r="6.4"/><text y="3.1"></text></g>
    <g class="guide" style="display:none">${iconHTML("svg:point-hand").replace(/^<span[^>]*>|<\/span>$/g, "").replace("<svg ", '<svg width="22" height="22" ')}</g>`;
  const $ = (q) => svg.querySelector(q);
  const ink = [...svg.querySelectorAll(".ink path")];
  const road = $(".road"), center = $(".center"), start = $(".start"), guide = $(".guide");
  let k = 0, at = 0, pointer = null, last = null, done = false, raf = 0, idle = 0;

  const paint = () => {
    const l = lines[k];
    ink[k].style.strokeDasharray = `${at > 0 ? l.len[at] : 0} 999`;
    ink[k].style.opacity = at > 0 ? 1 : 0;
    const [x, y] = l.pts[at];
    start.setAttribute("transform", `translate(${x} ${y})`);
  };
  /** k 番めの 線を はじめる */
  function begin(i) {
    k = i; at = 0;
    const l = lines[k];
    road.setAttribute("d", l.d); center.setAttribute("d", l.d);
    start.querySelector("text").textContent = String(k + 1);
    paint();
    wait(k ? 500 : 900);
  }
  /** 指の 絵が 線の 上を 動いて 見せる。しばらく さわらない ときも もう いちど */
  function wait(ms) { clearTimeout(idle); idle = setTimeout(demo, ms); }
  function demo() {
    if (done || pointer !== null) return;
    cancelAnimationFrame(raf); clearTimeout(idle);
    const l = lines[k], from = at, t0 = performance.now(), dur = 700 + (l.total - l.len[from]) * 13;
    guide.style.display = "";
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), i = Math.round(from + (l.pts.length - 1 - from) * p);
      guide.setAttribute("transform", `translate(${l.pts[i][0] - 7.6} ${l.pts[i][1] - 1.7})`); // 指先が 線の 上
      if (p < 1) raf = requestAnimationFrame(step);
      else { idle = setTimeout(() => { guide.style.display = "none"; wait(5000); }, 250); }
    };
    raf = requestAnimationFrame(step);
  }
  const hideGuide = () => { cancelAnimationFrame(raf); clearTimeout(idle); guide.style.display = "none"; };

  const toUnit = (e) => { const r = svg.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 108 - 4, ((e.clientY - r.top) / r.height) * 108 - 4]; };
  /** 指が p に きた。すすめたら true、はなれすぎたら false */
  function follow(p) {
    const l = lines[k], dist = l.pts.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1]));
    let end = at;
    while (end + 1 < l.pts.length && l.len[end + 1] - l.len[at] <= LOOK) end++;
    const near = Math.min(...dist.slice(at, end + 1));
    if (near <= NEAR) { let i = end; while (dist[i] > near + SLACK) i--; at = i; }
    return Math.min(...dist) <= STRAY; // はなれたか どうかは 線 ぜんたいで きめる（角を はやめに まがっても やりなおしに しない）
  }
  function release() { pointer = null; last = null; wait(3500); }
  function move(e) {
    const p = toUnit(e);
    const n = Math.max(1, Math.ceil(Math.hypot(p[0] - last[0], p[1] - last[1]) / 2));
    const from = last;
    for (let i = 1; i <= n; i++) {
      const q = [from[0] + ((p[0] - from[0]) * i) / n, from[1] + ((p[1] - from[1]) * i) / n];
      if (!follow(q)) { at = 0; paint(); const j = k; release(); svg.classList.remove("oops"); void svg.getBoundingClientRect(); svg.classList.add("oops"); if (onStray) onStray(j); return; }
      const l = lines[k];
      if (l.total - l.len[at] <= Math.min(6, l.total * 0.2)) return finishStroke(); // おわりの ちかくまで 来たら できた
    }
    last = p;
    paint();
  }
  function finishStroke() {
    at = lines[k].pts.length - 1; paint();
    pointer = null; last = null;
    const j = k;
    if (k + 1 < lines.length) { begin(k + 1); if (onStroke) onStroke(j); return; }
    done = true; hideGuide();
    svg.classList.add("done");
    if (onStroke) onStroke(j);
    if (onDone) onDone();
  }
  svg.addEventListener("pointerdown", (e) => {
    if (done || pointer !== null) return; // 手のひらなど 2ほんめは 見ない
    e.preventDefault();
    const p = toUnit(e), s = lines[k].pts[at];
    hideGuide();
    if (Math.hypot(p[0] - s[0], p[1] - s[1]) > NEAR + 4) { start.classList.remove("call"); void svg.getBoundingClientRect(); start.classList.add("call"); if (onFar) onFar(k); wait(1200); return; }
    pointer = e.pointerId; last = p;
    try { svg.setPointerCapture(e.pointerId); } catch {}
    move(e);
  });
  svg.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointer) return;
    e.preventDefault();
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    for (const c of list.length ? list : [e]) { if (e.pointerId !== pointer) return; move(c); }
  });
  for (const ev of ["pointerup", "pointercancel"]) svg.addEventListener(ev, (e) => { if (e.pointerId === pointer) release(); });
  begin(0);
  return { el: svg, demo, stop() { hideGuide(); done = true; } };
}
