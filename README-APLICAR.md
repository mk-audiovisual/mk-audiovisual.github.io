# MK Contratos — icones + intro MK Systems (NAO publicado)
Ordem rollout: pacote 04/20, grupo 3. Central ja tem pacote proprio (v103); este e dos demais.
Modo: **intro-operador**. Intro so na area do operador. Link de assinatura do cliente: data-mk-intro=off ou ?semintro=1, nunca atrasar assinatura.

## Regras que nao quebram
- Um sistema por vez, conferir ao vivo, teste do dono fecha. Nada em massa.
- So conta/rota MK atual. Conta antiga (csmm/ClaudinhoMaceio/MA Viana): nao publicar, nao destravar, nao apagar.
- Ponto de retorno antes de mexer em sistema funcionando + avisar o dono.
- Intro: MK SYSTEMS / Sistemas e aplicativos / bordao, ~1,9s, toque/Esc pula, 1x por sessao, movimento reduzido some.
  Desligar: `<body data-mk-intro="off">` ou `?semintro=1`. Cliente/Totem/evento nunca atrasar.
- Icone instalado antigo so troca desinstalando e instalando de novo (limite do aparelho, dizer ao dono).

## Aplicar (quando o pai liberar este sistema)
1. Baixar/conferir a versao atual servida do sistema (nao aplicar sobre copia velha).
2. `python3 aplicar.py /caminho/do/sistema/index.html` — backup automatico ao lado, idempotente.
   Use --icones-only se a pagina for so de cliente.
3. Fundir `trecho-manifest.json` no manifest.json existente sem trocar start_url/scope/id.
4. Trocar o nome do cache no sw.js (senao aparelho nao ve versao nova) e incluir icones na lista do SW se ela existir.
5. Publicar so este sistema, conferir ao vivo (versao servida + fluxo principal + icone no card da Central), teste do dono.
6. So entao proximo pacote da ordem.

## Arquivos
icon-512/192/180, icon-maskable-512 (com margem segura gerada neste pacote; na fonte era copia identica do 512),
favicon-32, intro-mk-snippet.html, head-links.html, trecho-manifest.json, aplicar.py, teste-local.html, SHA256SUMS.txt
