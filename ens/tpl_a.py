"""Plantillas del eje Álgebra y funciones."""
from lib import *

def term(c, var="x", first=False):
    """Término con signo: c·var (var puede ser '' para constante)."""
    if c == 0: return ""
    sign = ("" if c > 0 else MINUS) if first else (" + " if c > 0 else f" {MINUS} ")
    a = abs(c)
    coef = "" if (a == 1 and var) else fnum(a)
    return f"{sign}{coef}{var}"

def poly(cs, var="x"):
    """cs = [a, b, c] para ax² + bx + c."""
    s = ""
    for c, v in zip(cs, [f"{var}<sup>2</sup>", var, ""]):
        t = term(c, v, first=(s == ""))
        s += t
    return s or "0"

# ===================== EXPRESIONES =====================
def exp_lenguaje(r):
    k = r.choice([2, 3]); m = r.randint(2, 9)
    word = {2: "doble", 3: "triple"}[k]
    variants = [
        (f"El {word} de un número <i>x</i>, disminuido en {m}", f"{k}x − {m}", [f"{k}(x − {m})", f"x − {k*m}", f"{m} − {k}x"]),
        (f"El cuadrado de la suma entre un número <i>x</i> y {m}", f"(x + {m})<sup>2</sup>", [f"x<sup>2</sup> + {m}<sup>2</sup>", f"x<sup>2</sup> + {m}", f"2(x + {m})"]),
        (f"El {word} del cuadrado de un número <i>x</i>, aumentado en {m}", f"{k}x<sup>2</sup> + {m}", [f"({k}x)<sup>2</sup> + {m}", f"{k}(x<sup>2</sup> + {m})", f"{k}x + {m}<sup>2</sup>"]),
        (f"La mitad de un número <i>x</i>, aumentada en el {word} de ese número", f"x/2 + {k}x", [f"(x + {k}x)/2", f"2x + x/{k}", f"x/2 + {k}"]),
    ]
    txt, c, ds = r.choice(variants)
    p = f"¿Cuál expresión representa la frase: «<b>{txt}</b>»?"
    return Q("expresiones", "Lenguaje algebraico", p, opts(c, ds), f"Se traduce en el orden de la frase: <b>{c}</b>. Fíjate en qué operación afecta a qué parte (paréntesis).")

def exp_productos(r):
    a = r.choice([2, 3, 4, 5]); b = r.randint(1, 7); sg = r.choice([1, -1])
    corr = poly([a * a, 2 * a * b * sg, b * b])
    p = f"¿Cuál es el desarrollo de <b>({a}x {'+' if sg>0 else '−'} {b})<sup>2</sup></b>?"
    o = opts(corr, [poly([a * a, 0, b * b]), poly([a * a, a * b * sg, b * b]), poly([a, 2 * a * b * sg, b * b]), poly([a * a, 0, -b * b])])
    ex = f"Cuadrado de binomio: ({a}x)<sup>2</sup> {'+' if sg>0 else '−'} 2 · {a}x · {b} + {b}<sup>2</sup> = <b>{corr}</b>. No olvides el término central."
    return Q("expresiones", "Productos notables", p, o, ex)

def exp_factorizar(r):
    if r.random() < 0.5:
        p1, p2 = r.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 2)
        s, pr = p1 + p2, p1 * p2
        expr = poly([1, -s, pr])
        f = lambda u, v: f"(x {'−' if u>0 else '+'} {abs(u)})(x {'−' if v>0 else '+'} {abs(v)})"
        corr = f(p1, p2)
        o = opts(corr, [f(-p1, -p2), f(p1, -p2), f(-p1, p2)])
        ex = f"Busca dos números que multiplicados den {fnum(pr)} y sumados den {fnum(-s)}: {fnum(-p1)} y {fnum(-p2)}. Entonces {expr} = <b>{corr}</b>. Comprueba multiplicando."
    else:
        a = r.choice([1, 2, 3]); b = r.randint(2, 9)
        expr = f"{fnum(a*a) if a>1 else ''}x<sup>2</sup> − {b*b}"
        corr = f"({a if a>1 else ''}x + {b})({a if a>1 else ''}x − {b})"
        o = opts(corr, [f"({a if a>1 else ''}x − {b})<sup>2</sup>", f"({a if a>1 else ''}x + {b})<sup>2</sup>", f"({a*a if a>1 else ''}x − {b})({a if a>1 else ''}x + {b})" if a > 1 else f"(x − {b*b})(x + 1)"])
        ex = f"Diferencia de cuadrados: A<sup>2</sup> − B<sup>2</sup> = (A + B)(A − B), con A = {a if a>1 else ''}x y B = {b}: <b>{corr}</b>."
    p = f"¿Cuál es la factorización de <b>{expr}</b>?"
    return Q("expresiones", "Factorización", p, o, ex)

