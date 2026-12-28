"""Arma la versión pública segura (pwa/, para Cloudflare Pages) y el archivo único paes-cuaderno.html."""
import re,json,os,shutil,hashlib,base64
ROOT=os.path.dirname(os.path.abspath(__file__)); os.chdir(ROOT)
d='cuaderno/'; out='pwa/'
# Dominio del sitio. En Cloudflare Pages se define en la variable SITE_URL (Producción). Para probar en tu compu: SITE_URL=https://midominio.cl python3 build_offline.py
# (URL es la variable equivalente de Netlify; se mantiene por compatibilidad.)
SITE=(os.environ.get("SITE_URL") or os.environ.get("URL") or "https://dalepaes.online").rstrip("/")  # dominio oficial por defecto: WhatsApp/Facebook exigen la dirección completa de la imagen
# El caché del teléfono se renueva solo cuando cambia algún archivo.
_h=hashlib.sha256()
for f in sorted(os.listdir(d)): _h.update(open(d+f,'rb').read())
for root,_,files in sorted(os.walk('static')):
    for f in sorted(files): _h.update(open(os.path.join(root,f),'rb').read())
VER="paes-cuaderno-"+_h.hexdigest()[:10]
shutil.rmtree(out,ignore_errors=True); shutil.copytree('static',out)
os.makedirs('build',exist_ok=True)
src=open(d+'index.html',encoding='utf-8').read()
desc="DalePAES, preu online gratis para la PAES 2027: Competencia Lectora, M1, M2, Biología, Física, Química e Historia. Lecciones con ejemplos, preguntas estilo PAES, ensayos completos y Crea tu ensayo."
inline=re.findall(r'<script>\n?(.*?)</script>',src,flags=re.S)
assert len(inline)==2, len(inline)   # helpers + main
helpers,main=inline
srcs=re.findall(r'<script src="((?:d-[^"]+|config)\.js)"></script>',src)
j=src.index('<button class="skip"') if '<button class="skip"' in src else src.index('<header class="topbar"')
head_part,body_part=src[:j],src[j:]
body_noscript=body_part[:body_part.index('<script>')]   # html del cuerpo, sin scripts
# Mientras las cuentas estén en Supabase, la página necesita poder conectarse ahí; en Cloudflare ya no.
CUENTAS_CF=bool(re.search(r'^\s*cuentas:\s*"cloudflare"',open(d+'config.js',encoding='utf-8').read(),flags=re.M))
SUPA="" if CUENTAS_CF else " https://*.supabase.co"
def csp(script_src,meta):
    ADS="https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://*.gstatic.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com"
    parts=["default-src 'self'",f"script-src {script_src} https://static.cloudflareinsights.com {ADS}","style-src 'self' 'unsafe-inline'","font-src 'self'",
      "img-src 'self' data: https:",f"connect-src 'self'{SUPA} https://cloudflareinsights.com {ADS}",f"frame-src {ADS}",
      "manifest-src 'self'","worker-src 'self'","object-src 'none'","base-uri 'none'","form-action 'none'"]
    if not meta: parts+=["frame-ancestors 'none'","upgrade-insecure-requests"]
    return "; ".join(parts)
def page_head(pwa,csp_meta):
    h=f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="{csp_meta}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="description" content="{desc}">
