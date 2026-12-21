/**
 * Pedidos de evaluación de mem.everyray.com.
 *
 * La página manda cada pedido con un POST. Este script arma el correo y lo envía a PARA,
 * con copia a COPIA; "Responder" le escribe al cliente.
 *
 * Si el visitante sube facturas, el script abre una subcarpeta en CARPETA y el correo lleva
 * el link. Las facturas llegan después, de a una, en POST aparte: así una subida que falla
 * cuesta un archivo y nunca el contacto. La primera vez que se publique con CARPETA cargada,
 * Google va a pedir también el permiso de Drive, además del de correo.
 *
 * Se publica desde script.google.com: Implementar > Nueva implementación > Aplicación web,
 * "Ejecutar como: yo" y "Quién tiene acceso: cualquier usuario". La dirección que termina
 * en /exec va en CONFIG.endpoint de landing/app.js. El remitente es la cuenta que lo publica.
 * Después de cambiar este archivo hay que publicar una versión nueva de la implementación.
 */
/* Carpeta de Drive donde caen las facturas que sube el visitante. Cada pedido con
   archivos abre una subcarpeta propia acá adentro y el correo lleva el link.
   Para configurarla: crear la carpeta en Drive, abrirla y copiar el id de la barra de
   direcciones (la parte después de /folders/). Si queda vacío, la página sigue andando
   y los pedidos llegan igual, pero sin archivos. */
const CARPETA = "";
const MAX_ARCHIVOS = 15;             // por pedido
const MAX_MB = 10;                   // por archivo

const PARA = "camila.mackinnon@everyray.com";
const COPIA = "iv@everyray.com";
const PRUEBAS = "jw@everyray.com";   // los pedidos marcados como prueba llegan solo acá
const MAX_POR_HORA = 40;             // freno por si alguien usa la dirección para mandar basura

/* Qué pidió el visitante: el que manda facturas es el contacto más caliente. */
const VIAS = {una: "estimación de una factura", algunas: "análisis con algunas facturas", doce: "análisis con las doce facturas"};
const TIPO = {
  ok: "cuadros propios, verificados contra facturas",
  pre: "cuadros propios, sin validar",
  ref: "estimación de referencia, sin cuadro propio",
  bloque: "sin estimación: menos de 30 kW",
  horas: "sin estimación: los kWh no cierran con los kW",
  nada: "sin estimación"
};

function doGet() {
  return salida({ok: true, servicio: "pedido-mem"});
}

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.web) return salida({ok: true});                 // campo trampa: solo lo llenan los bots
    if (d.pedido === "archivo") return salida(guardar(d));
    const falla = validar(d);
    if (falla) return salida({ok: false, error: falla});
    /* El lote lo abre el servidor, nunca la página: así nadie crea carpetas en Drive
       mandando pedidos sueltos. Se abre antes del correo para que el link viaje en él. */
    const lote = (Number(d.archivos) > 0) ? abrirLote(d) : null;
    const error = enviar(d, lote);
    if (error) return salida({ok: false, error: error});
    return salida({ok: true, lote: lote ? lote.getId() : null});
  } catch (err) {
    console.error(err);
    return salida({ok: false, error: "interno"});
  }
}

/** Lo que hace falta para aceptar un pedido. Devuelve "" si está bien. */
function validar(d) {
  const email = String(d.email || "").trim();
  /* Nombre y empresa ahora son opcionales: del estimado ya viene lo que califica al
     contacto, y pedir menos campos es justamente lo que hace que lo completen. */
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "datos";
  if (!hayCupo("correo", MAX_POR_HORA)) return "cupo";
  if (MailApp.getRemainingDailyQuota() < 2) return "cuota";
  return "";
}

/** Abre la subcarpeta de este pedido. Devuelve null si Drive no está configurado. */
function abrirLote(d) {
  if (!CARPETA) return null;
  try {
    const quien = String(d.empresa || d.dominio || "sin empresa").replace(/[^\w\sÁÉÍÓÚÜÑáéíóúüñ.-]+/g, " ").trim().slice(0, 60);
    const sello = Utilities.formatDate(new Date(), "America/Argentina/Buenos_Aires", "yyyy-MM-dd HH.mm");
    return DriveApp.getFolderById(CARPETA).createFolder(sello + " - " + (quien || "sin empresa"));
  } catch (err) {
    console.error(err);   // el pedido sale igual, sin archivos
    return null;
  }
}

