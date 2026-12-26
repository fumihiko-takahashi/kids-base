// 印刷用の地図（PDF）の一覧。print/sheet.html・print/index.html・tools/build_prints.mjs・tools/build_print_layout.mjs が使う。
// 文字は記法「漢字{よみ}」で書く。
// PDF は A4 の比（1:√2）で作るので、A4 にも A3 にも そのまま 印刷できる。
//
// デザインの きまり（どの 紙も 同じ）
//   - 1つの 都道府県に 四角は 1つ。名前と 有名な ものは かならず 四角の 中に ならべる
//     （県の 上に ばらばらに 置くと「その 市や 町の もの」に 見えて しまう ため）
//   - 四角は 地図の 外（海の 上）に 置き、点線で 県と むすぶ。日本の 陸や 島は かくさない
//   - 四角と 県の 色は 地方の 色（ゲームの 日本地図と 同じ）
// 四角の 場所は tools/build_print_layout.mjs が 計算して print/layout.js に 書く。
import { PREFECTURES } from "../js/data/prefectures.js";
import { PARTS } from "./map-data.js";

/** 文字の表記（PDF はこの2つを作る） */
export const PRINT_TEXTS = [
  { id: "hira", label: "ひらがな" },
  { id: "furigana", label: "漢字{かんじ}＋ふりがな" },
];

/** 地図の わくの 大きさ（mm）。紙の ふちは 7mm あける（家の プリンターは ふちまで 刷れない） */
export const FRAME = { landscape: [283, 195], portrait: [196, 281] };

/**
 * 1枚ずつの紙（長さは ぜんぶ mm、地図の わくの 左上から）
 *   orient: "landscape" | "portrait"
 *   regions: かく 地方（なければ ぜんぶ）
 *   scale: 地図の 1（緯度の 1/60度）が なん mm か / origin: 地図の 座標 from が くる 場所
 *   card: 四角の 大きさ / boxes: 題名・わく など、四角を 置けない 場所 [x, y, w, h]
 *   gap: 四角どうしの すきま / rowStep: 四角の 段を なん mm きざみに そろえるか
 *   dots: 県に 打つ 点を ずらす [右へ, 下へ]（mm。その 県の 中に おさまる こと）
 *   insets: 別の わくで 見せる 島 { box: boxes の 名前, part, fit: 見せる はんい（地図の 座標）, title, labels }
 *   islands: 小さい 島の 名前 { at: 左上（地図の 座標）, size: [幅, 高さ], text, ring: 点を 打つ 島（MARKS の 名前。名前は 点の 下に 書く） }
 */
export const SHEETS = [
  {
    id: "japan", orient: "landscape",
    title: "日本{=にほん}地図{ちず}",
    sub: "都道府県{とどうふけん}と 有名{ゆうめい}な もの",
    scale: 0.17, from: [320, 58], origin: [60, 7],
    card: { w: 28, h: 12 }, gap: 1, rowStep: 2.167,
    // となりの 県の 点線が、点の すぐ そばを 通らない ように、点を 少し ずらす
    dots: {
      "04": [0.4, 2], "06": [-0.4, -3.2], "07": [0, -1.92], "08": [0, -1], "10": [1, 0], "11": [0, 0.5], "15": [0.5, 0],
      "19": [-1, 0], "36": [1.4, -0.4], "37": [-0.3, 0], "44": [0.3, 0], "45": [-1, 0.3],
    },
    boxes: {
      title: [3, 1.5, 54, 17],
      nansei: [3, 19.5, 42, 30],
      ogasawara: [266, 158, 14, 34],
      legend: [247, 60, 33, 44],
    },
    insets: [
      {
        box: "nansei", part: "nansei", fit: [40, 1075, 460, 1345], title: "奄美{あまみ}・沖縄{おきなわ}の 島{しま}",
        labels: [{ text: "尖閣{せんかく}諸島{しょとう}", at: [45, 1195] }, { text: "奄美{あまみ}（鹿児島県{かごしまけん}）", at: [105, 1085] }],
      },
      { box: "ogasawara", part: "ogasawara", fit: [905, 1115, 990, 1345], title: "小笠原{おがさわら}" },
    ],
    islands: [
      { at: [455.1, 550.1], size: [8, 4.8], ring: "takeshima", text: "竹島{たけしま}" },
      { at: [1209.5, 163.3], size: [19, 3.6], text: "北方{ほっぽう}領土{りょうど}" },
    ],
  },
];

export const sheetById = (id) => SHEETS.find((s) => s.id === id);
export const prefsOf = (sheet) => PREFECTURES.filter((p) => !sheet.regions || sheet.regions.includes(p.region));
/** 地図の わくに 見える はんい（地図の 座標） [x, y, w, h] */
export function viewOf({ scale, from, origin, orient }) {
  const [w, h] = FRAME[orient];
  return [from[0] - origin[0] / scale, from[1] - origin[1] / scale, w / scale, h / scale];
}
/** 四角も 点線も 通さない 場所（題名・わく・小さい 島の 名前） [x, y, w, h]（mm） */
export function blocksOf(sheet) {
  const [vx, vy] = viewOf(sheet);
  return [...Object.values(sheet.boxes), ...(sheet.islands || []).map((l) => [(l.at[0] - vx) * sheet.scale, (l.at[1] - vy) * sheet.scale, ...l.size])];
}
/** 別の わくの 地図の はんい（見出しの 分 INSET_HEAD を 上に あける） */
export const INSET_HEAD = 5.5;
export function insetViewOf(sheet, inset) {
  const [, , bw, bh] = sheet.boxes[inset.box];
  const w = bw, h = bh - INSET_HEAD;
  const [x0, y0, x1, y1] = inset.fit;
  const k = Math.min(w / (x1 - x0), h / (y1 - y0));
  return { view: [(x0 + x1) / 2 - w / k / 2, (y0 + y1) / 2 - h / k / 2, w / k, h / k], k };
}
/** 県に 打つ 点（点線の はし）の 場所（mm） */
export function anchorOf(sheet, code) {
  const p = PARTS[code];
  if (p.main) {
    const [vx, vy] = viewOf(sheet);
    const [dx, dy] = sheet.dots?.[code] || [0, 0];
    return [(p.main.label[0] - vx) * sheet.scale + dx, (p.main.label[1] - vy) * sheet.scale + dy];
  }
  const inset = sheet.insets.find((i) => p[i.part]);
  const { view, k } = insetViewOf(sheet, inset);
  const [bx, by] = sheet.boxes[inset.box];
  return [bx + (p[inset.part].label[0] - view[0]) * k, by + INSET_HEAD + (p[inset.part].label[1] - view[1]) * k];
}
/** PDF のファイル名（downloads/ の中） */
export const pdfName = (sheet, text) => `${sheet.id}-${text}.pdf`;
