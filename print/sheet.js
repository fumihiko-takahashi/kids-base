// 印刷用の地図を1枚かく。 print/sheet.html?id=japan&text=hira
//   id   … print/sheets.js の SHEETS の id
//   text … hira（ひらがな）/ furigana（漢字＋ふりがな）
// かき終わると body[data-ready] が付く（tools/build_prints.mjs はそれを待って PDF にする）。
// デザインの きまりは print/sheets.js の はじめに 書いて ある。
import { toHTML } from "../js/core/text.js";
import { iconHTML } from "../js/core/icon.js";
import { REGIONS } from "../js/data/prefectures.js";
import { PREFECTURE_FACTS } from "../js/data/prefecture-facts.js";
import { PARTS, NEIGHBORS, MARKS } from "./map-data.js";
import { sheetById, SHEETS, PRINT_TEXTS, FRAME, INSET_HEAD, prefsOf, viewOf, insetViewOf, anchorOf } from "./sheets.js";
import { LAYOUT } from "./layout.js";

const q = new URLSearchParams(location.search);
const sheet = sheetById(q.get("id")) || SHEETS[0];
const mode = PRINT_TEXTS.some((t) => t.id === q.get("text")) ? q.get("text") : "hira";
const T = (s) => toHTML(s, mode);

const SEA = "#e6f4fc";
const OTHER_PREF = "#efeadf"; // この紙に 出て こない 県
const FOREIGN = "#e3dfd7";    // まわりの国
const INK = "#5b4a3a";

const COLOR = Object.fromEntries(REGIONS.map((r) => [r.id, r.color]));
/** 色を こく する（点線・四角の ふち。白い 紙の 上でも 見えるように） */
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
 *   boost: 小さい 島を 見えるように する ふちの 太さ（mm）
 */
function mapSVG({ view, mm, parts, colorOf, boost = 0, neighbors = true }) {
  let b = `<rect x="${view[0]}" y="${view[1]}" width="${view[2]}" height="${view[3]}" fill="${SEA}"/>`;
  if (neighbors) b += `<path d="${NEIGHBORS}" fill="${FOREIGN}"/>`;
  for (const [code, p] of Object.entries(PARTS)) for (const part of parts) {
    if (!p[part]) continue;
    const c = colorOf(code) || OTHER_PREF, d = p[part].d;
    if (boost) b += `<path d="${d}" fill="${INK}" stroke="${INK}" stroke-width="${mm * (boost + 0.35)}" stroke-linejoin="round"/><path d="${d}" fill="${c}" stroke="${c}" stroke-width="${mm * boost}" stroke-linejoin="round"/>`;
    else b += `<path d="${d}" fill="${c}" fill-rule="evenodd" stroke="${INK}" stroke-width="${mm * 0.18}" stroke-linejoin="round"/>`;
  }
  return `<svg class="map" viewBox="${view.join(" ")}" preserveAspectRatio="none">${b}</svg>`;
}

