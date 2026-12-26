// 印刷用の地図を1枚かく。 print/sheet.html?id=japan&text=hira
//   id   … print/sheets.js の SHEETS の id
//   text … hira（ひらがな）/ furigana（漢字＋ふりがな）
// かき終わると body[data-ready] が付く（tools/build_prints.mjs はそれを待って PDF にする）。
// デザインの きまりは print/sheets.js の はじめに 書いて ある。
import { toHTML, toPlain } from "../js/core/text.js";
import { iconHTML } from "../js/core/icon.js";
import { sheetById, SHEETS, FRAME, INSET_HEAD, placesOf, viewOf, insetViewOf, anchorOf, cardsOf, panelRect, emptyCells, textsOf, KINDS } from "./sheets.js";

const q = new URLSearchParams(location.search);
const sheet = sheetById(q.get("id")) || SHEETS[0];
const { set } = sheet, world = set.id === "world";
const mode = textsOf(sheet).some((t) => t.id === q.get("text")) ? q.get("text") : "hira";
const T = (s) => toHTML(s, mode);

const SEA = sheet.blank ? "#f3f9fd" : "#e6f4fc";
const OTHER_PREF = "#efeadf"; // この紙に 出て こない 県
const FOREIGN = "#e3dfd7";    // まわりの国
const INK = "#5b4a3a";
const LAKE = sheet.blank ? "#e3f2fb" : "#a5d8f3";

