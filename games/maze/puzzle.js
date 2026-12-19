// めいろの もんだいを つくる・とく（がめんとは べつ。node で てすと できる）
//
// むき: 0=うえ 1=みぎ 2=した 3=ひだり
// ます（cells[y][x]）: null（なにも ない）/ { rock } / { num } / { color } / { arrow } / { key } / { door }
// きまり（rule）:
//   "plain" … かべだけ
//   "num"   … 1 → 2 → 3 … の じゅんに すすむ（つぎの かずの ますにだけ はいれる）
//   "color" … いろの じゅんばん（cycle）の とおりに すすむ
//   "arrow" … やじるしの ますでは、やじるしの むきにしか すすめない
//   "key"   … おなじ いろの かぎを とると ドアを とおれる
// じょうたい（state）: { x, y, n（num：いまの かず / color：いまの いろの ばんごう）, keys（もっている かぎ：びっと） }
export const DX = [0, 1, 0, -1];
export const DY = [-1, 0, 1, 0];

const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wallKey = (x, y, d) => `${x},${y},${d}`;
const same = (a, b) => a.x === b.x && a.y === b.y;
const inside = (n, x, y) => x >= 0 && y >= 0 && x < n && y < n;

export const cellAt = (p, x, y) => p.cells[y][x];

/** となりの ます（むき d）。ばんの そと なら null */
export function neighbor(p, x, y, d) {
  const nx = x + DX[d], ny = y + DY[d];
  return inside(p.size, nx, ny) ? { x: nx, y: ny } : null;
}

/** (x,y) と (tx,ty) が となりなら その むき、ちがえば -1 */
export function dirTo(x, y, tx, ty) {
  for (let d = 0; d < 4; d++) if (x + DX[d] === tx && y + DY[d] === ty) return d;
  return -1;
}

export const startState = (p) => ({ x: p.start.x, y: p.start.y, n: p.rule === "num" ? 1 : 0, keys: 0 });
export const atGoal = (p, s) => same(s, p.goal);

/**
 * いまの じょうたいから むき d へ うごく。
 * かえりち：{ ok, state } / { ok: false, reason }
 *   からだで わかる もの（かぞえない）: "edge" ばんの そと / "wall" かべ / "rock" いわ
 *   きまりの まちがい（かぞえる）: "num" / "color" / "arrow" / "door"
 */
export function move(p, s, d, { ignoreRule = false } = {}) {
  const t = neighbor(p, s.x, s.y, d);
  if (!t) return { ok: false, reason: "edge" };
  if (p.walls.has(wallKey(s.x, s.y, d))) return { ok: false, reason: "wall" };
  const c = cellAt(p, t.x, t.y);
  if (c && c.rock) return { ok: false, reason: "rock" };
  const next = { ...s, x: t.x, y: t.y };
  if (ignoreRule) return { ok: true, state: next };
  if (p.rule === "arrow") {
    const here = cellAt(p, s.x, s.y);
    if (here && here.arrow !== undefined && here.arrow !== d) return { ok: false, reason: "arrow" };
  }
  if (same(t, p.goal)) {
    // かずの めいろは さいごの かずまで いってから ごーる
    if (p.rule === "num" && s.n !== p.last) return { ok: false, reason: "num" };
    return { ok: true, state: next };
  }
  if (p.rule === "num") {
    if (!c || c.num !== s.n + 1) return { ok: false, reason: "num" };
    next.n = s.n + 1;
  }
  if (p.rule === "color") {
    const want = (s.n + 1) % p.cycle;
    if (!c || c.color !== want) return { ok: false, reason: "color" };
    next.n = want;
  }
  if (p.rule === "key" && c) {
    if (c.door !== undefined && !(s.keys & (1 << c.door))) return { ok: false, reason: "door" };
    if (c.key !== undefined) next.keys = s.keys | (1 << c.key);
  }
  return { ok: true, state: next };
}

const stateKey = (s) => `${s.x},${s.y},${s.n},${s.keys}`;

/**
 * いちばん みじかい みち（とおる ますの ならび。はじめの ますは ふくまない）。とけなければ null。
 * ignoreRule：きまりを むしして（かべ・いわ だけ みて）とく
 */
