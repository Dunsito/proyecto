"""Generador de ensayos y preguntas PAES para DalePAES.

  python ens/generador.py                    menú con las opciones
  python ens/generador.py ensayo m1          arma un ensayo NUEVO y lo deja en build/ensayos/ para mirarlo (con respuestas)
  python ens/generador.py agregar todas      crea preguntas nuevas, las revisa y las suma al final del banco
  python ens/generador.py agregar his 4      lo mismo, solo Historia y hasta 4 por plantilla
  python ens/generador.py probar nv_x.py [ver]    revisa un archivo de plantillas sin tocar el banco
  python ens/generador.py listar m1 [0 40]        muestra las preguntas ya agregadas, para leerlas
  python ens/generador.py revisar            vuelve a revisar todo lo que agregó el generador

Las preguntas agregadas quedan en ens/tandas.json (nunca se borra ni se reordena: los ensayos guardados por los
estudiantes apuntan a la posición de cada pregunta) y en cuaderno/d-gen.js, que alimenta "Crea tu ensayo"."""
import datetime, hashlib, html, json, os, random, re, sys
from collections import Counter
from fractions import Fraction as Fr
from html.parser import HTMLParser
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
sys.path.insert(0, AQUI)
BANCO = os.path.join(RAIZ, "cuaderno", "d-gen.js"); TANDAS = os.path.join(AQUI, "tandas.json"); SALIDA = os.path.join(RAIZ, "build", "ensayos")
ERR_PLANTILLA = (ValueError, ZeroDivisionError, IndexError, StopIteration)

NOMBRE = {"cl": "Competencia Lectora", "m1": "Matemática 1", "m2": "Matemática 2", "bio": "Biología", "fis": "Física", "qui": "Química", "his": "Historia y Ciencias Sociales"}
# temas de cada prueba, con cuántas preguntas lleva cada uno en un ensayo completo
TEMAS = {
 "m1": dict(enteros=7, porcentaje=5, potencias=6, expresiones=3, proporcionalidad=4, ecuaciones=5, sistemas=2, lineal=3, cuadratica=3, pitagoras=4, cuerpos=2, semejanza=2, isometrias=3, graficos=8, posicion=3, probabilidad=5),
 "m2": dict(reales=4, financiera=4, logaritmos=4, rectas=4, funciones=5, trigfun=3, trigrazones=4, homotecia=3, circunferencia=4, esfera=3, dispersion=5, condicional=4, combinatoria=4, modelos=4),
 "cl": dict(estrategia=2, localizar=11, relaciones=9, inferencias=13, ideaprincipal=5, funcion=8, argumentativos=3, literarios=5, proposito=4, aplicar=5),
 "bio": dict(celula=2, membrana=2, nervioso=2, reproduccion=2, sexualidad=1, mitosis=2, meiosis=1, genetica=2, evolucion=2, fotosintesis=1, habilidades=1),
 "fis": dict(ondas=2, fenomenos=1, espectro=1, optica=1, movimiento=2, mru=2, newton=1, fuerzas=2, universo=1, tierra=1, circuitos=2, potencia=1, habilidades=1),
 "qui": dict(materia=1, atomo=2, carbono=1, hidrocarburos=2, funcionales=2, leyes=1, mol=2, formulas=1, disoluciones=1, concentracion=2, dilucion=1, habilidades=2),
 "his": dict(liberalismo=4, republica=4, economiaxix=4, cuestionsocial=4, entreguerras=4, posguerra=4, guerrafria=4, chilesxx=5, dictadura=4, transicion=4, democracia=4, instituciones=4, medios=3, mercado=5, laboral=3, desarrollo=2, habilidades=3),
}
MINUTOS = {"cl": 150, "m1": 140, "m2": 140, "his": 120, "cien": 160}

