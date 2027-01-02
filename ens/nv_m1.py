"""Plantillas nuevas de M1 (dic 2026). Refuerzan sobre todo los temas con pocos tipos de pregunta."""
import math
from nv_base import *

def par(x):
    """Número con paréntesis solo si es negativo."""
    return f"({fnum(x)})" if x < 0 else fnum(x)

# ===================== NÚMEROS =====================
@T("m1", "enteros", 2)
def ent_buses(r):
    n = r.randint(95, 460); c = r.choice([24, 28, 32, 38, 40, 42, 45]); exige(n % c > 1)
    b = n // c + 1
    qué = r.choice([("Un colegio llevará a {n} personas a un museo en buses de {c} asientos", "buses", "personas"),
                    ("Una fábrica debe despachar {n} botellas en cajas de {c} unidades", "cajas", "botellas"),
                    ("En una gala se sentarán {n} invitados en filas de {c} sillas", "filas", "invitados")])
    return nq("Interpretar el resto", f"{qué[0].format(n=n, c=c)}. ¿Cuántas {qué[1]} se necesitan, como mínimo, para {'llevarlas a todas' if qué[2] == 'personas' else 'despacharlas todas' if qué[2] == 'botellas' else 'sentarlos a todos'}?".replace("Cuántas buses", "Cuántos buses"),
              b, [n // c, n % c, b + 1], f"{n} : {c} da {n//c} y sobran {n%c} {qué[2]}, que también necesitan lugar, así que se agrega uno más: {n//c} + 1 = <b>{b}</b>. Con {n//c} no alcanza.",
              chk=math.ceil(n / c))

@T("m1", "enteros", 1)
def ent_recta(r):
    k = r.choice([3, 4, 5, 6, 8]); a = r.choice([-3, -2, -1, 0, 1]); j = r.randint(1, k - 1); exige(math.gcd(j, k) == 1)
    v = a + Fr(j, k); X = lambda t: 30 + 240 * t
    fig = svg(300, 62, f'<line x1="14" y1="30" x2="286" y2="30"/>' + "".join(f'<line x1="{X(i/k):.1f}" y1="{22 if i in (0,k) else 25}" x2="{X(i/k):.1f}" y2="{38 if i in (0,k) else 35}"/>' for i in range(k + 1))
              + txt(30, 54, fnum(a), 12) + txt(270, 54, fnum(a + 1), 12) + f'<circle cx="{X(j/k):.1f}" cy="30" r="4.5" fill="var(--accent)" stroke="none"/>' + txt(X(j / k), 16, "P", 13), f"Recta numérica entre {fnum(a)} y {fnum(a+1)} dividida en {k} partes iguales con un punto P")
    return nq("Recta numérica", f"En la recta numérica de la figura, el tramo entre {fnum(a)} y {fnum(a+1)} está dividido en {k} partes iguales.{fig}¿Qué número representa el punto P?",
              v, [a + Fr(k - j, k), a - Fr(j, k), Fr(j, k) if a else Fr(j, k + 1), Fr(j + 1, k + 1) + a, a + Fr(j, k + 1)],
              f"Cada parte mide {frac(Fr(1,k))}. Desde {fnum(a)} se avanza {j} parte{'s' if j>1 else ''} hacia la derecha: {fnum(a)} + {frac(Fr(j,k))} = <b>{frac(v)}</b>." + (" Ojo con los negativos: avanzar a la derecha acerca al cero." if a < 0 else ""),
              fmt=frac)

@T("m1", "enteros", 2)
def ent_receta(r):
    p0, p1 = r.choice([(4, 6), (4, 10), (6, 9), (4, 12), (8, 12), (6, 15), (8, 20), (4, 14)]); q = r.choice([Fr(1, 2), Fr(3, 4), Fr(2, 3), Fr(1, 4), Fr(5, 4), Fr(3, 2)])
    ing = r.choice(["leche", "harina", "azúcar", "avena", "aceite"]); v = q * p1 / p0; k = p1 // p0; más = Fr(p1 - p0, p0) * q
    return nq("Fracciones en contexto", f"Una receta para {p0} personas lleva {frac(q)} de taza de {ing}. Si se mantiene la proporción, ¿cuántas tazas de {ing} se necesitan para {p1} personas?",
              v, [más, q * (k + 1), q * k if p1 % p0 else q + k - 1], f"Para una persona: {frac(q)} : {p0} = {frac(q/p0)} de taza. Para {p1} personas: {p1} · {frac(q/p0)} = <b>{frac(v)}</b>. El valor {frac(más)} es solo lo que se agrega para las {p1-p0} personas extra.", fmt=frac)

@T("m1", "enteros")
def ent_saldo(r):
    s = r.randint(8, 30) * 1000; g = [r.randint(5, 18) * 1000 for _ in range(2)]; ab = r.randint(5, 20) * 1000; f = s - g[0] - g[1] + ab; d = s - g[0] - g[1]
    exige(d < 0 and f != 0)
    return nq("Números enteros en contexto", f"Una cuenta con línea de crédito permite saldo negativo. El lunes tenía {money(s)}; el martes se pagaron dos compras, de {money(g[0])} y {money(g[1])}, y el miércoles se depositaron {money(ab)}. ¿Cuál es el saldo final?",
              f, [ab - d, d, s - g[0] + ab, -f], f"Se parte en {fnum(s)} y se restan las compras: {fnum(s)} − {fnum(g[0])} − {fnum(g[1])} = {fnum(d)}. Al sumar el depósito: {fnum(d)} + {fnum(ab)} = <b>{'−' if f < 0 else ''}{money(abs(f))}</b>. El saldo negativo es una deuda: el depósito primero la paga, no se suma a ella.",
              fmt=lambda x: ("−" if x < 0 else "") + money(abs(x)), neg=True)

@T("m1", "porcentaje")
def por_ponderado(r):
    n1, n2 = r.sample([20, 25, 30, 40, 50, 60, 80, 100, 120], 2); p1, p2 = r.sample([10, 20, 25, 30, 40, 50, 60, 70, 75, 80], 2)
    a, b = entero(Fr(n1 * p1, 100)), entero(Fr(n2 * p2, 100)); v = Fr((a + b) * 100, n1 + n2); exige((v * 2).denominator == 1 and v != Fr(p1 + p2, 2))
    que = r.choice(["usa lentes", "llega en transporte público", "practica algún deporte", "tiene mascota"])
    return nq("Porcentaje de grupos distintos", f"En el colegio A hay {n1} estudiantes de cuarto medio y el {p1}% {que}. En el colegio B hay {n2} y el {p2}% {que}. Si se juntan los estudiantes de cuarto medio de ambos colegios, ¿qué porcentaje {que}?",
              v, [Fr(p1 + p2, 2), Fr(n1 * p2 + n2 * p1, n1 + n2), p1 + p2 if p1 + p2 < 100 else abs(p1 - p2)], f"Colegio A: {p1}% de {n1} = {a}. Colegio B: {p2}% de {n2} = {b}. En total son {a+b} de {n1+n2}: {a+b} : {n1+n2} · 100 = <b>{pct(v)}</b>. Promediar {p1}% y {p2}% no sirve, porque los grupos tienen distinto tamaño.", fmt=pct)

@T("m1", "porcentaje")
def por_ofertas(r):
    P = r.choice([2000, 3000, 4000, 5000, 6000, 8000]); d = r.choice([20, 25, 30, 35]); s = r.choice([40, 50, 60, 80])
    prod = r.choice(["cuadernos", "libros", "entradas", "plantas", "tazones"]); seg = P * (100 - s) // 100
    A, B, C = 4 * P * (100 - d) // 100, 3 * P, 2 * (P + seg); exige(len({A, B, C}) == 3)
    m = {A: "A", B: "B", C: "C"}; v = min(m); otros = sorted(x for x in m if x != v)
    return nq("Comparar ofertas", f"Tres tiendas venden {prod} iguales a {money(P)} por unidad, con estas ofertas:{table(['Tienda','Oferta'],[['A',f'{d}% de descuento en cada unidad'],['B','Lleva 3 y paga 2'],['C',f'{s}% de descuento en la segunda unidad de cada par']])}Una persona necesita exactamente 4 unidades. ¿Cuánto paga en la tienda que más le conviene?",
              v, otros + [4 * P], f"Por 4 unidades: A cobra 4 · {fnum(P)} · {fnum(Fr(100-d,100))} = {money(A)}; B cobra 3 · {fnum(P)} = {money(B)}, porque la cuarta se paga completa; C cobra 2 · ({fnum(P)} + {fnum(seg)}) = {money(C)}. Conviene la tienda {m[v]}: <b>{money(v)}</b>.", fmt=money)

@T("m1", "porcentaje")
def por_parte_total(r):
    p = r.choice([15, 20, 25, 35, 40, 60, 65]); T0 = r.choice([120, 160, 180, 200, 240, 300, 320, 400]); a = entero(Fr(p * T0, 100)); resto = T0 - a
    que = r.choice([("Una persona ha leído el {p}% de las páginas de un libro. Quedan {x} por leer.", "¿Cuántas páginas tiene el libro en total?", "páginas ya leídas"), ("Se ha vendido el {p}% de los asientos de un teatro. Quedan {x} sin vender.", "¿Cuántos asientos tiene el teatro en total?", "asientos ya vendidos"),
                    ("Se ha plantado el {p}% de los árboles de un proyecto. Faltan {x} por plantar.", "¿Cuántos árboles considera el proyecto en total?", "árboles ya plantados")])
    malas = [x for x in (Fr(resto * 100, p), Fr(a), Fr(resto * (100 + p), 100), Fr(resto + p)) if x.denominator == 1]
    return nq("Encontrar el total", f"{que[0].format(p=p, x=resto)} {que[1]}", T0, malas, f"Lo que queda es 100% − {p}% = {100-p}% del total. Si el {100-p}% es {resto}, el total es {resto} · 100 : {100-p} = <b>{fnum(T0)}</b>. El valor {a} corresponde solo a {'las' if que[2][0] == 'p' else 'los'} {que[2]}.")

@T("m1", "potencias", 2)
def pot_entre(r):
    n = r.randint(4, 15); A = r.randint(n * n + 1, (n + 1) ** 2 - 1)
    s = r.choice([("Un terreno cuadrado tiene un área de {A} m²", "metros", "el lado del terreno"), ("Una mesa cuadrada tiene una cubierta de {A} dm²", "decímetros", "el lado de la mesa")])
    f = lambda a: f"Entre {a} y {a+1} {s[1]}"
    return tq("Estimar raíces", f"{s[0].format(A=A)}. Sin usar calculadora, ¿entre qué números enteros consecutivos está la medida de {s[2]}?".replace("de el", "del"), f(n), [f(A // 4), f(n + 1), f(n - 1), f(A // 2)],
              f"El lado es {root(A)}. Como {n}² = {n*n} y {n+1}² = {(n+1)**2}, y {A} está entre ambos, el lado está <b>entre {n} y {n+1}</b> {s[1]}. Dividir por 4 daría el lado si {A} fuera el perímetro.")

@T("m1", "potencias")
def pot_doblez(r):
    e = r.choice([0.05, 0.1, 0.2, 0.5]); k = r.randint(3, 6); v = Fr(str(e)) * 2 ** k
    return nq("Crecimiento exponencial", f"Una lámina de {fnum(e)} mm de grosor se dobla por la mitad {k} veces seguidas. ¿Cuál es el grosor final, en milímetros?",
              v, [Fr(str(e)) * 2 * k, Fr(str(e)) * 2 ** (k - 1), Fr(str(e)) * k * k, Fr(str(e)) * k], f"Cada doblez duplica el grosor: {fnum(e)} · 2<sup>{k}</sup> = {fnum(e)} · {2**k} = <b>{fnum(v)} mm</b>. Multiplicar por 2 · {k} supone que siempre se agrega lo mismo, y no es así.", fmt=con("mm"))

@T("m1", "potencias")
def pot_cubos(r):
    a, b = r.choice([(6, 2), (8, 2), (9, 3), (10, 2), (12, 3), (12, 4), (10, 5), (8, 4), (15, 5), (12, 2), (20, 4), (20, 5)]); n = (a // b) ** 3
    return nq("Potencias y volumen", f"Una caja cúbica tiene un volumen de {fnum(a**3)} cm³ y se llena por completo con cubitos de {b} cm de arista. ¿Cuántos cubitos caben?",
              n, [Fr(a ** 3, b), a // b, (a // b) ** 2, 3 * (a // b)], f"La arista de la caja es ∛{fnum(a**3)} = {a} cm. En cada dirección caben {a} : {b} = {a//b} cubitos: {a//b}³ = <b>{fnum(n)}</b>. Dividir {fnum(a**3)} por {b} mezcla volumen con largo.", chk=Fr(a ** 3, b ** 3), fmt=lambda x: fnum(round(x)))

# ===================== ÁLGEBRA =====================
@T("m1", "expresiones")
def exp_patron(r):
    a, b = r.choice([(3, 1), (2, 1), (4, 1), (5, 1), (2, 3), (3, 2), (4, 3), (5, 2), (4, 2), (6, 1), (3, 4)]); obj = r.choice(["palitos de fósforo", "baldosas", "fichas", "tubos"])
    fila = [a * i + b for i in range(1, 5)]
    return tq("Patrones", f"Con {obj} se arma una secuencia de figuras. La tabla muestra cuántas piezas usa cada una:{table_h([['Figura', 1, 2, 3, 4], ['Piezas', *fila]])}Si el patrón continúa, ¿qué expresión representa la cantidad de piezas de la figura n?",
              f"{a}n + {b}", [f"{a}n + {a+b}", f"{a+b}n", f"n + {a}"], f"De una figura a la siguiente se agregan {a} piezas, por eso va {a}n. En la figura 1 debe dar {fila[0]}: {a} · 1 + {b} = {fila[0]}. La expresión es <b>{a}n + {b}</b>, y en la figura 4 da {fila[3]}. La expresión {a+b}n solo funciona para la figura 1.")

@T("m1", "expresiones")
def exp_patron_cual(r):
    a = r.randint(3, 7); b = r.randint(1, 4); n = r.randint(9, 25); N = a * n + b; obj = r.choice(["palitos de fósforo", "baldosas", "fichas", "tubos"]); fila = [a * i + b for i in range(1, 5)]
    return nq("Patrones", f"Con {obj} se arma una secuencia de figuras. La tabla muestra cuántas piezas usa cada una:{table_h([['Figura', 1, 2, 3, 4], ['Piezas', *fila]])}Si el patrón continúa, ¿qué número tiene la figura que usa exactamente {N} piezas?",
              n, [n - 1, n - 4, n + 1], f"Cada figura agrega {a} piezas, así que la figura n usa {a}n + {b}. Se plantea {a}n + {b} = {N}: {a}n = {N-b} y n = <b>{n}</b>. Comprobación: {a} · {n} + {b} = {N}.", chk=Fr(N - fila[0], a) + 1)

@T("m1", "expresiones")
def exp_borde(r):
    w = r.choice([1, 2, 3]); d = 2 * w
    c = r.choice([("Una piscina rectangular", "un pasillo de baldosas", "el pasillo"), ("Un jardín rectangular", "un camino de gravilla", "el camino"), ("Una huerta rectangular", "una franja de pasto", "la franja")])
    return tq("Áreas con expresiones", f"{c[0]} mide a metros de largo y b metros de ancho. A su alrededor, por los cuatro lados, hay {c[1]} de {w} m de ancho. ¿Qué expresión representa solo el área que ocupa {c[2]}, en m²?",
              f"(a + {d})(b + {d}) − ab", [f"(a + {w})(b + {w}) − ab", f"(a + {d})(b + {d})", f"{d}a + {d}b", f"{w}ab"],
              f"{c[2][0].upper()+c[2][1:]} agrega {w} m a cada lado, o sea {d} m al largo y {d} m al ancho. El rectángulo grande mide (a + {d})(b + {d}); se le resta el interior, ab: <b>(a + {d})(b + {d}) − ab</b>. Con {d}a + {d}b faltan las cuatro esquinas.")

@T("m1", "expresiones", 2)
def exp_mental(r):
    n = r.choice([20, 30, 40, 50, 60, 70, 80, 100, 200]); k = r.choice([1, 2, 3]); v = n * n - k * k
    return tq("Productos notables en contexto", f"Para calcular {n+k} · {n-k} sin calculadora, una estudiante usa un producto notable. ¿Cuál de estos procedimientos es correcto?",
              f"{n}² − {k}² = {fnum(v)}", [f"{n}² + {k}² = {fnum(n*n+k*k)}", f"({n} − {k})² = {fnum((n-k)**2)}", f"{n}² − 2 · {n} · {k} = {fnum(n*n-2*n*k)}"], f"{n+k} · {n-k} = ({n} + {k})({n} − {k}), una suma por su diferencia: <b>{n}² − {k}² = {fnum(v)}</b>.")

@T("m1", "proporcionalidad", 2)
def pro_mezcla(r):
    a, b = r.choice([(2, 3), (3, 5), (2, 5), (3, 4), (3, 7), (4, 5), (3, 2), (5, 2), (5, 3)]); k = r.randint(2, 12); t = (a + b) * k
    s = r.choice([("pintura verde", "pintura azul", "pintura amarilla", "litros"), ("mortero", "cemento", "arena", "baldes"), ("jugo", "concentrado", "agua", "vasos")])
    return nq("Razones", f"Para preparar {s[0]} se mezclan {s[1]} y {s[2]} en la razón {a} : {b}, en ese orden. Si se necesitan {t} {s[3]} de mezcla, ¿cuántos {s[3]} de {s[1]} hay que usar?",
              a * k, [b * k, k] + [x for x in (Fr(t, 2),) if x.denominator == 1] + [abs(b - a) * k], f"La mezcla se divide en {a} + {b} = {a+b} partes iguales. Cada parte: {t} : {a+b} = {k} {s[3]}. De {s[1]} van {a} partes: {a} · {k} = <b>{a*k} {s[3]}</b>. La fracción {frac(Fr(a,b))} compara los dos ingredientes entre sí, no con el total.",
              fmt=con(s[3]), chk=Fr(a, a + b) * t)

@T("m1", "proporcionalidad")
def pro_obra(r):
    n = r.randint(3, 8); d = r.randint(8, 20); h = r.randint(2, 5); m = r.randint(2, 6); resto = Fr(n * (d - h), n + m); v = entero(resto); exige(v >= 2)
    return nq("Proporcionalidad inversa", f"{n} personas pueden pintar un edificio en {d} días, trabajando al mismo ritmo. Después de {h} días se suman {m} personas más, que trabajan igual. ¿En cuántos días más terminan?",
              v, [x for x in (Fr(d - h), Fr(v + h), Fr(n * d, n + m), Fr(d - h - m)) if x.denominator == 1 and x > 1], f"El trabajo total es {n} · {d} = {n*d} días-persona. En {h} días se hicieron {n*h} y quedan {n*(d-h)}. Con {n+m} personas: {n*(d-h)} : {n+m} = <b>{v} días más</b>. Contados desde el principio son {v+h} días.", fmt=con("días"))

@T("m1", "proporcionalidad")
def pro_tabla(r):
    k = r.choice([2, 3, 4, 5, 6]); x = sorted(r.sample([2, 3, 4, 5, 6, 8, 10], 3)); c = r.choice([1, 2, 3, 4]); N = r.choice([60, 120, 240])
    f = lambda ys: "y = " + ", ".join(fnum(y) for y in ys)
    exige(all(N % i == 0 for i in x))
    s = r.choice(["cuatro experimentos", "cuatro registros distintos", "cuatro mediciones"])
    return tq("Reconocer proporcionalidad", f"En {s}, la variable x tomó los valores {x[0]}, {x[1]} y {x[2]}, en ese orden, y se anotó el valor de y. ¿En cuál y es directamente proporcional a x?",
              f([k * i for i in x]), [f([k * i + c for i in x]), f([N // i for i in x]), f([i * i + 1 for i in x])],
              f"En la proporcionalidad directa el cociente y : x es siempre el mismo. En <b>{f([k*i for i in x])}</b> siempre da {k}. Que ambas variables aumenten no basta: en {f([k*i+c for i in x])} también crecen, pero el cociente cambia.")

@T("m1", "proporcionalidad")
def pro_viaje(r):
    v1, v2 = r.choice([(60, 80), (80, 100), (60, 90), (90, 120), (75, 100), (50, 75), (60, 100), (80, 120), (40, 60)]); t = r.choice([2, 3, 4, 5, 6]); d = v1 * t; t2 = Fr(d, v2); dif = (t - t2) * 60; m = entero(dif)
    hora = f"{fnum(t2)} h" if t2.denominator == 1 else f"{d} : {v2} = {frac(t2)} de hora"
    return nq("Proporcionalidad inversa", f"Un auto demora {t} horas en un recorrido cuando viaja a {v1} km/h. Si hiciera el mismo recorrido a {v2} km/h, ¿cuántos minutos menos demoraría?",
              m, [t * 60 * Fr(v2 - v1, v1), t2 * 60, v2 - v1], f"La distancia es {v1} · {t} = {d} km. A {v2} km/h tarda {hora}, que son {fnum(t2*60)} minutos. Antes tardaba {t*60} minutos: ahorra {t*60} − {fnum(t2*60)} = <b>{m} minutos</b>. Que la rapidez suba en cierto porcentaje no significa que el tiempo baje en ese mismo porcentaje.", fmt=con("minutos"))

@T("m1", "ecuaciones")
def ecu_edades(r):
    h = r.randint(4, 15); k = r.choice([2, 3, 4]); y = r.randint(3, 12); p = k * (h + y) - y; exige(24 <= p <= 60 and p - h >= 18 and p % h)
    malas = [Fr(y + h), Fr(p - k * h) if k > 2 else Fr(p - h), Fr(p, k) - h, Fr(p - h), Fr(h)]
    return nq("Planteamiento", f"Hoy una madre tiene {p} años y su hijo, {h}. ¿En cuántos años más la edad de la madre será {['','','el doble','el triple','el cuádruple'][k]} de la edad del hijo?",
              y, [x for x in malas if x.denominator == 1 and x > 0], f"En x años tendrán {p} + x y {h} + x. Se plantea {p} + x = {k}({h} + x), es decir, {p} − {k*h} = {k-1 if k > 2 else ''}x. Entonces x = <b>{y} años</b>. Comprobación: {p+y} = {k} · {h+y}. Hay que sumar los años a los dos, no solo a uno.", fmt=con("años"))

@T("m1", "ecuaciones")
def ecu_planes(r):
    f1, f2 = sorted(r.sample([3000, 5000, 6000, 8000, 9000, 12000, 15000], 2)); v2, v1 = sorted(r.sample([50, 80, 100, 120, 150, 200, 250], 2))
    n = entero(Fr(f2 - f1, v1 - v2)); exige(10 <= n <= 200); cual = r.choice("AB"); si, no, sg, op = ("más", "menos", "&gt;", "&lt;") if cual == "B" else ("menos", "más", "&lt;", "&gt;"); m = Fr(f2 - f1, v1 + v2)
    otra = f"Para {si} de {fnum(m)} páginas" if m.denominator == 1 else "Para cualquier cantidad de páginas"
    return tq("Inecuación en contexto",
              f"Dos servicios de impresión cobran un cargo fijo más un valor por página:{table(['Servicio','Cargo fijo','Por página'],[['A',money(f1),money(v1)],['B',money(f2),money(v2)]])}¿Para qué cantidad de páginas es más barato el servicio {cual}?",
              f"Para {si} de {n} páginas", [f"Para {no} de {n} páginas", otra, f"Solo para {n} páginas"], f"{cual} es más barato cuando {fnum(f1)} + {v1}x {sg} {fnum(f2)} + {v2}x. Se obtiene {v1-v2}x {sg} {fnum(f2-f1)}, o sea x {sg} {n}: <b>para {si} de {n} páginas</b>. Con {n} páginas ambos cobran {money(f1+v1*n)}.")

@T("m1", "ecuaciones")
def ecu_rect(r):
    a = r.randint(4, 15); d = r.randint(2, 9); l = a + d; P = 2 * (a + l)
    s = r.choice(["Un terreno rectangular", "Una cancha rectangular", "Un mural rectangular"])
    return nq("Ecuaciones y perímetro", f"{s} mide {d} m más de largo que de ancho y su perímetro es {P} m. ¿Cuál es su área?",
              a * l, [P, a * a, l * l, (P // 2 - d) * d], f"Si el ancho es x, el largo es x + {d}. Perímetro: 2(x + x + {d}) = {P}, entonces 4x = {P-2*d} y x = {a}. El largo es {l} m. Área: {a} · {l} = <b>{fnum(a*l)} m²</b>.", fmt=con("m²"))

@T("m1", "sistemas", 1)
def sis_grafico(r):
    x, y = r.randint(2, 5), r.randint(2, 5); m1, m2 = r.choice([(1, -1), (2, -1), (1, -2), (-1, 0.5), (0.5, -1)]); n1, n2 = y - m1 * x, y - m2 * x
    exige(float(n1).is_integer() and float(n2).is_integer() and abs(n1) <= 6 and 0 < n2 <= 9 and n1 != n2)
    lo, hi = -2, 9
    def seg(m, n):
        ps = [(t / 10, m * t / 10 + n) for t in range(lo * 10, hi * 10 + 1) if lo <= m * t / 10 + n <= hi]; return ps[0], ps[-1]
    s = 220; sc = (s - 28) / (hi - lo); X = lambda v: 14 + (v - lo) * sc; Y = lambda v: s - 14 - (v - lo) * sc
    b = "".join(f'<line x1="{X(v):.1f}" y1="14" x2="{X(v):.1f}" y2="{s-14}" stroke="var(--rule)" stroke-width="0.8"/><line x1="14" y1="{Y(v):.1f}" x2="{s-14}" y2="{Y(v):.1f}" stroke="var(--rule)" stroke-width="0.8"/>' for v in range(lo, hi + 1))
    b += f'<line x1="{X(0):.1f}" y1="10" x2="{X(0):.1f}" y2="{s-10}"/><line x1="10" y1="{Y(0):.1f}" x2="{s-10}" y2="{Y(0):.1f}"/>' + "".join(txt(X(v), Y(0) + 12, v, 9) + txt(X(0) - 7, Y(v) + 3, v, 9) for v in (1, 2, 3, 4, 5, 6, 7, 8))
    for i, (m, n) in enumerate([(m1, n1), (m2, n2)]):
        (xa, ya), (xb, yb) = seg(m, n); b += f'<line x1="{X(xa):.1f}" y1="{Y(ya):.1f}" x2="{X(xb):.1f}" y2="{Y(yb):.1f}" stroke="var(--accent)" stroke-width="2.4"{" stroke-dasharray=\"6 4\"" if i else ""}/>'
    f = lambda a, c: f"x = {fnum(a)}, y = {fnum(c)}"; exige(x != y)
    return tq("Interpretar el gráfico de un sistema", f"En el plano se dibujaron las dos rectas de un sistema de ecuaciones.{svg(s, s, b, 'Dos rectas que se cortan en un punto del primer cuadrante')}¿Cuál es la solución del sistema?", f(x, y), [f(y, x), f(0, int(n1) or int(n2)), f(0, int(n2)), f(x, 0)],
              f"La solución es el punto que pertenece a las dos rectas a la vez: donde se cortan. Ese punto es ({x}, {y}), es decir, <b>{f(x,y)}</b>. Los cortes con el eje y son de una sola recta.")

@T("m2", "rectas")
def sis_param(r):
    a, b = r.choice([(2, 3), (3, 4), (2, 5), (3, 2), (4, 5), (5, 3)]); k = r.choice([2, 3, 4, 5]); c = r.randint(3, 12); d = c * k + r.choice([-2, -1, 1, 2, 3])
    return nq("Cantidad de soluciones", f"En el siguiente sistema, k es un número real:<br>{a}x + {b}y = {c}<br>{a*k}x + ky = {d}<br>¿Para qué valor de k el sistema <b>no tiene solución</b>?",
              b * k, [b, k, b + (a * k - a), a * k], f"No hay solución cuando las rectas son paralelas y distintas: los coeficientes son proporcionales, pero los términos libres no. {a} · {k} = {a*k}, entonces k = {b} · {k} = <b>{b*k}</b>. Como {c} · {k} = {c*k} ≠ {d}, las rectas no coinciden.", fmt=lambda x: fnum(x))

@T("m1", "sistemas")
def sis_ventas(r):
    a, n = r.randint(12, 60), r.randint(10, 50); pa, pn = r.choice([(5000, 3000), (4000, 2500), (6000, 3500), (3500, 2000), (8000, 5000)]); T0, M = a + n, a * pa + n * pn; exige(a != n)
    return nq("Sistema en contexto", f"En una función de teatro se vendieron {T0} entradas y se reunieron {money(M)}. La entrada de adulto costaba {money(pa)} y la de niño, {money(pn)}. ¿Cuánto dinero se reunió <b>solo por las entradas de niño</b>?",
              n * pn, [a * pa, a * pn, n * pa, Fr(M, 2)], f"Si las {T0} entradas fueran de niño, serían {money(T0*pn)}. Faltan {money(M-T0*pn)}, y cada adulto agrega {money(pa-pn)}: hay {fnum(M-T0*pn)} : {fnum(pa-pn)} = {a} adultos y {n} niños. Por los niños: {n} · {fnum(pn)} = <b>{money(n*pn)}</b>. Ojo: {money(a*pa)} es lo reunido por adultos.", fmt=lambda x: money(round(x)))

@T("m1", "lineal")
def lin_grafico(r):
    b = r.choice([1000, 2000, 3000, 4000, 5000]); m = r.choice([500, 1000, 1500, 2000]); xs = 6; ym = b + m * xs
    paso = next(p for p in (1000, 2000, 2500, 5000) if ym / p <= 6); exige(b % paso == 0); x1 = next((x for x in (2, 4, 3, 5) if (b + m * x) % paso == 0), 4)
    fig = recta_xy([(0, b), (xs, ym)], xs, math.ceil(ym / paso) * paso, 1, paso, "horas", "precio ($)", "Gráfico del precio según las horas de arriendo", marcas=[(x1, b + m * x1, f"({x1}; {fnum(b+m*x1)})"), (0, b, "")])
    g = lambda p, q: f"f(x) = {fnum(p)}x + {fnum(q)}"; prom = Fr(b + m * x1, x1)
    return tq("Función afín desde un gráfico", f"El gráfico muestra el precio de arrendar una bicicleta según las horas de uso.{fig}¿Qué función representa el precio, en pesos, por x horas?", g(m, b), [g(b, m), g(prom, b) if prom.denominator == 1 else f"f(x) = {fnum(b+m)}x", f"f(x) = {fnum(m)}x", g(m + 500, b)],
              f"El cargo fijo es el corte con el eje vertical: {fnum(b)}. La pendiente es ({fnum(b+m*x1)} − {fnum(b)}) : {x1} = {fnum(m)} pesos por hora. Entonces <b>{g(m,b)}</b>. Para la pendiente hay que descontar el cargo fijo antes de dividir.")

@T("m1", "lineal")
def lin_vaciado(r):
    k = r.choice([20, 25, 30, 40, 50, 60]); V = k * r.choice([12, 15, 18, 20, 24, 30]); q = k * r.randint(2, 6); t = (V - q) // k
    return nq("Modelar con función afín", f"Un estanque tiene {fnum(V)} litros de agua y se vacía a un ritmo constante de {k} litros por minuto. ¿Después de cuántos minutos quedarán {q} litros?",
              t, [Fr(V, k), Fr(q, k), Fr(V + q, k)], f"Lo que queda después de t minutos es {fnum(V)} − {k}t. Se plantea {fnum(V)} − {k}t = {q}, entonces {k}t = {fnum(V-q)} y t = <b>{t} minutos</b>. En {V//k} minutos el estanque quedaría vacío.", fmt=con("minutos"))

@T("m1", "lineal")
def lin_tramos(r):
    L = r.choice([10, 15, 20]); a = r.choice([400, 500, 600, 700]); b = a + r.choice([200, 300, 400]); f = r.choice([1000, 1500, 2000]); x = L + r.randint(3, 12); v = f + L * a + (x - L) * b
    return nq("Función por tramos en contexto", f"Una empresa de agua cobra un cargo fijo de {money(f)}, más {money(a)} por cada m³ hasta los {L} m³ y {money(b)} por cada m³ que pase de {L}. ¿Cuánto paga una casa que consumió {x} m³?",
              v, [f + x * b, f + x * a, L * a + (x - L) * b, f + L * a + x * b], f"Primeros {L} m³: {L} · {a} = {fnum(L*a)}. Exceso: {x} − {L} = {x-L} m³, que cuestan {x-L} · {fnum(b)} = {fnum((x-L)*b)}. Con el cargo fijo: {fnum(f)} + {fnum(L*a)} + {fnum((x-L)*b)} = <b>{money(v)}</b>. El precio alto se aplica solo al exceso.", fmt=money)

@T("m1", "cuadratica")
def cua_proyectil(r):
    T0 = r.choice([2, 4, 6, 8, 10, 12]); v = 5 * T0; h = Fr(5 * T0 * T0, 4); q = r.choice(["máx", "suelo", "sobre", "sobre"])
    p = f"La altura de un objeto lanzado hacia arriba se modela con h(t) = −5t² + {v}t, con h en metros y t en segundos. "
    if q == "sobre":
        t1 = r.randint(1, 5); exige(2 * t1 < T0); H = 5 * t1 * (T0 - t1)
        return nq("Inecuación cuadrática en contexto", p + f"¿Durante cuántos segundos el objeto está a {H} m de altura o más?", T0 - 2 * t1, [t1, T0 - t1, T0], f"Se busca cuándo la altura es exactamente {H}: −5t² + {v}t = {H}, o sea t² − {T0}t + {t1*(T0-t1)} = 0, que es (t − {t1})(t − {T0-t1}) = 0. Pasa por esa altura al subir (t = {t1}) y al bajar (t = {T0-t1}). Entre medio transcurren {T0-t1} − {t1} = <b>{T0-2*t1} s</b>.", fmt=con("s"))
    if q == "máx":
        return nq("Máximo en contexto", p + "¿Cuál es la altura máxima que alcanza?", h, [v, Fr(T0, 2), h * 2, v * T0], f"El máximo está en t = −{v} : (2 · (−5)) = {fnum(Fr(T0,2))} s. La altura es h({fnum(Fr(T0,2))}) = −5 · {fnum(Fr(T0*T0,4))} + {v} · {fnum(Fr(T0,2))} = <b>{fnum(h)} m</b>. Ojo: {fnum(Fr(T0,2))} es el tiempo, no la altura.", fmt=con("m"))
    return nq("Ceros en contexto", p + "¿Cuántos segundos después del lanzamiento vuelve al suelo?", T0, [Fr(T0, 2), v, 2 * T0], f"En el suelo la altura es 0: −5t² + {v}t = 0, o sea t(−5t + {v}) = 0. Las soluciones son t = 0 (el lanzamiento) y t = {v} : 5 = <b>{T0} s</b>. A los {fnum(Fr(T0,2))} s está en el punto más alto.", fmt=con("s"))

@T("m1", "cuadratica")
def cua_ingreso(r):
    P = r.choice([2000, 3000, 4000, 5000]); N = r.choice([80, 100, 120, 200]); s = r.choice([100, 200, 500]); c = r.choice([2, 4, 5, 10])
    k = r.choice([("un café", "cafés"), ("una entrada", "entradas"), ("un libro", "libros"), ("un almuerzo", "almuerzos")])
    return tq("Modelar con función cuadrática", f"Una tienda vende {N} {k[1]} al día a {money(P)} cada unidad. Por cada {money(s)} que baja el precio, vende {c} unidades más. Si baja el precio x veces, en {money(s)} cada vez, ¿qué función representa el ingreso diario, en pesos?",
              f"I(x) = ({fnum(P)} − {s}x)({N} + {c}x)", [f"I(x) = ({fnum(P)} − x)({N} + x)", f"I(x) = ({fnum(P)} + {s}x)({N} − {c}x)", f"I(x) = {fnum(P)} · {N} − {fnum(s*c)}x"], f"Ingreso = precio · cantidad. El precio queda en {fnum(P)} − {s}x y la cantidad en {N} + {c}x: <b>I(x) = ({fnum(P)} − {s}x)({N} + {c}x)</b>.")

@T("m1", "cuadratica")
def cua_ingreso_max(r):
    P = r.choice([2000, 3000, 4000, 5000, 6000]); N = r.choice([20, 30, 40, 50, 60, 80, 100]); s = r.choice([100, 200, 250, 500]); c = r.choice([2, 4, 5, 10]); x = entero((Fr(P, s) - Fr(N, c)) / 2); exige(x >= 2)
    k = r.choice(["un almuerzo", "una entrada al cine", "un libro usado", "un corte de pelo"])
    return nq("Máximo en contexto", f"El precio de {k} es {money(P)}. Si se baja x veces, en {money(s)} cada vez, el ingreso diario del negocio se modela con I(x) = ({fnum(P)} − {s}x)({N} + {c}x), en pesos. ¿Con qué precio se obtiene el mayor ingreso?",
              P - s * x, [s * x, Fr(P, 2), P, x], f"I(x) es 0 cuando x = {P//s} y cuando x = −{fnum(Fr(N,c))}. El máximo está justo al medio: x = ({P//s} − {fnum(Fr(N,c))}) : 2 = {x}. Son {x} rebajas de {money(s)}: el precio es {fnum(P)} − {fnum(s*x)} = <b>{money(P-s*x)}</b>. El valor {money(s*x)} es la rebaja, no el precio.", fmt=money)

@T("m1", "cuadratica")
def cua_raices_eje(r):
    a = r.randint(1, 4); d = r.choice([2, 3, 4, 5, 6]); b = a + 2 * d; k = r.choice([Fr(1, 4), Fr(1, 2), Fr(1, 5), Fr(1, 8), Fr(1, 10)]); m = a + d; v = k * d * d; exige(1 <= v <= 9 and (v * 100).denominator == 1)
    s = r.choice([("El corte de un canal de riego", "Los bordes del canal", "la profundidad máxima del canal"), ("El corte de una pista de patinaje cóncava", "Los bordes de la pista", "la profundidad máxima de la pista"), ("El corte de una zanja", "Los bordes de la zanja", "la profundidad máxima de la zanja")])
    return nq("Vértice desde los ceros", f"{s[0]} se modela con f(x) = {fnum(k,3)}(x − {a})(x − {b}), con x y f(x) en metros. {s[1]} están a nivel del suelo, donde f(x) = 0. ¿Cuál es {s[2]}?",
              v, [m, k * a * b, d * d, d], f"Los ceros son {a} y {b}, y el punto más bajo está justo al medio: x = ({a} + {b}) : 2 = {m}. Se evalúa: f({m}) = {fnum(k,3)} · {m-a} · (−{b-m}) = −{fnum(v)}. La profundidad máxima es <b>{fnum(v)} m</b>. El valor {m} es la posición del punto más bajo, no su profundidad.", fmt=con("m"))

# ===================== GEOMETRÍA =====================
ESC = [(7, 24, 25), (15, 20, 25), (16, 63, 65), (33, 56, 65), (25, 60, 65), (39, 52, 65), (30, 40, 50), (14, 48, 50)]
@T("m1", "pitagoras")
def pit_escalera(r):
    f = r.choice([Fr(1, 10), Fr(1, 5), Fr(2, 5)]); L, p1, h1, p2, h2 = [x * f for x in (25, 7, 24, 15, 20)]; q = r.choice(["baja", "corre"]); R = lambda x: root(f"{fnum(L)}² − {fnum(x)}²")
    if q == "baja":
        return nq("Pitágoras en dos pasos", f"Una escalera de {fnum(L)} m está apoyada en una pared vertical, con su base a {fnum(p1)} m de la pared. La base resbala y queda a {fnum(p2)} m. ¿Cuántos metros bajó el extremo superior?",
                  h1 - h2, [p2 - p1, h2, h1], f"Al inicio la altura es {R(p1)} = {fnum(h1)} m. Después es {R(p2)} = {fnum(h2)} m. Bajó {fnum(h1)} − {fnum(h2)} = <b>{fnum(h1-h2)} m</b>. No baja lo mismo que se corrió la base ({fnum(p2-p1)} m).", fmt=con("m"))
    return nq("Pitágoras en dos pasos", f"Una escalera de {fnum(L)} m está apoyada en una pared vertical y su extremo superior llega a {fnum(h1)} m de altura. La escalera resbala y ese extremo queda a {fnum(h2)} m. ¿Cuántos metros se corrió la base?",
              p2 - p1, [h1 - h2, p2, p1], f"Al inicio la base está a {R(h1)} = {fnum(p1)} m de la pared. Después está a {R(h2)} = {fnum(p2)} m. Se corrió {fnum(p2)} − {fnum(p1)} = <b>{fnum(p2-p1)} m</b>. No se corre lo mismo que bajó el extremo ({fnum(h1-h2)} m).", fmt=con("m"))

TRI = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29)]
@T("m1", "pitagoras")
def pit_rombo(r):
    a, b, c = r.choice(TRI); k = r.choice([1, 2, 3, 4]); a, b, c = a * k, b * k, c * k; exige(c <= 60)
    s = 150; e = 60 / b; fig = svg(190, 2 * a * e + 34, f'<polygon points="{95-b*e:.1f},{a*e+17:.1f} 95,17 {95+b*e:.1f},{a*e+17:.1f} 95,{2*a*e+17:.1f}"/><line x1="{95-b*e:.1f}" y1="{a*e+17:.1f}" x2="{95+b*e:.1f}" y2="{a*e+17:.1f}" stroke-dasharray="5 4"/><line x1="95" y1="17" x2="95" y2="{2*a*e+17:.1f}" stroke-dasharray="5 4"/>', "Rombo con sus dos diagonales punteadas")
    return nq("Perímetro con Pitágoras", f"Un volantín tiene forma de rombo y sus varillas son las diagonales, de {2*a} cm y {2*b} cm.{fig}¿Cuántos centímetros de cinta se necesitan para cubrir todo su borde?",
              4 * c, [2 * (2 * a + 2 * b), 2 * a * b, c, 4 * (a + b)], f"Las diagonales de un rombo se cortan en su punto medio y forman ángulo recto. Cada lado es la hipotenusa de un triángulo de catetos {a} y {b}: {root(f'{a}² + {b}²')} = {c} cm. Perímetro: 4 · {c} = <b>{4*c} cm</b>. El valor {fnum(2*a*b)} es el área.", fmt=con("cm"))

@T("m1", "pitagoras")
def pit_atajo(r):
    a, b, c = r.choice(TRI); k = r.choice([5, 10, 20, 30]); a, b, c = a * k, b * k, c * k; exige(c <= 600)
    s = r.choice(["una plaza rectangular", "un parque rectangular", "un estacionamiento rectangular"])
    return nq("Diagonal en contexto", f"Para ir de una esquina a la esquina opuesta de {s} de {a} m por {b} m, Tomás camina por el borde y Javiera cruza en línea recta por la diagonal. ¿Cuántos metros menos camina Javiera?",
              a + b - c, [c, a + b, b - a, c - a], f"Tomás camina {a} + {b} = {a+b} m. Javiera camina {root(f'{a}² + {b}²')} = {c} m. La diferencia es {a+b} − {c} = <b>{a+b-c} m</b>.", fmt=con("m"))

@T("m1", "pitagoras")
def pit_isosceles(r):
    h, b, c = r.choice([(4, 3, 5), (3, 4, 5), (12, 5, 13), (5, 12, 13), (15, 8, 17), (8, 15, 17), (24, 7, 25)]); k = r.choice([1, 2, 3]); h, b, c = h * k, b * k, c * k
    return nq("Área con Pitágoras", f"El frente de una carpa es un triángulo isósceles de base {2*b} dm y lados iguales de {c} dm. ¿Cuál es el área de ese frente?",
              b * h, [2 * b * h, b * c, 2 * b * c, 2 * b + 2 * c], f"La altura cae en la mitad de la base y forma un triángulo rectángulo de cateto {b} e hipotenusa {c}: altura = {root(f'{c}² − {b}²')} = {h} dm. Área: {2*b} · {h} : 2 = <b>{fnum(b*h)} dm²</b>. Usar {c} como altura es un error: es el lado inclinado.", fmt=con("dm²"))

@T("m1", "pitagoras")
def pit_sendero(r):
    a, b = r.randint(8, 30), r.randint(6, 20); w = r.choice([1, 2]); exige(a > b); v = (a + 2 * w) * (b + 2 * w) - a * b; X = 220; e = X / (a + 2 * w); H = (b + 2 * w) * e
    fig = svg(250, H + 34, f'<rect x="15" y="8" width="{X}" height="{H:.1f}" fill="var(--accent)" fill-opacity=".25"/><rect x="{15+w*e:.1f}" y="{8+w*e:.1f}" width="{a*e:.1f}" height="{b*e:.1f}" fill="var(--card)"/>' + txt(125, 8 + H / 2 + 4, f"{a} m × {b} m", 12) + txt(125, H + 26, f"borde de {w} m", 11), f"Jardín rectangular rodeado por un sendero de {w} m")
    return nq("Área de figuras compuestas", f"Un jardín de {a} m por {b} m está rodeado por un sendero de {w} m de ancho.{fig}¿Cuál es el área del sendero?",
              v, [(a + w) * (b + w) - a * b, 2 * w * (a + b), (a + 2 * w) * (b + 2 * w), a * b], f"El rectángulo exterior mide {a+2*w} m por {b+2*w} m, porque el sendero agrega {w} m a <b>cada</b> lado: {fnum((a+2*w)*(b+2*w))} m². Se resta el jardín: {fnum((a+2*w)*(b+2*w))} − {a*b} = <b>{v} m²</b>.", fmt=con("m²"), chk=2 * w * (a + b) + 4 * w * w)

@T("m1", "pitagoras")
def pit_baldosas(r):
    a, b = r.randint(3, 9), r.randint(2, 7); l = r.choice([20, 25, 50]); n = a * b * (100 // l) ** 2
    return nq("Área y unidades", f"El piso de una sala rectangular de {a} m por {b} m se cubre con baldosas cuadradas de {l} cm de lado, sin dejar espacios. ¿Cuántas baldosas se necesitan?",
              n, [a * b * (100 // l), Fr(a * b * 100, l * l) if (a * b * 100) % (l * l) == 0 else n * 10, a * b * 100, 2 * (a + b) * (100 // l)], f"En cada metro caben 100 : {l} = {100//l} baldosas. A lo largo van {a*(100//l)} y a lo ancho, {b*(100//l)}: {a*(100//l)} · {b*(100//l)} = <b>{fnum(n)}</b>. En 1 m² caben {(100//l)**2} baldosas, no {100//l}.", chk=Fr(a * b * 10000, l * l))

@T("m1", "pitagoras")
def pit_rueda(r):
    R = r.choice([20, 25, 30, 35, 40, 50]); n = r.choice([10, 20, 50, 100, 200]); v = Fr(2 * 3 * R * n, 100)
    return nq("Circunferencia en contexto", f"La rueda de una bicicleta tiene un radio de {R} cm. Si avanza sin resbalar y da {n} vueltas, ¿cuántos metros recorre? Considera π ≈ 3.",
              v, [Fr(3 * R * n, 100), Fr(3 * R * R * n, 100), 2 * v], f"En cada vuelta avanza el perímetro: 2 · π · r ≈ 2 · 3 · {R} = {6*R} cm. En {n} vueltas: {fnum(6*R*n)} cm = <b>{fnum(v)} m</b>. La fórmula π · r² es del área, no del recorrido.", fmt=con("m"))

@T("m1", "pitagoras")
def pit_trapecio(r):
    b, d = r.randint(6, 20), r.randint(4, 16); h = r.randint(4, 14); B = b + d; exige((B + b) * h % 2 == 0); p = r.choice([2000, 3000, 5000]); A = (B + b) * h // 2
    return nq("Área y costo", f"Un terreno tiene forma de trapecio: sus lados paralelos miden {B} m y {b} m, y la distancia entre ellos es {h} m. Sembrar pasto cuesta {money(p)} por m². ¿Cuánto cuesta sembrar todo el terreno?",
              A * p, [(B + b) * h * p, B * h * p, b * h * p, (B + b + h) * p], f"Área del trapecio: ({B} + {b}) · {h} : 2 = {A} m². Costo: {A} · {fnum(p)} = <b>{money(A*p)}</b>. Si se olvida dividir por 2, el costo sale el doble.", fmt=money)

@T("m1", "cuerpos")
def cue_llenado(r):
    l, a = r.choice([(2, 1), (3, 2), (4, 2), (5, 3), (4, 3), (6, 4), (5, 2)]); h = r.choice([Fr(3, 2), 2, Fr(5, 2)]); q = r.choice([10, 20, 25, 50, 100]); V = Fr(l * a * h * 1000); v = V / q / 60; exige(v.denominator in (1, 2) and 2 <= v <= 48 and Fr(l * a * 1000, q * 60) != 1 and Fr(V, q * 600) != 1)
    return nq("Volumen y capacidad", f"Un estanque con forma de prisma recto mide {l} m de largo, {a} m de ancho y {fnum(h)} m de alto. Está vacío y una llave vierte {q} litros por minuto. ¿Cuántas horas tarda en llenarse? (1 m³ = 1.000 litros)",
              v, [Fr(V, q * 100), Fr(l * a * 1000, q * 60), Fr(V, q * 10), 2 * v], f"Volumen: {l} · {a} · {fnum(h)} = {fnum(V/1000)} m³ = {fnum(V)} litros. Tiempo: {fnum(V)} : {q} = {fnum(V/q)} minutos, que son {fnum(V/q)} : 60 = <b>{fnum(v)} horas</b>. Una hora tiene 60 minutos: dividir por 100 es un error.", fmt=con("horas"))

@T("m1", "cuerpos")
def cue_cajas(r):
    a, b, c = r.choice([10, 20, 30]), r.choice([10, 15, 20]), r.choice([5, 10, 15]); x, y, z = r.randint(2, 5), r.randint(2, 5), r.randint(2, 6); n = x * y * z
    return nq("Volumen de un prisma", f"En una caja de {a*x} cm × {b*y} cm × {c*z} cm se guardan paquetes de {a} cm × {b} cm × {c} cm, todos en la misma posición y sin dejar espacios. ¿Cuántos paquetes caben?",
              n, [x + y + z, x * y, y * z, 2 * n], f"Caben {a*x} : {a} = {x} a lo largo, {b*y} : {b} = {y} a lo ancho y {c*z} : {c} = {z} a lo alto. En total: {x} · {y} · {z} = <b>{n}</b>. Se multiplica, no se suma.", chk=Fr(a * x * b * y * c * z, a * b * c))

@T("m1", "cuerpos")
def cue_cilindro_cambia(r):
    k = r.choice([2, 3, 4]); m = r.choice([2, 3, 4, 5]); v = Fr(k * k, m); palabra = {2: "el doble", 3: "el triple", 4: "el cuádruple"}[k]; med = {2: "la mitad", 3: "un tercio", 4: "un cuarto", 5: "un quinto"}[m]
    exige(v != 1)
    return nq("Variación del volumen", f"Se comparan dos tarros cilíndricos. El radio del tarro B es {palabra} del radio de A, y la altura de B es {med} de la altura de A. ¿Por qué número hay que multiplicar el volumen de A para obtener el de B?",
              v, [Fr(k, m), k * k, k * k * m, k], f"El volumen es π · r² · h. El radio se multiplica por {k}, así que r² se multiplica por {k*k}; la altura se divide por {m}. El volumen se multiplica por {k*k} : {m} = <b>{frac(v)}</b>. El radio va al cuadrado: por eso pesa más que la altura.", fmt=frac)

@T("m1", "cuerpos")
def cue_piedra(r):
    a, b = r.choice([20, 25, 30, 40, 50]), r.choice([10, 20, 30, 40]); s = r.choice([1, 2, 3, 4, 5]); V = a * b * s; h = r.choice([15, 20, 25])
    return nq("Volumen por desplazamiento", f"Un acuario tiene una base rectangular de {a} cm por {b} cm, y el agua llega a {h} cm de altura. Al hundir por completo una piedra, el agua sube a {h+s} cm sin rebalsar. ¿Cuál es el volumen de la piedra?",
              V, [a * b * (h + s), a * b * h, (a + b) * s, a * s], f"La piedra desplaza su propio volumen de agua. El nivel subió {h+s} − {h} = {s} cm: {a} · {b} · {s} = <b>{fnum(V)} cm³</b>. {fnum(a*b*(h+s))} cm³ es el volumen del agua con la piedra.", fmt=con("cm³"))

@T("m1", "cuerpos")
def cue_sin_tapa(r):
    a, b, c = r.randint(3, 12), r.randint(3, 10), r.randint(2, 9); v = a * b + 2 * a * c + 2 * b * c
    return nq("Área de un prisma", f"Se construye una caja rectangular <b>sin tapa</b>, de {a} dm de largo, {b} dm de ancho y {c} dm de alto. ¿Cuántos dm² de cartón se usan, sin contar pestañas?",
              v, [v + a * b, a * b * c, 2 * a * c + 2 * b * c, a * b + a * c + b * c], f"Base: {a} · {b} = {a*b}. Dos caras de {a} · {c} = {a*c} y dos de {b} · {c} = {b*c}. Total: {a*b} + {2*a*c} + {2*b*c} = <b>{v} dm²</b>. Con tapa serían {v+a*b}.", fmt=con("dm²"))

@T("m1", "semejanza", 1)
def sem_foto(r):
    w, h = r.choice([(10, 15), (9, 12), (12, 18), (8, 10), (15, 20), (6, 9), (20, 25)]); k = r.choice([Fr(3, 2), 2, Fr(5, 2), 3, 4]); W, H = entero(w * k), h * k; exige((H * 2).denominator == 1)
    return nq("Semejanza en contexto", f"Una foto de {w} cm de ancho y {h} cm de alto se amplía sin deformarla, hasta que su ancho mide {W} cm. ¿Cuánto mide el alto de la ampliación?",
              H, [h + (W - w), W, H + w], f"La ampliación es semejante a la original: todas las medidas se multiplican por {W} : {w} = {fnum(k)}. Alto: {h} · {fnum(k)} = <b>{fnum(H)} cm</b>. Sumar los mismos {W-w} cm al alto deformaría la foto.", fmt=con("cm"))

@T("m1", "semejanza")
def sem_paralela(r):
    a, k = r.randint(2, 8), r.choice([Fr(3, 2), 2, Fr(5, 2), 3, 4]); AB = entero(a * k); d = r.randint(3, 10); D = entero(d * k); db = AB - a
    fig = svg(230, 160, f'<polygon points="110,14 24,138 206,138"/><line x1="67" y1="76" x2="158" y2="76" stroke="var(--accent)" stroke-width="2.2"/>' + txt(110, 10, "C", 12) + txt(14, 146, "A", 12) + txt(216, 146, "B", 12) + txt(56, 78, "D", 12) + txt(168, 78, "E", 12), "Triángulo ABC con un segmento DE paralelo al lado AB")
    return nq("Triángulos semejantes", f"En el triángulo ABC, el segmento DE es paralelo a AB.{fig}Si CD = {a} cm, DA = {db} cm y DE = {d} cm, ¿cuánto mide AB? (La figura no está a escala.)",
              D, [Fr(d * db, a) if k >= 2 else d * db, d + db, d * a], f"Los triángulos CDE y CAB son semejantes. El lado CA mide {a} + {db} = {AB} cm, así que la razón es {AB} : {a} = {fnum(k)}. AB = {d} · {fnum(k)} = <b>{D} cm</b>. El error típico es usar DA ({db}) en vez de CA ({AB}).", fmt=con("cm"))

@T("m1", "semejanza")
def sem_mapa_area(r):
    e = r.choice([100, 200, 500, 1000]); a, b = r.randint(2, 9), r.randint(2, 8); v = a * b * Fr(e, 100) ** 2
    return nq("Escalas y áreas", f"En un plano a escala 1 : {fnum(e)}, un terreno rectangular mide {a} cm por {b} cm. ¿Cuál es el área real del terreno, en m²?",
              v, [a * b * Fr(e, 100), a * b * e, 2 * (a + b) * Fr(e, 100)], f"Cada centímetro del plano son {fnum(e)} cm = {e//100} m. El terreno mide {a*e//100} m por {b*e//100} m: <b>{fnum(v)} m²</b>. El área no se multiplica por {e//100}, sino por {e//100}², porque cambian las dos medidas.", fmt=con("m²"))

@T("m1", "isometrias")
def iso_doble(r):
    x, y = r.choice([-5, -4, -3, -2, 2, 3, 4, 5]), r.choice([-5, -4, -3, -2, 2, 3, 4, 5]); a, b = r.choice([-4, -3, -2, 2, 3, 4]), r.choice([-4, -3, -2, 2, 3, 4]); ej = r.choice("xy")
    X, Y = x + a, y + b; exige(Y if ej == "x" else X); R = (X, -Y) if ej == "x" else (-X, Y); f = lambda p: f"({fnum(p[0])}, {fnum(p[1])})"; otro = (-X, Y) if ej == "x" else (X, -Y); inv = (x + a, -y + b) if ej == "x" else (-x + a, y + b)
    return tq("Composición de isometrías", f"Al punto P{f((x,y))} se le aplica una traslación según el vector {f((a,b))} y, después, una reflexión respecto del eje {ej}. ¿Cuáles son las coordenadas del punto final?", f(R), [f(otro), f(inv), f((X, Y)), f((-X, -Y)), f((R[1], R[0]))],
              f"Traslación: ({fnum(x)} + {par(a)}, {fnum(y)} + {par(b)}) = {f((X,Y))}. Reflexión en el eje {ej}: cambia el signo de la coordenada {'y' if ej=='x' else 'x'}: <b>{f(R)}</b>. El orden importa: reflejar primero da {f(inv)}.")

@T("m1", "isometrias", 2)
def iso_inversa(r):
    x, y = r.randint(-6, 6), r.randint(-6, 6); a, b = r.choice([-5, -4, -3, -2, 2, 3, 4, 5]), r.choice([-5, -4, -3, -2, 2, 3, 4, 5]); f = lambda p, q: f"({fnum(p)}, {fnum(q)})"
    return tq("Encontrar el punto original", f"Al trasladar un punto Q según el vector {f(a,b)} se obtuvo el punto Q'{f(x+a,y+b)}. ¿Cuáles eran las coordenadas de Q?", f(x, y), [f(x + 2 * a, y + 2 * b), f(a - x - a, b - y - b) if (x or y) else f(a, b), f(x + a, y), f(y, x), f(a, b), f(x + 1, y - 1)],
              f"Para volver al punto original se resta el vector: ({fnum(x+a)} − {par(a)}, {fnum(y+b)} − {par(b)}) = <b>{f(x,y)}</b>. Sumar el vector otra vez aleja el punto en vez de devolverlo.")

def rotulos(fig, triangulos, lo=-6, hi=6, size=240, m=14):
    """Agrega a un `plane` los nombres de los vértices, hacia afuera de cada triángulo para que los lados no los tapen."""
    sc = (size - 2 * m) / (hi - lo); t = ""
    for V, N in triangulos:
        gx, gy = sum(x for x, _ in V) / 3, sum(y for _, y in V) / 3
        for (x, y), n in zip(V, N):
            d = math.hypot(x - gx, y - gy); t += txt(m + (x - lo) * sc + 13 * (x - gx) / d, size - m - (y - lo) * sc - 13 * (y - gy) / d + 4, n, 12, extra=' font-weight="700"')
    return fig.replace("</g></svg>", t + "</g></svg>")

@T("m1", "isometrias")
def iso_figura(r):
    w, h = r.choice([(3, 2), (2, 3)]); x0, y0 = r.randint(2, 5 - w), r.randint(2, 5 - h); A = [(0, 0), (w, 0), (0, h)]; esp = r.random() < .5; A = [(x0 + (w - x if esp else x), y0 + y) for x, y in A]   # lejos de los ejes, para que se lean las letras
    tr = r.choice([("Una reflexión respecto del eje y", lambda p: (-p[0], p[1]), "cambia el signo de x y se mantiene y"), ("Una reflexión respecto del eje x", lambda p: (p[0], -p[1]), "se mantiene x y cambia el signo de y"),
                   ("Una rotación de 180° en torno al origen", lambda p: (-p[0], -p[1]), "cambian los signos de x e y"), ("Una rotación de 90° en sentido antihorario en torno al origen", lambda p: (-p[1], p[0]), "(x, y) pasa a (−y, x)")])
    B = [tr[1](p) for p in A]; nombres = ["Una reflexión respecto del eje y", "Una reflexión respecto del eje x", "Una rotación de 180° en torno al origen", "Una rotación de 90° en sentido antihorario en torno al origen", "Una traslación"]
    s = lambda P: [(P[0], P[1]), (P[1], P[2]), (P[2], P[0])]; fig = rotulos(plane([(x, y, "") for x, y in A + B], label="Triángulo ABC y su imagen A'B'C' en el plano", segs=s(A) + s(B)), [(A, "ABC"), (B, ["A'", "B'", "C'"])])
    return tq("Reconocer la isometría", f"El triángulo ABC se transformó en el triángulo A'B'C'.{fig}¿Qué transformación se aplicó?", tr[0], r.sample([n for n in nombres if n != tr[0]], 3),
              f"Se compara un vértice con su imagen: B({A[1][0]}, {A[1][1]}) pasa a B'({fnum(B[1][0])}, {fnum(B[1][1])}): {tr[2]}. Corresponde a <b>{tr[0][0].lower()+tr[0][1:]}</b>.")

# ===================== DATOS =====================
def nota(x):
    """Nota chilena, siempre con decimal: 4,0."""
    return fnum(x) if Fr(x).denominator != 1 else f"{int(x)},0"

@T("m1", "graficos")
def gra_torta(r):
    ps = r.choice([(40, 30, 20, 10), (35, 30, 20, 15), (45, 25, 20, 10), (50, 20, 15, 15), (30, 30, 25, 15), (40, 25, 20, 15)]); N = r.choice([200, 300, 400, 500, 600, 800]); cat = r.choice([("deporte favorito", ["fútbol", "vóleibol", "natación", "atletismo"]), ("medio de transporte", ["metro", "bus", "bicicleta", "auto"]), ("género musical preferido", ["urbano", "rock", "pop", "cumbia"])])
    i, j = r.choice([(0, 3), (0, 2), (1, 3), (1, 2)]); a, b = N * ps[i] // 100, N * ps[j] // 100; exige(a > b)
    return nq("Gráfico circular", f"Se preguntó a {N} estudiantes por su {cat[0]}. El gráfico resume las respuestas.{torta(list(zip(cat[1], ps)), 'Gráfico circular con cuatro categorías')}¿Cuántos estudiantes más eligieron {cat[1][i]} que {cat[1][j]}?",
              a - b, [ps[i] - ps[j], a, b, a + b], f"{cat[1][i].capitalize()}: {ps[i]}% de {N} = {a}. {cat[1][j].capitalize()}: {ps[j]}% de {N} = {b}. Diferencia: <b>{a-b}</b>. Restar los porcentajes da {ps[i]-ps[j]}%, que no son estudiantes: hay que aplicarlo al total.")

@T("m1", "graficos")
def gra_dos_grupos(r):
    n1, n2 = r.sample([10, 12, 15, 18, 20, 24, 25, 30], 2); m1, m2 = r.sample([Fr(x, 2) for x in range(8, 14)], 2); v = (n1 * m1 + n2 * m2) / (n1 + n2); exige((v * 10).denominator == 1 and v != (m1 + m2) / 2)
    return nq("Promedio de dos grupos", f"En una prueba, los {n1} estudiantes del 4° A tuvieron un promedio de {nota(m1)} y los {n2} del 4° B, un promedio de {nota(m2)}. ¿Cuál es el promedio de todos los estudiantes juntos?",
              v, [(m1 + m2) / 2, max(m1, m2), (n2 * m1 + n1 * m2) / (n1 + n2), v + Fr(1, 5)], f"Suma de notas: {n1} · {nota(m1)} + {n2} · {nota(m2)} = {fnum(n1*m1+n2*m2)}. Se divide por {n1+n2} estudiantes: <b>{nota(v)}</b>. El promedio de los promedios ({nota((m1+m2)/2)}) solo sirve si los grupos tienen igual tamaño.", fmt=nota)

@T("m1", "graficos")
def gra_intervalos(r):
    f = [r.randint(3, 15) for _ in range(5)]; w = r.choice([10, 20, 5]); L = [f"{i*w} a menos de {(i+1)*w}" for i in range(5)]; k = r.choice([2, 3]); v = sum(f[k:]); que = r.choice([("La tabla resume los tiempos de viaje al colegio, en minutos, de un grupo de estudiantes:", "tardan", "minutos"), ("La tabla resume cuántos minutos de ejercicio hace al día cada estudiante de un grupo:", "hacen", "minutos"), ("La tabla resume cuántos mensajes envió en un día cada estudiante de un grupo:", "enviaron", "mensajes")])
    return nq("Tabla de frecuencias", f"{que[0]}{table(['Intervalo','Estudiantes'],[[a,b] for a,b in zip(L,f)])}¿Cuántos estudiantes {que[1]} <b>al menos</b> {k*w} {que[2]}?",
              v, [sum(f[:k]), sum(f[k + 1:]), f[k], sum(f)], f"\"Al menos {k*w}\" significa {k*w} o más. Se suman los intervalos desde \"{L[k]}\": {' + '.join(map(str,f[k:]))} = <b>{v}</b>. Los primeros intervalos quedan fuera.")

@T("m1", "posicion")
def pos_dos_cajones(r):
    def caja():
        c = [r.randint(1, 3)]
        for _ in range(4): c.append(c[-1] + r.randint(1, 3))
        return [x * 5 for x in c]
    A, B = caja(), caja(); exige(max(A + B) <= 60 and A[2] != B[2] and (A[3] - A[1]) != (B[3] - B[1])); rA, rB = A[3] - A[1], B[3] - B[1]
    X = lambda v: 40 + 250 * v / 60
    def dib(c, y, n): return f'<line x1="{X(c[0]):.1f}" y1="{y}" x2="{X(c[1]):.1f}" y2="{y}"/><line x1="{X(c[3]):.1f}" y1="{y}" x2="{X(c[4]):.1f}" y2="{y}"/><rect x="{X(c[1]):.1f}" y="{y-12}" width="{X(c[3])-X(c[1]):.1f}" height="24" fill="var(--accent-soft)"/><line x1="{X(c[2]):.1f}" y1="{y-12}" x2="{X(c[2]):.1f}" y2="{y+12}" stroke-width="2.6"/><line x1="{X(c[0]):.1f}" y1="{y-7}" x2="{X(c[0]):.1f}" y2="{y+7}"/><line x1="{X(c[4]):.1f}" y1="{y-7}" x2="{X(c[4]):.1f}" y2="{y+7}"/>' + txt(16, y + 4, n, 13)
    fig = svg(310, 128, dib(A, 26, "A") + dib(B, 66, "B") + '<line x1="40" y1="96" x2="290" y2="96"/>' + "".join(f'<line x1="{X(v):.1f}" y1="92" x2="{X(v):.1f}" y2="100"/>' + txt(X(v), 114, v) for v in range(0, 61, 10)), "Dos diagramas de cajón, A y B, sobre la misma escala de 0 a 60 minutos")
    m, n = ("A", "B") if A[2] > B[2] else ("B", "A"); d, e = ("A", "B") if rA < rB else ("B", "A")
    ok = f"La mediana de {m} es mayor que la de {n}"; t = f"El 50% central de {d} está más concentrado que el de {e}"
    if r.random() < .5: ok, t = t, ok
    falsa = f"La mediana de {n} es mayor que la de {m}" if ok.startswith("La") else f"El 50% central de {e} está más concentrado que el de {d}"
    return tq("Comparar diagramas de cajón", f"Los diagramas muestran los minutos que esperaron los pacientes en dos consultorios, A y B.{fig}¿Cuál afirmación se puede asegurar con los diagramas?", ok, [falsa, f"En {m} se atendió a más pacientes que en {n}", f"El promedio de espera de A es {A[2]} minutos"],
              f"Medianas (la línea dentro de la caja): A = {A[2]}, B = {B[2]}. Rango intercuartil (ancho de la caja): A = {rA}, B = {rB}. Por eso: <b>{ok[0].lower()+ok[1:]}</b>. Un diagrama de cajón no muestra el promedio ni cuántos datos hay.")

@T("m1", "posicion", cupo=16)
def pos_percentil(r):
    p = r.choice([10, 20, 30, 40, 60, 70, 75, 80, 85, 90]); q = r.choice([("puntaje en un ensayo", "Camila", "puntaje"), ("estatura en su control de salud", "Benjamín", "estatura"), ("tiempo de lectura diario en una encuesta", "Antonia", "tiempo"), ("peso al nacer", "Martín", "peso")])
    return tq("Interpretar percentiles", f"{q[1]} supo que su {q[0]} está en el percentil {p}. ¿Qué significa?", f"Cerca del {p}% del grupo tiene un {q[2]} igual o menor que el suyo".replace("un estatura", "una estatura").replace("el suyo", "la suya" if q[2] == "estatura" else "el suyo"),
              [f"Cerca del {p}% del grupo tiene un {q[2]} mayor que el suyo".replace("un estatura", "una estatura").replace("el suyo", "la suya" if q[2] == "estatura" else "el suyo"), (f"Respondió bien cerca del {p}% de las preguntas" if q[2] == "puntaje" else f"Su {q[2]} equivale al {p}% del máximo del grupo"), f"Hay exactamente {p} personas con menor {q[2]} en el grupo"],
              f"El percentil {p} deja por debajo a cerca del <b>{p}%</b> de los datos. Habla de la posición dentro del grupo, no de un porcentaje de logro ni de una cantidad de personas.")

@T("m1", "probabilidad")
def prb_union(r):
    a, b, c = r.randint(5, 20), r.randint(5, 20), r.randint(2, 10); N = r.choice([40, 50, 60, 80, 100]); d = N - a - b - c; u = a + b + c; exige(d > 0 and u + c < N)
    s = r.choice([("toman el taller de teatro", "el de música", "toman ambos talleres", "tome al menos uno de los dos talleres"), ("hablan inglés", "hablan mapudungun", "hablan ambos idiomas", "hable al menos uno de los dos idiomas"),
                  ("tienen perro", "tienen gato", "tienen ambas mascotas", "tenga al menos una de las dos mascotas"), ("leen novelas", "leen cómics", "leen ambas cosas", "lea al menos una de las dos cosas")])
    return nq("Probabilidad de la unión", f"En un grupo de {N} estudiantes, {a+c} {s[0]} y {b+c} {s[1]}. Entre ellos hay {c} que {s[2]} y están contados en los dos grupos. Si se elige un estudiante al azar, ¿cuál es la probabilidad de que {s[3]}?",
              Fr(u, N), [Fr(u + c, N), Fr(a + b, N), Fr(c, N), Fr(d, N)], f"Se suman los dos grupos y se resta una vez a los {c} que se contaron dos veces: {a+c} + {b+c} − {c} = {u}. La probabilidad es {u} de {N}: <b>{frac(Fr(u,N))}</b>. Sin descontarlos daría {frac(Fr(u+c,N))}.", fmt=frac)

@T("m1", "probabilidad")
def prb_al_menos(r):
    p = r.choice([Fr(1, 3), Fr(1, 4), Fr(2, 5), Fr(1, 5), Fr(3, 10), Fr(1, 6)]); n = r.choice([2, 2, 3]); v = 1 - (1 - p) ** n; exige(n * p < 1)
    s = r.choice([("Una arquera ataja cada penal con probabilidad {p}", "le lanzan {n} penales", "ataje al menos uno"), ("Un sensor detecta cada señal con probabilidad {p}", "recibe {n} señales", "detecte al menos una"), ("Cada semilla de una bolsa germina con probabilidad {p}", "se plantan {n} semillas", "germine al menos una")])
    return nq("Al menos uno", f"{s[0].format(p=frac(p))}, sin que un caso influya en otro. Si {s[1].format(n=n)}, ¿cuál es la probabilidad de que {s[2]}?",
              v, [n * p, (1 - p) ** n, p, p ** n], f"Es más fácil calcular lo contrario: que no ocurra ninguna vez. Eso es ({frac(1-p)})<sup>{n}</sup> = {frac((1-p)**n)}. Entonces 1 − {frac((1-p)**n)} = <b>{frac(v)}</b>. Sumar las probabilidades ({frac(n*p)}) cuenta más de una vez los casos repetidos.", fmt=frac,
              chk=sum(Fr(math.comb(n, i)) * p ** i * (1 - p) ** (n - i) for i in range(1, n + 1)))

@T("m1", "probabilidad")
def prb_ruleta(r):
    c = r.choice([(4, 2, 1, 1), (3, 3, 1, 1), (4, 1, 1, 2), (2, 3, 2, 1), (3, 2, 2, 1), (5, 1, 1, 1)]); nom = ["sin premio", "polera", "botella", "viaje"]; N = r.choice([80, 160, 200, 240, 400]); j = r.randint(1, 3); v = entero(Fr(N * c[j], 8)); exige(c[j] != 2)
    seq = [i for i in range(4) for _ in range(c[i])]
    a = -math.pi / 2; b = ""
    for i in seq:
        a2 = a + math.pi / 4; b += f'<path d="M80 80L{80+66*math.cos(a):.1f} {80+66*math.sin(a):.1f}A66 66 0 0 1 {80+66*math.cos(a2):.1f} {80+66*math.sin(a2):.1f}Z" fill="var(--accent)" fill-opacity="{[.05,.25,.45,.75][i]}"/>' + txt(80 + 44 * math.cos((a + a2) / 2), 84 + 44 * math.sin((a + a2) / 2), "SPBV"[i], 13); a = a2
    fig = svg(300, 160, b + "".join(txt(166, 44 + 24 * i, f"{'SPBV'[i]} = {nom[i]}", 12, "start") for i in range(4)), "Ruleta dividida en 8 sectores iguales con cuatro resultados")
    return nq("Frecuencia esperada", f"La ruleta de la figura tiene 8 sectores iguales.{fig}Si se gira {N} veces, ¿cuántas veces se espera que salga \"{nom[j]}\"?",
              v, [Fr(N, 4)] + [x for x in (Fr(N, 8) if c[j] > 1 else Fr(N, 10), Fr(N * c[j], 8 - c[j]), Fr(N, 2)) if x.denominator == 1], f"\"{nom[j].capitalize()}\" ocupa {c[j]} de los 8 sectores: probabilidad {frac(Fr(c[j],8))}. En {N} giros se espera {frac(Fr(c[j],8))} · {N} = <b>{v}</b> veces. Que haya 4 resultados no significa que cada uno tenga probabilidad {frac(Fr(1,4))}.")
