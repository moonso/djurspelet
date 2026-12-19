// Service worker: gör att spelet startar även utan internet.
// Strategi: visa det som ligger sparat direkt, och hämta en ny version
// i bakgrunden. Nya ändringar syns då nästa gång man öppnar appen.
const CACHE = "djurspelet-v1";
const FILES = [
  "./",
  "index.html",
  "style.css",
  "game.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  // Ta bort gamla cachar om vi byter namn på CACHE ovan.
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(n => n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(event.request, {ignoreSearch: true}).then(cached => {
        const fresh = fetch(event.request).then(response => {
          if (response.ok) cache.put(event.request, response.clone());
          return response;
        }).catch(() => cached);
        return cached || fresh;
      })
    )
  );
});
