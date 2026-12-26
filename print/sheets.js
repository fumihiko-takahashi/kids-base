// 印刷用の地図（PDF）の 中身と 配置。print/sheet.html・tools/build_prints.mjs が使う（一覧・題名・ファイル名は js/data/prints.js）。
// 文字は記法「漢字{よみ}」で書く。
// PDF は A4 の比（1:√2）で作るので、A4 にも A3 にも A1 にも そのまま 大きさを かえて 印刷できる。
//
// デザインの きまり（どの 紙も 同じ）
//   - 1つの 都道府県に 四角は 1つ。有名な ものは かならず 四角の 中に ならべる
//     （県の 上に ばらばらに 置くと「その 市や 町の もの」に 見えて しまう ため）
//   - 四角と 県は「番号・名前・色・県の 形」で むすぶ。線は 引かない（何本も ならぶと 目で 追えない ため）
//   - 四角は 日本の 陸や 島を かくさない（鳥島など、とても 小さい 無人島は べつ）
//   - 世界の 地図（print/world-sheets.js）も 同じ きまりで、県の かわりに 国、地方の かわりに 大陸に する
//   - 番号は 都道府県コード（1〜47）。色は、全国の 地図は 地方の 色（ゲームの 日本地図と 同じ）、地方の 地図は 県ごとの 色
import { PREFECTURES, REGIONS } from "../js/data/prefectures.js";
import { PREFECTURE_FACTS } from "../js/data/prefecture-facts.js";
import { FACT_CATEGORIES } from "../js/data/facts-categories.js";
import { PRINT_TEXTS, printTitle, pdfFile } from "../js/data/prints.js";
import { PARTS, NEIGHBORS, MARKS, LAKES } from "./map-data.js";
import { WORLD_SHEETS } from "./world-sheets.js";

/**
 * 地方の 地図の、県ごとの 色。全国地図の 地方の 色（REGIONS の color）を もとに、明るさ 3だん × 色みを 左右に 少し ずらして 作った。
 * となりどうしの 県は 差が 大きく なる 組み合わせに し（OKLab の 差 0.08 以上。9つ ある 中部は、となりで ない 県どうしも 0.08 以上）、海の 色とも まちがえない ように した。
 */
const SHADES = {
  "01": "#7ec8f0", "02": "#6fdece", "03": "#deecb7", "04": "#07c3b1", "05": "#93b85a", "06": "#bff5d3", "07": "#b5d489", // 北海道・東北（水色・緑）
  "08": "#e9914b", "09": "#ffb0a4", 10: "#d79e32", 11: "#ffdbd7", 12: "#eebf71", 13: "#f38676", 14: "#fbe2ab", // 関東（だいだい）
  15: "#fa8edd", 16: "#c0cbfe", 17: "#cc8dbe", 18: "#bbaaff", 19: "#94a2dd", 20: "#c385ef", 21: "#feafff", 22: "#dfa9d7", 23: "#fedaff", // 中部（むらさき）
  24: "#ef7cbc", 25: "#feb1a0", 26: "#ffd7ef", 27: "#fea9d5", 28: "#fb7a90", 29: "#fc7f65", 30: "#ffdcd0", // 近畿（ピンク・赤）
  31: "#f2a03a", 32: "#b4b833", 33: "#eef0a0", 34: "#ffd0a8", 35: "#f7bd45", 36: "#cdf2c4", 37: "#6addd8", 38: "#49c392", 39: "#18bce1", // 中国（黄色）・四国（青緑）
  40: "#f28199", 41: "#eedcff", 42: "#cb8de4", 43: "#ffdadc", 44: "#e4b1f9", 45: "#e584bf", 46: "#feadbb", 47: "#fbaad9", // 九州・沖縄（桃むらさき）
};

/** 地図に 書く 県の 名前（「けん」「ふ」「と」は はぶく。北海道は そのまま） */
const shortName = (p) => (p.code === "01" ? p.kana : p.kana.replace(/^(.+?)[県府都]\{([=~]?)(.+?)(?:けん|ふ|と)\}$/, "$1{$2$3}"));

/**
 * 地図の もと（日本 / 世界）
 *   places: 県や 国 { code, no: 番号, name, short: 地図に 書く 名前, group: 地方や 大陸, shade: 色, flag: 旗, items: 有名な もの 5つ }
 *   parts: 形 / groups: 地方や 大陸 { id, name, color }
 *   日本だけ：neighbors まわりの 国・lakes 湖・marks 小さい 島 / 世界だけ：others ほかの 国・white 色を ぬらない ところ・lakesPath 湖
 */
