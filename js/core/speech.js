// 読み上げ（Web Speech API）。非対応の端末では何もしない。
import { getSettings } from "./storage.js";
import { toSpeech } from "./text.js";

const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
let voices = [];

function loadVoices() { try { voices = synth.getVoices() || []; } catch { voices = []; } }
if (synth) {
  loadVoices();
  if (synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices);
}

function norm(lang) { return (lang || "").replace("_", "-").toLowerCase(); }

function pickVoice(lang) {
  const want = norm(lang), base = want.slice(0, 2);
  return voices.find((v) => norm(v.lang) === want) || voices.find((v) => norm(v.lang).startsWith(base));
}

function hasLang(lang) {
  if (!voices.length) return true; // 一覧が取れない端末はブラウザに任せる
  return !!pickVoice(lang);
}

/** よみあげの おわり（ちゃんと きこえるまで つぎに すすまない ため）。いま よんでいる ものが おわると resolve */
let current = Promise.resolve();
/** よみあげ ないとき・おわりが わからない ときの めやすの じかん（もじの かず から） */
export const estimateMs = (text) => 600 + String(toSpeech(text) || "").replace(/[\s、。！？!?]/g, "").length * 170;

/**
 * speak("こんにちは") または
 * speak([{ text: "A", lang: "en-US", fallback: "えー" }, { text: "は どれかな？" }])
 * 英語の声が無い端末では fallback（ひらがな）を日本語で読む。
 * かえりち：よみおわったら resolve する Promise（よみあげ オフ・ひたいおう なら すぐ resolve）。
 *   おわりの しらせ（onend）が こない たんまつも あるので、めやすの じかん ＋ よゆう で かならず resolve する。
 */
export function speak(parts) {
  if (!synth || !getSettings().speech) { current = Promise.resolve(); return current; }
  if (typeof parts === "string") parts = [{ text: parts }];
  // よむ ものが ない ときは、いま よんで いる ものを とめない（おはなしの とちゅうで 🔊 を おした とき など）
  if (!parts || !parts.some((p) => p && String(p.text || "").trim())) return current;
  let resolveDone;
  const done = new Promise((r) => (resolveDone = r));
  try {
    synth.cancel();
    const us = [];
    let total = 0;
    for (const p of parts) {
      let text = toSpeech(p.text), lang = p.lang || "ja-JP";
      if (!lang.startsWith("ja") && !hasLang(lang)) {
        if (!p.fallback) continue;
        text = toSpeech(p.fallback); lang = "ja-JP";
      }
      if (!text) continue;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      const v = pickVoice(lang);
      if (v) u.voice = v;
      u.rate = lang.startsWith("ja") ? 1.0 : 0.8;
      u.pitch = 1.15;
      total += estimateMs(text);
      us.push(u);
    }
    if (!us.length) { resolveDone(); current = done; return done; }
    const last = us[us.length - 1];
    last.onend = () => resolveDone();
    last.onerror = () => resolveDone(); // とちゅうで とめられた ときも
    setTimeout(resolveDone, total * 1.6 + 2500); // おわりが こない ときの ほけん
    us.forEach((u) => synth.speak(u));
  } catch { resolveDone(); }
  current = done;
  return done;
}

/** いま よんでいる ものが おわるまで まつ */
export const speechDone = () => current;

export function stopSpeaking() { try { synth && synth.cancel(); } catch {} }

export const NUMBERS_JA = ["ぜろ", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう", "じゅう"];

/** 0〜20 を ひらがなで よむ */
export function numJa(n) {
  if (n <= 10) return NUMBERS_JA[n];
  if (n < 20) return "じゅう" + NUMBERS_JA[n - 10];
  if (n === 20) return "にじゅう";
  return String(n);
}

// iPhone（iOS Safari）は、さいしょの よみあげを タップの なかで はじめないと、そのあとも よみあげない ことが ある。
// さいしょの タップで おとの ない みじかい よみあげを 1かい して、よみあげを つかえる じょうたいに しておく。
function unlockSpeech() {
  for (const ev of ["touchend", "click"]) window.removeEventListener(ev, unlockSpeech, true);
  try {
    if (!synth || synth.speaking || synth.pending) return;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    synth.speak(u);
  } catch {}
}
if (typeof window !== "undefined") for (const ev of ["touchend", "click"]) window.addEventListener(ev, unlockSpeech, true);