const COLOR = Object.fromEntries(set.groups.map((r) => [r.id, r.color]));
/** 色を まぜる（k: a の わりあい） */
const mix = (a, b, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * k + parseInt(b.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, "0")).join("")}`;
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
 *   clip: 地図を かく はんい [左, 右, 上（なければ 0）]（mm）。ほかは 海の 色だけ
 *   fine: 小さい 島の 線を 細く する（世界の 地図。線が 太いと、島の 色が 見えない ため）
 *   boost: 小さい 島を 見えるように する ふちの 太さ（mm）
 *   otherOf: ほかの 国の 色（世界の 地図だけ。大陸の id → 色）/ line: 線の 太さ（mm）
 */
function mapSVG({ view, mm, parts, colorOf, boost = 0, neighbors = true, clip, otherOf, line = 0.18, fine = false }) {
  const sea = `<rect x="${view[0]}" y="${view[1]}" width="${view[2]}" height="${view[3]}" fill="${SEA}"/>`;
  let b = "";
  if (neighbors && set.neighbors) b += `<path d="${set.neighbors}" fill="${FOREIGN}"/>`;
  if (otherOf) {
    const thin = `stroke="${INK}" stroke-width="${mm * line * 0.6}" stroke-opacity=".55" stroke-linejoin="round"`;
    for (const [g, ds] of Object.entries(set.others)) b += `<g fill="${otherOf(g)}" ${thin}>${ds.map((d) => `<path d="${d}"/>`).join("")}</g>`;
    b += `<path d="${set.white}" fill="#fff" ${thin}/>`;
  }
  for (const [code, p] of Object.entries(set.parts)) for (const part of parts) {
    if (!p[part]) continue;
    const c = colorOf(code) || OTHER_PREF, d = p[part].d;
    if (boost) b += `<path d="${d}" fill="${INK}" stroke="${INK}" stroke-width="${mm * (boost + 0.35)}" stroke-linejoin="round"/><path d="${d}" fill="${c}" stroke="${c}" stroke-width="${mm * boost}" stroke-linejoin="round"/>`;
    else for (const [dd, k] of fine ? bySize(d, mm * 1.6) : [[d, 1]]) b += `<path d="${dd}" fill="${c}" fill-rule="evenodd" stroke="${INK}" stroke-width="${mm * line * k}" stroke-linejoin="round"/>`;
  }
  if (set.lakesPath) b += `<path d="${set.lakesPath}" fill="${LAKE}" stroke="${INK}" stroke-width="${mm * line * 0.5}" stroke-linejoin="round"/>`;
  if (parts.includes("main")) for (const l of Object.values(set.lakes || {})) b += `<path d="${l.d}" fill="${LAKE}" stroke="${INK}" stroke-width="${mm * 0.12}" stroke-linejoin="round"/>`;
  return `<svg class="map" viewBox="${view.join(" ")}" preserveAspectRatio="none">${sea}${clip ? `<clipPath id="mid"><rect x="${view[0] + clip[0] * mm}" y="${view[1] + (clip[2] || 0) * mm}" width="${(clip[1] - clip[0]) * mm}" height="${view[3]}"/></clipPath><g clip-path="url(#mid)">${b}</g>` : b}</svg>`;
}

/** 形を、大きい 陸と 小さい 島（たて・よこが small より 小さい）に わける [[形, 線の 太さの わりあい], …] */
function bySize(d, small) {
  const big = [], tiny = [];
  for (const t of d.match(/M[^M]+/g)) {
    const n = t.match(/-?[\d.]+/g).map(Number), xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2);
    (Math.max(...xs) - Math.min(...xs) < small && Math.max(...ys) - Math.min(...ys) < small ? tiny : big).push(t);
  }
  return [[big.join(""), 1], [tiny.join(""), 0.4]].filter(([t]) => t);
}

/** 県の 形（四角に 入れる 小さい 絵）。はなれた 小さい 島は はぶく（形が 小さく なって しまう ため） */
function shapeOf(code) {
  const ns = "http://www.w3.org/2000/svg", v = document.createElementNS(ns, "svg"), parts = [];
  document.body.appendChild(v);
  for (const t of (set.parts[code].main || set.parts[code].nansei).d.match(/M[^M]+/g)) {
    const e = v.appendChild(document.createElementNS(ns, "path"));
    e.setAttribute("d", t);
    const b = e.getBBox();
    parts.push({ t, b, a: b.width * b.height });
  }
  v.remove();
  const big = Math.max(...parts.map((p) => p.a)), on = parts.filter((p) => p.a > big * (set.shapeMin?.[code] ?? 0.4));
  const x0 = Math.min(...on.map((p) => p.b.x)), y0 = Math.min(...on.map((p) => p.b.y)), x1 = Math.max(...on.map((p) => p.b.x + p.b.width)), y1 = Math.max(...on.map((p) => p.b.y + p.b.height));
  const s = Math.max(x1 - x0, y1 - y0), m = s * 0.06;
  return `<svg class="shape" viewBox="${x0 - m} ${y0 - m} ${x1 - x0 + 2 * m} ${y1 - y0 + 2 * m}"><path d="${on.map((p) => p.t).join("")}" stroke-width="${s * 0.05}"/>${Object.values(set.lakes || {}).filter((l) => l.code === code).map((l) => `<path class="lake" d="${l.d}" style="fill:${LAKE}" stroke-width="${s * 0.02}"/>`).join("")}</svg>`;
}

/** 地図に 書く 名前を、漢字と 読みに わける [[もじ, よみ（なければ 空）], …] */
const partsOfName = (s) => [...s.matchAll(/([^{}]*?)([\u3400-\u9fff々]+)\{[=~]?([^{}]+)\}|([^{}]+)$/g)].flatMap((m) => (m[2] ? [[m[1], ""], [m[2], m[3]]] : [[m[4], ""]])).filter(([t]) => t);

function draw(page) {
  const places = placesOf(sheet), color = {}, codeSet = new Set(places.map((p) => p.code));
  for (const p of places) color[p.code] = sheet.cards || sheet.shades ? p.shade : COLOR[p.group];
  const colorOf = (c) => color[c] && (sheet.blank ? "#ffffff" : color[c]);
  const [W, H] = FRAME[sheet.orient];
  const tint = (e, c) => { e.style.setProperty("--c", c); e.style.setProperty("--d", deep(c)); return e; };
  const box = el("div", "mapbox", "", [0, 0, W, H]);
  page.classList.add(sheet.orient, mode, ...(sheet.detail ? ["detail"] : []), ...(sheet.blank ? ["blank"] : []));
  page.appendChild(box);
  if (world) page.classList.add("world");
  if (sheet.rows) page.classList.add(`rows${sheet.rows}`);
  page.appendChild(el("footer", "credit", `キッズベース　｜　地図データ：Made with Natural Earth（${sheet.credit || set.credit || `${sheet.regions ? "" : "鳥島・"}${codeSet.has("13") ? "南鳥島・沖ノ鳥島など、" : ""}一部の小さな島は省略`}）`));

  // ほかの 国：その 大陸の 色を うすく する（この 紙の 大陸で なければ 灰色）
  const otherOf = world && ((g) => (sheet.blank ? "#f4f1ea" : !sheet.regions || sheet.regions.includes(g) ? mix(COLOR[g], "#f6f1e6", 0.3) : FOREIGN));
  box.insertAdjacentHTML("beforeend", mapSVG({ view: viewOf(sheet), mm: 1 / sheet.scale, parts: sheet.parts || ["main", "izu"], colorOf, otherOf, line: world ? 0.13 : 0.18, fine: world, clip: sheet.detail && [88, 195, world ? sheet.boxes.title[1] + sheet.boxes.title[3] : 0] }));

  // 別の わくの 島
  for (const inset of sheet.insets || []) {
    const r = sheet.boxes[inset.box], { view, k } = insetViewOf(sheet, inset);
    const e = el("div", "inset", `<p>${T(inset.title)}</p>`, r);
    e.appendChild(el("div", "inset-map", mapSVG({ view, mm: 1 / k, parts: [inset.part], colorOf, boost: 0.35, neighbors: false }), [0, INSET_HEAD, r[2], r[3] - INSET_HEAD]));
    for (const l of inset.labels || []) e.appendChild(el("span", "island", T(l.text), [(l.at[0] - view[0]) * k, INSET_HEAD + (l.at[1] - view[1]) * k]));
    box.appendChild(e);
  }

  // 日本の どこの 地方か・世界の どこの 大陸か（地方・大陸の 地図だけ）
  if (sheet.boxes.locator) {
    const r = sheet.boxes.locator, w = r[2], h = r[3], fit = set.locatorFit, k = Math.min(w / (fit[2] - fit[0]), h / (fit[3] - fit[1]));
    const view = [(fit[0] + fit[2]) / 2 - w / k / 2, (fit[1] + fit[3]) / 2 - h / k / 2, w / k, h / k];
    box.appendChild(el("div", "inset locator", mapSVG({ view, mm: 0.5 / k, parts: ["main"], colorOf: (c) => (color[c] ? "#ff8a65" : "#ffffff"), neighbors: false, otherOf: world && ((g) => (sheet.regions.includes(g) ? "#ff8a65" : "#ffffff")), line: world ? 0.04 : 0.18 }), r));
  }

  // 小さい 島・海の 名前
  for (const l of sheet.islands || []) {
    const v = viewOf(sheet), at = ([x, y]) => [(x - v[0]) * sheet.scale, (y - v[1]) * sheet.scale], [x, y] = at(l.at);
    if (l.sea) { box.appendChild(el("span", "sea", T(l.text), [x, y])); continue; }
    if (l.ring) { const m = set.marks[l.ring].box, [cx, cy] = at([(m[0] + m[2]) / 2, (m[1] + m[3]) / 2]); box.insertAdjacentHTML("beforeend", `<svg class="lines" viewBox="0 0 ${W} ${H}"><circle cx="${cx}" cy="${cy}" r=".45" fill="${INK}"/></svg>`); }
    box.appendChild(el("span", l.ring ? "island under" : "island", T(l.text), l.ring ? [x, y + (mode === "hira" ? 1.7 : 2.3), l.size[0]] : [x, y + 0.4]));
  }

  box.appendChild(el("header", "title", `<h1>${T(sheet.title)}</h1><p>${T(sheet.sub)}</p>${sheet.detail && !sheet.blank ? `<div class="kinds"><b>${T(mode === "hira" ? "四角{しかく}は 上{うえ}から" : "上{うえ}から")}</b>${KINDS.map((k) => `<span>${svgOf(k.icon, 'class="ic"')}<i>${T(k.name)}</i></span>`).join("")}</div>` : ""}`, sheet.boxes.title));
  // 凡例：四角の 中の ならび（全国・世界の 地図だけ）
  if (sheet.boxes.legend && !sheet.blank) box.appendChild(el("div", "legend", `<h2>${T("四角{しかく}の 中{なか}の 並{~なら}び方{かた}")}</h2><ul>${KINDS.map((k) => `<li>${svgOf(k.icon, 'class="ic"')}<b>${T(k.name)}</b><span>${k.eg.split(" ").map(T).join("<br>")}</span></li>`).join("")}</ul>`, sheet.boxes.legend));

  if (sheet.boxes.quiz && !sheet.blank) box.appendChild(el("div", "quiz", `<h2>${T("探{~さが}して みよう")}</h2><ul>${sheet.quiz.map((t) => `<li><i></i>${T(t)}</li>`).join("")}</ul>`, sheet.boxes.quiz));

  // 白地図の あいた ところ：県の 名前が 書けたら 星に 色を 塗る
  if (sheet.boxes.quiz && sheet.blank) {
    const star = (c) => `<svg viewBox="0 0 40 40"><path d="M20 2.6 L25.4 14 L38 15.7 L28.8 24.4 L31.1 36.9 L20 30.8 L8.9 36.9 L11.2 24.4 L2 15.7 L14.6 14Z" fill="#fff" stroke="#d9a21c" stroke-width="1.6" stroke-linejoin="round"/><text x="20" y="25.2" font-size="10.5" font-weight="800" text-anchor="middle" fill="#8a7d6d">${c}</text></svg>`;
    box.appendChild(el("div", "quiz stars", `<h2>${T("名前{なまえ}が 書{か}けたら 星{ほし}を 塗{~ぬ}ろう")}</h2><div>${places.map((p) => star(p.no)).join("")}</div>`, sheet.boxes.quiz));
  }

  // 地方の わく（全国の 地図だけ）
  for (const p of sheet.panels || []) {
    const r = set.groups.find((x) => x.id === p.region);
    box.appendChild(tint(el("div", "panel", `<h2>${T(r.name)}</h2>`, panelRect(sheet, p)), r.color));
    for (const at of set.continentFit ? emptyCells(sheet, p) : []) box.appendChild(continentMap(p.region, at));
  }

  // 県の 番号と 名前
  const { r, name: fs } = sheet.mark;
  let marks = "";
  for (const p of places) {
    const [x, y] = anchorOf(sheet, p.code), [, , side = "b", nx = 0, ny = 0] = sheet.names?.[p.code] || [];
    // ふりがなの 版は、漢字の 上に 読みを 小さく 書く（rs: 読みの 文字の 大きさ）
    const ruby = mode !== "hira", name = partsOfName(p.short), rs = ruby && name.some(([, yomi]) => yomi) ? fs * 0.52 : 0, kana = toPlain(p.short, "hira");
    const [tx, ty, anchor] = { b: [nx, r + fs * 0.92 + rs * (world ? 1.25 : 0.92) + ny, "middle"], t: [nx, -r - fs * 0.2 + ny, "middle"], l: [-r - fs * 0.2 + nx, fs * 0.36 + rs * 0.5 + ny, "end"], r: [r + fs * 0.2 + nx, fs * 0.36 + rs * 0.5 + ny, "start"] }[side];
    if (!sheet.blank) {
      const ws = name.map(([t, yomi]) => Math.max(t.length * fs, yomi.length * rs)), w = ws.reduce((a, b) => a + b, 0);
      let cx = x + tx + { middle: -w / 2, end: -w, start: 0 }[anchor];
      const spans = name.map(([t, yomi], i) => { const c = cx + ws[i] / 2; cx += ws[i]; return `${yomi ? `<tspan x="${c}" y="${y + ty - fs * 0.94}" font-size="${rs}" stroke-width="${rs * 0.4}">${yomi}</tspan>` : ""}<tspan x="${c}" y="${y + ty}">${t}</tspan>`; }).join("");
      marks += `<text class="pn" font-size="${fs}" stroke-width="${fs * 0.29}" text-anchor="middle">${ruby ? spans : `<tspan x="${x + tx}" y="${y + ty}" text-anchor="${anchor}">${kana}</tspan>`}</text>`;
    }
    marks += `<circle class="no" cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${sheet.blank ? "#8a7d6d" : deep(color[p.code])}" stroke-width="${r * 0.25}"/><text x="${x}" y="${y + r * 0.47}" font-size="${r * 1.33}" font-weight="800" text-anchor="middle" letter-spacing="${-r * 0.05}" fill="#3d3226">${p.no}</text>`;
  }
  box.insertAdjacentHTML("beforeend", `<svg class="lines" viewBox="0 0 ${W} ${H}">${marks}</svg>`);

  // 四角：上に 番号・県の 名前・県の 形、下に 有名な もの 5つ（名物・たてもの・ぶんか・しぜん・たべもの）
  for (const [code, at] of Object.entries(cardsOf(sheet))) {
    const p = places.find((x) => x.code === code);
    const name = sheet.blank ? `<span class="nm write"></span>` : `<span class="nm">${T(p.name)}</span>`;
    const body = sheet.blank ? "" : `<ul>${p.items.map((it) => `<li>${svgOf(it.emoji, 'class="ic"')}${sheet.detail ? `<div><span>${T(it.name)}</span><p>${mode === "hira" ? words(it.setsumei) : T(it.setsumei)}</p></div>` : `<span>${words(it.short)}</span>`}</li>`).join("")}</ul>`;
    box.appendChild(tint(el("section", sheet.detail ? "card detail" : "card five", `<b><em>${p.no}</em>${p.flag && !sheet.blank ? svgOf(p.flag, 'class="flag"') : ""}${name}${shapeOf(code)}</b>${body}`, [...at, sheet.card.w, sheet.card.h]), color[code]));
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

/** 旗の ある 見出し（世界）：長い 国の 名前は、入るまで 文字を 小さく する */
function fitName(b) {
  const nm = b.querySelector(".nm"), cs = getComputedStyle(b), room = b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), base = parseFloat(cs.fontSize);
  for (let k = 1; k > 0.7 && nm.getBoundingClientRect().width > room; ) { k -= 0.02; nm.style.fontSize = `${base * k}px`; }
}

