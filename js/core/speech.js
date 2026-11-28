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

/**
 * speak("こんにちは") または
 * speak([{ text: "A", lang: "en-US", fallback: "えー" }, { text: "は どれかな？" }])
 * 英語の声が無い端末では fallback（ひらがな）を日本語で読む。
 */
export function speak(parts) {
  if (!synth || !getSettings().speech) return;
  if (typeof parts === "string") parts = [{ text: parts }];
  try {
    synth.cancel();
    for (const p of parts) {
      let text = toSpeech(p.text), lang = p.lang || "ja-JP";
      if (!lang.startsWith("ja") && !hasLang(lang)) {
        if (!p.fallback) continue;
        text = toSpeech(p.fallback); lang = "ja-JP";
      }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      const v = pickVoice(lang);
      if (v) u.voice = v;
      u.rate = lang.startsWith("ja") ? 1.0 : 0.8;
      u.pitch = 1.15;
      synth.speak(u);
    }
  } catch { /* 読み上げに失敗しても遊べる */ }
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
