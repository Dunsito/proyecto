"""Más plantillas de M2: leer gráficos, interpretar parámetros, encontrar errores, decidir con datos y elegir el modelo."""
import math
from nv_base import *

# ---------- ayudas de este archivo ----------
def par(x): return f"({fnum(x)})" if x < 0 else fnum(x)
def punto(x, y): return f"({fnum(x)}, {fnum(y)})"
def fraccion(a, b): return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'
def coef(k, x="x"):
    """Coeficiente delante de una letra: 1 → "x", −1 → "−x", 1/2 → "½x"."""
    return x if k == 1 else MINUS + x if k == -1 else frac(k) + x
def recta(m, n):
    n = Fr(n)
    return f"y = {coef(Fr(m))}" + ("" if n == 0 else f" {'+' if n > 0 else MINUS} {frac(abs(n))}")
def logb(b, x): return f"log({x})" if b == 10 else f"log<sub>{b}</sub>({x})"
def paso(ymax):
    return next(p for p in (1, 2, 5, 10, 20, 50, 100, 200) if ymax / p <= 6)
def curva(f, x0, xmax, ymax, dx, dy, ex, ey, label, marcas=(), n=36, w=300, h=210):
    """Gráfico de una curva en el primer cuadrante. marcas: (x, y, texto, lado) con lado "i" (izquierda), "d" (derecha) o "b" (derecha y abajo)."""
    P = [(x0 + (xmax - x0) * i / n, f(x0 + (xmax - x0) * i / n)) for i in range(n + 1)]
    fig = recta_xy([(x, y) for x, y in P if y <= ymax], xmax, ymax, dx, dy, ex, ey, label, w, h, marcas=[(x, y, "") for x, y, _, _ in marcas])
    X = lambda v: 48 + (w - 64) * float(v) / float(xmax); Y = lambda v: h - 34 - (h - 52) * float(v) / float(ymax)
    t = "".join(txt(X(x) + (-7 if s == "i" else 8), Y(y) + (12 if s == "b" else -6), n_, 12, "end" if s == "i" else "start") for x, y, n_, s in marcas)
    return fig.replace("</g></svg>", t + "</g></svg>")
def linea(x1, y1, x2, y2, extra=""): return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"{extra}/>'
PUNT = ' stroke-dasharray="5 4"'

# ===================== NÚMEROS REALES =====================
@T("m2", "reales")
def e_rea_acotar(r):
    a, b = r.sample([x for x in range(2, 60) if math.isqrt(x) ** 2 != x], 2); exige(a > b)
    la, lb = Fr(math.isqrt(a * 10000), 100), Fr(math.isqrt(b * 10000), 100); u = Fr(1, 100); d = la - lb; exige(d >= Fr(1, 5))
    real = math.sqrt(a) - math.sqrt(b); exige(abs(real - float(d)) > .0008)
    f = lambda x: f"{float(x):.2f}".replace(".", ","); e = lambda x, y: f"Entre {f(x)} m y {f(y)} m"
    falso = e(d - u, d) if real > d else e(d, d + u)  # el intervalo angosto que NO contiene el valor real
    assert float(d - u) < real < float(d + u)
    return tq("Acotar un número irracional", f"A una cinta de {root(a)} m se le corta un trozo de {root(b)} m. Se sabe que {f(la)} &lt; {root(a)} &lt; {f(la+u)} y que {f(lb)} &lt; {root(b)} &lt; {f(lb+u)}. Usando solo estos datos, ¿qué se puede asegurar sobre el largo de cinta que queda?",
              e(d - u, d + u), [falso, f"Exactamente {f(d)} m", e(la + lb, la + lb + 2 * u)],
              f"Queda lo mínimo si la cinta mide lo menos posible y el corte, lo más posible: {f(la)} − {f(lb+u)} = {f(d-u)}. Queda lo máximo en el caso contrario: {f(la+u)} − {f(lb)} = {f(d+u)}. Está <b>{e(d-u,d+u).lower()}</b>. Restar menor con menor da {f(d)}, pero esconde el margen de error.")

@T("m2", "reales")
def e_rea_paso(r):
    k = r.choice([2, 3, 5, 6, 7]); m, n = r.sample([2, 3, 4, 5, 6], 2); A, B = m * m * k, n * n * k; e = r.choice([1, 2, 3, 4]); s = m + n; sale = f"{m}{root(k)} + {n}{root(k)}"
    p1 = f"{root(A)} + {root(B)}" if e == 1 else f"2 · ({root(A)} + {root(B)})"
    p2 = f"{root(f'{m}² · {k}')} + {root(f'{n}² · {k}')}" if e == 1 else f"2 · ({m*m}{root(k)} + {n*n}{root(k)})" if e == 2 else f"2 · ({sale})"
    p3 = sale if e == 1 else f"2 · {m*m+n*n}{root(k)}" if e == 2 else f"2 · {s}{root(2*k)}" if e == 3 else f"2 · {s}{root(k)}"
    p4 = f"{s}{root(k)}" if e == 1 else f"{2*(m*m+n*n)}{root(k)}" if e == 2 else f"{2*s}{root(2*k)}" if e == 3 else f"{s}{root(2*k)}"
    por = {1: f"2 · ({root(A)} + {root(B)}): el perímetro suma los cuatro lados, y ahí solo hay dos",
           2: f"{root(A)} = {root(f'{m}² · {k}')} = {m}{root(k)}, y no {m*m}{root(k)}: al salir de la raíz, {m}² queda como {m}",
           3: f"{sale} = {s}{root(k)}, porque son términos semejantes: se suman los números de afuera y {root(k)} no cambia",
           4: f"2 · {s}{root(k)} = {2*s}{root(k)}: el 2 multiplica al número que está afuera de la raíz, no al de adentro"}[e]
    return tq("Encontrar el error", f"Una estudiante calculó el perímetro, en metros, de un huerto rectangular de lados {root(A)} m y {root(B)} m:<br>Paso 1: {p1}<br>Paso 2: {p2}<br>Paso 3: {p3}<br>Paso 4: {p4}<br>¿En qué paso cometió el primer error?",
              f"En el paso {e}", [f"En el paso {i}" for i in (1, 2, 3, 4) if i != e], f"El primer error está <b>en el paso {e}</b>. Lo correcto es {por}. El perímetro es {2*s}{root(k)} m.")

