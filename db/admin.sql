-- =====================================================================
-- DalePAES · consultas de administración
-- Úsalas en Supabase → SQL Editor. Copia SOLO la consulta que necesites
-- (selecciónala y presiona Run). Nunca pongas esto en la página web.
-- =====================================================================

-- 1) Cuántas cuentas hay en total
select count(*) as cuentas from privado.cuentas;

-- 2) Cuentas antiguas que todavía no agregan correo (entran con usuario)
select count(*) as cuentas_sin_correo from privado.cuentas where correo is null;

-- 3) Cuentas creadas por minuto en la última hora (para ver si hay un ataque de bots)
select minuto, total from privado.registros_por_minuto order by minuto desc;

-- 4) Buscar una cuenta (por ejemplo, si alguien escribe pidiendo ayuda).
--    En todas estas consultas, escribe el correo; para una cuenta antigua sin correo, cambia "correo" por "usuario".
select correo, nombre, usuario, intentos_fallidos, bloqueada_hasta
from privado.cuentas
where correo = 'escribe_el_correo_aqui';

-- 5) Desbloquear una cuenta antes de los 15 minutos
update privado.cuentas set intentos_fallidos = 0, bloqueada_hasta = null
where correo = 'escribe_el_correo_aqui';

-- 6) Borrar una cuenta (nombre ofensivo, o si la persona lo pide y no puede entrar)
delete from privado.cuentas where correo = 'escribe_el_correo_aqui';

-- 7) Cerrar todas las sesiones de una cuenta (por ejemplo, si cree que alguien más la usa)
update privado.cuentas set version_sesion = version_sesion + 1
where correo = 'escribe_el_correo_aqui';

-- 8) Cerrar TODAS las sesiones de TODOS (cambia la clave secreta de las sesiones)
-- update privado.config set clave_token = extensions.gen_random_bytes(32);

-- 9) Cuántas cuentas tienen su avance guardado y cuánto pesa en total
select count(*) as cuentas_con_avance, pg_size_pretty(sum(pg_column_size(datos))) as tamano_total
from privado.avance;

-- 10) Cuentas activas por mes (según el día de último uso; no hay más detalle que eso)
select date_trunc('month', ultimo_uso)::date as mes, count(*) as cuentas
from privado.cuentas group by 1 order by 1 desc;

-- 11) Borrar solo el avance guardado de una cuenta (la cuenta sigue existiendo)
delete from privado.avance
where cuenta_id = (select id from privado.cuentas where correo = 'escribe_el_correo_aqui');

-- NOTA: no existe forma de ver ni recuperar contraseñas. Si alguien la olvidó,
-- lo único posible es borrar su cuenta (consulta 6) para que cree una nueva.
