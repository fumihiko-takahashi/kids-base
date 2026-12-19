// 組み合わせ（場合の数）の けいさん（がめんとは べつ。node で てすと できる）
// もの（item）は かずの ならび。キーは "0,2" の ような もじれつ。

export const keyOf = (item) => item.join(",");

/** 2つの ぶひんの くみあわせ（a しゅるい × b しゅるい） */
export const pairs = (a, b) => Array.from({ length: a * b }, (_, i) => [Math.floor(i / b), i % b]);

/** k ひきの ならびかた（ぜんぶ） */
export function orders(k) {
  if (k <= 1) return [[0]];
  const out = [];
  for (const rest of orders(k - 1)) for (let i = 0; i <= rest.length; i++) out.push([...rest.slice(0, i), k - 1, ...rest.slice(i)]);
  return out.sort((x, y) => keyOf(x).localeCompare(keyOf(y)));
}

/** まだ つくって いない もの（all の じゅん） */
export const missing = (all, made) => all.filter((it) => !made.has(keyOf(it)));

/**
 * ひんと：まだ つくれる ものが いちばん おおい「さいしょの ぶひん」（こーん・しゃつ・さいしょに のる どうぶつ）。
 * ぜんぶ できて いれば -1
 */
export function groupWithMost(all, made) {
  const left = new Map();
  for (const it of missing(all, made)) left.set(it[0], (left.get(it[0]) || 0) + 1);
  let best = -1, n = 0;
  for (const [g, c] of left) if (c > n) { best = g; n = c; }
  return best;
}

/** こたえあわせ：さいしょの ぶひんごとの ぎょうに わける（ひょうに ならべなおす） */
export function rows(all) {
  const m = new Map();
  for (const it of all) { if (!m.has(it[0])) m.set(it[0], []); m.get(it[0]).push(it); }
  return [...m.entries()].sort((a, b) => a[0] - b[0]).map(([g, items]) => ({ g, items }));
}
