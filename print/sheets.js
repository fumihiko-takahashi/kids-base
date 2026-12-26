// 印刷用の地図（PDF）の一覧。print/sheet.html・print/index.html・tools/build_prints.mjs が使う。
// 文字は記法「漢字{よみ}」で書く。
// PDF は A4 の比（1:√2）で作るので、A4 にも A3 にも そのまま 印刷できる。

/** 文字の表記（PDF はこの2つを作る） */
export const PRINT_TEXTS = [
  { id: "hira", label: "ひらがな" },
  { id: "furigana", label: "漢字{かんじ}＋ふりがな" },
];

/**
 * 1枚ずつの紙。
 *   kind: "region"（地方の地図）
 *   region: js/data/prefectures.js の REGIONS の id
 *   orient: "landscape" | "portrait"
 */
export const SHEETS = [
  { id: "japan-kanto", kind: "region", region: "kanto", orient: "landscape" },
];

export const sheetById = (id) => SHEETS.find((s) => s.id === id);
/** PDF のファイル名（downloads/ の中） */
export const pdfName = (sheet, text) => `${sheet.id}-${text}.pdf`;