export function solve(p, from = startState(p), opts = {}) {
  const seen = new Map([[stateKey(from), null]]);
  let frontier = [from];
  while (frontier.length) {
    const next = [];
    for (const s of frontier) {
      if (atGoal(p, s)) {
        const path = [];
        let k = stateKey(s);
        while (seen.get(k)) { const [prev, st] = seen.get(k); path.unshift({ x: st.x, y: st.y }); k = prev; }
        return path;
      }
      for (let d = 0; d < 4; d++) {
        const r = move(p, s, d, opts);
        if (!r.ok) continue;
        const k = stateKey(r.state);
        if (seen.has(k)) continue;
        seen.set(k, [stateKey(s), r.state]);
        next.push(r.state);
      }
    }
    frontier = next;
  }
  return null;
}

/** いまの じょうたいから すすめる ます（きまりを まもって） */
export function legalMoves(p, s) {
  const out = [];
  for (let d = 0; d < 4; d++) { const r = move(p, s, d); if (r.ok) out.push({ x: r.state.x, y: r.state.y }); }
  return out;
}

// ---------------- もんだいを つくる ----------------

const emptyCells = (n) => Array.from({ length: n }, () => Array(n).fill(null));
const allWalls = (n) => {
  const w = new Set();
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let d = 0; d < 4; d++) if (neighbor({ size: n }, x, y, d)) w.add(wallKey(x, y, d));
  return w;
};
const openWall = (w, x, y, d) => { w.delete(wallKey(x, y, d)); w.delete(wallKey(x + DX[d], y + DY[d], (d + 2) % 4)); };

/** かべの めいろ（どこからでも どこへでも みちが 1つだけ）。extra こ かべを あけて わかれみちを ふやす */
function carveMaze(n, extra = 0) {
  const walls = allWalls(n);
  const seen = new Set(["0,0"]);
  const stack = [{ x: 0, y: 0 }];
  while (stack.length) {
    const c = stack[stack.length - 1];
    const ds = shuffle([0, 1, 2, 3]).filter((d) => { const t = neighbor({ size: n }, c.x, c.y, d); return t && !seen.has(`${t.x},${t.y}`); });
    if (!ds.length) { stack.pop(); continue; }
    const d = ds[0];
    openWall(walls, c.x, c.y, d);
    const t = { x: c.x + DX[d], y: c.y + DY[d] };
    seen.add(`${t.x},${t.y}`);
    stack.push(t);
  }
  const closed = [...walls].map((k) => k.split(",").map(Number)).filter(([, , d]) => d === 1 || d === 2);
  shuffle(closed).slice(0, extra).forEach(([x, y, d]) => openWall(walls, x, y, d));
  return walls;
}

const corners = (n) => [{ x: 0, y: 0 }, { x: n - 1, y: 0 }, { x: 0, y: n - 1 }, { x: n - 1, y: n - 1 }];
/** はんたいがわの かど 2つ（すたーと・ごーる） */
function oppositeCorners(n) {
  const c = corners(n), i = rnd(0, 3);
  return [c[i], c[3 - i]];
}

/** ばんの なかを 1かいずつ とおる でたらめな みち（ながさ len の ます） */
function randomPath(n, len, start) {
  for (let tries = 0; tries < 300; tries++) {
    const path = [start || { x: rnd(0, n - 1), y: rnd(0, n - 1) }];
    const used = new Set([`${path[0].x},${path[0].y}`]);
    while (path.length < len) {
      const c = path[path.length - 1];
      const opts = [0, 1, 2, 3].map((d) => neighbor({ size: n }, c.x, c.y, d)).filter((t) => t && !used.has(`${t.x},${t.y}`));
      if (!opts.length) break;
      const t = opts[rnd(0, opts.length - 1)];
      path.push(t); used.add(`${t.x},${t.y}`);
    }
    if (path.length === len) return path;
  }
  return null;
}

const base = (size, rule) => ({ size, rule, walls: new Set(), cells: emptyCells(size) });

