import { runGame } from "../../js/core/game.js";
import { sound } from "../../js/core/sound.js";
import { speak } from "../../js/core/speech.js";
import { randInt, numberChoices, pick, shuffle } from "../../js/core/util.js";
import { createScene } from "./scene.js";
import { el, later } from "../../js/core/util.js";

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

// ---------- かたちの どうぐ（[x, y, z] の りすと） ----------
const norm = (cs) => {
  const mx = Math.min(...cs.map((c) => c[0])), my = Math.min(...cs.map((c) => c[1]));
  return cs.map(([x, y, z]) => [x - mx, y - my, z]);
};
const keyOf = (cs) => norm(cs).map((c) => c.join(",")).sort().join("|");
const rot90 = (cs) => norm(cs.map(([x, y, z]) => [-y, x, z])); // うえから みて ひだりまわり 90°
const rotK = (cs, k) => { let r = cs; for (let i = 0; i < k; i++) r = rot90(r); return r; };
const mirror = (cs) => norm(cs.map(([x, y, z]) => [-x, y, z]));
/** まわすと おなじ かたちか */
const sameShape = (a, b) => [0, 1, 2, 3].some((k) => keyOf(rotK(a, k)) === keyOf(b));
const heightsToList = (h) => toCubes(h).map((c) => [c.x, c.y, c.z]);
const withColor = (cs, color) => cs.map(([x, y, z]) => ({ x, y, z, color }));
/** うかずに つながって いるか（どの きゅーぶも したが ある・ぜんぶ つながる） */
function valid(cs) {
  const set = new Set(cs.map((c) => c.join(",")));
  if (set.size !== cs.length) return false;
  if (cs.some(([x, y, z]) => z > 0 && !set.has(`${x},${y},${z - 1}`))) return false;
  const seen = new Set([cs[0].join(",")]), todo = [cs[0]];
  while (todo.length) {
    const [x, y, z] = todo.pop();
    for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
      const k = `${x + a},${y + b},${z + c}`;
      if (set.has(k) && !seen.has(k)) { seen.add(k); todo.push(k.split(",").map(Number)); }
    }
  }
  return seen.size === cs.length;
}
/** 1こだけ ちがう ばしょに うごかした かたち */
function moveOne(cs) {
  for (let t = 0; t < 200; t++) {
    const from = randInt(0, cs.length - 1);
    const rest = cs.filter((_, i) => i !== from);
    const [x, y] = pick(rest);
    const [dx, dy] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
    const nx = x + dx, ny = y + dy;
    const nz = rest.filter((c) => c[0] === nx && c[1] === ny).length; // その ばしょの いちばん うえに のせる
    const cand = norm([...rest, [nx, ny, nz]]);
    if (valid(cand)) return cand;
  }
  return null;
}

// ---------- まわすと どれ？（しんてき かいてん） ----------
// おてほんと おなじ かたちを、まわした もの・かがみに うつした もの・1こ ちがう もの から えらぶ。
// こたえる まえは まわせない（あたまの なかで まわす）。こたえたら せいかいが まわって おてほんと かさなる むきに なる。
function rotationQuestion({ min, max }) {
  for (let t = 0; t < 500; t++) {
    const shape = heightsToList(randomHeights({ w: 3, d: 3, maxH: 2, count: randInt(min, max), sideRate: 0.75 }));
    const m = mirror(shape);
    if (sameShape(shape, m)) continue; // かがみに うつしても おなじ かたちは だめ
    if ([1, 2, 3].some((k) => keyOf(rotK(shape, k)) === keyOf(shape))) continue; // まわすと おなじに みえる かたちは だめ
    const diff = moveOne(shape);
    if (!diff || sameShape(diff, shape) || sameShape(diff, m)) continue;
    const color = pick(COLORS);
    const k = randInt(1, 3);
    const opts = shuffle([
      { v: "same", cs: rotK(shape, k), k },
      { v: "mirror", cs: rotK(m, randInt(0, 3)) },
      { v: "diff", cs: rotK(diff, randInt(0, 3)) },
    ]);
    const angle = ((randInt(20, 35) + 90 * randInt(0, 3)) * Math.PI) / 180;
    let minis = [];
    return {
      speech: "お手本{てほん}と 同{おな}じ 形{かたち}は どれかな？ 回{まわ}して 考{かんが}えてね",
      prompt: `お手本{てほん}と 同{おな}じ 形{かたち}は どれ？<span class="hint">頭{あたま}の 中{なか}で 回{まわ}して みてね</span>`,
      choiceClass: "shapes",
      choices: opts.map((o, i) => ({ value: o.v, label: `<span class="mini-slot" data-i="${i}"></span>` })),
      answer: "same",
      revealText: { during: "回{まわ}して みるよ", ok: "正解{せいかい}！ 回{まわ}すと 同{おな}じ 形{かたち}だね", ng: "回{まわ}すと 同{おな}じに なるのは これだよ", wait: 3200 },
      render(stage) {
        const box = el("div", { class: "model-box" });
        stage.append(box);
        const model = createScene(box, withColor(shape, color), { startAngle: angle, interactive: false });
        box.firstChild.append(el("span", { class: "label-tag" }, "お手本{てほん}"));
        minis = [model];
        document.querySelectorAll(".choices .mini-slot").forEach((slot) => {
          const o = opts[Number(slot.dataset.i)];
          minis.push(Object.assign(createScene(slot, withColor(o.cs, color), { startAngle: angle, interactive: false, mini: true }), { o }));
        });
        return () => minis.forEach((m) => m.destroy());
      },
      reveal() {
        const right = minis.find((m) => m.o && m.o.v === "same");
        right.turnBy(-right.o.k * (Math.PI / 2));
        return new Promise((r) => setTimeout(r, 1400));
      },
    };
  }
  throw new Error("could not make a rotation question");
}

