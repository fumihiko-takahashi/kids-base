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

const svgOf = (name, attrs) => iconHTML(name).replace(/^<span class="icon-svg">|<\/span>$/g, "").replace("<svg ", `<svg ${attrs} `);
const PX_PER_MM = 96 / 25.4;

function el(tag, cls, html = "") {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.innerHTML = html;
  return e;
}

/** 箱（box）の縦横比に合わせて、view を まわりに広げる */
function fitView([x0, y0, x1, y1], box, pad = 0.04) {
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
 * かえす もの：{ view, wmm, hmm, toMM(x, y) }（地図の座標 → 箱の左上からの mm）
 */
function drawFrame(box, { fit, parts, colorOf, neighbors = true, boost = 0 }) {
  const rect = box.getBoundingClientRect();
  const view = fitView(fit, rect);
  let body = `<rect x="${view[0]}" y="${view[1]}" width="${view[2]}" height="${view[3]}" fill="${SEA}"/>`;
  if (neighbors) body += `<path d="${NEIGHBORS}" fill="${FOREIGN}"/>`;
  const mm = (view[2] / rect.width) * PX_PER_MM; // 紙の上の 1mm が 地図の座標で いくつか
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
  const wmm = rect.width / PX_PER_MM, hmm = rect.height / PX_PER_MM;
  return { view, wmm, hmm, toMM: (x, y) => [((x - view[0]) / view[2]) * wmm, ((y - view[1]) / view[3]) * hmm] };
}

/**
 * 県の形を こまかい ます目（1mm に RES ます）に して、
 * 「この 四角は ぜんぶ ○○県の 中か」「どの県にも かかって いないか」を すぐ しらべられる ように する。
 */
const RES = 2;
function makeGrid(frame, codes, part = "main") {
  const W = Math.ceil(frame.wmm * RES), H = Math.ceil(frame.hmm * RES);
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  const [vx, vy, vw, vh] = frame.view;
  g.setTransform(W / vw, 0, 0, H / vh, (-vx * W) / vw, (-vy * H) / vh);
  codes.forEach((code, i) => {
    g.fillStyle = `rgb(${i + 1},0,0)`;
    g.fill(new Path2D(PARTS[code][part].d), "evenodd");
  });
  const px = g.getImageData(0, 0, W, H).data;
  // 県ごと と「どこかの県」の 足しあわせ表（summed-area table）
  const sats = codes.map(() => new Int32Array((W + 1) * (H + 1)));
  const any = new Int32Array((W + 1) * (H + 1));
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 4, a = px[o + 3], k = a === 255 ? px[o] - 1 : -1;
      const j = (y + 1) * (W + 1) + x + 1, up = y * (W + 1) + x + 1, lf = j - 1, ul = up - 1;
      for (let i = 0; i < sats.length; i++) sats[i][j] = (k === i ? 1 : 0) + sats[i][up] + sats[i][lf] - sats[i][ul];
      any[j] = (a > 0 ? 1 : 0) + any[up] + any[lf] - any[ul];
    }
  }
  const sum = (t, [x0, y0, x1, y1]) => {
    const a = Math.max(0, Math.floor(x0 * RES)), b = Math.max(0, Math.floor(y0 * RES));
    const c = Math.min(W, Math.ceil(x1 * RES)), d = Math.min(H, Math.ceil(y1 * RES));
    if (c <= a || d <= b) return { n: 0, area: 0 };
    return { n: t[d * (W + 1) + c] - t[b * (W + 1) + c] - t[d * (W + 1) + a] + t[b * (W + 1) + a], area: (c - a) * (d - b) };
  };
  return {
    /** 四角 r が ぜんぶ codes[i] の 中 */
    inside: (i, r) => { const s = sum(sats[i], r); return s.area > 0 && s.n === s.area; },
    /** 四角 r に かかる 県の ます目の かず */
    covered: (r) => sum(any, r).n,
  };
}

const overlaps = (a, b, gap = 0) => a[0] < b[2] + gap && b[0] < a[2] + gap && a[1] < b[3] + gap && b[1] < a[3] + gap;
const grow = (r, m) => [r[0] - m, r[1] - m, r[2] + m, r[3] + m];
const sizeMM = (e) => { const r = e.getBoundingClientRect(); return [r.width / PX_PER_MM, r.height / PX_PER_MM]; };
function putAt(e, [x0, y0]) { e.style.left = `${x0}mm`; e.style.top = `${y0}mm`; e.style.visibility = ""; }

