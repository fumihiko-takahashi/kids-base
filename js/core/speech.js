// 読み上げ（Web Speech API）。非対応の端末では何もしない。
import { getSettings } from "./storage.js";
import { toSpeech, toReading } from "./text.js";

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
export const estimateMs = (text) => 600 + String(toReading(text) || "").replace(/[\s、。！？!?]/g, "").length * 170;

// iPhone・iPad（どの ブラウザも なかみは Safari と おなじ）
const IOS = typeof navigator !== "undefined" &&
  (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

/** このページで よみあげが いちどでも はじまったか（iPhone は タップの なかで よむまで はじまらない） */
let started = false;
/** まだ はじまって いない さいごの よみあげ（タップされたら よみなおす） */
let waiting = null;

function makeUtterances(parts) {
  const us = [];
  let total = 0;
  for (const p of parts) {
    let src = p.text, lang = p.lang || "ja-JP";
    if (!lang.startsWith("ja") && !hasLang(lang)) {
      if (!p.fallback) continue;
      src = p.fallback; lang = "ja-JP";
    }
    const text = toSpeech(src);
    if (!text) continue;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    // iPhone は いちらんに あっても はいって いない こえが あり、えらぶと おとが でない。lang だけ きめて OS に まかせる
    const v = IOS ? null : pickVoice(lang);
    if (v) u.voice = v;
    u.rate = lang.startsWith("ja") ? 1.0 : 0.8;
    u.pitch = 1.15;
    total += estimateMs(src); // じかんの めやすは よみの もじかず で
    us.push(u);
  }
  return { us, total };
}

/** parts を よみ、よみおわったら job.resolve。おわりが こない ときの ほけんの タイマーも ここで かける */
function run(job) {
  const { us, total } = makeUtterances(job.parts);
  if (!us.length) { job.resolve(); return; }
  if (synth.speaking || synth.pending) synth.cancel();
  us[0].onstart = () => { started = true; if (waiting === job) waiting = null; };
  const last = us[us.length - 1];
  last.onend = () => job.resolve();
  last.onerror = (e) => { if (!(e && e.error === "not-allowed")) job.resolve(); }; // タップ まえで ことわられた ときは タップを まつ
  clearTimeout(job.timer);
  job.timer = setTimeout(job.resolve, total * 1.6 + 2500); // おわりが こない ときの ほけん
  us.forEach((u) => synth.speak(u));
}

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
  const job = { parts };
  const done = new Promise((r) => (job.resolve = r));
  if (waiting) waiting.resolve(); // まって いた ものは もう よまない
  waiting = started ? null : job;
  try { run(job); } catch { job.resolve(); }
  current = done;
  return done;
}

/** いま よんでいる ものが おわるまで まつ */
export const speechDone = () => current;

/** よみあげが すっかり おわるまで まつ（まって いる あいだに 🔊 などで よみなおしたら、それも まつ）。
 *  とめられた よみあげも resolve するので、speechDone() だけだと よみなおしの とちゅうで すすんで しまう */
export async function speechSettled() {
  let p;
  do { p = current; await p; } while (p !== current);
}

export function stopSpeaking() { try { synth && synth.cancel(); } catch {} }

export const NUMBERS_JA = ["ぜろ", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう", "じゅう"];

/** 0〜20 を ひらがなで よむ */
export function numJa(n) {
  if (n <= 10) return NUMBERS_JA[n];
  if (n < 20) return "じゅう" + NUMBERS_JA[n - 10];
  if (n === 20) return "にじゅう";
  return String(n);
}

// iPhone（iOS）は、ページを ひらいて さいしょの よみあげを タップの なかで はじめないと よまない。
// ページを ひらいた ときの もんだいの よみあげは タップの まえなので きこえない。
// よみあげが はじまるまで、タップの たびに まって いる よみあげを タップの なかで よみなおす。
let lastTry = 0;
function unlockSpeech() {
  if (started) {
    for (const ev of ["touchend", "click", "keydown"]) window.removeEventListener(ev, unlockSpeech, true);
    return;
  }
  const now = Date.now();
  if (now - lastTry < 500) return; // 1かいの タップで touchend と click の りょうほうが くるので 1かいだけ
  lastTry = now;
  try {
    if (!synth || !getSettings().speech) return;
    if (waiting) { run(waiting); return; }
    if (synth.speaking || synth.pending) return;
    const u = new SpeechSynthesisUtterance("。"); // よむ ものが ない ときは みじかい しずかな よみあげで じゅんびだけ
    u.lang = "ja-JP";
    u.volume = 0;
    u.onstart = () => { started = true; };
    synth.speak(u);
  } catch {}
}
if (typeof window !== "undefined") for (const ev of ["touchend", "click", "keydown"]) window.addEventListener(ev, unlockSpeech, true);
