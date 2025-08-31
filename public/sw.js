// public/sw.js
const CACHE = "etlap-v1";
const ASSETS = [
  "/",            // kezdő oldal
  "/index.html",
  "/manifest.json",
  "/images1.png", // 192x192
  "/images2.png", // 512x512
  "/offline.html"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// hálózatról próbál letölteni, ha nem megy → cache → ha az sincs → offline oldal
self.addEventListener("fetch", (e) => {
  const req = e.request;

  e.respondWith(
    fetch(req)
      .then(res => {
        // statikus dolgokat eltárolunk
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        return cached || caches.match("/offline.html");
      })
  );
});
