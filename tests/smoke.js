// Prueba rápida: abre el sitio, recorre las rutas principales y los ensayos, y falla si hay errores de JavaScript
// o preguntas repetidas dentro de una misma prueba. Uso: npm test
const {chromium}=require('playwright'); const path=require('path');
(async()=>{
  const b=await chromium.launch(); const pg=await b.newPage(); const errs=[];
  pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+path.join(__dirname,'..','cuaderno','index.html'));
  const routes=['#inicio','#ensayos','#cl-ensayos','#m2-ensayos','#bio-ensayos','#ens-m1-1','#ens-cl-5','#ens-m2-5','#ens-bio-5','#privacidad','#terminos'];
  for(const h of routes){await pg.evaluate(x=>location.hash=x,h); await pg.waitForTimeout(150);
    const len=await pg.evaluate(()=>(document.querySelector('main')||document.body).innerText.length);
    if(len<100) errs.push('ruta vacía: '+h)}
  const rep=await pg.evaluate(()=>{const out=[];for(const id of ['cl','m2','bio']){const E=ENS[id];if(!E){out.push('falta '+id);continue}
    if(E.ensayos.length<5) out.push(id+': solo '+E.ensayos.length+' ensayos');
    const seen=new Set();E.ensayos.forEach(e=>e.qs.forEach(q=>{if(seen.has(q.p)) out.push(id+' repetida: '+q.p.replace(/<[^>]+>/g,'').slice(-80));seen.add(q.p)}))}return out});
  errs.push(...rep);
  await b.close();
  if(errs.length){console.error('FALLÓ:\n'+errs.join('\n'));process.exit(1)}
  console.log('OK: '+routes.length+' rutas y ensayos sin errores ni repetidas');
})();
