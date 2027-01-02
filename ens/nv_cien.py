"""Ciencias (dic 2026): problemas con datos y gráficos, experimentos y situaciones por concepto (Física, Química y Biología)."""
import math, re
from nv_base import *
from nv_base import PROPIOS
PROPIOS |= {"Golgi", "Dalton", "Thomson", "Rutherford", "Bohr", "Lavoisier", "Proust", "Ptolomeo", "Copérnico", "Kepler", "Calvin"}

# ================================================================== FÍSICA: datos y gráficos
@T("fis", "ondas")
def fis_lee_onda(r):
    A = r.choice([2, 3, 4, 5, 6]); lam = r.choice([2, 3, 4, 5, 6]); n = r.choice([2, 3]); q = r.choice(["amplitud", "longitud", "frecuencia"]); W, L, m = 240, 54, 62
    P = " ".join(f"{L+W*i/80:.1f},{m-40*math.sin(2*math.pi*n*i/80):.1f}" for i in range(81))
    fig = svg(320, 134, f'<line x1="{L}" y1="{m}" x2="{L+W+8}" y2="{m}"/><line x1="{L}" y1="10" x2="{L}" y2="114"/><line x1="{L}" y1="22" x2="{L+W}" y2="22" stroke="var(--rule)" stroke-dasharray="4 4"/><line x1="{L}" y1="102" x2="{L+W}" y2="102" stroke="var(--rule)" stroke-dasharray="4 4"/><polyline points="{P}" stroke="var(--accent)" stroke-width="2.4"/>'
              + txt(L - 6, 26, f"{A} V/m", 11, "end") + txt(L - 6, 106, f"−{A} V/m", 11, "end") + f'<line x1="{L}" y1="120" x2="{L+W}" y2="120" stroke-width="1"/>' + txt(L + W / 2, 132, f"{lam*n} m", 11), f"Onda con {n} ciclos completos en {lam*n} metros, entre {A} y −{A} volts por metro")
    base = f"La figura muestra, en un instante, el campo eléctrico de una onda de radio a lo largo de {lam*n} m de su recorrido por el aire.{fig}"
    if q == "amplitud":
        return nq("Leer una onda", base + "¿Cuál es la amplitud de la onda?", A, [2 * A, A / Fr(2), lam], f"La amplitud es la distancia desde el valor de equilibrio (la línea del medio) hasta una cresta: <b>{A} V/m</b>. De la cresta al valle hay {2*A} V/m, que es el doble.", fmt=con("V/m"))
    if q == "longitud":
        return nq("Leer una onda", base + "¿Cuál es su longitud de onda?", lam, [lam * n, Fr(lam, 2), 2 * A], f"En {lam*n} m hay {n} ciclos completos. Un ciclo mide {lam*n} : {n} = <b>{lam} m</b>.", fmt=con("m"))
    exige((Fr(300, lam * n) * 2).denominator == 1)
    return nq("Frecuencia desde un gráfico", base + "Si viaja a 300 millones de metros por segundo, ¿cuál es su frecuencia? (1 MHz es un millón de ciclos por segundo)", Fr(300, lam), [Fr(300, lam * n), 300 * lam, Fr(600, lam), Fr(300, n)], f"En {lam*n} m hay {n} ciclos: λ = {lam} m. Entonces f = v : λ = 300 : {lam} = {fnum(Fr(300, lam))} millones de ciclos por segundo, es decir, <b>{fnum(Fr(300, lam))} MHz</b>. No se divide por los {lam*n} m, porque ahí caben {n} ondas completas.", fmt=con("MHz"))

@T("fis", "ondas")
def fis_cambio_medio(r):
    (de, a, v2), (color, l1) = r.choice([("del agua", "al agua", 225), ("del vidrio", "al vidrio", 200), ("de un plástico transparente", "a un plástico transparente", 200), ("de un aceite", "a un aceite", 205), ("de una solución con azúcar", "a una solución con azúcar", 210)]), r.choice([("azul", 450), ("azul", 480), ("verde", 520), ("verde", 540), ("naranja", 600), ("roja", 640), ("roja", 660), ("roja", 700)])
    entra = r.random() < .6; va, vb = (300, v2) if entra else (v2, 300); l2 = Fr(l1 * v2, 300); exige(l2.denominator == 1); la, lb = (l1, l2) if entra else (l2, l1); de, a = ("del aire", a) if entra else (de, "al aire")
    return nq("Cambio de medio", f"La luz {color} de un láser pasa {de} {a}. En el primer medio viaja a {va}.000 km/s con una longitud de onda de {fnum(la)} nm, y en el segundo, a {vb}.000 km/s. ¿Cuál es su longitud de onda en el segundo medio?", lb, [la, Fr(la * va, vb), Fr(la, 2), la + vb - va],
              f"Al cambiar de medio la frecuencia no cambia, así que la longitud de onda varía en la misma proporción que la rapidez: {fnum(la)} · {vb} : {va} = <b>{fnum(lb)} nm</b>. La luz {'va más lento y su longitud de onda se acorta' if entra else 'va más rápido y su longitud de onda se alarga'}.", fmt=con("nm"))

@T("fis", "movimiento")
def fis_distancia_desp(r):
    a, b, c = r.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (30, 40, 50), (60, 80, 100)]); u = "km" if c < 20 else "m"; q = r.choice(["d", "s"]); quien = r.choice(["Una ciclista", "Un dron", "Una excursionista", "Un robot de reparto"])
    return nq("Distancia y desplazamiento", f"{quien} avanza {a} {u} hacia el norte y luego {b} {u} hacia el este. ¿Cuál es {'la distancia total que recorre' if q=='d' else 'la magnitud de su desplazamiento'}?", a + b if q == "d" else c, [c if q == "d" else a + b, b - a, a * b, b], f"La distancia es el largo del camino: {a} + {b} = {a+b} {u}. El desplazamiento va en línea recta desde el inicio hasta el final: {root(f'{a}² + {b}²')} = {c} {u}. Se pide {'la distancia' if q=='d' else 'el desplazamiento'}: <b>{a+b if q=='d' else c} {u}</b>.", fmt=con(u))

@T("fis", "movimiento")
def fis_relativa(r):
    v, w = r.sample([60, 70, 80, 90, 100, 110], 2); s = r.choice(["mismo", "contrario"]); exige(s == "contrario" or v > w)
    return nq("Velocidad relativa", f"Por una carretera recta, un auto viaja a {v} km/h y un camión, a {w} km/h, ambos respecto del suelo. Si van en sentido {'contrario' if s=='contrario' else 'igual, con el auto detrás'}, ¿con qué rapidez ve moverse el conductor del camión al auto?".replace("en sentido igual, con", "en el mismo sentido, con"), v + w if s == "contrario" else v - w, [abs(v - w) if s == "contrario" else v + w, v, Fr(v + w, 2), w],
              f"La velocidad depende de quién la mide. {'Al ir en sentidos contrarios, las rapideces se suman' if s=='contrario' else 'Al ir en el mismo sentido, las rapideces se restan'}: {v} {'+' if s=='contrario' else '−'} {w} = <b>{v+w if s=='contrario' else v-w} km/h</b>. Para alguien en el suelo, el auto sigue yendo a {v} km/h.", fmt=con("km/h"))

