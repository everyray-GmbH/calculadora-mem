# Pruebas

Se corren con un servidor local sobre la raíz del repositorio:

    python3 -m http.server 8777 &
    node pruebas/epec.js
    node pruebas/landing.js

- `epec.js` — el motor de EPEC contra las doce facturas reales de un gran usuario de
  media tensión (`epec_facturas.json`). Exige desvío por debajo de 0,0001%.
- `epe.js` — el motor de EPE Santa Fe contra las doce facturas reales de un gran usuario
  de Tarifa 2M32 (`epe_facturas.json`). Cuatro cargos de potencia, dos prorrateados por
  día y dos no, más la bonificación del 3,75% por factor de potencia.
- `edesa.js` — el motor de EDESA Salta contra las trece facturas reales de un usuario de
  275 kW en Tarifa 5 BT Mediana Demanda (`edesa_facturas.json`).
- `pedido.js` — el formulario de punta a punta con el envío interceptado: que el email
  alcance solo, que las facturas suban de a una y que un archivo grande no viaje.
  **No manda ningún correo real.**
- `servidor.js` — `servidor/pedido.gs` con Apps Script simulado: a quién acepta, dónde deja
  los archivos y qué rechaza. Es la única forma de probarlo sin publicarlo en Google.
- `landing.js` — humo de la página de entrada: cada distribuidora con cuadro propio
  da un número, las pendientes caen en la estimación de referencia, y no hay desborde
  horizontal ni errores de consola, a 1360 y a 390 px.
- `sin_cambios.js` — compara el motor contra el del commit anterior y exige que las
  jurisdicciones que no se tocaron den exactamente lo mismo. Necesita un segundo
  servidor en 8778 sobre una copia del build viejo; ver el encabezado del archivo.

`fuente/umbral-gume.html` es el fuente del artifact del que se construye
`calculadora/index.html`. Vive en el repositorio para no depender de un contenedor.
