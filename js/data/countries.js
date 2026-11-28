// せかいちず で つかう くに（ゆうめいな くにだけ）。code は Natural Earth の ADM0_A3。
// ⚠️ くにを ふやしたら tools/build_world_map.py の GAME_COUNTRIES にも たして、ちずを つくりなおす。
// emoji（めいぶつ）は ぜんぶ ちがうものにする。setsumei は ひらがな 1ぶん。
export const CONTINENTS = [
  { id: "asia", name: "あじあ", color: "#ffb38a" },
  { id: "europe", name: "よーろっぱ", color: "#c9a6ef" },
  { id: "africa", name: "あふりか", color: "#f5d36a" },
  { id: "namerica", name: "きたあめりか", color: "#7ec8f0" },
  { id: "samerica", name: "みなみあめりか", color: "#8fd6a8" },
  { id: "oceania", name: "おせあにあ", color: "#f0a3d0" },
];

const C = (code, kana, continent, flag, emoji, meibutsu, setsumei) => ({ code, kana, continent, flag, emoji, meibutsu, setsumei });

export const COUNTRIES = [
  C("JPN", "にほん", "asia", "🇯🇵", "svg:fuji", "ふじさん", "にほんで いちばん たかい やまだよ。"),
  C("KOR", "かんこく", "asia", "🇰🇷", "svg:kimchi", "きむち", "はくさいを とうがらしで つけた、からい つけものだよ。"),
  C("CHN", "ちゅうごく", "asia", "🇨🇳", "svg:panda", "ぱんだ", "しろと くろの ぱんだの ふるさとだよ。"),
  C("IND", "いんど", "asia", "🇮🇳", "svg:curry", "かれー", "いろいろな すぱいすを つかった かれーが ゆうめいだよ。"),
  C("THA", "たい", "asia", "🇹🇭", "svg:elephant", "ぞう", "ぞうは たいの たいせつな どうぶつだよ。"),
  C("IDN", "いんどねしあ", "asia", "🇮🇩", "svg:komodo", "こもどおおとかげ", "せかいで いちばん おおきな とかげが すんでいるよ。"),
  C("GBR", "いぎりす", "europe", "🇬🇧", "svg:big-ben", "びっぐべん", "ろんどんに ある、おおきな とけいだいだよ。"),
  C("FRA", "ふらんす", "europe", "🇫🇷", "svg:croissant", "くろわっさん", "さくさくの ぱん、くろわっさんが ゆうめいだよ。"),
  C("DEU", "どいつ", "europe", "🇩🇪", "svg:pretzel", "ぷれっつぇる", "むすびめの かたちを した ぱんだよ。"),
  C("ITA", "いたりあ", "europe", "🇮🇹", "svg:pizza", "ぴざ", "ぴざや すぱげってぃの ふるさとだよ。"),
  C("ESP", "すぺいん", "europe", "🇪🇸", "svg:paella", "ぱえりあ", "おおきな なべで えびや かいと ごはんを たく りょうりだよ。"),
  C("NLD", "おらんだ", "europe", "🇳🇱", "svg:tulip", "ちゅーりっぷ", "はるに なると、ちゅーりっぷの はたけが いちめんに さくよ。"),
  C("RUS", "ろしあ", "europe", "🇷🇺", "svg:matryoshka", "まとりょーしか", "にんぎょうの なかに、ちいさな にんぎょうが なんこも はいっているよ。"),
  C("EGY", "えじぷと", "africa", "🇪🇬", "svg:camel", "らくだ", "さばくには おおきな ぴらみっどが あって、らくだに のって みに いけるよ。"),
  C("KEN", "けにあ", "africa", "🇰🇪", "svg:giraffe", "きりん", "ひろい そうげんで、きりんや らいおんが くらしているよ。"),
  C("ZAF", "みなみあふりか", "africa", "🇿🇦", "svg:penguin", "ぺんぎん", "うみべに ぺんぎんが すんでいる はまが あるよ。"),
  C("USA", "あめりか", "namerica", "🇺🇸", "svg:liberty", "じゆうの めがみ", "にゅーよーくに ある、おおきな めがみさまの ぞうだよ。"),
  C("CAN", "かなだ", "namerica", "🇨🇦", "svg:maple-syrup", "めーぷるしろっぷ", "かえでの きから とれる、あまい しろっぷだよ。"),
  C("MEX", "めきしこ", "namerica", "🇲🇽", "svg:taco", "たこす", "とうもろこしの うすい きじで、にくや やさいを つつんだ りょうりだよ。"),
  C("BRA", "ぶらじる", "samerica", "🇧🇷", "svg:soccer", "さっかー", "さっかーが とても つよくて、みんな だいすきだよ。"),
  C("ARG", "あるぜんちん", "samerica", "🇦🇷", "svg:tango", "たんご", "ふたりで くみに なって おどる、たんごの ふるさとだよ。"),
  C("PER", "ぺるー", "samerica", "🇵🇪", "svg:alpaca", "あるぱか", "ふわふわの けの あるぱかが くらしているよ。"),
  C("AUS", "おーすとらりあ", "oceania", "🇦🇺", "svg:kangaroo", "かんがるー", "おなかの ふくろで あかちゃんを そだてる、かんがるーが いるよ。"),
  C("NZL", "にゅーじーらんど", "oceania", "🇳🇿", "svg:sheep", "ひつじ", "ひとよりも ひつじの ほうが ずっと おおいよ。"),
];
