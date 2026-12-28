// Cuentas y avance guardado, en Cloudflare D1 (esquema en db/d1.sql).
// Son las mismas funciones que db/supabase.sql: mismos nombres, mismos datos de entrada y mismas respuestas.
// La página las llama en POST /api/cuentas/<función>. Se activa con la variable CUENTAS = "cloudflare" (wrangler.jsonc).
// Nunca se anota en los registros lo que llega (trae contraseñas) ni la IP o el navegador (pedido del dueño).
import { cifrarClave, claveCorrecta } from "./bcrypt.js";

const DIAS_SESION = 30, MAX_FALLOS = 5, MINUTOS_BLOQUEO = 15;
const REGISTROS_POR_MINUTO = 30, INGRESOS_POR_MINUTO = 300;   // en todo el sitio; revisar una contraseña gasta servidor
const AVANCE_MAX = 300000, IA_POR_CUENTA = 10, IA_POR_DIA = 800;

const ahora = () => Math.floor(Date.now() / 1000), hoy = () => new Date().toISOString().slice(0, 10);
const no = (error, mas) => ({ ok: false, error, ...mas });
const bytes = s => new TextEncoder().encode(s);
const texto = x => typeof x === "string" && x.isWellFormed() ? x : null;

// ---------- formato de los datos ----------
const CORREO = /^[a-z0-9._%+-]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}$/;
const TOKEN = /^([0-9a-f-]{36})\.([0-9]{1,9})\.([0-9]{10})\.([0-9a-f]{64})$/;
function limpiarCorreo(x) { const c = (texto(x) || "").trim().toLowerCase(); return c.length <= 254 && CORREO.test(c) ? c : null }
function limpiarNombre(x) {
  const n = (texto(x) || "").trim().replace(/\s+/g, " "), largo = [...n].length;
  return largo >= 2 && largo <= 40 && /\p{L}/u.test(n) && !/[<>"&/\\@0-9\p{Cc}]/u.test(n) ? n : null;
}
// bcrypt solo mira 72 bytes y corta en el carácter 0: esas contraseñas no se aceptan.
const claveUsable = x => texto(x) !== null && !x.includes("\0") && bytes(x).length <= 72;
const claveNueva = x => claveUsable(x) && [...x].length >= 8;
// Las mismas contraseñas comunes que rechaza la página (COMMON_PW en main.js).
const COMUNES = new Set(["12345678", "123456789", "1234567890", "12345678910", "87654321", "11111111", "00000000", "12341234",
  "password", "password1", "contraseña", "contrasena", "qwertyui", "qwerty123", "asdfghjk", "abcd1234", "iloveyou", "teamo123",
  "chile123", "chilechile", "colocolo", "universidad", "uchile123", "paes2026", "paes2027", "estudiante", "12121212",
  "123123123", "abc12345", "11223344"]);
function claveConNombre(clave, usuario, correo) {
  const c = clave.toLowerCase(), local = (correo || "").split("@")[0];
  return !!(usuario && usuario.length >= 3 && c.includes(usuario)) || (local.length >= 4 && c.includes(local));
}

// ---------- sesiones firmadas (no se guardan) ----------
// Formato: <id>.<versión>.<vence_en_segundos>.<firma HMAC-SHA256>, igual que en Supabase.
const deHex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
const aHex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const llave = hex => crypto.subtle.importKey("raw", deHex(hex), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
async function emitirToken(id, version, secreto) {
  const p = `${id}.${version}.${ahora() + DIAS_SESION * 86400}`;
  return `${p}.${aHex(await crypto.subtle.sign("HMAC", await llave(secreto), bytes(p)))}`;
}
const LEER = "SELECT c.*, (SELECT clave_token FROM config) AS secreto FROM cuentas c";
/** La cuenta dueña de la sesión, o null si la sesión no sirve. */
async function cuentaDe(db, token) {
  const m = TOKEN.exec(texto(token) || ""); if (!m || +m[3] < ahora()) return null;
  const c = await db.prepare(`${LEER} WHERE c.id = ?`).bind(m[1]).first();
  if (!c || c.version_sesion !== +m[2]) return null;
  const firmado = await crypto.subtle.verify("HMAC", await llave(c.secreto), deHex(m[4]), bytes(`${m[1]}.${m[2]}.${m[3]}`));
  return firmado ? c : null;
}
const datosCuenta = async c => ({ ok: true, usuario: c.usuario, correo: c.correo, nombre: c.nombre, completar: c.correo === null,
  token: await emitirToken(c.id, c.version_sesion, c.secreto) });

// ---------- frenos ----------
/** Suma uno al contador del minuto y dice si ya se pasó del tope. */
async function pasado(db, tipo, tope) {
  const minuto = Math.floor(ahora() / 60);
  const r = await db.prepare("INSERT INTO por_minuto (tipo, minuto, total) VALUES (?, ?, 1) ON CONFLICT (tipo, minuto) DO UPDATE SET total = total + 1 RETURNING total").bind(tipo, minuto).first();
  return r.total > tope;
}
/** Revisa la contraseña de una cuenta. Devuelve null si es correcta, o la respuesta de error.
 *  El intento se anota ANTES de revisar: así, muchos intentos a la vez tampoco pasan de 5. */
async function revisarClave(db, c, clave, error) {
  const t = ahora();
  if (await pasado(db, "ingreso", INGRESOS_POR_MINUTO)) return no("muchos_intentos");
  const r = await db.prepare(`UPDATE cuentas SET
      bloqueada_hasta = CASE WHEN intentos_fallidos + 1 >= ${MAX_FALLOS} THEN ?2 END,
      intentos_fallidos = CASE WHEN intentos_fallidos + 1 >= ${MAX_FALLOS} THEN 0 ELSE intentos_fallidos + 1 END
    WHERE id = ?1 AND (bloqueada_hasta IS NULL OR bloqueada_hasta <= ?3)`).bind(c.id, t + MINUTOS_BLOQUEO * 60, t).run();
  if (!r.meta.changes) {
    const f = await db.prepare("SELECT bloqueada_hasta AS h FROM cuentas WHERE id = ?").bind(c.id).first();
    return no("bloqueada", { minutos: Math.max(1, Math.ceil(((f?.h || t) - t) / 60)) });
  }
  if (!claveUsable(clave) || !claveCorrecta(clave, c.clave_hash)) return no(error);
  await db.prepare("UPDATE cuentas SET intentos_fallidos = 0, bloqueada_hasta = NULL, ultimo_uso = ? WHERE id = ?").bind(hoy(), c.id).run();
  return null;
}
const repetido = e => /UNIQUE constraint failed/i.test(String(e?.message));

// ---------- funciones que usa la página ----------
const FUNCIONES = {
  async registrar(db, { p_correo, p_nombre, p_clave }) {
    const correo = limpiarCorreo(p_correo), nombre = limpiarNombre(p_nombre);
    if (!correo) return no("correo_invalido");
    if (!nombre) return no("nombre_invalido");
    if (!claveNueva(p_clave)) return no("clave_invalida");
    if (claveConNombre(p_clave, null, correo)) return no("clave_con_correo");
    if (COMUNES.has(p_clave.toLowerCase())) return no("clave_comun");
    if (await pasado(db, "registro", REGISTROS_POR_MINUTO)) return no("muchos_registros");
    if (await db.prepare("SELECT 1 FROM cuentas WHERE correo = ?").bind(correo).first()) return no("correo_ocupado");
    const id = crypto.randomUUID();
    try {
      await db.prepare("INSERT INTO cuentas (id, correo, nombre, clave_hash, ultimo_uso) VALUES (?, ?, ?, ?, ?)").bind(id, correo, nombre, cifrarClave(p_clave), hoy()).run();
    } catch (e) { if (repetido(e)) return no("correo_ocupado"); throw e }
    return datosCuenta(await db.prepare(`${LEER} WHERE c.id = ?`).bind(id).first());
  },

  // Se entra con el correo (o, en cuentas antiguas sin correo, con el usuario).
  async iniciar_sesion(db, { p_usuario, p_clave }) {
    if (!claveUsable(p_clave)) return no("credenciales");
    const quien = (texto(p_usuario) || "").trim().toLowerCase();
    const c = await db.prepare(`${LEER} WHERE ${quien.includes("@") ? "c.correo" : "c.usuario"} = ?`).bind(quien).first();
    if (!c) {
      if (await pasado(db, "ingreso", INGRESOS_POR_MINUTO)) return no("muchos_intentos");
      cifrarClave(p_clave);   // misma demora si la cuenta no existe
      return no("credenciales");
    }
    return await revisarClave(db, c, p_clave, "credenciales") || datosCuenta(c);
  },

  // Datos de la sesión actual. Devuelve una sesión renovada por 30 días más.
  async mi_cuenta(db, { p_token }) {
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    if (c.ultimo_uso !== hoy()) await db.prepare("UPDATE cuentas SET ultimo_uso = ? WHERE id = ?").bind(hoy(), c.id).run();
    return datosCuenta(c);
  },

  // Cuentas antiguas: agregar correo y nombre. Al hacerlo se borran el usuario y la región.
  async completar_cuenta(db, { p_token, p_correo, p_nombre, p_clave }) {
    const correo = limpiarCorreo(p_correo), nombre = limpiarNombre(p_nombre);
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    if (c.correo !== null) return datosCuenta(c);
    if (!correo) return no("correo_invalido");
    if (!nombre) return no("nombre_invalido");
    const mal = await revisarClave(db, c, p_clave, "clave_actual"); if (mal) return mal;
    try {
      await db.prepare("UPDATE cuentas SET correo = ?, nombre = ?, usuario = NULL, region = NULL WHERE id = ? AND correo IS NULL").bind(correo, nombre, c.id).run();
    } catch (e) { if (repetido(e)) return no("correo_ocupado"); throw e }
    return datosCuenta({ ...c, correo, nombre, usuario: null });
  },

  // Cambiar la contraseña. Pide la actual; cierra todas las otras sesiones.
  async cambiar_clave(db, { p_token, p_clave_actual, p_clave_nueva }) {
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    const mal = await revisarClave(db, c, p_clave_actual, "clave_actual"); if (mal) return mal;
    if (!claveNueva(p_clave_nueva)) return no("clave_invalida");
    if (claveConNombre(p_clave_nueva, c.usuario, c.correo)) return no(c.correo === null ? "clave_con_usuario" : "clave_con_correo");
    if (COMUNES.has(p_clave_nueva.toLowerCase())) return no("clave_comun");
    const r = await db.prepare("UPDATE cuentas SET clave_hash = ?, version_sesion = version_sesion + 1 WHERE id = ? AND version_sesion = ?").bind(cifrarClave(p_clave_nueva), c.id, c.version_sesion).run();
    if (!r.meta.changes) return no("sesion");   // otro dispositivo la cambió recién
    return { ok: true, token: await emitirToken(c.id, c.version_sesion + 1, c.secreto) };
  },

  // Borrar la cuenta para siempre (su avance se borra con ella).
  async borrar_cuenta(db, { p_token, p_clave }) {
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    const mal = await revisarClave(db, c, p_clave, "credenciales"); if (mal) return mal;
    await db.prepare("DELETE FROM cuentas WHERE id = ?").bind(c.id).run();
    return { ok: true };
  },

  async leer_avance(db, { p_token }) {
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    const a = await db.prepare("SELECT datos, version FROM avance WHERE cuenta_id = ?").bind(c.id).first();
    return a ? { ok: true, datos: JSON.parse(a.datos), version: a.version } : { ok: true, datos: {}, version: 0 };
  },

  // "p_version" evita que dos dispositivos se pisen: si otro guardó antes, responde "conflicto" y la página mezcla y reintenta.
  async guardar_avance(db, { p_token, p_datos, p_version }) {
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    if (!p_datos || typeof p_datos !== "object" || Array.isArray(p_datos) || Object.keys(p_datos).some(k => !["v", "a", "t", "e", "h", "d"].includes(k))) return no("datos_invalidos");
    const datos = JSON.stringify(p_datos); if (bytes(datos).length > AVANCE_MAX) return no("datos_invalidos");
    const v = Number.isInteger(p_version) ? p_version : 0;
    const r = v === 0
      ? await db.prepare("INSERT INTO avance (cuenta_id, datos, version) SELECT id, ?2, 1 FROM cuentas WHERE id = ?1 ON CONFLICT (cuenta_id) DO NOTHING").bind(c.id, datos).run()
      : await db.prepare("UPDATE avance SET datos = ?2, version = version + 1 WHERE cuenta_id = ?1 AND version = ?3").bind(c.id, datos, v).run();
    return r.meta.changes ? { ok: true, version: v + 1 } : no("conflicto");
  },

  async borrar_avance(db, { p_token }) {
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    await db.prepare("DELETE FROM avance WHERE cuenta_id = ?").bind(c.id).run();
    return { ok: true };
  }
};

// ---------- ensayos con IA: tope diario (solo las usa el servidor, no se pueden llamar desde la página) ----------
const IA = {
  async ia_permiso(db, { p_token }) {
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    const r = await db.prepare("SELECT (SELECT ensayos FROM ia_uso WHERE cuenta_id = ?1 AND dia = ?2) AS mios, (SELECT ensayos FROM ia_dia WHERE dia = ?2) AS todos").bind(c.id, hoy()).first();
    if (r.mios >= IA_POR_CUENTA) return no("limite_cuenta", { limite: IA_POR_CUENTA });
    if (r.todos >= IA_POR_DIA) return no("limite_dia");
    return { ok: true, restantes: IA_POR_CUENTA - (r.mios || 0) };
  },
  async ia_registrar(db, { p_token, p_preguntas }) {
    const c = await cuentaDe(db, p_token); if (!c) return no("sesion");
    const n = Math.max(0, Math.min(100, Math.trunc(p_preguntas) || 0));
    const [r] = await db.batch([
      db.prepare("INSERT INTO ia_uso (cuenta_id, dia, ensayos, preguntas) VALUES (?, ?, 1, ?) ON CONFLICT (cuenta_id, dia) DO UPDATE SET ensayos = ensayos + 1, preguntas = preguntas + excluded.preguntas RETURNING ensayos").bind(c.id, hoy(), n),
      db.prepare("INSERT INTO ia_dia (dia, ensayos) VALUES (?, 1) ON CONFLICT (dia) DO UPDATE SET ensayos = ensayos + 1").bind(hoy())
    ]);
    return { ok: true, restantes: Math.max(0, IA_POR_CUENTA - r.results[0].ensayos) };
  }
};
/** Llamada interna del servidor (ver generar() en index.js). */
export const cuentasInterno = (env, fn, args) => ({ ...FUNCIONES, ...IA })[fn](env.CUENTAS_DB, args);

/** Limpieza diaria: cuentas sin uso por un año (con su avance) y contadores viejos. */
export async function limpiezaDiaria(db) {
  const dia = n => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
  await db.batch([
    db.prepare("DELETE FROM cuentas WHERE ultimo_uso < ?").bind(dia(365)),
    db.prepare("DELETE FROM por_minuto WHERE minuto < ?").bind(Math.floor(ahora() / 60) - 60),
    db.prepare("DELETE FROM ia_uso WHERE dia < ?").bind(dia(7)),
    db.prepare("DELETE FROM ia_dia WHERE dia < ?").bind(dia(30))
  ]);
}

/** POST /api/cuentas/<función>. "json" arma la respuesta (index.js). */
export async function atenderCuentas(req, env, url, json) {
  const fn = url.pathname.slice("/api/cuentas/".length);
  if (!Object.hasOwn(FUNCIONES, fn)) return json(no("no_existe"), 404);
  if (req.method !== "POST") return json(no("metodo"), 405);
  if (req.headers.get("Origin") !== url.origin) return json(no("origen"), 403);   // solo desde el propio sitio
  if (!/^application\/json\b/i.test(req.headers.get("Content-Type") || "")) return json(no("datos"), 415);
  const max = fn === "guardar_avance" ? 400000 : 4000;
  if (+req.headers.get("Content-Length") > max) return json(no("datos_invalidos"));
  const raw = await req.text(); if (raw.length > max) return json(no("datos_invalidos"));
  let args; try { args = JSON.parse(raw) } catch { args = null }
  if (!args || typeof args !== "object") return json(no("datos"), 400);
  try { return json(await FUNCIONES[fn](env.CUENTAS_DB, args)) }
  catch (e) { console.error("cuentas:", fn, String(e?.message).slice(0, 120)); return json(no("servidor"), 500) }
}
