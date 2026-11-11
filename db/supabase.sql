-- =====================================================================
-- DalePAES · base de datos de cuentas (Supabase / PostgreSQL) · versión 5
-- Pega todo este archivo en Supabase → SQL Editor → Run.
-- Se puede volver a ejecutar sin perder las cuentas existentes.
--
-- Qué guarda: correo, nombre, contraseña cifrada con bcrypt (hash), el día
-- del último uso (sin hora) y el avance de estudio (respuestas, ensayos y
-- puntajes). Las cuentas sin uso por más de un año se borran solas.
-- Versión 5: las cuentas nuevas se crean con correo, nombre y contraseña (sin usuario ni región).
--   Las cuentas antiguas (usuario + región) entran con su usuario y la primera vez se les pide
--   correo y nombre (completar_cuenta); al completarla se borran su usuario y su región.
-- Versión 4: cuántos ensayos con IA generó cada cuenta por día (para el tope diario; se borra a los 7 días).
-- Además, datos técnicos sin información personal: intentos fallidos,
-- bloqueo temporal, versión de sesión (para cerrar sesiones al cambiar
-- la contraseña) y un contador de registros por minuto (sin datos de
-- nadie). NO guarda IP, navegador ni edad.
--
-- La tabla vive en un esquema "privado" que la API pública de Supabase
-- no expone. La página solo puede usar las 11 funciones de abajo.
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

create schema if not exists privado;
revoke all on schema privado from public;

create table if not exists privado.cuentas (
  id                uuid primary key default gen_random_uuid(),
  usuario           text not null unique check (usuario ~ '^[a-z0-9_.]{3,20}$'),
  clave_hash        text not null,
  region            text not null check (region in (
                      'Arica y Parinacota','Tarapacá','Antofagasta','Atacama','Coquimbo',
                      'Valparaíso','Metropolitana','O''Higgins','Maule','Ñuble','Biobío',
                      'La Araucanía','Los Ríos','Los Lagos','Aysén','Magallanes','Fuera de Chile')),
  intentos_fallidos smallint not null default 0,
  bloqueada_hasta   timestamptz
);
alter table privado.cuentas add column if not exists version_sesion integer not null default 0;
alter table privado.cuentas enable row level security;

-- Freno a registros masivos (bots): cuántas cuentas se crean por minuto, sin guardar quién.
create table if not exists privado.registros_por_minuto (
  minuto timestamptz primary key,
  total  integer not null default 0
);
alter table privado.registros_por_minuto enable row level security;

-- Clave secreta para firmar las sesiones (se genera sola una vez).
create table if not exists privado.config (
  id          boolean primary key default true check (id),
  clave_token bytea not null
);
alter table privado.config enable row level security;
insert into privado.config (clave_token) values (extensions.gen_random_bytes(32)) on conflict (id) do nothing;

-- ---------- versión 3: avance guardado en la cuenta ----------
-- Fecha (solo el día, sin hora) del último uso de la cuenta. Sirve para borrar
-- solas las cuentas que nadie usa hace más de un año.
alter table privado.cuentas add column if not exists ultimo_uso date not null default current_date;
create index if not exists cuentas_ultimo_uso on privado.cuentas (ultimo_uso);

-- Tu avance: respuestas de práctica, ensayos e historial de puntajes.
-- Se borra solo cuando se borra la cuenta (on delete cascade).
create table if not exists privado.avance (
  cuenta_id uuid primary key references privado.cuentas(id) on delete cascade,
  datos     jsonb not null default '{}'::jsonb check (jsonb_typeof(datos) = 'object'),
  version   integer not null default 0
);
alter table privado.avance enable row level security;

-- Contraseñas demasiado comunes (las primeras que prueba cualquier ataque).
create or replace function privado.clave_comun(p_clave text)
returns boolean language sql immutable set search_path = '' as $$
  select lower(p_clave) = any (array[
    '12345678','123456789','1234567890','12345678910','87654321','11111111','00000000','12341234',
    'password','password1','contraseña','contrasena','qwertyui','qwerty123','asdfghjk','abcd1234',
    'iloveyou','teamo123','chile123','chilechile','colocolo','universidad','uchile123','paes2026',
    'paes2027','estudiante','12121212','123123123','abc12345','11223344'])
$$;

