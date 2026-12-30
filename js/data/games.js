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
    emoji: "svg:game-abc",
    color: "#ff9f43",
    path: "games/abc/index.html",
    levels: [
      { id: "1", name: "文字{もじ}を 見{み}てみよう", desc: "触{~さわ}ると 読{よ}んでくれるよ", skills: S(["language.letter_recognition"], ["memory.associative", "perception.auditory_recognition", "creativity_inquiry.curiosity"]) },
      { id: "2", name: "どれかな？", desc: "聞{き}こえた 文字{もじ}を 選{えら}ぼう", skills: S(["language.letter_recognition", "perception.auditory_discrimination"], ["memory.recognition"]) },
      { id: "3", name: "大{おお}きい 文字{もじ} 小{ちい}さい 文字{もじ}", desc: "同{おな}じ 文字{もじ}の 小{ちい}さい 文字{もじ}は どれ？", skills: S(["language.letter_recognition", "perception.visual_discrimination"], ["memory.associative"]) },
      { id: "4", name: "次{つぎ}は 何{=なに}かな？", desc: "ABCの 順番{じゅんばん}", skills: S(["memory.sequential"], ["language.letter_recognition"]) },
    ],
  },
  {
    id: "counting",
    name: "数{かぞ}えよう",
    sub: "車{くるま}は 何台{なんだい}？",
    emoji: "svg:car",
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
      { id: "8", name: "パッと 見{み}て いくつ？", desc: "すぐ 隠{~かく}れる 車{くるま}の 数{=かず}", skills: S(["numerical.subitizing"], ["memory.visual", "perception.visual_discrimination"]) },
      { id: "9", name: "どっちが 多{おお}い？", desc: "大{おお}きさに 騙{~だま}されずに 比{~くら}べよう", skills: S(["numerical.comparison", "numerical.one_to_one"], ["executive.inhibition", "numerical.counting"]) },
      { id: "10", name: "同{おな}じ 数{=かず}に しよう", desc: "車{くるま}を 全部{ぜんぶ} 止{と}められる？", skills: S(["numerical.one_to_one", "numerical.comparison"], ["numerical.conservation", "executive.inhibition"]) },
      { id: "11", name: "数{=かず}の 順番{じゅんばん}", desc: "車{くるま}が いるのは いくつの ところ？", skills: S(["numerical.number_line", "numerical.ordinality"], ["spatial.relations"]) },
    ],
  },
  {
    id: "cubes",
    name: "キューブ",
    sub: "いくつ 積{つ}んで あるかな？",
    emoji: "svg:game-cubes",
    color: "#8b7cf6",
    path: "games/cubes/index.html",
    levels: [
      { id: "1", name: "キューブを 数{かぞ}えよう", desc: "回{まわ}して 見{み}てね", skills: S(["numerical.counting", "spatial.relations"], ["perception.visual_tracking"]) },
      { id: "2", name: "後{うし}ろも 見{み}てね", desc: "後{うし}ろや 下{した}にも あるよ", skills: S(["numerical.counting", "spatial.occlusion"], ["spatial.visualization"]) },
      { id: "3", name: "隠{~かく}れた キューブ", desc: "見{み}えない キューブを 想像{そうぞう} しよう", skills: S(["spatial.occlusion", "reasoning.deduction"], ["numerical.counting", "spatial.visualization"]) },
      { id: "4", name: "高{たか}い 山{やま}", desc: "たくさん 積{つ}んだ キューブ", skills: S(["numerical.counting", "spatial.visualization"], ["executive.working_memory"]) },
      { id: "5", name: "大{おお}きな 山{やま}", desc: "隠{~かく}れた キューブが いっぱい", skills: S(["spatial.occlusion", "spatial.visualization"], ["numerical.counting", "executive.working_memory"]) },
      { id: "6", name: "回{まわ}すと どれ？", desc: "頭{あたま}の 中{なか}で 回{まわ}して 同{おな}じ 形{かたち}を 探{~さが}そう", skills: S(["spatial.mental_rotation"], ["perception.visual_discrimination", "executive.working_memory", "spatial.symmetry"]) },
      { id: "7", name: "上{うえ}から 見{み}ると？", desc: "真上{まうえ}から 見{み}た 形{かたち}は どれ？", skills: S(["spatial.perspective"], ["spatial.occlusion", "spatial.relations"]) },
      { id: "8", name: "同{おな}じ 形{かたち}を 作{つく}ろう", desc: "マスを 押{お}して キューブを 積{つ}もう", skills: S(["spatial.construction", "spatial.visualization"], ["spatial.relations", "spatial.perspective", "executive.self_monitoring"]) },
      { id: "9", name: "ぱたんと 折{~お}ると？", desc: "折{~お}って ぴったり 重{~かさ}なる 形{かたち}", skills: S(["spatial.symmetry"], ["perception.visual_discrimination", "spatial.visualization"]) },
    ],
  },
  {
    id: "addition",
    name: "たし算{ざん}",
    sub: "合{あ}わせて いくつ？",
    emoji: "svg:game-plus",
    color: "#4dabf7",
    path: "games/addition/index.html",
    levels: [
      { id: "1", name: "果物{くだもの}で たし算{ざん}", desc: "答{こた}えが 5まで", skills: S(["numerical.operations", "numerical.counting"], ["numerical.numeral_quantity"]) },
      { id: "7", name: "5を 作{つく}ろう", desc: "あと いくつで 5に なる？", skills: S(["numerical.composition", "numerical.relations"], ["numerical.subitizing", "numerical.counting"]) },
      { id: "2", name: "10までの たし算{ざん}", desc: "絵{え}を 見{み}て 数{かぞ}えよう", skills: S(["numerical.operations", "numerical.counting"], ["numerical.numeral_quantity"]) },
      { id: "8", name: "10を 作{つく}ろう", desc: "あと いくつで 10に なる？", skills: S(["numerical.composition", "numerical.relations"], ["numerical.subitizing", "spatial.relations"]) },
      { id: "9", name: "あと いくつ？", desc: "3 + ？ = 7 の ？は いくつ？", skills: S(["numerical.relations", "numerical.numeral_quantity"], ["numerical.composition", "reasoning.deduction"]) },
      { id: "10", name: "減{~へ}ったら いくつ？", desc: "食{た}べたら 残{のこ}りは いくつ？", skills: S(["numerical.operations"], ["numerical.counting", "reasoning.causal"]) },
      { id: "3", name: "数字{すうじ}で たし算{ざん}", desc: "絵{え}が なくても できるかな？", skills: S(["numerical.numeral_quantity", "numerical.operations"], ["executive.working_memory"]) },
      { id: "4", name: "くり上{あ}がり", desc: "答{こた}えが 10より 大{おお}きい", skills: S(["numerical.composition", "numerical.calculation"], ["executive.working_memory"]) },
      { id: "6", name: "20までの たし算{ざん}", desc: "数字{すうじ}だけで 答{こた}えが 20まで", skills: S(["numerical.calculation"], ["executive.working_memory"]) },
      { id: "5", name: "3つの たし算{ざん}", desc: "3つの 数{=かず}で 答{こた}えが 20まで", skills: S(["numerical.calculation"], ["executive.working_memory"]) },
    ],
  },
  {
    id: "prefectures",
    name: "日本{=にほん}地図{ちず}",
    sub: "都道府県{とどうふけん}",
    emoji: "svg:game-japan",
    color: "#3fb67f",
    path: "games/prefectures/index.html",
    levels: [
      { id: "1", name: "地図{ちず}を 見{み}てみよう", desc: "触{~さわ}ると 教{おし}えてくれるよ", skills: S(["memory.associative"], ["spatial.relations", "creativity_inquiry.curiosity"]) },
      { id: "5", name: "ものしり 図鑑{ずかん}", desc: "建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの}", skills: S(["language.listening_comprehension", "memory.associative"], ["creativity_inquiry.curiosity"]) },
      { id: "2", name: "どこかな？", desc: "地図{ちず}を 触{~さわ}って 答{こた}えよう", skills: S(["memory.associative", "spatial.relations"], ["perception.visual_search"]) },
      { id: "3", name: "これは どこ？", desc: "色{いろ}の ついた ところの 名前{なまえ}", skills: S(["memory.associative", "perception.visual_discrimination"], ["memory.recognition"]) },
      { id: "4", name: "名物{めいぶつ} クイズ", desc: "何{=なに}が 有名{ゆうめい}かな？", skills: S(["memory.associative"], ["language.listening_comprehension"]) },
      { id: "6", name: "ものしり クイズ", desc: "建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの} クイズ", skills: S(["memory.associative"], ["language.semantics"]) },
    ],
  },
  {
    id: "clock",
    name: "時計{とけい}",
    sub: "今{いま} 何時{=なんじ}？",
    emoji: "svg:game-clock",
    color: "#f59f00",
    path: "games/clock/index.html",
    levels: [
      { id: "1", name: "何時{=なんじ} かな？", desc: "ちょうどの 時間{じかん}", skills: S(["numerical.time_reading"], ["numerical.numeral_quantity"]) },
      { id: "2", name: "何時半{なんじはん} かな？", desc: "「半{はん}」も あるよ", skills: S(["numerical.time_reading"], ["spatial.relations"]) },
      { id: "3", name: "時計{とけい}を 選{えら}ぼう", desc: "言{い}われた 時間{じかん}の 時計{とけい}は どれ？", skills: S(["numerical.time_reading", "language.listening_comprehension"], ["perception.visual_discrimination"]) },
      { id: "4", name: "針{はり}を 動{うご}かそう", desc: "時計{とけい}を 合{あ}わせてね", skills: S(["numerical.time_reading", "reasoning.causal"], ["sensorimotor.eye_hand"]) },
    ],
  },
  {
    id: "world",
    name: "世界{せかい}地図{ちず}",
    sub: "有名{ゆうめい}な 国{くに}",
    emoji: "svg:game-globe",
    color: "#1c9fc4",
    path: "games/world/index.html",
    levels: [
      { id: "1", name: "地図{ちず}を 見{み}てみよう", desc: "触{~さわ}ると 教{おし}えてくれるよ", skills: S(["memory.associative"], ["spatial.relations", "creativity_inquiry.curiosity"]) },
      { id: "6", name: "ものしり 図鑑{ずかん}", desc: "建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの}", skills: S(["language.listening_comprehension", "memory.associative"], ["creativity_inquiry.curiosity"]) },
      { id: "2", name: "どこかな？", desc: "地図{ちず}を 触{~さわ}って 答{こた}えよう", skills: S(["memory.associative", "spatial.relations"], ["perception.visual_search"]) },
      { id: "3", name: "これは どこ？", desc: "色{いろ}の ついた 国{くに}の 名前{なまえ}", skills: S(["memory.associative", "perception.visual_discrimination"], ["memory.recognition"]) },
      { id: "4", name: "有名{ゆうめい}な もの クイズ", desc: "何{=なに}が 有名{ゆうめい}かな？", skills: S(["memory.associative"], ["language.listening_comprehension"]) },
      { id: "7", name: "ものしり クイズ", desc: "建物{たてもの}・文化{ぶんか}・自然{しぜん}・食{た}べ物{もの} クイズ", skills: S(["memory.associative"], ["language.semantics"]) },
      { id: "5", name: "国旗{こっき} クイズ", desc: "旗{はた}を 見{み}て 国{くに}を 当{あ}てよう", skills: S(["memory.associative", "perception.visual_discrimination"], ["memory.recognition"]) },
    ],
  },
  {
    id: "robot",
    name: "ロボット",
    sub: "命令{めいれい}を 並{~なら}べて 動{うご}かそう",
    emoji: "svg:robot",
    color: "#5c7cfa",
    path: "games/robot/index.html",
    levels: [
      { id: "6", name: "前{まえ}と 後{うし}ろ", desc: "「前{まえ}」と「後{うし}ろ」だけで ゴール", skills: S(["executive.planning", "spatial.orientation"], ["reasoning.seriation"]) },
      { id: "1", name: "動{うご}かしてみよう", desc: "3×3の 小{ちい}さな 盤{ばん}", skills: S(["executive.planning", "spatial.orientation"], ["creativity_inquiry.trial_error"]) },
      { id: "2", name: "曲{ま}がって 進{すす}もう", desc: "4×4の 盤{ばん}", skills: S(["spatial.orientation", "executive.planning"], ["executive.working_memory"]) },
      { id: "7", name: "バグを 直{なお}そう", desc: "間違{~まちが}いが 1つ ある 命令{めいれい}を 直{なお}すよ", skills: S(["executive.self_monitoring", "executive.problem_solving"], ["spatial.orientation", "reasoning.deduction", "creativity_inquiry.trial_error"]) },
      { id: "3", name: "壁{かべ}を よけよう", desc: "壁{かべ}の 向{む}こうへ 行{い}けるかな？", skills: S(["executive.problem_solving", "spatial.route"], ["executive.planning"]) },
      { id: "4", name: "星{ほし}を 拾{ひろ}おう", desc: "「拾{ひろ}う」命令{めいれい}が 増{~ふ}えるよ", skills: S(["executive.planning", "executive.problem_solving"], ["reasoning.seriation"]) },
      { id: "5", name: "ロボット 名人{めいじん}", desc: "5×5・壁{かべ}・星{ほし} 2個{こ}", skills: S(["executive.planning", "executive.problem_solving"], ["executive.working_memory", "creativity_inquiry.trial_error"]) },
    ],
  },
  {
    id: "patterns",
    name: "決{~き}まりを 見{み}つけよう",
    sub: "次{~つぎ}は 何{=なに}かな？",
    emoji: "svg:pattern",
    color: "#12b886",
    path: "games/patterns/index.html",
    levels: [
      { id: "1", name: "次{~つぎ}の 色{いろ}", desc: "赤{あか} 青{あお} 赤{あか} 青{あお}…次{~つぎ}は？", skills: S(["reasoning.pattern"], ["perception.visual_discrimination", "executive.working_memory"]) },
      { id: "2", name: "次{~つぎ}の 形{かたち}", desc: "形{かたち}の 繰{~く}り返{~かえ}し", skills: S(["reasoning.pattern"], ["perception.visual_discrimination", "executive.working_memory"]) },
      { id: "3", name: "抜{~ぬ}けているのは？", desc: "真{~ま}ん中{なか}の ？に 入{はい}るのは どれ？", skills: S(["reasoning.induction", "reasoning.pattern"], ["executive.working_memory"]) },
      { id: "4", name: "だんだん 変{~か}わる", desc: "大{おお}きく なる・増{~ふ}える 決{~き}まり", skills: S(["reasoning.seriation", "reasoning.induction"], ["numerical.comparison", "numerical.counting"]) },
      { id: "5", name: "仲間{~なかま}はずれ", desc: "1つだけ 違{~ちが}うのは どれ？", skills: S(["reasoning.classification"], ["perception.feature_extraction", "executive.flexibility"]) },
      { id: "6", name: "同{おな}じ 変化{~へんか}", desc: "上{うえ}と 同{おな}じ ように 変{~か}わると？", skills: S(["reasoning.analogy"], ["perception.feature_extraction"]) },
      { id: "7", name: "違{~ちが}う もので 同{おな}じ 決{~き}まり", desc: "色{いろ}の 決{~き}まりと 同{おな}じ 形{かたち}の 並{~なら}び", skills: S(["reasoning.abstraction", "reasoning.pattern"], ["reasoning.analogy"]) },
      { id: "9", name: "だれの 家{いえ}？", desc: "ヒントから 考{かんが}えよう", skills: S(["reasoning.deduction"], ["executive.working_memory", "language.listening_comprehension"]) },
      { id: "8", name: "決{~き}まりを 作{つく}ろう", desc: "自分{じぶん}で 繰{~く}り返{~かえ}しを 作{つく}る", skills: S(["creativity_inquiry.construction", "reasoning.pattern"], ["creativity_inquiry.self_directed", "creativity_inquiry.trial_error"]) },
    ],
  },
  {
    id: "rules",
    name: "信号{~しんごう}と ルール",
    sub: "我慢{~がまん} と 切{き}り替{~か}え",
    emoji: "svg:signal",
    color: "#e8590c",
    path: "games/rules/index.html",
    levels: [
      { id: "1", name: "青{あお}で 進{~すす}め", desc: "青{あお}に なるまで 待{~ま}ってね", skills: S(["executive.inhibition"], ["executive.sustained_attention"]) },
      { id: "2", name: "赤{あか}は 止{と}まれ", desc: "赤{あか}の ときは 我慢{~がまん}", skills: S(["executive.inhibition", "executive.selective_attention"], ["reasoning.conditional"]) },
      { id: "3", name: "色{いろ}で 分{わ}けよう", desc: "同{おな}じ 色{いろ}の はこへ", skills: S(["executive.selective_attention", "reasoning.classification"], ["perception.visual_discrimination"]) },
      { id: "4", name: "形{かたち}で 分{わ}けよう", desc: "同{おな}じ 形{かたち}の はこへ", skills: S(["executive.selective_attention", "reasoning.classification"], ["perception.visual_discrimination"]) },
      { id: "5", name: "ルール チェンジ", desc: "途中{~とちゅう}で ルールが 2〜3回{かい} 変{~か}わるよ", skills: S(["executive.flexibility"], ["executive.inhibition", "executive.working_memory"]) },
      { id: "6", name: "あべこべ", desc: "大{おお}きい なら 小{ちい}さい。反対{~はんたい}を 押{~お}そう", skills: S(["executive.inhibition"], ["executive.working_memory"]) },
      { id: "7", name: "二{ふた}つの ルール", desc: "看板{~かんばん}の ルールで 分{わ}けよう", skills: S(["executive.flexibility", "executive.working_memory"], ["reasoning.conditional", "executive.inhibition"]) },
    ],
  },
  {
    id: "memory",
    name: "記憶{~きおく}",
    sub: "見{み}て・聞{き}いて 覚{~おぼ}えよう",
    emoji: "svg:memory",
    color: "#d6336c",
    path: "games/memory/index.html",
    levels: [
      { id: "1", name: "何{=なに}が 消{~き}えた？", desc: "隠{~かく}れたら、なくなった ものは どれ？", skills: S(["memory.visual", "memory.recognition"], ["perception.visual_discrimination"]) },
      { id: "2", name: "どこに あった？", desc: "★が あった 場所{~ばしょ}を 押{~お}す", skills: S(["memory.spatial", "memory.recall"], ["spatial.relations"]) },
      { id: "3", name: "光{ひか}った 順番{じゅんばん}", desc: "光{ひか}った 順{~じゅん}に 押{~お}す", skills: S(["memory.sequential", "memory.recall"], ["memory.spatial", "executive.sustained_attention"]) },
      // id "4"（おとの じゅんばん）は むずかしすぎるので けした。id は つかいまわさない
      { id: "5", name: "お使{~つか}い", desc: "頼{~たの}まれた ものを 覚{~おぼ}えて 買{か}う", skills: S(["memory.auditory", "language.listening_comprehension"], ["memory.recognition", "executive.working_memory"]) },
      { id: "6", name: "逆{~ぎゃく}の 順番{じゅんばん}", desc: "光{ひか}った 順{~じゅん}の 逆{~ぎゃく}から 押{~お}す", skills: S(["executive.working_memory", "memory.sequential"], ["memory.recall"]) },
    ],
  },
  {
    id: "words",
    name: "言葉{~ことば}",
    sub: "聞{き}いて・分{わ}けて・作{つく}ろう",
    emoji: "svg:words",
    color: "#1971c2",
    path: "games/words/index.html",
    levels: [
      { id: "1", name: "どれかな？", desc: "聞{き}こえた ものの 絵{え}を 選{~えら}ぶ", skills: S(["language.receptive_vocabulary"], ["language.listening_comprehension"]) },
      { id: "2", name: "仲間{~なかま}はずれ", desc: "1つだけ 違{~ちが}う 仲間{~なかま}は どれ？", skills: S(["language.semantics", "reasoning.classification"], ["language.receptive_vocabulary"]) },
      { id: "3", name: "どんな もの？", desc: "大{おお}きい・たくさん・冷{~つめ}たい", skills: S(["language.semantics"], ["numerical.comparison", "language.receptive_vocabulary"]) },
      { id: "4", name: "初{~はじ}めの 音{おと}", desc: "「り」で 始{~はじ}まるのは どれ？", skills: S(["language.phonological_awareness"], ["perception.auditory_discrimination", "language.receptive_vocabulary"]) },
      { id: "5", name: "いくつの 音{おと}？", desc: "手{て}を 叩{~たた}いて 音{おと}を 数{かぞ}える", skills: S(["language.phoneme_segmentation"], ["numerical.counting", "language.phonological_awareness"]) },
      { id: "6", name: "言葉{~ことば}を 聞{き}いて", desc: "「赤{あか}い 丸{まる}の 上{うえ}に…」は どれ？", skills: S(["language.syntax", "language.listening_comprehension"], ["spatial.relations"]) },
      { id: "7", name: "お願{~ねが}いを 聞{き}いて", desc: "色{いろ}も 形{かたち}も 合{あ}う ものは？", skills: S(["language.listening_comprehension", "language.syntax"], ["reasoning.deduction", "executive.working_memory"]) },
      { id: "8", name: "ひらがな", desc: "この 文字{もじ}で 始{~はじ}まるのは どれ？", skills: S(["language.letter_recognition"], ["language.phonological_awareness"]) },
      { id: "9", name: "言葉{~ことば}を 作{つく}ろう", desc: "文字{もじ}を 並{~なら}べて 言葉{~ことば}に", skills: S(["language.letter_recognition", "language.phoneme_segmentation"], ["memory.sequential", "language.expressive_vocabulary"]) },
    ],
  },
  {
    id: "hiragana",
    name: "ひらがな",
    sub: "書{か}いて・直{~なお}して・つなげよう",
    emoji: "svg:game-hiragana",
    color: "#e8364f",
    path: "games/hiragana/index.html",
    levels: [
      { id: "1", name: "なぞって 書{か}こう", desc: "光{ひか}る 丸{まる}から 指{~ゆび}で なぞるよ", skills: S(["sensorimotor.visuomotor", "sensorimotor.fine_motor"], ["language.letter_recognition", "sensorimotor.motor_planning"]) },
      { id: "2", name: "てんてんの 魔法{~まほう}", desc: "「りんこ」を 「りんご」に 直{~なお}そう", skills: S(["language.phonological_awareness", "language.letter_recognition"], ["perception.auditory_discrimination", "perception.visual_discrimination"]) },
      { id: "3", name: "しりとりの 道{みち}", desc: "しりとりで、旗{~はた}まで つなごう", skills: S(["language.phonological_awareness", "language.letter_recognition"], ["executive.planning", "executive.problem_solving", "spatial.route"]) },
    ],
  },
  {
    id: "katakana",
    name: "カタカナ",
    sub: "形{かたち}の ひみつを 見{み}つけよう",
    emoji: "svg:game-katakana",
    color: "#0b7285",
    path: "games/katakana/index.html",
    levels: [
      { id: "1", name: "なぞって 書{か}こう", desc: "そっくりな 字{じ}の ちがいも 見{み}つけよう", skills: S(["sensorimotor.visuomotor", "perception.visual_discrimination"], ["sensorimotor.fine_motor", "language.letter_recognition"]) },
      { id: "2", name: "ひらがなと ペア", desc: "カードを めくって、同{おな}じ 音{おと}を 見{み}つけよう", skills: S(["memory.associative", "memory.spatial"], ["language.letter_recognition", "executive.working_memory"]) },
      { id: "3", name: "線{せん}を 1本{ぽん} 足{た}すと？", desc: "ちがう 字{じ}に 変身{~へんしん}するよ", skills: S(["spatial.visualization", "perception.feature_extraction"], ["language.letter_recognition", "perception.visual_discrimination"]) },
      { id: "4", name: "のばす 音{おと}", desc: "「ケキ」を 「ケーキ」に 直{~なお}そう", skills: S(["language.phonological_awareness", "language.phoneme_segmentation"], ["language.letter_recognition", "perception.auditory_discrimination"]) },
      { id: "5", name: "暗号{~あんごう}を 解{~と}こう", desc: "ヒントの ことばから 字{じ}の 音{おと}を 見{み}つけよう", skills: S(["reasoning.deduction", "language.phoneme_segmentation"], ["language.letter_recognition", "perception.visual_search"]) },
    ],
  },
  {
    id: "kanji",
    name: "漢字{かんじ}",
    sub: "絵{え}から できた 字{じ}の ひみつ",
    emoji: "svg:game-kanji",
    color: "#8a5a2b",
    path: "games/kanji/index.html",
    levels: [
      { id: "1", name: "絵{え}から 漢字{かんじ}へ", desc: "どの 絵{え}が 漢字{かんじ}に なったかな？", skills: S(["reasoning.abstraction", "perception.feature_extraction"], ["language.letter_recognition", "memory.associative"]) },
      { id: "2", name: "漢字{かんじ}の 合体{がったい}", desc: "木{き}と 木{き}を 合{あ}わせると…？", skills: S(["language.semantics", "perception.feature_extraction"], ["spatial.visualization", "language.letter_recognition"]) },
      { id: "3", name: "仲間{~なかま}の しるし", desc: "同{おな}じ 形{かたち}を 見{み}つけて 考{かんが}えよう", skills: S(["reasoning.induction", "reasoning.classification"], ["perception.feature_extraction", "language.letter_recognition", "language.semantics"]) },
    ],
  },
  {
    id: "story",
    name: "お話{はなし}",
    sub: "聞{き}いて 考{かんが}えよう",
    emoji: "svg:story",
    color: "#9c36b5",
    path: "games/story/index.html",
    levels: [
      { id: "1", name: "何{=なに}が 起{~お}きた？", desc: "お話{はなし}を 聞{き}いて 答{こた}えよう", skills: S(["language.listening_comprehension", "language.narrative"], ["memory.auditory"]) },
      { id: "2", name: "順番{じゅんばん}に 並{~なら}べよう", desc: "絵{え}を お話{はなし}の 順{~じゅん}に", skills: S(["language.narrative", "reasoning.seriation"], ["reasoning.causal"]) },
      { id: "3", name: "どうして かな？", desc: "理由{~りゆう}を 考{かんが}えよう", skills: S(["reasoning.causal", "language.narrative"], ["language.listening_comprehension"]) },
      { id: "4", name: "次{~つぎ}は どうなる？", desc: "お話{はなし}の 続{~つづ}きを 選{~えら}ぼう", skills: S(["reasoning.causal", "language.narrative"], ["creativity_inquiry.hypothesis"]) },
      // id "5"（どんな きもち？：きもちを あてる）は ほうしんに より けした。id は つかいまわさない
      { id: "6", name: "どう 思{おも}うかな？", desc: "見{み}て いなかったら どう 思{おも}う？", skills: S(["social_emotional.theory_of_mind", "social_emotional.perspective"], ["language.narrative", "executive.working_memory"]) },
      { id: "7", name: "お話{はなし}を 作{つく}ろう", desc: "絵{え}を 選{~えら}んで 自分{じぶん}の お話{はなし}", skills: S(["language.expression", "creativity_inquiry.construction"], ["language.narrative", "creativity_inquiry.self_directed"]) },
    ],
  },
];

