"""Base del generador de preguntas nuevas (ver generador.py).

Dos formas de escribir preguntas:
  @T("m1", "pitagoras")      plantilla con números: una función que recibe un azar `r` y devuelve nq(...) o tq(...)
  familia("bio", "celula", …) conceptos con situaciones: arma sola "situación → concepto" y "concepto → situación"
  lista("his", "medios", …)   preguntas escritas a mano, una por una
La respuesta correcta va siempre primero: la página baraja las alternativas."""
from fractions import Fraction as Fr
from lib import fnum, money, frac, root, sup, table, table_h, svg, line_chart, bar_chart, box_plot, plane, MINUS

REG = []  # (prueba, tema, nivel, cupo por tanda, función)

def T(pid, tema, lvl=3, cupo=24):
    """Registra una plantilla. `cupo` es cuántas variantes entran, como máximo, en cada tanda."""
    def deco(f):
        REG.append((pid, tema, lvl, cupo, f))
        return f
    return deco

def entero(x):
    """Exige que el resultado sea entero: si no, se prueba con otros números."""
    x = Fr(x)
    if x.denominator != 1:
        raise ValueError("no entero")
    return int(x)

def exige(cond):
    if not cond:
        raise ValueError("combinación descartada")

def con(u):
    """Formato con unidad: con("km")(12) → "12 km"."""
    return lambda x: f"{fnum(x)} {u}"

def pct(x):
    return f"{fnum(x)}%"

def nq(st, p, val, malas, ex, fmt=fnum, chk=None, neg=False):
    """Pregunta de respuesta numérica. `malas`: resultados de errores típicos, del más común al menos común. `chk`: la misma respuesta,
    calculada por otro camino. `neg=True`: acepta alternativas negativas aunque la respuesta sea positiva."""
    val = Fr(val) if not isinstance(val, float) else val
    if chk is not None:
        assert Fr(chk) == val, (st, val, chk)
    malas = list(malas); exige(all(v != val for v in malas[:4]))   # si un error típico da la respuesta correcta, la pregunta no sirve
    out, vals = [fmt(val)], [val]
    def mete(v):
        v = Fr(v) if not isinstance(v, float) else v
        if len(out) < 4 and v not in vals and fmt(v) not in out and (v > 0 or val <= 0 or neg) and v != 0:
            out.append(fmt(v)); vals.append(v)
    for v in malas:
        mete(v)
    es_entero = Fr(val).denominator == 1
    for k in (Fr(3, 2), Fr(1, 2), 2, Fr(5, 4), Fr(3, 4), 3, Fr(6, 5), Fr(4, 5)):
        v = Fr(val) * k
        if not es_entero or v.denominator == 1:
            mete(v)
    exige(len(out) == 4)
    return {"st": st, "p": p, "o": out, "ex": ex}

def tq(st, p, ok, malas, ex):
    """Pregunta con alternativas de texto (expresiones, frases)."""
    o = [ok]
    for m in malas:
        if m not in o:
            o.append(m)
    exige(len(o) >= 4)
    return {"st": st, "p": p, "o": o[:4], "ex": ex}

def lista(pid, tema, items, st, lvl=3):
    """items: (enunciado, correcta, mala, mala, mala, explicación)."""
    def f(r, i):
        p, ok, a, b, c, ex = items[i]
        return tq(st, p, ok, [a, b, c], ex)
    f.__name__ = f"lista_{pid}_{tema}_{st}"
    f.total = len(items)
    REG.append((pid, tema, lvl, len(items), f))

