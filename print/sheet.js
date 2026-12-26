// 印刷用の地図を1枚かく。 print/sheet.html?id=japan-kanto&text=hira
//   id   … print/sheets.js の SHEETS の id
//   text … hira（ひらがな）/ furigana（漢字＋ふりがな）
// かき終わると body[data-ready] が付く（tools/build_prints.mjs はそれを待って PDF にする）。
import { toHTML } from "../js/core/text.js";
import { iconHTML } from "../js/core/icon.js";
import { PREFECTURES, REGIONS } from "../js/data/prefectures.js";
import { PREFECTURE_FACTS } from "../js/data/prefecture-facts.js";
import { PARTS, NEIGHBORS } from "../js/data/japan-map-print.js";
import { sheetById, SHEETS, PRINT_TEXTS } from "./sheets.js";

const q = new URLSearchParams(location.search);
const sheet = sheetById(q.get("id")) || SHEETS[0];
const mode = PRINT_TEXTS.some((t) => t.id === q.get("text")) ? q.get("text") : "hira";
const T = (s) => toHTML(s, mode);

// 県ごとの色（1つの地方の中で ぜんぶ ちがう色。カードの ふちと 同じ色にして、地図と カードを 色で むすぶ）
const PALETTE = ["#ffc9a8", "#bfe7a3", "#a8dcf5", "#d7c2f5", "#ffb8c9", "#fff0a0", "#a8e3d4", "#f7c6e9", "#cfd6f7"];
// 地図の色
const SEA = "#e2f2fb";
const OTHER_PREF = "#efeadf";  // ほかの地方の県
const FOREIGN = "#dcd8d1";     // まわりの国

/** 名前の位置を 手で なおす（地図の座標で ずらす）。[dx, dy] */
const LABEL_FIX = {};

const svgOf = (name, attrs) => iconHTML(name).replace(/^<span class="icon-svg">|<\/span>$/g, "").replace("<svg ", `<svg ${attrs} `);

function el(tag, cls, html = "") {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.innerHTML = html;
  return e;
}

/** 箱（box）の縦横比に合わせて、view を まわりに広げる */
function fitView([x0, y0, x1, y1], box, pad = 0.06) {
  let w = x1 - x0, h = y1 - y0;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  w *= 1 + pad * 2; h *= 1 + pad * 2;
  const r = box.width / box.height;
  if (w / h < r) w = h * r; else h = w / r;
  return [cx - w / 2, cy - h / 2, w, h];
}
const union = (boxes) => boxes.reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]);

/**
 * 地図の わく を1つ かく。
 *   box: 地図を入れる要素 / fit: 見せたい はんい [x0,y0,x1,y1]
 *   parts: かく部分（main など）/ colorOf(code) … null なら「ほかの地方」の色
 *   labels: [{ code, x, y, html }]  地図の上に重ねる HTML
 */
function drawFrame(box, { fit, parts, colorOf, labels = [], neighbors = true, boost = 0 }) {
  const rect = box.getBoundingClientRect();
  const view = fitView(fit, rect);
  let body = `<rect x="${view[0]}" y="${view[1]}" width="${view[2]}" height="${view[3]}" fill="${SEA}"/>`;
  if (neighbors) body += `<path d="${NEIGHBORS}" fill="${FOREIGN}"/>`;
  const mm = (view[2] / rect.width) * (96 / 25.4); // 紙の上の 1mm が 地図の座標で いくつか
  const stroke = mm * 0.3;
  for (const code of Object.keys(PARTS)) {
    const c = colorOf(code);
    for (const part of parts) {
      const p = PARTS[code][part];
      if (!p) continue;
      // boost：小さい島は 紙の上で boost mm の ふちを付けて 見えるように する
      if (boost) body += `<path d="${p.d}" fill="#7a6a58" stroke="#7a6a58" stroke-width="${mm * (boost + 0.6)}" stroke-linejoin="round"/><path d="${p.d}" fill="${c || OTHER_PREF}" stroke="${c || OTHER_PREF}" stroke-width="${mm * boost}" stroke-linejoin="round"/>`;
      else body += `<path d="${p.d}" fill="${c || OTHER_PREF}" fill-rule="evenodd" stroke="${c ? "#7a6a58" : "#c9bfae"}" stroke-width="${stroke}" stroke-linejoin="round"/>`;
    }
  }
  box.innerHTML = `<svg class="map" viewBox="${view.join(" ")}" preserveAspectRatio="none">${body}</svg>`;
  for (const l of labels) {
    const e = el("div", "pin", l.html);
    e.style.left = `${((l.x - view[0]) / view[2]) * 100}%`;
    e.style.top = `${((l.y - view[1]) / view[3]) * 100}%`;
    box.appendChild(e);
  }
}

