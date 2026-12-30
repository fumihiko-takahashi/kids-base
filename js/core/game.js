// 全ゲーム共通の流れ： れべるえらび → もんだい ×N → けっか（ほし・きろく）
import { getLevel, recordResult, addPlayTime, formatTime, load } from "./storage.js";
import { speak, stopSpeaking, speechDone, speechSettled } from "./speech.js";
import { sound } from "./sound.js";
import { el, starsHTML, confetti, pick, cancelLater } from "./util.js";
import { newStickers } from "./stickers.js";
import { iconHTML } from "./icon.js";
/** オリジナルの アイコン（絵文字は 端末ごとに 絵が ちがうので つかわない） */
const ic = (name) => iconHTML(`svg:${name}`);
import { getGame } from "../data/games.js";
import "./text.js"; // がめんの もじを せっていの ひょうきに する
import "./pwa.js"; // アプリとして いれられるように

const PRAISE = ["正解{せいかい}！", "すごい！", "やったね！", "よくできました！", "ピンポーン！"];
// まちがいに「おしい！」は いわない（ちかく なくても いって しまう ので）
const RETRY = ["ちがうよ。 もう一度{いちど}", "もう一度{いちど} 見{み}てみよう"];

/**
 * runGame(gameId, logic)
 *   gameId: js/data/games.js の id。レベルの名前・説明・並び順はそちらで決める。
 *   logic:  レベル id ごとの中身
 *     { [levelId]: { questionCount, makeQuestions(count) -> Question[] }   // くいず
 *                | { explore(parts, done), exploreDone? }                  // じゆうに さわる もーど（exploreDone：おわりの ことば）
 *     }
 * Question = {
 *   speech,            // 読み上げ（speak() に渡す形）
 *   prompt,            // もんだい文の HTML
 *   choices: [{ value, label }], answer,
 *   render?(stage, ctx), // 絵などを stage に描く。ctx.ready() で選択肢を出す（deferChoices のとき）
 *   deferChoices?
 *   reveal?() -> Promise // あると「1回だけ こたえる」もーど。こたえたあと これで こたえあわせを みせる
 *   revealText?: { during, ok, ng, wait? } // reveal もーどの ことば（なければ「かぞえて みよう」「N個だったね」）
 *   // render の ctx.answer(value) で、ぼたん いがい（ちずの たっぷ など）からも こたえられる
 *   choiceClass?: "list"  // なまえ など ながい もじの せんたくしを たてに ならべる
 *   correctNote?         // せいかいの あとに みせる せつめい（HTML）。「つぎへ」ぼたんで すすむ
 *   correctSpeech?, wrongSpeech?(value), hint?()  // せいかい/まちがい の よみあげ を たす、2かい まちがえたときの ひんと
 *   readChoices?: [よみ]  // せんたくしの もじ・えの なまえを じゅんに ひからせて よみあげる（choices と おなじ じゅん）。あとから q.readChoices に いれて ctx.readAll() でも よい
 *   onCorrect?()  // せいかいした すぐ あとに よばれる（こたえの りゆうを え で みせる）
 *   holdMs?       // せいかいの あと つぎへ すすむ までの さいていの じかん（うごきを さいごまで みせる とき）
 *   quiet?, quietText?, quietDelay? // みじかい れんしゅうを たくさん：せいかいは「〇」と おとだけで すぐ つぎへ（ほめる こえ・かみふぶき なし）
 *   onWrong?(n)   // まちがえる たびに よばれる（n＝その もんだいで なんかいめ）。あれば hint の かわりに つかう（だんかいてきな ひんと）
 * }
 */
// あそんだ じかんの はかりかた：
// - さわったり（タップ・キー）、がめんが かわったり（つぎの もんだい・けっか など）したら「あそんでいる」とみなす
// - さいごに うごきが あってから IDLE_MS たっても なにも なければ、そこから先は かぞえない（あけっぱなし たいさく）
// - がめんが かくれている あいだも かぞえない
const IDLE_MS = 10 * 60 * 1000;