-- Borra las cuentas sin uso hace más de un año (su avance se borra con ellas).
create or replace function privado.limpiar_inactivas()
returns void language sql security definer set search_path = '' as $$
  delete from privado.cuentas where ultimo_uso < current_date - 365;
$$;

-- ---------- versión 5: cuentas con correo y nombre ----------
alter table privado.cuentas alter column usuario drop not null;
alter table privado.cuentas alter column region drop not null;
alter table privado.cuentas add column if not exists correo text;
alter table privado.cuentas add column if not exists nombre text;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'cuentas_correo_formato') then
    alter table privado.cuentas add constraint cuentas_correo_formato check (correo is null or (
      correo = lower(correo) and char_length(correo) <= 254
      and correo ~ '^[a-z0-9._%+-]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}$'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'cuentas_nombre_formato') then
    alter table privado.cuentas add constraint cuentas_nombre_formato check (nombre is null or (
      char_length(nombre) between 2 and 40 and nombre ~ '[[:alpha:]]' and nombre !~ '[<>"&/\\@0-9[:cntrl:]]'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'cuentas_identidad') then
    alter table privado.cuentas add constraint cuentas_identidad check (correo is not null or usuario is not null);
  end if;
end $$;
create unique index if not exists cuentas_correo on privado.cuentas (correo);

-- Correo y nombre "limpios" (sin espacios de más; el correo en minúsculas). Devuelven null si no sirven.
create or replace function privado.limpiar_correo(p text)
returns text language sql immutable set search_path = '' as $$
  select case when c ~ '^[a-z0-9._%+-]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}$' and char_length(c) <= 254 then c end
  from (select lower(btrim(coalesce(p, ''))) as c) x
$$;
create or replace function privado.limpiar_nombre(p text)
returns text language sql immutable set search_path = '' as $$
  select case when char_length(n) between 2 and 40 and n ~ '[[:alpha:]]' and n !~ '[<>"&/\\@0-9[:cntrl:]]' then n end
  from (select regexp_replace(btrim(coalesce(p, '')), '\s+', ' ', 'g') as n) x
$$;
-- ¿La contraseña contiene el usuario o lo que va antes de la @ del correo? (4 letras o más)
create or replace function privado.clave_con_nombre(p_clave text, p_usuario text, p_correo text)
returns boolean language sql immutable set search_path = '' as $$
  select coalesce((char_length(p_usuario) >= 3 and position(p_usuario in lower(p_clave)) > 0), false)
      or coalesce((char_length(split_part(p_correo, '@', 1)) >= 4 and position(split_part(p_correo, '@', 1) in lower(p_clave)) > 0), false)
$$;
-- ---------- versión 4: tope diario de ensayos generados con IA ----------
-- Solo se cuenta cuántos ensayos con IA pide cada cuenta por día (no qué preguntas ni nada más).
create table if not exists privado.ia_uso (
  cuenta_id uuid not null references privado.cuentas(id) on delete cascade,
  dia       date not null default current_date,
  ensayos   integer not null default 0,
  preguntas integer not null default 0,
  primary key (cuenta_id, dia)
);
alter table privado.ia_uso enable row level security;
create table if not exists privado.ia_dia (
  dia     date primary key,
  ensayos integer not null default 0
);
alter table privado.ia_dia enable row level security;

revoke all on all tables in schema privado from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on schema privado from anon, authenticated';
    execute 'revoke all on all tables in schema privado from anon, authenticated';
  end if;
end $$;

-- ---------- sesiones firmadas (no se guardan en la base) ----------
-- Formato: <id>.<versión>.<vence_en_segundos>.<firma HMAC-SHA256>. Duran 30 días y se renuevan al usar el sitio.
-- Al cambiar la contraseña sube la versión y todas las sesiones anteriores dejan de servir.
drop function if exists privado.emitir_token(uuid);
create or replace function privado.emitir_token(p_id uuid, p_version integer)
returns text language plpgsql security definer set search_path = '' as $$
declare
  v_payload text := p_id::text || '.' || p_version::text || '.' || (extract(epoch from now() + interval '30 days'))::bigint::text;
  v_key bytea;
begin
  select clave_token into v_key from privado.config;
  return v_payload || '.' || encode(extensions.hmac(convert_to(v_payload, 'UTF8'), v_key, 'sha256'), 'hex');
end $$;

create or replace function privado.verificar_token(p_token text)
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare
  v_id text; v_ver text; v_exp text; v_sig text; v_key bytea; v_actual integer;
begin
  if p_token is null or p_token !~ '^[0-9a-f-]{36}\.[0-9]{1,9}\.[0-9]{10}\.[0-9a-f]{64}$' then return null; end if;
  v_id  := split_part(p_token, '.', 1);
  v_ver := split_part(p_token, '.', 2);
  v_exp := split_part(p_token, '.', 3);
  v_sig := split_part(p_token, '.', 4);
  if v_exp::bigint < extract(epoch from now())::bigint then return null; end if;
  select clave_token into v_key from privado.config;
  if encode(extensions.hmac(convert_to(v_id || '.' || v_ver || '.' || v_exp, 'UTF8'), v_key, 'sha256'), 'hex') <> v_sig then return null; end if;
  select version_sesion into v_actual from privado.cuentas where id = v_id::uuid;
  if v_actual is null or v_actual <> v_ver::integer then return null; end if;
  return v_id::uuid;
end $$;

-- Lo que la página recibe de la cuenta (nunca la contraseña).
create or replace function privado.datos_cuenta(c privado.cuentas)
returns json language sql security definer set search_path = '' as $$
  select json_build_object('ok', true, 'usuario', c.usuario, 'correo', c.correo, 'nombre', c.nombre,
    'completar', c.correo is null, 'token', privado.emitir_token(c.id, c.version_sesion))
$$;

revoke execute on all functions in schema privado from public;

-- ---------- funciones que usa la página ----------

-- Crear cuenta (versión 5): correo, nombre y contraseña. La contraseña se transforma con bcrypt (costo 12).
-- La función antigua (usuario + región) ya no existe: las cuentas nuevas siempre llevan correo.
drop function if exists public.crear_cuenta(text, text, text);
create or replace function public.registrar(p_correo text, p_nombre text, p_clave text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_correo text := privado.limpiar_correo(p_correo);
  v_nombre text := privado.limpiar_nombre(p_nombre);
  v_id uuid;
  v_total integer;
  c privado.cuentas%rowtype;
begin
  if v_correo is null then
    return json_build_object('ok', false, 'error', 'correo_invalido');
  end if;
  if v_nombre is null then
    return json_build_object('ok', false, 'error', 'nombre_invalido');
  end if;
  if p_clave is null or char_length(p_clave) < 8 or octet_length(p_clave) > 72 then
    return json_build_object('ok', false, 'error', 'clave_invalida');
  end if;
  if privado.clave_con_nombre(p_clave, null, v_correo) then
    return json_build_object('ok', false, 'error', 'clave_con_correo');
  end if;
  if privado.clave_comun(p_clave) then
    return json_build_object('ok', false, 'error', 'clave_comun');
  end if;
  perform privado.limpiar_inactivas();
  -- máximo 30 cuentas nuevas por minuto en todo el sitio
  insert into privado.registros_por_minuto as r (minuto, total) values (date_trunc('minute', now()), 1)
    on conflict (minuto) do update set total = r.total + 1
    returning total into v_total;
  delete from privado.registros_por_minuto where minuto < now() - interval '1 hour';
  if v_total > 30 then
    return json_build_object('ok', false, 'error', 'muchos_registros');
  end if;
  insert into privado.cuentas (correo, nombre, clave_hash)
  values (v_correo, v_nombre, extensions.crypt(p_clave, extensions.gen_salt('bf', 12)))
  returning * into c;
  return privado.datos_cuenta(c);
exception
  when unique_violation then return json_build_object('ok', false, 'error', 'correo_ocupado');
  when check_violation  then return json_build_object('ok', false, 'error', 'datos_invalidos');
end $$;

-- Iniciar sesión con el correo (o, en cuentas antiguas sin correo, con el usuario).
-- Tras 5 intentos fallidos, la cuenta se bloquea 15 minutos.
create or replace function public.iniciar_sesion(p_usuario text, p_clave text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  c privado.cuentas%rowtype;
  v_id text := lower(btrim(coalesce(p_usuario, '')));
begin
  if p_clave is null or octet_length(p_clave) > 72 then
    return json_build_object('ok', false, 'error', 'credenciales');
  end if;
  if position('@' in v_id) > 0 then
    select * into c from privado.cuentas where correo = v_id;
  else
    select * into c from privado.cuentas where usuario = v_id;
  end if;
  if not found then
    perform extensions.crypt(p_clave, extensions.gen_salt('bf', 12));  -- misma demora si el usuario no existe
    return json_build_object('ok', false, 'error', 'credenciales');
  end if;
  if c.bloqueada_hasta is not null and c.bloqueada_hasta > now() then
    return json_build_object('ok', false, 'error', 'bloqueada',
      'minutos', ceil(extract(epoch from c.bloqueada_hasta - now()) / 60));
  end if;
  if c.clave_hash = extensions.crypt(p_clave, c.clave_hash) then
    update privado.cuentas set intentos_fallidos = 0, bloqueada_hasta = null, ultimo_uso = current_date where id = c.id;
    perform privado.limpiar_inactivas();
    return privado.datos_cuenta(c);
  end if;
  if c.intentos_fallidos + 1 >= 5 then
    update privado.cuentas set intentos_fallidos = 0, bloqueada_hasta = now() + interval '15 minutes' where id = c.id;
  else
    update privado.cuentas set intentos_fallidos = c.intentos_fallidos + 1 where id = c.id;
  end if;
  return json_build_object('ok', false, 'error', 'credenciales');
end $$;

-- Datos de la sesión actual. Devuelve una sesión renovada por 30 días más.
create or replace function public.mi_cuenta(p_token text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
  c privado.cuentas%rowtype;
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  select * into c from privado.cuentas where id = v_id;
  if not found then return json_build_object('ok', false, 'error', 'sesion'); end if;
  if c.ultimo_uso <> current_date then
    update privado.cuentas set ultimo_uso = current_date where id = c.id;
  end if;
  return privado.datos_cuenta(c);
end $$;

-- Cuentas antiguas: agregar correo y nombre. Al hacerlo se borran el usuario y la región
-- (desde ahí se entra con el correo). Pide la contraseña para confirmar.
create or replace function public.completar_cuenta(p_token text, p_correo text, p_nombre text, p_clave text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
  v_correo text := privado.limpiar_correo(p_correo);
  v_nombre text := privado.limpiar_nombre(p_nombre);
  c privado.cuentas%rowtype;
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  select * into c from privado.cuentas where id = v_id;
  if not found then return json_build_object('ok', false, 'error', 'sesion'); end if;
  if c.correo is not null then return privado.datos_cuenta(c); end if;
  if v_correo is null then return json_build_object('ok', false, 'error', 'correo_invalido'); end if;
  if v_nombre is null then return json_build_object('ok', false, 'error', 'nombre_invalido'); end if;
  if c.bloqueada_hasta is not null and c.bloqueada_hasta > now() then
    return json_build_object('ok', false, 'error', 'bloqueada',
      'minutos', ceil(extract(epoch from c.bloqueada_hasta - now()) / 60));
  end if;
  if p_clave is null or octet_length(p_clave) > 72 or c.clave_hash <> extensions.crypt(p_clave, c.clave_hash) then
    if c.intentos_fallidos + 1 >= 5 then
      update privado.cuentas set intentos_fallidos = 0, bloqueada_hasta = now() + interval '15 minutes' where id = c.id;
    else
      update privado.cuentas set intentos_fallidos = c.intentos_fallidos + 1 where id = c.id;
    end if;
    return json_build_object('ok', false, 'error', 'clave_actual');
  end if;
  update privado.cuentas set correo = v_correo, nombre = v_nombre, usuario = null, region = null, intentos_fallidos = 0
   where id = c.id returning * into c;
  return privado.datos_cuenta(c);
exception
  when unique_violation then return json_build_object('ok', false, 'error', 'correo_ocupado');
end $$;

-- Cambiar la contraseña. Pide la actual; cierra todas las otras sesiones.
create or replace function public.cambiar_clave(p_token text, p_clave_actual text, p_clave_nueva text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
  c privado.cuentas%rowtype;
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  select * into c from privado.cuentas where id = v_id;
  if not found then return json_build_object('ok', false, 'error', 'sesion'); end if;
  if c.bloqueada_hasta is not null and c.bloqueada_hasta > now() then
    return json_build_object('ok', false, 'error', 'bloqueada',
      'minutos', ceil(extract(epoch from c.bloqueada_hasta - now()) / 60));
  end if;
  if p_clave_actual is null or octet_length(p_clave_actual) > 72 or c.clave_hash <> extensions.crypt(p_clave_actual, c.clave_hash) then
    if c.intentos_fallidos + 1 >= 5 then
      update privado.cuentas set intentos_fallidos = 0, bloqueada_hasta = now() + interval '15 minutes' where id = c.id;
    else
      update privado.cuentas set intentos_fallidos = c.intentos_fallidos + 1 where id = c.id;
    end if;
    return json_build_object('ok', false, 'error', 'clave_actual');
  end if;
  if p_clave_nueva is null or char_length(p_clave_nueva) < 8 or octet_length(p_clave_nueva) > 72 then
    return json_build_object('ok', false, 'error', 'clave_invalida');
  end if;
  if privado.clave_con_nombre(p_clave_nueva, c.usuario, c.correo) then
    return json_build_object('ok', false, 'error', case when c.correo is null then 'clave_con_usuario' else 'clave_con_correo' end);
  end if;
  if privado.clave_comun(p_clave_nueva) then
    return json_build_object('ok', false, 'error', 'clave_comun');
  end if;
  update privado.cuentas
     set clave_hash = extensions.crypt(p_clave_nueva, extensions.gen_salt('bf', 12)),
         version_sesion = c.version_sesion + 1, intentos_fallidos = 0, bloqueada_hasta = null
   where id = c.id;
  return json_build_object('ok', true, 'token', privado.emitir_token(c.id, c.version_sesion + 1));
end $$;

-- Borrar la cuenta para siempre. Pide la sesión y la contraseña.
create or replace function public.borrar_cuenta(p_token text, p_clave text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
  c privado.cuentas%rowtype;
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  select * into c from privado.cuentas where id = v_id;
  if not found then return json_build_object('ok', false, 'error', 'sesion'); end if;
  if p_clave is null or octet_length(p_clave) > 72 or c.clave_hash <> extensions.crypt(p_clave, c.clave_hash) then
    return json_build_object('ok', false, 'error', 'credenciales');
  end if;
  delete from privado.cuentas where id = v_id;
  return json_build_object('ok', true);
end $$;

-- ---------- avance en la cuenta ----------
-- Leer tu avance. Solo con una sesión válida, y solo el de tu propia cuenta.
create or replace function public.leer_avance(p_token text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
  a privado.avance%rowtype;
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  select * into a from privado.avance where cuenta_id = v_id;
  if not found then return json_build_object('ok', true, 'datos', '{}'::json, 'version', 0); end if;
  return json_build_object('ok', true, 'datos', a.datos, 'version', a.version);
end $$;

-- Guardar tu avance. "p_version" evita que dos dispositivos se pisen:
-- si otro guardó antes, responde "conflicto" y la página mezcla y reintenta.
create or replace function public.guardar_avance(p_token text, p_datos jsonb, p_version integer)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
  a privado.avance%rowtype;
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  -- Solo se acepta la forma esperada: un objeto con las partes conocidas y de tamaño acotado.
  if p_datos is null or jsonb_typeof(p_datos) <> 'object' or octet_length(p_datos::text) > 300000
     or exists (select 1 from jsonb_object_keys(p_datos) k where k not in ('v', 'a', 't', 'e', 'h', 'd')) then
    return json_build_object('ok', false, 'error', 'datos_invalidos');
  end if;
  select * into a from privado.avance where cuenta_id = v_id for update;
  if not found then
    if coalesce(p_version, 0) <> 0 then
      return json_build_object('ok', false, 'error', 'conflicto');
    end if;
    insert into privado.avance (cuenta_id, datos, version) values (v_id, p_datos, 1)
      on conflict (cuenta_id) do nothing;
    if not found then return json_build_object('ok', false, 'error', 'conflicto'); end if;
    return json_build_object('ok', true, 'version', 1);
  end if;
  if a.version <> coalesce(p_version, -1) then
    return json_build_object('ok', false, 'error', 'conflicto');
  end if;
  update privado.avance set datos = p_datos, version = a.version + 1 where cuenta_id = v_id;
  return json_build_object('ok', true, 'version', a.version + 1);
end $$;

-- Borrar tu avance del servidor (la cuenta sigue existiendo).
create or replace function public.borrar_avance(p_token text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  delete from privado.avance where cuenta_id = v_id;
  return json_build_object('ok', true);
end $$;

-- ---------- ensayos con IA: tope diario ----------
-- Topes: por cuenta y en total por día (protege el saldo de la IA). Cambia los números aquí si quieres.
create or replace function privado.ia_topes(out por_cuenta integer, out por_dia integer)
language sql immutable set search_path = '' as $$ select 10, 800 $$;

-- ¿Puede generar un ensayo con IA ahora? (no cuenta nada; solo revisa)
create or replace function public.ia_permiso(p_token text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
  v_cuenta integer; v_total integer; t record;
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  select * into t from privado.ia_topes();
  delete from privado.ia_uso where dia < current_date - 7;
  delete from privado.ia_dia where dia < current_date - 30;
  select coalesce(sum(ensayos), 0) into v_cuenta from privado.ia_uso where cuenta_id = v_id and dia = current_date;
  select coalesce(sum(ensayos), 0) into v_total from privado.ia_dia where dia = current_date;
  if v_cuenta >= t.por_cuenta then return json_build_object('ok', false, 'error', 'limite_cuenta', 'limite', t.por_cuenta); end if;
  if v_total >= t.por_dia then return json_build_object('ok', false, 'error', 'limite_dia'); end if;
  return json_build_object('ok', true, 'restantes', t.por_cuenta - v_cuenta);
end $$;

-- Anota un ensayo con IA ya generado (lo llama el servidor del sitio después de generarlo).
create or replace function public.ia_registrar(p_token text, p_preguntas integer)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := privado.verificar_token(p_token);
  v_cuenta integer; t record;
begin
  if v_id is null then return json_build_object('ok', false, 'error', 'sesion'); end if;
  select * into t from privado.ia_topes();
  insert into privado.ia_uso as u (cuenta_id, dia, ensayos, preguntas) values (v_id, current_date, 1, greatest(0, least(coalesce(p_preguntas, 0), 100)))
    on conflict (cuenta_id, dia) do update set ensayos = u.ensayos + 1, preguntas = u.preguntas + excluded.preguntas
    returning ensayos into v_cuenta;
  insert into privado.ia_dia as d (dia, ensayos) values (current_date, 1)
    on conflict (dia) do update set ensayos = d.ensayos + 1;
  return json_build_object('ok', true, 'restantes', greatest(0, t.por_cuenta - v_cuenta));
end $$;

-- Solo estas 11 funciones quedan disponibles para la página.
revoke execute on function public.registrar(text, text, text) from public;
revoke execute on function public.completar_cuenta(text, text, text, text) from public;
revoke execute on function public.iniciar_sesion(text, text) from public;
revoke execute on function public.mi_cuenta(text) from public;
revoke execute on function public.borrar_cuenta(text, text) from public;
revoke execute on function public.cambiar_clave(text, text, text) from public;
revoke execute on function public.leer_avance(text) from public;
revoke execute on function public.guardar_avance(text, jsonb, integer) from public;
revoke execute on function public.borrar_avance(text) from public;
revoke execute on function public.ia_permiso(text) from public;
revoke execute on function public.ia_registrar(text, integer) from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'grant execute on function public.registrar(text, text, text) to anon, authenticated';
    execute 'grant execute on function public.completar_cuenta(text, text, text, text) to anon, authenticated';
    execute 'grant execute on function public.iniciar_sesion(text, text) to anon, authenticated';
    execute 'grant execute on function public.mi_cuenta(text) to anon, authenticated';
    execute 'grant execute on function public.borrar_cuenta(text, text) to anon, authenticated';
    execute 'grant execute on function public.cambiar_clave(text, text, text) to anon, authenticated';
    execute 'grant execute on function public.leer_avance(text) to anon, authenticated';
    execute 'grant execute on function public.guardar_avance(text, jsonb, integer) to anon, authenticated';
    execute 'grant execute on function public.borrar_avance(text) to anon, authenticated';
    execute 'grant execute on function public.ia_permiso(text) to anon, authenticated';
    execute 'grant execute on function public.ia_registrar(text, integer) to anon, authenticated';
    execute 'revoke execute on all functions in schema privado from anon, authenticated';
  end if;
end $$;
