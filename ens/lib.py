"""Utilidades para generar preguntas de ensayo con formato chileno y respuestas calculadas."""
from fractions import Fraction as Fr
import math, random

MINUS = "−"

def fnum(x, dec=2):
    """Número con formato chileno: miles con punto, decimales con coma, menos tipográfico."""
    if isinstance(x, Fr):
        if x.denominator == 1:
            x = int(x)
        else:
            x = float(x)
    neg = x < 0
    x = abs(x)
    if isinstance(x, int) or float(x).is_integer():
        s = f"{int(round(x)):,}".replace(",", ".")
    else:
        s = f"{x:.{dec}f}".rstrip("0").rstrip(".")
        ent, _, d = s.partition(".")
        s = f"{int(ent):,}".replace(",", ".") + ("," + d if d else "")
    return (MINUS if neg and s != "0" else "") + s

def money(x):
    return "$" + fnum(x)

def frac(q, paren_neg=False):
    """Fracción en HTML (usa las clases del cuaderno)."""
    q = Fr(q)
    if q.denominator == 1:
        return fnum(int(q))
    sign = MINUS if q < 0 else ""
    a = abs(q)
    return f'{sign}<span class="fr"><span>{a.numerator}</span><span>{a.denominator}</span></span>'

def root(x):
    return f'√<span class="rad">{x}</span>'

def sup(b, e):
    return f"{b}<sup>{e}</sup>"

def table(head, rows):
    h = "".join(f"<th>{c}</th>" for c in head)
    body = "".join("<tr>" + "".join(f"<td>{c}</td>" if j else f"<th>{c}</th>" for j, c in enumerate(r)) + "</tr>" for r in rows)
    return f'<table class="qtable"><tr>{h}</tr>{body}</table>'

def table_h(rows):
    """Tabla horizontal: cada fila empieza con su encabezado."""
    body = "".join("<tr>" + "".join((f"<th>{c}</th>" if j == 0 else f"<td>{c}</td>") for j, c in enumerate(r)) + "</tr>" for r in rows)
    return f'<table class="qtable">{body}</table>'

COMBOS = ["Solo I", "Solo II", "Solo III", "Solo I y II", "Solo I y III", "Solo II y III", "I, II y III"]
def combo_label(s):
    s = tuple(sorted(s))
    m = {("I",): 0, ("II",): 1, ("III",): 2, ("I", "II"): 3, ("I", "III"): 4, ("II", "III"): 5, ("I", "II", "III"): 6}
    return COMBOS[m[s]]

def combo_q(rng, stmts):
    """stmts: lista de 3 (texto, verdadero). Devuelve (html de afirmaciones, opciones con la correcta primero)."""
    true = [r for r, (_, v) in zip(["I", "II", "III"], stmts) if v]
    if not true:
        raise ValueError("al menos una afirmación debe ser verdadera")
    correct = combo_label(true)
    others = [c for c in COMBOS if c != correct]
    rng.shuffle(others)
    html = "<ol class=\"roman\">" + "".join(f"<li><b>{r})</b> {t}</li>" for r, (t, _) in zip(["I", "II", "III"], stmts)) + "</ol>"
    return html, [correct] + others[:3]

def opts(correct, cands, fallback=None, rng=None):
    """Opciones únicas: la correcta primero y 3 distractores distintos."""
    out = [correct]
    for c in cands:
        if c not in out:
            out.append(c)
        if len(out) == 4:
            return out
    k = 1
    while len(out) < 4:
        if fallback is None:
            raise ValueError(f"faltan distractores para {correct}: {cands}")
        c = fallback(k)
        k += 1
        if c not in out:
            out.append(c)
        if k > 50:
            raise ValueError("no se pudieron generar distractores")
    return out

def Q(tema, st, p, o, ex):
    assert len(o) == 4 and len(set(o)) == 4, (tema, st, o)
    return {"t": tema, "st": st, "p": p, "o": o, "ex": ex}

# ---------- figuras SVG ----------
def svg(w, h, body, label):
    return (f'<figure><svg viewBox="0 0 {w} {h}" width="{w}" role="img" aria-label="{label}">'
            f'<g fill="none" stroke="currentColor" stroke-width="1.6" font-family="inherit">{body}</g></svg></figure>')

def bar_chart(labels, values, ymax, step, title_y="", label="Gráfico de barras", color="var(--accent)", w=300, h=190, y0=0):
    left, bottom, top, right = 46, h - 30, 16, w - 10
    n = len(values)
    bw = (right - left) / n
    sc = (bottom - top) / (ymax - y0)
    parts = []
    y = y0
    while y <= ymax + 1e-9:
        yy = bottom - (y - y0) * sc
        parts.append(f'<line x1="{left}" y1="{yy:.1f}" x2="{right}" y2="{yy:.1f}" stroke="var(--rule)" stroke-width="1"/>')
        parts.append(f'<text x="{left-6}" y="{yy+4:.1f}" text-anchor="end" font-size="11" fill="currentColor" stroke="none">{fnum(y)}</text>')
        y += step
    for i, (lb, v) in enumerate(zip(labels, values)):
        x = left + i * bw + bw * 0.18
        bh = (v - y0) * sc
        parts.append(f'<rect x="{x:.1f}" y="{bottom-bh:.1f}" width="{bw*0.64:.1f}" height="{bh:.1f}" fill="{color}" stroke="none"/>')
        parts.append(f'<text x="{x+bw*0.32:.1f}" y="{bottom+16}" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">{lb}</text>')
    parts.append(f'<line x1="{left}" y1="{top-4}" x2="{left}" y2="{bottom}"/><line x1="{left}" y1="{bottom}" x2="{right}" y2="{bottom}"/>')
    if title_y:
        parts.append(f'<text x="4" y="10" font-size="11" fill="currentColor" stroke="none">{title_y}</text>')
    return svg(w, h, "".join(parts), label)

