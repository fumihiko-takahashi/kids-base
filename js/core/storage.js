// きろく（記録）の保存。localStorage が使えない環境でも動くようにメモリに保持する。
//
// ⚠️ 記録を引き継ぐためのルール
//   - KEY は変えない（変えると全員の記録が消えたように見える）。
//   - 保存の形を変えるときは KEY はそのままで、load() の中で古い形を新しい形に直す。
//   - totalStars（あつめた星）はゲーム・レベルとは別に足していくので、
//     ゲームやレベルを追加・削除しても減らない。
const KEY = "kids-base:v1";

const defaults = () => ({
  totalStars: 0,   // これまでに集めた星の合計（遊ぶたびに増える）
  plays: 0,        // 遊んだ回数
  ms: 0,           // 遊んだ時間の合計（ミリ秒）
  games: {},       // { [gameId]: { levels: { [levelId]: { best, cleared, plays, lastPlayed, q, ok, ms } } } }
                   //   q: こたえた もんだいの かず / ok: 1かいめで せいかい した かず / ms: あそんだ じかん
  settings: { speech: true, sound: true },
  // しーるちょう：ページの ならび（さいだい BOARD_MAX_PAGES）。cur は いま ひらいている ページの ばんごう
  //   list[k] = { bg: はいけい（sky・sea・forest・night）, items: はった しーる { i: しーるの ばんごう, x, y: 0〜1, r: かくど } }
  board: { cur: 0, list: [] },
});

let data = null;
let stale = false;

/** ほかの タブ・もどる ボタンで もどった とき（bfcache）・アプリに もどった ときは、ほぞんされた ものを よみなおす */
if (typeof window !== "undefined") {
  const markStale = () => { stale = true; };
  window.addEventListener("storage", (e) => { if (!e.key || e.key === KEY) markStale(); });
  window.addEventListener("pageshow", markStale);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") markStale(); });
}

/** よみこんだ もの を ただしい かたちに なおす（こわれた データでも うごく ように） */
function sanitize(parsed) {
  const p = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  const d = { ...defaults(), ...p };
  d.totalStars = Number(d.totalStars) || 0;
  d.plays = Number(d.plays) || 0;
  d.ms = Number(d.ms) || 0;
  d.settings = { ...defaults().settings, ...(p.settings && typeof p.settings === "object" ? p.settings : {}) };
  d.games = p.games && typeof p.games === "object" ? p.games : {};
  for (const g of Object.values(d.games)) if (g && (typeof g.levels !== "object" || g.levels === null)) g.levels = {};
  d.board = normalizeBoard(p.board);
  return d;
}

export const BOARD_BGS = ["sky", "sea", "forest", "night"];
export const BOARD_MAX_PAGES = 20;

/**
 * しーるちょうを いまの かたち（list・cur）に なおす。まえの かたち も ひきつぐ：
 *   - { bg, pages: { sky: { items }, ... } }（はいけいごとに 1ページ）→ そら・うみ・もり・よる の 4ページ
 *   - { bg, items }（ページが ひとつ）→ そのとき えらんでいた はいけいの ページへ
 */
function normalizeBoard(b) {
  b = b && typeof b === "object" ? b : {};
  const items = (x) => (x && Array.isArray(x.items) ? x.items : []);
  let list, cur;
  if (Array.isArray(b.list)) {
    list = b.list.filter((pg) => pg && typeof pg === "object")
      .map((pg) => ({ bg: BOARD_BGS.includes(pg.bg) ? pg.bg : "sky", items: items(pg) }));
    cur = Number(b.cur) || 0;
  } else {
    const pages = b.pages && typeof b.pages === "object" ? { ...b.pages } : {};
    const bg = BOARD_BGS.includes(b.bg) ? b.bg : "sky";
    if (Array.isArray(b.items) && !pages[bg]) pages[bg] = { items: b.items };
    list = BOARD_BGS.map((id) => ({ bg: id, items: items(pages[id]) }));
    cur = BOARD_BGS.indexOf(bg);
  }
  if (!list.length) list = BOARD_BGS.map((id) => ({ bg: id, items: [] })); // はじめは そら・うみ・もり・よる の 4ページ
  list = list.slice(0, BOARD_MAX_PAGES);
  return { cur: Math.min(Math.max(0, Math.floor(cur)), list.length - 1), list };
}

function readStored() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; /* プライベートモード等 */ }
}

