// 印刷用の地図を1枚かく。 print/sheet.html?id=japan&text=hira
//   id   … print/sheets.js の SHEETS の id
//   text … hira（ひらがな）/ furigana（漢字＋ふりがな）
// かき終わると body[data-ready] が付く（tools/build_prints.mjs はそれを待って PDF にする）。
// デザインの きまりは print/sheets.js の はじめに 書いて ある。
import { toHTML, toPlain } from "../js/core/text.js";
import { iconHTML } from "../js/core/icon.js";
import { REGIONS } from "../js/data/prefectures.js";
import { PREFECTURE_FACTS } from "../js/data/prefecture-facts.js";
import { PARTS, NEIGHBORS, MARKS, LAKES } from "./map-data.js";
import { sheetById, SHEETS, FRAME, SHADES, INSET_HEAD, prefsOf, viewOf, insetViewOf, anchorOf, cardsOf, panelRect, textsOf } from "./sheets.js";

const q = new URLSearchParams(location.search);
const sheet = sheetById(q.get("id")) || SHEETS[0];
const mode = textsOf(sheet).some((t) => t.id === q.get("text")) ? q.get("text") : "hira";
const T = (s) => toHTML(s, mode);

const SEA = sheet.blank ? "#f3f9fd" : "#e6f4fc";
const OTHER_PREF = "#efeadf"; // この紙に 出て こない 県
const FOREIGN = "#e3dfd7";    // まわりの国
const INK = "#5b4a3a";
const LAKE = sheet.blank ? "#e3f2fb" : "#a5d8f3";

