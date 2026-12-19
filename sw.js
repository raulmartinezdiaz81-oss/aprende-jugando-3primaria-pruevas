/* Service worker del Aprende Jugando nuevo.
   Sustituye al del juego viejo: limpia sus cachés y sirve siempre la
   versión nueva cuando hay conexión; sin conexión, la última guardada.
   El progreso vive en localStorage y no depende de esta caché. */
const CACHE_NAME = "aprende-jugando-nuevo-v1";
const CORE = ["./", "./index.html", "./app.js", "./styles.css", "./manifest.json", "./icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE)).catch(() => {}),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        const copy = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return networkResponse;
      })
      .catch(() =>
        caches.match(event.request).then(
          (cached) => cached || caches.match("./index.html"),
        ),
      ),
  );
});