const JAPAN_SET = {
  id: "japan", groups: REGIONS, parts: PARTS, neighbors: NEIGHBORS, lakes: LAKES, marks: MARKS, locatorFit: [312, 48, 1312, 985],
  places: PREFECTURES.map((p) => ({
    code: p.code, no: +p.code, name: p.kana, short: shortName(p), group: p.region, shade: SHADES[p.code],
    items: [{ emoji: p.emoji, name: p.meibutsu, setsumei: p.setsumei }, ...PREFECTURE_FACTS[p.code]].map((it) => ({ ...it, short: it.name })),
  })),
};

/**
 * 四角の 中の ならび（凡例）。items と 同じ じゅん（名物の あとは FACT_CATEGORIES の じゅん）。いちばん はじめが 名物、いちばん さいごが 食べ物。
 * eg: 例（空白の ところで 行を かえる）。全国・世界の 地図は 見本の 四角（boxes.legend）、地方・大陸の 地図は 題名の 下の 1行で 知らせる。
 */
export const KINDS = [
  { id: "meibutsu", name: "名物{めいぶつ}" }, ...FACT_CATEGORIES,
].map((k) => ({ ...k, ...{
  meibutsu: { icon: "svg:star", eg: "有名{ゆうめい}な もの" },
  building: { icon: "svg:castle-white", eg: "お城{しろ}や お寺{てら}" },
  culture: { icon: "svg:drum", eg: "お祭{~まつ}りや 踊{~おど}り" },
  nature: { icon: "svg:tree", eg: "山{やま}や 海{うみ}" },
  food: { icon: "svg:rice-bowl", eg: "おいしい もの" },
}[k.id] }));

/** 地図の わくの 大きさ（mm）。紙の ふちは 7mm あける（家の プリンターは ふちまで 刷れない） */
export const FRAME = { landscape: [283, 195], portrait: [196, 281] };

/*
 * 1枚ずつの紙（set: 地図の もと。長さは ぜんぶ mm、地図の わくの 左上から）
 *   regions: かく 地方（なければ ぜんぶ）
 *   scale: 地図の 1（緯度の 1/60度）が なん mm か / at: 地図の 座標 [x, y] を 紙の どこに 置くか
 *   card: 四角の 大きさ / detail: 四角に 説明の 文も 書く（地方の 地図）
 *   panels: 地方の わく { region, at, cells: 県の ならび }（全国）/ cards: 四角の 場所（地方）
 *   mark: 番号の 丸の 半径・名前の 文字の 大きさ
 *   names: 番号と 名前を ずらす { 県: [右へ, 下へ, 名前の 場所 b=下 t=上 l=左 r=右, 名前だけ 右へ, 名前だけ 下へ] }
 *   boxes: 題名・べつの わく・凡例（legend） [x, y, w, h] / quiz: 「探して みよう」の 問題（答えは その 紙の 中に ある）
 *   insets: 別の わくで 見せる 島 { box, part, fit: 見せる はんい（地図の 座標）, title, labels } / locator: 日本の どこかを 見せる わく
 *   islands: 小さい 島の 名前 { at: 地図の 座標, size: [幅, 高さ], text, ring: 点を 打つ 島（MARKS の 名前。名前は 点の 下に 書く） }
 */
const NANSEI = {
  part: "nansei", fit: [32, 976, 460, 1360], title: "奄美{あまみ}・沖縄{おきなわ}の 島{しま}", // 上の はしは トカラ列島
  labels: [{ text: "尖閣{せんかく}諸島{しょとう}", at: [45, 1195] }, { text: "奄美{あまみ}（鹿児島県{かごしまけん}）", at: [105, 1075] }],
};
const OGASAWARA = { part: "ogasawara", fit: [905, 1115, 990, 1352], title: "小笠原{おがさわら}" };

