// ものしり（ずかん・くいず）の ぶんるい。じゅんばんは でーたの ならびと おなじ。
export const FACT_CATEGORIES = [
  { id: "building", name: "建物{たてもの}" },
  { id: "culture", name: "文化{ぶんか}" },
  { id: "nature", name: "自然{しぜん}" },
  { id: "food", name: "食{た}べ物{もの}" },
];

/** [えもじ, なまえ, せつめい] → { emoji, name, setsumei } */
export const F = (emoji, name, setsumei) => ({ emoji, name, setsumei });
