/* Funcionamiento sin conexión. Guarda en caché los archivos de la app (no los datos: están en IndexedDB).
 * Lo guardado se sirve al instante; cada publicación trae su versión y se baja entera antes de sustituir a la anterior.
 * VERSION y APP los rellenará el script de publicación (por ahora, valores de desarrollo). */
const VERSION = "habitos-20261216-1701";
const APP = ["./","assets/caveat-cyrillic-ext-wght-normal-DiMfzA-V.woff2","assets/caveat-cyrillic-wght-normal-D5lnP6kL.woff2","assets/caveat-latin-ext-wght-normal-Byk3UhVp.woff2","assets/caveat-latin-wght-normal-C1hSzPvX.woff2","assets/index-BGlMh8Lv.js","assets/index-DB2fYkUg.css","assets/patrick-hand-latin-400-normal-B7HHA2Vw.woff2","assets/patrick-hand-latin-400-normal-Df9_VoRQ.woff","assets/patrick-hand-latin-ext-400-normal-C2ywpnn3.woff","assets/patrick-hand-latin-ext-400-normal-Dno5CMlI.woff2","assets/patrick-hand-vietnamese-400-normal-65jA92mZ.woff2","assets/patrick-hand-vietnamese-400-normal-CZjY324Y.woff","favicon.ico","iconos/apple-touch-icon.png","iconos/favicon-16.png","iconos/favicon-32.png","iconos/favicon-48.png","iconos/favicon.svg","iconos/icon-192.png","iconos/icon-512.png","iconos/icon-maskable-512.png","index.html","manifest.webmanifest","tema.js"];

// cada versión se activa en cuanto está descargada entera; la página avisa (o recarga) al cambiar de versión
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
// la versión nueva espera hasta que la persona acepte actualizar (la página manda este mensaje)
self.addEventListener("message", e => { if (e.data === "SKIP_WAITING") self.skipWaiting(); });
// solo las cachés de esta app: las otras del mismo origen comparten almacén
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("habitos-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.endsWith("version.json")) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    if (cached) return cached;
    const net = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => null);
    return (await net) || (e.request.mode === "navigate" ? cache.match("index.html") : Response.error());
  }));
});
