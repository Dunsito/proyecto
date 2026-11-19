"""Plantillas M1 al estilo de las PAES oficiales: situaciones de la vida diaria, preguntas que piden
la expresión que modela el problema y análisis de errores. Reemplazan a los ejercicios de cálculo directo.
Preguntas originales (no copiadas del DEMRE); la respuesta correcta va primero."""
from lib import *

def _fx(a, var="x"):
    """Coeficiente con su variable: 1x → x, −1x → −x."""
    if a == 1: return var
    if a == -1: return MINUS + var
    return f"{fnum(a)}{var}"

def lin(a, b, var="x"):
    """ax + b con formato."""
    s = _fx(a, var) if a else ""
    if b:
        if s: s += f" {'+' if b > 0 else MINUS} {fnum(abs(b))}"
        else: s = fnum(b)
    return s or "0"

# ===================== NÚMEROS =====================
def ent_compra(r):
    carne = r.choice([300, 400, 500, 600, 700, 800]); p100 = r.choice([800, 900, 1000, 1100, 1200])
    kg = r.choice([1, 1.5, 2]); pmedio = r.choice([1500, 2000, 2500, 3000, 3500])
    n = r.randint(2, 4); pu = r.choice([150, 200, 250, 300])
    tot = carne // 100 * p100 + int(kg * 2) * pmedio + n * pu
    item = r.choice(["champiñones", "tomates", "papas", "zapallo"])
    p = (f"Para preparar una receta, una persona necesita {carne} g de carne molida, {fnum(kg)} kg de {item} y {n} cebollas. "
         f"En la feria encuentra estos precios:{table(['Producto','Precio'], [['100 g de carne molida', money(p100)], [f'0,5 kg de {item}', money(pmedio)], ['1 cebolla', money(pu)]])}"
         f"¿Cuánto dinero necesita para comprar los ingredientes de la receta?")
    w1 = carne // 100 * p100 + int(kg) * pmedio + n * pu
    w2 = p100 + pmedio + pu
    w3 = carne * p100 // 1000 + int(kg * 2) * pmedio + n * pu
    o = opts(money(tot), [money(w1), money(w2), money(w3)], lambda k: money(tot + 500 * k))
    ex = (f"Carne: {carne} g son {carne//100} veces 100 g → {carne//100} · {money(p100)} = {money(carne//100*p100)}. "
          f"{item.capitalize()}: {fnum(kg)} kg son {int(kg*2)} veces 0,5 kg → {money(int(kg*2)*pmedio)}. Cebollas: {n} · {money(pu)} = {money(n*pu)}. "
          f"Total: <b>{money(tot)}</b>. El error típico es no fijarse en que los precios son por 100 g y por medio kilo.")
    return Q("enteros", "Problema con unidades", p, o, ex)

def ent_bencina(r):
    ab = r.choice([5, 8, 10, 12, 15]); bc = r.choice([15, 20, 25, 30, 35]); rend = r.choice([10, 12, 15])
    while (2 * (ab + bc)) % rend: ab = r.choice([5, 8, 10, 12, 15]); bc = r.choice([15, 20, 25, 30, 35])
    L = 2 * (ab + bc) // rend
    p = (f"Un auto recorre {ab} km para ir de la ciudad A a la ciudad B, y {bc} km para ir de la ciudad B a la ciudad C. "
         f"El auto rinde {rend} km por litro, es decir, recorre {rend} km con 1 litro de bencina. "
         f"¿Cuántos litros de bencina necesita para ir desde A hasta C <b>y volver</b>, pasando ambas veces por B?")
    o = opts(fnum(L), [fnum(Fr(ab + bc, rend)), fnum(Fr(2 * bc, rend)), fnum(L * 2)], lambda k: fnum(L + k))
    ex = f"Ida: {ab} + {bc} = {ab+bc} km. Ida y vuelta: {2*(ab+bc)} km. Con {rend} km por litro: {2*(ab+bc)} : {rend} = <b>{fnum(L)} litros</b>."
    return Q("enteros", "Problema de rendimiento", p, o, ex)

def ent_ahorro_modelo(r):
    a, b = r.choice([(3, 5), (2, 3), (3, 4), (4, 5), (5, 8)]); n = r.choice([6, 10, 12])
    resto = 1 - Fr(a, b)
    def e(q): return f"{frac(q)}M"
    p = (f"El sueldo líquido mensual de una persona es de $M. Todos los meses gasta {frac(Fr(a,b))} de su sueldo y ahorra el resto. "
         f"Si el sueldo se mantiene igual durante {n} meses, ¿qué expresión representa lo que ahorra, en pesos, en ese período?")
    o = opts(e(resto * n), [e(Fr(a, b) * n), e(resto), e(resto + n)], lambda k: e(resto * n + k))
    ex = f"Cada mes ahorra 1 − {frac(Fr(a,b))} = {frac(resto)} de M. En {n} meses: {n} · {frac(resto)}M = <b>{frac(resto*n)}M</b>."
    return Q("enteros", "Modelar con fracciones", p, o, ex)

