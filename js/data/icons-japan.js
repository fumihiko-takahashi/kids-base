// にほんちず・図鑑・印刷用の 地図の アイコン（めいぶつ・ものしり）。絵は japan/ の 4つの ファイル、道具は draw.js
import { FRUIT } from "./japan/fruit.js";
import { FOOD } from "./japan/food.js";
import { PLACE } from "./japan/place.js";
import { CULTURE } from "./japan/culture.js";

export const JAPAN_ICONS = { ...FRUIT, ...FOOD, ...PLACE, ...CULTURE };
