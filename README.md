# mem.everyray.com

Sitio público de everyray para empresas de Argentina que quieren comprar su energía eléctrica
en el Mercado Eléctrico Mayorista en lugar de a su distribuidora. Dos páginas:

| Dirección | Qué es |
|---|---|
| **https://mem.everyray.com/** | Página de entrada. Con tres números de una factura estima el ahorro para las 31 distribuidoras y lleva al pedido de evaluación. Español, inglés y alemán. |
| **https://mem.everyray.com/calculadora/** | La calculadora detallada: doce facturas, reconstrucción concepto por concepto y precio de contrato de indiferencia. |

Se sirve con GitHub Pages y se enlaza desde el sitio de Webflow. El sitio principal no lo
contiene: lo referencia.

## Cómo funciona

**Página de entrada.** El visitante elige su distribuidora y copia el total, los kWh y los kW
de una factura. Para las ocho distribuidoras con cuadros cargados, la página corre la misma
estimación de una factura que la calculadora. Para las otras 23 corre esa factura contra los
ocho cuadros de peaje cargados y muestra el rango: es una estimación de referencia, y la
página lo dice. El ancho del rango es el argumento para pedir la evaluación.

**Calculadora.** El visitante carga las doce últimas facturas y la página reconstruye cada
una desde el cuadro tarifario, calcula el peaje que pagaría como Gran Usuario del MEM y
despeja el **precio de contrato de indiferencia**: el valor en USD/MWh por debajo del cual
pasarse al mercado conviene.

Tres distribuidoras están verificadas contra facturas reales y cinco tienen cuadros propios
pendientes de validar. Las dos páginas lo muestran.

Los casos de ejemplo son **inventados**. No corresponden a ningún cliente: el consumo está
construido a mano y el importe facturado sale de aplicarle el cuadro tarifario real más una
fracción de cargos regulatorios típica. El "42%" de la página de entrada es agosto de 2026
de ese ejemplo; el promedio de sus doce meses es 14%, y la página lo aclara.

## Estructura

| Archivo | Qué es |
|---|---|
| `index.html` | La página de entrada, ya armada. No se edita a mano. |
| `landing/plantilla.html` | Su documento: estructura, estilos y textos en español. |
| `landing/app.js` | Lo que ve el visitante, los textos en inglés y alemán y la configuración. |
| `construir_landing.py` | Arma `index.html` con la plantilla, `app.js` y el motor de la calculadora. |
| `calculadora/index.html` | La calculadora. Un solo archivo; de acá sale el motor de cálculo. |
| `construir.py` | Regenera la calculadora desde el artifact de trabajo. |
| `img/` | Fotos y logo de la página de entrada. |
| `CNAME` | El dominio de GitHub Pages. Cambiar acá si se mueve de subdominio. |
| `.nojekyll` | Evita que Pages procese el repo con Jekyll. |

## Cómo actualizar

El motor (cuadros tarifarios, precios del MEM, reglas) vive en un solo lugar: la calculadora.
La página de entrada lo copia al armarse.

**Cuadros tarifarios o reglas nuevas.** La calculadora sale del artifact donde se mantiene:

```
python3 construir.py <artifact.html> calculadora/index.html "https://mem.everyray.com/calculadora/"
python3 construir_landing.py
git commit -am "Actualiza cuadros tarifarios" && git push
```

`construir.py` envuelve el artifact en un documento HTML completo. Hace falta porque el
archivo del artifact no trae `<!doctype>`, `<head>` ni `<body>` —el runtime de artifacts se
los agrega— y servido tal cual el navegador lo abre en quirks mode.

**Textos o diseño de la página de entrada.** Se editan `landing/plantilla.html` (español) y
`landing/app.js` (inglés, alemán y los textos del resultado), y después:

```
python3 construir_landing.py
```

El script avisa si a un texto le falta la traducción.

## Configuración de la página de entrada

Al principio de `landing/app.js`, en `CONFIG`:

- `correo`: a quién le llega el pedido de evaluación.
- `endpoint`: dirección de un servicio de formularios que acepte un POST con JSON. Vacío, la
  página abre el programa de correo del visitante con el mensaje ya escrito, y no hay
  registro de los pedidos que no se llegan a enviar.
- `condiciones`: plazo y honorario de la evaluación, por idioma. Vacío, no se muestra nada.
- `agenda`: link para agendar una primera llamada. Vacío, no se muestra el botón.

El idioma por defecto es español. `?lang=en` y `?lang=de` abren la página en inglés o alemán,
y el conmutador recuerda la elección del visitante.

## Pendiente

- Dos correcciones hechas en `calculadora/index.html` tienen que pasar también al artifact,
  o se pierden la próxima vez que se regenere: las tres filas del cuadro de EDESAL con un
  dígito de más (MT13,2 <300 kW en nov-25 y dic-25, MT33G Riego <300 kW en dic-25) y el
  campo `potContratadaPunta` en `estimar` y `completarAno`, que usa Energía San Juan.
- Decidir `endpoint`, `condiciones` y `agenda`.
- El "42%" del título se apoya en el ejemplo modelado. Conviene respaldarlo con una factura
  real antes de usarlo en campañas.