GAMES.push({
  id: "look",
  name: "よく 見{み}よう",
  sub: "探{~さが}す・比{~くら}べる・辿{~たど}る",
  emoji: "svg:look",
  color: "#74b816",
  path: "games/look/index.html",
  levels: [
    { id: "1", name: "同{おな}じ ものは どれ？", desc: "色{いろ}・形{かたち}・数{=かず}を よく 見{み}よう", skills: S(["perception.visual_discrimination", "perception.feature_extraction"], ["executive.inhibition"]) },
    { id: "2", name: "かくれんぼ", desc: "たくさんの 中{なか}から 探{~さが}そう", skills: S(["perception.visual_search"], ["executive.selective_attention", "perception.figure_ground"]) },
    { id: "3", name: "どこが 違{~ちが}う？", desc: "2つの 絵{え}を 比{~くら}べよう", skills: S(["perception.visual_discrimination", "executive.selective_attention"], ["perception.visual_search", "memory.visual"]) },
    { id: "4", name: "影{~かげ}は どれ？", desc: "形{かたち}だけで 分{わ}かるかな", skills: S(["perception.feature_extraction", "perception.figure_ground"], ["perception.visual_discrimination"]) },
    { id: "5", name: "何{=なに}が 隠{~かく}れてる？", desc: "少{すこ}しずつ 見{み}えて くるよ", skills: S(["perception.visual_closure"], ["reasoning.induction", "executive.inhibition"]) },
    // id "6"（たかい おと・ひくい おと：1つの おとで きいていた）は くらべない と きまらないので けした。
    // id "8"（どっちが たかい おと？）と id "7"（おなじ リズム）は ゲーム「リズムと 音楽」に うつした。id は つかいまわさない
    { id: "9", name: "線{せん}を 辿{~たど}ろう", desc: "絡{~から}まった 線{せん}の 先{さき}は どこ？", skills: S(["perception.visual_tracking"], ["executive.selective_attention", "perception.figure_ground"]) },
    { id: "10", name: "重{~かさ}なった 形{かたち}", desc: "重{~かさ}なりの 中{なか}に ある 形{かたち}は？", skills: S(["perception.figure_ground", "perception.feature_extraction"], ["perception.visual_discrimination", "spatial.shape_constancy"]) },
  ],
});

