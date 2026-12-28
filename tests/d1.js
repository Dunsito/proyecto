// Las cuentas en Cloudflare D1 deben portarse igual que en Supabase. Todo con cuentas inventadas y sin internet:
//  1) compara nuestro bcrypt con el de PostgreSQL, en los dos sentidos;
//  2) crea cuentas en una base como la de Supabase (PGlite), las muda a D1 con db/mudanza.mjs y las vuelve a traer;
//  3) hace los mismos pedidos a las dos bases y exige la misma respuesta;
//  4) prueba los frenos: 5 intentos (también todos a la vez), topes por minuto, origen y tamaño.
// Uso: npm run build && npm run test:d1
const fs = require('fs'), path = require('path'), { createHash } = require('crypto'), d1Falso = require('./d1-falso');
const ROOT = path.join(__dirname, '..');
(async () => {
  const errs = [], ok = (c, m) => { if (!c) errs.push(m); console.log((c ? 'ok: ' : 'FALLA: ') + m) };
  const { PGlite } = await import('@electric-sql/pglite'), { pgcrypto } = await import('@electric-sql/pglite/contrib/pgcrypto');
  const { cifrarClave, claveCorrecta } = await import('../worker/bcrypt.js'), M = await import('../db/mudanza.mjs');
  const { cuentasInterno, limpiezaDiaria } = await import('../worker/cuentas.js'), worker = (await import('../worker/index.js')).default;
  const pg = new PGlite({ extensions: { pgcrypto } });
  await pg.exec('create schema extensions; create role anon; create role authenticated;'); await pg.exec(fs.readFileSync(path.join(ROOT, 'db', 'supabase.sql'), 'utf8'));
  const uno = async (q, p) => Object.values((await pg.query(q, p)).rows[0])[0];

  // ---------- 1) bcrypt ----------
  const claves = ['a', 'Cuaderno#2026', 'ñandú y pingüino', '🏔️ cordillera 🌅', ' con espacios ', 'x'.repeat(71), 'x'.repeat(72), 'ñ'.repeat(36), 'ÿÿÿÿÿÿÿÿ', "comi'llas\"\\", '€'.repeat(24)];
  for (let i = 0; i < 40; i++) claves.push([...Array(1 + i * 7 % 24)].map((_, k) => String.fromCodePoint(33 + (i * 131 + k * 977) % 900)).join(''));
  let mal = 0;
  for (const c of claves) {
    const dePg = await uno(`select extensions.crypt($1, extensions.gen_salt('bf', 4))`, [c]), nuestro = cifrarClave(c, 4);
    if (!claveCorrecta(c, dePg) || claveCorrecta(c + 'x', dePg) !== (Buffer.byteLength(c) >= 72) || claveCorrecta('x' + c.slice(1) + 'z', nuestro) && Buffer.byteLength(c) < 72) mal++;
    if (await uno(`select extensions.crypt($1, $2) = $2`, [c, nuestro]) !== true) mal++;
  }
  ok(!mal, `nuestro bcrypt y el de PostgreSQL coinciden en ${claves.length} contraseñas (ñ, emojis, 72 bytes…)`);
  ok(claveCorrecta('Cuaderno#2026', await uno(`select extensions.crypt('Cuaderno#2026', extensions.gen_salt('bf', 12))`)), 'también con el costo real (12)');

  // ---------- 2) mudanza de ida y vuelta ----------
  const PG = async (fn, a) => { const k = Object.keys(a); return uno(`select public.${fn}(${k.map((x, i) => `${x} => $${i + 1}`).join(', ')})`, k.map(x => a[x] && typeof a[x] === 'object' ? JSON.stringify(a[x]) : a[x])) };
  const K = 'Cuaderno#2026', ses = {};
  for (const [c, n] of [['ana@prueba.cl', "Ana O'Higgins"], ['beto@prueba.cl', 'Beto Ñuñoa'], ['caro@prueba.cl', 'Çaro']]) ses[c] = (await PG('registrar', { p_correo: c, p_nombre: n, p_clave: K })).token;
  await pg.query(`insert into privado.cuentas (usuario, clave_hash, region) values ('viejo_1', extensions.crypt($1, extensions.gen_salt('bf', 12)), 'O''Higgins')`, [K]);
  await PG('guardar_avance', { p_token: ses['ana@prueba.cl'], p_datos: { v: 1, a: { "it's-1": 2, 'ñ-3': 0 }, h: [{ e: 'his-1', p: 0.5 }] }, p_version: 0 });
  await PG('iniciar_sesion', { p_usuario: 'beto@prueba.cl', p_clave: 'mala' });
  await pg.query(`update privado.cuentas set bloqueada_hasta = now() + interval '15 minutes' where correo = 'caro@prueba.cl'`);
  const secreto = 'secreto-de-prueba', huella = createHash('sha256').update(secreto).digest('hex');
  await pg.exec(M.sqlPausar); ok(await uno(`select has_function_privilege('anon', 'public.registrar(text,text,text)', 'execute')`) === false && await uno(`select has_function_privilege('anon', 'public.mi_cuenta(text)', 'execute')`) === true, 'durante la mudanza nadie puede cambiar nada en Supabase');
  await pg.exec(M.sqlAbrir(huella, new Date(Date.now() + 6e5).toISOString()));
  ok(await uno('select public.mudanza_exportar($1)', ['otro']) === null, 'sin el secreto no se puede copiar nada');
  const datos = await uno('select public.mudanza_exportar($1)', [secreto]);
  const DB = d1Falso(); DB.sql.exec(M.sqlParaD1(datos));
  const leer = async () => M.deD1(await Promise.all(M.LEER_D1.map(async q => (await DB.prepare(q).all()).results)));
  ok(datos.cuentas.length === 4 && datos.avance.length === 1 && M.iguales(datos, await leer()), 'la copia en Cloudflare es idéntica a la de Supabase');
  const D = (fn, a) => cuentasInterno({ CUENTAS_DB: DB }, fn, a);
  let r = await D('mi_cuenta', { p_token: ses['ana@prueba.cl'] });
  ok(r.ok && r.nombre === "Ana O'Higgins", 'después de la mudanza, la sesión abierta sigue sirviendo');
  r = await D('iniciar_sesion', { p_usuario: 'Beto@Prueba.cl ', p_clave: K });
  ok(r.ok && r.nombre === 'Beto Ñuñoa', 'después de la mudanza, se entra con el mismo correo y la misma contraseña');
  ok((await D('leer_avance', { p_token: ses['ana@prueba.cl'] })).datos.a["it's-1"] === 2, 'el avance llegó completo');
  ok((await D('iniciar_sesion', { p_usuario: 'caro@prueba.cl', p_clave: K })).error === 'bloqueada', 'una cuenta bloqueada sigue bloqueada');
  ok((await PG('mi_cuenta', { p_token: r.token })).ok, 'las sesiones nuevas de Cloudflare también sirven en Supabase (vuelta atrás)');
  await D('registrar', { p_correo: 'dani@prueba.cl', p_nombre: 'Dani', p_clave: K }); await D('borrar_cuenta', { p_token: ses['ana@prueba.cl'], p_clave: K });
  const deVuelta = await leer(); await uno('select public.mudanza_importar($1, $2)', [secreto, JSON.stringify(deVuelta)]);
  ok(M.iguales(deVuelta, await uno('select public.mudanza_exportar($1)', [secreto])) && (await PG('iniciar_sesion', { p_usuario: 'dani@prueba.cl', p_clave: K })).ok, 'la vuelta atrás deja Supabase idéntica, con las cuentas creadas en Cloudflare');
  await pg.exec(M.sqlAbrir(huella, new Date(Date.now() - 1000).toISOString())); ok(await uno('select public.mudanza_exportar($1)', [secreto]) === null, 'la puerta temporal se cierra sola');
  await pg.exec(M.sqlCerrar + M.sqlReanudar); ok(await uno(`select count(*)::int from pg_proc where proname like 'mudanza%'`) === 0, 'al terminar no queda ninguna puerta en Supabase');

  // ---------- 3) mismos pedidos, misma respuesta ----------
  const forma = x => JSON.stringify(x, (k, v) => k === 'token' ? /^[0-9a-f-]{36}\.\d+\.\d{10}\.[0-9a-f]{64}$/.test(v) ? 'T' + v.split('.')[1] : 'MAL' : v);
  const T = [{}, {}]; let dif = 0, total = 0;   // sesiones de cada lado
  const ambos = async (fn, args, guarda) => {
    const [a, b] = await Promise.all([PG, D].map((f, i) => f(fn, Object.fromEntries(Object.entries(args).map(([k, v]) => [k, typeof v === 'function' ? v(T[i]) : v])))));
    total++; const orden = x => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k, orden(x[k])])) : x, ord = x => forma(orden(x));   // el orden de las claves no importa
    if (ord(a) !== ord(b)) { dif++; console.log('   distinto en', fn, ord(a), ord(b)) }
    if (guarda) { T[0][guarda] = a.token; T[1][guarda] = b.token } return b;
  };
  const reg = (c, n, k) => ambos('registrar', { p_correo: c, p_nombre: n, p_clave: k });
  for (const c of ['', null, 'ana', 'ana@x', 'a b@x.cl', 'ñ@x.cl', 'a@x..cl', 'a@' + 'x'.repeat(250) + '.cl', 'a'.repeat(65) + '@x.cl', "a'b@x.cl"]) await reg(c, 'Eva', K);
  for (const n of ['', null, 'A', '123', 'Ana1', '<b>Ana', 'a'.repeat(41), 'Ana\u0007', '😀😀', '--']) await reg('eva@prueba.cl', n, K);
  for (const k of [null, 'corta', '1234567', 'x'.repeat(73), 'ñ'.repeat(37), 'PASSWORD', 'Contraseña', 'mi-evita-7']) await reg('evita@prueba.cl', 'Eva', k);
  await ambos('registrar', { p_correo: ' Eva.Luz@Prueba.CL ', p_nombre: '  Eva   Luz ', p_clave: 'contraseña ñ 🌅' }, 'eva');
  await reg('eva.luz@prueba.cl', 'Otra', K);
  for (const [u, k] of [['eva.luz@prueba.cl', 'mala'], ['nadie@prueba.cl', K], ['', K], [null, K], ['eva.luz@prueba.cl', null], ['eva.luz@prueba.cl', 'x'.repeat(80)]]) await ambos('iniciar_sesion', { p_usuario: u, p_clave: k });
  await ambos('iniciar_sesion', { p_usuario: 'EVA.LUZ@prueba.cl', p_clave: 'contraseña ñ 🌅' }, 'eva2');
  for (const t of [null, '', 'x', x => x.eva.slice(0, -1) + (x.eva.endsWith('0') ? '1' : '0'), x => x.eva.replace(/\.0\./, '.1.'), x => x.eva.replace(/\.(\d{10})\./, '.9999999999.'), x => x.eva.replace(/\.(\d{10})\./, '.1000000000.'), x => x.eva]) await ambos('mi_cuenta', { p_token: t });
  const ev = { p_token: x => x.eva };
  await ambos('leer_avance', ev); await ambos('guardar_avance', { ...ev, p_datos: { v: 1, a: { x: 1 } }, p_version: 3 });
  for (const d of [{ v: 1, hackeo: 1 }, [1], 'texto', null, { v: 1, a: 'x'.repeat(300000) }]) await ambos('guardar_avance', { ...ev, p_datos: typeof d === 'string' ? JSON.stringify(d) : d, p_version: 0 });
  await ambos('guardar_avance', { ...ev, p_datos: { v: 1, a: { x: 1, ñ: '🌅' } }, p_version: 0 }); await ambos('guardar_avance', { ...ev, p_datos: { v: 1 }, p_version: 0 });
  await ambos('guardar_avance', { ...ev, p_datos: { v: 1, a: { x: 2 } }, p_version: 1 }); await ambos('guardar_avance', { ...ev, p_datos: { v: 1 }, p_version: 1 });
  await ambos('leer_avance', ev); await ambos('borrar_avance', ev); await ambos('leer_avance', ev);
  await ambos('ia_permiso', ev); for (let i = 0; i < 10; i++) await ambos('ia_registrar', { ...ev, p_preguntas: 5 }); await ambos('ia_permiso', ev); await ambos('ia_permiso', { p_token: 'x' });
  const cambia = (a, n) => ambos('cambiar_clave', { ...ev, p_clave_actual: a, p_clave_nueva: n });
  await cambia('mala', K); for (const n of [null, 'corta', 'eva.luz-22', 'universidad']) await cambia('contraseña ñ 🌅', n);
  const nueva = await cambia('contraseña ñ 🌅', K); T[1].eva3 = nueva.token;
  ok(nueva.ok && (await D('mi_cuenta', { p_token: T[1].eva2 })).error === 'sesion' && (await D('mi_cuenta', { p_token: T[1].eva3 })).ok, 'cambiar la contraseña cierra las otras sesiones');
  await ambos('mi_cuenta', ev);
  await ambos('iniciar_sesion', { p_usuario: 'viejo_1', p_clave: K }, 'viejo'); const vi = { p_token: x => x.viejo };
  for (const [c, n, k] of [['mal', 'Don', K], ['don@prueba.cl', '1', K], ['don@prueba.cl', 'Don', 'mala'], ['eva.luz@prueba.cl', 'Don', K], ['don@prueba.cl', 'Don Viejo', K], ['otro@prueba.cl', 'Otro', K]]) await ambos('completar_cuenta', { ...vi, p_correo: c, p_nombre: n, p_clave: k });
  await ambos('iniciar_sesion', { p_usuario: 'viejo_1', p_clave: K });
  await ambos('borrar_cuenta', { ...vi, p_clave: 'mala' }); await ambos('borrar_cuenta', { ...vi, p_clave: K }); await ambos('mi_cuenta', vi);
  for (let i = 0; i < 6; i++) await ambos('iniciar_sesion', { p_usuario: 'eva.luz@prueba.cl', p_clave: 'mala' });
  await ambos('iniciar_sesion', { p_usuario: 'eva.luz@prueba.cl', p_clave: K });
  ok(!dif, `Supabase y Cloudflare responden igual a ${total} pedidos`);
  const vieja = await DB.prepare("SELECT usuario, region, correo FROM cuentas WHERE usuario = 'viejo_1' OR region IS NOT NULL").all(); ok(!vieja.results.length, 'al completar una cuenta antigua se borran su usuario y su región');

  // ---------- 4) frenos ----------
  DB.sql.exec('DELETE FROM por_minuto; UPDATE cuentas SET intentos_fallidos = 0, bloqueada_hasta = NULL');
  const js = (await Promise.all([...Array(12)].map(() => D('iniciar_sesion', { p_usuario: 'dani@prueba.cl', p_clave: 'mala' })))).map(x => x.error);
  ok(js.filter(x => x === 'credenciales').length === 5 && js.filter(x => x === 'bloqueada').length === 7, '12 intentos a la vez: solo se revisan 5 y la cuenta se bloquea');
  const min = Math.floor(Date.now() / 60000);
  for (const m of [min, min + 1]) DB.sql.exec(`INSERT INTO por_minuto VALUES ('registro', ${m}, 30), ('ingreso', ${m}, 300) ON CONFLICT DO UPDATE SET total = excluded.total`);
  ok((await D('registrar', { p_correo: 'f@prueba.cl', p_nombre: 'Fe', p_clave: K })).error === 'muchos_registros', 'tope de 30 cuentas nuevas por minuto');
  ok((await D('iniciar_sesion', { p_usuario: 'nadie@prueba.cl', p_clave: K })).error === 'muchos_intentos' && (await D('iniciar_sesion', { p_usuario: 'beto@prueba.cl', p_clave: K })).error === 'muchos_intentos', 'tope de ingresos por minuto en todo el sitio');
  ok((await D('registrar', { p_correo: 'nulo@prueba.cl', p_nombre: 'Nulo', p_clave: 'abcd\0efgh' })).error === 'clave_invalida', 'no acepta contraseñas con el carácter 0');
  DB.sql.exec("DELETE FROM por_minuto; UPDATE cuentas SET bloqueada_hasta = NULL; UPDATE cuentas SET ultimo_uso = date('now', '-366 days') WHERE correo = 'beto@prueba.cl'; UPDATE cuentas SET ultimo_uso = date('now', '-364 days') WHERE correo = 'dani@prueba.cl'");
  await limpiezaDiaria(DB); ok(DB.sql.prepare("SELECT group_concat(correo) c FROM cuentas WHERE correo IN ('beto@prueba.cl', 'dani@prueba.cl')").get().c === 'dani@prueba.cl', 'la limpieza diaria borra solo las cuentas sin uso por un año');

  const env = { CUENTAS: 'cloudflare', CUENTAS_DB: DB, DOMINIO: 'dalepaes.online', ASSETS: { fetch: async () => new Response('x') } }, S = 'https://dalepaes.online';
  const api = async (fn, body, h = {}, e = env, method = 'POST') => { const q = await worker.fetch(new Request(`${S}/api/cuentas/${fn}`, { method, headers: { 'Content-Type': 'application/json', Origin: S, ...h }, body: method === 'POST' ? typeof body === 'string' ? body : JSON.stringify(body) : undefined }), e, {}); return { s: q.status, cache: q.headers.get('cache-control'), ...await q.json() } };
  r = await api('iniciar_sesion', { p_usuario: 'dani@prueba.cl', p_clave: K }); ok(r.ok && r.cache === 'no-store' && !JSON.stringify(r).includes('$2a$') && !('secreto' in r), 'la dirección /api/cuentas funciona y no entrega nada secreto');
  ok((await api('mi_cuenta', {}, { Origin: 'https://otro.cl' })).s === 403 && (await api('mi_cuenta', {}, { 'Content-Type': 'text/plain' })).s === 415 && (await api('mi_cuenta', 0, {}, env, 'GET')).s === 405, 'rechaza pedidos de otros sitios');
  ok((await api('ia_registrar', {})).s === 404 && (await api('constructor', {})).s === 404 && (await api('mudanza_exportar', {})).s === 404, 'solo se pueden llamar las 9 funciones de la página');
  ok((await api('mi_cuenta', 'no es json')).s === 400 && (await api('mi_cuenta', { x: 'x'.repeat(5000) })).error === 'datos_invalidos', 'rechaza pedidos rotos o enormes');
  ok((await api('mi_cuenta', {}, {}, { ...env, CUENTAS: 'supabase' })).s === 404, 'con el interruptor apagado, las cuentas de Cloudflare no existen');
  ok((await api('mi_cuenta', {}, {}, { ...env, CUENTAS: 'pausa' })).error === 'mantencion', 'en pausa avisa que hay una mejora en curso');
  const cfg = /^\s*cuentas:\s*"(\w+)"/m.exec(fs.readFileSync(path.join(ROOT, 'cuaderno/config.js'), 'utf8'))[1], wr = /"CUENTAS":\s*"(\w+)"/.exec(fs.readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8'))[1];
  ok(cfg === wr || cfg === 'cloudflare' && wr === 'pausa', 'la página y el servidor apuntan a la misma base');

  if (errs.length) { console.error('\nFALLÓ:\n' + errs.join('\n')); process.exit(1) }
  console.log('\nOK: las cuentas en Cloudflare se portan igual que en Supabase'); process.exit(0);
})().catch(e => { console.error(e); process.exit(1) });
