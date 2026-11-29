// 効果音を Web Audio API で作る（音声ファイル不要）。
import { getSettings } from "./storage.js";

let ctx = null;

// ---------- iPhone（iOS Safari）で おとを だす ための しくみ ----------
// 1. iOS の Web Audio は、ほんたいの「消音（マナー）スイッチ」が オンだと おとが でない。
//    Safari 16.4+ の Audio Session API で「playback」に すると、マナーモードでも おとが でる（よみあげと おなじ あつかい）。
// 2. AudioContext は「タップが おわった とき（touchend / click）」の なかで resume しないと うごかない。
//    pointerdown は ゆびの ときは みとめられないので、pointerup・touchend・click で ためす。
//    うまく いくまで（state が running に なるまで）まいかい ためす。うらに まわって とまった ときも つぎの タップで もどす。
// 3. さいしょに むおんの おとを 1かい ならすと、そのあと ふつうに なる（iOS の ふるい ばーじょん むけ）。
try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}

/** おとの もと（AudioContext）。せっていに かかわらず かえす（おとの もんだい よう） */
export function audioContext() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    return ctx;
  } catch { return null; }
}
let primed = false;
function unlock() {
  const a = audioContext();
  if (!a || primed) return;
  try {
    const src = a.createBufferSource();
    src.buffer = a.createBuffer(1, 1, 22050);
    src.connect(a.destination);
    src.start(0);
    primed = true;
  } catch {}
}
for (const ev of ["pointerup", "touchend", "click", "keydown"]) window.addEventListener(ev, unlock, { capture: true, passive: true });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && ctx && ctx.state !== "running") ctx.resume().catch(() => {}); });

/** こうかおん よう：せっていで おとを けして いる ときは なし */
function audio() {
  if (!getSettings().sound) return null;
  return audioContext();
}

function tone(freq, start, dur, type = "sine", vol = 0.25) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + start;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sound = {
  tap() { tone(660, 0, 0.08, "triangle", 0.15); },
  /** 音の 高さを 指定して 鳴らす（ならべた ものごとに ちがう 音） */
  note(freq) { tone(freq, 0, 0.16, "triangle", 0.16); },
  correct() { tone(988, 0, 0.15, "triangle"); tone(1319, 0.12, 0.3, "triangle"); },
  wrong() { tone(330, 0, 0.18, "sine", 0.18); tone(262, 0.15, 0.25, "sine", 0.18); },
  /** ものを ひろった（きらきら） */
  pickup() { [1319, 1568, 2093].forEach((f, i) => tone(f, i * 0.07, 0.18, "triangle", 0.18)); },
  /** ひろえなかった（ぶぶっ） */
  miss() { tone(196, 0, 0.12, "square", 0.08); tone(196, 0.15, 0.16, "square", 0.08); },
  fanfare() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.25, "triangle", 0.22));
    tone(1047, 0.55, 0.6, "triangle", 0.22);
  },
};
