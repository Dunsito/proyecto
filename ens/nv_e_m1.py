"""Plantillas de M1 escritas por especialista: elegir la representación, hallar el error, modelar, comparar y concluir."""
from nv_base import *

# ===================== ayudas propias de este archivo =====================
def cant(n, uno, varios):
    """Cantidad con su nombre en singular o plural: cant(1, "hora", "horas") → "1 hora"."""
    return f"{fnum(n)} {uno if n == 1 else varios}"

def busca(gen, ok, intentos=600):
    """Repite `gen` hasta que cumpla `ok`; si no lo logra, descarta la combinación."""
    for _ in range(intentos):
        x = gen()
        if ok(x):
            return x
    raise ValueError("combinación descartada")

def enteras(*vals):
    """Deja solo los distractores enteros y positivos, para que no salgan decimales raros."""
    return [v for v in map(Fr, vals) if v.denominator == 1 and v > 0]

def panel4(dibujos, label):
    """Cuatro gráficos pequeños numerados (2 × 2). Cada dibujo es una función (ox, oy) → SVG, en un espacio de 150 × 106."""
    b = ""
    for i, d in enumerate(dibujos):
        ox, oy = 4 + 162 * (i % 2), 4 + 130 * (i // 2)
        b += txt(ox + 75, oy + 10, f"Gráfico {i+1}", 12, extra=' font-weight="700"') + d(ox, oy + 16)
    return svg(320, 262, b, label)

def mini_barras(cats, vals, ymax, paso):
    def d(ox, oy):
        L, R, B, A = ox + 24, ox + 150, oy + 86, oy + 6
        Y = lambda v: B - (B - A) * v / ymax
        an = (R - L) / len(vals)
        s = "".join(f'<line x1="{L}" y1="{Y(v):.1f}" x2="{R}" y2="{Y(v):.1f}" stroke="var(--rule)" stroke-width="1"/>' + txt(L - 4, Y(v) + 3, v, 9, "end") for v in range(0, ymax + 1, paso))
        for i, (c, v) in enumerate(zip(cats, vals)):
            s += f'<rect x="{L+an*i+an*.2:.1f}" y="{Y(v):.1f}" width="{an*.6:.1f}" height="{B-Y(v):.1f}" fill="var(--accent)" stroke="none"/>' + txt(L + an * (i + .5), B + 11, c, 9)
        return s + f'<line x1="{L}" y1="{A-3}" x2="{L}" y2="{B}"/><line x1="{L}" y1="{B}" x2="{R}" y2="{B}"/>'
    return d

def mini_recta(sube, x1, y1, ux, uy):
    """Recta que baja de (0, y1) a (x1, 0), o que sube de (0, 0) a (x1, y1). Solo se marcan x1 e y1."""
    def d(ox, oy):
        X, Y, xf, yf = ox + 34, oy + 82, ox + 126, oy + 24
        s = f'<line x1="{X}" y1="{oy+12}" x2="{X}" y2="{Y}"/><line x1="{X}" y1="{Y}" x2="{ox+146}" y2="{Y}"/>'
        s += txt(X + 4, oy + 10, uy, 9, "start") + txt(ox + 148, Y + 22, ux, 9, "end") + txt(X - 4, yf + 4, fnum(y1), 10, "end") + txt(xf, Y + 12, fnum(x1), 10) + txt(X - 4, Y + 10, "0", 10, "end")
        if sube:
            s += f'<line x1="{X}" y1="{yf}" x2="{xf}" y2="{yf}" stroke-width="1" stroke-dasharray="3 3"/><line x1="{xf}" y1="{yf}" x2="{xf}" y2="{Y}" stroke-width="1" stroke-dasharray="3 3"/>'
        ya, yb = (Y, yf) if sube else (yf, Y)
        return s + f'<line x1="{X}" y1="{ya}" x2="{xf}" y2="{yb}" stroke="var(--accent)" stroke-width="2.4"/>'
    return d

def elige_grafico(r, bueno, malos, describe):
    """Pone el dibujo correcto en un lugar al azar. Devuelve (figura, correcta, malas). Cada dibujo: (función, descripción)."""
    k = r.randrange(4); L = malos[:]; r.shuffle(L); L.insert(k, bueno)
    fig = panel4([f for f, _ in L], describe + ". " + ". ".join(f"Gráfico {i}: {t}" for i, (_, t) in enumerate(L, 1)))
    return fig, f"El gráfico {k+1}", [f"El gráfico {i+1}" for i in range(4) if i != k]

def pt(x, y):
    return f"({fnum(x)}, {fnum(y)})"

def par(x):
    return f"({fnum(x)})" if x < 0 else fnum(x)

# ===================== NÚMEROS =====================
@T("m1", "enteros")
def ent_estima(r):
    prod = r.sample(["Arroz", "Aceite", "Queso", "Café", "Detergente", "Tomates", "Yogur", "Harina", "Atún"], 4); alcanza = r.random() < .5
    P = [r.randint(1, 5) * 1000 + r.choice([850, 890, 900, 950, 990] if alcanza else [50, 90, 100, 110, 150]) for _ in range(3)] + [r.randint(1, 5) * 1000 + r.choice([350, 390, 450, 490] if alcanza else [510, 550, 590, 650])]
    r.shuffle(P); exige(P.count(max(P)) == 1 and len(set(P)) == 4)
    ab = sum(p // 1000 for p in P) * 1000; ar = ab + 4000; ce = sum((p + 500) // 1000 for p in P) * 1000; mez = ab + 1000; real = sum(P)
    quien = r.choice(["Rosa", "Hernán", "Paula", "Ignacio"]); intro = lambda M, que: f"{quien} lleva {money(M)} al almacén y quiere comprar estos productos:{table(['Producto','Precio'],[[a,money(b)] for a,b in zip(prod,P)])}Para no sumar los precios exactos, redondea a miles. ¿Cuál de estos razonamientos le permite <b>asegurar</b> que {que}?"
    up, down, cerca, mix = (lambda z: (f"Redondeo todo hacia arriba y da {money(ar)}, así que {z}", f"Redondeo todo hacia abajo y da {money(ab)}, así que {z}", f"Redondeo todo al mil más cercano y da {money(ce)}, así que {z}", f"Subo solo el más caro, bajo los demás y da {money(mez)}, así que {z}"))("me alcanza" if alcanza else "no me alcanza")
    if alcanza:
        exige(max(ce, mez) < real <= ar)
        return tq("Estimar con seguridad", intro(ar + r.choice([0, 500]), "le alcanza el dinero"), up, [down, cerca, mix],
                  f"Al <b>redondear todo hacia arriba</b>, la suma estimada nunca es menor que el gasto real: si alcanza para {money(ar)}, alcanza para la compra. Las otras tres sumas quedan por debajo de lo que de verdad se paga ({money(real)}), así que no aseguran nada. Redondear al mil más cercano da un valor parecido, pero puede quedarse corto.")
    exige(min(ce, mez) > real >= ab)
    return tq("Estimar con seguridad", intro(ab - r.choice([500, 1000]), "<b>no</b> le alcanza el dinero"), down, [up, cerca, mix],
              f"Al <b>redondear todo hacia abajo</b>, la suma estimada nunca es mayor que el gasto real: si ni siquiera alcanza para {money(ab)}, no alcanza para la compra. Las otras tres sumas quedan por encima de lo que de verdad se paga ({money(real)}): podrían decir que falta dinero cuando en realidad alcanza.")

@T("m1", "enteros")
def ent_estanque(r):
    C = r.choice([40, 48, 56, 64, 72, 80]); a = r.randint(1, 4); b = r.randint(a + 2, 7); L = C * (b - a) // 8
    s = r.choice([("El marcador de bencina de una camioneta", "cargar", "litros"), ("El medidor de un estanque de agua de lluvia", "agregarle", "litros"), ("El marcador de petróleo de una lancha", "cargar", "litros")])
    fila = lambda y, n, t: txt(62, y + 16, t, 12, "end") + "".join(f'<rect x="{70+26*i}" y="{y}" width="26" height="24" fill="var(--accent)" fill-opacity="{".55" if i < n else "0"}"/>' for i in range(8))
    fig = svg(290, 78, fila(6, a, "Antes") + fila(44, b, "Después"), f"Dos marcadores divididos en 8 partes iguales. Antes: {a} con color. Después: {b} con color")
    return nq("Fracciones y total", f"{s[0]} está dividido en 8 partes iguales. La figura muestra el nivel antes y después de {s[1]} {L} {s[2]}.{fig}¿Cuál es la capacidad total del estanque?",
              C, enteras(Fr(L * b, b - a), Fr(L * 8, b), Fr(L * 8, a), L * 8, L * (b - a)), f"El nivel subió de {a} a {b} partes, es decir, {b-a} de las 8 partes. Cada parte tiene {L} : {b-a} = {fnum(Fr(L,b-a))} litros y el estanque completo, 8 · {fnum(Fr(L,b-a))} = <b>{C} litros</b>. Ojo: los {L} litros llenaron solo las partes nuevas, no las {b} que marca al final.",
              fmt=con("litros"), chk=Fr(L) / (Fr(b, 8) - Fr(a, 8)))

@T("m1", "enteros", 2)
def ent_amplitud(r):
    ciu = r.sample(["Calama", "Coyhaique", "Lonquimay", "Los Andes", "Chillán", "Temuco", "Curicó", "Osorno", "Angol"], 4)
    def gen(): return [(r.randint(-9, 4), r.randint(5, 21)) for _ in range(4)]
    def ok(D):
        dif = [M - m for m, M in D]; sin = [M - abs(m) for m, M in D]; k = dif.index(max(dif))
        return (dif.count(max(dif)) == 1 and len({m for m, _ in D}) == 4 and len({M for _, M in D}) == 4 and D[k][0] < 0 and sum(m > 0 for m, _ in D) >= 1 and 0 not in [m for m, _ in D]
                and D[k][1] != max(M for _, M in D) and D[k][0] != min(m for m, _ in D) and sin[k] < max(sin) and all(4 <= d <= 24 for d in dif))
    D = busca(gen, ok); dif = [M - m for m, M in D]; k = dif.index(max(dif)); cal = max(range(4), key=lambda i: D[i][1]); fri = min(range(4), key=lambda i: D[i][0])
    return tq("Enteros en una tabla", f"La tabla muestra las temperaturas de un mismo día en cuatro ciudades (datos ficticios):{table(['Ciudad','Mínima (°C)','Máxima (°C)'],[[c,fnum(m),fnum(M)] for c,(m,M) in zip(ciu,D)])}¿En qué ciudad fue mayor la diferencia entre la temperatura máxima y la mínima?",
              ciu[k], [ciu[i] for i in range(4) if i != k], "Se resta máxima menos mínima: " + "; ".join(f"{c}: {M} − {par(m)} = {d}" for c, (m, M), d in zip(ciu, D, dif)) + f". La mayor diferencia es la de <b>{ciu[k]}</b>. Restar un negativo es sumar. No sirve mirar solo la máxima más alta ({ciu[cal]}) ni solo la mínima más baja ({ciu[fri]}).")

@T("m1", "porcentaje")
def por_puntos(r):
    a, b = r.choice([(20, 25), (20, 30), (40, 50), (25, 30), (25, 40), (40, 48), (16, 20), (12, 15), (50, 60), (30, 36), (30, 45), (24, 30), (32, 40), (10, 14), (15, 24), (60, 75), (8, 14), (20, 32), (40, 70)])
    N = r.choice([2000, 3000, 4000, 5000, 8000, 10000, 12000]); v = Fr((b - a) * 100, a); na, nb = entero(Fr(N * a, 100)), entero(Fr(N * b, 100)); f = Fr((b - a) * 100, b)
    s = r.choice([("En una comuna de {N} hogares, el porcentaje de hogares que recicla subió de {a}% a {b}% en un año. La cantidad total de hogares no cambió.", "hogares que reciclan", "hogares"),
                  ("En una ciudad con {N} trabajadores, el porcentaje que se mueve en bicicleta subió de {a}% a {b}% en un año. La cantidad total de trabajadores no cambió.", "trabajadores que se mueven en bicicleta", "trabajadores"),
                  ("En un instituto de {N} estudiantes, el porcentaje que participa en algún taller subió de {a}% a {b}% en un año. La cantidad total de estudiantes no cambió.", "estudiantes que participan en algún taller", "estudiantes")])
    return nq("Variación porcentual", s[0].format(N=fnum(N), a=a, b=b) + f" ¿En qué porcentaje aumentó la cantidad de {s[1]}?",
              v, [b - a] + ([f] if (f * 10).denominator == 1 else []) + [b, a + b], f"Al inicio eran {a}% de {fnum(N)} = {fnum(na)} {s[2]} y después, {fnum(nb)}. Aumentaron en {fnum(nb-na)}, que se comparan con los {fnum(na)} del inicio: {fnum(nb-na)} : {fnum(na)} · 100 = <b>{pct(v)}</b>. La resta {b} − {a} = {b-a} da puntos porcentuales, no el porcentaje de aumento.",
              fmt=pct, chk=(Fr(nb, na) - 1) * 100)

@T("m1", "porcentaje")
def por_dilucion(r):
    V = r.choice([2, 3, 4, 5, 6, 8, 9, 10, 12]); A = r.randint(1, 8); p = r.choice([20, 25, 30, 40, 45, 50, 60, 70, 75, 80]); v = entero(Fr(p * V, V + A)); exige(A <= V and v >= 10)
    s = r.choice([("Un bidón tiene {V} de una bebida en la que el {p}% es jugo natural", "jugo natural", "jugo"), ("Un balde tiene {V} de una mezcla en la que el {p}% es jabón líquido", "jabón líquido", "jabón"), ("Un tarro tiene {V} de una mezcla en la que el {p}% es pintura", "pintura", "pintura")])
    return nq("Porcentaje de una mezcla", f"{s[0].format(V=cant(V,'litro','litros'), p=p)} y el resto es agua. Si se le {'agrega' if A == 1 else 'agregan'} {cant(A,'litro','litros')} de agua, ¿qué porcentaje de la nueva mezcla es {s[1]}?",
              v, enteras(p, Fr(p * A, V), Fr(p * A, V + A), 100 - v, p - A), f"La cantidad de {s[2]} no cambia: {p}% de {V} = {cant(Fr(p*V,100),'litro','litros')}. Lo que cambia es el total: {V} + {A} = {V+A} litros. Entonces {fnum(Fr(p*V,100))} : {V+A} · 100 = <b>{v}%</b>. El porcentaje no sigue siendo {p}%, porque ahora esa misma cantidad se reparte en más mezcla.",
              fmt=pct, chk=Fr(p * V, 100) / (V + A) * 100)

@T("m1", "potencias")
def pot_orden(r):
    e = r.choice([5, 5, 6]); c = [r.randint(61, 97), r.randint(21, 48), r.randint(52, 89), r.randint(11, 19)]
    v = [(Fr(c[0], 10), -e - 1), (Fr(c[1], 10), -e), (Fr(c[2], 10), -e), (Fr(c[3], 10), -e + 1)]; exige(all(x % 10 for x in c) and c[0] != c[2])
    L = r.sample("PQRS", 4); d = dict(zip(L, v)); s = r.choice([("fibras", "el grosor", "Fibra"), ("granos de polen", "el ancho", "Grano"), ("láminas", "el grosor", "Lámina")] if e == 5 else [("bacterias", "el largo", "Bacteria"), ("láminas", "el grosor", "Lámina")])
    orden = lambda clave: " &lt; ".join(sorted(L, key=lambda n: clave(*d[n])))
    ok = orden(lambda m, x: m * Fr(10) ** x)
    malas = [orden(lambda m, x: (-x, m)), orden(lambda m, x: (m, x)), orden(lambda m, x: -(m * Fr(10) ** x)), orden(lambda m, x: (x, -m))]; malas = [m for m in dict.fromkeys(malas) if m != ok]; exige(len(malas) >= 3)
    return tq("Comparar en notación científica", f"Con un microscopio se midió {s[1]} de cuatro {s[0]}:{table([s[2],'Medida (m)'],[[n, f'{fnum(d[n][0])} · 10<sup>{fnum(d[n][1])}</sup>'] for n in sorted(L)])}¿Cuál es el orden correcto, de menor a mayor?", ok, malas,
              f"Primero se comparan los exponentes: 10<sup>−{e+1}</sup> es menor que 10<sup>−{e}</sup>, y este es menor que 10<sup>−{e-1}</sup>. Las dos medidas con el mismo exponente se ordenan por el número de adelante: {fnum(v[1][0])} es menor que {fnum(v[2][0])}. Resulta <b>{ok}</b>. El error típico es creer que −{e+1} es mayor que −{e-1}, o mirar solo los números de adelante.")

@T("m1", "potencias", cupo=8)
def pot_cadena(r):
    k = r.choice([2, 3, 4]); d = r.choice([3, 4]); dias = ["lunes", "martes", "miércoles", "jueves", "viernes"]; total = sum(k ** i for i in range(d + 1))
    s = r.choice([("una persona recibe una receta", "la envía", "recibieron la receta"), ("una persona se entera de una feria de las pulgas", "les avisa", "saben de la feria"), ("una persona conoce un juego nuevo", "se lo enseña", "conocen el juego")])
    xs = [[150], [150 + (i - (k - 1) / 2) * 280 / k for i in range(k)]]; xs.append([x + (j - (k - 1) / 2) * 280 / k / k for x in xs[1] for j in range(k)]); Y = [14, 52, 92]
    b = "".join(f'<line x1="150" y1="{Y[0]}" x2="{x:.1f}" y2="{Y[1]}" stroke-width="1"/>' for x in xs[1]) + "".join(f'<line x1="{xs[1][i//k]:.1f}" y1="{Y[1]}" x2="{x:.1f}" y2="{Y[2]}" stroke-width="1"/>' for i, x in enumerate(xs[2]))
    b += "".join(f'<circle cx="{x:.1f}" cy="{Y[n]}" r="5" fill="var(--accent)" stroke="none"/>' for n in range(3) for x in xs[n]) + "".join(txt(300, Y[n] + 4, dias[n], 11, "start") for n in range(3))
    fig = svg(352, 106, b, f"Esquema de los tres primeros días: 1 persona el lunes, {k} el martes y {k*k} el miércoles")
    P = lambda i: str(k) if i == 1 else sup(k, i)
    num = {2: "dos", 3: "tres", 4: "cuatro"}[k]
    return tq("Potencias para modelar", f"El lunes, {s[0]}. El martes {s[1]} a {num} personas; el miércoles, cada una de ellas {s[1]} a otras {num}, y así cada día, sin que nadie se repita.{fig}¿Qué expresión representa cuántas personas, en total, {s[2]} hasta el {dias[d]}?",
              " + ".join(["1"] + [P(i) for i in range(1, d + 1)]), [" + ".join(P(i) for i in range(1, d + 1)), " · ".join(["1"] + [P(i) for i in range(1, d + 1)]), " + ".join(["1"] + [str(k)] * d), sup(k, d)],
              f"Cada día se suman personas nuevas: 1 el lunes, {k} el martes, {sup(k,2)} = {k*k} el miércoles, y así hasta {sup(k,d)} = {k**d} el {dias[d]}. El total es la suma de todos los días: <b>{' + '.join(['1'] + [P(i) for i in range(1, d+1)])}</b> = {total}. Si se parte la suma en {k}, se olvida a la primera persona.")

# ===================== ÁLGEBRA =====================
@T("m1", "expresiones")
def exp_error(r):
    a, b, c = r.randint(3, 7), r.randint(1, 5), r.randint(2, 5); exige(2 * a - c >= 2 and a * a > c * b); k = r.choice([0, 1, 2, 3]); q = a * a; m = c * b
    s1 = f"x² + {2*a}x + {q} − {c}(x − {b})"; s2 = f"x² + {2*a}x + {q} − {c}x + {m}"; s3 = f"x² + {2*a-c}x + {q+m}"
    if k == 1: s1, s2, s3 = f"x² + {q} − {c}(x − {b})", f"x² + {q} − {c}x + {m}", f"x² − {c}x + {q+m}"
    if k == 2: s2, s3 = f"x² + {2*a}x + {q} − {c}x − {m}", f"x² + {2*a-c}x + {q-m}"
    if k == 3: s3 = f"x² + {2*a+c}x + {q+m}"
    por = {0: f"El cuadrado de binomio está completo, al quitar el paréntesis −{c} · (−{b}) da +{m}, y {2*a}x − {c}x = {2*a-c}x: <b>no hay ningún error</b>.",
           1: f"El error está en el <b>paso 1</b>: (x + {a})² = x² + 2 · {a} · x + {a}² = x² + {2*a}x + {q}. Faltó el término {2*a}x.",
           2: f"El error está en el <b>paso 2</b>: el signo menos multiplica a todo el paréntesis, así que −{c} · (−{b}) = +{m}, no −{m}.",
           3: f"El error está en el <b>paso 3</b>: {2*a}x − {c}x = {2*a-c}x, no {2*a+c}x."}[k]
    L = ["En ningún paso", "En el paso 1", "En el paso 2", "En el paso 3"]; u = r.choice([("Un terreno cuadrado", "una bodega", "área libre"), ("Un patio cuadrado", "una huerta", "área sin plantar"), ("Una plaza cuadrada", "un escenario", "área libre")])
    return tq("Encontrar el error", f"{u[0]} de (x + {a}) metros de lado tiene dentro {u[1]} rectangular de {c} metros por (x − {b}) metros. Para expresar el {u[2]}, en m², alguien escribió (x + {a})² − {c}(x − {b}) y siguió así:<br><b>Paso 1:</b> {s1}<br><b>Paso 2:</b> {s2}<br><b>Paso 3:</b> {s3}<br>¿En qué paso está el primer error, si es que hay alguno?",
              L[k], [x for x in L if x != L[k]], por + ("" if k == 0 else f" El resultado correcto es x² + {2*a-c}x + {q+m}."))

@T("m1", "expresiones")
def exp_significado(r):
    lug, ua, ub, A, B = r.choice([("En un almacén", "un kilo de pan", "un litro de leche", "kilos de pan", "litros de leche"), ("En un museo", "una entrada general", "una entrada de estudiante", "entradas generales", "entradas de estudiante"),
                                  ("En una librería", "un cuaderno", "un lápiz", "cuadernos", "lápices"), ("En una feria costumbrista", "una empanada", "un jugo", "empanadas", "jugos"), ("En un vivero", "una lavanda", "un saco de tierra", "lavandas", "sacos de tierra")])
    a, b = r.sample([2, 3, 4, 5, 6], 2); X, Z = f"{a} {A} y {b} {B}", f"{b} {A} y {a} {B}"
    if r.random() < .5:
        M = money(r.choice([10000, 20000, 30000, 50000])); e = f"{M[1:]} − ({a}x + {b}y)"
        ok, malas = f"El vuelto al pagar {X} con {M}", [f"El vuelto al pagar {Z} con {M}", f"Lo que falta para pagar {X} si se tienen {M}", f"El precio de {X} con un recargo de {M}"]
        ex = f"El paréntesis {a}x + {b}y es el precio de {X}. Al restarlo de {M} se obtiene lo que sobra: <b>el vuelto</b>. Lo que falta sería al revés: ({a}x + {b}y) − {M[1:]}. Hay que fijarse también en qué precio es x y cuál es y."
    else:
        n = r.choice([x for x in (2, 3, 4, 5, 6) if x not in (a, b)]); e = f"({a}x + {b}y) : {n}"
        ok, malas = f"Lo que paga cada una de {n} personas que se reparten por igual el precio de {X}", [f"Lo que paga cada una de {n} personas que se reparten por igual el precio de {Z}", f"Lo que pagan en total {n} personas cuando cada una de ellas compra {X}", f"Lo que paga cada una de {n} personas que se reparten por igual solo el precio de {b} {B}"]
        ex = f"El paréntesis {a}x + {b}y es el precio de {X}. Dividirlo por {n} es repartir <b>todo ese precio</b> entre {n} personas. Si cada persona hiciera la compra completa, habría que multiplicar por {n}. El paréntesis indica que se reparte la suma, no una sola parte."
    return tq("Interpretar una expresión", f"{lug}, {ua} cuesta x pesos y {ub} cuesta y pesos. ¿Qué representa la expresión <b>{e}</b>?", ok, malas, ex)

@T("m1", "proporcionalidad", 2)
def pro_formato(r):
    # j es 1 o 2: si ganara el primer envase o el último, acertaría quien elige el más barato o el más grande
    pr, base = r.choice([("arroz", 1200), ("harina", 1000), ("azúcar", 1100), ("porotos", 2400), ("detergente en polvo", 2200), ("alimento para perros", 2000), ("avena", 1800)])
    j = r.choice([1, 2]); u = r.sample(range(base, base + 420, 60), 4); m = min(u); i = u.index(m); u[i], u[j] = u[j], u[i]
    q = r.choice([[Fr(1, 2), 1, 2, 5], [Fr(1, 2), 1, 3, 5], [Fr(1, 4), 1, 2, 4], [Fr(1, 2), Fr(3, 2), 3, 5]]); P = [entero(a * b) for a, b in zip(q, u)]; exige(all(x % 10 == 0 for x in P) and P == sorted(P) and len(set(P)) == 4)
    n = lambda x: f"{fnum(x*1000)} g" if x < 1 else f"{fnum(x)} kg"; op = [f"El envase de {n(x)}" for x in q]
    trampa = "El más grande no siempre es el más conveniente." if j < 3 else "El que tiene el precio más bajo en la etiqueta no es el más barato por kilo."
    return tq("Comparar precios por unidad", f"Un almacén vende {pr} en cuatro envases:{table(['Envase','Precio'],[[n(x),money(p)] for x,p in zip(q,P)])}¿En cuál se paga <b>menos por cada kilo</b>?", op[j], [o for i, o in enumerate(op) if i != j],
              "Se divide el precio por los kilos: " + "; ".join(f"{n(x)}: {fnum(p)} : {fnum(x)} = {money(Fr(p)/x)}" for x, p in zip(q, P)) + f". El menor precio por kilo es {money(m)}: <b>{op[j][0].lower()+op[j][1:]}</b>. {trampa}")

@T("m1", "proporcionalidad")
def pro_dos_rectas(r):
    v2, v1 = sorted(r.sample([40, 60, 80, 100, 120], 2)); t = r.randint(12, 45); D = (v1 - v2) * t; exige(D % 100 == 0 and D <= 2400)
    a, b = r.choice([("Ana", "Beto"), ("Elisa", "Tomás"), ("Luz", "Raúl")])
    fig = recta_xy([(0, 0), (10, 10 * v1)], 12, 1200, 2, 200, "minutos", "metros", f"Gráfico de distancia según el tiempo. A los 10 minutos {a} va en {fnum(10*v1)} metros y {b}, en {fnum(10*v2)} metros", otras=[[(0, 0), (10, 10 * v2)]], marcas=[(10, 10 * v1, a), (10, 10 * v2, b)])
    return nq("Proporcionalidad en un gráfico", f"{a} y {b} parten juntos por un mismo sendero, y cada uno avanza con rapidez constante. El gráfico muestra sus primeros 10 minutos.{fig}Si siguen igual, ¿a cuántos minutos de la partida {a} llevará {fnum(D)} metros de ventaja?",
              t, enteras(Fr(D, v1), Fr(D, v1 + v2), Fr(D, v2), t + 10, Fr(D, 10)), f"En 10 minutos {a} avanza {fnum(10*v1)} m y {b}, {fnum(10*v2)} m: por minuto son {v1} m y {v2} m. La ventaja crece {v1} − {v2} = {v1-v2} m cada minuto. Entonces {fnum(D)} : {v1-v2} = <b>{t} minutos</b>. Dividir {fnum(D)} por {v1} da el tiempo que {a} tarda en recorrer esa distancia, no en sacar esa ventaja.",
              fmt=con("minutos"), chk=Fr(10 * D, 10 * v1 - 10 * v2))

@T("m1", "ecuaciones")
def ecu_colecta(r):
    s, n0, n1, pr = r.choice([("Un curso junta dinero para arrendar un bus", 20, 40, "estudiantes"), ("Un grupo de vecinos junta dinero para arreglar una plaza", 10, 30, "vecinos"), ("Un equipo de vóleibol junta dinero para comprar camisetas", 8, 16, "integrantes")])
    n = r.randint(n0, n1); a = r.choice([2000, 2500, 3000, 4000, 5000, 6000]); b = a + r.choice([500, 1000, 1500, 2000]); T0 = n * (b - a); f = r.randrange(1000, T0, 1000); so = T0 - f; exige(f != so and so >= 1000 and f >= 2000)
    E = lambda x, y: f"{fnum(a)}x {x} {fnum(f)} = {fnum(b)}x {y} {fnum(so)}"
    return tq("Plantear una ecuación", f"{s}. Si cada persona pone {money(a)}, faltan {money(f)}. Si cada una pone {money(b)}, sobran {money(so)}. ¿Qué ecuación permite calcular la cantidad x de {pr}?", E("+", MINUS), [E(MINUS, "+"), E("+", "+"), E(MINUS, MINUS)],
              f"Los dos lados deben representar el mismo costo. En el primer caso se junta {fnum(a)}x y falta: el costo es {fnum(a)}x + {fnum(f)}. En el segundo se junta de más: el costo es {fnum(b)}x − {fnum(so)}. La ecuación es <b>{E('+', MINUS)}</b>, y da x = {n}. El error típico es restar cuando falta: así el costo quedaría menor que lo reunido.")

@T("m1", "ecuaciones", 2)
def ecu_balanza(r):
    p, q = r.choice([(3, 1), (4, 1), (4, 2), (5, 2), (5, 1), (5, 3), (4, 3)]); x = r.randint(2, 9); u = r.randint(1, 6); w = u + (p - q) * x; exige(w <= 25)
    cosa = r.choice([("bolsas de arroz", "bolsa"), ("sacos de harina", "saco"), ("cajas de fruta", "caja")])
    def plato(cx, n, kg):
        an = 22 * n + 38; x0 = cx - an / 2
        return "".join(f'<rect x="{x0+22*i:.1f}" y="46" width="20" height="24" rx="4" fill="var(--accent)" fill-opacity=".35"/>' + txt(x0 + 22 * i + 10, 62, "x", 12) for i in range(n)) + f'<rect x="{x0+22*n+2:.1f}" y="50" width="36" height="20" fill="none"/>' + txt(x0 + 22 * n + 20, 64, f"{kg} kg", 11) + f'<line x1="{cx-76}" y1="71" x2="{cx+76}" y2="71" stroke-width="2.4"/><line x1="{cx}" y1="71" x2="{cx}" y2="88"/>'
    fig = svg(340, 126, plato(86, p, u) + plato(254, q, w) + '<line x1="86" y1="88" x2="254" y2="88" stroke-width="2.4"/><polygon points="170,88 154,118 186,118" fill="var(--accent)" fill-opacity=".2"/>', f"Balanza equilibrada. A la izquierda, {p} {cosa[0]} iguales y una pesa de {u} kg. A la derecha, {cant(q, cosa[1], cosa[0])} y una pesa de {w} kg")
    m = "masa de cada " + cosa[1]
    return nq("Ecuación en una balanza", f"La balanza de la figura está en equilibrio. Todas las {cosa[0]} tienen la misma masa, x.{fig}¿Cuál es la {m}?".replace("Todas las sacos", "Todos los sacos"),
              x, enteras(w - u, Fr(w + u, p - q), Fr(w - u, p + q), Fr(w - u, p), Fr(w, p - q)), f"La balanza muestra la ecuación {p}x + {u} = {'' if q == 1 else q}x + {w}. Al quitar lo mismo de los dos lados queda {'' if p-q == 1 else p-q}x = {w} − {u} = {w-u}, entonces x = <b>{x} kg</b>. La pesa de {u} kg se quita de los dos lados, por eso se resta; sumar {u} y {w} es el error típico.",
              fmt=con("kg"), chk=Fr(w - u, p - q))

@T("m1", "sistemas")
def sis_compras(r):
    (a1, an), (b1, bn), (la, ha), (lb, hb), lug = r.choice([(("empanada", "empanadas"), ("jugo", "jugos"), (18, 28), (9, 15), "En una fonda"), (("completo", "completos"), ("bebida", "bebidas"), (20, 32), (9, 16), "En un quiosco"),
                                                           (("cuaderno", "cuadernos"), ("lápiz", "lápices"), (15, 30), (3, 9), "En una librería"), (("sopaipilla", "sopaipillas"), ("té", "tés"), (4, 8), (9, 14), "En un puesto de la feria")])
    pa, pb = r.randint(la, ha) * 100, r.randint(lb, hb) * 100; a, b = r.randint(2, 4), r.randint(1, 3); d = r.randint(1, 3); a2 = a + r.choice([0, 0, 1]); b2 = b + d
    T1, T2 = a * pa + b * pb, a2 * pa + b2 * pb; c, e = r.choice([(1, 1), (1, 2), (2, 1), (1, 3)]); v = c * pa + e * pb; exige((c, e) not in [(a, b), (a2, b2)] and pa != pb and a * b2 != a2 * b)
    f = lambda x, y: f"{cant(x, a1, an)} y {cant(y, b1, bn)}"; n1, n2, n3 = r.choice([("Ana", "Luis", "Eva"), ("Marta", "Pedro", "Sofía"), ("Julia", "Nicolás", "Rocío")])
    paso = f"Las dos compras se diferencian en {cant(d, b1, bn)}: {fnum(T2)} − {fnum(T1)} = {fnum(d*pb)}" + (f", es decir, {money(pb)} por unidad" if d > 1 else "") + f". Reemplazando en la primera, {a} {an} cuestan {fnum(T1)} − {fnum(b*pb)} = {fnum(a*pa)}" if a2 == a else f"Con x e y como precios: {a}x + {'' if b == 1 else b}y = {fnum(T1)} y {a2}x + {b2}y = {fnum(T2)}. Se multiplica la primera por {b2}{f' y la segunda por {b}' if b > 1 else ''} y al restarlas se elimina la y: {'' if abs(a*b2-a2*b) == 1 else abs(a*b2-a2*b)}x = {fnum(abs(a*b2-a2*b)*pa)}. Así, x = {fnum(pa)} e y = {fnum(pb)}"
    return nq("Sistema desde dos compras", f"{lug}, {n1} pagó {money(T1)} por {f(a,b)}, y {n2} pagó {money(T2)} por {f(a2,b2)}. Si los precios son los mismos para todos, ¿cuánto pagará {n3} por {f(c,e)}?",
              v, enteras(T2 - T1, c * pb + e * pa, pa, pb, Fr(T1, a + b) * (c + e) if Fr(T1, a + b) % 10 == 0 else 0, v + pb), f"{paso}. Entonces 1 {a1} vale {money(pa)} y 1 {b1}, {money(pb)}. {n3} paga {fnum(c*pa)} + {fnum(e*pb)} = <b>{money(v)}</b>. La diferencia entre las compras ({money(T2-T1)}) no es lo que paga {n3}: solo sirve para encontrar los precios.",
              fmt=money, chk=c * Fr(T1 * b2 - T2 * b, a * b2 - a2 * b) + e * Fr(a * T2 - a2 * T1, a * b2 - a2 * b))

@T("m1", "sistemas")
def sis_corte(r):
    m1, m2 = r.choice([(500, 1000), (1000, 2000), (1000, 1500), (500, 1500), (1000, 3000), (2000, 3000)]); x0 = r.randint(2, 5); f2 = r.choice([0, 1000, 2000]); f1 = f2 + (m2 - m1) * x0; y0 = f1 + m1 * x0
    paso = next((p for p in (1000, 2000, 2500, 5000) if y0 % p == 0 and (f2 + 7 * m2) / p <= 9), None); exige(paso)
    top = -(-(f2 + 7 * m2) // paso) * paso; exige((m2 - m1) * (7 - x0) / top >= .2); A, B = r.sample("AB", 2); cosa = r.choice(["un kayak", "una cancha", "un taladro", "unos patines"])
    fig = recta_xy([(0, f1), (7, f1 + 7 * m1)], 8, top, 1, paso, "horas", "precio ($)", f"Dos rectas: el local {A} parte en {fnum(f1)} y sube más lento; el local {B} parte en {fnum(f2)} y sube más rápido. Se cortan en P, en {x0} horas y {fnum(y0)} pesos", w=320, otras=[[(0, f2), (7, f2 + 7 * m2)]], marcas=[(7, f1 + 7 * m1, A), (7, f2 + 7 * m2, B), (x0, y0, "P")])
    return tq("Interpretar el punto de corte", f"El gráfico muestra lo que cobran los locales A y B por arrendar {cosa}, según las horas de uso.{fig}¿Qué información entrega el punto P?",
              f"Por {x0} horas de arriendo, los dos locales cobran {money(y0)}", [f"Por {x0} horas de arriendo, los dos locales suman {money(y0)}", f"Por más de {x0} horas de arriendo, conviene el local {B}", f"Por cualquier cantidad de horas, los dos cobran {money(y0)}"],
              f"El punto P pertenece a las dos rectas: está en {x0} horas y {money(y0)}. Significa que <b>por {x0} horas ambos cobran lo mismo, {money(y0)}</b> cada uno, no entre los dos. Después de P la recta de {B} queda más arriba, así que pasadas las {x0} horas conviene {A}.")

@T("m1", "lineal")
def lin_cual_grafico(r):
    s = r.choice(["agua", "bus", "cel"])
    if s == "agua": k, t = r.choice([(20, 12), (25, 8), (15, 20), (30, 10), (40, 15), (50, 12), (10, 30)]); V = k * t; p = f"Un estanque tiene {fnum(V)} litros de agua y se vacía a un ritmo constante de {k} litros por minuto"; q, ux, uy = "los litros que quedan según los minutos transcurridos", "minutos", "litros"
    elif s == "bus": k, t = r.choice([(60, 5), (80, 4), (90, 3), (90, 6), (75, 4), (100, 7)]); V = k * t; p = f"A un bus le faltan {V} km para llegar a su destino y avanza a {k} km por hora, sin cambiar de rapidez"; q, ux, uy = "los kilómetros que le faltan según las horas transcurridas", "horas", "kilómetros"
    else: k, t = r.choice([(4, 25), (5, 20), (20, 5), (25, 4)]); V = 100; p = f"La batería de un celular está en 100% y baja {k} puntos porcentuales cada hora de uso, siempre al mismo ritmo"; q, ux, uy = "el porcentaje de batería según las horas de uso", "horas", "batería (%)"
    baja = lambda x, y: (mini_recta(False, x, y, ux, uy), f"baja desde {fnum(y)} en el eje vertical hasta {fnum(x)} en el eje horizontal")
    fig, ok, malas = elige_grafico(r, baja(t, V), [baja(k, V), baja(V, t), (mini_recta(True, t, V, ux, uy), f"sube desde el origen hasta {fnum(V)} cuando el eje horizontal marca {t}")], f"Cuatro gráficos; eje horizontal en {ux} y eje vertical en {uy}")
    return tq("Elegir el gráfico", f"{p}.{fig}¿Cuál gráfico representa {q}? (Cada gráfico tiene su propia escala.)", ok, malas,
              f"Al inicio, en el tiempo 0, el valor es {fnum(V)}: ahí parte la recta en el eje vertical. Como baja {k} por cada unidad de tiempo, llega a 0 después de {fnum(V)} : {k} = {t} {ux}. Es <b>{ok[0].lower()+ok[1:]}</b>. El número {k} es el ritmo de bajada, no el momento en que llega a 0.")

@T("m1", "lineal", 2)
def lin_vela(r):
    k = r.choice([Fr(1, 2), 1, Fr(3, 2), 2]); t1 = r.randint(1, 4); t2 = t1 + r.randint(2, 5); H = r.randint(12, 30); h1, h2 = H - k * t1, H - k * t2; exige(h2 >= 3 and (Fr(k).denominator == 1 or t1 % 2 or t2 % 2 == 0))
    ini, ll, z, preg = r.choice([("Una vela encendida se consume a un ritmo constante", "encendida medía", "", "¿Cuánto medía la vela al encenderla?"), ("La nieve de una cancha se derrite a un ritmo constante", "derritiéndose tenía", " de altura", "¿Qué altura tenía la nieve al principio?")])
    paso = f"{'pasó' if t1 == 1 else 'pasaron'} {cant(t1,'hora','horas')}"
    return nq("Encontrar el valor inicial", f"{ini}. Cuando llevaba {cant(t1,'hora','horas')} {ll} {fnum(h1)} cm{z}, y cuando llevaba {t2} horas, {fnum(h2)} cm. {preg}",
              H, [h1 + (h1 - h2), h1 + k, h1 + k * t2, h1 + h2], f"Entre ambas mediciones pasaron {t2-t1} horas y bajó {fnum(h1)} − {fnum(h2)} = {fnum(h1-h2)} cm: {fnum(k)} cm por hora. Antes de la primera medición {paso}, y bajó {fnum(k*t1)} cm. Al inicio había {fnum(h1)} + {fnum(k*t1)} = <b>{fnum(H)} cm</b>. Sumar {fnum(h1-h2)} cm es devolver {t2-t1} horas en vez de {t1}.",
              fmt=con("cm"), chk=h2 + Fr(h1 - h2, t2 - t1) * t2)

@T("m1", "cuadratica")
def cua_chorro(r):
    d, a = r.choice([(4, Fr(1, 2)), (8, Fr(1, 4)), (6, Fr(1, 2)), (2, 2), (8, Fr(1, 2)), (4, Fr(1, 4)), (6, Fr(1, 3)), (12, Fr(1, 4)), (10, Fr(1, 5)), (4, Fr(3, 2)), (2, 3)]); H = a * d * d / 4; m = Fr(d, 2)
    s = r.choice([("El chorro de agua de una pileta", "el agua"), ("Una pelota pateada desde el suelo", "la pelota"), ("El salto de un delfín", "el delfín")][:3 if H <= 4 else 2])
    xm, ym = d + (1 if d < 10 else 2), int(H) + 2
    fig = recta_xy([(Fr(d * i, 40), a * Fr(d * i, 40) * (d - Fr(d * i, 40))) for i in range(41)], xm, ym, 1 if d < 10 else 2, 1 if H < 8 else 2, "x (m)", "h (m)", f"Parábola que parte en el origen, sube hasta la altura {fnum(H)} cuando x es {fnum(m)} y vuelve a la altura 0 cuando x es {d}", marcas=[(m, H, "")])
    fig = fig.replace("</g></svg>", txt(48 + 236 * float(m) / xm, 158 - 148 * float(H) / ym, f"({fnum(m)}; {fnum(H)})", 12) + "</g></svg>")
    ka = lambda c: "" if c == 1 else frac(c) if Fr(c).denominator == 3 else fnum(c)
    F = lambda sg, c, op: f"h(x) = {sg}{ka(c)}x(x {op} {d})"
    return tq("Función desde un gráfico", f"{s[0]} sigue la parábola del gráfico, donde x es la distancia horizontal y h(x) es la altura, ambas en metros.{fig}La altura máxima está en el punto marcado. ¿Qué función modela la altura?", F(MINUS, a, MINUS), [F(MINUS, 1, MINUS), F(MINUS, a, "+"), F("", a, MINUS)],
              f"La altura es 0 en x = 0 y en x = {d}, así que la función tiene los factores x y (x − {d}). Como la parábola abre hacia abajo, el número de adelante es negativo. Falta que en x = {fnum(m)} la altura sea {fnum(H)}: {fnum(m)} · ({fnum(m)} − {d}) = {fnum(m*(m-d))}, y {MINUS}{ka(a)} · ({fnum(m*(m-d))}) = {fnum(H)}. Es <b>{F(MINUS, a, MINUS)}</b>. Con {F(MINUS, 1, MINUS)} se aciertan los ceros, pero la altura máxima daría {fnum(m*m)} m.")

@T("m1", "cuadratica")
def cua_corral(r):
    L = r.choice([20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 72, 80]); x = L // 4; A = x * (L - 2 * x); s = r.choice([("un gallinero", "malla"), ("una huerta", "cerco"), ("un corral", "malla")])
    fig = svg(250, 128, f'<rect x="14" y="8" width="222" height="12" fill="currentColor" fill-opacity=".25"/>' + txt(125, 34, "muro", 12) + '<path d="M55 20L55 104L195 104L195 20" stroke="var(--accent)" stroke-width="2.4"/>' + txt(44, 66, "x", 13) + txt(206, 66, "x", 13) + txt(125, 121, f"{L} − 2x", 12), f"Rectángulo apoyado en un muro: dos lados miden x y el lado paralelo al muro mide {L} menos 2x")
    return nq("Área máxima", f"Con {L} metros de {s[1]} se cerrará {s[0]} rectangular. Uno de los lados será un muro que ya existe, así que ahí no se usa {s[1]}.{fig}El área, en m², es A(x) = x({L} − 2x). ¿Cuál es la mayor área posible?",
              A, enteras(x * x, x, Fr(L * L, 9), Fr(L, 2), Fr(L * L, 4)), f"El área es 0 cuando x = 0 y cuando x = {L//2}. El máximo está justo al medio: x = {x} m. Entonces A({x}) = {x} · ({L} − {2*x}) = {x} · {L-2*x} = <b>{fnum(A)} m²</b>. Un cuadrado de {x} m de lado usaría {s[1]} en los cuatro lados y encerraría solo {fnum(x*x)} m².",
              fmt=con("m²"), chk=max(i * (L - 2 * i) for i in range(L // 2 + 1)))

# ===================== GEOMETRÍA =====================
@T("m1", "pitagoras")
def pit_dron(r):
    a, b, c = r.choice([(3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17), (15, 8, 17), (6, 8, 10), (8, 6, 10), (9, 12, 15), (12, 9, 15)]); k = r.choice([10, 20, 50, 100])
    a1, b1 = r.randint(1, a - 1), r.randint(1, b - 1); a2, b2 = a - a1, b - b1; exige(c * k <= 1000 and min(a1, a2) / max(a, b) > .15 and min(b1, b2) / max(a, b) > .1)
    e = 150 / max(a, b); X = lambda v: 46 + v * e; H = b * e; Y = lambda v: 16 + H - v * e
    fig = svg(a * e + 110, H + 44, f'<polyline points="{X(0):.1f},{Y(0):.1f} {X(a1):.1f},{Y(0):.1f} {X(a1):.1f},{Y(b1):.1f} {X(a):.1f},{Y(b1):.1f} {X(a):.1f},{Y(b):.1f}" stroke="var(--accent)" stroke-width="2.4"/>'
              + txt(X(0) - 12, Y(0) + 5, "A", 13) + txt(X(a) + 11, Y(b) + 1, "B", 13)
              + txt(X(a1 / 2), Y(0) + 16, f"{a1*k} m", 11) + txt(X(a1) + 5, Y(b1 / 2) + 4, f"{b1*k} m", 11, "start") + txt(X(a1 + a2 / 2), Y(b1) - 6, f"{a2*k} m", 11) + txt(X(a) + 5, Y(b1 + b2 / 2) + 4, f"{b2*k} m", 11, "start"), f"Recorrido de A a B en cuatro tramos: {a1*k} m al este, {b1*k} m al norte, {a2*k} m al este y {b2*k} m al norte")
    q = r.choice(["Una ciclista va desde A hasta B", "Un robot de reparto va desde A hasta B", "Una persona camina desde A hasta B"])
    return nq("Pitágoras en un recorrido", f"{q} siguiendo el camino de la figura, que solo tiene tramos hacia el este y hacia el norte.{fig}¿Cuál es la distancia en línea recta entre A y B?",
              c * k, [(a + b) * k, max(a, b) * k, (a + b - c) * k, min(a, b) * k], f"Hacia el este avanza {a1*k} + {a2*k} = {fnum(a*k)} m y hacia el norte, {b1*k} + {b2*k} = {fnum(b*k)} m. Esos son los catetos: {root(f'{fnum(a*k)}² + {fnum(b*k)}²')} = <b>{fnum(c*k)} m</b>. Sumar los cuatro tramos da {fnum((a+b)*k)} m, que es lo recorrido, no la línea recta.",
              fmt=con("m"), chk=Fr((a * k) ** 2 + (b * k) ** 2, c * k))

@T("m1", "pitagoras")
def pit_escuadra(r):
    a, b, c = r.choice([(30, 40, 50), (60, 80, 100), (50, 120, 130), (90, 120, 150), (80, 150, 170), (45, 60, 75), (120, 160, 200)]); n = r.choice([x for x in (40, 50, 60, 70) if x != a]); p = r.choice([(50, 120, 140), (60, 80, 110), (90, 120, 160), (80, 150, 180), (70, 90, 120), (60, 90, 100)]); i = r.choice([60, 70, 80, 90])
    F = [(a, b, c), (n, n + 10, n + 20), p, (i, i, i + 20)]; exige(len({x[:2] for x in F}) == 4); assert [x * x + y * y == z * z for x, y, z in F] == [True, False, False, False]
    o = [0, 1, 2, 3]; r.shuffle(o); L = "ABCD"; k = o.index(0); t = o.index(1); suma = lambda z: f"{F[z][0]}² + {F[z][1]}² = {fnum(F[z][0]**2+F[z][1]**2)}"
    s = r.choice(["un maestro marca un punto en cada muralla, midiendo desde la esquina, y luego mide la distancia entre las dos marcas", "una carpintera marca un punto en cada borde, midiendo desde la esquina, y luego mide la distancia entre las dos marcas"]); cosa = "las cuatro esquinas de una pieza" if "maestro" in s else "las cuatro esquinas de una mesa"
    return tq("Comprobar un ángulo recto", f"Para revisar {cosa}, {s}:{table(['Esquina','Primera marca','Segunda marca','Entre marcas'],[[L[j],*(f'{v} cm' for v in F[z])] for j,z in enumerate(o)])}¿Cuál de las esquinas forma un ángulo recto?", f"La esquina {L[k]}", [f"La esquina {L[j]}" for j in range(4) if j != k],
              f"Hay ángulo recto solo si se cumple el teorema de Pitágoras. En <b>la esquina {L[k]}</b>, {suma(0)}, que es igual a {c}². En la esquina {L[t]}, {suma(1)}, pero {F[1][2]}² = {fnum(F[1][2]**2)}. Que las medidas aumenten de 10 en 10 no basta para que el ángulo sea recto.")

@T("m1", "pitagoras")
def pit_ele(r):
    W, H, w, h = r.randint(7, 14), r.randint(6, 11), r.randint(2, 6), r.randint(2, 5); exige(W - w >= 3 and H - h >= 3 and W != H and (W - w) != (H - h)); e = 180 / W; X = lambda v: 34 + v * e; Y = lambda v: 20 + v * e
    fig = svg(250, H * e + 46, f'<polygon points="{X(0):.1f},{Y(0):.1f} {X(W-w):.1f},{Y(0):.1f} {X(W-w):.1f},{Y(h):.1f} {X(W):.1f},{Y(h):.1f} {X(W):.1f},{Y(H):.1f} {X(0):.1f},{Y(H):.1f}" fill="var(--accent)" fill-opacity=".12"/>'
              + txt(X((W - w) / 2), Y(0) - 6, f"{W-w} m", 12) + txt(X(0) - 5, Y(H / 2) + 4, f"{H} m", 12, "end") + txt(X(W / 2), Y(H) + 17, f"{W} m", 12) + txt(X(W) + 5, Y((h + H) / 2) + 4, f"{H-h} m", 12, "start"), f"Figura en forma de L con ángulos rectos. Lado inferior {W} m, lado izquierdo {H} m, lado superior {W-w} m y lado derecho {H-h} m. Dos lados no tienen medida")
    s = r.choice([("El plano muestra una sala con forma de L", "¿Cuántos metros de guardapolvo se necesitan para rodearla completa, sin descontar la puerta?"), ("El plano muestra una terraza con forma de L", "¿Cuántos metros de luces se necesitan para rodearla completa?"), ("El plano muestra un huerto con forma de L", "¿Cuántos metros de cerco se necesitan para rodearlo completo?")])
    return nq("Perímetro con lados sin medida", f"{s[0]}, en que todos los ángulos son rectos.{fig}{s[1]}", 2 * (W + H), [2 * (W + H) - w - h, W * H - w * h, 2 * (W + H) - w, W * H],
              f"Faltan dos medidas: el lado horizontal mide {W} − {W-w} = {w} m y el vertical, {H} − {H-h} = {h} m. Perímetro: {W} + {H-h} + {w} + {h} + {W-w} + {H} = <b>{2*(W+H)} m</b>. Si se suman solo los cuatro números del plano, resulta {2*(W+H)-w-h} m y quedan dos lados sin contar.", fmt=con("m"), chk=W + (H - h) + w + h + (W - w) + H)

@T("m1", "cuerpos")
def cue_comparar(r):
    def gen(): return [(r.randint(3, 8), r.randint(5, 24)) for _ in range(4)]
    def ok(D):
        V = [a * a * h for a, h in D]; k = V.index(max(V)); S = sorted(V)
        return len({a for a, _ in D}) == 4 and len({h for _, h in D}) == 4 and S[3] - S[2] >= 12 and D[k][1] != max(h for _, h in D) and D[k][0] != max(a for a, _ in D) and D[k][0] * D[k][1] < max(a * h for a, h in D) and all(Fr(1, 2) <= Fr(h, a) <= 7 for a, h in D)
    D = busca(gen, ok, 5000); V = [a * a * h for a, h in D]; k = V.index(max(V)); alto = max(range(4), key=lambda i: D[i][1]); ancho = max(range(4), key=lambda i: D[i][0]); s = r.choice([("tarros", "El tarro"), ("floreros", "El florero"), ("recipientes", "El recipiente")])
    return tq("Comparar volúmenes", f"Se quiere elegir entre cuatro {s[0]} cilíndricos, con estas medidas interiores:{table([s[1][3:].capitalize(),'Radio (cm)','Altura (cm)'],[['ABCD'[i],a,h] for i,(a,h) in enumerate(D)])}¿En cuál cabe más agua?", f"{s[1]} {'ABCD'[k]}", [f"{s[1]} {'ABCD'[i]}" for i in range(4) if i != k],
              "El volumen es π · r² · h. Como π se repite, basta comparar r² · h: " + "; ".join(f"{'ABCD'[i]}: {a}² · {h} = {fnum(v)}" for i, ((a, h), v) in enumerate(zip(D, V))) + f". El mayor es <b>{s[1][0].lower()+s[1][1:]} {'ABCD'[k]}</b>. No gana el más alto ({'ABCD'[alto]}) ni el más ancho ({'ABCD'[ancho]}): hay que mirar las dos medidas, con el radio al cuadrado.")

@T("m1", "cuerpos")
def cue_plancha(r):
    L, W = r.choice([(30, 20), (40, 30), (50, 30), (24, 18), (36, 24), (40, 20), (50, 40), (28, 20), (60, 40)]); c = r.choice([2, 3, 4, 5, 6, 8, 10]); exige(W - 2 * c >= 6); V = (L - 2 * c) * (W - 2 * c) * c
    e = 200 / L; X, Y, a, h, q = 24, 12, L * e, W * e, c * e
    esq = "".join(f'<rect x="{x:.1f}" y="{y:.1f}" width="{q:.1f}" height="{q:.1f}" fill="var(--accent)" fill-opacity=".35"/>' for x in (X, X + a - q) for y in (Y, Y + h - q))
    fig = svg(280, h + 40, f'<rect x="{X}" y="{Y}" width="{a:.1f}" height="{h:.1f}"/>' + esq + f'<rect x="{X+q:.1f}" y="{Y+q:.1f}" width="{a-2*q:.1f}" height="{h-2*q:.1f}" stroke-dasharray="5 4" stroke-width="1.2"/>' + txt(X + a / 2, Y + h + 17, f"{L} cm", 12) + txt(X + a + 6, Y + h / 2 + 4, f"{W} cm", 12, "start"), f"Plancha rectangular de {L} cm por {W} cm con un cuadrado de {c} cm marcado en cada esquina y líneas de doblez punteadas")
    m = r.choice(["cartón", "lata", "cartulina"])
    return nq("De la plancha a la caja", f"A una plancha de {m} de {L} cm por {W} cm se le recorta un cuadrado de {c} cm de lado en cada esquina. Después se dobla por las líneas punteadas para armar una caja sin tapa.{fig}¿Cuál es el volumen de la caja?",
              V, [(L - c) * (W - c) * c, L * W * c, (L - 2 * c) * (W - 2 * c), L * W - 4 * c * c], f"Cada lado pierde {c} cm en <b>las dos</b> puntas: la base mide {L} − {2*c} = {L-2*c} cm por {W} − {2*c} = {W-2*c} cm. La altura es lo que se dobla: {c} cm. Volumen: {L-2*c} · {W-2*c} · {c} = <b>{fnum(V)} cm³</b>. Si se resta {c} una sola vez, la base queda demasiado grande.",
              fmt=con("cm³"), chk=c * (L * W - 2 * c * (L + W) + 4 * c * c))

@T("m1", "semejanza")
def sem_rio(r):
    n = r.choice([2, 3, 4, 5, 6, 8]); k = r.choice([Fr(3, 2), 2, Fr(5, 2), 3, 4]); m = entero(n * k); d = r.randint(3, 14); AB = entero(d * k); exige(8 <= AB <= 45 and len({m, n, d, AB}) == 4)
    fig = svg(300, 176, '<rect x="10" y="26" width="270" height="66" fill="var(--accent)" fill-opacity=".14"/>' + txt(262, 64, "río", 12) + '<line x1="10" y1="92" x2="280" y2="92"/><line x1="10" y1="26" x2="280" y2="26"/><line x1="60" y1="26" x2="60" y2="92" stroke-dasharray="5 4"/><line x1="60" y1="26" x2="230" y2="150" stroke="var(--accent)" stroke-width="2"/><line x1="230" y1="92" x2="230" y2="150"/>'
              + txt(60, 19, "A", 13) + txt(50, 107, "B", 13) + txt(158, 87, "C", 13) + txt(240, 88, "D", 13) + txt(240, 162, "E", 13) + txt(98, 107, f"{m} m", 12) + txt(190, 87, f"{n} m", 12) + txt(236, 126, f"{d} m", 12, "start") + txt(54, 63, "?", 14, "end"), f"A está al otro lado del río, frente a B. B, C y D están en la orilla: BC mide {m} m y CD, {n} m. DE es perpendicular a la orilla y mide {d} m. A, C y E están en línea recta")
    return nq("Medir lo que no se alcanza", f"Para conocer el ancho de un río sin cruzarlo, un grupo marcó los puntos de la figura. AB y DE son perpendiculares a la orilla, y los puntos A, C y E están en línea recta.{fig}¿Cuánto mide el ancho del río, AB? (La figura no está a escala.)",
              AB, enteras(Fr(d * n, m), Fr(m * n, d), m + d - n, m + d, m), f"Los triángulos ABC y EDC son semejantes: tienen un ángulo recto y los ángulos opuestos en C son iguales. AB corresponde a DE, y BC corresponde a CD. La razón es {m} : {n} = {fnum(k)}, entonces AB = {d} · {fnum(k)} = <b>{AB} m</b>. En figuras semejantes se multiplica por la razón; no se suma la diferencia de {m-n} m.",
              fmt=con("m"), chk=Fr(d * m, n))

@T("m1", "semejanza")
def sem_trapecio(r):
    p, q = r.choice([(10, 10), (20, 20), (10, 20), (15, 30), (20, 10), (20, 30), (10, 30), (30, 15), (12, 24), (16, 8)]); k = Fr(p + q, p); S = r.choice([z for z in (40, 60, 80, 100, 120, 160, 200, 240) if 2 * z <= p * p]); v = entero(S * (k * k - 1)); t = float(1 / k)
    x = lambda f, lado: 125 + (f * 100 if lado else -f * 100); y = lambda f: 16 + f * 130
    fig = svg(250, 172, f'<polygon points="{x(t,0):.1f},{y(t):.1f} {x(t,1):.1f},{y(t):.1f} {x(1,1)},{y(1)} {x(1,0)},{y(1)}" fill="var(--accent)" fill-opacity=".28"/><polygon points="125,16 25,146 225,146"/><line x1="{x(t,0):.1f}" y1="{y(t):.1f}" x2="{x(t,1):.1f}" y2="{y(t):.1f}" stroke-width="2.2"/>'
              + txt(125, 11, "C", 12) + txt(16, 156, "A", 12) + txt(235, 156, "B", 12) + txt(x(t, 0) - 9, y(t) + 1, "D", 12) + txt(x(t, 1) + 10, y(t) + 1, "E", 12), "Triángulo ABC cortado por el segmento DE, paralelo a AB. La parte de abajo, entre DE y AB, está con color")
    s = r.choice([("Una plaza triangular ABC está dividida por un sendero recto DE", "la zona con color"), ("Un terreno triangular ABC está dividido por una reja recta DE", "la zona con color")])
    return nq("Semejanza y áreas", f"{s[0]}, paralelo a AB.{fig}CD mide {p} m, DA mide {q} m y el triángulo CDE tiene un área de {S} m². ¿Cuál es el área de {s[1]}? (La figura no está a escala.)".replace("reja recta DE, paralelo", "reja recta DE, paralela"),
              v, enteras(S * k * k, S * (k - 1), S * k, S * Fr(q, p) ** 2), f"Los triángulos CAB y CDE son semejantes, y sus lados están en la razón {p+q} : {p} = {fnum(k)}. Las áreas están en la razón {fnum(k)}² = {fnum(k*k)}: el triángulo completo tiene {S} · {fnum(k*k)} = {fnum(S*k*k)} m². La zona con color es {fnum(S*k*k)} − {S} = <b>{fnum(v)} m²</b>. El área no crece igual que los lados: crece con el cuadrado de la razón.",
              fmt=con("m²"), chk=Fr(S * ((p + q) ** 2 - p * p), p * p))

@T("m1", "isometrias")
def iso_centro(r):
    cx, cy = r.choice([-2, -1, 1, 2]), r.choice([-2, -1, 1, 2]); u, v = r.choice([-3, -2, -1, 1, 2, 3]), r.choice([-3, -2, -1, 1, 2, 3]); exige(abs(u) != abs(v)); x, y = cx + u, cy + v; exige(-1 not in (cx, cy, x, y))
    g = r.choice([180, 90, -90]); rot = lambda a, b, g: (-a, -b) if g == 180 else (-b, a) if g == 90 else (b, -a); R = rot(u, v, g); ok = (cx + R[0], cy + R[1]); O = rot(x, y, g); I = rot(u, v, -g if g != 180 else 90); I2 = (cx + I[0], cy + I[1])
    exige(all(abs(z) <= 5 for z in (x, y, *ok)) and len({ok, O, I2, (x, y), (cx, cy)}) == 5); giro = "180°" if g == 180 else f"90° en sentido {'antihorario' if g == 90 else 'horario'}"
    s = r.choice([("En un juego, una nave está en el punto P y gira {g} en torno a una torre ubicada en C", "la nave"), ("En la pantalla de un programa de dibujo, el punto P se rota {g} con centro en el punto C", "el punto")])
    return tq("Rotación con otro centro", f"{s[0].format(g=giro)}.{plane([(cx, cy, 'C'), (x, y, 'P')], label=f'Plano cartesiano con los puntos C{pt(cx,cy)} y P{pt(x,y)}')}¿En qué coordenadas queda {s[1]}?", pt(*ok), [pt(*O), pt(*I2), pt(ok[1], ok[0]), pt(2 * x - cx, 2 * y - cy)],
              f"Se mira P desde el centro C: está {abs(u)} a la {'derecha' if u > 0 else 'izquierda'} y {abs(v)} hacia {'arriba' if v > 0 else 'abajo'}. Al girar {giro}, queda {abs(R[0])} a la {'derecha' if R[0] > 0 else 'izquierda'} y {abs(R[1])} hacia {'arriba' if R[1] > 0 else 'abajo'} de C: <b>{pt(*ok)}</b>. El punto {pt(*O)} resulta de girar en torno al origen, que no es el centro indicado.")

@T("m1", "isometrias", 2)
def iso_regreso(r):
    def gen(): return [(r.choice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), r.choice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6])) for _ in range(3)]
    def ok(D): a, b = sum(x for x, _ in D), sum(y for _, y in D); return a and b and abs(a) != abs(b) and abs(a) <= 9 and abs(b) <= 9 and (-a, -b) not in D and D[2] != (a, b)
    D = busca(gen, ok); a, b = sum(x for x, _ in D), sum(y for _, y in D); s = r.choice([("Un robot de bodega", "sale de su base"), ("Un dron de riego", "sale de su base"), ("Una lancha", "sale del muelle")]); t = "la base" if "base" in s[1] else "el muelle"
    return tq("Vector de regreso", f"{s[0]} {s[1]} y hace tres traslaciones seguidas, según los vectores {pt(*D[0])}, {pt(*D[1])} y {pt(*D[2])}. ¿Qué vector lo lleva directo de vuelta al punto de donde salió?".replace("lo lleva", "la lleva" if s[0] == "Una lancha" else "lo lleva"), pt(-a, -b), [pt(a, b), pt(-D[2][0], -D[2][1]), pt(-a, b), pt(a, -b)],
              f"Las tres traslaciones equivalen a una sola, la suma: ({fnum(D[0][0])} + {par(D[1][0])} + {par(D[2][0])}, {fnum(D[0][1])} + {par(D[1][1])} + {par(D[2][1])}) = {pt(a,b)}. Para volver se usa el vector opuesto: <b>{pt(-a,-b)}</b>. El vector {pt(a,b)} es el que lleva desde {t} hasta la posición final, no el de regreso.")

# ===================== DATOS Y AZAR =====================
@T("m1", "graficos", 2)
def gra_cual_barras(r):
    cats, que = r.choice([(["vidrio", "papel", "latas", "cartón"], "los kilos de material que reunieron dos cursos en una campaña de reciclaje"), (["fútbol", "tenis", "yoga", "danza"], "las personas inscritas en los talleres de dos sedes de un centro deportivo"), (["pan", "queso", "fruta", "huevos"], "las cajas de alimentos que recibieron dos comedores")])
    cab = {"vidrio": ["Material", "4° A", "4° B"], "fútbol": ["Taller", "Sede norte", "Sede sur"], "pan": ["Alimento", "Comedor 1", "Comedor 2"]}[cats[0]]; tot = {"vidrio": "el total de kilos de cada material", "fútbol": "el total de personas inscritas en cada taller", "pan": "el total de cajas de cada alimento"}[cats[0]]
    def gen(): A = [r.randint(1, 5) * 5 for _ in cats]; return A, [r.randint(1, 5) * 5 for _ in cats]
    def ok(z): A, B = z; S = [a + b for a, b in zip(A, B)]; return max(S) <= 40 and len(set(S)) == 4 and len(set(A)) >= 3 and len(set(B)) >= 3 and A != B
    A, B = busca(gen, ok); S = [a + b for a, b in zip(A, B)]; i, j = r.sample(range(4), 2); C = S[:]; C[i], C[j] = C[j], C[i]
    f = lambda V: (mini_barras(cats, V, 40, 10), ", ".join(f"{c} {v}" for c, v in zip(cats, V)))
    fig, oki, malas = elige_grafico(r, f(S), [f(A), f(B), f(C)], "Cuatro gráficos de barras")
    return tq("De la tabla al gráfico", f"La tabla muestra {que}:{table(cab,[[c.capitalize(),a,b] for c,a,b in zip(cats,A,B)])}{fig}¿Cuál gráfico representa {tot}, sumando los dos grupos?".replace("sumando los dos grupos", {"vidrio": "sumando los dos cursos", "fútbol": "sumando las dos sedes", "pan": "sumando los dos comedores"}[cats[0]]), oki, malas,
              "Primero se suman las dos columnas: " + "; ".join(f"{c}: {a} + {b} = {s}" for c, a, b, s in zip(cats, A, B, S)) + f". Las barras deben llegar a esas alturas, en ese orden: <b>{oki[0].lower()+oki[1:]}</b>. Dos de los otros muestran una sola columna de la tabla y el restante tiene cambiadas las barras de {cats[i]} y {cats[j]}.")

@T("m1", "graficos")
def gra_concluir(r):
    D = ["lunes", "martes", "miércoles", "jueves", "viernes"]
    V = busca(lambda: [r.randint(1, 6) * 20 for _ in D], lambda V: V.count(max(V)) == 1 and V.count(min(V)) == 1 and max(V) >= 100 and len(set(V)) >= 4); mx, mn = V.index(max(V)), V.index(min(V))
    L = [(f"El {D[i]} hubo exactamente el doble de {{q}} que el {D[j]}", f"el {D[i]} hubo {V[i]} y el {D[j]}, {V[j]}, y {V[i]} = 2 · {V[j]}") for i in range(5) for j in range(5) if V[i] == 2 * V[j]]
    L += [(f"El {D[i]} hubo más {{q}} que el {D[j]} y el {D[k]} juntos", f"el {D[i]} hubo {V[i]}, y el {D[j]} y el {D[k]} juntos suman {V[j]+V[k]}") for i in range(5) for j in range(5) for k in range(j + 1, 5) if i not in (j, k) and V[i] > V[j] + V[k]]
    exige(L); t, why = r.choice(L); s = r.choice([("viajes en bicicleta", "que se hicieron por una ciclovía", "cada ciclista hizo más viajes", "viajes"), ("libros", "que prestó una biblioteca", "cada lector pidió más libros", "préstamos"), ("almuerzos", "que vendió un casino", "cada cliente compró más almuerzos", "ventas")])
    t = t.format(q=s[3]); fig = bar_chart(["Lun", "Mar", "Mié", "Jue", "Vie"], V, 120, 20, "Cantidad", "Gráfico de barras: " + ", ".join(f"{a} {b}" for a, b in zip(D, V)))
    return tq("Qué se puede concluir", f"El gráfico muestra los {s[0]} {s[1]} durante una semana (datos ficticios).{fig}¿Cuál afirmación se puede concluir <b>solo con el gráfico</b>?", t,
              [f"El {D[mn]} llovió, y por eso hubo menos {s[3]} que los otros días", f"La próxima semana, el {D[mx]} volverá a ser el día con más {s[3]}", f"El {D[mx]}, {s[2]} que el {D[mn]}"],
              f"Se leen las barras: {why}. Por eso, <b>{t[0].lower()+t[1:]}</b>. El gráfico solo dice cuántos hubo cada día: no explica las causas, no asegura lo que pasará después ni muestra cuánto hizo cada persona.")

@T("m1", "graficos")
def gra_dos_lineas(r):
    def gen(): return [r.randint(1, 6) * 10 for _ in range(6)], [r.randint(1, 5) * 10 for _ in range(6)]
    def ok(z):
        A, B = z; d = [abs(a - b) for a, b in zip(A, B)]; k = d.index(max(d))
        return d.count(max(d)) == 1 and max(d) >= 30 and A.count(max(A)) == 1 and B.count(max(B)) == 1 and A.index(max(A)) != k and B.index(max(B)) != k and abs(A[5] - B[5]) >= 20 and sum(a == b for a, b in zip(A, B)) <= 1 and len(set(A)) >= 4 and len(set(B)) >= 4
    A, B = busca(gen, ok, 4000); d = [abs(a - b) for a, b in zip(A, B)]; k = d.index(max(d)); ma, mb = A.index(max(A)), B.index(max(B)); s2 = [a + b for a, b in zip(A, B)]
    otras = list(dict.fromkeys([ma, mb, s2.index(max(s2)), d.index(min(d)), *range(6)])); otras = [i for i in otras if i != k][:3]
    s = r.choice([("las visitas, en cientos, a dos museos", "visitas"), ("los pasajeros, en cientos, de dos recorridos de bus", "pasajeros"), ("las ventas de dos puestos de la feria, en miles de pesos", "ventas")])
    fig = recta_xy([(i + 1, a) for i, a in enumerate(A)], 6.7, 60, 1, 10, "semana", s[1], f"Dos líneas, semanas 1 a 6. A, continua: {', '.join(map(str,A))}. B, punteada: {', '.join(map(str,B))}", w=320, otras=[[(i + 1, b) for i, b in enumerate(B)]], marcas=[(i + 1, a, "A" if i == 5 else "") for i, a in enumerate(A)] + [(i + 1, b, "B" if i == 5 else "") for i, b in enumerate(B)])
    return tq("Comparar dos series", f"El gráfico muestra {s[0]}, A (línea continua) y B (línea punteada), durante seis semanas.{fig}¿En qué semana fue mayor la diferencia entre A y B?", f"En la semana {k+1}", [f"En la semana {i+1}" for i in otras],
              f"La diferencia es la separación vertical entre las dos líneas en cada semana: " + "; ".join(f"semana {i+1}: {x}" for i, x in enumerate(d)) + f". La mayor es <b>{max(d)}, en la semana {k+1}</b>. En las semanas {min(ma,mb)+1} y {max(ma,mb)+1} están los máximos de cada línea, pero ahí la separación es menor.".replace(f"En las semanas {ma+1} y {ma+1} están los máximos", f"En la semana {ma+1} están los máximos"))

@T("m1", "graficos", 2)
def gra_incompleta(r):
    N = r.choice([20, 40, 50, 60, 80, 120, 200, 250, 300]); ps = r.choice([(45, 30, 15, 10), (40, 35, 20, 5), (50, 25, 15, 10), (35, 30, 20, 15), (30, 40, 10, 20), (25, 45, 20, 10), (20, 55, 15, 10)]); fr = [entero(Fr(N * p, 100)) for p in ps]
    col, cats, quien, verbo = r.choice([("Transporte", ["Bus", "Metro", "Bicicleta", "A pie"], "estudiantes", "llegan al colegio en "), ("Desayuno", ["Pan", "Avena", "Fruta", "Huevos"], "estudiantes", "desayunan "), ("Mascota", ["Perro", "Gato", "Ave", "Ninguna"], "familias", "tienen ")])
    i, j = r.choice([(0, 1), (1, 0), (0, 2), (2, 1)]); exige(cats[j] != "A pie"); F, P = ["…"] * 4, [f"{p}%" for p in ps]; F[i] = fr[i]; v = fr[j]; nom = {"Perro": "perro", "Gato": "gato", "Ave": "un ave"}.get(cats[j], cats[j].lower())
    return nq("Tabla con datos borrados", f"En una encuesta, cada persona marcó una sola opción. La tabla quedó con algunos datos borrados:{table([col, quien.capitalize(), 'Porcentaje'],[[c,f,p] for c,f,p in zip(cats,F,P)])}¿{'Cuántas' if quien == 'familias' else 'Cuántos'} {quien} {verbo}{nom}?".replace("cada persona", "cada familia" if quien == "familias" else "cada estudiante"),
              v, enteras(ps[j], Fr(fr[i] * ps[j], 100), fr[i] + ps[j] - ps[i], N, fr[i]), f"La fila completa permite encontrar el total: si {fr[i]} son el {ps[i]}%, el total es {fr[i]} · 100 : {ps[i]} = {N}. Entonces el {ps[j]}% de {N} es <b>{v}</b>. El {ps[j]}% no significa {ps[j]} {quien}, y tampoco se calcula sobre los {fr[i]} de la otra fila.",
              chk=Fr(fr[i] * ps[j], ps[i]))

@T("m1", "posicion")
def pos_cual_cajon(r):
    mn, d1, q1, me, q3, d9, mx = sorted(r.sample(range(0, 61, 5), 7)); ce = Fr(q1 + q3, 2); exige(abs(ce - me) >= 5 and q1 - d1 >= 5 and me - q1 >= 5 and q3 - me >= 5 and mn > 0)
    data = [mn, d1, q1, *(r.randint(q1, me) for _ in range(2)), me, *(r.randint(me, q3) for _ in range(2)), q3, d9, mx]; assert data[2] == q1 and data[5] == me and data[8] == q3; data.sort(); sh = data[:]; r.shuffle(sh); exige(sh != data)
    X = lambda v: 34 + 262 * float(v) / 60; L = [(mn, d1, me, d9, mx), (mn, q1, ce, q3, mx), (d1, q1, me, q3, d9)]; r.shuffle(L); k = r.randrange(4); L.insert(k, (mn, q1, me, q3, mx)); b = ""
    for i, c in enumerate(L):
        y = 20 + 34 * i
        b += txt(12, y + 4, i + 1, 13, extra=' font-weight="700"') + f'<line x1="{X(c[0]):.1f}" y1="{y}" x2="{X(c[1]):.1f}" y2="{y}"/><line x1="{X(c[3]):.1f}" y1="{y}" x2="{X(c[4]):.1f}" y2="{y}"/><rect x="{X(c[1]):.1f}" y="{y-10}" width="{X(c[3])-X(c[1]):.1f}" height="20" fill="var(--accent-soft)"/><line x1="{X(c[2]):.1f}" y1="{y-10}" x2="{X(c[2]):.1f}" y2="{y+10}" stroke-width="2.6"/>' + "".join(f'<line x1="{X(v):.1f}" y1="{y-6}" x2="{X(v):.1f}" y2="{y+6}"/>' for v in (c[0], c[4]))
    b = "".join(f'<line x1="{X(v):.1f}" y1="6" x2="{X(v):.1f}" y2="146" stroke="var(--rule)" stroke-width="1"/>' + (txt(X(v), 161, v, 10) if v % 10 == 0 else "") for v in range(0, 61, 5)) + b + '<line x1="34" y1="146" x2="296" y2="146"/>'
    fig = svg(312, 168, b, "Cuatro diagramas de cajón. " + ". ".join(f"Diagrama {i}: mínimo {c[0]}, caja de {c[1]} a {c[3]}, línea en {fnum(c[2])}, máximo {c[4]}" for i, c in enumerate(L, 1)))
    s = r.choice(["los minutos que demoraron 11 corredoras en un circuito", "los minutos de lectura diaria de 11 estudiantes", "las edades de 11 personas que participan en un coro"])
    return tq("Del conjunto de datos al cajón", f"{'Estas' if s.startswith('las') else 'Estos'} son {s}:<br>{', '.join(map(str, sh))}.{fig}¿Cuál diagrama de cajón representa los datos?", f"El diagrama {k+1}", [f"El diagrama {i+1}" for i in range(4) if i != k],
              f"Ordenados: {', '.join(map(str, data))}. El menor es {mn} y el mayor, {mx}. La mediana es el 6.º dato, {me}; el primer cuartil es el 3.º, {q1}, y el tercer cuartil es el 9.º, {q3}. Ese es <b>el diagrama {k+1}</b>. La línea de la mediana no tiene por qué quedar al centro de la caja: su lugar depende de los datos.")

@T("m1", "posicion")
def pos_tabla_percentiles(r):
    N = r.choice([200, 400, 500, 600, 800, 1000, 1200, 2000]); pc = [10, 25, 50, 75, 90]; e = r.randint(38, 46) * 10; pt_ = [e]
    for _ in range(4): pt_.append(pt_[-1] + r.randint(5, 11) * 10)
    i, j = r.choice([(0, 1), (0, 2), (0, 3), (0, 4), (1, 3), (1, 4), (2, 4), (3, 4), (1, 2)]); v = entero(Fr(N * (pc[j] - pc[i]), 100))
    return nq("Leer una tabla de percentiles", f"Un ensayo lo rindieron {fnum(N)} estudiantes. La tabla muestra algunos percentiles de los puntajes:{table_h([['Percentil', *pc], ['Puntaje', *pt_]])}Aproximadamente, ¿cuántos estudiantes obtuvieron entre {pt_[i]} y {pt_[j]} puntos?",
              v, enteras(pt_[j] - pt_[i], Fr(N * pc[j], 100), pc[j] - pc[i], Fr(N * (100 - pc[j]), 100)), f"Bajo {pt_[i]} puntos está cerca del {pc[i]}% y bajo {pt_[j]}, cerca del {pc[j]}%. Entre ambos queda {pc[j]}% − {pc[i]}% = {pc[j]-pc[i]}% del grupo: {pc[j]-pc[i]}% de {fnum(N)} = <b>{fnum(v)} estudiantes</b>. Restar los puntajes ({pt_[j]} − {pt_[i]} = {pt_[j]-pt_[i]}) da puntos, no personas.",
              chk=Fr(N * pc[j], 100) - Fr(N * pc[i], 100), fmt=lambda x: f"{fnum(x)} estudiantes")

@T("m1", "probabilidad")
def prb_agregar(r):
    a, b = r.randint(3, 15), r.randint(2, 10); p = r.choice([Fr(1, 2), Fr(2, 3), Fr(3, 5), Fr(3, 4), Fr(2, 5), Fr(1, 3), Fr(4, 5)]); n = a + b; x = entero((p * n - b) / (1 - p)); exige(2 <= x <= 20)
    s = r.choice([("Una tómbola", "fichas", "ganadoras", "sin premio"), ("Una bolsa", "bolitas", "verdes", "blancas"), ("Una caja", "tarjetas", "doradas", "grises")])
    return nq("Probabilidad y ecuación", f"{s[0]} tiene {b} {s[1]} {s[2]} y {a} {s[3]}, todas del mismo tamaño. ¿Cuántas {s[1]} {s[2]} hay que agregar para que, al sacar una al azar, la probabilidad de que sea {s[2][:-1]} sea {frac(p)}?",
              x, enteras(p * n - b, b + x, n * p, a, n + x), f"Si se agregan x, habrá {b} + x {s[2]} en un total de {n} + x. Se plantea ({b} + x) : ({n} + x) = {frac(p)}, y resulta x = <b>{x}</b>. Comprobación: {b+x} de {n+x} es {frac(Fr(b+x,n+x))}. El error típico es dejar fijo el total en {n}: al agregar {s[1]}, el total también crece.",
              chk=Fr(a) * p / (1 - p) - b)

@T("m1", "probabilidad")
def prb_solo_uno(r):
    p, q = r.sample([Fr(i, 10) for i in range(1, 10)], 2); v = p * (1 - q) + q * (1 - p); exige(p + q != 1 and p + q != v)
    s = r.choice([("Un bus sale atrasado con probabilidad {p} y otro, con probabilidad {q}. El atraso de uno no influye en el otro.", "exactamente uno de los dos salga atrasado", "los dos salen atrasados"), ("Dos jugadoras lanzan un tiro libre cada una. La primera acierta con probabilidad {p} y la segunda, con probabilidad {q}. Un tiro no influye en el otro.", "exactamente una de las dos acierte", "aciertan las dos"),
                  ("Una huerta tiene dos sistemas de riego, y que se active uno no influye en el otro. En un día cualquiera, el primero se activa con probabilidad {p} y el segundo, con probabilidad {q}.", "se active exactamente uno de los dos", "se activan los dos")])
    return nq("Exactamente uno", f"{s[0].format(p=fnum(p), q=fnum(q))} ¿Cuál es la probabilidad de que {s[1]}?",
              v, [p + q - p * q, p * q, p + q if p + q < 1 else (1 - p) * (1 - q), p * (1 - q), q * (1 - p)], f"Hay dos formas: que ocurra solo el primero, {fnum(p)} · {fnum(1-q)} = {fnum(p*(1-q))}, o solo el segundo, {fnum(1-p)} · {fnum(q)} = {fnum((1-p)*q)}. Se suman: <b>{fnum(v)}</b>. El valor {fnum(p+q-p*q)} corresponde a «al menos uno», porque incluye el caso en que {s[2]}.",
              chk=1 - p * q - (1 - p) * (1 - q))

@T("m1", "probabilidad")
def prb_frecuencia(r):
    N, f = r.choice([(60, 14), (60, 15), (60, 16), (36, 9), (36, 10), (30, 8), (30, 9), (120, 28), (120, 27), (48, 12), (48, 14)]); j = r.randint(1, 6); resto = N - f; V = [resto // 5 + (1 if i < resto % 5 else 0) for i in range(5)]
    for _ in range(4):
        a, b = r.sample(range(5), 2)
        if V[a] > 3 and V[b] + 1 < f: V[a] -= 1; V[b] += 1
    r.shuffle(V); V.insert(j - 1, f); assert sum(V) == N and V.count(max(V)) == 1; g = frac(Fr(f, N)); s = frac(Fr(1, 6))
    return tq("Frecuencia y probabilidad", f"Un dado común y equilibrado se lanzó {N} veces, con estos resultados:{table_h([['Cara', 1, 2, 3, 4, 5, 6], ['Veces', *V]])}¿Cuál afirmación sobre el {j} es correcta?", f"Su frecuencia relativa fue {g}, pero su probabilidad es {s}",
              [f"Su probabilidad cambió a {g} después de los lanzamientos", f"Es menos probable en el próximo lanzamiento, porque ya salió mucho", f"Si se lanza el dado {fnum(10*N)} veces, saldrá exactamente {fnum(10*N//6)} veces"],
              f"La frecuencia relativa cuenta lo que pasó: {f} de {N} = {g}. La <b>probabilidad sigue siendo {s}</b>, porque el dado es equilibrado y no recuerda los lanzamientos anteriores. Con más lanzamientos la frecuencia relativa tiende a acercarse a {s}, pero no se puede asegurar una cantidad exacta.")