function regionSheet(page) {
  const region = REGIONS.find((r) => r.id === sheet.region);
  const prefs = PREFECTURES.filter((p) => p.region === region.id);
  const color = Object.fromEntries(prefs.map((p, i) => [p.code, PALETTE[i % PALETTE.length]]));
  page.classList.add(sheet.orient, "region");

  page.appendChild(el("header", "title", `<h1>${T(region.name + " 地方{ちほう}")}</h1><p>${T("県{けん}の 名前{なまえ}と、有名{ゆうめい}な もの")}</p>`));
  const main = el("div", "body");
  const mapBox = el("div", "mapbox");
  const cards = el("div", "cards");
  cards.style.setProperty("--n", prefs.length);
  main.append(mapBox, cards);
  page.appendChild(main);
  page.appendChild(el("footer", "credit", "キッズベース　｜　地図データ：Made with Natural Earth（一部の小さな島は省略）"));

  // カード
  for (const p of prefs) {
    const facts = PREFECTURE_FACTS[p.code] || [];
    const c = el("section", "card");
    c.style.setProperty("--c", color[p.code]);
    c.innerHTML = `
      <div class="head"><h2 class="fit">${T(p.kana)}</h2><div class="meibutsu">${svgOf(p.emoji, 'class="ic"')}<span class="fit">${T(p.meibutsu)}</span></div></div>
      <ul class="facts">${facts.map((f) => `<li>${svgOf(f.emoji, 'class="ic"')}<span class="fit">${T(f.name)}</span></li>`).join("")}</ul>`;
    cards.appendChild(c);
  }

  // 地図
  const codes = prefs.map((p) => p.code);
  const fit = union(codes.map((c) => PARTS[c].main.box));
  const labels = prefs.map((p) => {
    const [x, y] = PARTS[p.code].main.label;
    const [dx, dy] = LABEL_FIX[p.code] || [0, 0];
    return { code: p.code, x: x + dx, y: y + dy, html: `${svgOf(p.emoji, 'class="ic"')}<b>${T(p.kana)}</b>` };
  });
  drawFrame(mapBox, { fit, parts: ["main", "izu"], colorOf: (c) => color[c] || null, labels });

  // 東京都の 島（伊豆諸島・小笠原諸島）は わくの中に（島が とても 小さいので、ふちを 太くして 見えるように する）
  if (codes.includes("13")) {
    const inset = el("div", "inset");
    inset.innerHTML = `<p>${T("東京都{とうきょうと}の 島{しま}")}</p>`;
    const row = el("div", "inset-row");
    inset.appendChild(row);
    mapBox.appendChild(inset);
    const boxes = [];
    for (const [part, name] of [["izu", "伊豆{いず} 諸島{しょとう}"], ["ogasawara", "小笠原{おがさわら} 諸島{しょとう}"]]) {
      const col = el("div", "inset-col", `<span>${T(name)}</span>`);
      const ib = el("div", "inset-map");
      col.appendChild(ib);
      row.appendChild(col);
      boxes.push([ib, part]);
    }
    for (const [ib, part] of boxes) {
      drawFrame(ib, { fit: PARTS["13"][part].box, parts: [part], colorOf: (c) => (c === "13" ? color["13"] : null), neighbors: false, boost: 0.9 });
    }
  }
}

/** 箱に 入りきらない 文字（.fit）は、入るまで 少しずつ 小さく する（いちばん 小さくて 7わり） */
function shrinkToFit(root) {
  for (const e of root.querySelectorAll(".fit")) {
    const base = parseFloat(getComputedStyle(e).fontSize);
    for (let k = 1; k >= 0.7 && e.scrollWidth > e.clientWidth + 0.5; k -= 0.05) e.style.fontSize = `${base * k}px`;
  }
}

async function main() {
  const page = document.getElementById("page");
  document.documentElement.dataset.text = mode;
  const style = document.createElement("style");
  style.textContent = `@page { size: A4 ${sheet.orient}; margin: 0; }`;
  document.head.appendChild(style);
  await document.fonts.ready;
  if (sheet.kind === "region") regionSheet(page);
  await document.fonts.ready;
  shrinkToFit(page);
  document.body.dataset.ready = "1";
}
main();