def familia(pid, tema, st, directa, inversa, conceptos, lvl=2, juntos=()):
    """conceptos: {nombre: (definición, [situaciones], [por qué de cada situación, opcional])}. `directa` lleva {s}; `inversa` lleva {c}.
    Cada situación debe corresponder a UN solo concepto de la familia. `juntos`: parejas que se confunden,
    [("el A", "el B")]; si una es la correcta, la otra va siempre entre las alternativas."""
    par = {}
    for a, b in juntos:
        assert a in conceptos and b in conceptos, (pid, tema, a, b)
        par.setdefault(a, []).append(b); par.setdefault(b, []).append(a)
    nombres = list(conceptos)
    assert len(nombres) >= 4 and all(len(v) == 2 or len(v[2]) == len(v[1]) for v in conceptos.values()), (pid, tema, st)
    casos = [("d", c, i) for c in nombres for i in range(len(conceptos[c][1]))]
    if inversa:
        casos += [("i", c, 0) for c in nombres]
    def f(r, n):
        modo, c, i = casos[n]
        d, sit, *pq = conceptos[c]; pq = pq[0][i] + " " if pq else ""
        otros = par.get(c, [])[:3]
        otros = otros + r.sample([x for x in nombres if x != c and x not in otros], 3 - len(otros)); r.shuffle(otros)
        if modo == "d":
            ex = f"Corresponde {_a(c)}: {d}. {pq}" + " ".join(f"{_may(x)}: {conceptos[x][0]}." for x in otros)
            return tq(st, directa.format(s=sit[i]), _may(c), [_may(x) for x in otros], ex)
        ok = sit[i]
        malas = [(x, r.choice(conceptos[x][1])) for x in otros]
        ex = f"<b>{_may(c)}</b>: {d}. {pq}Las otras situaciones son ejemplos de otra cosa: " + "; ".join(f"«{_corta(s)}» corresponde {_a(x, False)}" for x, s in malas) + "."
        return tq(st, inversa.format(c=_min(c)).replace(" a el ", " al ").replace(" de el ", " del "), ok, [m for _, m in malas], ex)
    f.__name__ = f"familia_{pid}_{tema}_{st}"
    f.total = len(casos)
    REG.append((pid, tema, lvl, len(casos), f))

def _a(c, negrita=True):
    """"el peso" → "al <b>peso</b>"; "la tensión" → "a <b>la tensión</b>"."""
    b, z = ("<b>", "</b>") if negrita else ("", "")
    return f"al {b}{c[3:]}{z}" if c.startswith("el ") else f"a {b}{_min(c)}{z}"
def _corta(s, n=6):
    """Las primeras palabras de una situación, para nombrarla en la explicación."""
    w = s.split(); corte = w[:n]
    while len(corte) > 3 and (len(corte[-1].strip(",;:")) <= 3 or corte[-1] in ("para", "como", "entre", "desde", "sobre", "cada", "según")):
        corte.pop()
    return " ".join(corte).rstrip(",;:.") + ("…" if len(w) > len(corte) else "")
PROPIOS = set()  # palabras que no pierden la mayúscula ("LH", "Doppler"…)
def _may(s): return s[0].upper() + s[1:]
def _min(s):
    w = s.split()[0]
    return s if w in PROPIOS or (len(w) > 1 and w[1:2].isupper()) else s[0].lower() + s[1:]

# ---------- textos de Competencia Lectora ----------
def P(*parrafos):
    """Párrafos numerados, como en la prueba."""
    return "".join(f"<p><b>{i}</b> {t}</p>" for i, t in enumerate(parrafos, 1))

NIVEL_CL = {"localizar": 1, "estrategia": 1, "relaciones": 2, "ideaprincipal": 2, "proposito": 2}   # el resto es nivel 3
def texto_cl(titulo, cuerpo, items):
    """Un texto con sus preguntas: items = [(tema, pregunta, CORRECTA, mala, mala, mala, explicación)]."""
    pre = f'<details class="texto" open><summary>Texto de lectura</summary><div class="tx"><h4>{titulo}</h4>{cuerpo}</div></details>'
    por_tema = {}
    for it in items:
        por_tema.setdefault(it[0], []).append(it)
    for tema, L in por_tema.items():
        def f(r, i, L=L, tema=tema):
            _, p, ok, a, b, c, ex = L[i]
            return tq("Competencia Lectora", pre + p, ok, [a, b, c], ex)
        f.__name__ = f"texto_{titulo}_{tema}"; f.total = len(L)
        REG.append(("cl", tema, NIVEL_CL.get(tema, 3), len(L), f))