GAMES.push({
  id: "rhythm",
  name: "リズムと 音楽{おんがく}",
  sub: "聞{き}く・叩{~たた}く・作{つく}る",
  emoji: "svg:rhythm",
  color: "#f76707",
  path: "games/rhythm/index.html",
  levels: [
    // id "6" は もとの「よく 見よう」の id "8"（ほしは ひきつがれない）。いちばん やさしい 2たく なので さいしょ
    { id: "6", name: "どっちが 高{たか}い 音{おと}？", desc: "2つの ベルの 音{おと}を 比{~くら}べよう", skills: S(["perception.auditory_discrimination"], ["executive.selective_attention", "memory.auditory"]) },
    { id: "1", name: "いくつ 鳴{な}った？", desc: "手{て}を 叩{~たた}く 音{おと}を 数{かぞ}えよう", skills: S(["numerical.counting", "executive.sustained_attention"], ["executive.working_memory", "perception.auditory_discrimination"]) },
    { id: "2", name: "同{おな}じ リズム", desc: "聞{き}こえた リズムは どれ？", skills: S(["perception.auditory_discrimination", "memory.auditory"], ["reasoning.pattern", "executive.sustained_attention"]) },
    { id: "3", name: "まねっこ 太鼓{~たいこ}", desc: "聞{き}いた リズムを 叩{~たた}こう", skills: S(["memory.auditory", "memory.sequential"], ["sensorimotor.motor_planning", "perception.auditory_discrimination"]) },
    { id: "4", name: "読{よ}んで 叩{~たた}こう", desc: "● の 印{~しるし}を 見{み}て 叩{~たた}こう", skills: S(["sensorimotor.motor_planning", "reasoning.pattern"], ["reasoning.abstraction", "sensorimotor.eye_hand"]) },
    { id: "5", name: "音{おと}に 合{あ}わせて", desc: "ピッ ピッ に 合{あ}わせて 叩{~たた}こう", skills: S(["sensorimotor.motor_planning", "executive.sustained_attention"], ["perception.auditory_discrimination", "executive.inhibition"]) },
    { id: "8", name: "リズムを つくろう", desc: "ドン・タン・カッで 自分{じぶん}の リズム", skills: S(["creativity_inquiry.construction", "creativity_inquiry.divergent"], ["reasoning.pattern", "perception.auditory_discrimination"]) },
    { id: "9", name: "作{つく}って 叩{~たた}こう", desc: "自分{じぶん}の リズムに 合{あ}わせて 叩{~たた}こう", skills: S(["creativity_inquiry.construction", "sensorimotor.motor_planning"], ["memory.auditory", "executive.sustained_attention"]) },
    { id: "7", name: "音楽{おんがく}を 作{つく}ろう", desc: "太鼓{~たいこ}と ベルで 自分{じぶん}の 曲{~きょく}", skills: S(["creativity_inquiry.divergent", "creativity_inquiry.construction"], ["creativity_inquiry.self_directed", "reasoning.pattern"]) },
  ],
});