SOLO = None  # con `probar`, un único archivo
def plantillas():
    """Carga los archivos nv_*.py; cada uno registra sus plantillas. Cómo escribirlos: COMO_ESCRIBIR_PREGUNTAS.md."""
    import importlib, nv_base
    if not nv_base.REG:
        for a in [SOLO] if SOLO else sorted(a[:-3] for a in os.listdir(AQUI) if re.fullmatch(r"nv_\w+\.py", a) and a != "nv_base.py"):
            importlib.import_module(a)
    return nv_base.REG

# ------------------------------------------------------------------ banco y tandas
def leer_banco():
    s = open(BANCO, encoding="utf-8").read(); i = s.index("window.GEN_POOL=") + len("window.GEN_POOL=")
    return s[:i], json.loads(s[i:].rstrip().rstrip(";"))
def leer_tandas():
    return json.load(open(TANDAS, encoding="utf-8")) if os.path.exists(TANDAS) else {"tandas": []}
def guardar(ruta, texto):
    with open(ruta + ".tmp", "w", encoding="utf-8", newline="\n") as f: f.write(texto)
    os.replace(ruta + ".tmp", ruta)
def js_banco(cabeza, pool):
    return cabeza + json.dumps(pool, ensure_ascii=False, separators=(",", ":")) + ";\n"
def huella(qs):
    return hashlib.sha256(json.dumps(qs, ensure_ascii=False, separators=(",", ":")).encode()).hexdigest()[:16]
def sumar_tandas(base):
    """Agrega al banco base las tandas guardadas, siempre al final y en el mismo orden (la usa gen_pool.py)."""
    pool = {k: list(v) for k, v in base.items()}; T = leer_tandas()
    for pid, (n, h) in T.get("base", {}).items():
        if len(base.get(pid, [])) != n or huella(base.get(pid, [])) != h:
            raise SystemExit(f"ALTO: cambió el banco base de {pid}. Eso movería de lugar las preguntas de los ensayos guardados. No se escribió nada.")
    for t in T["tandas"]:
        for pid, qs in t["preguntas"].items():
            pool.setdefault(pid, []).extend(qs)
    return pool

# ------------------------------------------------------------------ revisión de cada pregunta
ETIQUETAS = {"b": (), "i": (), "br": (), "sup": (), "sub": (), "p": (), "h4": (), "summary": (), "tr": (), "th": (), "td": (), "figure": (),
  "details": ("class", "open"), "div": ("class",), "span": ("class",), "table": ("class",), "svg": ("viewbox", "width", "role", "aria-label")}
SVG = {"g", "path", "line", "rect", "circle", "polyline", "polygon", "text", "ellipse"}
ATR_SVG = {"d", "x", "y", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "width", "height", "points", "fill", "fill-opacity", "stroke", "stroke-width", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "font-size", "font-family", "font-weight", "font-style", "text-anchor", "transform", "opacity"}
class Lector(HTMLParser):
    def __init__(s): super().__init__(); s.pila = []; s.mal = []; s.texto = []
    def handle_starttag(s, t, a):
        ok = ETIQUETAS[t] if t in ETIQUETAS else ATR_SVG if t in SVG else None
        if ok is None: s.mal.append(f"etiqueta <{t}> no permitida")
        else: s.mal += [f"atributo {k} no permitido en <{t}>" for k, v in a if k not in ok or re.search(r"url\(|javascript:", v or "", re.I)]
        if t != "br": s.pila.append(t)
        if t in ("td", "th", "br", "p", "div", "text"): s.texto.append(" ")
    def handle_startendtag(s, t, a): s.handle_starttag(t, a); s.pila and t != "br" and s.pila.pop()
    def handle_endtag(s, t):
        if not s.pila or s.pila.pop() != t: s.mal.append(f"</{t}> mal cerrada")
    def handle_data(s, d): s.texto.append(d)
def abrir(h):
    l = Lector(); l.feed(h); l.close()
    if l.pila: l.mal.append("etiqueta sin cerrar: " + ", ".join(l.pila))
    return re.sub(r"\s+", " ", "".join(l.texto)).strip(), l.mal
