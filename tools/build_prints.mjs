// 印刷用の地図（print/sheet.html）を PDF にして downloads/ に保存する。
//
// 使い方:
//   NODE_PATH=$(npm root -g) node tools/build_prints.mjs            … ぜんぶ
//   NODE_PATH=$(npm root -g) node tools/build_prints.mjs japan  … 1枚だけ（ひらがな・ふりがなの両方）
//   --png <dir> を付けると、見て確かめる用の画像も <dir> に書く
//
// Playwright（Chromium）を使う。文字は Google Fonts の M PLUS Rounded 1c（OFL）を読み込み、PDF に埋め込む。
// 見本の画像（downloads/thumbs/*.jpg。ダウンロードのページで使う）も作る。
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "downloads");
const THUMBS = path.join(OUT, "thumbs");
const { SHEETS, textsOf, pdfName } = await import(path.join(ROOT, "print/sheets.js"));
const { thumbFile } = await import(path.join(ROOT, "js/data/prints.js"));

const args = process.argv.slice(2);
let pngDir = null;
const ids = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--png") pngDir = args[++i];
  else ids.push(args[i]);
}
const targets = ids.length ? SHEETS.filter((s) => ids.includes(s.id)) : SHEETS;
if (ids.length && targets.length !== ids.length) {
  console.error("知らない id:", ids.filter((id) => !SHEETS.some((s) => s.id === id)).join(", "));
  process.exit(1);
}

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": TYPES[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

