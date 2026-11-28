// えもじ または オリジナル アイコン（"svg:なまえ"）を HTML に する。
import { ICONS } from "../data/icons.js";
import { JAPAN_ICONS } from "../data/icons-japan.js";
import { WORLD_ICONS } from "../data/icons-world.js";

const ALL = { ...JAPAN_ICONS, ...WORLD_ICONS, ...ICONS };

export function iconHTML(e) {
  if (typeof e === "string" && e.startsWith("svg:")) {
    const s = ALL[e.slice(4)];
    return s ? `<span class="icon-svg">${s}</span>` : "";
  }
  return e;
}

/** でーたに かいた "svg:なまえ" が ぜんぶ あるか しらべる（てすと よう） */
export const hasIcon = (name) => !!ALL[name];