def plano(h):
    h = re.sub(r'<span class="fr"><span>(.*?)</span><span>(.*?)</span></span>', r"(\1/\2)", h)
    return abrir(re.sub(r"<figure>.*?</figure>", " ", h))[0]
def numero(o):
    """"$4.000" → (4000, "$"); "<fr>3/4" → (3/4, ""). None si no es un número con su unidad."""
    s = re.sub(r'<span class="fr"><span>(\d+)</span><span>(\d+)</span></span>', r"\1/\2", o); s = re.sub(r"<[^>]+>", "", html.unescape(s)).replace("−", "-").strip()
    m = re.fullmatch(r"(\D*?)(-?\d[\d.]*(?:,\d+)?(?:/\d+)?)(\D*)", s)
    if not m: return None
    a, *b = m[2].replace(".", "").replace(",", ".").split("/")
    return Fr(a) / Fr(b[0]) if b else Fr(a), (m[1] + "|" + m[3]).strip()
FEO = [(r"\bNone\b|\bnan\b|Fraction\(|\bTrue\b|\bFalse\b|[{}]", "resto de programa"), (r"(?<![\w)])-\d", "signo menos corto"), (r"\d\.\d(?!\d\d)", "punto decimal"), (r"\b(a|de) el (?![A-ZÁÉÍÓÚ])", "«a el» o «de el»"),
       (r"\b([^\W\d]{2,}) \1\b", "palabra repetida"), (r" [,.;]", "espacio antes de un signo"), (r"\.\.(?!\.)(?<!\.\.\.)", "punto doble"), (r"(?<![\d.,/])1 (?:horas|días|meses|años|litros|metros|personas|minutos|veces|unidades|bacterias|cajas|kilos|moles|gramos)\b", "singular/plural")]
def revisar(q, pid):
    mal = []
    if q.get("t") not in TEMAS[pid]: mal.append(f"tema desconocido: {q.get('t')}")
    if q.get("lvl") not in (1, 2, 3): mal.append("nivel inválido")
    if len(q["o"]) != 4: mal.append("no tiene 4 alternativas")
    T = [plano(o).lower() for o in q["o"]]
    if len(set(T)) != 4 and len(set(q["o"])) != 4: mal.append("alternativas repetidas")
    N = [numero(o) for o in q["o"]]
    if all(N) and len(set(N)) != 4: mal.append("dos alternativas valen lo mismo")
    if q.get("t") in ("probabilidad", "condicional", "modelos") and any(n and n[0] > 1 and 'class="fr"' in o for n, o in zip(N, q["o"])): mal.append("una probabilidad mayor que 1")
    for campo, h in [("enunciado", q["p"]), ("explicación", q["ex"])] + [("alternativa", o) for o in q["o"]]:
        m = abrir(h)[1]; mal += [f"{campo}: {x}" for x in m]; t = plano(h)
        if not t: mal.append(f"{campo} sin texto")
        mal += [f"{campo}: {n} → «{re.search(rx, t)[0]}»" for rx, n in FEO if re.search(rx, t)]
    if "¿" not in q["p"]: mal.append("el enunciado no pregunta nada")
    if "<b>" not in q["ex"] or len(plano(q["ex"])) < 40: mal.append("explicación muy corta o sin destacar la respuesta")
    return mal
def larga(q):
    """¿La correcta se delata por ser la más larga? Solo cuenta si se nota (alternativas de texto)."""
    L = [len(plano(o)) for o in q["o"]]
    return L[0] > max(L[1:]) and L[0] > 14

