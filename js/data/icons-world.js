// せかいちず・図鑑・印刷用の 地図の アイコン（くにの ゆうめいな もの・ものしり）。絵は world/ の 4つの ファイル、道具は draw.js
// 富士山と 姫路城は にほんの 絵（icons-japan.js）を つかう。
import { ANIMAL } from "./world/animal.js";
import { CULTURE } from "./world/culture.js";
import { FOOD } from "./world/food.js";
import { PLACE } from "./world/place.js";

export const WORLD_ICONS = { ...ANIMAL, ...CULTURE, ...FOOD, ...PLACE };
