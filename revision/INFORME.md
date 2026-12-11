# Revisión general de DalePAES (11 de diciembre de 2026)

Rama: `revision-general` (sale de `crecer`). Se revisó con Playwright (celular 375 px y PC 1366 px), la consola del navegador, los textos visibles, los enlaces de las guías y las preguntas del banco.

## Lo que está bien
- Sin errores de consola ni de red en 30 rutas, en celular y en PC.
- Todas las direcciones limpias funcionan (`/m1`, `/inicio`, `/ens-m1-1`, `/m1-crear`…), también con el Worker.
- El banco de práctica, los ensayos y las 14.500 preguntas de `d-gen.js` no tienen alternativas repetidas, respuestas fuera de rango, explicaciones vacías ni textos rotos. (Una alarma en `m2:logaritmos:4` fue falsa: las alternativas son fracciones.)
- Todas las imágenes tienen texto alternativo, todos los campos tienen etiqueta y el foco del teclado se ve.

## Problemas encontrados

### Prioridad alta
| # | Problema | Solución | ¿Aplicada? |
|---|---|---|---|
| 1 | **Pedido del dueño: no mostrar cuántas preguntas hay** ("2.400+ preguntas", "656 preguntas", "16 temas y 151 preguntas", "miles de preguntas", "N preguntas" en el menú de pruebas, descripción del manifest). | Quitadas de la portada, los planes, la pantalla de crear cuenta, el inicio de cada prueba, el menú "Elige la prueba", "Crea tu ensayo" y el manifest. Reemplazo: "preguntas explicadas paso a paso", "∞ ensayos propios", "se arma al azar con los temas que marcaste…". Se dejó el largo de cada ensayo (65 preguntas, 2 h 20 min) porque describe el formato real de la prueba. | Sí |
| 2 | Se prometía "Sin correo ni tarjeta" y "No pedimos correo ni nombre" en la portada, pero hay que registrarse con correo y nombre. Era engañoso y contradecía la política de privacidad. | "Sin tarjeta ni pagos" y "Pedimos solo lo mínimo (nombre, correo y contraseña) y no guardamos tu IP". El manifest decía "Gratis y sin registro": ahora solo "Gratis". | Sí |
| 3 | El Worker tenía `IA_ACTIVA = "si"` en `wrangler.jsonc`: aunque la página no ofrezca la IA, cualquiera podía llamar directo a `/api/ia/ensayo` (gasto de la clave). Era contrario a "IA apagada". | Cambiado a `"no"` (el código de IA sigue ahí). Para volver a encenderla: `"si"` y el secreto `GEMINI_API_KEY`. | Sí |
| 4 | **25 enlaces rotos** en las guías de M1 (las fichas de la CDS Providencia: el servidor `campus.cdsprovidencia.cl` ya no existe) y 1 enlace con error 404 (guía de sonido de isl.cl). | Quitados. Los temas de M1 conservan las guías Cepech (verificadas, responden bien). | Sí |
| 5 | En celular la portada se podía correr hacia el lado: la "pregunta de prueba" (al azar) se salía de la pantalla con algunas preguntas (hasta 453 px en vez de 375). | CSS: las columnas de `.lp-two` y `.dq` ahora usan `minmax(0,1fr)`. Verificado con las 157 preguntas posibles. | Sí |