export function load() {
  if (data && !stale) return data;
  const fresh = sanitize(readStored());
  if (data) { for (const k of Object.keys(data)) delete data[k]; Object.assign(data, fresh); } // おなじ オブジェクトの まま なかみを いれかえる
  else data = fresh;
  stale = false;
  return data;
}

function save() {
  if (!data) return;
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* 保存できなくても遊べる */ }
}

export function getLevel(gameId, levelId) {
  const g = load().games[gameId];
  return (g && g.levels && g.levels[levelId]) || { best: 0, cleared: false, plays: 0 };
}

/** せいかいりつ（%）。もんだいを まだ といて いなければ null */
export const accuracy = (rec) => (rec && rec.q ? Math.round((rec.ok / rec.q) * 100) : null);

/** じかんを ひらがなで（れい：「3ぷん 20びょう」「1じかん 5ふん」） */
export function formatTime(ms) {
  const sec = Math.round((ms || 0) / 1000);
  if (sec < 60) return `${sec}秒{びょう}`;
  const min = Math.floor(sec / 60);
  const fun = (m) => `${m}${[1, 3, 4, 6, 8, 10].includes(m % 10 === 0 ? 10 : m % 10) ? "分{ぷん}" : "分{=ふん}"}`;
  if (min < 60) return min < 10 && sec % 60 ? `${fun(min)} ${sec % 60}秒{びょう}` : fun(min);
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h}時間{じかん} ${fun(m)}` : `${h}時間{じかん}`;
}

/**
 * ゲームごとの集計（クリアしたレベル数・ベストの星合計）。
 * game は js/data/games.js の1件。いま一覧にあるレベルだけを数える
 * （削除したレベルの記録は保存されたまま残るが、ここでは数えない）。
 */
export function gameSummary(game) {
  let cleared = 0, best = 0, q = 0, ok = 0, ms = 0;
  for (const l of game.levels) {
    const rec = getLevel(game.id, l.id);
    if (rec.cleared) cleared++;
    best += rec.best || 0;
    q += rec.q || 0; ok += rec.ok || 0; ms += rec.ms || 0;
  }
  return { cleared, best, maxBest: game.levels.length * 3, levelCount: game.levels.length, q, ok, ms };
}

/** 1回遊んだ結果を記録して、達成したこと（はじめてクリア・さいこう記録など）を返す */
const levelRec = (d, gameId, levelId) => {
  const g = (d.games[gameId] ||= { levels: {} });
  return (g.levels[levelId] ||= { best: 0, cleared: false, plays: 0 });
};

/** あそんだ じかんを たす（とちゅうで やめた とき も） */
export function addPlayTime(gameId, levelId, ms) {
  if (!(ms > 0)) return;
  const d = load();
  const l = levelRec(d, gameId, levelId);
  l.ms = (l.ms || 0) + ms;
  d.ms = (d.ms || 0) + ms;
  save();
}

/**
 * 1かい あそんだ けっかを きろく する。
 * stat: { q: もんだいの かず, ok: 1かいめで せいかい した かず, ms: じかん }（ずかん など もんだいが ない ものは q: 0）
 */
export function recordResult(gameId, levelId, stars, stat = {}) {
  const d = load();
  const l = levelRec(d, gameId, levelId);
  l.q = (l.q || 0) + (stat.q || 0);
  l.ok = (l.ok || 0) + (stat.ok || 0);
  if (stat.ms > 0) { l.ms = (l.ms || 0) + stat.ms; d.ms = (d.ms || 0) + stat.ms; }
  const result = {
    firstClear: !l.cleared,
    newBest: l.plays > 0 && stars > l.best,
    starsBefore: d.totalStars,
  };
  l.best = Math.max(l.best || 0, stars);
  l.cleared = true;
  l.plays = (l.plays || 0) + 1;
  l.lastPlayed = Date.now();
  d.totalStars += stars;
  d.plays += 1;
  result.starsAfter = d.totalStars;
  save();
  return result;
}

export function getSettings() { return load().settings; }

/** しーるちょう（はった しーるの いち）。かえたら saveBoard() */
export function getBoard() { return load().board; }
/** b：がめんで うごかしている しーるちょう（よみなおした あとでも それを ほぞん する） */
export function saveBoard(b) { const d = load(); if (b) d.board = b; save(); }
export function setSetting(key, value) { load().settings[key] = value; save(); }

export function resetRecords() {
  const settings = load().settings;
  data = { ...defaults(), settings };
  save();
}
