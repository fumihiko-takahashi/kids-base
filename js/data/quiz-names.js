// クイズの 絵（アイコン）の 名前（記法「漢字{よみ}」とカタカナ）。
// 正解の あとに 「〇〇 だね」と 言う・選択肢を 読み上げる ときに 使う。
// 子どもが ふつうに 呼ぶ 名前に する。
export const NAMES = {
  // 動物・生き物
  dog: "イヌ", cat: "ネコ", cow: "ウシ", pig: "ブタ", frog: "カエル", chicken: "ニワトリ", lion: "ライオン",
  sheep: "ヒツジ", horse: "ウマ", owl: "フクロウ", duck: "アヒル", chick: "ヒヨコ", mouse: "ネズミ",
  rabbit: "ウサギ", monkey: "サル", elephant: "ゾウ", giraffe: "キリン", panda: "パンダ", zebra: "シマウマ",
  penguin: "ペンギン", tiger: "トラ", bear: "クマ", kangaroo: "カンガルー", koala: "コアラ", camel: "ラクダ",
  deer: "シカ", fox: "キツネ", tanuki: "タヌキ", squirrel: "リス", hedgehog: "ハリネズミ", hamster: "ハムスター",
  whale: "クジラ", dolphin: "イルカ", fish: "魚{さかな}", octopus: "タコ", crab: "カニ", lobster: "エビ",
  turtle: "カメ", snail: "カタツムリ", bee: "ハチ", butterfly: "チョウチョ", ladybug: "テントウムシ",
  parrot: "インコ", flamingo: "フラミンゴ", sauropod: "恐竜{~きょうりゅう}", alpaca: "アルパカ",
  // 果物・野菜・食べ物
  apple: "りんご", banana: "バナナ", grapes: "ぶどう", strawberry: "いちご", mikan: "みかん", melon: "メロン",
  watermelon: "すいか", peach: "もも", lemon: "レモン", orange: "オレンジ", kiwi: "キウイ", cherry: "さくらんぼ",
  pear: "なし", carrot: "にんじん", cabbage: "キャベツ", potato: "じゃがいも", corn: "とうもろこし",
  mushroom: "きのこ", peanut: "ピーナッツ", olive: "オリーブ", cake: "ケーキ", "birthday-cake": "たんじょうびケーキ",
  "soft-cream": "ソフトクリーム", "rice-ball": "おにぎり", "rice-bowl": "ごはん", croissant: "パン", pizza: "ピザ",
  curry: "カレー", "ramen-shoyu": "ラーメン", sushi: "おすし", dango: "おだんご", cheese: "チーズ", egg: "たまご",
  milk: "牛乳{~ぎゅうにゅう}", "green-tea": "お茶{ちゃ}", umeboshi: "うめぼし", garlic: "にんにく",
  // もの
  umbrella: "かさ", glasses: "めがね", toothbrush: "歯{~は}ブラシ", scissors: "はさみ", pencil: "えんぴつ",
  spoon: "スプーン", shoe: "くつ", towel: "タオル", "game-clock": "時計{とけい}", story: "本{ほん}", palette: "絵{え}の具{~ぐ}",
  gift: "プレゼント", crown: "王冠{~おうかん}", balloon: "風船{~ふうせん}", kite: "たこ", drum: "たいこ",
  trumpet: "ラッパ", violin: "バイオリン", soccer: "ボール", teddy: "クマの ぬいぐるみ", robot: "ロボット",
  frypan: "フライパン", fridge: "冷蔵庫{~れいぞうこ}", "iron-kettle": "やかん", ice: "氷{~こおり}", rock: "石{いし}",
  signal: "信号{~しんごう}", onsen: "お風呂{~ふろ}", ski: "スキー", windmill: "ふうしゃ", gem: "宝石{~ほうせき}",
  // 体
  ear: "耳{みみ}", nose: "鼻{~はな}", eyes: "目{め}", hand: "手{て}",
  // 乗り物
  car: "車{くるま}", bus: "バス", train: "電車{でんしゃ}", airplane: "飛行機{~ひこうき}", sailboat: "船{ふね}",
  bicycle: "自転車{~じてんしゃ}", "fire-truck": "消防車{~しょうぼうしゃ}", ambulance: "救急車{~きゅうきゅうしゃ}",
  "police-car": "パトカー", tractor: "トラクター", helicopter: "ヘリコプター", rocket: "ロケット",
  "hot-air-balloon": "気球{~ききゅう}",
  // 自然・季節
  sun: "お日{ひ}さま", moon: "お月{つき}さま", star: "星{ほし}", rainbow: "虹{~にじ}", snowman: "雪{ゆき}だるま",
  sky: "雲{くも}", wave: "海{うみ}", tree: "木{き}", sakura: "桜{~さくら}", sunflower: "ひまわり", tulip: "チューリップ",
  clover: "クローバー", cactus: "サボテン", bamboo: "竹{たけ}", "xmas-tree": "クリスマスツリー",
  koinobori: "こいのぼり", tanabata: "七夕{~たなばた}の かざり", "hina-dolls": "ひな人形{~にんぎょう}",
  kabuto: "かぶと", yoyo: "ヨーヨー", puzzle: "パズル", burger: "ハンバーガー", cookie: "クッキー", "tropical-beach": "夏{なつ}の 海{うみ}",
  // 日本・世界
  fuji: "富士山{=ふじさん}", sakurajima: "桜島{~さくらじま}", yufudake: "由布岳{=ゆふだけ}", kimono: "着物{~きもの}",
  hanbok: "チマ・チョゴリ", flamenco: "フラメンコの ドレス", ninja: "忍者{~にんじゃ}", maiko: "舞妓{~まいこ}さん",
  kabuki: "歌舞伎{~かぶき}", daruma: "だるま", kokeshi: "こけし", matryoshka: "マトリョーシカ", "torii-row": "鳥居{~とりい}",
  pagoda: "五重塔{=ごじゅうのとう}", "big-ben": "ビッグ・ベン", taco: "タコス", natto: "納豆{~なっとう}", pretzel: "プレッツェル",
  nori: "のり", takoyaki: "たこ焼{~や}き", donut: "ドーナツ", okonomiyaki: "お好{~この}み焼{~や}き", gassho: "合掌造{=がっしょうづく}りの 家{いえ}",
  "white-house": "白{しろ}い 建物{たてもの}", "flag-jpn": "日本{=にほん}の 旗{~はた}", "flag-kor": "韓国{かんこく}の 旗{~はた}", "flag-chn": "中国{ちゅうごく}の 旗{~はた}",
};
