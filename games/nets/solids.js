// いろいろな りったい（はこ・つつ・とんがりぼうし・ピラミッド・さんかくの ピラミッド・さんかくの はこ）の てんかいず。
// りったいを 3D の ちょうてん と めん で かき、つながった めんを たどって ひらいて（てんかいず）、
// おる かくど（となりの めんの むきの ちがい）も けいさん する。まるい ものは ほそい めんを たくさん つないで ちかづける。
// がめんの もの（ひらたい ず・おりたたむ 3D・りったいの え）も ここ。

const sub = (a, b) => a.map((v, i) => v - b[i]);
const add = (a, b) => a.map((v, i) => v + b[i]);
const mul = (a, k) => a.map((v) => v * k);
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a) => Math.hypot(...a);
const unit = (a) => mul(a, 1 / len(a));
const avg = (ps) => mul(ps.reduce((s, p) => add(s, p), [0, 0, 0]), 1 / ps.length);

// ---------- りったい ----------
function ring(n, r, z, rot = 0) { return Array.from({ length: n }, (_, k) => [r * Math.cos(rot + (2 * Math.PI * k) / n), r * Math.sin(rot + (2 * Math.PI * k) / n), z]); }

function prism(n, r, h, rot) {
  const v = [...ring(n, r, 0, rot), ...ring(n, r, h, rot)];
  const f = [Array.from({ length: n }, (_, k) => k), Array.from({ length: n }, (_, k) => n + k)];
  for (let k = 0; k < n; k++) f.push([k, (k + 1) % n, n + ((k + 1) % n), n + k]);
  return { v, f };
}
function pyramid(n, r, h, rot) {
  const v = [...ring(n, r, 0, rot), [0, 0, h]];
  const f = [Array.from({ length: n }, (_, k) => k)];
  for (let k = 0; k < n; k++) f.push([k, (k + 1) % n, n]);
  return { v, f };
}
const R3 = Math.sqrt(3), R2 = Math.sqrt(2);

/**
 * りったいの しゅるい。root：てんかいずの もとに する めん（ここから ひらく）。curved：まるい ものか
 * leaf：ほかの めんを つけない めん（つつ・とんがりぼうしの まるい ところ。まわりの ほそい めんが まるに つくと はなびらの ように なる）
 */
export const SOLIDS = [
  { id: "cube", name: "はこ", say: "はこ", ...prism(4, R2, 2, Math.PI / 4), root: 2, color: "#ffa94d" },
  { id: "cylinder", name: "つつ", say: "円柱{~えんちゅう}", ...prism(14, 1.1, 2.6, 0), root: 2, leaf: [0, 1], color: "#4dabf7", curved: true },
  { id: "cone", name: "とんがりぼうし", say: "円錐{~えんすい}", ...pyramid(16, 1.2, 2.6, 0), root: 1, leaf: [0], color: "#ff8787", curved: true },
  { id: "tetra", name: "さんかくの ピラミッド", say: "しめんたい", ...pyramid(3, 2 / R3, 2 * Math.sqrt(2 / 3), 0), root: 0, color: "#69db7c" },
  { id: "pyramid", name: "ピラミッド", say: "四角{しかく}すい", ...pyramid(4, R2, R2, Math.PI / 4), root: 0, color: "#ffd43b" },
  { id: "tprism", name: "さんかくの はこ", say: "三角柱{~さんかくちゅう}", ...prism(3, 2 / R3, 2, Math.PI / 2), root: 2, color: "#b197fc" },
];
export const solidById = (id) => SOLIDS.find((s) => s.id === id);

// ---------- ひらく ----------
const net2cache = new Map();
/**
 * てんかいずを つくる。かえりち：
 *   faces: [{ poly: [[x,y]...]（てんかいずの うえの ざひょう）, parent, a, b（おりめの はし 2D）, angle（おる かくど rad）, sign }]
 *   box: { x0, y0, x1, y1 }
 */
