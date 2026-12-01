import { runGame } from "../../js/core/game.js";
import { iconHTML } from "../../js/core/icon.js";
const ic = (name) => iconHTML(`svg:${name}`); // オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがう）
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el, later } from "../../js/core/util.js";
import { makePuzzle, step, startState, isGoal, wallList, firstMistake, makeBuggy, runProgram, oneEditFix } from "./puzzle.js";
import { robotSVG } from "../../js/data/robot-art.js";

const CMD = {
  F: { icon: ic("arrow-up"), label: "前{まえ}", say: "前{まえ}" },
  B: { icon: ic("arrow-down"), label: "後{うし}ろ", say: "後{うし}ろ" },
  R: { icon: "↻", label: "右{みぎ}を 向{む}く", say: "右{みぎ}" },
  L: { icon: "↺", label: "左{ひだり}を 向{む}く", say: "左{ひだり}" },
  P: { icon: ic("hand"), label: "拾{ひろ}う", say: "拾{~ひろ}う" },
};
const PALETTE_ORDER = ["L", "F", "B", "P", "R"];
const MAX_PROGRAM = 16;
const STEP_MS = 600;

const MOVE = ["F", "B", "R", "L"];
const LEVELS = {
  // まえ・うしろ だけ（たての 1れつで ごーるへ）。むきは いつも うえ
  "6": { size: 3, items: 0, len: [1, 2], cmds: ["F", "B"], startUp: true },
  "1": { size: 3, items: 0, len: [2, 3], cmds: MOVE, startUp: true },
  "2": { size: 4, items: 0, len: [4, 6], cmds: MOVE },
  // ばぐを なおそう：まちがいが 1つ ある めいれいが さいしょから ならんでいる
  "7": { size: 4, items: 0, len: [4, 6], cmds: MOVE, bug: true },
  "3": { size: 4, walls: [3, 5], items: 0, len: [5, 8], cmds: MOVE, wallsMatter: true },
  "4": { size: 4, walls: [0, 2], items: 1, len: [5, 9], cmds: [...MOVE, "P"] },
  "5": { size: 5, walls: [4, 6], items: 2, len: [7, 11], cmds: [...MOVE, "P"], wallsMatter: true },
};

const WHY = {
  wall: "壁{かべ}に ぶつかっちゃった。",
  short: "ゴールに 届{~とど}かなかったよ。",
  items: "まだ 拾{ひろ}って いない ものが あるよ。",
  nothing: "そこには 拾{ひろ}う ものが ないよ。",
  empty: "命令{めいれい}を 並{~なら}べてね。",
};