@T("fis", "mru")
def fis_grafico_xt(r):
    t = [0, 20, 40, 60, 80]; a, b, c = r.sample([10, 20, 30, 40, 50], 3); d = [0, a, b, -c]; r.shuffle(d); x = [r.choice([0, 10, 20, 30])]
    for k in d: x.append(x[-1] + k)
    exige(min(x) >= 0 and max(x) <= 80 and x[0] * x[-1] == 0); mx = max(x); paso = 10 if mx <= 50 else 20; q = r.choice(["reposo", "rapido", "vuelta"]); nom = ["0 y 20 s", "20 y 40 s", "40 y 60 s", "60 y 80 s"]; f = lambda i: f"Entre {nom[i]}"
    fig = recta_xy(list(zip(t, x)), 80, math.ceil(mx / paso) * paso, 20, paso, "tiempo (s)", "posición (m)", f"Gráfico de posición y tiempo: {', '.join(map(str, x[:4]))} y {x[4]} metros a los 0, 20, 40, 60 y 80 segundos")
    i = {"reposo": d.index(0), "rapido": max(range(4), key=lambda k: abs(d[k])), "vuelta": d.index(-c)}[q]
    pre, ex = {"reposo": ("¿En qué intervalo la persona está detenida?", "Está detenida cuando la posición no cambia, es decir, cuando la línea es horizontal"), "rapido": ("¿En qué intervalo se mueve con mayor rapidez?", f"La rapidez es la inclinación de la línea. En los tramos es {'; '.join(fnum(Fr(abs(k), 20)) for k in d)} m/s, y se compara sin importar si la persona se aleja o vuelve"), "vuelta": ("¿En qué intervalo se acerca a su casa?", "Se acerca cuando la posición disminuye, es decir, cuando la línea baja")}[q]
    return tq("Gráfico posición-tiempo", f"El gráfico muestra la posición de una persona que camina y trota en línea recta, medida desde su casa.{fig}{pre}", f(i), [f(j) for j in range(4) if j != i], f"{ex}: <b>{f(i)[0].lower()+f(i)[1:]}</b>. El gráfico no es el dibujo del camino: muestra a qué distancia de la casa está en cada instante.")

@T("fis", "mru")
def fis_area_vt(r):
    v = r.choice([4, 6, 8, 10, 12, 15]); t1, t2 = r.choice([2, 4, 5]), r.choice([3, 4, 5, 6]); d = Fr(v * t1, 2) + v * t2; T0 = t1 + t2; exige(T0 <= 11 and (v <= 8 or t1 >= 4)); quien = "una corredora" if v <= 8 else "una ciclista" if v <= 12 else "un auto"
    paso = 2 if v <= 12 else 5; fig = recta_xy([(0, 0), (t1, v), (T0, v)], T0, v + paso, 1, paso, "tiempo (s)", "rapidez (m/s)", f"Gráfico de rapidez y tiempo: sube de 0 a {v} m/s en {t1} segundos y sigue constante hasta los {T0} segundos")
    return nq("Gráfico rapidez-tiempo", f"El gráfico muestra la rapidez de {quien} que se mueve en línea recta.{fig}¿Qué distancia recorre en los {T0} s?", d, [v * T0, Fr(v * T0, 2), v * t2, Fr(v * t1, 2)], f"La distancia es el área bajo la línea. Triángulo: {t1} · {v} : 2 = {fnum(Fr(v*t1,2))} m. Rectángulo: {t2} · {v} = {v*t2} m. Total: <b>{fnum(d)} m</b>. Multiplicar {v} · {T0} supone que siempre fue a {v} m/s.", fmt=con("m"))

@T("fis", "mru")
def fis_encuentro(r):
    v, w = r.sample([4, 5, 6, 8, 10, 12, 15, 20], 2); t = r.choice([5, 10, 15, 20, 30]); D = (v + w) * t; q = r.choice(["t", "x"])
    return nq("Encuentro de móviles", f"Dos ciclistas están separados por {fnum(D)} m en un camino recto y parten al mismo tiempo, uno hacia el otro, con rapidez constante de {v} m/s y {w} m/s. {'¿Después de cuántos segundos se encuentran?' if q=='t' else f'¿Qué distancia ha recorrido el de {v} m/s cuando se encuentran?'}", t if q == "t" else v * t, [Fr(D, v), Fr(D, abs(v - w)), Fr(D, w)] if q == "t" else [w * t, Fr(D, 2), D - v if D - v != w * t else D + v],
              f"Se acercan {v} + {w} = {v+w} metros en cada segundo. Se encuentran a los {fnum(D)} : {v+w} = {t} s. " + (f"La respuesta es <b>{t} s</b>." if q == "t" else f"En ese tiempo, el de {v} m/s recorre {v} · {t} = <b>{fnum(v*t)} m</b>."), fmt=con("s" if q == "t" else "m"))

@T("fis", "newton")
def fis_neta(r):
    m = r.choice([2, 4, 5, 10, 20, 25, 50]); a = r.choice([1, 2, 3, 4]); fr = r.choice([5, 10, 15, 20, 30, 40]); F = m * a + fr; exige(Fr(F, m).denominator in (1, 2, 5, 10))
    return nq("Fuerza neta con roce", f"Una persona empuja una caja de {m} kg con una fuerza horizontal de {F} N. El roce con el piso es de {fr} N. ¿Cuál es la aceleración de la caja?", a, [Fr(F, m), Fr(F + fr, m), Fr(fr, m), (F - fr) * m], f"El roce se opone al movimiento. Fuerza neta: {F} − {fr} = {F-fr} N. Aceleración: {F-fr} : {m} = <b>{a} m/s²</b>. Usar los {F} N completos es olvidar el roce.", fmt=lambda x: f"{fnum(x,1)} m/s²")

@T("fis", "fuerzas")
def fis_hooke_tabla(r):
    k = r.choice([2, 4, 5, 8, 10, 20]); xs = r.choice([[1, 2, 3], [2, 4, 6], [2, 3, 5]]); x = r.choice([7, 8, 9, 10, 12])
    return nq("Ley de Hooke con datos", f"En un laboratorio se cuelgan pesos de un resorte y se mide cuánto se estira:{table(['Estiramiento (cm)','Fuerza (N)'],[[a,a*k] for a in xs])}Si el resorte no se deforma de manera permanente, ¿qué fuerza lo estira {x} cm?", k * x, [xs[-1] * k + x, xs[-1] * k + k, Fr(x, k), k * (x + 2)], f"La fuerza y el estiramiento son proporcionales: {xs[0]*k} : {xs[0]} = {k} N por cada cm. Para {x} cm: {k} · {x} = <b>{k*x} N</b>.", fmt=con("N"))

@T("fis", "circuitos")
def fis_paralelo(r):
    R1, R2, e = r.choice([(6, 3, 2), (4, 4, 2), (12, 6, 4), (10, 10, 5), (20, 5, 4), (12, 4, 3), (30, 15, 10), (20, 20, 10), (30, 6, 5), (8, 8, 4)]); V = r.choice([12, 20, 24, 60, 120]); exige(V % R1 == 0 and V % R2 == 0); q = r.choice(["R", "I"])
    p = f"Dos ampolletas, de {R1} Ω y {R2} Ω, se conectan en paralelo a una fuente de {V} V. "
    if q == "R":
        return nq("Resistencias en paralelo", p + "¿Cuál es la resistencia equivalente?", e, [R1 + R2, Fr(R1 + R2, 2), R1 * R2, max(R1, R2)], f"En paralelo: {frac(Fr(1,R1))} + {frac(Fr(1,R2))} = {frac(Fr(1,e))}, entonces R = <b>{e} Ω</b>. Es menor que cada una, porque la corriente tiene más caminos. Sumarlas ({R1+R2} Ω) corresponde a un circuito en serie.", fmt=con("Ω"), chk=Fr(R1 * R2, R1 + R2))
    I = Fr(V, R1) + Fr(V, R2)
    return nq("Corriente en paralelo", p + "¿Cuál es la intensidad total que entrega la fuente?", I, [Fr(V, R1 + R2), Fr(V, R1), Fr(V, R2), I * 2], f"En paralelo, cada ampolleta recibe los {V} V. Corrientes: {V} : {R1} = {V//R1} A y {V} : {R2} = {V//R2} A. La fuente entrega la suma: <b>{fnum(I)} A</b>. Con {R1+R2} Ω se estaría calculando un circuito en serie.", fmt=lambda x: f"{fnum(x,1)} A", chk=Fr(V, e))

