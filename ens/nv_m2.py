"""Plantillas nuevas de M2 (dic 2026)."""
import math
from nv_base import *
from nv_m1 import par

def dos(v, u=""):
    return (fnum(v) + (" " + u if u else ""))

# ===================== NÚMEROS =====================
@T("m2", "reales")
def rea_diagonal(r):
    a = r.randint(3, 12); cubo = r.random() < .5; exige(cubo or math.isqrt(2 * a) ** 2 != 2 * a)
    if cubo:
        return tq("Irracionales en contexto", f"Una caja tiene forma de cubo de arista {a} cm. ¿Cuál es el largo exacto de la varilla más larga que cabe en su interior, de un vértice al vértice opuesto?", f"{a}{root(3)} cm", [f"{a}{root(2)} cm", f"{3*a} cm", f"{root(3*a)} cm"],
                  f"La diagonal de la base mide {a}{root(2)}. Con la altura {a} se forma otro triángulo rectángulo: {root(f'({a}√2)² + {a}²')} = {root(3*a*a)} = <b>{a}{root(3)} cm</b>. {a}{root(2)} es solo la diagonal de una cara.")
    return tq("Irracionales en contexto", f"Una mesa cuadrada tiene una diagonal de {2*a} dm. ¿Cuál es la medida exacta de su lado?", f"{a}{root(2)} dm", [f"{a} dm", f"{2*a}{root(2)} dm", f"{root(2*a)} dm"],
              f"Si el lado es x, x² + x² = {4*a*a}, entonces x² = {2*a*a} y x = {root(2*a*a)} = <b>{a}{root(2)} dm</b>. Tomar la mitad de la diagonal no da el lado.")

@T("m2", "reales", 2)
def rea_racional(r):
    a, b = r.sample([2, 3, 5, 6, 7, 10], 2); k = r.choice([2, 3, 4, 5])
    exige(math.isqrt(a * b) ** 2 != a * b and math.isqrt(a * b * k * k) ** 2 != a * b * k * k)
    ok = r.choice([(f"{root(a)} · {root(a*k*k)}", f"{root(a)} · {root(a*k*k)} = {root(a*a*k*k)} = {a*k}"), (f"{root(b*k*k)} : {root(b)}", f"{root(b*k*k)} : {root(b)} = {root(k*k)} = {k}")])
    return tq("Operar con irracionales", f"Una guía de ejercicios trabaja con raíces como {root(a)} y {root(b)}. ¿Cuál de estas expresiones representa un número racional?", ok[0], [f"{root(a)} + {root(b)}", f"{root(a)} · {root(b)}", f"{k} · {root(a)}"],
              f"{ok[1]}, que es entero, así que <b>{ok[0]}</b> es racional. En cambio, {root(a)} · {root(b)} = {root(a*b)}, {k} · {root(a)} y la suma siguen siendo irracionales.")

@T("m2", "reales")
def rea_ordenar(r):
    n = r.randint(2, 8); t = r.randint(1, 9); u, w = sorted(r.sample(range(n * n + 1, (n + 1) ** 2), 2)); d2 = Fr(10 * n + t, 10) ** 2; dec = f"{n},{t}"
    exige(abs(d2 - u) > Fr(1, 2) and abs(d2 - w) > Fr(1, 2))
    L = [x for _, x in sorted([(d2, dec), (Fr(u), root(u)), (Fr(w), root(w))])]; mez = L[:]; r.shuffle(mez); exige(mez != L); f = lambda q: " &lt; ".join(q)
    return tq("Ordenar números reales", f"Tres cuerdas miden {mez[0]} m, {mez[1]} m y {mez[2]} m. ¿Cuál es el orden correcto de sus largos, de menor a mayor?", f(L), [f([L[1], L[0], L[2]]), f([L[0], L[2], L[1]]), f(L[::-1])],
              f"Conviene comparar los cuadrados: ({dec})² = {fnum(d2)}, ({root(u)})² = {u} y ({root(w)})² = {w}. Como los tres números son positivos, el orden de sus cuadrados es también el de los números: <b>{f(L)}</b>.")

@T("m2", "financiera")
def fin_dos_bancos(r):
    C = r.choice([100000, 200000, 500000, 1000000]); i = r.choice([10, 20]); s = i + r.choice([1, 2, 3]); n = r.choice([2, 3])
    comp, simp = Fr(C) * Fr(100 + i, 100) ** n, Fr(C) + Fr(C * s * n, 100); d = abs(comp - simp); e = Fr(C * (s - i) * n, 100); exige(d and d != e and d.denominator == 1)
    ok = "A" if comp > simp else "B"; o = "B" if ok == "A" else "A"
    return tq("Comparar inversiones", f"Una persona invertirá {money(C)} por {n} años, sin hacer retiros. El fondo A ofrece {i}% de interés <b>compuesto</b> anual y el fondo B, {s}% de interés <b>simple</b> anual. ¿Cuál entrega más dinero al final y por cuánto?",
              f"El fondo {ok}, por {money(d)}", [f"El fondo B, por {money(e)}", f"El fondo {o}, por {money(d)}", f"El fondo A, por {money(e)}"],
              f"A: {fnum(C)} · {fnum(Fr(100+i,100))}{'²' if n == 2 else '³'} = {money(comp)}. B: {fnum(C)} + {n} · {fnum(Fr(C*s,100))} = {money(simp)}. Entrega más <b>el fondo {ok}, por {money(d)}</b>. No basta comparar las tasas: en el interés compuesto los intereses también ganan interés. Si se ignora eso, la diferencia daría {money(e)} a favor de B.")

@T("m2", "financiera")
def fin_ahorro_pa(r):
    a = r.choice([5000, 10000, 15000, 20000]); d = r.choice([1000, 2000, 2500, 5000]); n = r.choice([6, 10, 12]); u = a + (n - 1) * d; S = n * (a + u) // 2
    return nq("Progresión aritmética", f"Una persona ahorra {money(a)} el primer mes y cada mes ahorra {money(d)} más que el anterior. ¿Cuánto habrá ahorrado en total después de {n} meses?",
              S, [n * a + d, u, n * u, n * a + n * d], f"El mes {n} ahorra {fnum(a)} + {n-1} · {fnum(d)} = {fnum(u)}. La suma es {n} · ({fnum(a)} + {fnum(u)}) : 2 = <b>{money(S)}</b>. {money(u)} es solo el ahorro del último mes.", fmt=money, chk=sum(a + d * i for i in range(n)))

