import { copyFileSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { createHash } from "node:crypto"
copyFileSync("dist/index.html", "dist/404.html")
const worker = readFileSync("public/sw.js", "utf8")
const shell = readdirSync("dist/assets")
  .filter((name) => !name.endsWith(".map"))
  .map((name) => "assets/" + name)
// Include every cue in the cache and update installed apps when only the audio changes.
const sounds = readdirSync("dist/sfx")
  .filter((name) => name.endsWith(".wav"))
  .sort()
shell.push(...sounds.map((name) => "sfx/" + name))
const room = readdirSync("dist/room").map((name) => "room/" + name)
shell.push(...room)
const hash = createHash("sha256")
  .update(shell.join("|"))
  .update(worker)
  .update(readFileSync("dist/tiger.webp"))
for (const name of room) hash.update(readFileSync("dist/" + name))
for (const name of sounds) hash.update(readFileSync("dist/sfx/" + name))
// Pronunciation retakes can keep their Unicode file names.
for (const name of readdirSync("dist/audio").sort()) hash.update(readFileSync("dist/audio/" + name))
const version = hash.digest("hex").slice(0, 12)
writeFileSync(
  "dist/sw.js",
  worker
    .replace('"maeil-v5"', '"maeil-v5-' + version + '"')
    .replace('"__BUILD_ASSETS__"', JSON.stringify(shell).slice(1, -1)),
)
