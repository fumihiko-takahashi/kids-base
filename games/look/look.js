// よく みよう（ちかく・かんさつ）
// おなじ ものを みわける・たくさんの なかから さがす・2つを くらべる・かたち（かげ）だけで わかる・すこしだけ みえる ものを あてる・
// せんを たどる・かさなった かたちを みわける
// え は すでに ある オリジナルの アイコン と、いろ・かたちの トークン。
// （おとの もんだい〔たかい おと・リズム〕は ゲーム「リズムと おんがく」へ うつした）
import { runGame } from "../../js/core/game.js";
import { speechDone } from "../../js/core/speech.js";
import { el, pick, shuffle, randInt, later, pickApart, capHTML } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
import { SHAPES, COLORS, tok, tokSVG, tokKey } from "../../js/core/tokens.js";
import { NAMES } from "../../js/data/quiz-names.js";

const sampleN = (arr, n) => shuffle(arr).slice(0, n);
/** せつめいを ききおわってから えらべる ように する（deferChoices と いっしょに つかう） */
const readyAfterSpeech = (ctx) => later(() => speechDone().then(() => ctx.ready()), 60);
/** れべるの なかで おなじ もんだいが つづかない ように つくる */
const many = (fn) => (n) => {
  const out = [];
  for (let g = 0; out.length < n && g < 300; g++) {
    const q = fn(out.length);
    if (out.some((o) => o.key === q.key)) continue;
    out.push(q);
  }
  return out;
};

// ---------- え ----------
// かげに しても かたちで わかる アイコン（はいけいの しかくが ある ものは いれない）
// （ぞう・カンガルー・きょうりゅう・しか・アルパカは じめんの おびが かげに でるので いれない）
const PICS = ["penguin", "bicycle", "car", "tulip", "pineapple", "crab", "glasses", "gelato", "dango",
  "corn", "croissant", "lion", "bear", "grapes", "strawberry", "apple", "boomerang", "tokyo-tower", "kabuto",
  "matryoshka", "cheese", "lobster", "maple-syrup", "akita-dog", "pretzel", "taco"];
// かげが にている もの（おなじ もんだいの せんたくしに しない。むずかしい もんだいで だけ わざと まぜる）
const LOOKALIKE = [["bear", "akita-dog", "lion"], ["apple", "strawberry", "grapes"], ["crab", "lobster"], ["croissant", "boomerang"], ["corn", "tulip", "pineapple"], ["cheese", "taco"], ["penguin", "matryoshka"], ["gelato", "strawberry", "grapes"], ["lion", "apple"]];
const alike = (a, b) => a === b || LOOKALIKE.some((g) => g.includes(a) && g.includes(b));
const twinOf = (a) => (LOOKALIKE.find((g) => g.includes(a)) || []).filter((x) => x !== a);
const pic = (name, cls = "") => `<span class="lpic ${cls}">${iconHTML(`svg:${name}`)}</span>`;
/** 絵の 下の 名前。later：かげを えらぶ とき（名前で わかって しまう）は 正解の あとに 見せる */
const cap = (name, later) => capHTML(NAMES[name], later);