GAMES.push({
  id: "nets",
  name: "展開図{~てんかいず}",
  sub: "はこを 開{~ひら}く・折{~お}る",
  emoji: "svg:game-nets",
  color: "#0ca678",
  path: "games/nets/index.html",
  levels: [
    { id: "1", name: "開{~ひら}いて みよう", desc: "はこ・つつ・ピラミッド を 閉{~と}じたり 開{~ひら}いたり", skills: S(["spatial.visualization"], ["creativity_inquiry.curiosity", "spatial.relations"]) },
    { id: "2", name: "はこに なるのは どれ？", desc: "折{~お}ると はこに なる 形{かたち}", skills: S(["spatial.visualization"], ["spatial.mental_rotation", "executive.working_memory"]) },
    { id: "3", name: "ふたは どこ？", desc: "底{~そこ}の ちょうど 上{うえ}に 来{く}る ところ", skills: S(["spatial.visualization", "spatial.relations"], ["executive.working_memory"]) },
    { id: "5", name: "どの 形{かたち}に なる？", desc: "つつ・とんがりぼうし・ピラミッド も", skills: S(["spatial.visualization"], ["perception.feature_extraction", "reasoning.classification"]) },
    { id: "6", name: "開{~ひら}くと どれ？", desc: "形{かたち}を 開{~ひら}いた 紙{かみ}を 選{~えら}ぼう", skills: S(["spatial.visualization"], ["perception.feature_extraction", "perception.visual_discrimination"]) },
    { id: "4", name: "どの はこに なる？", desc: "色{いろ}を 覚{~おぼ}えて 折{~お}って みよう", skills: S(["spatial.visualization", "spatial.perspective"], ["reasoning.deduction", "executive.working_memory"]) },
  ],
});

