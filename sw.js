/* MK Audiovisual — Service Worker: cache do sistema para abrir offline */
var CACHE = "mk-audiovisual-v25";
var FILES = ["./", "index.html","mk-face-auth.js", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon-180.png",
  "audio/chuva-montagem.mp3", "audio/sem-chuva.mp3", "audio/evento-hoje.mp3",
  "audio/evento-amanha.mp3", "audio/contrato-assinado.mp3", "audio/saldo-receber.mp3", "tutorial-mk-contratos.mp4"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).pathname.indexOf("/mk-captura-360/") === 0) return;
  e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request).then(function (res) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return res; }).catch(function () { return caches.match("index.html"); }); }));
});
