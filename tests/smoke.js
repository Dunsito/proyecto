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
  const routes=['#inicio','#ensayos','#cl-ensayos','#m2-ensayos','#bio-ensayos','#his-ensayos','#fis-ensayos','#qui-ensayos','#ens-m1-1','#ens-cl-5','#ens-m2-5','#ens-bio-5','#ens-his-5','#ens-fis-5','#ens-qui-5','#his','#fis','#privacidad','#terminos','#me-alcanza','#desafio'];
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
  /* ¿Me alcanza? y Desafío diario: sin cuenta, todo en el dispositivo y sin pedir nada a internet */
  {
    const pg2=await b.newPage({viewport:{width:375,height:800}}), url='file://'+path.join(__dirname,'..','cuaderno','index.html'), ext=[];
    await pg2.addInitScript(()=>{let c;Object.defineProperty(window,'PAES_CONFIG',{configurable:true,get(){return c},set(v){c=Object.assign({},v,{supabaseUrl:'',exigirCuenta:'todo',ensayosIA:'no'})}})});  // 'todo': aun así deben ser libres
    const carr=require('fs').readFileSync(path.join(__dirname,'..','static','carreras.json'),'utf8');
    await pg2.addInitScript(j=>{const f=window.fetch;window.fetch=(u,...a)=>/carreras\.json/.test(String(u))?Promise.resolve(new Response(j,{status:200,headers:{'Content-Type':'application/json'}})):f(u,...a)},carr);
    pg2.on('pageerror',e=>errs.push('pág. nueva: '+e.message));
    pg2.on('request',r=>{if(!/^(file|data|blob):/.test(r.url())) ext.push(r.method()+' '+r.url())});
    const ir=async h=>{await pg2.goto(url+h); await pg2.reload(); await pg2.waitForTimeout(500)};
    await pg2.goto(url); await pg2.evaluate(()=>localStorage.clear());
    /* portada: bloque destacado y menú */
    await ir('#');
    const por=await pg2.evaluate(()=>({n:document.querySelectorAll('.lp-promo .lp-pr').length,nav:!!document.querySelector('#tbNav .tbn-alc')&&!!document.querySelector('#tbNav .tbn-des')}));
    if(por.n!==2||!por.nav) errs.push('portada sin las tarjetas o el menú de las funciones nuevas: '+JSON.stringify(por));
    /* Desafío: la misma pregunta para la misma fecha, y la prueba rota día a día */
    await ir('#desafio');
    const ids=await pg2.evaluate(()=>{const f=d=>desafioDe(d);const dias=[...Array(14)].map((_,i)=>new Date(Date.UTC(2026,11,11+i)).toISOString().slice(0,10));
      return {a:f('2026-12-11').id,b:f('2026-12-11').id,c:f('2026-12-12').id,pruebas:new Set(dias.slice(0,7).map(d=>f(d).p.id)).size,hoy:desafioDe(hoyCL()).id}});
    if(ids.a!==ids.b) errs.push('el desafío cambia para la misma fecha');
    if(ids.a===ids.c) errs.push('el desafío no cambia de un día a otro');
    if(ids.pruebas<6) errs.push('el desafío no rota las pruebas ('+ids.pruebas+' en 7 días)');
    await pg2.reload(); await pg2.waitForTimeout(400);
    if(await pg2.evaluate(()=>desafioDe(hoyCL()).id)!==ids.hoy) errs.push('el desafío de hoy cambió al recargar');
    await pg2.click('#desCard .opt'); await pg2.waitForTimeout(200);
    const r1=await pg2.evaluate(()=>({fb:!!document.querySelector('#desCard .feedback'),g:JSON.parse(localStorage.getItem('paes:desafio')),txt:document.getElementById('desRacha').innerText,dis:document.querySelectorAll('#desCard .opt:disabled').length}));
    if(!r1.fb||r1.g.racha!==1||!/1 día de racha/.test(r1.txt)||r1.dis<4) errs.push('el desafío no registró la respuesta: '+JSON.stringify(r1));
    /* racha: ayer + hoy = 5 días seguidos; responder dos veces el mismo día no suma */
    await pg2.evaluate(()=>{const ayer=new Date((diaNum(hoyCL())-1)*864e5).toISOString().slice(0,10);localStorage.setItem('paes:desafio',JSON.stringify({ult:ayer,racha:4,rec:4}))});
    await pg2.reload(); await pg2.waitForTimeout(400);
    await pg2.click('#desCard .opt'); await pg2.waitForTimeout(200);
    await pg2.reload(); await pg2.waitForTimeout(400);
    const r2=await pg2.evaluate(()=>({g:JSON.parse(localStorage.getItem('paes:desafio')),dis:document.querySelectorAll('#desCard .opt:disabled').length}));
    if(r2.g.racha!==5||r2.g.rec!==5||r2.dis<4) errs.push('la racha no sumó bien: '+JSON.stringify(r2));
    await pg2.evaluate(()=>localStorage.setItem('paes:desafio',JSON.stringify({ult:'2020-01-01',racha:9,rec:9})));
    await pg2.reload(); await pg2.waitForTimeout(400);
    if(!/Empieza tu racha/.test(await pg2.evaluate(()=>document.getElementById('desRacha').innerText))) errs.push('una racha vieja no volvió a cero');
    /* Compartir: usa el menú de compartir si existe y el texto no lleva datos personales */
    await pg2.evaluate(()=>{window.__t=null;navigator.share=async o=>{window.__t=o.text}});
    await pg2.evaluate(()=>localStorage.setItem('paes:desafio',JSON.stringify({ult:hoyCL(),racha:5,rec:5,hoy:{f:hoyCL(),a:0}})));
    await pg2.reload(); await pg2.waitForTimeout(400);
    await pg2.evaluate(()=>{window.__t=null;navigator.share=async o=>{window.__t=o.text}}); await pg2.click('#desShare'); await pg2.waitForTimeout(100);
    const txt=await pg2.evaluate(()=>window.__t);
    if(txt!=='🔥 Racha de 5 días en el Desafío diario de DalePAES · dalepaes.online/desafio') errs.push('texto de compartir inesperado: '+txt);
    /* ¿Me alcanza?: calcula con el mismo ponderado de Mi meta y lista carreras */
    await pg2.evaluate(()=>localStorage.setItem('paes:alcanza',JSON.stringify({nem:750,rk:780,cl:700,m1:720,m2:650,cien:640})));
    await ir('#me-alcanza'); await pg2.waitForSelector('.alc-row',{timeout:5000});
    const al=await pg2.evaluate(()=>{
      const s=alcGet(), c=CARR.c.find(x=>x.his===0&&x.m2>0&&x.cien>0&&x.esp===0&&x.corte>=100), r=alcCalc(c,s);
      const a=(c.nem*750+c.rk*780+c.cl*700+c.m1*720+c.m2*650+c.cien*640)/(100-c.esp);   // fórmula escrita a mano
      const f=alcResultados(s), con=f.filter(x=>x.margen!==undefined);
      return {ok:Math.abs(r.pond-a)<1e-9,filas:document.querySelectorAll('.alc-row').length,chips:document.querySelectorAll('.alc-chip').length,
        est:[...new Set(con.map(x=>x.est))].sort().join(),txt:document.getElementById('alcOut').innerText,ancho:document.documentElement.scrollWidth}});
    if(!al.ok) errs.push('¿Me alcanza? calcula distinto a la fórmula de ponderado');
    if(al.filas<1||al.chips!==5) errs.push('¿Me alcanza? no lista carreras: '+JSON.stringify({f:al.filas,c:al.chips}));
    if(al.est!=='alcanza,falta,justo') errs.push('¿Me alcanza? no da los tres estados: '+al.est);
    if(!/Te alcanza|Justo|Te falta/.test(al.txt)||!/no es oficial/i.test(await pg2.evaluate(()=>document.querySelector('.alc-aviso').innerText))) errs.push('¿Me alcanza? sin etiquetas o sin el aviso');
    if(al.ancho>375) errs.push('¿Me alcanza? se sale de la pantalla en celular ('+al.ancho+' px)');
    await pg2.click('.alc-chip[data-f="todas"]'); await pg2.fill('#alcQ','medicina'); await pg2.waitForTimeout(500);
    const bus=await pg2.evaluate(()=>[...document.querySelectorAll('.alc-row .alc-main b')].every(x=>/medicina/i.test(x.textContent)&&true)||document.querySelectorAll('.alc-row').length===0);
    if(!bus) errs.push('la búsqueda de carrera no filtra');
    await pg2.evaluate(()=>{window.__t=null;navigator.share=async o=>{window.__t=o.text}}); await pg2.click('#alcShare'); await pg2.waitForTimeout(100);
    const t2=await pg2.evaluate(()=>window.__t); if(!t2||/\d{3}/.test(t2.replace('dalepaes.online/me-alcanza',''))) errs.push('el texto de compartir de ¿Me alcanza? lleva puntajes: '+t2);
    await pg2.click('.alc-go'); await pg2.waitForTimeout(300);
    const meta=await pg2.evaluate(()=>({m:JSON.parse(localStorage.getItem('paes:meta')),h:location.hash}));
    if(!/^\d{5}$/.test(meta.m.cod)||meta.m.nem!==750||meta.h!=='#meta') errs.push('"Llevar a Mi meta" no funcionó: '+JSON.stringify(meta));
    await pg2.evaluate(()=>localStorage.removeItem('paes:alcanza')); await ir('#me-alcanza');
    if(!await pg2.evaluate(()=>/Escribe tus puntajes/.test(document.getElementById('alcOut').innerText))) errs.push('¿Me alcanza? sin puntajes no avisa');
    if(ext.length) errs.push('las funciones nuevas pidieron cosas a internet: '+ext.slice(0,3).join(' | '));
    await pg2.close();
  }
  await b.close();
  if(errs.length){console.error('FALLÓ:\n'+errs.join('\n'));process.exit(1)}
  console.log('OK: '+routes.length+' rutas y ensayos sin errores ni repetidas');
})();
