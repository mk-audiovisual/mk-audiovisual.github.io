// Service Worker v2 — Permissões SST
var CACHE = "permissoes-sst-v2";
var FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon-180.png",
"folhas/esc-1.jpg","folhas/esc-2.jpg","folhas/esc-3.jpg","folhas/ica-1.jpg","folhas/ica-2.jpg",
"folhas/ddsA-2.jpg","folhas/ddsB-4.jpg","folhas/ddsC-5.jpg","folhas/ddsD-6.jpg","folhas/ddsE-8.jpg"];
self.addEventListener("install", function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return Promise.all(FILES.map(function(f){ return c.add(new Request(f, { cache: "reload" })).catch(function(){ return null; }); })); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(keys){ return Promise.all(keys.filter(function(k){ return k.indexOf("permissoes-sst-") === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if(url.origin !== self.location.origin) return;
  if(e.request.mode === "navigate"){
    e.respondWith(fetch(e.request, { cache: "no-store" }).catch(function(){ return caches.match("index.html"); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(r){ return r || fetch(e.request); }));
});