export function unfold(solid) {
  if (net2cache.has(solid.id)) return net2cache.get(solid.id);
  const { v, f } = solid;
  const C = avg(v);
  // めんの そとむきの むき
  const normals = f.map((face) => {
    const p = face.map((i) => v[i]);
    let n = unit(cross(sub(p[1], p[0]), sub(p[2], p[0])));
    if (dot(n, sub(avg(p), C)) < 0) n = mul(n, -1);
    return n;
  });
  const edgeKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  const edgeFaces = new Map();
  f.forEach((face, fi) => face.forEach((a, k) => { const b = face[(k + 1) % face.length]; const key = edgeKey(a, b); (edgeFaces.get(key) || edgeFaces.set(key, []).get(key)).push(fi); }));
  const out = f.map(() => null);
  const pos2 = f.map(() => new Map()); // めんごとの ちょうてんの 2D ざひょう
  // もとの めん：めんの うえの 2つの じくで 2D に
  const r = solid.root, rp = f[r].map((i) => v[i]);
  const e1 = unit(sub(rp[1], rp[0])), e2 = cross(normals[r], e1);
  f[r].forEach((i) => pos2[r].set(i, [dot(sub(v[i], rp[0]), e1), dot(sub(v[i], rp[0]), e2)]));
  out[r] = { parent: -1 };
  const q = [r];
  const leaf = new Set(solid.leaf || []);
  while (q.length) {
    const p = q.shift();
    if (leaf.has(p)) continue;
    const face = f[p];
    face.forEach((a, k) => {
      const b = face[(k + 1) % face.length];
      for (const c of edgeFaces.get(edgeKey(a, b))) {
        if (c === p || out[c]) continue;
        // c を p の となりに ひらく
        const A = pos2[p].get(a), B = pos2[p].get(b);
        const U = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(...U); U[0] /= L; U[1] /= L;
        const pc = avg(face.map((i) => pos2[p].get(i)).map((x) => [x[0], x[1], 0]));
        let W = [-U[1], U[0]];
        if ((pc[0] - A[0]) * W[0] + (pc[1] - A[1]) * W[1] > 0) W = [U[1], -U[0]]; // おやの はんたいがわ
        const a3 = v[a], u3 = unit(sub(v[b], a3));
        const cc = avg(f[c].map((i) => v[i]));
        let w3 = sub(sub(cc, a3), mul(u3, dot(sub(cc, a3), u3))); w3 = unit(w3);
        f[c].forEach((i) => {
          const d = sub(v[i], a3), s = dot(d, u3), t = dot(d, w3);
          pos2[c].set(i, [A[0] + s * U[0] + t * W[0], A[1] + s * U[1] + t * W[1]]);
        });
        const angle = Math.acos(Math.max(-1, Math.min(1, dot(normals[p], normals[c]))));
        const sign = U[0] * W[1] - U[1] * W[0] > 0 ? 1 : -1;
        out[c] = { parent: p, a: A, b: B, angle, sign };
        q.push(c);
      }
    });
  }
  const faces = out.map((o, i) => ({ ...o, poly: f[i].map((k) => pos2[i].get(k)) }));
  const all = faces.flatMap((x) => x.poly);
  const box = { x0: Math.min(...all.map((p) => p[0])), y0: Math.min(...all.map((p) => p[1])), x1: Math.max(...all.map((p) => p[0])), y1: Math.max(...all.map((p) => p[1])) };
  // くみたてた りったいの まんなか（もとの めんの うえの ざひょう x・y と、めんからの たかさ z）。じゆうに まわす ときの ちゅうしん
  const dC = sub(C, rp[0]);
  const center = [dot(dC, e1), dot(dC, e2), dot(dC, mul(normals[r], -1))];
  // くみたてた ときの めんの そとむき（おなじ ざひょう）。かげを つける ため
  const outward = normals.map((n) => [dot(n, e1), dot(n, e2), dot(n, mul(normals[r], -1))]);
  const res = { faces, box, center, outward };
  net2cache.set(solid.id, res);
  return res;
}

