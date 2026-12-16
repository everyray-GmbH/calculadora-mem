# Pruebas

Se corren con un servidor local sobre la raíz del repositorio:

    python3 -m http.server 8777 &
    node pruebas/epec.js
    node pruebas/landing.js

- `epec.js` — el motor de EPEC contra las doce facturas reales de un gran usuario de
  media tensión (`epec_facturas.json`). Exige desvío por debajo de 0,0001%.
- `landing.js` — humo de la página de entrada: cada distribuidora con cuadro propio
  da un número, las pendientes caen en la estimación de referencia, y no hay desborde
  horizontal ni errores de consola, a 1360 y a 390 px.
- `sin_cambios.js` — compara el motor contra el del commit anterior y exige que las
  jurisdicciones que no se tocaron den exactamente lo mismo. Necesita un segundo
  servidor en 8778 sobre una copia del build viejo; ver el encabezado del archivo.

`fuente/umbral-gume.html` es el fuente del artifact del que se construye
`calculadora/index.html`. Vive en el repositorio para no depender de un contenedor.
