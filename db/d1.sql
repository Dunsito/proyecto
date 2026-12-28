-- =====================================================================
-- DalePAES · base de datos de cuentas en Cloudflare D1 (SQLite)
-- Reemplaza a db/supabase.sql cuando se active el cambio (ver db/MUDANZA.md).
-- Se puede volver a ejecutar sin perder las cuentas.
--
-- Guarda lo mismo que antes: correo, nombre, contraseña cifrada con bcrypt, el día del último uso (sin hora)
-- y el avance de estudio. Datos técnicos sin información personal: intentos fallidos, bloqueo temporal,
-- versión de sesión y contadores por minuto. NO guarda IP, navegador ni edad.
--
-- Nadie llega a estas tablas desde internet: solo el servidor del sitio (worker/cuentas.js), que además
-- revisa el formato del correo, el nombre y la contraseña (SQLite no trae expresiones regulares).
-- =====================================================================

CREATE TABLE IF NOT EXISTS cuentas (
  id                TEXT PRIMARY KEY CHECK (length(id) = 36),
  correo            TEXT UNIQUE CHECK (correo IS NULL OR (correo = lower(correo) AND length(correo) <= 254 AND correo LIKE '_%@_%._%')),
  nombre            TEXT CHECK (nombre IS NULL OR length(nombre) BETWEEN 2 AND 40),
  usuario           TEXT UNIQUE CHECK (usuario IS NULL OR length(usuario) BETWEEN 3 AND 20),   -- solo cuentas antiguas
  region            TEXT,                                                                       -- solo cuentas antiguas
  clave_hash        TEXT NOT NULL CHECK (length(clave_hash) = 60 AND clave_hash LIKE '$2a$%'),
  intentos_fallidos INTEGER NOT NULL DEFAULT 0,
  bloqueada_hasta   INTEGER,                                                                    -- segundos (hora Unix)
  version_sesion    INTEGER NOT NULL DEFAULT 0,
  ultimo_uso        TEXT NOT NULL DEFAULT (date('now')) CHECK (ultimo_uso IS date(ultimo_uso)),  -- solo el día
  CHECK (correo IS NOT NULL OR usuario IS NOT NULL)
) STRICT;
CREATE INDEX IF NOT EXISTS cuentas_ultimo_uso ON cuentas (ultimo_uso);

-- El avance se borra solo cuando se borra la cuenta.
CREATE TABLE IF NOT EXISTS avance (
  cuenta_id TEXT PRIMARY KEY REFERENCES cuentas(id) ON DELETE CASCADE,
  datos     TEXT NOT NULL CHECK (json_valid(datos) AND json_type(datos) = 'object'),
  version   INTEGER NOT NULL DEFAULT 1
) STRICT;

-- Freno a los robots: cuántos registros e ingresos hay por minuto en todo el sitio, sin guardar de quién.
CREATE TABLE IF NOT EXISTS por_minuto (
  tipo   TEXT NOT NULL,
  minuto INTEGER NOT NULL,
  total  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (tipo, minuto)
) STRICT;

-- Clave secreta que firma las sesiones (se crea sola una vez; en la mudanza se copia la de Supabase
-- para que nadie tenga que volver a entrar).
CREATE TABLE IF NOT EXISTS config (
  id          INTEGER PRIMARY KEY CHECK (id = 1),
  clave_token TEXT NOT NULL CHECK (length(clave_token) = 64)
) STRICT;
INSERT INTO config (id, clave_token) VALUES (1, lower(hex(randomblob(32)))) ON CONFLICT (id) DO NOTHING;

-- Ensayos con IA por cuenta y por día (solo la cantidad).
CREATE TABLE IF NOT EXISTS ia_uso (
  cuenta_id TEXT NOT NULL REFERENCES cuentas(id) ON DELETE CASCADE,
  dia       TEXT NOT NULL,
  ensayos   INTEGER NOT NULL DEFAULT 0,
  preguntas INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (cuenta_id, dia)
) STRICT;
CREATE TABLE IF NOT EXISTS ia_dia (
  dia     TEXT PRIMARY KEY,
  ensayos INTEGER NOT NULL DEFAULT 0
) STRICT;
