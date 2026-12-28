// Servidor del sitio en Cloudflare (Worker).
// - Todo lo que es archivo (páginas, JS, fuentes) lo sirve Cloudflare directo desde pwa/.
// - POST /api/ia/ensayo: genera un ensayo NUEVO con IA cuando la persona lo pide.
//   Usa Google Gemini si existe el secreto GEMINI_API_KEY; si no, DeepSeek (secreto DEEPSEEK_API_KEY).
//   Las claves viven solo aquí (secretos en Cloudflare): nunca llegan al navegador.
//
// Protecciones: pide sesión (cuenta gratis), tope diario por cuenta y total (en la base de cuentas), solo temas reales
// del sitio (la IA no se puede usar para otra cosa), una segunda llamada resuelve cada pregunta sin saber la
// respuesta (si no coincide, se descarta) y el texto se limpia (solo <b> <i> <sup> <sub> <br>).
// Nunca se envía a la IA material del DEMRE ni datos de la persona: solo el tema y ejemplos propios del sitio.
import TEMAS from "./temas.json" with { type: "json" };
import { atenderCuentas, cuentasInterno, limpiezaDiaria } from "./cuentas.js";

const API = "https://api.deepseek.com/chat/completions", MODELO = "deepseek-flash";
// Gemini por su entrada compatible con OpenAI. El modelo se puede cambiar con la variable GEMINI_MODELO.
const API_GEMINI = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", MODELO_GEMINI = "gemini-3.6-flash";
const proveedor = env => env.GEMINI_API_KEY
  ? { url: API_GEMINI, clave: env.GEMINI_API_KEY, cuerpo: { model: env.GEMINI_MODELO || MODELO_GEMINI, reasoning_effort: "low", temperature: 1.1 } }
  : env.DEEPSEEK_API_KEY ? { url: API, clave: env.DEEPSEEK_API_KEY, cuerpo: { model: MODELO, response_format: { type: "json_object" } } } : null;
// Lee el json de la respuesta aunque venga envuelto en ```json … ``` o con texto alrededor.
function leerJSON(txt) {
  try { return JSON.parse(txt) } catch {}
  const a = txt.indexOf("{"), b = txt.lastIndexOf("}");
  if (a >= 0 && b > a) { try { return JSON.parse(txt.slice(a, b + 1)) } catch {} }
  return null;
}
const N_PERMITIDOS = [5, 10, 15, 20, 30, 45, 65];
// Lotes chicos = respuestas más rápidas; con muchas preguntas, lotes un poco más grandes para no hacer demasiadas llamadas.
const porLlamada = n => n <= 10 ? 3 : n <= 30 ? 4 : 5;

const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: {
  "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer", "Cross-Origin-Resource-Policy": "same-origin" } });

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    // Una sola dirección para Google y para los links: la antigua (*.workers.dev) y la con www. llevan al dominio oficial.
    const dom = env.DOMINIO;
    if (dom && (req.method === "GET" || req.method === "HEAD") && !url.pathname.startsWith("/api/")
        && (url.hostname.endsWith(".workers.dev") || url.hostname === "www." + dom)) {
      return Response.redirect("https://" + dom + url.pathname + url.search, 301);
    }
    // Ensayos con IA: apagados (pedido del dueño). Se vuelven a encender con la variable IA_ACTIVA = "si" en Cloudflare.
    if (url.pathname === "/api/ia/ensayo" && env.IA_ACTIVA === "si") {
      try { return await generar(req, env, url) } catch (e) { console.error("ia:", e && e.message); return json({ ok: false, error: "servidor" }) }
    }
    // Cuentas en Cloudflare: apagadas mientras CUENTAS sea "supabase" (ver db/MUDANZA.md). "pausa" = mudanza en curso.
    if (url.pathname.startsWith("/api/cuentas/")) {
      if (env.CUENTAS === "pausa") return json({ ok: false, error: "mantencion" });
      if (enCloudflare(env)) return atenderCuentas(req, env, url, json);
    }
    if (url.pathname.startsWith("/api/")) return json({ ok: false, error: "no_existe" }, 404);
    // Direcciones limpias de la app (/inicio, /login, /m1, /m1-t-funciones, /ens-m1-1…): entregan la misma página.
    if ((req.method === "GET" || req.method === "HEAD") && esRutaApp(url.pathname)) {
      const r = await env.ASSETS.fetch(new Request(new URL("/", url), { method: req.method, headers: req.headers }));
      const h = new Headers(r.headers); h.set("Cache-Control", "no-cache");
      // /me-alcanza y /desafio llevan título y descripción propios para que el enlace se vea bien al compartirlo (WhatsApp, Instagram…).
      const mt = META_RUTA[url.pathname.replace(/\/$/, "")];
      if (mt && r.status === 200 && (h.get("Content-Type") || "").includes("text/html")) {
        h.delete("Content-Length"); h.delete("ETag");
        return new Response(req.method === "HEAD" ? null : conMeta(await r.text(), mt, url.origin), { status: 200, headers: h });
      }
      return new Response(r.body, { status: r.status, headers: h });
    }
    return env.ASSETS.fetch(req);
  },
  // Una vez al día (ver "triggers" en wrangler.jsonc): limpieza de las cuentas en Cloudflare y una consulta chica a la base para que Supabase no la pause por falta de uso.
  // Pregunta por una sesión que no existe: no lee ni guarda datos de nadie.
  async scheduled(_ev, env) {
    if (enCloudflare(env)) await limpiezaDiaria(env.CUENTAS_DB);
    if (!env.SUPABASE_URL || !env.SUPABASE_KEY) return;
    const r = await supa(env, "mi_cuenta", { p_token: "visita-diaria" });
    if (r?.error !== "sesion") throw new Error("la base de cuentas no respondió");   // queda como fallo en los registros de Cloudflare
    console.log("base de cuentas: ok");
  }
};

