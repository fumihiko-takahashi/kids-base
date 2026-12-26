// 印刷用の地図の「四角」（都道府県ごとの 名前と 有名な もの）を、地図の外の どこに 置くかを 計算して
// print/layout.js に 書く。
//
//   node tools/build_print_layout.mjs            … ぜんぶの 紙
//   node tools/build_print_layout.mjs japan      … 1枚だけ
//   --try <n>  ためす 回数（はじめの 並びを かえて n 回 計算し、いちばん よい ものを えらぶ。ふつうは 4。1回 30秒くらい）
//   --seed <n> / --iter <n>  はじめの 並びの ばんごう・1回の 計算の 回数
//   --from <file>  その 並び（layout.js の 形）から はじめて しあげる（決まりを やぶった ところが 少し のこった とき）
//   --out <file> / --svg <file>  書き出す ところを かえる・見て 確かめる ための 図も 書く
// 全国の 地図は 四角が 47こ あって むずかしいので、--seed を かえて 何本か 同時に 走らせると よい。
//
// 決まり（守れない 並びほど 点が 悪く なる。0 に ならない ときは エラー）
//   - 四角どうし・題名や わくと 重ならない／日本の 陸や 島を かくさない
//   - 点線どうしが 交わらない／点線が ほかの 四角・わくを 通らない
// そのうえで、点線が 短く、ほかの県の 上を なるべく 通らない 並びを えらぶ（焼きなまし法）。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { blocksOf, SHEETS, prefsOf, viewOf, anchorOf, FRAME } = await import(path.join(ROOT, "print/sheets.js"));
const { PARTS } = await import(path.join(ROOT, "print/map-data.js"));
let OUT = path.join(ROOT, "print/layout.js");

const args = process.argv.slice(2);
let tries = 4, iterations = 6000000, seed0 = 0, svgOut = null, from = null;
const ids = [];
for (let i = 0; i < args.length; i++) { if (args[i] === "--try") tries = +args[++i]; else if (args[i] === "--iter") iterations = +args[++i]; else if (args[i] === "--seed") seed0 = +args[++i]; else if (args[i] === "--svg") svgOut = args[++i]; else if (args[i] === "--from") from = (await import(path.resolve(args[++i]))).LAYOUT; else if (args[i] === "--out") OUT = path.resolve(args[++i]); else ids.push(args[i]); }

