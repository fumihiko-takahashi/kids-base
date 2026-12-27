// ことば（にほんごの ことばの いみ・おと・ぶん）
// - もじが よめなくても あそべるように、ことばは よみあげる。よみあげが オフの ときは ことばを がめんに だす。
// - え は すでに ある オリジナルの アイコン（js/data/vocab.js）と、いろ・かたちの トークン。
import { runGame } from "../../js/core/game.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { getSettings } from "../../js/core/storage.js";
import { el, pick, shuffle, capHTML } from "../../js/core/util.js";
import { iconHTML } from "../../js/core/icon.js";
const ic = (name) => iconHTML(`svg:${name}`); // オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがう）
import { toSpeech } from "../../js/core/text.js";
import { SHAPES, COLORS, tok, tokSVG } from "../../js/core/tokens.js";
import { VOCAB, GROUPS, morae } from "../../js/data/vocab.js";

const canSpeak = () => getSettings().speech && typeof window !== "undefined" && "speechSynthesis" in window;
/** きいて こたえる もんだいの ことば：よみあげ できる ときは かくす */
const heard = (markup) => (canSpeak() ? `<span class="ear" aria-label="きこえた ことば">${ic("speaker")}</span>` : `「${markup}」`);
const pic = (v) => `<span class="vpic">${iconHTML(v.icon)}</span>`;
/** 絵と 名前の 選択肢 */
const picChoice = (v) => ({ value: v.icon, label: `${pic(v)}${capHTML(v.word)}` });
/** 名前の 字を 見ると 答えが わかる 問題（はじめの 音・ひらがな など）：名前は 正解の あとに 見せる */
const picOnly = (v) => ({ value: v.icon, label: `${pic(v)}${capHTML(v.word, true)}` });
const sampleN = (arr, n) => shuffle(arr).slice(0, n);
const first = (v) => morae(v.kana)[0];

/** やさしい ことば：のばす おと（ー）・ちいさい っ・ん・きゃ などが ない */
const plain = (v) => !/[ーっんゃゅょ]/.test(v.kana);
/** ひらがなで かく ことば（カタカナ・漢字の ことばは ひらがなの もんだいに つかわない） */
const hiraWord = (v) => /^[ぁ-ゖ]+$/.test(v.word);
/** だくてん・はんだくてん の ない もじ */
const PLAIN_KANA = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
const plainKana = (k) => PLAIN_KANA.includes(k); // ⚠️「か-こ」の ような はんいは が・ぎ も ふくむので つかわない

/** れべるの なかで おなじ こたえが つづかない ように つくる */
const many = (fn) => (n) => {
  const out = [];
  for (let g = 0; out.length < n && g < 300; g++) {
    const q = fn(out.length);
    if (out.some((o) => o.key === q.key)) continue;
    out.push(q);
  }
  return out;
};

// ---------- 1. どれかな？（ききとって えを えらぶ） ----------
function whichQ() {
  const [target, ...others] = sampleN(VOCAB, 3);
  const choices = shuffle([target, ...others]);
  return {
    key: target.icon,
    speech: `${target.word} は どれかな？`,
    prompt: `${heard(target.word)} は どれ？<span class="hint">聞{き}こえた ものを 押{~お}してね</span>`,
    choiceClass: "pics",
    choices: choices.map(canSpeak() ? picChoice : picOnly), // よみあげ オフでは ことばが 画面に 出るので、おなじ 字を さがす だけに ならない ように
    answer: target.icon,
    correctSpeech: `${target.word}！`,
    onCorrect() { showWord(target); },
  };
}
/** せいかいの あと：ことばを ひょうじ */
function showWord(v) {
  const fb = document.querySelector(".feedback");
  if (fb) fb.innerHTML = `${fb.textContent}　${v.word}`;
}

// ---------- 2. なかまはずれ（いみの なかま） ----------
function oddGroupQ() {
  // 「もの」は ぜんぶに あてはまるので つかわない。くだもの と たべもの・くだもの と はな も
  // かさなる（りんごも たべもの）ので いっしょに ださない
  const groups = Object.keys(GROUPS).filter((g) => g !== "thing" && VOCAB.filter((v) => v.group === g).length >= 3);
  const clash = (a, b) => [a, b].sort().join() === "food,fruit" || [a, b].sort().join() === "fruit,plant";
  let g1, g2;
  do { [g1, g2] = sampleN(groups, 2); } while (clash(g1, g2));
  const same = sampleN(VOCAB.filter((v) => v.group === g1), 3);
  const odd = pick(VOCAB.filter((v) => v.group === g2));
  const items = shuffle([...same, odd]);
  return {
    key: same.map((v) => v.icon).sort().join() + odd.icon,
    speech: "1つだけ 仲間{~なかま}じゃ ない ものは どれかな？",
    prompt: `仲間{~なかま}はずれは どれ？<span class="hint">似{~に}て いる 仲間{~なかま}を 考{かんが}えてね</span>`,
    choiceClass: "pics four",
    choices: items.map(picChoice),
    readChoices: items.map((v) => v.word),
    answer: odd.icon,
    correctSpeech: `ほかは みんな ${GROUPS[g1]} だね`,
    onCorrect() { const fb = document.querySelector(".feedback"); if (fb) fb.textContent = `ほかは みんな「${GROUPS[g1]}」`; },
  };
}

