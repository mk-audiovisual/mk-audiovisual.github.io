// Service Worker v17 — Abastecimento
var CACHE = "abastecimento-v17";
var FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon-180.png", "tutorial-abastecimento.mp4"];
self.addEventListener("install", function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return Promise.all(FILES.map(function(f){ return c.add(new Request(f, { cache: "reload" })).catch(function(){ return null; }); })); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(keys){ return Promise.all(keys.filter(function(k){ return k.indexOf("abastecimento-") === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch", function(e){
  if(e.request.mode === "navigate"){
    e.respondWith(fetch(e.request, { cache: "no-store" }).catch(function(){ return caches.match("index.html"); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(r){ return r || fetch(e.request); }));
});
self.addEventListener("message", function(e){ if(e.data && e.data.type === "SKIP_WAITING") self.skipWaiting(); });
