// Mudanza de las cuentas entre Supabase y Cloudflare D1. Los pasos, en orden, están en db/MUDANZA.md.
// Los datos van directo de una base a la otra pasando por la memoria de este computador: en pantalla solo salen cantidades.
//   node db/mudanza.mjs preparar   crea el secreto de un solo uso y los .sql para Supabase (carpeta .mudanza/, fuera de git)
//   node db/mudanza.mjs copiar     Supabase → Cloudflare, y compara dato por dato
//   node db/mudanza.mjs volver     Cloudflare → Supabase (vuelta atrás), y compara dato por dato
//   node db/mudanza.mjs limpiar    borra .mudanza/
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto"; import { fileURLToPath, pathToFileURL } from "node:url"; import { isDeepStrictEqual } from "node:util";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), DIR = path.join(ROOT, ".mudanza");
const BASE = process.env.MUDANZA_D1 || "dalepaes-cuentas";   // MUDANZA_D1 y MUDANZA_SUPABASE: solo para ensayar con bases de prueba
const COLS = ["id", "correo", "nombre", "usuario", "region", "clave_hash", "intentos_fallidos", "bloqueada_hasta", "version_sesion", "ultimo_uso"];
const FUNCS = ["registrar(text,text,text)", "completar_cuenta(text,text,text,text)", "iniciar_sesion(text,text)", "borrar_cuenta(text,text)", "cambiar_clave(text,text,text)",
  "leer_avance(text)", "guardar_avance(text,jsonb,integer)", "borrar_avance(text)", "ia_permiso(text)", "ia_registrar(text,integer)"];

// ---------- lo que se ejecuta en Supabase → SQL Editor ----------
// Pausa: nadie puede cambiar nada en Supabase mientras se copia (mi_cuenta queda, la usa la visita diaria).
export const sqlPausar = FUNCS.map(f => `revoke execute on function public.${f} from anon, authenticated;`).join("\n") + "\n";
export const sqlReanudar = FUNCS.map(f => `grant execute on function public.${f} to anon, authenticated;`).join("\n") + "\n";
// Puerta temporal: solo se abre con el secreto (aquí va su huella, no el secreto) y se cierra sola a las 2 horas.
export const sqlAbrir = (huella, hasta) => `
create or replace function privado.mudanza_ok(p_secreto text) returns boolean language sql stable set search_path = '' as $$
  select now() < '${hasta}'::timestamptz and encode(extensions.digest(coalesce(p_secreto, ''), 'sha256'), 'hex') = '${huella}' $$;
create or replace function public.mudanza_exportar(p_secreto text) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not privado.mudanza_ok(p_secreto) then return null; end if;
  return json_build_object(
    'secreto', (select encode(clave_token, 'hex') from privado.config),
    'cuentas', (select coalesce(json_agg(json_build_object(${COLS.map(c => `'${c}', ${c === "bloqueada_hasta" ? "ceil(extract(epoch from bloqueada_hasta))::bigint" : c}`).join(", ")})), '[]'::json) from privado.cuentas),
    'avance', (select coalesce(json_agg(json_build_object('cuenta_id', cuenta_id, 'datos', datos, 'version', version)), '[]'::json) from privado.avance));
end $$;
-- Vuelta atrás: reemplaza todo lo que hay en Supabase por lo que llega, en una sola operación (o entra todo o no entra nada).
create or replace function public.mudanza_importar(p_secreto text, p_datos jsonb) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not privado.mudanza_ok(p_secreto) then return null; end if;
  delete from privado.cuentas where true;
  insert into privado.cuentas (${COLS.join(", ")})
    select ${COLS.map(c => c === "bloqueada_hasta" ? "to_timestamp(bloqueada_hasta)" : c).join(", ")} from jsonb_to_recordset(p_datos->'cuentas') as x(id uuid, correo text, nombre text, usuario text,
      region text, clave_hash text, intentos_fallidos smallint, bloqueada_hasta bigint, version_sesion integer, ultimo_uso date);
  insert into privado.avance (cuenta_id, datos, version)
    select cuenta_id, datos, version from jsonb_to_recordset(p_datos->'avance') as x(cuenta_id uuid, datos jsonb, version integer);
  update privado.config set clave_token = decode(p_datos->>'secreto', 'hex') where true;
  return json_build_object('cuentas', (select count(*) from privado.cuentas), 'avance', (select count(*) from privado.avance));
end $$;
revoke execute on function privado.mudanza_ok(text) from public;
revoke execute on function public.mudanza_exportar(text), public.mudanza_importar(text, jsonb) from public;
grant execute on function public.mudanza_exportar(text), public.mudanza_importar(text, jsonb) to anon;
`;
export const sqlCerrar = `drop function if exists public.mudanza_exportar(text);
drop function if exists public.mudanza_importar(text, jsonb);
drop function if exists privado.mudanza_ok(text);
`;

