// Prueba rápida del servidor (worker/index.js), sin internet: direcciones limpias, dirección oficial y IA apagada.
// Uso: npm run build && npm run test:worker
(async () => {
  const errs = [], ok = (c, msg) => { if (!c) errs.push(msg); console.log((c ? 'ok: ' : 'FALLA: ') + msg) };
  const worker = (await import('../worker/index.js')).default, { esRutaApp } = await import('../worker/index.js');
  const ASSETS = { fetch: async () => new Response('pagina', { status: 200 }) };
  const env = { DOMINIO: 'dalepaes.online', SUPABASE_URL: 'x', SUPABASE_KEY: 'x', GEMINI_API_KEY: 'clave-de-prueba', ASSETS };
  const pedir = (u, init, e = env) => worker.fetch(new Request(u, init), e, {});

  ok(['/inicio', '/iniciom1', '/inicio-his', '/login', '/planes', '/meta', '/m1', '/m2-crear', '/m1-t-enteros', '/bio-p-celula', '/ens-m1-3', '/ens-m1x-2-rev', '/privacidad', '/t-semejanza'].every(esRutaApp)
    && !['/main.js', '/sw.js', '/api/ia/ensayo', '/m1/x', '/../etc', '/hola', '/icon-192.png'].some(esRutaApp), 'el servidor reconoce las direcciones limpias (/m1, /login…)');

  let r = await pedir('https://dalepaes.algo.workers.dev/iniciom1?x=1');
  ok(r.status === 301 && r.headers.get('location') === 'https://dalepaes.online/iniciom1?x=1', 'la dirección antigua (workers.dev) lleva al dominio oficial');
  r = await pedir('https://www.dalepaes.online/');
  ok(r.status === 301 && r.headers.get('location') === 'https://dalepaes.online/', 'la dirección con www lleva al dominio oficial');
  r = await pedir('https://dalepaes.online/iniciom1');
  ok(r.status === 200, 'el dominio oficial entrega la página');

  // La IA está apagada mientras no exista IA_ACTIVA = "si": nadie puede gastar la clave llamando directo al servidor.
  r = await pedir('https://dalepaes.online/api/ia/ensayo', { method: 'POST', headers: { Origin: 'https://dalepaes.online' }, body: '{}' });
  ok(r.status === 404, 'los ensayos con IA están apagados');
  r = await pedir('https://dalepaes.online/api/ia/ensayo', { method: 'POST', headers: { Origin: 'https://otro-sitio.com' }, body: '{}' }, { ...env, IA_ACTIVA: 'si' });
  ok(r.status === 403, 'aun encendida, otro sitio web no puede usar la IA');

  if (errs.length) { console.error('\nFALLÓ:\n' + errs.join('\n')); process.exit(1) }
  console.log('\nOK: el servidor funciona');
})().catch(e => { console.error(e); process.exit(1) });