@T("fis", "circuitos")
def fis_grafico_vi(r):
    R1, R2 = r.sample([2, 4, 5, 10], 2); I = r.choice([2, 3, 4]); m = max(R1, R2); vm = m * 4; paso = {20: 5, 40: 10, 16: 4, 8: 2}[vm]
    fig = recta_xy([(0, 0), (4, 4 * R1)], 4, vm, 1, paso, "corriente (A)", "voltaje (V)", f"Gráfico de voltaje y corriente. La línea continua llega a {4*R1} V con 4 A y la punteada, a {4*R2} V con 4 A", otras=[[(0, 0), (4, 4 * R2)]])
    q = r.choice(["comparar", "valor"]); exige(q == "comparar" or 4 * R1 % paso == 0)   # el valor debe caer en una marca de la escala
    if q == "valor":
        return nq("Gráfico voltaje-corriente", f"El gráfico muestra las mediciones hechas en dos resistencias: X (línea continua) e Y (línea punteada).{fig}¿Cuál es el valor de la resistencia X?", R1, [R2, 4 * R1, Fr(4, 4 * R1), 4 * R1 + 4], f"Según la ley de Ohm, R = V : I. Para la línea continua, con 4 A hay {4*R1} V: {4*R1} : 4 = <b>{R1} Ω</b>. {R2} Ω corresponde a la línea punteada.", fmt=con("Ω"))
    g, h = ("X", "Y") if R1 > R2 else ("Y", "X")
    return tq("Gráfico voltaje-corriente", f"El gráfico muestra las mediciones hechas en dos resistencias: X (línea continua) e Y (línea punteada).{fig}¿Qué se puede concluir?", f"La resistencia {g} es mayor que la {h}", [f"La resistencia {h} es mayor que la {g}", "Las dos resistencias son iguales", "La resistencia de ambas aumenta con el voltaje"], f"R = V : I es la inclinación de la línea. Con la misma corriente, {g} necesita más voltaje: <b>la resistencia {g} es mayor</b>. Como son líneas rectas desde el origen, cada resistencia se mantiene constante.")

@T("fis", "potencia")
def fis_led(r):
    a, b = r.choice([(60, 10), (100, 15), (75, 10), (40, 5), (60, 8), (100, 20)]); h = r.choice([4, 5, 6, 8, 10]); n = r.choice([2, 4, 5, 10]); p = r.choice([150, 200, 250]); k = Fr((a - b) * n * h * 30, 1000); v = entero(k * p)
    return nq("Ahorro de energía", f"En una casa se cambian {n} ampolletas de {a} W por otras de {b} W que iluminan lo mismo. Cada una se usa {h} horas al día y el kWh cuesta {money(p)}. ¿Cuánto dinero se ahorra en 30 días?", v, [Fr(a * n * h * 30 * p, 1000), Fr(b * n * h * 30 * p, 1000), Fr((a - b) * h * 30 * p, 1000), Fr((a - b) * n * h * p, 1000)],
              f"Cada ampolleta ahorra {a} − {b} = {a-b} W; las {n}, {fnum((a-b)*n)} W = {fnum(Fr((a-b)*n,1000),3)} kW. En 30 días de {h} horas: {fnum(Fr((a-b)*n,1000),3)} · {30*h} = {fnum(k)} kWh. Ahorro: {fnum(k)} · {p} = <b>{money(v)}</b>.", fmt=lambda x: money(round(x)))

@T("fis", "potencia")
def fis_fusible(r):
    ap = {"hervidor": 2000, "microondas": 1200, "estufa eléctrica": 1500, "secador de pelo": 1800, "plancha": 1000, "aspiradora": 1400, "televisor": 200, "lavadora": 500}; it = r.choice([10, 16]); L = r.sample(list(ap), 3); s = sum(ap[x] for x in L); mx = it * 220; exige(s > mx)
    pares = [(L[i], L[j]) for i, j in ((0, 1), (0, 2), (1, 2))]; ok = [p for p in pares if ap[p[0]] + ap[p[1]] <= mx]; no = [p for p in pares if p not in ok]; exige(len(ok) == 1)
    t = lambda p: f"{_c(p[0])} y {p[1]}"
    return tq("Potencia y seguridad en el hogar", f"Un circuito de una casa funciona a 220 V y tiene un automático de {it} A. Se quieren enchufar estos artefactos:{table(['Artefacto','Potencia (W)'],[[_c(x),fnum(ap[x])] for x in L])}¿Qué artefactos pueden funcionar al mismo tiempo sin que salte el automático?", t(ok[0]), [t(p) for p in no] + ["Los tres a la vez"],
              f"El circuito soporta P = V · I = 220 · {it} = {fnum(mx)} W. " + "; ".join(f"{_c(p[0]) if p is pares[0] else p[0]} y {p[1]} suman {fnum(ap[p[0]]+ap[p[1]])} W" for p in pares) + f". Solo <b>{ok[0][0]} y {ok[0][1]}</b> no superan el límite.")
def _c(s): return s[0].upper() + s[1:]

@T("fis", "optica")
def fis_refraccion(r):
    n = {"aire": 1.0, "agua": 1.33, "vidrio": 1.5, "diamante": 2.42, "hielo": 1.31}
    a, b, ctx = r.choice([("aire", "agua", "La luz de una linterna llega en forma oblicua a la superficie de una piscina y entra al agua."), ("agua", "aire", "La luz que refleja un pez sale del agua en forma oblicua y pasa al aire."), ("aire", "vidrio", "Un rayo de sol entra en forma oblicua en el vidrio de una ventana."), ("vidrio", "aire", "Un rayo láser que viaja dentro de un bloque de vidrio sale en forma oblicua hacia el aire."), ("aire", "diamante", "Un rayo de luz entra en forma oblicua en un diamante."), ("diamante", "aire", "Un rayo de luz que viaja dentro de un diamante sale en forma oblicua hacia el aire."),
                          ("agua", "vidrio", "En un acuario, un rayo de luz pasa en forma oblicua del agua al vidrio."), ("vidrio", "agua", "En un acuario, un rayo de luz pasa en forma oblicua del vidrio al agua."), ("aire", "hielo", "Un rayo de sol entra en forma oblicua en un trozo de hielo transparente."), ("hielo", "aire", "Un rayo de luz que viaja dentro de un trozo de hielo transparente sale en forma oblicua hacia el aire.")]); sube = n[b] > n[a]
    return tq("Índice de refracción", f"{ctx} El índice de refracción del {a} es {fnum(n[a])} y el del {b}, {fnum(n[b])}. ¿Qué ocurre con el rayo al entrar en el segundo medio?", f"{'Disminuye' if sube else 'Aumenta'} su rapidez y {'se acerca a' if sube else 'se aleja de'} la normal", [f"{'Aumenta' if sube else 'Disminuye'} su rapidez y {'se aleja de' if sube else 'se acerca a'} la normal", f"{'Disminuye' if sube else 'Aumenta'} su rapidez y {'se aleja de' if sube else 'se acerca a'} la normal", "Mantiene su rapidez y su dirección"],
              f"A mayor índice de refracción, menor es la rapidez de la luz. Como pasa de {fnum(n[a])} a {fnum(n[b])}, la luz va más {'lento' if sube else 'rápido'} y el rayo <b>{'se acerca a' if sube else 'se aleja de'} la normal</b>, la línea perpendicular a la superficie. La frecuencia no cambia.")