@T("m2", "financiera")
def fin_tasa(r):
    C = r.choice([100000, 200000, 400000, 500000]); i = r.choice([5, 10, 20, 30, 40, 50]); F = entero(Fr(C) * Fr(100 + i, 100) ** 2); t = Fr((F - C) * 100, C)
    return nq("Encontrar la tasa", f"Un capital de {money(C)} se transformó en {money(F)} después de 2 años, con interés compuesto anual y sin retiros. ¿Cuál fue la tasa anual?",
              i, [t / 2, t, i * 2 if i * 2 != t else i + 5], f"(1 + i)² = {fnum(F)} : {fnum(C)} = {fnum(Fr(F,C),4)}. La raíz es {fnum(Fr(100+i,100))}, así que i = <b>{i}%</b>. Dividir el aumento total ({fnum(t)}%) por 2 sería interés simple.", fmt=pct)

@T("m2", "logaritmos")
def log_ph(r):
    a, b = sorted(r.sample(range(2, 11), 2)); exige(2 <= b - a <= 5); s = {2: "jugo de limón", 3: "vinagre", 4: "jugo de tomate", 5: "café", 6: "leche", 7: "agua pura", 8: "agua de mar", 9: "bicarbonato en agua", 10: "leche de magnesia"}
    return nq("Logaritmos en contexto", f"El pH de una disolución se calcula con pH = −log[H⁺], donde [H⁺] es la concentración de iones hidrógeno. Si una muestra de {s[a]} tiene pH {a} y una de {s[b]}, pH {b}, ¿cuántas veces mayor es la concentración de H⁺ en la primera?",
              10 ** (b - a), [b - a, 10 * (b - a), 2 ** (b - a)], f"[H⁺] = 10<sup>−pH</sup>: 10<sup>−{a}</sup> y 10<sup>−{b}</sup>. La razón es 10<sup>−{a} − (−{b})</sup> = 10<sup>{b-a}</sup> = <b>{fnum(10**(b-a))} veces</b>. Cada punto de pH multiplica por 10; no se restan las concentraciones.", fmt=lambda x: "1 vez" if x == 1 else f"{fnum(x)} veces")

@T("m2", "logaritmos")
def log_tiempo(r):
    P = r.choice([200, 500, 800, 1000]); k = r.choice([2, 3]); h = r.choice([1, 2, 3, 4]); m = r.choice([5, 10, 20, 50, 100]); F = P * m; L = lambda b, x: f"log<sub>{fnum(b)}</sub>({fnum(x)})"
    pal = {2: "se duplica", 3: "se triplica"}[k]; hh = "cada hora" if h == 1 else f"cada {h} horas"; pre = f"{h} · " if h > 1 else ""; e = "t" if h == 1 else f"t : {h}"
    return tq("Despejar un exponente", f"Un cultivo parte con {fnum(P)} bacterias y su población {pal} {hh}. ¿Qué expresión permite calcular cuántas horas tarda en llegar a {fnum(F)} bacterias?", f"{pre}{L(k, m)}", [L(k, m) if h > 1 else L(k, P), f"{pre}{L(m, k)}", f"{pre}{L(k, F)}"],
              f"El modelo es {fnum(P)} · {k}<sup>{e}</sup> = {fnum(F)}. Al dividir por {fnum(P)}: {k}<sup>{e}</sup> = {m}. Se despeja con logaritmo en base {k}: {e} = {L(k,m)}" + (f", y al multiplicar por {h}, t = <b>{pre}{L(k,m)}</b>." if h > 1 else f". La respuesta es <b>{L(k,m)}</b>.") + " La población inicial se divide antes de aplicar el logaritmo.")

@T("m2", "logaritmos")
def log_error(r):
    b = r.choice([2, 3, 5, 10]); m, n = r.sample([1, 2, 3, 4], 2); x, y = b ** m, b ** n; base = "log" if b == 10 else f"log<sub>{b}</sub>"; exige(m * n != m + n)
    return tq("Análisis de error", f"Un estudiante escribió: \"{base}({fnum(x)} · {fnum(y)}) = {base}({fnum(x)}) · {base}({fnum(y)}) = {m} · {n} = {m*n}\". ¿Cuál es el resultado correcto y por qué?", f"{m+n}, porque el logaritmo de un producto es la suma de los logaritmos",
              [f"{m*n}, porque el procedimiento del estudiante no tiene errores", f"{abs(m-n)}, porque el logaritmo de un producto es la resta de los logaritmos", f"{m**n if m**n not in (m+n, m*n) else m+n+1}, porque el logaritmo de un producto es una potencia de logaritmos"],
              f"{base}({fnum(x)} · {fnum(y)}) = {base}({fnum(x)}) + {base}({fnum(y)}) = {m} + {n} = <b>{m+n}</b>. Se comprueba: {fnum(x)} · {fnum(y)} = {fnum(x*y)} = {b}<sup>{m+n}</sup>.")

# ===================== ÁLGEBRA Y FUNCIONES =====================
def recta(m, n):
    m, n = Fr(m), Fr(n); a = "" if m == 1 else "−" if m == -1 else frac(m)
    return f"y = {a}x" + ("" if n == 0 else f" {'+' if n > 0 else '−'} {frac(abs(n))}")

@T("m2", "rectas")
def rec_calle(r):
    p, q = r.choice([(1, 2), (2, 3), (3, 2), (3, 4), (2, 1), (3, 1), (4, 3), (1, 3)]); m = Fr(p, q) * r.choice([1, -1]); n = r.randint(-5, 6); per = r.random() < .5; k = r.choice([1, 2, -1, -2, 3])
    M = -1 / m if per else m; x = (M.denominator) * k; n2 = r.choice([v for v in range(-6, 7) if v != n and v]); y = entero(M * x + n2); mal = m if per else -1 / m
    return tq("Rectas paralelas y perpendiculares", f"En el plano de una ciudad, una avenida está sobre la recta {recta(m,n)}. Se construirá una calle <b>{'perpendicular' if per else 'paralela'}</b> a la avenida que pase por el punto ({fnum(x)}, {fnum(y)}). ¿Cuál es la ecuación de la calle?",
              recta(M, n2), [recta(mal, y - mal * x), recta(-M, y + M * x), recta(M, n), recta(1 / M, n2)], f"{'En rectas perpendiculares las pendientes multiplicadas dan −1' if per else 'Las rectas paralelas tienen la misma pendiente'}: la pendiente de la calle es {frac(M)}. Como pasa por ({fnum(x)}, {fnum(y)}): n = {fnum(y)} − ({frac(M)}) · {par(x)} = {fnum(n2)}. La ecuación es <b>{recta(M,n2)}</b>.")