// ---------- 3. どんな もの？（ようすを あらわす ことば） ----------
function adjQ() {
  const kind = pick(["big", "small", "many", "few", "cold", "hot"]);
  if (kind === "cold" || kind === "hot") {
    const a = pick(VOCAB.filter((v) => v[kind]));
    const b = pick(VOCAB.filter((v) => v[kind === "cold" ? "hot" : "cold"]));
    const pair = shuffle([a, b]);
    const word = kind === "cold" ? "冷{~つめ}たい" : "熱{~あつ}い";
    return {
      key: kind + a.icon + b.icon,
      speech: `${word} ものは どっち？`,
      prompt: `${heard(word)} ものは どっち？<span class="hint">触{~さわ}ったら どう かな？</span>`,
      choiceClass: "pics two",
      choices: pair.map(picChoice),
      readChoices: pair.map((x) => x.word),
      answer: a.icon,
      correctSpeech: `${a.word}は ${word}ね`,
    };
  }
  const v = pick(VOCAB.filter((x) => x.group === "fruit" || x.group === "food"));
  const sizeQ = kind === "big" || kind === "small";
  const word = { big: "大{おお}きい", small: "小{ちい}さい", many: "たくさん ある", few: "少{すこ}し しかない" }[kind];
  const opt = (k) => sizeQ
    ? `<span class="vpic ${k === "big" ? "big" : "small"}">${iconHTML(v.icon)}</span>`
    : `<span class="vmany">${Array.from({ length: k === "many" ? 6 : 1 }, () => `<span class="vpic tiny">${iconHTML(v.icon)}</span>`).join("")}</span>`;
  const pair = sizeQ ? ["big", "small"] : ["many", "few"];
  return {
    key: kind + v.icon,
    speech: `${word} のは どっち？`,
    prompt: `${heard(word)} のは どっち？`,
    choiceClass: "pics two",
    choices: shuffle(pair).map((k) => ({ value: k, label: opt(k) })),
    answer: kind,
  };
}

// ---------- 4. はじめの おと ----------
function firstSoundQ(i) {
  const pool = VOCAB.filter((v) => first(v).length === 1);
  const target = pick(pool);
  const others = sampleN(pool.filter((v) => first(v) !== first(target)), 8);
  const ds = [];
  for (const o of others) if (!ds.some((d) => first(d) === first(o)) && ds.length < 2) ds.push(o);
  return {
    key: target.icon,
    speech: i === 0 ? `「${first(target)}」の 音{おと}で 始{~はじ}まる ものは どれかな？ ${first(target)}、${first(target)}、${first(target)}` : `「${first(target)}」で 始{~はじ}まる ものは どれ？`,
    prompt: `${heard(first(target))} で 始{~はじ}まるのは どれ？<span class="hint">ことばの 最初{~さいしょ}の 音{おと}を 聞{き}いてね</span>`,
    choiceClass: "pics",
    choices: shuffle([target, ...ds]).map(picOnly),
    answer: target.icon,
    correctSpeech: `${morae(target.kana).join("、")}。 ${target.word}！`,
    onCorrect() { showWord(target); },
  };
}