function question(cfg) {
  const p = makePuzzle(cfg);
  const hasItems = p.items.length > 0;
  const buggy = cfg.bug ? makeBuggy(p, cfg.cmds) : null;
  let onWrong = () => {};
  return {
    speech: buggy
      ? "命令{めいれい}に 間違{~まちが}いが 一{ひと}つ あるよ。まず 動{うご}かして みて、直{なお}してね"
      : hasItems ? "星{ほし}を 全部{ぜんぶ} 拾{~ひろ}って、旗{~はた}の ところまで ロボットを 動{うご}かそう" : "ロボットを 旗{~はた}の ところまで 動{うご}かそう",
    prompt: buggy
      ? `命令{めいれい}の 間違{~まちが}いを 直{なお}そう<span class="hint">▶ で 動{うご}かして みてね。カードを 押{~お}すと 選{~えら}べるよ</span>`
      : `${hasItems ? `${ic("star")}を 全部{ぜんぶ} 拾{ひろ}って ${ic("goal-flag")}へ` : `ロボットを ${ic("goal-flag")}へ 動{うご}かそう`}<span class="hint">命令{めいれい}を 並{~なら}べて ▶ を 押{~お}してね</span>`,
    choices: [],
    answer: "goal",
    wrongSpeech: (why) => WHY[why] || "",
    onWrong: (n) => onWrong(n),
    render(stage, ctx) {
      // ---- ばん ----
      const board = el("div", { class: "board" });
      board.style.setProperty("--n", p.size);
      for (let y = 0; y < p.size; y++) for (let x = 0; x < p.size; x++) board.appendChild(el("div", { class: "cell" }));
      const at = (e, x, y) => { e.style.left = `${(x / p.size) * 100}%`; e.style.top = `${(y / p.size) * 100}%`; };
      const goal = el("div", { class: "piece goal" }, ic("goal-flag")); at(goal, p.goal.x, p.goal.y); board.appendChild(goal);
      const itemEls = p.items.map((it) => { const e = el("div", { class: "piece item" }, ic("star")); at(e, it.x, it.y); board.appendChild(e); return e; });
      for (const w of wallList(p)) {
        const e = el("div", { class: "wall " + (w.d === 1 ? "v" : "h") });
        // みぎの かべ：せるの みぎはし / したの かべ：せるの したはし
        e.style.left = `${((w.x + (w.d === 1 ? 1 : 0)) / p.size) * 100}%`;
        e.style.top = `${((w.y + (w.d === 2 ? 1 : 0)) / p.size) * 100}%`;
        board.appendChild(e);
      }
      const robot = el("div", { class: "piece robot" }, `<span class="arrow"></span><span class="face"></span>`);
      board.appendChild(robot);
      let turns = p.start.dir; // まわした かず（くるっと まわる あにめの ため 0〜3 に まるめない）
      // むきに あわせて え（うしろすがた・しょうめん・よこがお）を かえる
      const place = (s) => {
        at(robot, s.x, s.y);
        robot.querySelector(".arrow").style.transform = `rotate(${turns * 90}deg)`;
        robot.querySelector(".face").innerHTML = robotSVG(turns);
      };
      // ひろった かず（⭐が ある れべるだけ）
      const counter = el("div", { class: "pick-counter" });
      const drawCounter = (n) => { counter.innerHTML = `拾{ひろ}った ${ic("star")} <b>${n}</b> / ${p.items.length}`; };
      if (hasItems) drawCounter(0);

      // ---- えふぇくと ----
      const cellCenter = (x, y) => ({ left: `${((x + 0.5) / p.size) * 100}%`, top: `${((y + 0.5) / p.size) * 100}%` });
      /** ふきだし（ろぼっとの うえに でて きえる） */
      const popup = (x, y, text, kind) => {
        const e = el("div", { class: `fx-pop ${kind}` }, text);
        Object.assign(e.style, { left: cellCenter(x, y).left, top: `${(y / p.size) * 100}%` });
        board.appendChild(e);
        setTimeout(() => e.remove(), 1300);
      };
      /** きらきら（ひろえた とき） */
      const sparkle = (x, y) => {
        const c = cellCenter(x, y);
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          const e = el("div", { class: "fx-spark" });
          Object.assign(e.style, c);
          e.style.setProperty("--dx", `${Math.cos(a) * 34}px`);
          e.style.setProperty("--dy", `${Math.sin(a) * 34}px`);
          e.style.background = k % 2 ? "#ffd43b" : "#ff9f43";
          board.appendChild(e);
          setTimeout(() => e.remove(), 700);
        }
      };
      /** ばつ（ひろえなかった とき） */
      const cross = (x, y) => {
        const e = el("div", { class: "piece fx-cross" }, "✕");
        at(e, x, y);
        board.appendChild(e);
        setTimeout(() => e.remove(), 1200);
      };

      const reset = () => {
        turns = p.start.dir;
        place(startState(p));
        itemEls.forEach((e) => e.classList.remove("got"));
        robot.classList.remove("bump", "happy");
        if (hasItems) drawCounter(0);
      };
      reset();

      // ---- ぷろぐらむ ----
      const program = buggy ? buggy.slice() : [];
      let sel = -1; // えらんだ かーど（おきかえ・けす ため）
      let mark = null; // ひんとの しるし { index, kind: "crash" | "suspect", better? }
      const progBox = el("div", { class: "program" });
      const drawProgram = (active = -1) => {
        const cls = (i) => [i === active && "active", i === sel && "sel", mark && mark.index === i && mark.kind].filter(Boolean).join(" ");
        const cards = program.map((c, i) => `<button class="card ${cls(i)}" data-i="${i}">${CMD[c].icon}</button>`).join("");
        // たりない ときは、さいごに「？」の ますを みせる
        const tail = mark && mark.index >= program.length ? `<span class="card ghost ${mark.kind}">${mark.better ? CMD[mark.better].icon : "？"}</span>` : "";
        progBox.innerHTML = program.length || tail ? cards + tail : `<span class="empty-prog">ここに 命令{めいれい}が 並{~なら}ぶよ</span>`;
      };
      progBox.addEventListener("click", (e) => {
        const b = e.target.closest("button.card");
        if (!b || running) return;
        const i = Number(b.dataset.i);
        sel = sel === i ? -1 : i;
        sound.tap(); drawProgram();
      });
      /** めいれいを かえたら ひんとの しるしは けす */
      // （お手本は みながら ならべなおせるように のこす）
      const edited = () => { mark = null; if (!showingModel) hintBox.hidden = true; endMark.hidden = true; drawProgram(); };
      drawProgram();

      const palette = el("div", { class: "palette" });
      // ぼたんの ならび：ひだりを むく は いちばん ひだり、みぎを むく は いちばん みぎ
      for (const c of PALETTE_ORDER.filter((x) => cfg.cmds.includes(x))) {
        const b = el("button", { class: "cmd" }, `<span class="ic">${CMD[c].icon}</span><span class="lb">${CMD[c].label}</span>`);
        b.addEventListener("click", () => {
          if (running) return;
          if (sel >= 0) { program[sel] = c; sel = -1; } // えらんだ かーどを おきかえる
          else if (program.length >= MAX_PROGRAM) return;
          else program.push(c);
          sound.tap(); speak(CMD[c].say); edited();
        });
        palette.appendChild(b);
      }
      const ctrl = el("div", { class: "ctrl" });
      const undo = el("button", { class: "ctl" }, "⌫ 消{け}す");
      const clear = el("button", { class: "ctl" }, "全部{ぜんぶ} 消{け}す");
      const run = el("button", { class: "ctl run" }, "▶ 実行{じっこう}");
      ctrl.append(undo, clear, run);
      // ⌫：えらんだ かーどが あれば それを、なければ さいごを けす
      undo.addEventListener("click", () => {
        if (running) return;
        if (sel >= 0) { program.splice(sel, 1); sel = -1; } else program.pop();
        sound.tap(); edited();
      });
      clear.addEventListener("click", () => { if (running) return; program.length = 0; sel = -1; sound.tap(); edited(); reset(); });

      // ---- だんかいてきな ひんと ----
      // 1かいめ：どこで とまったか / 2かいめ：さいしょに まちがえた めいれいを ひからせる
      // 3かいめ：そこで つかうと よい めいれいを みせる / 4かいめ：お手本
      const hintBox = el("div", { class: "robot-hint" });
      hintBox.hidden = true;
      const endMark = el("div", { class: "piece end-mark" }, "ここ");
      endMark.hidden = true;
      board.appendChild(endMark);
      let lastRun = null; // { program, crashAt, end }
      let showingModel = false; // お手本を みせて いる
      const say = (html, text) => {
        hintBox.innerHTML = html;
        hintBox.hidden = false;
        setTimeout(() => hintBox.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
        if (text) later(() => speak(text), 1700);
      };
      const icon = (c) => `<span class="card small">${CMD[c].icon}</span>`;
      onWrong = (n) => {
        if (!lastRun) return;
        if (n === 1) {
          at(endMark, lastRun.end.x, lastRun.end.y);
          endMark.hidden = false;
          if (lastRun.crashAt >= 0) mark = { index: lastRun.crashAt, kind: "crash" };
          drawProgram();
          say(lastRun.crashAt >= 0 ? "赤{あか}い カードの ところで うまく いかなかったよ" : `ロボットは「ここ」で 止{と}まったよ。${ic("goal-flag")}まで 行{い}けるかな？`,
            lastRun.crashAt >= 0 ? "赤{あか}い カードの ところで うまく いかなかったよ" : "ロボットが 止{と}まった ところを 見{み}てね");
          return;
        }
        const m = firstMistake(p, lastRun.program, cfg.cmds);
        if (n === 2) {
          mark = { index: m.index, kind: "suspect" };
          drawProgram();
          say(m.index < lastRun.program.length ? "光{ひか}って いる カードを 見{み}なおしてみよう" : "命令{めいれい}が 足{た}りないみたい。最後{さいご}に 何{=なに}を 足{た}す？",
            m.index < lastRun.program.length ? "光{ひか}って いる カードを 見直{みなお}して みよう" : "命令{めいれい}が 足{た}りないみたい");
          return;
        }
        // 3かいめ：1かしょ なおせば うまく いく なら、その ばしょと なおしかたを おしえる
        const fix = n === 3 ? oneEditFix(p, lastRun.program, cfg.cmds, m.index) : null;
        if (fix && fix.kind === "delete") {
          mark = { index: fix.index, kind: "suspect" };
          drawProgram();
          say(`${fix.index + 1}番目{ばんめ}の カードを 選{~えら}んで ⌫ で 消{け}して みよう`, `${fix.index + 1}番目{ばんめ}の カードを 消{け}して みよう`);
          return;
        }
        if (fix) { m.index = fix.index; m.better = fix.cmd; }
        if (n === 3 && m.better) {
          mark = { index: m.index, kind: "suspect", better: m.better };
          drawProgram();
          say(`${m.index + 1}番目{ばんめ}は ${icon(m.better)} かな？`, `${m.index + 1}番目{ばんめ}は ${CMD[m.better].say} かな`);
          return;
        }
        showingModel = true;
        say(`お手本{てほん}：${p.solution.map(icon).join("")}`, "お手本{てほん}を 見{み}てね");
      };
      if (hasItems) stage.append(counter);
      // ヒントは めいれいの すぐ したに（ちいさい がめんでも みえる ように）
      stage.append(board, progBox, hintBox, palette, ctrl);

      // ---- じっこう ----
      let running = false, timers = [];
      const setRunning = (v) => { running = v; [undo, clear, run, ...palette.children].forEach((b) => (b.disabled = v)); };
      run.addEventListener("click", () => {
        if (running) return;
        if (!program.length) { speak(WHY.empty); return; }
        sound.tap();
        sel = -1; mark = null; endMark.hidden = true; drawProgram();
        reset();
        setRunning(true);
        let s = startState(p);
        let i = 0;
        const finish = (why, crashAt = -1) => {
          lastRun = { program: program.slice(), crashAt, end: { x: s.x, y: s.y } };
          drawProgram();
          setRunning(false);
          if (!why) { robot.classList.add("happy"); ctx.answer("goal"); return; }
          ctx.answer(why);
          // すこし まって ろぼっとを すたーとに もどす（ぷろぐらむは のこす）
          timers.push(setTimeout(() => { if (!running) reset(); }, 1600));
        };
        const tick = () => {
          if (i >= program.length) { finish(isGoal(p, s) ? null : s.got !== (1 << p.items.length) - 1 && s.x === p.goal.x && s.y === p.goal.y ? "items" : "short"); return; }
          const c = program[i];
          drawProgram(i);
          const r = step(p, s, c);
          if (c !== "P") speak(CMD[c].say);
          if (!r.ok) {
            robot.classList.remove("bump"); void robot.offsetWidth; robot.classList.add("bump");
            if (r.reason === "nothing") {
              // ひろう ものが なかった：✕ と ふきだしを みせてから おわる
              cross(s.x, s.y);
              popup(s.x, s.y, `${ic("hand")} 何{=なに}も ないよ`, "bad");
              sound.miss();
              speak("何{=なに}も ないよ");
              timers.push(setTimeout(() => finish(r.reason, i), 1000));
            } else {
              sound.wrong();
              finish(r.reason, i);
            }
            return;
          }
          if (c === "R") turns++;
          if (c === "L") turns--;
          if (c === "P") {
            // ひろえた：⭐が はじけて、かずが ふえる
            itemEls[p.items.findIndex((it) => it.x === r.state.x && it.y === r.state.y)].classList.add("got");
            sparkle(r.state.x, r.state.y);
            popup(r.state.x, r.state.y, `ゲット！ ${ic("star")}`, "good");
            sound.pickup();
            speak("拾{~ひろ}った！");
            const n = p.items.filter((_, k) => r.state.got & (1 << k)).length;
            drawCounter(n);
            counter.classList.remove("bump"); void counter.offsetWidth; counter.classList.add("bump");
          }
          s = r.state;
          place(s);
          i++;
          timers.push(setTimeout(tick, c === "P" ? STEP_MS + 300 : STEP_MS));
        };
        timers.push(setTimeout(tick, 300));
      });
      return () => timers.forEach(clearTimeout);
    },
  };
}

const make = (cfg) => (n) => Array.from({ length: n }, () => question(cfg));

runGame("robot", Object.fromEntries(Object.entries(LEVELS).map(([id, cfg]) => [id, { questionCount: 5, makeQuestions: make(cfg) }])));
