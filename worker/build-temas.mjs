// Arma worker/temas.json: la lista de pruebas y temas reales del sitio (con 2 preguntas propias de ejemplo por tema).
// El servidor solo acepta generar preguntas de estos temas, así la IA no se puede usar para otra cosa.
// Corre solo con "npm run build".
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const D = path.join(ROOT, "cuaderno");
const html = fs.readFileSync(path.join(D, "index.html"), "utf8");
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(html.match(/<script>\n?([\s\S]*?)<\/script>/)[1], ctx);
for (const m of html.matchAll(/<script src="(d-[^"]+\.js)"><\/script>/g)) vm.runInContext(fs.readFileSync(path.join(D, m[1]), "utf8"), ctx, { filename: m[1] });
const P = { ...(ctx.PRUEBAS || {}) };
if (ctx.TEMAS) P.m1 = { name: "Competencia Matemática 1", temas: ctx.TEMAS };
const strip = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const out = {};
for (const [pid, pr] of Object.entries(P)) {
  const temas = {};
  for (const t of pr.temas || []) {
    temas[t.id] = { name: t.name, partes: (t.partes || []).map(x => x.t).filter(Boolean).join("; ").slice(0, 300),
      ejemplos: (t.qs || []).filter(q => !q.tx).slice(0, 2).map(q => `${strip(q.p).slice(0, 260)} (correcta: ${strip(q.o[q.keep ? q.a : 0]).slice(0, 80)})`) };
  }
  out[pid] = { name: pr.name, lectura: pid === "cl" || pid === "his", temas };
}
fs.writeFileSync(path.join(ROOT, "worker", "temas.json"), JSON.stringify(out));
console.log("worker/temas.json:", Object.entries(out).map(([k, v]) => `${k} ${Object.keys(v.temas).length}`).join(", "));
