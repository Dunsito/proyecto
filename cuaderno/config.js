/* Configuración del sitio. Completa estos datos antes de publicar.
   - contacto: correo que aparece en la política de privacidad y los términos.
   - supabaseUrl y supabaseKey: en Supabase → Project Settings → API (Project URL y la clave "publishable" o "anon").
     Esa clave es pública por diseño: la seguridad está en las funciones de supabase.sql.
     Si supabaseUrl queda vacío, el sitio funciona sin cuentas.
   - cuentas: dónde viven las cuentas, "supabase" o "cloudflare". Tiene que ser igual a CUENTAS en wrangler.jsonc.
     No cambiarlo sin seguir los pasos de db/MUDANZA.md (primero hay que copiar las cuentas).
   - exigirCuenta: "todo" (no se puede usar nada sin cuenta), "practica" (las lecciones son libres y la práctica
     pide cuenta) o "no". Si AdSense rechaza el sitio por tener el contenido detrás del login, cambia a "practica".
   - adManagerIzq y adManagerDer: rutas de los bloques de Google Ad Manager, como "/1234567/paes_izquierda".
   - (alternativa) adsenseCliente, adsenseSlotIzq, adsenseSlotDer: si usas AdSense en vez de Ad Manager.
     Los anuncios solo aparecen a los costados en pantallas de 1280 px o más, y nunca bloquean el contenido.
   - anunciosDemo: true muestra rectángulos de prueba donde irían los anuncios (para ver el diseño).
   - estadisticasCloudflare: el "token" de Cloudflare Web Analytics (32 letras y números) para ver cuánta gente entra.
     No usa cookies. La política de privacidad agrega sola la sección de estadísticas cuando lo completas. */
window.PAES_CONFIG = {
  contacto: "",
  cuentas: "cloudflare",
  supabaseUrl: "https://quiiamnervgonrgpbsac.supabase.co",
  supabaseKey: "sb_publishable_yiQDfuldnpIKQtbX_Tc4vQ_nNikNEZ6",
  exigirCuenta: "todo",
  adManagerIzq: "",
  adManagerDer: "",
  adsenseCliente: "",
  adsenseSlotIzq: "",
  adsenseSlotDer: "",
  anunciosDemo: false,
  estadisticasCloudflare: "",
  ensayosIA: "no"   // "si" muestra la opción "Nuevas con IA" en Crea tu ensayo (necesita IA_ACTIVA="si" y GEMINI_API_KEY en Cloudflare)
};
