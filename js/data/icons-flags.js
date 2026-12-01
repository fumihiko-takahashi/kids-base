// せかいちず の こっき（国旗{こっき}）の アイコン。かどの まるい 3:2 の しかくに、ひらたい いろで かく。
// clipPath（id）は つかわず、はみだす かたちは ここの clip() で かどの まるい しかくに きりとってから path にする。
const svg = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// はたの わく（x=2..62, y=12..52）
const X0 = 2, Y0 = 12, X1 = 62, Y1 = 52, W = 60, H = 40, CX = 32, CY = 32, RAD = 2.5;
const n2 = (v) => String(+v.toFixed(2));
const deg = Math.PI / 180;

// かどの まるい しかく（とけいまわり）
const roundedRect = (x0, y0, x1, y1, r) => {
  const pts = [];
  const corners = [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]];
  for (const [cx, cy, a0] of corners) {
    for (let i = 0; i <= 4; i++) {
      const a = (a0 + i * 22.5) * deg;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
  }
  return pts;
};
const FLAG = roundedRect(X0, Y0, X1, Y1, RAD);
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// Sutherland–Hodgman：subject を とつ（凸）の clipPoly（とけいまわり）で きる
const clip = (subject, clipPoly) => {
  let out = subject;
  for (let i = 0; i < clipPoly.length && out.length; i++) {
    const a = clipPoly[i], b = clipPoly[(i + 1) % clipPoly.length];
    const side = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    const cut = (p, q) => {
      const sp = side(p), sq = side(q), t = sp / (sp - sq);
      return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    };
    const input = out;
    out = [];
    for (let j = 0; j < input.length; j++) {
      const p = input[j], q = input[(j + 1) % input.length];
      const pin = side(p) >= 0, qin = side(q) >= 0;
      if (pin) out.push(p);
      if (pin !== qin) out.push(cut(p, q));
    }
  }
  return out;
};

// たかっけい を はたの なかに きりとって path に する（inner が あれば さきに そこで きる）
const poly = (pts, fill, inner) => {
  let p = inner ? clip(pts, inner) : pts;
  p = clip(p, FLAG);
  if (p.length < 3) return "";
  return `<path d="M${p.map(([x, y]) => `${n2(x)} ${n2(y)}`).join(" L")}Z" fill="${fill}"/>`;
};
const rect = (x0, y0, x1, y1, fill, inner) => poly(box(x0, y0, x1, y1), fill, inner);
const hStripes = (colors, weights = colors.map(() => 1)) => {
  const total = weights.reduce((s, w) => s + w, 0);
  let y = Y0;
  return colors.map((c, i) => {
    const y2 = y + (H * weights[i]) / total;
    const s = rect(X0, y, X1, y2 + (i < colors.length - 1 ? 0.3 : 0), c);
    y = y2;
    return s;
  }).join("");
};
const vStripes = (colors, weights = colors.map(() => 1)) => {
  const total = weights.reduce((s, w) => s + w, 0);
  let x = X0;
  return colors.map((c, i) => {
    const x2 = x + (W * weights[i]) / total;
    const s = rect(x, Y0, x2 + (i < colors.length - 1 ? 0.3 : 0), Y1, c);
    x = x2;
    return s;
  }).join("");
};
// せんぶん a→b を はば（ひだり hA・みぎ hB）で ふとくした しかく。ながく のばしておく
const band = (a, b, hA, hB, ext = 0) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len, nx = uy, ny = -ux;
  const A = [a[0] - ux * ext, a[1] - uy * ext], B = [b[0] + ux * ext, b[1] + uy * ext];
  return [
    [A[0] + nx * hA, A[1] + ny * hA], [B[0] + nx * hA, B[1] + ny * hA],
    [B[0] + nx * hB, B[1] + ny * hB], [A[0] + nx * hB, A[1] + ny * hB],
  ];
};
// ほし（n こ の とがり）。rot=-90 で うえむき
const starPts = (cx, cy, R, r, n = 5, rot = -90) => {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (rot + (i * 180) / n) * deg, rr = i % 2 ? r : R;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return pts;
};
const star = (cx, cy, R, fill, { n = 5, ratio = 0.4, rot = -90 } = {}) => poly(starPts(cx, cy, R, R * ratio, n, rot), fill);
const frame = `<rect x="2.4" y="12.4" width="59.2" height="39.2" rx="2.3" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".8"/>`;
const flag = (body) => svg(body + frame);