// ---------- 1 おなじ ものは どれ？ ----------
function sameQ(i) {
  const target = tok({ shape: pick(SHAPES).id, color: pick(COLORS).id, count: randInt(1, 3) });
  const change = (t, what) => {
    if (what === "color") return { ...t, color: pick(COLORS.filter((c) => c.id !== t.color)).id };
    if (what === "shape") return { ...t, shape: pick(SHAPES.filter((s) => s.id !== t.shape)).id };
    return { ...t, count: pick([1, 2, 3].filter((c) => c !== t.count)) };
  };
  // はじめは 2つ ちがう（すぐ わかる）。だんだん 1つだけ ちがう（よく みないと わからない）
  const feats = ["color", "shape", "count"];
  const seen = new Set([tokKey(target)]);
  const others = [];
  for (let g = 0; others.length < 3 && g < 100; g++) {
    let t;
    if (i < 2) { const [x, y] = sampleN(feats, 2); t = change(change(target, x), y); }
    else t = change(target, i < 4 ? pick(["color", "shape", "count"]) : pick(["shape", "count"]));
    if (seen.has(tokKey(t))) continue;
    seen.add(tokKey(t)); others.push(t);
  }
  const opts = shuffle([target, ...others]);
  return {
    key: tokKey(target),
    speech: "これと 同{おな}じ ものは どれ？",
    prompt: "これと 同{おな}じ ものは どれ？",
    choiceClass: "toks two",
    deferChoices: i < 2, // はじめの 2もんは、きいてから えらぶ
    choices: opts.map((t) => ({ value: tokKey(t), label: tokSVG(t) })),
    answer: tokKey(target),
    render(stage, ctx) { stage.append(el("div", { class: "target" }, `${tokSVG(target)}<span>これと 同{おな}じ</span>`)); if (i < 2) readyAfterSpeech(ctx); },
  };
}

// ---------- 2 かくれんぼ ----------
function findQ(i) {
  const size = [9, 9, 12, 12, 16][i] || 16;
  const target = pick(PICS);
  // むずかしい もんだいでは にている ものも まぜる
  const twins = i >= 2 ? sampleN(twinOf(target), 2) : [];
  const rest = pickApart(PICS.filter((p) => p !== target && !twins.includes(p)), size - 1 - twins.length, (a, b) => a === b, [target]);
  const cells = shuffle([target, ...twins, ...rest]).slice(0, size);
  if (!cells.includes(target)) cells[randInt(0, size - 1)] = target;
  const turn = () => (i >= 3 ? pick(["", "turn1", "turn2"]) : "");
  return {
    key: `${target}:${size}`,
    speech: "これは どこに 隠{~かく}れてる？",
    prompt: "これは どこに 隠{~かく}れてる？",
    choiceClass: `find ${size > 12 || size === 12 ? "c4" : "c3"}`,
    choices: cells.map((c, k) => ({ value: c === target ? "hit" : `x${k}`, label: pic(c, turn()) })),
    answer: "hit",
    render(stage) { stage.append(el("div", { class: "target" }, `${pic(target)}<span>これを 探{~さが}そう</span>`)); },
  };
}

// ---------- 3 どこが ちがう？ ----------
function spotQ(i) {
  const n = i < 2 ? 6 : 9;
  const left = Array.from({ length: n }, () => tok({ shape: pick(SHAPES).id, color: pick(COLORS).id }));
  const at = randInt(0, n - 1);
  const what = i < 2 ? "color" : i < 4 ? "shape" : "count";
  const right = left.map((t) => ({ ...t }));
  if (what === "color") right[at].color = pick(COLORS.filter((c) => c.id !== left[at].color)).id;
  else if (what === "shape") right[at].shape = pick(SHAPES.filter((s) => s.id !== left[at].shape)).id;
  else right[at].count = 2;
  return {
    key: left.map(tokKey).join(",") + at,
    speech: i < 2 ? "上{うえ}と 下{した}で 1つだけ 違{~ちが}う ところが あるよ。下{した}の どこが 違{~ちが}う？" : "どこが 違{~ちが}う？",
    prompt: "1つだけ 違{~ちが}う ところは どこ？",
    choiceClass: "spot",
    deferChoices: i < 2, // はじめの 2もんは、せつめいを きいてから
    choices: right.map((t, k) => ({ value: k, label: tokSVG(t) })),
    answer: at,
    render(stage, ctx) {
      if (i < 2) readyAfterSpeech(ctx);
      const box = el("div", { class: "sample", style: "grid-template-columns:repeat(3, 56px)" }, left.map((t) => `<span>${tokSVG(t)}</span>`).join(""));
      stage.append(el("div", { class: "spot-label" }, "上{うえ}の 絵{え}"), box, el("div", { class: "spot-label" }, "下{した}の 絵{え}の 違{~ちが}う ところを 触{~さわ}ってね ▼"));
    },
    onCorrect() {
      const b = document.querySelectorAll(".choices.spot .choice")[at];
      const s = document.querySelectorAll(".sample span")[at];
      if (s) s.style.outline = "4px solid var(--good)";
      if (b) b.style.outline = "4px solid var(--good)";
    },
  };
}

