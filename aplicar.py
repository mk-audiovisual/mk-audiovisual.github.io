#!/usr/bin/env python3
"""Aplica icones (+ intro, se o pacote permitir) num index.html MK.
Uso: python3 aplicar.py /caminho/do/sistema/index.html [--icones-only] [--forcar-intro] [--confirmo-fora-de-evento]
Faz backup do index.html ao lado antes de mexer. Idempotente: rodar 2x nao duplica intro/links.
NAO publica nada. NAO mexe em sw.js/manifest (trocar cache do sw e conferir manifest e passo manual do README).
"""
import pathlib, shutil, sys, datetime
SISTEMA = "contratos"
MODO = "intro-operador"  # intro | icones | intro-operador | intro-operador-ultimo
AQUI = pathlib.Path(__file__).resolve().parent
ICONES = ["icon-512.png","icon-192.png","icon-180.png","icon-maskable-512.png","favicon-32.png"]
HEAD = """<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="icon-180.png">
<link rel="manifest" href="manifest.json">
"""
def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    flags = set(sys.argv[1:]) - set(args)
    if len(args) != 1:
        print(__doc__); return 2
    alvo = pathlib.Path(args[0]).expanduser().resolve()
    baixo = str(alvo).lower()
    if any(x in baixo for x in ("csmm","claudinhomaceio","ma-viana","maviana")):
        print("RECUSADO: caminho parece conta antiga. Rollout so na conta/rota MK atual."); return 3
    if SISTEMA == "360" and "--confirmo-fora-de-evento" not in flags:
        print("RECUSADO 360: so fora de evento/projeto aberto. Repita com --confirmo-fora-de-evento quando for a hora."); return 4
    if not alvo.is_file():
        print("Nao achei:", alvo); return 5
    html = alvo.read_text(errors="ignore")
    if "</body>" not in html.lower():
        print("RECUSADO: sem </body> no arquivo."); return 6
    ts = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
    backup = alvo.with_name(alvo.name + ".bak-intro-mk-" + ts)
    shutil.copy2(alvo, backup)
    for ic in ICONES:
        shutil.copy2(AQUI/ic, alvo.parent/ic)
    mudou = []
    if "favicon-32.png" not in html:
        if "</head>" in html.lower():
            i = html.lower().rindex("</head>"); html = html[:i] + HEAD + html[i:]; mudou.append("links head")
    quer_intro = MODO != "icones" and "--icones-only" not in flags
    if MODO == "icones" and "--forcar-intro" in flags:
        quer_intro = True
    if quer_intro and 'id="mkIntro"' not in html:
        snip = (AQUI/"intro-mk-snippet.html").read_text()
        i = html.lower().rindex("</body>"); html = html[:i] + snip + "\n" + html[i:]; mudou.append("intro")
    alvo.write_text(html)
    print("OK", SISTEMA, "| backup:", backup, "| icones copiados |", ", ".join(mudou) if mudou else "nada novo (ja aplicado)")
    print("FALTA MANUAL: manifest.json com trecho-manifest.json, trocar nome do cache no sw.js, conferir ao vivo 1 sistema por vez.")
    return 0
if __name__ == "__main__":
    raise SystemExit(main())