@T("fis", "tierra", cupo=6)
def fis_magnitud(r):
    a = r.choice([4.5, 5, 5.5, 6, 6.5, 7]); return tq("Magnitud y energía", f"Un sismo tuvo magnitud {fnum(a)} y otro, magnitud {fnum(a+2)}. Cada unidad de magnitud equivale a cerca de 32 veces más energía liberada. ¿Cuántas veces más energía liberó el segundo?", f"Cerca de {fnum(32**2)} veces", ["Cerca de 64 veces", "Cerca de 32 veces", "Cerca de 2 veces"], f"La diferencia es de 2 unidades, y cada una multiplica la energía por 32: 32 · 32 = {fnum(32**2)}. Liberó <b>cerca de {fnum(32**2)} veces</b> más energía. Contestar 64 es sumar 32 + 32, pero la escala no es lineal: cada unidad multiplica, no suma.")

# ================================================================== QUÍMICA: datos
@T("qui", "atomo")
def qui_isotopos(r):
    m = r.choice([10, 20, 35, 63, 24, 28, 50]); d = r.choice([1, 2]); p = r.choice([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]); v = Fr(m * p + (m + d) * (100 - p), 100)
    return nq("Isótopos y masa atómica", f"Un elemento tiene dos isótopos en la naturaleza (datos ficticios):{table(['Isótopo','Masa (u)','Abundancia'],[['1',m,f'{p}%'],['2',m+d,f'{100-p}%']])}¿Cuál es su masa atómica promedio?", v, [m + Fr(d, 2), Fr(m * (100 - p) + (m + d) * p, 100), m, 2 * m + d], f"Cada masa se pondera por su abundancia: {m} · {fnum(Fr(p,100))} + {m+d} · {fnum(Fr(100-p,100))} = <b>{fnum(v)} u</b>. El promedio simple ({fnum(m+Fr(d,2))}) solo sirve si ambos son igual de abundantes.", fmt=con("u"))

@T("qui", "atomo")
def qui_tabla_iones(r):
    E = {"Na": (11, 23), "Mg": (12, 24), "Al": (13, 27), "Cl": (17, 35), "S": (16, 32), "K": (19, 39), "Ca": (20, 40), "F": (9, 19), "O": (8, 16)}; q = {"Na": 1, "Mg": 2, "Al": 3, "Cl": -1, "S": -2, "K": 1, "Ca": 2, "F": -1, "O": -2}; x = r.choice(list(E)); Z, A = E[x]; c = q[x]; e = Z - c; s = f"{abs(c) if abs(c)>1 else ''}{'+' if c>0 else '−'}"
    f = lambda p, n, el: f"{p} protones, {n} neutrones y {el} electrones"
    return tq("Composición de un ion", f"El ion {x}<sup>{s}</sup> tiene número atómico {Z} y número másico {A}. ¿Cuál es su composición?", f(Z, A - Z, e), [f(Z, A - Z, Z), f(Z, A - Z, Z + c), f(e, A - Z, Z), f(Z, A, e)], f"Protones = Z = {Z}. Neutrones = {A} − {Z} = {A-Z}. La carga {s} indica que {'perdió' if c>0 else 'ganó'} {abs(c)} {'electrones' if abs(c)>1 else 'electrón'}: quedan {e}. Entonces: <b>{f(Z,A-Z,e)}</b>. Al formar un ion no cambian los protones.")

@T("qui", "leyes")
def qui_abierto(r):
    a, b, c, m = r.choice([("carbonato de calcio", "óxido de calcio", "dióxido de carbono", (100, 56, 44)), ("clorato de potasio", "cloruro de potasio", "oxígeno", (245, 149, 96)), ("carbonato de magnesio", "óxido de magnesio", "dióxido de carbono", (84, 40, 44))]); k = r.choice([Fr(1, 2), 1, 2, 3, Fr(1, 4)]); A, B, C = [Fr(x) * k for x in m]; exige(all((x * 2).denominator == 1 for x in (A, B, C)))
    return nq("Conservación de la masa", f"Al calentar {fnum(A)} g de {a} en un recipiente <b>abierto</b>, se descompone por completo y quedan {fnum(B)} g de {b}. El otro producto es {c}, un gas. ¿Qué masa de gas se liberó?", C, [A + B, B, A, C * 2], f"La masa no desaparece: el gas salió del recipiente. {fnum(A)} − {fnum(B)} = <b>{fnum(C)} g</b>. En un recipiente cerrado, la balanza marcaría {fnum(A)} g antes y después.", fmt=con("g"))

@T("qui", "leyes")
def qui_exceso(r):
    X, a, b = r.choice([("óxido de magnesio", ("magnesio", 3), ("oxígeno", 2)), ("sulfuro de hierro", ("hierro", 7), ("azufre", 4)), ("agua", ("hidrógeno", 1), ("oxígeno", 8)), ("amoníaco", ("nitrógeno", 14), ("hidrógeno", 3))]); k = r.choice([1, 2, 3, 4, 5]); ex = r.choice([1, 2, 3, 4, 5, 6]); n, p = a; m, q = b; v = (p + q) * k
    return nq("Proporciones definidas", f"El {n} y el {m} forman {X} siempre en la razón de masas {p} : {q}. Si se hacen reaccionar {p*k} g de {n} con {q*k+ex} g de {m}, ¿cuántos gramos de {X} se forman?", v, [p * k + q * k + ex, p * k, q * k + ex, p * (q * k + ex) if p * (q * k + ex) != v else v + 1], f"{p*k} g de {n} se combinan con {q*k} g de {m}. {'Sobran' if ex > 1 else 'Sobra'} {ex} g de {m} sin reaccionar. Se forman {p*k} + {q*k} = <b>{v} g</b>. Sumar todo lo que se puso ({p*k+q*k+ex} g) incluye el reactivo que sobró.", fmt=con("g"))

@T("qui", "leyes")
def qui_balance(r):
    ctx, eq, c, bad = r.choice(ECUACIONES); L = "abcde"[:len(c)]; f = lambda t: ", ".join(f"{x} = {y}" for x, y in zip(L, t)); izq, der = [[_atomos(x.split()[-1]) for x in lado.split(" + ")] for lado in eq.split(" → ")]
    def cuenta(t):
        s = {}
        for k, (lado, m) in enumerate([(0, m) for m in izq] + [(1, m) for m in der]):
            for el, n in m.items(): s.setdefault(el, [0, 0])[lado] += n * t[k]
        return s
    assert all(x == y for x, y in cuenta(c).values()) and all(any(x != y for x, y in cuenta(t).values()) for t in bad), eq
    el, (x, y) = next((e, v) for e, v in cuenta(bad[0]).items() if v[0] != v[1])
    return tq("Balance de ecuaciones", f"{ctx} ¿Qué coeficientes de la ecuación <b>{eq}</b> hacen que haya la misma cantidad de átomos de cada elemento a ambos lados?", f(c), [f(t) for t in bad],
              f"Con <b>{f(c)}</b>, los átomos son iguales a ambos lados: {'; '.join(f'{e}: {v[0]} y {v[1]}' for e, v in cuenta(c).items())}. En cambio, con {f(bad[0])} no se cumple: en {el} hay {x} átomo{'s' if x > 1 else ''} a la izquierda y {y} a la derecha. Los subíndices de las fórmulas no se cambian, porque eso cambiaría la sustancia.")
