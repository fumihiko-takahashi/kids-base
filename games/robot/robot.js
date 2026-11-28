import { runGame } from "../../js/core/game.js";
import { speak } from "../../js/core/speech.js";
import { sound } from "../../js/core/sound.js";
import { el } from "../../js/core/util.js";
import { makePuzzle, step, startState, isGoal, wallList } from "./puzzle.js";
import { robotSVG } from "../../js/data/robot-art.js";

const CMD = {
  F: { icon: "⬆", label: "前{まえ}", say: "まえ" },
  B: { icon: "⬇", label: "後{うし}ろ", say: "うしろ" },
  R: { icon: "↻", label: "右{みぎ}を 向{む}く", say: "みぎ" },
  L: { icon: "↺", label: "左{ひだり}を 向{む}く", say: "ひだり" },
  P: { icon: "✋", label: "拾{ひろ}う", say: "ひろう" },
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
  "3": { size: 4, walls: [3, 5], items: 0, len: [5, 8], cmds: MOVE, wallsMatter: true },
  "4": { size: 4, walls: [0, 2], items: 1, len: [5, 9], cmds: [...MOVE, "P"] },
  "5": { size: 5, walls: [4, 6], items: 2, len: [7, 11], cmds: [...MOVE, "P"], wallsMatter: true },
};

const WHY = {
  wall: "壁{かべ}に ぶつかっちゃった。",
  short: "ゴールに とどかなかったよ。",
  items: "まだ 拾{ひろ}って いない ものが あるよ。",
  nothing: "そこには 拾{ひろ}う ものが ないよ。",
  empty: "命令{めいれい}を ならべてね。",
};

function question(cfg) {
  const p = makePuzzle(cfg);
  const hasItems = p.items.length > 0;
  let showHint = () => {};
  return {
    speech: hasItems ? "ほしを ぜんぶ ひろって、はたの ところまで ろぼっとを うごかそう" : "ろぼっとを はたの ところまで うごかそう",
    prompt: `${hasItems ? "⭐を 全部{ぜんぶ} 拾{ひろ}って 🏁へ" : "ロボットを 🏁へ 動{うご}かそう"}<span class="hint">命令{めいれい}を ならべて ▶ を おしてね</span>`,
    choices: [],
    answer: "goal",
    wrongSpeech: (why) => WHY[why] || "",
    hint: () => showHint(),
    render(stage, ctx) {
      // ---- ばん ----
      const board = el("div", { class: "board" });
      board.style.setProperty("--n", p.size);
      for (let y = 0; y < p.size; y++) for (let x = 0; x < p.size; x++) board.appendChild(el("div", { class: "cell" }));
      const at = (e, x, y) => { e.style.left = `${(x / p.size) * 100}%`; e.style.top = `${(y / p.size) * 100}%`; };
      const goal = el("div", { class: "piece goal" }, "🏁"); at(goal, p.goal.x, p.goal.y); board.appendChild(goal);
      const itemEls = p.items.map((it) => { const e = el("div", { class: "piece item" }, "⭐"); at(e, it.x, it.y); board.appendChild(e); return e; });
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
      const drawCounter = (n) => { counter.innerHTML = `拾{ひろ}った ⭐ <b>${n}</b> / ${p.items.length}`; };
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
      const program = [];
      const progBox = el("div", { class: "program" });
      const drawProgram = (active = -1) => {
        progBox.innerHTML = program.length
          ? program.map((c, i) => `<span class="card${i === active ? " active" : ""}">${CMD[c].icon}</span>`).join("")
          : `<span class="empty-prog">ここに 命令{めいれい}が ならぶよ</span>`;
      };
      drawProgram();

      const palette = el("div", { class: "palette" });
      // ぼたんの ならび：ひだりを むく は いちばん ひだり、みぎを むく は いちばん みぎ
      for (const c of PALETTE_ORDER.filter((x) => cfg.cmds.includes(x))) {
        const b = el("button", { class: "cmd" }, `<span class="ic">${CMD[c].icon}</span><span class="lb">${CMD[c].label}</span>`);
        b.addEventListener("click", () => {
          if (running || program.length >= MAX_PROGRAM) return;
          program.push(c); sound.tap(); speak(CMD[c].say); drawProgram();
        });
        palette.appendChild(b);
      }
      const ctrl = el("div", { class: "ctrl" });
      const undo = el("button", { class: "ctl" }, "⌫ 消{け}す");
      const clear = el("button", { class: "ctl" }, "全部{ぜんぶ} 消{け}す");
      const run = el("button", { class: "ctl run" }, "▶ 実行{じっこう}");
      ctrl.append(undo, clear, run);
      undo.addEventListener("click", () => { if (running) return; program.pop(); sound.tap(); drawProgram(); });
      clear.addEventListener("click", () => { if (running) return; program.length = 0; sound.tap(); drawProgram(); reset(); });

      const hintBox = el("div", { class: "robot-hint" });
      hintBox.hidden = true;
      showHint = () => {
        hintBox.innerHTML = `お手本{てほん}：${p.solution.map((c) => `<span class="card small">${CMD[c].icon}</span>`).join("")}`;
        hintBox.hidden = false;
        setTimeout(() => hintBox.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
      };
      if (hasItems) stage.append(counter);
      stage.append(board, progBox, palette, ctrl, hintBox);

      // ---- じっこう ----
      let running = false, timers = [];
      const setRunning = (v) => { running = v; [undo, clear, run, ...palette.children].forEach((b) => (b.disabled = v)); };
      run.addEventListener("click", () => {
        if (running) return;
        if (!program.length) { speak(WHY.empty); return; }
        sound.tap();
        reset();
        setRunning(true);
        let s = startState(p);
        let i = 0;
        const finish = (why) => {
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
              popup(s.x, s.y, "✋ 何{なに}も ないよ", "bad");
              sound.miss();
              speak("なにも ないよ");
              timers.push(setTimeout(() => finish(r.reason), 1000));
            } else {
              sound.wrong();
              finish(r.reason);
            }
            return;
          }
          if (c === "R") turns++;
          if (c === "L") turns--;
          if (c === "P") {
            // ひろえた：⭐が はじけて、かずが ふえる
            itemEls[p.items.findIndex((it) => it.x === r.state.x && it.y === r.state.y)].classList.add("got");
            sparkle(r.state.x, r.state.y);
            popup(r.state.x, r.state.y, "ゲット！ ⭐", "good");
            sound.pickup();
            speak("ひろった！");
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