// ---------- え ----------
const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = (c) => Math.max(0, Math.min(255, Math.round(c * k)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
};
/** まるい ものの ほそい めんは ふちを かかない（1まいの まるい かみに みえる ように） */
const strokeOf = (solid, i, color = solid.color) => (solid.curved && i >= (solid.id === "cylinder" ? 2 : 1) ? color : "#fff"); // ほそい めんは おなじ いろの ふちで すきまを うめる
const fillOf = (solid, i, color = solid.color) => (solid.curved && i >= (solid.id === "cylinder" ? 2 : 1) ? color : shade(color, i % 2 ? 0.93 : 1));

/** ひらたい てんかいず（SVG）。maxW × maxH に おさめる */
/** color：いろを そろえる とき（クイズでは いろで こたえが わからない ように おなじ いろに する） */
export function flatNetSVG(solid, maxW = 120, maxH = 90, color = solid.color) {
  const { faces, box } = unfold(solid);
  const w = box.x1 - box.x0, h = box.y1 - box.y0, k = Math.min(maxW / w, maxH / h);
  const pts = (poly) => poly.map(([x, y]) => `${((x - box.x0) * k + 2).toFixed(1)},${((y - box.y0) * k + 2).toFixed(1)}`).join(" ");
  const body = faces.map((fc, i) => `<polygon points="${pts(fc.poly)}" fill="${fillOf(solid, i, color)}" stroke="${strokeOf(solid, i, color)}" stroke-width="${solid.curved && strokeOf(solid, i, color) !== "#fff" ? 0.8 : 1.6}" stroke-linejoin="round"/>`).join("");
  // まるい ものは ぜんたいの ふちを うすく かく
  return `<svg class="net-svg" viewBox="0 0 ${(w * k + 4).toFixed(1)} ${(h * k + 4).toFixed(1)}" width="${(w * k + 4).toFixed(0)}" height="${(h * k + 4).toFixed(0)}" aria-hidden="true">${body}</svg>`;
}

/** たちたいで おりたたむ。fold(true) で とじる */
/**
 * たちたいで おりたたむ。fold(true) で とじる。
 * free(true)：とじた かたちを ゆびで ひっぱって じゆうに まわせる（そこの かたちも みられる）
 */
export function foldSolid(solid, { maxW = 230, maxH = 150, color = solid.color } = {}) {
  const { faces, box, center, outward } = unfold(solid);
  const w = box.x1 - box.x0, h = box.y1 - box.y0, k = Math.min(maxW / w, maxH / h);
  const P = ([x, y]) => [x * k, y * k];
  const wrap = document.createElement("div"); wrap.className = "fold-wrap";
  const scene = document.createElement("div"); scene.className = "fold-scene solid";
  wrap.append(scene);
  const els = faces.map((fc, i) => {
    const e = document.createElement("div"); e.className = "pface";
    const pp = fc.poly.map(P);
    const pts = pp.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    // え（svg）は その めんの おおきさ ぴったりに おく（おおきさ 0 の はこから はみださせると、3D の ときに きれる ことが ある）
    const mx = Math.min(...pp.map((q) => q[0])) - 2, my = Math.min(...pp.map((q) => q[1])) - 2;
    const mw = Math.max(...pp.map((q) => q[0])) + 2 - mx, mh = Math.max(...pp.map((q) => q[1])) + 2 - my;
    e.innerHTML = `<svg class="pface-svg" style="left:${mx.toFixed(1)}px;top:${my.toFixed(1)}px;width:${mw.toFixed(1)}px;height:${mh.toFixed(1)}px" viewBox="${mx.toFixed(1)} ${my.toFixed(1)} ${mw.toFixed(1)} ${mh.toFixed(1)}" aria-hidden="true"><polygon points="${pts}" fill="${fillOf(solid, i, color)}" stroke="${strokeOf(solid, i, color)}" stroke-width="2" stroke-linejoin="round"/></svg>`;
    return e;
  });
  const root = faces.findIndex((fc) => fc.parent < 0);
  scene.append(els[root]);
  faces.forEach((fc, i) => { if (fc.parent >= 0) els[fc.parent].append(els[i]); });
  // ひらいた ときは てんかいずの まんなか、とじた ときは もとの めんの まんなかを ちゅうしんに
  const cx = ((box.x0 + box.x1) / 2) * k, cy = ((box.y0 + box.y1) / 2) * k;
  const rc = faces[root].poly.map(P).reduce((s, p) => [s[0] + p[0], s[1] + p[1]], [0, 0]).map((x) => x / faces[root].poly.length);
  scene.style.setProperty("--shift", `${(-cx).toFixed(1)}px, ${(-cy).toFixed(1)}px`);
  scene.style.setProperty("--shift-closed", `${(-rc[0]).toFixed(1)}px, ${(-rc[1]).toFixed(1)}px`);
  scene.style.setProperty("--center", `${(-center[0] * k).toFixed(1)}px, ${(-center[1] * k).toFixed(1)}px, ${(-center[2] * k).toFixed(1)}px`);
  const setT = (t) => {
    faces.forEach((fc, i) => {
      if (fc.parent < 0) return;
      const [ax, ay] = P(fc.a), [bx, by] = P(fc.b);
      const th = Math.atan2(by - ay, bx - ax);
      els[i].style.transform = `translate(${ax.toFixed(2)}px, ${ay.toFixed(2)}px) rotate(${th}rad) rotateX(${(fc.sign * fc.angle * t).toFixed(4)}rad) rotate(${-th}rad) translate(${(-ax).toFixed(2)}px, ${(-ay).toFixed(2)}px)`;
    });
  };
  setT(0);
  let closed = false;
  let freeOn = false, wired = false, drag = null, orig = null; // じゆうに まわす とき の もの
  return {
    el: wrap,
    fold(on) { closed = on; setT(on ? 1 : 0); scene.classList.toggle("closed", on); },
    get closed() { return closed; },
    /** とじた かたちで いきなり だして（うごき なし）、それから ひらく */
    openFromClosed(delay = 500) {
      const all = [scene, ...els];
      all.forEach((e) => (e.style.transition = "none"));
      setT(1); closed = true; scene.classList.add("closed");
      void wrap.offsetWidth; // いまの かたちを きめてから うごきを もどす
      requestAnimationFrame(() => {
        all.forEach((e) => (e.style.transition = ""));
        setTimeout(() => { closed = false; setT(0); scene.classList.remove("closed"); }, delay);
      });
    },
    /** とじた まま じゆうに まわせる ように する（ひっぱると まわる） */
    /**
     * とじた まま じゆうに まわせる ように する（ひっぱると まわる）。
     * rx・rz：はじめの むき。unfree() で もとに もどす（ひらく まえに よぶ）
     */
    free({ rx: rx0 = 62, rz: rz0 = -30 } = {}) {
      let rx = rx0, rz = rz0;
      // めんの むきで あかるさを かえる（ひかりは ひだりうえ まえ から）。まわす たびに けいさん しなおす
      const polys = els.map((e) => e.querySelector("polygon"));
      orig ||= polys.map((q) => [q.getAttribute("fill"), q.getAttribute("stroke")]);
      const L = (() => { const l = [-0.35, -0.55, 1], n = Math.hypot(...l); return l.map((x) => x / n); })();
      const light = () => {
        const a = (rz * Math.PI) / 180, b = (rx * Math.PI) / 180;
        outward.forEach((n, i) => {
          // rotateZ(rz) の あと rotateX(rx)（CSS の かき かたの じゅん）
          const x1 = n[0] * Math.cos(a) - n[1] * Math.sin(a), y1 = n[0] * Math.sin(a) + n[1] * Math.cos(a), z1 = n[2];
          const y2 = y1 * Math.cos(b) - z1 * Math.sin(b), z2 = y1 * Math.sin(b) + z1 * Math.cos(b);
          const d = x1 * L[0] + y2 * L[1] + z2 * L[2];
          const c = shade(color, 0.62 + 0.5 * Math.max(0, d));
          polys[i].setAttribute("fill", c);
          if (orig[i][1] !== "#fff") polys[i].setAttribute("stroke", c);
        });
      };
      const apply = () => { scene.style.setProperty("--rx", `${rx}deg`); scene.style.setProperty("--rz", `${rz}deg`); light(); };
      wrap.classList.add("free"); scene.classList.add("free");
      setT(1); closed = true; scene.classList.add("closed");
      apply();
      freeOn = true;
      if (wired) { drag = (dx, dy) => { rz -= dx * 0.7; rx -= dy * 0.7; apply(); }; return; }
      wired = true;
      drag = (dx, dy) => { rz -= dx * 0.7; rx -= dy * 0.7; apply(); }; // よこに ひっぱると よこに、たてに ひっぱると たてに まわる
      let last = null;
      wrap.addEventListener("pointerdown", (e) => { if (!freeOn) return; last = [e.clientX, e.clientY]; try { wrap.setPointerCapture(e.pointerId); } catch {} e.preventDefault(); });
      wrap.addEventListener("pointermove", (e) => {
        if (!last || !freeOn) return;
        const dx = e.clientX - last[0], dy = e.clientY - last[1];
        last = [e.clientX, e.clientY];
        drag(dx, dy);
      });
      const up = () => { last = null; };
      wrap.addEventListener("pointerup", up); wrap.addEventListener("pointercancel", up);
    },
    /** まわせる のを やめて、いつもの むき・いろに もどす */
    unfree() {
      if (!freeOn) return;
      freeOn = false;
      wrap.classList.remove("free"); scene.classList.remove("free");
      const polys = els.map((e) => e.querySelector("polygon"));
      if (orig) polys.forEach((q, i) => { q.setAttribute("fill", orig[i][0]); q.setAttribute("stroke", orig[i][1]); });
    },
  };
}

/** りったいの え（ななめ うえから） */
export function solidPic(id, color) {
  const c = color || solidById(id).color, d = shade(c, 0.78), l = shade(c, 1.08);
  const W = 'stroke="#fff" stroke-width="1.6" stroke-linejoin="round"';
  const art = {
    cube: `<path d="M32 8 L54 19 L32 30 L10 19 Z" fill="${l}" ${W}/><path d="M10 19 L32 30 L32 56 L10 45 Z" fill="${c}" ${W}/><path d="M32 30 L54 19 L54 45 L32 56 Z" fill="${d}" ${W}/>`,
    cylinder: `<path d="M14 16 L14 48 A18 7 0 0 0 50 48 L50 16 Z" fill="${c}"/><path d="M32 23 L50 16 L50 48 A18 7 0 0 1 32 55 Z" fill="${d}" opacity=".45"/><ellipse cx="32" cy="16" rx="18" ry="7" fill="${l}" ${W}/>`,
    cone: `<path d="M32 6 L13 47 A19 7 0 0 0 51 47 Z" fill="${c}"/><path d="M32 6 L51 47 A19 7 0 0 1 32 54 Z" fill="${d}" opacity=".5"/><path d="M13 47 A19 7 0 0 0 51 47" fill="none" ${W}/>`,
    tetra: `<path d="M32 8 L10 48 L38 56 Z" fill="${c}" ${W}/><path d="M32 8 L38 56 L55 42 Z" fill="${d}" ${W}/><path d="M10 48 L55 42" fill="none" stroke="${d}" stroke-width="1.6" stroke-dasharray="3 3"/>`,
    pyramid: `<path d="M32 8 L8 44 L30 54 Z" fill="${c}" ${W}/><path d="M32 8 L30 54 L56 44 Z" fill="${d}" ${W}/><path d="M8 44 L34 35 L56 44 M34 35 L32 8" fill="none" stroke="${d}" stroke-width="1.6" stroke-dasharray="3 3"/>`,
    tprism: `<path d="M30 46 L18 16 L40 6 L52 36 Z" fill="${d}" ${W}/><path d="M6 46 L18 16 L30 46 Z" fill="${l}" ${W}/><path d="M6 46 L30 46 L52 36" fill="none" ${W}/>`,
  };
  return `<svg class="solid-pic" viewBox="0 0 64 64" aria-hidden="true">${art[id]}</svg>`;
}
