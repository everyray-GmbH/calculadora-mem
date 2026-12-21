/* EPE Santa Fe: el motor tiene que reproducir el subtotal de energia de las doce facturas
   reales de un gran usuario de Tarifa 2M32. Cuatro cargos de potencia, dos de ellos
   prorrateados por dia y dos no, mas la bonificacion del 3,75% por factor de potencia. */
const {chromium} = require('playwright');
const fs = require('fs');
(async () => {
  const ms = JSON.parse(fs.readFileSync(__dirname + '/epe_facturas.json'));
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8777/calculadora/', {waitUntil:'load'});
  await p.waitForTimeout(400);
  const r = await p.evaluate(ms => ms.map(m => {
    const c = cuadro("epe", m.periodo, "2M32"), pr = (12/365)*m.dias;
    const fe = (m.tgfi > 0 && m.tgfi <= 0.328) ? 1 - 0.0375 : 1;
    const q = a => a[0] + a[1]*Math.max(m.convP, m.regP)*pr + a[2]*Math.max(m.convFP, m.regFP)*pr
                 + a[3]*m.regP + (a[4]*m.kwhPico + a[5]*m.kwhResto + a[6]*m.kwhValle)*fe;
    return {per:m.periodo, modelo:q(c.p), real:m.subtotalEnergia, peaje:q(c.j)};
  }), ms);
  let acum = 0, sr = 0, sp = 0;
  for(const x of r){ acum += Math.abs(x.modelo - x.real); sr += x.real; sp += x.peaje;
    console.log(`${x.per.padEnd(8)} modelo ${x.modelo.toLocaleString('es',{maximumFractionDigits:0}).padStart(14)}` +
      ` · factura ${x.real.toLocaleString('es',{maximumFractionDigits:0}).padStart(14)}` +
      ` · dif ${(x.modelo-x.real).toFixed(2).padStart(9)}`); }
  const pct = 100*acum/sr;
  console.log(`\nEPE · ${r.length} facturas · desvio ${pct.toFixed(6)}%`);
  console.log(`peaje anual sin impuestos: ${sp.toLocaleString('es',{maximumFractionDigits:0})} $  (${(100*sp/sr).toFixed(1)}% del servicio pleno)`);
  console.log('errores:', errs.length ? errs[0] : 'ninguno');
  const ok = pct < 0.0001 && !errs.length;
  console.log(ok ? 'ok' : 'FALLA');
  await b.close(); process.exit(ok ? 0 : 1);
})();
