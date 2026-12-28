# Mudanza de las cuentas: de Supabase a Cloudflare

Estado: **activo desde el 27 de diciembre de 2026**, con el visto bueno del dueño. Se copiaron 86 cuentas y 71 avances, idénticos.
En Supabase queda la copia de ese día, en pausa (nadie la puede cambiar). **Hay que borrarla antes del 26 de enero de 2027**, confirmando antes con el dueño.

## Qué cambia para la gente
Nada: mismo correo, misma contraseña, mismo avance y no hay que volver a entrar. Durante la mudanza (unos 5 a 10 minutos)
no se puede crear cuenta ni entrar; quien esté estudiando sigue, y su avance se sube solo después.

## Piezas
- `db/d1.sql`: las tablas. Base `dalepaes-cuentas`, en uso.
- `worker/cuentas.js` y `worker/bcrypt.js`: las mismas funciones que `db/supabase.sql`, en `POST /api/cuentas/<función>`.
- `db/mudanza.mjs`: copia los datos en los dos sentidos y compara dato por dato. En pantalla solo salen cantidades.
- El interruptor son dos valores que van juntos: `cuentas` en `cuaderno/config.js` y `CUENTAS` en `wrangler.jsonc`.
  `npm run test:d1` falla si no coinciden. `CUENTAS: "pausa"` muestra "estamos haciendo una mejora" si hay que frenar todo.
- Pruebas: `npm run test:d1` y `npm run test:cuentas`.

## Pasos del día (ya hechos)
1. Dejar listo un PR con el interruptor en `"cloudflare"` (los dos valores) y la fecha nueva de la política de privacidad
   (`main.js`; los textos cambian solos con el interruptor). Correr todas las pruebas.
2. `node db/mudanza.mjs preparar`
3. En Supabase → SQL Editor: ejecutar `.mudanza/pausar.sql` y después `.mudanza/abrir.sql`. Desde aquí nadie cambia nada en Supabase.
4. `node db/mudanza.mjs copiar`. Tiene que terminar en "las dos copias son idénticas". Si no, ir a "Si algo sale mal, antes de publicar".
5. Unir el PR y esperar que Cloudflare publique. Probar en dalepaes.online: entrar, guardar avance, crear y borrar una cuenta de prueba.
6. En Supabase: ejecutar `.mudanza/cerrar.sql` (quita la puerta temporal, que igual se cierra sola a las 2 horas).
7. `node db/mudanza.mjs limpiar`

Quien tenga la página abierta con la versión anterior verá "el servidor no respondió bien" hasta recargar; no pierde nada.

## Si algo sale mal, antes de publicar
Ejecutar `reanudar.sql` y `cerrar.sql` en Supabase. Todo sigue como estaba.

## Vuelta atrás, después de publicar
1. Poner `CUENTAS` en `"pausa"` y publicar.
2. `node db/mudanza.mjs preparar`, y ejecutar `.mudanza/abrir.sql` en Supabase.
3. `node db/mudanza.mjs volver`: lleva a Supabase lo que haya en Cloudflare, incluidas las cuentas nuevas. Reemplaza lo que había.
4. Volver los dos valores a `"supabase"`, publicar, y ejecutar `reanudar.sql` y `cerrar.sql`.

## Después
- **Antes de 30 días** hay que borrar las cuentas que quedaron en Supabase: lo promete la política de privacidad.
  Pedir confirmación al dueño antes de borrarlas.
- Después de eso, quitar `SUPABASE_URL`, `SUPABASE_KEY` y la visita diaria a Supabase (`scheduled()` en `worker/index.js`).
- Cloudflare permite volver la base a cualquier minuto de los últimos 30 días (`npx wrangler d1 time-travel`).
- Consultas de soporte: `db/admin-d1.sql`.
- No se copian los contadores de ensayos con IA (están apagados y se borran a los 7 días).

## Costo
Revisar una contraseña gasta unos 260 ms de servidor. El plan de pago incluye 30 millones de ms al mes, o sea unos 115.000 ingresos.
El plan gratis de Cloudflare **no sirve** para esto (permite 10 ms).
