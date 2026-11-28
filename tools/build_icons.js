// icon.svg から PWA の アイコン（icons/*.png）と icon-180.png を つくる
const { chromium } = require('playwright');
const fs = require('fs');
// つかいかた：node tools/build_icons.js（playwright が いる）
const R = __dirname + '/../';
const svg = fs.readFileSync(R + 'icon.svg', 'utf8');
// iOS は かどを じぶんで まるくするので、180 は しかくい まま（すきとおった かどは くろく なる）
const square = svg.replace('rx="14"', 'rx="0"').replace(/Q64 64 50 64 L14 64 Q0 64 0 50Z/, 'L64 64 L0 64Z');
const inner = svg.replace('rx="14"', 'rx="0"').replace(/Q64 64 50 64 L14 64 Q0 64 0 50Z/, 'L64 64 L0 64Z').replace(/<path d="M0 52[^>]*>/, '').replace(/<rect width="64" height="64"[^>]*>/, '').replace(/^<svg[^>]*>/, '').replace('</svg>', '');
const full = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#8fd3f4"/><path d="M0 47 Q16 40 32 43 Q48 40 64 46 L64 64 L0 64Z" fill="#6cc04a"/><g transform="translate(9.6 9.6) scale(0.7)">${inner}</g></svg>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const shot = async (src, size, out) => {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<html><body style="margin:0;background:transparent">${src.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
    await p.screenshot({ path: R + out, omitBackground: true });
  };
  await shot(svg, 192, 'icons/icon-192.png');
  await shot(svg, 512, 'icons/icon-512.png');
  await shot(full, 512, 'icons/maskable-512.png');
  await shot(square, 180, 'icon-180.png');
  await b.close();
})();
