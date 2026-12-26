// せかいちず で つかう くに（ゆうめいな くにだけ）。code は Natural Earth の ADM0_A3。
// もじは「漢字{よみ}」と カタカナで かく（js/core/text.js が せっていの ひょうきに する）。
// ⚠️ くにを ふやしたら tools/build_world_map.py の GAME_COUNTRIES にも たして、ちずを つくりなおす。
//    印刷用の 世界地図は tools/build_print_world.py の GAME と、print/world-sheets.js（色 SHADES・四角の 場所 panels・大陸の 地図の left / right）にも たす。
//    地図の 番号は この ならび順なので、とちゅうに たすと 番号が ずれる（印刷ずみの 紙と あわなく なる）。
// emoji（ゆうめいな もの）は ぜんぶ ちがうものにする。setsumei は 1ぶん。
export const CONTINENTS = [
  { id: "asia", name: "アジア", color: "#ffb38a" },
  { id: "europe", name: "ヨーロッパ", color: "#c9a6ef" },
  { id: "africa", name: "アフリカ", color: "#f5d36a" },
  { id: "namerica", name: "北{きた}アメリカ", color: "#7ec8f0" },
  { id: "samerica", name: "南{みなみ}アメリカ", color: "#8fd6a8" },
  { id: "oceania", name: "オセアニア", color: "#f0a3d0" },
];

const C = (code, kana, continent, flag, emoji, meibutsu, setsumei) => ({ code, kana, continent, flag, emoji, meibutsu, setsumei });

export const COUNTRIES = [
  C("JPN", "日本{=にほん}", "asia", "svg:flag-jpn", "svg:fuji", "富士山{=ふじさん}", "日本{=にほん}で 一番{いちばん} 高{たか}い 山{やま}だよ。"),
  C("KOR", "韓国{かんこく}", "asia", "svg:flag-kor", "svg:kimchi", "キムチ", "白菜{はくさい}を 唐辛子{~とうがらし}で 漬{~つ}けた、からい 漬物{~つけもの}だよ。"),
  C("CHN", "中国{ちゅうごく}", "asia", "svg:flag-chn", "svg:panda", "パンダ", "白{しろ}と 黒{くろ}の パンダの ふるさとだよ。"),
  C("IND", "インド", "asia", "svg:flag-ind", "svg:india-curry", "カレー", "いろいろな スパイスを 使{つか}った カレーが 有名{ゆうめい}だよ。"),
  C("THA", "タイ", "asia", "svg:flag-tha", "svg:elephant", "ゾウ", "ゾウは タイの 大切{たいせつ}な 動物{どうぶつ}だよ。"),
  C("IDN", "インドネシア", "asia", "svg:flag-idn", "svg:komodo", "コモドオオトカゲ", "世界{せかい}で 一番{いちばん} 大{おお}きな トカゲが 住{~す}んでいるよ。"),
  C("GBR", "イギリス", "europe", "svg:flag-gbr", "svg:big-ben", "ビッグ・ベン", "ロンドンに ある、大{おお}きな 時計台{とけいだい}だよ。"),
  C("FRA", "フランス", "europe", "svg:flag-fra", "svg:croissant", "クロワッサン", "サクサクの パン、クロワッサンが 有名{ゆうめい}だよ。"),
  C("DEU", "ドイツ", "europe", "svg:flag-deu", "svg:pretzel", "プレッツェル", "結{むす}び目{め}の 形{かたち}を した パンだよ。"),
  C("ITA", "イタリア", "europe", "svg:flag-ita", "svg:pizza", "ピザ", "ピザや スパゲッティの ふるさとだよ。"),
  C("ESP", "スペイン", "europe", "svg:flag-esp", "svg:paella", "パエリア", "大{おお}きな 鍋{~なべ}で えびや 貝{かい}と ご飯{~はん}を 炊{~た}く 料理{りょうり}だよ。"),
  C("NLD", "オランダ", "europe", "svg:flag-nld", "svg:tulip", "チューリップ", "春{はる}に なると、チューリップの 畑{はたけ}が 一面{いちめん}に 咲{~さ}くよ。"),
  C("RUS", "ロシア", "europe", "svg:flag-rus", "svg:matryoshka", "マトリョーシカ", "人形{にんぎょう}の 中{なか}に、小{ちい}さな 人形{にんぎょう}が 何個{なんこ}も 入{はい}っているよ。"),
  C("EGY", "エジプト", "africa", "svg:flag-egy", "svg:camel", "ラクダ", "砂漠{~さばく}を 歩{ある}くのが 得意{とくい}で、人{ひと}や 荷物{にもつ}を 運{はこ}ぶ 動物{どうぶつ}だよ。"),
  C("KEN", "ケニア", "africa", "svg:flag-ken", "svg:giraffe", "キリン", "広{ひろ}い 草原{そうげん}で、キリンや ライオンが 暮{~く}らしているよ。"),
  C("ZAF", "南{みなみ}アフリカ", "africa", "svg:flag-zaf", "svg:penguin", "ペンギン", "海辺{~うみべ}に ペンギンが 住{~す}んでいる 浜{はま}が あるよ。"),
  C("USA", "アメリカ", "namerica", "svg:flag-usa", "svg:liberty", "自由{じゆう}の 女神{めがみ}", "ニューヨークに ある、大{おお}きな 女神{めがみ}さまの 像{ぞう}だよ。"),
  C("CAN", "カナダ", "namerica", "svg:flag-can", "svg:maple-syrup", "メープルシロップ", "カエデの 木{き}から 採{~と}れる、甘{あま}い シロップだよ。"),
  C("MEX", "メキシコ", "namerica", "svg:flag-mex", "svg:taco", "タコス", "とうもろこしの 薄{~うす}い 生地{きじ}で、肉{にく}や 野菜{やさい}を 包{~つつ}んだ 料理{りょうり}だよ。"),
  C("BRA", "ブラジル", "samerica", "svg:flag-bra", "svg:soccer", "サッカー", "サッカーが とても 強{つよ}くて、みんな 大好{だいす}きだよ。"),
  C("ARG", "アルゼンチン", "samerica", "svg:flag-arg", "svg:tango", "タンゴ", "二人{ふたり}で 組{く}みに なって 踊{~おど}る、タンゴの ふるさとだよ。"),
  C("PER", "ペルー", "samerica", "svg:flag-per", "svg:alpaca", "アルパカ", "ふわふわの 毛{け}の アルパカが 暮{~く}らしているよ。"),
  C("AUS", "オーストラリア", "oceania", "svg:flag-aus", "svg:kangaroo", "カンガルー", "お腹{~なか}の 袋{~ふくろ}で 赤{あか}ちゃんを 育{そだ}てる、カンガルーが いるよ。"),
  C("NZL", "ニュージーランド", "oceania", "svg:flag-nzl", "svg:sheep", "ヒツジ", "人{ひと}よりも ヒツジの ほうが ずっと 多{おお}いよ。"),
];
