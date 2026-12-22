import { readFileSync, readdirSync, writeFileSync } from "node:fs"
const read = (name) => readFileSync("dist/" + name, "utf8")
const uri = (name, type) => "data:" + type + ";base64," + readFileSync("dist/" + name).toString("base64")
const assets = {
  "tiger.webp": uri("tiger.webp", "image/webp"),
  "favicon.svg": uri("favicon.svg", "image/svg+xml"),
}
for (const [folder, extension, type] of [
  ["room", "webp", "image/webp"],
  ["audio", "mp3", "audio/mpeg"],
  ["sfx", "wav", "audio/wav"],
]) {
  for (const file of readdirSync("dist/" + folder).filter((f) => f.endsWith("." + extension))) {
    const path = folder + "/" + file
    assets[path] = uri(path, type)
  }
}
const html = read("index.html")
const js = read(html.match(/src="\/maeil-hangul\/(assets\/[^"]+.js)"/)[1])
const css = read(html.match(/href="\/maeil-hangul\/(assets\/[^"]+.css)"/)[1]).replace(
  /\/maeil-hangul\/(assets\/[\w.-]+\.(woff2?))/g,
  (_, name, type) => uri(name, "font/" + type),
)
const page = html
  .replace(/^.*(?:apple-touch-icon|rel="manifest"|rel="stylesheet"|<script type="module").*$/gm, "")
  .replace("/maeil-hangul/favicon.svg", assets["favicon.svg"])
  .replace("</head>", () => "<style>" + css + "</style></head>")
  .replace(
    "</body>",
    () =>
      "<script>window.maeilFiles=" +
      JSON.stringify(assets) +
      '</script><script type="module">' +
      js.replace(/<\/script/gi, "<\\/script") +
      "</script></body>",
  )
writeFileSync(process.argv[2] || "dist/Maeil.html", page)