// Un solo tramo, sin punto (los archivos como main.js o icon.png no entran aquí), y con forma de ruta conocida.
const PIDS = Object.keys(TEMAS).join("|");
const RUTA = new RegExp(`^/(inicio|portada|login|planes|meta|me-alcanza|desafio|semanal|repaso|crear|ensayos|privacidad|terminos|aviso|inicio-?(${PIDS})|(${PIDS})(-crear|-ensayos|-[tp]-[a-z0-9]+)?|[tp]-[a-z0-9]+|ens-[a-z0-9]+-\\d+(-rev)?)/?$`);
export const esRutaApp = p => RUTA.test(p);

// Título y descripción propios de las funciones nuevas (los rastreadores de WhatsApp o Instagram no ejecutan JavaScript).
export const META_RUTA = {
  "/me-alcanza": { t: "¿Me alcanza? Descubre a qué carreras quedas · DalePAES", d: "Escribe tus puntajes de la PAES y mira en qué carreras te alcanza. Gratis, sin cuenta y tus puntajes no salen de tu dispositivo.", u: "/me-alcanza" },
  "/desafio": { t: "Desafío diario de la PAES: 1 pregunta al día · DalePAES", d: "Una pregunta al día, la misma para todos. Responde, aprende la explicación y mantén tu racha. Gratis y sin cuenta.", u: "/desafio" },
  "/semanal": { t: "Mini-ensayo semanal de la PAES: 10 preguntas · DalePAES", d: "10 preguntas iguales para todos, de varias pruebas, que cambian cada lunes. Con reloj suave, explicaciones y tu resultado. Gratis y sin cuenta.", u: "/semanal" },
  "/repaso": { t: "Repaso inteligente de la PAES · DalePAES", d: "Las preguntas que fallas vuelven a ti en 1, 3, 7 y 14 días, justo antes de olvidarlas. Se guarda solo en tu dispositivo.", u: "/repaso" }
};
export function conMeta(html, m, origen) {
  const url = origen + m.u, t = esc(m.t), d = esc(m.d);
  return String(html)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${t}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${d}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, () => `<meta property="og:title" content="${t}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, () => `<meta property="og:description" content="${d}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, () => `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, () => `<meta property="og:url" content="${url}">`);
}

// ---------- utilidades (exportadas para las pruebas) ----------
export const strip = s => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function limpiar(s, max) {
  let t = esc(String(s ?? "").slice(0, max)).replace(/\r?\n/g, "<br>");
  return t.replace(/&lt;(\/?)(b|i|sup|sub)&gt;/g, "<$1$2>").replace(/&lt;br\s*\/?&gt;/g, "<br>").trim();
}
export const molde = p => strip(p).replace(/[0-9₀-₉.,$%−-]+/g, "#").replace(/\s+/g, " ").trim().toLowerCase();
function valida(q) {
  if (!q || typeof q !== "object") return false;
  const o = [q.correcta, ...(Array.isArray(q.incorrectas) ? q.incorrectas : [])].map(strip);
  return strip(q.enunciado).length >= 15 && strip(q.enunciado).length <= 700 && o.length === 4 && o.every(x => x.length >= 1 && x.length <= 220)
    && new Set(o.map(x => x.toLowerCase())).size === 4 && strip(q.explicacion).length >= 10 && (!q.texto || strip(q.texto).length <= 1600);
}

