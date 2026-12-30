// たくさんの 問題から 選んで 出す ゲーム（クイズ）の 共通の 部品。
import { shuffle, capHTML } from "./util.js";
import { iconHTML } from "./icon.js";
import { NAMES } from "../data/quiz-names.js";

/** pool から n 問。この タブで 前に 出した 問題は なるべく 後に する（続けて 遊んでも 同じ 問題が 出にくい）。ok(候補, もう 選んだ もの)：いっしょに 出して よいか */
export function drawN(key, pool, n, ok = null) {
  const sk = `kids-base:seen:${key}`;
  let seen = [];
  try { seen = JSON.parse(sessionStorage.getItem(sk) || "[]"); } catch {}
  const idx = pool.map((_, i) => i);
  const fresh = shuffle(idx.filter((i) => !seen.includes(i)));
  const old = shuffle(idx.filter((i) => seen.includes(i)));
  const out = [];
  for (const i of [...fresh, ...old]) if (out.length < n && (!ok || ok(pool[i], out.map((j) => pool[j])))) out.push(i);
  // 出した ものを 覚える（全部 出たら また 最初から）
  let next = [...seen.filter((i) => !out.includes(i)), ...out];
  if (next.length >= pool.length) next = out;
  try { sessionStorage.setItem(sk, JSON.stringify(next)); } catch {}
  return out.map((i) => pool[i]);
}

/** 絵の 名前（記法） */
export const nameOf = (icon) => NAMES[icon] || "";

/**
 * 選択肢の 書き方 →
 *   "dog"：絵（下に 名前。quiz-names.js）／{ t }：文字／{ icon, t }：絵と、下に 出す 文字
 * later：名前が 答えに なって しまう 問題（名前は 正解の あとに 見せる・読み上げない）
 */
export function makeChoice(spec, later = false) {
  const icon = typeof spec === "string" ? spec : spec.icon;
  const name = typeof spec === "string" ? nameOf(spec) : spec.t;
  if (!icon) return { value: name, label: `<span class="qtext">${name}</span>`, read: name, pic: false };
  return { value: typeof spec === "string" ? spec : name, label: `<span class="qpic">${iconHTML(`svg:${icon}`)}</span>${capHTML(name, later)}`, read: name, pic: true };
}

/** 正解と まちがいを まぜた 選択肢と、選択肢の 並べ方（class） */
export function mixChoices(a, x, later = false) {
  const answer = makeChoice(a, later);
  const all = shuffle([answer, ...x.map((c) => makeChoice(c, later))]);
  const pics = all.every((c) => c.pic);
  const cls = !pics ? "list" : all.length === 4 ? "pics four" : "pics";
  return { answer, all, cls };
}

/** 正解の あと：ひとことを 画面の 下に 出す */
export function showSay(text) {
  const fb = document.querySelector(".feedback");
  if (fb && text) fb.innerHTML = `${fb.textContent}<span class="say">${text}</span>`;
}