def _atomos(s):
    """"C₂H₅OH" → {"C": 2, "H": 6, "O": 1}"""
    d = {}
    for el, n in re.findall(r"([A-Z][a-z]?)([₀-₉]*)", s): d[el] = d.get(el, 0) + int(n.translate(str.maketrans("₀₁₂₃₄₅₆₇₈₉", "0123456789")) or 1)
    return d
# (situación, ecuación, coeficientes, [errores típicos: no balancear, mirar solo un elemento o confundir átomos con moléculas])
ECUACIONES = [("El gas natural de una cocina es sobre todo metano, que se quema con oxígeno.", "a CH₄ + b O₂ → c CO₂ + d H₂O", (1, 2, 1, 2), [(1, 1, 1, 2), (1, 1, 1, 1), (1, 4, 1, 2)]),
 ("Para fabricar fertilizantes se produce amoníaco a partir de nitrógeno e hidrógeno.", "a N₂ + b H₂ → c NH₃", (1, 3, 2), [(1, 1, 2), (1, 1, 1), (1, 3, 1)]),
 ("El hierro de una reja se oxida con el oxígeno del aire.", "a Fe + b O₂ → c Fe₂O₃", (4, 3, 2), [(2, 1, 1), (1, 1, 1), (2, 3, 1)]),
 ("El etano, un componente del gas natural, se quema con oxígeno.", "a C₂H₆ + b O₂ → c CO₂ + d H₂O", (2, 7, 4, 6), [(1, 7, 2, 3), (1, 1, 2, 3), (1, 1, 1, 1)]),
 ("En una industria se hace reaccionar aluminio con cloro.", "a Al + b Cl₂ → c AlCl₃", (2, 3, 2), [(1, 3, 1), (1, 1, 1), (2, 1, 2)]),
 ("Un calefón quema propano con oxígeno.", "a C₃H₈ + b O₂ → c CO₂ + d H₂O", (1, 5, 3, 4), [(1, 10, 3, 4), (1, 1, 3, 4), (1, 1, 1, 1)]),
 ("El fósforo blanco arde al contacto con el aire.", "a P₄ + b O₂ → c P₂O₅", (1, 5, 2), [(1, 1, 2), (1, 10, 2), (1, 5, 1)]),
 ("En un laboratorio se obtiene oxígeno al calentar clorato de potasio.", "a KClO₃ → b KCl + c O₂", (2, 2, 3), [(1, 1, 3), (1, 1, 1), (2, 2, 1)]),
 ("El agua oxigenada se descompone poco a poco dentro de su botella.", "a H₂O₂ → b H₂O + c O₂", (2, 2, 1), [(1, 1, 1), (1, 2, 1), (2, 1, 1)]),
 ("Un trocito de sodio reacciona con violencia al tocar el agua.", "a Na + b H₂O → c NaOH + d H₂", (2, 2, 2, 1), [(1, 1, 1, 1), (2, 1, 2, 1), (1, 2, 1, 1)]),
 ("Unas gotas de ácido clorhídrico atacan el mármol, formado por carbonato de calcio.", "a CaCO₃ + b HCl → c CaCl₂ + d H₂O + e CO₂", (1, 2, 1, 1, 1), [(1, 1, 1, 1, 1), (2, 2, 1, 1, 1), (1, 2, 1, 2, 1)]),
 ("Un mechero de laboratorio quema etanol con oxígeno.", "a C₂H₅OH + b O₂ → c CO₂ + d H₂O", (1, 3, 2, 3), [(1, 1, 2, 3), (1, 7, 2, 3), (1, 1, 1, 1)])]

MM = {"H₂O": 18, "CO₂": 44, "O₂": 32, "H₂": 2, "N₂": 28, "NH₃": 17, "CH₄": 16, "MgO": 40, "Mg": 24, "C": 12}
@T("qui", "mol")
def qui_esteq(r):
    ec, A, na, B, nb = r.choice([("2 H₂ + O₂ → 2 H₂O", "H₂", 2, "H₂O", 2), ("CH₄ + 2 O₂ → CO₂ + 2 H₂O", "CH₄", 1, "H₂O", 2), ("CH₄ + 2 O₂ → CO₂ + 2 H₂O", "CH₄", 1, "CO₂", 1), ("N₂ + 3 H₂ → 2 NH₃", "N₂", 1, "NH₃", 2), ("2 Mg + O₂ → 2 MgO", "Mg", 2, "MgO", 2), ("C + O₂ → CO₂", "C", 1, "CO₂", 1), ("N₂ + 3 H₂ → 2 NH₃", "H₂", 3, "NH₃", 2)]); k = r.choice([1, 2, 3, 4, 5]); n = na * k; g = n * MM[A]; nB = nb * k; v = nB * MM[B]
    return nq("Estequiometría", f"En la reacción {ec}, se consumen por completo {fnum(g)} g de {A} con suficiente cantidad de los otros reactivos. ¿Qué masa de {B} se forma? (Masas molares: {A} = {MM[A]} g/mol; {B} = {MM[B]} g/mol)", v, [n * MM[B] if n != nB else 2 * v, g, nB, MM[B] if MM[B] != v else v * 3], f"1) Moles de {A}: {fnum(g)} : {MM[A]} = {n} mol. 2) Según la ecuación, por cada {na} mol de {A} se {'forman' if nb > 1 else 'forma'} {nb} mol de {B}: se obtienen {nB} mol. 3) Masa: {nB} · {MM[B]} = <b>{fnum(v)} g</b>.", fmt=con("g"))

@T("qui", "mol", cupo=12)
def qui_mas_moleculas(r):
    L = r.sample(["H₂O", "CO₂", "O₂", "H₂", "N₂", "NH₃", "CH₄"], 4); g = r.choice([10, 20, 50, 100]); q = r.choice(["más", "menos"]); ok = (min if q == "más" else max)(L, key=MM.get)
    return tq("Masa y cantidad de moléculas", f"Cuatro recipientes contienen {g} g de una sustancia cada uno: {', '.join(L[:3])} y {L[3]}. ¿Cuál tiene <b>{q}</b> moléculas? (Masas molares en g/mol: {', '.join(f'{x} = {MM[x]}' for x in L)})", f"El de {ok}", [f"El de {x}" for x in L if x != ok], f"Los moles se calculan dividiendo la masa por la masa molar. Con la misma masa, {'mientras menor es la masa molar, más moles hay' if q=='más' else 'mientras mayor es la masa molar, menos moles hay'}: <b>{ok}</b>, con {MM[ok]} g/mol. La misma masa no significa la misma cantidad de moléculas.")