# ---------- figuras ----------
def txt(x, y, s, size=11, anchor="middle", extra=""):
    return f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-size="{size}" fill="currentColor" stroke="none"{extra}>{s}</text>'

def torta(partes, label="Gráfico circular"):
    """partes: [(nombre, porcentaje)]. Cada sector lleva su número y a la derecha va la lista."""
    import math
    cx, cy, R = 80, 80, 66
    a = -math.pi / 2
    tonos = [0.75, 0.5, 0.3, 0.14, 0.05]
    b = []
    for i, (n, v) in enumerate(partes):
        a2 = a + 2 * math.pi * v / 100
        x1, y1, x2, y2 = cx + R * math.cos(a), cy + R * math.sin(a), cx + R * math.cos(a2), cy + R * math.sin(a2)
        b.append(f'<path d="M{cx} {cy}L{x1:.1f} {y1:.1f}A{R} {R} 0 {1 if v > 50 else 0} 1 {x2:.1f} {y2:.1f}Z" fill="var(--accent)" fill-opacity="{tonos[i]}"/>')
        m = (a + a2) / 2
        b.append(txt(cx + R * .66 * math.cos(m), cy + R * .66 * math.sin(m) + 4, f"{fnum(v)}%"))
        y = 34 + i * 24
        b.append(f'<rect x="168" y="{y-10}" width="12" height="12" fill="var(--accent)" fill-opacity="{tonos[i]}"/>' + txt(186, y, n, 12, "start"))
        a = a2
    return svg(310, 160, "".join(b), label)

def recta_xy(pts, xmax, ymax, dx, dy, ex="x", ey="y", label="Gráfico", w=300, h=200, otras=(), marcas=()):
    """Primer cuadrante con una o más líneas quebradas. pts y otras: listas de (x, y)."""
    L, B, Tp, Rr = 48, h - 34, 18, w - 16
    X = lambda v: L + (Rr - L) * float(v) / float(xmax)
    Y = lambda v: B - (B - Tp) * float(v) / float(ymax)
    b = []
    v = 0
    while v <= ymax:
        b.append(f'<line x1="{L}" y1="{Y(v):.1f}" x2="{Rr}" y2="{Y(v):.1f}" stroke="var(--rule)" stroke-width="1"/>' + txt(L - 6, Y(v) + 4, fnum(v), 11, "end")); v += dy
    v = dx
    while v <= xmax:
        b.append(f'<line x1="{X(v):.1f}" y1="{Tp}" x2="{X(v):.1f}" y2="{B}" stroke="var(--rule)" stroke-width="1"/>' + txt(X(v), B + 15, fnum(v))); v += dx
    b.append(f'<line x1="{L}" y1="{Tp-3}" x2="{L}" y2="{B}"/><line x1="{L}" y1="{B}" x2="{Rr+4}" y2="{B}"/>')
    b.append(txt(4, 10, ey, 11, "start") + txt(Rr + 4, h - 4, ex, 11, "end"))
    for i, P in enumerate([pts, *otras]):
        dash = ' stroke-dasharray="6 4"' if i else ""
        b.append(f'<polyline points="{" ".join(f"{X(x):.1f},{Y(y):.1f}" for x, y in P)}" stroke="var(--accent)" stroke-width="2.4"{dash}/>')
    for x, y, n in marcas:
        b.append(f'<circle cx="{X(x):.1f}" cy="{Y(y):.1f}" r="3.6" fill="var(--accent)" stroke="none"/>' + txt(X(x) + 7, Y(y) + 17, n, 12, "start"))
    return svg(w, h, "".join(b), label)
