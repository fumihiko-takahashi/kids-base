// 字の 線（書き順つき）の 共通の 部品。ひらがなの「なぞって 書こう」と、漢字の「絵から 漢字へ」で つかう。
// 線＝点の 列 [[x, y], [x, y, 1], …]（100×100 の ます。1 は 角。ほかは なめらかに つなぐ）

/** 角で 区切った かたまり */
function runs(pts) {
  const out = [];
  let cur = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    cur.push(pts[i]);
    if (pts[i][2] && i < pts.length - 1) { out.push(cur); cur = [pts[i]]; }
  }
  out.push(cur);
  return out;
}

/** 3次スプライン（自然な 境界。点の 間の 長さの 平方根を めもりに する）の、点ごとの かたむき */
function slopes(t, y) {
  const n = t.length - 1, h = [], m = Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) h.push(t[i + 1] - t[i]);
  // 2かい びぶん m を 三重対角の 式で とく
  const c = Array(n + 1).fill(0), d = Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) {
    const r = 6 * ((y[i + 1] - y[i]) / h[i] - (y[i] - y[i - 1]) / h[i - 1]);
    const w = 2 * (h[i - 1] + h[i]) - h[i - 1] * c[i - 1];
    c[i] = h[i] / w; d[i] = (r - h[i - 1] * d[i - 1]) / w;
  }
  for (let i = n - 1; i > 0; i--) m[i] = d[i] - c[i] * m[i + 1];
  return y.map((_, i) => i < n ? (y[i + 1] - y[i]) / h[i] - (h[i] * (2 * m[i] + m[i + 1])) / 6 : (y[n] - y[n - 1]) / h[n - 1] + (h[n - 1] * (m[n - 1] + 2 * m[n])) / 6);
}

/** なめらかな 曲線を ベジェの 点に する → [[p0, c1, c2, p1], …] */
function beziers(pts) {
  const segs = [];
  for (const r of runs(pts)) {
    const t = [0];
    for (let i = 1; i < r.length; i++) t.push(t[i - 1] + (Math.sqrt(Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1])) || 1e-3));
    const sx = slopes(t, r.map((p) => p[0])), sy = slopes(t, r.map((p) => p[1]));
    for (let i = 0; i < r.length - 1; i++) {
      const h = (t[i + 1] - t[i]) / 3, p = r[i], q = r[i + 1];
      segs.push([p, [p[0] + sx[i] * h, p[1] + sy[i] * h], [q[0] - sx[i + 1] * h, q[1] - sy[i + 1] * h], q]);
    }
  }
  return segs;
}

const f = (n) => Math.round(n * 100) / 100;
/** SVG の path の d */
export function strokePath(pts) {
  const s = beziers(pts);
  return `M${f(s[0][0][0])} ${f(s[0][0][1])}` + s.map(([, a, b, p]) => `C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(p[0])} ${f(p[1])}`).join("");
}

/** 線の 上の 点を こまかく（およそ step ごとに）ならべる → { pts: [[x, y]], len: [はじめからの 長さ], total } */
export function sampleStroke(pts, step = 1) {
  const fine = [[pts[0][0], pts[0][1]]];
  for (const [p, a, b, q] of beziers(pts)) {
    const n = 40;
    for (let i = 1; i <= n; i++) {
      const t = i / n, u = 1 - t;
      fine.push([0, 1].map((k) => u * u * u * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t * t * t * q[k]));
    }
  }
  const cum = [0];
  for (let i = 1; i < fine.length; i++) cum.push(cum[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
  const total = cum[cum.length - 1], n = Math.max(2, Math.round(total / step));
  const out = [], len = [];
  for (let i = 0, j = 0; i <= n; i++) {
    const s = (total * i) / n;
    while (j < cum.length - 2 && cum[j + 1] < s) j++;
    const k = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
    out.push([fine[j][0] + (fine[j + 1][0] - fine[j][0]) * k, fine[j][1] + (fine[j + 1][1] - fine[j][1]) * k]);
    len.push(s);
  }
  return { pts: out, len, total };
}

/** 点の 列を そのまま つないだ d（うごかして いる とちゅうの 形） */
export const polyPath = (pts) => "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L");