// ---------- 5. いくつの おと？（はくを かぞえる） ----------
function countSoundQ(i) {
  // さいしょの 3もんは やさしい ことば だけ（ー・っ・ん は あとで）
  const v = pick(VOCAB.filter((x) => { const n = morae(x.kana).length; return n >= 2 && n <= 5 && (i >= 3 || plain(x)); }));
  const ms = morae(v.kana);
  let tilesBox = null;
  return {
    key: v.icon,
    speech: `${v.word}。 手{て}を 叩{~たた}いて、音{おと}を 数{かぞ}えよう。いくつ かな？`,
    prompt: `いくつの 音{おと}？<span class="hint">手{て}を 叩{~たた}いて 数{かぞ}えてね（太鼓{~たいこ}を 叩{~たた}いても いいよ）</span>`,
    choices: [2, 3, 4, 5].map((n) => ({ value: n, label: n })),
    answer: ms.length,
    correctSpeech: `${ms.join("、")}。 ${ms.length}つ！`,
    render(stage) {
      const card = el("div", { class: "word-card" }, `${pic(v)}<span class="word">${canSpeak() ? "" : v.word}</span>`);
      const drum = el("button", { class: "drum" }, ic("drum"));
      let hits = 0;
      const dots = el("div", { class: "hit-dots" });
      drum.addEventListener("click", () => { hits = hits >= 6 ? 1 : hits + 1; sound.note(330); dots.innerHTML = "●".repeat(hits); });
      const again = el("button", { class: "mini-btn" }, `${ic("speaker")} もう 一回{=いっかい} 聞{き}く`);
      again.addEventListener("click", () => { sound.tap(); speak(v.word); });
      tilesBox = el("div", { class: "tiles" });
      stage.append(card, again, drum, dots, tilesBox);
    },
    onCorrect() { tilesBox.innerHTML = ms.map((m) => `<span class="tile">${m}</span>`).join(""); },
  };
}

// ---------- 6. ことばを きいて（ばしょの ぶん） ----------
const REL = { up: "上{うえ}", down: "下{した}", left: "左{ひだり}", right: "右{みぎ}" };
function relPic(a, b, rel) {
  // a が b の rel に ある え
  const pos = { up: [[50, 25], [50, 75]], down: [[50, 75], [50, 25]], left: [[27, 50], [73, 50]], right: [[73, 50], [27, 50]] }[rel];
  const g = (t, [x, y]) => `<g transform="translate(${x - 20} ${y - 20})">${tokSVG(t).replace(/^<svg[^>]*>/, "").replace("</svg>", "")}</g>`;
  return `<svg class="relpic" viewBox="0 0 100 100" aria-hidden="true">${g(a, pos[0])}${g(b, pos[1])}</svg>`;
}
function sentenceQ() {
  const [ca, cb] = sampleN(COLORS, 2);
  const [sa, sb] = sampleN(SHAPES, 2);
  const a = tok({ color: ca.id, shape: sa.id }), b = tok({ color: cb.id, shape: sb.id });
  // うえ・した だけ（みぎ・ひだりは 3〜5さいには まだ むずかしい）。まちがいは いれかえ・よこならび
  const rel = pick(["up", "down"]);
  const side = pick(["left", "right"]);
  const sentence = `${ca.adj} ${sa.name}の ${REL[rel]}に ${cb.adj} ${sb.name}`;
  // せいかい：b が a の rel → relPic(b, a, rel)
  const opts = shuffle([{ v: "ok", p: relPic(b, a, rel) }, { v: "swap", p: relPic(a, b, rel) }, { v: "side", p: relPic(b, a, side) }]);
  return {
    key: sentence,
    speech: `${sentence}が あるのは どれかな？`,
    prompt: `${canSpeak() ? `<span class="ear">${ic("speaker")}</span> よく 聞{き}いてね` : `「${sentence}」`}<span class="hint">上{うえ} と 下{した} を よく 聞{き}いてね</span>`,
    choiceClass: "pics",
    choices: opts.map((o) => ({ value: o.v, label: o.p })),
    answer: "ok",
    correctSpeech: `${sentence}！`,
  };
}

// ---------- 7. おねがいを きいて（ふたつの じょうけん） ----------
function twoCondQ() {
  const [c, c2] = sampleN(COLORS, 2), [s, s2] = sampleN(SHAPES, 2);
  const items = shuffle([
    { v: "ok", t: tok({ color: c.id, shape: s.id }) },
    { v: "c", t: tok({ color: c.id, shape: s2.id }) },
    { v: "s", t: tok({ color: c2.id, shape: s.id }) },
    { v: "x", t: tok({ color: c2.id, shape: s2.id }) },
  ]);
  const sentence = `色{いろ}が ${c.name}で、形{かたち}が ${s.name}の もの`;
  return {
    key: c.id + s.id,
    speech: `${sentence}を 押{~お}してね`,
    prompt: `${canSpeak() ? `<span class="ear">${ic("speaker")}</span> お願{~ねが}いを 聞{き}いてね` : `「${sentence}」`}<span class="hint">色{いろ} と 形{かたち}、どっちも 合{あ}う もの</span>`,
    choiceClass: "pics four",
    choices: items.map((o) => ({ value: o.v, label: `<span class="vpic">${tokSVG(o.t)}</span>` })),
    answer: "ok",
    wrongSpeech: (v) => (v === "c" ? "色{いろ}は 合{あ}ってるね。形{かたち}も 見{み}てね" : v === "s" ? "形{かたち}は 合{あ}ってるね。色{いろ}も 見{み}てね" : "色{いろ}も 形{かたち}も 見{み}てね"),
  };
}

