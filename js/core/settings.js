// おうちのひと向け設定。トップの ★ の となりの 歯車ボタンで開く。
import { getSettings, setSetting, resetRecords, load } from "./storage.js";
import { TEXT_MODES } from "./text.js";

export function setupSettings(onReset) {
  const gear = document.getElementById("gear");
  const dialog = document.getElementById("settings");
  if (!gear || !dialog) return;

  // おとなの かくにん：漢数字の かずを えらぶ（こどもが まちがえて ひらいて 読み上げを けさない ように）
  const gate = document.getElementById("adult-gate");
  const KANJI = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];
  gear.addEventListener("click", () => {
    if (!gate) return open();
    const n = 1 + Math.floor(Math.random() * 9);
    gate.querySelector("#gate-q").textContent = KANJI[n - 1];
    const pad = gate.querySelector("#gate-pad");
    pad.innerHTML = "";
    for (let k = 1; k <= 9; k++) {
      const b = document.createElement("button");
      b.className = "gate-num"; b.textContent = k;
      b.addEventListener("click", () => { gate.close(); if (k === n) open(); });
      pad.appendChild(b);
    }
    gate.showModal();
  });
  gate?.querySelector("#gate-cancel").addEventListener("click", () => gate.close());
  // そとがわ（くらい ところ）を おしても とじる
  for (const dlg of [dialog, gate]) dlg?.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dialog.querySelector("#set-x")?.addEventListener("click", () => dialog.close());

  function open() {
    const s = getSettings();
    dialog.querySelector("#set-speech").checked = s.speech;
    dialog.querySelector("#set-sound").checked = s.sound;
    const cur = s.text || "hira";
    dialog.querySelectorAll('input[name="text-mode"]').forEach((r) => (r.checked = r.value === cur));
    dialog.showModal();
  }
  dialog.querySelector("#set-speech").addEventListener("change", (e) => setSetting("speech", e.target.checked));
  dialog.querySelector("#set-sound").addEventListener("change", (e) => setSetting("sound", e.target.checked));
  // もじの ひょうき（えらぶと すぐ がめんを よみなおして かえる）
  const box = dialog.querySelector("#set-text");
  if (box) {
    box.innerHTML = TEXT_MODES.map((t) => `
      <label class="mode-opt"><input type="radio" name="text-mode" value="${t.id}">
        <span><b>${t.label}</b><small>${t.sample}</small></span></label>`).join("");
    box.addEventListener("change", (e) => {
      if (e.target.name !== "text-mode") return;
      setSetting("text", e.target.value);
      location.reload();
    });
  }
  dialog.querySelector("#set-close").addEventListener("click", () => dialog.close());
  // りせっとは かならず かくにんの がめんを はさむ（ブラウザの confirm は でない ばあいが あるので じぶんで つくる）
  const ask = document.getElementById("reset-confirm");
  dialog.querySelector("#set-reset").addEventListener("click", () => {
    if (!ask) return;
    ask.querySelector("#rc-stars").textContent = load().totalStars || 0;
    ask.showModal();
    ask.querySelector("#rc-cancel").focus();
  });
  ask?.querySelector("#rc-cancel").addEventListener("click", () => ask.close());
  ask?.querySelector("#rc-ok").addEventListener("click", () => {
    resetRecords();
    ask.close();
    dialog.close();
    onReset && onReset();
  });
}
