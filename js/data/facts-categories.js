// ものしり（ずかん・くいず）の ぶんるい。じゅんばんは でーたの ならびと おなじ。
export const FACT_CATEGORIES = [
  { id: "building", name: "たてもの" },
  { id: "culture", name: "ぶんか" },
  { id: "nature", name: "しぜん" },
  { id: "food", name: "たべもの" },
];

/** [えもじ, なまえ, せつめい] → { emoji, name, setsumei } */
export const F = (emoji, name, setsumei) => ({ emoji, name, setsumei });
