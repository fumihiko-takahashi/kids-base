// games.js の skills が skills.js の ID だけを使っているか、領域ごとの主要レベル数を しらべる。
// つかいかた：node tools/check_skills.mjs
import { GAMES } from "../js/data/games.js";
import { SKILLS, DOMAINS } from "../js/data/skills.js";
let bad = 0;
for (const g of GAMES) for (const l of g.levels) {
  if (!l.skills || !l.skills.main.length) { console.log("no skills", g.id, l.id); bad++; continue; }
  for (const id of [...l.skills.main, ...l.skills.sub]) if (!SKILLS[id]) { console.log("unknown", g.id, l.id, id); bad++; }
}
const cov = Object.fromEntries(DOMAINS.map(d => [d.id, 0]));
for (const g of GAMES) for (const l of g.levels) for (const d of new Set(l.skills.main.map(s => s.split(".")[0]))) cov[d]++;
console.log(bad ? `NG: ${bad}` : "OK", cov);
process.exit(bad ? 1 : 0);
