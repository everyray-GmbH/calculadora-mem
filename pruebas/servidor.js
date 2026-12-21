/* El script de Apps Script corre en Google y no se puede probar hasta publicarlo, que es
   justo cuando un error sale caro. Acá se lo carga con los objetos de Google simulados y se
   comprueba lo que decide: a quién acepta, dónde deja los archivos y a quién rechaza. */
const fs = require('fs'), vm = require('vm');

function cargar(carpetaRaiz, arbol){
  const correos = [], escritos = [];
  const folder = id => ({
    getId: () => id,
    getUrl: () => "https://drive.google.com/drive/folders/" + id,
    getParents: () => { const p = arbol[id] ? [folder(arbol[id])] : []; let i = 0;
      return {hasNext: () => i < p.length, next: () => p[i++]}; },
    getFiles: () => { const n = (arbol.archivos || {})[id] || 0; let i = 0;
      return {hasNext: () => i < n, next: () => { i++; return {}; }}; },
    createFolder: n => { const id2 = "LOTE_" + n.replace(/\W+/g,"_"); arbol[id2] = id; return folder(id2); },
    createFile: b => { escritos.push({carpeta: id, nombre: b.nombre, tipo: b.tipo, bytes: b.bytes}); }
  });
  const ctx = {
    console, cache: {},
    MailApp: {getRemainingDailyQuota: () => 100, sendEmail: c => correos.push(c)},
    DriveApp: {getFolderById: id => { if(!arbol.hasOwnProperty(id) && id !== carpetaRaiz) throw new Error("no existe"); return folder(id); }},
    CacheService: {getScriptCache: () => ({__d:{}, get(k){return this.__d[k]}, put(k,v){this.__d[k]=v}})},
    ContentService: {createTextOutput: s => ({setMimeType: () => ({__json: s})}), MimeType: {JSON: 1}},
    Utilities: {formatDate: () => "2026-12-21 17.00",
      base64Decode: s => Buffer.from(s, 'base64'),
      newBlob: (b, tipo, nombre) => ({bytes: b.length, tipo, nombre})}
  };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  // Una sola caché compartida entre llamadas, como en Apps Script.
  const unaCache = {__d:{}, get(k){return this.__d[k]}, put(k,v){this.__d[k]=v}};
  ctx.CacheService.getScriptCache = () => unaCache;
  let src = fs.readFileSync(__dirname + '/../servidor/pedido.gs', 'utf8');
  src = src.replace(/^const CARPETA = "";/m, 'const CARPETA = ' + JSON.stringify(carpetaRaiz) + ';');
  vm.runInContext(src, ctx);
  return {ctx, correos, escritos};
}
const post = (ctx, d) => JSON.parse(ctx.doPost({postData:{contents: JSON.stringify(d)}}).__json);

let mal = 0;
const comp = (q, hay, esp) => { const ok = JSON.stringify(hay) === JSON.stringify(esp);
  if(!ok) mal++; console.log(`${ok ? 'ok ' : 'MAL'} ${q}` + (ok ? '' : `  → ${JSON.stringify(hay)}, esperaba ${JSON.stringify(esp)}`)); };

