// きまりを みつけよう：もんだいを つくる ろじっく（がめんと わけて、node で ためせる）
//
// トークン（ならべる もの）＝ { shape, color, size, count }
//   shape: circle / triangle / square / star / heart
//   color: red / blue / yellow / green / purple
//   size : 0〜3（ちいさい → おおきい。ふつうは 2）
//   count: その ますに いくつ ならぶか（ふつうは 1）

export const SHAPES = [
  { id: "circle", name: "まる" },
  { id: "triangle", name: "さんかく" },
  { id: "square", name: "しかく" },
  { id: "star", name: "ほし" },
  { id: "heart", name: "ハート" },
];
export const COLORS = [
  { id: "red", name: "あか", adj: "あかい", hex: "#ef4444" },
  { id: "blue", name: "あお", adj: "あおい", hex: "#3b82f6" },
  { id: "yellow", name: "きいろ", adj: "きいろい", hex: "#facc15" },
  { id: "green", name: "みどり", adj: "みどりの", hex: "#22c55e" },
  { id: "purple", name: "むらさき", adj: "むらさきの", hex: "#a855f7" },
];
export const SIZE_NAMES = ["ちいさい", "ちょっと ちいさい", "ふつうの", "おおきい"];

const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[rnd(0, arr.length - 1)];
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (arr, n) => shuffle(arr).slice(0, n);

export const tok = (o = {}) => ({ shape: "circle", color: "red", size: 2, count: 1, ...o });
export const sameTok = (a, b) => a.shape === b.shape && a.color === b.color && a.size === b.size && a.count === b.count;
export const tokKey = (t) => `${t.shape}/${t.color}/${t.size}/${t.count}`;

/** よみあげ よう の なまえ（例：「あかい まる」） */
export function tokName(t, dim) {
  const c = COLORS.find((x) => x.id === t.color), s = SHAPES.find((x) => x.id === t.shape);
  if (dim === "color") return c.name;
  if (dim === "shape") return s.name;
  if (dim === "size") return `${SIZE_NAMES[t.size]} ${s.name}`;
  if (dim === "count") return `${s.name} ${t.count}こ`;
  return `${c.adj} ${s.name}`;
}

// ---------- くりかえしの きまり ----------
export const UNITS = { AB: [0, 1], AAB: [0, 0, 1], ABB: [0, 1, 1], ABC: [0, 1, 2], AABB: [0, 0, 1, 1] };

/** dim（color か shape）で ちがう トークンを n こ */
function values(dim, n, base) {
  if (dim === "color") return sample(COLORS, n).map((c) => tok({ ...base, color: c.id }));
  return sample(SHAPES, n).map((s) => tok({ ...base, shape: s.id }));
}

/** つぎは なに？（くりかえし） */
export function nextQuestion({ dim, units }) {
  const unitName = pick(units);
  const unit = UNITS[unitName];
  const kinds = Math.max(...unit) + 1;
  const base = dim === "color" ? { shape: "circle" } : { color: pick(COLORS).id };
  const vals = values(dim, kinds + 1, base); // さいごの 1つは まちがい よう
  const len = unit.length * 2 + rnd(0, unit.length - 1);
  const seq = Array.from({ length: len }, (_, i) => vals[unit[i % unit.length]]);
  const answer = vals[unit[len % unit.length]];
  const choices = uniqueToks([answer, ...vals.slice(0, kinds), vals[kinds]]).slice(0, 3);
  return { kind: "next", dim, unitName, unitLen: unit.length, seq, answer, choices: shuffle(choices) };
}

/** ぬけているのは どれ？ */
export function missingQuestion({ units }) {
  const dim = pick(["color", "shape"]);
  const unitName = pick(units);
  const unit = UNITS[unitName];
  const kinds = Math.max(...unit) + 1;
  const base = dim === "color" ? { shape: pick(SHAPES).id } : { color: pick(COLORS).id };
  const vals = values(dim, kinds + 1, base);
  const len = Math.max(6, unit.length * 3);
  const seq = Array.from({ length: len }, (_, i) => vals[unit[i % unit.length]]);
  const hole = rnd(unit.length, len - 2); // さいしょの ひとまわりは ぜんぶ みせる
  const answer = seq[hole];
  const choices = uniqueToks([answer, ...vals]).slice(0, 3);
  return { kind: "missing", dim, unitName, unitLen: unit.length, seq, hole, answer, choices: shuffle(choices) };
}

/** ふえていく きまり（おおきさ・かず） */
export function growQuestion() {
  const color = pick(COLORS).id, shape = pick(SHAPES).id;
  if (Math.random() < 0.5) {
    const up = Math.random() < 0.7;
    const sizes = up ? [0, 1, 2, 3] : [3, 2, 1, 0];
    const seq = sizes.slice(0, 3).map((size) => tok({ shape, color, size }));
    const answer = tok({ shape, color, size: sizes[3] });
    const choices = [answer, tok({ shape, color, size: sizes[0] }), tok({ shape, color, size: sizes[2] })];
    return { kind: "grow", dim: "size", seq, answer, choices: shuffle(choices) };
  }
  const start = rnd(1, 2);
  const seq = [0, 1, 2].map((i) => tok({ shape, color, size: 1, count: start + i }));
  const n = start + 3;
  const answer = tok({ shape, color, size: 1, count: n });
  const choices = [answer, tok({ shape, color, size: 1, count: n - 1 }), tok({ shape, color, size: 1, count: n + 1 })];
  return { kind: "grow", dim: "count", seq, answer, choices: shuffle(choices) };
}

