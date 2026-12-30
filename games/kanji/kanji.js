// 漢字（絵と 記号の つながり・部品の 組み立て・同じ 形から 意味を 推理する）
// - 漢字を おぼえて いなくても 解ける（形・絵を 手がかりに 考える）。
// - がめんの 漢字と その よみ は data-raw（表記の 設定で かえない）。
import { runGame } from "../../js/core/game.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, pick, shuffle, later, capHTML, GLYPH } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
import { drawN } from "../../js/core/quizkit.js";
import { strokePath, sampleStroke, polyPath } from "../../js/core/strokes.js";
import { PICTO, PART_STROKES, SCENE } from "../../js/data/kanji-art.js";
import { PICTO_CLASH, COMBOS, PARTS, SIGNS, SIGN_CLASH, mixed } from "../../js/data/kanji.js";
import { CUTS } from "../../js/data/kanji-cuts.js";

const clash = (list) => (a, b) => a !== b && list.some((g) => g.includes(a) && g.includes(b));
const strokesOf = (k) => PICTO[k]?.to || PART_STROKES[k];
/** 漢字（自分で 書いた 線） */
const ink = (k) => `<span class="ka ink"><svg viewBox="0 0 100 100">${strokesOf(k).map((s) => `<path d="${strokePath(s)}"/>`).join("")}</svg></span>`;
const art = (ref, cls = "") => `<span class="ka ${cls}">${ref.startsWith("@") ? PICTO[ref.slice(1)].art : iconHTML(ref)}</span>`;
const raw = (t) => `<span data-raw>${t}</span>`;
/** 文の 中の 《字|よみ》を 漢字の まま 読ませる（よみだけに すると となりの ことばと くっついて 聞こえる：「人が 木の」→「ひとがきの」） */
const noteSay = (t) => t.replace(GLYPH, "$1{$2}");
/** せいかいの あとの せつめい。漢字の 形には いつも よみを つける */
const noteHTML = (t) => `<div>${t.replace(GLYPH, '<ruby class="rk" data-raw>$1<rt>$2</rt></ruby>')}</div>`;

// ---------- 1. 絵から 漢字へ ----------
const NAME = { 日: "おひさま", 田: "たんぼ" }; // 絵の 名前（ほかは よみ）
const nameOf = (k) => NAME[k] || PICTO[k].yomi;
const N = 44;
/** 線を おなじ 数の 点に そろえる（絵の 線 → 漢字の 線へ うごかす ため） */
const even = (s) => { const a = sampleStroke(s, 0.5).pts; return Array.from({ length: N + 1 }, (_, i) => a[Math.round((i * (a.length - 1)) / N)]); };

/** 絵が 漢字に かわる カード → { el, play() → Promise, stop() } */
function morphCard(k, startAs) {
  const o = PICTO[k], a = o.from.map(even), b = o.to.map(even);
  const box = el("div", { class: "pc" }, `<svg viewBox="0 0 100 100"><g class="pi">${o.art.replace("<svg ", '<svg width="100" height="100" ')}</g><g class="ln">${o.to.map(() => "<path/>").join("")}</g></svg>`);
  const pi = box.querySelector(".pi"), turn = box.querySelector(".pi .turn"), ln = box.querySelector(".ln"), ps = [...ln.children];
  let raf = 0;
  /** t：0 絵 → 1 漢字。show：線の こさ */
  const pose = (t, show) => {
    pi.style.opacity = Math.max(0, 1 - t * 1.7);
    ln.style.opacity = show;
    if (turn) turn.setAttribute("transform", `rotate(${90 * t} 50 50)`); // 目・魚だけ おきあがる（背景は そのまま）
    ln.setAttribute("transform", `rotate(${turn ? -90 * (1 - t) : 0} 50 50)`);
    ps.forEach((p, i) => {
      p.setAttribute("d", polyPath(a[i].map((q, j) => [q[0] + (b[i][j][0] - q[0]) * t, q[1] + (b[i][j][1] - q[1]) * t])));
      p.style.strokeWidth = 4 + 4 * t;
    });
  };
  const play = () => new Promise((done) => {
    cancelAnimationFrame(raf);
    const t0 = performance.now(), ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);
    const step = (now) => {
      const s = now - t0; // 絵だけ → 線が 出る → 漢字に かわる
      pose(ease(Math.min(1, Math.max(0, (s - 1500) / 2000))), Math.min(1, Math.max(0, (s - 600) / 600)));
      if (s < 3500) raf = requestAnimationFrame(step); else done();
    };
    raf = requestAnimationFrame(step);
  });
  pose(startAs === "art" ? 0 : 1, startAs === "art" ? 0 : 1);
  return { el: box, play, stop: () => cancelAnimationFrame(raf) };
}
const explain = (k) => `「《${k}|${PICTO[k].yomi}》」は、 ${PICTO[k].note}`;