const JAPAN = {
  id: "japan", orient: "landscape", title: printTitle("japan"),
  sub: "同{おな}じ 番号{ばんごう}の 四角{しかく}を 探{~さが}してね",
  scale: 0.168, at: [[320, 58], [72, 1.2]],
  card: { w: 33, h: 13.2 }, mark: { r: 1.45, name: 1.5 },
  panels: [
    { region: "hokkaido", at: [243, 2], cells: [["01"]] },
    { region: "tohoku", at: [190, 46.5], cells: [["05", "02"], ["06", "03"], ["07", "04"]] },
    { region: "kanto", at: [212, 94.5], cells: [["10", "09"], ["11", "08"], ["13", "12"], ["14", ""]] },
    { region: "chubu", at: [55.5, 2], cells: [["17", "16", "15"], ["18", "21", "20"], ["23", "22", "19"]] },
    { region: "kinki", at: [139.6, 134.2], cells: [["28", "26"], ["27", "25"], ["30", "29"], ["", "24"]] },
    { region: "chugoku", at: [21, 58], cells: [["32", "31"], ["34", "33"], ["35", ""]] },
    { region: "shikoku", at: [103, 133], cells: [["38"], ["37"], ["36"], ["39"]] },
    { region: "kyushu", at: [1.5, 120], cells: [["40", "44"], ["41", "43"], ["42", "45"], ["47", "46"]] },
  ],
  names: {
    "08": [0.5, -3, "b"], "09": [0, -1, "b"], "10": [1, 0, "b"], "11": [-1.2, 0.3, "r"], "12": [0.3, 0, "b"], "13": [0, 0, "r"], "14": [0, 0.7, "b", -0.6],
    "04": [0.4, 2, "b"], "06": [-0.4, -3.2, "b"], "07": [0, -1.9, "b"],
    "15": [0.5, 0, "b"], "17": [-0.1, -0.3, "l"], "18": [0, 0, "l"], "19": [-1, 0, "b"],
    "24": [1, 1.5, "b"], "25": [0, -0.4, "b"], "26": [-1, -1.5, "b"], "27": [-0.7, 0, "l"], "29": [0.5, -2.2, "b"], "30": [-0.6, -0.1, "b"], "31": [-2.6, -0.5, "b"],
    "36": [1.4, -0.4, "b"], "37": [-0.3, 0, "b"], "38": [0, 0.3, "l"], "39": [1.3, 1.1, "b"], "41": [0.4, -0.7, "b"], "42": [0, 0.2, "l"], "44": [0.3, 0, "b"], "45": [0.1, 2.7, "b"], "47": [3.4, 0.4, "r"],
  },
  boxes: { title: [3, 1.5, 51, 17], nansei: [3, 20, 42, 36.5], ogasawara: [266, 158, 14, 34], legend: [210, 164, 53.5, 28] },
  insets: [{ ...NANSEI, box: "nansei" }, { ...OGASAWARA, box: "ogasawara" }],
  islands: [
    { at: [455.1, 550.1], size: [8, 4.8], ring: "takeshima", text: "竹島{たけしま}" },
    { at: [1209.5, 163.3], size: [19, 3.6], text: "北方{ほっぽう}領土{りょうど}" },
  ],
};

/*
 * 地方の 地図：左と 右に 4つずつ 四角を ならべ、まん中に 地図を 置く。
 * 県の 数を そろえる ため、北海道と 東北・中国と 四国は 1枚に する（7〜9県）
 */
const CARD = { w: 85, h: 47 }, ROW = (i) => 1.5 + i * 48.3;
const cardsAt = ({ left, right, center }) => Object.fromEntries([
  ...left.map((c, i) => [c, [1.5, ROW(i)]]), ...right.map((c, i) => [c, [196.5, ROW(i)]]), ...(center ? [[center, [99, ROW(3)]]] : []),
].filter(([c]) => c));
const region = ({ cols, boxes, ...s }) => ({
  orient: "landscape", sub: "同{おな}じ 番号{ばんごう}の 四角{しかく}を 探{~さが}してね", detail: true,
  card: CARD, mark: { r: 2.7, name: 3.1 }, cards: cardsAt(cols), boxes: { title: [90, 1.5, 103, 17], ...boxes }, ...s,
});

