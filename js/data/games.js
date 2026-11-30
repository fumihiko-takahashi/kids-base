// ゲームとレベルの一覧（ここが唯一の定義元）。
// トップ画面・きろく画面・各ゲームはすべてここを読む。
//
// ⚠️ 記録を引き継ぐためのルール（記録は id にひもづいて保存される）
//   1. ゲームの id（"abc" など）は一度公開したら変えない。
//   2. レベルの id は一度公開したら変えない・使い回さない。
//      新しいレベルは並び順のどこに入れてもよいが、id は新しい番号にする
//      （例：1,2,3,4 の間に入れるなら id: "5"）。画面に出る番号は並び順で決まる。
//   3. レベルを削除しても記録は残る（画面には出ない）。同じ id は二度と使わない。
//   4. ゲームを削除しても、あつめた星・しーるは減らない。

// skills：そのレベルが使う 基礎能力（js/data/skills.js の ID。docs/LEARNING_DESIGN.md）。
//   S(主要能力, 副次的能力)。レベルを たしたり かえたりしたら ここと docs/GAME_CATALOG.md を なおす。
const S = (main, sub = []) => ({ main, sub });

export const GAMES = [
  {
    id: "abc",
    name: "ABC",
    sub: "えーびーしー",
    emoji: "🔤",
    color: "#ff9f43",
    path: "games/abc/index.html",
    levels: [
      { id: "1", name: "文字{もじ}を 見{み}てみよう", desc: "さわると 読{よ}んでくれるよ", skills: S(["language.letter_recognition"], ["memory.associative", "perception.auditory_recognition", "creativity_inquiry.curiosity"]) },
      { id: "2", name: "どれかな？", desc: "聞{き}こえた 文字{もじ}を 選{えら}ぼう", skills: S(["language.letter_recognition", "perception.auditory_discrimination"], ["memory.recognition"]) },
      { id: "3", name: "大{おお}きい 文字{もじ} 小{ちい}さい 文字{もじ}", desc: "同{おな}じ 文字{もじ}の 小{ちい}さい 文字{もじ}は どれ？", skills: S(["language.letter_recognition", "perception.visual_discrimination"], ["memory.associative"]) },
      { id: "4", name: "次{つぎ}は 何{なに}かな？", desc: "ABCの 順番{じゅんばん}", skills: S(["memory.sequential"], ["language.letter_recognition"]) },
    ],
  },
  {
    id: "counting",
    name: "数{かぞ}えよう",
    sub: "車{くるま}は 何台{なんだい}？",
    emoji: "🚗",
    color: "#ff6b6b",
    path: "games/counting/index.html",
    levels: [
      { id: "1", name: "いくつ あるかな？", desc: "車{くるま}を 数{かぞ}えよう（5まで）", skills: S(["numerical.counting", "numerical.cardinality"], ["numerical.one_to_one"]) },
      { id: "2", name: "10まで 数{かぞ}えよう", desc: "たくさんの 車{くるま}", skills: S(["numerical.counting", "numerical.cardinality"], ["executive.working_memory"]) },
      { id: "3", name: "色{いろ}で 数{かぞ}えよう", desc: "赤{あか}い 車{くるま}は 何台{なんだい}？", skills: S(["numerical.counting", "executive.selective_attention"], ["perception.visual_search"]) },
      { id: "4", name: "走{はし}る 車{くるま}", desc: "通{とお}った 車{くるま}を 数{かぞ}えよう", skills: S(["numerical.counting", "executive.sustained_attention"], ["perception.visual_tracking"]) },
      { id: "6", name: "速{はや}い 車{くるま}", desc: "車{くるま}が 速{はや}く 走{はし}るよ", skills: S(["numerical.counting", "executive.sustained_attention"], ["perception.visual_tracking"]) },
      { id: "7", name: "2車線{しゃせん}の 道{みち}", desc: "左{ひだり}からも 右{みぎ}からも 来{く}るよ", skills: S(["executive.divided_attention", "numerical.counting"], ["perception.visual_tracking"]) },
      { id: "5", name: "速{はや}い 2車線{しゃせん}", desc: "速{はや}い 車{くるま}が 両方{りょうほう}から 来{く}るよ", skills: S(["executive.divided_attention", "executive.sustained_attention"], ["numerical.counting", "perception.visual_tracking"]) },
      { id: "8", name: "パッと 見{み}て いくつ？", desc: "すぐ かくれる 車{くるま}の 数{かず}", skills: S(["numerical.subitizing"], ["memory.visual", "perception.visual_discrimination"]) },
      { id: "9", name: "どっちが 多{おお}い？", desc: "大{おお}きさに だまされずに くらべよう", skills: S(["numerical.comparison", "numerical.one_to_one"], ["executive.inhibition", "numerical.counting"]) },
      { id: "10", name: "同{おな}じ 数{かず}に しよう", desc: "車{くるま}を 全部{ぜんぶ} とめられる？", skills: S(["numerical.one_to_one", "numerical.comparison"], ["numerical.conservation", "executive.inhibition"]) },
      { id: "11", name: "数{かず}の じゅんばん", desc: "車{くるま}が いるのは いくつの ところ？", skills: S(["numerical.number_line", "numerical.ordinality"], ["spatial.relations"]) },
    ],
  },
  {
    id: "cubes",
    name: "キューブ",
    sub: "いくつ 積{つ}んで あるかな？",
    emoji: "🧊",
    color: "#8b7cf6",
    path: "games/cubes/index.html",
    levels: [
      { id: "1", name: "キューブを 数{かぞ}えよう", desc: "回{まわ}して 見{み}てね", skills: S(["numerical.counting", "spatial.relations"], ["perception.visual_tracking"]) },
      { id: "2", name: "後{うし}ろも 見{み}てね", desc: "後{うし}ろや 下{した}にも あるよ", skills: S(["numerical.counting", "spatial.occlusion"], ["spatial.visualization"]) },
      { id: "3", name: "かくれた キューブ", desc: "見{み}えない キューブを 想像{そうぞう} しよう", skills: S(["spatial.occlusion", "reasoning.deduction"], ["numerical.counting", "spatial.visualization"]) },
      { id: "4", name: "高{たか}い 山{やま}", desc: "たくさん 積{つ}んだ キューブ", skills: S(["numerical.counting", "spatial.visualization"], ["executive.working_memory"]) },
      { id: "5", name: "大{おお}きな 山{やま}", desc: "かくれた キューブが いっぱい", skills: S(["spatial.occlusion", "spatial.visualization"], ["numerical.counting", "executive.working_memory"]) },
      { id: "6", name: "回{まわ}すと どれ？", desc: "頭{あたま}の 中{なか}で 回{まわ}して 同{おな}じ 形{かたち}を さがそう", skills: S(["spatial.mental_rotation"], ["perception.visual_discrimination", "executive.working_memory", "spatial.symmetry"]) },
      { id: "7", name: "上{うえ}から 見{み}ると？", desc: "真上{まうえ}から 見{み}た 形{かたち}は どれ？", skills: S(["spatial.perspective"], ["spatial.occlusion", "spatial.relations"]) },
      { id: "8", name: "同{おな}じ 形{かたち}を つくろう", desc: "マスを 押{お}して キューブを 積{つ}もう", skills: S(["spatial.construction", "spatial.visualization"], ["spatial.relations", "spatial.perspective", "executive.self_monitoring"]) },
      { id: "9", name: "ぱたんと おると？", desc: "おって ぴったり かさなる 形{かたち}", skills: S(["spatial.symmetry"], ["perception.visual_discrimination", "spatial.visualization"]) },
    ],
  },
  {
    id: "addition",
    name: "たし算{ざん}",
    sub: "合{あ}わせて いくつ？",
    emoji: "➕",
    color: "#4dabf7",
    path: "games/addition/index.html",
    levels: [
      { id: "1", name: "果物{くだもの}で たし算{ざん}", desc: "答{こた}えが 5まで", skills: S(["numerical.operations", "numerical.counting"], ["numerical.numeral_quantity"]) },
      { id: "7", name: "5を つくろう", desc: "あと いくつで 5に なる？", skills: S(["numerical.composition", "numerical.relations"], ["numerical.subitizing", "numerical.counting"]) },
      { id: "2", name: "10までの たし算{ざん}", desc: "絵{え}を 見{み}て 数{かぞ}えよう", skills: S(["numerical.operations", "numerical.counting"], ["numerical.numeral_quantity"]) },
      { id: "8", name: "10を つくろう", desc: "あと いくつで 10に なる？", skills: S(["numerical.composition", "numerical.relations"], ["numerical.subitizing", "spatial.relations"]) },
      { id: "9", name: "あと いくつ？", desc: "3 + ？ = 7 の ？は いくつ？", skills: S(["numerical.relations", "numerical.numeral_quantity"], ["numerical.composition", "reasoning.deduction"]) },
      { id: "10", name: "へったら いくつ？", desc: "食{た}べたら 残{のこ}りは いくつ？", skills: S(["numerical.operations"], ["numerical.counting", "reasoning.causal"]) },
      { id: "3", name: "数字{すうじ}で たし算{ざん}", desc: "絵{え}が なくても できるかな？", skills: S(["numerical.numeral_quantity", "numerical.operations"], ["executive.working_memory"]) },
      { id: "4", name: "くり上{あ}がり", desc: "答{こた}えが 10より 大{おお}きい", skills: S(["numerical.composition", "numerical.calculation"], ["executive.working_memory"]) },
      { id: "6", name: "20までの たし算{ざん}", desc: "数字{すうじ}だけで 答{こた}えが 20まで", skills: S(["numerical.calculation"], ["executive.working_memory"]) },
      { id: "5", name: "3つの たし算{ざん}", desc: "3つの 数{かず}で 答{こた}えが 20まで", skills: S(["numerical.calculation"], ["executive.working_memory"]) },
    ],
  },
  {
    id: "prefectures",
    name: "日本{にほん}地図{ちず}",
    sub: "都道府県{とどうふけん}",
    emoji: "🗾",
    color: "#3fb67f",
    path: "games/prefectures/index.html",
    levels: [
      { id: "1", name: "地図{ちず}を 見{み}てみよう", desc: "さわると 教{おし}えてくれるよ", skills: S(["memory.associative"], ["spatial.relations", "creativity_inquiry.curiosity"]) },
      { id: "5", name: "ものしり 図鑑{ずかん}", desc: "建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの}", skills: S(["language.listening_comprehension", "memory.associative"], ["creativity_inquiry.curiosity"]) },
      { id: "2", name: "どこかな？", desc: "地図{ちず}を さわって 答{こた}えよう", skills: S(["memory.associative", "spatial.relations"], ["perception.visual_search"]) },
      { id: "3", name: "これは どこ？", desc: "色{いろ}の ついた ところの 名前{なまえ}", skills: S(["memory.associative", "perception.visual_discrimination"], ["memory.recognition"]) },
      { id: "4", name: "名物{めいぶつ} クイズ", desc: "何{なに}が 有名{ゆうめい}かな？", skills: S(["memory.associative"], ["language.listening_comprehension"]) },
      { id: "6", name: "ものしり クイズ", desc: "建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの} クイズ", skills: S(["memory.associative"], ["language.semantics"]) },
    ],
  },
  {
    id: "clock",
    name: "時計{とけい}",
    sub: "今{いま} 何時{なんじ}？",
    emoji: "🕐",
    color: "#f59f00",
    path: "games/clock/index.html",
    levels: [
      { id: "1", name: "何時{なんじ} かな？", desc: "ちょうどの 時間{じかん}", skills: S(["numerical.time_reading"], ["numerical.numeral_quantity"]) },
      { id: "2", name: "何時半{なんじはん} かな？", desc: "「半{はん}」も あるよ", skills: S(["numerical.time_reading"], ["spatial.relations"]) },
      { id: "3", name: "時計{とけい}を 選{えら}ぼう", desc: "言{い}われた 時間{じかん}の 時計{とけい}は どれ？", skills: S(["numerical.time_reading", "language.listening_comprehension"], ["perception.visual_discrimination"]) },
      { id: "4", name: "針{はり}を 動{うご}かそう", desc: "時計{とけい}を 合{あ}わせてね", skills: S(["numerical.time_reading", "reasoning.causal"], ["sensorimotor.eye_hand"]) },
    ],
  },
  {
    id: "world",
    name: "世界{せかい}地図{ちず}",
    sub: "有名{ゆうめい}な 国{くに}",
    emoji: "🌏",
    color: "#1c9fc4",
    path: "games/world/index.html",
    levels: [
      { id: "1", name: "地図{ちず}を 見{み}てみよう", desc: "さわると 教{おし}えてくれるよ", skills: S(["memory.associative"], ["spatial.relations", "creativity_inquiry.curiosity"]) },
      { id: "6", name: "ものしり 図鑑{ずかん}", desc: "建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの}", skills: S(["language.listening_comprehension", "memory.associative"], ["creativity_inquiry.curiosity"]) },
      { id: "2", name: "どこかな？", desc: "地図{ちず}を さわって 答{こた}えよう", skills: S(["memory.associative", "spatial.relations"], ["perception.visual_search"]) },
      { id: "3", name: "これは どこ？", desc: "色{いろ}の ついた 国{くに}の 名前{なまえ}", skills: S(["memory.associative", "perception.visual_discrimination"], ["memory.recognition"]) },
      { id: "4", name: "有名{ゆうめい}な もの クイズ", desc: "何{なに}が 有名{ゆうめい}かな？", skills: S(["memory.associative"], ["language.listening_comprehension"]) },
      { id: "7", name: "ものしり クイズ", desc: "建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの} クイズ", skills: S(["memory.associative"], ["language.semantics"]) },
      { id: "5", name: "国旗{こっき} クイズ", desc: "旗{はた}を 見{み}て 国{くに}を 当{あ}てよう", skills: S(["memory.associative", "perception.visual_discrimination"], ["memory.recognition"]) },
    ],
  },
  {
    id: "robot",
    name: "ロボット",
    sub: "命令{めいれい}を ならべて 動{うご}かそう",
    emoji: "svg:robot",
    color: "#5c7cfa",
    path: "games/robot/index.html",
    levels: [
      { id: "6", name: "前{まえ}と 後{うし}ろ", desc: "「前{まえ}」と「後{うし}ろ」だけで ゴール", skills: S(["executive.planning", "spatial.orientation"], ["reasoning.seriation"]) },
      { id: "1", name: "動{うご}かしてみよう", desc: "3×3の 小{ちい}さな 盤{ばん}", skills: S(["executive.planning", "spatial.orientation"], ["creativity_inquiry.trial_error"]) },
      { id: "2", name: "曲{ま}がって 進{すす}もう", desc: "4×4の 盤{ばん}", skills: S(["spatial.orientation", "executive.planning"], ["executive.working_memory"]) },
      { id: "7", name: "バグを なおそう", desc: "まちがいが 1つ ある 命令{めいれい}を なおすよ", skills: S(["executive.self_monitoring", "executive.problem_solving"], ["spatial.orientation", "reasoning.deduction", "creativity_inquiry.trial_error"]) },
      { id: "3", name: "壁{かべ}を よけよう", desc: "壁{かべ}の 向{む}こうへ 行{い}けるかな？", skills: S(["executive.problem_solving", "spatial.route"], ["executive.planning"]) },
      { id: "4", name: "星{ほし}を 拾{ひろ}おう", desc: "「拾{ひろ}う」命令{めいれい}が ふえるよ", skills: S(["executive.planning", "executive.problem_solving"], ["reasoning.seriation"]) },
      { id: "5", name: "ロボット 名人{めいじん}", desc: "5×5・壁{かべ}・星{ほし} 2個{こ}", skills: S(["executive.planning", "executive.problem_solving"], ["executive.working_memory", "creativity_inquiry.trial_error"]) },
    ],
  },
  {
    id: "patterns",
    name: "きまりを 見{み}つけよう",
    sub: "つぎは 何{なに}かな？",
    emoji: "svg:pattern",
    color: "#12b886",
    path: "games/patterns/index.html",
    levels: [
      { id: "1", name: "つぎの 色{いろ}", desc: "あか あお あか あお…つぎは？", skills: S(["reasoning.pattern"], ["perception.visual_discrimination", "executive.working_memory"]) },
      { id: "2", name: "つぎの 形{かたち}", desc: "形{かたち}の くりかえし", skills: S(["reasoning.pattern"], ["perception.visual_discrimination", "executive.working_memory"]) },
      { id: "3", name: "ぬけているのは？", desc: "まんなかの ？に 入{はい}るのは どれ？", skills: S(["reasoning.induction", "reasoning.pattern"], ["executive.working_memory"]) },
      { id: "4", name: "だんだん かわる", desc: "大{おお}きく なる・ふえる きまり", skills: S(["reasoning.seriation", "reasoning.induction"], ["numerical.comparison", "numerical.counting"]) },
      { id: "5", name: "なかまはずれ", desc: "1つだけ ちがうのは どれ？", skills: S(["reasoning.classification"], ["perception.feature_extraction", "executive.flexibility"]) },
      { id: "6", name: "同{おな}じ へんか", desc: "上{うえ}と 同{おな}じ ように かわると？", skills: S(["reasoning.analogy"], ["perception.feature_extraction"]) },
      { id: "7", name: "ちがう もので 同{おな}じ きまり", desc: "色{いろ}の きまりと 同{おな}じ 形{かたち}の ならび", skills: S(["reasoning.abstraction", "reasoning.pattern"], ["reasoning.analogy"]) },
      { id: "9", name: "だれの いえ？", desc: "ヒントから かんがえよう", skills: S(["reasoning.deduction"], ["executive.working_memory", "language.listening_comprehension"]) },
      { id: "8", name: "きまりを つくろう", desc: "自分{じぶん}で くりかえしを つくる", skills: S(["creativity_inquiry.construction", "reasoning.pattern"], ["creativity_inquiry.self_directed", "creativity_inquiry.trial_error"]) },
    ],
  },
  {
    id: "rules",
    name: "しんごうと ルール",
    sub: "がまん と きりかえ",
    emoji: "svg:signal",
    color: "#e8590c",
    path: "games/rules/index.html",
    levels: [
      { id: "1", name: "青{あお}で すすめ", desc: "青{あお}に なるまで まってね", skills: S(["executive.inhibition"], ["executive.sustained_attention"]) },
      { id: "2", name: "赤{あか}は とまれ", desc: "赤{あか}の ときは がまん", skills: S(["executive.inhibition", "executive.selective_attention"], ["reasoning.conditional"]) },
      { id: "3", name: "色{いろ}で わけよう", desc: "同{おな}じ 色{いろ}の はこへ", skills: S(["executive.selective_attention", "reasoning.classification"], ["perception.visual_discrimination"]) },
      { id: "4", name: "形{かたち}で わけよう", desc: "同{おな}じ 形{かたち}の はこへ", skills: S(["executive.selective_attention", "reasoning.classification"], ["perception.visual_discrimination"]) },
      { id: "5", name: "ルール チェンジ", desc: "とちゅうで ルールが 2〜3かい かわるよ", skills: S(["executive.flexibility"], ["executive.inhibition", "executive.working_memory"]) },
      { id: "6", name: "あべこべ", desc: "おおきい なら ちいさい。はんたいを おそう", skills: S(["executive.inhibition"], ["executive.working_memory"]) },
      { id: "7", name: "ふたつの ルール", desc: "かんばんの ルールで わけよう", skills: S(["executive.flexibility", "executive.working_memory"], ["reasoning.conditional", "executive.inhibition"]) },
    ],
  },
  {
    id: "memory",
    name: "きおく",
    sub: "見{み}て・きいて おぼえよう",
    emoji: "svg:memory",
    color: "#d6336c",
    path: "games/memory/index.html",
    levels: [
      { id: "1", name: "何{なに}が きえた？", desc: "かくれたら、なくなった ものは どれ？", skills: S(["memory.visual", "memory.recognition"], ["perception.visual_discrimination"]) },
      { id: "2", name: "どこに あった？", desc: "★が あった ばしょを おす", skills: S(["memory.spatial", "memory.recall"], ["spatial.relations"]) },
      { id: "3", name: "ひかった じゅんばん", desc: "ひかった じゅんに おす", skills: S(["memory.sequential", "memory.recall"], ["memory.spatial", "executive.sustained_attention"]) },
      // id "4"（おとの じゅんばん）は むずかしすぎるので けした。id は つかいまわさない
      { id: "5", name: "おつかい", desc: "たのまれた ものを おぼえて かう", skills: S(["memory.auditory", "language.listening_comprehension"], ["memory.recognition", "executive.working_memory"]) },
      { id: "6", name: "ぎゃくの じゅんばん", desc: "ひかった じゅんの ぎゃくから おす", skills: S(["executive.working_memory", "memory.sequential"], ["memory.recall"]) },
    ],
  },
  {
    id: "words",
    name: "ことば",
    sub: "きいて・わけて・つくろう",
    emoji: "svg:words",
    color: "#1971c2",
    path: "games/words/index.html",
    levels: [
      { id: "1", name: "どれかな？", desc: "きこえた ものの 絵{え}を えらぶ", skills: S(["language.receptive_vocabulary"], ["language.listening_comprehension"]) },
      { id: "2", name: "なかまはずれ", desc: "1つだけ ちがう なかまは どれ？", skills: S(["language.semantics", "reasoning.classification"], ["language.receptive_vocabulary"]) },
      { id: "3", name: "どんな もの？", desc: "おおきい・たくさん・つめたい", skills: S(["language.semantics"], ["numerical.comparison", "language.receptive_vocabulary"]) },
      { id: "4", name: "はじめの おと", desc: "「り」で はじまるのは どれ？", skills: S(["language.phonological_awareness"], ["perception.auditory_discrimination", "language.receptive_vocabulary"]) },
      { id: "5", name: "いくつの おと？", desc: "てを たたいて おとを かぞえる", skills: S(["language.phoneme_segmentation"], ["numerical.counting", "language.phonological_awareness"]) },
      { id: "6", name: "ことばを きいて", desc: "「あかい まるの うえに…」は どれ？", skills: S(["language.syntax", "language.listening_comprehension"], ["spatial.relations"]) },
      { id: "7", name: "おねがいを きいて", desc: "いろも かたちも あう ものは？", skills: S(["language.listening_comprehension", "language.syntax"], ["reasoning.deduction", "executive.working_memory"]) },
      { id: "8", name: "ひらがな", desc: "この 文字{もじ}で はじまるのは どれ？", skills: S(["language.letter_recognition"], ["language.phonological_awareness"]) },
      { id: "9", name: "ことばを つくろう", desc: "文字{もじ}を ならべて ことばに", skills: S(["language.letter_recognition", "language.phoneme_segmentation"], ["memory.sequential", "language.expressive_vocabulary"]) },
    ],
  },
  {
    id: "story",
    name: "おはなし",
    sub: "きいて かんがえよう",
    emoji: "svg:story",
    color: "#9c36b5",
    path: "games/story/index.html",
    levels: [
      { id: "1", name: "何{なに}が おきた？", desc: "おはなしを きいて こたえよう", skills: S(["language.listening_comprehension", "language.narrative"], ["memory.auditory"]) },
      { id: "2", name: "じゅんばんに ならべよう", desc: "絵{え}を おはなしの じゅんに", skills: S(["language.narrative", "reasoning.seriation"], ["reasoning.causal"]) },
      { id: "3", name: "どうして かな？", desc: "りゆうを 考{かんが}えよう", skills: S(["reasoning.causal", "language.narrative"], ["language.listening_comprehension"]) },
      { id: "4", name: "つぎは どうなる？", desc: "おはなしの つづきを えらぼう", skills: S(["reasoning.causal", "language.narrative"], ["creativity_inquiry.hypothesis"]) },
      // id "5"（どんな きもち？：きもちを あてる）は ほうしんに より けした。id は つかいまわさない
      { id: "6", name: "どう 思{おも}うかな？", desc: "見{み}て いなかったら どう 思{おも}う？", skills: S(["social_emotional.theory_of_mind", "social_emotional.perspective"], ["language.narrative", "executive.working_memory"]) },
      { id: "7", name: "おはなしを つくろう", desc: "絵{え}を えらんで じぶんの おはなし", skills: S(["language.expression", "creativity_inquiry.construction"], ["language.narrative", "creativity_inquiry.self_directed"]) },
    ],
  },
];