// ---------- 4 かげは どれ？ ----------
function shadowQ(i) {
  const target = pick(PICS);
  const reverse = i >= 3; // はじめは「え → かげ」、あとから「かげ → え」
  let others = pickApart(PICS.filter((p) => p !== target), 2, alike, [target]);
  const twin = twinOf(target);
  if (i >= 4 && twin.length) others = [pick(twin), others[0]]; // さいごは にている かたちも まぜる
  const opts = shuffle([target, ...others]);
  return {
    key: target,
    speech: reverse ? "この 影{~かげ}は どれ かな？" : "これの 影{~かげ}は どれ？",
    prompt: reverse ? "この 影{~かげ}は どれ かな？" : "これの 影{~かげ}は どれ？",
    choiceClass: "pics",
    choices: opts.map((p) => ({ value: p, label: pic(p, reverse ? "" : "sil") + cap(p, !reverse) })),
    readChoices: reverse ? opts.map((p) => NAMES[p]) : undefined,
    answer: target,
    render(stage) { stage.append(el("div", { class: "target" }, pic(target, `big ${reverse ? "sil" : ""}`))); },
    onCorrect() { if (reverse) document.querySelector(".target .lpic").classList.remove("sil"); },
  };
}

// ---------- 5 なにが かくれてる？ ----------
// えを 5×5 の ぱねるで かくして、1まいずつ あける。まんなか → うちがわ（3×3）と そとがわ を かわりばんこ（そとがわは よはくが おおいので、つづけて あけない）
const PEEK_N = 5, PEEK_MS = 800; // ぜんぶ あくまで 20びょう くらい
function peekOrder() {
  const mid = (PEEK_N - 1) / 2;
  const ring = (k) => Math.max(Math.abs((k % PEEK_N) - mid), Math.abs(Math.floor(k / PEEK_N) - mid)); // まんなか からの とおさ
  const all = shuffle([...Array(PEEK_N * PEEK_N).keys()]);
  const inner = all.filter((k) => ring(k) === 1), outer = all.filter((k) => ring(k) > 1);
  const order = all.filter((k) => ring(k) === 0);
  while (inner.length || outer.length) order.push(...inner.splice(0, 1), ...outer.splice(0, 1));
  return order;
}
// せんたくしは おなじ いろの くみから だす（いろだけで わかって しまわず、かたちや もようを みて かんがえる ように）。
// くみに いれる えは、めだつ べつの いろ（だるまの しろい かお・ちきゅうの みどり など）が ない もの。おなじ えを 2つの くみに いれない
const PEEK_SETS = [
  ["apple", "strawberry", "cherry", "balloon", "mushroom"], // あか
  ["car", "fire-truck", "helicopter"], // あかい のりもの
  ["crab", "lobster", "tokyo-tower"], // しゅいろ
  ["game-clock", "scissors", "glasses"], // あかと ぎんいろの どうぐ
  ["lemon", "banana", "star", "moon", "sun", "chick"], // きいろ
  ["crown", "trumpet", "cheese"], // きんいろ
  ["bus", "excavator", "dump-truck"], // きいろい くるま
  ["lion", "giraffe", "croissant"], // きつねいろ
  ["potato", "peanut", "dog"], // うすい ちゃいろ
  ["bear", "monkey", "owl", "tanuki"], // ちゃいろ
  ["horse", "squirrel", "kangaroo"], // あかるい ちゃいろ
  ["pretzel", "boomerang", "violin"], // こい ちゃいろ
  ["burger", "taco", "pizza"], // いろいろな いろの たべもの
  ["frog", "turtle", "cabbage", "clover", "tree", "puzzle"], // みどり
  ["fish", "wave", "toothbrush", "ice"], // あお
  ["cat", "mouse", "elephant", "rock"], // はいいろ
  ["panda", "zebra", "penguin", "soccer"], // しろくろ
  ["stag", "ant", "spider", "iron-kettle"], // くろ
];
function peekQ() {
  const set = pick(PEEK_SETS);
  const opts = shuffle(set).slice(0, 3), target = pick(opts);
  let tiles = [];
  return {
    key: set.join(), // 1かいの あそびで おなじ いろの くみは 1どだけ
    speech: "何{=なに}が 隠{~かく}れてる かな？ 分{わ}かったら 押{~お}してね",
    prompt: "何{=なに}が 隠{~かく}れてる？",
    choiceClass: "pics",
    choices: opts.map((p) => ({ value: p, label: pic(p) + cap(p) })),
    readChoices: opts.map((p) => NAMES[p]),
    answer: target,
    render(stage) {
      const box = el("div", { class: "peek" }, `${pic(target)}<div class="tiles">${"<i></i>".repeat(PEEK_N * PEEK_N)}</div>`);
      stage.append(box);
      const all = [...box.querySelectorAll(".tiles i")];
      tiles = peekOrder().map((k) => all[k]);
      // はじめに 1まい あけて、あとは すこしずつ（はやく わかった ほうが たのしい。まちがえても すすむ）
      let k = 0;
      const step = () => { if (k < tiles.length - 1) { tiles[k++].classList.add("off"); t = setTimeout(step, PEEK_MS); } };
      let t = setTimeout(step, 600);
      return () => clearTimeout(t);
    },
    onCorrect() { tiles.forEach((x) => x.classList.add("off")); },
  };
}