const REGION_SHEETS = [
  region({
    id: "hokkaido-tohoku", title: printTitle("hokkaido-tohoku"), regions: ["hokkaido", "tohoku"],
    scale: 0.222, at: [[833, 58], [89.5, 24]],
    cols: { left: ["01", "05", "06", "07"], right: ["02", "03", "04"] },
    names: { "02": [0, -0.6, "r"], "05": [0, 0, "l"], "03": [0.5, 0, "b"], "04": [0, 0.4, "r"], "06": [-0.3, 0, "b"] },
    boxes: { locator: [151, 146, 42, 45], quiz: [196.5, ROW(3), CARD.w, CARD.h] },
    quiz: ["一番{いちばん} 大{おお}きい ところは どこ？", "犬{いぬ}が いるのは どこ？", "金色{きんいろ}の お堂{どう}は どこ？", "さくらんぼが たくさん とれるのは どこ？"],
    islands: [{ at: [1190, 200], size: [22, 4], text: "北方{ほっぽう}領土{りょうど}" }],
  }),
  region({
    id: "kanto", title: printTitle("kanto"), regions: ["kanto"], parts: ["main"],
    scale: 0.82, at: [[795, 561], [91.5, 25]],
    cols: { left: ["10", "11", "13", "14"], right: ["09", "08", "12"] },
    names: { "13": [-4.5, -0.6, "r"], "14": [1, 0, "b"] },
    boxes: { locator: [148, 146, 42, 45], izu: [196.5, ROW(3), 42, CARD.h], ogasawara: [239.5, ROW(3), 42, CARD.h] },
    insets: [
      { part: "izu", box: "izu", fit: [856, 690, 906, 982], title: "伊豆{いず}諸島{しょとう}（東京{とうきょう}）", labels: [{ text: "大島{おおしま}", at: [858, 697] }, { text: "三宅島{=みやけじま}", at: [866, 736] }, { text: "八丈島{=はちじょうじま}", at: [880, 794] }] },
      { ...OGASAWARA, box: "ogasawara", title: "小笠原{おがさわら}（東京{とうきょう}）", labels: [{ text: "父島{ちちじま}", at: [989, 1156] }, { text: "母島{ははじま}", at: [989, 1181] }, { text: "硫黄島{いおうとう}", at: [948, 1294] }] },
    ],
  }),
  region({
    id: "chubu", title: printTitle("chubu"), regions: ["chubu"],
    scale: 0.485, at: [[652, 477], [89.5, 25]],
    cols: { left: ["16", "17", "18", "21"], right: ["15", "20", "19", "22"], center: "23" },
    names: { "17": [0, -1, "l"], "18": [0, -0.5, "l"], "15": [1, 0, "b"], "19": [0, -0.5, "b"] },
    boxes: { locator: [90, 22, 33, 32] },
  }),
  region({
    id: "kinki", title: printTitle("kinki"), regions: ["kinki"],
    scale: 0.76, at: [[595, 644], [92, 25]],
    cols: { left: ["28", "27", "30"], right: ["26", "25", "24", "29"] },
    boxes: { locator: [148, 146, 42, 45], quiz: [1.5, ROW(3), CARD.w, CARD.h] },
    islands: [{ at: [673, 662], size: [10, 4], text: "琵琶湖{びわこ}" }],
    quiz: ["海{うみ}が ない 県{けん}は どれと どれ？", "忍者{にんじゃ}が いるのは どこ？", "シカが いるのは どこ？", "たこ焼{や}きが 有名{ゆうめい}なのは どこ？"],
  }),
  region({
    id: "chugoku-shikoku", title: printTitle("chugoku-shikoku"), regions: ["chugoku", "shikoku"],
    scale: 0.44, at: [[524, 555], [141.5, 23]],
    cols: { left: ["32", "34", "35", "38"], right: ["31", "33", "37", "36"], center: "39" },
    names: { "31": [-3, 0, "b"], "37": [-1.5, -0.8, "b"], "36": [1, 1, "b"], "38": [0, 0, "l"], "39": [2.5, 1.2, "b"], "34": [-2, 0, "b"] },
    boxes: { locator: [160, 22, 33, 32] },
    islands: [{ at: [466, 555.1], size: [11, 5], ring: "takeshima", text: "竹島{たけしま}" }],
  }),
  region({
    id: "kyushu", title: printTitle("kyushu"), regions: ["kyushu"],
    scale: 0.44, at: [[405, 708], [139, 22]],
    cols: { left: ["40", "41", "42", "46"], right: ["44", "43", "45", "47"] },
    names: { "42": [-7.5, 0, "b"], "47": [4, 1.2, "r"], "40": [0, -1, "b"], "41": [-1, -0.5, "b"] },
    boxes: { locator: [165, 110, 28, 30], nansei: [89, 143, 105, 50.5] },
    insets: [{ ...NANSEI, box: "nansei" }],
  }),
];

