# Cuaderno PAES

Sitio gratis para estudiar la PAES: todas las pruebas, lecciones, práctica, pizarra y ensayos completos.

## Cómo se publica (una sola vez)
1. Sube esta carpeta a un repositorio de GitHub.
2. En Netlify: tu sitio → **Site configuration → Build & deploy → Link repository** → elige el repositorio.
   Netlify lee `netlify.toml` y ya sabe qué hacer. Desde ahí, cada cambio que subas se publica solo.
3. Dominio: **Domain management → Add a domain** → escribe tu dominio y sigue los pasos (ver abajo).

## Conectar el dominio
- Si lo compras en NIC Chile (.cl): en Netlify agrega el dominio y elige "Set up Netlify DNS". Netlify te da 4 servidores
  (dns1.p0X.nsone.net…). En nic.cl → tu dominio → "Modificar servidores DNS" y pega esos 4. Tarda de minutos a 24 h.
- Netlify activa HTTPS solo (Let's Encrypt).
- Después, en `netlify.toml`, activa la redirección desde dunsitopaes.netlify.app cambiando TU-DOMINIO.cl.

## Antes de publicar
- Completa `cuaderno/config.js` con tu correo, la URL y la clave *publishable* de Supabase (nunca la *secret*).

## Trabajar con Claude Code
Abre la carpeta con Claude Code y pídele cambios en español. El archivo `CLAUDE.md` le explica cómo está armado el proyecto.