// ユニオンジャック（x0..x1, y0..y1 の なかに）
const UJ_BLUE = "#012169", UJ_RED = "#c8102e";
const unionJack = (x0, y0, x1, y1, u) => {
  const inner = box(x0, y0, x1, y1);
  const c = [(x0 + x1) / 2, (y0 + y1) / 2];
  let s = rect(x0, y0, x1, y1, UJ_BLUE);
  s += poly(band([x0, y0], [x1, y1], 3 * u, -3 * u, 5), "#fff", inner);
  s += poly(band([x0, y1], [x1, y0], 3 * u, -3 * u, 5), "#fff", inner);
  // あかい ななめは かざぐるまの ように ずらす
  for (const k of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) {
    s += poly(band(c, k, 0, -2 * u, 5), UJ_RED, inner);
  }
  s += rect(c[0] - 5 * u, y0, c[0] + 5 * u, y1, "#fff", inner) + rect(x0, c[1] - 5 * u, x1, c[1] + 5 * u, "#fff", inner);
  s += rect(c[0] - 3 * u, y0, c[0] + 3 * u, y1, UJ_RED, inner) + rect(x0, c[1] - 3 * u, x1, c[1] + 3 * u, UJ_RED, inner);
  return s;
};

// かんこく の け（卦）：1 は つながった ぼう、0 は まんなかが きれた ぼう
const trigram = (cx, cy, rotDeg, bars) => {
  const t = 1.67, gap = 0.85, half = 5, cut = 0.85;
  let s = "";
  bars.forEach((solid, i) => {
    const y = -((t * 3 + gap * 2) / 2) + i * (t + gap);
    s += solid
      ? `<rect x="${-half}" y="${n2(y)}" width="${half * 2}" height="${t}" fill="#111"/>`
      : `<rect x="${-half}" y="${n2(y)}" width="${half - cut}" height="${t}" fill="#111"/><rect x="${cut}" y="${n2(y)}" width="${half - cut}" height="${t}" fill="#111"/>`;
  });
  return `<g transform="translate(${n2(cx)} ${n2(cy)}) rotate(${n2(rotDeg)})">${s}</g>`;
};
const korTrigrams = () => {
  const a = Math.atan2(2, 3), d = 18.3;
  const ux = Math.cos(a), uy = Math.sin(a), rot1 = a / deg - 90, rot2 = 90 - a / deg;
  return trigram(CX - ux * d, CY - uy * d, rot1, [1, 1, 1]) // けん（ひだりうえ）
    + trigram(CX + ux * d, CY - uy * d, rot2, [0, 1, 0]) // かん（みぎうえ）
    + trigram(CX + ux * d, CY + uy * d, rot1, [0, 0, 0]) // こん（みぎした）
    + trigram(CX - ux * d, CY + uy * d, rot2, [1, 0, 1]); // り（ひだりした）
};

