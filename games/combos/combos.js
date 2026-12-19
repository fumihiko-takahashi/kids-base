import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, later, shuffle, numberChoices } from "../../js/core/util.js";
import { keyOf, pairs, orders, missing, groupWithMost, rows } from "./logic.js";
import { CONES, FLAVORS, SHIRTS, BOTTOMS, ANIMALS, iceSVG, coneSVG, scoopSVG, outfitSVG, shirtSVG, bottomSVG, engineSVG } from "../../js/data/combo-art.js";

// 2つの ぶひんを くみあわせる もの（アイス・ふく）
const MATERIALS = {
  ice: {
    parts: [CONES, FLAVORS],
    partSVG: [coneSVG, scoopSVG],
    item: (a, b) => iceSVG(a, b),
    rowName: ["入{い}れ物{もの}", "味{~あじ}"],
  },
  outfit: {
    parts: [SHIRTS, BOTTOMS],
    partSVG: [shirtSVG, bottomSVG],
    item: (a, b) => outfitSVG(a, b),
    rowName: ["シャツ", "ズボンや スカート"],
  },
};

// れべるごとの もんだい（はじめの もんだいほど すくない）
const LEVELS = {
  // ぜんぶ つくろう：たなの あきが いくつ あるか みえる
  "1": [{ mat: "ice", a: 2, b: 2, slots: true }, { mat: "ice", a: 2, b: 2, slots: true }, { mat: "ice", a: 2, b: 2, slots: true }, { mat: "ice", a: 2, b: 3, slots: true }, { mat: "ice", a: 2, b: 3, slots: true }],
  // ならびかた：2ひき（2とおり）→ 3びき（6とおり）
  "2": [{ order: 2 }, { order: 2 }, { order: 3 }, { order: 3 }, { order: 3 }],
  // いくつ できるかな？：さきに よそう → あきは みえない → じぶんで「ぜんぶ できた」
  "3": [{ mat: "outfit", a: 2, b: 2, predict: true }, { mat: "outfit", a: 2, b: 3, predict: true }, { mat: "outfit", a: 3, b: 2, predict: true }, { mat: "outfit", a: 2, b: 3, predict: true }, { mat: "outfit", a: 3, b: 2, predict: true }],
};

const pickSorted = (n, k) => shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, k).sort((x, y) => x - y);
const ic = (name) => iconHTML(`svg:${name}`);

/** ひょうに ならべなおして みせる（こたえの りゆう） */
function tableHTML(groups, headHTML, itemHTML, totalText) {
  return `<div class="table">${groups.map(({ g, items }) => `<div class="trow"><span class="head">${headHTML(g)}</span>${items.map(itemHTML).join("")}<span class="count">${items.length}つ</span></div>`).join("")}<div class="total">${totalText}</div></div>`;
}