// Cada modelo de Gemini tiene su propio cupo gratis: si uno responde 429 (sin cupo), se usa el siguiente.
// Lista cambiable con la variable GEMINI_RESPALDO (nombres separados por coma).
const RESPALDO_GEMINI = ["gemini-2.5-flash", "gemini-2.5-flash-lite"];
const agotado = new Map();   // modelo -> hora hasta la que no se usa (10 minutos tras un 429)
function modelos(env, P) {
  if (!env.GEMINI_API_KEY) return [P.cuerpo.model];
  const extra = env.GEMINI_RESPALDO ? String(env.GEMINI_RESPALDO).split(",").map(x => x.trim()).filter(Boolean) : RESPALDO_GEMINI;
  const todos = [...new Set([P.cuerpo.model, ...extra])], ahora = Date.now();
  const libres = todos.filter(m => !(agotado.get(m) > ahora));
  return libres.length ? libres : todos;
}

async function deepseek(env, sistema, usuario, maxTokens) {
  const P = proveedor(env); if (!P) return null;
  const lista = modelos(env, P);
  for (let intento = 0, m = 0; intento < 2 + lista.length && m < lista.length; intento++) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 55000);
    try {
      const r = await fetch(P.url, { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json", Authorization: "Bearer " + P.clave },
        body: JSON.stringify({ ...P.cuerpo, model: lista[m], max_tokens: maxTokens,
          messages: [{ role: "system", content: sistema }, { role: "user", content: usuario }] }) });
      // registro solo del código de error del proveedor (sin datos de personas), para ver en Cloudflare -> Observability
      if (!r.ok) console.log("IA error", lista[m], r.status, (await r.text().catch(() => "")).slice(0, 200));
      if (r.status === 429 || r.status === 404) {          // sin cupo (o modelo que ya no existe): pasar al siguiente
        if (r.status === 429) { env._cupo = true; agotado.set(lista[m], Date.now() + 600000) }
        m++; continue;
      }
      if (r.status >= 500) { await new Promise(f => setTimeout(f, 1500)); continue; }
      if (!r.ok) return null;
      const j = await r.json(), txt = j?.choices?.[0]?.message?.content || "";
      if (!txt.trim()) continue;                  // a veces responde vacío: se reintenta
      const obj = leerJSON(txt); if (obj) return obj;
    } catch { /* tiempo agotado o red: se reintenta */ } finally { clearTimeout(timer) }
  }
  return null;
}

