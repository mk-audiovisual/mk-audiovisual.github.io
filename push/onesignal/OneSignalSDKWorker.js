/* MK Audiovisual — Service worker do OneSignal (push).
   Aplicativo OneSignal "MK Audiovisual", App ID 5ab248d7-6f8f-4bfa-b1df-7242ba0ba838.
   Conteúdo padrão do SDK v16 (uma linha). NÃO foi baixado do painel do OneSignal
   (sem acesso ao painel nesta etapa): é o conteúdo padrão documentado pela
   OneSignal para o arquivo OneSignalSDKWorker.js.
   IMPORTANTE: este arquivo fica na subpasta /push/onesignal/ (e NÃO na raiz)
   porque o aplicativo já tem o próprio sw.js com escopo "/" — um segundo
   service worker na raiz, com o mesmo escopo, substituiria o sw.js e quebraria
   o offline do sistema. É o caminho que a própria OneSignal indica para sites
   que já têm service worker próprio. No painel, em Settings > Push & in-app
   setup > Web > Advanced Push Settings, ativar "Customize service worker
   paths and filenames" com: caminho /push/onesignal/, arquivo
   OneSignalSDKWorker.js e escopo /push/onesignal/. */
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
