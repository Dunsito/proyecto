// Prueba rápida: abre el sitio, recorre las rutas principales y los ensayos, y falla si hay errores de JavaScript
// o preguntas repetidas dentro de una misma prueba. Uso: npm test
const {chromium}=require('playwright'); const path=require('path');
const BIO_HUELLA=2689711604;  /* huella de los ensayos de Biología publicados (nov 2026, remodelados al estilo PAES real). Si cambia a propósito, actualízala */
(async()=>{
  const b=await chromium.launch(); const pg=await b.newPage(); const errs=[];
  /* La prueba recorre el sitio sin cuentas, sin importar lo que diga config.js */
  await pg.addInitScript(()=>{let c;Object.defineProperty(window,'PAES_CONFIG',{configurable:true,get(){return c},set(v){c=Object.assign({},v,{supabaseUrl:'',exigirCuenta:'no',ensayosIA:'no'})}})});
  pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+path.join(__dirname,'..','cuaderno','index.html'));
  const routes=['#inicio','#ensayos','#cl-ensayos','#m2-ensayos','#bio-ensayos','#his-ensayos','#fis-ensayos','#qui-ensayos','#ens-m1-1','#ens-cl-5','#ens-m2-5','#ens-bio-5','#ens-his-5','#ens-fis-5','#ens-qui-5','#his','#fis','#privacidad','#terminos'];
  for(const h of routes){await pg.evaluate(x=>location.hash=x,h); await pg.waitForTimeout(150);
    const len=await pg.evaluate(()=>(document.querySelector('main')||document.body).innerText.length);
    if(len<100) errs.push('ruta vacía: '+h)}
  const rep=await pg.evaluate(()=>{const out=[];for(const id of ['cl','m2','bio','his','fis','qui']){const E=ENS[id];if(!E){out.push('falta '+id);continue}
    if(E.ensayos.some(e=>e.qs.length!==E.ensayos[0].qs.length)) out.push(id+': ensayos de distinto largo');
    E.ensayos.forEach(e=>e.qs.forEach((q,i)=>{if(!q||!Array.isArray(q.o)||q.o.length<4||!(q.c>=0&&q.c<q.o.length)) out.push(id+' pregunta mala en '+e.id+' #'+(i+1))}));
    if(E.ensayos.length<5) out.push(id+': solo '+E.ensayos.length+' ensayos');
    const seen=new Set();E.ensayos.forEach(e=>e.qs.forEach(q=>{if(seen.has(q.p)) out.push(id+' repetida: '+q.p.replace(/<[^>]+>/g,'').slice(-80));seen.add(q.p)}))}return out});
  errs.push(...rep);
  /* Dentro de un ensayo no se repite la misma pregunta con otros números (Lectora se excluye: varias preguntas por texto) */
  const mol=await pg.evaluate(()=>{const o=[];for(const pid of ['m2','bio','fis','qui','his'])ENS[pid].ensayos.forEach(e=>{const m=new Set();e.qs.forEach((q,i)=>{const k=moldeOf(q);if(m.has(k))o.push(e.id+' #'+(i+1));m.add(k)})});return o});
  if(mol.length) errs.push('preguntas del mismo molde dentro de un ensayo: '+mol.slice(0,8).join(', '));
  /* Crea tu ensayo: arma uno, abre el examen y queda guardado */
  await pg.evaluate(()=>{location.hash='#his-crear'}); await pg.waitForTimeout(200);
  await pg.evaluate(()=>document.getElementById('crGo').click()); await pg.waitForTimeout(1800);  // pantalla de carga de 1,3 s
  const cr=await pg.evaluate(()=>({h:location.hash,n:ensView&&ensView.e.qs.length}));
  if(cr.h!=='#ens-hisx-1'||cr.n!==20) errs.push('Crea tu ensayo no funcionó: '+JSON.stringify(cr));
  /* El aviso de bienvenida aparece al entrar y solo una vez por visita */
  await pg.evaluate(()=>{sessionStorage.removeItem('paes:bienvenida');location.hash='#m1';location.reload()}); await pg.waitForTimeout(700);
  const av1=await pg.evaluate(()=>!!document.querySelector('.welcome .w-count'));
  if(!av1) errs.push('no aparece el aviso de bienvenida');
  await pg.evaluate(()=>{const x=document.querySelector('.welcome-x');if(x) x.click()});
  await pg.reload(); await pg.waitForTimeout(700);
  if(await pg.evaluate(()=>!!document.querySelector('.welcome'))) errs.push('el aviso de bienvenida se repite en la misma visita');
  /* Panel "Tu resumen": columna derecha en PC y tarjetas en celular, sin desbordar la pantalla */
  await pg.setViewportSize({width:1366,height:800}); await pg.evaluate(()=>{location.hash='#m2'}); await pg.waitForTimeout(150);
  const rail=await pg.evaluate(()=>{const r=document.getElementById('rail');return r&&getComputedStyle(r).display!=='none'&&r.querySelectorAll('.rs-card').length});
  if(!(rail>=3)) errs.push('el panel "Tu resumen" no aparece en PC');
  await pg.setViewportSize({width:375,height:800}); await pg.waitForTimeout(150);
  const movil=await pg.evaluate(()=>({strip:document.querySelectorAll('.rs-strip .rs-card').length,ancho:document.documentElement.scrollWidth}));
  if(movil.strip<3) errs.push('faltan las tarjetas de resumen en celular');
  if(movil.ancho>375) errs.push('en celular la página se sale de la pantalla ('+movil.ancho+' px)');
  /* La rueda del mouse baja la página aunque el cursor esté sobre el menú o el panel derecho (no se traba) */
  for(const [w,h] of [[1366,768],[1920,1080]]){
    await pg.setViewportSize({width:w,height:h}); await pg.evaluate(()=>{location.hash='#t-ecuaciones'}); await pg.waitForTimeout(250);
    for(const sel of ['#side','#rail']){
      await pg.evaluate(()=>window.scrollTo(0,0)); const box=await pg.locator(sel).boundingBox(); if(!box) continue;
      await pg.mouse.move(box.x+box.width/2,Math.min(box.y+200,h-50));
      for(let i=0;i<8;i++){await pg.mouse.wheel(0,400); await pg.waitForTimeout(40)}
      await pg.waitForTimeout(250);
      const y=await pg.evaluate(()=>window.scrollY);
      if(y<1500) errs.push(`la rueda se traba sobre ${sel} en ${w}x${h} (bajó solo ${Math.round(y)} px)`);
    }
  }
  /* Los ensayos de Biología ya publicados no deben cambiar (la gente puede tenerlos a medias). */
  const huella=await pg.evaluate(()=>{let h=2166136261;for(const e of ENS.bio.ensayos)for(const q of e.qs){const s=q.p+'|'+q.o[q.c||0];for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}}return h>>>0});
  if(huella!==BIO_HUELLA) errs.push('cambiaron los ensayos de Biología (huella '+huella+')');
  await b.close();
  if(errs.length){console.error('FALLÓ:\n'+errs.join('\n'));process.exit(1)}
  console.log('OK: '+routes.length+' rutas y ensayos sin errores ni repetidas');
})();
