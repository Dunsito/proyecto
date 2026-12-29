// Prueba de cuentas y avance guardado, de punta a punta y sin internet:
// levanta una base PostgreSQL local (PGlite) con db/supabase.sql, la expone como si fuera Supabase
// y usa el sitio armado (pwa/) en dos "dispositivos" distintos. Uso: npm run build && npm run test:cuentas
// Con "node tests/cuentas.js cloudflare" hace lo mismo con las cuentas en Cloudflare (worker/index.js y db/d1.sql).
const http=require('http'), fs=require('fs'), path=require('path');
const {chromium}=require('playwright');
const ROOT=path.join(__dirname,'..'), PWA=path.join(ROOT,'pwa');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.woff2':'font/woff2'};

(async()=>{
  const CF=process.argv[2]==='cloudflare', d1=CF?require('./d1-falso')():null, worker=CF?(await import('../worker/index.js')).default:null;
  const {PGlite}=await import('@electric-sql/pglite'); const {pgcrypto}=await import('@electric-sql/pglite/contrib/pgcrypto');
  const db=new PGlite({extensions:{pgcrypto}});
  await db.exec('create schema extensions;'); await db.exec(fs.readFileSync(path.join(ROOT,'db','supabase.sql'),'utf8'));
  // la misma consulta en la base que toque: en SQLite los datos vienen como texto y las tablas no llevan "privado."
  const consulta=async(q,p=[])=>CF?d1.sql.prepare(q.replace(/privado\./g,'')).all(...p).map(x=>({...x,...(x.datos?{datos:JSON.parse(x.datos)}:{})})):(await db.query(q.replace(/\?/,'$1'),p)).rows;
  const ALLOWED=new Set(['registrar','completar_cuenta','iniciar_sesion','mi_cuenta','cambiar_clave','borrar_cuenta','leer_avance','guardar_avance','borrar_avance']);
  let port, modo='no';
  const srv=http.createServer(async(req,res)=>{
    const u=new URL(req.url,'http://x');
    if(CF&&u.pathname.startsWith('/api/')){
      const L=[];for await(const c of req) L.push(c);
      const r=await worker.fetch(new Request(`http://127.0.0.1:${port}${req.url}`,{method:req.method,headers:req.headers,body:L.length?Buffer.concat(L):undefined}),{CUENTAS:'cloudflare',CUENTAS_DB:d1},{});
      res.writeHead(r.status,Object.fromEntries(r.headers));return res.end(await r.text())}
    const m=!CF&&u.pathname.match(/^\/rest\/v1\/rpc\/([a-z_]+)$/);
    if(m&&req.method==='POST'){
      let body='';for await(const c of req) body+=c;
      if(!ALLOWED.has(m[1])){res.writeHead(404);return res.end()}
      const args=JSON.parse(body||'{}'), ks=Object.keys(args);
      const vals=ks.map(k=>args[k]!==null&&typeof args[k]==='object'?JSON.stringify(args[k]):args[k]);
      try{const r=await db.query(`select public.${m[1]}(${ks.map((k,i)=>`${k} => $${i+1}`).join(',')}) as j`,vals);
        res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify(r.rows[0].j))}
      catch(e){console.error(e.message);res.writeHead(500);return res.end('{}')}
    }
    if(u.pathname==='/config.js'){res.writeHead(200,{'Content-Type':'text/javascript'});
      return res.end(`window.PAES_CONFIG={contacto:"",${CF?'cuentas:"cloudflare"':`supabaseUrl:"http://127.0.0.1:${port}",supabaseKey:"sb_publishable_clave_de_prueba_123456"`},exigirCuenta:"${modo}"};`)}
    let f=path.join(PWA,u.pathname==='/'?'index.html':decodeURIComponent(u.pathname));
    if(!fs.existsSync(f)&&!/\.[a-z0-9]+$/i.test(u.pathname)) f=path.join(PWA,'index.html');   // direcciones limpias (/m1, /login…)
    if(!f.startsWith(PWA)||!fs.existsSync(f)){res.writeHead(404);return res.end()}
    res.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);
  });
  await new Promise(r=>srv.listen(0,'127.0.0.1',r)); port=srv.address().port;
  const URL0=`http://127.0.0.1:${port}/`;
  const b=await chromium.launch(); const errs=[]; const ok=(c,m)=>{if(!c) errs.push(m); console.log((c?'ok: ':'FALLA: ')+m)};
  const dev=async()=>{const ctx=await b.newContext({serviceWorkers:'block'});const pg=await ctx.newPage();await pg.addInitScript(()=>{try{sessionStorage.setItem('paes:bienvenida','1')}catch(e){}});pg.on('pageerror',e=>errs.push('JS: '+e.message));await pg.goto(URL0+'#inicio');return pg};
  const ls=(pg,k)=>pg.evaluate(k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},k);
  const sync=pg=>pg.evaluate(()=>syncNow());
  const row=async()=>(await consulta(`select a.datos, a.version from privado.avance a join privado.cuentas c on c.id=a.cuenta_id where c.correo='prueba1@gmail.com'`))[0];

  // ---------- dispositivo A: crea la cuenta y estudia ----------
  const A=await dev();
  await A.click('#acct'); await A.click('[data-tab="signup"]');
  await A.fill('#fName',' Ana  Pérez '); await A.fill('#fUser','Prueba1@Gmail.com'); await A.fill('#fPass','12345678');
  await A.check('#fTerms'); await A.check('#fAge'); await A.click('#fGo');
  ok((await A.textContent('#fErr')).includes('más usadas'),'la página rechaza una contraseña común');
  await A.fill('#fPass','Cuaderno#2026'); await A.click('#fGo');
  await A.waitForSelector('#syncLine'); await A.waitForFunction(()=>document.getElementById('syncLine').textContent.includes('guardado'));
  ok(true,'cuenta creada y guardado activo');
  await A.evaluate(()=>{location.hash='#p-enteros'}); await A.waitForSelector('#qbox .opt');
  await A.click('#qbox .opt >> nth=0'); await A.click('#qNextIn'); await A.click('#qbox .opt >> nth=1');
  const answersA=await ls(A,'m1v2:answers');
  // un ensayo terminado (queda en el historial)
  await A.evaluate(()=>{location.hash='#ens-his-1'}); await A.click('#ensPartir'); await A.waitForSelector('#ensQ .opt');
  await A.click('#ensQ .opt >> nth=0'); await A.click('#ensEnd'); await A.click('#endYes');
  await A.waitForSelector('.ens-res'); await sync(A);
  let r=await row();
  ok(r&&Object.keys(r.datos.a).length===2,'las 2 respuestas de práctica llegaron a la base');
  ok(r&&r.datos.e['his-1']&&r.datos.e['his-1'].done===true,'el ensayo terminado llegó a la base');
  ok(r&&r.datos.h.length===1&&r.datos.h[0].e==='his-1','el historial llegó a la base');

  // ---------- dispositivo B: entra con la misma cuenta y recibe todo ----------
  const B=await dev();
  await B.click('#acct'); await B.fill('#fUser','prueba1@gmail.com'); await B.fill('#fPass','Cuaderno#2026'); await B.click('#fGo');
  await B.waitForSelector('#syncLine'); await B.waitForFunction(()=>document.getElementById('syncLine').textContent.includes('guardado'));
  ok(JSON.stringify(await ls(B,'m1v2:answers'))===JSON.stringify(answersA),'el otro dispositivo recibe las respuestas');
  ok(((await ls(B,'paes:historial'))||[]).length===1,'el otro dispositivo recibe el historial');
  ok(((await ls(B,'m1v2:ens:his-1'))||{}).done===true,'el otro dispositivo recibe el ensayo terminado');
  await B.keyboard.press('Escape');

  // B borra una respuesta con "Intentar de nuevo"; A no debe revivirla
  const qid=Object.keys(answersA).find(k=>answersA[k]!==0)||Object.keys(answersA)[0];
  await B.evaluate(()=>{location.hash='#p-enteros'}); await B.waitForSelector('#qbox');
  await B.evaluate(id=>{const i=+id.split('-').pop()-1;goQ(QS[id].p,QS[id].t,i)},qid);
  const hasRetry=await B.$('#qRetry');
  if(hasRetry){await B.click('#qRetry'); await sync(B); await A.reload(); await A.waitForSelector('#view'); await sync(A);
    const aa=await ls(A,'m1v2:answers'); ok(aa&&!(qid in aa),'una respuesta borrada en B no revive desde A');}
  else ok(true,'(la respuesta elegida era correcta: no hay "Intentar de nuevo", se omite)');

  // edición en los dos a la vez: ninguna se pierde
  await A.evaluate(()=>{answers['potencias-1']=0;store.set('m1v2:answers',answers)});
  await B.evaluate(()=>{answers['potencias-2']=0;store.set('m1v2:answers',answers)});
  await Promise.all([sync(A),sync(B)]); await sync(A); await sync(B);
  r=await row(); ok(r&&'potencias-1' in r.datos.a&&'potencias-2' in r.datos.a,'dos dispositivos guardando a la vez no se pisan');

  // datos alterados desde la consola: la base los rechaza
  const bad=await B.evaluate(async()=>await rpc('guardar_avance',{p_token:session.token,p_datos:{v:1,hackeo:'x'},p_version:999}));
  ok(bad.error==='conflicto'||bad.error==='datos_invalidos','la base rechaza datos con forma extraña');
  const bad2=await B.evaluate(async()=>{const r=await rpc('leer_avance',{p_token:session.token});return rpc('guardar_avance',{p_token:session.token,p_datos:{v:1,hackeo:'x'},p_version:r.version})});
  ok(bad2.error==='datos_invalidos','la base rechaza claves desconocidas');
  const otro=await B.evaluate(async()=>await rpc('leer_avance',{p_token:'00000000-0000-0000-0000-000000000000.0.9999999999.'+'0'.repeat(64)}));
  ok(otro.error==='sesion','una sesión falsificada no lee nada');

  // cerrar sesión borrando el avance de este dispositivo (computador compartido)
  await B.click('#acct'); await B.check('#logoutWipe');
  await Promise.all([B.waitForNavigation({timeout:15000}).catch(async()=>console.log('   (no recargó; mensaje: '+await B.textContent('#syncLine')+')')),B.click('#logout')]);
  await B.waitForSelector('#view');
  ok(!(await ls(B,'m1v2:answers'))&&!(await ls(B,'paes:sesion')),'al cerrar sesión con la casilla, el dispositivo queda limpio');
  r=await row(); ok(r&&Object.keys(r.datos.a).length>=2,'...pero el avance sigue a salvo en la cuenta');

  // descargar mis datos
  await A.click('#acct'); await A.click('[data-ap="datos"]');
  const [dl]=await Promise.all([A.waitForEvent('download'),A.click('#dlData')]);
  const data=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));
  ok(data.cuenta.correo==='prueba1@gmail.com'&&data.cuenta.nombre==='Ana Pérez'&&data.avance&&data.avance.h.length===1,'"Descargar mis datos" entrega un archivo con todo');
  await A.keyboard.press('Escape');

  // borrar la cuenta borra también su avance
  await A.click('#acct'); await A.click('[data-ap="borrar"]'); await A.fill('#delPass','Cuaderno#2026'); await A.click('#delGo');
  await A.waitForFunction(()=>document.body.textContent.includes('Tu cuenta fue eliminada'));
  const n=Number((await consulta('select count(*) n from privado.avance'))[0].n);
  ok(n===0,'al borrar la cuenta se borra su avance de la base');

  // ---------- cuenta obligatoria: la portada es libre, lo demás pide cuenta; las cuentas antiguas completan correo y nombre ----------
  modo='todo';
  const hash=(await db.query(`select extensions.crypt('Cuaderno#2026', extensions.gen_salt('bf', 4)) h`)).rows[0].h;
  await consulta(`insert into privado.cuentas (id, usuario, clave_hash, region) values ('11111111-2222-4333-8444-555555555555', 'viejo_1', ?, 'Maule')`,[hash]);
  const C=await (await b.newContext({serviceWorkers:'block'})).newPage(); C.on('pageerror',e=>errs.push('JS: '+e.message));
  await C.addInitScript(()=>{try{sessionStorage.setItem('paes:bienvenida','1')}catch(e){}});
  await C.goto(URL0); await C.waitForSelector('.lp-hero');
  ok(!(await C.$('.gate')),'sin cuenta, la portada se ve igual');
  await C.goto(URL0+'iniciom1'); await C.waitForSelector('.gate #gateForm #fUser');
  ok(true,'sin cuenta, estudiar pide registrarse');
  await C.goto(URL0+'meta'); await C.waitForSelector('.gate');
  ok(true,'Mi meta también pide cuenta');
  await C.click('#acct'); ok(!(await C.isVisible('#sheet')),'con el registro a la vista, el botón de cuenta no abre un segundo formulario');
  ok(!!(await C.$('#gateForm #fName')),'la primera vez, la pantalla abre en "Crear cuenta" (nombre, correo y contraseña)');
  await C.click('#gateForm [data-tab="login"]'); await C.fill('#gateForm #fUser','viejo_1'); await C.fill('#gateForm #fPass','Cuaderno#2026'); await C.click('#gateForm #fGo');
  await C.waitForSelector('#cmpForm');
  ok(true,'una cuenta antigua entra con su usuario y se le pide correo y nombre');
  await C.fill('#cName','Don Viejo'); await C.fill('#cMail','ana@x'); await C.fill('#cPass','Cuaderno#2026'); await C.click('#cGo');
  ok((await C.textContent('#cErr')).includes('correo válido'),'revisa que el correo sea válido');
  await C.fill('#cMail','prueba1@gmail.com'); await C.click('#cGo'); await C.waitForTimeout(500);
  await C.waitForSelector('.hero',{timeout:8000}).catch(()=>{});
  const fila=(await consulta(`select usuario, region, correo, nombre from privado.cuentas where nombre='Don Viejo'`))[0];
  ok(fila&&fila.usuario===null&&fila.region===null&&fila.correo==='prueba1@gmail.com','al completar se guardan correo y nombre, y se borran usuario y región');
  ok(!(await C.$('.gate')),'después de completar, puede estudiar');

  await b.close(); srv.close();
  if(errs.length){console.error('\nFALLÓ:\n'+errs.join('\n'));process.exit(1)}
  console.log((CF?'\n[Cloudflare] ':'\n')+'OK: cuentas y avance guardado funcionan de punta a punta');
  process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
