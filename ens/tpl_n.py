"""Plantillas del eje Números: enteros y racionales, porcentaje, potencias y raíces."""
from lib import *

# ===================== ENTEROS, FRACCIONES Y DECIMALES =====================
def ent_operaciones(r):
    while True:
        a = r.randint(-12, -2); b = r.randint(2, 6); c = r.randint(3, 9); d = r.randint(c + 2, c + 8); e = r.choice([2, 3])
        if (b * (c - d)) % e == 0 and ((a - b) * (c - d)) % e == 0: break
    val = a - b * (c - d) // e
    ltr = (a - b) * (c - d) // e
    p = f"¿Cuál es el valor de <b>{fnum(a)} − {b} · ({c} − {d}) : {e}</b>?"
    o = opts(fnum(val), [fnum(ltr), fnum(a + b * (c - d) // e), fnum(-val)], lambda k: fnum(val + 2 * k))
    ex = f"Primero el paréntesis: {c} − {d} = {fnum(c-d)}. Después multiplicación y división de izquierda a derecha: {b} · ({fnum(c-d)}) : {e} = {fnum(b*(c-d)//e)}. Al final la resta: {fnum(a)} − ({fnum(b*(c-d)//e)}) = <b>{fnum(val)}</b>."
    return Q("enteros", "Orden de las operaciones", p, o, ex)

def ent_fracciones(r):
    while True:
        b, d = r.sample([2, 3, 4, 5, 6, 8], 2); a = r.randint(1, b - 1); c = r.randint(1, d - 1)
        e = r.randint(2, 5); f = r.choice([2, 3, 4, 5, 6])
        if math.gcd(e, f) == 1 and e != f: break
    s = Fr(a, b) + Fr(c, d); res = s / Fr(e, f)
    wrong1 = Fr(a + c, b + d) / Fr(e, f); wrong2 = s * Fr(e, f); wrong3 = Fr(a + c, b * d) / Fr(e, f)
    p = f"¿Cuál es el resultado de <b>({frac(Fr(a,b))} + {frac(Fr(c,d))}) : {frac(Fr(e,f))}</b>?"
    o = opts(frac(res), [frac(wrong2), frac(wrong1), frac(wrong3)], lambda k: frac(res + Fr(k, 2)))
    ex = f"Suma con común denominador: {frac(Fr(a,b))} + {frac(Fr(c,d))} = {frac(s)}. Dividir es multiplicar por el inverso: {frac(s)} · {frac(Fr(f,e))} = <b>{frac(res)}</b>."
    return Q("enteros", "Operatoria con fracciones", p, o, ex)

def ent_temperatura(r):
    city = r.choice(["Punta Arenas", "Calama", "Coyhaique", "Chillán", "Los Andes"])
    t0 = r.randint(-6, -1); up = r.randint(6, 14); down = r.randint(3, 11); up2 = r.randint(1, 5)
    t = t0 + up - down + up2
    p = (f"En {city}, a las 7:00 la temperatura era {fnum(t0)} °C. Hasta el mediodía subió {up} °C, en la tarde bajó {down} °C "
         f"y en la noche subió {up2} °C. ¿Cuál era la temperatura en la noche?")
    o = opts(f"{fnum(t)} °C", [f"{fnum(-t0 + up - down + up2)} °C", f"{fnum(t0 + up + down + up2)} °C", f"{fnum(t0 - up + down - up2)} °C"], lambda k: f"{fnum(t + k + 1)} °C")
    ex = f"{fnum(t0)} + {up} − {down} + {up2} = <b>{fnum(t)} °C</b>. Subir suma y bajar resta, partiendo desde un número negativo."
    return Q("enteros", "Números enteros en contexto", p, o, ex)

def ent_resto(r):
    a, b = r.choice([(1, 4), (1, 3), (2, 5), (1, 5), (3, 10)])
    c, d = r.choice([(2, 5), (1, 3), (1, 2), (3, 4), (2, 3)])
    sueldo = r.choice([600000, 720000, 840000, 900000, 960000, 1200000])
    resto1 = 1 - Fr(a, b); comida = resto1 * Fr(c, d); queda = resto1 - comida
    if (sueldo * queda).denominator != 1 or (sueldo*Fr(a,b)).denominator!=1: return ent_resto(r)
    p = (f"Camila gana {money(sueldo)} al mes. Usa {frac(Fr(a,b))} de su sueldo en arriendo y {frac(Fr(c,d))} <b>de lo que le queda</b> en comida. "
         f"¿Cuánto dinero le sobra después de esos dos gastos?")
    w1 = sueldo * (1 - Fr(a, b) - Fr(c, d)); w2 = sueldo * comida; w3 = sueldo * resto1
    o = opts(money(int(sueldo * queda)), [money(int(w1)) if w1 > 0 else money(int(w2 + 10000)), money(int(w2)), money(int(w3))], lambda k: money(int(sueldo * queda) + 10000 * k))
    ex = (f"Arriendo: {frac(Fr(a,b))} de {money(sueldo)} = {money(int(sueldo*Fr(a,b)))}; le quedan {money(int(sueldo*resto1))}. "
          f"Comida: {frac(Fr(c,d))} de {money(int(sueldo*resto1))} = {money(int(sueldo*comida))}. Le sobran <b>{money(int(sueldo*queda))}</b>. "
          f"El error típico es restar {frac(Fr(c,d))} del sueldo total.")
    return Q("enteros", "Fracción de una fracción", p, o, ex)

def ent_ordenar(r):
    while True:
        vals = [Fr(r.randint(1, 9), r.choice([4, 5, 8])), Fr(r.randint(11, 39), 40), Fr(r.choice([2, 3, 5, 7]), r.choice([3, 6, 9])), Fr(r.randint(1, 99), 100)]
        if len(set(vals)) == 4 and all(0 < v < 1 for v in vals): break
    names = ["p", "q", "r", "s"]
    shows = [frac(vals[0]), fnum(float(vals[1]), 3), frac(vals[2]), fnum(float(vals[3]), 2)]
    order = sorted(range(4), key=lambda i: vals[i])
    correct = " &lt; ".join(names[i] for i in order)
    cands = []
    for perm in ([order[1], order[0], order[2], order[3]], [order[0], order[2], order[1], order[3]], list(reversed(order)), [order[3], order[0], order[1], order[2]]):
        cands.append(" &lt; ".join(names[i] for i in perm))
    p = f"Si <b>p = {shows[0]}</b>, <b>q = {shows[1]}</b>, <b>r = {shows[2]}</b> y <b>s = {shows[3]}</b>, ¿cuál es el orden correcto de menor a mayor?"
    o = opts(correct, cands)
    ex = "Pasa todo a decimal: " + ", ".join(f"{n} = {fnum(round(float(v), 4), 4)}" for n, v in zip(names, vals)) + f". De menor a mayor: <b>{correct}</b>."
    return Q("enteros", "Ordenar racionales", p, o, ex)

def rawfrac(n, d):
    sign = MINUS if n < 0 else ""
    return f'{sign}<span class="fr"><span>{abs(n)}</span><span>{d}</span></span>'

def ent_error(r):
    a, b = r.choice([(2, 3), (3, 4), (2, 5), (5, 6)]); c, d = r.choice([(1, 2), (3, 5), (1, 4)])
    if b == d: d = 2 if b != 2 else 4
    e = r.randint(2, 4); l = math.lcm(b, d)
    s = Fr(a, b) - Fr(c, d) * e
    n1, n2 = a * l // b, c * e * l // d
    k = r.choice([1, 2, 3])
    ini = f"{frac(Fr(a,b))} − {rawfrac(c,d)} · {e}"
    if k == 1:
        diff = Fr(a, b) - Fr(c, d)
        shown = [f"({frac(diff)}) · {e}", rawfrac(diff.numerator * e, diff.denominator), frac(diff * e)]
        why = "Restó antes de multiplicar: primero se multiplica " + rawfrac(c, d) + f" · {e}."
    elif k == 2:
        shown = [f"{frac(Fr(a,b))} − {rawfrac(c*e,d)}", f"{rawfrac(a,l)} − {rawfrac(c*e,l)}", rawfrac(a - c * e, l)]
        why = f"Al pasar a denominador {l} no amplificó los numeradores."
    else:
        shown = [f"{frac(Fr(a,b))} − {rawfrac(c*e,d)}", f"{rawfrac(n1,l)} − {rawfrac(n2,l)}", rawfrac(n1 - n2, 2 * l)]
        why = "Al restar fracciones de igual denominador sumó los denominadores: el denominador se mantiene."
    lines = f"<li><b>Inicio:</b> {ini}</li>" + "".join(f"<li><b>Paso {i}:</b> = {x}</li>" for i, x in enumerate(shown, 1))
    p = f"Martín resolvió el siguiente ejercicio paso a paso. ¿En qué paso cometió el <b>primer error</b>?<ol class=\"steps-q\">{lines}</ol>"
    where = f"Paso {k}"
    o = [where] + [f"Paso {i}" for i in (1, 2, 3) if i != k] + ["No cometió errores"]
    ex = f"{why} Lo correcto: {ini} = {frac(Fr(a,b))} − {rawfrac(c*e,d)} = {rawfrac(n1,l)} − {rawfrac(n2,l)} = <b>{frac(s)}</b>."
    return Q("enteros", "Análisis de error", p, o, ex)

def ent_aprox(r):
    from decimal import Decimal, ROUND_HALF_UP, ROUND_DOWN
    while True:
        x = Decimal(r.randint(1, 30)) + Decimal(r.randint(1001, 9999)) / Decimal(10000)
        x = x.quantize(Decimal("0.001"))
        red = x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP); tru = x.quantize(Decimal("0.01"), rounding=ROUND_DOWN)
        if red != tru: break
    d3 = str(x).split(".")[1][2]
    p = f"Al <b>redondear a la centésima</b> el número {fnum(float(x),3)}, ¿qué número se obtiene?"
    o = opts(fnum(float(red)), [fnum(float(tru)), fnum(float(x.quantize(Decimal('0.1'), rounding=ROUND_HALF_UP))), fnum(float(red + Decimal('0.01')))], lambda k: fnum(float(red) + 0.1 * k))
    ex = f"La centésima es la segunda cifra decimal. La cifra que sigue es {d3}, que es 5 o más, así que la centésima sube: <b>{fnum(float(red))}</b>. Truncar daría {fnum(float(tru))}."
    return Q("enteros", "Aproximación por redondeo", p, o, ex)

def ent_afirmaciones(r):
    pool = [("El producto de dos números negativos es positivo.", True),
            ("La suma de dos números negativos puede ser positiva.", False),
            ("Todo número entero es racional.", True),
            (f"{frac(Fr(2,3))} es mayor que 0,6.", True),
            (f"{frac(Fr(3,7))} es mayor que 0,5.", False),
            ("El inverso multiplicativo de −4 es 4.", False),
            ("Entre dos números racionales siempre hay otro número racional.", True),
            ("0,25 es igual a " + frac(Fr(1, 4)) + ".", True),
            ("El cuociente entre un número positivo y uno negativo es positivo.", False)]
    while True:
        st = r.sample(pool, 3)
        if any(v for _, v in st): break
    html, o = combo_q(r, st)
    ex = " ".join(f"<b>{rr})</b> {'Verdadera' if v else 'Falsa'}." for rr, (_, v) in zip(["I", "II", "III"], st)) + f" Respuesta: <b>{o[0]}</b>."
    return Q("enteros", "¿Cuál es verdadera?", f"Considera las siguientes afirmaciones:{html}¿Cuál(es) es (son) verdadera(s)?", o, ex)

def ent_precio(r):
    kg = r.choice([1.5, 2.5, 0.75, 1.25, 3.5]); precio = r.choice([1880, 2480, 3200, 4600, 1280])
    pan = r.choice([0.5, 1.5, 2]); ppan = r.choice([2200, 2600, 1800])
    total = kg * precio + pan * ppan; pago = 20000 if total < 20000 else 30000
    vuelto = pago - total
    p = (f"En la feria, Rosa compra {fnum(kg)} kg de paltas a {money(precio)} el kilo y {fnum(pan)} kg de pan a {money(ppan)} el kilo. "
         f"Si paga con {money(pago)}, ¿cuánto recibe de vuelto?")
    o = opts(money(round(vuelto)), [money(round(pago - kg * precio - ppan)), money(round(total)), money(round(pago - (kg + pan) * precio))], lambda k: money(round(vuelto) + 100 * k))
    ex = f"Paltas: {fnum(kg)} · {money(precio)} = {money(round(kg*precio))}. Pan: {fnum(pan)} · {money(ppan)} = {money(round(pan*ppan))}. Total {money(round(total))}; vuelto: {money(pago)} − {money(round(total))} = <b>{money(round(vuelto))}</b>."
    return Q("enteros", "Decimales en contexto", p, o, ex)

def ent_decimal_frac(r):
    a = r.choice([Fr(1, 4), Fr(3, 4), Fr(1, 5), Fr(2, 5), Fr(3, 8), Fr(1, 8)])
    digit = r.choice([3, 6]); b = Fr(digit, 9)
    dec = fnum(float(a), 3); per = f'0,<span class="ov">{digit}</span>'
    res = a + b
    o = opts(frac(res), [frac(a + Fr(digit, 10)), frac(a * b), frac(Fr(res.numerator + 1, res.denominator))], lambda k: frac(res + Fr(k, 12)))
    p = f"¿Cuál es el valor de <b>{dec} + {per}</b> expresado como fracción?"
    ex = f"{dec} = {frac(a)} y {per} = <span class=\"fr\"><span>{digit}</span><span>9</span></span> = {frac(b)} (un periódico de una cifra es esa cifra sobre 9). Suma: <b>{frac(res)}</b>. El error común es usar 0,{digit} en vez del periódico."
    return Q("enteros", "Decimales periódicos", p, o, ex)

ENTEROS = [ent_operaciones, ent_fracciones, ent_temperatura, ent_resto, ent_ordenar, ent_error, ent_aprox, ent_afirmaciones, ent_precio, ent_decimal_frac]

# ===================== PORCENTAJE =====================
def por_descuento(r):
    precio = r.choice([24990, 39990, 59990, 89990, 129990, 15990]); d = r.choice([15, 20, 25, 30, 35, 40])
    final = precio * (100 - d) / 100
    p = f"Unas zapatillas cuestan {money(precio)} y tienen un {d}% de descuento. ¿Cuánto se paga por ellas?"
    o = opts(money(round(final)), [money(round(precio * d / 100)), money(round(precio - d * 100)), money(round(precio * (100 + d) / 100))], lambda k: money(round(final) + 1000 * k))
    ex = f"Con {d}% de descuento se paga el {100-d}%: {money(precio)} · {fnum((100-d)/100)} = <b>{money(round(final))}</b>."
    return Q("porcentaje", "Descuento", p, o, ex)

def por_sucesivo(r):
    a = r.choice([10, 20, 25, 30, 40, 50]); b = r.choice([10, 20, 25, 30, 40, 50])
    f = (100 + a) * (100 - b) / 100
    net = round(f - 100, 2)
    desc = "aumenta" if net > 0 else ("disminuye" if net < 0 else "se mantiene")
    def txt(n):
        return "No varía" if n == 0 else (f"Aumenta un {fnum(n)}%" if n > 0 else f"Disminuye un {fnum(-n)}%")
    p = f"El precio de un producto sube un {a}% y luego baja un {b}%. Respecto del precio original, el precio final:"
    o = opts(txt(net), [txt(a - b), txt(round(b - a + 0.0, 2)) if a != b else "Aumenta un 1%", txt(round(-net, 2)) if net else "Disminuye un 5%"], lambda k: txt(net + 5 * k))
    ex = f"Factores: subir {a}% es ·{fnum(1+a/100)} y bajar {b}% es ·{fnum(1-b/100)}. {fnum(1+a/100)} · {fnum(1-b/100)} = {fnum(f/100,4)}, o sea <b>{txt(net).lower()}</b>. Los porcentajes no se restan directamente."
    return Q("porcentaje", "Cambios sucesivos", p, o, ex)

def por_que_porcentaje(r):
    tot = r.choice([40, 50, 80, 120, 160, 200, 250]); pct = r.choice([5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 65, 70, 75])
    part = tot * pct // 100
    if tot * pct % 100: return por_que_porcentaje(r)
    p = f"En una encuesta a {tot} estudiantes de un liceo, {part} dijeron que se irán a estudiar fuera de su región. ¿Qué porcentaje del total representan?"
    o = opts(f"{pct}%", [f"{fnum(round(tot/part,1))}%", f"{100-pct}%", f"{part}%"], lambda k: f"{pct+5*k}%")
    ex = f"{part} de {tot} = {part}/{tot} = {fnum(part/tot)} = <b>{pct}%</b>."
    return Q("porcentaje", "¿Qué porcentaje es?", p, o, ex)

def por_original(r):
    d = r.choice([20, 25, 40, 50, 30]); final = r.choice([36000, 45000, 60000, 72000, 84000, 90000])
    orig = final * 100 / (100 - d)
    if orig != int(orig): return por_original(r)
    p = f"Después de un descuento del {d}%, un chaleco cuesta {money(final)}. ¿Cuál era su precio antes del descuento?"
    o = opts(money(int(orig)), [money(round(final * (100 + d) / 100)), money(final + d * 1000), money(round(final * d / 100 + final - 1000))], lambda k: money(int(orig) + 2000 * k))
    ex = f"{money(final)} es el {100-d}% del precio original: precio = {money(final)} : {fnum((100-d)/100)} = <b>{money(int(orig))}</b>. Sumarle el {d}% al precio final es un error común."
    return Q("porcentaje", "Precio original", p, o, ex)

def por_iva(r):
    neto = r.choice([10000, 25000, 40000, 50000, 80000, 120000]); total = round(neto * 1.19)
    if r.random() < 0.5:
        p = f"Un servicio tiene un valor neto de {money(neto)}. Si se le agrega el IVA de 19%, ¿cuál es el precio total?"
        o = opts(money(total), [money(round(neto * 0.19)), money(round(neto * 0.81)), money(neto + 19)], lambda k: money(total + 1000 * k))
        ex = f"Total = neto · 1,19 = {money(neto)} · 1,19 = <b>{money(total)}</b>."
    else:
        p = f"Una boleta muestra un total de {money(total)}, que incluye el IVA de 19%. ¿Cuál es el valor neto, sin IVA?"
        o = opts(money(neto), [money(round(total * 0.81)), money(round(total * 1.19)), money(round(total * 0.19))], lambda k: money(neto + 500 * k))
        ex = f"El total es el 119% del neto: neto = {money(total)} : 1,19 = <b>{money(neto)}</b>. Restar el 19% del total da otro número."
    return Q("porcentaje", "IVA", p, o, ex)

def por_variacion(r):
    years = ["2023", "2024", "2025"]
    a = r.choice([800, 1200, 1500, 2000, 2500]); pct1 = r.choice([10, 20, 25, 50]); b = a * (100 + pct1) // 100
    pct2 = r.choice([-20, -10, 10, 20, 40]); c = b * (100 + pct2) // 100
    tot = round((c - a) / a * 100, 1)
    def t(n): return f"{fnum(n)}%"
    p = f"La tabla muestra la cantidad de visitantes de un museo regional.{table(['Año']+years, [['Visitantes', fnum(a), fnum(b), fnum(c)]])}¿En qué porcentaje varió la cantidad de visitantes entre 2023 y 2025?"
    o = opts(t(tot), [t(pct1 + pct2), t(round((c - a) / c * 100, 1)), t(round(c / a * 100, 1))], lambda k: t(tot + 5 * k))
    ex = f"Variación = (final − inicial) / inicial = ({fnum(c)} − {fnum(a)}) / {fnum(a)} = {fnum((c-a)/a,4)} → <b>{t(tot)}</b>. Se divide por el valor inicial."
    return Q("porcentaje", "Variación porcentual", p, o, ex)

PORCENTAJE = [por_descuento, por_sucesivo, por_que_porcentaje, por_original, por_iva, por_variacion]

# ===================== POTENCIAS, RAÍCES Y CRECIMIENTO =====================
def pot_propiedades(r):
    b = r.choice([2, 3, 5]); m = r.randint(3, 7); n = r.randint(2, 5); k = r.randint(m + n - 3, m + n + 1)
    e = m + n - k
    val = Fr(b) ** e
    p = f"¿Cuál es el valor de <b>({sup(b,m)} · {sup(b,n)}) : {sup(b,k)}</b>?"
    o = opts(frac(val), [frac(Fr(b) ** (m * n - k)), frac(Fr(b) ** (-e)) if e else "0", frac(Fr(b * b) ** e) if e else frac(Fr(b))], lambda kk: frac(val * b ** kk))
    ex = f"Misma base: se suman exponentes al multiplicar y se restan al dividir: {m} + {n} − {k} = {e}. Entonces {sup(b, e if e>=0 else '−'+str(-e))} = <b>{frac(val)}</b>."
    return Q("potencias", "Propiedades de potencias", p, o, ex)

def pot_negativo(r):
    a, b = r.choice([(2, 3), (3, 4), (2, 5), (1, 2), (3, 2)]); n = r.choice([2, 3])
    val = Fr(b, a) ** n
    p = f"¿Cuál es el valor de <b>({frac(Fr(a,b))})<sup>−{n}</sup></b>?"
    o = opts(frac(val), [frac(-(Fr(a, b) ** n)), frac(Fr(a, b) ** n), frac(Fr(-a * n, b))], lambda k: frac(val + k))
    ex = f"Exponente negativo = inverso: ({frac(Fr(a,b))})<sup>−{n}</sup> = ({frac(Fr(b,a))})<sup>{n}</sup> = <b>{frac(val)}</b>. No cambia el signo del resultado."
    return Q("potencias", "Exponente negativo", p, o, ex)

def pot_cientifica(r):
    a = r.choice([2, 3, 4, 5, 6, 8]); m = r.randint(4, 9); b = r.choice([2, 3, 4, 5]); n = r.randint(-6, -2)
    prod = a * b; e = m + n
    if prod >= 10: mant, ee = prod / 10, e + 1
    else: mant, ee = prod, e
    def sc(mm, ex_): return f"{fnum(mm)} · 10<sup>{fnum(ex_)}</sup>"
    p = f"¿Cuál es el resultado de <b>({a} · 10<sup>{m}</sup>) · ({b} · 10<sup>{fnum(n)}</sup>)</b>, expresado en notación científica?"
    o = opts(sc(mant, ee), [sc(prod, m * n) if prod < 10 else sc(mant, m * n), sc(mant, m - n + (1 if prod >= 10 else 0)), sc(a + b, e)], lambda k: sc(mant, ee + k))
    ex = f"Se multiplican los números y se suman los exponentes: {a} · {b} = {prod} y {m} + ({fnum(n)}) = {fnum(e)}. " + (f"Como {prod} ≥ 10, se escribe {fnum(prod/10)} · 10<sup>1</sup>: " if prod >= 10 else "") + f"<b>{sc(mant, ee)}</b>."
    return Q("potencias", "Notación científica", p, o, ex)

def pot_raices(r):
    base = r.choice([2, 3, 5]); a = r.choice([2, 3, 4]); b = r.choice([1, 2, 3, 5])
    if a == b: b += 1
    x, y = base * a * a, base * b * b
    p = f"¿Cuál es el resultado de <b>{root(x)} + {root(y)}</b>?"
    o = opts(f"{a+b}{root(base)}", [root(x + y), f"{a*b}{root(base)}", f"{a+b}{root(2*base)}"], lambda k: f"{a+b+k}{root(base)}")
    ex = f"{root(x)} = {root(f'{a*a} · {base}')} = {a}{root(base)} y {root(y)} = {b}{root(base)}. Suma: <b>{a+b}{root(base)}</b>. Las raíces no se suman por dentro."
    return Q("potencias", "Raíces", p, o, ex)

def pot_crecimiento(r):
    ini = r.choice([200, 500, 1000, 1500]); h = r.choice([2, 3, 4]); t = h * r.choice([3, 4, 5])
    n = t // h; fin = ini * 2 ** n
    p = f"Un cultivo tiene {fnum(ini)} bacterias y su cantidad se duplica cada {h} horas. ¿Cuántas bacterias habrá después de {t} horas?"
    o = opts(fnum(fin), [fnum(ini * 2 * n), fnum(ini * 2 ** t), fnum(ini + ini * n)], lambda k: fnum(fin * 2 ** k))
    ex = f"En {t} horas hay {t} : {h} = {n} duplicaciones: {fnum(ini)} · 2<sup>{n}</sup> = {fnum(ini)} · {2**n} = <b>{fnum(fin)}</b>."
    return Q("potencias", "Crecimiento exponencial", p, o, ex)

def pot_depreciacion(r):
    v = r.choice([8000000, 10000000, 12000000, 15000000]); d = r.choice([10, 20, 25]); n = 2
    fin = v * ((100 - d) / 100) ** n
    p = f"Un auto que costó {money(v)} pierde el {d}% de su valor cada año respecto del año anterior. ¿Cuál es su valor después de {n} años?"
    o = opts(money(round(fin)), [money(round(v * (100 - d * n) / 100)), money(round(v * ((100 - d) / 100)))], lambda k: money(round(fin) - 250000 * k))
    ex = f"Cada año se multiplica por {fnum((100-d)/100)}: {money(v)} · {fnum((100-d)/100)}<sup>2</sup> = {money(v)} · {fnum(((100-d)/100)**2,4)} = <b>{money(round(fin))}</b>. Restar {2*d}% de una vez es el error común."
    return Q("potencias", "Decrecimiento exponencial", p, o, ex)

def pot_modelo(r):
    pob = r.choice([20000, 35000, 50000]); g = r.choice([2, 3, 5, 4])
    corr = f"P(t) = {fnum(pob)} · {fnum(1+g/100)}<sup>t</sup>"
    p = f"Una comuna tiene {fnum(pob)} habitantes y su población crece un {g}% cada año. ¿Qué expresión permite calcular la población <b>P</b> después de <b>t</b> años?"
    o = opts(corr, [f"P(t) = {fnum(pob)} + {fnum(1+g/100)} · t", f"P(t) = {fnum(pob)} · {fnum(g/100)}<sup>t</sup>", f"P(t) = {fnum(pob)} · (1 + {g}t)"])
    ex = f"Crecer {g}% cada año es multiplicar por {fnum(1+g/100)} una vez por año: <b>{corr}</b>."
    return Q("potencias", "Modelo exponencial", p, o, ex)

POTENCIAS = [pot_propiedades, pot_negativo, pot_cientifica, pot_raices, pot_crecimiento, pot_depreciacion, pot_modelo]
