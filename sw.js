// キッズベースの サービスワーカー（アプリとして いれたときに、でんぱが なくても あそべるように）
// - さいしょに ぜんぶの ファイルを ほぞん（ASSETS）
// - つながって いるときは いつも あたらしい ファイルを とりにいき、だめなら ほぞんした ものを つかう
// ⚠️ ASSETS と VERSION は tools/build_sw.py が つくる。ファイルを ふやしたら うごかす。
// BUILD:START
const VERSION = "4b47b39058";
const ASSETS = [
  "./",
  "board.html",
  "css/base.css",
  "css/game.css",
  "css/kana.css",
  "css/map.css",
  "downloads/thumbs/americas.jpg",
  "downloads/thumbs/asia-oceania.jpg",
  "downloads/thumbs/chubu.jpg",
  "downloads/thumbs/chugoku-shikoku.jpg",
  "downloads/thumbs/europe-africa.jpg",
  "downloads/thumbs/hokkaido-tohoku.jpg",
  "downloads/thumbs/japan.jpg",
  "downloads/thumbs/kanto.jpg",
  "downloads/thumbs/kinki.jpg",
  "downloads/thumbs/kyushu.jpg",
  "downloads/thumbs/world.jpg",
  "games/abc/abc.js",
  "games/abc/index.html",
  "games/addition/addition.js",
  "games/addition/index.html",
  "games/clock/clock.js",
  "games/clock/index.html",
  "games/combos/combos.js",
  "games/combos/index.html",
  "games/combos/logic.js",
  "games/counting/counting.js",
  "games/counting/index.html",
  "games/cubes/cubes.js",
  "games/cubes/index.html",
  "games/cubes/scene.js",
  "games/hiragana/hiragana.js",
  "games/hiragana/index.html",
  "games/hiragana/shiritori.js",
  "games/kanji/index.html",
  "games/kanji/kanji.js",
  "games/katakana/index.html",
  "games/katakana/katakana.js",
  "games/katakana/make.js",
  "games/look/index.html",
  "games/look/look.js",
  "games/maze/index.html",
  "games/maze/maze.js",
  "games/maze/puzzle.js",
  "games/memory/index.html",
  "games/memory/memory.js",
  "games/nets/geometry.js",
  "games/nets/index.html",
  "games/nets/nets.js",
  "games/nets/solids.js",
  "games/patterns/index.html",
  "games/patterns/logic.js",
  "games/patterns/patterns.js",
  "games/prefectures/index.html",
  "games/prefectures/map.js",
  "games/prefectures/prefectures.js",
  "games/quiz/index.html",
  "games/quiz/quiz.js",
  "games/rhythm/index.html",
  "games/rhythm/rhythm.js",
  "games/riddles/index.html",
  "games/riddles/riddles.js",
  "games/robot/index.html",
  "games/robot/puzzle.js",
  "games/robot/robot.js",
  "games/rules/index.html",
  "games/rules/rules.js",
  "games/story/index.html",
  "games/story/story.js",
  "games/words/index.html",
  "games/words/words.js",
  "games/world/index.html",
  "games/world/world.js",
  "icon-180.png",
  "icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "index.html",
  "js/core/facts.js",
  "js/core/game.js",
  "js/core/icon.js",
  "js/core/pwa.js",
  "js/core/quizkit.js",
  "js/core/settings.js",
  "js/core/sound.js",
  "js/core/speech.js",
  "js/core/stickers.js",
  "js/core/storage.js",
  "js/core/strokes.js",
  "js/core/svgmap.js",
  "js/core/text.js",
  "js/core/tokens.js",
  "js/core/trace.js",
  "js/core/util.js",
  "js/data/alphabet.js",
  "js/data/combo-art.js",
  "js/data/countries.js",
  "js/data/country-facts.js",
  "js/data/draw.js",
  "js/data/facts-categories.js",
  "js/data/games.js",
  "js/data/icons-animals.js",
  "js/data/icons-animals2.js",
  "js/data/icons-daily.js",
  "js/data/icons-flags.js",
  "js/data/icons-food.js",
  "js/data/icons-japan.js",
  "js/data/icons-kata.js",
  "js/data/icons-moji.js",
  "js/data/icons-riddle.js",
  "js/data/icons-sticker-extra.js",
  "js/data/icons-things.js",
  "js/data/icons-ui.js",
  "js/data/icons-world.js",
  "js/data/icons-zukan.js",
  "js/data/icons.js",
  "js/data/japan/culture.js",
  "js/data/japan/food.js",
  "js/data/japan/fruit.js",
  "js/data/japan/place.js",
  "js/data/japan-map.js",
  "js/data/kana-strokes.js",
  "js/data/kana-words.js",
  "js/data/kanji-art.js",
  "js/data/kanji-cuts.js",
  "js/data/kanji.js",
  "js/data/kata-strokes.js",
  "js/data/kata-words.js",
  "js/data/maze-art.js",
  "js/data/prefecture-facts.js",
  "js/data/prefectures.js",
  "js/data/prints.js",
  "js/data/quiz-names.js",
  "js/data/quiz.js",
  "js/data/riddles.js",
  "js/data/robot-art.js",
  "js/data/skills.js",
  "js/data/stories.js",
  "js/data/story-art.js",
  "js/data/vocab.js",
  "js/data/world/animal.js",
  "js/data/world/culture.js",
  "js/data/world/food.js",
  "js/data/world/place.js",
  "js/data/world-map.js",
  "manifest.webmanifest",
  "parents.html",
  "prints.html",
  "records.html",
];
// BUILD:END
const CACHE = `kids-base-${VERSION}`;
const FONTS = "kids-base-fonts";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.endsWith(".pdf")) return; // 印刷用の 地図は 大きいので、ブラウザに そのまま まかせる（保存しない）
  if (url.origin === location.origin) {
    // あたらしい ものを さきに。つながらなければ ほぞんした もの
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))),
    );
  } else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    // もじの フォントは ほぞんした ものを さきに
    e.respondWith(
      caches.open(FONTS).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res; }))),
    );
  }
});
