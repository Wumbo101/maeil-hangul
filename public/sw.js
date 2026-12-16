const CACHE = "maeil-v5"
const base = new URL("./", self.location)
const url = (path) => new URL(path, base).href
const shell = [
  "./",
  "index.html",
  "404.html",
  "favicon.svg",
  "tiger.webp",
  "sfx/tap.wav",
  "icon-192.png",
  "icon-512.png",
  "manifest.webmanifest",
  "audio/manifest.json",
  "__BUILD_ASSETS__",
]
self.addEventListener("install", (event) => event.waitUntil(precache()))
async function precache() {
  const store = await caches.open(CACHE)
  await store.addAll(shell.map((path) => new Request(url(path), { cache: "reload" })))
  const clips = await (await store.match(url("audio/manifest.json"))).json()
  const queue = [
    ...new Set(Object.values(clips).map(({ file }) => "audio/" + file)),
    ...["wrong", "correct", "lesson", "streak", "milestone"].map((name) => "sfx/" + name + ".wav"),
  ]
  async function download() {
    while (queue.length) {
      const path = queue.pop()
      try {
        await store.add(url(path))
      } catch {
        /* Fetch missing clips on demand. */
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, download))
  await self.skipWaiting()
}
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(
        keys.filter((key) => key.startsWith("maeil-v") && key !== CACHE).map((key) => caches.delete(key)),
      )
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener("fetch", (event) => {
  const req = event.request
  if (req.method !== "GET" || !req.url.startsWith(base.href)) return
  event.respondWith(serve(req))
})
async function serve(req) {
  const store = await caches.open(CACHE)
  const cached = await store.match(req.mode === "navigate" ? url("index.html") : req.url)
  if (!cached) return fetch(req)
  const range = req.headers.get("range")?.match(/^bytes=(\d+)-(\d*)$/)
  if (!range) return cached
  // Safari uses byte ranges for HTML audio, including for fully cached clips.
  const data = await cached.arrayBuffer()
  const start = Number(range[1])
  const end = range[2] ? Math.min(Number(range[2]), data.byteLength - 1) : data.byteLength - 1
  if (start > end)
    return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + data.byteLength } })
  return new Response(data.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": cached.headers.get("Content-Type") || "audio/mpeg",
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
      "Content-Range": "bytes " + start + "-" + end + "/" + data.byteLength,
    },
  })
}