@T("qui", "formulas")
def qui_composicion(r):
    S, el, sim, na, ma, M, ctx = r.choice([("CO₂", "oxígeno", "O", 2, 16, 44, "Una bebida con gas contiene CO₂ disuelto."), ("CH₄", "carbono", "C", 1, 12, 16, "El gas natural está formado sobre todo por metano, CH₄."), ("NaOH", "sodio", "Na", 1, 23, 40, "Un destapador de cañerías contiene soda cáustica, NaOH."), ("CaCO₃", "calcio", "Ca", 1, 40, 100, "Un suplemento para los huesos contiene carbonato de calcio, CaCO₃."), ("CaCO₃", "oxígeno", "O", 3, 16, 100, "La cáscara de huevo está formada sobre todo por carbonato de calcio, CaCO₃."), ("SO₃", "azufre", "S", 1, 32, 80, "El SO₃ es un contaminante del aire que participa en la lluvia ácida."), ("MgO", "magnesio", "Mg", 1, 24, 40, "Un suplemento para deportistas contiene óxido de magnesio, MgO."),
                                    ("NaOH", "oxígeno", "O", 1, 16, 40, "Para fabricar jabón se usa soda cáustica, NaOH."), ("H₂O₂", "oxígeno", "O", 2, 16, 34, "El agua oxigenada es una disolución de H₂O₂ en agua."), ("CH₂O", "carbono", "C", 1, 12, 30, "El metanal, CH₂O, se usa para conservar tejidos."), ("CuO", "cobre", "Cu", 1, 64, 80, "La tenorita es un mineral formado por óxido de cobre, CuO."), ("CuS", "cobre", "Cu", 1, 64, 96, "La covelina es un mineral formado por sulfuro de cobre, CuS."), ("Fe₂O₃", "hierro", "Fe", 2, 56, 160, "La hematita es un mineral formado por óxido de hierro, Fe₂O₃.")]); v = Fr(na * ma * 100, M); m = r.choice([None, 50, 100, 200, 400]); mm = f"(Masas molares: {S} = {M} g/mol; {sim} = {ma} g/mol)"
    if m is None:
        return nq("Composición porcentual", f"{ctx} ¿Qué porcentaje de la masa del {S} corresponde a {el}? {mm}", v, [100 - v, Fr(ma * 100, M) if na > 1 else v / 2, Fr(100, 2) if v != 50 else 25, v * Fr(3, 2) if v * 3 < 200 else v / 3], f"En 1 mol de {S} hay {na*ma} g de {el}: {na*ma} : {M} · 100 = <b>{fnum(v,1)}%</b>." + (f" Hay que contar los {na} átomos de {el} de la fórmula." if na > 1 else f" El {fnum(100-v,1)}% restante corresponde a los otros elementos."), fmt=lambda x: f"{fnum(x,1)}%")
    w = Fr(na * ma * m, M); exige((w * 2).denominator == 1)
    return nq("Composición en contexto", f"{ctx} ¿Cuántos gramos de {el} hay en {m} g de {S} puro? {mm}", w, [m - w, Fr(ma * m, M) if na > 1 else w * 2 if w * 2 < m else w / 2, Fr(m, 2), ma * na if ma * na < m else w * Fr(3, 4)], f"La fracción de masa de {el} es {na*ma} : {M} = {fnum(Fr(na*ma,M),3)}. En {m} g: <b>{fnum(w)} g</b>. La proporción es la misma en cualquier muestra pura.", fmt=con("g"))

@T("qui", "formulas")
def qui_molecular(r):
    e, me, sub = r.choice([("CH₂", 14, (1, 2)), ("CH", 13, (1, 1)), ("CH₂O", 30, (1, 2, 1)), ("NO₂", 46, (1, 2)), ("CH₃", 15, (1, 3)), ("HO", 17, (1, 1))]); els = {"CH₂": "CH", "CH": "CH", "CH₂O": "CHO", "NO₂": "NO", "CH₃": "CH", "HO": "HO"}[e]; k = r.choice([2, 3, 4, 5, 6] if e in ("CH₂", "CH₂O") else [2]) if e != "CH" else r.choice([2, 6]); D = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉"); f = lambda j: "".join(x + (str(s * j).translate(D) if s * j > 1 else "") for x, s in zip(els, sub)); M = me * k
    return tq("Fórmula empírica y molecular", f"En un laboratorio analizan una sustancia desconocida: su fórmula empírica es {e} y su masa molar, {M} g/mol. ¿Cuál es su fórmula molecular? (Masa de la fórmula empírica: {me} g/mol)", f(k), [f(j) for j in (k + 1, 1, k - 1, k + 2, k + 3) if j >= 1 and j != k], f"{M} : {me} = {k}, así que la fórmula molecular tiene {k} veces los átomos de la empírica: <b>{f(k)}</b>.")

SOL = {"nitrato de potasio": [(20, 32), (40, 64), (60, 110), (80, 169)], "cloruro de potasio": [(20, 34), (40, 40), (60, 46), (80, 51)], "nitrato de sodio": [(20, 88), (40, 104), (60, 124), (80, 148)], "sulfato de cobre": [(20, 32), (40, 45), (60, 62), (80, 84)]}
@T("qui", "disoluciones")
def qui_solubilidad(r):
    s = r.choice(list(SOL)); t = SOL[s]; i, j = sorted(r.sample(range(4), 2)); a = r.choice([100, 200, 300]); q = r.choice(["precipita", "falta"]); tb = table(["Temperatura (°C)", "Solubilidad (g en 100 g de agua)"], [[x, y] for x, y in t]); k = a // 100
    if q == "precipita":
        v = (t[j][1] - t[i][1]) * k
        return nq("Curva de solubilidad", f"La tabla muestra la solubilidad del {s}:{tb}Se prepara una disolución saturada con {a} g de agua a {t[j][0]} °C y se enfría hasta {t[i][0]} °C. ¿Cuántos gramos de sal cristalizan?", v, [t[i][1] * k, t[j][1] * k, (t[j][1] + t[i][1]) * k, v * 2 if k == 1 else t[j][1] - t[i][1]], f"A {t[j][0]} °C hay {t[j][1]*k} g disueltos en {a} g de agua. A {t[i][0]} °C solo se pueden disolver {t[i][1]*k} g. Cristalizan {t[j][1]*k} − {t[i][1]*k} = <b>{v} g</b>.", fmt=con("g"))
    m = r.randint(5, t[i][1] - 5); v = t[i][1] - m
    return nq("Saturar una disolución", f"La tabla muestra la solubilidad del {s}:{tb}A {t[i][0]} °C se disuelven {m} g de esta sal en 100 g de agua. ¿Cuántos gramos más hay que agregar para que la disolución quede saturada, sin cambiar la temperatura?", v, [t[i][1], t[i][1] + m, t[(i + 1) % 4][1] - m if t[(i + 1) % 4][1] > m else m, m], f"A {t[i][0]} °C se disuelven como máximo {t[i][1]} g. Ya hay {m} g: faltan {t[i][1]} − {m} = <b>{v} g</b>. Antes de eso, la disolución es insaturada.", fmt=con("g"))