def por_modelo_desc(r):
    d1, d2 = r.sample([10, 15, 20, 25, 30, 40], 2); P = r.choice([20000, 25000, 30000, 40000])
    f1, f2 = fnum(Fr(100 - d1, 100)), fnum(Fr(100 - d2, 100)); g1, g2 = fnum(Fr(d1, 100)), fnum(Fr(d2, 100))
    p = (f"Una tienda vendía un producto a {money(P)}. Primero rebajó su precio en un {d1}% y, como aun así no se vendía, "
         f"rebajó un {d2}% el precio <b>ya rebajado</b>. ¿Qué expresión representa el precio final del producto, en pesos?")
    o = [f"{f1} · {f2} · {fnum(P)}", f"{g1} · {g2} · {fnum(P)}", f"({g1} + {g2}) · {fnum(P)}", f"(1 − {fnum(Fr(d1+d2,100))}) · {fnum(P)}"]
    ex = (f"Bajar un {d1}% es pagar el {100-d1}%: multiplicar por {f1}. Luego bajar un {d2}% es multiplicar por {f2}. "
          f"Precio final: <b>{f1} · {f2} · {fnum(P)}</b> = {money(P*(100-d1)*(100-d2)//10000)}. Los descuentos sucesivos no se suman.")
    return Q("porcentaje", "Modelar descuentos sucesivos", p, o, ex)

def por_anterior(r):
    pct = r.choice([2.5, 4, 5, 8, 10, 12.5]); base = r.choice([400, 800, 1200, 2000, 3000])
    if (base * pct) % 100: return por_anterior(r)
    nuevo = base + base * pct / 100
    tema = r.choice([("usuarios de una aplicación", "miles"), ("visitantes de un parque nacional", "miles"), ("pasajeros de un aeropuerto", "miles")])
    p = (f"La cantidad de {tema[0]} fue de {fnum(nuevo)} mil este año, lo que representa un aumento de {fnum(pct)}% respecto del año anterior. "
         f"¿Qué expresión permite calcular la cantidad, en {tema[1]}, del año anterior?")
    k = fnum(100 + pct)
    o = [f"{fnum(nuevo)} · 100 : {k}", f"{fnum(nuevo)} · {k} : 100", f"{fnum(nuevo)} − {fnum(pct)}", f"{fnum(nuevo)} · {fnum((100-pct)/100)}"]
    ex = (f"Si x es la cantidad anterior, x aumentada en {fnum(pct)}% es {k}% de x: {fnum((100+pct)/100)} · x = {fnum(nuevo)}. "
          f"Entonces x = <b>{fnum(nuevo)} · 100 : {k}</b> = {fnum(base)}. Restar el {fnum(pct)}% al valor nuevo no sirve, porque el porcentaje se calculó sobre el valor anterior.")
    return Q("porcentaje", "Porcentaje: valor anterior", p, o, ex)

def pot_archivos(r):
    a = r.choice([2, 3, 4]); ea = r.choice([5, 6, 7]); m = r.choice([2, 3]); eb = r.choice([10, 11, 12])
    if a * m >= 10: return pot_archivos(r)
    e = eb - ea
    def sci(c, e): return f"{c} · 10<sup>{fnum(e)}</sup>"
    p = (f"Una foto ocupa {a} · 10<sup>{ea}</sup> bytes en la memoria de un celular. Un disco duro tiene {sci(fnum(a*m), eb)} bytes libres. "
         f"¿Cuántas fotos como esa caben, como máximo, en el espacio libre del disco?")
    o = opts(sci(fnum(m), e), [sci(fnum(m), eb + ea), sci(fnum(m), ea - eb), sci(fnum(a * m * a), eb + ea)], lambda k: sci(fnum(m), e + k))
    ex = f"Se divide: ({a*m} · 10<sup>{eb}</sup>) : ({a} · 10<sup>{ea}</sup>) = {m} · 10<sup>{eb}−{ea}</sup> = <b>{sci(fnum(m), e)}</b>. Al dividir potencias de igual base, los exponentes se restan."
    return Q("potencias", "Notación científica en contexto", p, o, ex)