/**
 * なかまはずれ：4つの うち 1つだけ、ある とくちょう（いろ・かたち・おおきさ）が ちがう。
 * ほかの とくちょうは「ぜんぶ おなじ」か「2つずつ・ぜんぶ ちがう」に して、べつの こたえが できないように する。
 */
export function oddQuestion() {
  const key = pick(["color", "shape", "size"]);
  const items = Array.from({ length: 4 }, () => tok());
  const odd = rnd(0, 3);
  // きまりの とくちょう：3つ おなじ、1つ ちがう
  const pool = key === "color" ? COLORS.map((c) => c.id) : key === "shape" ? SHAPES.map((s) => s.id) : [1, 3];
  const [same, diff] = sample(pool, 2);
  items.forEach((t, i) => { t[key] = i === odd ? diff : same; });
  // ほかの とくちょう
  for (const dim of ["color", "shape", "size"]) {
    if (dim === key) continue;
    const vals = dim === "color" ? COLORS.map((c) => c.id) : dim === "shape" ? SHAPES.map((s) => s.id) : [1, 3];
    const mode = dim === "size" ? pick(["same", "pairs"]) : pick(["same", "all"]);
    if (mode === "same") { const v = pick(vals); items.forEach((t) => (t[dim] = v)); }
    else if (mode === "all") { const vs = sample(vals, 4); items.forEach((t, i) => (t[dim] = vs[i])); }
    else { const vs = shuffle([vals[0], vals[0], vals[1], vals[1]]); items.forEach((t, i) => (t[dim] = vs[i])); }
  }
  return { kind: "odd", key, same, items, answer: odd };
}

/** どの とくちょうで「1つだけ ちがう」が できているか（てすと よう：こたえが 1つか しらべる） */
export function oddCandidates(items) {
  const out = new Set();
  for (const dim of ["color", "shape", "size"]) {
    const counts = {};
    items.forEach((t) => (counts[t[dim]] = (counts[t[dim]] || 0) + 1));
    const vals = Object.entries(counts);
    if (vals.length === 2 && vals.some(([, n]) => n === 1)) {
      const lone = vals.find(([, n]) => n === 1)[0];
      out.add(items.findIndex((t) => String(t[dim]) === lone));
    }
  }
  return [...out];
}

/**
 * おなじ へんか（るいすい）：A → A′ の へんかを B に あてはめる。
 * へんか：おおきく なる / いろが かわる / ふえる
 */
const TRANSFORMS = {
  grow: { apply: (t) => tok({ ...t, size: 3 }), from: (t) => tok({ ...t, size: 1 }) },
  recolor: { apply: (t, p) => tok({ ...t, color: p.to }), from: (t, p) => tok({ ...t, color: p.from }) },
  double: { apply: (t) => tok({ ...t, count: 2, size: 1 }), from: (t) => tok({ ...t, count: 1, size: 1 }) },
};
export function analogyQuestion() {
  const type = pick(Object.keys(TRANSFORMS));
  const T = TRANSFORMS[type];
  const [c1, c2] = sample(COLORS, 2).map((c) => c.id);
  const p = { from: c1, to: c2 };
  const [sa, sb] = sample(SHAPES, 2).map((s) => s.id);
  const colorA = type === "recolor" ? c1 : pick(COLORS).id;
  const colorB = type === "recolor" ? c1 : pick(COLORS).id;
  const A = T.from(tok({ shape: sa, color: colorA }), p);
  const A2 = T.apply(A, p);
  const B = T.from(tok({ shape: sb, color: colorB }), p);
  const answer = T.apply(B, p);
  // まちがい：そのまま／べつの へんか
  const others = Object.keys(TRANSFORMS).filter((k) => k !== type).map((k) => TRANSFORMS[k].apply(B, { to: pick(COLORS.filter((c) => c.id !== B.color && c.id !== c2)).id }));
  const choices = uniqueToks([answer, B, ...shuffle(others)]).slice(0, 3);
  return { kind: "analogy", type, A, A2, B, answer, choices: shuffle(choices) };
}

/** ちがう もので おなじ きまり（ちゅうしょうか）：いろの ならびと おなじ きまりの かたちの ならびを えらぶ */
export function abstractQuestion() {
  const names = sample(["AB", "AAB", "ABB", "ABC"], 3);
  const row = (unitName, dim, base) => {
    const unit = UNITS[unitName];
    const vals = values(dim, Math.max(...unit) + 1, base);
    return Array.from({ length: 6 }, (_, i) => vals[unit[i % unit.length]]);
  };
  const sample0 = row(names[0], "color", { shape: "circle" });
  const color = pick(COLORS).id;
  const rows = names.map((n) => ({ unitName: n, seq: row(n, "shape", { color }) }));
  return { kind: "abstract", unitName: names[0], sample: sample0, rows: shuffle(rows) };
}

/** いちばん みじかい くりかえし（2〜）。くりかえしが 2かい いじょう なければ null */
export function findRepeat(seq) {
  for (let p = 2; p * 2 <= seq.length; p++) {
    if (seq.every((t, i) => i < p || sameTok(t, seq[i - p]))) {
      const unit = seq.slice(0, p);
      if (unit.every((t) => sameTok(t, unit[0]))) continue; // ぜんぶ おなじ は のぞく
      // A・B・C に なおした なまえ（例：AAB）
      const seen = [];
      const name = unit.map((t) => { let k = seen.findIndex((s) => sameTok(s, t)); if (k < 0) { seen.push(t); k = seen.length - 1; } return "ABCDEF"[k]; }).join("");
      return { p, name };
    }
  }
  return null;
}

function uniqueToks(list) {
  const out = [];
  for (const t of list) if (!out.some((o) => sameTok(o, t))) out.push(t);
  return out;
}
