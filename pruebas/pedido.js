/* El formulario de pedido de punta a punta, con el envío interceptado: ningún correo real
   sale de acá. Comprueba que el email alcance solo, que nombre y empresa sean opcionales,
   que las facturas suban de a una después del pedido y que un archivo grande no se mande. */
const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1360,height:900}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const vistos = [];
  await p.route('**script.google.com/**', async r => {
    const d = JSON.parse(r.request().postData() || "{}");
    vistos.push(d);
    const cuerpo = d.pedido === "archivo" ? {ok:true} : {ok:true, lote:"CARPETA_DE_PRUEBA_123"};
    await r.fulfill({status:200, contentType:'application/json', body:JSON.stringify(cuerpo)});
  });
  await p.goto('http://localhost:8777/', {waitUntil:'load'});

  await p.selectOption('#dist','edenor'); await p.fill('#ars','52845450');
  await p.fill('#kwh','243667'); await p.fill('#kw','600');
  await p.evaluate(() => document.getElementById('estimate').requestSubmit());
  await p.waitForTimeout(500);
  await p.click('#btn-lead'); await p.waitForTimeout(200);

  // Sin email no sale nada.
  await p.evaluate(() => document.getElementById('pane-lead').requestSubmit());
  await p.waitForTimeout(200);
  const frenado = await p.evaluate(() => !document.getElementById('lead-err').hidden) && vistos.length === 0;
  console.log('sin email, no manda:', frenado ? 'ok' : 'MAL');

  // Tres archivos: dos chicos y uno de 12 MB que no debe viajar.
  await p.setInputFiles('#l-files', [
    {name:'enero.pdf',  mimeType:'application/pdf', buffer:Buffer.alloc(400*1024, 1)},
    {name:'febrero.pdf',mimeType:'application/pdf', buffer:Buffer.alloc(900*1024, 2)},
    {name:'enorme.pdf', mimeType:'application/pdf', buffer:Buffer.alloc(12*1024*1024, 3)}]);
  await p.waitForTimeout(300);
  /* Las filas con .nm son archivos; la última sin .nm es la nota de los que no viajan. */
  const lee = () => p.evaluate(() => ({
    arch: [...document.querySelectorAll('#l-list li')].filter(li => li.querySelector('.nm'))
            .map(li => [li.querySelector('.nm').textContent, li.className]),
    nota: [...document.querySelectorAll('#l-list li')].filter(li => !li.querySelector('.nm'))
            .map(li => li.textContent)}));
  const v1 = await lee();
  console.log('lista:', JSON.stringify(v1.arch), '· nota:', JSON.stringify(v1.nota));
  const marcado = v1.arch.filter(f => f[1] === 'mal').length === 1 && v1.nota.length === 1 && /10 MB/.test(v1.nota[0]);
  console.log('el grande queda marcado y explicado:', marcado ? 'ok' : 'MAL');

  // Quitar uno con la ×.
  await p.click('#l-list li:first-child .x'); await p.waitForTimeout(150);
  const quedan = (await lee()).arch.length;
  console.log('la × quita:', quedan === 2 ? 'ok' : 'MAL');

  // Solo email, sin nombre ni empresa.
  await p.fill('#l-email','ana@alimentosdelsur.com.ar');
  await p.evaluate(() => document.getElementById('pane-lead').requestSubmit());
  await p.waitForTimeout(1200);

  const lead = vistos.find(v => v.pedido !== 'archivo'), subidos = vistos.filter(v => v.pedido === 'archivo');
  console.log('pedido: email', lead && lead.email, '· nombre', JSON.stringify(lead && lead.nombre),
              '· dominio', lead && lead.dominio, '· archivos', lead && lead.archivos, '· descartados', lead && lead.descartados);
  console.log('subidos:', subidos.map(s => s.nombre).join(', ') || 'ninguno');
  const ok1 = lead && lead.archivos === 1 && lead.descartados === 1 && lead.dominio === 'alimentosdelsur' && lead.nombre === '';
  const ok2 = subidos.length === 1 && subidos[0].nombre === 'febrero.pdf' && subidos[0].lote === 'CARPETA_DE_PRUEBA_123'
              && subidos[0].datos && subidos[0].datos.length > 1000;
  const ok3 = subidos.every(s => !/^data:/.test(s.datos));   // base64 pelado, sin el prefijo
  const final = await p.evaluate(() => [document.getElementById('pane-done').hidden,
    document.getElementById('done-h').textContent, document.getElementById('done-p').textContent]);
  console.log('pantalla final:', JSON.stringify(final));
  const ok4 = final[0] === false && !/,\s*\./.test(final[1]) && /factura/.test(final[2]);
  /* El informe mensual: ahora vive dentro del cierre y pide solo el email. */
  const antes = vistos.length;
  await p.evaluate(() => document.getElementById('pane-inf').requestSubmit());
  await p.waitForTimeout(250);
  const inf0 = await p.evaluate(() => !document.getElementById('inf-err').hidden) && vistos.length === antes;
  console.log('informe sin email, no manda:', inf0 ? 'ok' : 'MAL');
  await p.fill('#i-email', 'juan@molinovictoria.com.ar');
  await p.evaluate(() => document.getElementById('pane-inf').requestSubmit());
  await p.waitForTimeout(800);
  const inf = vistos.find(v => v.pedido === 'informe');
  const vista = await p.evaluate(() => [document.getElementById('pane-inf').hidden,
    !document.getElementById('inf-ok').hidden]);
  console.log('informe:', inf && inf.email, '· dominio', inf && inf.dominio, '· form oculto/ok', JSON.stringify(vista));
  const ok5 = inf && inf.email === 'juan@molinovictoria.com.ar' && inf.dominio === 'molinovictoria'
              && vista[0] === true && vista[1] === true;

  /* La sección suelta ya no existe: el informe es parte del cierre. */
  const dentro = await p.evaluate(() => !document.getElementById('informe')
    && !!document.querySelector('#contact #pane-inf'));
  console.log('el informe quedó dentro del cierre:', dentro ? 'ok' : 'MAL');

  const bien = frenado && marcado && quedan === 2 && ok1 && ok2 && ok3 && ok4 && inf0 && ok5 && dentro && !errs.length;
  console.log('errores:', errs.length ? errs[0] : 'ninguno');
  console.log(bien ? 'ok' : 'FALLA');
  await b.close(); process.exit(bien ? 0 : 1);
})();
