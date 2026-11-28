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
  games: {},       // { [gameId]: { levels: { [levelId]: { best, cleared, plays, lastPlayed } } } }
  settings: { speech: true, sound: true },
  board: { bg: "sky", items: [] }, // しーるちょう：はった しーる { i: しーるの ばんごう, x, y: 0〜1, s: おおきさ, r: かくど }
});

let data = null;

export function load() {
  if (data) return data;
  let parsed = null;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) parsed = JSON.parse(raw);
  } catch { /* プライベートモード等 */ }
  data = { ...defaults(), ...(parsed || {}) };
  data.settings = { ...defaults().settings, ...(data.settings || {}) };
  data.games = data.games || {};
  data.board = { ...defaults().board, ...(data.board || {}) };
  return data;
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* 保存できなくても遊べる */ }
}

export function getLevel(gameId, levelId) {
  const g = load().games[gameId];
  return (g && g.levels && g.levels[levelId]) || { best: 0, cleared: false, plays: 0 };
}

/**
 * ゲームごとの集計（クリアしたレベル数・ベストの星合計）。
 * game は js/data/games.js の1件。いま一覧にあるレベルだけを数える
 * （削除したレベルの記録は保存されたまま残るが、ここでは数えない）。
 */
export function gameSummary(game) {
  let cleared = 0, best = 0;
  for (const l of game.levels) {
    const rec = getLevel(game.id, l.id);
    if (rec.cleared) cleared++;
    best += rec.best || 0;
  }
  return { cleared, best, maxBest: game.levels.length * 3, levelCount: game.levels.length };
}

/** 1回遊んだ結果を記録して、達成したこと（はじめてクリア・さいこう記録など）を返す */
export function recordResult(gameId, levelId, stars) {
  const d = load();
  const g = (d.games[gameId] ||= { levels: {} });
  const l = (g.levels[levelId] ||= { best: 0, cleared: false, plays: 0 });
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
export function saveBoard() { save(); }
export function setSetting(key, value) { load().settings[key] = value; save(); }

export function resetRecords() {
  const settings = load().settings;
  data = { ...defaults(), settings };
  save();
}
