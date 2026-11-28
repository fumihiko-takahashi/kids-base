// えもじ または オリジナル アイコン（"svg:なまえ"）を HTML に する。
import { ICONS } from "../data/icons.js";

export function iconHTML(e) {
  if (typeof e === "string" && e.startsWith("svg:")) {
    const s = ICONS[e.slice(4)];
    return s ? `<span class="icon-svg">${s}</span>` : "";
  }
  return e;
}
