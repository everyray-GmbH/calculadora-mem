/* EDESA Salta: el motor tiene que reproducir la suma de los seis cargos tarifarios de las
   trece facturas reales de un usuario de 275 kW en Tarifa 5 BT Mediana Demanda. */
const {chromium} = require('playwright');
const fs = require('fs');
(async () => {
  const ms = JSON.parse(fs.readFileSync(__dirname + '/edesa_facturas.json'));
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8777/calculadora/', {waitUntil:'load'});
  await p.waitForTimeout(400);
  const r = await p.evaluate(ms => ms.map(m => {
    const c = cuadro("edesa", m.periodo, "T5BTMD"), pr = (12/365)*m.dias;
    const q = a => a[0]*pr + a[1]*m.contrPta*pr + a[2]*Math.max(m.contrCap, m.potRegMax)*pr
                 + a[3]*m.kwhPico + a[4]*m.kwhResto + a[5]*m.kwhValle;
    return {per:m.periodo, modelo:q(c.p), real:m.subtotal, peaje:q(c.j)};
  }), ms);
  let acum = 0, sr = 0, sp = 0;
  for(const x of r){ acum += Math.abs(x.modelo - x.real); sr += x.real; sp += x.peaje;
    console.log(`${x.per.padEnd(8)} modelo ${x.modelo.toLocaleString('es',{maximumFractionDigits:0}).padStart(14)}` +
      ` · factura ${x.real.toLocaleString('es',{maximumFractionDigits:0}).padStart(14)}` +
      ` · dif ${(x.modelo-x.real).toFixed(2).padStart(8)} · peaje ${(100*x.peaje/x.real).toFixed(1).padStart(5)}%`); }
  const pct = 100*acum/sr;
  console.log(`\nEDESA · ${r.length} facturas · desvio ${pct.toFixed(6)}%`);
  console.log(`peaje anual sin impuestos: ${sp.toLocaleString('es',{maximumFractionDigits:0})} $ (${(100*sp/sr).toFixed(1)}% del pleno)`);
  console.log('errores:', errs.length ? errs[0] : 'ninguno');
  const ok = pct < 0.0001 && !errs.length;
  console.log(ok ? 'ok' : 'FALLA');
  await b.close(); process.exit(ok ? 0 : 1);
})();
