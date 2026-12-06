"""Arma index.html, la página de entrada, con tres piezas:
  landing/plantilla.html   el documento: estructura, estilos y los textos en español
  landing/app.js           lo que ve el visitante, más los textos en inglés y alemán
  calculadora/index.html   de acá se copia el motor de cálculo, sin tocarlo

El motor vive en un solo lugar, la calculadora. Si cambian los cuadros tarifarios o una
regla, se corrige ahí y se vuelve a correr este script:

    python3 construir_landing.py
"""
import io, os, re

AQUI = os.path.dirname(os.path.abspath(__file__))
leer = lambda *p: io.open(os.path.join(AQUI, *p), encoding="utf-8").read()

calc = leer("calculadora", "index.html")

def tramo(desde, hasta):
    """El código de la calculadora entre dos marcas, sin incluir la segunda."""
    for marca in (desde, hasta):
        if calc.count(marca) != 1:
            raise SystemExit("La marca no aparece exactamente una vez en la calculadora: " + marca)
    i = calc.index(desde)
    j = calc.index(hasta)
    if j <= i:
        raise SystemExit("Las marcas están en otro orden: " + desde)
    return calc[i:j].rstrip() + "\n"

# 1) cuadros tarifarios, jurisdicciones, precios del MEM, distribuidoras y el análisis mes a mes
# 2) la estimación con una sola factura
motor = (tramo("/* ══════════════ cuadros tarifarios de EDESAL", "/* ══════════════ formato ══════════════ */")
         + "\n" + tramo("// La cotización de cada período", "/* ── lo que ve el visitante"))
app = leer("landing", "app.js")
doc = leer("landing", "plantilla.html")

# Cada texto de la plantilla (data-i18n) tiene que estar traducido en app.js.
claves = set(re.findall(r'data-i18n(?:-alt)?="([^"]+)"', doc))
for idioma in ("en", "de"):
    bloque = re.search(r"\n%s: \{\n(.*?)\n\}[,\n]" % idioma, app, re.S)
    if not bloque:
        raise SystemExit("No encuentro el bloque de textos '%s' en app.js" % idioma)
    hechas = set(re.findall(r"(?:^|[\s,])([a-z0-9_]+): [`\"]", bloque.group(1)))
    faltan = sorted(claves - hechas)
    if faltan:
        raise SystemExit("Faltan traducciones (%s): %s" % (idioma, ", ".join(faltan)))

for nombre, pieza in (("el motor", motor), ("app.js", app)):
    if "</script" in pieza.lower():
        raise SystemExit("No puede ir dentro de <script>: " + nombre + " contiene </script")
for marca in ("/*__ENGINE__*/", "/*__APP__*/"):
    if doc.count(marca) != 1:
        raise SystemExit("Falta la marca en la plantilla: " + marca)

doc = doc.replace("/*__ENGINE__*/", motor).replace("/*__APP__*/", app)
destino = os.path.join(AQUI, "index.html")
io.open(destino, "w", encoding="utf-8", newline="\n").write(doc)
print("escrito:", destino)
print("motor  :", round(len(motor) / 1024, 1), "KB")
print("tamano :", round(len(doc.encode("utf-8")) / 1024, 1), "KB")
