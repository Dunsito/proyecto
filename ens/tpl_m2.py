"""Plantillas de M2 (temario PAES Admisión 2027). Cada función recibe un random.Random y devuelve una pregunta."""
from lib import *
import math
from fractions import Fraction as Fr

SUF = ["(1) por sí sola", "(2) por sí sola", "Ambas juntas, (1) y (2)", "Cada una por sí sola, (1) ó (2)", "Se requiere información adicional"]
LET = "ABCDE"

def QS(p, c, ex):
    return {"t": "suficiencia", "st": "Suficiencia de datos", "p": p, "o": SUF[:], "c": c, "fixed": True, "ex": ex + f" <b>{LET[c]}</b>."}

# ===================== REALES =====================
def re_raices(r):
    a = r.choice([2, 3, 5, 6, 7]); m, n = r.sample([2, 3, 4, 5], 2)
    s = (m + n) if r.random() < .5 else None
    mm, nn = m * m * a, n * n * a
    if s:
        p = f"Dos terrenos cuadrados tienen áreas de {mm} m² y {nn} m². Si se ponen uno al lado del otro, ¿cuánto mide el largo total, en metros?"
        c = f"{m + n}{root(a)}"; ds = [root(mm + nn), f"{m*n}{root(a)}", f"{m + n}{root(2*a)}"]
        ex = f"Los lados miden {root(mm)} = {m}{root(a)} y {root(nn)} = {n}{root(a)}. Se suman como términos semejantes: <b>{c}</b>."
    else:
        p = f"Un panel solar rectangular mide {root(mm)} m de largo y {root(nn)} m de ancho. ¿Cuál es su área, en m²?"
        c = fnum(m * n * a); ds = [f"{m*n}{root(a)}", fnum(m * n), fnum((m + n) * a)]
        ex = f"{root(mm)} · {root(nn)} = {m}{root(a)} · {n}{root(a)} = {m*n} · {a} = <b>{c}</b>."
    return Q("reales", "Operatoria con raíces", p, opts(c, ds), ex)

def re_racionalizar(r):
    k = r.choice([2, 3, 5, 6, 10]); a = r.choice([x for x in range(2, 13) if x % k == 0 or True])
    a = k * r.randint(1, 4)
    q = a // k
    c = (f"{q}{root(k)}" if q != 1 else root(k))
    p = f"Al calcular la diagonal de una figura, una persona obtuvo <span class=\"fr\"><span>{a}</span><span>{root(k)}</span></span> metros. Para dejarlo sin raíz en el denominador, ¿qué expresión equivalente debe escribir?"
    ds = [f"{a}{root(k)}", f'<span class="fr"><span>{root(k)}</span><span>{a}</span></span>', f"{a*k}{root(k)}" if q != 1 else f"{k}{root(k)}"]
    ex = f"Se amplifica por {root(k)}: {a}{root(k)} / {k} = <b>{c}</b>."
    return Q("reales", "Racionalización", p, opts(c, ds), ex)

def re_clasificar(r):
    sq = r.choice([4, 9, 16, 25, 36, 49]); ns = r.choice([2, 3, 5, 7, 8, 10, 12])
    stm = [(f"{root(sq)} es irracional", False), (f"{root(ns)} es irracional", True),
           (f"π − π es irracional", False), (f"{root(ns)} · {root(ns)} es racional", True),
           (f"{root(ns)} + 1 es irracional", True), (f"0,{ns}{ns}{ns}… es irracional", False)]
    picks = r.sample(stm, 3)
    html = "".join(f"<br>{['I', 'II', 'III'][i]}) {t}" for i, (t, _) in enumerate(picks))
    true = [['I', 'II', 'III'][i] for i, (_, v) in enumerate(picks) if v]
    lab = lambda L: ("Solo " + L[0]) if len(L) == 1 else ("I, II y III" if len(L) == 3 else ("Ninguna" if not L else " y ".join(L)))
    c = lab(true)
    allc = ["Solo I", "Solo II", "Solo III", "I y II", "I y III", "II y III", "I, II y III", "Ninguna"]
    ds = [x for x in allc if x != c]; r.shuffle(ds)
    ex = "Revisa cada una: " + "; ".join(f"{['I','II','III'][i]} es {'verdadera' if v else 'falsa'}" for i, (_, v) in enumerate(picks)) + f". Respuesta: <b>{c}</b>."
    return Q("reales", "¿Cuál es verdadera?", f"Considera las afirmaciones:{html}<br>¿Cuál(es) es (son) verdadera(s)?", opts(c, ds), ex)

# ===================== FINANCIERA =====================
def fi_compuesto(r):
    C = r.choice([100000, 200000, 500000, 1000000]); i = r.choice([2, 3, 4, 5, 10]); n = r.choice([2, 3])
    M = round(C * (1 + i / 100) ** n)
    p = f"Se depositan {money(C)} a una tasa de interés compuesto de {i}% anual. ¿Cuánto dinero habrá al cabo de {n} años, sin retiros?"
    simple = C + C * i * n // 100
    o = opts(money(M), [money(simple), money(round(C * i * n / 100)), money(round(C * (1 + i / 100) ** (n + 1)))])
    ex = f"Interés compuesto: M = C(1 + i)<sup>n</sup> = {money(C)} · {fnum(1 + i/100, 2)}<sup>{n}</sup> = <b>{money(M)}</b>. {money(simple)} sería con interés simple."
    return Q("financiera", "Interés compuesto", p, o, ex)

