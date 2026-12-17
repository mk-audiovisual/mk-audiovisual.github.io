// Service Worker v11 — Treinamento EAD (offline após a primeira visita; vídeos guardados ao assistir)
var CACHE = "treinamento-ead-v11";
var CORE = ["./", "index.html","mk-face-auth.js", "manifest.json", "icon-192.png", "icon-512.png", "icon-180.png", "icon-maskable-512.png", "tutorial-ead.mp4"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // Supabase sempre rede
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    var rede = fetch(e.request).then(function (res) {
      if (res && res.ok) { var copia = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copia); }); }
      return res;
    }).catch(function () { return hit; });
    return hit || rede;
  }));
});