GAMES.push({
  id: "quiz",
  name: "クイズ",
  sub: "知{し}ってるかな？",
  emoji: "svg:game-quiz",
  color: "#e03131",
  path: "games/quiz/index.html",
  // 問題は js/data/quiz.js（レベルごとに 25〜35問。遊ぶ たびに ランダムに 5問）。だいたい やさしい 順（3歳{さい}〜 → 年長{ねんちょう}）
  levels: [
    { id: "1", name: "どれかな？ クイズ", desc: "鳴{な}き声{ごえ}・色{いろ}・どこに いる？", skills: S(["language.receptive_vocabulary", "memory.long_term"], ["language.listening_comprehension", "reasoning.classification"]) },
    { id: "2", name: "何{=なに}に 使{~つか}う？", desc: "もの・体{=からだ}・乗{~の}り物{~もの}の 役目{~やくめ}", skills: S(["language.semantics", "memory.long_term"], ["language.listening_comprehension"]) },
    { id: "3", name: "生{い}き物{~もの} クイズ", desc: "すむ ところ・食{た}べ物{~もの}・体{=からだ}の つくり", skills: S(["memory.long_term", "reasoning.classification"], ["language.listening_comprehension", "creativity_inquiry.curiosity"]) },
    { id: "4", name: "季節{~きせつ}と 天気{~てんき}", desc: "春{はる}・夏{なつ}・秋{=あき}・冬{ふゆ}と 行事{~ぎょうじ}", skills: S(["memory.long_term", "language.semantics"], ["reasoning.causal", "language.listening_comprehension"]) },
    { id: "5", name: "どこから 来{き}たの？", desc: "牛乳{~ぎゅうにゅう}は どの 動物{~どうぶつ}から？", skills: S(["reasoning.causal", "memory.long_term"], ["language.listening_comprehension", "creativity_inquiry.curiosity"]) },
    { id: "8", name: "日本{=にほん}の クイズ", desc: "日本{=にほん}の 自然{しぜん}・くらし・文化{ぶんか}", skills: S(["memory.long_term", "memory.associative"], ["language.listening_comprehension", "creativity_inquiry.curiosity"]) },
    { id: "6", name: "一番{いちばん}は どれ？", desc: "大{おお}きい・重{~おも}い・速{~はや}いを 比{~くら}べよう", skills: S(["reasoning.seriation", "numerical.comparison"], ["memory.long_term", "language.syntax"]) },
    { id: "9", name: "世界{せかい}の クイズ", desc: "あいさつ・地球{~ちきゅう}・世界{せかい}の 一番{いちばん}", skills: S(["memory.associative", "memory.long_term"], ["reasoning.causal", "language.listening_comprehension", "creativity_inquiry.curiosity"]) },
    { id: "7", name: "ふしぎ クイズ", desc: "どうなる？ どうして？", skills: S(["reasoning.causal", "creativity_inquiry.hypothesis"], ["memory.long_term", "language.listening_comprehension"]) },
    { id: "10", name: "車{くるま}の クイズ", desc: "はたらく 車{くるま}・車{くるま}の しくみ", skills: S(["memory.long_term", "language.semantics"], ["reasoning.causal", "language.listening_comprehension", "creativity_inquiry.curiosity"]) },
    { id: "11", name: "虫{むし}の クイズ", desc: "体{からだ}の つくり・育{~そだ}ち方{かた}・くらし", skills: S(["reasoning.classification", "memory.long_term"], ["reasoning.causal", "language.listening_comprehension", "creativity_inquiry.curiosity"]) },
    { id: "12", name: "宇宙{~うちゅう}の クイズ", desc: "星{ほし}・月{=つき}・惑星{~わくせい}", skills: S(["memory.long_term", "memory.associative"], ["reasoning.causal", "language.listening_comprehension", "creativity_inquiry.curiosity"]) },
    { id: "13", name: "恐竜{~きょうりゅう}の クイズ", desc: "すがた・食{た}べ物{~もの}・大昔{おおむかし}の こと", skills: S(["memory.long_term", "reasoning.classification"], ["reasoning.causal", "language.listening_comprehension", "creativity_inquiry.curiosity"]) },
    { id: "14", name: "車{くるま}はかせ クイズ", desc: "メーカー・エンジン・レース（とても むずかしい）", skills: S(["memory.long_term", "memory.associative"], ["reasoning.causal", "language.listening_comprehension", "creativity_inquiry.curiosity"]) },
  ],
});

