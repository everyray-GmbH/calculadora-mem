# Calculadora de ahorro MEM

Página pública de everyray que estima cuánto ahorraría una empresa comprando su energía
eléctrica en el Mercado Eléctrico Mayorista en lugar de a su distribuidora.

Se sirve con GitHub Pages en **https://mem.everyray.com** y se enlaza desde el sitio de
Webflow. El sitio principal no la contiene: la referencia.

## Cómo funciona

El visitante elige su distribuidora, carga las doce últimas facturas y la página reconstruye
cada factura desde el cuadro tarifario, calcula el peaje que pagaría como Gran Usuario del
MEM y despeja el **precio de contrato de indiferencia**: el valor en USD/MWh por debajo del
cual pasarse al mercado conviene.

Jurisdicciones cargadas y su estado de validación: la propia página lo dice en la ficha de
cada distribuidora. Tres están verificadas contra facturas reales y el resto tiene cuadros
propios pendientes de validar.

Los casos de ejemplo que muestra la página son **inventados**. No corresponden a ningún
cliente: el consumo está construido a mano y el importe facturado sale de aplicarle el cuadro
tarifario real más una fracción de cargos regulatorios típica.

## Estructura

| Archivo | Qué es |
|---|---|
| `index.html` | La página entera. Un solo archivo, sin build. Lo único externo son las fuentes de Google. |
| `CNAME` | El dominio de GitHub Pages. Cambiar acá si se mueve de subdominio. |
| `.nojekyll` | Evita que Pages procese el repo con Jekyll. |
| `construir.py` | Regenera `index.html` desde el artifact de trabajo. |

## Cómo actualizarla

`index.html` **no se edita a mano**. Sale del artifact donde se mantiene el motor de cálculo
y los cuadros tarifarios. Para publicar una versión nueva:

```
python3 construir.py <artifact.html> index.html "https://mem.everyray.com/"
git commit -am "Actualiza cuadros tarifarios" && git push
```

El script envuelve el artifact en un documento HTML completo. Hace falta porque el archivo
del artifact no trae `<!doctype>`, `<head>` ni `<body>` —el runtime de artifacts se los
agrega— y servido tal cual el navegador lo abre en quirks mode.

## Pendiente

- La dirección de contacto del formulario todavía es un marcador: `contacto@everyray.com`.