@T("qui", "concentracion")
def qui_ppm(r):
    lim = r.choice([("arsénico", 0.01), ("flúor", 1.5), ("nitrato", 50), ("hierro", 0.3)]); V = r.choice([2, 4, 5, 10, 20]); k = r.choice([Fr(1, 2), Fr(4, 5), Fr(6, 5), Fr(3, 2), 2, 3]); c = Fr(str(lim[1])) * k; m = c * V; ok = k > 1
    return tq("Partes por millón", f"La norma permite hasta {fnum(lim[1])} mg/L de {lim[0]} en el agua potable. En una muestra de {V} L se encontraron {fnum(m,4)} mg de {lim[0]}. ¿Qué se puede concluir?", f"Tiene {fnum(c,4)} mg/L y {'supera' if ok else 'cumple'} la norma", [f"Tiene {fnum(m,4)} mg/L y {'supera' if m > Fr(str(lim[1])) else 'cumple'} la norma", f"Tiene {fnum(c,4)} mg/L y {'cumple' if ok else 'supera'} la norma", f"Tiene {fnum(m*V,4)} mg/L y {'supera' if m*V > Fr(str(lim[1])) else 'cumple'} la norma"], f"Concentración = {fnum(m,4)} mg : {V} L = {fnum(c,4)} mg/L (equivale a ppm en agua). Se compara con {fnum(lim[1])} mg/L: <b>{'supera' if ok else 'cumple'} la norma</b>. La masa sola no basta: hay que considerar el volumen.")

@T("qui", "concentracion")
def qui_masa_masa(r):
    p = r.choice([4, 5, 8, 10, 12, 15, 20, 25]); T0 = r.choice([100, 200, 250, 400, 500, 800]); s = entero(Fr(p * T0, 100)); w = T0 - s; q = r.choice(["agua", "pct"])
    if q == "agua":
        return nq("Porcentaje en masa", f"Se quieren preparar {T0} g de una disolución de sal al {p}% m/m. ¿Cuántos gramos de <b>agua</b> se necesitan?", w, [s, T0, T0 + s, T0 - p if T0 - p != w else w + 10], f"El {p}% de {T0} g es sal: {s} g. El resto es agua: {T0} − {s} = <b>{w} g</b>. El porcentaje se calcula sobre la masa total de la disolución.", fmt=con("g"))
    return nq("Porcentaje en masa", f"Se disuelven {s} g de azúcar en {w} g de agua. ¿Cuál es el porcentaje en masa (% m/m) de la disolución?", p, [Fr(s * 100, w), 100 - p, Fr(w, s), s if s != p and s < 100 else p + 5], f"Masa de la disolución: {s} + {w} = {T0} g. Entonces {s} : {T0} · 100 = <b>{p}%</b>. Dividir por los {w} g de agua es un error: hay que usar la masa total.", fmt=lambda x: f"{fnum(x,1)}%")

@T("qui", "dilucion")
def qui_mezcla(r):
    a, b = r.choice([1, 2, 3, 4, 6]), r.choice([0.5, 1, 2, 5]); va, vb = r.choice([100, 200, 300, 400]), r.choice([100, 200, 300, 400]); b = Fr(str(b)); v = (a * va + b * vb) / Fr(va + vb); exige((v * 10).denominator == 1 and a != b and v != Fr(a + b, 2))
    return nq("Mezcla de disoluciones", f"Se mezclan {va} mL de una disolución de NaCl 0,{a} mol/L con {vb} mL de otra de NaCl {fnum(b/10,3)} mol/L. Si los volúmenes se suman, ¿cuál es la concentración final?", v / 10, [Fr(a + b, 20), Fr(a + b, 10), (a * vb + b * va) / Fr(va + vb) / 10, Fr(max(a, b), 10)], f"Moles: 0,{a} · {fnum(Fr(va,1000))} + {fnum(b/10,3)} · {fnum(Fr(vb,1000))} = {fnum((a*va+b*vb)/10000,4)} mol. Volumen total: {fnum(Fr(va+vb,1000))} L. Concentración: <b>{fnum(v/10,3)} mol/L</b>. El promedio simple solo sirve si los volúmenes son iguales.", fmt=lambda x: f"{fnum(x,3)} mol/L")

@T("qui", "dilucion")
def qui_agua_agregar(r):
    c1 = r.choice([2, 3, 4, 5, 6, 8, 10, 12]); V1 = r.choice([50, 100, 150, 200, 250]); k = r.choice([2, 3, 4, 5]); c2 = Fr(c1, k); exige((c2 * 10).denominator == 1); V2 = V1 * k
    return nq("Dilución", f"En un laboratorio hay {V1} mL de una disolución de HCl {c1} mol/L y se necesita que quede a {fnum(c2)} mol/L. ¿Con cuántos mililitros de <b>agua</b> hay que diluirla? (Supón que los volúmenes se suman)", V2 - V1, [V2, V1, Fr(V1, k), V2 + V1], f"C₁ · V₁ = C₂ · V₂: {c1} · {V1} = {fnum(c2)} · V₂, entonces V₂ = {fnum(V2)} mL. Ese es el volumen final. Como ya había {V1} mL, se necesitan {fnum(V2)} − {V1} = <b>{fnum(V2-V1)} mL</b> de agua. En el laboratorio se vierte el ácido sobre el agua, nunca al revés.", fmt=con("mL"))

# ================================================================== BIOLOGÍA: datos
@T("bio", "membrana")
def bio_papa(r):
    cs = [Fr(0), Fr(2, 10), Fr(4, 10), Fr(6, 10)]; i = r.choice([1, 2]); d = r.sample([2, 3, 4, 5, 6, 7], 3); d.sort(); v = [0] * 4
    if i == 1: v = [d[1], 0, -d[0], -d[2]]
    else: v = [d[2], d[0], 0, -d[1]]
    q = r.choice(["iso", "sale"]); f = lambda j: f"{fnum(cs[j])} mol/L"
    tb = table(["Concentración de sacarosa (mol/L)", "Cambio de masa (g)"], [[fnum(c), ("+" if x > 0 else "") + fnum(x)] for c, x in zip(cs, v)])
    if q == "iso":
        return tq("Osmosis con datos", f"Trozos de papa de igual masa se dejan una hora en disoluciones de sacarosa de distinta concentración:{tb}¿Cuál disolución tiene una concentración similar a la del interior de las células de la papa?", f(i), [f(j) for j in range(4) if j != i], f"Si la masa no cambia, entra y sale la misma cantidad de agua: el medio es isotónico. Eso ocurre a <b>{f(i)}</b>. Con menos sacarosa la papa gana agua y con más, la pierde.")
    return tq("Osmosis con datos", f"Trozos de papa de igual masa se dejan una hora en disoluciones de sacarosa de distinta concentración:{tb}¿Qué explica el resultado obtenido en la disolución de {f(3)}?", "Salió agua de las células hacia la disolución", ["Entró agua desde la disolución a las células", "Entró sacarosa a las células y desplazó el agua", "Las células gastaron ATP para expulsar sacarosa"], f"El trozo perdió {abs(v[3])} g. La disolución está más concentrada que las células, y el agua se mueve por osmosis hacia donde hay más soluto: <b>salió agua</b>. La osmosis no gasta ATP.")

