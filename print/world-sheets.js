// 印刷用の 世界地図の 中身と 配置（print/sheets.js が 日本の 地図と いっしょに まとめる）。
// デザインの きまりは 日本と 同じ（print/sheets.js の はじめ）。番号は COUNTRIES の ならび順（1〜24）。
import { COUNTRIES, CONTINENTS } from "../js/data/countries.js";
import { COUNTRY_FACTS } from "../js/data/country-facts.js";
import { printTitle } from "../js/data/prints.js";
import { PARTS, OTHERS, WHITE, LAKES } from "./world-data.js";

/** 国ごとの 色。大陸の 色（CONTINENTS の color）を もとに、明るさと 色みを 少し ずらした（同じ 大陸の 国どうしは OKLab の 差 0.09 以上） */
const SHADES = {
  JPN: "#ef5a4c", KOR: "#ca915f", CHN: "#ff9d6e", IND: "#e2a805", THA: "#ffd240", IDN: "#e18199",
  GBR: "#f57fc0", FRA: "#6e9ef1", DEU: "#9f7efd", ITA: "#db81fb", ESP: "#c171c0", NLD: "#f9b0d4", RUS: "#bfa6f0",
  EGY: "#fdc63f", KEN: "#e39b2d", ZAF: "#bec036",
  USA: "#6fb3f7", CAN: "#8edcf5", MEX: "#50c3c7",
  BRA: "#7bd195", ARG: "#bedd65", PER: "#3fb58a",
  AUS: "#f39ac7", NZL: "#e0679f",
};

/** 世界の 1枚の 地図で、長い 名前の 行を かえる ところ（ゲームの 名前は かえない。「・」の うしろは、いつも かえて よい） */
const BREAKS = {
  neuschwanstein: "ノイシュバン シュタイン 城{じょう}", komodo: "コモド オオトカゲ", borobudur: "ボロブ ドゥール",
  eiffel: "エッフェル 塔{とう}", "maple-syrup": "メープル シロップ", hockey: "アイス ホッケー", "onion-domes": "聖{せい}ワシリイ 大聖堂{だいせいどう}", "white-house": "ホワイト ハウス",
  "christ-statue": "キリスト 像{ぞう}", amazon: "アマゾン 川{=がわ}", ganges: "ガンジス 川{=がわ}", "machu-picchu": "マチュ ピチュ",
  kiwi: "キウイ フルーツ", jeju: "済州島{=チェジュとう}",
};

const itemsOf = (c) => [{ emoji: c.emoji, name: c.meibutsu, setsumei: c.setsumei }, ...COUNTRY_FACTS[c.code]]
  .map((it) => ({ ...it, short: (BREAKS[it.emoji.slice(4)] || it.name).replace(/・/g, "・ ") }));

export const WORLD = {
  id: "world",
  groups: CONTINENTS,
  places: COUNTRIES.map((c, i) => ({ code: c.code, no: i + 1, name: c.kana, short: c.kana, group: c.continent, flag: c.flag, shade: SHADES[c.code], items: itemsOf(c) })),
  parts: PARTS, others: OTHERS, white: WHITE, lakesPath: LAKES,
  // 国の 形に 入れる 島の 大きさ（いちばん 大きい 陸との 比）
  shapeMin: { JPN: 0.02, IDN: 0.03, NZL: 0.3, USA: 0.9, CAN: 0.02, RUS: 0.9, GBR: 0.05, ITA: 0.03 },
  // 大陸の わくの あいた ところに 入れる 大陸の 形の はんい（地図の 座標）
  continentFit: { europe: [60, -840, 960, -400], africa: [80, -420, 780, 400], namerica: [1900, -985, 3500, -80] },
  credit: "南極と、小さな島は省略",
  locatorFit: [0, -970, 3748, 640],
};

/** 経度・緯度 → 地図の 座標（tools/build_print_world.py の project と 同じ パターソン図法） */
export function lonlat(lon, lat) {
  const r = (lat * Math.PI) / 180, r2 = r * r, r4 = r2 * r2;
  return [((lon < -26 ? lon + 360 : lon) + 26) * 10, (-r * (1.0148 + r4 * (0.23185 + r2 * (-0.14499 + r2 * 0.02406))) * 1800) / Math.PI];
}
const SEAS = { pacific: "太平洋{たいへいよう}", atlantic: "大西洋{たいせいよう}", indian: "インド洋{よう}" };
const sea = (id, lon, lat) => ({ at: lonlat(lon, lat), sea: true, text: SEAS[id] });
const SUB = "同{おな}じ 番号{ばんごう}の 四角{しかく}を 探{~さが}してね";

