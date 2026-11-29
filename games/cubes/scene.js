// つみあげた きゅーぶを canvas に 3D で えがく（ライブラリなし）。
// - よこに まわせる（ゆびで どらっぐ / ⟲ ⟳ ぼたん）
// - reveal() で うえから 1こずつ とりはずして かぞえる
// - interactive: false で ゆびで まわせない え に なる（あたまの なかで まわす もんだい よう）
// - turnBy(rad) で よこに まわる、tiltTo(rad) で みおろす かくどが かわる（こたえあわせ の あにめ）
// - bounds: { w, d, h } で おおきさを こてい（キューブが ふえたり へったり する とき＝setCubes。から でも よい）
// - onAngle(rad)：まわった ときに よばれる（ほかの え の むきを そろえる＝setAngle）
import { speak, numJa } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el } from "../../js/core/util.js";

const PITCH = (32 * Math.PI) / 180; // うえから みおろす かくど（ふつう）
const LIGHT = norm([-0.4, -0.7, 1]); // ひかりの むき（せかいに こてい → まわすと かげが かわる）

function norm(v) { const l = Math.hypot(...v); return v.map((x) => x / l); }

// きゅーぶの めん：ほうせん と 4つの かど（0〜1 の ざひょう）
const FACES = [
  { n: [0, 0, 1], c: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] },
  { n: [1, 0, 0], c: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] },
  { n: [-1, 0, 0], c: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]] },
  { n: [0, 1, 0], c: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]] },
  { n: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
];

function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

/**
 * cubes: [{ x, y, z, color }]（z が たかさ。うえの きゅーぶの したには かならず きゅーぶが ある）
 */