/** 四隅のうち、県に いちばん かからない 隅（taken と かさならない もの） */
function freeCorner(grid, frame, [w, h], taken, m = 2.5) {
  const cands = [[m, m], [frame.wmm - w - m, m], [m, frame.hmm - h - m], [frame.wmm - w - m, frame.hmm - h - m]].map(([x, y]) => [x, y, x + w, y + h]);
  return cands.filter((r) => !taken.some((t) => overlaps(r, t, 1))).sort((a, b) => grid.covered(a) - grid.covered(b))[0];
}

/**
 * 県の 中に 名前・名物・ものしりを ならべる。入りきらない ものは、近くの 海などに ふきだしで まとめて 線で むすぶ。
 *   prefs: [{ code, color, name, items: [{ html, cls }] }]
 */
function layoutItems(mapBox, frame, grid, prefs, taken) {
  const placed = [...taken];
  const layer = el("div", "items");
  const lines = [];
  mapBox.appendChild(layer);
  const M = 0.8;                       // 県の さかいめ・ほかの 絵との すきま（mm）
  const ST = 1;                        // さがす ときの きざみ（mm）
  const edge = [1.5, 1.5, frame.wmm - 1.5, frame.hmm - 1.5];
  const inView = (r) => r[0] >= edge[0] && r[1] >= edge[1] && r[2] <= edge[2] && r[3] <= edge[3];
  const center = (r) => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  /** 四角 r の 中に 置けるか（県 i の 中・ほかと かさならない）。i < 0 は「どの県にも かからない」 */
  const ok = (i, r, gap, tol = 0) => inView(r) && (i >= 0 ? grid.inside(i, grow(r, M - tol)) : !grid.covered(grow(r, M))) && !placed.some((q) => overlaps(r, q, gap));
  /**
   * e の 形（variants）ごとに、置ける 場所を ぜんぶ あつめる。
   *   variant: { cls, pen: 小さい 形などに つける おもみ（mm）, tol: 県から はみ出して よい はば（mm） }
   *   かえす もの：[{ r, cls, pen }]
   */
  function spots(e, variants, area, test, others) {
    const out = [];
    for (const { cls, pen = 0, tol = 0 } of variants) {
      e.className = cls;
      const [w, h] = sizeMM(e);
      for (let y = area[1] - tol; y <= area[3] - h + tol; y += ST) {
        for (let x = area[0] - tol; x <= area[2] - w + tol; x += ST) {
          const r = [x, y, x + w, y + h];
          if (test(r, tol) && !others.some((q) => overlaps(r, q, M))) out.push({ r, cls, pen });
        }
      }
    }
    return out;
  }
  const best = (list, score) => list.reduce((b, c) => { const s = score(c.r) + c.pen; return !b || s < b.s ? { ...c, s } : b; }, null);
  function commit(e, spot) { e.className = spot.cls; putAt(e, spot.r); placed.push(spot.r); return spot.r; }
  const hidden = (html) => { const e = el("div", "", html); e.style.visibility = "hidden"; layer.appendChild(e); return e; };

  /** ものしりを ちらばる ように ならべる（others に おいた ものを たして いく）。おけた もの と おけなかった もの */
  function placeFacts(i, facts, area, others, els) {
    const mine = others.slice(-1);
    const done = [], rest = [];
    facts.forEach((it, k) => {
      const sp = best(spots(els[k], it.variants, area, (r, tol) => ok(i, r, M, tol), others),
        (r) => -Math.min(...mine.map((q) => dist(center(r), center(q)))));
      if (sp) { others.push(sp.r); mine.push(sp.r); done.push([k, sp]); } else rest.push(k);
    });
    return { done, rest };
  }

  const overflow = [];
  prefs.forEach((p, i) => {
    const part = PARTS[p.code].main;
    const pole = frame.toMM(part.label[0], part.label[1]);
    const area = [...frame.toMM(part.box[0], part.box[1]), ...frame.toMM(part.box[2], part.box[3])];
    p.pole = pole;
    const [head, ...facts] = p.items;
    const headEl = hidden(head.html);
    const factEls = facts.map((it) => hidden(it.html));
    // 名前の 箱の 候補（まんなかに 近い じゅんに、はなれた ものを 10こ まで）を ためして、
    // ものしりが いちばん 多く 県の 中に 入る ものを えらぶ
    const all = spots(headEl, head.variants, area, (r, tol) => ok(i, r, M, tol), placed)
      .map((c) => ({ ...c, s: dist(center(c.r), pole) + c.pen })).sort((a, b) => a.s - b.s);
    const cands = [];
    for (const c of all) {
      if (cands.length >= 10) break;
      if (cands.every((d) => dist(center(d.r), center(c.r)) > 4 || d.cls !== c.cls)) cands.push(c);
    }
    let pick = null;
    for (const c of cands) {
      const trial = placeFacts(i, facts, area, [...placed, c.r], factEls);
      const n = trial.done.length;
      if (!pick || n > pick.n || (n === pick.n && c.s < pick.c.s)) pick = { c, n };
    }
    const rest = [];
    if (pick) {
      p.headBox = commit(headEl, pick.c);
      if (pick.c.cls.includes(" n")) rest.push({ ...head, variants: [{ cls: "it head" }] }); // 名前だけ おいた ときは 名物を ふきだしへ
    } else { headEl.remove(); rest.push(head); }
    const { done, rest: left } = placeFacts(i, facts, area, placed, factEls);
    for (const [k, sp] of done) { factEls[k].className = sp.cls; putAt(factEls[k], sp.r); }
    for (const k of left) { factEls[k].remove(); rest.push(facts[k]); }
    if (rest.length) overflow.push({ p, rest });
  });

  // ふきだしの 場所さがし
  function search(e, variants, area, test, score) {
    const sp = best(spots(e, variants, area, test, []), score);
    return sp && commit(e, sp);
  }

  // ふきだし（県に かからない ところで、県の まんなかに いちばん 近い ところ）。中身は 1だん か 2だん
  overflow.sort((a, b) => b.rest.length - a.rest.length);
  for (const { p, rest } of overflow) {
    const e = el("div", "", `<h3>${p.name}</h3><div class="row">${rest.map((it) => `<div class="${it.variants[0].cls}">${it.html}</div>`).join("")}</div>`);
    e.style.setProperty("--c", p.color);
    e.style.visibility = "hidden";
    layer.appendChild(e);
    const cols = [...new Set([rest.length, Math.ceil(rest.length / 2)])];
    const variants = cols.map((c) => ({ cls: `callout c${c}` }));
    const best = search(e, variants, edge, (r) => ok(-1, r, 1.5), (r) => dist(center(r), p.pole));
    if (!best) { e.remove(); console.error(`ふきだしを おく ところが ない: ${p.code}`); continue; }
    // 線：県の 名前（なければ まんなか）から ふきだしの いちばん 近い ところへ
    const a = p.headBox ? center(p.headBox) : p.pole;
    const b = [Math.max(best[0], Math.min(a[0], best[2])), Math.max(best[1], Math.min(a[1], best[3]))];
    lines.push({ a, b });
  }
  const svg = `<svg class="lines" viewBox="0 0 ${frame.wmm} ${frame.hmm}">${lines.map(({ a, b }) =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#7a6a58" stroke-width=".45" stroke-dasharray="1.2 .8"/><circle cx="${a[0]}" cy="${a[1]}" r=".9" fill="#7a6a58"/>`).join("")}</svg>`;
  layer.insertAdjacentHTML("afterbegin", svg);
}

async function regionSheet(page) {
  const region = REGIONS.find((r) => r.id === sheet.region);
  const prefs = PREFECTURES.filter((p) => p.region === region.id);
  const codes = prefs.map((p) => p.code);
  const color = Object.fromEntries(prefs.map((p, i) => [p.code, PALETTE[i % PALETTE.length]]));
  page.classList.add(sheet.orient, "region");

  // 文字の 大きさを はかってから ならべるので、さきに 字の かたち（フォント）を よみこむ
  const all = prefs.flatMap((p) => [p.kana, p.meibutsu, ...(PREFECTURE_FACTS[p.code] || []).map((f) => f.name)]).concat(region.name + " 地方{ちほう}", "県{けん}の 名前{なまえ}と、有名{ゆうめい}な もの", "東京都{とうきょうと}の 島{しま} 伊豆{いず} 諸島{しょとう} 小笠原{おがさわら} 諸島{しょとう}");
  const text = all.map((s) => T(s).replace(/<[^>]+>/g, "")).join("");
  await Promise.all(["500", "800"].map((w) => document.fonts.load(`${w} 16px "M PLUS Rounded 1c"`, text)));

  const mapBox = el("div", "mapbox");
  page.appendChild(mapBox);
  page.appendChild(el("footer", "credit", "キッズベース　｜　地図データ：Made with Natural Earth（一部の小さな島は省略）"));

  const frame = drawFrame(mapBox, { fit: union(codes.map((c) => PARTS[c].main.box)), parts: ["main", "izu"], colorOf: (c) => color[c] || null });
  const grid = makeGrid(frame, codes);
  const taken = [];

  // 題名（県に かからない 隅）
  const title = el("header", "title", `<h1>${T(region.name + " 地方{ちほう}")}</h1><p>${T("県{けん}の 名前{なまえ}と、有名{ゆうめい}な もの")}</p>`);
  mapBox.appendChild(title);
  const tr = freeCorner(grid, frame, sizeMM(title), taken);
  putAt(title, tr);
  taken.push(tr);

  // 東京都の 島（伊豆諸島・小笠原諸島）は わくの中に（島が とても 小さいので、ふちを 太くして 見えるように する）
  if (codes.includes("13")) {
    const inset = el("div", "inset");
    inset.innerHTML = `<p>${T("東京都{とうきょうと}の 島{しま}")}</p>`;
    const row = el("div", "inset-row");
    inset.appendChild(row);
    mapBox.appendChild(inset);
    const ir = freeCorner(grid, frame, sizeMM(inset), taken);
    putAt(inset, ir);
    taken.push(ir);
    for (const [part, name] of [["izu", "伊豆{いず} 諸島{しょとう}"], ["ogasawara", "小笠原{おがさわら} 諸島{しょとう}"]]) {
      const col = el("div", "inset-col", `<span>${T(name)}</span>`);
      const ib = el("div", "inset-map");
      col.appendChild(ib);
      row.appendChild(col);
      drawFrame(ib, { fit: PARTS["13"][part].box, parts: [part], colorOf: (c) => (c === "13" ? color["13"] : null), neighbors: false, boost: 0.9 });
    }
  }

  // 県ごとの 名前・名物・ものしり
  const item = (icon, label) => `${svgOf(icon, 'class="ic"')}<span>${T(label)}</span>`;
  layoutItems(mapBox, frame, grid, prefs.map((p) => ({
    code: p.code,
    color: color[p.code],
    name: T(p.kana),
    items: [
      // 名前と 名物は ひとつの 箱（たて長 か よこ長）
      { variants: [{ cls: "it head v", tol: 1.5 }, { cls: "it head h", tol: 1.5 }, { cls: "it head v s", tol: 1.5, pen: 25 }, { cls: "it head h s", tol: 1.5, pen: 25 }, { cls: "it head n", tol: 1.5, pen: 60 }], html: `${svgOf(p.emoji, 'class="ic"')}<div class="t"><b>${T(p.kana)}</b><span>${T(p.meibutsu)}</span></div>` },
      ...(PREFECTURE_FACTS[p.code] || []).map((f) => ({ variants: [{ cls: "it fact v" }, { cls: "it fact h" }, { cls: "it fact v s", pen: 3 }, { cls: "it fact h s", pen: 3 }], html: item(f.emoji, f.name) })),
    ],
  })), taken);
}

async function main() {
  const page = document.getElementById("page");
  document.documentElement.dataset.text = mode;
  const style = document.createElement("style");
  style.textContent = `@page { size: A4 ${sheet.orient}; margin: 0; }`;
  document.head.appendChild(style);
  await document.fonts.ready;
  if (sheet.kind === "region") await regionSheet(page);
  await document.fonts.ready;
  document.body.dataset.ready = "1";
}
main();