/** かべだけの めいろ */
function makePlain({ size, len }) {
  for (let t = 0; t < 500; t++) {
    const [start, goal] = oppositeCorners(size);
    const p = { ...base(size, "plain"), walls: carveMaze(size), start, goal };
    const sol = solve(p);
    if (sol && sol.length >= len[0] && sol.length <= len[1]) return { ...p, solution: sol };
  }
  throw new Error("plain");
}

/** 1 → 2 → 3 … の じゅんに すすむ */
function makeNum({ size, len }) {
  for (let t = 0; t < 500; t++) {
    const last = rnd(len[0], len[1]);
    const path = randomPath(size, last + 1);
    if (!path) continue;
    const p = { ...base(size, "num"), start: path[0], goal: path[last], last };
    path.slice(0, last).forEach((c, i) => (p.cells[c.y][c.x] = { num: i + 1 }));
    // みちの そとの ます：となりの みちの ますの「つぎの かず」には しない（ちがう みちが できない ように）
    // まよわせる ため、となりの かずに ちかい かず（+2・-1 など）を よく つかう
    let bad = false;
    for (let y = 0; y < size && !bad; y++) for (let x = 0; x < size; x++) {
      if (p.cells[y][x] || same({ x, y }, p.goal)) continue;
      const near = [0, 1, 2, 3].map((d) => neighbor(p, x, y, d)).filter(Boolean).map((c) => cellAt(p, c.x, c.y)).filter((c) => c && c.num).map((c) => c.num);
      const ng = new Set(near.map((k) => k + 1));
      const tempt = near.flatMap((k) => [k + 2, k - 1, k]).filter((v) => v >= 1 && v <= last && !ng.has(v));
      const any = Array.from({ length: last }, (_, i) => i + 1).filter((v) => !ng.has(v));
      const pool = tempt.length && Math.random() < 0.7 ? tempt : any;
      if (!pool.length) { bad = true; break; }
      p.cells[y][x] = { num: pool[rnd(0, pool.length - 1)] };
    }
    if (bad) continue;
    const sol = solve(p);
    const plain = solve(p, startState(p), { ignoreRule: true });
    if (!sol || sol.length !== last) continue;
    if (plain.length >= sol.length) continue; // かずを むしすると ちかみちが ある もんだいだけ
    return { ...p, solution: sol };
  }
  throw new Error("num");
}

/** いろの じゅんばん（cycle しょく）の とおりに すすむ */
function makeColor({ size, cycle, len }) {
  for (let t = 0; t < 3000; t++) {
    // さきに ただしい みちを つくって いろを ぬり、のこりの ますは でたらめに ぬる
    // （でたらめに ぬるだけ だと、2しょくでは いちまつもようの ような ますしか とおれず、とおまわりが できない）
    const route = randomPath(size, rnd(len[0], len[1]) + 1, corners(size)[rnd(0, 3)]);
    if (!route) continue;
    const start = route[0], goal = route[route.length - 1];
    const p = { ...base(size, "color"), start, goal, cycle };
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!same({ x, y }, goal)) p.cells[y][x] = { color: rnd(0, cycle - 1) };
    route.slice(0, -1).forEach((c, i) => (p.cells[c.y][c.x] = { color: i % cycle }));
    const sol = solve(p);
    if (!sol || sol.length < len[0] || sol.length > len[1]) continue;
    const plain = solve(p, startState(p), { ignoreRule: true });
    if (plain.length + 2 > sol.length) continue; // きまりの せいで とおまわりに なる もんだいだけ
    // すたーとの となりに、きまりに あわない ますが ある（さいしょから かんがえる）
    if (legalMoves(p, startState(p)).length > 1) continue;
    return { ...p, solution: sol };
  }
  throw new Error("color");
}