@T("m2", "rectas", 2)
def rec_infinitas(r):
    a, b, c = r.randint(1, 6), r.randint(2, 7), r.randint(1, 9); k = r.choice([2, 3, 4, 5]); 
    return nq("Sistemas con parámetro", f"El sistema de ecuaciones<br>{a if a>1 else ''}x + {b}y = {c}<br>{a*k}x + {b*k}y = p<br>tiene <b>infinitas soluciones</b>. ¿Cuál es el valor de p?", c * k, [c, k, c + (a * k - a), b * k],
              f"Hay infinitas soluciones cuando las dos ecuaciones son la misma recta. La segunda es la primera multiplicada por {k}, así que p = {c} · {k} = <b>{c*k}</b>. Con cualquier otro valor las rectas serían paralelas y no habría solución.")

@T("m2", "rectas", 2)
def rec_equidista(r):
    x1, y1 = r.randint(-5, 3), r.randint(-5, 3); a, b, c = r.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 6, 10), (4, 3, 5), (12, 5, 13)]); x2, y2 = x1 + a, y1 + b
    u = r.choice([1, 2, 5]); s = r.choice([("Dos antenas", "la distancia entre ellas"), ("Dos paraderos", "la distancia en línea recta entre ellos"), ("Dos faros", "la distancia entre ellos")])
    return nq("Distancia entre puntos", f"{s[0]} están en los puntos ({fnum(x1)}, {fnum(y1)}) y ({fnum(x2)}, {fnum(y2)}) de un plano donde cada unidad representa {u} km. ¿Cuál es {s[1]}?", c * u, [(a + b) * u, c if u > 1 else abs(a - b), c * c * u, (b - a) * u if b > a else 2 * c * u],
              f"Diferencias: {a} en x y {b} en y. Distancia: {root(f'{a}² + {b}²')} = {c} unidades, que son {c} · {u} = <b>{c*u} km</b>.", fmt=con("km"))

@T("m2", "funciones")
def fun_vida_media(r):
    h = r.choice([2, 3, 4, 5, 6, 8]); n = r.choice([3, 4, 5]); A = r.choice([80, 160, 320, 400, 640, 800]); v = Fr(A, 2 ** n); exige(v.denominator in (1, 2))
    s = r.choice([("Un medicamento en la sangre", "mg"), ("Una sustancia radiactiva", "g")])
    return nq("Decrecimiento exponencial", f"{s[0]} se reduce a la mitad cada {h} horas. Si al inicio hay {A} {s[1]}, ¿cuánto queda después de {h*n} horas?", v, [x for x in (Fr(A, 2 * n), Fr(A, n), v * 2, Fr(A, 2), v / 2) if x.denominator in (1, 2, 4)],
              f"En {h*n} horas hay {h*n} : {h} = {n} reducciones a la mitad: {A} · ({frac(Fr(1,2))})<sup>{n}</sup> = {A} : {2**n} = <b>{fnum(v)} {s[1]}</b>. No se divide por {n} ni por {2*n}: se divide por 2, {n} veces.", fmt=con(s[1]))

@T("m2", "funciones")
def fun_inversa_ctx(r):
    a = r.choice([500, 600, 800, 1000, 1200]); b = r.choice([1500, 2000, 2500, 3000]); n = r.randint(3, 15); T0 = a * n + b; f = "f<sup>−1</sup>(c) = "
    return tq("Función inversa en contexto", f"El costo de enviar un paquete de x kilos es f(x) = {fnum(a)}x + {fnum(b)} pesos. ¿Qué función entrega los kilos de un paquete cuando se conoce su costo c?",
              f"{f}(c − {fnum(b)}) : {fnum(a)}", [f"{f}c : {fnum(a)} − {fnum(b)}", f"{f}1 : ({fnum(a)}c + {fnum(b)})", f"{f}(c + {fnum(b)}) : {fnum(a)}"],
              f"Se despeja x de c = {fnum(a)}x + {fnum(b)}: primero se resta {fnum(b)} y después se divide todo por {fnum(a)}. <b>{f}(c − {fnum(b)}) : {fnum(a)}</b>. Comprobación: un paquete de {n} kilos cuesta {fnum(T0)}, y ({fnum(T0)} − {fnum(b)}) : {fnum(a)} = {n}. La inversa no es 1 : f(x).")

@T("m2", "funciones")
def fun_descuento_orden(r):
    d = r.choice([10, 20, 25, 30, 40, 50]); c = r.choice([1000, 2000, 3000, 5000]); k = Fr(100 - d, 100)
    return tq("Composición en contexto", f"Una tienda hace un {d}% de descuento, D(x) = {fnum(k)}x, y tiene un cupón que rebaja {money(c)}, C(x) = x − {fnum(c)}. Si primero se usa el cupón y <b>después</b> se aplica el descuento, ¿qué función entrega el precio final?",
              f"D(C(x)) = {fnum(k)}(x − {fnum(c)})", [f"C(D(x)) = {fnum(k)}x − {fnum(c)}", f"D(C(x)) = {fnum(k)}x − {fnum(c)}", f"D(x) · C(x) = {fnum(k)}x(x − {fnum(c)})"],
              f"Lo primero que se aplica va adentro: C(x) = x − {fnum(c)}. A ese resultado se le aplica D: <b>D(C(x)) = {fnum(k)}(x − {fnum(c)})</b> = {fnum(k)}x − {fnum(k*c)}. En el otro orden el precio sería {fnum(k)}x − {fnum(c)}, que es {money(c-k*c)} más barato.")

@T("m2", "trigfun")
def tri_marea(r):
    M = r.choice([2, 3, 4, 5, 6]); A = Fr(str(r.choice([1, 1.5, 2, 2.5]))); exige(M > A); que = r.choice(["alta", "baja"]); v = M + A if que == "alta" else M - A
    k = r.choice(["profundidad del agua en un muelle", "profundidad de un canal"]); co = "" if A == 1 else f"{fnum(A)} · "
    return nq("Modelar con seno", f"La {k}, en metros, se modela con h(t) = {fnum(M)} + {co}sen({frac(Fr(1,6))}π t), con t en horas. ¿Cuál es la profundidad en la marea más {que}?", v, [M - A if que == "alta" else M + A, M, A],
              f"El seno varía entre −1 y 1. El valor {'máximo' if que=='alta' else 'mínimo'} se obtiene cuando el seno vale {'1' if que=='alta' else '−1'}: {fnum(M)} {'+' if que=='alta' else '−'} {fnum(A)} = <b>{fnum(v)} m</b>. {fnum(M)} m es el nivel medio.", fmt=con("m"))

