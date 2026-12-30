// 字を 指で なぞる 板（ひらがなの「なぞって 書こう」）。
// - 1かくずつ。光る 丸から はじめて、線の 上を なぞると 色が つく。
// - とちゅうで 指を はなしても、そこから つづけられる（小さい 子は よく はなす）。
// - 線から 大きく はなれたら、その 線だけ やりなおし。きれいさに 点数は つけない。
import { strokePath, sampleStroke } from "./strokes.js";
import { iconHTML } from "./icon.js";

const NEAR = 14;   // この 中なら 線の 上に いる（100×100 の ますで）
const STRAY = 27;  // これより はなれたら やりなおし
const LOOK = 24;   // 先の 線を さがす 長さ（重なる ところで 先の 線へ とばない ように）
const STEP = 1.5;  // 指が これだけ 動く ごとに 見る（ふるえは 見ない）
const BACK = 5;    // 指の うごく 向きは、これだけ 前の 場所から 見て きめる
const AIM = 0.25;  // 指の うごく 向きと 線の 向きが このくらい（cos）合って いる ところ だけ すすむ
const NS = "http://www.w3.org/2000/svg";

/**
 * 指の 場所 → 線の どこまで 書けたか（画面なし。tools/check_kana.mjs でも つかう）
 *   指の うごく 向きと 線を 書く 向きが 合う 点の 中で、いちばん 近い 点へ すすむ。
 *   だから、折り返しや 輪（る・ぬ・ね など）で、まだ なぞって いない 近くの 線へ とばない。角を はやめに まがっても つづけられる。
 */
export function makeFollower(l) {
  const n = l.pts.length;
  const dir = l.pts.map((_, i) => { const a = l.pts[Math.max(0, i - 1)], b = l.pts[Math.min(n - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / h, (b[1] - a[1]) / h]; });
  const aimed = (j, x, y) => dir[j][0] * x + dir[j][1] * y >= AIM;
  let at = 0, trail = []; // trail：指が とおった 点（STEP ごと）
  return {
    get at() { return at; },
    /** 指を おいた */
    down(p) { trail = [p]; },
    /** 指が うごいた → "ok" / "stray"（はなれすぎ）/ "end"（おわりまで 書けた） */
    move(p) {
      const from = trail[trail.length - 1], d = Math.hypot(p[0] - from[0], p[1] - from[1]);
      if (d < STEP) return "ok";
      const m = Math.ceil(d / 2);
      for (let i = 1; i <= m; i++) {
        const q = [from[0] + ((p[0] - from[0]) * i) / m, from[1] + ((p[1] - from[1]) * i) / m];
        let b = trail.length - 1;
        while (b > 0 && Math.hypot(q[0] - trail[b][0], q[1] - trail[b][1]) < BACK) b--;
        const far = trail[b];
        const vx = q[0] - far[0], vy = q[1] - far[1], v = Math.hypot(vx, vy) || 1;
        trail.push(q);
        let best = -1, bd = NEAR, any = Infinity;
        for (let j = 0; j < n; j++) {
          const e = Math.hypot(l.pts[j][0] - q[0], l.pts[j][1] - q[1]);
          any = Math.min(any, e); // はなれたか どうかは 線 ぜんたいで きめる
          if (e <= bd && Math.abs(l.len[j] - l.len[at]) <= LOOK && aimed(j, vx / v, vy / v)) { bd = e; best = j; }
        }
        if (any > STRAY) return "stray";
        if (best > at) at = Math.min(best, at + 4); // 1どに 少しずつ（1つの 点は およそ 1）
        // おわりの ちかくまで 来たら できた（みじかい はねは、指が おわりに 来れば よい）
        const left = l.total - l.len[at], goal = l.pts[n - 1];
        if (left <= Math.min(8, l.total * 0.25) || (left <= Math.min(LOOK, l.total * 0.6) && Math.hypot(goal[0] - q[0], goal[1] - q[1]) <= 11 && aimed(n - 1, vx / v, vy / v))) return "end";
      }
      return "ok";
    },
  };
}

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
  let k = 0, at = 0, finger = null, pointer = null, done = false, raf = 0, idle = 0;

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
    finger = makeFollower(l);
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
  function release() { pointer = null; wait(3500); }
  function move(e) {
    const r = finger.move(toUnit(e));
    if (r === "stray") {
      finger = makeFollower(lines[k]); at = 0; paint(); release();
      svg.classList.remove("oops"); void svg.getBoundingClientRect(); svg.classList.add("oops");
      if (onStray) onStray(k);
      return;
    }
    at = finger.at;
    if (r === "end") finishStroke(); else paint();
  }
  function finishStroke() {
    at = lines[k].pts.length - 1; paint();
    pointer = null;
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
    pointer = e.pointerId; finger.down(p);
    try { svg.setPointerCapture(e.pointerId); } catch {}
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
