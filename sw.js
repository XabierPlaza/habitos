/* Funcionamiento sin conexión. Guarda en caché los archivos de la app (no los datos: están en IndexedDB).
 * Lo guardado se sirve al instante; cada publicación trae su versión y se baja entera antes de sustituir a la anterior.
 * VERSION y APP los rellenará el script de publicación (por ahora, valores de desarrollo). */
const VERSION = "habitos-20261216-1450";
const APP = ["./","assets/index-B4IUQVu-.css","assets/index-CzEQUVT8.js","assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2","favicon.ico","iconos/apple-touch-icon.png","iconos/favicon-16.png","iconos/favicon-32.png","iconos/favicon-48.png","iconos/favicon.svg","iconos/icon-192.png","iconos/icon-512.png","iconos/icon-maskable-512.png","index.html","manifest.webmanifest","tema.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
// solo las cachés de esta app: las otras del mismo origen comparten almacén
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("habitos-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    if (cached) return cached;
    const net = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => null);
    return (await net) || (e.request.mode === "navigate" ? cache.match("index.html") : Response.error());
  }));
});
