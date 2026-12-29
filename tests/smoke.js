// Prueba rápida: abre el sitio, recorre las rutas principales y los ensayos, y falla si hay errores de JavaScript
// o preguntas repetidas dentro de una misma prueba. Uso: npm test
const {chromium}=require('playwright'); const path=require('path');
const BIO_HUELLA=4223886754;  /* huella de los ensayos de Biología publicados (dic 2026: se reescribieron alternativas para que las preguntas respondan lo que piden y la correcta no se delate por su largo; mismas preguntas en el mismo orden y huellas e.h iguales). Si cambia a propósito, actualízala */
(async()=>{
  const b=await chromium.launch(); const pg=await b.newPage(); const errs=[];
  /* La prueba recorre el sitio sin cuentas, sin importar lo que diga config.js */
  await pg.addInitScript(()=>{let c;Object.defineProperty(window,'PAES_CONFIG',{configurable:true,get(){return c},set(v){c=Object.assign({},v,{cuentas:'',supabaseUrl:'',exigirCuenta:'no',ensayosIA:'no'})}})});
  pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+path.join(__dirname,'..','cuaderno','index.html'));
  const routes=['#inicio','#ensayos','#cl-ensayos','#m2-ensayos','#bio-ensayos','#his-ensayos','#fis-ensayos','#qui-ensayos','#ens-m1-1','#ens-cl-5','#ens-m2-5','#ens-bio-5','#ens-his-5','#ens-fis-5','#ens-qui-5','#his','#fis','#privacidad','#terminos','#me-alcanza','#desafio','#semanal','#repaso'];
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
  /* Se espera a que aparezca, no un tiempo fijo: con el computador ocupado 0,7 s no alcanzaban y la ventana tapaba las pruebas que siguen */
  await pg.evaluate(()=>{sessionStorage.removeItem('paes:bienvenida');location.hash='#m1'}); await pg.reload();
  const av1=await pg.waitForSelector('.welcome .w-count',{timeout:10000}).then(()=>true,()=>false);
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
  /* Los ensayos de Biología ya publicados no deben cambiar (la gente puede tenerlos a medias).
     Si se corrige un enunciado, p0 guarda el texto publicado: por eso se mira p0 primero, igual que textoViejo() en main.js. */
  const huella=await pg.evaluate(()=>{let h=2166136261;for(const e of ENS.bio.ensayos)for(const q of e.qs){const s=(q.p0||q.p)+'|'+q.o[q.c||0];for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}}return h>>>0});
  if(huella!==BIO_HUELLA) errs.push('cambiaron los ensayos de Biología (huella '+huella+')');
  /* ¿Me alcanza? y Desafío diario: sin cuenta, todo en el dispositivo y sin pedir nada a internet */
  {
    const pg2=await b.newPage({viewport:{width:375,height:800}}), url='file://'+path.join(__dirname,'..','cuaderno','index.html'), ext=[];
    await pg2.addInitScript(()=>{let c;Object.defineProperty(window,'PAES_CONFIG',{configurable:true,get(){return c},set(v){c=Object.assign({},v,{cuentas:'',supabaseUrl:'',exigirCuenta:'todo',ensayosIA:'no'})}})});  // 'todo': aun así deben ser libres
    const carr=require('fs').readFileSync(path.join(__dirname,'..','static','carreras.json'),'utf8');
    await pg2.addInitScript(j=>{const f=window.fetch;window.fetch=(u,...a)=>/carreras\.json/.test(String(u))?Promise.resolve(new Response(j,{status:200,headers:{'Content-Type':'application/json'}})):f(u,...a)},carr);
    pg2.on('pageerror',e=>errs.push('pág. nueva: '+e.message));
    pg2.on('request',r=>{if(!/^(file|data|blob):/.test(r.url())) ext.push(r.method()+' '+r.url())});
    const ir=async h=>{await pg2.goto(url+h); await pg2.reload(); await pg2.waitForTimeout(500)};
    await pg2.goto(url); await pg2.evaluate(()=>localStorage.clear());
    /* portada: bloque destacado y menú */
    await ir('#');
    const por=await pg2.evaluate(()=>({n:document.querySelectorAll('.lp-promo .lp-pr').length,nav:!!document.querySelector('#tbNav .tbn-alc')&&!!document.querySelector('#tbNav .tbn-des')}));
    const sem0=await pg2.evaluate(()=>!!document.querySelector('#tbNav .tbn-sem')&&!!document.querySelector('.lp-promo .lp-pr-sem'));
    if(por.n!==3||!por.nav||!sem0) errs.push('portada sin las tarjetas o el menú de las funciones nuevas: '+JSON.stringify(por));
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
    /* "Compartir mi racha" abre la tarjeta (imagen) y se comparte con archivo si el navegador puede */
    await pg2.click('#desShare'); await pg2.waitForSelector('#tjPrev img',{timeout:8000});
    await pg2.evaluate(()=>{window.__t=null;window.__f=null;navigator.canShare=()=>true;navigator.share=async o=>{window.__t=o.text;window.__f=o.files&&o.files[0]&&{t:o.files[0].type,n:o.files[0].name,s:o.files[0].size}}});
    await pg2.click('#tjShare'); await pg2.waitForTimeout(600);
    const sh=await pg2.evaluate(()=>({t:window.__t,f:window.__f}));
    if(sh.t!=='🔥 Racha de 5 días en el Desafío diario de DalePAES · dalepaes.online/desafio') errs.push('texto de compartir inesperado: '+sh.t);
    if(!sh.f||sh.f.t!=='image/png'||sh.f.s<5000||!/^dalepaes-racha-historia\.png$/.test(sh.f.n)) errs.push('no se compartió el PNG de la tarjeta: '+JSON.stringify(sh.f));
    /* sin permiso para compartir archivos: se descarga el PNG */
    await pg2.evaluate(()=>{navigator.canShare=()=>false});
    const [dl]=await Promise.all([pg2.waitForEvent('download',{timeout:8000}),pg2.click('#tjShare')]);
    if(!/\.png$/.test(dl.suggestedFilename())) errs.push('la descarga de la tarjeta no es PNG: '+dl.suggestedFilename());
    await pg2.click('#tjPrev').catch(()=>{}); await pg2.click('#sheetClose');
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
    /* ---- Repaso inteligente: fallar → aparece mañana → acertar sube de intervalo → dominada ---- */
    await ir('#m2'); await pg2.evaluate(()=>{localStorage.removeItem('paes:repaso');localStorage.removeItem('m1v2:answers');localStorage.removeItem('paes:resp-t');location.reload()}); await pg2.waitForTimeout(500);
    const r0=await pg2.evaluate(()=>{const id=Object.keys(QS).find(i=>QS[i].p.id==='m2'), x=QS[id], mal=x.correct===0?1:0;
      answers[id]=mal; store.set('m1v2:answers',answers); stampAnswer(id); repResQ(id,false);
      const R=repGet(), hoy=repHoy(); return {id,v:R.q[id],hoy,pend:repCuenta(),clave:/^[a-z0-9.:#\-_]{1,64}$/.test(id)}});
    if(!r0.v||r0.v[0]!==0||r0.v[1]!==r0.hoy+1||r0.pend!==0) errs.push('repaso: una pregunta fallada no queda para mañana: '+JSON.stringify(r0));
    const paso=async()=>{   // adelanta la fecha de esa pregunta a hoy, la responde bien en /repaso y devuelve su estado
      await pg2.evaluate(id=>{const R=repGet();R.q[id][1]=repHoy();repSet(R)},r0.id);
      await ir('#repaso'); await pg2.waitForSelector('#repGo'); await pg2.click('#repGo'); await pg2.waitForSelector('#repBody .opt');
      const bien=await pg2.evaluate(()=>repSes.items[0].c); await pg2.click('#repBody .opt[data-oi="'+bien+'"]'); await pg2.waitForTimeout(150);
      return pg2.evaluate(id=>({v:repGet().q[id],hoy:repHoy(),fb:!!document.querySelector('#repBody .feedback'),ex:document.querySelector('#repBody .feedback').innerText.length}),r0.id)};
    const badge=await pg2.evaluate(id=>{const R=repGet();R.q[id][1]=repHoy();repSet(R);updateScore();const b=document.getElementById('tbRep');return b&&!b.hidden&&b.innerText.trim()},r0.id);
    if(badge!=='1') errs.push('repaso: no aparece "Repasar (N)" en la barra: '+badge);
    const niv=[]; for(let k=0;k<4;k++){niv.push(await paso())}
    const dias=niv.map(x=>x.v[0]===4?'dom':x.v[1]-x.hoy);
    if(dias.join()!=='3,7,14,dom') errs.push('repaso: los intervalos no son 3, 7, 14 y dominada: '+dias.join());
    if(!niv[0].fb||niv[0].ex<10) errs.push('repaso: no muestra la explicación al responder');
    /* si falla en un repaso, vuelve a 1 día */
    const f1=await pg2.evaluate(id=>{const R=repGet();R.q[id]=[2,repHoy(),R.q[id][2],repHoy()-3];repSet(R);return 1},r0.id);
    await ir('#repaso'); await pg2.click('#repGo'); await pg2.waitForSelector('#repBody .opt');
    const mal=await pg2.evaluate(()=>{const it=repSes.items[0];return it.c===0?1:0}); await pg2.click('#repBody .opt[data-oi="'+mal+'"]'); await pg2.waitForTimeout(150);
    const v1=await pg2.evaluate(id=>({v:repGet().q[id],hoy:repHoy()}),r0.id);
    if(v1.v[0]!==0||v1.v[1]!==v1.hoy+1) errs.push('repaso: al fallar no vuelve a 1 día: '+JSON.stringify(v1));
    /* resumen al final y sin errores si el banco cambió: se descartan claves que ya no existen o con otro enunciado */
    await pg2.click('#repNext'); await pg2.waitForTimeout(150);
    const res=await pg2.evaluate(()=>document.querySelector('.rp-resumen').innerText);
    if(!/vuelve mañana/.test(res)) errs.push('repaso: el resumen no dice qué vuelve mañana: '+res);
    const stale=await pg2.evaluate(id=>{const R=repGet(),h=repHoy();R.q['m1.noexiste-99']=[0,h,'abc',h];R.q['ens-fantasma#3']=[0,h,'abc',h];R.q[id][2]='zzzzzz';repSet(R);repLimpiar();return Object.keys(repGet().q)},r0.id);
    if(stale.length) errs.push('repaso: no se descartaron las claves viejas: '+stale.join());
    /* los errores que ya estaban guardados (práctica y ensayos terminados) entran repartidos, sin duplicar */
    const sem2=await pg2.evaluate(()=>{localStorage.removeItem('paes:repaso');_rep=null;
      const ids=Object.keys(QS).filter(i=>QS[i].p.id==='his').slice(0,20);ids.forEach(id=>{answers[id]=QS[id].correct===0?1:0});store.set('m1v2:answers',answers);
      const e=ENS.his.ensayos[0];const st={a:{},mk:[],el:10,done:true,cur:0};e.qs.slice(0,5).forEach((q,i)=>{st.a[i]=(q.c||0)===0?1:0});ensSave(e,st);
      repSembrar();const S=repResumen();repSembrar();return {S,again:repResumen().total}});
    if(sem2.S.total<20||sem2.S.hoy>8||sem2.S.hoy<1||sem2.again!==sem2.S.total) errs.push('repaso: los errores antiguos no entran repartidos: '+JSON.stringify(sem2));
    await pg2.evaluate(()=>{localStorage.removeItem('paes:repaso');_rep=null;localStorage.removeItem('m1v2:answers');localStorage.removeItem('m1v2:ens:his-1');location.reload()}); await pg2.waitForTimeout(400);
    /* ---- Mini-ensayo semanal ---- */
    const sw=await pg2.evaluate(()=>{const W=semInfo('2026-12-15'), a=semSeleccion(W.w), b=semSeleccion(W.w), c=semSeleccion(W.w+7);
      const cnt={};a.forEach(id=>{const k=QS[id].p.id;cnt[k]=(cnt[k]||0)+1});const mol=new Set(a.map(id=>moldeOf({tp:QS[id].p.id,p:QS[id].q.p})));
      const cien=['bio','fis','qui'].reduce((n,k)=>n+(cnt[k]||0),0), cl=a.filter(id=>QS[id].p.id==='cl').map(id=>QS[id].t.id+'|'+QS[id].q.tx);
      let distintas=0;for(let k=1;k<=8;k++){if(JSON.stringify(semSeleccion(W.w+7*k))!==JSON.stringify(a)) distintas++}
      return {W,igual:JSON.stringify(a)===JSON.stringify(b),dif:JSON.stringify(a)!==JSON.stringify(c),n:a.length,moldes:mol.size,cnt,cien,mismoTexto:cl.length===2&&cl[0]===cl[1],distintas,
        lunes:[semInfo('2026-12-14').w===W.w,semInfo('2026-12-20').w===W.w,semInfo('2026-12-21').w===W.w+7,semInfo('2027-01-04').n,semInfo('2026-12-20').n,semInfo('2026-12-21').n]}});
    if(!sw.igual) errs.push('mini-ensayo: la misma semana da preguntas distintas');
    if(!sw.dif||sw.distintas<8) errs.push('mini-ensayo: la semana siguiente no cambia las preguntas');
    if(sw.n!==10||sw.moldes!==10) errs.push('mini-ensayo: no son 10 preguntas con moldes distintos: '+JSON.stringify({n:sw.n,m:sw.moldes}));
    if(sw.cnt.m1!==3||sw.cnt.cl!==2||sw.cnt.m2!==1||sw.cnt.his!==2||sw.cien!==2||!sw.mismoTexto) errs.push('mini-ensayo: la mezcla de pruebas no es la esperada: '+JSON.stringify(sw.cnt));
    if(sw.lunes[0]!==true||sw.lunes[1]!==true||sw.lunes[2]!==true||sw.lunes[3]!==1||sw.lunes[4]!==51||sw.lunes[5]!==52) errs.push('mini-ensayo: la semana (lunes a domingo) o su número no calzan: '+JSON.stringify(sw.lunes));
    await ir('#semanal'); await pg2.click('#semGo'); await pg2.waitForSelector('#semClock');
    const clk=await pg2.evaluate(()=>document.getElementById('semClock').textContent);
    if(clk!=='15:00'&&!/^14:5\d$/.test(clk)) errs.push('mini-ensayo: el reloj no parte en 15 minutos: '+clk);
    await pg2.click('#semPausa'); await pg2.waitForSelector('#semSeguir'); const p1=await pg2.evaluate(()=>semRun.el); await pg2.waitForTimeout(1500); const p2=await pg2.evaluate(()=>semRun.el);
    if(p2!==p1) errs.push('mini-ensayo: el reloj sigue corriendo en pausa'); await pg2.click('#semSeguir');
    for(let i=0;i<10;i++){const oi=await pg2.evaluate(i=>{const x=QS[semRun.ids[i]];return i<8?x.correct:(x.correct===0?1:0)},i);
      await pg2.click('.sm-card .opt[data-oi="'+oi+'"]'); if(i<9) await pg2.click('#semNext')}
    await pg2.click('#semNext'); await pg2.click('#semSi'); await pg2.waitForSelector('.sm-res');
    const rs=await pg2.evaluate(()=>{const g=JSON.parse(localStorage.getItem('paes:semanal')),W=semActual(),r=g.h[W.w];
      return {ok:r&&r.ok,n:r&&r.n,a:r&&r.a.length,txt:document.querySelector('.sm-res').innerText,exp:document.querySelectorAll('.sm-q .feedback').length,
        rep:Object.keys(repGet().q).length,ancho:document.documentElement.scrollWidth,cur:g.cur}});
    if(rs.ok!==8||rs.n!==10||rs.a!==10||rs.cur) errs.push('mini-ensayo: no guardó bien el resultado: '+JSON.stringify({ok:rs.ok,n:rs.n,a:rs.a}));
    if(!/8\/10/.test(rs.txt)||!/80% de logro/.test(rs.txt)||!/Próximo mini-ensayo en/.test(rs.txt)||rs.exp!==10) errs.push('mini-ensayo: el resultado no muestra logro, cuenta regresiva y explicaciones');
    if(rs.rep!==2) errs.push('mini-ensayo: lo fallado no pasó al repaso ('+rs.rep+')');
    if(rs.ancho>375) errs.push('mini-ensayo: se sale de la pantalla en celular ('+rs.ancho+' px)');
    await ir('#semanal'); const otra=await pg2.evaluate(()=>({res:!!document.querySelector('.sm-res'),go:!!document.getElementById('semGo'),hist:new RegExp('Semana '+semActual().n+'\\b').test(document.querySelector('.sm-hist').innerText)}));
    if(!otra.res||otra.go||!otra.hist) errs.push('mini-ensayo: si ya lo hizo esta semana debe mostrar el resultado: '+JSON.stringify(otra));
    /* semana siguiente: el historial guarda ambas y se puede hacer de nuevo */
    await pg2.evaluate(()=>{const g=JSON.parse(localStorage.getItem('paes:semanal')),W=semActual();g.h[W.w-7]=Object.assign({},g.h[W.w],{ok:7});delete g.h[W.w];localStorage.setItem('paes:semanal',JSON.stringify(g))});
    await ir('#semanal'); const nueva=await pg2.evaluate(()=>({go:!!document.getElementById('semGo'),antes:semInfo(isoDia(semActual().w-7)).n,hist:document.querySelector('.sm-hist').innerText.replace(/\s+/g,' ')}));
    if(!nueva.go||!new RegExp('Semana '+nueva.antes+' 7/10').test(nueva.hist)) errs.push('mini-ensayo: el historial no muestra la semana anterior: '+JSON.stringify(nueva));
    /* ---- Tarjeta de racha: genera PNG del tamaño correcto ---- */
    const tj=await pg2.evaluate(async()=>{localStorage.setItem('paes:desafio',JSON.stringify({ult:hoyCL(),racha:6,rec:9,hoy:{f:hoyCL(),a:0}}));
      const o={};for(const [n,f,d] of [['rh','historia',tjDatos('desafio')],['rc','cuadrada',tjDatos('desafio')],['sh','historia',{tipo:'semanal',ok:8,n:10,num:51,pct:80,des:[['m1',3,3],['cl',1,2]],racha:3}],['sc','cuadrada',{tipo:'semanal',ok:8,n:10,num:51,pct:80,des:[['m1',3,3]],racha:0}]]){
        const c=await tjCanvas(f,d), b=await tjBlob(c), u=new Uint8Array(await b.arrayBuffer());
        const px=c.getContext('2d').getImageData(540,c.height/2,1,1).data;
        o[n]={w:c.width,h:c.height,t:b.type,s:b.size,sig:Array.from(u.slice(1,4)).map(x=>String.fromCharCode(x)).join(''),a:px[3]}}
      o.txt=tjDatos('barra').texto;o.datos=Object.keys(tjDatos('barra')).join();return o});
    const exp={rh:[1080,1920],rc:[1080,1080],sh:[1080,1920],sc:[1080,1080]};
    Object.keys(exp).forEach(k=>{const o=tj[k]; if(o.w!==exp[k][0]||o.h!==exp[k][1]||o.t!=='image/png'||o.sig!=='PNG'||o.s<10000||o.a!==255) errs.push('tarjeta '+k+' no es un PNG del tamaño correcto: '+JSON.stringify(o))});
    if(/nombre|correo|usuario/i.test(tj.datos)) errs.push('la tarjeta lleva datos personales: '+tj.datos);
    /* botones de tarjeta en la barra */
    await ir('#m1'); await pg2.evaluate(()=>{localStorage.setItem('m1v2:answers',JSON.stringify({}))});
    if(ext.length) errs.push('las funciones nuevas pidieron cosas a internet: '+ext.slice(0,3).join(' | '));
    await pg2.close();
  }
  await b.close();
  if(errs.length){console.error('FALLÓ:\n'+errs.join('\n'));process.exit(1)}
  console.log('OK: '+routes.length+' rutas y ensayos sin errores ni repetidas');
})();