// ---------- 9 せんを たどろう ----------
// うえの え から からまった せんを たどって、したの どれに つくか。せんは ぜんぶ おなじ いろ（いろで わからない ように）。
// とちゅうの まがりかどは だんごとに べつべつの ばしょ（2ほんの せんが ずっと かさなる ことは ない）。
const TW = 300, TH = 240;
const cubic = (p0, p1, p2, p3, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); };
function tracePaths(n) {
  const slot = (k) => (TW * (k + 0.5)) / n;
  for (let tries = 0; ; tries++) {
    const end = shuffle([...Array(n).keys()]);
    if (end.every((e, k) => e === k)) end.reverse(); // まっすぐ だけ には しない
    const mid1 = shuffle([...Array(n).keys()]), mid2 = shuffle([...Array(n).keys()]);
    const j = () => randInt(-14, 14), dy = () => randInt(-16, 16);
    const lines = Array.from({ length: n }, (_, k) => {
      // まがりかどの たかさも せんごとに すこし ずらす（ぜんぶの せんが おなじ ところで まじわらない ように）
      const y1 = TH / 3 + dy(), y2 = (TH * 2) / 3 + dy();
      const x0 = slot(k), w1 = slot(mid1[k]) + j(), w2 = slot(mid2[k]) + j(), x3 = slot(end[k]);
      const P = [[x0, 0], [x0, TH * 0.14], [w1, y1 - TH * 0.17], [w1, y1], [w1, 2 * y1 - (y1 - TH * 0.17)], [w2, y2 - TH * 0.16], [w2, y2], [w2, y2 + TH * 0.16], [x3, TH * 0.86], [x3, TH]];
      const d = `M${P[0]} C${P[1]} ${P[2]} ${P[3]} C${P[4]} ${P[5]} ${P[6]} C${P[7]} ${P[8]} ${P[9]}`;
      const pts = [];
      for (let sgm = 0; sgm < 3; sgm++) for (let t = 0; t <= 1; t += 0.04) pts.push(cubic(P[sgm * 3], P[sgm * 3 + 1], P[sgm * 3 + 2], P[sgm * 3 + 3], t));
      return { d, end: end[k], pts };
    });
    // 3ぼん いじょうが 1つの ところに あつまる（がめんで 10px いない）と どれを たどるか わからない → つくりなおす
    const sy = 190 / TH; // がめんでの たかさの ちぢみ
    const near = (a, b) => Math.hypot(a[0] - b[0], (a[1] - b[1]) * sy) < 10;
    const crowded = lines.some((L, a) => L.pts.some((p) => lines.filter((M, b) => b !== a && M.pts.some((q) => near(p, q))).length >= 2));
    if (!crowded || tries > 60) return lines;
  }
}
function traceQ(i) {
  const n = i < 2 ? 3 : 4;
  const tops = sampleN(PICS, n);
  const bottoms = sampleN(SHAPES, n).map((sh, k) => tok({ shape: sh.id, color: COLORS[k % COLORS.length].id }));
  const paths = tracePaths(n);
  const start = randInt(0, n - 1);
  const answer = paths[start].end;
  let svg = null;
  return {
    key: `${i < 2 ? 0 : 1}:${tops[start]}`,
    speech: i === 0 ? "光{ひか}って いる 絵{え}から 線{せん}を 目{め}で たどってね。どこに 着{~つ}くかな？" : "光{ひか}って いる 絵{え}の 線{せん}は どこに 着{~つ}く？",
    prompt: `線{せん}を たどると どこに 着{~つ}く？`,
    choiceClass: `toks ends c${n}`, // せんの さきに ならぶ ボタン（せんの おわりと おなじ ならび）
    choices: bottoms.map((t, k) => ({ value: k, label: tokSVG(t) })),
    answer,
    render(stage) {
      const box = el("div", { class: "trace", style: `--n:${n}` });
      box.append(el("div", { class: "trace-row" }, tops.map((p, k) => `<span class="${k === start ? "start" : ""}">${pic(p)}</span>`).join("")));
      svg = el("div", { class: "trace-lines" }, `<svg viewBox="-4 0 ${TW + 8} ${TH}" preserveAspectRatio="none" aria-hidden="true">${paths.map((p, k) => `<path d="${p.d}" data-k="${k}"/>`).join("")}</svg>`);
      box.append(svg, el("div", { class: "trace-row" }, bottoms.map((t) => `<span>${tokSVG(t)}</span>`).join("")));
      stage.append(box);
    },
    onCorrect() { const p = svg && svg.querySelector(`path[data-k="${start}"]`); if (p) { p.classList.add("hit"); p.parentNode.appendChild(p); } },
    hint() { const p = svg && svg.querySelector(`path[data-k="${start}"]`); if (p) p.classList.add("hint"); },
  };
}

