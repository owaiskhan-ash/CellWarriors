/* The Pause: a deliberately small service worker.
 *
 * It exists for one job: keeping a downloaded chapter on the device so the
 * player can read it back with no network. Everything else is left to the
 * browser. Audio is served cache-first; a miss falls through to the network
 * and is not stored, so streaming a chapter does not fill the disk.
 */
const CACHE = "pause-audio-v1";

self.addEventListener("install", () => self.skipWaiting());

/* The page and this worker must agree on one cache name: activate deletes
 * every cache that is not CACHE, so if the two ever drift apart a new worker
 * would wipe the chapters someone already downloaded. The page learns the name
 * from the worker itself (see offline.ts), so this message is the only place
 * it is written down. */
self.addEventListener("message", (event) => {
  if (event.data?.type === "pause:cache-name" && event.source) {
    event.source.postMessage({ type: "pause:cache-name", name: CACHE });
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (!url.pathname.endsWith(".mp3")) return;
  if (!url.pathname.includes("/space/chapters/")) return;

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req, { ignoreVary: true });
      return hit || fetch(req);
    })
  );
});