def fi_simple_vs(r):
    C = r.choice([300000, 400000, 600000]); i = r.choice([2, 4, 5, 6]); n = r.choice([3, 4, 5])
    I = C * i * n // 100
    p = f"Un crédito de {money(C)} cobra un interés <b>simple</b> de {i}% mensual. ¿Cuánto interés se paga en total en {n} meses?"
    o = opts(money(I), [money(C * i // 100), money(round(C * ((1 + i/100) ** n - 1))), money(C + I)])
    ex = f"Interés simple: I = C · i · n = {money(C)} · {fnum(i/100, 2)} · {n} = <b>{money(I)}</b>."
    return Q("financiera", "Interés simple", p, o, ex)

def fi_variacion(r):
    a = r.choice([10, 20, 25, 30, 40]); b = r.choice([10, 20, 25, 50])
    f = (1 + a / 100) * (1 - b / 100); v = round((f - 1) * 100, 2)
    txt = f"{'aumentó' if v>0 else 'disminuyó'} {fnum(abs(v))}%" if v != 0 else "no cambió"
    p = f"El precio de un producto sube {a}% y luego baja {b}%. Respecto del precio inicial, el precio final:"
    o = opts(txt, [f"{'aumentó' if a-b>0 else 'disminuyó'} {abs(a-b)}%" if a != b else "no cambió", f"disminuyó {fnum(abs(v)+5)}%" , f"aumentó {fnum(abs(v)+2)}%", f"disminuyó {b}%"])
    ex = f"Se multiplican los factores: {fnum(1+a/100,2)} · {fnum(1-b/100,2)} = {fnum(f,4)}. Por eso el precio <b>{txt}</b>. Los porcentajes no se restan directamente."
    return Q("financiera", "Variaciones sucesivas", p, o, ex)

def fi_cuota(r):
    P = r.choice([12, 18, 24]); c = r.choice([25000, 30000, 45000, 50000]); cont = r.choice([300000, 400000, 500000])
    tot = P * c
    p = f"Un televisor cuesta {money(cont)} al contado, o {P} cuotas de {money(c)}. ¿Cuánto más se paga al comprarlo en cuotas?"
    o = opts(money(tot - cont), [money(tot), money(cont - c * (P - 1)) if cont - c*(P-1) > 0 else money(c * P // 2), money(tot - cont + c)])
    ex = f"En cuotas: {P} · {money(c)} = {money(tot)}. Diferencia: {money(tot)} − {money(cont)} = <b>{money(tot - cont)}</b>."
    return Q("financiera", "Créditos y cuotas", p, o, ex)

# ===================== LOGARITMOS =====================
def lo_valor(r):
    b = r.choice([2, 3, 5, 10]); e = r.randint(2, 4) if b != 10 else r.randint(2, 5)
    x = b ** e; k = r.choice([1, -1])
    if k > 0:
        p = f"Una cantidad se multiplica por {b} cada año. ¿Cuántos años tarda en multiplicarse por {fnum(x)}? (Es decir, ¿cuánto vale log<sub>{b}</sub> {fnum(x)}?)"
        c = str(e); ds = [str(x // b), str(e + 1), frac(Fr(1, e))]
    else:
        p = f"En una escala, el nivel de una señal de intensidad I es log<sub>{b}</sub> I. ¿Qué nivel tiene una señal de intensidad {frac(Fr(1, x))}?"
        c = MINUS + str(e); ds = [str(e), frac(Fr(1, e)), MINUS + frac(Fr(1, e))]
    ex = f"Se busca el exponente: {b}<sup>{c}</sup> = {fnum(x) if k>0 else frac(Fr(1,x))}. Respuesta: <b>{c}</b>."
    return Q("logaritmos", "Definición de logaritmo", p, opts(c, ds), ex)

def lo_propiedades(r):
    b = r.choice([2, 3]); m, n = r.sample([b, b**2, b**3, b**4], 2)
    tipo = r.choice(["suma", "resta"])
    if tipo == "suma":
        v = round(math.log(m * n, b)); p = f"Un estudiante escribió log<sub>{b}</sub> {m} + log<sub>{b}</sub> {n} = log<sub>{b}</sub> {m + n}. ¿Cuál es el valor correcto de la suma?"
        ds = [str(round(math.log(m, b)) * round(math.log(n, b))), f"log<sub>{b}</sub> {m + n}", str(v + 1)]
        ex = f"log a + log b = log(ab) = log<sub>{b}</sub> {m*n} = <b>{v}</b>."
    else:
        if m < n: m, n = n, m
        v = round(math.log(m / n, b)); p = f"Un estudiante escribió log<sub>{b}</sub> {m} − log<sub>{b}</sub> {n} = log<sub>{b}</sub> {m - n}. ¿Cuál es el valor correcto de la resta?"
        ds = [frac(Fr(round(math.log(m, b)), round(math.log(n, b)))), f"log<sub>{b}</sub> {m - n}", str(v + 2)]
        ex = f"log a − log b = log(a/b) = log<sub>{b}</sub> {m//n} = <b>{v}</b>."
    return Q("logaritmos", "Propiedades", p, opts(str(v), ds, lambda k: str(v + 2 + k)), ex)

def lo_ecuacion(r):
    b = r.choice([2, 3, 5]); e = r.randint(1, 3); a = r.randint(1, 9)
    x = b ** e - a
    p = f"Un modelo indica que, a x kilómetros de una antena, la señal cumple log<sub>{b}</sub>(x + {a}) = {e}. ¿A cuántos kilómetros de la antena ocurre esto?"
    o = opts(str(x), [str(b * e - a), str(b ** e + a), str(e * a)], lambda k: str(x + k))
    ex = f"Por definición: x + {a} = {b}<sup>{e}</sup> = {b**e}, así que x = <b>{x}</b>."
    return Q("logaritmos", "Ecuación logarítmica", p, o, ex)

def lo_crecimiento(r):
    N0 = r.choice([100, 200, 500]); T = r.choice([2, 3, 4]); k = r.choice([3, 4, 5])
    p = f"Una población de bacterias se duplica cada {T} horas. Si hay {N0} bacterias, ¿cuántas horas pasan hasta que haya {fnum(N0 * 2**k)}?"
    o = opts(str(k * T), [str(k), str(2**k), str(k * T + T)])
    ex = f"N = {N0} · 2<sup>t/{T}</sup>. Hay que llegar a 2<sup>{k}</sup> veces: t/{T} = log<sub>2</sub>{2**k} = {k}, t = <b>{k*T} horas</b>."
    return Q("logaritmos", "Modelo exponencial", p, o, ex)

# ===================== RECTAS =====================
def rc_pendiente(r):
    while True:
        x1, y1, x2, y2 = (r.randint(-5, 6) for _ in range(4))
        if x1 != x2 and y1 != y2: break
    m = Fr(y2 - y1, x2 - x1)
    p = f"En el plano de un parque, un sendero recto pasa por los puntos ({x1}, {y1}) y ({x2}, {y2}). ¿Cuál es la pendiente del sendero?".replace("-", MINUS)
    o = opts(frac(m), [frac(1 / m), frac(-m), frac(Fr(y2 + y1, x2 + x1)) if x2 + x1 else frac(m + 1)], lambda k: frac(m + k))
    ex = f"m = (y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>) = {y2 - y1}/{x2 - x1} = <b>{frac(m)}</b>.".replace("-", MINUS) if False else f"m = (y₂ − y₁) / (x₂ − x₁) = ({fnum(y2 - y1)}) / ({fnum(x2 - x1)}) = <b>{frac(m)}</b>."
    return Q("rectas", "Pendiente", p, o, ex)

def rc_paralela(r):
    m = r.choice([-3, -2, 2, 3, 4]); n = r.randint(-5, 5); x0, y0 = r.randint(-3, 3), r.randint(-4, 6)
    b = y0 - m * x0
    rr = lambda mm, bb: f"y = {fnum(mm)}x {'+' if bb>=0 else MINUS} {abs(bb)}"
    tipo = r.choice(["paralela", "perpendicular"])
    if tipo == "paralela":
        c = rr(m, b); ds = [rr(-m, y0 + m * x0), rr(m, n if n != b else n + 1), f"y = {frac(Fr(-1, m))}x + {y0}"]
        ex = f"Paralelas tienen la misma pendiente ({fnum(m)}). Pasa por ({fnum(x0)}, {fnum(y0)}): {fnum(y0)} = {fnum(m)}·{fnum(x0)} + n → n = {fnum(b)}. <b>{c}</b>."
    else:
        mp = Fr(-1, m); bp = Fr(y0) - mp * x0
        c = f"y = {frac(mp)}x {'+' if bp>=0 else MINUS} {frac(abs(bp))}"
        ds = [rr(m, b), f"y = {frac(-mp)}x {'+' if bp>=0 else MINUS} {frac(abs(bp))}", f"y = {frac(mp)}x {'+' if y0>=0 else MINUS} {abs(y0)}" if bp != y0 else f"y = {frac(mp)}x + {frac(abs(bp)+1)}"]
        ex = f"Perpendiculares: m₁·m₂ = −1, así que m = {frac(mp)}. Pasa por ({fnum(x0)}, {fnum(y0)}): n = {frac(bp)}. <b>{c}</b>."
    p = f"¿Cuál es la ecuación de la recta {tipo} a y = {fnum(m)}x {'+' if n>=0 else MINUS} {abs(n)} que pasa por el punto ({fnum(x0)}, {fnum(y0)})?"
    return Q("rectas", "Rectas paralelas y perpendiculares", p, opts(c, ds), ex)

def rc_distancia(r):
    a, b = r.choice([(3, 4), (6, 8), (5, 12), (8, 6), (9, 12)])
    x1, y1 = r.randint(-4, 4), r.randint(-4, 4)
    x2, y2 = x1 + a * r.choice([1, -1]), y1 + b * r.choice([1, -1])
    d = int(math.hypot(a, b))
    p = f"En un mapa cuadriculado, cada unidad es 1 km. Una casa está en A({fnum(x1)}, {fnum(y1)}) y un colegio en B({fnum(x2)}, {fnum(y2)}). ¿Cuál es la distancia en línea recta entre ambos, en km?"
    o = opts(str(d), [str(a + b), root(a + b), str(d * d)])
    ex = f"d = √((Δx)² + (Δy)²) = √({a}² + {b}²) = √{d*d} = <b>{d}</b>."
    return Q("rectas", "Distancia entre puntos", p, o, ex)

def rc_punto_medio(r):
    x1, y1, x2, y2 = (r.randint(-6, 8) * 1 for _ in range(4))
    if (x1 + x2) % 2: x2 += 1
    if (y1 + y2) % 2: y2 += 1
    M = (fnum((x1 + x2) // 2), fnum((y1 + y2) // 2))
    c = f"({M[0]}, {M[1]})"
    p = f"Dos amigos están en los puntos ({fnum(x1)}, {fnum(y1)}) y ({fnum(x2)}, {fnum(y2)}) de un plano y quieren juntarse justo a mitad de camino. ¿En qué punto se juntan?"
    o = opts(c, [f"({fnum(x1 + x2)}, {fnum(y1 + y2)})", f"({fnum((x2 - x1)//2 if (x2-x1)%2==0 else x2-x1)}, {fnum((y2 - y1)//2 if (y2-y1)%2==0 else y2-y1)})", f"({M[1]}, {M[0]})"], lambda k: f"({fnum((x1+x2)//2 + k)}, {M[1]})")
    ex = f"Se promedian las coordenadas: (({fnum(x1)} + {fnum(x2)})/2, ({fnum(y1)} + {fnum(y2)})/2) = <b>{c}</b>."
    return Q("rectas", "Punto medio", p, o, ex)

# ===================== FUNCIONES =====================
def fu_inversa(r):
    a = r.choice([2, 3, 4, 5]); b = r.randint(1, 9)
    p = f"Si f(x) = {a}x + {b}, ¿cuál es su función inversa f<sup>−1</sup>(x)?"
    c = f'<span class="fr"><span>x − {b}</span><span>{a}</span></span>'
    ds = [f'<span class="fr"><span>x + {b}</span><span>{a}</span></span>', f'<span class="fr"><span>1</span><span>{a}x + {b}</span></span>', f'<span class="fr"><span>x</span><span>{a}</span></span> − {b}']
    ex = f"Se despeja x de y = {a}x + {b}: x = (y − {b})/{a}. Por eso f<sup>−1</sup>(x) = <b>(x − {b})/{a}</b>."
    return Q("funciones", "Función inversa", p, opts(c, ds), ex)

def fu_composicion(r):
    a, b, c0 = r.randint(2, 4), r.randint(1, 6), r.randint(1, 5); x = r.randint(1, 4)
    g = x * x + c0; v = a * g + b; w = (a * x + b) ** 2 + c0
    p = f"Si f(x) = {a}x + {b} y g(x) = x<sup>2</sup> + {c0}, ¿cuál es el valor de (f ∘ g)({x})?"
    o = opts(str(v), [str(w), str(a * x + b + x * x + c0), str(g)])
    ex = f"Primero g({x}) = {x}² + {c0} = {g}. Luego f({g}) = {a}·{g} + {b} = <b>{v}</b>. (g ∘ f)({x}) daría {w}."
    return Q("funciones", "Composición", p, o, ex)

def fu_potencia(r):
    k = r.choice([2, 3, 4]); n = r.choice([2, 3]); x = r.choice([2, 3])
    v = k * x ** n
    p = f"Una función potencia cumple f(x) = {k}x<sup>{n}</sup>. Si x se duplica, ¿qué pasa con f(x)?"
    o = opts(f"Se multiplica por {2**n}", ["Se duplica", f"Se multiplica por {2*n}", f"Aumenta en {2**n}"])
    ex = f"f(2x) = {k}(2x)<sup>{n}</sup> = 2<sup>{n}</sup> · {k}x<sup>{n}</sup>. <b>Se multiplica por {2**n}</b>."
    return Q("funciones", "Función potencia", p, o, ex)

def fu_dominio(r):
    a = r.randint(1, 8)
    tipo = r.choice(["raiz", "frac"])
    if tipo == "raiz":
        p = f"El tiempo de frenado de un auto se modela con f(x) = √(x − {a}), donde x es su rapidez. ¿Para qué valores de x el modelo tiene sentido en los reales?"
        c = f"x ≥ {a}"; ds = [f"x > {a}", f"x ≥ {MINUS}{a}", "Todos los reales"]
        ex = f"Lo de dentro de la raíz no puede ser negativo: x − {a} ≥ 0 → <b>x ≥ {a}</b>."
    else:
        p = f"El costo por persona de un viaje es f(x) = 1 / (x − {a}) (en millones), con x personas inscritas. ¿Para qué valores de x está definida la función?"
        c = f"ℝ − {{{a}}}"; ds = [f"ℝ − {{{MINUS}{a}}}", f"x > {a}", "ℝ − {0}"]
        ex = f"El denominador no puede ser 0: x ≠ {a}. Dominio <b>ℝ − {{{a}}}</b>."
    return Q("funciones", "Dominio", p, opts(c, ds), ex)

# ===================== TRIGONOMETRÍA =====================
def tr_razones(r):
    a, b, h = r.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (6, 8, 10)])
    razon = r.choice(["sen", "cos", "tan"])
    val = {"sen": Fr(a, h), "cos": Fr(b, h), "tan": Fr(a, b)}[razon]
    p = f"En un triángulo rectángulo, el cateto opuesto al ángulo α mide {a} cm y el cateto adyacente mide {b} cm. ¿Cuál es el valor de {razon} α?"
    o = opts(frac(val), [frac(Fr(b, h)) if razon != "cos" else frac(Fr(a, h)), frac(Fr(b, a)), frac(Fr(h, a)) if razon != "sen" else frac(Fr(h, b))], lambda k: frac(Fr(a + k, h)))
    ex = f"La hipotenusa es √({a}² + {b}²) = {h}. sen = op/hip, cos = ady/hip, tan = op/ady: {razon} α = <b>{frac(val)}</b>."
    return Q("trigrazones", "Razones trigonométricas", p, o, ex)

def tr_altura(r):
    d = r.choice([10, 20, 30, 40, 50]); ang = r.choice([30, 45, 60])
    val = {30: f"{frac(Fr(d, 3))}{root(3)}" if d % 3 else f"{d//3}{root(3)}", 45: f"{d}", 60: f"{d}{root(3)}"}[ang]
    p = f"Desde un punto ubicado a {d} m de la base de un edificio, se ve su parte más alta con un ángulo de elevación de {ang}°. ¿Cuál es la altura del edificio? (tan 30° = √3/3, tan 45° = 1, tan 60° = √3)"
    alts = {30: f"{d}{root(3)}", 45: f"{d}{root(2)}", 60: f"{frac(Fr(d, 3))}{root(3)}" if d % 3 else f"{d//3}{root(3)}"}
    ds = [v for k, v in alts.items() if v != val] + [f"{d*2}"]
    ex = f"tan {ang}° = altura / {d}, así que altura = {d} · tan {ang}° = <b>{val} m</b>."
    return Q("trigrazones", "Ángulo de elevación", p, opts(val, ds), ex)

def tf_periodo(r):
    k = r.choice([2, 3, 4]); A = r.choice([2, 3, 5]); f = r.choice(["sen", "cos"])
    p = f"Para f(x) = {A} {f}({k}x), ¿cuáles son la amplitud y el período?"
    per = frac(Fr(2, k)) + "π" if k != 2 else "π"
    c = f"Amplitud {A}, período {per}"
    ds = [f"Amplitud {k}, período {frac(Fr(2, A))}π" if A != 2 else f"Amplitud {k}, período 2π", f"Amplitud {A}, período {2*k}π", f"Amplitud {2*A}, período {per}"]
    ex = f"En A·{f}(kx): amplitud |A| = {A}, período 2π/k = 2π/{k} = {per}. <b>{c}</b>."
    return Q("trigfun", "Amplitud y período", p, opts(c, ds), ex)

def tf_valor(r):
    ang, s, c_ = r.choice([(0, "0", "1"), (90, "1", "0"), (180, "0", f"{MINUS}1"), (270, f"{MINUS}1", "0")])
    A = r.choice([2, 3, 4]); B = r.randint(1, 5)
    f = r.choice(["sen", "cos"]); v = int((s if f == "sen" else c_).replace(MINUS, "-"))
    res = A * v + B
    p = f"La altura, en metros, de una cabina de una rueda de la fortuna es g(x) = {A} {f}(x) + {B}, con x el ángulo girado. ¿A qué altura está la cabina cuando x = {ang}°?"
    o = opts(fnum(res), [fnum(A + B), fnum(B), fnum(-A + B)], lambda k: fnum(res + 2 * k + 7))
    ex = f"{f}({ang}°) = {s}. g = {A}·({s}) + {B} = <b>{fnum(res)}</b>."
    return Q("trigfun", "Evaluar funciones trigonométricas", p, o, ex)

# ===================== HOMOTECIA =====================
def ho_razon(r):
    k = r.choice([2, 3, Fr(1, 2), Fr(1, 3), -2]); x, y = r.randint(1, 5), r.randint(1, 5)
    px, py = k * x, k * y
    p = f"Una homotecia de centro en el origen y razón {frac(k)} transforma el punto P({x}, {y}). ¿Cuáles son las coordenadas de la imagen?"
    c = f"({frac(px)}, {frac(py)})"
    o = opts(c, [f"({frac(x + k)}, {frac(y + k)})", f"({frac(Fr(x) / k)}, {frac(Fr(y) / k)})", f"({frac(-px)}, {frac(-py)})"])
    ex = f"Con centro en el origen, cada coordenada se multiplica por la razón: <b>{c}</b>." + (" La razón negativa deja la imagen al otro lado del centro." if k < 0 else "")
    return Q("homotecia", "Coordenadas de la imagen", p, o, ex)

def ho_area(r):
    k = r.choice([2, 3, 4]); A = r.choice([5, 6, 8, 12, 15])
    p = f"Un polígono de área {A} cm² se transforma con una homotecia de razón {k}. ¿Cuál es el área de la figura imagen?"
    o = opts(f"{A*k*k} cm²", [f"{A*k} cm²", f"{A*k**3} cm²", f"{A+k} cm²"])
    ex = f"Las longitudes se multiplican por {k} y las áreas por {k}² = {k*k}: {A} · {k*k} = <b>{A*k*k} cm²</b>."
    return Q("homotecia", "Áreas en homotecias", p, o, ex)

# ===================== CIRCUNFERENCIA =====================
def ci_angulos(r):
    a = r.choice([40, 50, 60, 70, 80, 100, 110, 120, 140])
    tipo = r.choice(["ins", "cen"])
    if tipo == "ins":
        p = f"En una plaza circular, desde el centro se ven dos faroles del borde bajo un ángulo de {a}°. ¿Bajo qué ángulo se ven los mismos faroles desde un punto del borde de la plaza (en el arco mayor)?"
        c = f"{a//2}°"; ds = [f"{a}°", f"{2*a}°" if 2 * a < 360 else f"{a+20}°", f"{180-a}°"]
        ex = f"El ángulo inscrito mide la mitad del ángulo del centro que subtiende el mismo arco: <b>{a//2}°</b>."
    else:
        p = f"Desde un punto del borde de una pista circular, dos postes del borde se ven bajo un ángulo de {a//2}°. ¿Bajo qué ángulo se ven desde el centro de la pista?"
        c = f"{a}°"; ds = [f"{a//2}°", f"{a//4}°" if a % 4 == 0 else f"{a+10}°", f"{180 - a//2}°"]
        ex = f"El ángulo del centro es el doble del inscrito: <b>{a}°</b>."
    return Q("circunferencia", "Ángulos en la circunferencia", p, opts(c, ds), ex)

def ci_arco(r):
    rad = r.choice([3, 4, 5, 6, 9, 10, 12]); ang = r.choice([30, 45, 60, 90, 120])
    L = Fr(2 * rad * ang, 360); A = Fr(rad * rad * ang, 360)
    tipo = r.choice(["L", "A"])
    if tipo == "L":
        c = f"{frac(L)}π cm" if L != 1 else "π cm"
        p = f"¿Cuál es la longitud de un arco de {ang}° en una circunferencia de radio {rad} cm?"
        ds = [f"{frac(A)}π cm", f"{frac(L*2)}π cm", f"{frac(Fr(rad*ang,360))}π cm"]
        ex = f"L = 2πr · ({ang}/360) = 2π·{rad}·{frac(Fr(ang,360))} = <b>{c}</b>."
    else:
        c = f"{frac(A)}π cm²"
        p = f"¿Cuál es el área de un sector circular de {ang}° en un círculo de radio {rad} cm?"
        ds = [f"{frac(L)}π cm²", f"{frac(A*2)}π cm²", f"{rad*rad}π cm²"]
        ex = f"A = πr² · ({ang}/360) = {rad*rad}π · {frac(Fr(ang,360))} = <b>{c}</b>."
    return Q("circunferencia", "Arco y sector", p, opts(c, ds, lambda k: f"{frac(L+k)}π"), ex)

def ci_cuerdas(r):
    a, b, c0 = r.randint(2, 8), r.randint(2, 9), r.randint(2, 8)
    while (a * b) % c0: c0 = r.randint(2, 8)
    d = a * b // c0
    p = f"Dos cuerdas se cortan dentro de una circunferencia. Una queda dividida en segmentos de {a} cm y {b} cm; la otra, en segmentos de {c0} cm y x cm. ¿Cuánto mide x?"
    o = opts(f"{d} cm", [f"{a+b-c0} cm" if a+b-c0 > 0 else f"{d+3} cm", f"{a*c0//b if a*c0%b==0 else d+1} cm", f"{a*b} cm"], lambda k: f"{d+k+1} cm")
    ex = f"Teorema de las cuerdas: {a} · {b} = {c0} · x → x = {a*b}/{c0} = <b>{d} cm</b>."
    return Q("circunferencia", "Teorema de las cuerdas", p, o, ex)

# ===================== ESFERA =====================
def es_volumen(r):
    R = r.choice([3, 6, 9, 3, 12])
    V = Fr(4, 3) * R ** 3; A = 4 * R * R
    tipo = r.choice(["V", "A"])
    if tipo == "V":
        p = f"Una fábrica hace pelotas macizas de goma de {R} cm de radio. ¿Cuánta goma lleva cada una? (V = 4πr³/3)"
        c = f"{fnum(int(V))}π cm³"; ds = [f"{fnum(A)}π cm³", f"{fnum(R**3)}π cm³", f"{fnum(int(V)*2)}π cm³"]
        ex = f"V = (4/3)π·{R}³ = (4/3)·{R**3}π = <b>{c}</b>."
    else:
        p = f"Se quiere forrar con cuero una pelota de {R} cm de radio. ¿Cuánto cuero se necesita, como mínimo? (A = 4πr²)"
        c = f"{fnum(A)}π cm²"; ds = [f"{fnum(int(V))}π cm²", f"{fnum(R*R)}π cm²", f"{fnum(2*R*R)}π cm²"]
        ex = f"A = 4π·{R}² = <b>{c}</b>."
    return Q("esfera", "Volumen y área", p, opts(c, ds), ex)

def es_razon(r):
    k = r.choice([2, 3])
    tipo = r.choice(["V", "A"])
    p = f"Si el radio de una esfera se multiplica por {k}, ¿por cuánto se multiplica su {'volumen' if tipo=='V' else 'área'}?"
    c = str(k ** 3 if tipo == "V" else k ** 2); ds = [str(k), str(k ** 2 if tipo == "V" else k ** 3), str(4 * k)]
    ex = f"El {'volumen depende de r³' if tipo=='V' else 'área depende de r²'}: se multiplica por {k}<sup>{3 if tipo=='V' else 2}</sup> = <b>{c}</b>."
    return Q("esfera", "Cambio de escala", p, opts(c, ds), ex)

def es_cilindro(r):
    R = r.choice([2, 3, 4, 5, 6])
    p = f"Una esfera de radio {R} cm cabe exacta en un cilindro (mismo radio y altura {2*R} cm). ¿Qué fracción del volumen del cilindro ocupa la esfera?"
    o = opts(frac(Fr(2, 3)), [frac(Fr(1, 2)), frac(Fr(3, 4)), frac(Fr(1, 3))])
    ex = f"Cilindro: π{R}²·{2*R} = {2*R**3}π. Esfera: (4/3)π{R}³ = {frac(Fr(4*R**3,3))}π. Cociente: <b>2/3</b>, para cualquier radio."
    return Q("esfera", "Esfera y cilindro", p, o, ex)

# ===================== DISPERSIÓN =====================
def di_desv(r):
    m = r.randint(4, 9); d = r.choice([1, 2, 3])
    data = [m - d, m + d, m - d, m + d]
    p = f"Las notas de 4 estudiantes en un control fueron {', '.join(map(str, data))}. ¿Cuál es la desviación estándar (poblacional) de las notas?"
    o = opts(str(d), [str(d * d), str(2 * d), str(m)])
    ex = f"Media {m}. Cada dato se aleja {d}: varianza = {d}² = {d*d}. Desviación estándar = √{d*d} = <b>{d}</b>."
    return Q("dispersion", "Desviación estándar", p, o, ex)

def di_comparar(r):
    m = r.randint(5, 7)
    A = [m] * 4 + [m - 1, m + 1]; B = [m - 3, m + 3, m - 2, m + 2, m, m]
    r.shuffle(A); r.shuffle(B)
    p = f"Dos cursos tienen estas notas:<br>Curso A: {', '.join(map(str, A))}<br>Curso B: {', '.join(map(str, B))}<br>¿Cuál afirmación es correcta?"
    o = opts("Tienen la misma media y el curso B es más disperso", ["El curso A tiene mayor media", "Tienen la misma desviación estándar", "El curso A es más disperso"])
    ex = f"Ambos promedian {m}. Las notas de B se alejan más de {m}, así que <b>B tiene mayor desviación estándar</b>."
    return Q("dispersion", "Comparar dispersión", p, o, ex)

def di_transform(r):
    s = r.choice([2, 3, 4]); k = r.choice([2, 3]); a = r.randint(2, 10)
    tipo = r.choice(["suma", "mult"])
    if tipo == "suma":
        p = f"Un conjunto de datos tiene desviación estándar {s}. Si a cada dato se le suman {a}, la nueva desviación estándar es:"
        c = str(s); ds = [str(s + a), str(s * a), str(s - 1 if s > 2 else s + 1)]
        ex = f"Sumar una constante desplaza los datos pero no cambia cuánto se alejan entre sí: sigue siendo <b>{s}</b>."
    else:
        p = f"Un conjunto de datos tiene desviación estándar {s}. Si cada dato se multiplica por {k}, la nueva desviación estándar es:"
        c = str(s * k); ds = [str(s), str(s * k * k), str(s + k)]
        ex = f"Multiplicar por {k} multiplica la desviación por {k}: <b>{s*k}</b> (la varianza se multiplica por {k*k})."
    return Q("dispersion", "Propiedades de la desviación", p, opts(c, ds), ex)

# ===================== CONDICIONAL =====================
def co_tabla(r):
    a, b, c0, d = (r.randint(5, 30) for _ in range(4))
    T = a + b + c0 + d
    tabla = table(["", "Practica deporte", "No practica", "Total"], [["Mujeres", a, b, a + b], ["Hombres", c0, d, c0 + d], ["Total", a + c0, b + d, T]])
    p = f"La tabla muestra a los estudiantes de un colegio.{tabla}Si se elige al azar a una persona que practica deporte, ¿cuál es la probabilidad de que sea mujer?"
    o = opts(frac(Fr(a, a + c0)), [frac(Fr(a, T)), frac(Fr(a, a + b)), frac(Fr(a + c0, T))])
    ex = f"Condicionamos a quienes practican deporte ({a + c0}). De ellos, {a} son mujeres: <b>{frac(Fr(a, a + c0))}</b>."
    return Q("condicional", "Tabla de doble entrada", p, o, ex)

def co_sin_rep(r):
    R, A = r.randint(3, 7), r.randint(2, 6); N = R + A
    p = f"Una urna tiene {R} bolitas rojas y {A} azules. Se sacan dos, <b>sin reposición</b>. ¿Cuál es la probabilidad de que ambas sean rojas?"
    v = Fr(R, N) * Fr(R - 1, N - 1)
    o = opts(frac(v), [frac(Fr(R, N) ** 2), frac(Fr(R, N) * Fr(R - 1, N)), frac(Fr(R - 1, N - 1))])
    ex = f"P = {R}/{N} · {R-1}/{N-1} = <b>{frac(v)}</b>. Con reposición sería ({R}/{N})²."
    return Q("condicional", "Extracciones sin reposición", p, o, ex)

def co_independ(r):
    pa, pb = r.choice([Fr(1, 2), Fr(1, 3), Fr(2, 5), Fr(3, 4)]), r.choice([Fr(1, 4), Fr(2, 3), Fr(1, 5), Fr(3, 5)])
    p = f"A y B son sucesos independientes con P(A) = {frac(pa)} y P(B) = {frac(pb)}. ¿Cuál es P(A ∪ B)?"
    v = pa + pb - pa * pb
    o = opts(frac(v), [frac(pa + pb) if pa + pb <= 1 else frac(pa * pb + Fr(1, 10)), frac(pa * pb), frac(1 - pa * pb)])
    ex = f"Independientes: P(A∩B) = {frac(pa)}·{frac(pb)} = {frac(pa*pb)}. P(A∪B) = {frac(pa)} + {frac(pb)} − {frac(pa*pb)} = <b>{frac(v)}</b>."
    return Q("condicional", "Sucesos independientes", p, o, ex)

# ===================== COMBINATORIA =====================
def cb_perm(r):
    n = r.randint(4, 6)
    p = f"Una tienda quiere exhibir {n} zapatillas distintas en una vitrina, una al lado de la otra, y cambiar el orden cada día sin repetir. ¿Cuántos días puede hacerlo?"
    f = math.factorial(n)
    o = opts(fnum(f), [fnum(n * n), fnum(f // n), fnum(2 ** n)])
    ex = f"Permutación de {n} elementos: {n}! = <b>{fnum(f)}</b>."
    return Q("combinatoria", "Permutaciones", p, o, ex)

def cb_comb(r):
    n = r.randint(6, 10); k = r.choice([2, 3])
    v = math.comb(n, k)
    p = f"Hay {n} postulantes y se debe elegir una comisión de {k} personas (sin cargos). ¿Cuántas comisiones distintas se pueden formar?"
    o = opts(fnum(v), [fnum(math.perm(n, k)), fnum(n * k), fnum(math.comb(n, k + 1))])
    ex = f"No importa el orden: C({n},{k}) = {n}!/({k}!·{n-k}!) = <b>{fnum(v)}</b>. Con cargos sería {fnum(math.perm(n,k))}."
    return Q("combinatoria", "Combinaciones", p, o, ex)

def cb_var(r):
    n = r.randint(5, 9); k = r.choice([2, 3])
    v = math.perm(n, k)
    p = f"En una carrera corren {n} atletas. ¿De cuántas formas pueden repartirse {'oro y plata' if k==2 else 'oro, plata y bronce'}?"
    o = opts(fnum(v), [fnum(math.comb(n, k)), fnum(n ** k), fnum(n * k)])
    ex = f"Importa el orden y no se repite: {' · '.join(str(n - i) for i in range(k))} = <b>{fnum(v)}</b>."
    return Q("combinatoria", "Variaciones", p, o, ex)

def cb_binom(r):
    n = r.choice([3, 4, 5]); k = r.randint(1, n - 1)
    v = Fr(math.comb(n, k), 2 ** n)
    p = f"Al lanzar una moneda equilibrada {n} veces, ¿qué probabilidad hay de obtener exactamente {k} cara{'s' if k>1 else ''}?"
    o = opts(frac(v), [frac(Fr(1, 2 ** n)), frac(Fr(k, n)), frac(Fr(math.comb(n, k), 2 * n))])
    ex = f"Casos favorables C({n},{k}) = {math.comb(n,k)} de 2<sup>{n}</sup> = {2**n} totales: <b>{frac(v)}</b>."
    return Q("combinatoria", "Probabilidad con combinatoria", p, o, ex)

# ===================== MODELOS =====================
def mo_lineal(r):
    f0 = r.choice([800, 1000, 1200]); m = r.choice([300, 350, 400, 500]); km = r.randint(5, 15)
    tot = f0 + m * km
    p = f"Un taxi cobra {money(f0)} fijos más {money(m)} por kilómetro. Si un viaje costó {money(tot)}, ¿cuántos kilómetros recorrió?"
    o = opts(str(km), [str(tot // m), str(km + 2), str((tot + f0) // m)])
    ex = f"{f0} + {m}x = {tot} → {m}x = {tot - f0} → x = <b>{km}</b>."
    return Q("modelos", "Modelo afín", p, o, ex)

def mo_exp(r):
    V0 = r.choice([8000000, 10000000, 12000000]); d = r.choice([10, 20]); t = r.choice([2, 3])
    V = round(V0 * (1 - d / 100) ** t)
    p = f"Un auto de {money(V0)} pierde el {d}% de su valor cada año. ¿Qué expresión da su valor después de t años?"
    c = f"{money(V0)} · {fnum(1 - d/100, 2)}<sup>t</sup>"
    ds = [f"{money(V0)} · {fnum(d/100, 2)}<sup>t</sup>", f"{money(V0)} − {fnum(d/100, 2)}t", f"{money(V0)} · (1 − {fnum(d/100,2)}t)"]
    ex = f"Cada año queda el {100 - d}% del anterior: se multiplica por {fnum(1-d/100,2)} t veces. <b>{c}</b>."
    return Q("modelos", "Modelo exponencial", p, opts(c, ds), ex)

def mo_cuad(r):
    a = r.choice([1, 2, 5]); t = r.choice([2, 3, 4]); v = 2 * a * t
    h = -a * t * t + v * t
    p = f"La altura de un proyectil está dada por h(t) = {MINUS}{a if a>1 else ''}t<sup>2</sup> + {v}t (h en metros, t en segundos). ¿Cuál es la altura máxima?"
    o = opts(f"{h} m", [f"{t} m", f"{v} m", f"{2*h} m"])
    ex = f"El vértice está en t = −b/(2a) = {v}/{2*a} = {t} s. h({t}) = <b>{h} m</b>."
    return Q("modelos", "Modelo cuadrático", p, o, ex)

# ===================== SUFICIENCIA =====================
def su_precio(r):
    n = r.randint(2, 5); pr = r.choice([800, 1200, 1500, 2000])
    tipo = r.randint(0, 3)
    if tipo == 0:
        return QS(f"¿Cuánto cuesta un lápiz?<br><br>(1) {n} lápices iguales cuestan {money(n*pr)}.<br>(2) Un lápiz y una goma cuestan {money(pr + 500)}.", 0,
                  f"(1) sola: {money(n*pr)} ÷ {n} = {money(pr)}, alcanza. (2) sola no, porque falta el precio de la goma.")
    if tipo == 1:
        return QS(f"¿Cuánto cuesta una goma?<br><br>(1) Un lápiz y una goma cuestan {money(pr + 500)}.<br>(2) Un lápiz cuesta {money(pr)}.", 2,
                  "Cada una sola deja una incógnita libre. Juntas: goma = total − lápiz = $500.")
    if tipo == 2:
        return QS(f"¿Cuál es el valor de x?<br><br>(1) {n}x = {n*pr}<br>(2) x + {pr} = {2*pr}", 3,
                  f"(1) sola da x = {pr}. (2) sola también da x = {pr}. Cada una por sí sola.")
    return QS(f"¿Cuánto cuesta un cuaderno?<br><br>(1) Dos cuadernos y un lápiz cuestan {money(2*pr + 700)}.<br>(2) Un cuaderno cuesta más que un lápiz.", 4,
              "(1) tiene dos incógnitas. (2) es solo una desigualdad. Ni juntas determinan el precio.")

def su_geo(r):
    a = r.randint(3, 9); b = r.randint(3, 9)
    tipo = r.randint(0, 2)
    if tipo == 0:
        return QS(f"¿Cuál es el área de un rectángulo?<br><br>(1) Su largo mide {a} cm.<br>(2) Su perímetro mide {2*(a+b)} cm.", 2,
                  f"Solo con (1) falta el ancho. Solo con (2) hay muchos rectángulos. Juntas: ancho = {b} cm y área = {a*b} cm².")
    if tipo == 1:
        return QS(f"¿Cuál es el área de un cuadrado?<br><br>(1) Su lado mide {a} cm.<br>(2) Su diagonal mide {a}√2 cm.", 3,
                  f"Cada dato por sí solo da el lado ({a} cm) y por lo tanto el área.")
    return QS(f"¿Cuánto mide el radio de una circunferencia?<br><br>(1) Su perímetro es {2*a}π cm.<br>(2) Una cuerda mide {a} cm.", 0,
              f"(1) sola: 2πr = {2*a}π → r = {a}. (2) sola no basta: una cuerda no determina el radio.")

def su_signo(r):
    k = r.randint(2, 9)
    tipo = r.randint(0, 1)
    if tipo == 0:
        return QS(f"¿Es x positivo?<br><br>(1) x<sup>2</sup> = {k*k}<br>(2) x<sup>3</sup> = {k**3}", 1,
                  f"(1) da x = {k} o x = −{k}. (2) da x = {k}, que es positivo.")
    return QS(f"¿Cuál es el valor de x · y?<br><br>(1) x = {k}<br>(2) y = 2x", 2,
              f"Solo (1) no da y; solo (2) deja x libre. Juntas: y = {2*k} y x·y = {2*k*k}.")

PLAN_M2 = {
    "reales": [re_raices, re_racionalizar, re_clasificar], "financiera": [fi_compuesto, fi_simple_vs, fi_variacion, fi_cuota],
    "logaritmos": [lo_valor, lo_propiedades, lo_ecuacion, lo_crecimiento], "rectas": [rc_pendiente, rc_paralela, rc_distancia, rc_punto_medio],
    "funciones": [fu_inversa, fu_composicion, fu_potencia, fu_dominio], "trigfun": [tf_periodo, tf_valor],
    "trigrazones": [tr_razones, tr_altura], "homotecia": [ho_razon, ho_area], "circunferencia": [ci_angulos, ci_arco, ci_cuerdas],
    "esfera": [es_volumen, es_razon, es_cilindro], "dispersion": [di_desv, di_comparar, di_transform],
    "condicional": [co_tabla, co_sin_rep, co_independ], "combinatoria": [cb_perm, cb_comb, cb_var, cb_binom],
    "modelos": [mo_lineal, mo_exp, mo_cuad], "suficiencia": [su_precio, su_geo, su_signo],
}
