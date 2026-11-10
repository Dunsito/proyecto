# DalePAES (antes "Cuaderno PAES") — guía para Claude Code

Sitio gratuito de estudio para la PAES, marca **DalePAES** (logo `.brand`: "dale" + "PAES" + "!"; pantalla de carga `#boot` en `index.html` mientras bajan los scripts) (Chile, Admisión 2027): lecciones, 656 preguntas de práctica, pizarra flotante,
cuentas opcionales (Supabase) que guardan el avance, y una sección "Ultra intensivo" con 5 ensayos completos por prueba
(M1, CL, M2, Historia, Ciencias mención Biología, Física y Química). El inicio de cada prueba tiene un bloque "PRÁCTICA INTENSIVA".
El dueño es principiante en programación: explícale los cambios en español simple y sin jerga.

## Estructura
- `cuaderno/` — **código fuente** de la app (sin framework, JS plano).
  - `main.js` — toda la lógica: rutas limpias (`/` portada siempre, `/login`, `/planes`, `/inicio` = inicio de la prueba elegida, `/inicio<pid>` como `/iniciom1` (antes `/<pid>`, se convierte solo), `/<pid>-t-x`, `/<pid>-p-x`, `/<pid>-ensayos`, `/<pid>-crear`, `/ens-<id>`, `/ens-<id>-rev`, `/privacidad`…) con `history.pushState`; los enlaces se arman con `L("m1")` y se navega con `nav()`. Abierto como archivo (`file://`) usa `#m1` como antes. Los enlaces antiguos con `#` se convierten solos (`legacyH`). El Worker entrega la página en esas rutas (`esRutaApp`): si agregas una ruta nueva, súmala ahí **y** en `run_worker_first` de `wrangler.jsonc` (si no, al abrir el enlace directo sale "Esta página no existe"). También: cuentas, guardado del avance en la cuenta (sección "avance guardado en la cuenta": mezcla por hora de cada cambio), historial de ensayos, pizarra, ensayos.
  - `index.html` — HTML + CSS. **Lleva una copia de `main.js` incrustada**: después de editar `main.js` corre `python3 build_index.py`.
  - `d-*.js` — datos (lecciones y preguntas). Cada archivo agrega temas a `window.PRUEBAS`.
  - `d-ens-m1.js`, `d-ens-extra.js` — **generados** por `ens/` (no editar a mano).
  - `config.js` — correo de contacto, Supabase (URL + clave publishable, es pública por diseño), anuncios y estadísticas.
- `ens/` — generadores en Python de los ensayos.
  - `gen_m1.py` + `tpl_*.py` + `lib.py` → `cuaderno/d-ens-m1.js` (5 × 65, tabla oficial de conversión M1).
  - `gen_extra.py` → `cuaderno/d-ens-extra.js`: M2 (`tpl_m2.py`), Biología (`bio_qs.py`), Física/Química (`extra_cien.py` y `extra_cien2.py` + `cien2_qs.py`), Historia (`extra_his.py` + `his_qs.py`), CL (`cl_e2.py`…`cl_e5.py`, textos originales).
  - **No cambiar el orden de las listas ya publicadas** (las de M2, Biología, y el comienzo de las de Física y Química): los ensayos guardan las respuestas por posición. Lo nuevo se agrega al final. `npm test` revisa con una "huella" que los ensayos de Biología no cambien.
  - En `main.js`, los ensayos nuevos usan `mix:true` en `bankEnsayos` (barajan banco + extras); los antiguos no.
  - Dentro de un ensayo no se repite el mismo "molde" (mismo enunciado con otros números: `moldeOf`). M2, Ciencias e Historia se reparten con `dealUnique`; cada ensayo lleva una huella `e.h` y el avance guardado de otra versión se descarta (`ensClean`). `npm test` lo revisa.
  - Ensayos NUEVOS con IA, a pedido: el Worker `worker/index.js` atiende `POST /api/ia/ensayo` (DeepSeek, modelo `deepseek-flash`; secreto `DEEPSEEK_API_KEY` en Cloudflare). Pide sesión, revisa el tope diario en Supabase (`ia_permiso` / `ia_registrar`: 10 por cuenta y 800 en total por día, en `privado.ia_topes`), solo acepta temas de `worker/temas.json` (lo arma `worker/build-temas.mjs` en `npm run build`), genera de a 5 en paralelo, otra llamada resuelve cada pregunta sin saber la respuesta (si no coincide, se descarta) y escapa el texto. La página revisa de nuevo las etiquetas (`iaQOk`) y guarda el ensayo con sus preguntas en el dispositivo. Nunca enviar a la IA material del DEMRE ni datos de la persona. `npm run test:ia` lo prueba con DeepSeek simulado.
  - Las preguntas nuevas van con la respuesta correcta en la posición 0; la app baraja las opciones. Suficiencia de datos usa `fixed: true` y `c`.
