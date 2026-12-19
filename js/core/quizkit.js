// たくさんの 問題から 選んで 出す ゲーム（クイズ）の 共通の 部品。
import { shuffle } from "./util.js";
import { iconHTML } from "./icon.js";
import { NAMES } from "../data/quiz-names.js";

/** pool から n 問。この タブで 前に 出した 問題は なるべく 後に する（続けて 遊んでも 同じ 問題が 出にくい） */
export function drawN(key, pool, n) {
  const sk = `kids-base:seen:${key}`;
  let seen = [];
  try { seen = JSON.parse(sessionStorage.getItem(sk) || "[]"); } catch {}
  const idx = pool.map((_, i) => i);
  const fresh = shuffle(idx.filter((i) => !seen.includes(i)));
  const old = shuffle(idx.filter((i) => seen.includes(i)));
  const out = [...fresh, ...old].slice(0, n);
  // 出した ものを 覚える（全部 出たら また 最初から）
  let next = [...seen.filter((i) => !out.includes(i)), ...out];
  if (next.length >= pool.length) next = out;
  try { sessionStorage.setItem(sk, JSON.stringify(next)); } catch {}
  return out.map((i) => pool[i]);
}

/** 絵の 名前（記法） */
export const nameOf = (icon) => NAMES[icon] || "";

/** 画面に 出る 文字の 数（ひらがな表記の ときの おおよその 長さ） */
const capLen = (t) => t.replace(/([^{}\s]+)\{[~=]?([^{}]+)\}/g, "$2").replace(/\s/g, "").length;

/**
 * 選択肢の 書き方 → 
 *   "dog"：絵／：文字／：絵と 文字
 */
export function makeChoice(spec) {
  if (typeof spec === "string") {
    return { value: spec, label: `<span class="qpic">${iconHTML(`svg:${spec}`)}</span>`, read: nameOf(spec), pic: true };
  }
  if (spec.icon) {
    return { value: spec.t, label: `<span class="qpic small">${iconHTML(`svg:${spec.icon}`)}</span><span class="qcap${capLen(spec.t) >= 5 ? " long" : ""}">${spec.t}</span>`, read: spec.t, pic: true, cap: true };
  }
  return { value: spec.t, label: `<span class="qtext">${spec.t}</span>`, read: spec.t, pic: false };
}

/** 正解と まちがいを まぜた 選択肢と、選択肢の 並べ方（class） */
export function mixChoices(a, x) {
  const answer = makeChoice(a);
  const all = shuffle([answer, ...x.map(makeChoice)]);
  const pics = all.every((c) => c.pic);
  const cls = !pics ? "list" : all.length === 4 ? "pics four" : "pics";
  // 文字が ある（絵と 文字も）ときは 1つずつ 読み上げる（文字が 読めなくても 選べる）
  return { answer, all, cls, hasText: all.some((c) => !c.pic || c.cap) };
}

/** 正解の あと：ひとことを 画面の 下に 出す */
export function showSay(text) {
  const fb = document.querySelector(".feedback");
  if (fb && text) fb.innerHTML = `${fb.textContent}<span class="say">${text}</span>`;
}