@T("m2", "trigfun")
def tri_rueda(r):
    R = r.choice([8, 10, 12, 15, 20]); c = R + r.choice([1, 2, 3, 5]); T0 = r.choice([4, 6, 8, 10, 12, 20]); w = Fr(2, T0); q = r.choice(["período", "altura"])
    p = f"La altura de una cabina de una rueda de la fortuna es h(t) = {c} − {R} · cos({frac(w) if w!=1 else ''}π t), en metros, con t en minutos. "
    if q == "período":
        return nq("Período en contexto", p + "¿Cuántos minutos tarda en dar una vuelta completa?", T0, [Fr(T0, 2), 2 * T0, R, w if w.denominator == 1 else T0 + 2], f"El período es 2π dividido por el número que multiplica a t: 2π : ({frac(w) if w!=1 else ''}π) = <b>{T0} minutos</b>. En la mitad de ese tiempo ({fnum(Fr(T0,2))} min) la cabina recién llega arriba.", fmt=con("min"))
    return nq("Valores extremos", p + "¿Cuál es la altura máxima que alcanza la cabina?", c + R, [c - R, c, R, 2 * R], f"El coseno va de −1 a 1. La altura es máxima cuando el coseno vale −1: {c} + {R} = <b>{c+R} m</b>. {c} m es la altura del centro de la rueda.", fmt=con("m"))

# ===================== GEOMETRÍA =====================
TG = [(20, "0,34", "0,94", "0,36"), (25, "0,42", "0,91", "0,47"), (35, "0,57", "0,82", "0,70"), (40, "0,64", "0,77", "0,84"), (50, "0,77", "0,64", "1,19"), (55, "0,82", "0,57", "1,43")]
@T("m2", "trigrazones")
def tra_altura(r):
    g, s, c, t = r.choice(TG); d = r.choice([10, 20, 30, 40, 50, 60]); f = lambda x: Fr(x.replace(",", ".")); v = d * f(t); que = r.choice(["un árbol", "un edificio", "una torre", "un acantilado"]); exige(que != "un árbol" or d <= 20)
    return nq("Ángulo de elevación", f"Desde un punto del suelo a {d} m de la base de {que}, el extremo superior se ve con un ángulo de elevación de {g}°. ¿Cuál es su altura aproximada?{table_h([['sen '+str(g)+'°', s], ['cos '+str(g)+'°', c], ['tan '+str(g)+'°', t]])}", v, [d * f(s), d * f(c), d / f(t)],
              f"Se conoce el cateto adyacente ({d} m) y se busca el opuesto: sirve la tangente. Altura = {d} · tan {g}° = {d} · {t} = <b>{fnum(v,1)} m</b>. El seno necesitaría la hipotenusa, que no se conoce.", fmt=lambda x: f"{fnum(x,1)} m")

@T("m2", "trigrazones")
def tra_rampa(r):
    g, s, c, t = r.choice(TG[:4]); L = r.choice([5, 10, 20, 30, 50]); f = lambda x: Fr(x.replace(",", ".")); q = r.choice(["altura", "base"]); k = s if q == "altura" else c
    return nq("Razones trigonométricas", f"Un cable tenso de {L} m va desde lo alto de un poste hasta el suelo y forma un ángulo de {g}° con el suelo. {'¿Cuál es la altura del poste?' if q=='altura' else '¿A qué distancia de la base del poste está amarrado el cable?'}{table_h([['sen '+str(g)+'°', s], ['cos '+str(g)+'°', c], ['tan '+str(g)+'°', t]])}", L * f(k), [L * f(c if q == "altura" else s), L * f(t), L / f(k)],
              f"El cable es la hipotenusa. {'La altura es el cateto opuesto' if q=='altura' else 'La distancia es el cateto adyacente'} al ángulo de {g}°: se usa el {'seno' if q=='altura' else 'coseno'}. {L} · {k} = <b>{fnum(L*f(k),1)} m</b>.", fmt=lambda x: f"{fnum(x,1)} m")

@T("m2", "trigrazones")
def tra_dato(r):
    a, b, c = r.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), (4, 3, 5), (12, 5, 13), (15, 8, 17)]); k = r.choice(["cos", "tan"]); v = Fr(b, c) if k == "cos" else Fr(a, b); m = r.choice([1, 2, 3, 10])
    return nq("Relacionar razones", f"En un triángulo rectángulo, el lado opuesto al ángulo agudo α mide {a*m} cm y sen α = {frac(Fr(a,c))}. ¿Cuál es el valor de {k} α?", v, [Fr(a, c), Fr(b, a), Fr(b, c) if k == "tan" else Fr(a, b)],
              f"Como sen α = opuesto : hipotenusa, la hipotenusa mide {c*m} cm. El otro cateto es {root(f'{c*m}² − {a*m}²')} = {b*m} cm. Entonces {k} α = {f'{b*m} : {c*m}' if k=='cos' else f'{a*m} : {b*m}'} = <b>{frac(v)}</b>.", fmt=frac)

@T("m2", "homotecia", 2)
def hom_razon(r):
    k = r.choice([Fr(1, 2), Fr(3, 2), 2, 3, Fr(5, 2), -1, -2, Fr(-1, 2)]); x, y = r.choice([-6, -4, -2, 2, 4, 6]), r.choice([-6, -4, -2, 2, 4, 6]); f = lambda a, b: f"({fnum(a)}, {fnum(b)})"
    return nq("Encontrar la razón", f"Una homotecia con centro en el origen transforma el punto A{f(x,y)} en A'{f(k*x,k*y)}. ¿Cuál es la razón de la homotecia?", k, [-k, 1 / Fr(k), -1 / Fr(k)] if abs(k) != 1 else [1, 2, -2],
              f"Con centro en el origen, cada coordenada se multiplica por la razón k: {fnum(k*x)} = k · {par(x)}, entonces k = <b>{frac(k)}</b>. {'Es negativa porque la imagen queda al otro lado del centro.' if k<0 else 'Se divide la coordenada de la imagen por la original, no al revés.'}", fmt=frac, neg=True)

@T("m2", "homotecia")
def hom_proyector(r):
    a, b = r.choice([(4, 3), (5, 3), (6, 4), (8, 6), (10, 6)]); d1 = r.choice([20, 25, 40, 50]); k = r.choice([3, 4, 5, 6, 8, 10]); d2 = d1 * k
    return nq("Homotecia en contexto", f"Una linterna proyecta la sombra de un cartón rectangular de {a} cm por {b} cm sobre una pared paralela a él. El cartón está a {d1} cm de la linterna y la pared, a {d2} cm de la linterna. ¿Cuál es el área de la sombra?", a * b * k * k, [a * b * k, 2 * (a + b) * k, a * b * (k - 1) ** 2, a * b],
              f"La razón es {d2} : {d1} = {k}. La sombra mide {a*k} cm por {b*k} cm, y su área es <b>{fnum(a*b*k*k)} cm²</b>. El área se multiplica por {k}² = {k*k}, no por {k}.", fmt=con("cm²"))

