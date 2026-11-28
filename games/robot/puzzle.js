// ろぼっとの もんだいを つくる・とく（がめんとは べつ。てすとしやすい ように）
//
// むき: 0=うえ 1=みぎ 2=した 3=ひだり
// めいれい: F=まえ B=うしろ R=みぎを むく L=ひだりを むく P=ひろう
export const DX = [0, 1, 0, -1];
export const DY = [-1, 0, 1, 0];

const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const wallKey = (x, y, d) => `${x},${y},${d}`;

/** (x,y) から むき d へ すすめるか（そとや かべは だめ） */
export function canMove(p, x, y, d) {
  const nx = x + DX[d], ny = y + DY[d];
  if (nx < 0 || ny < 0 || nx >= p.size || ny >= p.size) return false;
  return !p.walls.has(wallKey(x, y, d));
}

/**
 * めいれいを 1つ じっこう する。
 * かえりち：{ ok, state, reason? }（reason: "wall" ぶつかった / "nothing" ひろう ものが ない）
 */
export function step(p, s, cmd) {
  const { x, y, dir, got } = s;
  if (cmd === "R") return { ok: true, state: { ...s, dir: (dir + 1) % 4 } };
  if (cmd === "L") return { ok: true, state: { ...s, dir: (dir + 3) % 4 } };
  if (cmd === "F" || cmd === "B") {
    const d = cmd === "F" ? dir : (dir + 2) % 4;
    if (!canMove(p, x, y, d)) return { ok: false, state: s, reason: "wall" };
    return { ok: true, state: { ...s, x: x + DX[d], y: y + DY[d] } };
  }
  if (cmd === "P") {
    const i = p.items.findIndex((it) => it.x === x && it.y === y);
    if (i < 0 || got & (1 << i)) return { ok: false, state: s, reason: "nothing" };
    return { ok: true, state: { ...s, got: got | (1 << i) } };
  }
  throw new Error("unknown command " + cmd);
}

export const startState = (p) => ({ x: p.start.x, y: p.start.y, dir: p.start.dir, got: 0 });
export const isGoal = (p, s) => s.x === p.goal.x && s.y === p.goal.y && s.got === (1 << p.items.length) - 1;

/** いちばん みじかい めいれいの ならび（とけなければ null） */
export function solve(p, cmds) {
  const start = startState(p);
  const key = (s) => `${s.x},${s.y},${s.dir},${s.got}`;
  const seen = new Map([[key(start), null]]);
  let frontier = [start];
  while (frontier.length) {
    const next = [];
    for (const s of frontier) {
      if (isGoal(p, s)) {
        const path = [];
        let k = key(s);
        while (seen.get(k)) { const [prev, c] = seen.get(k); path.unshift(c); k = prev; }
        return path;
      }
      for (const c of cmds) {
        const r = step(p, s, c);
        if (!r.ok) continue;
        const k = key(r.state);
        if (seen.has(k)) continue;
        seen.set(k, [key(s), c]);
        next.push(r.state);
      }
    }
    frontier = next;
  }
  return null;
}

/**
 * もんだいを つくる。
 * cfg: { size, walls: [min,max], items, len: [min,max], cmds, startUp?, wallsMatter? }
 */
export function makePuzzle(cfg) {
  for (let tries = 0; tries < 2000; tries++) {
    const size = cfg.size;
    const cell = () => ({ x: rnd(0, size - 1), y: rnd(0, size - 1) });
    const start = { ...cell(), dir: cfg.startUp ? 0 : rnd(0, 3) };
    const goal = cell();
    if (goal.x === start.x && goal.y === start.y) continue;
    // ひろう もの（すたーと・ごーる・ほかの ものと かさならない）
    const items = [];
    while (items.length < (cfg.items || 0)) {
      const c = cell();
      if ((c.x === start.x && c.y === start.y) || (c.x === goal.x && c.y === goal.y) || items.some((i) => i.x === c.x && i.y === c.y)) continue;
      items.push(c);
    }
    // かべ
    const walls = new Set();
    const nWalls = cfg.walls ? rnd(cfg.walls[0], cfg.walls[1]) : 0;
    let guard = 0;
    while (walls.size / 2 < nWalls && guard++ < 100) {
      const x = rnd(0, size - 1), y = rnd(0, size - 1), d = rnd(0, 3);
      const nx = x + DX[d], ny = y + DY[d];
      if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
      walls.add(wallKey(x, y, d));
      walls.add(wallKey(nx, ny, (d + 2) % 4));
    }
    const p = { size, start, goal, items, walls };
    const sol = solve(p, cfg.cmds);
    if (!sol || sol.length < cfg.len[0] || sol.length > cfg.len[1]) continue;
    if (cfg.wallsMatter) {
      const open = solve({ ...p, walls: new Set() }, cfg.cmds);
      if (open.length >= sol.length) continue; // かべが あると とおまわりに なる もんだいだけ
    }
    return { ...p, solution: sol };
  }
  throw new Error("could not make a puzzle");
}

/** かべの いちらん（えがく ため。おなじ かべは 1かいだけ） */
export function wallList(p) {
  const out = [];
  for (const k of p.walls) {
    const [x, y, d] = k.split(",").map(Number);
    if (d === 1 || d === 2) out.push({ x, y, d }); // みぎ と した だけ（はんたいがわは おなじ かべ）
  }
  return out;
}