def line_chart(labels, values, ymax, step, label, w=300, h=190, y0=0):
    left, bottom, top, right = 46, h - 30, 16, w - 14
    n = len(values)
    dx = (right - left) / (n - 1)
    sc = (bottom - top) / (ymax - y0)
    parts = []
    y = y0
    while y <= ymax + 1e-9:
        yy = bottom - (y - y0) * sc
        parts.append(f'<line x1="{left}" y1="{yy:.1f}" x2="{right}" y2="{yy:.1f}" stroke="var(--rule)" stroke-width="1"/>')
        parts.append(f'<text x="{left-6}" y="{yy+4:.1f}" text-anchor="end" font-size="11" fill="currentColor" stroke="none">{fnum(y)}</text>')
        y += step
    pts = [(left + i * dx, bottom - (v - y0) * sc) for i, v in enumerate(values)]
    parts.append('<polyline points="' + " ".join(f"{x:.1f},{y:.1f}" for x, y in pts) + '" stroke="var(--accent)" stroke-width="2.4"/>')
    for (x, y), lb in zip(pts, labels):
        parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.5" fill="var(--accent)" stroke="none"/>')
        parts.append(f'<text x="{x:.1f}" y="{bottom+16}" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">{lb}</text>')
    parts.append(f'<line x1="{left}" y1="{top-4}" x2="{left}" y2="{bottom}"/><line x1="{left}" y1="{bottom}" x2="{right}" y2="{bottom}"/>')
    return svg(w, h, "".join(parts), label)

def box_plot(mn, q1, me, q3, mx, lo, hi, step, label, w=340):
    left, right, y = 20, w - 20, 34
    sc = (right - left) / (hi - lo)
    X = lambda v: left + (v - lo) * sc
    p = [f'<line x1="{X(mn):.1f}" y1="{y}" x2="{X(q1):.1f}" y2="{y}"/>',
         f'<line x1="{X(q3):.1f}" y1="{y}" x2="{X(mx):.1f}" y2="{y}"/>',
         f'<rect x="{X(q1):.1f}" y="{y-14}" width="{X(q3)-X(q1):.1f}" height="28" fill="var(--accent-soft)"/>',
         f'<line x1="{X(me):.1f}" y1="{y-14}" x2="{X(me):.1f}" y2="{y+14}" stroke-width="2.4"/>',
         f'<line x1="{X(mn):.1f}" y1="{y-8}" x2="{X(mn):.1f}" y2="{y+8}"/>',
         f'<line x1="{X(mx):.1f}" y1="{y-8}" x2="{X(mx):.1f}" y2="{y+8}"/>',
         f'<line x1="{left}" y1="70" x2="{right}" y2="70"/>']
    v = lo
    while v <= hi + 1e-9:
        p.append(f'<line x1="{X(v):.1f}" y1="66" x2="{X(v):.1f}" y2="74"/><text x="{X(v):.1f}" y="88" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">{fnum(v)}</text>')
        v += step
    return svg(w, 96, "".join(p), label)

def plane(points, lo=-6, hi=6, label="Plano cartesiano", size=240, segs=()):
    """points: lista de (x, y, nombre)."""
    m = 14
    sc = (size - 2 * m) / (hi - lo)
    X = lambda v: m + (v - lo) * sc
    Y = lambda v: size - m - (v - lo) * sc
    p = []
    for v in range(lo, hi + 1):
        p.append(f'<line x1="{X(v):.1f}" y1="{m}" x2="{X(v):.1f}" y2="{size-m}" stroke="var(--rule)" stroke-width="0.8"/>')
        p.append(f'<line x1="{m}" y1="{Y(v):.1f}" x2="{size-m}" y2="{Y(v):.1f}" stroke="var(--rule)" stroke-width="0.8"/>')
    p.append(f'<line x1="{X(0):.1f}" y1="{m-4}" x2="{X(0):.1f}" y2="{size-m+4}"/><line x1="{m-4}" y1="{Y(0):.1f}" x2="{size-m+4}" y2="{Y(0):.1f}"/>')
    p.append(f'<text x="{size-m+2}" y="{Y(0)-5:.1f}" font-size="11" fill="currentColor" stroke="none">x</text><text x="{X(0)+5:.1f}" y="{m+2}" font-size="11" fill="currentColor" stroke="none">y</text>')
    for v in range(lo, hi + 1, 2):
        if v:
            p.append(f'<text x="{X(v):.1f}" y="{Y(0)+13:.1f}" text-anchor="middle" font-size="9" fill="currentColor" stroke="none">{fnum(v)}</text>')
            p.append(f'<text x="{X(0)-4:.1f}" y="{Y(v)+3:.1f}" text-anchor="end" font-size="9" fill="currentColor" stroke="none">{fnum(v)}</text>')
    for (a, b) in segs:
        p.append(f'<line x1="{X(a[0]):.1f}" y1="{Y(a[1]):.1f}" x2="{X(b[0]):.1f}" y2="{Y(b[1]):.1f}" stroke="var(--accent)" stroke-width="2"/>')
    for x, y, nm in points:
        p.append(f'<circle cx="{X(x):.1f}" cy="{Y(y):.1f}" r="4" fill="var(--accent)" stroke="none"/><text x="{X(x)+6:.1f}" y="{Y(y)-6:.1f}" font-size="12" font-weight="700" fill="currentColor" stroke="none">{nm}</text>')
    return svg(size, size, "".join(p), label)