const SISTEMA = `Eres autor de preguntas para la PAES (prueba de acceso a la universidad en Chile, Admisión 2028).
Escribes preguntas ORIGINALES de selección múltiple, en español de Chile, al estilo de la PAES.
Reglas: nunca copies ni parafrasees preguntas oficiales del DEMRE; una sola alternativa correcta; 3 distractores plausibles
basados en errores típicos; datos y hechos verificables y correctos; sin imágenes ni gráficos (si necesitas datos, usa una
tabla en texto). Formato permitido dentro del texto: <b> <i> <sup> <sub>. Responde SOLO en json.`;
// Guía de estilo PAES escrita por DalePAES (describe cómo son las preguntas; no contiene preguntas oficiales).
const ESTILO = {
  m1: `Estilo M1: casi nunca cálculo "pelado". Cada pregunta parte de una situación cotidiana chilena (compras con pesos, billetes, descuentos, recetas, viajes, deportes, cuentas de la luz, encuestas del curso). Tipos frecuentes: (a) "¿cuál de las siguientes expresiones representa…?" con una situación en palabras; (b) un procedimiento de 4 pasos ("Paso 1… Paso 4") donde hay UN error y se pregunta "¿en cuál de los pasos se cometió el error?"; (c) "¿cuál de los siguientes argumentos justifica/garantiza…?"; (d) estimar o redondear; (e) leer datos de una tabla en texto (promedios, frecuencias relativas, probabilidad simple con casos favorables / totales); (f) porcentajes en contexto (el x % de un número, qué porcentaje es uno de otro); (g) fórmulas de ciencia o ingeniería dadas en el enunciado para reemplazar valores (incluida notación científica); (h) proporcionalidad y escalas (maquetas, mapas, sombras). Números amables, resultados exactos. Las alternativas incorrectas salen de errores típicos: sumar en vez de multiplicar, invertir la razón (8/30 vs 30/8), olvidar un signo negativo, aplicar el % sobre el total equivocado, sumar raíces como raíz de la suma.`,
  m2: `Estilo M2: situaciones con modelos (crecimiento exponencial, logaritmos en escalas como pH o decibeles, funciones a trozos de cobros, trigonometría en alturas y rampas, probabilidad condicional en tablas de doble entrada, distribución normal con porcentajes estándar). Además de "¿cuál es el valor…?", usa "¿cuál de las siguientes afirmaciones es siempre verdadera?" y preguntas de suficiencia de datos: "(1) … (2) …", con las alternativas fijas A) (1) por sí sola, B) (2) por sí sola, C) Ambas juntas, (1) y (2), D) Cada una por sí sola, (1) ó (2). Los distractores reflejan errores de álgebra, de signos o de propiedades de potencias y logaritmos.`,
  cl: `Estilo Competencia Lectora: primero un texto ORIGINAL en "texto" (crónica, columna de opinión, reseña, fragmento narrativo, infografía descrita en palabras o texto científico de divulgación), con párrafos numerados entre corchetes [1] [2] … Las preguntas miden: localizar información explícita; interpretar (idea principal de un párrafo, sentido de una expresión en contexto, propósito del autor, relación entre párrafos, función de un ejemplo o de una cita); evaluar (postura del emisor, qué afirmación se sostiene con el texto, intención comunicativa). Enunciados típicos: "¿Cuál es la función del párrafo 3 en relación con el 2?", "En el contexto del texto, la expresión X alude a…", "¿Con qué propósito el autor menciona…?". Los distractores son verdades parciales, información que no está en el texto o confusiones de quién dice qué.`,
  his: `Estilo Historia y Ciencias Sociales: las preguntas parten de una fuente (fragmento de documento, testimonio, dato estadístico en texto o descripción de un mapa o gráfico) y piden interpretar, comparar, inferir causas y consecuencias o reconocer conceptos (Estado, ciudadanía, derechos, economía, procesos de Chile y el mundo de los siglos XIX y XX). Se usan formatos "I, II y III" ("¿cuál(es) de las siguientes afirmaciones es (son) correcta(s)?") y "¿qué conclusión se puede extraer de la fuente?". Los distractores son anacronismos, generalizaciones excesivas o afirmaciones verdaderas que la fuente no permite concluir.`,
  bio: `Estilo Ciencias (Biología): situaciones experimentales: un investigador plantea una pregunta, controla variables y obtiene resultados en una tabla en texto. Se pregunta por la hipótesis, la variable dependiente o independiente, la conclusión válida, el procedimiento correcto o la interpretación de los datos. También conceptos (célula, genética, homeostasis, ecología, evolución) aplicados a casos. Formato "I, II y III" frecuente. Los distractores son conclusiones que exceden los datos o confusiones de conceptos.`,
  fis: `Estilo Ciencias (Física): situaciones cotidianas o experimentos (carros en planos, resortes, circuitos simples, ondas y sonido, calor, astronomía). Se pide predecir, comparar magnitudes, identificar variables, interpretar una tabla de mediciones o elegir el modelo correcto. Cálculos cortos con números amables y unidades SI. Los distractores son errores de proporcionalidad, de unidades o ideas previas erróneas (por ejemplo, que un objeto más pesado cae más rápido).`,
  qui: `Estilo Ciencias (Química): situaciones de laboratorio o cotidianas (soluciones, concentración, estequiometría simple, gases, ácidos y bases, enlaces, química orgánica básica con nombres y fórmulas, modelos atómicos y su historia). Se pide interpretar datos de una tabla en texto, predecir el resultado de un procedimiento, balancear o razonar con moles. Números simples. Los distractores son errores de proporción, confusión entre masa y moles o reglas de nomenclatura mal aplicadas.`
};
const NIVEL = { 0: "de dificultad variada (1 básico, 2 intermedio, 3 nivel PAES)", 1: "de nivel básico (nivel 1)", 2: "de nivel intermedio (nivel 2)", 3: "de nivel PAES, exigentes (nivel 3)" };