# ===================== MATEMÁTICA FINANCIERA =====================
@T("m2", "financiera", 2)
def e_fin_saldo(r):
    D = r.choice([300000, 400000, 500000, 600000, 800000, 1000000]); i = r.choice([1, 2, 3]); c = r.choice([50000, 60000, 80000, 100000, 120000, 150000, 200000]); g = Fr(100 + i, 100)
    s1 = entero(D * g - c); s2 = entero(s1 * g - c); exige(s2 > D // 4 and s1 < D and s2 % 10 == 0)
    return nq("Deuda con interés mensual", f"Una persona debe {money(D)} en una tarjeta que cobra {i}% de interés mensual sobre lo que se debe. Cada mes se suma el interés y, después, la persona paga {money(c)}. Si no hace más compras, ¿cuánto debe justo después del segundo pago?",
              s2, [D + 2 * D * i // 100 - 2 * c, D - 2 * c, s1], f"Primer mes: {fnum(D)} · {fnum(g)} − {fnum(c)} = {fnum(s1)}. Segundo mes: {fnum(s1)} · {fnum(g)} − {fnum(c)} = <b>{money(s2)}</b>. El segundo interés se calcula sobre {money(s1)}, no sobre la deuda inicial.",
              fmt=money, chk=D * g ** 2 - c * g - c)

@T("m2", "financiera")
def e_fin_aportes(r):
    A = r.choice([100000, 200000, 300000, 400000, 500000]); i = r.choice([3, 4, 5, 6, 8, 10]); n = r.choice([3, 4]); g = fnum(Fr(100 + i, 100)); num = {3: "tres", 4: "cuatro"}[n]; orden = {3: "tercer", 4: "cuarto"}[n]
    pot = lambda k: g if k == 1 else sup(g, k)
    ok = f"{money(A)} · ({' + '.join(pot(k) for k in range(1, n+1))})"
    return tq("Aportes periódicos", f"Una persona deposita {money(A)} al comienzo de cada año, durante {num} años, en una cuenta con {i}% de interés compuesto anual. No hace retiros. ¿Qué expresión representa el dinero que tendrá al final del {orden} año?",
              ok, [f"{money(A)} · ({' + '.join(g if k == 1 else f'{k} · {g}' for k in range(1, n+1))})", f"{money(A)} · (1 + {' + '.join(pot(k) for k in range(1, n))})", f"{n} · {money(A)} · {pot(n)}"],
              f"El primer depósito gana interés {n} veces, el siguiente una vez menos, y el último gana interés una sola vez. La suma es <b>{ok}</b>. Con {n} · {money(A)} · {pot(n)}, todos los depósitos ganarían interés durante {num} años, y eso solo ocurre con el primero.")

@T("m2", "financiera")
def e_fin_recuperar(r):
    x = r.choice([25, 60, 100, 150]); C1 = r.choice([200000, 400000, 500000, 600000, 800000, 1000000, 1200000, 1500000, 2000000]); C0 = entero(Fr(C1 * (100 + x), 100)); baja = Fr(100 * x, 100 + x)
    exige(C0 % 50000 == 0 and C0 <= 3000000); q = r.choice([("Una persona invirtió {a} en acciones y hoy valen {b}", "subir el valor de las acciones"), ("Un fondo de ahorro tenía {a} y, tras un mal año, quedó en {b}", "subir el fondo")])
    return nq("Recuperar una pérdida", f"{q[0].format(a=money(C0), b=money(C1))}. ¿En qué porcentaje debe {q[1]}, desde hoy, para volver a {money(C0)}?", x, [baja, 100 + x, 100 - baja, Fr(x + baja, 2)],
              f"Faltan {money(C0-C1)}, y el aumento se calcula sobre lo que hay hoy: {fnum(C0-C1)} : {fnum(C1)} = {fnum(Fr(x,100))}, es decir, <b>{x}%</b>. La caída fue de {fnum(baja)}%, pero medida sobre {money(C0)}. Como la base cambió, no basta subir el mismo porcentaje.", fmt=pct, chk=Fr(C0, C1) * 100 - 100)

# ===================== LOGARITMOS =====================
LOGS = {2: ("≈ 0,3", Fr(3, 10), 2), 4: ("= 2 · log 2 ≈ 2 · 0,3 = 0,6", Fr(6, 10), 2), 5: ("= log(10 : 2) = 1 − log 2 ≈ 1 − 0,3 = 0,7", Fr(7, 10), 2), 8: ("= 3 · log 2 ≈ 3 · 0,3 = 0,9", Fr(9, 10), 2), 16: ("= 4 · log 2 ≈ 4 · 0,3 = 1,2", Fr(12, 10), 2), 20: ("= log 2 + log 10 ≈ 0,3 + 1 = 1,3", Fr(13, 10), 2),
        3: ("≈ 0,48", Fr(48, 100), 3), 9: ("= 2 · log 3 ≈ 2 · 0,48 = 0,96", Fr(96, 100), 3), 30: ("= log 3 + log 10 ≈ 0,48 + 1 = 1,48", Fr(148, 100), 3)}
@T("m2", "logaritmos")
def e_log_ruido(r):
    n = r.choice(list(LOGS)); cuenta, lg, dato = LOGS[n]; L1 = r.choice([45, 50, 55, 60, 65, 70]); v = L1 + 10 * lg
    maq = r.choice([("Una máquina sola", "máquinas iguales"), ("Un ventilador solo", "ventiladores iguales"), ("Un parlante solo", "parlantes iguales")])
    return nq("Escala logarítmica", f"El nivel de un sonido, en decibeles (dB), es L = 10 · log(I : I₀), donde I es su intensidad e I₀ es un valor fijo. {maq[0]} produce {L1} dB. Si funcionan {n} {maq[1]} a la vez, la intensidad se multiplica por {n}. ¿Cuál es el nivel aproximado? (Considera log {dato} ≈ {'0,3' if dato == 2 else '0,48'}.)",
              v, [L1 * n, L1 + n, L1 + lg, L1 + 10 * n], f"El logaritmo de un producto es una suma: 10 · log({n} · I : I₀) = 10 · log {n} + {L1}. Como log {n} {cuenta}, el nivel es {L1} + {fnum(10*lg)} = <b>{fnum(v)} dB</b>. Los decibeles no se multiplican por {n}, porque la escala es logarítmica.", fmt=con("dB"))

EXTRA = [(2, 2, 4, 1), (2, 3, 4, 2), (2, 3, 8, 1), (2, 4, 8, 2), (2, 4, 16, 1), (2, 5, 8, 4), (2, 5, 16, 2), (2, 6, 16, 4), (3, 2, 9, 1), (3, 3, 9, 3), (3, 4, 27, 3), (5, 2, 25, 1), (5, 3, 25, 5), (10, 1, 5, 2), (10, 1, 10, 1), (10, 2, 20, 5), (10, 2, 25, 4)]
@T("m2", "logaritmos")
def e_log_descartar(r):
    b, e, p, q = r.choice(EXTRA); a = p - q; assert p * q == b ** e and p * p - a * p - b ** e == 0 and q * q + a * q - b ** e == 0
    que = r.choice(["Para calibrar un sensor, el valor de ajuste x", "En un programa de sonido, el parámetro x", "En un modelo de señales, el número x"])
    return tq("Ecuación logarítmica", f"{que} debe cumplir {logb(b,'x')} + {logb(b, f'x − {a}')} = {e}. Un estudiante la transformó en x² − {a}x − {fnum(b**e)} = 0 y obtuvo x = {p} y x = −{q}. ¿Cuál es la solución de la ecuación original?",
              f"Solo x = {p}, porque con x = −{q} los logaritmos no existen", [f"x = {p} y x = −{q}, porque ambos cumplen la ecuación cuadrática", f"Solo x = −{q}, porque con x = {p} los logaritmos no existen", "No tiene solución, porque uno de los valores es negativo"],
              f"El argumento de un logaritmo debe ser positivo. Con x = {p}: {logb(b,p)} + {logb(b,q)} = {logb(b, fnum(p*q))} = {e}, así que cumple. Con x = −{q} habría que calcular {logb(b, f'−{q}')}, que no existe en los reales. Queda <b>solo x = {p}</b>. Al pasar a la ecuación cuadrática puede aparecer una solución que no sirve.")

@T("m2", "logaritmos")
def e_log_anios(r):
    i, li = r.choice([(3, 13), (4, 17), (5, 21), (8, 33), (10, 41), (20, 79)]); k, lk = r.choice([(2, 301), (3, 477), (5, 699)]); n = math.ceil(Fr(lk, li)); g = Fr(100 + i, 100)
    real = next(j for j in range(1, 200) if g ** j >= k); exige(real == n and .08 < float(Fr(lk, li)) % 1 < .97 and n >= 4)
    veces = {2: "el doble", 3: "el triple", 5: "cinco veces la cantidad"}[k]; mil = lambda z: "0," + str(z).zfill(3)
    q = r.choice([f"Un capital gana {i}% de interés compuesto anual, que se abona al final de cada año. ¿Cuántos años completos deben pasar, como mínimo, para tener al menos {veces}{' inicial' if k == 5 else ' del capital inicial'}?",
                  f"Los usuarios de una biblioteca digital aumentan {i}% cada año. ¿Cuántos años completos deben pasar, como mínimo, para tener al menos {veces}{' inicial' if k == 5 else ' de los usuarios iniciales'}?"])
    return nq("Logaritmos para despejar el tiempo", q + f" (Considera log {k} ≈ {mil(lk)} y log {fnum(g)} ≈ {mil(li)}.)", n, [n - 1, math.ceil(Fr(100 * (k - 1), i)), math.ceil(Fr(100 * k, i))],
              f"Se busca el menor n con {fnum(g)}<sup>n</sup> ≥ {k}. Con logaritmos, n ≥ log {k} : log {fnum(g)} ≈ {mil(lk)} : {mil(li)} ≈ {fnum(Fr(lk,li),1)}. A los {n-1} años todavía falta, así que se necesitan <b>{n} años</b>. Dividir {100*(k-1)} : {i} sería usar interés simple.", fmt=con("años"), chk=real)

# ===================== RECTAS Y SISTEMAS =====================
@T("m2", "rectas")
def e_rec_pedidos(r):
    a, b = r.randint(2, 5), r.randint(2, 5); pa, pb = r.choice([1200, 1500, 1800, 2000, 2500]), r.choice([800, 1000, 1300, 1600]); t = a * pa + b * pb; caso = r.choice(["error", "inf", "uno"]); k = r.choice([2, 3]); exige(a != b)
    if caso == "uno":
        c, d = r.randint(1, 6), r.randint(1, 6); exige(a * d != b * c and (c, d) != (a, b)); t2 = c * pa + d * pb
    else:
        c, d = k * a, k * b; t2 = k * t + (r.choice([-1000, -500, 500, 1000]) if caso == "error" else 0)
    x, y = r.choice([("Empanadas", "Bebidas"), ("Sándwiches", "Jugos"), ("Queques", "Cafés")])
    S = {"error": "Que algún total está mal anotado, porque el sistema no tiene solución", "inf": "Que hay infinitos pares de precios posibles, porque las ecuaciones son equivalentes",
         "uno": "Que hay un solo par de precios posible, porque las rectas se cortan en un punto", "dos": "Que hay dos pares de precios posibles, uno por cada pedido de la tabla"}
    ex = {"error": f"El pedido 2 es {k} veces el pedido 1, así que debería costar {k} · {fnum(t)} = {money(k*t)}, y no {money(t2)}. Las rectas son paralelas y <b>el sistema no tiene solución</b>: algún total está mal anotado.",
          "inf": f"Todo el pedido 2, también el total, es {k} veces el pedido 1. Las dos ecuaciones dicen lo mismo, así que <b>hay infinitas soluciones</b> y faltan datos para saber cada precio. Tener dos ecuaciones no asegura una solución única.",
          "uno": f"Las cantidades no son proporcionales ({a} : {c} es distinto de {b} : {d}), así que las rectas tienen distinta pendiente y <b>se cortan en un solo punto</b>. Los precios son {money(pa)} y {money(pb)}."}[caso]
    return tq("Cantidad de soluciones de un sistema", f"Una cafetería anotó dos pedidos. Cada producto tiene siempre el mismo precio.{table(['Pedido', x, y, 'Total'], [['1', a, b, money(t)], ['2', c, d, money(t2)]])}Con estos datos se plantea un sistema de ecuaciones para encontrar los dos precios. ¿Qué se puede concluir?",
              S[caso], [S[z] for z in S if z != caso], ex)

@T("m2", "rectas")
def e_rec_mediatriz(r):
    x1, y1, x2, y2 = (r.randint(-6, 6) for _ in range(4)); dx, dy = x2 - x1, y2 - y1; exige(dx and dy and dx % 2 == dy % 2 == 0 and abs(dx) + abs(dy) >= 6)
    m = Fr(dy, dx); M = -1 / m; exige(max(M.numerator, -M.numerator, M.denominator) <= 3); mx, my = Fr(x1 + x2, 2), Fr(y1 + y2, 2); n = entero(my - M * mx)
    for t in (0, 6): assert (t - x1) ** 2 + (M * t + n - y1) ** 2 == (t - x2) ** 2 + (M * t + n - y2) ** 2
    exige(abs(n) <= 12 and all(Fr(z).denominator <= 3 for z in (my - m * mx, y1 - M * x1)))
    return tq("Recta que equidista de dos puntos", f"En el plano de una comuna, dos sectores están en A{punto(x1,y1)} y B{punto(x2,y2)}. Se trazará una ciclovía recta en la que todos los puntos estén a igual distancia de A y de B.{plane([(x1,y1,'A'),(x2,y2,'B')], -7, 7, f'Plano cartesiano con los puntos A{punto(x1,y1)} y B{punto(x2,y2)}')}¿Cuál es la ecuación de la ciclovía?",
              recta(M, n), [recta(m, my - m * mx), recta(M, y1 - M * x1), recta(-M, my + M * mx), recta(1 / M, n)],
              f"La ciclovía pasa por el punto medio de A y B, {punto(mx,my)}, y es perpendicular al segmento AB. La pendiente de AB es {frac(m)}, así que la de la ciclovía es {frac(M)}. Con el punto medio: n = {fnum(my)} − {f'({frac(M)})' if M < 0 else frac(M)} · {par(mx)} = {fnum(n)}. Es <b>{recta(M,n)}</b>. La recta {recta(m, my-m*mx)} es la que une A con B.")

# ===================== FUNCIONES =====================
@T("m2", "funciones")
def e_fun_graf_exp(r):
    sube = r.random() < .55; F = lambda s: "f(x) = " + s
    if sube:
        b = r.choice([2, 3]); a = r.choice([x for x in (2, 3, 4, 5, 6) if x != b]); X = 4 if b == 2 else 3; Y = a * b ** X; dy = paso(Y); Ym = math.ceil(Y / dy) * dy
        q = r.choice([("las visitas de un video, en miles, según los días", "días", "miles de visitas"), ("la cantidad de bacterias de una muestra, en miles, según las horas", "horas", "miles de bacterias")])
        mar = [(0, a, f"(0, {a})", "d"), (1, a * b, f"(1, {a*b})", "b"), (2, a * b * b, f"(2, {a*b*b})", "i")]
        fig = curva(lambda x: a * b ** x, 0, X, Ym, 1, dy, q[1], q[2], f"Curva creciente que pasa por (0, {a}), (1, {a*b}) y (2, {a*b*b})", mar)
        ok, malas = F(f"{a} · {b}<sup>x</sup>"), [F(f"{a} + {a*b-a}x"), F(f"{b} · {a}<sup>x</sup>"), F(f"{a} + {b}<sup>x</sup>")]
        ex = f"En x = 0 el valor es {a} y, cada vez que x aumenta 1, el valor se multiplica por {b}: {a}, {a*b}, {a*b*b}. Es <b>{ok}</b>. La función {a} + {a*b-a}x también pasa por los dos primeros puntos, pero en x = 2 daría {a+2*(a*b-a)}."
    else:
        a = r.choice([16, 24, 32, 40, 48, 80, 120, 200]); dy = paso(a); Ym = math.ceil(a / dy) * dy; h = a // 2; c = a // 4; m = frac(Fr(1, 2))
        q = r.choice([("los miligramos de un medicamento en la sangre según las horas", "horas", "mg"), ("la masa de una sustancia radiactiva, en gramos, según los años", "años", "gramos")])
        fig = curva(lambda x: a * .5 ** x, 0, 4, Ym, 1, dy, q[1], q[2], f"Curva decreciente que pasa por (0, {a}), (1, {h}) y (2, {c})", [(0, a, f"(0, {a})", "d"), (1, h, f"(1, {h})", "d"), (2, c, f"(2, {c})", "d")])
        ok, malas = F(f"{a} · ({m})<sup>x</sup>"), [F(f"{a} − {h}x"), F(f"{a} · {m} · x"), F(f"{a} · 2<sup>x</sup>")]
        ex = f"En x = 0 el valor es {a} y, cada vez que x aumenta 1, queda la mitad: {a}, {h}, {c}. Es <b>{ok}</b>. La función {a} − {h}x también pasa por los dos primeros puntos, pero en x = 2 daría 0."
    return tq("Expresión de una función exponencial", f"El gráfico muestra {q[0]}.{fig}¿Qué función representa mejor la situación?", ok, malas, ex)

@T("m2", "funciones")
def e_fun_graf_pot(r):
    P = r.choice([1, 2, 3, 4]); n = r.choice([2, 3]); s = r.choice([1, -1]); A = {2: Fr(P, 4), 3: Fr(P, 8)}; a = s * A[n]; f = lambda x: float(a) * x ** n; o = 5 - n
    ya, yb = s * P, (s * P if n == 2 else -s * P); lim = min(5, (5 / abs(float(a))) ** (1 / n)); k = (240 - 28) / 10
    pts = " ".join(f"{14 + (x + 5) * k:.1f},{226 - (f(x) + 5) * k:.1f}" for x in (-lim + 2 * lim * i / 40 for i in range(41)))
    fig = plane([(2, ya, punto(2, ya)), (-2, yb, "")], -5, 5, f"Curva que pasa por el origen, por {punto(2, ya)} y por {punto(-2, yb)}")
    xb, yy = 14 + 3 * k, 226 - (yb + 5) * k
    fig = fig.replace("</g></svg>", f'<polyline points="{pts}" stroke="var(--accent)" stroke-width="2.4"/>' + txt(xb - 7, yy - 6, punto(-2, yb), 12, "end", ' font-weight="700"') + "</g></svg>")
    E = lambda c, m: f"f(x) = {coef(c)}<sup>{m}</sup>"; que = r.choice(["Un diseñador usa una función potencia para dibujar una curva de un afiche", "Una arquitecta usa una función potencia para dibujar el borde de un techo", "Un programa usa una función potencia para mover un objeto por la pantalla"])
    return tq("Gráfico de una función potencia", f"{que}. La curva pasa por el origen y por los dos puntos marcados.{fig}¿Qué función usa?", E(a, n), [E(-a, n), E(s * A[o], o), E(-s * A[o], o)],
              f"{'Los puntos tienen la misma altura en x = 2 y x = −2, así que el exponente es par' if n == 2 else 'En x = 2 y x = −2 las alturas tienen signos opuestos, así que el exponente es impar'}. Con el punto {punto(2,ya)}: a · 2<sup>{n}</sup> = {fnum(ya)}, entonces a = {frac(a)}. Es <b>{E(a,n)}</b>. La función {E(s*A[o],o)} también pasa por {punto(2,ya)}, pero en x = −2 vale {fnum(-yb)}.")

@T("m2", "funciones", cupo=8)
def e_fun_graf_log(r):
    b, X = r.choice([(2, 8), (3, 9)]); c = r.choice([2, 3, 4, 5]); N = 3 if b == 2 else 2; Y = c + N + 1; F = lambda s: "f(x) = " + s
    q = r.choice([("la altura de una planta, en centímetros, según las semanas desde que brotó", "semanas", "cm"), ("el nivel que alcanza una jugadora en un videojuego según las horas de práctica", "horas", "nivel")])
    mar = [(b ** j, c + j, f"({b**j}, {c+j})", "b") for j in range(N)] + [(b ** N, c + N, f"({b**N}, {c+N})", "i")]
    fig = curva(lambda x: c + math.log(x, b), 1, X, Y, 1, 1 if Y <= 7 else 2, q[1], q[2], "Curva que crece cada vez más lento y pasa por " + ", ".join(m[2] for m in mar), mar)
    return tq("Expresión de una función logarítmica", f"El gráfico muestra {q[0]}, a partir de x = 1.{fig}¿Qué función representa mejor la situación?", F(f"{c} + {logb(b,'x')}"), [F(f"{c} · {logb(b,'x')}"), F(logb(b, f"x + {c}")), F(f"{c} + {b}<sup>x</sup>")],
              f"Cada vez que x se multiplica por {b}, la altura del gráfico aumenta solo 1: eso es un logaritmo en base {b}. En x = 1 el logaritmo vale 0 y el gráfico está en {c}, así que se suma {c}: <b>{F(f'{c} + ' + logb(b,'x'))}</b>. Con {c} · {logb(b,'x')}, el valor en x = 1 sería 0.")

@T("m2", "funciones")
def e_fun_caja(r):
    W = r.choice([12, 16, 18, 20, 24, 28, 30]); L = r.choice([20, 24, 30, 32, 36, 40, 50, 60]); exige(W < L and L != 2 * W and L <= 2.6 * W)
    k = 190 / L; w, h, c = L * k, W * k, 26; x0, y0 = 34, 12; sq = lambda x, y: f'<rect x="{x:.1f}" y="{y:.1f}" width="{c}" height="{c}" fill="var(--accent)" fill-opacity="0.3"{PUNT}/>'
    fig = svg(250, h + 36, f'<rect x="{x0}" y="{y0}" width="{w:.1f}" height="{h:.1f}"/>' + sq(x0, y0) + sq(x0 + w - c, y0) + sq(x0, y0 + h - c) + sq(x0 + w - c, y0 + h - c) + txt(x0 + c / 2, y0 + 17, "x", 13) + txt(x0 + w - c / 2, y0 + 17, "x", 13) + txt(x0 + w / 2, y0 + h + 17, f"{L} cm", 12) + txt(x0 - 4, y0 + h / 2 + 4, f"{W}", 12, "end"), f"Rectángulo de {L} cm por {W} cm con un cuadrado de lado x marcado en cada esquina")
    f = lambda z: f"0 &lt; x &lt; {fnum(z)}"
    return tq("Dominio con sentido", f"De cada esquina de un cartón de {L} cm por {W} cm se corta un cuadrado de lado x cm. Después se doblan los bordes para armar una caja sin tapa, de volumen V(x) = x({L} − 2x)({W} − 2x).{fig}¿Para qué valores de x tiene sentido el modelo?", f(W // 2), [f(W), f(L // 2), "x &gt; 0"],
              f"En cada lado del cartón se cortan dos cuadrados. En el lado menor quedan {W} − 2x cm, y esa medida debe ser positiva: x &lt; {W//2}. Además, x debe ser mayor que 0. Entonces <b>{f(W//2)}</b>. Con el lado mayor se obtiene x &lt; {L//2}, pero para esos valores no siempre alcanza el lado de {W} cm.")

@T("m2", "funciones")
def e_fun_base(r):
    h = r.choice([1, 2, 3, 4, 5]); baja = r.random() < .5; k = r.choice([10, 15, 20, 25, 30, 40]) if baja else r.choice([4, 5, 8, 10, 12, 20]); g = Fr(100 - k, 100) if baja else Fr(100 + k, 100)
    t = "t" if h == 1 else f"t : {h}"; V0 = r.choice([2000000, 5000000, 8000000, 12000000]) if baja else r.choice([4000, 15000, 30000, 80000])
    intro = f"El valor de una máquina, en pesos, después de t años es V(t) = {fnum(V0)} · {fnum(g)}<sup>{t}</sup>" if baja else f"La población de una comuna después de t años es P(t) = {fnum(V0)} · {fnum(g)}<sup>{t}</sup>"
    cada = lambda n: "Cada año" if n == 1 else f"Cada {n} años"; antes = lambda n: "del año anterior" if n == 1 else f"de {n} años antes"; ver = "baja" if baja else "sube"; otro = 100 - k if baja else 100 + k
    S = lambda n, q, d: f"{cada(n)} {ver} un {fnum(q)}% respecto {d}"
    malas = [S(h, otro, antes(h)), S(h, k, "del valor inicial" if baja else "de la población inicial"), S(1, k, antes(1)) if h > 1 else S(1, g, antes(1))]
    return tq("Interpretar un modelo exponencial", f"{intro}. Según el modelo, ¿cómo cambia {'el valor' if baja else 'la población'}?", S(h, k, antes(h)), malas,
              f"El exponente aumenta 1 {'cada año' if h == 1 else f'cada {h} años'}, y ahí la cantidad se multiplica por {fnum(g)}, es decir, queda en el {fnum(100*g)}% de lo que era: <b>{S(h,k,antes(h)).lower()}</b>. El porcentaje se calcula siempre sobre la última cantidad, no sobre la inicial.")

# ===================== FUNCIONES TRIGONOMÉTRICAS =====================
def onda(M, A, w, fn, v="t"):
    return f"{fnum(M)} + {'' if A == 1 else fnum(A) + ' · '}{fn}({coef(w, 'π')}{v})"
@T("m2", "trigfun")
def e_tri_graf(r):
    M, A = r.choice([(3, 1), (3, 2), (4, 1), (4, 2), (4, 3), (5, 2), (5, 3), (6, 2)]); fn = r.choice(["sen", "cos"]); T0, uni, que = r.choice([(12, "horas", "La profundidad del agua en un muelle, en metros"), (4, "segundos", "La altura de una boya, en decímetros"), (8, "segundos", "La altura de una boya, en decímetros"), (24, "horas", "La temperatura de una cámara de frío, en °C")])
    w = Fr(2, T0); g = math.sin if fn == "sen" else math.cos; otra = "cos" if fn == "sen" else "sen"; Y = M + A + 1; F = lambda *a: "f(t) = " + onda(*a)
    v = [M, M + A, M, M - A, M] if fn == "sen" else [M + A, M, M - A, M, M + A]; q = T0 // 4
    fig = curva(lambda t: M + A * g(2 * math.pi * t / T0), 0, T0, Y, q, 1 if Y <= 8 else 2, f"t ({uni})", "f(t)", "Onda que pasa por " + ", ".join(f"({q*i}, {v[i]})" for i in range(5)), [(q * i, v[i], "", "d") for i in range(5)], n=48)
    return tq("Expresión de una función trigonométrica", f"{que}, cambia con el tiempo como muestra el gráfico, que contiene un ciclo completo.{fig}¿Qué función la modela?", F(M, A, w, fn), [F(M, A, w, otra), F(M, 2 * A, w, fn), F(M, A, 2 * w, fn)],
              f"El gráfico oscila entre {M-A} y {M+A}: el nivel medio es {M} y la amplitud es {A}. Un ciclo dura {T0} {uni}, así que t se multiplica por 2π : {T0} = {coef(w,'π')}. En t = 0 parte {'del nivel medio y sube, como el seno' if fn == 'sen' else 'del máximo, como el coseno'}: <b>{F(M,A,w,fn)}</b>. La amplitud es la distancia al nivel medio, no la diferencia entre el máximo y el mínimo ({2*A}).")

@T("m2", "trigfun", 2)
def e_tri_momento(r):
    T0 = r.choice([8, 12, 16, 20, 24]); w = Fr(2, T0); mx = r.random() < .5; M, A = r.choice([(10, 4), (12, 5), (20, 6), (15, 8), (9, 2), (30, 12)]); v = Fr(T0, 4) * (1 if mx else 3)
    que, uni, s = r.choice([("La presión de aire en una máquina, en kPa,", "segundos", "p"), ("El nivel del agua en una poza conectada al mar, en decímetros,", "horas", "h"), ("El nivel de un estanque que se llena y se vacía, en centímetros,", "minutos", "f")])
    return nq("Momento del máximo o del mínimo", f"{que} se modela con {s}(t) = {onda(M,A,w,'sen')}, con t en {uni} y t ≥ 0. ¿Cuándo alcanza por primera vez su valor {'máximo' if mx else 'mínimo'}?", v, [Fr(T0, 2), T0, Fr(T0, 4) * (3 if mx else 1)],
              f"El seno llega a {'1' if mx else '−1'} por primera vez cuando su ángulo es {frac(Fr(1,2) if mx else Fr(3,2))}π. Entonces {coef(w,'π')}t = {frac(Fr(1,2) if mx else Fr(3,2))}π y t = <b>{fnum(v)} {uni}</b>. Un ciclo completo dura {T0} {uni}: el máximo está al primer cuarto del ciclo y el mínimo, a los tres cuartos.", fmt=lambda x: f"Cuando t = {fnum(x)} {uni}", chk=(Fr(1, 2) if mx else Fr(3, 2)) / w)

@T("m2", "trigfun")
def e_tri_cambio(r):
    C, A = r.choice([(50, 30), (60, 40), (80, 50), (45, 20), (70, 30), (90, 60)]); w = r.choice([Fr(1), Fr(2), Fr(4), Fr(1, 2)]); d = r.choice([5, 10, 15]); caso = r.choice(["rapidez", "radio", "eje"]); H = lambda *a, z="": "h(t) = " + onda(*a, "cos", "t" + z)
    if caso == "rapidez":
        k = r.choice([2, 3]); que = f"Si la rueda gira {'al doble' if k == 2 else 'al triple'} de rapidez, sin cambiar nada más"; ok = H(C, A, k * w); malas = [H(C, A, w / k), H(C, k * A, w), H(k * C, A, w)]
        ex = f"El número que multiplica a t indica qué tan rápido gira. Si la rapidez se multiplica por {k}, ese número también: {coef(k*w,'π')}. Queda <b>{ok}</b>. Las alturas máxima y mínima no cambian. Dividir ese número por {k} haría que la rueda girara más lento."
    elif caso == "radio":
        exige(A + d < C); que = f"Si se cambia por una rueda con un radio {d} cm más grande, con el eje a la misma altura y la misma rapidez"; ok = H(C, A + d, w); malas = [H(C + d, A, w), H(C + d, A + d, w), H(C, A, w, z=f" + {d}")]
        ex = f"El punto está en el borde, así que la amplitud es el radio: pasa de {A} a {A+d}. La altura del eje ({C}) y la rapidez no cambian. Queda <b>{ok}</b>. Sumar {d} al {C} movería el eje hacia arriba, sin agrandar la rueda."
    else:
        que = f"Si la misma rueda se instala con el eje {d} cm más arriba y gira con la misma rapidez"; ok = H(C + d, A, w); malas = [H(C, A + d, w), H(C + d, A + d, w), H(C, A, w, z=f" + {d}")]
        ex = f"El número que está solo, {C}, es la altura del eje: pasa a {C+d}. El radio ({A}) y la rapidez no cambian. Queda <b>{ok}</b>. Aumentar el {A} significaría usar una rueda más grande."
    return tq("Cambiar un parámetro", f"Un punto marcado en el borde de una rueda que gira está a una altura {H(C,A,w)}, en centímetros, con t en segundos. El eje de la rueda está a {C} cm del suelo. {que}, ¿qué función da la altura del punto?", ok, malas, ex)

# ===================== TRIGONOMETRÍA =====================
ANG = [(22, "0,37", "0,93", "0,40"), (24, "0,41", "0,91", "0,45"), (31, "0,52", "0,86", "0,60"), (35, "0,57", "0,82", "0,70"), (42, "0,67", "0,74", "0,90")]
num = lambda x: Fr(x.replace(",", "."))
@T("m2", "trigrazones")
def e_tra_depresion(r):
    g, s, c, t = r.choice(ANG); d = r.choice([50, 60, 80, 100, 120, 150, 200, 250, 300]); h = entero(d * num(t)); exige(20 <= h <= 150)
    que, quien, cosa = r.choice([("un acantilado", "una bióloga", "una ballena"), ("un faro", "un guardia", "un bote"), ("un mirador", "una fotógrafa", "un kayak")]); de = "del " + que[3:]
    X, x, y0, y1 = 40, 236, 30, 30 + 196 * float(num(t)) * .62; k = 34; an = math.atan2(y1 - y0, x - X)
    fig = svg(270, y1 + 30, linea(X, y0, X, y1) + linea(20, y1, 256, y1) + linea(X, y0, 250, y0, PUNT) + linea(X, y0, x, y1, ' stroke="var(--accent)"') + f'<path d="M{X+k} {y0}A{k} {k} 0 0 1 {X+k*math.cos(an):.1f} {y0+k*math.sin(an):.1f}"/>' + txt(X + max(k + 6, 17 / math.tan(an)), y0 + 13, f"{g}°", 12, "start") + txt(X - 5, (y0 + y1) / 2 + 4, f"{h} m", 11, "end") + txt((X + x) / 2, y1 + 17, "?", 13) + f'<circle cx="{x}" cy="{y1:.1f}" r="4" fill="var(--accent)" stroke="none"/>', f"Triángulo rectángulo: altura de {h} m, línea horizontal punteada desde arriba y ángulo de depresión de {g}°")
    return nq("Ángulo de depresión", f"Desde lo alto de {que}, a {h} m sobre el nivel del agua, {quien} ve {cosa} con un ángulo de depresión de {g}°, medido desde la horizontal.{fig}¿A qué distancia horizontal está, aproximadamente? (La figura no está a escala.){table_h([[f'sen {g}°', s], [f'cos {g}°', c], [f'tan {g}°', t]])}",
              d, [h * num(t), h / num(s), h / num(c), h * num(c)], f"El ángulo de depresión es igual al ángulo con que se vería lo alto {de} desde abajo. La altura es el cateto opuesto y la distancia, el adyacente: tan {g}° = {h} : d, entonces d = {h} : {t} = <b>{d} m</b>. Como el ángulo es menor que 45°, la distancia debe ser mayor que la altura: por eso no sirve multiplicar por la tangente. {h} : {s} es el largo de la línea visual.", fmt=lambda v: f"{fnum(round(v))} m")

@T("m2", "trigrazones")
def e_tra_boyas(r):
    a, b = r.choice([(60, 40), (55, 35), (65, 42), (50, 28), (70, 48), (62, 33), (58, 37), (52, 31)]); h = r.choice([20, 24, 30, 36, 40, 45, 50, 60]); fr = lambda x: fraccion(h, f"tan {x}°")
    X, y0, y1, P, Q = 34, 18, 128, 104, 222
    fig = svg(262, 156, linea(X, y0, X, y1) + linea(16, y1, 250, y1) + linea(X, y0, P, y1) + linea(X, y0, Q, y1) + txt(X - 5, 78, f"{h} m", 11, "end") + txt(P + 3, y1 + 17, "P", 13) + txt(Q + 3, y1 + 17, "Q", 13) + txt(P - 13, y1 - 6, f"{a}°", 11, "end") + txt(Q - 28, y1 - 5, f"{b}°", 11, "end"), f"Faro vertical de {h} m y dos puntos P y Q al nivel del agua, con ángulos de {a}° en P y {b}° en Q")
    ok = f"{fr(b)} − {fr(a)}"
    return tq("Dos ángulos de elevación", f"Dos boyas, P y Q, están en línea recta con la base de un faro de {h} m de altura. Desde P, lo alto del faro se ve con un ángulo de elevación de {a}°, y desde Q, con uno de {b}°.{fig}¿Qué expresión permite calcular la distancia entre P y Q, en metros? (La figura no está a escala.)",
              ok, [f"{h} · tan {a}° − {h} · tan {b}°", f"{fr(a)} − {fr(b)}", fraccion(h, f"tan({a}° − {b}°)")],
              f"En cada triángulo, la altura es el cateto opuesto y la distancia a la base del faro es el adyacente, que vale altura : tangente. Q está a {fr(b)} m y P, a {fr(a)} m. La distancia entre ellas es la resta, la mayor menos la menor: <b>{ok}</b>. En el orden contrario saldría un número negativo.")

# ===================== HOMOTECIA =====================
@T("m2", "homotecia")
def e_hom_centro(r):
    cx, cy, dx, dy = r.randint(-4, 4), r.randint(-4, 4), r.randint(-4, 4), r.randint(-4, 4); k = r.choice([2, 3, Fr(1, 2), -1, -2]); exige(dx and dy and abs(cx) + abs(cy) >= 2 and abs(dx) + abs(dy) >= 3); px, py = cx + dx, cy + dy; exige(-1 not in (cx, px) and not {-1, -2} & {cy, py})
    qx, qy = entero(cx + k * dx), entero(cy + k * dy); exige(max(abs(z) for z in (px, py, qx, qy)) <= 8); assert (qx, qy) == (k * px + (1 - k) * cx, k * py + (1 - k) * cy)
    M = [(k * px, k * py), (k * dx, k * dy), (px + dx, py + dy)] if k == -1 else [(k * px, k * py), (px + k * dx, py + k * dy), (cx - k * dx, cy - k * dy), (k * dx, k * dy)]; malas = [punto(*z) for z in M if all(Fr(v).denominator == 1 for v in z) and z != (qx, qy)]
    return tq("Homotecia con centro fuera del origen", f"En un programa de dibujo, una figura se transforma con una homotecia de centro C{punto(cx,cy)} y razón {frac(k)}. Uno de sus vértices es P{punto(px,py)}.{plane([(cx,cy,'C'),(px,py,'P')], -8, 8, f'Plano cartesiano con el centro C{punto(cx,cy)} y el vértice P{punto(px,py)}')}¿En qué punto queda la imagen de P?", punto(qx, qy), malas,
              f"Desde C hasta P hay {fnum(dx)} en x y {fnum(dy)} en y. Esos avances se multiplican por {frac(k)} y se cuentan desde C: ({fnum(cx)} + {par(k*dx)}, {fnum(cy)} + {par(k*dy)}) = <b>{punto(qx,qy)}</b>. Multiplicar directamente las coordenadas de P por la razón solo sirve cuando el centro es el origen.")

@T("m2", "homotecia")
def e_hom_copias(r):
    a = r.choice([120, 125, 150, 200, 250]); b = r.choice([40, 50, 60, 80]);
    if r.random() < .5: a, b = b, a
    k = Fr(a * b, 10000); exige(k != 1); v = entero(k * k * 100); s = a + b - 100; exige(s > 0 and v <= 400 and (k * 100).denominator == 1)
    q = r.choice(["Un dibujo", "Una fotografía", "Un plano"]); u = "la" if q == "Una fotografía" else "lo"; que = lambda z: "se amplía" if z > 100 else "se reduce"
    return nq("Homotecias sucesivas", f"{q} {que(a)} en una fotocopiadora al {a}%, y esa copia {que(b)} al {b}%. Los porcentajes indican cuánto miden los largos de la copia respecto de los largos de la hoja copiada. ¿Qué porcentaje del área original tiene el área de la última copia?", v, [k * 100, s, Fr(s * s, 100), 2 * k * 100],
              f"Los largos se multiplican por {fnum(Fr(a,100))} y después por {fnum(Fr(b,100))}: en total, por {fnum(k)}. El área se multiplica por ese número al cuadrado: {fnum(k)}² = {fnum(k*k,4)}, es decir, <b>{fnum(v)}%</b>. {fnum(k*100)}% es la comparación entre los largos, y los porcentajes tampoco se suman ni se restan.", fmt=pct, chk=Fr(a * a, 10000) * Fr(b * b, 10000) * 100)

# ===================== CIRCUNFERENCIA =====================
@T("m2", "circunferencia")
def e_cir_limpia(r):
    R = r.choice([30, 40, 45, 50, 60, 70, 75]); l = r.choice([20, 25, 30, 35, 40, 45, 50]); q = R - l; exige(q >= 10); g = r.choice([90, 120, 144, 108]); S = lambda x: Fr(x * x * g, 360)
    v = entero(S(R) - S(q)); entero(S(R)); entero(S(l)); a0, a1 = math.radians(90 + g / 2), math.radians(90 - g / 2); e = 104 / R; ox, oy = 125, 128
    pt = lambda z, a: f"{ox + z * e * math.cos(a):.1f} {oy - z * e * math.sin(a):.1f}"; y = oy - R * e * math.sin(a0)
    fig = svg(250, 150, f'<path d="M{pt(R,a0)}A{R*e:.1f} {R*e:.1f} 0 0 1 {pt(R,a1)}L{pt(q,a1)}A{q*e:.1f} {q*e:.1f} 0 0 0 {pt(q,a0)}Z" fill="var(--accent)" fill-opacity="0.3"/><path d="M{pt(q,a0)}L{ox} {oy}L{pt(q,a1)}"{PUNT}/>' + txt(ox, oy + 16, "O", 13) + txt(ox, oy - q * e - (R - q) * e / 2 + 5, "zona limpia", 11), f"Sector circular de {g} grados con centro O; está sombreada solo la franja exterior")
    return nq("Área de un sector", f"El brazo de un limpiaparabrisas mide {R} cm desde el eje O. La goma ocupa solo los últimos {l} cm del brazo, que gira {g}°.{fig}¿Cuál es el área del vidrio que limpia la goma, en función de π?", v, [S(R), S(l), R * R - q * q],
              f"La goma recorre un sector de radio {R} cm menos el sector interior de radio {R} − {l} = {q} cm: {frac(Fr(g,360))} · π · ({R}² − {q}²) = {frac(Fr(g,360))} · π · {fnum(R*R-q*q)} = <b>{fnum(v)}π cm²</b>. Con {fnum(S(R))}π cm² se contaría también la parte sin goma.", fmt=lambda x: f"{fnum(x)}π cm²", chk=Fr(g, 360) * l * (R + q))

@T("m2", "circunferencia")
def e_cir_laguna(r):
    x = r.choice([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]); L = r.choice([360, 540, 720, 900, 1080, 1440, 1800]); v = entero(Fr(L * 2 * x, 360)); mal = [entero(Fr(L * x, 360)), entero(Fr(L * (180 - 2 * x), 360))]
    P = lambda g, R=66: (110 + R * math.cos(math.radians(g)), 86 - R * math.sin(math.radians(g))); A, B, C = P(180), P(0), P(2 * x); D = P(2 * x, 80); m = math.radians(x / 2); z = max(40, 17 / math.tan(math.radians(x)))
    fig = svg(220, 170, '<circle cx="110" cy="86" r="66"/>' + linea(*A, *B) + linea(*A, *C) + linea(*B, *C) + '<circle cx="110" cy="86" r="2.5" fill="currentColor" stroke="none"/>' + txt(A[0] - 10, 90, "A", 13) + txt(B[0] + 10, 90, "B", 13) + txt(D[0], D[1] + 4, "C", 13) + txt(A[0] + z * math.cos(m), 86 - z * math.sin(m) + 4, f"{x}°", 11), f"Circunferencia con diámetro AB y un punto C; el ángulo CAB mide {x} grados")
    return nq("Ángulo inscrito y arco", f"Un sendero de {fnum(L)} m rodea por completo una laguna circular. Los muelles A y B están en los extremos de un diámetro, y el muelle C está en otro punto del borde, de modo que el ángulo CAB mide {x}°.{fig}¿Cuántos metros se caminan por el sendero de B a C, por el lado más corto?", v, mal + [Fr(L, 2), Fr(L, 4)],
              f"CAB es un ángulo inscrito, así que el arco BC mide el doble: 2 · {x}° = {2*x}°. Ese arco es {frac(Fr(2*x,360))} de la vuelta: {frac(Fr(2*x,360))} · {fnum(L)} = <b>{fnum(v)} m</b>. Usar {x}° como si fuera un ángulo del centro daría la mitad, {fnum(mal[0])} m.", fmt=con("m"), chk=Fr(L, 2) - Fr(L * (180 - 2 * x), 360))

# ===================== ESFERA =====================
@T("m2", "esfera")
def e_esf_nivel(r):
    b, R = r.choice([(Fr(3, 2), 3), (3, 4), (3, 6), (3, 12), (Fr(9, 2), 9), (6, 8), (6, 12), (Fr(15, 2), 15)]); n = r.choice([1, 2, 3, 4]); exige(n == 1 or 2 * b <= R); V = Fr(4, 3) * b ** 3 * n; h = V / R ** 2; exige(h * 100 == int(h * 100) and h <= 9)
    k = 34; s = min(float(b) / R * k, 26 if n == 1 else 16.5); ox, fondo = 80, 128; fila = lambda i: min(n - 2 * (i // 2), 2)  # hasta dos esferas por capa
    bol = "".join(f'<circle cx="{ox + (i % 2 - (fila(i) - 1) / 2) * 2 * s:.1f}" cy="{fondo + 3 - s - 2 * s * (i // 2):.1f}" r="{s:.1f}" fill="var(--accent)" fill-opacity="0.45"/>' for i in range(n))
    fig = svg(160, 150, f'<ellipse cx="{ox}" cy="18" rx="{k}" ry="7"/>' + linea(ox - k, 18, ox - k, fondo) + linea(ox + k, 18, ox + k, fondo) + f'<path d="M{ox-k} {fondo}A{k} 7 0 0 0 {ox+k} {fondo}"/><ellipse cx="{ox}" cy="52" rx="{k}" ry="7" fill="var(--accent)" fill-opacity="0.15"/>' + bol, "Recipiente cilíndrico con agua y " + ("una esfera sumergida" if n == 1 else f"{n} esferas sumergidas"))
    una = n == 1; nb = "una esfera maciza" if una else f"{n} esferas macizas"
    return nq("Volumen que desplaza una esfera", f"En un recipiente cilíndrico con agua, de {R} cm de radio interior, se {'sumerge' if una else 'sumergen'} por completo {nb} de {fnum(b)} cm de radio, sin que el agua se rebalse.{fig}¿Cuántos centímetros sube el nivel del agua?", h, [V * Fr(3, 4) / R ** 2, V / (2 * R), V / R, 4 * b * b * n / R ** 2],
              f"El agua desplazada ocupa el mismo volumen que {'la esfera' if una else 'las esferas'}: {'' if una else f'{n} · '}{frac(Fr(4,3))}π · {fnum(b)}³ = {fnum(V)}π cm³. Ese volumen forma un cilindro de radio {R}: π · {R}² · h = {fnum(V)}π, entonces h = {fnum(V)} : {R*R} = <b>{fnum(h)} cm</b>. Hay que dividir por el área de la base del recipiente, no por su radio.", fmt=con("cm"))

@T("m2", "esfera", cupo=8)
def e_esf_estanque(r):
    d, p, R = r.choice([(3, 4, 5), (4, 3, 5), (6, 8, 10), (8, 6, 10), (5, 12, 13), (12, 5, 13), (9, 12, 15), (12, 9, 15), (8, 15, 17)]); bajo = r.random() < .6; h = R - d if bajo else R + d
    e = 62 / R; cx, cy = 95, 78; yw = cy + d * e * (1 if bajo else -1); xw = p * e
    fig = svg(190, 156, f'<path d="M{cx-xw:.1f} {yw:.1f}A62 62 0 {0 if bajo else 1} 0 {cx+xw:.1f} {yw:.1f}Z" fill="var(--accent)" fill-opacity="0.25" stroke="none"/><circle cx="{cx}" cy="{cy}" r="62"/>' + linea(cx - xw, yw, cx + xw, yw) + f'<circle cx="{cx}" cy="{cy}" r="2.8" fill="currentColor" stroke="none"/>' + txt(cx - 9, cy + 4, "O", 13) + linea(168, yw, 168, cy + 62) + linea(164, yw, 172, yw) + linea(164, cy + 62, 172, cy + 62) + txt(175, (yw + cy + 62) / 2 + 4, "h", 13, "start"), f"Corte de una esfera de centro O con agua {'bajo el centro' if bajo else 'sobre el centro'}; h es la profundidad")
    return nq("Corte de una esfera", f"Un estanque con forma de esfera tiene {R} m de radio interior. El agua alcanza una profundidad máxima h = {h} m, como muestra el corte por el centro O.{fig}¿Cuál es el área de la superficie del agua, en función de π?", p * p, [R * R, R * R - h * h, h * h, d * d],
              f"La superficie del agua es un círculo que está a {f'{R} − {h}' if bajo else f'{h} − {R}'} = {d} m del centro. Su radio, esa distancia y el radio de la esfera forman un triángulo rectángulo: r² = {R}² − {d}² = {p*p}. El área es πr² = <b>{p*p}π m²</b>. {R*R}π m² sería el círculo que pasa por el centro.", fmt=lambda x: f"{fnum(x)}π m²", chk=h * (2 * R - h))

# ===================== DISPERSIÓN =====================
@T("m2", "dispersion", 2)
def e_dis_atletas(r):
    lim = r.choice([20, 25, 30]); base = r.randint(118, 131); ds = lambda a, b: r.randrange(a, b, 1); f = lambda x, n=10: f"{x/n:.{len(str(n))-1}f}".replace(".", ",")
    F = [("rapida", base, ds(lim + 8, lim + 25)), ("ok", base + r.randint(2, 4), ds(lim - 8, lim - 1)), ("pareja", base + r.randint(6, 9), ds(5, lim - 10)), ("lenta", base + r.randint(10, 14), ds(lim + 5, lim + 20))]; r.shuffle(F)
    q = r.choice([("Un entrenador compara a cuatro atletas según sus tiempos en 100 metros", ["Ana", "Belén", "Carla", "Diana"], "Atleta"), ("Un entrenador compara a cuatro atletas según sus tiempos en 100 metros", ["Andrés", "Bruno", "Camilo", "David"], "Atleta")]); N = dict(zip([x[0] for x in F], q[1])); D = {x[0]: x for x in F}
    return tq("Decidir con promedio y dispersión", f"{q[0]}, en segundos:{table([q[2], 'Promedio', 'Desviación estándar'], [[n, f(x[1]), f(x[2], 100)] for n, x in zip(q[1], F)])}Quiere a alguien constante, así que descarta a quienes tienen una desviación estándar mayor que {f(lim,100)} s. Entre quienes quedan, elige a quien corre más rápido en promedio. ¿A quién elige?", N["ok"], [N["rapida"], N["pareja"], N["lenta"]],
              f"Quedan {N['ok']} y {N['pareja']}, con desviaciones de {f(D['ok'][2],100)} s y {f(D['pareja'][2],100)} s. Correr más rápido es tener un tiempo promedio menor, así que elige a <b>{N['ok']}</b>. {N['rapida']} tiene el mejor promedio, pero sus tiempos varían demasiado, y {N['pareja']} es más constante, pero más lenta en promedio.".replace("más lenta" if q[1][0] == "Andrés" else "\0", "más lento"))

@T("m2", "dispersion")
def e_dis_barras(r):
    n = r.choice([12, 14, 16, 18, 20]);
    def sim():
        a, b = r.randint(0, n // 2 - 1), r.randint(1, n // 2 - 1); c = n - 2 * a - 2 * b; exige(c >= 0 and max(a, b, c) <= 10); return [a, b, c, b, a]
    V = lambda f: Fr(sum(k * (i - 2) ** 2 for i, k in enumerate(f)), n); A, B = sim(), sim(); exige(abs(V(A) - V(B)) >= Fr(3, 4) and max(A) != max(B)); X, Y = ("A", "B") if V(A) > V(B) else ("B", "A"); FX, FY = (A, B) if X == "A" else (B, A); exige(max(FY) > max(FX) and FX[0] > FY[0] and FX[2] <= FY[2])
    q, uni = r.choice([("Dos cafeterías pidieron a sus clientes una nota de 1 a 5", "la cafetería"), ("Dos salas de cine pidieron a su público una nota de 1 a 5", "la sala"), ("Dos bibliotecas pidieron a sus visitantes una nota de 1 a 5", "la biblioteca")]); y = max(max(A), max(B)); y += y % 2; nom = uni[3:].capitalize()
    g = lambda F, z: f"<br><b>{nom} {z}</b>" + bar_chart(["1", "2", "3", "4", "5"], F, y, 2, "personas", f"Notas de {uni} {z}. " + "; ".join(f"Nota {i+1}: {k}" for i, k in enumerate(F)), w=250, h=140)
    return tq("Comparar dispersión en gráficos", f"{q}. En cada lugar respondieron {n} personas y la nota promedio fue 3.{g(A,'A')}{g(B,'B')}¿Dónde es mayor la desviación estándar de las notas?", f"En {uni} {X}, porque más notas están lejos del 3", [f"En {uni} {Y}, porque tiene la barra más alta", "Es igual en las dos, porque tienen el mismo promedio", "Es igual en las dos, porque respondió la misma cantidad de personas"],
              f"La desviación estándar mide cuánto se alejan los datos del promedio, que es 3 en los dos casos. En {uni} {X} hay {FX[0]+FX[4]} notas en los extremos (1 y 5), y en {uni} {Y} hay {FY[0]+FY[4]}. La desviación es mayor <b>en {uni} {X}</b>. La altura de una barra indica cuántas personas pusieron esa nota, no qué tan dispersas están las notas.")

@T("m2", "dispersion")
def e_dis_agrega(r):
    n = r.choice([3, 4, 5, 7, 8, 9]); v = (n + 1) * r.randint(1, 4); m = r.randint(25, 60); q = r.choice([("Los tiempos de {n} nadadoras, en segundos,", "una nadadora con un tiempo de {m} segundos", "el grupo"), ("Las edades de {n} integrantes de un coro, en años,", "una persona de {m} años", "el coro")])
    return nq("Agregar un dato al grupo", f"{q[0].format(n=n)} tienen promedio {m} y varianza {v}. Después se suma a{'l grupo' if q[2] == 'el grupo' else 'l coro'} {q[1].format(m=m)}. ¿Cuál es la nueva varianza? (Se calcula dividiendo por la cantidad de datos.)", Fr(n * v, n + 1), [v, Fr(v, 2), n * v, v + m],
              f"El dato nuevo es igual al promedio, así que el promedio sigue siendo {m} y la suma de las desviaciones al cuadrado no cambia: {n} · {v} = {n*v}. Pero ahora se divide por {n+1} datos: {n*v} : {n+1} = <b>{fnum(Fr(n*v,n+1))}</b>. La varianza baja, porque el grupo queda más concentrado en torno al promedio.", chk=v - Fr(v, n + 1))

# ===================== PROBABILIDAD CONDICIONAL =====================
@T("m2", "condicional")
def e_con_incompleta(r):
    a, b, c, d = (r.randrange(4, 41, 2) for _ in range(4)); N = a + b + c + d; exige(N % 10 == 0 and N <= 120 and a > b and len({b, d, a + b, b + d}) == 4 and Fr(b, b + d).denominator <= 15)
    pob, f1, f2, c1, c2, e1, e2 = r.choice([("estudiantes de una escuela de conductores", "Practicó en casa", "No practicó", "Aprobó", "Reprobó", "reprobó", "haya practicado en casa"), ("pacientes con una lesión", "Hizo ejercicios", "No los hizo", "Mejoró", "No mejoró", "no mejoró", "haya hecho los ejercicios"), ("postulantes a un trabajo", "Con experiencia", "Sin experiencia", "Quedó", "No quedó", "no quedó", "tenga experiencia")])
    return nq("Completar una tabla de doble entrada", f"La tabla resume los datos de {N} {pob}, pero le faltan algunos valores.{table(['', c1, c2, 'Total'], [[f1, a, '?', a + b], [f2, '?', '?', '?'], ['Total', a + c, '?', N]])}Se elige al azar una de estas personas y se sabe que {e1}. ¿Cuál es la probabilidad de que {e2}?", Fr(b, b + d), [Fr(b, N), Fr(b, a + b), Fr(d, b + d), Fr(b + d, N)],
              f"Se completa la tabla: en la primera fila faltan {a+b} − {a} = {b}, y el total de la segunda columna es {N} − {a+c} = {b+d}. Como ya se sabe que la persona está en esa columna, se divide por {b+d}: {b} : {b+d} = <b>{frac(Fr(b,b+d))}</b>. Dividir por {N} daría la probabilidad de que ocurran las dos cosas a la vez, sin usar el dato conocido.", fmt=frac, chk=1 - Fr(d, b + d))

@T("m2", "condicional")
def e_con_grupos(r):
    n1, n2 = r.choice([100, 120, 150, 160, 200, 240]), r.choice([40, 50, 60, 80]); p1, p2 = r.choice([20, 25, 30, 35, 40, 45, 50]), r.choice([40, 45, 50, 55, 60, 65, 70, 75, 80]); x1, x2 = entero(Fr(n1 * p1, 100)), entero(Fr(n2 * p2, 100)); exige(x1 > x2 and p2 - p1 >= 10)
    i1 = entero(Fr(100 * x1, x1 + x2)); q, g1, g2, col, acc = r.choice([("los estudiantes de un instituto", "diurna", "vespertina", "Llega en transporte público", "llegue en transporte público"), ("los trabajadores de una fábrica", "de la mañana", "de la noche", "Almuerza en el casino", "almuerce en el casino")]); J = "Jornada" if g1 == "diurna" else "Turno"; g1, g2 = r.choice([(g1, g2), (g2, g1)]); nom = lambda g: {"de la mañana": "Mañana", "de la noche": "Noche"}.get(g, g.capitalize()); en = "En la jornada" if J == "Jornada" else "En el turno"
    fi = sorted([[nom(g1), x1, n1], [nom(g2), x2, n2]], key=lambda z: z[0] in ("Noche", "Vespertina"))
    return tq("Comparar probabilidades condicionales", f"La tabla muestra datos de {q}:{table([J, col, 'Total de personas'], fi)}Se elige al azar una persona de cada {J.lower()}. ¿En cuál es más probable que {acc}?", f"{en} {g2}: {p2}% contra {p1}%", [f"{en} {g1}: {x1} personas contra {x2}", f"{en} {g1}: {i1}% contra {100-i1}%", f"{en} {g2}, porque tiene menos personas"],
              f"En cada grupo se divide por el total de ese grupo: {x1} : {n1} = {p1}% y {x2} : {n2} = {p2}%. Es más probable <b>{en.lower()} {g2}</b>. Comparar {x1} con {x2} no sirve, porque los grupos tienen distinto tamaño, y {i1}% indica qué parte de esos {x1+x2} casos es {'de la jornada' if J == 'Jornada' else 'del turno'} {g1}.")

@T("m2", "condicional")
def e_con_arbol(r):
    p = r.choice([Fr(1, 10), Fr(1, 5), Fr(3, 10), Fr(2, 5), Fr(3, 5), Fr(7, 10)]); u, v = Fr(r.choice([3, 4, 5, 6, 7, 8, 9]), 10), Fr(r.choice([1, 2, 3]), 10); exige(u - v >= Fr(1, 5)); val = p * u + (1 - p) * v; f = lambda x: fnum(x, 3)
    A, no, s, t, q = r.choice([("Llueve", "No llueve", "llueve", "Se atrasa", "En una ciudad, la probabilidad de que llueva un día es {p}. Si llueve, un bus se atrasa con probabilidad {u}; si no llueve, con probabilidad {v}. ¿Cuál es la probabilidad de que el bus se atrase un día cualquiera?"),
                              ("Entrena", "No entrena", "entrena", "Gana", "Un equipo entrena la semana antes de un partido con probabilidad {p}. Si entrena, gana con probabilidad {u}; si no entrena, con probabilidad {v}. ¿Cuál es la probabilidad de que gane un partido cualquiera?"),
                              ("Con aviso", "Sin aviso", "recibe un aviso", "Paga a tiempo", "Un cliente recibe un aviso de pago con probabilidad {p}. Si lo recibe, paga a tiempo con probabilidad {u}; si no lo recibe, con probabilidad {v}. ¿Cuál es la probabilidad de que pague a tiempo?")])
    exige(A != "Entrena" or p >= Fr(3, 5))
    fig = svg(300, 168, linea(16, 84, 96, 40) + linea(16, 84, 96, 128) + linea(178, 36, 214, 18) + linea(178, 36, 214, 58) + linea(178, 130, 214, 110) + linea(178, 130, 214, 150) + txt(48, 52, f(p), 12) + txt(48, 126, f(1 - p), 12) + txt(100, 41, A, 12, "start") + txt(100, 134, no, 12, "start") + txt(192, 20, f(u), 11, "end") + txt(192, 114, f(v), 11, "end") + txt(218, 22, t, 12, "start") + txt(218, 62, "No", 12, "start") + txt(218, 114, t, 12, "start") + txt(218, 154, "No", 12, "start"), f"Diagrama de árbol: {A} con probabilidad {f(p)} y {no} con probabilidad {f(1-p)}; de cada rama salen {t} o no")
    pre, _, preg = q.format(p=f(p), u=f(u), v=f(v)).partition("¿")
    return nq("Probabilidad con árbol", f"{pre}{fig}¿{preg}", val, [p * u, (u + v) / 2, p * u + v, (1 - p) * v, u], f"Hay dos caminos que terminan en el resultado pedido: {f(p)} · {f(u)} = {f(p*u)} y {f(1-p)} · {f(v)} = {f((1-p)*v)}. Se suman: <b>{f(val)}</b>. Promediar {f(u)} y {f(v)} solo serviría si los dos caminos fueran igual de probables.", fmt=f, chk=v + p * (u - v))

# ===================== COMBINATORIA =====================
@T("m2", "combinatoria", 2)
def e_com_expresion(r):
    n = r.randint(6, 12); k = r.choice([2, 3, 4]); V = " · ".join(str(n - i) for i in range(k)); E = {"V": V, "C": f"({V}) : {k}!", "R": sup(n, k), "P": f"{n}!"}; caso = r.choice("VCRP")
    cargos = {2: "presidenta y tesorera", 3: "presidenta, secretaria y tesorera", 4: "presidenta, secretaria, tesorera y vocera"}[k]; med = {2: "el primer y el segundo lugar", 3: "el primer, el segundo y el tercer lugar", 4: "los cuatro primeros lugares"}[k]
    q, ex = r.choice({"V": [(f"De las {n} integrantes de un club se elegirá {cargos}. Nadie puede tener dos cargos", "los cargos son distintos, así que importa el orden, y nadie se repite"), (f"En una carrera participan {n} atletas y se premia {med}, sin empates", "los lugares son distintos, así que importa el orden, y nadie se repite")],
                      "C": [(f"De los {n} integrantes de un taller se elegirán {k} para representarlo juntos, todos con la misma tarea", f"no importa el orden: cada grupo se contaría {k}! veces si se usara solo {V}"), (f"Una heladería tiene {n} sabores. Una copa lleva {k} sabores distintos, mezclados en el mismo vaso", f"no importa el orden: cada copa se contaría {k}! veces si se usara solo {V}")],
                      "R": [(f"Un código tiene {k} casillas. En cada una se pone uno de {n} símbolos, que se pueden repetir", "en cada casilla se puede elegir cualquiera de los símbolos, porque se pueden repetir"), (f"Un formulario tiene {k} preguntas y cada una se responde eligiendo un número del 1 al {n}. Se puede repetir el número", "en cada pregunta se puede elegir cualquiera de los números, porque se pueden repetir")],
                      "P": [(f"Una lista de reproducción tiene {n} canciones distintas y sonarán todas, una vez cada una, en cualquier orden", "se ordenan todos los elementos, sin dejar ninguno afuera"), (f"Una profesora pondrá {n} afiches distintos en una fila, usándolos todos", "se ordenan todos los elementos, sin dejar ninguno afuera")]}[caso])
    return tq("Elegir cómo contar", f"{q}. ¿Qué expresión entrega la cantidad de resultados posibles?", E[caso], [E[z] for z in "VCRP" if z != caso], f"Aquí {ex}. La expresión es <b>{E[caso]}</b>. " + ("Dividir por " + f"{k}! serviría si no importara el orden." if caso == "V" else "Sin dividir se estaría contando el orden." if caso == "C" else f"Con {V} no se podría repetir." if caso == "R" else f"Con {V} se ordenarían solo {k} elementos."))

@T("m2", "combinatoria")
def e_com_caminos(r):
    a, b = r.randint(2, 5), r.randint(2, 4); C = math.comb; pasa = r.random() < .5; exige(a + b >= 5); i, j = r.randint(1, a - 1), r.randint(1, b - 1); s = 34; x0, y0 = 26, 22; X = lambda v: x0 + v * s; Y = lambda v: y0 + (b - v) * s
    def cuenta(p, q): return 1 if p == 0 or q == 0 else cuenta(p - 1, q) + cuenta(p, q - 1)
    M = f'<circle cx="{X(i)}" cy="{Y(j)}" r="5" fill="var(--accent)" stroke="none"/>' + txt(X(i) + 8, Y(j) - 7, "K", 13, "start") if pasa else ""
    fig = svg(2 * x0 + a * s + 6, 2 * y0 + b * s + 6, "".join(linea(X(v), Y(0), X(v), Y(b)) for v in range(a + 1)) + "".join(linea(X(0), Y(v), X(a), Y(v)) for v in range(b + 1)) + txt(X(0) - 8, Y(0) + 15, "A", 14) + txt(X(a) + 10, Y(b) - 6, "B", 14) + M, f"Cuadrícula de {a} cuadras de ancho y {b} de alto, con A abajo a la izquierda y B arriba a la derecha" + (f"; K está {i} a la derecha y {j} arriba de A" if pasa else ""))
    pre = f"Una repartidora va de A a B por las calles de la figura. Avanza solo hacia la derecha o hacia arriba.{fig}"
    if pasa:
        u, w = C(i + j, i), C(a + b - i - j, a - i); exige(u * w >= 6); return nq("Contar caminos", pre + "En el trayecto debe pasar por el quiosco K. ¿Cuántos caminos distintos puede seguir?", u * w, [C(a + b, a), u + w, a * b, i * j * (a - i) * (b - j) + 1],
            f"De A a K hay {i} {'paso' if i == 1 else 'pasos'} a la derecha y {j} hacia arriba: C({i+j}, {i}) = {u}. De K a B hay {a-i} a la derecha y {b-j} hacia arriba: C({a+b-i-j}, {a-i}) = {w}. Cada comienzo se combina con cada final: {u} · {w} = <b>{u*w}</b>. Se multiplica, no se suma.", chk=cuenta(i, j) * cuenta(a - i, b - j))
    return nq("Contar caminos", pre + "¿Cuántos caminos distintos puede seguir?", C(a + b, a), [a * b, (a + 1) * (b + 1), 2 ** (a + b)], f"Todo camino tiene {a+b} pasos: {a} a la derecha y {b} hacia arriba. Solo hay que elegir cuáles de los {a+b} pasos van a la derecha: C({a+b}, {a}) = <b>{C(a+b,a)}</b>. Con 2<sup>{a+b}</sup> se contarían también recorridos que no llegan a B.", chk=cuenta(a, b))

# ===================== MODELOS PROBABILÍSTICOS =====================
ZP = {Fr(1, 2): 691, Fr(1): 841, Fr(3, 2): 933, Fr(2): 977}
@T("m2", "modelos")
def e_mod_tabla_z(r):
    q, uni, m, s, ver = r.choice([("El tiempo de un recorrido de bus", "minutos", r.choice([40, 45, 50, 60]), r.choice([4, 6, 8]), "un recorrido tarde"), ("La masa de las paltas de un huerto", "gramos", r.choice([180, 200, 220]), r.choice([10, 20, 30]), "una palta elegida al azar pese"), ("La estatura de un grupo de adultos", "centímetros", r.choice([164, 168, 170]), r.choice([6, 8, 10]), "una persona elegida al azar mida")])
    Z = list(ZP); caso = r.choice(["mas", "menos", "entre", "arriba"]); z1, z2 = sorted(r.sample(Z, 2)); a, b = ZP[z1], ZP[z2]; f = lambda x: fnum(x, 3); z = r.choice(Z); c = ZP[z]; std = lambda x: f"({fnum(x)} − {m}) : {s} = {fnum(Fr(x - m, s))}"
    if caso == "mas": x = m + z * s; preg = f"más de {fnum(x)} {uni}"; v = 1000 - c; malas = [c, c - 500, 2 * v]; ex = f"El valor z es {std(x)}. La tabla da la probabilidad de estar por debajo, {f(Fr(c,1000))}. Lo que queda por encima es 1 − {f(Fr(c,1000))} = <b>{f(Fr(v,1000))}</b>."
    elif caso == "menos": x = m - z * s; preg = f"menos de {fnum(x)} {uni}"; v = 1000 - c; malas = [c, c - 500, 2 * v]; ex = f"El valor z es {std(x)}. Como la curva es simétrica, estar por debajo de −{fnum(z)} es tan probable como estar por encima de {fnum(z)}: 1 − {f(Fr(c,1000))} = <b>{f(Fr(v,1000))}</b>. Usar {f(Fr(c,1000))} ignora que el valor está bajo el promedio."
    elif caso == "entre":
        if r.random() < .5: z1, z2, a, b = z2, z1, b, a
        x, y = m - z1 * s, m + z2 * s; preg = f"entre {fnum(x)} y {fnum(y)} {uni}"; v = b - (1000 - a); malas = [b, abs(b - a), 1000 - v, b - 500]; ex = f"Los valores z son −{fnum(z1)} y {fnum(z2)}. Bajo z = {fnum(z2)} está {f(Fr(b,1000))}, y bajo z = −{fnum(z1)}, por simetría, 1 − {f(Fr(a,1000))} = {f(Fr(1000-a,1000))}. La resta da <b>{f(Fr(v,1000))}</b>. No basta restar los dos valores de la tabla, porque uno de los límites está bajo el promedio."
    else: x, y = m + z1 * s, m + z2 * s; preg = f"entre {fnum(x)} y {fnum(y)} {uni}"; v = b - a; malas = [b, a + b - 1000, 1000 - b, a]; ex = f"Los valores z son {fnum(z1)} y {fnum(z2)}. Bajo el mayor está {f(Fr(b,1000))} y bajo el menor, {f(Fr(a,1000))}. La probabilidad entre ambos es la resta: <b>{f(Fr(v,1000))}</b>. {f(Fr(b,1000))} incluye también todo lo que está por debajo de {fnum(x)}."
    return nq("Normal estandarizada", f"{q} sigue una distribución normal con promedio {m} {uni} y desviación estándar {s} {uni}. La tabla entrega valores de la normal estándar, donde z = (valor − promedio) : desviación.{table_h([['z', *map(fnum, Z)], ['P(Z ≤ z)', *(f(Fr(p, 1000)) for p in ZP.values())]])}¿Cuál es la probabilidad de que {ver} {preg}?", Fr(v, 1000), [Fr(t, 1000) for t in malas], ex, fmt=f)

# situación, cosa, "de los 5", "los otros", "Cuántos", uno, "distintos", hacen, hagan, hace, haga, ninguno
CTX = [("Entran {n} clientes a una tienda. Cada uno compra con probabilidad {P}, sin influir en los demás", "clientes", "los", "otros", "Cuántos", "uno", "distintos", "compran", "compren", "compra", "compre", "ninguno"),
       ("Se siembran {n} semillas. Cada una germina con probabilidad {P}, sin influir en las demás", "semillas", "las", "otras", "Cuántas", "una", "distintas", "germinan", "germinen", "germina", "germine", "ninguna"),
       ("Un tratamiento se aplica a {n} pacientes. Cada uno mejora con probabilidad {P}, sin influir en los demás", "pacientes", "los", "otros", "Cuántos", "uno", "distintos", "mejoran", "mejoren", "mejora", "mejore", "ninguno")]
@T("m2", "modelos")
def e_mod_coef(r):
    sit, cosa, art, otr, cuan, uno, dist, hacen, hagan, hace, haga, ning = r.choice(CTX); n = r.randint(5, 8); k = r.randint(2, n - 2); no = n - k; exige(no != k); C = math.comb(n, k)
    p = r.choice([Fr(1, 5), Fr(3, 10), Fr(2, 5), Fr(3, 5), Fr(7, 10), Fr(4, 5)]); P, Q = fnum(p), fnum(1 - p); pre = f"{sit.format(n=n, P=P)}. La probabilidad de que {hagan} exactamente {k} se calcula así: C({n}, {k}) · {sup(P,k)} · {sup(Q,no)}. "
    if r.random() < .5:
        return tq("Significado del coeficiente binomial", pre + f"¿Qué representa C({n}, {k}) = {C}?", f"De cuántas maneras se puede elegir cuáles {k} de {art} {n} {hacen}", [f"Cuántas veces hay que repetir la observación para que {hagan} {k}", f"De cuántas maneras se pueden ordenar en una fila {art} {n} {cosa}", f"{cuan} {cosa} se espera que {hagan} si el total sube a {fnum(100*n)}"],
                  f"Cada resultado con {k} éxitos tiene la misma probabilidad, {sup(P,k)} · {sup(Q,no)}, pero {art} {k} que {hacen} pueden ser {dist} en cada caso. C({n}, {k}) = {C} cuenta <b>las maneras de elegir cuáles {k} de {art} {n} {hacen}</b>. Ordenar en una fila a {art} {n} se haría de {n}! maneras.")
    return tq("Significado de cada factor", pre + f"¿Qué representa {sup(Q,no)}?", f"La probabilidad de que {art} {otr} {no} {cosa} no {hagan}", [f"La probabilidad de que no {haga} {ning} de {art} {n} {cosa}", f"La probabilidad de que {hagan} exactamente {no} {cosa}", f"La probabilidad de que al menos {no} {cosa} no {hagan}"],
              f"Cada {uno} no {hace} con probabilidad 1 − {P} = {Q}. Si {hacen} {k}, {art} {otr} {no} no lo hacen, y por eso {Q} aparece {no} veces como factor: {sup(Q,no)} es <b>la probabilidad de que {art} {otr} {no} no {hagan}</b>. Para que no {haga} {ning}, el exponente sería {n}.")

@T("m2", "modelos")
def e_mod_alguno(r):
    n = r.randint(3, 8); p = Fr(r.choice([5, 10, 15, 20, 25, 30, 40]), 100); P, Q = fnum(p), fnum(1 - p); q = r.choice([(f"Una máquina usa {n} sensores que funcionan de forma independiente. Cada uno falla en el año con probabilidad {P}", "al menos un sensor falle en el año", "ningún sensor falle"), (f"Una vendedora llama a {n} clientes. Cada uno compra con probabilidad {P}, sin influir en los demás", "al menos un cliente compre", "ningún cliente compre"), (f"Un arquero ataja cada penal con probabilidad {P}, de forma independiente. En un entrenamiento le lanzan {n} penales", "ataje al menos un penal", "no ataje ningún penal")])
    ok = f"1 − {sup(Q,n)}"
    return tq("Al menos un éxito", f"{q[0]}. ¿Qué expresión representa la probabilidad de que {q[1]}?", ok, [sup(P, n), f"1 − {sup(P,n)}", f"{n} · {P} · {sup(Q,n-1)}"],
              f"Lo contrario de «al menos uno» es «ninguno». La probabilidad de que {q[2]} es {sup(Q,n)}, así que la pedida es <b>{ok}</b>. {n} · {P} · {sup(Q,n-1)} es la probabilidad de que ocurra exactamente una vez, y {sup(P,n)}, la de que ocurra en los {n} casos.")

@T("m2", "modelos")
def e_mod_curvas(r):
    q, uni, m, u = r.choice([("los tiempos de espera, en minutos, en los consultorios A y B", "minutos", 30, 5), ("la masa, en gramos, de las manzanas de los huertos A y B", "gramos", 160, 10), ("los puntajes de un ensayo en los colegios A y B", "puntaje", 600, 50)])
    dm, sa, sb = r.choice([(0, 1, 2), (0, 2, 1), (2, 1, 1), (-2, 1, 1), (2, 1, 2), (-2, 1, 2), (2, 2, 1), (-2, 2, 1)]); ma, mb = m + (dm // 2) * u, m - (dm // 2) * u  # dm: promedio A − promedio B, en unidades u
    W, base = 320, 150; X = lambda v: W / 2 + (v - m) / u * 25; G = lambda v, mu, s: math.exp(-((v - mu) / (s * u)) ** 2 / 2) / s; Yy = lambda g: base - 118 * g
    pol = lambda mu, s, e: f'<polyline points="{" ".join(f"{X(v):.1f},{Yy(G(v,mu,s)):.1f}" for v in (m + u * (-6 + 12 * i / 60) for i in range(61)))}" stroke="var(--accent)" stroke-width="2.4"{e}/>'
    def rot(mu, s, n, otro):  # el nombre va sobre el punto más alto, o al costado si la curva es la baja
        if s == 2: lado = -1 if mu < otro or (mu == otro and n == "A") else 1; v = mu + lado * 2.2 * u; return txt(X(v) + lado * 10, Yy(G(v, mu, s)) - 6, n, 14)
        return txt(X(mu), Yy(G(mu, mu, s)) - 7, n, 14)
    fig = svg(W, 186, linea(8, base, W - 8, base) + "".join(linea(X(m + i * u), base, X(m + i * u), base + 5) + txt(X(m + i * u), base + 18, fnum(m + i * u), 11) for i in range(-4, 5, 2)) + pol(ma, sa, "") + pol(mb, sb, ' stroke-dasharray="6 4"') + rot(ma, sa, "A", mb) + rot(mb, sb, "B", ma) + txt(W - 6, base + 33, uni, 11, "end"),
              f"Dos curvas con forma de campana: A tiene su punto más alto en {ma} y B, en {mb}; " + ("tienen el mismo ancho" if sa == sb else f"{'A' if sa > sb else 'B'} es más ancha y baja"))
    pal = {1: "mayor en A", 0: "igual en ambos", -1: "menor en A"}; sg = lambda z: (z > 0) - (z < 0); R = (sg(dm), sg(sa - sb)); S = lambda z: f"Promedio: {pal[z[0]]}. Desviación estándar: {pal[z[1]]}"
    alta = -R[1] or 1; inv = lambda z, alt: -z if z else alt; malas = [(R[0], inv(R[1], 1)), (inv(R[0], alta), R[1]), (inv(R[0], alta), inv(R[1], 1))]
    return tq("Comparar curvas normales", f"El gráfico muestra las distribuciones normales de {q}. La línea continua es A y la punteada, B.{fig}¿Qué se observa al comparar A con B?", S(R), [S(z) for z in malas],
              f"El promedio está bajo el punto más alto de cada curva: {fnum(ma)} en A y {fnum(mb)} en B. La desviación estándar se nota en el ancho: {'las dos curvas son igual de anchas' if sa == sb else f'la curva {chr(65 + (sb > sa))} es más ancha y baja, así que sus datos están más dispersos'}. Entonces: <b>{S(R)}</b>. Una curva más alta no tiene mayor promedio: tiene los datos más concentrados.")