const COLOR = Object.fromEntries(REGIONS.map((r) => [r.id, r.color]));
/** 色を こく する（ふち。白い 紙の 上でも 見えるように） */
const deep = (hex, k = 0.62) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k)).join(",")})`;

/** ことばの とちゅうで 行が かわらない ように、空白で くぎった ことばごとに まとめる */
const words = (s) => s.split(" ").map((w) => `<i>${T(w)}</i>`).join(mode === "hira" ? " " : "<wbr>");
const svgOf = (name, attrs) => iconHTML(name).replace(/^<span class="icon-svg">|<\/span>$/g, "").replace("<svg ", `<svg ${attrs} `);
function el(tag, cls, html = "", rect) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.innerHTML = html;
  if (rect) ["left", "top", "width", "height"].forEach((k, i) => { if (rect[i] !== undefined) e.style[k] = `${rect[i]}mm`; });
  return e;
}

/**
 * 地図の SVG。view: 見せる はんい（地図の 座標）/ mm: 1mm が 地図の 座標で いくつか
 *   clip: 地図を かく よこの はんい [左, 右]（mm）。ほかは 海の 色だけ
 *   boost: 小さい 島を 見えるように する ふちの 太さ（mm）
 */
function mapSVG({ view, mm, parts, colorOf, boost = 0, neighbors = true, clip }) {
  const sea = `<rect x="${view[0]}" y="${view[1]}" width="${view[2]}" height="${view[3]}" fill="${SEA}"/>`;
  let b = "";
  if (neighbors) b += `<path d="${NEIGHBORS}" fill="${FOREIGN}"/>`;
  for (const [code, p] of Object.entries(PARTS)) for (const part of parts) {
    if (!p[part]) continue;
    const c = colorOf(code) || OTHER_PREF, d = p[part].d;
    if (boost) b += `<path d="${d}" fill="${INK}" stroke="${INK}" stroke-width="${mm * (boost + 0.35)}" stroke-linejoin="round"/><path d="${d}" fill="${c}" stroke="${c}" stroke-width="${mm * boost}" stroke-linejoin="round"/>`;
    else b += `<path d="${d}" fill="${c}" fill-rule="evenodd" stroke="${INK}" stroke-width="${mm * 0.18}" stroke-linejoin="round"/>`;
  }
  if (parts.includes("main")) for (const l of Object.values(LAKES)) b += `<path d="${l.d}" fill="${LAKE}" stroke="${INK}" stroke-width="${mm * 0.12}" stroke-linejoin="round"/>`;
  return `<svg class="map" viewBox="${view.join(" ")}" preserveAspectRatio="none">${sea}${clip ? `<clipPath id="mid"><rect x="${view[0] + clip[0] * mm}" y="${view[1]}" width="${(clip[1] - clip[0]) * mm}" height="${view[3]}"/></clipPath><g clip-path="url(#mid)">${b}</g>` : b}</svg>`;
}

/** 県の 形（四角に 入れる 小さい 絵）。はなれた 小さい 島は はぶく（形が 小さく なって しまう ため） */
function shapeOf(code) {
  const ns = "http://www.w3.org/2000/svg", v = document.createElementNS(ns, "svg"), parts = [];
  document.body.appendChild(v);
  for (const t of (PARTS[code].main || PARTS[code].nansei).d.match(/M[^M]+/g)) {
    const e = v.appendChild(document.createElementNS(ns, "path"));
    e.setAttribute("d", t);
    const b = e.getBBox();
    parts.push({ t, b, a: b.width * b.height });
  }
  v.remove();
  const big = Math.max(...parts.map((p) => p.a)), on = parts.filter((p) => p.a > big * 0.4);
  const x0 = Math.min(...on.map((p) => p.b.x)), y0 = Math.min(...on.map((p) => p.b.y)), x1 = Math.max(...on.map((p) => p.b.x + p.b.width)), y1 = Math.max(...on.map((p) => p.b.y + p.b.height));
  const s = Math.max(x1 - x0, y1 - y0), m = s * 0.06;
  return `<svg class="shape" viewBox="${x0 - m} ${y0 - m} ${x1 - x0 + 2 * m} ${y1 - y0 + 2 * m}"><path d="${on.map((p) => p.t).join("")}" stroke-width="${s * 0.05}"/>${Object.values(LAKES).filter((l) => l.code === code).map((l) => `<path class="lake" d="${l.d}" style="fill:${LAKE}" stroke-width="${s * 0.02}"/>`).join("")}</svg>`;
}

/** 地図に 書く 県の 名前 [漢字, よみ]（「けん」「ふ」「と」は はぶく。北海道は そのまま） */
function shortName(p) {
  const [, kanji, kana] = p.kana.match(/^(.+?)\{[=~]?(.+?)\}$/);
  return p.code === "01" ? [kanji, kana] : [kanji.replace(/[県府都]$/, ""), kana.replace(/(けん|ふ|と)$/, "")];
}

const itemsOf = (p) => [{ emoji: p.emoji, name: p.meibutsu, setsumei: p.setsumei }, ...PREFECTURE_FACTS[p.code]];

function draw(page) {
  const prefs = prefsOf(sheet), color = {}, codeSet = new Set(prefs.map((p) => p.code));
  for (const p of prefs) color[p.code] = sheet.cards ? SHADES[p.code] : COLOR[p.region];
  const colorOf = (c) => color[c] && (sheet.blank ? "#ffffff" : color[c]);
  const [W, H] = FRAME[sheet.orient];
  const tint = (e, c) => { e.style.setProperty("--c", c); e.style.setProperty("--d", deep(c)); return e; };
  const box = el("div", "mapbox", "", [0, 0, W, H]);
  page.classList.add(sheet.orient, mode, ...(sheet.detail ? ["detail"] : []), ...(sheet.blank ? ["blank"] : []));
  page.appendChild(box);
  page.appendChild(el("footer", "credit", `キッズベース　｜　地図データ：Made with Natural Earth（${sheet.regions ? "" : "鳥島・"}${codeSet.has("13") ? "南鳥島・沖ノ鳥島など、" : ""}一部の小さな島は省略）`));

  box.insertAdjacentHTML("beforeend", mapSVG({ view: viewOf(sheet), mm: 1 / sheet.scale, parts: sheet.parts || ["main", "izu"], colorOf, clip: sheet.detail && [88, 195] }));

  // 別の わくの 島
  for (const inset of sheet.insets || []) {
    const r = sheet.boxes[inset.box], { view, k } = insetViewOf(sheet, inset);
    const e = el("div", "inset", `<p>${T(inset.title)}</p>`, r);
    e.appendChild(el("div", "inset-map", mapSVG({ view, mm: 1 / k, parts: [inset.part], colorOf, boost: 0.35, neighbors: false }), [0, INSET_HEAD, r[2], r[3] - INSET_HEAD]));
    for (const l of inset.labels || []) e.appendChild(el("span", "island", T(l.text), [(l.at[0] - view[0]) * k, INSET_HEAD + (l.at[1] - view[1]) * k]));
    box.appendChild(e);
  }

  // 日本の どこの 地方か（地方の 地図だけ）
  if (sheet.boxes.locator) {
    const r = sheet.boxes.locator, w = r[2], h = r[3], fit = [312, 48, 1312, 985], k = Math.min(w / (fit[2] - fit[0]), h / (fit[3] - fit[1]));
    const view = [(fit[0] + fit[2]) / 2 - w / k / 2, (fit[1] + fit[3]) / 2 - h / k / 2, w / k, h / k];
    box.appendChild(el("div", "inset locator", mapSVG({ view, mm: 0.5 / k, parts: ["main"], colorOf: (c) => (color[c] ? "#ff8a65" : "#ffffff"), neighbors: false }), r));
  }

  // 小さい 島の 名前
  for (const l of sheet.islands || []) {
    const v = viewOf(sheet), at = ([x, y]) => [(x - v[0]) * sheet.scale, (y - v[1]) * sheet.scale], [x, y] = at(l.at);
    if (l.ring) { const m = MARKS[l.ring].box, [cx, cy] = at([(m[0] + m[2]) / 2, (m[1] + m[3]) / 2]); box.insertAdjacentHTML("beforeend", `<svg class="lines" viewBox="0 0 ${W} ${H}"><circle cx="${cx}" cy="${cy}" r=".45" fill="${INK}"/></svg>`); }
    box.appendChild(el("span", l.ring ? "island under" : "island", T(l.text), l.ring ? [x, y + (mode === "hira" ? 1.7 : 2.3), l.size[0]] : [x, y + 0.4]));
  }

  box.appendChild(el("header", "title", `<h1>${T(sheet.title)}</h1><p>${T(sheet.sub)}</p>`, sheet.boxes.title));

  if (sheet.boxes.quiz && !sheet.blank) box.appendChild(el("div", "quiz", `<h2>${T("探{~さが}して みよう")}</h2><ul>${sheet.quiz.map((t) => `<li><i></i>${T(t)}</li>`).join("")}</ul>`, sheet.boxes.quiz));

  // 白地図の あいた ところ：県の 名前が 書けたら 星に 色を 塗る
  if (sheet.boxes.quiz && sheet.blank) {
    const star = (c) => `<svg viewBox="0 0 40 40"><path d="M20 2.6 L25.4 14 L38 15.7 L28.8 24.4 L31.1 36.9 L20 30.8 L8.9 36.9 L11.2 24.4 L2 15.7 L14.6 14Z" fill="#fff" stroke="#d9a21c" stroke-width="1.6" stroke-linejoin="round"/><text x="20" y="25.2" font-size="10.5" font-weight="800" text-anchor="middle" fill="#8a7d6d">${+c}</text></svg>`;
    box.appendChild(el("div", "quiz stars", `<h2>${T("名前{なまえ}が 書{か}けたら 星{ほし}を 塗{~ぬ}ろう")}</h2><div>${prefs.map((p) => star(p.code)).join("")}</div>`, sheet.boxes.quiz));
  }

  // 地方の わく（全国の 地図だけ）
  for (const p of sheet.panels || []) {
    const r = REGIONS.find((x) => x.id === p.region);
    box.appendChild(tint(el("div", "panel", `<h2>${T(r.name)}</h2>`, panelRect(sheet, p)), r.color));
  }

  // 県の 番号と 名前
  const { r, name: fs } = sheet.mark;
  let marks = "";
  for (const p of prefs) {
    const [x, y] = anchorOf(sheet, p.code), [, , side = "b", nx = 0] = sheet.names?.[p.code] || [];
    // ふりがなの 版は、漢字の 上に 読みを 小さく 書く（rs: 読みの 文字の 大きさ）
    const ruby = mode !== "hira", rs = ruby ? fs * 0.52 : 0, [kanji, kana] = shortName(p);
    const [tx, ty, anchor] = { b: [nx, r + fs * 0.92 + rs * 0.92, "middle"], l: [-r - fs * 0.2, fs * 0.36 + rs * 0.5, "end"], r: [r + fs * 0.2, fs * 0.36 + rs * 0.5, "start"] }[side];
    if (!sheet.blank) {
      const w = Math.max(kanji.length * fs, kana.length * rs), cx = x + tx + { middle: 0, end: -w / 2, start: w / 2 }[anchor];
      marks += `<text class="pn" font-size="${fs}" stroke-width="${fs * 0.29}" text-anchor="middle">${ruby ? `<tspan x="${cx}" y="${y + ty - fs * 0.94}" font-size="${rs}" stroke-width="${rs * 0.4}">${kana}</tspan><tspan x="${cx}" y="${y + ty}">${kanji}</tspan>` : `<tspan x="${x + tx}" y="${y + ty}" text-anchor="${anchor}">${kana}</tspan>`}</text>`;
    }
    marks += `<circle class="no" cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${sheet.blank ? "#8a7d6d" : deep(color[p.code])}" stroke-width="${r * 0.25}"/><text x="${x}" y="${y + r * 0.47}" font-size="${r * 1.33}" font-weight="800" text-anchor="middle" letter-spacing="${-r * 0.05}" fill="#3d3226">${+p.code}</text>`;
  }
  box.insertAdjacentHTML("beforeend", `<svg class="lines" viewBox="0 0 ${W} ${H}">${marks}</svg>`);

  // 四角：上に 番号・県の 名前・県の 形、下に 有名な もの 5つ（名物・たてもの・ぶんか・しぜん・たべもの）
  for (const [code, at] of Object.entries(cardsOf(sheet))) {
    const p = prefs.find((x) => x.code === code);
    const name = sheet.blank ? `<span class="nm write"></span>` : `<span class="nm">${T(p.kana)}</span>`;
    const body = sheet.blank ? "" : `<ul>${itemsOf(p).map((it) => `<li>${svgOf(it.emoji, 'class="ic"')}${sheet.detail ? `<div><span>${T(it.name)}</span><p>${mode === "hira" ? words(it.setsumei) : T(it.setsumei)}</p></div>` : `<span>${words(it.name)}</span>`}</li>`).join("")}</ul>`;
    box.appendChild(tint(el("section", sheet.detail ? "card detail" : "card five", `<b><em>${+code}</em>${name}${shapeOf(code)}</b>${body}`, [...at, sheet.card.w, sheet.card.h]), color[code]));
  }
}