def circ(body, label): return svg(190, 170, '<circle cx="95" cy="84" r="66"/>' + body, label)
def pt(g, R=66): return 95 + R * math.cos(math.radians(g)), 84 - R * math.sin(math.radians(g))
def ln(p, q, e=""): return f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}"{e}/>'
@T("m2", "circunferencia")
def cir_inscrito(r):
    x = r.randint(20, 80); q = r.choice(["centro", "inscrito"]); exige(q == "centro" or x not in (30, 45)); A, B, C, O = pt(210), pt(330), pt(100), (95, 84)
    fig = circ((ln(A, B) if q == "inscrito" else "") + ln(C, A) + ln(C, B) + ln(O, A, ' stroke-dasharray="5 4"') + ln(O, B, ' stroke-dasharray="5 4"') + txt(95, 78, "O", 12) + txt(A[0] - 9, A[1] + 9, "A", 12) + txt(B[0] + 9, B[1] + 9, "B", 12) + txt(C[0], C[1] - 5, "C", 12), "Circunferencia de centro O con ángulo inscrito ACB y ángulo del centro AOB")
    if q == "centro":
        return nq("Ángulos en la circunferencia", f"En la circunferencia de centro O, el ángulo inscrito ACB mide {x}°.{fig}¿Cuánto mide el ángulo del centro AOB? (La figura no está a escala.)", 2 * x, [x, Fr(x, 2), 180 - x, 180 - 2 * x], f"Los dos ángulos miran el mismo arco AB. El del centro mide el doble del inscrito: 2 · {x}° = <b>{2*x}°</b>.", fmt=lambda v: f"{fnum(v)}°")
    return nq("Ángulos en la circunferencia", f"En la circunferencia de centro O, el ángulo del centro AOB mide {2*x}°.{fig}¿Cuánto mide el ángulo OAB del triángulo AOB? (La figura no está a escala.)", 90 - x, [x, 2 * x, 180 - 2 * x], f"OA y OB son radios, así que el triángulo AOB es isósceles y sus otros dos ángulos son iguales: (180° − {2*x}°) : 2 = <b>{90-x}°</b>. {x}° es el ángulo inscrito, no el pedido.", fmt=lambda v: f"{fnum(v)}°")

