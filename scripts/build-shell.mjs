import { copyFileSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { createHash } from "node:crypto"
copyFileSync("dist/index.html", "dist/404.html")
const worker = readFileSync("public/sw.js", "utf8")
const shell = readdirSync("dist/assets")
  .filter((name) => !name.endsWith(".map"))
  .map((name) => "assets/" + name)
const version = createHash("sha256")
  .update(shell.join("|"))
  .update(worker)
  .update(readFileSync("dist/tiger.webp"))
  .update(readFileSync("dist/sfx/tap.wav"))
  .digest("hex")
  .slice(0, 12)
writeFileSync(
  "dist/sw.js",
  worker
    .replace('"maeil-v5"', '"maeil-v5-' + version + '"')
    .replace('"__BUILD_ASSETS__"', JSON.stringify(shell).slice(1, -1)),
)
