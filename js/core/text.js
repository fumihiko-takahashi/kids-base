// もじの ひょうき（ひらがな / ひらがな＋カタカナ / 漢字＋ふりがな / 漢字）を きりかえる。
//
// 【かきかた】ぶんしょうは「漢字{よみ}」と「カタカナ」で かく。
//   れい：「東京{とうきょう}タワーは 日本{にほん}で 一番{いちばん} 高{たか}い」
//   ・漢字の かたまりの すぐ うしろに {よみ} を つける（送りがなは そとに：「高{たか}い」）
//   ・ことばの くぎりの スペースは ひらがな の ときだけ のこる（漢字 の ときは つめる）
//   ・むずかしい 漢字は「鳴{~な}る」：がめんでは いつも よみ（ひらがな）、よみあげ だけ 漢字を つかう
//   ・よみあげで まちがえて よまれる ことば は「一日{=いちにち}」：がめんは 漢字、よみあげ は よみ
//
// 【よみあげ】ふつうは 漢字の まま よみあげに わたす（漢字で ことばの くぎりと アクセントが きまる。
//   ひらがな だけ だと「なる（成る）」と「鳴る」が おなじ アクセントに なって しまう）。スペースも つめる。
//
// 【へんかん】
//   hira     … 漢字→よみ、カタカナ→ひらがな（いままでと おなじ）
//   hirakata … 漢字→よみ、カタカナは そのまま
//   furigana … 漢字に ふりがな（<ruby>）、カタカナは そのまま
//   kanji    … 漢字だけ、カタカナは そのまま
//
// がめんに でる もじは、ここで じどうで へんかん する（MutationObserver）。
// [data-raw] の なか（おうちの方むけ せってい など）は へんかん しない。
import { getSettings } from "./storage.js";

export const TEXT_MODES = [
  { id: "hira", label: "ひらがな", sample: "とうきょうたわー" },
  { id: "hirakata", label: "ひらがな＋カタカナ", sample: "とうきょうタワー" },
  { id: "furigana", label: "漢字＋ふりがな", sample: "<ruby>東京<rt>とうきょう</rt></ruby>タワー" },
  { id: "kanji", label: "漢字（ふりがな なし）", sample: "東京タワー" },
];

const KANJI = "\\u3400-\\u9FFF\\uF900-\\uFAFF々〆ヵヶ";
// $1 漢字、$2 しるし（~ がめんは よみ・= よみあげは よみ）、$3 よみ
const RUBY = new RegExp(`([${KANJI}]+)\\{([~=]?)([^{}]+)\\}`, "g");
const JP = "\\u3001-\\u30FF\\u3400-\\u9FFF\\uF900-\\uFAFF\\uFF01-\\uFF60";
// ⚠️ ふるい Safari（iOS 16.3 まで）は「(?<=…)」が つかえず、ページ ぜんぶが うごかなく なる。まえの もじは () で とって "$1" で のこす
const GAP = new RegExp(`([${JP}}])[ \\u3000]+(?=[${JP}])`, "g");
const KATA = /[ァ-ヶ]/g;

export const textMode = () => getSettings().text || "hira";
// サイトの なまえは いつも カタカナの まま
const KEEP = /キッズベース/g;
const kataToHira = (s) => s.split(KEEP).map((p) => p.replace(KATA, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))).join("キッズベース");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const kanjiMode = (m) => m === "furigana" || m === "kanji";

/** ぶんしょう → もじだけ（ruby なし）。furigana の ときは 漢字だけ に なる */
export function toPlain(str, m = textMode()) {
  if (str == null) return str;
  let s = String(str);
  if (kanjiMode(m)) return s.replace(GAP, "$1").replace(RUBY, (_, k, f, r) => (f === "~" ? r : k));
  s = s.replace(RUBY, "$3");
  return m === "hira" ? kataToHira(s) : s;
}

/** ぶんしょう → HTML（furigana の ときだけ <ruby>） */
export function toHTML(str, m = textMode()) {
  if (m !== "furigana") return esc(toPlain(str, m));
  const s = String(str).replace(GAP, "$1");
  let out = "", last = 0;
  for (const mt of s.matchAll(RUBY)) {
    out += esc(s.slice(last, mt.index)) + (mt[2] === "~" ? esc(mt[3]) : `<ruby>${esc(mt[1])}<rt>${esc(mt[3])}</rt></ruby>`);
    last = mt.index + mt[0].length;
  }
  return out + esc(s.slice(last));
}

/** よみあげ よう：漢字は 漢字の まま（{=よみ} だけ よみ）。ことばの あいだの スペースは つめる */
export const toSpeech = (str) => (str == null ? str : String(str).replace(GAP, "$1").replace(RUBY, (_, k, f, r) => (f === "=" ? r : k)));
/** いつも よみがな（もじの かずを かぞえる とき・おとを 1つずつ あつかう とき） */
export const toReading = (str) => (str == null ? str : String(str).replace(RUBY, "$3"));

// ---------- がめんの もじを じどうで へんかん ----------
function needs(s, m) {
  if (s.includes("{")) return true;
  if (m === "hira" && /[ァ-ヶ]/.test(s)) return true;
  if (kanjiMode(m)) { GAP.lastIndex = 0; return GAP.test(s); }
  return false;
}
function convertText(node, m) {
  const s = node.data;
  if (!needs(s, m)) return;
  const p = node.parentElement;
  if (!p || p.closest("[data-raw], script, style, textarea, rt")) return;
  if (m === "furigana" && RUBY.test(s)) {
    RUBY.lastIndex = 0;
    const t = document.createElement("template");
    t.innerHTML = toHTML(s, m);
    node.replaceWith(t.content);
  } else {
    RUBY.lastIndex = 0;
    const out = toPlain(s, m);
    if (out !== s) node.data = out; // おなじ なら さわらない（へんかんの くりかえしを ふせぐ）
  }
}
function walk(root, m) {
  if (root.nodeType === 3) return convertText(root, m);
  if (root.nodeType !== 1 || root.closest?.("[data-raw]")) return;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const list = [];
  while (tw.nextNode()) list.push(tw.currentNode);
  list.forEach((n) => convertText(n, m));
}

function start() {
  const m = textMode();
  document.documentElement.dataset.text = m;
  walk(document.body, m);
  new MutationObserver((muts) => {
    for (const mu of muts) {
      if (mu.type === "characterData") convertText(mu.target, m);
      else mu.addedNodes.forEach((n) => walk(n, m));
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  // たいとる（ぶらうざの たぶ）
  document.title = toPlain(document.title, m === "furigana" ? "kanji" : m);
}
if (typeof document !== "undefined") {
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
}
