// クイズの 絵（アイコン）の 名前（記法「漢字{よみ}」とカタカナ）。
// 正解の あとに 「〇〇 だね」と 言う・選択肢を 読み上げる ときに 使う。
// 子どもが ふつうに 呼ぶ 名前に する。
export const NAMES = {
  // 動物・生き物
  dog: "イヌ", cat: "ネコ", cow: "ウシ", pig: "ブタ", frog: "カエル", chicken: "ニワトリ", lion: "ライオン",
  sheep: "ヒツジ", horse: "ウマ", owl: "フクロウ", duck: "アヒル", chick: "ヒヨコ", mouse: "ネズミ",
  rabbit: "ウサギ", monkey: "サル", elephant: "ゾウ", giraffe: "キリン", panda: "パンダ", zebra: "シマウマ",
  penguin: "ペンギン", tiger: "トラ", bear: "クマ", kangaroo: "カンガルー", camel: "ラクダ",
  deer: "シカ", tanuki: "タヌキ", squirrel: "リス", hedgehog: "ハリネズミ",
  whale: "クジラ", dolphin: "イルカ", fish: "魚{さかな}", octopus: "タコ", crab: "カニ",
  turtle: "カメ", snail: "カタツムリ", bee: "ハチ", butterfly: "チョウチョ", ladybug: "テントウムシ",
  parrot: "インコ", flamingo: "フラミンゴ",
  // 果物・野菜・食べ物
  apple: "りんご", banana: "バナナ", grapes: "ぶどう", strawberry: "いちご", mikan: "みかん", melon: "メロン",
  watermelon: "すいか", lemon: "レモン", orange: "オレンジ", cherry: "さくらんぼ",
  carrot: "にんじん", cabbage: "キャベツ", potato: "じゃがいも", corn: "とうもろこし",
  mushroom: "きのこ", peanut: "ピーナッツ", olive: "オリーブ", cake: "ケーキ", "birthday-cake": "たんじょうび ケーキ",
  "soft-cream": "ソフト クリーム", "rice-ball": "おにぎり", "rice-bowl": "ごはん", croissant: "パン", pizza: "ピザ",
  curry: "カレー", "ramen-shoyu": "ラーメン", sushi: "おすし", dango: "おだんご", "tsukimi-dango": "お月見{~つきみ} だんご", cheese: "チーズ", egg: "たまご",
  milk: "牛乳{~ぎゅうにゅう}", "green-tea": "お茶{ちゃ}", garlic: "にんにく",
  // もの
  umbrella: "かさ", glasses: "めがね", toothbrush: "歯{~は}ブラシ", scissors: "はさみ", pencil: "えんぴつ",
  spoon: "スプーン", shoe: "くつ", towel: "タオル", "game-clock": "時計{とけい}", story: "本{ほん}", palette: "絵{え}の具{~ぐ}",
  gift: "プレゼント", crown: "王冠{~おうかん}", balloon: "風船{~ふうせん}", kite: "たこ", drum: "たいこ",
  trumpet: "ラッパ", violin: "バイオリン", soccer: "ボール", teddy: "クマの ぬいぐるみ", robot: "ロボット",
  frypan: "フライパン", fridge: "冷蔵庫{~れいぞうこ}", "iron-kettle": "やかん", ice: "氷{~こおり}", rock: "石{いし}",
  signal: "信号{~しんごう}", onsen: "お風呂{~ふろ}", ski: "スキー", windmill: "ふうしゃ",
  // 体
  ear: "耳{みみ}", nose: "鼻{~はな}", eyes: "目{め}", hand: "手{て}",
  // 乗り物
  car: "車{くるま}", bus: "バス", densha: "電車{でんしゃ}", airplane: "飛行機{~ひこうき}", sailboat: "船{ふね}",
  bicycle: "自転車{~じてんしゃ}", "fire-truck": "消防車{~しょうぼうしゃ}", ambulance: "救急車{~きゅうきゅうしゃ}",
  "police-car": "パトカー", tractor: "トラクター", helicopter: "ヘリコプター", rocket: "ロケット",
  // 自然・季節
  sun: "お日{ひ}さま", moon: "お月{つき}さま", star: "星{ほし}", rainbow: "虹{~にじ}", snowman: "雪{ゆき}だるま",
  sky: "雲{くも}", wave: "海{うみ}", tree: "木{き}", sakura: "桜{~さくら}", sunflower: "ひまわり", tulip: "チューリップ",
  clover: "クローバー", cactus: "サボテン", bamboo: "竹{たけ}", "xmas-tree": "クリスマス ツリー",
  koinobori: "こいのぼり", tanabata: "七夕{~たなばた}の かざり", "hina-dolls": "ひな 人形{~にんぎょう}",
  kabuto: "かぶと", yoyo: "ヨーヨー", puzzle: "パズル", burger: "ハンバーガー", "tropical-beach": "海{うみ}",
  // 日本・世界
  ninja: "忍者{~にんじゃ}", maiko: "舞妓{~まいこ}さん",
  kabuki: "歌舞伎{~かぶき}", daruma: "だるま", kokeshi: "こけし", matryoshka: "マトリョーシカ", "torii-row": "鳥居{~とりい}",
  pagoda: "五重塔{ごじゅうのとう}", "big-ben": "ビッグ・ベン", natto: "納豆{~なっとう}", pretzel: "プレッツェル",
  nori: "のり",
  "flag-jpn": "日本{=にほん}の 旗{~はた}", "flag-kor": "韓国{かんこく}の 旗{~はた}", "flag-chn": "中国{ちゅうごく}の 旗{~はた}",
  // 車・虫・宇宙・恐竜
  excavator: "ショベルカー", "crane-truck": "クレーン車{しゃ}", "mixer-truck": "ミキサー車{しゃ}", "dump-truck": "ダンプカー",
  beetle: "カブトムシ", stag: "クワガタ", cicada: "セミ", grasshopper: "バッタ", mantis: "カマキリ", dragonfly: "トンボ",
  ant: "アリ", spider: "クモ", earth: "地球{~ちきゅう}", mars: "火星{かせい}", saturn: "土星{どせい}", jupiter: "木星{もくせい}",
  trex: "ティラノ サウルス", triceratops: "トリケラトプス", stegosaurus: "ステゴ サウルス", pteranodon: "プテラノドン",
  sauropod: "首{~くび}の 長{なが}い 恐竜{~きょうりゅう}",
  // よく みよう で 使う 絵
  pineapple: "パイナップル", gelato: "アイス", boomerang: "ブーメラン", "tokyo-tower": "東京{とうきょう} タワー",
  lobster: "えび", "maple-syrup": "シロップ", "akita-dog": "イヌ", taco: "タコス",
};
