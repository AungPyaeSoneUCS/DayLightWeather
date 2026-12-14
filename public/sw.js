const CACHE_NAME = "daylight-weather-v2";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(
        APP_SHELL.map(async (url) => {
          try {
            await cache.add(new Request(url, { cache: "reload" }));
          } catch {
            // Ignore individual precache failures; runtime caching will still help.
          }
        })
      );
      self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Only handle same-origin requests. Weather APIs should go to network.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);

      const fetchAndCache = async () => {
        const res = await fetch(req);
        if (res && res.ok) {
          cache.put(req, res.clone()).catch(() => {});
        }
        return res;
      };

      // Navigation: network first, fallback to cache/app shell.
      if (req.mode === "navigate") {
        try {
          return await fetchAndCache();
        } catch {
          return (await cached) || (await cache.match("./index.html")) || new Response("Offline", { status: 503 });
        }
      }

      // Static assets: stale-while-revalidate.
      if (cached) {
        event.waitUntil(fetchAndCache().catch(() => undefined));
        return cached;
      }

      try {
        return await fetchAndCache();
      } catch {
        return cached || new Response("Offline", { status: 503, statusText: "Offline" });
      }
    })()
  );
});
