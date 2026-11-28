// アプリとして いれられるように サービスワーカーを とうろくする（sw.js）。
// つかえない ところ（ふるい ブラウザ・file:// など）では なにもしない。
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(new URL("../../sw.js", import.meta.url), { scope: new URL("../../", import.meta.url).href }).catch(() => {});
  });
}
