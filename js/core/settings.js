// おうちのひと向け設定。⚙️ を長押し（1.5秒）で開く。子どもの誤操作防止。
import { getSettings, setSetting, resetRecords } from "./storage.js";

export function setupSettings(onReset) {
  const gear = document.getElementById("gear");
  const dialog = document.getElementById("settings");
  if (!gear || !dialog) return;

  let timer = null;
  const cancel = () => { clearTimeout(timer); gear.classList.remove("holding"); };
  gear.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    gear.classList.add("holding");
    timer = setTimeout(() => { cancel(); open(); }, 1500);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => gear.addEventListener(ev, cancel));
  gear.addEventListener("contextmenu", (e) => e.preventDefault());

  function open() {
    const s = getSettings();
    dialog.querySelector("#set-speech").checked = s.speech;
    dialog.querySelector("#set-sound").checked = s.sound;
    dialog.showModal();
  }
  dialog.querySelector("#set-speech").addEventListener("change", (e) => setSetting("speech", e.target.checked));
  dialog.querySelector("#set-sound").addEventListener("change", (e) => setSetting("sound", e.target.checked));
  dialog.querySelector("#set-close").addEventListener("click", () => dialog.close());
  dialog.querySelector("#set-reset").addEventListener("click", () => {
    if (confirm("記録（星・クリアしたレベル・シール）をすべて消します。よろしいですか？")) {
      resetRecords();
      dialog.close();
      onReset && onReset();
    }
  });
}