/** Guarda una factura en el lote que abrió este script. */
function guardar(d) {
  if (!CARPETA) return {ok: false, error: "sin carpeta"};
  if (!hayCupo("arch", MAX_POR_HORA * MAX_ARCHIVOS)) return {ok: false, error: "cupo"};
  const id = String(d.lote || "");
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) return {ok: false, error: "lote"};
  let carpeta;
  try { carpeta = DriveApp.getFolderById(id); } catch (err) { return {ok: false, error: "lote"}; }
  /* Solo se escribe en subcarpetas directas de CARPETA, que son las que abrió abrirLote.
     Con esto un id cualquiera de Drive no sirve para dejar archivos. */
  const padres = carpeta.getParents();
  if (!padres.hasNext() || padres.next().getId() !== CARPETA) return {ok: false, error: "lote"};
  let n = 0; const hay = carpeta.getFiles();
  while (hay.hasNext() && n <= MAX_ARCHIVOS) { hay.next(); n++; }
  if (n >= MAX_ARCHIVOS) return {ok: false, error: "lleno"};
  const datos = String(d.datos || "");
  if (!datos) return {ok: false, error: "vacio"};
  if (datos.length * 0.75 > MAX_MB * 1048576) return {ok: false, error: "grande"};
  const nombre = String(d.nombre || "factura").replace(/[\\\/:*?"<>|\r\n]+/g, "_").slice(0, 120) || "factura";
  const tipo = /^(application\/pdf|image\/(jpeg|png))$/.test(String(d.tipo)) ? String(d.tipo) : "application/octet-stream";
  try {
    carpeta.createFile(Utilities.newBlob(Utilities.base64Decode(datos), tipo, nombre));
  } catch (err) {
    console.error(err);
    return {ok: false, error: "escritura"};
  }
  return {ok: true};
}

/** Arma y envía el correo. Devuelve "" si salió, o el motivo por el que no. */
function enviar(d, lote) {
  const txt = (v, n) => String(v == null ? "" : v).replace(/[\r\n\t]+/g, " ").trim().slice(0, n || 200);
  const num = v => (typeof v === "number" && isFinite(v)) ? v : null;
  const miles = v => (v < 0 ? "−" : "") + String(Math.round(Math.abs(v))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const signo = v => (v > 0 ? "+" : "") + miles(v);
  const tramo = (a, b, f) => f(a) === f(b) ? f(a) : f(a) + " a " + f(b);

  const nombre = txt(d.nombre), email = txt(d.email);
  /* Sin empresa vale el dominio del email, que casi siempre es la empresa. */
  const empresa = txt(d.empresa) || txt(d.dominio, 60) || "—";

  const dist = txt(d.distribuidora) || "—", prov = txt(d.provincia);
  const ars = num(d.ars), kwh = num(d.kwh), kw = num(d.kw), mwh = num(d.mwh), precio = num(d.precio);
  const lo = num(d.ahorroMin), hi = num(d.ahorroMax);
  const f = [];   // [etiqueta, valor]; null separa bloques
  /* El pedido chico (informe mensual de precios) viaja por el mismo canal: no trae
     factura ni estimación, y lleva su propio asunto para que se distinga de un lead. */
  const esInforme = txt(d.pedido, 10) === "informe";
  f.push(["Email", email]);
  if (nombre) f.push(["Nombre", nombre]);
  f.push(["Empresa", empresa + (txt(d.empresa) ? "" : " (del dominio)")],
         ["Qué pidió", esInforme ? "el informe mensual de precios" : (VIAS[txt(d.via, 10)] || "estimación de una factura")]);
  if (!esInforme) {
    const n = num(d.archivos) || 0, fuera = num(d.descartados) || 0;
    f.push(["Facturas que mandó", n ? n + (lote ? " — subiendo a Drive" : " — NO SE GUARDARON: falta configurar CARPETA") : "ninguna"]);
    if (fuera) f.push(["Archivos que no entraron", fuera + " (más de " + MAX_MB + " MB)"]);
    if (lote) f.push(["Carpeta", lote.getUrl()]);
  }
  f.push(null);
  f.push(["Distribuidora", dist + (prov ? " — " + prov : "")]);
  if (ars != null) f.push(["Factura del mes", "$ " + miles(ars)]);
  if (kwh != null) f.push(["Consumo del mes", miles(kwh) + " kWh"]);
  if (kw != null) f.push(["Potencia contratada", miles(kw) + " kW"]);
  if (mwh != null) f.push(["Consumo anual", miles(mwh) + " MWh"]);
  f.push(null);
  if (lo != null && hi != null) {
    let est = tramo(lo, hi, signo) + " USD por año";
    if (num(d.pctMin) != null && num(d.pctMax) != null) est += " (" + tramo(d.pctMin, d.pctMax, signo) + "% de lo que paga hoy)";
    f.push(["Estimación de la página", est]);
  }
  f.push(["Tipo de estimación", TIPO[d.tipo] || "—"]);
  if (num(d.positivos) != null && num(d.cuadros) != null) f.push(["Cuadros de referencia en positivo", d.positivos + " de " + d.cuadros]);
  if (precio != null) f.push(["Precio de contrato usado", miles(precio) + " USD/MWh"]);
  if (num(d.hoyUSDMWh) != null) f.push(["Hoy paga", miles(d.hoyUSDMWh) + " USD/MWh" + (num(d.hoyUSD) != null ? " · " + miles(d.hoyUSD) + " USD al año" : "")]);
  if (num(d.umbralMin) != null && num(d.umbralMax) != null) f.push(["Precio de equilibrio", tramo(d.umbralMin, d.umbralMax, miles) + " USD/MWh"]);
  f.push(null, ["Idioma de la página", txt(d.idioma, 5) || "—"], ["Enviado desde", txt(d.pagina, 120) || "—"]);

  const prueba = d.prueba === true;
  const asunto = (prueba ? "[PRUEBA] " : "") + (esInforme
    ? "Informe mensual: " + empresa
    : "Pedido MEM: " + empresa + " · " + dist + (kw != null ? " · " + miles(kw) + " kW" : ""));
  const cabeza = "Nuevo pedido de evaluación desde mem.everyray.com.";
  const pie = "Para contestarle, usá Responder: la respuesta le llega a " + email + ".";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const texto = cabeza + "\n\n" + f.map(r => r ? r[0] + ": " + r[1] : "").join("\n") + "\n\n" + pie;
  const html = '<div style="font:15px/1.5 Arial,sans-serif;color:#01103d"><p>' + cabeza + '</p><table cellpadding="0" cellspacing="0" style="border-collapse:collapse">' +
    f.map(r => r
      ? '<tr><td style="padding:4px 18px 4px 0;color:#0e3189;white-space:nowrap;vertical-align:top">' + esc(r[0]) + '</td><td style="padding:4px 0"><b>' +
          (/^https:\/\//.test(String(r[1])) ? '<a href="' + esc(r[1]) + '" style="color:#0064ff">abrir las facturas en Drive</a>' : esc(r[1])) + '</b></td></tr>'
      : '<tr><td colspan="2" style="padding:6px 0"><div style="border-top:1px solid #d4d4d4"></div></td></tr>').join("") +
    '</table><p style="color:#555">' + esc(pie) + '</p></div>';

  const correo = {to: prueba ? PRUEBAS : PARA, replyTo: email, name: "mem.everyray.com", subject: asunto, body: texto, htmlBody: html};
  if (!prueba && COPIA) correo.cc = COPIA;
  MailApp.sendEmail(correo);
  return "";
}

function hayCupo(que, tope) {
  const cache = CacheService.getScriptCache(), clave = que + Math.floor(Date.now() / 3600000);
  const n = Number(cache.get(clave) || 0);
  if (n >= tope) return false;
  cache.put(clave, String(n + 1), 3700);
  return true;
}

function salida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Para correr una vez desde el editor: pide el permiso de envío y manda una prueba a PRUEBAS. */
function probar() {
  const error = enviar({prueba: true, nombre: "Ana Pérez", empresa: "Alimentos del Sur S.A.", email: "ana.perez@example.com",
    via: "doce", archivos: 12, descartados: 1, distribuidora: "EDENOR", provincia: "CABA y GBA norte/oeste", tipo: "ok",
    ars: 52845450, kwh: 243667, kw: 600, mwh: 2924, precio: 60, ahorroMin: 59500, ahorroMax: 64500, pctMin: 13, pctMax: 15,
    hoyUSDMWh: 151, hoyUSD: 442000, umbralMin: 76, umbralMax: 77, idioma: "es", pagina: "prueba desde el editor"}, null);
  console.log(error ? "No salió: " + error : "Prueba enviada a " + PRUEBAS);
}