const RES = 2; // 1mm を なんますに 分けるか
/** わりあて（ハンガリー法）。cost[i][j] の 合計が いちばん 小さく なる j を かえす */
function assign(cost) {
  const n = cost.length, m = cost[0].length, u = new Float64Array(n + 1), v = new Float64Array(m + 1), p = new Int32Array(m + 1), way = new Int32Array(m + 1);
  for (let i = 1; i <= n; i++) {
    p[0] = i; let j0 = 0; const minv = new Float64Array(m + 1).fill(Infinity), used = new Uint8Array(m + 1);
    do {
      used[j0] = 1; const i0 = p[j0]; let delta = Infinity, j1 = 0;
      for (let j = 1; j <= m; j++) if (!used[j]) { const c = cost[i0 - 1][j - 1] - u[i0] - v[j]; if (c < minv[j]) { minv[j] = c; way[j] = j0; } if (minv[j] < delta) { delta = minv[j]; j1 = j; } }
      for (let j = 0; j <= m; j++) if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else minv[j] -= delta;
      j0 = j1;
    } while (p[j0]);
    do { const j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
  }
  const out = []; for (let j = 1; j <= m; j++) if (p[j]) out[p[j] - 1] = j - 1; return out;
}
const rnd = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const ringsOf = (d) => d.split("M").filter(Boolean).map((s) => s.replace("Z", "").split("L").map((p) => p.split(",").map(Number)));

/** 陸を ます目に ぬる。v[y*W+x] = 県の ばんごう（1〜）、0 は 海 */
function raster(sheet, codes) {
  const [fw, fh] = FRAME[sheet.orient];
  const W = fw * RES, H = fh * RES, v = new Uint8Array(W * H);
  const [vx, vy, vw, vh] = viewOf(sheet);
  const tx = (x) => ((x - vx) / vw) * W, ty = (y) => ((y - vy) / vh) * H;
  codes.forEach((c, i) => {
    for (const part of ["main", "izu"]) {
      const p = PARTS[c][part];
      if (!p) continue;
      for (const ring of ringsOf(p.d)) {
        const pts = ring.map(([x, y]) => [tx(x), ty(y)]);
        // 小さい島が 消えない ように、ふちも ぬる
        for (const [x, y] of pts) { const a = Math.floor(x), b = Math.floor(y); if (a >= 0 && b >= 0 && a < W && b < H) v[b * W + a] = i + 1; }
        const y0 = Math.max(0, Math.floor(Math.min(...pts.map((q) => q[1])))), y1 = Math.min(H - 1, Math.ceil(Math.max(...pts.map((q) => q[1]))));
        for (let y = y0; y <= y1; y++) {
          const xs = [];
          for (let j = 0; j < pts.length; j++) {
            const [ax, ay] = pts[j], [bx, by] = pts[(j + 1) % pts.length];
            if ((ay > y + 0.5) !== (by > y + 0.5)) xs.push(ax + ((y + 0.5 - ay) / (by - ay)) * (bx - ax));
          }
          xs.sort((a, b) => a - b);
          for (let j = 0; j + 1 < xs.length; j += 2) for (let x = Math.max(0, Math.round(xs[j])); x < Math.min(W, Math.round(xs[j + 1])); x++) v[y * W + x] = i + 1;
        }
      }
    }
  });
  return { W, H, v };
}

const CLEAR = 0.45; // 点線と、ほかの 四角の あいだに あける はば（mm）
const cross = (a, b, c, d) => {
  const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
};
/** 線分 a-b が 四角 r を 通る 長さ */
function clipLen(a, b, r) {
  let t0 = 0, t1 = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  for (const [p, q] of [[-dx, a[0] - r[0]], [dx, r[2] - a[0]], [-dy, a[1] - r[1]], [dy, r[3] - a[1]]]) {
    if (p === 0) { if (q < 0) return 0; } else { const t = q / p; if (p < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); }
  }
  return t1 > t0 ? (t1 - t0) * Math.hypot(dx, dy) : 0;
}
const segDist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };

function solve(sheet, seed, warm) {
  const R = rnd(seed);
  const prefs = prefsOf(sheet), codes = prefs.map((p) => p.code), N = codes.length;
  const [fw, fh] = FRAME[sheet.orient];
  const { w, h } = sheet.card, G = sheet.gap ?? 1.4, EDGE = 2;
  const { W, H, v } = raster(sheet, codes);
  const land = new Int32Array((W + 1) * (H + 1));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) land[(y + 1) * (W + 1) + x + 1] = (v[y * W + x] ? 1 : 0) + land[y * (W + 1) + x + 1] + land[(y + 1) * (W + 1) + x] - land[y * (W + 1) + x];
  const landIn = (r) => { const a = Math.max(0, Math.floor(r[0] * RES)), b = Math.max(0, Math.floor(r[1] * RES)), c = Math.min(W, Math.ceil(r[2] * RES)), d = Math.min(H, Math.ceil(r[3] * RES)); return land[d * (W + 1) + c] - land[b * (W + 1) + c] - land[d * (W + 1) + a] + land[b * (W + 1) + a]; };
  const blocks = blocksOf(sheet).map(([x, y, bw, bh]) => [x, y, x + bw, y + bh]);
  const inBox = (a, b) => a[0] >= b[0] && a[0] <= b[2] && a[1] >= b[1] && a[1] <= b[3];
  const hit = (a, b, g) => a[0] < b[2] + g && b[0] < a[2] + g && a[1] < b[3] + g && b[1] < a[3] + g;
  // 置ける 場所（たての 位置は 段を そろえる）
  const step = sheet.rowStep ?? h + G, y0 = sheet.rowFrom ?? EDGE;
  const slots = [];
  for (let y = y0; y <= fh - h - EDGE + 0.01; y += step) for (let x = EDGE; x <= fw - w - EDGE; x += 1) {
    const r = [x, y, x + w, y + h];
    if (landIn([r[0] - 0.8, r[1] - 0.8, r[2] + 0.8, r[3] + 0.8])) continue;
    if (blocks.some((b) => hit(r, b, G))) continue;
    slots.push(r);
  }
  const anchors = codes.map((c) => anchorOf(sheet, c));
  const endOf = (a, r) => [Math.max(r[0] + 1.5, Math.min(a[0], r[2] - 1.5)), Math.max(r[1] + 1.5, Math.min(a[1], r[3] - 1.5))];
  const tip = (a, r) => { // 四角の ふちまで
    const c = endOf(a, r); const dx = c[0] - a[0], dy = c[1] - a[1]; let t = 1;
    if (dx) for (const X of [r[0], r[2]]) { const k = (X - a[0]) / dx; const y = a[1] + k * dy; if (k > 0 && k < t && y >= r[1] - 0.01 && y <= r[3] + 0.01) t = k; }
    if (dy) for (const Y of [r[1], r[3]]) { const k = (Y - a[1]) / dy; const x = a[0] + k * dx; if (k > 0 && k < t && x >= r[0] - 0.01 && x <= r[2] + 0.01) t = k; }
    return [a[0] + dx * t, a[1] + dy * t];
  };
  const BAD = 1500; // 決まりを やぶった ときの 点
  // 点線を つなぐ ところ：いちばん 近い ふち と、県の ほうを 向いた 辺の まんなか・はし
  const tipsOf = (a, r) => {
    const out = [tip(a, r)], mx = (r[0] + r[2]) / 2, my = (r[1] + r[3]) / 2;
    if (a[1] > r[3] || a[1] < r[1]) { const y = a[1] > r[3] ? r[3] : r[1]; out.push([mx, y], [r[0] + 3, y], [r[2] - 3, y]); }
    if (a[0] > r[2] || a[0] < r[0]) out.push([a[0] > r[2] ? r[2] : r[0], my]);
    return out;
  };
  const own = (i, r, b, o) => { // その 四角だけで 決まる 点
    const a = anchors[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let over = 0; const n = Math.ceil(len * RES);
    for (let k = 0; k < n; k++) { const x = Math.floor((a[0] + ((b[0] - a[0]) * k) / n) * RES), y = Math.floor((a[1] + ((b[1] - a[1]) * k) / n) * RES); const q = v[y * W + x]; if (q && q !== i + 1) over++; }
    let c = (o ? 1.5 : 0) + len + (len * len) / 200 + (over / RES) * 3.5;
    for (const bl of blocks) if (!inBox(a, bl) && clipLen(a, b, bl) > 0.1) c += BAD;
    for (let j = 0; j < N; j++) if (j !== i && segDist(anchors[j], a, b) < 2.4) c += 150; // ほかの 県の 点の すぐ そばは 通らない
    return { c, b, bb: [Math.min(a[0], r[0]) - 2, Math.min(a[1], r[1]) - 2, Math.max(a[0], r[2]) + 2, Math.max(a[1], r[3]) + 2] }; // bb：四角と 線を かこむ はんい
  };
  const pair = (i, ri, bi, j, rj, bj) => {
    let c = 0;
    if (hit(ri, rj, G - 0.01)) c += BAD * 1.5 + (BAD / 50) * Math.min(ri[2] - rj[0], rj[2] - ri[0], ri[3] - rj[1], rj[3] - ri[1]);
    if (cross(anchors[i], bi, anchors[j], bj)) c += BAD;
    if (clipLen(anchors[i], bi, [rj[0] - CLEAR, rj[1] - CLEAR, rj[2] + CLEAR, rj[3] + CLEAR]) > 0.1) c += BAD;
    if (clipLen(anchors[j], bj, [ri[0] - CLEAR, ri[1] - CLEAR, ri[2] + CLEAR, ri[3] + CLEAR]) > 0.1) c += BAD;
    return c;
  };
  const near = anchors.map((a) => slots.map((r, k) => [Math.hypot((r[0] + r[2]) / 2 - a[0], (r[1] + r[3]) / 2 - a[1]), k]).sort((p, q) => p[0] - q[0]).map((p) => p[1]));
  if (!slots.length) throw new Error("置ける 場所が ない");
  // 場所ごとの 点は さきに ぜんぶ 計算して おく
  const pre = anchors.map((a, i) => slots.map((r) => tipsOf(a, r).map((b, o) => own(i, r, b, o))));
  const at = new Map(slots.map((r, k) => [`${r[0]},${Math.round((r[1] - y0) / step)}`, k]));
  // はじめの 並び：重ならない 場所を 陸の がわから つめて えらび、線の 長さの 合計が いちばん 短く なる ように わりあてる
  // （長さの 合計が いちばん 短い わりあてでは、まっすぐな 線は 交わらない）
  const rows = new Map();
  slots.forEach((r, k) => { if (!rows.has(r[1])) rows.set(r[1], []); rows.get(r[1]).push(k); });
  const sites = [];
  for (const ks of rows.values()) {
    const dist = (k) => Math.min(...anchors.map((a) => Math.hypot((slots[k][0] + slots[k][2]) / 2 - a[0], (slots[k][1] + slots[k][3]) / 2 - a[1]))) + R() * 6;
    const used = [];
    for (const k of ks.map((k) => [dist(k), k]).sort((a, b) => a[0] - b[0]).map((q) => q[1])) if (used.every((u) => !hit(slots[k], slots[u], G - 0.01))) used.push(k);
    sites.push(...used);
  }
  if (sites.length < N) throw new Error(`四角が 入りきらない（${sites.length} / ${N}）`);
  const cur = assign(codes.map((_, i) => sites.map((k) => pre[i][k][0].c))).map((j) => sites[j]);
  const opt = new Uint8Array(N);
  if (warm) codes.forEach((c, i) => { // まえの 並びから はじめる
    const w = warm[c]; if (!w) return;
    let k = 0, d = Infinity; slots.forEach((r, q) => { const e = Math.hypot(r[0] - w.at[0], r[1] - w.at[1]); if (e < d) { d = e; k = q; } });
    cur[i] = k; opt[i] = pre[i][k].map((x, o) => [Math.hypot(x.b[0] - w.to[0], x.b[1] - w.to[1]), o]).sort((p, q) => p[0] - q[0])[0][1];
  });
  // 速く 計算する ために、場所ごとの 点を 1れつに ならべて おく。e = 場所 k・つなぎ先 o の ばんごう
  const K = slots.length, start = new Int32Array(N * K + 1);
  let E = 0; for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { start[i * K + k] = E; E += pre[i][k].length; } start[N * K] = E;
  const eC = new Float64Array(E), eX = new Float64Array(E), eY = new Float64Array(E), e0 = new Float64Array(E), e1 = new Float64Array(E), e2 = new Float64Array(E), e3 = new Float64Array(E);
  for (let i = 0, e = 0; i < N; i++) for (let k = 0; k < K; k++) for (const x of pre[i][k]) { eC[e] = x.c; eX[e] = x.b[0]; eY[e] = x.b[1]; [e0[e], e1[e], e2[e], e3[e]] = x.bb; e++; }
  const A0 = Float64Array.from(anchors, (a) => a[0]), A1 = Float64Array.from(anchors, (a) => a[1]), S0 = Float64Array.from(slots, (r) => r[0]), S1 = Float64Array.from(slots, (r) => r[1]);
  /** 線分が 四角（場所 k ＋ まわり CLEAR mm）を 通るか */
  const passes = (ax, ay, bx, by, k) => {
    let t0 = 0, t1 = 1; const dx = bx - ax, dy = by - ay, x0 = S0[k] - CLEAR, x1 = S0[k] + w + CLEAR, y0 = S1[k] - CLEAR, y1 = S1[k] + h + CLEAR;
    if (dx) { const p = (x0 - ax) / dx, q = (x1 - ax) / dx; t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); } else if (ax < x0 || ax > x1) return false;
    if (dy) { const p = (y0 - ay) / dy, q = (y1 - ay) / dy; t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); } else if (ay < y0 || ay > y1) return false;
    return t1 > t0 && (t1 - t0) * Math.hypot(dx, dy) > 0.1;
  };
  const linkE = (i, k, e, j, l, f) => {
    if (e0[e] >= e2[f] || e0[f] >= e2[e] || e1[e] >= e3[f] || e1[f] >= e3[e]) return 0;
    let c = 0; const g = G - 0.01, dx = Math.abs(S0[k] - S0[l]), dy = Math.abs(S1[k] - S1[l]);
    if (dx < w + g && dy < h + g) c += BAD * 1.5 + (BAD / 50) * Math.min(w - dx, h - dy);
    const ax = A0[i], ay = A1[i], bx = eX[e], by = eY[e], cx = A0[j], cy = A1[j], ex = eX[f], ey = eY[f];
    const o1 = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax), o2 = (bx - ax) * (ey - ay) - (by - ay) * (ex - ax), o3 = (ex - cx) * (ay - cy) - (ey - cy) * (ax - cx), o4 = (ex - cx) * (by - cy) - (ey - cy) * (bx - cx);
    if (o1 * o2 < 0 && o3 * o4 < 0) c += BAD;
    if (passes(ax, ay, bx, by, l)) c += BAD;
    if (passes(cx, cy, ex, ey, k)) c += BAD;
    return c;
  };
  const link = (i, k, o, j, l, q) => linkE(i, k, start[i * K + k] + o, j, l, start[j * K + l] + q);
  const others = (i, k, o, skip = -1) => { let c = 0; for (let j = 0; j < N; j++) if (j !== i && j !== skip) c += link(i, k, o, j, cur[j], opt[j]); return c; };
  const pickOpt = (i, k) => (R() < 0.6 ? 0 : Math.floor(R() * pre[i][k].length));
  const score = () => { let c = 0; for (let i = 0; i < N; i++) { c += pre[i][cur[i]][opt[i]].c; for (let j = 0; j < i; j++) c += link(i, cur[i], opt[i], j, cur[j], opt[j]); } return c; };
  let bestC = Infinity, bestS = null;
  const ROUNDS = warm ? 10 : 4; // あたためて ひやす を くりかえし、いちばん よかった 並びから やりなおす
  const sum = new Float64Array(N); // 四角 i と ほかの 四角の あいだの 点（いつも 最新に して おく）
  const refresh = () => { for (let i = 0; i < N; i++) sum[i] = others(i, cur[i], opt[i]); };
  const move = (i, k, o) => { // i を 動かして、sum を なおす
    let mine = 0;
    for (let j = 0; j < N; j++) if (j !== i) { const x = link(i, k, o, j, cur[j], opt[j]); sum[j] += x - link(i, cur[i], opt[i], j, cur[j], opt[j]); mine += x; }
    cur[i] = k; opt[i] = o; sum[i] = mine;
  };
  /** i を (k, o) に 置いた ときの 点。lim を こえたら そこで やめて Infinity */
  const costUpTo = (i, k, o, lim, skip = -1) => { let c = eC[start[i * K + k] + o]; for (let j = 0; j < N; j++) { if (c > lim) return Infinity; if (j !== i && j !== skip) c += link(i, k, o, j, cur[j], opt[j]); } return c > lim ? Infinity : c; };
  for (let n = 0; n < iterations; n++) {
    const per = Math.ceil(iterations / ROUNDS), rd = Math.floor(n / per);
    if (n % per === 0) { const c = score(); if (c < bestC) { bestC = c; bestS = [cur.slice(), opt.slice()]; } else { bestS[0].forEach((k, i) => { cur[i] = k; opt[i] = bestS[1][i]; }); } refresh(); }
    const f = (n % per) / per, T0 = warm ? 18 + 8 * (rd % 5) : rd ? 45 : 90, T = T0 * Math.pow(0.4 / T0, f);
    const i = Math.floor(R() * N), ki = cur[i], oi = opt[i], allow = -T * Math.log(R() + 1e-12); // これより 悪く なる 動きは しない
    if (R() < 0.25) { // いれかえ
      const j = Math.floor(R() * N), kj = cur[j], oj = opt[j]; if (i === j) continue;
      const x = pickOpt(i, kj), y = pickOpt(j, ki);
      const lim = eC[start[i * K + ki] + oi] + eC[start[j * K + kj] + oj] + sum[i] + sum[j] - link(i, ki, oi, j, kj, oj) + allow;
      const p = costUpTo(i, kj, x, lim, j); if (p === Infinity) continue;
      const q = costUpTo(j, ki, y, lim - p, i); if (q === Infinity || p + q + link(i, kj, x, j, ki, y) > lim) continue;
      move(i, kj, x); move(j, ki, y);
    } else {
      let k = ki; const q = R();
      if (q < 0.4) k = near[i][Math.floor(Math.pow(R(), 2.5) * K)];
      else if (q < 0.9) { const r = slots[ki]; k = at.get(`${r[0] + Math.round((R() - 0.5) * 12)},${Math.round((r[1] - y0) / step) + Math.round((R() - 0.5) * 2.4)}`); if (k === undefined) continue; }
      const o = pickOpt(i, k);
      if (costUpTo(i, k, o, eC[start[i * K + ki] + oi] + sum[i] + allow) < Infinity) move(i, k, o);
    }
  }
  if (score() > bestC) bestS[0].forEach((k, i) => { cur[i] = k; opt[i] = bestS[1][i]; });
  // しあげ：決まりを やぶって いる 四角を 動かし、ぶつかった 相手も 順に 動かして いく（たまつき。DEPTH 枚まで）
  const DEPTH = 4, WIDTH = 9, until = Date.now() + 10000;
  const badOf = (i) => { for (let j = 0; j < N; j++) if (j !== i && link(i, cur[i], opt[i], j, cur[j], opt[j]) >= BAD) return true; return pre[i][cur[i]][opt[i]].c >= BAD; };
  /** 四角 todo を どこかに 置く。fixed：もう 動かさない 四角。うまく いったら true（cur・opt は 新しい 並びに なっている） */
  const place = (todo, fixed, depth) => {
    if (!todo.length) return true;
    if (Date.now() > until) return false;
    const [i, ...rest] = todo, ki = cur[i], oi = opt[i], cand = [];
    const room = depth - rest.length - 1; // あと 何枚 どかして よいか
    if (room < 0) return false;
    for (let k = 0; k < slots.length; k++) for (let o = 0; o < pre[i][k].length; o++) {
      const c = pre[i][k][o].c; if (c >= BAD) continue;
      const hits = []; let ok = true;
      for (let j = 0; j < N && ok; j++) if (j !== i && !rest.includes(j) && link(i, k, o, j, cur[j], opt[j]) >= BAD) { if (fixed.has(j) || hits.length >= Math.min(room, 2)) ok = false; else hits.push(j); }
      if (ok) cand.push([c + hits.length * 60, k, o, hits]);
    }
    cand.sort((x, y) => x[0] - y[0]);
    const seen = new Map(); let tried = 0; // 同じ 相手を どかす 案は 3つまで
    for (const [, k, o, hits] of cand) {
      const key = hits.join(), cnt = seen.get(key) || 0; if (cnt >= 3) continue; seen.set(key, cnt + 1);
      if (tried++ >= WIDTH) break;
      cur[i] = k; opt[i] = o; fixed.add(i);
      if (place([...rest, ...hits], fixed, depth - 1)) return true;
      fixed.delete(i); cur[i] = ki; opt[i] = oi;
    }
    return false;
  };
  for (let d = 1; d <= DEPTH; d++) for (let i = 0; i < N; i++) if (badOf(i)) place([i], new Set(), d);
  // 決まりを やぶらない はんいで、線を 短く する
  for (let n = 0, T; n < 400000; n++) {
    T = 6 * Math.pow(0.05, n / 400000);
    const i = Math.floor(R() * N), r = slots[cur[i]], k = R() < 0.3 ? near[i][Math.floor(Math.pow(R(), 2.5) * slots.length)] : at.get(`${r[0] + Math.round((R() - 0.5) * 12)},${Math.round((r[1] - y0) / step) + Math.round((R() - 0.5) * 2.4)}`);
    if (k === undefined) continue;
    const o = pickOpt(i, k), d = pre[i][k][o].c - pre[i][cur[i]][opt[i]].c + others(i, k, o) - others(i, cur[i], opt[i]);
    if (d <= 0 || (d < BAD / 2 && R() < Math.exp(-d / T))) { cur[i] = k; opt[i] = o; }
  }
  const pos = cur.map((k) => slots[k]), st = cur.map((k, i) => pre[i][k][opt[i]]);
  // 点検
  const bad = [];
  let total = 0, len = 0, max = 0;
  codes.forEach((c, i) => { const [x, y] = anchors[i], q = PARTS[c].main && v[Math.floor(y * RES) * W + Math.floor(x * RES)]; if (q !== undefined && q !== i + 1) bad.push(`${c} の 点が 県の 外に ある`); });
  for (let i = 0; i < N; i++) {
    total += st[i].c; const L = Math.hypot(st[i].b[0] - anchors[i][0], st[i].b[1] - anchors[i][1]); len += L; max = Math.max(max, L);
    for (const bl of blocks) if (!inBox(anchors[i], bl) && clipLen(anchors[i], st[i].b, bl) > 0.1) bad.push(`${codes[i]} の 線が わくを 通る`);
    for (let j = 0; j < i; j++) { const c = pair(i, pos[i], st[i].b, j, pos[j], st[j].b); if (c) { bad.push(`${codes[j]}-${codes[i]}: ${c}`); total += c; } }
  }
  return { total, bad, len: len / N, max, slots: slots.length, cards: Object.fromEntries(codes.map((c, i) => [c, { at: [+pos[i][0].toFixed(1), +pos[i][1].toFixed(1)], to: st[i].b.map((n) => +n.toFixed(1)) }])) };
}

