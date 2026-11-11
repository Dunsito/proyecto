# Cuaderno PAES

Sitio gratis para estudiar la PAES: todas las pruebas, lecciones, práctica, pizarra y ensayos completos.
Se publica en **Cloudflare Pages** con certificado SSL (HTTPS) gratis y automático.

## Cómo se publica en Cloudflare Pages (una sola vez)
1. Sube esta carpeta a tu repositorio de GitHub.
2. Crea una cuenta gratis en [dash.cloudflare.com](https://dash.cloudflare.com).
3. **Workers y Pages → Crear → Pages → Conectar a Git** → autoriza GitHub y elige el repositorio.
4. Configuración de compilación:
   - Framework: **Ninguno**
   - Comando de compilación: `python3 build_index.py && python3 build_offline.py`
   - Directorio de salida: `pwa`
   - Variables de entorno (en **Producción**):
     - `SITE_URL` = `https://tu-dominio.cl` (sin `/` al final). Sirve para que Google indexe tu dominio y no la dirección de Cloudflare.
     - `SKIP_DEPENDENCY_INSTALL` = `1` (el sitio no necesita las herramientas de prueba para armarse; así publica más rápido).
5. **Guardar e implementar.** En 1 o 2 minutos queda en `https://<nombre>.pages.dev`, ya con HTTPS.
   Desde ahí, cada cambio que subas a GitHub se publica solo.

## Conectar el dominio .cl (comprado en Dynadot) y el certificado SSL
1. En Cloudflare: **Agregar un dominio** → escribe `tu-dominio.cl` → plan **Free**. Cloudflare te muestra **2 servidores de nombres** (algo como `ana.ns.cloudflare.com`).
2. En Dynadot: **My Domains → tu dominio → DNS Settings → Name Servers → Custom** y pega esos 2 servidores. Guarda.
   El cambio tarda de minutos a 24 horas; Cloudflare te avisa por correo cuando el dominio quede **activo**.
3. En tu proyecto de Pages: **Dominios personalizados → Configurar un dominio** → agrega `tu-dominio.cl` y luego `www.tu-dominio.cl`.
   Cloudflare crea los registros y **emite el certificado SSL solo** (suele tardar unos minutos). No hay que comprar ni renovar nada.
4. En el dominio, **SSL/TLS → Certificados perimetrales**: activa **Usar siempre HTTPS** y deja la versión mínima de TLS en **1.2**.
   El sitio ya envía su propia cabecera HSTS (obliga a usar HTTPS) desde `pwa/_headers`.
5. Cuando todo funcione en el dominio nuevo, borra el sitio antiguo de Netlify para que no quede una copia vieja publicada.

## Antes de publicar
- Completa `cuaderno/config.js` con tu correo, la URL y la clave *publishable* de Supabase (nunca la *secret*).

## Actualizar la base de datos (versión 5: cuentas con correo y nombre)
Cada vez que cambie `db/supabase.sql`, cópialo entero en Supabase → SQL Editor → Run. Se puede ejecutar de nuevo sin perder las cuentas que ya existen. La versión 5 crea las cuentas con correo, nombre y contraseña, y a las cuentas antiguas les pide correo y nombre al entrar. La versión 3 guarda el avance en la cuenta (se sincroniza entre PC y celular), rechaza contraseñas comunes y borra solas las cuentas sin uso por un año.

## Trabajar con Claude Code
Abre la carpeta con Claude Code y pídele cambios en español. El archivo `CLAUDE.md` le explica cómo está armado el proyecto.

## Ensayos con IA (apagados)
La opción de generar ensayos con IA está apagada: "Crea tu ensayo" usa solo el banco del sitio.
Para volver a encenderla en el servidor: en Cloudflare → Workers y Pages → dalepaes → Settings → Variables and Secrets,
agrega la variable `IA_ACTIVA` con valor `si` (además del secreto `GEMINI_API_KEY`). La página también tendría que volver a mostrar la opción.