// みなみアフリカ の Y の かたち（ちゅうしんせんから はば h）
const ZAF_M = 25;
const yShape = (h) => {
  const tl = [X0, Y0], bl = [X0, Y1], m = [X0 + ZAF_M, CY];
  const line = (a, b, off) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), nx = dy / len, ny = -dx / len;
    return { p: [a[0] + nx * off, a[1] + ny * off], d: [dx, dy] };
  };
  const meet = (L1, L2) => {
    const [x1, y1] = L1.p, [dx1, dy1] = L1.d, [x2, y2] = L2.p, [dx2, dy2] = L2.d;
    const t = ((x2 - x1) * dy2 - (y2 - y1) * dx2) / (dx1 * dy2 - dy1 * dx2);
    return [x1 + dx1 * t, y1 + dy1 * t];
  };
  const along = (L, t) => [L.p[0] + L.d[0] * t, L.p[1] + L.d[1] * t];
  const uOut = line(tl, m, h), uIn = line(tl, m, -h); // うえの うで：みぎうえ がわ / ひだりした がわ
  const lOut = line(bl, m, -h), lIn = line(bl, m, h); // したの うで：みぎした がわ / ひだりうえ がわ
  const top = { p: [0, CY - h], d: [1, 0] }, bot = { p: [0, CY + h], d: [1, 0] };
  return {
    band: [along(uOut, -1), meet(uOut, top), [X1 + 5, CY - h], [X1 + 5, CY + h], meet(lOut, bot), along(lOut, -1), along(lIn, -1), meet(lIn, uIn), along(uIn, -1)],
    tri: [along(uIn, -1), meet(lIn, uIn), along(lIn, -1)], // うでの うちがわの さんかく
  };
};

// カナダ の かえで（みぎ はんぶん を かいて はんてん）
const mapleHalf = [
  [0, -11], [1.7, -7.7], [3.5, -8.7], [2.7, -3], [6.4, -6.3], [7.4, -4.4], [10.8, -5.4], [9.6, -1.6],
  [10.9, -1], [5.4, 3.4], [6.3, 5.6], [0.7, 4.5], [0.7, 10],
];
const maple = (cx, cy, k, fill) => {
  const right = mapleHalf.map(([x, y]) => [cx + x * k, cy + y * k]);
  const left = mapleHalf.slice().reverse().map(([x, y]) => [cx - x * k, cy + y * k]);
  return poly([...right, ...left], fill);
};

