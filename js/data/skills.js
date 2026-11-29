// 基礎能力の分類（docs/LEARNING_DESIGN.md 第2章）。能力 ID は「領域.下位能力」。
// games.js の各レベルの skills（main＝主要能力 / sub＝副次的能力）は ここの ID を使う。
// ⚠️ 能力タグは「その課題が その能力を使う」という設計上の分類。能力が伸びたことの証明ではない。
// 保護者向けの表示にだけ使うので、名前は漢字（変換しない）。

export const DOMAINS = [
  { id: "language", name: "言語能力", color: "#ff8a65" },
  { id: "numerical", name: "数量認識能力", color: "#4dabf7" },
  { id: "spatial", name: "空間認識能力", color: "#8b7cf6" },
  { id: "executive", name: "実行機能", color: "#5c7cfa" },
  { id: "reasoning", name: "論理的推論能力", color: "#20c997" },
  { id: "perception", name: "知覚・観察能力", color: "#f59f00" },
  { id: "memory", name: "記憶・学習能力", color: "#e64980" },
  { id: "social_emotional", name: "社会情動的能力", color: "#ff922b" },
  { id: "creativity_inquiry", name: "創造・探究能力", color: "#40c057" },
  { id: "sensorimotor", name: "感覚運動能力", color: "#868e96" },
];

export const SKILLS = {
  // 言語能力
  "language.receptive_vocabulary": "受容語彙",
  "language.expressive_vocabulary": "表出語彙",
  "language.phonological_awareness": "音韻意識",
  "language.phoneme_segmentation": "音韻分解・合成",
  "language.semantics": "意味理解",
  "language.syntax": "構文理解",
  "language.listening_comprehension": "聴覚的理解",
  "language.narrative": "物語理解",
  "language.letter_recognition": "文字認識",
  "language.expression": "言語表現",
  // 数量認識能力
  "numerical.subitizing": "即時数量認識",
  "numerical.one_to_one": "一対一対応",
  "numerical.counting": "計数",
  "numerical.cardinality": "基数性",
  "numerical.numeral_quantity": "数字と数量の対応",
  "numerical.comparison": "数量比較",
  "numerical.ordinality": "序数性",
  "numerical.number_line": "数直線理解",
  "numerical.conservation": "数の保存性",
  "numerical.composition": "数の合成・分解",
  "numerical.relations": "数量関係",
  "numerical.operations": "演算概念",
  "numerical.calculation": "計算技能",
  "numerical.time_reading": "時刻の読み方（技能）",
  // 空間認識能力
  "spatial.relations": "空間的位置関係",
  "spatial.orientation": "空間的方向定位",
  "spatial.mental_rotation": "心的回転",
  "spatial.visualization": "空間視覚化",
  "spatial.perspective": "視点取得",
  "spatial.construction": "空間的構築",
  "spatial.shape_constancy": "形態恒常性",
  "spatial.occlusion": "遮蔽構造の理解",
  "spatial.symmetry": "対称性の理解",
  "spatial.route": "経路理解",
  // 実行機能
  "executive.inhibition": "抑制制御",
  "executive.working_memory": "ワーキングメモリ",
  "executive.flexibility": "認知的柔軟性",
  "executive.selective_attention": "選択的注意",
  "executive.sustained_attention": "持続的注意",
  "executive.divided_attention": "注意配分",
  "executive.planning": "計画能力",
  "executive.self_monitoring": "自己監視",
  "executive.problem_solving": "問題解決",
  // 論理的推論能力
  "reasoning.classification": "分類",
  "reasoning.seriation": "系列化",
  "reasoning.pattern": "パターン認識",
  "reasoning.induction": "帰納的推論",
  "reasoning.deduction": "演繹的推論",
  "reasoning.analogy": "類推",
  "reasoning.causal": "因果推論",
  "reasoning.conditional": "条件推論",
  "reasoning.abstraction": "抽象化",
  // 知覚・観察能力
  "perception.visual_discrimination": "視覚弁別",
  "perception.visual_search": "視覚探索",
  "perception.feature_extraction": "特徴抽出",
  "perception.figure_ground": "図地知覚",
  "perception.visual_closure": "視覚的閉合",
  "perception.visual_tracking": "視覚追跡",
  "perception.auditory_discrimination": "聴覚弁別",
  "perception.auditory_recognition": "聴覚認識",
  // 記憶・学習能力
  "memory.visual": "視覚記憶",
  "memory.spatial": "空間記憶",
  "memory.auditory": "聴覚記憶",
  "memory.sequential": "系列記憶",
  "memory.associative": "連合記憶",
  "memory.recognition": "再認",
  "memory.recall": "再生",
  "memory.long_term": "長期保持",
  // 社会情動的能力
  "social_emotional.emotion_recognition": "感情認識",
  "social_emotional.emotion_understanding": "感情理解",
  "social_emotional.perspective": "他者視点取得",
  "social_emotional.theory_of_mind": "心の理論",
  "social_emotional.regulation": "感情調整",
  "social_emotional.social_problem_solving": "社会的問題解決",
  // 創造・探究能力
  "creativity_inquiry.curiosity": "好奇心",
  "creativity_inquiry.divergent": "発散的思考",
  "creativity_inquiry.hypothesis": "仮説形成",
  "creativity_inquiry.testing": "仮説検証",
  "creativity_inquiry.trial_error": "試行錯誤",
  "creativity_inquiry.construction": "創造的構築",
  "creativity_inquiry.self_directed": "自己主導的探索",
  // 感覚運動能力
  "sensorimotor.eye_hand": "目と手の協応",
  "sensorimotor.fine_motor": "微細運動",
  "sensorimotor.visuomotor": "視覚運動統合",
  "sensorimotor.motor_planning": "運動計画",
  "sensorimotor.gross_motor": "粗大運動",
};

/** 能力 ID → 領域 ID */
export const domainOf = (skillId) => skillId.split(".")[0];