/** 見て 確かめる ための 図（--svg <file>） */
function draw(sheet, res) {
  const [W, H] = FRAME[sheet.orient], codes = prefsOf(sheet).map((p) => p.code), v = viewOf(sheet), { w, h } = sheet.card;
  let b = `<rect width="${W}" height="${H}" fill="#e2f2fb"/><g transform="scale(${W / v[2]}) translate(${-v[0]} ${-v[1]})">${codes.map((c) => ["main", "izu"].map((q) => PARTS[c][q] ? `<path d="${PARTS[c][q].d}" fill="#fc9" stroke="#555" stroke-width="1"/>` : "").join("")).join("")}</g>`;
  for (const [x, y, bw, bh] of blocksOf(sheet)) b += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="#ddd"/>`;
  for (const c of codes) { const { at, to } = res.cards[c], a = anchorOf(sheet, c); b += `<rect x="${at[0]}" y="${at[1]}" width="${w}" height="${h}" fill="#fff" stroke="#333" stroke-width=".3"/><text x="${at[0] + 2}" y="${at[1] + 5}" font-size="4">${c}</text><line x1="${a[0]}" y1="${a[1]}" x2="${to[0]}" y2="${to[1]}" stroke="#c00" stroke-width=".4"/><circle cx="${a[0]}" cy="${a[1]}" r="1" fill="#c00"/>`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 4}" height="${H * 4}">${b}</svg>`;
}