GAMES.push({
  id: "maze",
  name: "迷路{~めいろ}",
  sub: "決{~き}まりを 守{~まも}って 進{~すす}もう",
  emoji: "svg:game-maze",
  color: "#2f9e44",
  path: "games/maze/index.html",
  levels: [
    { id: "1", name: "迷路{~めいろ}", desc: "壁{かべ}を よけて 旗{~はた}まで 行{い}こう", skills: S(["spatial.route"], ["executive.planning", "perception.visual_tracking"]) },
    { id: "2", name: "数{=かず}の 順番{じゅんばん}", desc: "1、2、3の 順{~じゅん}に 進{~すす}もう", skills: S(["numerical.ordinality", "spatial.route"], ["executive.inhibition", "perception.visual_search"]) },
    { id: "3", name: "色{いろ}の 順番{じゅんばん}", desc: "丸{まる}・三角{さんかく}の 順{~じゅん}に 進{~すす}もう", skills: S(["reasoning.conditional", "reasoning.pattern"], ["executive.working_memory", "executive.planning"]) },
    { id: "4", name: "矢印{~やじるし}の 道{みち}", desc: "矢印{~やじるし}の 方{ほう}にしか 進{~すす}めないよ", skills: S(["spatial.orientation", "reasoning.conditional"], ["executive.planning", "spatial.route"]) },
    { id: "5", name: "鍵{~かぎ}と ドア", desc: "鍵{~かぎ}を 取{~と}って ドアを 開{~あ}けよう", skills: S(["executive.planning", "executive.problem_solving"], ["executive.working_memory", "spatial.route"]) },
  ],
});