<meta property="og:title" content="DalePAES · preu online gratis">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="{SITE+'/' if SITE else ''}og-image.png?v={VER[-6:]}"><meta property="og:image:alt" content="DalePAES: preu online gratis para la PAES 2027">{f'<link rel="canonical" href="{SITE}/"><meta property="og:url" content="{SITE}/">' if SITE else ''}
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="es_CL">
<meta name="twitter:card" content="summary_large_image">
'''
    if pwa: h+='<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<meta name="apple-mobile-web-app-title" content="PAES">\n<link rel="icon" href="icon-192.png">\n'
    return h+head_part
# ---------- versión pública (multi-archivo, sin scripts inline) ----------
for f in os.listdir(out):
    if f.endswith('.js') and f!='sw.js': os.remove(out+f)
open(out+'helpers.js','w',encoding='utf-8').write(helpers)
open(out+'main.js','w',encoding='utf-8').write(main)
open(out+'register-sw.js','w',encoding='utf-8').write('if("serviceWorker" in navigator){window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})})}\n')
for f in srcs: shutil.copy(d+f,out+f)
# Datos que la app pide solo cuando los necesita (no van como <script> en la página)
for f in ['d-gen.js']+sorted(x for x in os.listdir(d) if x.startswith('d-materia-')):
    if os.path.exists(d+f): shutil.copy(d+f,out+f)
scripts=['helpers.js']+srcs+['main.js','register-sw.js']
# Cada publicación pide los archivos con su versión (main.js?v=...): así ningún navegador ni caché
# puede mezclar la página nueva con un archivo viejo.
vq=lambda f: f+'?v='+VER[-10:]
html=page_head(True,csp("'self'",True))+'</head>\n<body>\n'+body_noscript+''.join(f'<script src="{vq(s)}"></script>\n' for s in scripts)+'</body>\n</html>\n'
assert '<script>' not in html
open(out+'index.html','w',encoding='utf-8').write(html)
sw=f'''/* Guarda la app en el teléfono para que funcione sin internet. Solo guarda archivos del propio sitio. */
const CACHE = "{VER}";
const ASSETS = {json.dumps(["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"]+["./fonts/"+f for f in sorted(os.listdir('static/fonts'))]+["./"+vq(s) for s in scripts])};
self.addEventListener("install", e => {{
  /* cache:"reload" = descarga cada archivo de nuevo, sin usar copias viejas del navegador */
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, {{cache: "reload"}})))).then(() => self.skipWaiting()));
}});
self.addEventListener("activate", e => {{
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
}});
self.addEventListener("fetch", e => {{
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const same = url.origin === self.location.origin;
  if (!same) return;
  /* Archivos con versión (main.js?v=…) y fuentes nunca cambian: se usan directo desde lo guardado. */
  if (url.search.startsWith("?v=") || url.pathname.startsWith("/fonts/")) {{
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(res => {{
      if (res && res.ok && res.type === "basic") c.put(e.request, res.clone());
      return res;
    }}))));
    return;
  }}
  /* Primero internet (así siempre ves la última versión); si no hay conexión, lo guardado. */
  e.respondWith(
    fetch(e.request, {{cache: "no-cache"}}).then(res => {{
      if (res && res.ok && res.type === "basic") {{
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }}
      return res;
    }}).catch(() => caches.match(e.request, {{ignoreSearch: true}}).then(hit => hit || (e.request.mode === "navigate" ? caches.match("./index.html") : undefined)))
  );
}});
'''
open(out+'sw.js','w',encoding='utf-8').write(sw)
headers=f'''/*
  Content-Security-Policy: {csp("'self'",False)}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), browsing-topics=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
/index.html
  Cache-Control: no-cache
/sw.js
  Cache-Control: no-cache
/main.js
  Cache-Control: public, max-age=31536000, immutable
/helpers.js
  Cache-Control: public, max-age=31536000, immutable
/config.js
  Cache-Control: public, max-age=31536000, immutable
/register-sw.js
  Cache-Control: public, max-age=31536000, immutable
/d-*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
'''
# Con dominio propio, las direcciones *.pages.dev de Cloudflare no se indexan en Google (evita contenido duplicado).
if SITE: headers+='''https://:project.pages.dev/*
  X-Robots-Tag: noindex
https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
'''
open(out+'_headers','w',encoding='utf-8').write(headers)
open(out+'robots.txt','w',encoding='utf-8').write('User-agent: *\nAllow: /\n'+(f'Sitemap: {SITE}/sitemap.xml\n' if SITE else ''))
if SITE: open(out+'sitemap.xml','w',encoding='utf-8').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{SITE}/</loc></url><url><loc>{SITE}/me-alcanza</loc></url><url><loc>{SITE}/desafio</loc></url><url><loc>{SITE}/semanal</loc></url></urlset>\n')
open(out+'ads.txt','w',encoding='utf-8').write('# Cuando AdSense apruebe el sitio, borra el # de la linea de abajo y pon tu numero de editor (pub-...).\n# google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n')
open(out+'404.html','w',encoding='utf-8').write('''<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>Página no encontrada · DalePAES</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;justify-items:center;align-content:start;font-family:"Segoe UI",system-ui,sans-serif;background:#1a1626 linear-gradient(180deg,#1a1626 0,#282044 30%,#47305f 62%,#86507a 100%);color:#fbefe6;padding:8vh 20px 200px;line-height:1.6}
main{max-width:480px;width:100%;position:relative;z-index:1}
.cerros{position:fixed;left:0;right:0;bottom:0;width:100%;height:min(46vh,300px)}
p.logo{display:inline-flex;align-items:center;gap:1px;line-height:1;font-weight:800;font-size:1.3rem;margin:0 0 22px;color:#eaf6f3}
.logo u{text-decoration:none;font-family:"Caveat","Comic Sans MS",cursive;font-size:1.55em;font-weight:700;background:linear-gradient(90deg,#ef4f6b,#ff7a2f);-webkit-background-clip:text;background-clip:text;color:transparent;transform:rotate(-8deg) translateY(-2px);display:inline-block;padding-right:3px}
.logo b{color:#fff;background:linear-gradient(120deg,#12b5a5,#1f6fd1);border:2px solid #eaf6f3;border-radius:8px;padding:3px 7px 2px;transform:rotate(3deg);box-shadow:2px 2px 0 #eaf6f3;display:inline-block;letter-spacing:.02em}
.logo i{font-size:1.3em;color:#ff7a2f;font-style:normal;margin-left:2px}
.cod{margin:0;color:#ffb48a;font-weight:800;font-size:.95rem}
h1{font-size:2.3rem;line-height:1.05;letter-spacing:-.045em;margin:6px 0 10px}
p{margin:0 0 18px;color:#e6dae4;font-size:1.05rem}
a{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:14px;background:linear-gradient(120deg,#ffb48a,#ff8f7a);color:#2a1a22;font-weight:800;text-decoration:none}
a:hover{filter:brightness(1.05)}a:focus-visible{outline:3px solid #fff;outline-offset:3px}
</style></head>
<body><svg class="cerros" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="820" cy="150" r="70" fill="#ffd98a"/><path fill="#755083" d="M0 196L90 118 150 158 230 78 300 150 400 204 470 150 560 92 640 140 700 112 780 176 860 204 940 128 1040 72 1120 138 1200 100 1300 170 1440 118V320H0z"/><path fill="#f6dcd8" opacity=".75" d="M205 104L230 78 257 106 245 100 233 112 221 101zM536 118L560 92 589 118 575 113 563 124 550 114zM1013 98L1040 72 1069 100 1055 95 1043 107 1029 96z"/><path fill="#553b70" d="M0 244C80 206 140 196 220 226S340 262 420 244C520 206 600 186 690 222S830 250 900 238C1000 196 1080 184 1160 216S1340 214 1440 198V320H0z"/><path fill="#2c2146" d="M0 290C140 262 240 258 340 280S560 300 660 285C760 268 870 228 940 228S1100 286 1200 291 1380 270 1440 262V320H0z"/></svg><main><p class="logo" aria-label="DalePAES"><u>dale</u><b>PAES</b><i>!</i></p><p class="cod">Error 404</p><h1>Esta página no existe</h1><p>Puede que el enlace esté mal escrito.</p><a href="/">Volver a DalePAES</a></main></body></html>
''')
m=json.load(open(out+'manifest.webmanifest',encoding='utf-8')); m['description']=desc
json.dump(m,open(out+'manifest.webmanifest','w',encoding='utf-8'),ensure_ascii=False,indent=2)
# ---------- archivo único (para abrir directo, sin servidor) ----------
blocks=[helpers]+[open(d+f,encoding='utf-8').read() for f in srcs]+[main]
blocks=[b.replace('</script>','<\\/script>') for b in blocks]
hashes=" ".join("'sha256-"+base64.b64encode(hashlib.sha256(b.encode('utf-8')).digest()).decode()+"'" for b in blocks)
single=page_head(False,csp(hashes,True))+'</head>\n<body>\n'+body_noscript+''.join(f'<script>{b}</script>\n' for b in blocks)+'</body>\n</html>\n'
open('build/paes-cuaderno.html','w',encoding='utf-8').write(single)
print('ok', len(scripts),'scripts;', 'single', len(single)//1024,'KB')