def pot_terrenos(r):
    k = r.choice([2, 3, 5]); a, b = r.sample([1, 2, 3, 4, 5], 2)
    A, B = a * a * k, b * b * k
    p = (f"Dos terrenos tienen forma cuadrada. Uno tiene un área de {A} m² y el otro, de {B} m². "
         f"Si se ponen uno al lado del otro, como muestra la figura, ¿cuánto mide el largo total, en metros?"
         + svg(260, 90, f'<rect x="20" y="{80-12*a}" width="{12*a}" height="{12*a}" fill="none" stroke="currentColor"/>'
               f'<rect x="{20+12*a}" y="{80-12*b}" width="{12*b}" height="{12*b}" fill="none" stroke="currentColor"/>'
               f'<text x="{20+6*a}" y="{86}" font-size="9" text-anchor="middle">{A} m²</text><text x="{20+12*a+6*b}" y="86" font-size="9" text-anchor="middle">{B} m²</text>',
               "Dos cuadrados uno al lado del otro"))
    o = opts(f"{a+b}{root(k)}", [root(A + B), f"{a*b}{root(k)}", f"{a+b}{root(2*k)}"], lambda j: f"{a+b+j}{root(k)}")
    ex = f"El lado de cada cuadrado es la raíz de su área: {root(A)} = {a}{root(k)} y {root(B)} = {b}{root(k)}. Largo total: {a}{root(k)} + {b}{root(k)} = <b>{a+b}{root(k)} m</b>. Ojo: {root(A)} + {root(B)} no es {root(A+B)}."
    return Q("potencias", "Raíces en contexto", p, o, ex)

