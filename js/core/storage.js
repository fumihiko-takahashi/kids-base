// きろく（記録）の保存。localStorage が使えない環境でも動くようにメモリに保持する。
const KEY = "kids-base:v1";

const defaults = () => ({
  totalStars: 0,   // これまでに集めた星の合計（遊ぶたびに増える）
  plays: 0,        // 遊んだ回数
  games: {},       // { [gameId]: { levels: { [levelId]: { best, cleared, plays, lastPlayed } } } }
  settings: { speech: true, sound: true },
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
  return data;
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* 保存できなくても遊べる */ }
}

export function getLevel(gameId, levelId) {
  const g = load().games[gameId];
  return (g && g.levels && g.levels[levelId]) || { best: 0, cleared: false, plays: 0 };
}

export function isUnlocked(gameId, levels, index) {
  return index === 0 || getLevel(gameId, levels[index - 1].id).cleared;
}

/** ゲームごとの集計（クリアしたレベル数・ベストの星合計） */
export function gameSummary(gameId, levelCount) {
  const g = load().games[gameId];
  const levels = (g && g.levels) || {};
  let cleared = 0, best = 0;
  for (const l of Object.values(levels)) { if (l.cleared) cleared++; best += l.best || 0; }
  return { cleared, best, maxBest: levelCount * 3 };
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
export function setSetting(key, value) { load().settings[key] = value; save(); }

export function resetRecords() {
  const settings = load().settings;
  data = { ...defaults(), settings };
  save();
}