// ---------- 8. ひらがな（もじと おと） ----------
function kanaQ(i) {
  // ひらがなで かく ことば だけ。さいしょの 3もんは だくてんの ない もじ
  const pool = VOCAB.filter((v) => first(v).length === 1 && hiraWord(v) && (i >= 3 || plainKana(first(v))));
  const target = pick(pool);
  const ds = [];
  for (const o of shuffle(VOCAB.filter((v) => first(v).length === 1))) if (first(o) !== first(target) && !ds.some((d) => first(d) === first(o)) && ds.length < 2) ds.push(o);
  return {
    key: target.icon,
    speech: "この 文字{もじ}で 始{~はじ}まる ものは どれかな？",
    prompt: `<span class="kana-big" data-raw>${first(target)}</span><span>で 始{~はじ}まるのは どれ？</span>`,
    choiceClass: "pics",
    choices: shuffle([target, ...ds]).map(picOnly),
    answer: target.icon,
    correctSpeech: `${first(target)}！ ${target.word}`,
    onCorrect() { showWord(target); },
  };
}

// ---------- 9. ことばを つくろう（もじを ならべる） ----------
function buildQ(i) {
  const v = pick(VOCAB.filter((x) => { const n = morae(x.kana).length; return n >= 2 && n <= 4 && !x.word.includes("{") && (i >= 3 || plain(x)); }));
  // カタカナの ことばは カタカナで ならべる（ひょうきに あわせて じどうで ひらがなにも なる）
  const isKata = /^[ァ-ヶー]+$/.test(v.word);
  const ms = isKata ? kataMorae(v.word) : morae(v.kana);
  const extraPool = isKata ? "アイウカキクサシスタチツナニヌマミムラリル".split("") : "あいうかきくさしすたちつなにぬまみむらりる".split("");
  const extras = sampleN(extraPool.filter((x) => !ms.includes(x)), 2);
  const tiles = shuffle([...ms, ...extras]);
  let pos = 0;
  return {
    key: v.icon,
    speech: `${v.word}。 文字{もじ}を 並{~なら}べて ことばを 作{つく}ろう`,
    prompt: `ことばを 作{つく}ろう<span class="hint">絵{え} の 名前{なまえ}を、文字{もじ}を 押{~お}して 並{~なら}べてね</span>`,
    choices: [],
    answer: "ok",
    wrongSpeech: () => `次{~つぎ}の 音{おと}は ${toSpeech(ms[pos] || "")}`,
    render(stage, ctx) {
      const card = el("div", { class: "word-card" }, pic(v));
      const slots = el("div", { class: "slots" }, ms.map(() => `<span class="slot"></span>`).join(""));
      const pad = el("div", { class: "kana-pad" });
      tiles.forEach((m) => {
        const b = el("button", { class: "ktile" }, m);
        b.addEventListener("click", () => {
          if (b.disabled || pos >= ms.length) return;
          if (m !== ms[pos]) { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); ctx.answer("ng"); return; }
          sound.tap(); speak(m);
          slots.children[pos].textContent = m; slots.children[pos].classList.add("filled");
          b.disabled = true; pos++;
          if (pos === ms.length) setTimeout(() => ctx.answer("ok"), 300);
        });
        pad.appendChild(b);
      });
      const again = el("button", { class: "mini-btn" }, `${ic("speaker")} 聞{き}く`);
      again.addEventListener("click", () => { sound.tap(); speak(v.word); });
      stage.append(card, again, slots, pad);
    },
    correctSpeech: `${v.word}！`,
  };
}
function kataMorae(word) {
  const small = "ャュョァィゥェォヮ";
  const out = [];
  for (const ch of word) { if (small.includes(ch) && out.length) out[out.length - 1] += ch; else out.push(ch); }
  return out;
}

runGame("words", {
  "1": { questionCount: 5, makeQuestions: many(() => whichQ()) },
  "2": { questionCount: 5, makeQuestions: many(() => oddGroupQ()) },
  "3": { questionCount: 5, makeQuestions: many(() => adjQ()) },
  "4": { questionCount: 5, makeQuestions: many((i) => firstSoundQ(i)) },
  "5": { questionCount: 5, makeQuestions: many((i) => countSoundQ(i)) },
  "6": { questionCount: 5, makeQuestions: many(() => sentenceQ()) },
  "7": { questionCount: 5, makeQuestions: many(() => twoCondQ()) },
  "8": { questionCount: 5, makeQuestions: many((i) => kanaQ(i)) },
  "9": { questionCount: 5, makeQuestions: many((i) => buildQ(i)) },
});
