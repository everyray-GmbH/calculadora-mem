/* Humo de la pagina de entrada: que cada camino funcione, que las distribuidoras con
   cuadro propio den un numero y las pendientes caigan en la estimacion de referencia,
   y que no haya desborde horizontal ni errores de consola. */
const {chromium} = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch(); let mal = 0;
  for(const w of [1360, 390]){
    const p = await b.newPage({viewport:{width:w, height:900}});
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://localhost:8777/', {waitUntil:'load'});
    for(const [d, propio] of [["epec",true],["edenor",true],["emsa",false]]){
      await p.selectOption('#dist', d);
      await p.fill('#ars','52845450'); await p.fill('#kwh','243667'); await p.fill('#kw','600');
      await p.evaluate(() => document.getElementById('estimate').requestSubmit());
      await p.waitForTimeout(600);
      const r = await p.evaluate(() => ({
        mega: document.querySelector('#res-top .mega').innerText.replace(/\n/g,' '),
        ref: document.querySelectorAll('.pt').length > 0}));
      const ok = r.mega.length > 3 && r.ref === !propio;
      if(!ok) mal++;
      console.log(`${w}px ${d.padEnd(7)} ${ok ? 'ok ' : 'MAL'} ${r.ref ? '(referencia)' : '(cuadro propio)'} ${r.mega}`);
    }
    const des = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if(des > 0 || errs.length) mal++;
    console.log(`  ${w}px desborde ${des} · errores ${errs.length ? errs[0] : 'ninguno'}`);
    await p.close();
  }
  await b.close();

  /* Dos funciones con el mismo nombre no dan error: la segunda pisa a la primera y algo
     deja de andar sin que nadie se entere. Pasó con leer(), que lee un campo del formulario
     y quedó tapada por una que leia archivos. */
  const fuente = fs.readFileSync(__dirname + '/../landing/app.js', 'utf8');
  const vistos = new Map();
  for(const m of fuente.matchAll(/^function\s+([A-Za-z_$][\w$]*)\s*\(/gm))
    vistos.set(m[1], (vistos.get(m[1]) || 0) + 1);
  const repes = [...vistos].filter(([, n]) => n > 1).map(([n]) => n);
  if(repes.length) mal++;
  console.log('funciones repetidas en app.js:', repes.length ? repes.join(', ') : 'ninguna');

  console.log(mal ? 'FALLA' : 'ok');
  process.exit(mal ? 1 : 0);
})();