### Prioridad media
| # | Problema | Solución | ¿Aplicada? |
|---|---|---|---|
| 6 | Textos de fechas pasadas: "Obligatoria · diciembre 2026" (todas las pruebas), "Lo nuevo de diciembre 2026", "Nuevo 2026", "Estimación dic.", "Lo más probable de diciembre", "nadie conoce las de diciembre", "la tabla de diciembre", "un punto más en diciembre", "Gratis · PAES diciembre 2026", "los 16 temas que entran este año", "contenido nuevo de 2026". | Cambiados a "PAES 2027", "Lo nuevo del temario", "Nuevo", "Estimación", "en la prueba real", "la tabla de ese año", "en noviembre", etc. Los datos históricos reales (prueba de junio 2026, Adm. 2026) se dejaron: son hechos. | Sí |
| 7 | El aviso de bienvenida decía "30 nov – 2 dic" (fechas de la PAES 2026). | "fines de noviembre (fecha aprox.)", igual que el inicio de cada prueba. | Sí |
| 8 | "PRÁCTICA INTENSIVA" decía "Faltan pocos días" y "Tu plan de 354 días: 1 ensayo cada 44 días". | Con más de 60 días: "Aún queda tiempo, y empezar temprano ayuda"; el plan nunca pasa de "1 ensayo cada 2 semanas". Los consejos de ensayos y la pregunta frecuente "Me quedan pocos días" ahora sirven para quien parte con tiempo. | Sí |
| 9 | Contraste bajo (2,3:1, mínimo 4,5:1): texto blanco sobre el rojo salmón en "⏳ Quedan N días", el botón de peligro y el reloj del ensayo cuando queda poco tiempo. | Texto oscuro `#2a0e07` sobre ese rojo (cerca de 8:1). | Sí |
| 10 | Política de privacidad: decía que la Ley 21.719 "entrará en vigencia el 1 de diciembre de 2026" (ya pasó); el aviso legal decía que el sitio está en "Cloudflare Pages" (usa Workers); "manda la información oficial" (frase confusa). | "que entró en vigencia…", "Cloudflare", "vale la información oficial". Fecha de última actualización: 11 de diciembre de 2026. | Sí |
| 11 | Mi meta: las ponderaciones son de la Admisión 2027 y la persona que rinde la PAES 2027 postula a la Admisión 2028. | Se agregó la frase "Las de tu año se publican a fines de ese año; mientras tanto, estas sirven de guía". | Sí |
| 12 | M1: "Ensayos oficiales con reloj" (los ensayos no son oficiales). Plan "para las semanas que quedan" (queda casi un año). Pregunta de la guía de Historia "a fines de 2026". | "Ensayos con reloj"; "Plan para las últimas semanas"; "a fines de 2027" (sigue siendo 42 horas hasta abril de 2028). | Sí |

## Propuestas (no aplicadas)
1. **Rendimiento**: la portada baja ~31 archivos JS (más de 2 MB), incluidos los ensayos (`d-ens-m1.js` y `d-ens-extra.js`, casi 1 MB) que solo hacen falta al abrir un ensayo. Se podrían cargar como `d-gen.js`. Además `d-gen.js` pesa 9 MB: dividirlo por prueba (`d-gen-m1.js`, etc.) ahorraría datos en celular. Es un cambio grande; se deja para otro PR con pruebas.
2. **"Temario 2027"**: varios textos dicen "temario 2027" (es el de la Admisión 2027, PAES 2026). Cuando el DEMRE publique el temario de la Admisión 2028, revisar si cambia algo.
3. **Datos de la Admisión 2028**: cuando salgan, actualizar `static/carreras.json` (ponderaciones), cortes (`datos/cortes*`), tabla de conversión de puntaje M1 (hoy Admisión 2026) y `PAES_FECHA` (hoy 29 de noviembre de 2027, aproximada).
4. **"Tutor con IA (pronto)" y "Ensayos en PDF (pronto)"** en el plan Pase Pro: ninguno existe. Con la IA apagada, el primero puede confundir; considerar quitarlo o cambiarlo. No se tocó porque es parte de la oferta Pase Pro.
5. **Oferta Pase Pro** ("gratis hasta el 31 de enero") aparece en ~8 lugares; si cambia la fecha hay que editar todos (buscar "31 de enero" y "31 ene" en `cuaderno/main.js`). Cuando venza, hay que cambiar o quitar el texto.
6. **SEO**: el sitemap solo lista `/` (sirve porque es una app de una sola página) y el título/description son los mismos para todas las rutas hasta que carga el JS. Verificar que `SITE_URL` esté definido en Cloudflare (si no, no se genera sitemap ni `canonical`).
7. El aviso de bienvenida (ventana al entrar) sale en cada visita; en PC y celular puede cansar. Considerar mostrarlo solo a quien no tiene cuenta.
8. `worker/temas.json` en el repo estaba desactualizado respecto del banco; `npm run build` lo regenera, pero conviene commitearlo después de cada cambio grande del banco (solo lo usa la IA, hoy apagada).
9. En Windows `npm run build` falla porque busca `python3` (en Cloudflare funciona). Si el dueño compila en su PC: usar `python build_index.py && python build_offline.py`.
10. El código de IA (`generarIA` en `main.js`, `/api/ia/ensayo` en el Worker) y la función `ensayosList` (guías DEMRE, vacía desde que se archivaron) quedan como código muerto; limpiar si la IA no vuelve.

## Verificación
- `python build_index.py && python build_offline.py`: bien.
- `npm test` (19 rutas y ensayos), `npm run test:worker` y `npm run test:cuentas`: todas pasan.