const WORLD_SHEET = {
  id: "world", set: WORLD, orient: "landscape", title: printTitle("world"), sub: SUB, shades: true,
  scale: 0.0755, at: [[0, 0], [0, 113.1]],
  card: { w: 37, h: 15.5 }, mark: { r: 1.45, name: 1.75 },
  panels: [
    { region: "europe", at: [1.5, 1.5], cells: [["GBR", "NLD", "DEU", "RUS"], ["ESP", "FRA", "ITA", ""]] },
    { region: "namerica", at: [204.9, 1.5], cells: [["CAN", ""], ["USA", "MEX"]] },
    { region: "africa", at: [1.5, 156.1], cells: [["EGY", ""], ["KEN", "ZAF"]] },
    { region: "asia", at: [79.4, 156.1], cells: [["CHN", "KOR", "JPN"], ["IND", "THA", "IDN"]] },
    { region: "oceania", at: [158, 100.5], cells: [["AUS"], ["NZL"]] },
    { region: "samerica", at: [194.9, 140], cells: [["PER"], ["BRA"], ["ARG"]] },
  ],
  names: {
    GBR: [0, 0, "t", -4.2, -5.4], NLD: [-1.2, -2.5, "t", 2], DEU: [0.3, 0.4, "r"], FRA: [0, 0, "l", -1.6], ESP: [0, 0, "b", 5.2, -0.9], ITA: [0.6, 0.3, "r"],
    JPN: [3.6, 0.6, "r"], KOR: [-3.4, 1.5, "b", -0.4, 0.3], NZL: [-3.4, -1.4, "b", 0, 2.2], MEX: [0, 0, "l", -1], PER: [0, 0, "l"], ZAF: [0, 0, "b"], IDN: [0, 0, "b", -2, 6],
  },
  boxes: { title: [154.5, 1.5, 49.5, 37.4], legend: [235.5, 166.5, 46, 27] },
  islands: [sea("pacific", 182, 34), sea("indian", 80, -22), sea("atlantic", -44, 28), sea("atlantic", -10, -18)],
};

/** 大陸の 地図（cut: 地図の はしで 切れて よい 国）：左と 右に 四角を ならべ、まん中に 地図を 置く。rows: 1れつの 四角の かず */
const ROWS = { 3: { h: 63.4, pitch: 64.3 }, 4: { h: 47, pitch: 48.3 }, 5: { h: 38, pitch: 38.6 } };
const continent = ({ left, right, boxes, ...s }) => {
  const rows = left.length, { h, pitch } = ROWS[rows], at = (x) => (c, i) => [c, [x, 1.5 + i * pitch]];
  return {
    set: WORLD, orient: "landscape", sub: SUB, detail: true, rows, shades: true, card: { w: 85, h }, mark: { r: 2.7, name: 3.1 },
    cards: Object.fromEntries([...left.map(at(1.5)), ...right.map(at(196.5))]), boxes: { title: [90, 1.5, 103, 17], ...boxes }, ...s,
  };
};

const CONTINENT_SHEETS = [
  continent({
    id: "asia-oceania", title: printTitle("asia-oceania"), regions: ["asia", "oceania"], credit: "西アジアの多くの国・南極と、小さな島は省略",
    scale: 0.09, at: [[1519.5, 0], [141.5, 83]],
    left: ["CHN", "IND", "THA", "IDN"], right: ["JPN", "KOR", "AUS", "NZL"],
    names: { JPN: [5.1, 1.6, "r"], CHN: [-7, -3], KOR: [-4.6, 1.7, "b", -1.1], NZL: [-4.6, -1.6, "b", 0, 1.6], IDN: [-0.8, -0.6, "b", -2.6, 7] },
    boxes: { locator: [161, 57, 32, 14], quiz: [99, 146.4, 85, 47] },
    quiz: ["パンダが いるのは どこ？", "カンガルーが いるのは どこ？", "世界{せかい}で 一番{いちばん} 大{おお}きい トカゲは どこ？", "お寿司{~すし}の 国{くに}は どこ？"],
    islands: [sea("pacific", 160, 7), sea("indian", 80, -20)],
  }),
  continent({
    id: "europe-africa", title: printTitle("europe-africa"), regions: ["europe", "africa"],
    scale: 0.139, at: [[395, 0], [141.5, 133]],
    left: ["GBR", "NLD", "FRA", "ESP", "ITA"], right: ["RUS", "DEU", "EGY", "KEN", "ZAF"],
    names: { GBR: [0, 0, "t", -7.6, -9.85], NLD: [-2.3, -4.8, "t", 1.2], DEU: [0, 0, "r"], FRA: [0, 0, "l", -3], ESP: [-0.8, -0.6, "b", 9.4, 0], ITA: [0, 0, "r"] }, pins: { RUS: lonlat(44, 58) }, cut: ["RUS"],
    boxes: { locator: [90, 150, 38, 16.5] },
    islands: [sea("atlantic", -9, -6)],
  }),
  continent({
    id: "americas", title: printTitle("americas"), regions: ["namerica", "samerica"],
    scale: 0.0787, at: [[2840, 0], [141.5, 95.5]],
    left: ["CAN", "USA", "MEX"], right: ["BRA", "PER", "ARG"],
    names: { MEX: [0, 0, "l", -1.5, 3.2], PER: [0, 0, "l"] }, cut: ["USA"], // アリューシャン列島の 西が 切れる
    boxes: { locator: [90, 118, 34, 15], quiz: [99, 146.4, 85, 47] },
    quiz: ["自由{じゆう}の 女神{めがみ}は どこ？", "アルパカが いるのは どこ？", "メープルシロップの 国{くに}は どこ？", "サンバを 踊{~おど}るのは どこ？"],
    islands: [sea("pacific", -145, 15), sea("atlantic", -50, 30)],
  }),
];

export const WORLD_SHEETS = [WORLD_SHEET, ...CONTINENT_SHEETS];