/**
 * 四角の 中の 5つの 幅と 文字の 大きさを きめる
 *   幅は、いちばん 長い ことばに 合わせて 分けあう。入りきらない ときは、長い ことばの ものから 文字を 小さく する（いちばん 小さくて LEAST）
 */
const LEAST = 0.72;
function fitCard(card) {
  const ul = card.querySelector("ul"), lis = [...ul.children], room = ul.clientWidth - parseFloat(getComputedStyle(ul).paddingLeft) * 2 - parseFloat(getComputedStyle(ul).columnGap) * 4;
  const icon = lis[0].querySelector(".ic").getBoundingClientRect().width;
  const it = lis.map((li) => { const span = li.querySelector("span"); return { li, span, base: parseFloat(getComputedStyle(span).fontSize), w: Math.max(...[...span.querySelectorAll("i")].map((i) => i.getBoundingClientRect().width)), k: 1 }; });
  const GAP = 1.6; // となりの 名前との すきま（px。0.4mm）
  const need = (x) => Math.max(icon, x.w * x.k + GAP), sum = () => it.reduce((t, x) => t + need(x), 0);
  while (sum() > room) { const x = it.filter((y) => y.k > LEAST).sort((p, q) => need(q) - need(p))[0]; if (!x) break; x.k -= 0.02; }
  const extra = Math.max(0, room - sum()) / it.length;
  for (const x of it) { x.li.style.flex = `0 0 ${need(x) + extra}px`; x.span.style.fontSize = `${x.base * x.k}px`; x.span.style.maxWidth = `${need(x) + extra - GAP + 0.3}px`; }
  // 下に はみ出す ものは、文字を 小さく する
  const bottom = card.getBoundingClientRect().top + card.clientTop + card.clientHeight;
  // （先に ふりがなだけ 小さく してみる）
  for (const x of it) if (x.span.getBoundingClientRect().bottom > bottom) x.span.classList.add("tight");
  for (const x of it) while (x.k > LEAST && x.span.getBoundingClientRect().bottom > bottom) { x.k -= 0.02; x.span.style.fontSize = `${x.base * x.k}px`; }
  // 行の かわる ところを 固定する（PDF に する とき、わずかな 幅の ちがいで かわって しまう ため）
  for (const x of it) {
    const ws = [...x.span.querySelectorAll("i")], y = ws.map((i) => i.getBoundingClientRect().bottom);
    ws.forEach((w, n) => { if (n && y[n] > y[n - 1] + 3) w.before(document.createElement("br")); });
    x.span.style.whiteSpace = "nowrap"; x.span.style.maxWidth = "none";
  }
}