def exp_valorizar(r):
    x = r.choice([-3, -2, -1, 2, 3]); a = r.randint(2, 4); b = r.randint(1, 6); c = r.randint(1, 9)
    val = a * x * x - b * x + c
    wrong = -a * x * x - b * x + c
    p = f"Si <b>x = {fnum(x)}</b>, ¿cuál es el valor de <b>{a}x<sup>2</sup> − {b if b > 1 else ''}x + {c}</b>?"
    o = opts(fnum(val), [fnum(wrong), fnum(a * x * x + b * x + c), fnum((a * x) ** 2 - b * x + c)], lambda k: fnum(val + k))
    ex = f"{a}·({fnum(x)})<sup>2</sup> − {b}·({fnum(x)}) + {c} = {a}·{x*x} {'+' if -b*x>=0 else '−'} {abs(b*x)} + {c} = <b>{fnum(val)}</b>. Un negativo al cuadrado es positivo."
    return Q("expresiones", "Valorizar", p, o, ex)

def exp_area(r):
    a = r.randint(2, 5); c = r.choice([v for v in (1, 2, 3, 4) if v != 2 * a])
    # rectángulo (x + a) por (2x − c)
    corr = poly([2, 2 * a - c, -a * c])
    p = f"Un terreno rectangular mide <b>(x + {a})</b> metros de largo y <b>(2x − {c})</b> metros de ancho. ¿Qué expresión representa su área, en m²?"
    o = opts(corr, [poly([2, 0, -a * c]), poly([3, 0, a - c]), poly([2, 2 * a + c, -a * c])], lambda k: poly([2, 2 * a - c + k, -a * c]))
    ex = f"Área = largo · ancho = (x + {a})(2x − {c}) = 2x<sup>2</sup> − {c if c > 1 else ''}x + {2*a}x − {a*c} = <b>{corr}</b>."
    return Q("expresiones", "Expresiones en contexto", p, o, ex)

EXPRESIONES = [exp_lenguaje, exp_productos, exp_factorizar, exp_valorizar, exp_area]

# ===================== PROPORCIONALIDAD =====================
def pro_directa(r):
    pers = r.choice([4, 6, 8]); new = r.choice([10, 12, 14, 18, 20]); harina = r.choice([300, 360, 480, 600])
    res = Fr(harina * new, pers)
    if res.denominator != 1: return pro_directa(r)
    p = f"Una receta de sopaipillas para {pers} personas usa {harina} g de harina. ¿Cuántos gramos de harina se necesitan para {new} personas, manteniendo la proporción?"
    o = opts(f"{fnum(int(res))} g", [f"{fnum(harina + (new - pers) * 10)} g", f"{fnum(int(harina * pers / new))} g", f"{fnum(harina * new // pers + harina // pers)} g"], lambda k: f"{fnum(int(res) + 30 * k)} g")
    ex = f"Directa: {harina} g / {pers} personas = {fnum(harina/pers)} g por persona; · {new} = <b>{fnum(int(res))} g</b>."
    return Q("proporcionalidad", "Proporcionalidad directa", p, o, ex)

def pro_inversa(r):
    w = r.choice([4, 6, 8, 9, 12]); d = r.choice([6, 8, 10, 12, 15]); w2 = r.choice([3, 5, 10, 16, 18, 20, 24])
    if w2 == w or (w * d) % w2: return pro_inversa(r)
    res = w * d // w2
    p = f"{w} pintores, trabajando al mismo ritmo, pintan un colegio en {d} días. ¿Cuántos días tardarían {w2} pintores con el mismo ritmo?"
    o = opts(f"{res} días", [f"{fnum(round(d * w2 / w,1))} días", f"{d + w - w2} días" if d + w - w2 > 0 else f"{d*2} días", f"{w*d} días"], lambda k: f"{res + k} días")
    ex = f"Inversa: más pintores, menos días. El producto se mantiene: {w} · {d} = {w*d} días-pintor; {w*d} : {w2} = <b>{res} días</b>."
    return Q("proporcionalidad", "Proporcionalidad inversa", p, o, ex)