@T("m2", "circunferencia")
def cir_secantes(r):
    a, t = r.choice([(a, t) for a in range(2, 13) for t in range(a + 1, 25) if t * t % a == 0 and t * t // a <= 60]); b = t * t // a - a; exige(b >= 2 and b != t); w = math.isqrt(a * b); prom = Fr(a + a + b, 2); exige(prom != t)
    ox, oy, R, px, py = 150, 82, 56, 18, 112; d = math.hypot(px - ox, py - oy); al = math.atan2(py - oy, px - ox); be = math.acos(R / d); T = (ox + R * math.cos(al + be), oy + R * math.sin(al + be))
    ux, uy = math.cos(math.radians(3)), -math.sin(math.radians(3)); k = (ox - px) * ux + (oy - py) * uy; c = math.sqrt(R * R - ((ox - px) ** 2 + (oy - py) ** 2 - k * k)); A, B = [(px + (k + s * c) * ux, py + (k + s * c) * uy) for s in (-1, 1)]
    lt = lambda q, z: f'<line x1="{px}" y1="{py}" x2="{q[0] + z * (q[0] - px):.1f}" y2="{q[1] + z * (q[1] - py):.1f}"/>'
    fig = svg(230, 150, f'<circle cx="{ox}" cy="{oy}" r="{R}"/>' + lt(T, .25) + lt(B, .1) + "".join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3" fill="var(--accent)" stroke="none"/>' for x, y in (T, A, B, (px, py))) + txt(px - 8, py + 5, "P", 12) + txt(T[0] - 4, T[1] - 7, "T", 12) + txt(A[0] - 6, A[1] + 14, "A", 12) + txt(B[0] + 12, B[1] + 12, "B", 12), "Circunferencia con una tangente PT y una secante que pasa por P, A y B")
    return tq("Tangente y secante", f"Desde un punto P exterior a una circunferencia se trazan una tangente, que la toca en T, y una secante, que la corta primero en A y después en B.{fig}Si PA = {a} cm y AB = {b} cm, ¿cuánto mide PT? (La figura no está a escala.)", f"{t} cm",
              [f"{w} cm" if w * w == a * b else f"{root(a*b)} cm", f"{fnum(prom)} cm", f"{b} cm"], f"Se cumple PT² = PA · PB, y PB es el segmento completo: {a} + {b} = {a+b}. PT² = {a} · {a+b} = {t*t}, entonces PT = <b>{t} cm</b>. El error típico es multiplicar PA por AB en vez de PB.")

@T("m2", "circunferencia", 2)
def cir_cuadrilatero(r):
    a, b = r.randint(50, 130), r.randint(50, 130); exige(a != b and a + b != 180 and a != 90 and b != 90)
    return nq("Cuadrilátero inscrito", f"Los cuatro vértices del cuadrilátero ABCD están sobre una circunferencia. Si el ángulo en A mide {a}° y el ángulo en B mide {b}°, ¿cuánto mide el ángulo en C?", 180 - a, [180 - b, a, 360 - a - b, b], f"En un cuadrilátero inscrito, los ángulos opuestos suman 180°. A y C son opuestos: 180° − {a}° = <b>{180-a}°</b>. El ángulo en D sería 180° − {b}° = {180-b}°.", fmt=lambda v: f"{fnum(v)}°")

@T("m2", "esfera")
def esf_pelotas(r):
    R = r.choice([2, 3, 4, 5, 6]); n = r.choice([2, 3, 4]); libre = Fr(2, 3) * R ** 3 * n
    return nq("Esfera y cilindro", f"Un tubo cilíndrico contiene {n} pelotas de radio {R} cm, una sobre otra, que tocan justo las paredes, el fondo y la tapa. ¿Cuál es el volumen del espacio que queda vacío, en función de π?", libre, [Fr(4, 3) * R ** 3 * n, 2 * R ** 3 * n, libre / n],
              f"El tubo tiene radio {R} y altura {n} · {2*R} = {2*R*n}: su volumen es {fnum(2*R**3*n)}π. Las pelotas ocupan {n} · {frac(Fr(4,3))}π · {R}³ = {frac(Fr(4,3)*R**3*n)}π. Queda <b>{frac(libre)}π cm³</b>, un tercio del tubo.", fmt=lambda v: f"{frac(v)}π cm³")

@T("m2", "esfera")
def esf_cupula(r):
    R = r.choice([2, 3, 4, 5, 6, 8, 10]); p = r.choice([4000, 5000, 6000, 8000]); A = 2 * 3 * R * R
    return nq("Área de una semiesfera", f"La cúpula de un observatorio es una semiesfera de {R} m de radio. Pintar su superficie exterior curva cuesta {money(p)} por m². ¿Cuánto cuesta pintarla? Considera π ≈ 3.", A * p, [2 * A * p, Fr(A, 2) * p, 2 * R ** 3 * p, 3 * R * 2 * p],
              f"El área de una esfera es 4πr², y la cúpula es la mitad: 2πr² ≈ 2 · 3 · {R}² = {A} m². Costo: {A} · {fnum(p)} = <b>{money(A*p)}</b>. La base no se pinta, y tampoco sirve la fórmula del volumen.", fmt=money)

@T("m2", "esfera")
def esf_derretir(r):
    R, q = r.choice([(4, 2), (6, 2), (6, 3), (8, 2), (8, 4), (9, 3), (10, 2), (10, 5), (12, 3), (12, 4), (12, 6), (15, 5), (15, 3)]); n = (R // q) ** 3
    return nq("Cambio de escala", f"Una esfera de metal de radio {R} cm se funde y con todo el material se hacen esferitas de radio {q} cm. ¿Cuántas esferitas se obtienen?", n, [R // q, (R // q) ** 2, 3 * (R // q), 2 * n], f"El volumen depende del radio al cubo. La razón entre los radios es {R} : {q} = {R//q}, así que la razón entre los volúmenes es {R//q}³ = <b>{n}</b>. Elevar al cuadrado compara las áreas, no los volúmenes.", chk=Fr(R ** 3, q ** 3))

# ===================== PROBABILIDAD Y ESTADÍSTICA =====================
@T("m2", "dispersion")
def dis_transforma(r):
    m, s = r.randint(8, 40), r.randint(2, 7); c = r.randint(2, 10); q = r.choice(["suma", "producto"])
    if q == "suma":
        return tq("Transformar los datos", f"Los puntajes de un curso tienen promedio {m} y desviación estándar {s}. El profesor sube {c} puntos a todos. ¿Cuáles son el nuevo promedio y la nueva desviación estándar?", f"Promedio {m+c} y desviación {s}", [f"Promedio {m+c} y desviación {s+c}", f"Promedio {m} y desviación {s+c}", f"Promedio {m} y desviación {s}"], f"Todos los datos se corren {c} puntos, así que el promedio también: {m+c}. Las distancias entre los datos no cambian, y por eso la desviación sigue siendo {s}: <b>promedio {m+c} y desviación {s}</b>.")
    k, u1, u2, t = r.choice([(10, "centímetros", "milímetros", "Una fábrica mide el largo de sus piezas"), (100, "metros", "centímetros", "Un vivero mide la altura de sus árboles"), (60, "minutos", "segundos", "Un taller mide cuánto demora cada reparación")])
    return tq("Transformar los datos", f"{t} y obtiene un promedio de {m} {u1} y una desviación estándar de {s} {u1}. Si todas las medidas se pasan a {u2}, ¿cuáles son los nuevos valores, en {u2}?", f"Promedio {fnum(m*k)} y desviación {fnum(s*k)}", [f"Promedio {fnum(m*k)} y desviación {s}", f"Promedio {fnum(m*k)} y desviación {fnum(s*k*k)}", f"Promedio {fnum(m+k)} y desviación {fnum(s+k)}"], f"Cada medida se multiplica por {k}. El promedio y las distancias al promedio también se multiplican por {k}: <b>promedio {fnum(m*k)} y desviación {fnum(s*k)}</b>. Lo que se multiplica por {k}² = {fnum(k*k)} es la varianza.")

@T("m2", "dispersion", 1)
def dis_maquinas(r):
    m = r.choice([250, 500, 750, 1000]); a, b = r.sample([2, 3, 4, 5, 6, 8, 10, 12], 2); mej = "A" if a < b else "B"; otra = "B" if mej == "A" else "A"
    return tq("Comparar dispersión", f"Dos máquinas llenan botellas de {fnum(m)} ml. Tras medir muchas botellas se obtuvo:{table(['Máquina','Promedio (ml)','Desviación estándar (ml)'],[['A',fnum(m),a],['B',fnum(m),b]])}La empresa quiere la máquina más <b>pareja</b>. ¿Cuál debe elegir?", f"La {mej}, porque su desviación estándar es menor", [f"La {otra}, porque su desviación estándar es mayor", "Cualquiera, porque tienen el mismo promedio", "No se puede saber sin conocer la mediana"],
              f"Los promedios son iguales, así que la diferencia está en la dispersión. Una desviación menor ({min(a,b)} ml) indica que los llenados están más cerca de {fnum(m)} ml: <b>la {mej}</b>.")

@T("m2", "dispersion")
def dis_calcular(r):
    m = r.randint(6, 30); d = r.choice([1, 2, 3, 4]); D = r.choice([[-d, -d, d, d], [-2 * d, -d, 0, d, 2 * d], [-3, -1, -1, 1, 4], [-2, -2, 1, 3], [-4, 0, 1, 3], [-3, -2, 1, 4], [-2, -1, -1, 4], [-3, 0, 0, 3]]); D = [m + x for x in D]; var = Fr(sum((x - m) ** 2 for x in D), len(D)); s = r.choice(["las edades de un grupo de primos", "los goles de un equipo en distintos torneos", "los minutos de espera en distintos días"])
    exige(min(D) > 0); mez = D[:]; r.shuffle(mez)
    return nq("Calcular la varianza", f"Se registraron {s}: {', '.join(map(str,mez))}. ¿Cuál es la <b>varianza</b> de estos datos?", var, [Fr(sum(abs(x - m) for x in D), len(D)), max(D) - min(D), sum((x - m) ** 2 for x in D), m], f"El promedio es {m}. Las distancias al promedio, al cuadrado, son {', '.join(str((x-m)**2) for x in mez)}. La varianza es su promedio: {sum((x-m)**2 for x in D)} : {len(D)} = <b>{fnum(var)}</b>. El rango ({max(D)-min(D)}) es otra medida de dispersión.")

@T("m2", "condicional")
def con_fabrica(r):
    a = r.choice([40, 50, 60, 70, 80]); p, q = r.sample([1, 2, 3, 4, 5, 10], 2); N = 1000; da, db = entero(Fr(N * a * p, 10000)), entero(Fr(N * (100 - a) * q, 10000)); t = da + db; exige(da and db)
    return nq("Probabilidad condicional", f"La planta A hace el {a}% de los focos de una empresa y la planta B, el resto. Salen fallados el {p}% de los focos de A y el {q}% de los de B. Si se elige un foco al azar y está fallado, ¿cuál es la probabilidad de que sea de la planta A?", Fr(da, t), [Fr(p, 100), Fr(p, p + q), Fr(a, 100), Fr(db, t), Fr(da, N)],
              f"Sirve imaginar {fnum(N)} focos. De A son {N*a//100}, con {da} fallados; de B son {N-N*a//100}, con {db} fallados. Entre los {t} fallados, {da} son de A: <b>{frac(Fr(da,t))}</b>. Hay que dividir por el total de fallados, no por el total de focos.", fmt=frac)

@T("m2", "condicional")
def con_independencia(r):
    a, b = r.choice([Fr(1, 2), Fr(2, 5), Fr(3, 5), Fr(1, 4), Fr(3, 10), Fr(1, 5)]), r.choice([Fr(1, 2), Fr(2, 5), Fr(3, 5), Fr(7, 10), Fr(1, 5)]); ind = r.random() < .5; c = a * b if ind else a * b + r.choice([Fr(1, 20), Fr(-1, 20), Fr(1, 10)]); exige(0 < c < min(a, b) and a + b - c <= 1); f = lambda x: fnum(x, 3); g = lambda x: pct(x * 100)
    s = r.choice([("En un colegio, el {a} de los estudiantes hace deporte, el {b} desayuna en casa y el {c} hace ambas cosas.", "un estudiante", "hace deporte", "desayuna en casa"), ("En una comuna, el {a} de las personas recicla, el {b} anda en bicicleta y el {c} hace ambas cosas.", "una persona", "recicla", "anda en bicicleta"),
                  ("En una biblioteca, el {a} de los socios lee novelas, el {b} lee cómics y el {c} lee ambos.", "un socio", "lee novelas", "lee cómics")])
    si, no = "Son independientes", "No son independientes"
    ok = f"{si if ind else no}, porque P(A y B) {'es igual a' if ind else 'es distinta de'} P(A) · P(B)"
    return tq("Sucesos independientes", f"{s[0].format(a=g(a), b=g(b), c=g(c))} Se elige {s[1]} al azar y se consideran los sucesos A: «{s[2]}» y B: «{s[3]}». ¿Qué se puede concluir sobre A y B?", ok, [f"{no if ind else si}, porque P(A y B) {'es distinta de' if ind else 'es igual a'} P(A) · P(B)", f"{no}, porque ambos sucesos pueden ocurrir a la vez", f"{si}, porque P(A) + P(B) {'es mayor' if a+b>1 else 'no es mayor'} que 1"],
              f"Se calcula P(A) · P(B) = {f(a)} · {f(b)} = {f(a*b)} y se compara con P(A y B) = {f(c)}. {'Son iguales' if ind else 'Son distintas'}: <b>{(si if ind else no).lower()}</b>. Que puedan ocurrir juntos solo indica que no son excluyentes.")

@T("m2", "combinatoria", 2)
def com_clave(r):
    L, D = r.choice([(1, 3), (2, 2), (2, 1), (1, 2), (3, 1)]); rep = r.random() < .5; let = r.choice([4, 5, 6]); ls = "ABCDEF"[:let]; exige(rep or L <= let)
    P = lambda n, k: math.perm(n, k); v = let ** L * 10 ** D if rep else P(let, L) * P(10, D); otro = P(let, L) * P(10, D) if rep else let ** L * 10 ** D
    pl = lambda n, s: f"{n} {s}" + ("s" if n > 1 and s == "letra" else "s" if n > 1 else "")
    fac = [str(let if rep else let - i) for i in range(L)] + [str(10 if rep else 10 - i) for i in range(D)]
    return nq("Principio multiplicativo", f"La clave de un casillero tiene {pl(L,'letra')} seguida{'s' if L>1 else ''} de {pl(D,'dígito')}. Las letras se eligen entre {', '.join(ls[:-1])} y {ls[-1]}, y los dígitos, del 0 al 9. Si {'se pueden repetir letras y dígitos' if rep else 'no se pueden repetir ni letras ni dígitos'}, ¿cuántas claves distintas hay?",
              v, [otro, let * L + 10 * D, let * L * 10 * D, let ** L + 10 ** D], f"Se cuenta posición por posición y se multiplica: {' · '.join(fac)} = <b>{fnum(v)}</b>. {'Como se puede repetir, las opciones no bajan.' if rep else 'Como no se puede repetir, las opciones bajan de una en una.'} Sumar las opciones no cuenta las combinaciones.")

@T("m2", "combinatoria")
def com_comite(r):
    a, b = r.randint(4, 7), r.randint(3, 7); x, y = r.choice([(1, 2), (2, 1), (2, 2), (1, 1), (3, 1), (1, 3)]); C = math.comb; exige(x < a and y < b and a != b); v = C(a, x) * C(b, y)
    return nq("Combinaciones", f"De un grupo de {a} estudiantes de tercero y {b} de cuarto se elegirá un comité con {x} de tercero y {y} de cuarto, sin cargos distintos. ¿De cuántas maneras se puede formar?", v, [C(a, x) + C(b, y), C(a + b, x + y), math.perm(a, x) * math.perm(b, y), a * b],
              f"No importa el orden, así que se usan combinaciones: C({a}, {x}) = {C(a,x)} y C({b}, {y}) = {C(b,y)}. Cada grupo de tercero se combina con cada uno de cuarto: {C(a,x)} · {C(b,y)} = <b>{fnum(v)}</b>. Se multiplica, no se suma.")

@T("m2", "combinatoria")
def com_fila(r):
    n = r.choice([4, 5, 6, 7]); f = math.factorial; q = r.choice(["juntos", "extremo"]); nom = r.choice([("Ana", "Luis"), ("Sofía", "Diego"), ("Paz", "Tomás")])
    if q == "juntos":
        return nq("Permutaciones con condición", f"{n} amigos se ponen en fila para una foto. {nom[0]} y {nom[1]} son parte del grupo y quieren quedar uno al lado del otro. ¿De cuántas maneras se pueden ordenar?", 2 * f(n - 1), [f(n - 1), f(n), 2 * f(n - 2), f(n) - f(n - 1)], f"{nom[0]} y {nom[1]} se cuentan como un solo bloque: quedan {n-1} elementos, que se ordenan de {n-1}! = {fnum(f(n-1))} maneras. Dentro del bloque hay 2 órdenes: 2 · {fnum(f(n-1))} = <b>{fnum(2*f(n-1))}</b>.")
    return nq("Permutaciones con condición", f"{n} libros distintos se ordenan en una repisa, pero el diccionario, que es uno de ellos, debe quedar en el primer lugar de la izquierda. ¿De cuántas maneras se pueden ordenar?", f(n - 1), [f(n), 2 * f(n - 1), n * (n - 1) // 2, n - 1], f"El diccionario tiene su lugar fijo. Los otros {n-1} libros se ordenan libremente: {n-1}! = <b>{fnum(f(n-1))}</b>. Con {n}! = {fnum(f(n))} se contarían también los órdenes donde el diccionario va en otro lugar.")

@T("m2", "modelos")
def mod_binomial(r):
    n = r.choice([3, 4, 5]); p = r.choice([Fr(1, 2), Fr(1, 3), Fr(1, 4), Fr(2, 3), Fr(1, 5)]); k = r.randint(1, n - 1); C = math.comb(n, k); v = C * p ** k * (1 - p) ** (n - k)
    s = r.choice([("Una jugadora encesta cada tiro libre con probabilidad {p}. Si lanza {n} tiros independientes", "enceste exactamente {k}"), ("Cada paciente responde a un tratamiento con probabilidad {p}, sin influir en los demás. Si se trata a {n} pacientes", "respondan exactamente {k}"), ("Un cuestionario tiene {n} preguntas con {alt} alternativas cada una y una sola correcta. Si una persona responde todas al azar", "acierte exactamente {k}")])
    exige("{alt}" not in s[0] or p.numerator == 1 and p.denominator > 2)
    return nq("Modelo binomial", f"{s[0].format(p=frac(p), n=n, alt=p.denominator)}, ¿cuál es la probabilidad de que {s[1].format(k=k)}?", v, [p ** k * (1 - p) ** (n - k), p ** k, Fr(k, n), C * p ** k if C * p ** k < 1 else 1 - v], f"Hay C({n}, {k}) = {C} maneras de elegir en qué casos ocurre el éxito, que tiene probabilidad {frac(p)}. Cada manera tiene probabilidad ({frac(p)})<sup>{k}</sup> · ({frac(1-p)})<sup>{n-k}</sup> = {frac(p**k*(1-p)**(n-k))}. En total: {C} · {frac(p**k*(1-p)**(n-k))} = <b>{frac(v)}</b>. El error típico es olvidar esas {C} maneras.", fmt=frac)

@T("m2", "modelos")
def mod_normal(r):
    que, m, s = r.choice([(("La masa de los paquetes de una fábrica", "g", "paquetes", "cuántos"), *x) for x in ((500, 10), (250, 5), (1000, 20), (400, 5))] + [(("La vida útil de unas ampolletas", "horas", "ampolletas", "cuántas"), *x) for x in ((1000, 50), (1200, 100), (2000, 100))] + [(("El contenido de unas botellas", "ml", "botellas", "cuántas"), *x) for x in ((500, 5), (750, 10), (1000, 10))])
    caso = r.choice(["1", "2", "mas1", "mas2"]); N = r.choice([1000, 2000, 4000]); h = Fr(1, 2)
    pr, pg, ex, mal = {"1": (68, f"entre {fnum(m-s)} y {fnum(m+s)} {que[1]}", "a una desviación del promedio está cerca del 68% de los datos", (95, 34, 32)), "2": (95, f"entre {fnum(m-2*s)} y {fnum(m+2*s)} {que[1]}", "a dos desviaciones del promedio está cerca del 95% de los datos", (68, 47 + h, 5)),
                  "mas1": (16, f"más de {fnum(m+s)} {que[1]}", "fuera de una desviación queda 100% − 68% = 32%, y la mitad de eso (16%) está arriba", (32, 34, 68)), "mas2": (2 + h, f"más de {fnum(m+2*s)} {que[1]}", "fuera de dos desviaciones queda 100% − 95% = 5%, y la mitad de eso (2,5%) está arriba", (5, 47 + h, 95))}[caso]
    v = Fr(N) * pr / 100
    return nq("Modelo normal", f"{que[0]} sigue una distribución normal con promedio {fnum(m)} {que[1]} y desviación estándar {s} {que[1]}. En un lote de {fnum(N)} {que[2]}, ¿{que[3]} se espera que tengan {pg}? (Entre μ − σ y μ + σ está el 68% de los datos; entre μ − 2σ y μ + 2σ, el 95%.)", v, [Fr(N) * k / 100 for k in mal], f"En la distribución normal, {ex}. {fnum(Fr(pr))}% de {fnum(N)} = <b>{fnum(v)}</b>.", fmt=lambda x: f"Cerca de {fnum(x)}")

@T("m2", "modelos")
def mod_z(r):
    m1, s1, m2, s2 = r.choice([560, 580, 600, 620]), r.choice([20, 30, 40, 50]), r.choice([600, 640, 660, 680]), r.choice([60, 80, 100])
    z1, z2 = r.choice([Fr(1, 2), Fr(1), Fr(3, 2), Fr(2), Fr(5, 2)]), r.choice([Fr(1, 2), Fr(1), Fr(3, 2), Fr(2)]); x1, x2 = entero(m1 + z1 * s1), entero(m2 + z2 * s2)
    exige(z1 != z2 and x1 != x2 and m1 != m2); engaña = (x1 > x2) != (z1 > z2); exige(engaña or r.random() < .35)  # a veces el puntaje más alto sí es la mejor posición
    A, B = ("el primero", "el segundo") if z1 > z2 else ("el segundo", "el primero"); mA, mB = (m1, m2) if z1 > z2 else (m2, m1)
    return tq("Comparar posiciones con la normal", f"Una estudiante rindió dos ensayos cuyos puntajes se distribuyen de forma normal:{table(['Ensayo','Su puntaje','Promedio','Desviación estándar'],[['Primero',fnum(x1),m1,s1],['Segundo',fnum(x2),m2,s2]])}¿En cuál tuvo mejor posición respecto de su grupo?", f"En {A}, porque está a más desviaciones sobre el promedio", [f"En {B}, porque está a más desviaciones sobre el promedio", f"En {B}, porque su puntaje es más alto" if engaña else f"En {B}, porque ese grupo tuvo un promedio más {'alto' if mB > mA else 'bajo'}", "En los dos por igual, porque superó ambos promedios"],
              f"Se cuenta a cuántas desviaciones del promedio está: primero, ({fnum(x1)} − {m1}) : {s1} = {fnum(z1)}; segundo, ({fnum(x2)} − {m2}) : {s2} = {fnum(z2)}. Mejor posición: <b>{A}</b>. Los puntajes de grupos distintos no se comparan directamente.")
