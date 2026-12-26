// 壁に 貼る 地図（印刷用の PDF）の 一覧。ダウンロードの ページ（prints.html）と、PDF を 作る 側（print/sheets.js）が 使う。
// 中身の 配置は print/sheets.js。PDF は tools/build_prints.mjs が downloads/ に 作る。

/** 文字の表記（白地図は ひらがなだけ） */
export const PRINT_TEXTS = [
  { id: "hira", label: "ひらがな" },
  { id: "furigana", label: "漢字{かんじ}＋ふりがな" },
];

/** 地図（id は ファイル名に つかうので 変えない）。group: ページで まとめる ところ（PRINT_GROUPS）。それぞれの はじめが 1枚の 全体図 */
export const PRINT_GROUPS = [
  { id: "japan", title: "日本{=にほん}の 地図{ちず}" },
  { id: "world", title: "世界{せかい}の 地図{ちず}" },
];
export const PRINTS = [
  { id: "japan", group: "japan", title: "日本{=にほん}地図{ちず}" },
  { id: "hokkaido-tohoku", group: "japan", title: "北海道{ほっかいどう}・東北{とうほく}" },
  { id: "kanto", group: "japan", title: "関東{かんとう}地方{ちほう}" },
  { id: "chubu", group: "japan", title: "中部{ちゅうぶ}地方{ちほう}" },
  { id: "kinki", group: "japan", title: "近畿{きんき}地方{ちほう}" },
  { id: "chugoku-shikoku", group: "japan", title: "中国{ちゅうごく}・四国{しこく}" },
  { id: "kyushu", group: "japan", title: "九州{きゅうしゅう}・沖縄{おきなわ}" },
  { id: "world", group: "world", title: "世界{せかい}地図{ちず}" },
  { id: "asia-oceania", group: "world", title: "アジア・オセアニア" },
  { id: "europe-africa", group: "world", title: "ヨーロッパ・アフリカ" },
  { id: "americas", group: "world", title: "北{きた}アメリカ・南{みなみ}アメリカ" },
];
export const printTitle = (id) => PRINTS.find((p) => p.id === id).title;

/** PDF の ファイル名（downloads/ の 中）。text: PRINT_TEXTS の id。白地図は "blank" */
export const pdfFile = (id, text) => `${id}-${text}.pdf`;
/** 見本の 画像 */
export const thumbFile = (id) => `thumbs/${id}.jpg`;