function question(cfg) {
  // ---- つくる もの ぜんぶ（all）と、ぶひんの えらびかた ----
  let all, partsUsed, itemHTML, groupHead, groupWord, sayItem;
  if (cfg.order) {
    const animals = pickSorted(ANIMALS.length, cfg.order).map((i) => ANIMALS[i]);
    partsUsed = [animals];
    all = orders(cfg.order);
    itemHTML = (it, cls = "") => `<span class="slot order ${cls}">${it.map((i) => ic(animals[i].icon)).join("")}</span>`;
    groupHead = (g) => ic(animals[g].icon);
    groupWord = (g) => `最初{~さいしょ}に ${animals[g].say}が 乗{~の}る`;
    sayItem = (it) => it.map((i) => animals[i].say).join("、");
  } else {
    const M = MATERIALS[cfg.mat];
    const ai = pickSorted(M.parts[0].length, cfg.a), bi = pickSorted(M.parts[1].length, cfg.b);
    partsUsed = [ai, bi];
    // かずは ぶひんの ほんとうの ばんごう（え と なまえ に つかう）
    all = pairs(cfg.a, cfg.b).map(([x, y]) => [ai[x], bi[y]]);
    itemHTML = (it, cls = "") => `<span class="slot ${cls}">${M.item(it[0], it[1])}</span>`;
    groupHead = (g) => M.partSVG[0](g);
    groupWord = (g) => `${M.parts[0][g].say}で`;
    sayItem = (it) => `${M.parts[0][it[0]].say}と ${M.parts[1][it[1]].say}`;
  }
  const total = all.length;

  let texts;
  if (cfg.order) texts = {
    speech: `動物{~どうぶつ}が 電車{でんしゃ}に 乗{~の}るよ。乗{~の}る 順番{じゅんばん}を 全部{~ぜんぶ} 作{つく}ろう。乗{~の}る 順{~じゅん}に 動物{~どうぶつ}を 押{~お}してね`,
    prompt: `乗{~の}る 順番{じゅんばん}を 全部{~ぜんぶ} 作{つく}ろう<span class="hint">乗{~の}る 順{~じゅん}に 動物{~どうぶつ}を 押{~お}してね</span>`,
  };
  else if (cfg.mat === "ice") texts = {
    speech: "違{~ちが}う アイスを 全部{~ぜんぶ} 作{つく}ろう。入{い}れ物{もの}と 味{~あじ}を 1つずつ 選{~えら}んでね",
    prompt: `違{~ちが}う アイスを 全部{~ぜんぶ} 作{つく}ろう<span class="hint">入{い}れ物{もの}と 味{~あじ}を 1つずつ 選{~えら}んでね</span>`,
  };
  else texts = {
    speech: `シャツと、ズボンや スカートを 組{く}み合{あ}わせて 着{~き}るよ。全部{~ぜんぶ}で 何通{なんとお}り できるかな？ 先{さき}に 予想{~よそう} してね`,
    prompt: `全部{~ぜんぶ}で 何通{なんとお}り できるかな？<span class="hint">予想{~よそう}してから 作{つく}って 確{~たし}かめよう</span>`,
  };

  let onWrong = () => {};
  let onCorrect = () => {};
  const q = {
    speech: texts.speech,
    prompt: texts.prompt,
    choices: [],
    answer: "all",
    holdMs: 5200,
    wrongSpeech: (why) => (why === "dup" ? "それは もう あるよ。" : why === "short" ? "まだ 他{ほか}にも 作{つく}れるよ。" : ""),
    onWrong: (n) => onWrong(n),
    onCorrect: () => onCorrect(),
    render(stage, ctx) {
      const made = new Map(); // key → たなの ようそ
      const hint = el("div", { class: "combo-hint" });
      const shelf = el("div", { class: "shelf" });
      let busy = false; // つくった ものを たなに いれる あいだは おせない
      let pred = null; // よそう（れべる3）
      let lastDup = null;

      // ---- たな ----
      const slots = [];
      if (cfg.slots || cfg.order) {
        for (let i = 0; i < total; i++) { const s = el("span", { class: `slot ${cfg.order ? "order" : ""}` }); slots.push(s); shelf.appendChild(s); }
      } else {
        shelf.innerHTML = `<span class="shelf-empty">作{つく}った ものが ここに 並{~なら}ぶよ</span>`;
      }
      const addToShelf = (it) => {
        const html = itemHTML(it, "full");
        let node;
        if (slots.length) {
          // （ひんとで あきを おきかえる ことが あるので、いつも いまの ようそを さがす）
          shelf.children[made.size].outerHTML = html;
          node = shelf.children[made.size];
        } else {
          if (!made.size) shelf.innerHTML = "";
          shelf.insertAdjacentHTML("beforeend", html);
          node = shelf.lastElementChild;
        }
        made.set(keyOf(it), node);
      };
      const clearHints = () => {
        stage.querySelectorAll(".glow").forEach((e) => e.classList.remove("glow"));
        shelf.querySelectorAll(".ghost").forEach((e) => {
          if (slots.length) { e.className = `slot ${cfg.order ? "order" : ""}`; e.innerHTML = ""; } else e.remove();
        });
        hint.innerHTML = "";
      };

      /** できあがった ものを しらべて たなに いれる */
      const commit = (it, after) => {
        const key = keyOf(it);
        busy = true;
        later(() => {
          busy = false;
          after();
          if (made.has(key)) {
            const node = made.get(key);
            node.classList.remove("dup"); void node.offsetWidth; node.classList.add("dup");
            later(() => node.classList.remove("dup"), 900);
            if (lastDup === key) { sound.wrong(); speak("それは もう あるよ"); return; } // おなじ ものを つづけて つくっても 1かいと かぞえる
            lastDup = key;
            ctx.answer("dup");
            return;
          }
          lastDup = null;
          clearHints();
          addToShelf(it);
          sound.pickup();
          if (cfg.slots || cfg.order) {
            if (made.size === total) finish();
          } else doneBtn.disabled = false;
        }, 450);
      };

      // ---- つくる ところ ----
      const partEls = [];
      let previewArea;
      if (cfg.order) {
        // でんしゃ：のる じゅんに どうぶつを おす。のった どうぶつを おすと おりる
        const [animals] = partsUsed;
        const seats = [];
        const train = el("div", { class: "train" });
        const engine = el("span", { class: "engine" }, engineSVG);
        train.appendChild(engine);
        const seatEls = Array.from({ length: cfg.order }, (_, i) => {
          const s = el("button", { class: "seat" }, `<span class="no">${i + 1}</span>`);
          s.addEventListener("click", () => {
            if (busy || i >= seats.length) return;
            seats.splice(i, 1); sound.tap(); draw();
          });
          train.appendChild(s);
          return s;
        });
        const row = el("div", { class: "part-row" });
        animals.forEach((a, i) => {
          const b = el("button", { class: "part" }, ic(a.icon));
          b.addEventListener("click", () => {
            if (busy || seats.includes(i)) return;
            seats.push(i); sound.tap(); speak(a.say); draw();
            if (seats.length === cfg.order) commit(seats.slice(), () => { seats.length = 0; draw(); });
          });
          row.appendChild(b);
          partEls.push(b);
        });
        const draw = () => {
          seatEls.forEach((s, i) => { s.innerHTML = `<span class="no">${i + 1}</span>${i < seats.length ? ic(animals[seats[i]].icon) : ""}`; });
          partEls.forEach((b, i) => b.classList.toggle("used", seats.includes(i)));
        };
        draw();
        previewArea = [train, el("div", { class: "parts" }, "")];
        previewArea[1].appendChild(row);
      } else {
        const M = MATERIALS[cfg.mat];
        const sel = [null, null];
        const preview = el("div", { class: "preview" });
        const drawPreview = () => {
          preview.innerHTML = M.item(sel[0], sel[1]);
          partEls.forEach((b) => b.classList.toggle("on", sel[b.dataset.r] === Number(b.dataset.v)));
        };
        const parts = el("div", { class: "parts" });
        partsUsed.forEach((list, r) => {
          const row = el("div", { class: "part-row" });
          list.forEach((v) => {
            const b = el("button", { class: "part", "data-r": r, "data-v": v }, M.partSVG[r](v));
            b.addEventListener("click", () => {
              if (busy || (cfg.predict && pred === null)) return;
              sel[r] = v; sound.tap(); speak(M.parts[r][v].say); drawPreview();
              preview.classList.remove("pop"); void preview.offsetWidth; preview.classList.add("pop");
              if (sel[0] !== null && sel[1] !== null) commit(sel.slice(), () => { sel[0] = sel[1] = null; drawPreview(); });
            });
            row.appendChild(b);
            partEls.push(b);
          });
          parts.appendChild(row);
        });
        drawPreview();
        previewArea = [preview, parts];
      }

      // ---- れべる3：よそう と「ぜんぶ できた」 ----
      const doneBtn = el("button", { class: "done-btn" }, "全部{~ぜんぶ} できた！");
      doneBtn.disabled = true;
      doneBtn.addEventListener("click", () => {
        if (busy) return;
        sound.tap();
        if (made.size === total) finish(); else ctx.answer("short");
      });
      const badge = el("div", { class: "badge" });
      let predictBox = null;
      if (cfg.predict) {
        predictBox = el("div", { class: "predict" }, `<div class="q">全部{~ぜんぶ}で 何通{なんとお}り？ 予想{~よそう} してね</div>`);
        const nums = el("div", { class: "nums" });
        for (const v of numberChoices(total, 3, 2, 9).sort((x, y) => x - y)) {
          const b = el("button", {}, String(v));
          b.addEventListener("click", () => {
            pred = v;
            sound.tap();
            speak(`予想{~よそう}は ${v}通{とお}り。作{つく}って 確{~たし}かめよう`);
            badge.innerHTML = `予想{~よそう}：<b>${v}</b>通{とお}り`;
            predictBox.replaceWith(badge);
            partEls.forEach((p) => (p.disabled = false));
          });
          nums.appendChild(b);
        }
        predictBox.appendChild(nums);
        partEls.forEach((p) => (p.disabled = true));
      }

      stage.append(...(predictBox ? [predictBox] : []), ...previewArea, hint, shelf, ...(cfg.predict ? [doneBtn] : []));

      /** ぜんぶ できた：ほめる ことばの あとに、なんとおりに なる りゆうを よむ（エンジンが onCorrect の まえに よむ） */
      const finish = () => {
        const groups = rows(all), each = groups[0].items.length;
        let say;
        if (cfg.order) say = `最初{~さいしょ}に 乗{~の}る 動物{~どうぶつ}ごとに ${each}通{とお}りずつ。全部{~ぜんぶ}で ${total}通{とお}り`;
        else {
          const M = MATERIALS[cfg.mat];
          say = `${M.rowName[0]}が ${groups.length}つ、${M.rowName[1]}が ${each}つで、全部{~ぜんぶ}で ${total}通{とお}り`;
        }
        if (cfg.predict && pred !== null) say += pred === total ? "。予想{~よそう} ぴったり！" : `。予想{~よそう}は ${pred}通{とお}り だったね`;
        q.correctSpeech = say;
        ctx.answer("all");
      };

      // ---- だんかいてきな ひんと ----
      // 1かいめ：「もう あるよ」「まだ あるよ」だけ（おなじ ものが ひかる）
      // 2かいめ：まだ つくれる ものが いちばん おおい ぶひんを ひからせる
      // 3かいめ から：まだ ない もの 1つを たなに うすく みせる
      onWrong = (n) => {
        clearHints();
        const left = missing(all, new Set(made.keys()));
        if (!left.length) {
          hint.innerHTML = "全部{~ぜんぶ} できて いるよ。";
          return;
        }
        if (n === 1) return;
        const g = groupWithMost(all, new Set(made.keys()));
        if (n === 2) {
          const btn = cfg.order ? partEls[g] : partEls.find((b) => b.dataset.r === "0" && Number(b.dataset.v) === g);
          if (btn) btn.classList.add("glow");
          hint.innerHTML = `${groupWord(g)} まだ 作{つく}れるよ`;
          later(() => speak(`${groupWord(g)} まだ 作{つく}れるよ`), 1600);
          return;
        }
        const it = left.find((x) => x[0] === g) || left[0];
        const html = itemHTML(it, "ghost");
        if (slots.length) {
          const s = shelf.children[made.size];
          s.outerHTML = html;
        } else shelf.insertAdjacentHTML("beforeend", html);
        hint.innerHTML = "薄{~うす}い ものは まだ ないよ";
        later(() => speak(`${sayItem(it)}は まだ ないよ`), 1600);
      };

      // ---- こたえあわせ：ひょうに ならべなおす ----
      onCorrect = () => {
        clearHints();
        doneBtn.disabled = true;
        const groups = rows(all);
        shelf.innerHTML = tableHTML(groups, groupHead, (it) => itemHTML(it, "full"), `全部{~ぜんぶ}で ${total}通{とお}り`);
        hint.innerHTML = q.correctSpeech || "";
      };
    },
  };
  return q;
}

runGame("combos", Object.fromEntries(Object.entries(LEVELS).map(([id, list]) => [id, {
  questionCount: list.length,
  makeQuestions: (count) => list.slice(0, count).map(question),
}])));
