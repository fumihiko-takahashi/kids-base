export const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** answer を含む重ならない数字の選択肢を n 個（min〜max の範囲） */
export function numberChoices(answer, n, min, max) {
  const set = new Set([answer]);
  let spread = 1;
  while (set.size < n && spread < 20) {
    for (const d of shuffle([-spread, spread])) {
      const v = answer + d;
      if (v >= min && v <= max && set.size < n) set.add(v);
    }
    spread++;
  }
  return shuffle([...set]);
}

export function el(tag, attrs = {}, html = "") {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  if (html) e.innerHTML = html;
  return e;
}

export function starsHTML(n, max = 3) {
  let s = "";
  for (let i = 0; i < max; i++) s += `<span class="${i < n ? "on" : ""}">★</span>`;
  return `<span class="stars" aria-label="ほし ${n}こ">${s}</span>`;
}

export function confetti(count = 40) {
  const colors = ["#ff6b6b", "#ffc531", "#34c77b", "#4dabf7", "#ff9f43", "#cc5de8"];
  for (let i = 0; i < count; i++) {
    const c = el("div", { class: "confetti" });
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = pick(colors);
    c.style.setProperty("--dx", randInt(-80, 80) + "px");
    c.style.animationDuration = 1.6 + Math.random() * 1.4 + "s";
    c.style.animationDelay = Math.random() * 0.4 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3500);
  }
}
