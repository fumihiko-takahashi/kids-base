// えもじ または オリジナル アイコン（"svg:なまえ"）を HTML に する。
import { ICONS } from "../data/icons.js";
import { JAPAN_ICONS } from "../data/icons-japan.js";
import { WORLD_ICONS } from "../data/icons-world.js";
// 絵文字の かわりの オリジナル アイコン（絵文字は 端末ごとに 絵が ちがうので つかわない）
import { ANIMAL_ICONS } from "../data/icons-animals.js";
import { ANIMAL2_ICONS } from "../data/icons-animals2.js";
import { FOOD_ICONS } from "../data/icons-food.js";
import { THING_ICONS } from "../data/icons-things.js";
import { STICKER_EXTRA_ICONS } from "../data/icons-sticker-extra.js";
import { FLAG_ICONS } from "../data/icons-flags.js";
import { UI_ICONS } from "../data/icons-ui.js";
import { DAILY_ICONS } from "../data/icons-daily.js";
import { ZUKAN_ICONS } from "../data/icons-zukan.js";
import { RIDDLE_ICONS } from "../data/icons-riddle.js";
import { MOJI_ICONS } from "../data/icons-moji.js";
import { KATA_ICONS } from "../data/icons-kata.js";

const ALL = { ...JAPAN_ICONS, ...WORLD_ICONS, ...ICONS, ...ANIMAL_ICONS, ...ANIMAL2_ICONS, ...FOOD_ICONS, ...THING_ICONS, ...STICKER_EXTRA_ICONS, ...FLAG_ICONS, ...UI_ICONS, ...DAILY_ICONS, ...ZUKAN_ICONS, ...RIDDLE_ICONS, ...MOJI_ICONS, ...KATA_ICONS };

export function iconHTML(e) {
  if (typeof e === "string" && e.startsWith("svg:")) {
    const s = ALL[e.slice(4)];
    return s ? `<span class="icon-svg">${s}</span>` : "";
  }
  return e;
}

/** でーたに かいた "svg:なまえ" が ぜんぶ あるか しらべる（てすと よう） */
export const hasIcon = (name) => !!ALL[name];
