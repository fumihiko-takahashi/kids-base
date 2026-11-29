// icon.svg から PWA の アイコン（icons/*.png）と icon-180.png を つくる
const { chromium } = require('playwright');
const fs = require('fs');
// つかいかた：node tools/build_icons.js（playwright が いる）
const R = __dirname + '/../';
const svg = fs.readFileSync(R + 'icon.svg', 'utf8');
// iOS は かどを じぶんで まるくするので、180 は しかくい まま（すきとおった かどは くろく なる）
const square = svg.replaceAll('rx="14"', 'rx="0"');
// Android の まるい きりぬき（maskable）：はいけいは いっぱいに ぬり、えは まんなか 80% に おさめる
const bg = (svg.match(/<rect width="64" height="64" rx="14" fill="([^"]+)"/) || [])[1] || "#ffc531";
// （まるでは おかの したが きれるので、おかの そこは まっすぐ きって うかせる）
const inner = svg.replace(/<defs>.*?<\/defs>/s, '').replace(/ clip-path="[^"]*"/, '').replace(/<rect width="64" height="64"[^>]*>/, '').replace(/^<svg[^>]*>/, '').replace('</svg>', '');
const full = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="${bg}"/><g transform="translate(8 6) scale(0.75)">${inner}</g></svg>`;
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
