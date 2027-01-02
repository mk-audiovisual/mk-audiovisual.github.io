/* MK Audiovisual — Service Worker v31: cache do sistema para abrir offline */
var CACHE = "mk-audiovisual-v32";
var FILES = ["./", "index.html","mk-face-auth.js", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon-180.png",
  "audio/chuva-montagem.mp3", "audio/sem-chuva.mp3", "audio/evento-hoje.mp3",
  "audio/evento-amanha.mp3", "audio/contrato-assinado.mp3", "audio/saldo-receber.mp3", "tutorial-mk-contratos.mp4"  'favicon-32.png',
];
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) {
        /* Um arquivo que falhar (ex.: durante a publicação) não pode
           derrubar a instalação inteira do service worker. "reload"
           fura o cache HTTP para não guardar versão velha na instalação. */
        return Promise.all(FILES.map(function (f) { return c.add(new Request(f, { cache: "reload" })).catch(function () { return c.add(f).catch(function () { return null; }); }); }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        /* Apaga só os caches antigos DOS CONTRATOS (prefixo deles),
           inclusive o v27 envenenado. Antes apagava TODOS os caches da
           origem mk-audiovisual.github.io, derrubando o offline dos
           outros sistemas (Refeições, Central, 360 etc.). */
        return Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf("mk-audiovisual-") === 0; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  /* v28/v29 CAUSA RAIZ (mesmo defeito do Refeições v19, corrigido na v20):
     este SW guardava em cache TODA resposta GET, inclusive as do
     Supabase, e servia cache-first — inclusive a navegação. A leitura
     repetida da mesma URL (contrato assinado, saldo, trava) recebia a
     resposta velha para sempre, então a mudança podia não refletir no
     aparelho. Banco/API e qualquer outra origem: direto da rede, nunca
     do cache. O cache antigo (v27, envenenado) é apagado na ativação. */
  var _u;
  try { _u = new URL(e.request.url); } catch (err) { return; }
  if (_u.origin !== self.location.origin) return;
  /* Este SW fica na RAIZ da origem (escopo "/"), então sem este corte ele
     intercepta também os outros sistemas em subpastas (/refeicoes-novo/,
     /central-uso-mk/, /mk-captura-360/ etc.) e serviria/guardaria as
     páginas deles no cache dos Contratos. Só a raiz e a pasta audio/
     são dos Contratos; o resto passa direto. */
  if (/^\/[^\/]+\//.test(_u.pathname) && _u.pathname.indexOf("/audio/") !== 0) return;
  /* Navegação: rede primeiro, sem cache HTTP, para nunca servir versão
     antiga guardada (inclusive na página do link de assinatura). Sem
     internet, cai para a cópia guardada. */
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request.url, { cache: "no-store", credentials: "same-origin" }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put("index.html", copy); });
        }
        return res;
      }).catch(function () { return caches.open(CACHE).then(function (c) { return c.match("index.html"); }); })
    );
    return;
  }
  e.respondWith(
    caches.open(CACHE).then(function (c) {
      return c.match(e.request).then(function (r) {
        if (r) return r;
        return fetch(e.request).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            c.put(e.request, copy);
          }
          return res;
        }).catch(function () {
          /* Só navegação cai para a página inicial; manifest/ícone/áudio
             que falhar não pode voltar como HTML. */
          if (e.request.mode === "navigate") return c.match("index.html");
          return Response.error();
        });
      });
    })
  );
});
