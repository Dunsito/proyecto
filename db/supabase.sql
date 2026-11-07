-- =====================================================================
-- Cuaderno PAES · base de datos de cuentas (Supabase / PostgreSQL) · versión 2
-- Pega todo este archivo en Supabase → SQL Editor → Run.
-- Se puede volver a ejecutar sin perder las cuentas existentes.
--
-- Qué guarda: usuario, contraseña cifrada con bcrypt (hash) y región.
-- Además, datos técnicos sin información personal: intentos fallidos,
-- bloqueo temporal, versión de sesión (para cerrar sesiones al cambiar
-- la contraseña) y un contador de registros por minuto (sin datos de
-- nadie). NO guarda IP, navegador, correo, nombre real ni edad.
--
-- La tabla vive en un esquema "privado" que la API pública de Supabase
-- no expone. La página solo puede usar las 5 funciones de abajo.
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

revoke execute on all functions in schema privado from public;

-- ---------- funciones que usa la página ----------

-- Crear cuenta. La contraseña se transforma con bcrypt (costo 12) antes de guardarla.
create or replace function public.crear_cuenta(p_usuario text, p_clave text, p_region text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_usuario text := lower(btrim(coalesce(p_usuario, '')));
  v_id uuid;
  v_total integer;
begin
  if v_usuario !~ '^[a-z0-9_.]{3,20}$' then
    return json_build_object('ok', false, 'error', 'usuario_invalido');
  end if;
  if p_clave is null or char_length(p_clave) < 8 or octet_length(p_clave) > 72 then
    return json_build_object('ok', false, 'error', 'clave_invalida');
  end if;
  if position(v_usuario in lower(p_clave)) > 0 then
    return json_build_object('ok', false, 'error', 'clave_con_usuario');
  end if;
  -- máximo 30 cuentas nuevas por minuto en todo el sitio
  insert into privado.registros_por_minuto as r (minuto, total) values (date_trunc('minute', now()), 1)
    on conflict (minuto) do update set total = r.total + 1
    returning total into v_total;
  delete from privado.registros_por_minuto where minuto < now() - interval '1 hour';
  if v_total > 30 then
    return json_build_object('ok', false, 'error', 'muchos_registros');
  end if;
  insert into privado.cuentas (usuario, clave_hash, region)
  values (v_usuario, extensions.crypt(p_clave, extensions.gen_salt('bf', 12)), p_region)
  returning id into v_id;
  return json_build_object('ok', true, 'usuario', v_usuario, 'region', p_region, 'token', privado.emitir_token(v_id, 0));
exception
  when unique_violation then return json_build_object('ok', false, 'error', 'usuario_ocupado');
  when check_violation  then return json_build_object('ok', false, 'error', 'region_invalida');
end $$;

-- Iniciar sesión. Tras 5 intentos fallidos, la cuenta se bloquea 15 minutos.
create or replace function public.iniciar_sesion(p_usuario text, p_clave text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  c privado.cuentas%rowtype;
begin
  if p_clave is null or octet_length(p_clave) > 72 then
    return json_build_object('ok', false, 'error', 'credenciales');
  end if;
  select * into c from privado.cuentas where usuario = lower(btrim(coalesce(p_usuario, '')));
  if not found then
    perform extensions.crypt(p_clave, extensions.gen_salt('bf', 12));  -- misma demora si el usuario no existe
    return json_build_object('ok', false, 'error', 'credenciales');
  end if;
  if c.bloqueada_hasta is not null and c.bloqueada_hasta > now() then
    return json_build_object('ok', false, 'error', 'bloqueada',
      'minutos', ceil(extract(epoch from c.bloqueada_hasta - now()) / 60));
  end if;
  if c.clave_hash = extensions.crypt(p_clave, c.clave_hash) then
    update privado.cuentas set intentos_fallidos = 0, bloqueada_hasta = null where id = c.id;
    return json_build_object('ok', true, 'usuario', c.usuario, 'region', c.region, 'token', privado.emitir_token(c.id, c.version_sesion));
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
  return json_build_object('ok', true, 'usuario', c.usuario, 'region', c.region, 'token', privado.emitir_token(c.id, c.version_sesion));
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
  if position(c.usuario in lower(p_clave_nueva)) > 0 then
    return json_build_object('ok', false, 'error', 'clave_con_usuario');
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

-- Solo estas 5 funciones quedan disponibles para la página.
revoke execute on function public.crear_cuenta(text, text, text) from public;
revoke execute on function public.iniciar_sesion(text, text) from public;
revoke execute on function public.mi_cuenta(text) from public;
revoke execute on function public.borrar_cuenta(text, text) from public;
revoke execute on function public.cambiar_clave(text, text, text) from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'grant execute on function public.crear_cuenta(text, text, text) to anon, authenticated';
    execute 'grant execute on function public.iniciar_sesion(text, text) to anon, authenticated';
    execute 'grant execute on function public.mi_cuenta(text) to anon, authenticated';
    execute 'grant execute on function public.borrar_cuenta(text, text) to anon, authenticated';
    execute 'grant execute on function public.cambiar_clave(text, text, text) to anon, authenticated';
    execute 'revoke execute on all functions in schema privado from anon, authenticated';
  end if;
end $$;
