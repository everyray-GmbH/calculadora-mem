/* EPEC: el motor tiene que reproducir el "NETO EPEC CONSUMO ENERGIA" de las doce
   facturas reales de un gran usuario de media tension, con desvio cercano a cero. */
const {chromium} = require('playwright');
const fs = require('fs');
(async () => {
  const ms = JSON.parse(fs.readFileSync(__dirname + '/epec_facturas.json'));
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8777/calculadora/', {waitUntil:'load'});
  await p.waitForTimeout(400);
  const r = await p.evaluate(ms => ms.map(m => {
    const c = cuadro("epec", m.periodo, "T3MT"), f = 0.95/m.cosfi;
    const q = a => a[1]*m.potFacFP + a[2]*m.potFacPico
                 + a[3]*m.kwhPico + a[4]*m.kwhResto + a[5]*m.kwhValle;
    return {per:m.periodo, modelo:q(c.p), real:m.netoEnergia, peaje:q(c.j)*f};
  }), ms);
  let acum = 0, sr = 0;
  for(const x of r){ acum += Math.abs(x.modelo - x.real); sr += x.real; }
  const pct = 100*acum/sr;
  console.log(`EPEC · ${r.length} facturas · desvio ${pct.toFixed(6)}%`);
  console.log('errores:', errs.length ? errs[0] : 'ninguno');
  const ok = pct < 0.0001 && !errs.length;
  console.log(ok ? 'ok' : 'FALLA');
  await b.close(); process.exit(ok ? 0 : 1);
})();