- `cuaderno/main.js` también arma el panel "Tu resumen" (columna derecha en PC ≥1200 px; tarjetas deslizables en celular) con `renderRail()` y `resumenStrip()`; se oculta durante un ensayo con reloj (`body.exam`). El botón ⚡ Ultra intensivo va al centro de la barra superior (`#tbIntens`, se actualiza en `renderSide`). Portada compacta (`renderPortada`, ruta `/`; arriba logo, menú `#tbNav` con Pruebas/Cómo funciona/Planes/Quiénes somos/Dudas y cuenta; hoja de cuaderno y fondo "lámpara de lava" `#lava` + `lavaStart()`, la mancha sigue al mouse; textos propios, no copiar otros sitios): título, "Elige tu prueba" (7 pruebas + Crea tu ensayo), pregunta de prueba sin registro, 3 pasos, planes (`planesHTML`: Gratis = lo que existe; Pase Pro $5.990 pago único, gratis hasta el 5 de diciembre; lo que no existe va marcado "(pronto)") y 4 preguntas frecuentes. Cifras calculadas con el contenido real (`siteStats`). En celular, al practicar, el encabezado del tema se achica (`.th-practica`). "Crea tu ensayo" (`renderCrear`, rutas `/crear` y `/<pid>-crear`): arma ensayos a medida con `crearPool` (banco + ensayos de la prueba); se guardan en el dispositivo (`paes:mis-ensayos`, ids `<pid>x-<n>`) y se abren con `customFind`. Al entrar se muestra una vez por visita un aviso de bienvenida (`showWelcome`, días que faltan + invitación a crear cuenta; `sessionStorage` "paes:bienvenida"). Los ajustes de tamaño para PC y tablet están al final del CSS de `index.html` ("INTERFAZ COMPACTA").
- `static/` — íconos, imagen para redes, manifest y `fonts/` (tipografías incluidas: el sitio no se conecta a Google Fonts); se copian tal cual al sitio.
- `build_offline.py` — arma `pwa/` (lo que se publica): JS separado, CSP estricta, `_headers`, service worker con versión automática, robots/sitemap y `canonical` si existe `SITE_URL` (se define en Cloudflare Pages); con dominio propio marca `*.pages.dev` como `noindex`. También deja `build/paes-cuaderno.html` (archivo único).
- `db/supabase.sql` — base de cuentas (versión 4: + conteo diario de ensayos con IA, se borra a los 7 días): usuario, contraseña (bcrypt), región, día del último uso (sin hora) y avance de estudio (`privado.avance`, solo si la persona lo acepta). Cuentas sin uso por un año se borran solas. Rechaza contraseñas comunes. **Nunca** guardar IP ni user agent (pedido explícito del dueño). Se puede volver a ejecutar sin perder datos.
- `db/admin.sql` — consultas de soporte.
- Hosting: **Cloudflare** (Worker `dalepaes` con archivos estáticos, SSL automático). `wrangler.jsonc` le dice que publique `pwa/`; Cloudflare corre `npm run build`. Antes se describía como Pages; el flujo es equivalente. Comando de compilación `python3 build_index.py && python3 build_offline.py`, salida `pwa`, variables `SITE_URL` y `SKIP_DEPENDENCY_INSTALL=1`. Pasos en el README. `pwa/_headers` es el formato que lee Cloudflare Pages. `netlify.toml` queda solo mientras dura la mudanza desde Netlify.

## Comandos
- `python3 build_index.py` — después de editar `cuaderno/main.js`.
- `npm run ensayos` — regenerar ensayos después de tocar `ens/`.
- `npm run build` — arma todo localmente (`pwa/`).
- `npm test` — prueba con Playwright (rutas, ensayos, preguntas repetidas, huella de ensayos publicados). Correrla antes de cada commit.
- `npm run build && npm run test:ia` — ensayos con IA de punta a punta (DeepSeek simulado, base local, servidor real).
- `npm run build && npm run test:cuentas` — prueba de cuentas y avance guardado de punta a punta, con una base PostgreSQL local (PGlite) y dos "dispositivos".
- Para ver el sitio: `npm run build && node tests/serve.js` y abrir http://localhost:8000 (entiende las rutas limpias; `python3 -m http.server` no)

## Reglas
- No usar `scrollIntoView` para centrar botones dentro de filas desplazables (movía toda la página y trababa la rueda del mouse): usar `centerInRow(el)`. El menú y el panel derecho no tienen barra propia; `fitSticky()` los deja fijos solo si caben en pantalla.
- No agregar rastreo de usuarios, cookies de terceros ni registros de IP. Si se guarda un dato nuevo, avisarlo antes de forma visible (lo promete la política de privacidad). Los anuncios solo van a los costados (≥1280 px) y nunca bloquean contenido.
- Mantener la CSP: nada de scripts inline en `pwa/` ni dominios externos nuevos sin agregarlos en `csp()` de `build_offline.py`.
- Las preguntas son originales, estilo PAES; no copiar preguntas oficiales del DEMRE.
- Textos de la interfaz en español de Chile.