# ------------------------------------------------------------------ fabricar
def fabricar(pid, existentes, por_plantilla, semilla):
    """Preguntas nuevas de una prueba, sin repetir enunciados. Devuelve (preguntas, descartadas con su motivo)."""
    out, fuera, vistos = [], [], set(existentes)
    for p, tema, lvl, cupo, f in plantillas():
        if p != pid: continue
        fijas = getattr(f, "total", None); n = 0
        for j in range(fijas if fijas else min(cupo, por_plantilla) * 40):
            if not fijas and n >= min(cupo, por_plantilla): break
            try: q = f(random.Random(f"{semilla}|{pid}|{tema}|{f.__name__}|{j}"), j) if fijas else f(random.Random(f"{semilla}|{pid}|{tema}|{f.__name__}|{j}"))
            except ERR_PLANTILLA: continue
            if q["p"] in vistos: continue
            q = {"st": q["st"], "p": q["p"], "o": q["o"], "ex": q["ex"], "t": tema, "lvl": lvl}
            mal = revisar(q, pid); vistos.add(q["p"])
            if mal: fuera.append((f.__name__, q, mal)); continue
            out.append(q); n += 1
    return out, fuera
def en_el_sitio():
    d = os.path.join(RAIZ, "cuaderno")
    return "\n".join(open(os.path.join(d, a), encoding="utf-8").read() for a in sorted(os.listdir(d)) if a.startswith("d-") and a.endswith(".js") and a != "d-gen.js")

def agregar(pids, por_plantilla=6):
    cabeza, pool = leer_banco(); T = leer_tandas(); n = len(T["tandas"]) + 1; sitio = en_el_sitio(); tanda = {}
    if "base" not in T: T["base"] = {pid: [len(qs), huella(qs)] for pid, qs in pool.items()}
    antes = {pid: huella(qs) for pid, qs in pool.items()}; largo = {pid: len(qs) for pid, qs in pool.items()}
    for pid in pids:
        qs, fuera = fabricar(pid, {q["p"] for q in pool.get(pid, [])}, por_plantilla, f"tanda{n}")
        qs = [q for q in qs if json.dumps(q["p"], ensure_ascii=False)[1:-1] not in sitio]
        for nombre, q, mal in fuera: print(f"  descartada ({nombre}): {'; '.join(mal)}")
        if not qs: print(f"{NOMBRE[pid]}: no quedan preguntas nuevas. Hay que escribir más plantillas o textos."); continue
        k = sum(map(larga, qs)) / len(qs)
        if k > .35: raise SystemExit(f"ALTO: en {NOMBRE[pid]} la correcta es la más larga en {k:.0%} de las preguntas (máximo 35%). No se agregó nada.")
        random.Random(f"orden{n}{pid}").shuffle(qs); tanda[pid] = qs; pool.setdefault(pid, []).extend(qs)
        print(f"{NOMBRE[pid]}: {len(qs)} preguntas nuevas en {len({q['t'] for q in qs})} temas. La correcta es la más larga en {k:.0%}.")
    if not tanda: return
    for pid, h in antes.items(): assert huella(pool[pid][:largo[pid]]) == h, f"se movieron preguntas de {pid}"
    T["tandas"].append({"n": n, "fecha": datetime.date.today().isoformat(), "preguntas": tanda})
    guardar(TANDAS, json.dumps(T, ensure_ascii=False, indent=0, separators=(",", ":")) + "\n"); guardar(BANCO, js_banco(cabeza, pool))
    print(f"Listo: la tanda {n} quedó al final del banco. Las preguntas antiguas siguen en el mismo lugar.\nTodavía no está en internet: falta construir el sitio y publicarlo.")

