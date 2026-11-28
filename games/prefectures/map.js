// 日本ちず。きょうつうの ちず ぶひん（js/core/svgmap.js）に にほんの でーたを わたす。
import { createSvgMap } from "../../js/core/svgmap.js";
import { VIEWBOX, PATHS, OKINAWA_INSET } from "../../js/data/japan-map.js";
import { PREFECTURES, REGIONS } from "../../js/data/prefectures.js";

const regionOf = Object.fromEntries(PREFECTURES.map((p) => [p.code, p.region]));
const colorOf = Object.fromEntries(REGIONS.map((r) => [r.id, r.color]));

/** createMap(container, { onTap(code) }) … .show(regionIds | null) / .mark / .unmark / .flashWrong */
export function createMap(container, { onTap } = {}) {
  return createSvgMap(container, {
    viewBox: VIEWBOX,
    paths: PATHS,
    groupOf: (code) => regionOf[code],
    colorOf: (code) => colorOf[regionOf[code]],
    inset: { rect: OKINAWA_INSET, group: "kyushu" },
    onTap,
    label: "にほんちず",
  });
}

/** もんだいで かくだい する ちほう（ほっかいどうは 1つだけ なので とうほくと いっしょに） */
export function zoomFor(region) {
  return region === "hokkaido" ? ["hokkaido", "tohoku"] : [region];
}
export const prefsIn = (regionIds) => PREFECTURES.filter((p) => regionIds.includes(p.region));
export const regionName = (id) => REGIONS.find((r) => r.id === id).name;
