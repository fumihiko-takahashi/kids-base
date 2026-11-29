// ことばの ゲームで つかう ことば（え は すでに ある オリジナルの アイコン）。
// word：がめんに だす ことば（「漢字{よみ}」と カタカナの きほう）／kana：よみ（ひらがな。おとの かず・はじめの おと に つかう）
// group：なかま（どうぶつ・くだもの など）／hot・cold：あつい・つめたい（どんな もの？ で つかう）
export const GROUPS = {
  fruit: "くだもの・やさい",
  animal: "どうぶつ",
  ride: "のりもの",
  food: "たべもの・のみもの",
  plant: "はな・き",
  thing: "もの", // ⚠️ なかまはずれ には つかわない（どれも「もの」なので）
};

const V = (icon, word, kana, group, extra = {}) => ({ icon: `svg:${icon}`, word, kana, group, ...extra });

export const VOCAB = [
  V("apple", "りんご", "りんご", "fruit"),
  V("peach", "もも", "もも", "fruit"),
  V("melon", "メロン", "めろん", "fruit"),
  V("strawberry", "いちご", "いちご", "fruit"),
  V("grapes", "ぶどう", "ぶどう", "fruit"),
  V("watermelon", "すいか", "すいか", "fruit"),
  V("mikan", "みかん", "みかん", "fruit"),
  V("pear", "なし", "なし", "fruit"),
  V("pineapple", "パイナップル", "ぱいなっぷる", "fruit"),
  V("corn", "とうもろこし", "とうもろこし", "fruit"),
  V("cabbage", "キャベツ", "きゃべつ", "fruit"),
  V("kiwi", "キウイ", "きうい", "fruit"),
  V("panda", "パンダ", "ぱんだ", "animal"),
  V("elephant", "ゾウ", "ぞう", "animal"),
  V("giraffe", "キリン", "きりん", "animal"),
  V("penguin", "ペンギン", "ぺんぎん", "animal", { cold: true }),
  V("lion", "ライオン", "らいおん", "animal"),
  V("kangaroo", "カンガルー", "かんがるー", "animal"),
  V("sheep", "ヒツジ", "ひつじ", "animal"),
  V("camel", "ラクダ", "らくだ", "animal"),
  V("deer", "シカ", "しか", "animal"),
  V("crab", "カニ", "かに", "animal"),
  V("dolphin", "イルカ", "いるか", "animal"),
  V("bear", "クマ", "くま", "animal"),
  V("tanuki", "タヌキ", "たぬき", "animal"),
  V("dinosaur", "恐竜{きょうりゅう}", "きょうりゅう", "animal"),
  V("car", "車{くるま}", "くるま", "ride"),
  V("airplane", "飛行機{ひこうき}", "ひこうき", "ride"),
  V("bicycle", "自転車{じてんしゃ}", "じてんしゃ", "ride"),
  V("hot-air-balloon", "気球{ききゅう}", "ききゅう", "ride"),
  V("pizza", "ピザ", "ぴざ", "food", { hot: true }),
  V("burger", "ハンバーガー", "はんばーがー", "food"),
  V("sushi", "すし", "すし", "food"),
  V("cheese", "チーズ", "ちーず", "food"),
  V("sausage", "ソーセージ", "そーせーじ", "food"),
  V("gelato", "アイス", "あいす", "food", { cold: true }),
  V("curry", "カレー", "かれー", "food", { hot: true }),
  V("dango", "だんご", "だんご", "food"),
  V("juice", "ジュース", "じゅーす", "food", { cold: true }),
  V("green-tea", "お茶{ちゃ}", "おちゃ", "food", { hot: true }),
  V("croissant", "パン", "ぱん", "food"),
  V("tulip", "チューリップ", "ちゅーりっぷ", "plant"),
  V("sakura", "桜{さくら}", "さくら", "plant"),
  V("cactus", "サボテン", "さぼてん", "plant"),
  V("bamboo", "竹{たけ}", "たけ", "plant"),
  V("soccer", "ボール", "ぼーる", "thing"),
  V("glasses", "めがね", "めがね", "thing"),
  V("kite", "たこ", "たこ", "thing"),
  V("daruma", "だるま", "だるま", "thing"),
];

/** よみを おとの まとまり（はく）に わける。「きゃ」「じゅ」は 1つ、「ー」「っ」「ん」も 1つ */
export function morae(kana) {
  const small = "ゃゅょぁぃぅぇぉゎ";
  const out = [];
  for (const ch of kana) {
    if (small.includes(ch) && out.length) out[out.length - 1] += ch;
    else out.push(ch);
  }
  return out;
}