/** やじるしの ますでは やじるしの むきにしか すすめない */
function makeArrow({ size, rocks, arrows, len }) {
  for (let t = 0; t < 3000; t++) {
    const [start, goal] = oppositeCorners(size);
    const p = { ...base(size, "arrow"), start, goal };
    const free = [];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!same({ x, y }, start) && !same({ x, y }, goal)) free.push({ x, y });
    shuffle(free);
    const nRock = rnd(rocks[0], rocks[1]);
    free.slice(0, nRock).forEach((c) => (p.cells[c.y][c.x] = { rock: true }));
    const rest = free.slice(nRock);
    const nArrow = rnd(arrows[0], arrows[1]);
    for (const c of rest.slice(0, nArrow)) {
      // ばんの そと・いわ には むけない
      const ds = [0, 1, 2, 3].filter((d) => { const q = neighbor(p, c.x, c.y, d); return q && !(cellAt(p, q.x, q.y) || {}).rock; });
      if (ds.length) p.cells[c.y][c.x] = { arrow: ds[rnd(0, ds.length - 1)] };
    }
    const sol = solve(p);
    if (!sol || sol.length < len[0] || sol.length > len[1]) continue;
    const plain = solve(p, startState(p), { ignoreRule: true });
    if (plain.length + 2 > sol.length) continue; // やじるしの せいで とおまわりに なる もんだいだけ
    // みちの とちゅうで やじるしの ますを 1つは つかう
    if (!sol.slice(0, -1).some((c) => cellAt(p, c.x, c.y)?.arrow !== undefined)) continue;
    return { ...p, solution: sol };
  }
  throw new Error("arrow");
}

/** かぎを とってから ドアを とおる（doors こ） */
function makeKey({ size, doors, len }) {
  for (let t = 0; t < 3000; t++) {
    const [start, goal] = oppositeCorners(size);
    const p = { ...base(size, "key"), walls: carveMaze(size), start, goal };
    const route = solve(p); // かべの めいろは みちが 1つ
    if (!route || route.length < 5) continue;
    // ドア：みちの とちゅう（ごーるの てまえ）に doors こ。まえの ドアほど すたーとに ちかい
    const idx = shuffle(route.slice(1, -1).map((_, i) => i + 1)).slice(0, doors).sort((a, b) => a - b);
    if (idx.length < doors || idx.some((v, i) => i && v - idx[i - 1] < 2)) continue;
    const onRoute = new Set([`${start.x},${start.y}`, ...route.map((c) => `${c.x},${c.y}`)]);
    let ok = true;
    for (let k = 0; k < doors && ok; k++) {
      const door = route[idx[k]];
      p.cells[door.y][door.x] = { door: k };
      // かぎ：みちの そとで、この ドアを とおらずに いける ます（まえの ドアの うしろでも よい）
      const reach = reachable(p, start, door);
      const cand = reach.filter((c) => !onRoute.has(`${c.x},${c.y}`) && !cellAt(p, c.x, c.y));
      if (!cand.length) { ok = false; break; }
      const c = cand[rnd(0, cand.length - 1)];
      p.cells[c.y][c.x] = { key: k };
    }
    if (!ok) continue;
    const sol = solve(p);
    if (!sol || sol.length < len[0] || sol.length > len[1]) continue;
    if (route.length + 2 > sol.length) continue; // かぎを とりに いく よりみちが ある
    return { ...p, solution: sol };
  }
  throw new Error("key");
}

/** block の ますを とおらずに from から いける ます（かべだけ みる） */
function reachable(p, from, block) {
  const seen = new Set([`${from.x},${from.y}`]);
  const out = [from];
  for (let i = 0; i < out.length; i++) {
    const c = out[i];
    for (let d = 0; d < 4; d++) {
      const t = neighbor(p, c.x, c.y, d);
      if (!t || p.walls.has(wallKey(c.x, c.y, d)) || same(t, block)) continue;
      const k = `${t.x},${t.y}`;
      if (seen.has(k)) continue;
      seen.add(k); out.push(t);
    }
  }
  return out;
}

const MAKERS = { plain: makePlain, num: makeNum, color: makeColor, arrow: makeArrow, key: makeKey };
export function makePuzzle(cfg) { return MAKERS[cfg.rule](cfg); }

/** かべの いちらん（えがく ため。おなじ かべは 1かいだけ） */
export function wallList(p) {
  const out = [];
  for (const k of p.walls) {
    const [x, y, d] = k.split(",").map(Number);
    if (d === 1 || d === 2) out.push({ x, y, d });
  }
  return out;
}