function draw(page) {
  const prefs = prefsOf(sheet), codes = prefs.map((p) => p.code);
  const color = Object.fromEntries(prefs.map((p) => [p.code, COLOR[p.region]]));
  const colorOf = (c) => color[c];
  const [W, H] = FRAME[sheet.orient];
  const box = el("div", "mapbox", "", [0, 0, W, H]);
  page.classList.add(sheet.orient, mode);
  page.appendChild(box);
  page.appendChild(el("footer", "credit", "キッズベース　｜　地図データ：Made with Natural Earth（南鳥島・沖ノ鳥島など、一部の小さな島は省略）"));

  box.insertAdjacentHTML("beforeend", mapSVG({ view: viewOf(sheet), mm: 1 / sheet.scale, parts: ["main", "izu"], colorOf }));

  // 別の わくの 島
  for (const inset of sheet.insets) {
    const r = sheet.boxes[inset.box], { view, k } = insetViewOf(sheet, inset);
    const e = el("div", "inset", `<p>${T(inset.title)}</p>`, r);
    e.appendChild(el("div", "inset-map", mapSVG({ view, mm: 1 / k, parts: [inset.part], colorOf, boost: 0.35, neighbors: false }), [0, INSET_HEAD, r[2], r[3] - INSET_HEAD]));
    for (const l of inset.labels || []) e.appendChild(el("span", "island", T(l.text), [(l.at[0] - view[0]) * k, INSET_HEAD + (l.at[1] - view[1]) * k]));
    box.appendChild(e);
  }

  // 小さい 島の 名前
  for (const l of sheet.islands || []) {
    const v = viewOf(sheet), at = ([x, y]) => [(x - v[0]) * sheet.scale, (y - v[1]) * sheet.scale], [x, y] = at(l.at);
    if (l.ring) { const m = MARKS[l.ring].box, [cx, cy] = at([(m[0] + m[2]) / 2, (m[1] + m[3]) / 2]); box.insertAdjacentHTML("beforeend", `<svg class="lines" viewBox="0 0 ${W} ${H}"><circle cx="${cx}" cy="${cy}" r=".45" fill="${INK}"/></svg>`); }
    box.appendChild(el("span", l.ring ? "island under" : "island", T(l.text), l.ring ? [x, y + (mode === "hira" ? 1.7 : 2.3), l.size[0]] : [x, y + 0.4]));
  }

  // 題名・地方の 色
  box.appendChild(el("header", "title", `<h1>${T(sheet.title)}</h1><p>${T(sheet.sub)}</p>`, sheet.boxes.title));
  if (sheet.boxes.legend) {
    const rs = REGIONS.filter((r) => prefs.some((p) => p.region === r.id));
    box.appendChild(el("div", "legend", `<p>${T("地方{ちほう}の 色{いろ}")}</p><ul>${rs.map((r) => `<li><i style="background:${r.color}"></i><span>${T(r.name)}</span></li>`).join("")}</ul>`, sheet.boxes.legend));
  }

  // 点線と 点（白い ふちを つけて、県の さかいめと まちがえない ように）
  const cards = LAYOUT[sheet.id];
  let lines = "", dots = "";
  for (const p of prefs) {
    const a = anchorOf(sheet, p.code), b = cards[p.code].to, c = deep(color[p.code]);
    const l = `x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"`;
    lines += `<line ${l} stroke="#fff" stroke-width=".95" stroke-linecap="round" opacity=".85"/><line ${l} stroke="${c}" stroke-width=".45" stroke-linecap="round" stroke-dasharray=".01 .95"/>`;
    dots += `<circle cx="${a[0]}" cy="${a[1]}" r=".95" fill="${c}" stroke="#fff" stroke-width=".35"/>`;
  }
  box.insertAdjacentHTML("beforeend", `<svg class="lines" viewBox="0 0 ${W} ${H}">${lines}${dots}</svg>`);

  // 四角：上に 県の 名前、下に 有名な もの 5つ（名物・たてもの・ぶんか・しぜん・たべもの）を 横に ならべる
  for (const p of prefs) {
    const items = [{ emoji: p.emoji, name: p.meibutsu }, ...PREFECTURE_FACTS[p.code]];
    const e = el("section", "card five", `<b>${T(p.kana)}</b><ul>${items.map((it) => `<li>${svgOf(it.emoji, 'class="ic"')}<span>${words(it.name)}</span></li>`).join("")}</ul>`, [...cards[p.code].at, sheet.card.w, sheet.card.h]);
    e.style.setProperty("--c", color[p.code]);
    e.style.setProperty("--d", deep(color[p.code]));
    box.appendChild(e);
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
  for (const x of it) while (x.k > LEAST && x.span.getBoundingClientRect().bottom > bottom) { x.k -= 0.02; x.span.style.fontSize = `${x.base * x.k}px`; }
  // 行の かわる ところを 固定する（PDF に する とき、わずかな 幅の ちがいで かわって しまう ため）
  for (const x of it) {
    const ws = [...x.span.querySelectorAll("i")], y = ws.map((i) => i.getBoundingClientRect().bottom);
    ws.forEach((w, n) => { if (n && y[n] > y[n - 1] + 3) w.before(document.createElement("br")); });
    x.span.style.whiteSpace = "nowrap"; x.span.style.maxWidth = "none";
  }
}

async function main() {
  const page = document.getElementById("page");
  const style = document.createElement("style");
  style.textContent = `@page { size: A4 ${sheet.orient}; margin: 0; }`;
  document.head.appendChild(style);
  draw(page);
  // 文字を 入れてから、字の かたち（フォント）が よみこまれるのを まつ
  await document.fonts.ready;
  page.querySelectorAll(".card").forEach(fitCard);
  document.body.dataset.ready = "1";
}
main();