export function createScene(stage, cubes, { startAngle = (25 * Math.PI) / 180, interactive = true, mini = false, pitch: startPitch = PITCH, canTilt = false, bounds = null, onAngle = null } = {}) {
  const wrap = el("div", { class: "cube-wrap" + (mini ? " mini" : "") + (interactive ? "" : " still") });
  const canvas = el("canvas", { class: "cube-canvas", "aria-label": "つみあげた キューブ" });
  const left = el("button", { class: "rot-btn left", "aria-label": "ひだりに まわす" }, "⟲");
  const right = el("button", { class: "rot-btn right", "aria-label": "みぎに まわす" }, "⟳");
  wrap.append(canvas);
  if (interactive) wrap.append(left, right);
  const trayBox = el("div", { class: "tray-box" });
  const tray = el("div", { class: "tray" });
  const trayLabel = el("div", { class: "tray-label" }, "");
  trayBox.append(trayLabel, tray);
  stage.append(wrap);
  if (!mini) stage.append(trayBox);
  let pitch = startPitch, targetPitch = null;

  const ctx = canvas.getContext("2d");
  let angle = startAngle, targetAngle = null;
  let removed = new Set();
  let lifting = null; // { cube, t }
  let dirty = true, raf = 0, alive = true, lastAngle = null;

  // まんなか
  cubes = [...cubes];
  const xs = bounds ? [0, bounds.w - 1] : cubes.map((c) => c.x), ys = bounds ? [0, bounds.d - 1] : cubes.map((c) => c.y), zs = bounds ? [bounds.h - 1] : cubes.map((c) => c.z);
  const cx = (Math.min(...xs) + Math.max(...xs) + 1) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys) + 1) / 2;
  const maxZ = Math.max(...zs) + 1;
  const cz = maxZ / 2;
  const radius = Math.hypot(Math.max(...xs) + 1 - cx, Math.max(...ys) + 1 - cy) + 0.15;

  const key = (x, y, z) => `${x},${y},${z}`;
  const present = () => {
    const s = new Set();
    cubes.forEach((c, i) => { if (!removed.has(i) && (!lifting || lifting.i !== i)) s.add(key(c.x, c.y, c.z)); });
    return s;
  };

  let W = 0, H = 0, scale = 40, ox = 0, oy = 0;
  function resize() {
    const r = wrap.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // どの むきに まわしても はみださない おおきさ（まわりの ぼたんの ぶん すこし よゆう）
    const byW = (W * 0.84) / (2 * radius);
    // （かたむきが かわっても おおきさが かわらないように、いちばん おおきく なる かくどで はかる）
    const byH = (H * 0.86) / Math.max(...(canTilt ? [PITCH, Math.PI / 2] : [pitch]).map((a) => maxZ * Math.cos(a) + 2 * radius * Math.sin(a)));
    scale = Math.min(byW, byH, 90);
    ox = W / 2;
    oy = H / 2;
    dirty = true;
  }

  function project(x, y, z) {
    const px = x - cx, py = y - cy, pz = z - cz;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const X = px * cos - py * sin;
    const Y = px * sin + py * cos;
    return {
      sx: ox + X * scale,
      sy: oy + (-pz * Math.cos(pitch) - Y * Math.sin(pitch)) * scale,
      depth: Y * Math.cos(pitch) - pz * Math.sin(pitch),
    };
  }

  function faceVisible(n) {
    const nY = n[0] * Math.sin(angle) + n[1] * Math.cos(angle);
    return nY * Math.cos(pitch) - n[2] * Math.sin(pitch) < 0;
  }

  function drawCube(c, occ, lift = 0, alpha = 1) {
    ctx.globalAlpha = alpha;
    for (const f of FACES) {
      if (!faceVisible(f.n)) continue;
      if (!lift && occ.has(key(c.x + f.n[0], c.y + f.n[1], c.z + f.n[2]))) continue; // となりと くっついた めんは かかない
      const pts = f.c.map(([a, b, d]) => project(c.x + a, c.y + b, c.z + d + lift));
      const light = Math.max(0, f.n[0] * LIGHT[0] + f.n[1] * LIGHT[1] + f.n[2] * LIGHT[2]);
      ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(p.sx, p.sy) : ctx.moveTo(p.sx, p.sy)));
      ctx.closePath();
      ctx.fillStyle = shade(c.color, 0.62 + 0.45 * light);
      ctx.fill();
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(1.5, scale / 28);
    ctx.strokeStyle = "rgba(70,50,30,0.6)";

    // ゆか（かげ）
    const pad = 0.35;
    const x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + 1 + pad;
    const y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + 1 + pad;
    const floor = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => project(x, y, 0));
    ctx.beginPath();
    floor.forEach((p, i) => (i ? ctx.lineTo(p.sx, p.sy) : ctx.moveTo(p.sx, p.sy)));
    ctx.closePath();
    ctx.fillStyle = "rgba(120,100,70,0.13)";
    ctx.fill();

    const occ = present();
    const order = cubes
      .map((c, i) => ({ c, i, d: project(c.x + 0.5, c.y + 0.5, c.z + 0.5).depth }))
      .filter(({ i }) => !removed.has(i) && !(lifting && lifting.i === i))
      .sort((a, b) => b.d - a.d); // とおい ものから かく
    ctx.strokeStyle = "rgba(70,50,30,0.6)";
    for (const { c } of order) drawCube(c, occ);
    if (lifting) {
      const t = lifting.t;
      drawCube(lifting.c, occ, t * 1.3, 1 - t * 0.85);
    }
  }

  function loop() {
    if (!alive) return;
    if (targetAngle !== null) {
      const d = targetAngle - angle;
      if (Math.abs(d) < 0.01) { angle = targetAngle; targetAngle = null; } else angle += d * 0.2;
      dirty = true;
    }
    if (targetPitch !== null) {
      const d = targetPitch - pitch;
      if (Math.abs(d) < 0.005) { pitch = targetPitch; targetPitch = null; } else pitch += d * 0.12;
      dirty = true;
    }
    if (dirty) { draw(); dirty = false; if (onAngle && angle !== lastAngle) { lastAngle = angle; onAngle(angle); } }
    raf = requestAnimationFrame(loop);
  }

  // ---- まわす ----
  const STEP = Math.PI / 4;
  left.addEventListener("click", () => { sound.tap(); targetAngle = (targetAngle ?? angle) - STEP; });
  right.addEventListener("click", () => { sound.tap(); targetAngle = (targetAngle ?? angle) + STEP; });
  let dragX = null;
  canvas.addEventListener("pointerdown", (e) => { if (!interactive) return; dragX = e.clientX; targetAngle = null; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (dragX === null) return;
    angle += (e.clientX - dragX) * 0.012;
    dragX = e.clientX;
    dirty = true;
  });
  const end = () => { dragX = null; };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();
  loop();

  // ---- こたえあわせ：うえから・てまえから 1こずつ とる ----
  function reveal() {
    left.disabled = right.disabled = false;
    trayBox.classList.add("show");
    const order = cubes
      .map((c, i) => ({ c, i }))
      .sort((a, b) => b.c.z - a.c.z || project(a.c.x + 0.5, a.c.y + 0.5, a.c.z + 0.5).depth - project(b.c.x + 0.5, b.c.y + 0.5, b.c.z + 0.5).depth);
    let n = 0;
    trayLabel.textContent = "取{と}った キューブ 0個{こ}";
    return new Promise((resolve) => {
      const next = () => {
        if (!alive) return resolve();
        if (n >= order.length) { setTimeout(resolve, 400); return; }
        const { c, i } = order[n];
        lifting = { c, i, t: 0 };
        const start = performance.now();
        const anim = (now) => {
          if (!alive) return resolve();
          lifting.t = Math.min(1, (now - start) / 420);
          dirty = true;
          if (lifting.t < 1) return requestAnimationFrame(anim);
          removed.add(i);
          lifting = null;
          n++;
          const tile = el("span", { class: "tray-cube" }, n);
          tile.style.background = c.color;
          tray.appendChild(tile);
          trayLabel.textContent = `取{と}った キューブ ${n}個{こ}`;
          sound.tap();
          speak(numJa(n));
          setTimeout(next, 330);
        };
        requestAnimationFrame(anim);
      };
      setTimeout(next, 300);
    });
  }

  return {
    reveal,
    /** よこに rad だけ まわる（あにめ） */
    turnBy(rad) { targetAngle = (targetAngle ?? angle) + rad; },
    /** みおろす かくどを かえる（Math.PI / 2 で まうえ から） */
    tiltTo(rad) { targetPitch = rad; },
    destroy() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); },
    /** キューブを いれかえる（bounds を つかう とき） */
    setCubes(list) { cubes = [...list]; removed = new Set(); dirty = true; },
    /** むきを すぐに かえる（ほかの え に そろえる） */
    setAngle(rad) { if (Math.abs(rad - angle) > 1e-4) { angle = rad; targetAngle = null; dirty = true; } },
  };
}