def pot_error(r):
    b = r.choice([2, 3, 5]); m, n = r.randint(2, 5), r.randint(2, 4); q = r.randint(1, 3)
    res = m * n - q
    k = r.choice([1, 2, 3])
    ini = f"({sup(b,m)})<sup>{n}</sup> : {sup(b,q)}"
    if k == 1:
        shown = [f"{sup(b, m+n)} : {sup(b,q)}", sup(b, m + n - q), fnum(b ** (m + n - q))]; why = f"Una potencia de potencia multiplica los exponentes: ({sup(b,m)})<sup>{n}</sup> = {sup(b,m*n)}, no {sup(b,m+n)}."
    elif k == 2:
        if q == 1 or (m * n) % q: return pot_error(r)
        shown = [f"{sup(b, m*n)} : {sup(b,q)}", sup(b, m * n // q), fnum(b ** (m * n // q))]; why = "Al dividir potencias de igual base los exponentes se <b>restan</b>, no se dividen."
    else:
        shown = [f"{sup(b, m*n)} : {sup(b,q)}", sup(b, res), fnum(b * res)]; why = f"{sup(b,res)} no es {b} · {res}: la potencia es una multiplicación repetida."
    if len(set(shown)) < 3: return pot_error(r)
    lines = f"<li><b>Inicio:</b> {ini}</li>" + "".join(f"<li><b>Paso {i}:</b> = {x}</li>" for i, x in enumerate(shown, 1))
    p = f"Una persona calculó el valor de una expresión paso a paso y cometió un error. ¿En qué paso cometió el <b>primer error</b>?<ol class=\"steps-q\">{lines}</ol>"
    o = [f"En el Paso {k}"] + [f"En el Paso {i}" for i in (1, 2, 3) if i != k] + ["No cometió errores"]
    ex = f"{why} Lo correcto: {ini} = {sup(b,m*n)} : {sup(b,q)} = <b>{sup(b,res)}</b>."
    return Q("potencias", "Análisis de error", p, o[:4], ex)

# ===================== ÁLGEBRA =====================
def exp_cinta(r):
    a, b, c, d = r.randint(2, 4), r.randint(1, 6), r.randint(1, 3), r.randint(1, 9)
    per_x, per_k = 2 * (a + c), 2 * (b - d)
    e = per_x + r.choice([4, 6, 8, 10]); f = per_k + r.choice([10, 15, 20, 30])
    sx, sk = e - per_x, f - per_k
    p = (f"Una pista de baile rectangular mide ({lin(a,b)}) metros de largo y ({lin(c,-d)}) metros de ancho. "
         f"Se tienen ({lin(e,f)}) metros de cinta luminosa para marcar todo el borde de la pista. "
         f"¿Cuántos metros de cinta sobran después de marcar el borde?")
    o = opts(f"({lin(sx,sk)}) metros", [f"({lin(e-(a+c), f-(b-d))}) metros", f"({lin(sx, f-2*(b+d))}) metros", f"({lin(e+per_x, f+per_k)}) metros"],
             lambda k: f"({lin(sx, sk+5*k)}) metros")
    ex = (f"Perímetro: 2({lin(a,b)}) + 2({lin(c,-d)}) = {lin(per_x, per_k)}. "
          f"Sobra: ({lin(e,f)}) − ({lin(per_x,per_k)}) = <b>{lin(sx,sk)}</b> metros. Errores típicos: sumar solo largo + ancho, o no cambiar el signo al restar.")
    return Q("expresiones", "Expresiones en contexto", p, o, ex)

def exp_costo(r):
    ai, bi = r.choice([800, 1000, 1200, 1500]), r.choice([400000, 600000, 800000])
    ac, bc = r.choice([200, 250, 300, 400]), r.choice([100000, 150000, 200000])
    ag, bg = ai - ac, bi - bc
    p = (f"El ingreso I y la ganancia G de una empresa, en pesos, dependen de la cantidad x de artículos que produce:"
         f"<ul><li>Ingreso: I(x) = {lin(ai, bi)}</li><li>Ganancia: G(x) = {lin(ag, bg)}</li></ul>"
         f"Si la ganancia se calcula como G(x) = I(x) − C(x), donde C es el costo, ¿cuál es la función de costo?")
    o = [f"C(x) = {lin(ac, bc)}", f"C(x) = {lin(ac, -bc)}", f"C(x) = {lin(ai+ag, bi+bg)}", f"C(x) = {lin(-ac, bc)}"]
    ex = f"Despejando: C(x) = I(x) − G(x) = ({lin(ai,bi)}) − ({lin(ag,bg)}) = <b>{lin(ac,bc)}</b>. Hay que restar ambos términos de G."
    return Q("expresiones", "Modelar con expresiones", p, o, ex)

def exp_plaza(r):
    a, b = r.choice([2, 3]), r.randint(1, 6); w = r.randint(1, 3)
    # plaza cuadrada de lado (ax + b); se le saca un camino… → área = (ax+b)²
    A2, AB, B2 = a * a, 2 * a * b, b * b
    def poly(p2, p1, p0): return f"{fnum(p2)}x² + {fnum(p1)}x + {fnum(p0)}"
    p = (f"Una plaza tiene forma cuadrada y cada uno de sus lados mide ({lin(a,b)}) metros. "
         f"¿Qué expresión representa el área de la plaza, en metros cuadrados?")
    o = [poly(A2, AB, B2), f"{fnum(A2)}x² + {fnum(B2)}", poly(A2, a * b, B2), f"{fnum(4*a)}x + {fnum(4*b)}"]
    ex = f"Área del cuadrado: lado². ({lin(a,b)})² = ({fnum(a)}x)² + 2 · {fnum(a)}x · {b} + {b}² = <b>{poly(A2,AB,B2)}</b>. {fnum(4*a)}x + {fnum(4*b)} sería el perímetro."
    return Q("expresiones", "Productos notables en contexto", p, o, ex)

def ecu_presupuesto(r):
    fijo = r.choice([15000, 20000, 25000]); hora = r.choice([6000, 7000, 8000, 9000]); B = r.choice([80000, 90000, 100000, 120000])
    h = (B - fijo) // hora
    if (B - fijo) % hora == 0: return ecu_presupuesto(r)
    p = (f"Un electricista cobra {money(fijo)} por la visita más {money(hora)} por cada hora de trabajo. "
         f"Una familia tiene un presupuesto de {money(B)}. ¿Cuál es la <b>máxima</b> cantidad de horas completas que puede contratar sin pasarse del presupuesto?")
    o = opts(fnum(h), [fnum(h + 1), fnum(B // hora), fnum((B + fijo) // hora)], lambda k: fnum(h - k))
    ex = f"{fnum(fijo)} + {fnum(hora)}x ≤ {fnum(B)} → {fnum(hora)}x ≤ {fnum(B-fijo)} → x ≤ {fnum(Fr(B-fijo,hora))}. Como deben ser horas completas: <b>{h}</b>."
    return Q("ecuaciones", "Inecuación en contexto", p, o, ex)

def ecu_dinero(r):
    a, b = r.choice([(1, 3), (1, 4), (2, 5), (1, 2)]); c, d = r.choice([(1, 2), (1, 3), (2, 3), (1, 4)])
    queda = r.choice([6000, 8000, 9000, 12000, 15000])
    x = Fr(queda) / ((1 - Fr(a, b)) * (1 - Fr(c, d)))
    if x.denominator != 1: return ecu_dinero(r)
    x = int(x)
    p = (f"Antonia gastó {frac(Fr(a,b))} de su dinero en un libro y luego {frac(Fr(c,d))} <b>de lo que le quedaba</b> en una polera. "
         f"Al final le quedaron {money(queda)}. ¿Cuánto dinero tenía al principio?")
    w = Fr(queda) / (1 - Fr(a, b) - Fr(c, d)) if 1 - Fr(a, b) - Fr(c, d) > 0 else Fr(queda * 3)
    o = opts(money(x), [money(int(w)) if w.denominator == 1 else money(x + 3000), money(int(queda / (1 - Fr(a, b)))) if (queda / (1 - Fr(a,b))).denominator == 1 else money(x - 3000), money(queda * 2)], lambda k: money(x + 1000 * k))
    ex = (f"Después del libro le queda {frac(1-Fr(a,b))} del total; después de la polera, {frac(1-Fr(c,d))} de eso: {frac((1-Fr(a,b))*(1-Fr(c,d)))} del total. "
          f"Si {frac((1-Fr(a,b))*(1-Fr(c,d)))} de x = {money(queda)}, entonces x = <b>{money(x)}</b>.")
    return Q("ecuaciones", "Ecuación con fracciones en contexto", p, o, ex)

def sis_modelo(r):
    pa, pn = r.choice([(5000, 3000), (6000, 3500), (4500, 2500), (8000, 5000)]); n = r.randint(40, 90); a = r.randint(10, n - 10)
    tot = a * pa + (n - a) * pn
    p = (f"En un cine, la entrada de adulto cuesta {money(pa)} y la de niño, {money(pn)}. En una función se vendieron {n} entradas y se recaudaron {money(tot)}. "
         f"Si x es la cantidad de entradas de adulto e y la de niño, ¿qué sistema permite calcular cuántas entradas de cada tipo se vendieron?")
    S = lambda e1, e2: f"<span class=\"sist\">{e1}<br>{e2}</span>"
    o = [S(f"x + y = {n}", f"{fnum(pa)}x + {fnum(pn)}y = {fnum(tot)}"), S(f"x + y = {fnum(tot)}", f"{fnum(pa)}x + {fnum(pn)}y = {n}"),
         S(f"x + y = {n}", f"{fnum(pn)}x + {fnum(pa)}y = {fnum(tot)}"), S(f"{fnum(pa)}x = {fnum(pn)}y", f"x + y = {n}")]
    ex = f"Una ecuación cuenta entradas (x + y = {n}) y la otra cuenta dinero: cada adulto aporta {money(pa)} y cada niño {money(pn)}, así que {fnum(pa)}x + {fnum(pn)}y = {fnum(tot)}. (Resolviendo: {a} adultos y {n-a} niños.)"
    return Q("sistemas", "Plantear un sistema", p, o, ex)

def cua_area(r):
    w = r.randint(4, 12); k = r.randint(2, 8); A = w * (w + k)
    p = (f"El largo de un huerto rectangular mide {k} metros más que su ancho, y su área es de {A} m². "
         f"¿Cuánto mide el ancho del huerto?")
    o = opts(f"{w} m", [f"{w+k} m", f"{fnum(Fr(A, 2))} m" if A % 2 == 0 else f"{A} m", f"{A // (k+2)} m" if A // (k + 2) not in (w, w + k) else f"{w+1} m"], lambda j: f"{w + j + 1} m")
    ex = f"Si el ancho es x, el largo es x + {k}: x(x + {k}) = {A} → x² + {k}x − {A} = 0 → (x − {w})(x + {w+k}) = 0. La medida positiva es <b>{w} m</b> (el largo mide {w+k} m)."
    return Q("cuadratica", "Ecuación cuadrática en contexto", p, o, ex)

def cua_suelo(r):
    v = r.choice([10, 15, 20, 25, 30]); t = v // 5
    p = (f"Una pelota se lanza verticalmente hacia arriba desde el suelo. Su altura, en metros, a los t segundos está dada por "
         f"h(t) = −5t² + {v}t. ¿Después de cuántos segundos la pelota vuelve a tocar el suelo?")
    o = opts(f"{fnum(t)} s", [f"{fnum(Fr(t,2))} s", f"{fnum(v)} s", f"{fnum(v*v//20)} s"], lambda k: f"{fnum(t+k)} s")
    ex = f"Toca el suelo cuando h(t) = 0: −5t² + {v}t = 0 → t(−5t + {v}) = 0 → t = 0 (el lanzamiento) o t = <b>{t} s</b>. {fnum(Fr(t,2))} s es cuando alcanza la altura máxima."
    return Q("cuadratica", "Función cuadrática en contexto", p, o, ex)
