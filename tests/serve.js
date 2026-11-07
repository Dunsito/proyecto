// Servidor local para ver el sitio armado (pwa/) con sus direcciones limpias (/inicio, /login, /m1…).
// Uso: npm run build && node tests/serve.js   →  abre http://localhost:8000
// (No incluye la IA: eso lo atiende el Worker de Cloudflare.)
const http = require('http'), fs = require('fs'), path = require('path');
const PWA = path.join(__dirname, '..', 'pwa'), PORT = +process.env.PORT || 8000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  let f = path.join(PWA, u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname));
  if (!f.startsWith(PWA)) { res.writeHead(400); return res.end() }
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    if (/\.[a-z0-9]+$/i.test(u.pathname)) { res.writeHead(404); return res.end() }
    f = path.join(PWA, 'index.html');
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log(`Sitio en http://localhost:${PORT}`));
