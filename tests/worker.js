// Prueba rápida del servidor (worker/index.js), sin internet: direcciones limpias, dirección oficial y IA apagada.
// Uso: npm run build && npm run test:worker
(async () => {
  const errs = [], ok = (c, msg) => { if (!c) errs.push(msg); console.log((c ? 'ok: ' : 'FALLA: ') + msg) };
  const worker = (await import('../worker/index.js')).default, { esRutaApp } = await import('../worker/index.js');
  const ASSETS = { fetch: async () => new Response('pagina', { status: 200 }) };
  const env = { DOMINIO: 'dalepaes.online', SUPABASE_URL: 'x', SUPABASE_KEY: 'x', GEMINI_API_KEY: 'clave-de-prueba', ASSETS };
  const pedir = (u, init, e = env) => worker.fetch(new Request(u, init), e, {});

  ok(['/inicio', '/iniciom1', '/inicio-his', '/login', '/planes', '/meta', '/m1', '/m2-crear', '/m1-t-enteros', '/bio-p-celula', '/ens-m1-3', '/ens-m1x-2-rev', '/privacidad', '/t-semejanza', '/me-alcanza', '/desafio', '/desafio/', '/semanal', '/repaso', '/repaso/'].every(esRutaApp)
    && !['/main.js', '/sw.js', '/api/ia/ensayo', '/m1/x', '/../etc', '/hola', '/icon-192.png'].some(esRutaApp), 'el servidor reconoce las direcciones limpias (/m1, /login…)');

  let r = await pedir('https://dalepaes.algo.workers.dev/iniciom1?x=1');
  ok(r.status === 301 && r.headers.get('location') === 'https://dalepaes.online/iniciom1?x=1', 'la dirección antigua (workers.dev) lleva al dominio oficial');
  r = await pedir('https://www.dalepaes.online/');
  ok(r.status === 301 && r.headers.get('location') === 'https://dalepaes.online/', 'la dirección con www lleva al dominio oficial');
  r = await pedir('https://dalepaes.online/iniciom1');
  ok(r.status === 200, 'el dominio oficial entrega la página');

  // Las funciones nuevas: la página se entrega y el enlace lleva título y descripción propios (para WhatsApp, Instagram…).
  const HTML = '<!doctype html><html><head><title>DalePAES</title><meta name="description" content="general"><meta property="og:title" content="DalePAES · preu online gratis"><meta property="og:description" content="general"><link rel="canonical" href="https://dalepaes.online/"><meta property="og:url" content="https://dalepaes.online/"></head><body>app</body></html>';
  const envHtml = { ...env, ASSETS: { fetch: async () => new Response(HTML, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }) } };
  for (const [ruta, titulo] of [['/me-alcanza', '¿Me alcanza?'], ['/desafio', 'Desafío diario'], ['/semanal', 'Mini-ensayo semanal'], ['/repaso', 'Repaso inteligente']]) {
    r = await pedir('https://dalepaes.online' + ruta, undefined, envHtml);
    const t = await r.text();
    ok(r.status === 200 && t.includes('<body>app</body>') && t.includes('<title>' + titulo) && t.includes('og:title" content="' + titulo)
      && t.includes('canonical" href="https://dalepaes.online' + ruta + '"') && !t.includes('content="general"'), ruta + ' entrega la página con título y descripción propios');
  }
  r = await pedir('https://dalepaes.online/meta', undefined, envHtml);
  ok((await r.text()).includes('<title>DalePAES</title>'), 'las demás rutas siguen con el título general');
  r = await pedir('https://dalepaes.online/desafio', undefined);
  ok(r.status === 200 && (await r.text()) === 'pagina', 'si el archivo no es HTML, se entrega tal cual');

  // La IA está apagada mientras no exista IA_ACTIVA = "si": nadie puede gastar la clave llamando directo al servidor.
  r = await pedir('https://dalepaes.online/api/ia/ensayo', { method: 'POST', headers: { Origin: 'https://dalepaes.online' }, body: '{}' });
  ok(r.status === 404, 'los ensayos con IA están apagados');
  r = await pedir('https://dalepaes.online/api/ia/ensayo', { method: 'POST', headers: { Origin: 'https://otro-sitio.com' }, body: '{}' }, { ...env, IA_ACTIVA: 'si' });
  ok(r.status === 403, 'aun encendida, otro sitio web no puede usar la IA');

  // Visita diaria: consulta la base una vez, sin datos de nadie, y avisa como fallo si no responde.
  const fetchReal = globalThis.fetch, pedidos = [];
  globalThis.fetch = async (u, i) => { pedidos.push([u, i.body]); return new Response('{"ok":false,"error":"sesion"}', { status: 200 }) };
  await worker.scheduled({}, { ...env, SUPABASE_URL: 'https://base' });
  ok(pedidos.length === 1 && pedidos[0][0] === 'https://base/rest/v1/rpc/mi_cuenta' && pedidos[0][1] === '{"p_token":"visita-diaria"}', 'la visita diaria consulta la base una vez');
  globalThis.fetch = async () => new Response('', { status: 503 });
  ok(await worker.scheduled({}, env).then(() => false, () => true), 'si la base no responde, la visita diaria queda como fallo');
  globalThis.fetch = fetchReal;

  if (errs.length) { console.error('\nFALLÓ:\n' + errs.join('\n')); process.exit(1) }
  console.log('\nOK: el servidor funciona');
})().catch(e => { console.error(e); process.exit(1) });