// ---------- 上から 見ると？（してん しゅとく） ----------
// つみあげた かたちを、まうえから みた え（ゆかに おちる かげ）を えらぶ。こたえたら かめらが まうえに うごく。
function footprint(cs) { return [...new Set(norm(cs).map(([x, y]) => `${x},${y}`))].sort().join("|"); }
function topSVG(fp, color) {
  const cells = fp.split("|").map((k) => k.split(",").map(Number));
  const w = Math.max(...cells.map((c) => c[0])) + 1, d = Math.max(...cells.map((c) => c[1])) + 1;
  const n = Math.max(w, d, 3), u = 100 / n, ox = (100 - w * u) / 2, oy = (100 - d * u) / 2;
  const sq = cells.map(([x, y]) => `<rect x="${ox + x * u + 2}" y="${oy + (d - 1 - y) * u + 2}" width="${u - 4}" height="${u - 4}" rx="4" fill="${color}" stroke="rgba(70,50,30,.6)" stroke-width="2.5"/>`).join("");
  return `<svg class="topview" viewBox="0 0 100 100" aria-hidden="true">${sq}</svg>`;
}
/** 2D の かたちが まわしたり うらがえしたり すると おなじか */
function shape2DSame(a, b) {
  const cs = a.split("|").map((k) => [...k.split(",").map(Number), 0]);
  const keyB = b;
  for (const base of [cs, mirror(cs)]) for (let k = 0; k < 4; k++) if (footprint(rotK(base, k)) === keyB) return true;
  return false;
}
/** 3×3 の なかの つながった n ます */
function randomFootprint(n) {
  const h = randomHeights({ w: 3, d: 3, maxH: 1, count: n, sideRate: 1 });
  const cs = heightsToList(h);
  return cs.length === n ? footprint(cs) : null;
}
function topViewQuestion({ min, max }) {
  for (let t = 0; t < 500; t++) {
    const h = randomHeights({ w: 3, d: 3, maxH: 3, count: randInt(min, max), sideRate: 0.6 });
    const shape = heightsToList(h);
    if (tallest(h) < 2) continue;
    const fp = footprint(shape);
    const cells = fp.split("|").length;
    if (cells < 3) continue;
    // まちがいの え：ますの かずは おなじで、まわしても うらがえしても ちがう かたち（むきの ちがいだけで まよわせない）
    const wrongs = [];
    for (let u = 0; u < 300 && wrongs.length < 2; u++) {
      const f = randomFootprint(cells);
      if (!f || shape2DSame(f, fp) || wrongs.some((w) => shape2DSame(w, f))) continue;
      wrongs.push(f);
    }
    if (wrongs.length < 2) continue;
    const color = pick(COLORS);
    const opts = shuffle([{ v: "top", fp }, { v: "w1", fp: wrongs[0] }, { v: "w2", fp: wrongs[1] }]);
    const angle = (randInt(15, 30) * Math.PI) / 180;
    let scene = null;
    return {
      speech: "真上{まうえ}から 見{み}ると、どんな 形{かたち}に 見{み}えるかな？",
      prompt: `真上{まうえ}から 見{み}ると どれ？<span class="hint">鳥{とり}に なって 上{うえ}から 見{み}た つもりで</span>`,
      choiceClass: "shapes",
      choices: opts.map((o) => ({ value: o.v, label: topSVG(o.fp, color) })),
      answer: "top",
      revealText: { during: "上{うえ}から 見{み}て みるよ", ok: "正解{せいかい}！ 上{うえ}から 見{み}ると この 形{かたち}", ng: "上{うえ}から 見{み}ると この 形{かたち}だよ", wait: 3400 },
      render(stage) {
        scene = createScene(stage, withColor(shape, color), { startAngle: angle, interactive: false, canTilt: true });
        stage.querySelector(".cube-wrap").append(el("span", { class: "label-tag" }, "斜{~なな}めから 見{み}た ところ"));
        return () => scene.destroy();
      },
      reveal() {
        scene.turnBy(-angle);
        scene.tiltTo(Math.PI / 2 - 0.001);
        const tag = document.querySelector(".label-tag");
        if (tag) tag.textContent = "真上{まうえ}から 見{み}た ところ";
        return new Promise((r) => setTimeout(r, 1600));
      },
    };
  }
  throw new Error("could not make a top view question");
}