/** 漢字を 見て、もとの 絵を 考える */
function originQ(k) {
  const no = clash(PICTO_CLASH);
  const others = [];
  for (const x of shuffle(Object.keys(PICTO))) if (x !== k && others.length < 2 && ![k, ...others].some((y) => no(x, y))) others.push(x);
  const opts = shuffle([k, ...others]);
  let card;
  return {
    speech: "この 漢字{かんじ}は、どの 絵{え}から できたかな？ 線{せん}の 形{かたち}を よく 見{み}てね",
    prompt: `もとの 絵{え}は どれ？<span class="hint">線{せん}の 形{かたち}を よく 見{み}てね</span>`,
    choiceClass: "pics",
    choices: opts.map((x) => ({ value: x, label: art(`@${x}`) + raw(capHTML(nameOf(x))) })),
    readChoices: opts.map((x) => PICTO[x].say),
    answer: k,
    wrongSpeech: (v) => `${PICTO[v].say}の 絵{え}とは、線{せん}の 形{かたち}が ちがうみたい。`,
    render(stage) {
      card = morphCard(k, "kanji");
      card.el.addEventListener("click", () => { if (document.querySelector(".choices.answered")) card.play(); });
      stage.append(card.el);
      return () => card.stop();
    },
    onCorrect() { card.play(); },
    correctSpeech: noteSay(explain(k)),
    correctNote: noteHTML(explain(k)),
  };
}
/** さっき 見た 漢字を、絵から 思い出す */
function recallQ(k, seen) {
  const opts = shuffle(seen);
  let card;
  return {
    speech: `${PICTO[k].say}の 漢字{かんじ}は どれかな？ さっき 見{み}た 形{かたち}を 思{おも}い出{だ}そう`,
    prompt: `${raw(`「${PICTO[k].yomi}」`)}は どれ？<span class="hint">さっき 見{み}た 形{かたち}を 思{おも}い出{だ}そう</span>`,
    choiceClass: "pics",
    choices: opts.map((x) => ({ value: x, label: ink(x) + raw(capHTML(PICTO[x].yomi, true)) })),
    answer: k,
    render(stage) { card = morphCard(k, "art"); stage.append(card.el); return () => card.stop(); },
    onCorrect() { card.play(); },
    correctSpeech: noteSay(`「《${k}|${PICTO[k].yomi}》」だね`),
    holdMs: 4300,
  };
}
function pictoSet() {
  // 3つは にて いない もの（あとの「さっきの 漢字は どれ？」で いっしょに ならぶ）
  const no = clash(PICTO_CLASH);
  const three = drawN("picto", Object.keys(PICTO), 3, (x, got) => !got.some((y) => no(x, y)));
  return [...three.map(originQ), ...shuffle(three).slice(0, 2).map((k) => recallQ(k, three))];
}

