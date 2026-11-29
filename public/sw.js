/* The Pause: a deliberately small service worker.
 *
 * It exists for one job: keeping a downloaded chapter on the device so the
 * player can read it back with no network. Everything else is left to the
 * browser. Audio is served cache-first; a miss falls through to the network
 * and is not stored, so streaming a chapter does not fill the disk.
 */
const CACHE = "pause-audio-v1";

self.addEventListener("install", () => self.skipWaiting());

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