def revisar_todo():
    _, pool = leer_banco(); T = leer_tandas(); malas = 0; tot = Counter(); lar = Counter(); cola = {}
    for t in T["tandas"]:
        for pid, qs in t["preguntas"].items():
            cola.setdefault(pid, []).extend(qs)
            for q in qs:
                tot[pid] += 1; lar[pid] += larga(q); mal = revisar(q, pid)
                if mal: malas += 1; print(f"  {pid}: {plano(q['p'])[:90]}… → {'; '.join(mal)}")
    for pid, (n, h) in T.get("base", {}).items():
        if huella(pool[pid][:n]) != h: malas += 1; print(f"  ALTO: cambió el orden del banco antiguo de {pid}")
    for pid, qs in cola.items():
        if pool.get(pid, [])[-len(qs):] != qs: malas += 1; print(f"  ALTO: el banco de {pid} no coincide con las tandas")
    for pid, qs in pool.items():
        rep = [p for p, c in Counter(q["p"] for q in qs).items() if c > 1]
        if rep: malas += 1; print(f"  {pid}: {len(rep)} enunciados repetidos")
    print(f"Revisadas {sum(tot.values())} preguntas del generador en {len(T['tandas'])} tanda(s): " + ("todo en orden." if not malas else f"{malas} problemas."))
    return not malas

# ------------------------------------------------------------------ para quien escribe o revisa preguntas
def ver(q, i, pid):
    p = re.sub(r'<figure>.*?aria-label="([^"]*)".*?</figure>', lambda m: f" [FIGURA: {m[1]}] ", q["p"]); s = lambda h: plano(re.sub(r"<sup>(.*?)</sup>", r"^(\1)", h))
    if pid == "cl": tx, _, p = p.partition("</details>"); p = f"[texto: {plano(re.search(r'<h4>(.*?)</h4>', tx)[1])}] " + p
    print(f"[{i}] {q['t']} · nivel {q['lvl']} · {q['st']}\n  {s(p)}\n  ✔ {s(q['o'][0])}\n  ✘ " + "\n  ✘ ".join(map(s, q["o"][1:])) + f"\n  Explicación: {s(q['ex'])}")
def probar(archivo, mostrar):
    """Revisa un solo archivo nv_*.py sin tocar el banco."""
    global SOLO; SOLO = os.path.basename(archivo).removesuffix(".py"); regs = plantillas(); _, pool = leer_banco(); sitio = en_el_sitio(); bien = True
    for pid in dict.fromkeys(x[0] for x in regs):
        propias = [q for t in leer_tandas()["tandas"] for q in t["preguntas"].get(pid, [])]; ya = {q["p"] for q in pool.get(pid, [])} - {q["p"] for q in propias}
        qs, fuera = fabricar(pid, (), 6, "prueba"); rep = [q for q in qs if q["p"] in ya or json.dumps(q["p"], ensure_ascii=False)[1:-1] in sitio]
        corta = sum(len(plano(q["o"][0])) < min(len(plano(o)) for o in q["o"][1:]) for q in qs)
        print(f"{NOMBRE[pid]}: {len(qs)} preguntas, {len({MOLDE(q) for q in qs})} distintas de verdad (sin contar cambios de números). Repetidas con el sitio: {len(rep)}.")
        if qs: print(f"  La correcta es la más larga en {sum(map(larga, qs)) / len(qs):.0%} (máximo 33%) y la más corta en {corta / len(qs):.0%}.")
        print("  Por tema: " + ", ".join(f"{t} {n}" for t, n in Counter(q["t"] for q in qs).most_common()))
        for nombre, q, mal in fuera: bien = False; print(f"  PROBLEMA en {nombre}: {'; '.join(mal)} · {plano(q['p'])[-110:]}")
        if mostrar: [ver(q, i, pid) for i, q in enumerate(qs)]
    vacias = [f.__name__ for p, t, l, c, f in regs if not any(True for j in range(getattr(f, "total", 200)) if intento(f, j))]
    if vacias: bien = False; print("  Plantillas que nunca producen una pregunta: " + ", ".join(vacias))
    return bien
def intento(f, j):
    try: return f(random.Random(f"v{j}"), j) if hasattr(f, "total") else f(random.Random(f"v{j}"))
    except ERR_PLANTILLA: return None
