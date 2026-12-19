import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, later } from "../../js/core/util.js";
import { makePuzzle, move, solve, legalMoves, startState, atGoal, dirTo, wallList, cellAt } from "./puzzle.js";
import { MARKS, markSVG, keySVG, doorSVG, rockSVG, arrowSVG } from "../../js/data/maze-art.js";

const ic = (name) => iconHTML(`svg:${name}`);
const art = (s) => `<span class="art">${s}</span>`;

// れべるごとの もんだい（はじめの もんだいほど やさしい）
// len：ゴールまでの いちばん みじかい みちの ます の かず
const LEVELS = {
  // かべだけ
  "1": [{ rule: "plain", size: 4, len: [6, 9] }, { rule: "plain", size: 4, len: [6, 9] }, { rule: "plain", size: 5, len: [8, 12] }, { rule: "plain", size: 5, len: [10, 14] }, { rule: "plain", size: 5, len: [10, 14] }],
  // 1 → 2 → 3 …（かずを むしすると ちかみちが ある）
  "2": [{ rule: "num", size: 4, len: [5, 6] }, { rule: "num", size: 4, len: [5, 7] }, { rule: "num", size: 4, len: [6, 8] }, { rule: "num", size: 5, len: [7, 10] }, { rule: "num", size: 5, len: [8, 10] }],
  // あか まる → あお さんかく → …（さいごの 2もんは きいろ ほし も）
  "3": [{ rule: "color", size: 4, cycle: 2, len: [5, 8] }, { rule: "color", size: 4, cycle: 2, len: [6, 9] }, { rule: "color", size: 5, cycle: 2, len: [7, 10] }, { rule: "color", size: 4, cycle: 3, len: [5, 8] }, { rule: "color", size: 5, cycle: 3, len: [6, 10] }],
  // やじるしの ますでは やじるしの ほうへ
  "4": [{ rule: "arrow", size: 4, rocks: [1, 2], arrows: [2, 4], len: [6, 9] }, { rule: "arrow", size: 4, rocks: [1, 2], arrows: [3, 5], len: [6, 9] }, { rule: "arrow", size: 5, rocks: [2, 3], arrows: [4, 6], len: [8, 12] }, { rule: "arrow", size: 5, rocks: [2, 4], arrows: [5, 8], len: [8, 12] }, { rule: "arrow", size: 5, rocks: [2, 4], arrows: [6, 9], len: [9, 13] }],
  // かぎと ドア（さいごの 2もんは 2くみ）
  "5": [{ rule: "key", size: 4, doors: 1, len: [8, 12] }, { rule: "key", size: 4, doors: 1, len: [8, 13] }, { rule: "key", size: 5, doors: 1, len: [10, 16] }, { rule: "key", size: 5, doors: 2, len: [12, 18] }, { rule: "key", size: 5, doors: 2, len: [12, 18] }],
};

const HOWTO = "隣{~となり}の マスを 押{~お}すか、指{ゆび}で なぞって 進{~すす}もう";
const cycleSay = (k) => MARKS.slice(0, k).map((m) => m.say).join("、");

function texts(p) {
  switch (p.rule) {
    case "num": return {
      speech: `1、2、3の 順番{じゅんばん}に 進{~すす}んで、旗{~はた}まで 行{い}こう`,
      prompt: `1 → 2 → 3 の 順番{じゅんばん}に 進{~すす}もう`,
      rule: `数{=かず}が 1つずつ 増{~ふ}える ように 進{~すす}むよ。1の 次{~つぎ}は 2、2の 次{~つぎ}は 3`,
    };
    case "color": return {
      speech: `${cycleSay(p.cycle)}の 順番{じゅんばん}に 進{~すす}んで、旗{~はた}まで 行{い}こう`,
      prompt: `色{いろ}の 順番{じゅんばん}に 進{~すす}もう`,
      rule: `${cycleSay(p.cycle)}、また ${MARKS[0].say}。この 順番{じゅんばん}で 進{~すす}むよ`,
    };
    case "arrow": return {
      speech: "矢印{~やじるし}の マスに 乗{~の}ったら、矢印{~やじるし}の 方{ほう}にしか 進{~すす}めないよ。旗{~はた}まで 行{い}こう",
      prompt: "矢印{~やじるし}の 方{ほう}にしか 進{~すす}めないよ",
      rule: "矢印{~やじるし}の マスに 乗{~の}ったら、矢印{~やじるし}の 方{ほう}にしか 進{~すす}めないよ",
    };
    case "key": return {
      speech: "鍵{~かぎ}を 取{~と}ると、同{おな}じ 色{いろ}の ドアが あくよ。旗{~はた}まで 行{い}こう",
      prompt: `鍵{~かぎ}を 取{~と}って ドアを あけよう`,
      rule: "ドアは、同{おな}じ 色{いろ}の 鍵{~かぎ}を 持{も}って いると 通{とお}れるよ",
    };
    default: return {
      speech: "ひよこを 旗{~はた}の ところまで 連{~つ}れて 行{い}こう",
      prompt: `ひよこを ${ic("goal-flag")}まで 連{~つ}れて 行{い}こう`,
      rule: "壁{かべ}の ない ところを 通{とお}って 旗{~はた}まで 行{い}こう",
    };
  }
}