const old = fs.existsSync(OUT) ? (await import(OUT)).LAYOUT : {};
const out = { ...old };
let failed = false;
for (const sheet of SHEETS.filter((s) => s.card && (!ids.length || ids.includes(s.id)))) {
  let best = null;
  for (let t = 0; t < tries; t++) { const r = solve(sheet, 1000 + (seed0 + t) * 77, from?.[sheet.id]); if (!best || r.total < best.total) best = r; }
  console.log(`${sheet.id}: 点 ${best.total.toFixed(0)}、線の 長さ 平均 ${best.len.toFixed(1)}mm・いちばん 長い ${best.max.toFixed(0)}mm、置ける 場所 ${best.slots}`);
  if (best.bad.length) { failed = true; console.error("NG", best.bad.join(" / ")); }
  out[sheet.id] = best.cards;
  if (svgOut) fs.writeFileSync(svgOut, draw(sheet, best));
}
fs.writeFileSync(OUT, `// 自動生成ファイル（tools/build_print_layout.mjs）。手で編集しない。
// 四角を 置く 場所：LAYOUT[紙の id][県の code] = { at: 左上 [x, y], to: 点線の 四角がわの はし }（地図の わくの 左上からの mm）
export const LAYOUT = ${JSON.stringify(out, null, 1).replace(/\[\s+([-\d.]+),\s+([-\d.]+)\s+\]/g, "[$1, $2]").replace(/\{\s+"at": (\[[^\]]*\]),\s+"to": (\[[^\]]*\])\s+\}/g, "{ at: $1, to: $2 }")};
`);
process.exit(failed ? 1 : 0);
