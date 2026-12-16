/* El factor de potencia se agrego para EPEC, pero toca montos() que usan todas las
   jurisdicciones. Esta prueba corre el motor viejo y el nuevo sobre los mismos datos
   y exige que las demas distribuidoras den exactamente lo mismo. */
const {chromium} = require('playwright');
const CASOS = [
  ["edenor","T3S",{kwhPico:30729,kwhResto:84685,kwhValle:25118,potContratada:750,potRegFP:476}],
  ["edesal","MT132R_ge",{kwhPico:30729,kwhResto:84685,kwhValle:25118,potContratada:750,potRegPico:476,potRegFP:476,dias:31}],
  ["edesur","T3S",{kwhPico:30729,kwhResto:84685,kwhValle:25118,potContratada:750,potRegFP:476}],
];
const leer = async (url) => {
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url, {waitUntil:'load'}); await p.waitForTimeout(400);
  const r = await p.evaluate(cs => cs.map(([j, cat, m]) => {
    const out = {};
    for(const per of Object.keys(JUR[j].vig)){
      const c = cuadro(j, per, cat);
      if(!c) continue;
      const q = (a) => a[1]*(m.potContratada||0) + a[2]*(m.potRegPico||m.potRegFP||0)
        + a[3]*m.kwhPico + a[4]*m.kwhResto + a[5]*m.kwhValle + a[0];
      out[per] = [+q(c.p).toFixed(4), +q(c.j).toFixed(4)];
    }
    return {j, out};
  }), CASOS);
  await b.close(); return {r, errs};
};
(async () => {
  const A = await leer('http://localhost:8778/calculadora/');
  const B = await leer('http://localhost:8777/calculadora/');
  let mal = 0;
  for(let i = 0; i < A.r.length; i++){
    const a = A.r[i].out, b = B.r[i].out, pers = Object.keys(a);
    const d = pers.filter(k => !b[k] || a[k][0] !== b[k][0] || a[k][1] !== b[k][1]);
    console.log(`${A.r[i].j.padEnd(8)} ${pers.length} periodos · ${d.length ? 'CAMBIO en ' + d.join(',') : 'identico'}`);
    mal += d.length;
  }
  console.log('errores de consola:', B.errs.length ? B.errs[0] : 'ninguno');
  console.log(mal ? 'FALLA: el motor cambio para otra jurisdiccion' : 'ok: las demas jurisdicciones no se movieron');
  process.exit(mal ? 1 : 0);
})();