def pro_reparto(r):
    a, b, c = r.choice([(2, 3, 5), (1, 2, 3), (3, 4, 5), (2, 5, 3), (1, 3, 4)]); tot = r.choice([600000, 900000, 1200000, 1500000, 1800000])
    u = tot // (a + b + c)
    if tot % (a + b + c): return pro_reparto(r)
    big = max(a, b, c) * u
    p = f"Tres socios reparten una ganancia de {money(tot)} en la razón {a} : {b} : {c}, según lo que aportó cada uno. ¿Cuánto recibe el socio que más recibe?"
    o = opts(money(big), [money(tot // 3), money(tot * max(a, b, c) // 10), money(big - u)], lambda k: money(big + u * k))
    ex = f"Partes: {a} + {b} + {c} = {a+b+c}. Cada parte vale {money(tot)} : {a+b+c} = {money(u)}. El mayor recibe {max(a,b,c)} · {money(u)} = <b>{money(big)}</b>."
    return Q("proporcionalidad", "Reparto proporcional", p, o, ex)

def pro_tabla(r):
    k = r.choice([12, 24, 36, 60])
    xs = [2, 3, 4, 6]
    inv = [k // x for x in xs]
    dirr = [x * (k // 12) for x in xs]
    afin = [x * 2 + 3 for x in xs]
    nope = [k // xs[0], k // xs[1] + 1, k // xs[2], k // xs[3] - 1]
    def tb(ys, lab): return lab + table_h([["x"] + [str(v) for v in xs], ["y"] + [fnum(v) for v in ys]])
    p = "¿En cuál de las siguientes tablas <b>x</b> e <b>y</b> son inversamente proporcionales?"
    o = [tb(inv, ""), tb(dirr, ""), tb(afin, ""), tb(nope, "")]
    ex = f"En la proporcionalidad inversa el producto x · y es constante: 2 · {k//2} = 3 · {k//3} = 4 · {k//4} = 6 · {k//6} = {k}. Las otras tablas no mantienen el producto."
    return Q("proporcionalidad", "Reconocer proporcionalidad", p, o, ex)

def pro_unidades(r):
    v = r.choice([36, 54, 72, 90, 108])
    ms = v * 1000 / 3600
    p = f"Un bus viaja a {v} km/h. ¿A cuántos metros por segundo equivale esa rapidez?"
    o = opts(f"{fnum(ms)} m/s", [f"{fnum(v*3.6)} m/s", f"{fnum(v*1000/60)} m/s", f"{fnum(v/60)} m/s"], lambda k: f"{fnum(ms+k)} m/s")
    ex = f"1 km = 1.000 m y 1 h = 3.600 s: {v} · 1.000 / 3.600 = <b>{fnum(ms)} m/s</b>. Atajo: dividir por 3,6."
    return Q("proporcionalidad", "Unidades y razones", p, o, ex)

PROPORCIONALIDAD = [pro_directa, pro_inversa, pro_reparto, pro_tabla, pro_unidades]

# ===================== ECUACIONES E INECUACIONES =====================
def ecu_fraccion(r):
    while True:
        a = r.choice([2, 3, 4, 5]); b = r.choice([2, 3, 4, 6]); x = r.randint(-6, 9); c = r.randint(1, 5)
        # x/a + c = (x + k)/b  -> elegimos k para que x sea solución
        num = Fr(x, a) + c
        k = num * b - x
        if k.denominator == 1 and k != 0 and a != b: k = int(k); break
    lhs = f'<span class="fr"><span>x</span><span>{a}</span></span>'
    rhs = f'<span class="fr"><span>x {"+" if k>0 else "−"} {abs(k)}</span><span>{b}</span></span>'
    p = f"¿Cuál es la solución de la ecuación <b>{lhs} + {c} = {rhs}</b>?"
    o = opts(f"x = {fnum(x)}", [f"x = {fnum(-x)}" if x else "x = 1", f"x = {fnum(x + c)}", f"x = {fnum(x - 2)}"], lambda kk: f"x = {fnum(x + 3 * kk)}")
    l = a * b // math.gcd(a, b)
    ex = f"Multiplica todo por {l}: {l//a}x + {c*l} = {l//b}(x {'+' if k>0 else '−'} {abs(k)}). Despejando se obtiene <b>x = {fnum(x)}</b>. Comprueba: {frac(Fr(x,a))} + {c} = {frac(Fr(x,a)+c)} y {frac(Fr(x+k,b))} = {frac(Fr(x+k,b))}."
    return Q("ecuaciones", "Ecuación con fracciones", p, o, ex)

def ecu_planteo(r):
    kind = r.choice(["edades", "consecutivos", "entradas"])
    if kind == "edades":
        h = r.randint(8, 16); k = r.choice([3, 4]); pa = k * h; s = pa + h
        p = f"La edad de una madre es {k} veces la de su hijo y entre ambos suman {s} años. ¿Cuántos años tiene el hijo?"
        o = opts(f"{h} años", [f"{pa} años", f"{s // k} años", f"{s // 2} años"], lambda kk: f"{h + kk} años")
        ex = f"Hijo = x, madre = {k}x. x + {k}x = {s} → {k+1}x = {s} → x = <b>{h}</b>."
    elif kind == "consecutivos":
        n = r.randint(10, 40); s = 3 * n + 3
        p = f"La suma de tres números enteros consecutivos es {s}. ¿Cuál es el mayor de ellos?"
        o = opts(f"{n+2}", [f"{n}", f"{n+1}", f"{s//3+2}" if s//3+2 != n+2 else f"{n+3}"], lambda kk: f"{n+3+kk}")
        ex = f"x + (x + 1) + (x + 2) = {s} → 3x + 3 = {s} → x = {n}. El mayor es <b>{n+2}</b>."
    else:
        pa, pn = r.choice([(5000, 3000), (6000, 3500), (4500, 2500)]); a = r.randint(20, 60); n = r.randint(20, 60)
        tot = a * pa + n * pn; t = a + n
        p = f"A una obra de teatro escolar asistieron {t} personas entre adultos y niños. La entrada de adulto cuesta {money(pa)} y la de niño {money(pn)}. Si se recaudaron {money(tot)}, ¿cuántos adultos asistieron?"
        o = opts(f"{a}", [f"{n}", f"{t//2}", f"{a+5}"], lambda kk: f"{a + 2 * kk}")
        ex = f"Adultos = x, niños = {t} − x. {fnum(pa)}x + {fnum(pn)}({t} − x) = {fnum(tot)} → {fnum(pa-pn)}x = {fnum(tot - pn*t)} → x = <b>{a}</b>."
        return Q("ecuaciones", "Planteamiento", p, o, ex)
    return Q("ecuaciones", "Planteamiento", p, o, ex)

def ecu_inecuacion(r):
    a = r.choice([2, 3, 4, 5]); x0 = r.randint(-5, 5); b = r.randint(1, 12)
    c = b - a * x0  # b − a x ≤ c  ->  x ≥ x0
    p = f"¿Cuál es el conjunto solución de la inecuación <b>{b} − {a}x ≤ {fnum(c)}</b>?"
    o = opts(f"[{fnum(x0)}, +∞[", [f"]−∞, {fnum(x0)}]", f"]{fnum(x0)}, +∞[", f"[{fnum(-x0)}, +∞[" if x0 else "]−∞, 0["])
    ex = f"−{a}x ≤ {fnum(c)} − {b} = {fnum(c-b)}. Al dividir por −{a} <b>se invierte el signo</b>: x ≥ {fnum(x0)}. Como incluye el {fnum(x0)}, el intervalo es cerrado: <b>[{fnum(x0)}, +∞[</b>."
    return Q("ecuaciones", "Inecuaciones", p, o, ex)

def ecu_planes(r):
    fa, va = r.choice([(5000, 40), (8000, 30), (6000, 50)]); fb, vb = fa - r.choice([2000, 3000]), va + r.choice([20, 30, 40])
    # A más barato cuando fa + va m < fb + vb m -> m > (fa - fb)/(vb - va)
    t = Fr(fa - fb, vb - va)
    m = math.floor(t) + 1
    p = (f"El plan telefónico A cobra {money(fa)} fijos más {money(va)} por minuto. El plan B cobra {money(fb)} fijos más {money(vb)} por minuto. "
         f"¿A partir de cuántos minutos completos el plan A es más barato que el B?")
    o = opts(f"{m} minutos", [f"{math.floor(t)} minutos" if math.floor(t) != m else f"{m-1} minutos", f"{m*2} minutos", f"{(fa - fb)//10} minutos" if (fa-fb)//10 != m else f"{m+5} minutos"], lambda k: f"{m + 3 * k} minutos")
    ex = f"A más barato: {fnum(fa)} + {va}x &lt; {fnum(fb)} + {vb}x → {fnum(fa-fb)} &lt; {vb-va}x → x &gt; {fnum(float(t),2)}. El primer entero que cumple es <b>{m}</b>." + (" (Con exactamente " + fnum(int(t)) + " minutos los planes cuestan lo mismo.)" if t.denominator == 1 else "")
    return Q("ecuaciones", "Inecuación en contexto", p, o, ex)

def ecu_despeje(r):
    v = r.choice([
        ("A = <span class=\"fr\"><span>b · h</span><span>2</span></span>", "h", "h = <span class=\"fr\"><span>2A</span><span>b</span></span>", ["h = <span class=\"fr\"><span>A</span><span>2b</span></span>", "h = 2A − b", "h = <span class=\"fr\"><span>Ab</span><span>2</span></span>"], "Multiplica por 2: 2A = b · h. Divide por b."),
        ("F = <span class=\"fr\"><span>9</span><span>5</span></span>C + 32", "C", "C = <span class=\"fr\"><span>5(F − 32)</span><span>9</span></span>", ["C = <span class=\"fr\"><span>5F</span><span>9</span></span> − 32", "C = <span class=\"fr\"><span>9(F − 32)</span><span>5</span></span>", "C = <span class=\"fr\"><span>5</span><span>9</span></span>F + 32"], "Resta 32: F − 32 = (9/5)C. Multiplica por 5/9."),
        ("v = <span class=\"fr\"><span>d</span><span>t</span></span>", "t", "t = <span class=\"fr\"><span>d</span><span>v</span></span>", ["t = d · v", "t = <span class=\"fr\"><span>v</span><span>d</span></span>", "t = d − v"], "Multiplica por t: v · t = d. Divide por v."),
        ("P = 2(a + b)", "b", "b = <span class=\"fr\"><span>P</span><span>2</span></span> − a", ["b = <span class=\"fr\"><span>P − a</span><span>2</span></span>", "b = 2P − a", "b = P − 2a"], "Divide por 2: P/2 = a + b. Resta a."),
    ])
    f, var, c, ds, how = v
    p = f"En la fórmula <b>{f}</b>, ¿cuál es la expresión para <b>{var}</b>?"
    return Q("ecuaciones", "Despeje de fórmulas", p, opts(c, ds), f"{how} Resultado: <b>{c}</b>.")

def ecu_error(r):
    a = r.choice([2, 3, 4]); b = r.randint(2, 9); c = r.choice([2, 3, 5]); x = r.randint(1, 8)
    d = a * (x - b) + c * x  # a(x − b) + c x = d
    steps_ok = [f"{a}x − {a*b} + {c}x = {fnum(d)}", f"{a+c}x = {fnum(d + a*b)}", f"x = {fnum(x)}"]
    k = r.choice([1, 2, 3])
    shown = list(steps_ok)
    if k == 1:
        shown[0] = f"{a}x − {b} + {c}x = {fnum(d)}"; shown[1] = f"{a+c}x = {fnum(d + b)}"; shown[2] = f"x = {frac(Fr(d + b, a + c))}"
        why = f"No multiplicó el {a} por el {b}: {a}(x − {b}) = {a}x − {a*b}."
    elif k == 2:
        shown[1] = f"{a+c}x = {fnum(d - a*b)}"; shown[2] = f"x = {frac(Fr(d - a*b, a + c))}"
        why = f"Al pasar −{a*b} al otro lado debía sumarlo, no restarlo."
    else:
        shown[2] = f"x = {frac(Fr(a + c, d + a*b))}"
        why = f"Para despejar x se divide {fnum(d + a*b)} por {a+c}, no al revés."
    lines = f"<li><b>Inicio:</b> {a}(x − {b}) + {c}x = {fnum(d)}</li>" + "".join(f"<li><b>Paso {i}:</b> {s}</li>" for i, s in enumerate(shown, 1))
    p = f"Fernanda resolvió esta ecuación. ¿En qué paso está el <b>primer error</b>?<ol class=\"steps-q\">{lines}</ol>"
    o = [f"Paso {k}"] + [f"Paso {i}" for i in (1, 2, 3) if i != k] + ["No cometió errores"]
    return Q("ecuaciones", "Análisis de error", p, o, f"{why} La solución correcta es <b>x = {x}</b>.")

ECUACIONES = [ecu_fraccion, ecu_planteo, ecu_inecuacion, ecu_planes, ecu_despeje, ecu_error]

# ===================== SISTEMAS =====================
def sis_problema(r):
    pa, pb = r.choice([(1200, 800), (1500, 900), (2000, 1200), (700, 500)]); a = r.randint(3, 12); b = r.randint(3, 12)
    item = r.choice([("completos", "jugos", "completo", "jugo"), ("cuadernos", "lápices", "cuaderno", "lápiz"), ("empanadas", "bebidas", "empanada", "bebida")])
    t = a + b; tot = a * pa + b * pb
    p = f"En un kiosco, Diego compró {t} productos entre {item[0]} y {item[1]}, y pagó {money(tot)}. Cada {item[2]} cuesta {money(pa)} y cada {item[3]} cuesta {money(pb)}. ¿Cuántos {item[0]} compró?"
    o = opts(f"{a}", [f"{b}" if b != a else f"{a+2}", f"{t//2}" if t // 2 not in (a, b) else f"{a+1}", f"{a-1}"], lambda k: f"{a + 2 + k}")
    ex = f"x + y = {t} y {fnum(pa)}x + {fnum(pb)}y = {fnum(tot)}. Reemplazando y = {t} − x: {fnum(pa-pb)}x = {fnum(tot - pb*t)} → x = <b>{a}</b> (y = {b})."
    return Q("sistemas", "Sistema en contexto", p, o, ex)

def sis_resolver(r):
    x, y = r.randint(-4, 6), r.randint(-4, 6); a, b = r.choice([(2, 1), (3, 2), (1, 3), (2, 3)]); c, d = r.choice([(1, -1), (1, -2), (3, -1)])
    e1 = a * x + b * y; e2 = c * x + d * y
    if a * d - b * c == 0: return sis_resolver(r)
    s = x + y
    p = f"Si <b>{term(a,'x',True)}{term(b,'y')} = {fnum(e1)}</b> y <b>{term(c,'x',True)}{term(d,'y')} = {fnum(e2)}</b>, ¿cuál es el valor de <b>x + y</b>?"
    o = opts(fnum(s), [fnum(x - y) if x - y != s else fnum(s + 3), fnum(x * y) if x * y != s else fnum(s - 2), fnum(e1 + e2) if e1 + e2 != s else fnum(s + 1)], lambda k: fnum(s + 2 * k))
    ex = f"Resolviendo (por reducción o sustitución): x = {fnum(x)}, y = {fnum(y)}. Entonces x + y = <b>{fnum(s)}</b>."
    return Q("sistemas", "Resolver un sistema", p, o, ex)

SISTEMAS = [sis_problema, sis_resolver]

# ===================== FUNCIÓN LINEAL Y AFÍN =====================
def lin_tabla(r):
    m = r.choice([2, 3, -2, 4, -3]); n = r.randint(-5, 8); xs = [0, 1, 2, 3]; x = r.choice([10, 12, 15, 20])
    val = m * x + n
    p = f"La tabla muestra algunos valores de una función afín <b>f</b>.{table_h([['x']+[str(v) for v in xs], ['f(x)']+[fnum(m*v+n) for v in xs]])}¿Cuál es el valor de <b>f({x})</b>?"
    o = opts(fnum(val), [fnum(m * x), fnum((m + n) * x), fnum(val + m)], lambda k: fnum(val + 2 * k))
    ex = f"Pendiente: cada vez que x aumenta 1, f(x) cambia en {fnum(m)}. f(0) = {fnum(n)}. Entonces f(x) = {term(m,'x',True)}{term(n,'')} y f({x}) = <b>{fnum(val)}</b>."
    return Q("lineal", "Función afín desde una tabla", p, o, ex)

def lin_taxi(r):
    fijo = r.choice([400, 500, 600]); km = r.choice([150, 180, 200, 250]); unit = r.choice([("cada 200 m", 200), ("cada 100 m", 100)])
    perkm = km * (1000 // unit[1])
    p = f"Un taxi cobra una bajada de bandera de {money(fijo)} y {money(km)} por {unit[0]} recorridos. ¿Qué función representa el cobro <b>C</b>, en pesos, por un viaje de <b>x</b> kilómetros?"
    corr = f"C(x) = {fnum(perkm)}x + {fnum(fijo)}"
    o = opts(corr, [f"C(x) = {fnum(km)}x + {fnum(fijo)}", f"C(x) = {fnum(fijo)}x + {fnum(perkm)}", f"C(x) = {fnum(perkm + fijo)}x"])
    ex = f"En 1 km hay {1000//unit[1]} tramos de {unit[1]} m: {1000//unit[1]} · {money(km)} = {money(perkm)} por km. Más el cobro fijo: <b>{corr}</b>."
    return Q("lineal", "Modelar con función afín", p, o, ex)

def lin_puntos(r):
    while True:
        x1, y1 = r.randint(-4, 0), r.randint(-4, 4); m = r.choice([1, 2, -1, -2, Fr(1, 2)]); dx = 2 if m == Fr(1, 2) else r.randint(1, 3)
        x2 = x1 + dx; y2 = y1 + m * dx
        if -5 <= y2 <= 5 and (y1 - m * x1) != 0: break
    n = y1 - m * x1
    def eq(mm, nn):
        mm = Fr(mm); nn = Fr(nn)
        ms = "x" if mm == 1 else (f"{MINUS}x" if mm == -1 else f"{frac(mm)}x")
        return f"y = {ms}{(' + ' + frac(nn)) if nn > 0 else ((' − ' + frac(-nn)) if nn < 0 else '')}"
    corr = eq(m, n)
    p = f"¿Cuál es la ecuación de la recta que pasa por los puntos <b>({fnum(x1)}, {fnum(y1)})</b> y <b>({fnum(x2)}, {frac(Fr(y2))})</b>?" + plane([(x1, y1, "A"), (x2, float(y2), "B")], segs=[((x1, y1), (x2, float(y2)))], label="Recta que pasa por A y B")
    o = opts(corr, [eq(-m, n), eq(Fr(1) / m, n), eq(m, -n), eq(m, n + 1)], lambda k: eq(m + k, n))
    ex = f"Pendiente m = ({frac(Fr(y2))} − ({fnum(y1)})) / ({fnum(x2)} − ({fnum(x1)})) = {frac(Fr(m))}. Con el punto A: n = {fnum(y1)} − {frac(Fr(m))} · ({fnum(x1)}) = {frac(n)}. <b>{corr}</b>."
    return Q("lineal", "Recta por dos puntos", p, o, ex)

def lin_pendiente(r):
    ini = r.choice([20, 30, 40, 50]); baja = r.choice([2, 4, 5]); unit = r.choice(["litros de agua en un estanque", "litros de bencina en el auto"])
    p = f"La cantidad de {unit} después de <b>t</b> horas se modela con <b>L(t) = {ini} − {baja}t</b>. ¿Qué representa el número {baja}?"
    o = [f"Los litros que disminuyen por cada hora", "La cantidad inicial de litros", f"Las horas que tarda en vaciarse", "La cantidad de litros después de una hora"]
    ex = f"{baja} es la pendiente: cada hora la cantidad baja {baja} litros. {ini} es la cantidad inicial y se vacía en {fnum(ini/baja)} horas."
    return Q("lineal", "Interpretar la pendiente", p, o, ex)

LINEAL = [lin_tabla, lin_taxi, lin_puntos, lin_pendiente]

# ===================== FUNCIÓN CUADRÁTICA =====================
def cua_vertice(r):
    h = r.randint(-4, 5); k = r.randint(-6, 6)
    b, c = -2 * h, h * h + k
    p = f"¿Cuáles son las coordenadas del vértice de la parábola <b>f(x) = {poly([1, b, c])}</b>?"
    o = opts(f"({fnum(h)}, {fnum(k)})", [f"({fnum(-h)}, {fnum(k)})", f"({fnum(h)}, {fnum(c)})", f"({fnum(b)}, {fnum(k)})" if b != h else f"({fnum(k)}, {fnum(h)})"], lambda kk: f"({fnum(h)}, {fnum(k + kk)})")
    ex = f"x<sub>v</sub> = −b/(2a) = {fnum(-b)}/2 = {fnum(h)}. f({fnum(h)}) = {fnum(k)}. Vértice: <b>({fnum(h)}, {fnum(k)})</b>."
    return Q("cuadratica", "Vértice", p, o, ex)

def cua_proyectil(r):
    v = r.choice([10, 20, 30]); h0 = r.choice([0, 5, 10])
    tmax = v / 10; hmax = h0 + v * tmax - 5 * tmax ** 2
    p = f"La altura, en metros, de una pelota lanzada hacia arriba está dada por <b>h(t) = {('−5t<sup>2</sup> + ' + str(v) + 't') + (' + ' + str(h0) if h0 else '')}</b>, con <b>t</b> en segundos. ¿Cuál es la altura máxima que alcanza?"
    o = opts(f"{fnum(hmax)} m", [f"{fnum(tmax)} m", f"{fnum(h0 + v * tmax)} m", f"{fnum(2 * hmax)} m"], lambda k: f"{fnum(hmax + 5*k)} m")
    ex = f"El máximo está en el vértice: t = −{v}/(2 · (−5)) = {fnum(tmax)} s. h({fnum(tmax)}) = −5 · {fnum(tmax**2)} + {v} · {fnum(tmax)}{(' + ' + str(h0)) if h0 else ''} = <b>{fnum(hmax)} m</b>."
    return Q("cuadratica", "Máximo en contexto", p, o, ex)

def cua_raices(r):
    a1, a2 = r.sample([-5, -4, -3, -2, -1, 1, 2, 3, 4, 6], 2)
    b, c = -(a1 + a2), a1 * a2
    p = f"¿Cuáles son las soluciones de la ecuación <b>{poly([1, b, c])} = 0</b>?"
    lo, hi = sorted([a1, a2])
    o = opts(f"x = {fnum(lo)} y x = {fnum(hi)}", [f"x = {fnum(-hi)} y x = {fnum(-lo)}", f"x = {fnum(lo)} y x = {fnum(-hi)}", f"x = {fnum(b)} y x = {fnum(c)}"], lambda k: f"x = {fnum(lo-k)} y x = {fnum(hi+k)}")
    ex = f"Factoriza: (x {'−' if a1>0 else '+'} {abs(a1)})(x {'−' if a2>0 else '+'} {abs(a2)}) = 0. Cada factor igual a cero: <b>x = {fnum(lo)} y x = {fnum(hi)}</b>."
    return Q("cuadratica", "Ecuación de segundo grado", p, o, ex)

def cua_grafico(r):
    a = r.choice([-1, 1, -2, 2]); c = r.randint(-5, 5)
    st = [(f"El gráfico de f(x) = {poly([a, 0, c])} abre hacia {'abajo' if a < 0 else 'arriba'}.", True),
          (f"El gráfico intersecta al eje y en el punto (0, {fnum(c)}).", True),
          (f"El vértice de la parábola es ({fnum(c)}, 0).", c == 0)]
    r.shuffle(st)
    html, o = combo_q(r, st)
    ex = f"Con a = {fnum(a)} {'&lt;' if a<0 else '&gt;'} 0 abre hacia {'abajo' if a<0 else 'arriba'}; f(0) = {fnum(c)}; como no hay término en x, el vértice es (0, {fnum(c)}). Respuesta: <b>{o[0]}</b>."
    return Q("cuadratica", "¿Cuál es verdadera?", f"Respecto de la función <b>f(x) = {poly([a, 0, c])}</b>, ¿cuál(es) de las siguientes afirmaciones es (son) verdadera(s)?{html}", o, ex)

CUADRATICA = [cua_vertice, cua_proyectil, cua_raices, cua_grafico]
