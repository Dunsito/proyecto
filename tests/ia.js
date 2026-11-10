// Prueba de "Crea tu ensayo con IA" de punta a punta, sin gastar: DeepSeek simulado, base de datos real (PGlite)
// y el servidor real del sitio (worker/index.js). Uso: npm run build && npm run test:ia
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), PWA = path.join(ROOT, 'pwa');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2' };

(async () => {
  const { PGlite } = await import('@electric-sql/pglite'); const { pgcrypto } = await import('@electric-sql/pglite/contrib/pgcrypto');
  const worker = (await import('../worker/index.js')).default;
  const db = new PGlite({ extensions: { pgcrypto } });
  await db.exec('create schema extensions;'); await db.exec(fs.readFileSync(path.join(ROOT, 'db', 'supabase.sql'), 'utf8'));

  // ---- DeepSeek simulado: escribe preguntas (una con código malicioso y una "equivocada") y las "resuelve" ----
  let llamadasIA = 0, conClave = true, usoGemini = false;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    const esGemini = String(url).startsWith('https://generativelanguage.googleapis.com/');
    if (String(url).startsWith('https://api.deepseek.com') || esGemini) {
      llamadasIA++; usoGemini = usoGemini || esGemini; await new Promise(z => setTimeout(z, 700));   /* la IA real tarda: así se alcanza a ver la pantalla de carga */
      const body = JSON.parse(init.body), u = body.messages[1].content;
      let content;
      if (u.startsWith('Resuelve')) {
        const bloques = u.split(/\n(?=\d+\. )/).filter(b => /^\d+\. /.test(b));
        content = { respuestas: bloques.map((b, i) => { const m = b.match(/([A-D])\) (Bien|Mal)/g) || [];
          const ok = m.find(x => x.includes('Bien')); const letra = /Equivocada/.test(b) ? 'A' : (ok ? ok[0] : 'A');
          return { n: i + 1, letra: /Equivocada/.test(b) && ok && ok[0] === 'A' ? 'B' : letra, seguro: true } }) };
      } else {
        const n = +(u.match(/Escribe (\d+)/) || [0, 5])[1], tema = (u.match(/\(id "([a-z0-9]+)"\)/) || [0, 'x'])[1];
        const palabras = ['araucaria', 'cordillera', 'salitre', 'copihue', 'pudú', 'huemul', 'quillay', 'boldo', 'litre', 'peumo', 'canelo', 'maqui'];
        content = { preguntas: [...Array(n)].map((_, i) => ({ tema, texto: '', nivel: 2,
          enunciado: i === 0 ? `¿Qué valor tiene la ${palabras[(llamadasIA + i) % 12]} en este problema? <img src=x onerror="window.__xss=1"><b>ojo</b>`
            : i === 1 ? `Equivocada: ¿cuál opción describe mejor al ${palabras[(llamadasIA * 3 + i) % 12]}?` : `¿Cuál opción describe mejor al ${palabras[(llamadasIA * 5 + i) % 12]} número ${llamadasIA}-${i}?`,
          correcta: `Bien ${i}`, incorrectas: [`Mal ${i}a`, `Mal ${i}b`, `Mal ${i}c`], explicacion: 'Se razona paso a paso.' })) };
      }
      const txt = esGemini ? '```json\n' + JSON.stringify(content) + '\n```' : JSON.stringify(content);   /* Gemini a veces envuelve el json */
      return new Response(JSON.stringify({ choices: [{ message: { content: txt } }] }), { headers: { 'Content-Type': 'application/json' } });
    }
    return realFetch(url, init);
  };

  // ---- servidor local: archivos de pwa/, Supabase (RPC sobre PGlite) y /api/* con el servidor real ----
  let port;
  const srv = http.createServer(async (req, res) => {
    const u = new URL(req.url, 'http://x'); let body = ''; for await (const c of req) body += c;
    const m = u.pathname.match(/^\/rest\/v1\/rpc\/([a-z_]+)$/);
    if (m) { const args = JSON.parse(body || '{}'), ks = Object.keys(args);
      const r = await db.query(`select public.${m[1]}(${ks.map((k, i) => `${k} => $${i + 1}`).join(',')}) as j`, ks.map(k => args[k]));
      res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(r.rows[0].j)) }
    if (u.pathname.startsWith('/api/')) {
      const env = { GEMINI_API_KEY: conClave ? 'clave-de-prueba' : '', DEEPSEEK_API_KEY: '', SUPABASE_URL: `http://127.0.0.1:${port}`, SUPABASE_KEY: 'sb_publishable_clave_de_prueba_123456', ASSETS: null };
      const r = await worker.fetch(new Request(`http://127.0.0.1:${port}${u.pathname}`, { method: req.method, headers: req.headers, body: req.method === 'POST' ? body : undefined }), env, {});
      res.writeHead(r.status, Object.fromEntries(r.headers)); return res.end(await r.text()) }
    if (u.pathname === '/config.js') { res.writeHead(200, { 'Content-Type': 'text/javascript' });
      return res.end(`window.PAES_CONFIG={supabaseUrl:"http://127.0.0.1:${port}",supabaseKey:"sb_publishable_clave_de_prueba_123456",exigirCuenta:"no"};`) }
    let f = path.join(PWA, u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname));
    if (!fs.existsSync(f) && !/\.[a-z0-9]+$/i.test(u.pathname)) f = path.join(PWA, 'index.html');   // direcciones limpias (/m1, /login…)
    if (!f.startsWith(PWA) || !fs.existsSync(f)) { res.writeHead(404); return res.end() }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); port = srv.address().port;
  const errs = [], ok = (c, msg) => { if (!c) errs.push(msg); console.log((c ? 'ok: ' : 'FALLA: ') + msg) };
  const b = await chromium.launch(); const ctx = await b.newContext({ serviceWorkers: 'block' }); const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push('JS: ' + e.message)); pg.on('dialog', d => { errs.push('se ejecutó un alert'); d.dismiss() });
  await pg.addInitScript(() => { try { sessionStorage.setItem('paes:bienvenida', '1') } catch (e) {} });
  await pg.goto(`http://127.0.0.1:${port}/#m1-crear`); await pg.waitForSelector('.cr-src');

  // 1) sin cuenta: pide crear una
  await pg.click('[data-src="ia"]');
  ok(await pg.isVisible('.cr-need') && await pg.isDisabled('#crGo'), 'sin cuenta, la IA pide crear una cuenta gratis');
  // 2) con cuenta: genera, muestra la carga y abre el ensayo
  const t = (await db.query("select public.crear_cuenta('ia_e2e','Montana#4471','Maule') j")).rows[0].j;
  await pg.evaluate(t => { localStorage.setItem('paes:sesion', JSON.stringify({ token: t.token, usuario: t.usuario, region: t.region })); localStorage.setItem('paes:avance-ok', '"no"') }, t);
  await pg.reload(); await pg.waitForSelector('.cr-src'); await pg.click('[data-src="ia"]'); await pg.click('[data-n="5"]');
  await pg.click('#crGo');
  ok(await pg.waitForSelector('#iaLoad', { timeout: 3000 }).then(() => true).catch(() => false), 'aparece la pantalla "Cargando tu ensayo…"');
  await pg.waitForFunction(() => /^\/ens-m1x-\d+$/.test(location.pathname), null, { timeout: 30000 });
  const info = await pg.evaluate(() => ({ n: ensView.e.qs.length, ia: ensView.e.qs.every(q => q.ia), tag: !!document.querySelector('.ia-tag'), img: !!document.querySelector('#ensQ img'), xss: !!window.__xss }));
  ok(info.n === 5 && info.ia, 'abre un ensayo de 5 preguntas nuevas');
  ok(info.tag, 'cada pregunta lleva la etiqueta "✨ Generada con IA"');
  ok(!info.img && !info.xss, 'el código malicioso de la IA no se ejecuta');
  ok(await pg.evaluate(() => !ensView.e.qs.some(q => /Equivocada/.test(q.p))), 'las preguntas que la revisión no confirma se descartan');
  await pg.reload(); await pg.waitForTimeout(500);
  ok(await pg.evaluate(() => ensView && ensView.e.qs.length === 5), 'el ensayo con IA queda guardado al recargar');
  ok((await db.query('select ensayos from privado.ia_uso')).rows[0].ensayos === 1, 'se anota 1 ensayo en el tope diario');
  // 3) tope diario
  await db.exec('update privado.ia_uso set ensayos=10');
  await pg.evaluate(() => { location.hash = '#m1-crear' }); await pg.waitForSelector('.cr-src'); await pg.click('[data-src="ia"]'); await pg.click('#crGo');
  await pg.waitForSelector('.cr-err', { timeout: 10000 });
  ok((await pg.textContent('.cr-err')).includes('10 ensayos'), 'con el tope diario alcanzado, avisa y no genera');
  // 4) sin la clave configurada
  conClave = false; await db.exec('update privado.ia_uso set ensayos=0');
  await pg.evaluate(() => { location.hash = '#m2' }); await pg.evaluate(() => { location.hash = '#m1-crear' }); await pg.waitForSelector('.cr-src'); await pg.click('[data-src="ia"]'); await pg.click('#crGo');
  await pg.waitForSelector('.cr-err', { timeout: 10000 });
  ok((await pg.textContent('.cr-err')).includes('todavía no está activada'), 'si falta la clave de la IA, lo dice claramente');
  ok(usoGemini, 'con GEMINI_API_KEY usa Gemini');
  // 5) otro sitio no puede usar el servidor
  const r = await worker.fetch(new Request(`http://127.0.0.1:${port}/api/ia/ensayo`, { method: 'POST', headers: { Origin: 'https://otro-sitio.com' }, body: '{}' }), { DEEPSEEK_API_KEY: 'x', SUPABASE_URL: 'x', SUPABASE_KEY: 'x' }, {});
  ok(r.status === 403, 'otro sitio web no puede usar la IA del sitio');

  // 6) direcciones limpias: el servidor entrega la página en /m1, /login…, pero no inventa archivos
  const { esRutaApp } = await import('../worker/index.js');
  ok(['/inicio', '/iniciom1', '/inicio-his', '/login', '/planes', '/meta', '/m1', '/m2-crear', '/m1-t-enteros', '/bio-p-celula', '/ens-m1-3', '/ens-m1x-2-rev', '/privacidad', '/t-semejanza'].every(esRutaApp)
    && !['/main.js', '/sw.js', '/api/ia/ensayo', '/m1/x', '/../etc', '/hola', '/icon-192.png'].some(esRutaApp), 'el servidor reconoce las direcciones limpias (/m1, /login…)');
  await b.close(); srv.close();
  if (errs.length) { console.error('\nFALLÓ:\n' + errs.join('\n')); process.exit(1) }
  console.log('\nOK: ensayos con IA funcionan de punta a punta'); process.exit(0);
})().catch(e => { console.error(e); process.exit(1) });