/** 大陸の わくの あいた ところに 入れる、その 大陸だけの 小さい 地図 */
function continentMap(id, rect) {
  const [x0, y0, x1, y1] = set.continentFit[id], [, , w, h] = rect, k = Math.min(w / (x1 - x0), h / (y1 - y0)), c = COLOR[id];
  const view = [(x0 + x1) / 2 - w / k / 2, (y0 + y1) / 2 - h / k / 2, w / k, h / k], of = (g) => (g === id ? c : "#ffffff");
  return el("div", "conti", mapSVG({ view, mm: 1 / k, parts: ["main"], colorOf: (code) => of(set.places.find((p) => p.code === code).group), otherOf: of, line: 0.06 }), rect);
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
  // 長い 題名は、入るまで 文字を 小さく する
  const h1 = page.querySelector(".title h1"), room = h1.parentElement.clientWidth - parseFloat(getComputedStyle(h1.parentElement).paddingLeft) * 2, size = parseFloat(getComputedStyle(h1).fontSize);
  h1.style.width = "fit-content";
  for (let k = 1; k > 0.6 && h1.getBoundingClientRect().width > room; ) { k -= 0.02; h1.style.fontSize = `${size * k}px`; }
  if (world && !sheet.blank) page.querySelectorAll(".card b").forEach(fitName);
  if (!sheet.detail && !sheet.blank) page.querySelectorAll(".card").forEach(fitCard);
  if (sheet.detail && !sheet.blank && mode === "hira") page.querySelectorAll(".card").forEach(fitGap);
  if (sheet.detail && mode !== "hira") page.querySelectorAll(".card li p").forEach(fitDetail);
  document.body.dataset.ready = "1";
}
main();