// Variedad: cada pedido recibe escenarios y enfoques al azar, así los ensayos no repiten siempre las mismas preguntas.
const ESCENAS = ["feria libre", "micro y metro", "supermercado", "partido de fútbol", "huerto escolar", "viaje al sur", "cuenta de la luz", "kermés del colegio",
  "app de delivery", "carrete de cumpleaños", "trabajo de verano", "playa en Viña", "receta de sopaipillas", "plan de celular", "terremoto y prevención",
  "Fiestas Patrias", "ciclovía", "laboratorio del liceo", "biblioteca municipal", "campeonato de básquetbol", "observatorio en el norte", "glaciar en Aysén",
  "panadería del barrio", "encuesta del curso", "videojuego", "concierto", "reciclaje", "ahorro para la gira de estudios", "consultorio", "vendimia"];
const ENFOQUES = ["interpretar una tabla en texto", "detectar un error en un procedimiento", "elegir la expresión que representa la situación",
  "comparar dos casos", "predecir qué pasa si cambia un dato", "evaluar qué afirmación es siempre verdadera", "estimar o redondear", "sacar una conclusión válida"];
const azar = (arr, k) => [...arr].sort(() => Math.random() - .5).slice(0, k);

function pedido(P, temas, n, lvl) {
  const desc = temas.map(([id, t]) => `- ${t.name} (id "${id}")${t.partes ? `: ${t.partes}` : ""}${t.ejemplos.length ? `\n  Ejemplos de estilo (no los repitas): ${t.ejemplos.join(" | ")}` : ""}`).join("\n");
  const lect = P.lectura;
  return `Prueba: ${P.name}.
${P.estilo ? P.estilo + "\n" : ""}Temas (reparte las preguntas entre ellos):
${desc}
Escribe ${n} preguntas nuevas y distintas entre sí, ${NIVEL[lvl] || NIVEL[0]}.
Para que sean distintas a otras veces, usa estos escenarios (uno por pregunta, adáptalos al tema): ${azar(ESCENAS, n + 2).join(", ")}.
Varía el tipo de pregunta; incluye por ejemplo: ${azar(ENFOQUES, 3).join("; ")}. Cambia números, nombres y datos; nada de preguntas típicas de libro. (código de variación ${Math.random().toString(36).slice(2, 8)})
${lect ? "Si la pregunta necesita un texto o fuente, inclúyelo en \"texto\" (original, máximo 180 palabras); si no, deja \"texto\" vacío." : "Deja \"texto\" vacío."}
Devuelve json con este formato exacto:
{"preguntas":[{"tema":"id del tema","texto":"","enunciado":"...","correcta":"...","incorrectas":["...","...","..."],"explicacion":"explicación breve, paso a paso","nivel":2}]}`;
}

async function verificar(env, P, lista) {
  const L = "ABCD";
  const items = lista.map((q, i) => {
    const o = [q.correcta, ...q.incorrectas], ord = [0, 1, 2, 3].sort(() => Math.random() - .5);
    q._letra = L[ord.indexOf(0)];
    return `${i + 1}. ${q.texto ? "Texto: " + strip(q.texto) + "\n" : ""}${strip(q.enunciado)}\n${ord.map((k, j) => `${L[j]}) ${strip(o[k])}`).join("\n")}`;
  });
  const r = await deepseek(env, `Eres un profesor experto de ${P.name}. Resuelve cada pregunta con cuidado. Responde SOLO en json.`,
    `Resuelve estas preguntas. Para cada una indica la letra correcta y si estás seguro (true/false).\n${items.join("\n\n")}\nFormato json: {"respuestas":[{"n":1,"letra":"A","seguro":true}]}`, 1500);
  const R = Array.isArray(r?.respuestas) ? r.respuestas : [];
  return lista.filter((q, i) => { const a = R.find(x => +x.n === i + 1); return a && a.seguro === true && String(a.letra).toUpperCase() === q._letra });
}