/** あそんで いる じかんを はかる */
function makeClock(screen) {
  const now = () => performance.now();
  let total = 0;
  let since = document.visibilityState === "visible" ? now() : null; // いま かぞえはじめた とき（かくれている ときは null）
  let last = now(); // さいごに うごきが あった とき
  /** t までの ぶんを たす（ただし さいごの うごきから IDLE_MS まで） */
  const close = (t) => { if (since !== null) total += Math.max(0, Math.min(t, last + IDLE_MS) - since); };
  const active = () => {
    const t = now();
    if (since !== null && t - last > IDLE_MS) { close(t); since = t; } // ながく とまっていた ぶんは とばす
    last = t;
  };
  const onVis = () => {
    const t = now();
    if (document.visibilityState === "visible") { since = t; last = t; }
    else { close(t); since = null; }
  };
  const events = ["pointerdown", "keydown", "wheel"];
  for (const e of events) window.addEventListener(e, active, { capture: true, passive: true });
  document.addEventListener("visibilitychange", onVis);
  // がめんの なかみが かわったら（つぎの もんだい など）うごきと みなす。こまかい あにめーしょんは むし
  const mo = new MutationObserver((list) => { if (list.some((m) => m.target === screen || m.target.parentElement === screen)) active(); });
  if (screen) mo.observe(screen, { childList: true, subtree: true });
  return {
    /** ここまでの じかんを かえして 0 に もどす（はかるのは つづける）。とちゅうで きろくに のこす ため */
    take() {
      const t = now();
      close(t);
      if (since !== null) since = t;
      const ms = Math.round(total);
      total = 0;
      return ms;
    },
    /** はかるのを やめて、はかった じかん（ms）を かえす */
    stop() {
      for (const e of events) window.removeEventListener(e, active, { capture: true });
      document.removeEventListener("visibilitychange", onVis);
      mo.disconnect();
      close(now());
      since = null;
      return Math.round(total);
    },
  };
}

/** よみあげが おわり、かつ min ミリびょう たつまで まつ */
const afterSpeech = (min) => Promise.all([new Promise((r) => setTimeout(r, min)), speechDone()]).then(() => new Promise((r) => setTimeout(r, 300)));

