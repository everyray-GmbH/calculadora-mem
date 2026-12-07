/**
 * Pedidos de evaluación de mem.everyray.com.
 *
 * La página manda cada pedido con un POST. Este script arma el correo y lo envía a PARA,
 * con copia a COPIA; "Responder" le escribe al cliente. No guarda nada.
 *
 * Se publica desde script.google.com: Implementar > Nueva implementación > Aplicación web,
 * "Ejecutar como: yo" y "Quién tiene acceso: cualquier usuario". La dirección que termina
 * en /exec va en CONFIG.endpoint de landing/app.js. El remitente es la cuenta que lo publica.
 * Después de cambiar este archivo hay que publicar una versión nueva de la implementación.
 */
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
    const error = enviar(d);
    return salida(error ? {ok: false, error: error} : {ok: true});
  } catch (err) {
    console.error(err);
    return salida({ok: false, error: "interno"});
  }
}

/** Arma y envía el correo. Devuelve "" si salió, o el motivo por el que no. */
function enviar(d) {
  const txt = (v, n) => String(v == null ? "" : v).replace(/[\r\n\t]+/g, " ").trim().slice(0, n || 200);
  const num = v => (typeof v === "number" && isFinite(v)) ? v : null;
  const miles = v => (v < 0 ? "−" : "") + String(Math.round(Math.abs(v))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const signo = v => (v > 0 ? "+" : "") + miles(v);
  const tramo = (a, b, f) => f(a) === f(b) ? f(a) : f(a) + " a " + f(b);

  const nombre = txt(d.nombre), empresa = txt(d.empresa), email = txt(d.email);
  if (!nombre || !empresa || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "datos";
  if (!hayCupo()) return "cupo";
  if (MailApp.getRemainingDailyQuota() < 2) return "cuota";

  const dist = txt(d.distribuidora) || "—", prov = txt(d.provincia);
  const ars = num(d.ars), kwh = num(d.kwh), kw = num(d.kw), mwh = num(d.mwh), precio = num(d.precio);
  const lo = num(d.ahorroMin), hi = num(d.ahorroMax);
  const f = [];   // [etiqueta, valor]; null separa bloques
  /* El pedido chico (informe mensual de precios) viaja por el mismo canal: no trae
     factura ni estimación, y lleva su propio asunto para que se distinga de un lead. */
  const esInforme = txt(d.pedido, 10) === "informe";
  f.push(["Nombre", nombre], ["Empresa", empresa], ["Email", email],
         ["Qué pidió", esInforme ? "el informe mensual de precios" : (VIAS[txt(d.via, 10)] || "estimación de una factura")]);
  if (!esInforme) f.push(["Tiene sus 12 facturas a mano", d.facturas ? "sí" : "no"]);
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
      ? '<tr><td style="padding:4px 18px 4px 0;color:#0e3189;white-space:nowrap;vertical-align:top">' + esc(r[0]) + '</td><td style="padding:4px 0"><b>' + esc(r[1]) + '</b></td></tr>'
      : '<tr><td colspan="2" style="padding:6px 0"><div style="border-top:1px solid #d4d4d4"></div></td></tr>').join("") +
    '</table><p style="color:#555">' + esc(pie) + '</p></div>';

  const correo = {to: prueba ? PRUEBAS : PARA, replyTo: email, name: "mem.everyray.com", subject: asunto, body: texto, htmlBody: html};
  if (!prueba && COPIA) correo.cc = COPIA;
  MailApp.sendEmail(correo);
  return "";
}

function hayCupo() {
  const cache = CacheService.getScriptCache(), clave = "hora" + Math.floor(Date.now() / 3600000);
  const n = Number(cache.get(clave) || 0);
  if (n >= MAX_POR_HORA) return false;
  cache.put(clave, String(n + 1), 3700);
  return true;
}

function salida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Para correr una vez desde el editor: pide el permiso de envío y manda una prueba a PRUEBAS. */
function probar() {
  const error = enviar({prueba: true, nombre: "Ana Pérez", empresa: "Alimentos del Sur S.A.", email: "ana.perez@example.com",
    via: "doce", facturas: true, distribuidora: "EDENOR", provincia: "CABA y GBA norte/oeste", tipo: "ok",
    ars: 52845450, kwh: 243667, kw: 600, mwh: 2924, precio: 60, ahorroMin: 59500, ahorroMax: 64500, pctMin: 13, pctMax: 15,
    hoyUSDMWh: 151, hoyUSD: 442000, umbralMin: 76, umbralMax: 77, idioma: "es", pagina: "prueba desde el editor"});
  console.log(error ? "No salió: " + error : "Prueba enviada a " + PRUEBAS);
}