// ---------- 同じ 形を つくろう（くうかんてき こうちく） ----------
// おてほん（たちたい）と おなじ かたちを、うえから みた マスを おして つむ。おすたびに そこに 1こ のる。
// 「へらす」を えらんで おすと 1こ へる。じぶんの かたちは おてほんの よこに たちたいで でる（むきも おてほんに そろう）。
// まわしたり ずらしたり した かたちも せいかい（おなじ かたち なら よい）。
const BUILD_MAX = 3;
function buildQuestion(i) {
  const size = i < 2 ? 2 : 3;
  const count = i < 2 ? randInt(2, 3) : i < 4 ? randInt(4, 5) : randInt(5, 6);
  const maxH = i < 4 ? 2 : 3;
  let h;
  for (let t = 0; t < 100; t++) {
    h = randomHeights({ w: size, d: size, maxH, count, sideRate: 0.5 });
    if (h.flat().reduce((a, b) => a + b, 0) === count && tallest(h) >= 2) break;
  }
  const target = heightsToList(h);
  const color = pick(COLORS);
  const mine = Array.from({ length: size }, () => Array(size).fill(0));
  const total = target.length;
  let model = null, me = null;
  return {
    key: keyOf(target),
    goal: JSON.stringify(h),
    // はじめの もんだい だけ、ボタンの つかいかたも よむ
    speech: i === 0 ? "お手本{てほん}と 同{おな}じ 形{かたち}を 作{つく}ろう。マスを 押{~お}すと キューブが 乗{~の}るよ。間違{~まちが}えたら、上{うえ}の 減{~へ}らす を 押{~お}してから マスを 押{~お}すと 取{~と}れるよ。できたら、できた を 押{~お}してね" : "お手本{てほん}と 同{おな}じ 形{かたち}を 作{つく}ろう",
    prompt: `お手本{てほん}と 同{おな}じ 形{かたち}を 作{つく}ろう<span class="hint">マスを 押{お}すと キューブが 1個{こ} 乗{~の}るよ</span>`,
    choices: [],
    answer: "ok",
    correctSpeech: "同{おな}じ 形{かたち}が できたね",
    wrongSpeech: () => "違{~ちが}う ところが あるよ。よく 比{~くら}べて みてね",
    onWrong(n) {
      if (n < 2) return;
      const t = document.querySelector(".build-hint");
      if (t) { t.hidden = false; later(() => { speak(t.textContent); t.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 1500); }
    },
    render(stage, ctx) {
      const pair = el("div", { class: "build-pair" });
      const left = el("div", { class: "build-view" }), right = el("div", { class: "build-view mine" });
      pair.append(left, right);
      stage.append(pair);
      const bounds = { w: size, d: size, h: 3 };
      const angle = (randInt(20, 35) * Math.PI) / 180;
      me = createScene(right, [], { startAngle: angle, interactive: false, bounds });
      model = createScene(left, withColor(target, color), { startAngle: angle, bounds, onAngle: (a) => me && me.setAngle(a) });
      left.querySelector(".cube-wrap").append(el("span", { class: "label-tag" }, "お手本{てほん}"));
      right.querySelector(".cube-wrap").append(el("span", { class: "label-tag" }, "作{つく}った 形{かたち}"));

      const grid = el("div", { class: "build-grid", style: `grid-template-columns:repeat(${size}, 1fr);width:min(100%, ${size === 2 ? 160 : 216}px)`, "data-goal": JSON.stringify(h) }); // data-goal は てすと よう
      let removing = false, finished = false;
      const cells = [];
      const refresh = () => {
        me.setCubes(withColor(heightsToList(mine), color));
        cells.forEach(({ b, x, y }) => {
          const n = mine[x][y];
          b.textContent = n || "";
          b.dataset.h = n;
        });
      };
      // うえから みた マス：たちたいの え と おなじ むき（x が みぎ、y が おく）
      for (let y = size - 1; y >= 0; y--) for (let x = 0; x < size; x++) {
        const b = el("button", { class: "bcell", "aria-label": "マス" });
        b.addEventListener("click", () => {
          if (finished) return; // せいかい したら もう かえない
          if (removing && !mine[x][y]) {
            // へらす ままで からの マスを おした → つむ に もどす（「へらす」の まま こまらない ように）
            setMode(false);
            speak("減{~へ}らす は 終{~お}わり。また 積{~つ}めるよ");
            return;
          }
          if (removing) { mine[x][y]--; }
          else { if (mine[x][y] >= BUILD_MAX) return; mine[x][y]++; }
          sound.tap();
          refresh();
        });
        grid.append(b);
        cells.push({ b, x, y });
      }
      // 上{うえ}に「ふやす」「へらす」の きりかえ。えらんで いる ほうに いろが つき、マスの ふちの いろも かわる
      const mode = el("div", { class: "build-mode", role: "group" });
      const plus = el("button", { class: "mbtn plus on" }, "＋ 増{~ふ}やす");
      const minus = el("button", { class: "mbtn minus" }, "− 減{~へ}らす");
      mode.append(plus, minus);
      const setMode = (rm) => {
        removing = rm;
        plus.classList.toggle("on", !rm); minus.classList.toggle("on", rm);
        plus.setAttribute("aria-pressed", String(!rm)); minus.setAttribute("aria-pressed", String(rm));
        grid.classList.toggle("removing", rm);
        sound.tap();
      };
      plus.addEventListener("click", () => { if (removing) { setMode(false); speak("増{~ふ}やす"); } });
      minus.addEventListener("click", () => { if (!removing) { setMode(true); speak("減{~へ}らす。マスを 押{~お}すと 1個{こ} 取{~と}れるよ"); } });
      const done = el("button", { class: "bbtn done" }, "できた！");
      let lastTry = null;
      done.addEventListener("click", () => {
        if (finished) return;
        const now = heightsToList(mine);
        // まだ なにも つんで いない・まえと おなじ かたちの ときは まちがいに かぞえない
        if (!now.length) { speak("まず マスを 押{~お}して キューブを 積{~つ}もう"); return; }
        const k = keyOf(now);
        if (k === lastTry) { speak("さっきと 同{おな}じ 形{かたち} だよ。どこか 変{~か}えて みよう"); return; }
        lastTry = k;
        if (sameShape(now, target)) { finished = true; ctx.answer("ok"); } else ctx.answer("ng");
      });
      const row = el("div", { class: "build-row" });
      row.append(done);
      stage.append(mode, grid, row, el("div", { class: "build-hint", hidden: "" }, `キューブは 全部{~ぜんぶ}で ${total}個{こ} だよ。お手本{てほん}を 回{まわ}して 後{うし}ろも 見{み}てね`));
      refresh();
      return () => { model.destroy(); me.destroy(); };
    },
  };
}

// ---------- 9 ぱたんと おると？（せんたいしょう）----------
// はんぶんの もようを まんなかの せんで おりがみの ように おると、ぴったり かさなる のは どれ？（ことばでは ひだり・みぎ を いわない）
// こたえ：かがみに うつした もよう。まちがい：そのまま うつした もよう（おりかえして いない）・1ます ちがう もよう。
const MIRROR_COLOR = "#8b7cf6";
const halfHTML = (cells, cls = "") => `<span class="half ${cls}" style="--c:${cells[0].length}">${cells.map((row) => row.map((v) => `<i class="${v ? "on" : ""}"></i>`).join("")).join("")}</span>`;
const flip = (cells) => cells.map((row) => [...row].reverse());
const cellsKey = (cells) => cells.map((r) => r.map(Number).join("")).join("/");
function mirrorQuestion(i) {
  const rows = i < 2 ? 3 : 4, cols = i < 2 ? 2 : 3;
  let left;
  // おりかえすと かわる もよう（どの だんも ひだりと みぎが おなじ では ない）で、ぬりが すくなすぎない もの
  do left = Array.from({ length: rows }, () => Array.from({ length: cols }, () => Math.random() < 0.5));
  while (cellsKey(left) === cellsKey(flip(left)) || left.flat().filter(Boolean).length < rows || left.some((r) => r.every(Boolean)));
  const right = flip(left);
  const copy = left.map((r) => [...r]);
  let odd;
  do { odd = right.map((r) => [...r]); const y = randInt(0, rows - 1), x = randInt(0, cols - 1); odd[y][x] = !odd[y][x]; }
  while ([cellsKey(right), cellsKey(copy)].includes(cellsKey(odd)));
  const opts = shuffle([right, copy, odd]);
  let fig = null;
  return {
    key: cellsKey(left),
    speech: i === 0 ? "折{~お}り紙{がみ}を 真{~ま}ん中{なか}の 線{せん}で ぱたんと 折{~お}るよ。ぴったり 重{~かさ}なる のは どれかな？" : "線{せん}で ぱたんと 折{~お}ると ぴったり 重{~かさ}なる のは どれ？",
    prompt: `ぱたんと 折{~お}ると ぴったり 重{~かさ}なる のは どれ？<span class="hint">点線{てんせん}で 折{~お}って みよう</span>`,
    choiceClass: "list mirrors",
    // せんたくしは ひだりはんぶん ＋ こうほ の ぜんたいの かたち（はんぶんだけを あたまの なかで うらがえさなくて よい）
    choices: opts.map((c) => ({ value: cellsKey(c), label: `<span class="whole">${halfHTML(left)}<b class="line"></b>${halfHTML(c)}</span>` })),
    answer: cellsKey(right),
    correctSpeech: "ぱたんと 折{~お}ると ぴったり だね",
    render(stage) {
      fig = el("div", { class: "mirror", style: `--mc:${MIRROR_COLOR}` }, `${halfHTML(left)}<b class="line"></b>${halfHTML(left.map((r) => r.map(() => false)), "q")}`);
      stage.append(fig);
    },
    onCorrect() { if (fig) fig.querySelector(".half.q").outerHTML = halfHTML(right, "fill"); },
  };
}

runGame("cubes", {
  "1": { questionCount: 5, makeQuestions: make(() => stack({ w: 2, d: 2, maxH: 2, min: 2, max: 4 }, 1), TURN) },
  "2": { questionCount: 5, makeQuestions: make(() => stack({ w: 3, d: 2, maxH: 2, min: 4, max: 6 }, 2), "後{うし}ろや 下{した}にも あるかな？") },
  "3": { questionCount: 5, makeQuestions: make(hiddenShape, "見{み}えない ところにも 隠{~かく}れているよ") },
  "4": { questionCount: 5, makeQuestions: make(() => stack({ w: 3, d: 3, maxH: 3, min: 7, max: 10 }, 3), TURN) },
  "5": { questionCount: 5, makeQuestions: make(bigMountain, "隠{~かく}れた キューブが いっぱい！ 回{まわ}して 見{み}てね") },
  "6": { questionCount: 5, makeQuestions: (n) => Array.from({ length: n }, (_, i) => rotationQuestion(i < 2 ? { min: 4, max: 4 } : { min: 4, max: 5 })) },
  "7": { questionCount: 5, makeQuestions: (n) => Array.from({ length: n }, (_, i) => topViewQuestion(i < 2 ? { min: 4, max: 5 } : { min: 5, max: 7 })) },
  "9": { questionCount: 5, makeQuestions: (n) => { const out = []; for (let g = 0; out.length < n && g < 200; g++) { const q = mirrorQuestion(out.length); if (!out.some((o) => o.key === q.key)) out.push(q); } return out; } },
  "8": { questionCount: 5, makeQuestions: (n) => { const out = []; for (let g = 0; out.length < n && g < 200; g++) { const q = buildQuestion(out.length); if (!out.some((o) => sameShape(heightsToList(JSON.parse(o.goal)), heightsToList(JSON.parse(q.goal))))) out.push(q); } return out; } },
});
