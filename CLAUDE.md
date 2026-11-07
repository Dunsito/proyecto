# Cuaderno PAES — guía para Claude Code

Sitio gratuito de estudio para la PAES (Chile, Admisión 2027): lecciones, ~650 preguntas por tema, pizarra flotante,
cuentas opcionales (Supabase) y una sección "Ultra intensivo" con 5 ensayos completos por prueba (M1, CL, M2, Ciencias-Biología).
El dueño es principiante en programación: explícale los cambios en español simple y sin jerga.

## Estructura
- `cuaderno/` — **código fuente** de la app (sin framework, JS plano).
  - `main.js` — toda la lógica: rutas por hash (`#inicio`, `#t-x`, `#p-x`, `#pid-t-x`, `#ensayos`, `#<pid>-ensayos`, `#ens-<id>`, `#ens-<id>-rev`), cuentas, pizarra, ensayos.
  - `index.html` — HTML + CSS. **Lleva una copia de `main.js` incrustada**: después de editar `main.js` corre `python3 build_index.py`.
  - `d-*.js` — datos (lecciones y preguntas). Cada archivo agrega temas a `window.PRUEBAS`.
  - `d-ens-m1.js`, `d-ens-extra.js` — **generados** por `ens/` (no editar a mano).
  - `config.js` — correo de contacto, Supabase (URL + clave publishable, es pública por diseño), anuncios y estadísticas.
- `ens/` — generadores en Python de los ensayos.
  - `gen_m1.py` + `tpl_*.py` + `lib.py` → `cuaderno/d-ens-m1.js` (5 × 65, tabla oficial de conversión M1).
  - `gen_extra.py` → `cuaderno/d-ens-extra.js`: M2 (`tpl_m2.py`), Biología (`bio_qs.py`), Física/Química (`extra_cien.py`), CL (`cl_e2.py`…`cl_e5.py`, textos originales).
  - Las preguntas nuevas van con la respuesta correcta en la posición 0; la app baraja las opciones. Suficiencia de datos usa `fixed: true` y `c`.
- `static/` — íconos, imagen para redes y manifest; se copian tal cual al sitio.
- `build_offline.py` — arma `pwa/` (lo que se publica): JS separado, CSP estricta, `_headers`, service worker con versión automática, robots/sitemap y `canonical` si existe `SITE_URL` o `URL` (Netlify la pone sola con el dominio principal). También deja `build/paes-cuaderno.html` (archivo único).
- `db/supabase.sql` — base de cuentas: solo usuario, contraseña (bcrypt) y región. **Nunca** guardar IP ni user agent (pedido explícito del dueño).
- `db/admin.sql` — consultas de soporte.
- `netlify.toml` — Netlify corre `python3 build_offline.py` y publica `pwa/`.

## Comandos
- `python3 build_index.py` — después de editar `cuaderno/main.js`.
- `npm run ensayos` — regenerar ensayos después de tocar `ens/`.
- `npm run build` — arma todo localmente (`pwa/`).
- `npm test` — prueba con Playwright (rutas, ensayos, preguntas repetidas). Correrla antes de cada commit.
- Para ver el sitio: `python3 -m http.server -d pwa 8000` y abrir http://localhost:8000

## Reglas
- No agregar rastreo de usuarios, cookies de terceros ni registros de IP. Los anuncios solo van a los costados (≥1280 px) y nunca bloquean contenido.
- Mantener la CSP: nada de scripts inline en `pwa/` ni dominios externos nuevos sin agregarlos en `csp()` de `build_offline.py`.
- Las preguntas son originales, estilo PAES; no copiar preguntas oficiales del DEMRE.
- Textos de la interfaz en español de Chile.
