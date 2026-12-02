// てんかいず の けいさん（がめんと わけて、node で ためせる）
//
// てんかいず＝ます 6こ の かたち（{x, y} の ならび）。ます 0 を そこ（した）に して おりたたむ。
// となりの ますへ うつると、はこは 90ど ころがる（おりめで たてる）。ますごとに
//   n  ：その めんの むき（はこの そとむきの ほうこう。そこは [0,0,-1]）
//   ax ：その めんの うえで「ずの みぎ（+x）」に あたる むき
//   ay ：その めんの うえで「ずの した（+y）」に あたる むき
// を もつ。6まいの むきが ぜんぶ ちがえば はこに なる。

const neg = (v) => v.map((c) => -c);
const eq = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
export const key = (v) => v.join(",");
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/** となりの ますの むき（おりめで 90ど たてた とき） */
function step(s, dx, dy) {
  if (dx === 1) return { n: s.ax, ax: neg(s.n), ay: s.ay };
  if (dx === -1) return { n: neg(s.ax), ax: s.n, ay: s.ay };
  if (dy === 1) return { n: s.ay, ax: s.ax, ay: neg(s.n) };
  return { n: neg(s.ay), ax: s.ax, ay: s.n };
}

/**
 * おりたたむ。かえりち：{ ok, faces: [ますごとの {n, ax, ay}], tree: [ますごとの {parent, dx, dy}] }
 * ok は 6まいが ちがう むきで、となりどうしの むきの つじつまも あう とき true
 */
export function fold(cells, root = 0) {
  const idx = new Map(cells.map((c, i) => [`${c.x},${c.y}`, i]));
  const faces = Array(cells.length).fill(null), tree = Array(cells.length).fill(null);
  faces[root] = { n: [0, 0, -1], ax: [1, 0, 0], ay: [0, 1, 0] };
  tree[root] = { parent: -1, dx: 0, dy: 0 };
  const q = [root];
  let ok = true;
  while (q.length) {
    const i = q.shift();
    for (const [dx, dy] of DIRS) {
      const j = idx.get(`${cells[i].x + dx},${cells[i].y + dy}`);
      if (j === undefined) continue;
      const s = step(faces[i], dx, dy);
      if (!faces[j]) { faces[j] = s; tree[j] = { parent: i, dx, dy }; q.push(j); }
      else if (!eq(faces[j].n, s.n)) ok = false; // わ に なって いて つじつまが あわない（2×2 の かたまり など）
    }
  }
  if (faces.some((f) => !f)) ok = false;
  else if (new Set(faces.map((f) => key(f.n))).size !== 6) ok = false;
  return { ok, faces, tree };
}

/** かたちを ひだりうえに よせて、ならびを そろえる（おなじ かたちを 1つに する ため） */
export function normalize(cells) {
  const mx = Math.min(...cells.map((c) => c.x)), my = Math.min(...cells.map((c) => c.y));
  return cells.map((c) => ({ x: c.x - mx, y: c.y - my })).sort((a, b) => a.y - b.y || a.x - b.x);
}
export const shapeKey = (cells) => normalize(cells).map((c) => `${c.x},${c.y}`).join(" ");
export const size = (cells) => ({ w: Math.max(...cells.map((c) => c.x)) + 1, h: Math.max(...cells.map((c) => c.y)) + 1 });

/** ます 6この かたちを ぜんぶ（ずらしただけの ものは 1つに） */
function allHexominoes() {
  let set = new Map([["0,0", [{ x: 0, y: 0 }]]]);
  for (let k = 1; k < 6; k++) {
    const next = new Map();
    for (const cells of set.values()) {
      for (const c of cells) for (const [dx, dy] of DIRS) {
        const nc = { x: c.x + dx, y: c.y + dy };
        if (cells.some((d) => d.x === nc.x && d.y === nc.y)) continue;
        const n = normalize([...cells, nc]);
        next.set(shapeKey(n), n);
      }
    }
    set = next;
  }
  return [...set.values()];
}

/** 2×2 の かたまり が ある／5こ いじょう まっすぐ ならぶ（ひと目で はこに ならないと わかる もの） */
export function obviouslyBad(cells) {
  const has = (x, y) => cells.some((c) => c.x === x && c.y === y);
  if (cells.some((c) => has(c.x + 1, c.y) && has(c.x, c.y + 1) && has(c.x + 1, c.y + 1))) return true;
  return cells.some((c) => [0, 1, 2, 3, 4].every((k) => has(c.x + k, c.y)) || [0, 1, 2, 3, 4].every((k) => has(c.x, c.y + k)));
}

const ALL = allHexominoes();
/** はこに なる てんかいず（よこながの もの だけ。がめんに おさまる よう はば 5・たかさ 3 まで） */
export const NETS = ALL.filter((c) => { const s = size(c); return s.w >= s.h && s.w <= 5 && s.h <= 3 && fold(c).ok; });
/** はこに ならない かたち（おなじ おおきさの はんい） */
export const NOT_NETS = ALL.filter((c) => { const s = size(c); return s.w >= s.h && s.w <= 5 && s.h <= 3 && !fold(c).ok; });

/** そこ（ます root）の むかいがわ（ふた）に なる ます */
export function lidOf(cells, root) {
  const { faces } = fold(cells, root);
  return faces.findIndex((f) => eq(f.n, [0, 0, 1]));
}

/**
 * はこを ななめうえから みた ときに みえる 3まい（みぎまえ・ひだりまえ・うえ）。
 * はこを まわして、ちがう かどから みた かたちを えらべる（rot：0〜23）。
 * かえりち：ます の ばんごう [みぎまえ, ひだりまえ, うえ]
 */
export function cornerViews(cells) {
  const { faces } = fold(cells, 0);
  const byN = new Map(faces.map((f, i) => [key(f.n), i]));
  const axes = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const out = [];
  for (const a of axes) for (const b of axes) {
    if (a.some((v, k) => v !== 0 && b[k] !== 0)) continue; // おなじ じく
    // [みぎまえ, ひだりまえ, うえ] ＝ [a, b, a × b]。この ゲームの おりたたみ（CSS の 3D）は かみを みている ひとの ほうへ
    // おりあげる ので、この くみあわせが じっさいに できる はこ と おなじ（かみは りょうめん おなじ いろ）。nets.js の こたえあわせで たしかめる
    const c = cross(a, b);
    out.push([byN.get(key(a)), byN.get(key(b)), byN.get(key(c))]); // [みぎまえ, ひだりまえ, うえ]
  }
  return out; // 24とおり
}
/** ます i の むかいがわの ます */
export function oppositeOf(cells, i) {
  const { faces } = fold(cells, 0);
  return faces.findIndex((f) => eq(f.n, neg(faces[i].n)));
}