export function runGame(gameId, logic) {
  const meta = getGame(gameId);
  const cfg = {
    id: meta.id,
    levels: meta.levels
      .filter((l) => {
        if (logic[l.id]) return true;
        console.warn(`${gameId}: レベル "${l.id}" の中身がないので表示しません`);
        return false;
      })
      .map((l) => ({ ...l, ...logic[l.id] })),
  };
  for (const id of Object.keys(logic)) {
    if (!meta.levels.some((l) => l.id === id)) console.warn(`${gameId}: レベル "${id}" が games.js にありません`);
  }
  const app = document.getElementById("app");
  const back = document.getElementById("back");
  const starCount = document.getElementById("star-count");
  let mode = "levels";
  let cleanup = null;
  let session = 0; // 画面を切りかえるたびに増える（とちゅうの たいまーを むしするため）
  let clock = null, clockLevel = null; // いま あそんで いる れべるの じかん
  let savedMs = 0; // この れべるで とちゅうに きろく した ぶん（けっか がめんの「じかん」に たす）

  /** とちゅうで やめた ときも、あそんだ じかんは のこす */
  const flushClock = () => {
    if (!clock) return 0;
    const ms = clock.stop();
    clock = null;
    return ms;
  };
  // とちゅうの じかんを こまめに きろくへ（あぷりが うらで けされても きえないように）。
  // かくれた とき・ぺーじを はなれる とき・1ぷん ごと。はかるのは つづける（もどる ぼたんで もどって きた とき＝bfcache も そのまま つづく）
  const saveSoFar = () => { if (!clock || !clockLevel) return; const ms = clock.take(); if (ms) { addPlayTime(cfg.id, clockLevel, ms); savedMs += ms; } };
  window.addEventListener("pagehide", saveSoFar);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveSoFar(); });
  setInterval(saveSoFar, 60 * 1000);

  const updateStarCount = () => { if (starCount) starCount.textContent = load().totalStars; };
  updateStarCount();

  back.addEventListener("click", (e) => {
    if (mode !== "levels") { e.preventDefault(); showLevels(); }
  });

  function clear() {
    session++;
    // あそんで いる とちゅうで ほかの がめんへ → じかんだけ きろく
    if (clock) { const ms = flushClock(); if (clockLevel) addPlayTime(cfg.id, clockLevel, ms); }
    if (cleanup) { cleanup(); cleanup = null; }
    cancelLater(); // こたえあわせ・ヒントの タイマーも とめる
    stopSpeaking();
    app.innerHTML = "";
    window.scrollTo(0, 0);
  }

  // ---------- れべるえらび ----------
  function showLevels() {
    clear();
    mode = "levels";
    app.appendChild(el("h2", { class: "screen-title" }, "どれで 遊{あそ}ぶ？"));
    const list = el("div", { class: "level-list" });
    cfg.levels.forEach((lv, i) => {
      const rec = getLevel(cfg.id, lv.id);
      const card = el("button", { class: "level-card" }, `
        <span class="num">${i + 1}</span>
        <span class="body">
          <span class="lname">${lv.name}</span>
          <span class="ldesc">${lv.desc}</span>
          ${starsHTML(rec.best)}
        </span>
        <span class="medal">${rec.best === 3 ? ic("medal") : rec.cleared ? ic("ok-circle") : ""}</span>`);
      card.addEventListener("click", () => {
        sound.tap();
        play(i);
      });
      list.appendChild(card);
    });
    app.appendChild(list);
  }

  // ---------- あそぶ ----------
  function play(levelIndex) {
    clear();
    mode = "play";
    const lv = cfg.levels[levelIndex];
    const wrap = el("div", { class: "play" });
    const dots = el("div", { class: "dots" });
    const prompt = el("div", { class: "prompt" });
    const speakBtn = el("button", { class: "speak-btn", "aria-label": "もういちど きく" }, ic("speaker"));
    const promptText = el("div", { class: "prompt-text" });
    prompt.append(speakBtn, promptText);
    const stage = el("div", { class: "stage" });
    const choices = el("div", { class: "choices" });
    const feedback = el("div", { class: "feedback", "aria-live": "polite" });
    const noteBox = el("div", { class: "note-box" });
    noteBox.hidden = true;
    // こたえの ボタンと ひとこと（feedback）は、がめんの したに いつも みえる ように まとめる（ちいさい スマホで スクロール しなくても おせる）
    const dock = el("div", { class: "dock" });
    dock.append(feedback, choices);
    wrap.append(dots, prompt, stage, dock, noteBox);
    app.appendChild(wrap);
    clock = makeClock(wrap);
    clockLevel = lv.id;
    savedMs = 0;

    if (lv.explore) {
      dots.remove(); choices.remove();
      let finished = false;
      const levelSession = session; // この レベルを はじめた ときの しるし（もどって ほかの レベルに いったら むし する）
      lv.explore({ stage, promptText, speakBtn, feedback }, () => {
        if (finished || levelSession !== session) return;
        finished = true;
        // さわって みる レベルの ★は はじめて おわった ときだけ（なんども さわって ★を ふやせない ように）
        const again = getLevel(cfg.id, lv.id).cleared;
        setTimeout(() => { if (levelSession === session) showResult(levelIndex, again ? 0 : 3, { total: 0, mistakes: 0, explore: true, again, ms: flushClock() }); }, 900);
      });
      return;
    }

    const questions = lv.makeQuestions(lv.questionCount);
    let index = 0, mistakes = 0, firstTry = 0; // firstTry：1かいめで せいかい した もんだいの かず

    function showQuestion() {
      if (cleanup) { cleanup(); cleanup = null; }
      const q = questions[index];
      let wrongHere = 0, locked = false;
      dots.innerHTML = questions.map((_, i) => `<i class="${i < index ? "done" : i === index ? "now" : ""}"></i>`).join("");
      promptText.innerHTML = q.prompt;
      feedback.textContent = ""; feedback.className = "feedback";
      noteBox.hidden = true; noteBox.innerHTML = "";
      stage.innerHTML = "";
      choices.innerHTML = "";
      choices.className = "choices" + (q.choiceClass ? " " + q.choiceClass : "") + (q.deferChoices ? " hidden" : "");
      // readChoices：もじの せんたくしを ひとつずつ ひからせて よみあげる（もじが よめなくても えらべる ように）
      // readGen：よみあげの ばんごう。まちがえた・ひんとを よんだ・🔊で よみなおした ときに すすめて、ふるい よみあげを とめる
      //   （とめないと、つぎの せんたくしの よみあげが ひんとや もんだいぶんを とちゅうで きって しまう）
      let readGen = 0, reading = Promise.resolve();
      const stopReading = () => { readGen++; for (const b of buttons) b.classList.remove("reading"); };
      const readAll = () => {
        if (!q.readChoices) return reading;
        const gen = ++readGen, mine = session;
        reading = (async () => {
          await speechSettled();
          for (let i = 0; i < buttons.length; i++) {
            if (mine !== session || locked || gen !== readGen) return;
            buttons[i].classList.add("reading");
            await Promise.all([speak(q.readChoices[i]), new Promise((r) => setTimeout(r, 700))]);
            buttons[i].classList.remove("reading");
          }
        })();
        return reading;
      };
      speakBtn.onclick = () => { stopReading(); speak(q.speech); readAll(); if (q.replay) q.replay(); }; // replay：おとの もんだいの おとを もう いちど

      const buttons = q.choices.map((c) => {
        const b = el("button", { class: "choice" }, c.label);
        b.addEventListener("click", async () => {
          if (locked || b.disabled) return;
          if (q.reveal) {
            // 1回だけ こたえて、そのあと こたえあわせ（例：きゅーぶを 1こずつ とって かぞえる）
            locked = true;
            const ok = String(c.value) === String(q.answer);
            if (!ok) mistakes++; else firstTry++;
            b.classList.add("picked");
            sound.tap();
            const rt = q.revealText || {}; // こたえあわせの ことば（なければ かぞえる もんだい よう）
            feedback.textContent = rt.during || "数{かぞ}えて みよう！"; feedback.className = "feedback";
            const mine = session;
            await q.reveal();
            if (mine !== session) return; // とちゅうで もどった
            const right = buttons.find((x, i) => String(q.choices[i].value) === String(q.answer));
            b.classList.remove("picked");
            if (rt.ok) {
              right.classList.add("correct");
              if (ok) { sound.correct(); confetti(18); feedback.className = "feedback good"; }
              else { b.classList.add("wrong"); sound.wrong(); feedback.className = "feedback bad"; }
              feedback.textContent = ok ? rt.ok : rt.ng;
              speak(ok ? rt.ok : rt.ng);
              afterSpeech(rt.wait || 2600).then(() => { if (mine !== session) return; index++; index < questions.length ? showQuestion() : finish(); });
              return;
            }
            right.classList.add("correct");
            if (ok) {
              sound.correct(); confetti(18);
              feedback.textContent = `正解{せいかい}！ ${q.answer}個{こ}`; feedback.className = "feedback good";
              speak(`正解{せいかい}！ ${q.answer}個{こ} だったね`);
            } else {
              b.classList.add("wrong");
              sound.wrong();
              feedback.textContent = `${q.answer}個{こ} だったね`; feedback.className = "feedback bad";
              speak(`${q.answer}個{こ} だったね`);
            }
            afterSpeech(2400).then(() => { if (mine !== session) return; index++; index < questions.length ? showQuestion() : finish(); });
            return;
          }
          judge(c.value, b);
        });
        choices.appendChild(b);
        return b;
      });

      /** こたえを はんてい する。b は おされた ぼたん（ちずを たっぷ した ときなどは なし） */
      function judge(value, b) {
        if (locked) return false;
        const rightBtn = buttons.find((x, i) => String(q.choices[i].value) === String(q.answer));
        if (String(value) === String(q.answer)) {
          locked = true;
          choices.classList.add("answered"); // かくして いた 名前（.pcap.later）を 見せる
          if (wrongHere === 0) firstTry++;
          if (b) b.classList.add("correct");
          else if (rightBtn) rightBtn.classList.add("correct");
          buttons.forEach((x) => x.classList.remove("hint"));
          const mine = session;
          const advance = () => { if (mine !== session) return; index++; index < questions.length ? showQuestion() : finish(); };
          if (q.quiet) {
            // みじかい れんしゅう（しんごう など）：〇と おとだけで すぐ つぎへ
            sound.correct();
            feedback.textContent = q.quietText || "〇"; feedback.className = "feedback good";
            if (q.onCorrect) q.onCorrect();
            setTimeout(advance, q.quietDelay || 800);
            return true;
          }
          sound.correct();
          confetti(18);
          const word = pick(PRAISE);
          feedback.textContent = word; feedback.className = "feedback good";
          speak(q.correctSpeech ? `${word} ${q.correctSpeech}` : word);
          if (q.onCorrect) q.onCorrect(); // せいかいの りゆうを みせる（えを うごかす など）
          if (q.correctNote) {
            // せつめいを みせて、「つぎへ」で すすむ（よみあげを さいごまで きけるように）
            noteBox.innerHTML = q.correctNote;
            const next = el("button", { class: "btn" }, "次{つぎ}へ ▶");
            next.addEventListener("click", () => { sound.tap(); advance(); });
            noteBox.appendChild(next);
            noteBox.hidden = false;
            setTimeout(() => noteBox.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
          } else {
            // よみあげが おわるまで まってから つぎへ（さいていでも すこし まつ）
            afterSpeech(q.holdMs || (q.onCorrect ? 2200 : 1400)).then(advance); // holdMs：こたえあわせの うごきを みせる じかん
          }
          return true;
        }
        mistakes++; wrongHere++;
        stopReading(); // まちがえの ことば・ひんとを せんたくしの よみあげで きらない
        if (b) { b.classList.add("wrong"); b.disabled = true; }
        sound.wrong();
        const word = q.quiet ? "" : pick(RETRY); // みじかい れんしゅうでは「もう一度」は いわない
        const why = q.wrongSpeech ? q.wrongSpeech(value) : "";
        feedback.textContent = q.quiet ? why || "✕" : word; feedback.className = "feedback bad";
        speak(q.wrongSpeech ? `${why} ${word}` : word);
        if (q.onWrong) q.onWrong(wrongHere); // だんかいてきな ひんと（なんかいめの まちがいか を わたす）
        else if (wrongHere >= 2) {
          if (rightBtn) rightBtn.classList.add("hint");
          if (q.hint) q.hint();
        }
        return false;
      }

      if (!q.choices.length) choices.className = "choices hidden-empty";
      if (q.render) {
        // stopReading：せんたくしの よみあげを とめる（ほかの ことを よむ まえ）。readAll：せんたくしを よみあげる（あとから だす とき）。afterReading：せんたくしを よみおわったら resolve
        // tell：おしらせを 読み上げて、画面にも 出す（読み上げを 切って いても わかる）。まちがいには かぞえない。clear：「ちがうよ」などを けす（正しく すすんだ とき）
        const clearFeedback = () => { if (!locked) { feedback.textContent = ""; feedback.className = "feedback"; } };
        const tell = (t) => { if (locked) return; feedback.textContent = t; feedback.className = "feedback info"; speak(t); };
        const ctx = { tell, clearFeedback, ready: () => choices.classList.remove("hidden"), answer: (v) => judge(v, null), stopReading, readAll, afterReading: () => reading };
        cleanup = q.render(stage, ctx) || null;
      }
      if (q.speech) speak(q.speech); // （みじかい れんしゅうでは まいかい よまない ことも ある）
      readAll();
    }

    function finish() {
      const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      showResult(levelIndex, stars, { total: questions.length, mistakes, firstTry, ms: flushClock() });
    }

    showQuestion();
  }

  // ---------- けっか ----------
  function showResult(levelIndex, stars, info) {
    clear();
    mode = "result";
    const lv = cfg.levels[levelIndex];
    const rec = recordResult(cfg.id, lv.id, stars, { q: info.total, ok: info.firstTry || 0, ms: info.ms });
    updateStarCount();
    const stickers = newStickers(rec.starsBefore, rec.starsAfter);
    const next = cfg.levels[levelIndex + 1];

    const msg = info.explore ? (cfg.levels[levelIndex].exploreDone || "全部{ぜんぶ} さわれたね！") + (info.again ? "<br><small>★は 初{~はじ}めての ときだけ もらえるよ</small>" : "")
      : info.mistakes === 0 ? "全問{ぜんもん} 正解{せいかい}！"
      : stars === 2 ? "よく できました！" : "最後{さいご}まで できたね！";

    const box = el("div", { class: "result" });
    box.innerHTML = `
      <h2>やったね！</h2>
      <div class="big-stars">${[0, 1, 2].map((i) => `<span class="${i < stars ? "on" : ""}" style="animation-delay:${0.3 + i * 0.35}s">★</span>`).join("")}</div>
      <p class="msg">${msg}</p>
      <p class="stat-line">${info.total ? `正解率{せいかいりつ} <b>${Math.round((info.firstTry / info.total) * 100)}%</b>（${info.total}問{もん} 中{ちゅう} ${info.firstTry}問{もん}）・` : ""}時間{じかん} <b>${formatTime((info.ms || 0) + savedMs)}</b></p>`;

    const news = el("div", { class: "news" });
    const items = [];
    if (rec.newBest) items.push(`${ic("party")} 最高{さいこう} 記録{きろく}！`);
    const allCleared = cfg.levels.every((l) => getLevel(cfg.id, l.id).cleared);
    if (rec.firstClear && allCleared) items.push(`${ic("trophy")} 全部{ぜんぶ}の 問題{もんだい}を クリア！`);
    else if (rec.firstClear) items.push(`${ic("ok-circle")} 初{~はじ}めて クリア！`);
    for (const s of stickers) items.push(`<span class="sticker sticker-art">${iconHTML(s)}</span>シールを もらったよ！`);
    items.forEach((t, i) => { const d = el("div", {}, t); d.style.animationDelay = 1.3 + i * 0.3 + "s"; news.appendChild(d); });
    box.appendChild(news);

    const actions = el("div", { class: "actions" });
    if (stickers.length) actions.appendChild(el("a", { class: "btn sticker-go", href: "../../board.html" }, `${ic("sticker-book")} シールを 貼{~は}りに 行{い}く`));
    if (next) actions.appendChild(el("button", { class: "btn" + (stickers.length ? " sub" : ""), onclick: () => { sound.tap(); play(levelIndex + 1); } }, "次{つぎ}の レベル ▶"));
    actions.appendChild(el("button", { class: "btn" + (next ? " sub" : ""), onclick: () => { sound.tap(); play(levelIndex); } }, "もう一度{いちど}"));
    actions.appendChild(el("button", { class: "btn sub", onclick: () => { sound.tap(); showLevels(); } }, "戻{もど}る"));
    box.appendChild(actions);
    app.appendChild(box);

    sound.fanfare();
    confetti(60);
    // おしらせ（シール・はじめて クリア など）も よみあげる（もじが よめなくても わかる ように）
    const newsSay = [rec.newBest && "最高{さいこう} 記録{きろく}！", rec.firstClear && allCleared && "全部{ぜんぶ}の 問題{もんだい}を クリア！", rec.firstClear && !allCleared && "初{~はじ}めて クリア！", stickers.length && "シールを もらったよ！"].filter(Boolean).join(" ");
    speak(`やったね！ 星{ほし}が ${stars}個{こ}。 ${msg.replace(/<br>.*$/, "")} ${newsSay}`);
  }

  // ?level=ID で そのレベルから はじめる（おうちの方への おすすめの リンク）
  const want = new URLSearchParams(location.search).get("level");
  const startAt = want ? cfg.levels.findIndex((l) => l.id === want) : -1;
  if (startAt >= 0) { history.replaceState(null, "", location.pathname); play(startAt); }
  else showLevels();
}
