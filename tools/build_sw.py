"""sw.js の ASSETS（さいしょに ほぞんする ファイル）と VERSION を つくりなおす。
つかいかた：python3 tools/build_sw.py（ファイルを ふやした・かえたら うごかす）"""
import hashlib, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
INCLUDE = ["*.html", "manifest.webmanifest", "icon.svg", "icon-180.png", "icons/*.png", "css/*.css", "js/**/*.js", "games/**/*", "downloads/thumbs/*.jpg"]  # 地図の PDF は 大きいので 入れない（見本の 画像だけ）

files = sorted({p for pat in INCLUDE for p in ROOT.glob(pat) if p.is_file()})
h = hashlib.sha256()
for p in files:
    h.update(str(p.relative_to(ROOT)).encode()); h.update(p.read_bytes())
assets = ["./"] + [str(p.relative_to(ROOT)) for p in files]
block = "// BUILD:START\nconst VERSION = \"%s\";\nconst ASSETS = [\n%s\n];\n// BUILD:END" % (
    h.hexdigest()[:10], "\n".join(f'  "{a}",' for a in assets))
sw = ROOT / "sw.js"
s = sw.read_text()
sw.write_text(re.sub(r"// BUILD:START.*?// BUILD:END", lambda m: block, s, flags=re.S))
print(f"sw.js: {len(assets)} files, version {h.hexdigest()[:10]}")
