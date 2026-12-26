// 印刷用の地図（print/sheet.html）を PDF にして downloads/ に保存する。
//
// 使い方:
//   NODE_PATH=$(npm root -g) node tools/build_prints.mjs            … ぜんぶ
//   NODE_PATH=$(npm root -g) node tools/build_prints.mjs japan  … 1枚だけ（ひらがな・ふりがなの両方）
//   --png <dir> を付けると、見て確かめる用の画像も <dir> に書く
//
// Playwright（Chromium）を使う。文字は Google Fonts の M PLUS Rounded 1c（OFL）を読み込み、PDF に埋め込む。
// 見本の画像（downloads/thumbs/*.png。ダウンロードのページで使う）も作る。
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
const { SHEETS, PRINT_TEXTS, pdfName } = await import(path.join(ROOT, "print/sheets.js"));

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
    for (const t of PRINT_TEXTS) {
      const page = await browser.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
      await page.emulateMedia({ media: "print" });
      await page.goto(`${base}/print/sheet.html?id=${sheet.id}&text=${t.id}`);
      await page.waitForSelector("body[data-ready]", { timeout: 30000 });
      // 位置で しらべる：文字や 絵が 四角・わくから はみ出して いないか、四角どうしが 重なって いないか、文字が 小さすぎないか
      const over = await page.evaluate(() => {
        const bad = [], R = (e) => e.getBoundingClientRect(), MM = 96 / 25.4;
        const out = (q, r) => q.left < r.left - 0.5 || q.right > r.right + 0.5 || q.top < r.top - 0.5 || q.bottom > r.bottom + 0.5;
        // 文字の よこは じっさいの 文字の はば、たては 行の 高さで しらべる
        const inkRect = (e) => { const g = document.createRange(); g.selectNodeContents(e); const q = g.getBoundingClientRect(), r = R(e); return { left: q.left, right: q.right, top: r.top, bottom: r.bottom }; };
        for (const box of document.querySelectorAll(".page, .title, .inset, .legend, .card")) {
          for (const e of box.querySelectorAll("h1, p, span, b")) if (out(inkRect(e), R(box))) bad.push(`はみ出し: ${e.textContent.trim()}（${box.className}）`);
          for (const e of box.querySelectorAll("svg.ic")) if (out(R(e), R(box))) bad.push(`はみ出し: 絵（${box.textContent.trim()}）`);
        }
        const tops = [...document.querySelectorAll(".card, .title, .inset, .legend, .mapbox > .island")];
        for (let i = 0; i < tops.length; i++) for (let j = i + 1; j < tops.length; j++) {
          const a = R(tops[i]), b = R(tops[j]);
          if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) bad.push(`重なり: ${tops[i].textContent.trim()} ／ ${tops[j].textContent.trim()}`);
        }
        for (const e of document.querySelectorAll(".card b, .card span")) { const s = parseFloat(getComputedStyle(e).fontSize) / MM; if (s < 1.95) bad.push(`文字が 小さい（${s.toFixed(2)}mm）: ${e.textContent.trim()}`); }
        return [...new Set(bad)];
      });
      if (errors.length || over.length) {
        failed = true;
        console.error(`NG ${sheet.id} (${t.id})`, [...errors, ...over].join("\n  "));
      }
      const file = path.join(OUT, pdfName(sheet, t.id));
      await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
      const size = sheet.orient === "portrait" ? { width: 794, height: 1123 } : { width: 1123, height: 794 };
      await page.setViewportSize(size);
      const pg = await page.$("#page");
      if (t.id === "hira") await pg.screenshot({ path: path.join(THUMBS, `${sheet.id}.png`), scale: "css" });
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
