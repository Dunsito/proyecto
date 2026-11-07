"""Plantillas de Geometría y de Probabilidad y estadística."""
from lib import *

TRIPLES = [(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (7, 24, 25)]

def pi_expr(a, b):
    """a − bπ o a + bπ con coeficientes Fraction."""
    a, b = Fr(a), Fr(b)
    def c(x): return fnum(float(x)) if x.denominator != 1 else fnum(int(x))
    bs = "" if b == 1 else c(b)
    if a == 0: return f"{bs}π"
    return f"({c(a)} {'−' if b < 0 else '+'} {c(abs(b)) if abs(b) != 1 else ''}π)"

# ===================== PITÁGORAS, ÁREAS Y PERÍMETROS =====================
def pit_escalera(r):
    a, b, c = r.choice(TRIPLES); k = r.choice([1, 1, 2]) if c * 2 <= 26 else 1
    a, b, c = a * k, b * k, c * k
    if r.random() < 0.5: a, b = b, a
    p = f"Una escalera de {c} m de largo está apoyada en una pared vertical. Su base está a {a} m de la pared. ¿A qué altura de la pared llega la escalera?"
    o = opts(f"{b} m", [f"{c - a} m", f"{fnum(round(math.sqrt(c*c + a*a), 2))} m", f"{c + a} m" if c + a != b else f"{b+1} m"], lambda kk: f"{b + kk} m")
    ex = f"La escalera es la hipotenusa: h<sup>2</sup> + {a}<sup>2</sup> = {c}<sup>2</sup> → h<sup>2</sup> = {c*c} − {a*a} = {b*b} → h = <b>{b} m</b>."
    return Q("pitagoras", "Teorema de Pitágoras", p, o, ex)

def pit_compuesta(r):
    s = r.choice([4, 6, 8, 10, 12]); rad = Fr(s, 2)
    area = pi_expr(s * s, -Fr(rad * rad, 2))
    fig = svg(200, 175, f'<rect x="30" y="20" width="140" height="140"/><path d="M 30 20 A 70 70 0 0 0 170 20" fill="var(--accent-soft)" stroke-dasharray="4 3"/><text x="100" y="172" text-anchor="middle" font-size="12" fill="currentColor" stroke="none">{s} cm</text>',
              f"Cuadrado de {s} cm de lado al que se le recorta un semicírculo sobre el lado superior")
    p = f"A una placa cuadrada de {s} cm de lado se le recorta un semicírculo cuyo diámetro es el lado superior, como muestra la figura.{fig}¿Cuál es el área de la placa que queda?"
    o = opts(f"{area} cm²", [f"{pi_expr(s*s, -rad*rad)} cm²", f"{pi_expr(s*s, -Fr(s*s, 2))} cm²", f"{pi_expr(s*s, -Fr(s, 2))} cm²"], lambda k: f"{pi_expr(s*s + k, -Fr(rad*rad,2))} cm²")
    ex = f"Cuadrado: {s}<sup>2</sup> = {s*s}. Semicírculo de radio {fnum(rad)}: π · {fnum(rad)}<sup>2</sup> / 2 = {fnum(float(rad*rad/2))}π. Queda <b>{area} cm²</b>."
    return Q("pitagoras", "Área de figuras compuestas", p, o, ex)

def pit_perimetro(r):
    a, b, c = r.choice(TRIPLES)
    p = f"Un terreno tiene forma de triángulo rectángulo, con catetos de {a} m y {b} m. ¿Cuántos metros de cerca se necesitan para rodearlo completo?"
    o = opts(f"{a+b+c} m", [f"{a+b} m", f"{a*b//2} m", f"{a+b+a+b} m"], lambda k: f"{a+b+c+k} m")
    ex = f"Falta la hipotenusa: √({a}<sup>2</sup> + {b}<sup>2</sup>) = √{a*a+b*b} = {c}. Perímetro: {a} + {b} + {c} = <b>{a+b+c} m</b>."
    return Q("pitagoras", "Perímetro con Pitágoras", p, o, ex)

def pit_radio(r):
    k = r.choice([2, 3])
    word = {2: "duplica", 3: "triplica"}[k]
    fig = r.choice(["círculo", "cuadrado"])
    lado = "radio" if fig == "círculo" else "lado"
    p = f"Si el {lado} de un {fig} se {word}, ¿qué ocurre con su área?"
    o = [f"Se multiplica por {k*k}", f"Se multiplica por {k}", f"Se multiplica por {k*k*k}", f"Aumenta en {k} unidades"]
    ex = f"El área depende del {lado} al cuadrado: ({k} · {lado})<sup>2</sup> = {k*k} · {lado}<sup>2</sup>. El área se multiplica por <b>{k*k}</b>."
    return Q("pitagoras", "Variación del área", p, o, ex)

def pit_corona(r):
    R_, r_ = r.choice([(5, 3), (6, 4), (7, 3), (10, 6), (8, 5)])
    fig = svg(170, 170, f'<circle cx="85" cy="85" r="75" fill="var(--accent-soft)"/><circle cx="85" cy="85" r="{75*r_/R_:.1f}" fill="var(--paper, #fff)"/><line x1="85" y1="85" x2="160" y2="85"/><text x="122" y="80" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">{R_} cm</text>',
              f"Dos círculos concéntricos de radios {R_} y {r_} cm; la zona sombreada es el anillo entre ellos")
    p = f"La figura muestra dos círculos con el mismo centro, de radios {R_} cm y {r_} cm.{fig}¿Cuál es el área de la zona sombreada (el anillo)?"
    o = opts(f"{R_*R_ - r_*r_}π cm²", [f"{(R_-r_)**2}π cm²", f"{2*(R_-r_)}π cm²", f"{R_*R_}π cm²"], lambda k: f"{R_*R_ - r_*r_ + k}π cm²")
    ex = f"Área del círculo grande menos la del chico: π·{R_}<sup>2</sup> − π·{r_}<sup>2</sup> = ({R_*R_} − {r_*r_})π = <b>{R_*R_-r_*r_}π cm²</b>."
    return Q("pitagoras", "Áreas con círculos", p, o, ex)

def pit_diagonal(r):
    a, b, c = r.choice([(30, 40, 50), (60, 80, 100), (48, 64, 80), (36, 48, 60)])
    p = f"La pantalla rectangular de un televisor mide {b} cm de ancho y {a} cm de alto. ¿Cuánto mide su diagonal?"
    o = opts(f"{c} cm", [f"{a+b} cm", f"{fnum(round((a+b)/2))} cm", f"{b + a//2} cm"], lambda k: f"{c+10*k} cm")
    ex = f"La diagonal es la hipotenusa: √({b}<sup>2</sup> + {a}<sup>2</sup>) = √{a*a+b*b} = <b>{c} cm</b>."
    return Q("pitagoras", "Diagonal de un rectángulo", p, o, ex)

PITAGORAS = [pit_escalera, pit_compuesta, pit_perimetro, pit_radio, pit_corona, pit_diagonal]

# ===================== CUERPOS Y CILINDRO =====================
def cil_litros(r):
    rad = r.choice([1, 2]); h = r.choice([2, 3, 4, 5])
    vol = 3 * rad * rad * h
    p = f"Un estanque de agua tiene forma de cilindro, con radio basal de {rad} m y altura de {h} m. Considerando π ≈ 3, ¿cuántos litros caben en el estanque? (1 m³ = 1.000 litros)"
    o = opts(f"{fnum(vol*1000)} litros", [f"{fnum(3*2*rad*h*1000)} litros", f"{fnum(vol)} litros", f"{fnum(3*(2*rad)**2*h*1000)} litros"], lambda k: f"{fnum((vol+k)*1000)} litros")
    ex = f"V = π r<sup>2</sup> h ≈ 3 · {rad}<sup>2</sup> · {h} = {vol} m³ = <b>{fnum(vol*1000)} litros</b>."
    return Q("cuerpos", "Volumen del cilindro", p, o, ex)

def cil_etiqueta(r):
    rad = r.choice([3, 4, 5]); h = r.choice([10, 12, 15])
    p = f"Una lata cilíndrica tiene {rad} cm de radio y {h} cm de alto. Su etiqueta cubre toda la superficie lateral, sin las tapas. ¿Cuál es el área de la etiqueta?"
    o = opts(f"{2*rad*h}π cm²", [f"{rad*rad*h}π cm²", f"{rad*h}π cm²", f"{2*rad*h + 2*rad*rad}π cm²"], lambda k: f"{2*rad*h+k}π cm²")
    ex = f"Desplegada, la etiqueta es un rectángulo de largo igual al perímetro de la base (2π · {rad}) y alto {h}: 2π · {rad} · {h} = <b>{2*rad*h}π cm²</b>."
    return Q("cuerpos", "Área lateral del cilindro", p, o, ex)

def cub_acuario(r):
    l, a = r.choice([(60, 30), (80, 40), (50, 40), (100, 50)]); sube = r.choice([2, 3, 4, 5])
    vol = l * a * sube / 1000
    p = f"Un acuario tiene forma de paralelepípedo, con base de {l} cm de largo y {a} cm de ancho. Al sumergir una roca, el nivel del agua sube {sube} cm. ¿Cuál es el volumen de la roca, en litros? (1 litro = 1.000 cm³)"
    o = opts(f"{fnum(vol)} litros", [f"{fnum(vol*10)} litros", f"{fnum((l+a)*sube/100)} litros", f"{fnum(l*a*sube)} litros"], lambda k: f"{fnum(vol+k)} litros")
    ex = f"El agua desplazada es el volumen de la roca: {l} · {a} · {sube} = {fnum(l*a*sube)} cm³ = <b>{fnum(vol)} litros</b>."
    return Q("cuerpos", "Volumen de un prisma", p, o, ex)

def cue_revolucion(r):
    a, b = r.choice([(2, 5), (3, 4), (4, 6), (1, 3)])
    fig = svg(220, 130, f'<rect x="60" y="20" width="{40*a/2:.0f}" height="90" fill="var(--accent-soft)"/><line x1="60" y1="8" x2="60" y2="122" stroke-dasharray="5 4"/><text x="{60+20*a/2:.0f}" y="125" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">{a} cm</text><text x="{70+40*a/2:.0f}" y="70" font-size="11" fill="currentColor" stroke="none">{b} cm</text><text x="40" y="70" font-size="11" fill="currentColor" stroke="none">eje</text>',
              f"Rectángulo de {a} cm de ancho y {b} cm de alto que gira en torno a su lado vertical izquierdo")
    p = f"El rectángulo de la figura gira en torno al eje marcado (su lado de {b} cm).{fig}¿Cuál es el volumen del cuerpo que se genera?"
    o = opts(f"{a*a*b}π cm³", [f"{b*b*a}π cm³", f"{2*a*b}π cm³", f"{a*b}π cm³"], lambda k: f"{a*a*b+k}π cm³")
    ex = f"Se forma un cilindro de radio {a} cm (el lado que gira) y altura {b} cm: V = π · {a}<sup>2</sup> · {b} = <b>{a*a*b}π cm³</b>."
    return Q("cuerpos", "Cuerpos de revolución", p, o, ex)

CUERPOS = [cil_litros, cil_etiqueta, cub_acuario, cue_revolucion]

# ===================== SEMEJANZA Y ESCALAS =====================
def sem_sombra(r):
    h = r.choice([150, 160, 170, 180]); s = r.choice([90, 120, 150, 200])
    k = r.choice([4, 5, 6, 8])
    S = s * k; H = h * k
    p = f"A la misma hora, una persona de {fnum(h/100)} m de estatura proyecta una sombra de {fnum(s/100)} m, y un árbol proyecta una sombra de {fnum(S/100)} m. ¿Cuál es la altura del árbol?"
    o = opts(f"{fnum(H/100)} m", [f"{fnum(round(S*s/h)/100)} m", f"{fnum((S - s + h)/100)} m", f"{fnum(round(S*100/h)/100)} m" if round(S*100/h) != H else f"{fnum(H/100+1)} m"], lambda kk: f"{fnum(H/100 + kk)} m")
    ex = f"Los triángulos son semejantes: altura / sombra es igual. {fnum(h/100)} / {fnum(s/100)} = x / {fnum(S/100)} → x = <b>{fnum(H/100)} m</b>."
    return Q("semejanza", "Semejanza en contexto", p, o, ex)

def sem_mapa(r):
    esc = r.choice([25000, 50000, 100000, 200000]); cm = r.choice([3, 4, 5, 6, 8, 12])
    km = cm * esc / 100000
    p = f"En un mapa a escala <b>1 : {fnum(esc)}</b>, la distancia entre dos pueblos es de {cm} cm. ¿Cuál es la distancia real?"
    o = opts(f"{fnum(km)} km", [f"{fnum(km*10)} km", f"{fnum(km/10)} km", f"{fnum(cm*esc/1000)} km"], lambda k: f"{fnum(km+k)} km")
    ex = f"Real = {cm} · {fnum(esc)} = {fnum(cm*esc)} cm = {fnum(cm*esc/100)} m = <b>{fnum(km)} km</b>."
    return Q("semejanza", "Escalas", p, o, ex)

def sem_area(r):
    k = r.choice([2, 3, 4]); A = r.choice([5, 6, 8, 12, 15])
    kind = r.choice(["area", "vol"])
    if kind == "area":
        p = f"Dos terrenos tienen forma de polígonos semejantes. Los lados del grande miden {k} veces los del pequeño. Si el pequeño tiene {A} m² de área, ¿cuál es el área del grande?"
        o = opts(f"{A*k*k} m²", [f"{A*k} m²", f"{A*k*k*k} m²", f"{A+k} m²"])
        ex = f"Si los lados están en razón {k}, las áreas están en razón {k}<sup>2</sup> = {k*k}: {A} · {k*k} = <b>{A*k*k} m²</b>."
    else:
        p = f"Dos cajas tienen forma de cubos. La arista de la caja grande mide {k} veces la arista de la pequeña. Si en la caja pequeña caben {A} litros, ¿cuántos litros caben en la grande?"
        o = opts(f"{A*k**3} litros", [f"{A*k*k} litros", f"{A*k} litros", f"{A*k*k*2} litros"], lambda kk: f"{A*k**3 + A*kk} litros")
        ex = f"Si las aristas están en razón {k}, los volúmenes están en razón {k}<sup>3</sup> = {k**3}: {A} · {k**3} = <b>{A*k**3} litros</b>."
    return Q("semejanza", "Razón de áreas y volúmenes", p, o, ex)

def sem_thales(r):
    ad, db, de = r.choice([(3, 6, 4), (2, 4, 5), (4, 2, 6), (3, 3, 5), (2, 6, 3)])
    bc = Fr(de * (ad + db), ad)
    fig = svg(230, 190, '<path d="M 115 15 L 20 175 L 210 175 Z"/>'
              f'<line x1="{115-95*ad/(ad+db):.1f}" y1="{15+160*ad/(ad+db):.1f}" x2="{115+95*ad/(ad+db):.1f}" y2="{15+160*ad/(ad+db):.1f}" stroke="var(--accent)" stroke-width="2.4"/>'
              '<text x="111" y="12" font-size="12" fill="currentColor" stroke="none">A</text><text x="8" y="186" font-size="12" fill="currentColor" stroke="none">B</text><text x="214" y="186" font-size="12" fill="currentColor" stroke="none">C</text>'
              f'<text x="{115-95*ad/(ad+db)-14:.1f}" y="{15+160*ad/(ad+db)+4:.1f}" font-size="12" fill="currentColor" stroke="none">D</text><text x="{115+95*ad/(ad+db)+5:.1f}" y="{15+160*ad/(ad+db)+4:.1f}" font-size="12" fill="currentColor" stroke="none">E</text>',
              f"Triángulo ABC con DE paralelo a BC; AD = {ad}, DB = {db} y DE = {de}")
    p = f"En el triángulo ABC de la figura, el segmento DE es paralelo a BC. Si AD = {ad} cm, DB = {db} cm y DE = {de} cm, ¿cuánto mide BC?{fig}"
    o = opts(f"{frac(bc)} cm", [f"{frac(Fr(de*db, ad))} cm", f"{de+db} cm", f"{frac(Fr(de*ad, ad+db))} cm"], lambda k: f"{frac(bc+k)} cm")
    ex = f"Los triángulos ADE y ABC son semejantes: DE/BC = AD/AB. {de}/BC = {ad}/{ad+db} → BC = {de} · {ad+db} / {ad} = <b>{frac(bc)} cm</b>. Ojo: se compara con AB = {ad+db}, no con DB."
    return Q("semejanza", "Teorema de Thales", p, o, ex)

SEMEJANZA = [sem_sombra, sem_mapa, sem_area, sem_thales]

# ===================== ISOMETRÍAS =====================
def pt(x, y): return f"({fnum(x)}, {fnum(y)})"

def iso_traslacion(r):
    x, y = r.randint(-5, 5), r.randint(-5, 5); u, v = r.randint(-4, 4), r.randint(-4, 4)
    if u == 0 or v == 0: return iso_traslacion(r)
    p = f"Al punto <b>P{pt(x,y)}</b> se le aplica una traslación según el vector <b>v = {pt(u,v)}</b>. ¿Cuáles son las coordenadas del punto trasladado?"
    o = opts(pt(x + u, y + v), [pt(x - u, y - v), pt(x + v, y + u), pt(u - x, v - y)], lambda k: pt(x + u + k, y + v))
    par = lambda n: fnum(n) if n >= 0 else f"({fnum(n)})"
    return Q("isometrias", "Traslación", p, o, f"Se suman las coordenadas: ({fnum(x)} + {par(u)}, {fnum(y)} + {par(v)}) = <b>{pt(x+u,y+v)}</b>.")

def iso_reflexion(r):
    x, y = r.choice([v for v in range(-5, 6) if v]), r.choice([v for v in range(-5, 6) if v])
    if abs(x) == abs(y): return iso_reflexion(r)
    kind = r.choice(["eje x", "eje y", "origen"])
    res = {"eje x": (x, -y), "eje y": (-x, y), "origen": (-x, -y)}[kind]
    others = [v for k, v in {"eje x": (x, -y), "eje y": (-x, y), "origen": (-x, -y)}.items() if k != kind] + [(y, x)]
    p = f"¿Cuáles son las coordenadas del simétrico del punto <b>A{pt(x,y)}</b> con respecto al <b>{kind}</b>?" + plane([(x, y, "A")], label=f"Punto A en el plano")
    o = opts(pt(*res), [pt(*v) for v in others])
    rule = {"eje x": "Respecto del eje x cambia el signo de y", "eje y": "Respecto del eje y cambia el signo de x", "origen": "Respecto del origen cambian ambos signos"}[kind]
    return Q("isometrias", "Reflexión", p, o, f"{rule}: <b>{pt(*res)}</b>.")

def iso_rotacion(r):
    x, y = r.choice([v for v in range(-5, 6) if v]), r.choice([v for v in range(-5, 6) if v])
    if abs(x) == abs(y): return iso_rotacion(r)
    ang = r.choice([90, 180, 270])
    res = {90: (-y, x), 180: (-x, -y), 270: (y, -x)}[ang]
    others = [v for a, v in {90: (-y, x), 180: (-x, -y), 270: (y, -x)}.items() if a != ang] + [(x, -y)]
    p = f"Al rotar el punto <b>B{pt(x,y)}</b> en {ang}° en sentido antihorario con centro en el origen, ¿qué punto se obtiene?"
    o = opts(pt(*res), [pt(*v) for v in others], lambda k: pt(res[0] + k, res[1]))
    rule = {90: "Rotar 90° antihorario: (x, y) → (−y, x)", 180: "Rotar 180°: (x, y) → (−x, −y)", 270: "Rotar 270° antihorario: (x, y) → (y, −x)"}[ang]
    return Q("isometrias", "Rotación", p, o, f"{rule}. Resultado: <b>{pt(*res)}</b>.")

def iso_vector(r):
    a = (r.randint(-5, 3), r.randint(-5, 3)); b = (r.randint(-3, 5), r.randint(-3, 5))
    if a == b: return iso_vector(r)
    v = (b[0] - a[0], b[1] - a[1])
    p = "¿Cuál es el vector de traslación que lleva el punto A al punto B?" + plane([(a[0], a[1], "A"), (b[0], b[1], "B")], label="Puntos A y B en el plano")
    o = opts(pt(*v), [pt(-v[0], -v[1]), pt(a[0] + b[0], a[1] + b[1]), pt(v[1], v[0])], lambda k: pt(v[0] + k, v[1]))
    return Q("isometrias", "Vector de traslación", p, o, f"A = {pt(*a)} y B = {pt(*b)}. Vector = B − A = <b>{pt(*v)}</b>.")

ISOMETRIAS = [iso_traslacion, iso_reflexion, iso_rotacion, iso_vector]

# ===================== TABLAS, GRÁFICOS Y PROMEDIO =====================
def dat_media_tabla(r):
    vals = [0, 1, 2, 3, 4]
    while True:
        fr = [r.randint(1, 9) for _ in vals]
        n = sum(fr); s = sum(v * f for v, f in zip(vals, fr))
        if (Fr(s, n) * 10).denominator == 1 and n >= 15: break
    mean = Fr(s, n)
    p = f"La tabla muestra la cantidad de mascotas que tienen los estudiantes de un curso.{table_h([['N° de mascotas']+[str(v) for v in vals], ['Estudiantes']+[str(f) for f in fr]])}¿Cuál es el promedio de mascotas por estudiante?"
    o = opts(fnum(float(mean)), [fnum(float(Fr(sum(fr), 5))), fnum(2), fnum(float(Fr(s, 5)))], lambda k: fnum(float(mean) + 0.3 * k))
    ex = f"Suma de valores por frecuencia: {' + '.join(f'{v}·{f}' for v, f in zip(vals, fr))} = {s}. Total de estudiantes: {n}. Promedio = {s}/{n} = <b>{fnum(float(mean))}</b>."
    return Q("graficos", "Promedio desde una tabla", p, o, ex)

def dat_mediana_tabla(r):
    notas = [4, 5, 6, 7]
    while True:
        fr = [r.randint(2, 9) for _ in notas]; n = sum(fr)
        if n % 2 == 1: break
    data = sorted(sum(([v] * f for v, f in zip(notas, fr)), []))
    med = data[n // 2]
    moda = notas[fr.index(max(fr))]
    p = f"En un ensayo se registraron las siguientes notas (aproximadas al entero).{table_h([['Nota']+[str(v) for v in notas], ['Frecuencia']+[str(f) for f in fr]])}¿Cuál es la mediana de las notas?"
    o = opts(fnum(med), [fnum(v) for v in notas if v != med] + [fnum(5.5)])
    ex = f"Hay {n} datos: la mediana es el dato en la posición {(n+1)//2}. Acumulando frecuencias ({', '.join(str(sum(fr[:i+1])) for i in range(4))}) ese dato es <b>{med}</b>."
    return Q("graficos", "Mediana desde una tabla", p, o, ex)

def dat_barras(r):
    meses = ["Mar", "Abr", "May", "Jun", "Jul"]
    vals = [r.choice(range(20, 90, 5)) for _ in meses]
    while len(set(vals)) < 5: vals = [r.choice(range(20, 90, 5)) for _ in meses]
    fig = bar_chart(meses, vals, 100, 20, "Libros", "Gráfico de barras: libros prestados por mes: " + ", ".join(f"{m} {v}" for m, v in zip(meses, vals)))
    kind = r.choice(["dif", "total", "pct"])
    if kind == "dif":
        i, j = vals.index(max(vals)), vals.index(min(vals))
        ans = vals[i] - vals[j]
        p = f"El gráfico muestra los libros prestados por la biblioteca de un liceo.{fig}¿Cuántos libros más se prestaron en el mes con más préstamos que en el mes con menos?"
        o = opts(fnum(ans), [fnum(vals[i]), fnum(vals[i] + vals[j]), fnum(abs(vals[0] - vals[-1])) if abs(vals[0]-vals[-1]) != ans else fnum(ans + 5)], lambda k: fnum(ans + 5 * k))
        ex = f"Máximo: {meses[i]} con {vals[i]}. Mínimo: {meses[j]} con {vals[j]}. Diferencia: <b>{ans}</b>."
    elif kind == "total":
        ans = sum(vals)
        p = f"El gráfico muestra los libros prestados por la biblioteca de un liceo.{fig}¿Cuántos libros se prestaron en total entre marzo y julio?"
        o = opts(fnum(ans), [fnum(ans - vals[0]), fnum(ans + 20), fnum(max(vals) * 5)], lambda k: fnum(ans + 10 * k))
        ex = f"{' + '.join(map(str, vals))} = <b>{ans}</b>."
    else:
        tot = sum(vals); i = r.randrange(5)
        pc = round(vals[i] / tot * 100, 1)
        p = f"El gráfico muestra los libros prestados por la biblioteca de un liceo.{fig}¿Qué porcentaje del total de marzo a julio se prestó en {meses[i].lower()}? (aproximado a la décima)"
        o = opts(f"{fnum(pc)}%", [f"{vals[i]}%", f"{fnum(round(vals[i]/max(vals)*100,1))}%", f"20%"], lambda k: f"{fnum(pc+2*k)}%")
        ex = f"Total: {tot}. {vals[i]}/{tot} = {fnum(vals[i]/tot,4)} → <b>{fnum(pc)}%</b>."
    return Q("graficos", "Leer gráficos de barras", p, o, ex)

def dat_promedio_necesario(r):
    n1, n2, n3 = [r.choice([4.0, 4.5, 5.0, 5.2, 5.5, 5.8, 6.0, 6.2, 6.5]) for _ in range(3)]
    meta = r.choice([5.5, 6.0, 5.0])
    need = round(meta * 4 - (n1 + n2 + n3), 1)
    if not (1.0 <= need <= 7.0): return dat_promedio_necesario(r)
    nt = lambda v: f"{v:.1f}".replace(".", ",")
    p = f"Valentina tiene las notas {nt(n1)}; {nt(n2)} y {nt(n3)} en Matemática. Le falta una nota y todas valen lo mismo. ¿Qué nota mínima necesita para que su promedio sea {fnum(meta)}?"
    o = opts(fnum(need), [fnum(meta), fnum(round((n1 + n2 + n3) / 3, 1)), fnum(round(need + 0.5, 1)) if need + 0.5 <= 7 else fnum(round(need - 0.5, 1))], lambda k: fnum(round(need + 0.3 * k, 1)))
    ex = f"Para promedio {fnum(meta)} con 4 notas, la suma debe ser {fnum(meta*4)}. Ya tiene {fnum(n1+n2+n3)}. Le falta {fnum(meta*4)} − {fnum(n1+n2+n3)} = <b>{fnum(need)}</b>."
    return Q("graficos", "Promedio necesario", p, o, ex)

def dat_enganoso(r):
    a = r.choice([102, 104, 105]); b = r.choice([108, 109, 110]); y0 = 100
    fig = bar_chart(["Empresa A", "Empresa B"], [a, b], 112, 2, "Ventas (millones $)", f"Gráfico de barras con eje vertical que empieza en 100: A = {a}, B = {b}", y0=y0, w=260)
    pct = round((b - a) / a * 100, 1)
    p = f"El siguiente gráfico compara las ventas anuales de dos empresas.{fig}A simple vista la barra B parece varias veces la barra A. ¿Cuál afirmación es correcta?"
    o = [f"B vendió aproximadamente un {fnum(pct)}% más que A", f"B vendió {fnum(round((b-y0)/(a-y0),1))} veces lo que vendió A", "B vendió el doble que A", f"A vendió {b-a} veces menos que B"]
    ex = f"El eje vertical empieza en {y0}, no en 0, lo que exagera la diferencia. En realidad ({b} − {a}) / {a} = {fnum(pct)}%: <b>B vendió aproximadamente un {fnum(pct)}% más</b>."
    return Q("graficos", "Gráfico engañoso", p, o, ex)

def dat_linea(r):
    meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"]
    while True:
        vals = [r.choice(range(10, 60, 5)) for _ in meses]
        diffs = [vals[i + 1] - vals[i] for i in range(5)]
        if diffs.count(max(diffs)) == 1 and max(diffs) > 0: break
    i = diffs.index(max(diffs))
    fig = line_chart(meses, vals, 60, 10, "Gráfico de línea de ventas por mes, en miles de unidades: " + ", ".join(f"{m} {v}" for m, v in zip(meses, vals)))
    p = f"El gráfico muestra las ventas (en miles de unidades) de una empresa de helados en el primer semestre.{fig}¿Entre qué meses consecutivos se produjo el <b>mayor aumento</b> de ventas?"
    pairs = [f"{meses[k]} y {meses[k+1]}" for k in range(5)]
    o = opts(pairs[i], [pp for pp in pairs if pp != pairs[i]][:3])
    ex = f"Diferencias entre meses: " + ", ".join(f"{pairs[k]}: {fnum(diffs[k])}" for k in range(5)) + f". El mayor aumento es entre <b>{pairs[i]}</b> (+{max(diffs)})."
    return Q("graficos", "Leer gráficos de línea", p, o, ex)

def dat_afirm(r):
    while True:
        data = sorted(r.choice(range(1, 13)) for _ in range(7))
        mean = Fr(sum(data), 7); med = data[3]
        cnt = {v: data.count(v) for v in data}; mx = max(cnt.values())
        modes = [v for v in cnt if cnt[v] == mx]
        if mx >= 2 and len(modes) == 1 and mean.denominator == 1 and int(mean) != med: break
    mo = modes[0]; mean = int(mean); rango = data[-1] - data[0]
    st = [(f"El promedio es {fnum(mean)}.", True), (f"La mediana es {fnum(med)}.", True), (f"La moda es {fnum(mo)}.", True),
          (f"El rango es {fnum(rango + 2)}.", False), (f"La mediana es mayor que el promedio.", med > mean), (f"El promedio es {fnum(mean + 1)}.", False)]
    pick = r.sample(st, 3)
    if not any(v for _, v in pick): pick[0] = st[0]
    html, o = combo_q(r, pick)
    datos = ", ".join(map(str, r.sample(data, 7)))
    p = f"Los minutos de atraso de un bus durante una semana fueron: <b>{datos}</b>. ¿Cuál(es) de las siguientes afirmaciones es (son) verdadera(s)?{html}"
    ex = f"Ordenados: {', '.join(map(str, data))}. Promedio = {sum(data)}/7 = {mean}; mediana = {med} (el 4.º dato); moda = {mo}; rango = {data[-1]} − {data[0]} = {rango}. Respuesta: <b>{o[0]}</b>."
    return Q("graficos", "¿Cuál es verdadera?", p, o, ex)

def dat_media_nueva(r):
    n = r.choice([4, 5, 9]); m = r.choice([6, 7, 8, 12, 15]); x = r.choice([1, 2, 3, 20, 25, 30])
    new = Fr(n * m + x, n + 1)
    if new.denominator > 10: return dat_media_nueva(r)
    p = f"El promedio de edad de {n} primos es {m} años. Se suma un primo de {x} años. ¿Cuál es el nuevo promedio de edad?"
    o = opts(fnum(float(new), 2), [fnum(float(Fr(m + x, 2)), 2), fnum(m), fnum(float(Fr(n * m + x, n)), 2)], lambda k: fnum(float(new) + 0.5 * k, 2))
    ex = f"Suma de edades: {n} · {m} = {n*m}. Nueva suma: {n*m} + {x} = {n*m+x}, dividida en {n+1} personas: <b>{fnum(float(new),2)}</b>."
    return Q("graficos", "Promedio que cambia", p, o, ex)

GRAFICOS = [dat_media_tabla, dat_mediana_tabla, dat_barras, dat_promedio_necesario, dat_enganoso, dat_linea, dat_afirm, dat_media_nueva]

# ===================== POSICIÓN: CUARTILES, PERCENTILES Y CAJÓN =====================
def pos_cuartiles(r):
    while True:
        data = sorted(r.sample(range(10, 60), 11))
        q1, q3 = data[2], data[8]
        if q3 - q1 > 5: break
    which = r.choice(["Q1", "Q3", "RIC"])
    shown = ", ".join(map(str, r.sample(data, 11)))
    p = f"Los puntajes de 11 estudiantes en un control fueron: <b>{shown}</b>. ¿Cuál es el valor del {'primer cuartil' if which=='Q1' else ('tercer cuartil' if which=='Q3' else 'rango intercuartílico (Q3 − Q1)')}?"
    ans = {"Q1": q1, "Q3": q3, "RIC": q3 - q1}[which]
    o = opts(fnum(ans), [fnum(data[5]), fnum(data[1]) if which != "RIC" else fnum(data[-1]-data[0]), fnum(data[9]) if which != "RIC" else fnum(q3)], lambda k: fnum(ans + k))
    ex = f"Ordenados: {', '.join(map(str, data))}. Mediana = 6.º dato = {data[5]}. Q1 es la mediana de los 5 datos menores (3.º dato) = {q1}; Q3 es la mediana de los 5 mayores (9.º dato) = {q3}." + (f" RIC = {q3} − {q1} = <b>{q3-q1}</b>." if which == "RIC" else f" Respuesta: <b>{ans}</b>.")
    return Q("posicion", "Cuartiles", p, o, ex)

def pos_cajon(r):
    mn = r.choice([0, 5, 10]); q1 = mn + r.choice([10, 15]); me = q1 + r.choice([5, 10]); q3 = me + r.choice([10, 15, 20]); mx = q3 + r.choice([5, 10, 15])
    fig = box_plot(mn, q1, me, q3, mx, 0, 80, 10, f"Diagrama de cajón: mínimo {mn}, primer cuartil {q1}, mediana {me}, tercer cuartil {q3}, máximo {mx}")
    st = [(f"El 50% de los datos está entre {q1} y {q3}.", True), (f"La mediana es {me}.", True), (f"El rango es {mx - mn}.", True),
          (f"El 25% de los datos es mayor que {me}.", False), (f"El rango intercuartílico es {mx - q1}.", False), (f"El 75% de los datos es menor que {q3}.", True)]
    pick = r.sample(st, 3)
    if not any(v for _, v in pick): pick[0] = st[0]
    html, o = combo_q(r, pick)
    p = f"El diagrama de cajón resume los minutos que demoran los estudiantes de un liceo en llegar desde su casa.{fig}¿Cuál(es) de las siguientes afirmaciones es (son) verdadera(s)?{html}"
    ex = f"Del cajón: mínimo {mn}, Q1 = {q1}, mediana {me}, Q3 = {q3}, máximo {mx}. Entre Q1 y Q3 está el 50%; bajo Q3 el 75%; rango = {mx} − {mn} = {mx-mn}; RIC = {q3} − {q1} = {q3-q1}. Respuesta: <b>{o[0]}</b>."
    return Q("posicion", "Diagrama de cajón", p, o, ex)

def pos_percentil(r):
    pc = r.choice([20, 25, 60, 75, 80, 90]); val = r.choice([550, 620, 680, 710])
    p = f"En un ensayo, el percentil {pc} de los puntajes fue {val}. ¿Qué significa esto?"
    o = [f"Aproximadamente el {pc}% de los estudiantes obtuvo {val} puntos o menos", f"El {pc}% de los estudiantes obtuvo más de {val} puntos", f"{pc} estudiantes obtuvieron {val} puntos", f"El puntaje promedio fue {val}"]
    ex = f"El percentil {pc} es el valor que deja bajo él (o igual) a aproximadamente el {pc}% de los datos. Por eso, cerca del {100-pc}% obtuvo más de {val}."
    return Q("posicion", "Percentiles", p, o, ex)

POSICION = [pos_cuartiles, pos_cajon, pos_percentil]

# ===================== PROBABILIDAD =====================
def prob_urna(r):
    a, b, c = r.randint(2, 8), r.randint(2, 8), r.randint(2, 6); n = a + b + c
    col = r.choice(["roja", "azul"]); fav = a if col == "roja" else b
    if r.random() < 0.5:
        p = f"Una caja tiene {a} bolitas rojas, {b} azules y {c} verdes, todas del mismo tamaño. Si se saca una al azar, ¿cuál es la probabilidad de que sea {col}?"
        ans = Fr(fav, n)
        o = opts(frac(ans), [frac(Fr(fav, n - fav)), frac(Fr(1, 3)), frac(Fr(n - fav, n))], lambda k: frac(Fr(fav + k, n + k)))
        ex = f"Casos favorables: {fav}. Casos posibles: {a} + {b} + {c} = {n}. P = <b>{frac(ans)}</b>."
    else:
        p = f"Una caja tiene {a} bolitas rojas, {b} azules y {c} verdes. Si se saca una al azar, ¿cuál es la probabilidad de que <b>no</b> sea verde?"
        ans = Fr(a + b, n)
        o = opts(frac(ans), [frac(Fr(c, n)), frac(Fr(a + b, c)) if Fr(a+b,c) != ans else frac(Fr(1,2)), frac(Fr(2, 3)) if Fr(2,3) != ans else frac(Fr(1,3))], lambda k: frac(Fr(a + b + k, n + k)))
        ex = f"No verde = rojas o azules: {a} + {b} = {a+b} de {n}. P = <b>{frac(ans)}</b> (o 1 − {frac(Fr(c,n))})."
    return Q("probabilidad", "Regla de Laplace", p, o, ex)

def prob_dados(r):
    s = r.choice([5, 6, 7, 8, 9, 10])
    fav = sum(1 for i in range(1, 7) for j in range(1, 7) if i + j == s)
    ans = Fr(fav, 36)
    p = f"Se lanzan dos dados comunes. ¿Cuál es la probabilidad de que la suma de los puntos sea {s}?"
    o = opts(frac(ans), [frac(Fr(1, 11)), frac(Fr(fav, 12)), frac(Fr(1, 6)) if Fr(1,6) != ans else frac(Fr(1, 12))], lambda k: frac(Fr(fav + k, 36)))
    pares = ", ".join(f"({i},{s-i})" for i in range(1, 7) if 1 <= s - i <= 6)
    ex = f"Hay 36 resultados posibles. Suman {s}: {pares} → {fav} casos. P = {fav}/36 = <b>{frac(ans)}</b>."
    return Q("probabilidad", "Dos dados", p, o, ex)

def prob_almenos(r):
    n = r.choice([2, 3])
    ans = 1 - Fr(1, 2 ** n)
    p = f"Se lanza una moneda {n} veces. ¿Cuál es la probabilidad de obtener <b>al menos una</b> cara?"
    o = opts(frac(ans), [frac(Fr(1, 2)), frac(Fr(1, 2 ** n)), frac(Fr(n, 2 ** n))], lambda k: frac(ans - Fr(k, 2 ** (n + 1))))
    ex = f"Complemento: «al menos una cara» es lo contrario de «ninguna cara». P(ninguna cara) = (1/2)<sup>{n}</sup> = {frac(Fr(1,2**n))}. P = 1 − {frac(Fr(1,2**n))} = <b>{frac(ans)}</b>."
    return Q("probabilidad", "Complemento", p, o, ex)

def prob_tabla(r):
    a, b, c, d = [r.randint(8, 40) for _ in range(4)]
    tot = a + b + c + d
    tb = table(["", "Bus", "Metro", "Total"], [["Mujeres", a, b, a + b], ["Hombres", c, d, c + d], ["Total", a + c, b + d, tot]])
    kind = r.choice(["y", "o", "marg"])
    if kind == "y":
        ans = Fr(b, tot); q = "sea mujer <b>y</b> viaje en metro"
        o = opts(frac(ans), [frac(Fr(b, a + b)), frac(Fr(b, b + d)), frac(Fr(a + b + b + d - b, tot)) if Fr(a+2*b+d-b,tot)!=ans else frac(Fr(b+1,tot))], lambda k: frac(Fr(b + k, tot)))
        ex = f"Mujeres que viajan en metro: {b} de un total de {tot}. P = <b>{frac(ans)}</b>."
    elif kind == "o":
        ans = Fr(a + b + d, tot); q = "sea mujer <b>o</b> viaje en metro"
        o = opts(frac(ans), [frac(Fr(a + b + b + d, tot)) if a + 2 * b + d <= tot else frac(Fr(b, tot)), frac(Fr(b, tot)), frac(Fr(a + b, tot))], lambda k: frac(Fr(a + b + d - k, tot)))
        ex = f"Regla aditiva: P(mujer) + P(metro) − P(mujer y metro) = ({a+b} + {b+d} − {b}) / {tot} = <b>{frac(ans)}</b>. Si sumas sin restar, cuentas dos veces a las {b} mujeres que van en metro."
    else:
        ans = Fr(a + c, tot); q = "viaje en bus"
        o = opts(frac(ans), [frac(Fr(a, tot)), frac(Fr(a + c, b + d)), frac(Fr(1, 2)) if Fr(1,2)!=ans else frac(Fr(a,a+c))], lambda k: frac(Fr(a + c + k, tot)))
        ex = f"Viajan en bus {a} + {c} = {a+c} de {tot}. P = <b>{frac(ans)}</b>."
    p = f"La tabla muestra cómo llegan al liceo los estudiantes de cuarto medio.{tb}Si se elige un estudiante al azar, ¿cuál es la probabilidad de que {q}?"
    return Q("probabilidad", "Tabla de doble entrada", p, o, ex)

def prob_independientes(r):
    s1 = r.choice([4, 5, 6, 8]); f1 = r.randint(1, s1 - 1); s2 = r.choice([2, 3, 4, 6]); f2 = r.randint(1, s2 - 1)
    ans = Fr(f1, s1) * Fr(f2, s2)
    p = (f"Una ruleta tiene {s1} sectores iguales, de los cuales {f1} {'son' if f1>1 else 'es'} premio{'s' if f1>1 else ''}. Otra ruleta tiene {s2} sectores iguales y {f2} {'son' if f2>1 else 'es'} premio{'s' if f2>1 else ''}. "
         f"Si se gira cada ruleta una vez, ¿cuál es la probabilidad de ganar premio en <b>ambas</b>?")
    o = opts(frac(ans), [frac(Fr(f1, s1) + Fr(f2, s2)) if Fr(f1,s1)+Fr(f2,s2) <= 1 else frac(Fr(f1 + f2, s1 + s2)), frac(Fr(f1 + f2, s1 + s2)), frac(Fr(f1 * f2, s1 + s2))], lambda k: frac(ans + Fr(k, s1 * s2)))
    ex = f"Son independientes: se multiplican. {frac(Fr(f1,s1))} · {frac(Fr(f2,s2))} = <b>{frac(ans)}</b>."
    return Q("probabilidad", "Eventos independientes", p, o, ex)

def prob_frecuencial(r):
    n = r.choice([200, 250, 400, 500]); pct = r.choice([12, 15, 18, 22, 24, 30]); k = n * pct // 100
    m = r.choice([1000, 2000, 5000])
    p = f"En una fábrica se revisaron {n} ampolletas y {k} salieron defectuosas. Según esta información, ¿cuántas ampolletas defectuosas se esperan en un lote de {fnum(m)}?"
    ans = m * pct // 100
    o = opts(fnum(ans), [fnum(k * (m // n) + n), fnum(k), fnum(m - ans)], lambda kk: fnum(ans + 10 * kk))
    ex = f"Frecuencia relativa: {k}/{n} = {fnum(pct/100)}. En {fnum(m)} ampolletas se esperan {fnum(m)} · {fnum(pct/100)} = <b>{fnum(ans)}</b>."
    return Q("probabilidad", "Probabilidad frecuencial", p, o, ex)

PROBABILIDAD = [prob_urna, prob_dados, prob_almenos, prob_tabla, prob_independientes, prob_frecuencial]
