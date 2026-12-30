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
  // こたえの いち（いちばん ちいさい／まんなか／いちばん おおきい）を ランダムに する。
  // 「まんなかを おせば せいかい」に ならない ように（±1 だけで つくると いつも まんなかに なる）
  for (let t = 0; t < 30; t++) {
    const below = Math.floor(Math.random() * n); // こたえより ちいさい ものの かず
    const vals = [answer];
    let v = answer;
    for (let i = 0; i < below; i++) { v -= Math.random() < 0.7 ? 1 : 2; vals.push(v); }
    v = answer;
    for (let i = 0; i < n - 1 - below; i++) { v += Math.random() < 0.7 ? 1 : 2; vals.push(v); }
    if (vals.every((x) => x >= min && x <= max)) return shuffle(vals);
  }
  const set = new Set([answer]);
  for (let spread = 1; set.size < n && spread < 20; spread++) {
    for (const d of shuffle([-spread, spread])) { const x = answer + d; if (x >= min && x <= max && set.size < n) set.add(x); }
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
  if (html !== "" && html != null) e.innerHTML = html; // 0 も だす（「0」の ボタンが からに ならない ように）
  return e;
}

// 《字|よみ》：漢字の 形 そのものを 見せる ところ（漢字の なぞなぞ・漢字の ゲーム）
export const GLYPH = /《([^|》]+)\|([^》]+)》/g;
/** 画面：表記の 設定で 変えず その 字 */
export const glyphView = (t) => t.replace(GLYPH, '<span class="rk" data-raw>$1</span>');
/** 読み上げ：よみ */
export const glyphSay = (t) => t.replace(GLYPH, "$1{=$2}");

/** 画面に 出る 文字の 数（ひらがな表記の ときの おおよその 長さ） */
const kanaLen = (t) => t.replace(/[㐀-鿿々〆ヵヶ]+\{[~=]?([^{}]+)\}/g, "$1").replace(/\s/g, "").length;
/**
 * 絵の 選択肢の 下に 入れる 名前（絵だけだと 何の 絵か わからない ことが ある ので、いつも 入れる）。
 * later：名前が 答えに なって しまう 問題。はじめは かくして、正解の あとに 見せる（css/game.css の .pcap.later）
 */
export function capHTML(name, later = false) {
  const words = name.trim().split(/\s+/); // ことばの とちゅうで 行を かえない ように、ことば ごとに 包む
  const n = Math.max(3, ...words.map(kanaLen)); // いちばん 長い ことばの 字の 数 → 1ぎょうに 入る 字の 大きさ（css）
  return `<span class="pcap${later ? " later" : ""}" style="--n:${n}">${words.map((w) => `<span>${w}</span>`).join(" ")}</span>`;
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

// ---------- あとで うごかす（もんだいを はなれたら まとめて とりけす） ----------
// こたえあわせの かぞえあげ・ヒントの よみあげ など、もどる ボタンの あとに うごくと こまる ものに つかう。
const pendingTimers = new Set();
/** setTimeout と おなじ。がめんが かわったら（cancelLater）うごかない */
export function later(fn, ms) {
  const t = setTimeout(() => { pendingTimers.delete(t); fn(); }, ms);
  pendingTimers.add(t);
  return t;
}
export function cancelLater() { pendingTimers.forEach(clearTimeout); pendingTimers.clear(); }

/** pool から count こ えらぶ。clash(a, b) が true に なる くみあわせ（にている もの）は いっしょに しない */
export function pickApart(pool, count, clash, taken = []) {
  const out = [];
  for (const x of shuffle(pool)) {
    if (out.length >= count) break;
    if ([...taken, ...out].some((y) => clash(x, y))) continue;
    out.push(x);
  }
  return out;
}
/** なまえが かさなる（「みかん」と「みかんジュース」）・おなじ え の ものは にている とみなす */
export const plainName = (s) => String(s).replace(/\{[^}]*\}/g, "").replace(/\s/g, "");
export const similarItem = (a, b) => {
  const na = plainName(a.name), nb = plainName(b.name);
  return a.icon === b.icon || na.includes(nb) || nb.includes(na);
};