GAMES.push({
  id: "look",
  name: "よく 見{み}よう",
  sub: "さがす・くらべる・たどる",
  emoji: "svg:look",
  color: "#74b816",
  path: "games/look/index.html",
  levels: [
    { id: "1", name: "同{おな}じ ものは どれ？", desc: "いろ・かたち・かずを よく 見{み}よう", skills: S(["perception.visual_discrimination", "perception.feature_extraction"], ["executive.inhibition"]) },
    { id: "2", name: "かくれんぼ", desc: "たくさんの 中{なか}から さがそう", skills: S(["perception.visual_search"], ["executive.selective_attention", "perception.figure_ground"]) },
    { id: "3", name: "どこが ちがう？", desc: "2つの 絵{え}を くらべよう", skills: S(["perception.visual_discrimination", "executive.selective_attention"], ["perception.visual_search", "memory.visual"]) },
    { id: "4", name: "かげは どれ？", desc: "かたちだけで わかるかな", skills: S(["perception.feature_extraction", "perception.figure_ground"], ["perception.visual_discrimination"]) },
    { id: "5", name: "なにが かくれてる？", desc: "すこしずつ 見{み}えて くるよ", skills: S(["perception.visual_closure"], ["reasoning.induction", "executive.inhibition"]) },
    // id "6"（たかい おと・ひくい おと：1つの おとで きいていた）は くらべない と きまらないので けした。
    // id "8"（どっちが たかい おと？）と id "7"（おなじ リズム）は ゲーム「リズムと 音楽」に うつした。id は つかいまわさない
    { id: "9", name: "せんを たどろう", desc: "からまった せんの さきは どこ？", skills: S(["perception.visual_tracking"], ["executive.selective_attention", "perception.figure_ground"]) },
    { id: "10", name: "かさなった かたち", desc: "かさなりの 中{なか}に ある かたちは？", skills: S(["perception.figure_ground", "perception.feature_extraction"], ["perception.visual_discrimination", "spatial.shape_constancy"]) },
  ],
});

