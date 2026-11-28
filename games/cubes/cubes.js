import { runGame } from "../../js/core/game.js";
import { randInt, numberChoices, pick, shuffle } from "../../js/core/util.js";
import { createScene } from "./scene.js";

const COLORS = ["#ff8a80", "#ffd54f", "#81d4fa", "#a5d6a7", "#ce93d8", "#ffab91", "#90caf9"];

/** たかさの ひょう h[x][y] → きゅーぶの りすと（したから じゅんに つむ） */
function toCubes(h) {
  const cubes = [];
  h.forEach((col, x) => col.forEach((n, y) => { for (let z = 0; z < n; z++) cubes.push({ x, y, z, color: pick(COLORS) }); }));
  return cubes;
}

/** つながった かたちを らんだむに つくる（うかんでいる きゅーぶは ない） */
function randomHeights({ w, d, maxH, count, sideRate = 0.55 }) {
  const h = Array.from({ length: w }, () => Array(d).fill(0));
  h[randInt(0, w - 1)][randInt(0, d - 1)] = 1;
  for (let placed = 1; placed < count; placed++) {
    const up = [], side = [];
    for (let x = 0; x < w; x++) for (let y = 0; y < d; y++) {
      if (h[x][y] > 0 && h[x][y] < maxH) up.push([x, y]);
      if (h[x][y] === 0 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => h[x + a]?.[y + b] > 0)) side.push([x, y]);
    }
    const pool = side.length && (Math.random() < sideRate || !up.length) ? side : up;
    if (!pool.length) break;
    const [x, y] = pick(pool);
    h[x][y]++;
  }
  return h;
}

const tallest = (h) => Math.max(...h.flat());

function stack(opts, needTall) {
  for (let i = 0; i < 50; i++) {
    const h = randomHeights({ ...opts, count: randInt(opts.min, opts.max) });
    if (tallest(h) >= needTall) return toCubes(h);
  }
  return toCubes(randomHeights({ ...opts, count: opts.max }));
}

/** まんなかの したに、どこからも みえない きゅーぶが ある かたち（じゅうじ がた ＋ α） */
function hiddenShape() {
  const h = [[0, 1, 0], [1, 2, 1], [0, 1, 0]];
  const extra = randInt(0, 2);
  for (let k = 0; k < extra; k++) {
    if (Math.random() < 0.5) { const [x, y] = pick([[0, 1], [1, 0], [2, 1], [1, 2]]); if (h[x][y] < 2) h[x][y]++; }
    else { const [x, y] = pick([[0, 0], [2, 0], [0, 2], [2, 2]]); if (!h[x][y]) h[x][y] = 1; }
  }
  if (Math.random() < 0.4) h[1][1] = 3;
  return toCubes(h);
}

/** どの むきから みても みえない きゅーぶ（よこ 4ほうと うえが ぜんぶ ふさがっている）の かず */
function enclosedCount(h) {
  let n = 0;
  for (let x = 0; x < h.length; x++) for (let y = 0; y < h[0].length; y++) {
    for (let z = 0; z < h[x][y] - 1; z++) {
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => (h[x + a]?.[y + b] ?? 0) > z)) n++;
    }
  }
  return n;
}

/** 4×4 の ひろさ・4だんまで・10〜15こ。かくれた きゅーぶが かならず ある */
function bigMountain() {
  for (let i = 0; i < 400; i++) {
    const h = randomHeights({ w: 4, d: 4, maxH: 4, count: randInt(10, 15), sideRate: 0.45 });
    if (enclosedCount(h) >= 1 && tallest(h) >= 3) return toCubes(h);
  }
  // まんいち つくれなかったら：じゅうじ がたを もとに
  return toCubes([[0, 1, 1, 0], [1, 3, 2, 1], [1, 2, 1, 0], [0, 1, 0, 0]]);
}

function question(cubes, hint) {
  let scene = null;
  const n = cubes.length;
  const startAngle = ((randInt(15, 70) + 90 * randInt(0, 3)) * Math.PI) / 180;
  return {
    speech: "きゅーぶは いくつ あるかな？",
    prompt: `キューブは いくつ あるかな？<span class="hint">${hint}</span>`,
    render(stage) {
      scene = createScene(stage, cubes, { startAngle });
      return () => scene.destroy();
    },
    reveal: () => scene.reveal(),
    choices: numberChoices(n, 3, 1, 20).map((v) => ({ value: v, label: v })),
    answer: n,
  };
}

const make = (gen, hint) => (count) => {
  const qs = [];
  while (qs.length < count) {
    const q = question(gen(), hint);
    if (qs.length && qs[qs.length - 1].answer === q.answer) continue;
    qs.push(q);
  }
  return qs;
};

const TURN = "指{ゆび}で 横{よこ}に 動{うご}かすと 回{まわ}るよ";

runGame("cubes", {
  "1": { questionCount: 5, makeQuestions: make(() => stack({ w: 2, d: 2, maxH: 2, min: 2, max: 4 }, 1), TURN) },
  "2": { questionCount: 5, makeQuestions: make(() => stack({ w: 3, d: 2, maxH: 2, min: 4, max: 6 }, 2), "後{うし}ろや 下{した}にも あるかな？") },
  "3": { questionCount: 5, makeQuestions: make(hiddenShape, "見{み}えない ところにも かくれているよ") },
  "4": { questionCount: 5, makeQuestions: make(() => stack({ w: 3, d: 3, maxH: 3, min: 7, max: 10 }, 3), TURN) },
  "5": { questionCount: 5, makeQuestions: make(bigMountain, "かくれた キューブが いっぱい！ 回{まわ}して 見{み}てね") },
});