export const FLAG_ICONS = {
  // にほん：しろに あかい まる
  "flag-jpn": flag(rect(X0, Y0, X1, Y1, "#fff") + `<circle cx="32" cy="32" r="12" fill="#bc002d"/>`),

  // かんこく：しろに あかと あおの たいきょく、くろい 4つの け
  "flag-kor": flag(rect(X0, Y0, X1, Y1, "#fff")
    + `<g transform="translate(32 32) rotate(33.69)"><circle r="10" fill="#0047a0"/>`
    + `<path d="M-10 0 A10 10 0 0 1 10 0 A5 5 0 0 0 0 0 A5 5 0 0 1 -10 0Z" fill="#cd2e3a"/></g>`
    + korTrigrams()),

  // ちゅうごく：あかに きいろい おおきな ほし と ちいさな ほし 4つ
  "flag-chn": flag(rect(X0, Y0, X1, Y1, "#ee1c25")
    + star(12, 22, 6, "#ffde00", { ratio: 0.382 })
    + [[22, 16], [26, 20], [26, 26], [22, 30]].map(([x, y]) =>
      star(x, y, 2, "#ffde00", { ratio: 0.382, rot: Math.atan2(22 - y, 12 - x) / deg })).join("")),

  // インド：オレンジ・しろ・みどり、まんなかに あおい わ（チャクラ）
  "flag-ind": flag(hStripes(["#ff9933", "#fff", "#138808"])
    + `<circle cx="32" cy="32" r="5.2" fill="none" stroke="#000080" stroke-width=".9"/><circle cx="32" cy="32" r="1.1" fill="#000080"/>`
    + `<g stroke="#000080" stroke-width=".5">${Array.from({ length: 12 }, (_, i) => {
      const a = i * 15 * deg;
      return `<line x1="${n2(32 - 5 * Math.cos(a))}" y1="${n2(32 - 5 * Math.sin(a))}" x2="${n2(32 + 5 * Math.cos(a))}" y2="${n2(32 + 5 * Math.sin(a))}"/>`;
    }).join("")}</g>`),

  // タイ：あか・しろ・こい あお（ふとい）・しろ・あか
  "flag-tha": flag(hStripes(["#a51931", "#f4f5f8", "#2d2a4a", "#f4f5f8", "#a51931"], [1, 1, 2, 1, 1])),

  // インドネシア：うえ あか・した しろ
  "flag-idn": flag(hStripes(["#ce1126", "#fff"])),

  // イギリス：ユニオンジャック
  "flag-gbr": flag(unionJack(X0, Y0, X1, Y1, 40 / 30)),

  // フランス：あお・しろ・あか（たて）
  "flag-fra": flag(vStripes(["#0055a4", "#fff", "#ef4135"])),

  // ドイツ：くろ・あか・きいろ（よこ）
  "flag-deu": flag(hStripes(["#1a1a1a", "#dd0000", "#ffce00"])),

  // イタリア：みどり・しろ・あか（たて）
  "flag-ita": flag(vStripes(["#009246", "#fff", "#ce2b37"])),

  // スペイン：あか・きいろ（ふとい）・あか、ひだりよりに かんむりと たての しるし（かんたんに）
  "flag-esp": flag(hStripes(["#aa151b", "#f1bf00", "#aa151b"], [1, 2, 1])
    // はしら 2ほん
    + `<rect x="16.2" y="27.5" width="1.8" height="10" fill="#d9d4c7"/><rect x="26" y="27.5" width="1.8" height="10" fill="#d9d4c7"/>`
    + `<rect x="15.6" y="26.6" width="3" height="1.2" fill="#c8a400"/><rect x="25.4" y="26.6" width="3" height="1.2" fill="#c8a400"/>`
    + `<rect x="15.6" y="37.2" width="3" height="1.2" fill="#c8a400"/><rect x="25.4" y="37.2" width="3" height="1.2" fill="#c8a400"/>`
    // かんむり
    + `<path d="M19 27 L18.6 24.2 L20.2 25.4 L22 23.6 L23.8 25.4 L25.4 24.2 L25 27Z" fill="#c8a400"/>`
    // たて（4つに わけた もよう）
    + `<path d="M19 27.6 H25 V33.4 Q25 37.4 22 37.8 Q19 37.4 19 33.4Z" fill="#ad1519"/>`
    + `<rect x="19.6" y="28.2" width="2.2" height="4" fill="#c8102e"/><rect x="22.2" y="28.2" width="2.2" height="4" fill="#efe9dc"/>`
    + `<path d="M19.6 32.6 H21.8 V36.8 Q19.6 36.2 19.6 33.4Z" fill="#f1bf00"/><rect x="20.2" y="32.6" width=".6" height="4" fill="#c8102e"/><rect x="21.1" y="32.6" width=".6" height="4.1" fill="#c8102e"/>`
    + `<path d="M22.2 32.6 H24.4 V33.4 Q24.4 36.2 22.2 36.8Z" fill="#c8102e"/>`),

  // オランダ：あか・しろ・あお（よこ）
  "flag-nld": flag(hStripes(["#ae1c28", "#fff", "#21468b"])),

  // ロシア：しろ・あお・あか（よこ）
  "flag-rus": flag(hStripes(["#fff", "#0039a6", "#d52b1e"])),

  // エジプト：あか・しろ・くろ、まんなかに きんいろの わし（かんたんに）
  "flag-egy": flag(hStripes(["#ce1126", "#fff", "#1a1a1a"])
    + `<path d="M30.4 29 L25.6 27.4 L25 30.8 L26.4 34 L30.4 34.4Z" fill="#c09300"/><path d="M33.6 29 L38.4 27.4 L39 30.8 L37.6 34 L33.6 34.4Z" fill="#c09300"/>`
    + `<path d="M29.8 28.6 H34.2 V33.2 Q34.2 35.4 32 36 Q29.8 35.4 29.8 33.2Z" fill="#c09300"/>`
    + `<path d="M30.8 29.6 H33.2 V33 Q33.2 34.4 32 34.8 Q30.8 34.4 30.8 33Z" fill="#fff"/><rect x="31.6" y="29.6" width=".8" height="5.1" fill="#ce1126"/>`
    + `<circle cx="32" cy="27.2" r="1.5" fill="#c09300"/><rect x="28.2" y="36.4" width="7.6" height="1.3" rx=".5" fill="#c09300"/>`),

  // ケニア：くろ・あか・みどり（しろい ほそい せん）、まんなかに たてと やり
  "flag-ken": flag(hStripes(["#1a1a1a", "#fff", "#bb0000", "#fff", "#006600"], [6, 1, 6, 1, 6])
    + `<g stroke="#fff" stroke-width="1" stroke-linecap="round"><line x1="24.5" y1="18" x2="39.5" y2="47"/><line x1="39.5" y1="18" x2="24.5" y2="47"/></g>`
    + `<path d="M24.5 15.6 L26 18.4 L24.5 21 L23 18.4Z" fill="#fff"/><path d="M39.5 15.6 L41 18.4 L39.5 21 L38 18.4Z" fill="#fff"/>`
    + `<path d="M32 15.2 Q43 32 32 48.8 Q21 32 32 15.2Z" fill="#1a1a1a"/>`
    + `<path d="M32 18.4 Q38.4 32 32 45.6 Q25.6 32 32 18.4Z" fill="#bb0000"/>`
    + `<path d="M27.6 27.6 Q26.8 32 27.6 36.4" stroke="#fff" stroke-width=".8" fill="none"/><path d="M36.4 27.6 Q37.2 32 36.4 36.4" stroke="#fff" stroke-width=".8" fill="none"/>`
    + `<ellipse cx="32" cy="32" rx="1.3" ry="3.2" fill="#fff"/><path d="M32 20 V27.6 M32 36.4 V44" stroke="#fff" stroke-width=".7"/>`),

  // みなみアフリカ：あか（うえ）・あお（した）、しろい ふちの みどりの Y、きいろい ふちの くろい さんかく
  "flag-zaf": flag((() => {
    const outer = yShape(H / 6), green = yShape(4), gold = yShape(4 + H / 15);
    return rect(X0, Y0, X1, CY + 0.2, "#e03c31") + rect(X0, CY, X1, Y1, "#001489")
      + poly(outer.band, "#fff") + poly(green.band, "#007749")
      + poly(green.tri, "#ffb612") + poly(gold.tri, "#000");
  })()),

  // アメリカ：あかと しろの しま 13ぼん、あおい ところに しろい ほし（すこし へらした）
  "flag-usa": flag((() => {
    let s = "";
    for (let i = 0; i < 13; i++) {
      s += rect(X0, Y0 + (i * H) / 13, X1, Y0 + ((i + 1) * H) / 13 + (i < 12 ? 0.2 : 0), i % 2 ? "#fff" : "#b22234");
    }
    const cw = 25.5, ch = (H * 7) / 13;
    s += rect(X0, Y0, X0 + cw, Y0 + ch, "#3c3b6e");
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      const cols = r % 2 ? 4 : 5;
      for (let c = 0; c < cols; c++) {
        const x = X0 + (cw / 10) * (r % 2 ? 2 * c + 2 : 2 * c + 1), y = Y0 + (ch / (rows * 2)) * (2 * r + 1);
        s += star(x, y, 1.45, "#fff");
      }
    }
    return s;
  })()),

  // カナダ：あか・しろ（ふとい）・あか、まんなかに あかい かえでの は
  "flag-can": flag(vStripes(["#d80621", "#fff", "#d80621"], [1, 2, 1]) + maple(32, 31.4, 1.05, "#d80621")),

  // メキシコ：みどり・しろ・あか、まんなかに わしと サボテン（かんたんに）
  "flag-mex": flag(vStripes(["#006847", "#fff", "#ce1126"])
    + `<path d="M26.4 32.5 Q27 38 32 38.6 Q37 38 37.6 32.5" stroke="#3f8a3a" stroke-width="1.3" fill="none" stroke-linecap="round"/>`
    + `<path d="M30.6 37 V34.2 Q30.6 33 31.6 33 H32.6 Q33.6 33 33.6 34.2 V37Z" fill="#3f8a3a"/><ellipse cx="34.6" cy="34" rx="1.3" ry="1.7" fill="#4e9b45"/><ellipse cx="29.6" cy="34.4" rx="1.1" ry="1.5" fill="#4e9b45"/>`
    + `<path d="M28.4 25.2 Q32.6 24.8 34.6 28 L35.8 25 Q37.4 28.6 35.4 32.4 Q33 34 30.6 32.6 Q28.6 31.2 29.2 28.6Z" fill="#8c5a2b"/>`
    + `<circle cx="29.4" cy="27.4" r="1.6" fill="#8c5a2b"/><path d="M27.9 27.2 L26.6 27.9 L28.1 28.2Z" fill="#e0a526"/><path d="M31 32.6 Q32.4 34 34 33.2" stroke="#4a6b2a" stroke-width=".7" fill="none"/>`),

  // ブラジル：みどりに きいろい ひしがた、あおい まる と しろい おび・ほし
  "flag-bra": flag(rect(X0, Y0, X1, Y1, "#009c3b")
    + `<path d="M7.1 32 L32 16.9 L56.9 32 L32 47.1Z" fill="#ffdf00"/><circle cx="32" cy="32" r="10" fill="#002776"/>`
    + `<path d="M22.2 34.1 A18 18 0 0 1 41.66 29.41 A10 10 0 0 0 40.83 27.31 A17 17 0 0 0 22 31.83 A10 10 0 0 0 22.2 34.1Z" fill="#fff"/>`
    + [[27, 35.5], [30, 38.5], [33, 36.5], [36, 39], [38.5, 35], [34.5, 41], [29, 41.6], [25, 38.6], [35, 28.6]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 8 ? 0.8 : 0.65}" fill="#fff"/>`).join("")),

  // アルゼンチン：みずいろ・しろ・みずいろ、まんなかに きんいろの たいよう
  "flag-arg": flag(hStripes(["#74acdf", "#fff", "#74acdf"])
    + poly(starPts(32, 32, 5.6, 3, 16, -90), "#f6b40e")
    + `<circle cx="32" cy="32" r="3" fill="#f6b40e" stroke="#c9890b" stroke-width=".45"/>`),

  // ペルー：あか・しろ・あか（たて）
  "flag-per": flag(vStripes(["#d91023", "#fff", "#d91023"])),

  // オーストラリア：あおに ユニオンジャック、おおきな しろい 7つの とがりの ほし、みなみじゅうじせい（しろ）
  "flag-aus": flag(rect(X0, Y0, X1, Y1, UJ_BLUE) + unionJack(X0, Y0, X0 + 30, Y0 + 20, 20 / 28)
    + star(17, 42, 5.6, "#fff", { n: 7, ratio: 0.47 })
    + star(47, 45.6, 2.9, "#fff", { n: 7, ratio: 0.47 }) + star(39.4, 30.2, 2.9, "#fff", { n: 7, ratio: 0.47 })
    + star(47, 18.6, 2.9, "#fff", { n: 7, ratio: 0.47 }) + star(54.4, 27.2, 2.9, "#fff", { n: 7, ratio: 0.47 })
    + star(50.6, 34.2, 1.7, "#fff", { ratio: 0.42 })),

  // ニュージーランド：あおに ユニオンジャック、しろい ふちの あかい ほし 4つ
  "flag-nzl": flag(rect(X0, Y0, X1, Y1, UJ_BLUE) + unionJack(X0, Y0, X0 + 30, Y0 + 20, 20 / 28)
    + [[47, 20, 2.9], [54.6, 28.6, 2.9], [40.4, 31.4, 2.6], [47, 44.4, 3.3]].map(([x, y, r]) =>
      star(x, y, r + 0.9, "#fff", { ratio: 0.42 }) + star(x, y, r, "#c8102e", { ratio: 0.4 })).join("")),
};