// ---------- 2. 漢字の 合体 ----------
function comboQ(c) {
  const kinds = [...new Set(c.parts)];
  // まぎらわしい もの（よみが おなじ「火」と「日」・絵の 中にも 見える もの＝avoid）は まぜない
  const tray = [...kinds];
  for (const p of shuffle(Object.keys(PARTS))) if (tray.length < 4 && !c.avoid?.includes(p) && !tray.some((q) => q === p || PARTS[q].yomi === PARTS[p].yomi)) tray.push(p);
  shuffle(tray).forEach((p, i) => (tray[i] = p));
  const left = [...c.parts.keys()]; // まだ 入って いない 場所
  const word = `${c.yomi}${c.okuri || ""}`;
  const same = kinds.length < c.parts.length; // おなじ 部品を くりかえし つかう
  let why = "", wrongAt = "", wrongTime = 0, frame, box, cards = {};
  return {
    speech: `${c.say}の 漢字{かんじ}を 作{つく}ろう。 絵{え}の 中{なか}に ある ものを ${c.parts.length}つ 合{あ}わせてね${same ? "。 同{おな}じ ものを 何回{なんかい} 押{~お}しても いいよ" : ""}`,
    prompt: `${raw(`「${word}」`)}を 作{つく}ろう<span class="hint">${same ? "同{おな}じ ものを 何回{なんかい} 押{~お}しても いいよ" : "絵{え}の 中{なか}に ある ものは どれ？"}</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => why,
    render(stage, ctx) {
      const scene = el("div", { class: "cb-scene" }, SCENE[c.k]);
      frame = el("div", { class: "cb-frame", "data-raw": "" }, `<svg viewBox="0 0 100 100">
        ${c.place.map(([x, y, w, h]) => `<rect class="slot" x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="7"/>`).join("")}
        <g class="in"></g><text class="whole" x="50" y="84">${c.k}</text></svg>`);
      const top = el("div", { class: "cb-top" });
      top.append(scene, frame);
      box = el("div", { class: "cb-tray" });
      for (const p of tray) {
        const b = el("button", { class: "cb-part" }, `${ink(p)}${art(PARTS[p].art, "small")}<span class="nm" data-raw>${PARTS[p].yomi}</span>`);
        b.addEventListener("click", () => put(p, b, ctx));
        cards[p] = b;
        box.appendChild(b);
      }
      stage.append(top, box);
    },
    onWrong(n) { if (n >= 2 && left.length) cards[c.parts[left[0]]].classList.add("hint"); },
    onCorrect() { frame.classList.add("done"); box.classList.add("done"); },
    correctSpeech: noteSay(c.note),
    correctNote: noteHTML(c.note),
  };
  function put(p, b, ctx) {
    if (!left.length || (p === wrongAt && Date.now() - wrongTime < 900)) return; // おなじ まちがいの 2度おしは 1かいに かぞえる
    for (const x of Object.values(cards)) x.classList.remove("ng");
    ctx.clearFeedback();
    const i = left.findIndex((s) => c.parts[s] === p);
    if (i < 0) {
      if (c.parts.includes(p)) { sound.tap(); ctx.tell(`${PARTS[p].say}は もう 入{はい}って いるよ`); return; } // まちがいには かぞえない
      why = `${PARTS[p].say}は、絵{え}の 中{なか}に ないみたい。`;
      wrongAt = p; wrongTime = Date.now();
      void b.offsetWidth; b.classList.add("ng");
      later(() => b.classList.remove("ng"), 1500);
      ctx.answer("ng");
      return;
    }
    const [x, y, w, h] = c.place[left[i]];
    left.splice(i, 1);
    b.classList.remove("hint");
    sound.pickup();
    const pad = 0.06; // となりの 部品と くっつかない ように すこし 小さく
    frame.querySelector(".in").insertAdjacentHTML("beforeend", `<g class="pt"><g transform="translate(${x + w * pad} ${y + h * pad}) scale(${(w * (1 - 2 * pad)) / 100} ${(h * (1 - 2 * pad)) / 100})">${strokesOf(p).map((s) => `<path d="${strokePath(s)}"/>`).join("")}</g></g>`);
    if (left.length) speak(PARTS[p].say); else later(() => ctx.answer("ok"), 500);
  }
}

// ---------- 3. なかまの しるし ----------
/** 漢字。しるしの ところ（境目は CUTS。上から 同じ 高さの だん）だけ、あとで 色を つける */
function glyph(m, sign) {
  const row = CUTS[m.k], step = 100 / row.length;
  const at = (v, u) => (sign.side === "T" ? `${u}% ${v}%` : `${sign.side === "R" ? 100 - v : v}% ${u}%`);
  const edge = row.flatMap((v, i) => [at(v, +(i * step).toFixed(1)), at(v, +((i + 1) * step).toFixed(1))]);
  return `<span class="gl" data-raw>${m.k}<i style="clip-path: polygon(${[at(0, 0), ...edge, at(0, 100)].join(",")})" aria-hidden="true">${m.k}</i></span>`;
}
const card = (m, sign) => `<div class="sg-card">${glyph(m, sign)}${art(m.icon)}<span class="nm" data-raw>${m.yomi}</span></div>`;
const noSign = clash(SIGN_CLASH);
/** 仲間と いえない 組を n こ */
function othersOf(ids, n) {
  const out = [];
  for (const s of shuffle(SIGNS)) if (out.length < n && !ids.includes(s.id) && ![...ids, ...out.map((o) => o.id)].some((y) => noSign(s.id, y))) out.push(s);
  return out;
}
/**
 * kind "read"：例を 見て、はじめて 見る 漢字が 何か 考える（絵を えらぶ）／ "find"：絵の 漢字を さがす（漢字を えらぶ）
 * two：例が 2つの 仲間（どちらの しるしかも 見わける）
 */
function signQ(sign, kind, two) {
  let target, rows, opts;
  do { // ほかの 仲間とも 見える 字（猫の 右上の「艹」など）が まざったら 作りなおす
    const [t, ...rest] = shuffle(sign.members), others = othersOf([sign.id], 2);
    const h = two ? others[0] : null, [hNew, ...hEx] = h ? shuffle(h.members) : [];
    target = t;
    rows = two ? shuffle([[sign, rest.slice(0, 2)], [h, hEx.slice(0, 2)]]) : [[sign, rest.slice(0, 3)]];
    opts = shuffle([[t, sign], h ? [hNew, h] : [pick(others[0].members), others[0]], [pick(others[1].members), others[1]]]);
  } while (mixed([...rows.flatMap(([s, ms]) => ms.map((m) => [m.k, s.id])), ...opts.map(([m, s]) => [m.k, s.id])]));
  const read = kind === "read";
  let area;
  return {
    speech: read
      ? `${two ? "上{うえ}の 漢字{かんじ}と 同{おな}じ しるしを 探{~さが}そう。" : "3つの 漢字{かんじ}に、同{おな}じ 形{かたち}が かくれて いるよ。"} じゃあ、この 漢字{かんじ}は、どの 絵{え}かな？`
      : `${target.say}の 漢字{かんじ}は どれかな？ 上{うえ}の 漢字{かんじ}と 同{おな}じ しるしを 探{~さが}そう`,
    prompt: `${read ? "どの 絵{え}かな？" : `${raw(`「${target.yomi}」`)}は どれ？`}<span class="hint">上{うえ}の 漢字{かんじ}と 同{おな}じ 形{かたち}は？</span>`,
    choiceClass: "pics",
    choices: opts.map(([m, s]) => ({ value: m.k, label: read ? art(m.icon) + raw(capHTML(m.yomi)) : glyph(m, s) + raw(capHTML(m.yomi, true)) })),
    readChoices: read ? opts.map(([m]) => m.say) : undefined,
    answer: target.k,
    wrongSpeech: () => "上{うえ}の 漢字{かんじ}と 同{おな}じ 形{かたち}は どこかな？",
    render(stage) {
      area = el("div", { class: "stage" }, `
        <div class="sg-groups">${rows.map(([s, ms]) => `<div class="sg-row${two ? "" : " three"}">${ms.map((m) => card(m, s)).join("")}</div>`).join("")}</div>
        <div class="sg-ask">${read ? `${glyph(target, sign)}<span class="q">＝？</span>` : `${art(target.icon)}<span class="nm" data-raw>${target.yomi}</span><span class="q">＝？</span>`}</div>`);
      stage.append(area);
    },
    onWrong(n) {
      show(); // 1かいめ：しるしに 色を つける。2かいめ：答えを ひからせる
      if (n >= 2) document.querySelectorAll(".choices .choice")[opts.findIndex(([m]) => m === target)]?.classList.add("hint");
    },
    onCorrect() {
      show();
      area.querySelector(".q").innerHTML = `＝${read ? `${art(target.icon)}<span class="nm" data-raw>${target.yomi}</span>` : glyph(target, sign)}`; // ？が 答えに かわる
    },
    correctSpeech: `${target.say}！ ${noteSay(sign.note)}`,
    correctNote: noteHTML(sign.note),
  };
  function show() { area.classList.add("signs"); document.querySelector(".choices")?.classList.add("signs"); }
}

runGame("kanji", {
  "1": { questionCount: 5, makeQuestions: pictoSet },
  "2": { questionCount: 5, makeQuestions: () => {
    const a = drawN("combo0", COMBOS.filter((c) => c.set === 0), 1), b = drawN("combo1", COMBOS.filter((c) => c.set === 1), 1), c = drawN("combo2", COMBOS.filter((x) => x.set === 2), 3);
    return [...a, ...b, ...c].map(comboQ);
  } },
  "3": { questionCount: 5, makeQuestions: () => drawN("signs", SIGNS, 5).map((s, i) => signQ(s, i < 3 ? "read" : "find", i >= 2)) },
});
