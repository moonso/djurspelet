// Service worker: gör att spelet startar även utan internet.
//
// Strategi: visa det som ligger sparat direkt (snabbt, funkar offline) och
// kolla i bakgrunden om servern har en nyare version. Hittar vi en ny version
// säger vi till sidan, som visar knappen "Ny version finns". Man behöver
// alltså aldrig komma ihåg att ändra något här när man uppdaterar spelet.
const CACHE = "djurspelet-v1";
const FILES = [
  "./",
  "index.html",
  "style.css",
  "avatar.js",
  "schack.js",
  "game.js",
  "topplista.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];

let announced = false; // vi säger bara till en gång per ny version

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

// Har filen ändrats? Servern ger varje version av en fil ett "ETag", som
// ändras när innehållet ändras. Skiljer sig ETag är filen ny.
function hasChanged(oldResponse, newResponse) {
  const a = oldResponse.headers.get("etag"), b = newResponse.headers.get("etag");
  if (a && b) return a !== b;
  const c = oldResponse.headers.get("last-modified"), d = newResponse.headers.get("last-modified");
  return !!(c && d && c !== d);
}

function tellPages(message) {
  return self.clients.matchAll().then(pages => pages.forEach(page => page.postMessage(message)));
}

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(event.request, {ignoreSearch: true}).then(cached => {
        // "no-cache" = fråga servern om filen är ny, i stället för att lita på
        // webbläsarens egna minne (som kan vara upp till 10 minuter gammalt).
        const fresh = fetch(event.request.url, {cache: "no-cache"}).then(response => {
          if (response.ok) {
            if (cached && !announced && hasChanged(cached, response)) {
              announced = true;
              tellPages({type: "UPDATE_AVAILABLE"});
            }
            cache.put(event.request, response.clone());
          }
          return response;
        }).catch(() => cached);
        return cached || fresh;
      })
    )
  );
});

// Sidan ber oss hämta hela nya versionen innan den laddar om. Då är alla
// filer nya samtidigt, och man får inte en blandning av gammalt och nytt.
self.addEventListener("message", event => {
  if (!event.data || event.data.type !== "REFRESH") return;
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(FILES.map(file =>
        fetch(file, {cache: "reload"}).then(response => {
          if (!response.ok) throw new Error(file + " " + response.status);
          return cache.put(file, response);
        })
      )))
      .then(() => { announced = false; return tellPages({type: "REFRESHED", ok: true}); })
      .catch(() => tellPages({type: "REFRESHED", ok: false}))
  );
});