GAMES.push({
  id: "combos",
  name: "組{く}み合{あ}わせ",
  sub: "全部{~ぜんぶ}で 何通{なんとお}り？",
  emoji: "svg:game-combos",
  color: "#e64980",
  path: "games/combos/index.html",
  levels: [
    { id: "1", name: "全部{~ぜんぶ} 作{つく}ろう", desc: "違{~ちが}う アイスを 全部{~ぜんぶ}", skills: S(["executive.planning", "executive.self_monitoring"], ["numerical.counting", "reasoning.classification"]) },
    { id: "2", name: "並{~なら}び方{かた}", desc: "電車{でんしゃ}に 乗{~の}る 順番{じゅんばん}は 何通{なんとお}り？", skills: S(["executive.planning", "reasoning.seriation"], ["executive.self_monitoring", "executive.working_memory"]) },
    { id: "3", name: "いくつ できるかな？", desc: "予想{~よそう}してから 作{つく}って 確{~たし}かめよう", skills: S(["reasoning.deduction", "numerical.counting"], ["creativity_inquiry.hypothesis", "creativity_inquiry.testing", "spatial.relations"]) },
  ],
});

GAMES.push({
  id: "riddles",
  name: "なぞなぞ",
  sub: "見方{みかた}を 変{~か}えて 考{かんが}えよう",
  emoji: "svg:game-riddle",
  color: "#7048e8",
  path: "games/riddles/index.html",
  // 問題は 前もって 作った もの（js/data/riddles.js）。作り方の 基準は docs/RIDDLES.md。
  // なぞなぞは 一度 解くと 二度目は おもしろくない ので、5問ずつ 決まった 組（①②③）。id は js/data/riddles.js の RIDDLE_SETS と 同じ
  levels: [
    { id: "1-1", name: "やさしい なぞなぞ ①", desc: "何{=なに}に 似{~に}てる？ 同{おな}じ 音{おと}の ことば？", skills: S(["language.semantics", "executive.flexibility"], ["language.listening_comprehension", "reasoning.analogy"]) },
    { id: "1-2", name: "やさしい なぞなぞ ②", desc: "何{=なに}に 似{~に}てる？ 同{おな}じ 音{おと}の ことば？", skills: S(["language.semantics", "executive.flexibility"], ["language.listening_comprehension", "reasoning.analogy"]) },
    { id: "1-3", name: "やさしい なぞなぞ ③", desc: "何{=なに}に 似{~に}てる？ 同{おな}じ 音{おと}の ことば？", skills: S(["language.semantics", "executive.flexibility"], ["language.listening_comprehension", "reasoning.analogy"]) },
    { id: "2-1", name: "ふつうの なぞなぞ ①", desc: "ことばの 中{なか}に かくれているよ。同{おな}じ 音{おと}の ことばも", skills: S(["language.phonological_awareness", "executive.flexibility"], ["language.phoneme_segmentation", "language.listening_comprehension"]) },
    { id: "2-2", name: "ふつうの なぞなぞ ②", desc: "ことばの 中{なか}に かくれているよ。同{おな}じ 音{おと}の ことばも", skills: S(["language.phonological_awareness", "executive.flexibility"], ["language.phoneme_segmentation", "language.listening_comprehension"]) },
    { id: "2-3", name: "ふつうの なぞなぞ ③", desc: "ことばの 中{なか}に かくれているよ。同{おな}じ 音{おと}の ことばも", skills: S(["language.phonological_awareness", "executive.flexibility"], ["language.phoneme_segmentation", "language.listening_comprehension"]) },
    { id: "3-1", name: "むずかしい なぞなぞ ①", desc: "うしろから 言{=い}ったり、区切{~くぎ}ったり、しっぽを 取{と}ったり", skills: S(["language.phoneme_segmentation", "executive.flexibility"], ["executive.working_memory", "language.phonological_awareness"]) },
    { id: "3-2", name: "むずかしい なぞなぞ ②", desc: "うしろから 言{=い}ったり、区切{~くぎ}ったり、しっぽを 取{と}ったり", skills: S(["language.phoneme_segmentation", "executive.flexibility"], ["executive.working_memory", "language.phonological_awareness"]) },
    { id: "3-3", name: "むずかしい なぞなぞ ③", desc: "うしろから 言{=い}ったり、区切{~くぎ}ったり、しっぽを 取{と}ったり", skills: S(["language.phoneme_segmentation", "executive.flexibility"], ["executive.working_memory", "language.phonological_awareness"]) },
    // 4〜6は 未就学児むけ では ない（小学生〜大人。文字の 選択肢も 読み上げる）
    { id: "4-1", name: "とても むずかしい なぞなぞ ①", desc: "小学生{しょうがくせい}から。音{おと}を 動{うご}かす・二{ふた}つの 意味{~いみ}", skills: S(["language.phoneme_segmentation", "executive.flexibility"], ["language.phonological_awareness", "language.semantics", "language.listening_comprehension"]) },
    { id: "4-2", name: "とても むずかしい なぞなぞ ②", desc: "小学生{しょうがくせい}から。音{おと}を 動{うご}かす・二{ふた}つの 意味{~いみ}", skills: S(["language.phoneme_segmentation", "executive.flexibility"], ["language.phonological_awareness", "language.semantics", "language.listening_comprehension"]) },
    { id: "4-3", name: "とても むずかしい なぞなぞ ③", desc: "小学生{しょうがくせい}から。音{おと}を 動{うご}かす・二{ふた}つの 意味{~いみ}", skills: S(["language.phoneme_segmentation", "executive.flexibility"], ["language.phonological_awareness", "language.semantics", "language.listening_comprehension"]) },
    { id: "5-1", name: "ちょう むずかしい なぞなぞ ①", desc: "漢字{かんじ}の 形{かたち}や、ことばの 意味{~いみ}を 切{き}りかえる", skills: S(["executive.flexibility", "language.semantics"], ["language.letter_recognition", "executive.inhibition", "executive.working_memory"]) },
    { id: "5-2", name: "ちょう むずかしい なぞなぞ ②", desc: "漢字{かんじ}の 形{かたち}や、ことばの 意味{~いみ}を 切{き}りかえる", skills: S(["executive.flexibility", "language.semantics"], ["language.letter_recognition", "executive.inhibition", "executive.working_memory"]) },
    { id: "5-3", name: "ちょう むずかしい なぞなぞ ③", desc: "漢字{かんじ}の 形{かたち}や、ことばの 意味{~いみ}を 切{き}りかえる", skills: S(["executive.flexibility", "language.semantics"], ["language.letter_recognition", "executive.inhibition", "executive.working_memory"]) },
    { id: "6-1", name: "おとなの なぞなぞ ①", desc: "大人{おとな}むけ。おうちの 人{ひと}と いっしょに", skills: S(["executive.flexibility", "executive.inhibition"], ["language.semantics", "language.letter_recognition", "reasoning.deduction"]) },
    { id: "6-2", name: "おとなの なぞなぞ ②", desc: "大人{おとな}むけ。おうちの 人{ひと}と いっしょに", skills: S(["executive.flexibility", "executive.inhibition"], ["language.semantics", "language.letter_recognition", "reasoning.deduction"]) },
    { id: "6-3", name: "おとなの なぞなぞ ③", desc: "大人{おとな}むけ。おうちの 人{ひと}と いっしょに", skills: S(["executive.flexibility", "executive.inhibition"], ["language.semantics", "language.letter_recognition", "reasoning.deduction"]) },
  ],
});

export const COMING_SOON = [];

export function getGame(id) {
  const g = GAMES.find((x) => x.id === id);
  if (!g) throw new Error(`games.js に "${id}" がありません`);
  return g;
}