def listar(pid, desde=0, hasta=10**6):
    """Muestra las preguntas ya agregadas, una por cada molde, para leerlas y criticarlas."""
    vistos = set(); L = []
    for t in leer_tandas()["tandas"]:
        for q in t["preguntas"].get(pid, []):
            k = MOLDE(q) + MOLDE({"p": q["o"][0]})   # con la respuesta: «Constitución de 1828» y «de 1833» son preguntas distintas
            if k not in vistos: vistos.add(k); L.append(q)
    L.sort(key=lambda q: q["t"]); print(f"{NOMBRE[pid]}: {len(L)} preguntas distintas. Se muestran de la {desde} a la {min(hasta, len(L)) - 1}.")
    if pid == "cl":
        for tx in dict.fromkeys(q["p"].split("</details>")[0] for q in L): print("TEXTO: " + plano(tx + "</details>"))
    for i, q in enumerate(L[desde:hasta], desde): ver(q, i, pid)

# ------------------------------------------------------------------ ensayo completo para mirar
MOLDE = lambda q: re.sub(r"[\d.,$%−]+", "#", plano(q["p"])).lower()
def elegir(pid, plan, r):
    """Reparte según el temario, sin repetir el mismo molde de pregunta mientras se pueda."""
    qs, _ = fabricar(pid, (), 3, f"ensayo{r.random()}"); por = {}
    for q in qs: por.setdefault(q["t"], []).append(q)
    out, moldes, sts = [], set(), Counter()
    for tema, n in plan.items():
        L = por.get(tema, []); r.shuffle(L); L.sort(key=lambda q: 0)
        while n and L:
            L.sort(key=lambda q: (MOLDE(q) in moldes, sts[tema, q["st"]])); q = L.pop(0)
            moldes.add(MOLDE(q)); sts[tema, q["st"]] += 1; out.append(dict(q, pid=pid)); n -= 1
    return out
def armar_ensayo(prueba, r):
    if prueba in ("bio", "fis", "qui"):
        out = []
        for pid in ("bio", "fis", "qui"):  # 54 comunes + 26 de la mención
            plan = dict(TEMAS[pid])
            if pid == prueba:
                orden = sorted(plan, key=lambda t: plan[t])
                for i in range(26): plan[orden[i % len(orden)]] += 1
            out += elegir(pid, plan, r)
        return out
    if prueba == "cl":  # 65 preguntas, con las de cada texto juntas
        qs, _ = fabricar("cl", (), 9, "ensayo"); grupos = {}
        for q in qs: grupos.setdefault(q["p"].split("</details>")[0], []).append(dict(q, pid="cl"))
        G = list(grupos.values()); r.shuffle(G); return [q for g in G for q in g][:65]
    return elegir(prueba, TEMAS[prueba], r)