/* ── con Drive configurado ── */
{
  const RAIZ = "RAIZ1", arbol = {archivos:{}};
  const {ctx, correos, escritos} = cargar(RAIZ, arbol);

  comp('email solo alcanza', post(ctx, {email:"ana@alimentosdelsur.com.ar", dominio:"alimentosdelsur", archivos:0}).ok, true);
  comp('sin email se rechaza', post(ctx, {nombre:"Ana", empresa:"X"}), {ok:false, error:"datos"});
  comp('email torcido se rechaza', post(ctx, {email:"ana@@x"}), {ok:false, error:"datos"});

  const r = post(ctx, {email:"ana@alimentosdelsur.com.ar", dominio:"alimentosdelsur", archivos:2, descartados:1});
  comp('con archivos devuelve lote', typeof r.lote === 'string' && r.lote.length > 0, true);
  const cuerpo = correos[correos.length-1].body;
  comp('el correo trae la empresa del dominio', /Empresa: alimentosdelsur \(del dominio\)/.test(cuerpo), true);
  comp('el correo dice cuántas mandó', /Facturas que mandó: 2 — subiendo a Drive/.test(cuerpo), true);
  comp('el correo avisa del descartado', /Archivos que no entraron: 1/.test(cuerpo), true);
  comp('el correo trae el link', /Carpeta: https:\/\/drive\.google\.com/.test(cuerpo), true);
  comp('el html hace el link clicable', /<a href="https:\/\/drive\.google\.com[^"]*"/.test(correos[correos.length-1].htmlBody), true);

  const datos = Buffer.alloc(500*1024, 7).toString('base64');
  comp('la factura se guarda', post(ctx, {pedido:"archivo", lote:r.lote, nombre:"enero.pdf", tipo:"application/pdf", datos}), {ok:true});
  comp('quedó en el lote', escritos.length === 1 && escritos[0].carpeta === r.lote && escritos[0].nombre === "enero.pdf", true);

  /* Lo que tiene que rechazar: carpetas que no abrió este script y archivos fuera de rango. */
  arbol["AJENA"] = "OTRA_RAIZ";
  comp('carpeta de otro padre: no', post(ctx, {pedido:"archivo", lote:"AJENA", nombre:"x.pdf", datos}), {ok:false, error:"lote"});
  comp('la raíz misma: no', post(ctx, {pedido:"archivo", lote:RAIZ, nombre:"x.pdf", datos}), {ok:false, error:"lote"});
  comp('lote inventado: no', post(ctx, {pedido:"archivo", lote:"nada", nombre:"x.pdf", datos}), {ok:false, error:"lote"});
  comp('archivo vacío: no', post(ctx, {pedido:"archivo", lote:r.lote, nombre:"x.pdf", datos:""}), {ok:false, error:"vacio"});
  comp('más de 10 MB: no', post(ctx, {pedido:"archivo", lote:r.lote, nombre:"x.pdf",
    datos: "A".repeat(Math.ceil(11*1048576/0.75))}), {ok:false, error:"grande"});

  arbol.archivos[r.lote] = 15;
  comp('lote lleno: no', post(ctx, {pedido:"archivo", lote:r.lote, nombre:"x.pdf", datos}), {ok:false, error:"lleno"});

  const antes = escritos.length;
  post(ctx, {pedido:"archivo", lote:"LOTE_SIN_PADRE", nombre:"../../fuera.pdf", datos});
  comp('nada se escribió fuera del lote', escritos.length, antes);

  arbol.archivos[r.lote] = 0;
  post(ctx, {pedido:"archivo", lote:r.lote, nombre:'a/b:c*?"<>|.pdf', tipo:"text/html", datos});
  const u = escritos[escritos.length-1];
  comp('el nombre se limpia', /[\/:*?"<>|]/.test(u.nombre), false);
  comp('un tipo raro no pasa', u.tipo, "application/octet-stream");
  comp('el bot cae en la trampa', post(ctx, {email:"b@b.com", web:"spam"}), {ok:true});
  comp('y el bot no mandó correo', correos.length, 2);   // solo los dos pedidos válidos
}

/* ── sin Drive configurado: los pedidos tienen que seguir llegando ── */
{
  const {ctx, correos} = cargar("", {});
  const r = post(ctx, {email:"ana@x.com.ar", dominio:"x", archivos:3});
  comp('sin CARPETA el pedido sale igual', r.ok, true);
  comp('sin CARPETA no hay lote', r.lote, null);
  comp('y el correo lo dice', /NO SE GUARDARON: falta configurar CARPETA/.test(correos[0].body), true);
  comp('sin CARPETA no se guarda nada', post(ctx, {pedido:"archivo", lote:"X", datos:"AAAA"}), {ok:false, error:"sin carpeta"});
}

console.log(mal ? `FALLA (${mal})` : 'ok');
process.exit(mal ? 1 : 0);
