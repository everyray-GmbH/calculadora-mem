"""Envuelve el artifact en un documento HTML completo, listo para servir desde el sitio.
El runtime de artifacts agrega doctype, charset, viewport, un reset minimo y el padding de
safe-area; fuera de ese runtime hay que ponerlos a mano o el navegador entra en quirks mode."""
import io, re, sys, datetime

ORIG, DEST, URL = sys.argv[1], sys.argv[2], sys.argv[3]
# El titulo del artifact es interno; el publico se elige aparte, pensando en quien busca.
TITULO_PUBLICO = "¿Cuánto ahorrás comprando energía en el MEM?"
cuerpo = io.open(ORIG, encoding="utf-8").read()

m = re.search(r"<title>(.*?)</title>", cuerpo, re.S)
titulo = TITULO_PUBLICO
cuerpo = re.sub(r"<title>.*?</title>\s*", "", cuerpo, count=1, flags=re.S)
cuerpo = re.sub(r'<meta name="claude:[^>]*>\s*', "", cuerpo)

DESC = ("Calculá cuánto podría ahorrar tu empresa comprando la energía eléctrica "
        "directamente en el Mercado Eléctrico Mayorista en lugar de a la distribuidora. "
        "Cargás tus facturas y la página estima el precio de contrato al que te conviene pasar.")

RESET = """    :root{color-scheme:light;
      padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
    body{margin:0;font:14px system-ui,-apple-system,"Segoe UI",sans-serif}
    img{max-width:100%}
    [hidden]{display:none!important}"""

doc = f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titulo} — everyray</title>
<meta name="description" content="{DESC}">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="website">
<meta property="og:title" content="{titulo} — everyray">
<meta property="og:description" content="{DESC}">
<meta property="og:url" content="{URL}">
<meta property="og:locale" content="es_AR">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow">
<style>
{RESET}
</style>
</head>
<body>
{cuerpo.strip()}
</body>
</html>
"""
io.open(DEST, "w", encoding="utf-8").write(doc)
print("escrito:", DEST)
print("titulo :", titulo)
print("tamano :", round(len(doc)/1024, 1), "KB")