CSS = """:root{--accent:#2457c5;--card:#fff;--rule:#d9dee8;--ink:#1b2333;--soft:#5b657a}body{font:16px/1.55 system-ui,sans-serif;color:var(--ink);max-width:46rem;margin:0 auto;padding:1.5rem 1rem 4rem}h1{font-size:1.5rem;margin:0}
.nota{color:var(--soft)}.q{border-top:1px solid var(--rule);padding:1.2rem 0}.tema{color:var(--soft);font-size:.85rem}ol{list-style:upper-alpha;padding-left:1.6rem}li{padding:.15rem 0}table{border-collapse:collapse;margin:.7rem 0}td,th{border:1px solid var(--rule);padding:.3rem .6rem;text-align:left}
figure{margin:.7rem 0}svg{max-width:100%;height:auto}.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;font-size:.9em}.fr span:first-child{border-bottom:1px solid}.rad{border-top:1px solid;padding:0 .15em}
.texto{background:#f5f7fb;padding:.6rem 1rem;border-radius:8px;margin-bottom:.8rem}.resp{margin-top:.6rem}.resp summary{cursor:pointer;color:var(--accent)}@media print{.resp{display:none}.q{break-inside:avoid}}"""
def ensayo(prueba, semilla=None):
    r = random.Random(semilla) if semilla is not None else random.Random(); qs = armar_ensayo(prueba, r); os.makedirs(SALIDA, exist_ok=True)
    nombre = "Ciencias, mención " + NOMBRE[prueba] if prueba in ("bio", "fis", "qui") else NOMBRE[prueba]; mins = MINUTOS.get(prueba, MINUTOS["cien"]); b = []; texto = None
    for i, q in enumerate(qs, 1):
        idx = [0, 1, 2, 3]; r.shuffle(idx); p = q["p"]
        if prueba == "cl":
            tx, p = p.split("</details>"); 
            if tx != texto: b.append(tx + "</details>"); texto = tx
        b.append(f'<section class="q"><p class="tema">Pregunta {i} · {html.escape(q["st"])}</p><div>{p}</div><ol>' + "".join(f"<li>{q['o'][k]}</li>" for k in idx) + f'</ol><details class="resp"><summary>Ver respuesta</summary><p><b>{"ABCD"[idx.index(0)]}.</b> {q["ex"]}</p></details></section>')
    ruta = os.path.join(SALIDA, f"ensayo-{prueba}-{datetime.datetime.now():%Y%m%d-%H%M%S}.html")
    guardar(ruta, f'<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ensayo {nombre}</title><style>{CSS}</style><h1>Ensayo de {nombre}</h1><p class="nota">{len(qs)} preguntas · {mins} minutos · Vista previa para revisar. Al imprimir no salen las respuestas.</p>{"".join(b)}</html>')
    print(f"Ensayo de {nombre}: {len(qs)} preguntas.\nÁbrelo aquí: {ruta}")
    return ruta

# ------------------------------------------------------------------ menú
def pedir_prueba(todas):
    ids = list(NOMBRE); print("\n".join(f"  {i}. {NOMBRE[p]}" for i, p in enumerate(ids, 1)) + ("\n  8. Todas" if todas else ""))
    x = input("¿Qué prueba? Escribe el número: ").strip()
    if todas and x == "8": return ids
    return [ids[int(x) - 1]] if x.isdigit() and 1 <= int(x) <= 7 else None
def menu():
    while True:
        x = input("\nGENERADOR DE ENSAYOS\n  1. Armar un ensayo nuevo para mirarlo\n  2. Agregar preguntas nuevas al banco\n  3. Revisar lo agregado\n  4. Salir\nEscribe un número: ").strip()
        if x == "4": return
        if x == "3": revisar_todo(); continue
        if x not in ("1", "2"): print("Escribe 1, 2, 3 o 4."); continue
        pids = pedir_prueba(x == "2")
        if not pids: print("Esa opción no existe."); continue
        if x == "2": agregar(pids)
        else:
            import webbrowser
            webbrowser.open("file:///" + ensayo(pids[0]).replace("\\", "/"))
def main(a):
    for s in (sys.stdout, sys.stdin): s.reconfigure(encoding="utf-8")
    if not a: return menu()
    if a[0] == "revisar" and len(a) == 1: return sys.exit(0 if revisar_todo() else 1)
    if a[0] == "probar" and len(a) in (2, 3): return sys.exit(0 if probar(a[1], len(a) == 3) else 1)
    if a[0] == "listar" and len(a) in (2, 4) and a[1] in NOMBRE: return listar(a[1], *map(int, a[2:]))
    if a[0] == "ensayo" and len(a) in (2, 3) and a[1] in NOMBRE: return ensayo(a[1], a[2] if len(a) == 3 else None)
    if a[0] == "agregar" and len(a) in (2, 3) and (a[1] == "todas" or a[1] in NOMBRE) and (len(a) == 2 or a[2].isdigit() and int(a[2]) > 0):
        return agregar(list(NOMBRE) if a[1] == "todas" else [a[1]], *map(int, a[2:]))
    print(__doc__); sys.exit(2)
if __name__ == "__main__": main(sys.argv[1:])