@T("bio", "evolucion")
def bio_resistencia(r):
    a = r.choice([1, 2, 5]); g = [a, r.choice([10, 15, 20]), r.choice([40, 50, 60]), r.choice([85, 90, 95])]; s = r.choice([("bacterias resistentes a un antibiótico", "el antibiótico", "bacterias", "un hospital"), ("insectos resistentes a un insecticida", "el insecticida", "insectos", "un cultivo"), ("malezas resistentes a un herbicida", "el herbicida", "malezas", "un campo")])
    return tq("Selección natural con datos", f"En {s[3]} se mide cada año el porcentaje de {s[0]}, mientras se usa siempre el mismo producto:{table(['Año',1,2,3,4],[['Resistentes',*[f'{x}%' for x in g]]])}¿Cuál es la mejor explicación de estos datos?", f"Las resistentes ya existían, sobrevivieron más y dejaron más descendencia".replace("Las resistentes", "Los resistentes" if s[2] == "insectos" else "Las resistentes"), [f"Cada individuo se fue acostumbrando a {s[1]} y transmitió esa costumbre a su descendencia".replace(" a el ", " al "), f"{s[1].capitalize()} provocó a propósito las mutaciones que se necesitaban", f"Todos los individuos desarrollaron la resistencia al mismo tiempo"],
              f"En el año 1 ya había un {g[0]}% resistente, antes de que el producto actuara por años. {s[1].capitalize()} eliminó sobre todo a {'los sensibles, y los' if s[2] == 'insectos' else 'las sensibles, y las'} resistentes <b>dejaron más descendencia</b>. Las mutaciones ocurren al azar: no aparecen porque se necesiten.")

@T("bio", "mitosis")
def bio_adn(r):
    c = r.choice([4, 6, 8, 10, 12, 20]); q = r.choice([("al terminar la fase S", 2 * c, "en la fase S el ADN se duplica"), ("en G2, justo antes de la mitosis", 2 * c, "en G2 el ADN ya está duplicado"), ("en cada célula hija después de la mitosis", c, f"el ADN se duplica en la fase S ({fnum(2*c)} pg) y la mitosis lo reparte en partes iguales entre las dos hijas"), ("en cada gameto que se forma por meiosis", Fr(c, 2), f"la meiosis tiene una duplicación ({fnum(2*c)} pg) y dos divisiones ({fnum(c)} y {fnum(Fr(c,2))} pg)")])
    return nq("Cantidad de ADN", f"Una célula diploide de un animal tiene {c} pg de ADN en la etapa G1. ¿Cuánto ADN se espera {q[0]}?", q[1], [x for x in (c, 2 * c, Fr(c, 2), 4 * c, Fr(c, 4)) if x != q[1]], f"Se parte de {c} pg y {q[2]}: <b>{fnum(q[1])} pg</b>.", fmt=con("pg"))

@T("bio", "mitosis")
def bio_celulas_fase(r):
    n = [r.choice([80, 85, 90, 160, 170, 180]), r.randint(5, 9), r.randint(2, 4), r.randint(1, 2), r.randint(1, 3)]; N = sum(n); f = ["Interfase", "Profase", "Metafase", "Anafase", "Telofase"]
    return tq("Duración de las fases", f"En la punta de una raíz de cebolla se cuentan las células que están en cada etapa del ciclo celular:{table(['Etapa','Células'],[[a,b] for a,b in zip(f,n)])}Si todas las células se dividen de manera independiente, ¿qué se puede inferir de estos datos?", "La interfase es la etapa que dura más tiempo", ["La interfase es la etapa que dura menos tiempo", "Las células en interfase ya no se pueden dividir", "Todas las etapas del ciclo duran lo mismo"], f"Hay {n[0]} de {N} células en interfase. Mientras más dura una etapa, más probable es encontrar células en ella: <b>la interfase es la más larga</b>. Estar en interfase no significa que la célula haya dejado de dividirse.")

@T("bio", "meiosis")
def bio_gametos_comb(r):
    n = r.choice([2, 3, 4, 5, 6]); sp = {2: "una mosca con 4", 3: "un mosquito con 6", 4: "una mosca de la fruta con 8", 5: "un insecto con 10", 6: "una planta con 12"}[n].replace("una mosca con 4", "un insecto con 4")
    return nq("Segregación independiente", f"Las células del cuerpo de {sp} cromosomas tienen {n} pares de homólogos. Sin considerar el entrecruzamiento, ¿cuántas combinaciones distintas de cromosomas pueden tener sus gametos?", 2 ** n, [2 * n, n * n if n * n != 2 ** n else n * n + n, n, 2 ** (2 * n)], f"De cada par, el gameto recibe uno de los dos cromosomas, al azar: 2 opciones por par. Con {n} pares: 2<sup>{n}</sup> = <b>{2**n}</b>. El entrecruzamiento aumenta todavía más la variedad.", fmt=lambda x: fnum(x))

@T("bio", "fotosintesis")
def bio_luz(r):
    k = r.choice([5, 6, 8, 10]); L = [k, 2 * k, 3 * k, 3 * k, 3 * k]; s = r.choice(["CO₂", "la temperatura"])
    return tq("Factor limitante", f"Se mide el oxígeno que libera una planta acuática al aumentar la intensidad de la luz, con CO₂ y temperatura constantes:{table(['Intensidad de luz (unidades)','Burbujas por minuto'],[[(i+1)*100,v] for i,v in enumerate(L)])}¿Qué se puede concluir para intensidades mayores que 300?", "Otro factor, distinto de la luz, está limitando la fotosíntesis", ["La planta dejó de hacer fotosíntesis por exceso de luz", "La luz sigue siendo el factor que limita la fotosíntesis", "La planta está liberando solo el oxígeno de la respiración"], f"Hasta 300 unidades, más luz produce más burbujas. Después la producción se mantiene en {3*k} por minuto: agregar luz ya no ayuda, porque <b>otro factor</b> (como el CO₂ o la temperatura) la limita. La planta sigue haciendo fotosíntesis: por eso libera oxígeno.")

@T("bio", "fotosintesis")
def bio_energia(r):
    E = r.choice([10000, 20000, 50000, 80000, 100000]); q = r.choice([("los herbívoros", 1), ("los carnívoros que comen herbívoros", 2)]); e = E // 10 ** q[1]
    return nq("Flujo de energía", f"En una pradera, las plantas almacenan {fnum(E)} kJ en su biomasa. Si cerca del 10% de la energía pasa de un nivel trófico al siguiente, ¿cuánta energía queda disponible en {q[0]}?", e, [E * 9 // 10, E // 10 ** (3 - q[1]) if q[1] == 1 else E // 10, E // 5, E], f"En cada paso queda cerca del 10%: el resto se usa en la respiración y se pierde como calor. {' Después '.join([f'10% de {fnum(E)} = {fnum(E//10)} kJ.', f'10% de {fnum(E//10)} = {fnum(E//100)} kJ.'][:q[1]])} Respuesta: <b>{fnum(e)} kJ</b>.", fmt=con("kJ"))

@T("bio", "nervioso")
def bio_velocidad(r):
    v1, v2 = r.choice([(100, 2), (80, 2), (100, 1), (120, 2), (60, 1)]); d = r.choice([1, 0.8, 1.2]); t1, t2 = Fr(str(d)) / v1 * 1000, Fr(str(d)) / v2 * 1000; exige((t1 * 100).denominator == 1 and (t2 * 10).denominator == 1)
    return tq("Conducción del impulso", f"Se compara la conducción del impulso nervioso en dos axones de igual largo y diámetro:{table(['Axón','Rapidez (m/s)','Tiempo (milisegundos)'],[['P',v1,fnum(t1)],['Q',v2,fnum(t2)]])}¿Qué diferencia entre los axones explica mejor estos datos?", "P tiene vaina de mielina y Q no la tiene", ["Q tiene vaina de mielina y P no la tiene", "P libera más neurotransmisores que Q", "En Q el impulso avanza con neurotransmisores a lo largo del axón"], f"P conduce mucho más rápido ({v1} m/s contra {v2} m/s). La <b>mielina</b> aísla el axón y el impulso salta entre los nodos de Ranvier. Los neurotransmisores actúan en la sinapsis, no a lo largo del axón.")