// ---------- lo que se ejecuta en Cloudflare D1 ----------
const v = x => x === null || x === undefined ? "NULL" : typeof x === "number" ? String(x) : `'${String(x).replace(/'/g, "''")}'`;
export function sqlParaD1({ secreto, cuentas, avance }) {
  const L = ["DELETE FROM cuentas;", `UPDATE config SET clave_token = ${v(secreto)} WHERE id = 1;`,
    ...cuentas.map(c => `INSERT INTO cuentas (${COLS.join(", ")}) VALUES (${COLS.map(k => v(c[k])).join(", ")});`),
    ...avance.map(a => `INSERT INTO avance (cuenta_id, datos, version) VALUES (${v(a.cuenta_id)}, ${v(JSON.stringify(a.datos))}, ${v(a.version)});`)];
  const largo = Math.max(...L.map(x => Buffer.byteLength(x)));   // D1 acepta hasta 100 KB por instrucción
  if (largo > 95000) throw new Error("hay un avance demasiado grande para copiarlo así: " + largo + " bytes");
  return L.join("\n") + "\n";
}
export const LEER_D1 = ["SELECT clave_token AS secreto FROM config", `SELECT ${COLS.join(", ")} FROM cuentas`, "SELECT cuenta_id, datos, version FROM avance"];
export const deD1 = ([cfg, cuentas, avance]) => ({ secreto: cfg[0].secreto, cuentas: cuentas.map(c => ({ ...c })), avance: avance.map(a => ({ ...a, datos: JSON.parse(a.datos) })) });

/** ¿Las dos copias son idénticas? */
export function iguales(a, b) {
  const orden = x => ({ secreto: x.secreto, cuentas: Object.fromEntries(x.cuentas.map(c => [c.id, c])), avance: Object.fromEntries(x.avance.map(c => [c.cuenta_id, c])) });
  return a.cuentas.length === b.cuentas.length && a.avance.length === b.avance.length && isDeepStrictEqual(orden(a), orden(b));
}

// ---------- uso desde la terminal ----------
function wrangler(...args) {
  const w = process.env.WRANGLER_JS;   // ruta a wrangler.js, si no se quiere usar npx
  const o = { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"], env: { ...process.env, WRANGLER_HIDE_BANNER: "true" } };
  return w ? execFileSync(process.execPath, [w, ...args], o) : execFileSync("npx", ["wrangler", ...args.map(a => /\s/.test(a) ? `"${a}"` : a)], { ...o, shell: true });
}
const d1 = sql => { const t = wrangler("d1", "execute", BASE, "--remote", "--json", "--command", sql); return JSON.parse(t.slice(t.indexOf("["))) };
const leerD1 = () => deD1(LEER_D1.map(q => d1(q)[0].results));
async function supabase(fn, args) {
  const cfg = fs.readFileSync(path.join(ROOT, "cuaderno/config.js"), "utf8"), de = k => new RegExp(`${k}:\\s*"([^"]+)"`).exec(cfg)[1];
  const r = await fetch(`${process.env.MUDANZA_SUPABASE || de("supabaseUrl")}/rest/v1/rpc/${fn}`, { method: "POST", headers: { "Content-Type": "application/json", apikey: de("supabaseKey") },
    body: JSON.stringify({ p_secreto: fs.readFileSync(path.join(DIR, "secreto"), "utf8"), ...args }) });
  const j = r.ok ? await r.json() : null;
  if (!j) throw new Error(`Supabase no abrió la puerta (${r.status}). ¿Se ejecutó abrir.sql hace menos de 2 horas?`);
  return j;
}
const resumen = x => `${x.cuentas.length} cuentas, ${x.avance.length} avances`;

async function main(paso) {
  if (paso === "preparar") {
    fs.mkdirSync(DIR, { recursive: true });
    const secreto = randomBytes(32).toString("hex"), huella = createHash("sha256").update(secreto).digest("hex");
    const pon = (f, t) => fs.writeFileSync(path.join(DIR, f), t);
    pon("secreto", secreto); pon("pausar.sql", sqlPausar); pon("reanudar.sql", sqlReanudar); pon("cerrar.sql", sqlCerrar);
    pon("abrir.sql", sqlAbrir(huella, new Date(Date.now() + 2 * 3600e3).toISOString()));
    console.log("Listo: .mudanza/ con pausar.sql, abrir.sql, cerrar.sql y reanudar.sql");
  } else if (paso === "copiar") {
    if (d1("SELECT count(*) AS n FROM cuentas")[0].results[0].n && !process.argv.includes("--reemplazar")) throw new Error("Cloudflare ya tiene cuentas. Para reemplazarlas todas, agrega --reemplazar");
    const datos = await supabase("mudanza_exportar"), f = path.join(DIR, "datos.sql");
    try { fs.writeFileSync(f, sqlParaD1(datos)); wrangler("d1", "execute", BASE, "--remote", "--yes", "--file", f) } finally { fs.rmSync(f, { force: true }) }
    const copia = leerD1();
    console.log("Supabase:  ", resumen(datos)); console.log("Cloudflare:", resumen(copia));
    if (!iguales(datos, copia)) throw new Error("Las copias NO son iguales: no activar el cambio.");
    console.log("OK: las dos copias son idénticas");
  } else if (paso === "volver") {
    const datos = leerD1(); if (!datos.cuentas.length) throw new Error("Cloudflare no tiene cuentas: no se toca Supabase.");
    await supabase("mudanza_importar", { p_datos: datos });
    const copia = await supabase("mudanza_exportar");
    console.log("Cloudflare:", resumen(datos)); console.log("Supabase:  ", resumen(copia));
    if (!iguales(datos, copia)) throw new Error("Las copias NO son iguales.");
    console.log("OK: las dos copias son idénticas");
  } else if (paso === "limpiar") { fs.rmSync(DIR, { recursive: true, force: true }); console.log("Listo") }
  else { console.log("Pasos: preparar, copiar, volver, limpiar. Ver db/MUDANZA.md"); process.exitCode = 1 }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv[2]).catch(e => { console.error("ERROR:", e.message.split("\n")[0]); process.exit(1) });