// ---------- 10 かさなった かたち ----------
// ふちだけの かたちを 3〜4こ かさねる。この なかに ある かたちを 1つ えらぶ（ない かたち 2つと まぜる）。
// かさなった ほうは すこし まわす（むきが かわっても おなじ かたち）。
const OUTLINE = {
  circle: { name: "丸{まる}", d: '<circle cx="20" cy="20" r="16"/>', turn: false },
  triangle: { name: "三角{さんかく}", d: '<path d="M20 4 L36.5 34 L3.5 34 Z"/>', turn: true },
  square: { name: "四角{しかく}", d: '<rect x="5" y="5" width="30" height="30"/>', turn: true },
  star: { name: "星{ほし}", d: '<path d="M20 3 L24.7 14.6 L37 15.2 L27.4 23.1 L30.6 35.2 L20 28.3 L9.4 35.2 L12.6 23.1 L3 15.2 L15.3 14.6 Z"/>', turn: true },
  heart: { name: "ハート", d: '<path d="M20 35 C6 25 2 17 7 10 C11 5 18 6 20 12 C22 6 29 5 33 10 C38 17 34 25 20 35 Z"/>', turn: true },
  diamond: { name: "菱形{~ひしがた}", d: '<path d="M20 2 L35 20 L20 38 L5 20 Z"/>', turn: false },
  moon: { name: "三日月{=みかづき}", d: '<path d="M26 4 A16 16 0 1 0 26 36 A20 20 0 0 1 26 4 Z"/>', turn: true }, // うちがわの ゆみの はんけいは げん（32）より おおきく（ちいさいと はんえんに なる）
  cross: { name: "十字{じゅうじ}", d: '<path d="M15 4 H25 V15 H36 V25 H25 V36 H15 V25 H4 V15 H15 Z"/>', turn: false },
  house: { name: "家{いえ}の 形{かたち}", d: '<path d="M20 3 L36 17 V36 H4 V17 Z"/>', turn: true },
};
const OUTLINE_ALIKE = [["circle", "moon"], ["square", "diamond"], ["square", "house"]];
const outlineSVG = (id) => `<svg class="tok" viewBox="0 0 40 40" aria-hidden="true"><g class="ol">${OUTLINE[id].d}</g></svg>`;
function overlapQ(i) {
  const n = i < 2 ? 3 : 4;
  // にて みえる くみあわせ（みかづきの そとがわは まると おなじ まる・まわした しかくは ひしがたに みえる）は
  // おなじ もんだいに いれない（え の なかと せんたくしの どちらにも）
  let ids, guard = 0;
  do ids = shuffle(Object.keys(OUTLINE)).slice(0, n + 2);
  while (OUTLINE_ALIKE.some(([a, b]) => ids.includes(a) && ids.includes(b)) && ++guard < 500);
  const inside = ids.slice(0, n), outside = ids.slice(n, n + 2);
  const answer = pick(inside), opts = shuffle([answer, ...outside]);
  // まんなかの まわりに すこしずつ ずらして かさねる
  const spots = shuffle([[-15, -14], [15, -12], [-12, 15], [14, 14], [0, 0]]).slice(0, n);
  let fig = null;
  return {
    key: `${i < 2 ? 0 : 1}:${answer}:${inside.sort().join()}`,
    speech: i === 0 ? "形{かたち}が 重{~かさ}なって いるよ。この 中{なか}に ある 形{かたち}は どれ？" : "この 中{なか}に ある 形{かたち}は どれ？",
    prompt: "この 中{なか}に ある 形{かたち}は どれ？",
    choiceClass: "toks",
    choices: opts.map((id) => ({ value: id, label: outlineSVG(id) + capHTML(OUTLINE[id].name) })),
    readChoices: opts.map((id) => OUTLINE[id].name),
    answer,
    correctSpeech: `${OUTLINE[answer].name}が あったね`,
    render(stage) {
      const body = inside.map((id, k) => {
        const [dx, dy] = spots[k], rot = OUTLINE[id].turn && i >= 2 ? randInt(-15, 15) : 0; // わくから はみださない ように すこしだけ
        return `<g data-id="${id}" transform="translate(${50 + dx} ${50 + dy}) rotate(${rot}) scale(1.3) translate(-20 -20)">${OUTLINE[id].d}</g>`;
      }).join("");
      fig = el("div", { class: "overlap" }, `<svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`);
      stage.append(fig);
    },
    onCorrect() { const g = fig && fig.querySelector(`g[data-id="${answer}"]`); if (g) g.classList.add("hit"); },
  };
}

runGame("look", {
  "1": { questionCount: 6, makeQuestions: many((i) => sameQ(i)) },
  "2": { questionCount: 5, makeQuestions: many((i) => findQ(i)) },
  "3": { questionCount: 5, makeQuestions: many((i) => spotQ(i)) },
  "4": { questionCount: 5, makeQuestions: many((i) => shadowQ(i)) },
  "5": { questionCount: 5, makeQuestions: many(() => peekQ()) },
  "9": { questionCount: 5, makeQuestions: many((i) => traceQ(i)) },
  "10": { questionCount: 5, makeQuestions: many((i) => overlapQ(i)) },
});