function wrongWords(p, s, why) {
  if (why === "num") return s.n === p.last ? `${p.last}まで 来{き}たね。次{~つぎ}は 旗{~はた}だよ` : `次{~つぎ}は ${s.n + 1} だよ`;
  if (why === "color") return `次{~つぎ}は ${MARKS[(s.n + 1) % p.cycle].say} だよ`;
  if (why === "arrow") return "矢印{~やじるし}の 方{ほう}にしか 進{~すす}めないよ";
  if (why === "door") return "同{おな}じ 色{いろ}の 鍵{~かぎ}が ないと あかないよ";
  return "";
}

function question(cfg) {
  const p = makePuzzle(cfg);
  const t = texts(p);
  let onWrong = () => {};
  let lastWhy = { s: startState(p) };
  return {
    speech: `${t.speech}。${HOWTO}`,
    prompt: `${t.prompt}<span class="hint">${HOWTO}</span>`,
    choices: [],
    answer: "goal",
    holdMs: 1800,
    wrongSpeech: (why) => wrongWords(p, lastWhy.s, why),
    onWrong: (n) => onWrong(n),
    render(stage, ctx) {
      const n = p.size;
      // ---- きまりの おしらせ ----
      const rulebar = el("div", { class: "rulebar" });
      // ---- ばん ----
      const board = el("div", { class: "board" });
      board.style.setProperty("--n", n);
      if (p.rule !== "plain") board.classList.add("marked");
      const cellEls = [];
      for (let y = 0; y < n; y++) {
        cellEls.push([]);
        for (let x = 0; x < n; x++) {
          const c = cellAt(p, x, y);
          const e = el("div", { class: "cell" });
          if (x === p.goal.x && y === p.goal.y) e.classList.add("goal-cell");
          else if (c && c.rock) { e.classList.add("rock"); e.innerHTML = art(rockSVG); }
          else if (c && c.num !== undefined) e.innerHTML = `<span class="num">${c.num}</span>`;
          else if (c && c.color !== undefined) { e.style.background = MARKS[c.color].bg; e.innerHTML = art(markSVG(c.color)); }
          else if (c && c.arrow !== undefined) { e.classList.add("arrow"); e.innerHTML = art(arrowSVG(c.arrow)); }
          else if (c && c.key !== undefined) e.innerHTML = art(keySVG(c.key));
          else if (c && c.door !== undefined) e.innerHTML = art(doorSVG(c.door, false));
          board.appendChild(e);
          cellEls[y].push(e);
        }
      }
      for (const w of wallList(p)) {
        const e = el("div", { class: "wall " + (w.d === 1 ? "v" : "h") });
        e.style.left = `${((w.x + (w.d === 1 ? 1 : 0)) / n) * 100}%`;
        e.style.top = `${((w.y + (w.d === 2 ? 1 : 0)) / n) * 100}%`;
        board.appendChild(e);
      }
      // そとがわの かべ（ばんの ふち）は border で かく
      const NS = "http://www.w3.org/2000/svg";
      const trail = document.createElementNS(NS, "svg");
      trail.setAttribute("class", "trail");
      trail.setAttribute("viewBox", `0 0 ${n} ${n}`);
      const line = document.createElementNS(NS, "polyline");
      Object.entries({ fill: "none", stroke: "#ff922b", "stroke-width": 0.14, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.75 }).forEach(([k, v]) => line.setAttribute(k, v));
      trail.appendChild(line);
      board.appendChild(trail);
      const at = (e, x, y) => { e.style.left = `${(x / n) * 100}%`; e.style.top = `${(y / n) * 100}%`; };
      const goal = el("div", { class: "piece goal" }, art(iconHTML("svg:goal-flag")));
      at(goal, p.goal.x, p.goal.y);
      const hero = el("div", { class: "piece hero" }, art(iconHTML("svg:chick")));
      board.append(goal, hero);

      const hint = el("div", { class: "maze-hint" });
      const ctrl = el("div", { class: "ctrl" });
      const back = el("button", { class: "ctl" }, "↩ 1つ 戻{~もど}る");
      const restart = el("button", { class: "ctl" }, "最初{~さいしょ}から");
      ctrl.append(back, restart);
      stage.append(rulebar, board, hint, ctrl);

      // ---- じょうたい ----
      let hist = [startState(p)];
      let done = false;
      const cur = () => hist[hist.length - 1];

      const clearGlow = () => {
        board.querySelectorAll(".glow").forEach((e) => e.classList.remove("glow"));
        back.classList.remove("glow");
      };
      const drawRule = () => {
        const s = cur();
        if (p.rule === "num") {
          rulebar.innerHTML = Array.from({ length: p.last }, (_, i) => i + 1)
            .map((v) => `<span class="chip ${v <= s.n ? "done" : ""} ${v === s.n + 1 ? "next" : ""}">${v}</span>`).join("")
            + `<span class="chip ${s.n === p.last ? "next" : ""}">${ic("goal-flag")}</span>`;
        } else if (p.rule === "color") {
          // いまの いろ → つぎの いろ（くりかえしが わかる ように 2しゅう みせる）
          const seq = Array.from({ length: p.cycle * 2 }, (_, i) => (s.n + i) % p.cycle);
          rulebar.innerHTML = `<span class="to">今{いま}</span>`
            + seq.map((c, i) => `<span class="chip ${i === 1 ? "next" : ""}">${markSVG(c)}</span>`).join(`<span class="to">→</span>`);
        } else if (p.rule === "arrow") {
          rulebar.innerHTML = `<span class="chip">${arrowSVG(1)}</span><span>の マスでは 矢印{~やじるし}の 方{ほう}へ</span>`;
        } else if (p.rule === "key") {
          const nk = Math.max(...p.cells.flat().filter((c) => c && c.key !== undefined).map((c) => c.key)) + 1;
          rulebar.innerHTML = `<span>持{も}って いる 鍵{~かぎ}：</span>`
            + Array.from({ length: nk }, (_, k) => `<span class="chip ${s.keys & (1 << k) ? "" : "none"}">${keySVG(k)}</span>`).join("");
        } else {
          rulebar.hidden = true;
        }
      };
      const draw = () => {
        const s = cur();
        at(hero, s.x, s.y);
        board.querySelectorAll(".visited").forEach((e) => e.classList.remove("visited"));
        hist.forEach((h) => cellEls[h.y][h.x].classList.add("visited"));
        line.setAttribute("points", hist.map((h) => `${h.x + 0.5},${h.y + 0.5}`).join(" "));
        // かぎを もっていれば おなじ いろの ドアは あいた え に する
        if (p.rule === "key") {
          for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
            const c = cellAt(p, x, y);
            if (c && c.door !== undefined) cellEls[y][x].innerHTML = art(doorSVG(c.door, !!(s.keys & (1 << c.door))));
            if (c && c.key !== undefined) cellEls[y][x].style.opacity = s.keys & (1 << c.key) ? "0.35" : "";
          }
        }
        back.disabled = hist.length <= 1 || done;
        restart.disabled = hist.length <= 1 || done;
        drawRule();
      };
      draw();

      const bump = () => { hero.classList.remove("bump"); void hero.offsetWidth; hero.classList.add("bump"); };
      const say = (text) => { hint.innerHTML = text; };
      /** すすめなく なったら（とけない じょうたい）もどる ように いう */
      const checkStuck = () => {
        if (done || solve(p, cur())) return;
        later(() => {
          if (done || solve(p, cur())) return;
          say("ここからは 旗{~はた}まで 行{い}けないよ。↩ で 戻{~もど}って みよう");
          speak("ここからは 旗{~はた}まで 行{い}けないよ。戻{~もど}って みよう");
          back.classList.add("glow");
        }, 700);
      };

      let lastBad = null; // おなじ まちがいを つづけて おしても 1かいと かぞえる
      const tryCell = (tx, ty) => {
        if (done) return "stop";
        const s = cur();
        if (tx === s.x && ty === s.y) return "same";
        const d = dirTo(s.x, s.y, tx, ty);
        if (d < 0) { say("隣{~となり}の マスを 押{~お}してね"); return "far"; }
        const r = move(p, s, d);
        // ひとつ まえの ますへ：きまりで すすめる なら ふつうに すすむ（かぎを とって ひきかえす など）。
        // すすめない とき（かずが へる など）は「1つ もどる」と おなじ（なぞって けす）
        const prev = hist[hist.length - 2];
        if (!r.ok && prev && prev.x === tx && prev.y === ty) { goBack(); return "moved"; }
        if (r.ok) {
          hist.push(r.state);
          lastBad = null;
          clearGlow(); say("");
          sound.tap();
          const c = cellAt(p, tx, ty);
          if (p.rule === "num" && c && c.num) speak(String(c.num));
          if (p.rule === "key" && c && c.key !== undefined && !(s.keys & (1 << c.key))) { sound.pickup(); speak("鍵{~かぎ}を 取{~と}ったよ。ドアが あいたよ"); }
          draw();
          if (atGoal(p, r.state)) {
            done = true;
            draw();
            hero.classList.add("happy");
            ctx.answer("goal");
            return "stop";
          }
          checkStuck();
          return "moved";
        }
        bump();
        if (["edge", "wall", "rock"].includes(r.reason)) { sound.miss(); return "stop"; }
        // きまりの まちがい：ますを あかく して、まちがいと して かぞえる
        const ce = cellEls[ty][tx];
        ce.classList.remove("bad"); void ce.offsetWidth; ce.classList.add("bad");
        const key = `${s.x},${s.y},${s.n},${s.keys}>${tx},${ty}`;
        if (lastBad === key) { sound.wrong(); speak(wrongWords(p, s, r.reason)); return "stop"; }
        lastBad = key;
        lastWhy = { s };
        ctx.answer(r.reason);
        return "stop";
      };
      function goBack() {
        if (hist.length <= 1 || done) return;
        hist.pop();
        lastBad = null;
        clearGlow(); say("");
        sound.tap();
        draw();
      }
      back.addEventListener("click", goBack);
      restart.addEventListener("click", () => {
        if (done) return;
        hist = [startState(p)]; lastBad = null; clearGlow(); say(""); sound.tap(); draw();
      });

      // ---- ゆびで おす・なぞる ----
      const cellFrom = (e) => {
        const r = board.getBoundingClientRect();
        const x = Math.floor(((e.clientX - r.left) / r.width) * n), y = Math.floor(((e.clientY - r.top) / r.height) * n);
        return x >= 0 && y >= 0 && x < n && y < n ? { x, y } : null;
      };
      let drag = null; // { last: "x,y", stopped }
      board.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        try { board.setPointerCapture(e.pointerId); } catch {}
        const c = cellFrom(e);
        drag = { last: c ? `${c.x},${c.y}` : "", stopped: false };
        if (c) { const r = tryCell(c.x, c.y); if (r === "stop") drag.stopped = true; }
      });
      board.addEventListener("pointermove", (e) => {
        if (!drag || drag.stopped) return;
        const c = cellFrom(e);
        if (!c || `${c.x},${c.y}` === drag.last) return;
        drag.last = `${c.x},${c.y}`;
        // ななめに とんだ とき（ゆびが はやい）は むしする。ぶつかったら その なぞりは おわり
        const r = tryCell(c.x, c.y);
        if (r === "stop") drag.stopped = true;
      });
      const endDrag = () => { drag = null; };
      board.addEventListener("pointerup", endDrag);
      board.addEventListener("pointercancel", endDrag);

      // ---- だんかいてきな ひんと ----
      // 1かいめ：きまりを もういちど（おしらせを ひからせる）
      // 2かいめ：いま すすめる ますを ひからせる / 3かいめ から：ゴールへの つぎの 1ますを ひからせる
      onWrong = (k) => {
        clearGlow();
        const s = cur();
        if (k === 1) {
          rulebar.classList.remove("flash"); void rulebar.offsetWidth; rulebar.classList.add("flash");
          say(t.rule);
          later(() => speak(t.rule), 1800);
          return;
        }
        const route = solve(p, s);
        if (!route) {
          back.classList.add("glow");
          say("↩ で 戻{~もど}って みよう");
          later(() => speak("戻{~もど}って みよう"), 1800);
          return;
        }
        const cells = k === 2 ? legalMoves(p, s) : [route[0]];
        cells.forEach((c) => cellEls[c.y][c.x].classList.add("glow"));
        say(k === 2 ? "光{ひか}って いる マスに 進{~すす}めるよ" : "光{ひか}って いる マスに 進{~すす}もう");
        later(() => speak(k === 2 ? "光{ひか}って いる マスに 進{~すす}めるよ" : "光{ひか}って いる マスに 進{~すす}もう"), 1800);
      };
    },
  };
}

runGame("maze", Object.fromEntries(Object.entries(LEVELS).map(([id, list]) => [id, {
  questionCount: list.length,
  makeQuestions: (count) => list.slice(0, count).map(question),
}])));