fs.mkdirSync(THUMBS, { recursive: true });
if (pngDir) fs.mkdirSync(pngDir, { recursive: true });
const browser = await chromium.launch();
let failed = false;
try {
  for (const sheet of targets) {
    for (const t of textsOf(sheet)) {
      const page = await browser.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
      await page.emulateMedia({ media: "print" });
      await page.goto(`${base}/print/sheet.html?id=${sheet.id}&text=${t.id}`);
      await page.waitForSelector("body[data-ready]", { timeout: 30000 });
      // 位置で しらべる：文字や 絵が 四角・わくから はみ出して いないか、四角どうしが 重なって いないか、文字が 小さすぎないか
      const over = await page.evaluate(({ detail, blank }) => {
        const bad = [], R = (e) => e.getBoundingClientRect(), MM = 96 / 25.4;
        const out = (q, r) => q.left < r.left - 0.5 || q.right > r.right + 0.5 || q.top < r.top - 0.5 || q.bottom > r.bottom + 0.5;
        const hit = (a, b, m = 0) => a.left < b.right - m && b.left < a.right - m && a.top < b.bottom - m && b.top < a.bottom - m;
        const nameOf = (e) => (e.querySelector?.("b") || e).textContent.trim().slice(0, 30);
        // 文字の よこは じっさいの 文字の はば、たては 行の 高さで しらべる
        const inkRect = (e) => { const g = document.createRange(); g.selectNodeContents(e); const q = g.getBoundingClientRect(), r = R(e); return { left: q.left, right: q.right, top: r.top, bottom: r.bottom }; };
        for (const box of document.querySelectorAll(".page, .title, .inset, .card, .panel, .quiz, .legend")) {
          for (const e of box.querySelectorAll("h1, h2, p, span, b, li")) if (e.textContent && out(inkRect(e), R(box))) bad.push(`はみ出し: ${e.textContent.trim()}（${box.className}）`);
          for (const e of box.querySelectorAll("svg.ic, .shape, em")) if (out(R(e), R(box))) bad.push(`はみ出し: 絵・番号（${nameOf(box)}）`);
        }
        // 四角の 中：となりの 名前・上下の 行・見出しの 番号や 形と 重ならないか
        for (const u of document.querySelectorAll(".five ul")) { const w = [...u.querySelectorAll("span")].map(inkRect); w.forEach((q, i) => { if (i && q.left < w[i - 1].right + 0.25 * MM) bad.push(`文字が となりと くっつく: ${u.textContent.trim()}`); }); }
        for (const e of document.querySelectorAll(".legend li b, .legend li span")) { const q = inkRect(e), r = R(e.parentElement); if (q.left < r.left - 0.5 || q.right > r.right + 0.5) bad.push(`凡例の 文字が となりに 出る: ${e.textContent.trim()}`); }
        for (const u of document.querySelectorAll(".card.detail ul")) { const w = [...u.children].map(R); w.forEach((q, i) => { if (i && q.top < w[i - 1].bottom - 0.5) bad.push(`行が 重なる: ${u.children[i].textContent.trim()}`); if (q.bottom > R(u).bottom + 0.5 || w[0].top < R(u).top - 0.5) bad.push(`行が はみ出す: ${nameOf(u.parentElement)}`); }); }
        for (const b of document.querySelectorAll(".card b")) { const n = b.querySelector(".nm"); if (n.textContent) for (const e of b.querySelectorAll("em, .shape path")) if (hit(inkRect(n), R(e), 1)) bad.push(`見出しの 重なり: ${nameOf(b)}`); }
        // ふりがなは 行の 外に はみ出して 書かれるので、べつに しらべる
        for (const rt of document.querySelectorAll(".card rt, .panel rt")) { const top = R(rt).top + parseFloat(getComputedStyle(rt).fontSize) * 0.2, c = R(rt.closest(".card, .panel")); /* 0.2：字の 上の 余白 */ if (top < c.top + 0.35 * MM) bad.push(`ふりがなが 切れる: ${nameOf(rt.closest(".card, .panel"))}`); }
        const tops = [...document.querySelectorAll(".mapbox > .card, .title, .inset, .quiz, .legend, .mapbox > .island")], panels = [...document.querySelectorAll(".panel")];
        for (const [xs, ys] of [[tops, tops], [panels, panels], [panels, tops.filter((e) => !e.matches(".card"))]]) xs.forEach((x, i) => ys.forEach((y, j) => { if ((xs !== ys || i < j) && hit(R(x), R(y))) bad.push(`重なり: ${nameOf(x)} ／ ${nameOf(y)}`); }));
        for (const c of document.querySelectorAll(".mapbox > .card")) if (panels.length && !panels.some((p) => !out(R(c), R(p)))) bad.push(`地方の わくから 出て いる: ${nameOf(c)}`);
        for (const e of tops.concat(panels)) if (out(R(e), R(document.querySelector(".mapbox")))) bad.push(`紙から はみ出す: ${nameOf(e)}`);
        // 地図の 番号と 名前：ほかの 県の 番号・名前や、四角・わくと 重ならないか
        const no = [...document.querySelectorAll("circle.no")], nm = [...document.querySelectorAll(".pn")].map((e) => { const r = R(e), m = r.height * 0.18; return { left: r.left, right: r.right, top: r.top + m, bottom: r.bottom - m, t: e.textContent }; });
        const covers = [...document.querySelectorAll(".mapbox > .card, .panel, .title, .locator, .quiz, .legend")];
        nm.forEach((a, i) => { nm.forEach((b, j) => { if (i < j && hit(a, b, 0.5)) bad.push(`名前の 重なり: ${a.t}／${b.t}`); }); no.forEach((c) => { if (hit(a, R(c), 0.5)) bad.push(`名前と 番号の 重なり: ${a.t}／${c.nextSibling.textContent}`); }); covers.forEach((c) => { if (hit(a, R(c))) bad.push(`名前が わくに 重なる: ${a.t}`); }); });
        no.forEach((a, i) => { const p = R(a); no.forEach((b, j) => { const q = R(b); if (i < j && Math.hypot(p.x - q.x, p.y - q.y) < p.width) bad.push(`番号の 重なり: ${a.nextSibling.textContent}／${b.nextSibling.textContent}`); }); covers.forEach((c) => { if (hit(p, R(c))) bad.push(`番号が わくに 重なる: ${a.nextSibling.textContent}`); }); });
        // 文字の 大きさ：全国の 地図は A1・A2 に 大きくして 刷る つもり（A1 は 2.8倍）。地方の 地図は A4 でも 読める こと
        for (const [q, least] of detail ? [[".card b", 3.4], [".card li span", 2.4], [".card li p", 1.95]] : [[".card b", 2.1], [".card li span", 0.8]]) for (const e of document.querySelectorAll(q)) { const s = parseFloat(getComputedStyle(e).fontSize) / MM; if (s < least) bad.push(`文字が 小さい（${s.toFixed(2)}mm）: ${e.textContent.trim()}`); }
        if (!blank) for (const e of document.querySelectorAll(".card")) if (e.querySelectorAll("li .ic").length !== 5) bad.push(`絵が 5つ ない: ${nameOf(e)}`);
        if (document.querySelectorAll(".card").length !== no.length) bad.push("四角と 番号の かずが ちがう");
        return [...new Set(bad)];
      }, { detail: !!sheet.detail, blank: !!sheet.blank });
      // 番号の 丸の まん中が、その 県の 中に あるか・陸が 四角に かくれて いないかは page の 中の 地図で しらべる
      over.push(...await page.evaluate(async (id) => {
        const { sheetById, placesOf, viewOf, anchorOf, panelRect, cardsOf, insetViewOf, INSET_HEAD } = await import("/print/sheets.js");
        const s = sheetById(id), world = s.set.id === "world", PARTS = s.set.parts, v = viewOf(s), bad = [], ns = "http://www.w3.org/2000/svg", svg = document.body.appendChild(document.createElementNS(ns, "svg"));
        const to = ([x, y]) => new DOMPoint(v[0] + x / s.scale, v[1] + y / s.scale);
        const rects = [...(s.panels ? s.panels.map((p) => panelRect(s, p)) : Object.values(cardsOf(s)).map((a) => [...a, s.card.w, s.card.h])), ...Object.values(s.boxes)];
        const kanji = (p) => p.name.replace(/\{.*?\}/g, ""), rings = (d) => d.match(/M[^M]+/g).map((t) => { const n = t.match(/-?[\d.]+/g).map(Number), o = []; for (let i = 0; i < n.length; i += 2) o.push([n[i], n[i + 1]]); return o; });
        const inRing = ([x, y], r) => r.reduce((c, [ax, ay], i) => { const [bx, by] = r[(i || r.length) - 1]; return (ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !c : c; }, false);
        // 省いて よい 無人島（伊豆諸島の 鳥島・孀婦岩）。紙の credit に「鳥島は 省略」と 書いて ある
        const SKIP = { "13": (y) => y > 900 };
        // 別の わくの 島：わくから 出て いないか。本土の 地図に ない 県（沖縄）は、番号が 県の 島の そばに あるか
        for (const inset of s.insets || []) {
          const { view, k } = insetViewOf(s, inset), [bx, by] = s.boxes[inset.box];
          for (const p of placesOf(s)) {
            if (!PARTS[p.code][inset.part]) continue;
            const pts = rings(PARTS[p.code][inset.part].d).flat();
            if (pts.some(([x, y]) => x < view[0] + 0.3 / k || x > view[0] + view[2] - 0.3 / k || y < view[1] + 0.3 / k || y > view[1] + view[3] - 0.3 / k)) bad.push(`島が わくから 出て いる: ${kanji(p)}（${inset.part}）`);
            if (PARTS[p.code].main) continue;
            const [ax, ay] = anchorOf(s, p.code), near = Math.min(...pts.map(([x, y]) => Math.hypot(bx + (x - view[0]) * k - ax, by + INSET_HEAD + (y - view[1]) * k - ay)));
            if (near > s.mark.r + 2.5) bad.push(`番号が 県の 島から 遠い: ${kanji(p)}（${near.toFixed(1)}mm）`);
          }
        }
        // 湖の 上に 番号が ないか
        for (const p of placesOf(s)) for (const l of Object.values(s.set.lakes || {})) if (l.code === p.code) { const q = to(anchorOf(s, p.code)); if (rings(l.d).some((r) => inRing([q.x, q.y], r))) bad.push(`番号が 湖の 上: ${kanji(p)}`); }
        for (const p of placesOf(s)) for (const part of s.parts || ["main", "izu"]) {
          if (!PARTS[p.code][part]) continue;
          const e = svg.appendChild(document.createElementNS(ns, "path")); e.setAttribute("d", PARTS[p.code][part].d);
          if (part === "main" && !e.isPointInFill(to(anchorOf(s, p.code)))) {
            // 世界の 小さい 国は、国が かくれない ように 番号を すぐ となりに 置いて よい（ほかの 国の 上には 置かない）
            const q = to(anchorOf(s, p.code)), far = Math.min(...rings(PARTS[p.code].main.d).flat().map(([x, y]) => Math.hypot(x - q.x, y - q.y))) * s.scale;
            if (!world) bad.push(`番号が 県の 外: ${kanji(p)}`);
            else if (far > s.mark.r + 1) bad.push(`番号が 国から 遠い: ${kanji(p)}（${far.toFixed(1)}mm）`);
            else for (const d of [...Object.values(PARTS).map((o) => o.main.d), ...Object.values(s.set.others).flat()]) { e.setAttribute("d", d); if (e.isPointInFill(q)) bad.push(`番号が ほかの 国の 上: ${kanji(p)}`); }
          }
          if (s.cut?.includes(p.code)) continue; // 紙の はしで 切れて よい 国
          for (const ring of rings(PARTS[p.code][part].d)) {
            if (SKIP[p.code]?.(ring[0][1])) continue;
            const pt = ring.map(([x, y]) => [(x - v[0]) * s.scale, (y - v[1]) * s.scale]);
            if (s.detail && world && pt.some(([x]) => x < 88 || x > 195)) { bad.push(`国が 地図の はしで 切れる: ${kanji(p)} ${pt[0].map((q) => q.toFixed(1))}`); continue; }
            if (rects.some((r) => pt.some(([x, y]) => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3]))) bad.push(`陸や 島が わくに かくれる: ${kanji(p)} ${pt[0].map((q) => q.toFixed(1))}（地図の 座標 ${ring[0]}）`);
          }
        }
        // 世界：番号が 湖の 上に ないか。番号・名前が 日本の 陸や、ほかの 国の 島を かくして いないか
        if (world) {
          const e = svg.appendChild(document.createElementNS(ns, "path")); e.setAttribute("d", s.set.lakesPath);
          for (const p of placesOf(s)) if (e.isPointInFill(to(anchorOf(s, p.code)))) bad.push(`番号が 湖の 上: ${kanji(p)}`);
          const MM = 96 / 25.4, m = document.querySelector(".mapbox").getBoundingClientRect();
          const labels = [...document.querySelectorAll(".pn, circle.no")].map((t) => { const r = t.getBoundingClientRect(), cut = t.matches(".pn") ? r.height * 0.14 : 0; return { t: t.matches(".pn") ? t.textContent : t.nextSibling.textContent, x0: (r.left - m.left) / MM, x1: (r.right - m.left) / MM, y0: (r.top + cut - m.top) / MM, y1: (r.bottom - cut - m.top) / MM }; });
          const CHONGMING = "1478.5,-324.5"; // 長江の 口の 島（崇明島）。大陸に くっついて 見えるので、「韓国」の 名前の 下に なって よい
          const under = ([x, y], l) => x > l.x0 && x < l.x1 && y > l.y0 && y < l.y1;
          for (const p of placesOf(s)) for (const ring of rings(PARTS[p.code].main.d)) {
            const pt = ring.map(([x, y]) => [(x - v[0]) * s.scale, (y - v[1]) * s.scale]);
            if (p.code === "JPN") for (const l of labels) { if (pt.some((q) => under(q, l))) bad.push(`日本の 陸や 島が 文字に かくれる: ${l.t} ${pt[0].map((q) => q.toFixed(1))}`); }
            // ほかの 国：0.5mm より 大きい 島の 半分から 上が かくれて いないか
            else if (!(p.code === "CHN" && ring[0].join() === CHONGMING) && Math.max(...[0, 1].map((k) => Math.max(...pt.map((q) => q[k])) - Math.min(...pt.map((q) => q[k])))) > 0.5 && pt.filter((q) => labels.some((l) => under(q, l))).length > pt.length / 2) bad.push(`島が 文字に かくれる: ${kanji(p)} ${pt[0].map((q) => q.toFixed(1))}（地図の 座標 ${ring[0]}）`);
          }
        }
        // 世界の 1枚の 地図：ほかの 国の 大きな 陸も かくさない
        if (world && s.panels) for (const ring of Object.values(s.set.others).flat().flatMap(rings)) if (ring.some(([x, y]) => rects.some((r) => { const a = (x - v[0]) * s.scale, b = (y - v[1]) * s.scale; return a > r[0] && a < r[0] + r[2] && b > r[1] && b < r[1] + r[3]; }))) bad.push(`ほかの 国の 陸が わくに かくれる: ${ring[0].map((q) => q.toFixed(0))}`);
        svg.remove();
        return bad;
      }, sheet.id));
      if (errors.length || over.length) {
        failed = true;
        console.error(`NG ${sheet.id} (${t.id})`, [...errors, ...over].join("\n  "));
      }
      const file = path.join(OUT, pdfName(sheet, t.id));
      await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
      const size = sheet.orient === "portrait" ? { width: 794, height: 1123 } : { width: 1123, height: 794 };
      await page.setViewportSize(size);
      const pg = await page.$("#page");
      if (t.id === "hira" && !sheet.blank) {
        const w = sheet.regions ? 720 : size.width; // 全国・世界の 地図は ページで 大きく 見せる
        const png = await pg.screenshot({ scale: "css" }), v = await browser.newPage({ viewport: { width: w, height: Math.round((w * size.height) / size.width) } });
        await v.setContent(`<style>body{margin:0}img{display:block;width:100%}</style><img src="data:image/png;base64,${png.toString("base64")}">`, { waitUntil: "load" });
        await v.screenshot({ path: path.join(OUT, thumbFile(sheet.id)), type: "jpeg", quality: 82 });
        await v.close();
      }
      if (pngDir) {
        await page.setViewportSize({ width: size.width * 2, height: size.height * 2 });
        await page.evaluate(() => { document.body.style.zoom = "2"; });
        await (await page.$("#page")).screenshot({ path: path.join(pngDir, `${sheet.id}-${t.id}.png`) });
      }
      console.log(`${path.relative(ROOT, file)}  ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