const enCloudflare = env => env.CUENTAS === "cloudflare" && !!env.CUENTAS_DB;
const base = (env, fn, args) => enCloudflare(env) ? cuentasInterno(env, fn, args) : supa(env, fn, args);
async function supa(env, fn, args) {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: "POST",
    headers: { "Content-Type": "application/json", apikey: env.SUPABASE_KEY, ...(String(env.SUPABASE_KEY).startsWith("eyJ") ? { Authorization: "Bearer " + env.SUPABASE_KEY } : {}) },
    body: JSON.stringify(args) });
  if (!r.ok) return { ok: false, error: "servidor" };
  return await r.json();
}

async function generar(req, env, url) {
  env = { ...env, _cupo: false };   // copia por pedido: el aviso de "sin cupo" no se mezcla con otras personas
  if (req.method !== "POST") return json({ ok: false, error: "metodo" }, 405);
  const origin = req.headers.get("Origin");
  if (origin && origin !== url.origin) return json({ ok: false, error: "origen" }, 403);       // solo desde el propio sitio
  if (!proveedor(env) || !(enCloudflare(env) || env.SUPABASE_URL && env.SUPABASE_KEY)) return json({ ok: false, error: "no_configurado" });
  const raw = await req.text(); if (raw.length > 4000) return json({ ok: false, error: "datos" }, 400);
  let b; try { b = JSON.parse(raw) } catch { return json({ ok: false, error: "datos" }, 400) }
  const P0 = TEMAS[b?.pid], P = P0 && { ...P0, estilo: ESTILO[b.pid] || "" }; const n = +b?.n, lvl = [0, 1, 2, 3].includes(+b?.lvl) ? +b.lvl : 0;
  if (!P || !N_PERMITIDOS.includes(n) || typeof b.token !== "string" || b.token.length > 200 || !Array.isArray(b.temas)) return json({ ok: false, error: "datos" }, 400);
  const temas = [...new Set(b.temas)].filter(id => typeof id === "string" && P.temas[id]).map(id => [id, P.temas[id]]);
  if (!temas.length) return json({ ok: false, error: "datos" }, 400);

  // ¿tiene sesión y le queda cupo hoy?
  const perm = await base(env, "ia_permiso", { p_token: b.token });
  if (!perm || perm.ok !== true) return json({ ok: false, error: perm?.error || "servidor", limite: perm?.limite });

  // genera en paralelo, de a POR_LLAMADA preguntas, repartiendo los temas
  const vistos = new Set(), out = [];
  for (let ronda = 0; ronda < 2 && out.length < n; ronda++) {
    // se pide ~35 % extra: la revisión bota algunas y así casi nunca hace falta una segunda vuelta (que duplica el tiempo)
    const POR_LLAMADA = porLlamada(n), faltan = n - out.length, pedir = ronda ? faltan + 2 : Math.ceil(faltan * 1.35), llamadas = Math.ceil(pedir / POR_LLAMADA);
    const lotes = await Promise.all([...Array(llamadas)].map(async (_, k) => {
      const sub = temas.filter((_, i) => i % llamadas === k); const usar = sub.length ? sub : [temas[k % temas.length]];
      const r = await deepseek(env, SISTEMA, pedido(P, usar, Math.min(POR_LLAMADA, pedir - k * POR_LLAMADA) || POR_LLAMADA, lvl), 900 * POR_LLAMADA + 600);
      const lista = Array.isArray(r?.preguntas) ? r.preguntas.filter(valida) : [];
      return lista.length ? await verificar(env, P, lista).then(ok => ok.map(q => ({ q, temaDef: usar[0][0] }))) : [];
    }));
    for (const { q, temaDef } of lotes.flat()) {
      if (out.length >= n) break;
      const p = (q.texto ? `<details class="texto" open><summary>Texto</summary><div class="tx">${limpiar(q.texto, 1600)}</div></details>` : "") + limpiar(q.enunciado, 700);
      const m = molde(p); if (vistos.has(m)) continue; vistos.add(m);
      out.push({ t: P.temas[q.tema] ? q.tema : temaDef, p, o: [q.correcta, ...q.incorrectas].map(x => limpiar(x, 220)), c: 0,
        ex: limpiar(q.explicacion, 900), lvl: [1, 2, 3].includes(+q.nivel) ? +q.nivel : 2 });
    }
  }
  if (out.length < Math.min(5, n)) return json({ ok: false, error: env._cupo ? "ia_cupo" : "ia_fallo" });
  const reg = await base(env, "ia_registrar", { p_token: b.token, p_preguntas: out.length });
  return json({ ok: true, qs: out, restantes: reg?.restantes ?? null });
}
