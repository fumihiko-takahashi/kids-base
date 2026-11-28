// ものしり（ずかん・くいず）の ぶんるい。じゅんばんは でーたの ならびと おなじ。
export const FACT_CATEGORIES = [
  { id: "building", name: "たてもの", icon: "🏛️" },
  { id: "culture", name: "ぶんか", icon: "🎎" },
  { id: "nature", name: "しぜん", icon: "🌳" },
  { id: "food", name: "たべもの", icon: "🍙" },
];

/** [えもじ, なまえ, せつめい] → { emoji, name, setsumei } */
export const F = (emoji, name, setsumei) => ({ emoji, name, setsumei });
