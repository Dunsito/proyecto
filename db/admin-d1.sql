-- =====================================================================
-- DalePAES · consultas de administración para las cuentas en Cloudflare D1
-- (Mientras las cuentas sigan en Supabase, usar db/admin.sql.)
-- Úsalas en Cloudflare → Storage & Databases → D1 → dalepaes-cuentas → Console, de a una.
-- =====================================================================

-- 1) Cuántas cuentas hay, y cuántas antiguas siguen sin correo
SELECT count(*) AS cuentas, sum(correo IS NULL) AS sin_correo FROM cuentas;

-- 2) Cuentas creadas e ingresos por minuto (para ver si hay un ataque de robots)
SELECT tipo, datetime(minuto * 60, 'unixepoch') AS minuto_utc, total FROM por_minuto ORDER BY minuto DESC LIMIT 60;

-- 3) Buscar una cuenta (si es antigua y no tiene correo, cambia "correo" por "usuario")
SELECT correo, nombre, usuario, intentos_fallidos, datetime(bloqueada_hasta, 'unixepoch') AS bloqueada_hasta_utc FROM cuentas WHERE correo = 'escribe_el_correo_aqui';

-- 4) Desbloquear una cuenta antes de los 15 minutos
UPDATE cuentas SET intentos_fallidos = 0, bloqueada_hasta = NULL WHERE correo = 'escribe_el_correo_aqui';

-- 5) Borrar una cuenta (nombre ofensivo, o si la persona lo pide y no puede entrar)
DELETE FROM cuentas WHERE correo = 'escribe_el_correo_aqui';

-- 6) Cerrar todas las sesiones de una cuenta
UPDATE cuentas SET version_sesion = version_sesion + 1 WHERE correo = 'escribe_el_correo_aqui';

-- 7) Cerrar TODAS las sesiones de TODOS
-- UPDATE config SET clave_token = lower(hex(randomblob(32)));

-- 8) Cuántas cuentas guardan su avance y cuánto pesa
SELECT count(*) AS cuentas_con_avance, sum(length(datos)) / 1024 AS kb FROM avance;

-- 9) Cuentas activas por mes (según el día de último uso; no hay más detalle que eso)
SELECT substr(ultimo_uso, 1, 7) AS mes, count(*) AS cuentas FROM cuentas GROUP BY 1 ORDER BY 1 DESC;

-- 10) Borrar solo el avance guardado de una cuenta
DELETE FROM avance WHERE cuenta_id = (SELECT id FROM cuentas WHERE correo = 'escribe_el_correo_aqui');

-- NOTA: no existe forma de ver ni recuperar contraseñas.