/** 白地図：同じ 場所の 四角に、県の 名前と 絵を かきこむ。地図は 色を ぬる */
const blankOf = (s) => ({ ...s, id: `${s.id}-blank`, blank: true, sub: "名前{なまえ}と 絵{え}を かいて、色{いろ}を 塗{~ぬ}ろう" });

const FACT_SHEETS = [JAPAN, ...REGION_SHEETS].map((s) => ({ set: JAPAN_SET, ...s })).concat(WORLD_SHEETS);
export const SHEETS = [...FACT_SHEETS, ...FACT_SHEETS.map(blankOf)];

export const sheetById = (id) => SHEETS.find((s) => s.id === id);
export const placesOf = (sheet) => sheet.set.places.filter((p) => !sheet.regions || sheet.regions.includes(p.group));
/** 地図の わくに 見える はんい（地図の 座標） [x, y, w, h] */
export function viewOf({ scale, at: [from, to], orient }) {
  const [w, h] = FRAME[orient];
  return [from[0] - to[0] / scale, from[1] - to[1] / scale, w / scale, h / scale];
}
/** 地方の わくの 見出しの 高さ・ふち・四角の すきま（mm） */
export const PANEL = { head: 4.8, pad: 1, gap: 0.6 };
export function panelRect({ card }, p) {
  const n = p.cells[0].length, m = p.cells.length;
  return [...p.at, 2 * PANEL.pad + n * card.w + (n - 1) * PANEL.gap, PANEL.head + PANEL.pad + m * card.h + (m - 1) * PANEL.gap];
}
const cellAt = ({ card }, p, x, y) => [p.at[0] + PANEL.pad + x * (card.w + PANEL.gap), p.at[1] + PANEL.head + y * (card.h + PANEL.gap)];
/** 四角の 場所 { 県: [x, y] } */
export function cardsOf(sheet) {
  if (sheet.cards) return sheet.cards;
  const o = {};
  for (const p of sheet.panels) p.cells.forEach((row, y) => row.forEach((c, x) => { if (c) o[c] = cellAt(sheet, p, x, y); }));
  return o;
}
/** 地方の わくの 中の、四角の ない ところ [x, y, w, h] */
export const emptyCells = (sheet, p) => p.cells.flatMap((row, y) => row.flatMap((c, x) => (c ? [] : [[...cellAt(sheet, p, x, y), sheet.card.w, sheet.card.h]])));
/** 別の わくの 地図の はんい（見出しの 分 INSET_HEAD を 上に あける） */
export const INSET_HEAD = 5.5;
export function insetViewOf(sheet, inset) {
  const [, , bw, bh] = sheet.boxes[inset.box];
  const w = bw, h = bh - INSET_HEAD;
  const [x0, y0, x1, y1] = inset.fit;
  const k = Math.min(w / (x1 - x0), h / (y1 - y0));
  return { view: [(x0 + x1) / 2 - w / k / 2, (y0 + y1) / 2 - h / k / 2, w / k, h / k], k };
}
/** 県の 番号を 書く 場所（mm）。pins に あれば、その 場所（地図の 座標） */
export function anchorOf(sheet, code) {
  const p = sheet.set.parts[code], [dx, dy] = sheet.names?.[code] || [0, 0];
  if (p.main) {
    const [vx, vy] = viewOf(sheet), [x, y] = sheet.pins?.[code] || p.main.label;
    return [(x - vx) * sheet.scale + dx, (y - vy) * sheet.scale + dy];
  }
  const inset = sheet.insets.find((i) => p[i.part]);
  const { view, k } = insetViewOf(sheet, inset);
  const [bx, by] = sheet.boxes[inset.box];
  return [bx + (p[inset.part].label[0] - view[0]) * k + dx, by + INSET_HEAD + (p[inset.part].label[1] - view[1]) * k + dy];
}
/** その 紙で 作る 文字の表記 */
export const textsOf = (sheet) => (sheet.blank ? PRINT_TEXTS.slice(0, 1) : PRINT_TEXTS);
/** PDF のファイル名（downloads/ の中） */
export const pdfName = (sheet, text) => (sheet.blank ? `${sheet.id}.pdf` : pdfFile(sheet.id, text)); // 白地図の id は「◯◯-blank」