GAMES.push({
  id: "rhythm",
  name: "リズムと 音楽{おんがく}",
  sub: "きく・たたく・つくる",
  emoji: "svg:rhythm",
  color: "#f76707",
  path: "games/rhythm/index.html",
  levels: [
    // id "6" は もとの「よく 見よう」の id "8"（ほしは ひきつがれない）。いちばん やさしい 2たく なので さいしょ
    { id: "6", name: "どっちが たかい おと？", desc: "2つの ベルの おとを くらべよう", skills: S(["perception.auditory_discrimination"], ["executive.selective_attention", "memory.auditory"]) },
    { id: "1", name: "いくつ なった？", desc: "てを たたく おとを かぞえよう", skills: S(["numerical.counting", "executive.sustained_attention"], ["executive.working_memory", "perception.auditory_discrimination"]) },
    { id: "2", name: "おなじ リズム", desc: "聞{き}こえた リズムは どれ？", skills: S(["perception.auditory_discrimination", "memory.auditory"], ["reasoning.pattern", "executive.sustained_attention"]) },
    { id: "3", name: "まねっこ たいこ", desc: "きいた リズムを たたこう", skills: S(["memory.auditory", "memory.sequential"], ["sensorimotor.motor_planning", "perception.auditory_discrimination"]) },
    { id: "4", name: "よんで たたこう", desc: "● の しるしを みて たたこう", skills: S(["sensorimotor.motor_planning", "reasoning.pattern"], ["reasoning.abstraction", "sensorimotor.eye_hand"]) },
    { id: "5", name: "おとに あわせて", desc: "ピッ ピッ に あわせて たたこう", skills: S(["sensorimotor.motor_planning", "executive.sustained_attention"], ["perception.auditory_discrimination", "executive.inhibition"]) },
    { id: "8", name: "リズムを つくろう", desc: "ドン・タン・カッで じぶんの リズム", skills: S(["creativity_inquiry.construction", "creativity_inquiry.divergent"], ["reasoning.pattern", "perception.auditory_discrimination"]) },
    { id: "9", name: "つくって たたこう", desc: "じぶんの リズムに あわせて たたこう", skills: S(["creativity_inquiry.construction", "sensorimotor.motor_planning"], ["memory.auditory", "executive.sustained_attention"]) },
    { id: "7", name: "おんがくを つくろう", desc: "たいこと ベルで じぶんの きょく", skills: S(["creativity_inquiry.divergent", "creativity_inquiry.construction"], ["creativity_inquiry.self_directed", "reasoning.pattern"]) },
  ],
});

export const COMING_SOON = [];

export function getGame(id) {
  const g = GAMES.find((x) => x.id === id);
  if (!g) throw new Error(`games.js に "${id}" がありません`);
  return g;
}