/** 地方の 四角（ひらがなの 版）：名前と 説明の あいだを あける。2行の 説明が 多くて 入らない ときは、説明の 文字を すこし 小さく する */
function fitGap(card) {
  const ul = card.querySelector("ul"), ps = [...ul.querySelectorAll("p")], mm = 96 / 25.4;
  const room = ul.clientHeight - parseFloat(getComputedStyle(ul).paddingTop) * 2;
  const free = () => (room - [...ul.children].reduce((t, li) => t + Math.max(li.querySelector(".ic").getBoundingClientRect().height, li.querySelector("div").getBoundingClientRect().height), 0)) / mm;
  for (const g of [0.6, 0.55, 0.5, 0.45, 0.4]) for (const k of [1, 0.98, 0.96]) {
    ps.forEach((p) => { p.style.marginTop = `${g}mm`; p.style.fontSize = `calc(var(--fs) * ${k})`; });
    if (free() >= 0) return;
  }
}

/** 地方の 四角：1行に 入りきらない 説明は、文字を すこし 小さく する（ふりがなの 版。ひらがなの 版は 2行に わかれる） */
function fitDetail(p) {
  const room = p.parentElement.parentElement.getBoundingClientRect().right;
  const g = document.createRange(); g.selectNodeContents(p);
  for (let k = 1; k > 0.8 && g.getBoundingClientRect().right > room; ) { k -= 0.02; p.style.fontSize = `calc(var(--fs) * ${k})`; }
}

async function main() {
  const page = document.getElementById("page");
  const style = document.createElement("style");
  style.textContent = `@page { size: A4 ${sheet.orient}; margin: 0; }`;
  document.head.appendChild(style);
  draw(page);
  // PDF の 題名（ファイルを 開いた ときに 出る）
  document.title = `${toPlain(sheet.title, "kanji")}（${sheet.blank ? "白地図" : toPlain(textsOf(sheet).find((t) => t.id === mode).label, "kanji")}）｜キッズベース`;
  // 文字を 入れてから、字の かたち（フォント）が よみこまれるのを まつ
  await document.fonts.ready;
  if (!sheet.detail && !sheet.blank) page.querySelectorAll(".card").forEach(fitCard);
  if (sheet.detail && !sheet.blank && mode === "hira") page.querySelectorAll(".card").forEach(fitGap);
  if (sheet.detail && mode !== "hira") page.querySelectorAll(".card li p").forEach(fitDetail);
  document.body.dataset.ready = "1";
}
main();
