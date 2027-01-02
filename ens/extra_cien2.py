"""Más preguntas de Física y Química para los ensayos de esas menciones.
Las de cálculo se arman con datos y la respuesta se calcula aquí (nunca a mano)."""
import random, re
from lib import Q, opts, fnum, money
from cien2_qs import F2, Q2

SUB = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")
def hand(lst, st): return [{"t": t, "st": st, "p": p, "o": [c, a, b, d], "ex": ex} for t, p, c, a, b, d, ex in lst]

def gen(f, n, tag):
    out, seen = [], set()
    for j in range(n * 80):
        if len(out) >= n: break
        try: q = f(random.Random(f"{tag}|{j}"))
        except (ValueError, AssertionError, ZeroDivisionError): continue
        if q["p"] in seen: continue
        seen.add(q["p"]); out.append(q)
    assert len(out) == n, (tag, len(out))
    return out

# ============================ FÍSICA ============================
def f_periodo(r):
    f = r.choice([2, 4, 5, 8, 10, 20, 25, 50])
    return Q("ondas", "Período", f"Un parlante hace vibrar su membrana {f} veces por segundo ({f} Hz). ¿Cuánto tarda en completar una vibración?",
             opts(f"{fnum(1/f, 3)} s", [f"{f} s", f"{fnum(f/10, 3)} s" if f != 10 else "10 s", f"{fnum(2/f, 3)} s"]),
             f"T = 1/f = 1/{f} = <b>{fnum(1/f, 3)} s</b>.")

def f_lambda(r):
    v = r.choice([340, 1500, 20, 30, 60]); f = r.choice([2, 4, 5, 10, 20])
    lam = v / f
    medio = {340: "el aire", 1500: "el agua"}.get(v, "una cuerda")
    return Q("ondas", "Longitud de onda", f"Una onda viaja por {medio} a {v} m/s con una frecuencia de {f} Hz. ¿Cuál es su longitud de onda?",
             opts(f"{fnum(lam)} m", [f"{fnum(v*f)} m", f"{fnum(f/v, 3)} m", f"{fnum(v+f)} m"]),
             f"λ = v / f = {v} / {f} = <b>{fnum(lam)} m</b>.")

def f_oscil(r):
    n = r.choice([10, 20, 30, 40, 60, 120]); t = r.choice([2, 4, 5, 10])
    if n % t: raise ValueError
    f = n // t
    return Q("ondas", "Frecuencia", f"Un punto de una cuerda realiza {n} oscilaciones completas en {t} s. ¿Cuál es la frecuencia de la onda?",
             opts(f"{f} Hz", [f"{n*t} Hz", f"{fnum(t/n, 3)} Hz", f"{n} Hz"]),
             f"f = oscilaciones / tiempo = {n} / {t} = <b>{f} Hz</b>.")

def f_eco(r):
    t = r.choice([0.5, 1, 1.5, 2, 3, 4])
    d = 340 * t / 2
    return Q("ondas", "Eco", f"Una persona grita frente a un cerro y escucha el eco {fnum(t)} s después. Si el sonido viaja a 340 m/s, ¿a qué distancia está el cerro?",
             opts(f"{fnum(d)} m", [f"{fnum(340*t)} m", f"{fnum(340/t)} m", f"{fnum(d/2)} m"]),
             f"El sonido va y vuelve: recorre 340 · {fnum(t)} = {fnum(340*t)} m en total. La distancia al cerro es la mitad: <b>{fnum(d)} m</b>.")

def f_espejo(r):
    d = r.choice([0.5, 1, 1.5, 2, 3, 4])
    return Q("optica", "Espejo plano", f"Una persona está a {fnum(d)} m de un espejo plano. ¿A qué distancia de la persona se ve su imagen?",
             opts(f"{fnum(2*d)} m", [f"{fnum(d)} m", f"{fnum(d/2)} m", f"{fnum(4*d)} m"]),
             f"La imagen está {fnum(d)} m detrás del espejo; la persona, {fnum(d)} m delante: en total <b>{fnum(2*d)} m</b>.")

def f_indice(r):
    v, n = r.choice([(200000, 1.5), (240000, 1.25), (150000, 2), (225000, 4/3), (120000, 2.5)])
    return Q("optica", "Índice de refracción", f"La luz viaja a {fnum(v)} km/s en un material. Si en el vacío viaja a 300.000 km/s, ¿cuál es el índice de refracción del material?",
             opts(fnum(n, 2), [fnum(v/300000, 2), fnum(n + 1, 2), fnum(n/2, 2)]),
             f"n = c / v = 300.000 / {fnum(v)} = <b>{fnum(n, 2)}</b>. Siempre es mayor que 1.")

def f_rapidez(r):
    d = r.choice([60, 90, 120, 150, 180, 240, 300]); t = r.choice([1.5, 2, 3, 4, 5])
    v = d / t
    if not float(v).is_integer(): raise ValueError
    return Q("movimiento", "Rapidez media", f"Un bus interurbano une dos ciudades separadas por {d} km y, con paradas incluidas, demora {fnum(t)} h. ¿Cuál es su rapidez media?",
             opts(f"{fnum(v)} km/h", [f"{fnum(d*t)} km/h", f"{fnum(t/d, 3)} km/h", f"{fnum(d+t)} km/h"]),
             f"v = d / t = {d} / {fnum(t)} = <b>{fnum(v)} km/h</b>.")

def f_kmh(r):
    kmh = r.choice([18, 36, 54, 72, 90, 108, 126, 144])
    ms = kmh / 3.6
    return Q("movimiento", "Conversión de unidades", f"El velocímetro de un auto marca {kmh} km/h. Para un cálculo de frenado se necesita esa rapidez en metros por segundo. ¿Cuál es?",
             opts(f"{fnum(ms)} m/s", [f"{fnum(kmh*3.6)} m/s", f"{fnum(kmh/60, 2)} m/s", f"{fnum(ms*2)} m/s"]),
             f"Para pasar de km/h a m/s se divide por 3,6: {kmh} / 3,6 = <b>{fnum(ms)} m/s</b>.")

def f_desplaz(r):
    a = r.choice([300, 400, 500, 600, 800]); b = r.choice([100, 200, 300, 500])
    if a == b: raise ValueError
    dist, desp = a + b, abs(a - b)
    sentido = "norte" if a > b else "sur"
    p = f"Una persona camina {a} m hacia el norte y luego {b} m hacia el sur. ¿Cuáles son la distancia recorrida y su desplazamiento?"
    c = f"Distancia {dist} m; desplazamiento {desp} m hacia el {sentido}"
    return Q("movimiento", "Distancia y desplazamiento", p, opts(c, [f"Distancia {desp} m; desplazamiento {dist} m hacia el {sentido}", f"Distancia {dist} m; desplazamiento {dist} m hacia el norte", f"Distancia {desp} m; desplazamiento {desp} m hacia el {sentido}"]),
             f"La <b>distancia</b> suma todo lo recorrido: {a} + {b} = {dist} m. El <b>desplazamiento</b> va del inicio al final: {a} − {b} = {desp} m hacia el {sentido}.")

def f_relativa(r):
    v1 = r.choice([60, 70, 80, 90, 100]); v2 = r.choice([40, 50, 60, 70])
    if v1 == v2: raise ValueError
    if r.random() < 0.5:
        p = f"Dos autos viajan por una carretera recta en el mismo sentido, a {v1} km/h y {v2} km/h. ¿Con qué rapidez se acerca o aleja uno respecto del otro?"
        c, ex = abs(v1 - v2), f"En el mismo sentido se restan: {max(v1,v2)} − {min(v1,v2)} = <b>{abs(v1-v2)} km/h</b>."
        w = v1 + v2
    else:
        p = f"Dos autos se acercan de frente por una carretera recta, a {v1} km/h y {v2} km/h. ¿Con qué rapidez se acerca uno al otro?"
        c, ex = v1 + v2, f"En sentidos opuestos se suman: {v1} + {v2} = <b>{v1+v2} km/h</b>."
        w = abs(v1 - v2)
    return Q("movimiento", "Velocidad relativa", p, opts(f"{c} km/h", [f"{w} km/h", f"{max(v1,v2)} km/h", f"{fnum((v1+v2)/2)} km/h"]), ex)

def f_encuentro(r):
    v1 = r.choice([10, 15, 20, 25]); v2 = r.choice([5, 10, 15, 20]); D = r.choice([300, 600, 900, 1200, 1800])
    t = D / (v1 + v2)
    if not float(t).is_integer(): raise ValueError
    p = f"Dos ciclistas están separados por {D} m y avanzan uno hacia el otro con rapideces constantes de {v1} m/s y {v2} m/s. ¿Cuánto tardan en encontrarse?"
    return Q("mru", "Encuentro", p, opts(f"{fnum(t)} s", [f"{fnum(D/abs(v1-v2))} s" if v1 != v2 else f"{fnum(2*t)} s", f"{fnum(D/v1)} s", f"{fnum(D/v2)} s"], lambda k: f"{fnum(t+5*k)} s"),
             f"Se acercan a {v1} + {v2} = {v1+v2} m/s. t = {D} / {v1+v2} = <b>{fnum(t)} s</b>.")

def f_mrua_d(r):
    a = r.choice([2, 4, 6]); t = r.choice([2, 3, 4, 5, 10])
    d = a * t * t / 2
    p = f"Al cambiar el semáforo a verde, un auto parte del reposo y acelera a {a} m/s² constantes durante {t} s. ¿Qué distancia recorre en ese tiempo?"
    return Q("mru", "MRUA", p, opts(f"{fnum(d)} m", [f"{fnum(a*t)} m", f"{fnum(a*t*t)} m", f"{fnum(a*t/2)} m"]),
             f"Desde el reposo: d = ½ · a · t² = ½ · {a} · {t}² = <b>{fnum(d)} m</b>.")

def f_acel(r):
    v0 = r.choice([0, 5, 10]); v = r.choice([20, 25, 30, 40]); t = r.choice([2, 4, 5, 10])
    a = (v - v0) / t
    if not float(a).is_integer() and round(a, 1) != a: raise ValueError
    p = f"Una moto pasa de {v0} m/s a {v} m/s en {t} s. ¿Cuál es su aceleración media?"
    return Q("mru", "Aceleración", p, opts(f"{fnum(a)} m/s²", [f"{fnum(v/t)} m/s²" if v0 else f"{fnum(v*t)} m/s²", f"{fnum((v+v0)/t)} m/s²" if v0 else f"{fnum(t/v, 2)} m/s²", f"{fnum((v-v0)*t)} m/s²"], lambda k: f"{fnum(a+k)} m/s²"),
             f"a = (v − v₀) / t = ({v} − {v0}) / {t} = <b>{fnum(a)} m/s²</b>.")

def f_caida(r):
    t = r.choice([1, 2, 3, 4])
    if r.random() < 0.5:
        p = f"Se deja caer una piedra desde lo alto de un edificio. Despreciando el roce con el aire y con g = 10 m/s², ¿qué rapidez tiene a los {t} s?"
        return Q("mru", "Caída libre", p, opts(f"{10*t} m/s", [f"{5*t*t} m/s", f"{10*t*t} m/s", f"{10+t} m/s"], lambda k: f"{10*t+5*k} m/s"), f"v = g · t = 10 · {t} = <b>{10*t} m/s</b>.")
    p = f"Se deja caer una piedra. Despreciando el roce con el aire y con g = 10 m/s², ¿cuántos metros cae en los primeros {t} s?"
    return Q("mru", "Caída libre", p, opts(f"{5*t*t} m", [f"{10*t} m", f"{10*t*t} m", f"{5*t} m"], lambda k: f"{5*t*t+5*k} m"), f"h = ½ · g · t² = 5 · {t}² = <b>{5*t*t} m</b>.")

def f_a_fm(r):
    m = r.choice([2, 4, 5, 10, 20, 50]); F = r.choice([10, 20, 40, 50, 100, 200])
    a = F / m
    if not float(a).is_integer() and round(a, 1) != a: raise ValueError
    p = f"En un laboratorio, un carro de {m} kg es tirado por una cuerda que le aplica una fuerza neta de {F} N sobre una pista sin roce. ¿Qué aceleración adquiere?"
    return Q("newton", "Segunda ley", p, opts(f"{fnum(a)} m/s²", [f"{fnum(F*m)} m/s²", f"{fnum(m/F, 2)} m/s²", f"{fnum(F-m)} m/s²"], lambda k: f"{fnum(a+k)} m/s²"),
             f"a = F / m = {F} / {m} = <b>{fnum(a)} m/s²</b>.")

def f_peso(r):
    m = r.choice([3, 5, 12, 45, 60, 70, 80])
    p = f"¿Cuál es el peso de un cuerpo de {m} kg en la superficie de la Tierra? (usa g = 10 m/s²)"
    return Q("newton", "Peso", p, opts(f"{10*m} N", [f"{m} N", f"{fnum(m/10)} N", f"{m+10} N"]), f"P = m · g = {m} · 10 = <b>{10*m} N</b>. Ojo: la masa ({m} kg) no cambia; el peso depende de g.")

def f_neta(r):
    F1 = r.choice([20, 30, 40, 50, 60]); F2_ = r.choice([10, 15, 20, 25])
    if F1 == F2_: raise ValueError
    if r.random() < 0.5:
        p = f"Dos personas empujan una caja en el mismo sentido con fuerzas de {F1} N y {F2_} N. ¿Cuál es la fuerza neta sobre la caja (sin roce)?"
        c, w, ex = F1 + F2_, abs(F1 - F2_), f"En el mismo sentido se suman: {F1} + {F2_} = <b>{F1+F2_} N</b>."
    else:
        p = f"Dos personas tiran de una cuerda en sentidos opuestos con fuerzas de {F1} N y {F2_} N. ¿Cuál es la fuerza neta sobre la cuerda?"
        c, w, ex = abs(F1 - F2_), F1 + F2_, f"En sentidos opuestos se restan: {F1} − {F2_} = <b>{abs(F1-F2_)} N</b>, hacia el lado de la fuerza mayor."
    return Q("newton", "Fuerza neta", p, opts(f"{c} N", [f"{w} N", f"{F1*F2_} N", "0 N"]), ex)

def f_hooke(r):
    k = r.choice([50, 100, 200, 250, 400, 500]); x = r.choice([0.02, 0.05, 0.1, 0.2, 0.25])
    F = k * x
    tipo = r.choice(["F", "x"])
    if tipo == "F":
        p = f"El resorte de una balanza de feria tiene constante {k} N/m. Al colgarle una bolsa de fruta se estira {fnum(x)} m. ¿Qué fuerza ejerce el resorte?"
        return Q("fuerzas", "Ley de Hooke", p, opts(f"{fnum(F)} N", [f"{fnum(k/x)} N", f"{fnum(x/k, 4)} N", f"{fnum(k+x)} N"]), f"F = k · x = {k} · {fnum(x)} = <b>{fnum(F)} N</b>.")
    p = f"Al colgar un peso de {fnum(F)} N de un resorte de constante {k} N/m, ¿cuánto se estira el resorte?"
    return Q("fuerzas", "Ley de Hooke", p, opts(f"{fnum(x)} m", [f"{fnum(F*k)} m", f"{fnum(k/F, 2)} m", f"{fnum(x*10)} m"]), f"x = F / k = {fnum(F)} / {k} = <b>{fnum(x)} m</b>.")

def f_roce(r):
    m = r.choice([2, 4, 5, 10, 20]); mu = r.choice([0.1, 0.2, 0.25, 0.3, 0.5])
    N = 10 * m; Fr = mu * N
    p = f"Un bloque de {m} kg se desliza sobre una superficie horizontal con coeficiente de roce cinético {fnum(mu)}. ¿Cuál es la fuerza de roce? (g = 10 m/s²)"
    return Q("fuerzas", "Roce", p, opts(f"{fnum(Fr)} N", [f"{fnum(mu*m)} N", f"{fnum(N)} N", f"{fnum(N/mu)} N"]), f"N = m·g = {N} N. F<sub>r</sub> = μ · N = {fnum(mu)} · {N} = <b>{fnum(Fr)} N</b>.")

def f_corriente(r):
    V = r.choice([6, 9, 12, 24, 220]); R = r.choice([2, 3, 4, 6, 10, 20, 50, 100])
    I = V / R
    if round(I, 2) != I: raise ValueError
    p = f"En un circuito de prueba, un estudiante conecta una resistencia de {R} Ω a una fuente de {V} V. ¿Qué corriente debería marcar el amperímetro?"
    return Q("circuitos", "Ley de Ohm", p, opts(f"{fnum(I)} A", [f"{fnum(V*R)} A", f"{fnum(R/V, 2)} A", f"{fnum(V+R)} A"]), f"I = V / R = {V} / {R} = <b>{fnum(I)} A</b>.")

def f_serie_i(r):
    V = r.choice([6, 12, 24, 36]); R1 = r.choice([2, 3, 4, 6, 8]); R2 = r.choice([2, 4, 6, 10, 12])
    I = V / (R1 + R2)
    if round(I, 2) != I: raise ValueError
    p = f"Dos resistencias de {R1} Ω y {R2} Ω se conectan en serie a una batería de {V} V. ¿Qué corriente circula por el circuito?"
    return Q("circuitos", "Circuito en serie", p, opts(f"{fnum(I)} A", [f"{fnum(V/R1 + V/R2, 2)} A", f"{fnum(V/R1, 2)} A", f"{fnum(V*(R1+R2))} A"]), f"En serie, R = {R1} + {R2} = {R1+R2} Ω. I = {V} / {R1+R2} = <b>{fnum(I)} A</b>.")

def f_ip(r):
    P = r.choice([440, 660, 1100, 2200, 110]); V = 220
    I = P / V
    p = f"Para saber si un enchufe soporta un artefacto, se calcula la corriente que consume. Si el artefacto es de {P} W y la red es de {V} V, ¿qué corriente consume?"
    return Q("potencia", "Potencia eléctrica", p, opts(f"{fnum(I)} A", [f"{fnum(P*V)} A", f"{fnum(V/P, 2)} A", f"{fnum(P-V)} A"]), f"P = V · I → I = P / V = {P} / {V} = <b>{fnum(I)} A</b>.")

def f_kwh(r):
    P = r.choice([100, 500, 1000, 1500, 2000]); h = r.choice([2, 3, 4, 5, 10])
    E = P * h / 1000
    p = f"Una familia deja encendida una estufa eléctrica de {fnum(P)} W durante {h} horas en una noche fría. ¿Cuánta energía consume, en kWh?"
    return Q("potencia", "Energía eléctrica", p, opts(f"{fnum(E)} kWh", [f"{fnum(P*h)} kWh", f"{fnum(P/h)} kWh", f"{fnum(E*60)} kWh"]), f"E = P · t = {fnum(P/1000)} kW · {h} h = <b>{fnum(E)} kWh</b>.")

def f_costo(r):
    P = r.choice([1000, 1500, 2000]); h = r.choice([2, 4, 5]); dias = r.choice([10, 20, 30]); precio = r.choice([150, 200, 250])
    E = P * h * dias / 1000; C = E * precio
    p = f"Un hervidor de {fnum(P)} W se usa {h} horas al día durante {dias} días. Si el kWh cuesta {money(precio)}, ¿cuánto cuesta esa energía?"
    return Q("potencia", "Costo de la energía", p, opts(money(C), [money(P*h*dias*precio), money(E), money(C/dias)]), f"E = {fnum(P/1000)} kW · {h} h · {dias} días = {fnum(E)} kWh. Costo = {fnum(E)} · {money(precio)} = <b>{money(C)}</b>.")

# ============================ QUÍMICA ============================
MA = {"H": 1, "C": 12, "N": 14, "O": 16, "Na": 23, "Mg": 24, "S": 32, "Cl": 35.5, "K": 39, "Ca": 40}
FORM = {"H2O": {"H": 2, "O": 1}, "CO2": {"C": 1, "O": 2}, "NaCl": {"Na": 1, "Cl": 1}, "CH4": {"C": 1, "H": 4}, "NH3": {"N": 1, "H": 3},
        "H2SO4": {"H": 2, "S": 1, "O": 4}, "CaCO3": {"Ca": 1, "C": 1, "O": 3}, "NaOH": {"Na": 1, "O": 1, "H": 1}, "C6H12O6": {"C": 6, "H": 12, "O": 6},
        "MgO": {"Mg": 1, "O": 1}, "KCl": {"K": 1, "Cl": 1}, "HCl": {"H": 1, "Cl": 1}, "C2H6O": {"C": 2, "H": 6, "O": 1}, "O2": {"O": 2}, "N2": {"N": 2}}
masa = lambda f: sum(MA[e] * n for e, n in FORM[f].items())
# Solo van como subíndice los números pegados a un elemento o paréntesis; el coeficiente (delante de la fórmula) queda normal.
fs = lambda f: re.sub(r"(?<=[A-Za-z)])\d+", lambda m: m.group().translate(SUB), f)
TABLA = lambda f: "(" + ", ".join(f"{e} = {fnum(MA[e])}" for e in FORM[f]) + " g/mol)"

def q_masamolar(r):
    f = r.choice(list(FORM)); M = masa(f); sin = sum(MA[e] for e in FORM[f])
    p = f"Para preparar una disolución en el laboratorio, un estudiante necesita la masa molar del {fs(f)}. ¿Cuál es? {TABLA(f)}"
    return Q("mol", "Masa molar", p, opts(f"{fnum(M)} g/mol", [f"{fnum(sin)} g/mol", f"{fnum(M*2)} g/mol", f"{fnum(M+16)} g/mol"], lambda k: f"{fnum(M+k)} g/mol"),
             "Se suma la masa de cada átomo según su subíndice: " + " + ".join(f"{n}·{fnum(MA[e])}" for e, n in FORM[f].items()) + f" = <b>{fnum(M)} g/mol</b>.")

def q_moles(r):
    f = r.choice(["H2O", "CO2", "NaCl", "CH4", "NaOH", "CaCO3", "O2", "MgO"]); M = masa(f); n = r.choice([0.5, 2, 3, 4, 5])
    m = n * M
    p = f"Un frasco de laboratorio contiene {fnum(m)} g de {fs(f)}. ¿Cuántos moles de la sustancia hay en el frasco? (masa molar {fnum(M)} g/mol)"
    return Q("mol", "Moles", p, opts(f"{fnum(n)} mol", [f"{fnum(m*M)} mol", f"{fnum(M/m, 3)} mol", f"{fnum(n*2)} mol"]), f"n = m / M = {fnum(m)} / {fnum(M)} = <b>{fnum(n)} mol</b>.")

def q_particulas(r):
    n = r.choice([0.5, 2, 3, 5]); f = r.choice(["H2O", "CO2", "CH4", "NH3"])
    N = n * 6.02
    exp = 23
    while N >= 10: N /= 10; exp += 1
    c = f"{fnum(N, 3)} · 10<sup>{exp}</sup> moléculas"
    p = f"¿Cuántas moléculas hay en {fnum(n)} mol de {fs(f)}? (N<sub>A</sub> = 6,02 · 10<sup>23</sup>)"
    return Q("mol", "Número de Avogadro", p, opts(c, [f"{fnum(n)} moléculas", f"{fnum(6.02/n, 3)} · 10<sup>23</sup> moléculas", f"{fnum(n*6.02, 3)} · 10<sup>−23</sup> moléculas"]), f"N = n · N<sub>A</sub> = {fnum(n)} · 6,02 · 10<sup>23</sup> = <b>{c}</b>.")

def q_porcentaje(r):
    f = r.choice(["H2O", "CO2", "CH4", "CaCO3", "MgO", "NaOH", "NH3", "NaCl"]); e = r.choice(list(FORM[f]))
    M = masa(f); pe = MA[e] * FORM[f][e] * 100 / M
    p = f"Un laboratorio analiza una muestra pura de {fs(f)} para saber qué parte de su masa corresponde a {e}. ¿Qué porcentaje en masa de {e} tiene? {TABLA(f)}"
    return Q("formulas", "Composición porcentual", p, opts(f"{fnum(pe, 1)}%", [f"{fnum(MA[e]*100/M, 1)}%" if FORM[f][e] > 1 else f"{fnum(100-pe, 1)}%", f"{fnum(100/len(FORM[f]), 1)}%", f"{fnum(MA[e], 1)}%"], lambda k: f"{fnum(pe+5*k, 1)}%"),
             f"% {e} = masa de {e} en la fórmula / masa molar · 100 = {fnum(MA[e]*FORM[f][e])} / {fnum(M)} · 100 = <b>{fnum(pe, 1)}%</b>.")

def q_lavoisier(r):
    a = r.choice([12, 24, 40, 56, 100]); b = r.choice([16, 32, 48, 64]); c = a + b
    p = f"En una reacción, {a} g de un reactivo A reaccionan completamente con un reactivo B y se forman {c} g de un único producto. ¿Cuántos gramos de B reaccionaron?"
    return Q("leyes", "Conservación de la masa", p, opts(f"{b} g", [f"{c} g", f"{a} g", f"{c + a} g"], lambda k: f"{b+4*k} g"), f"Por la conservación de la masa: m<sub>A</sub> + m<sub>B</sub> = m<sub>producto</sub> → {a} + m<sub>B</sub> = {c} → m<sub>B</sub> = <b>{b} g</b>.")

def q_proust(r):
    k = r.choice([2, 3, 5, 0.5, 4]); h = 2 * k; o = 16 * k
    p = f"En el agua, 2 g de hidrógeno se combinan siempre con 16 g de oxígeno. ¿Cuántos gramos de oxígeno se combinan con {fnum(h)} g de hidrógeno?"
    return Q("leyes", "Proporciones definidas", p, opts(f"{fnum(o)} g", [f"{fnum(h*8*2)} g", f"{fnum(16+h)} g", f"{fnum(16/h, 2)} g"], lambda k2: f"{fnum(o+k2)} g"), f"La proporción es 2 : 16 = 1 : 8. Con {fnum(h)} g de H: {fnum(h)} · 8 = <b>{fnum(o)} g de O</b>.")

REAC = [("N2 + 3 H2 → 2 NH3", "H2", 3, "NH3", 2), ("2 H2 + O2 → 2 H2O", "O2", 1, "H2O", 2), ("CH4 + 2 O2 → CO2 + 2 H2O", "CH4", 1, "H2O", 2),
        ("C3H8 + 5 O2 → 3 CO2 + 4 H2O", "C3H8", 1, "CO2", 3), ("2 Na + Cl2 → 2 NaCl", "Cl2", 1, "NaCl", 2), ("CaCO3 → CaO + CO2", "CaCO3", 1, "CO2", 1),
        ("2 Mg + O2 → 2 MgO", "Mg", 2, "MgO", 2), ("C3H8 + 5 O2 → 3 CO2 + 4 H2O", "O2", 5, "H2O", 4)]
def q_esteq(r):
    eq, re_, cr, pr, cp = r.choice(REAC); n = r.choice([2, 3, 4, 6, 10, 15])
    x = n * cp / cr
    if round(x, 2) != x: raise ValueError
    p = f"Según la ecuación balanceada {fs(eq)}, ¿cuántos moles de {fs(pr)} se forman a partir de {n} mol de {fs(re_)} (con suficiente cantidad de los demás reactivos)?"
    return Q("mol", "Estequiometría", p, opts(f"{fnum(x)} mol", [f"{fnum(n)} mol" if x != n else f"{fnum(n*2)} mol", f"{fnum(n*cr/cp, 2)} mol", f"{fnum(n*cp*cr)} mol"], lambda k: f"{fnum(x+k)} mol"),
             f"La proporción es {cr} mol de {fs(re_)} : {cp} mol de {fs(pr)}. Con {n} mol: {n} · {cp}/{cr} = <b>{fnum(x)} mol</b>.")

def q_mm(r):
    s, a = r.choice([(10, 90), (20, 80), (25, 75), (5, 45), (15, 135), (30, 70), (40, 160), (12, 88)])
    pc = s * 100 / (s + a)
    p = f"Se disuelven {s} g de azúcar en {a} g de agua. ¿Cuál es el porcentaje masa/masa (% m/m) de la disolución?"
    return Q("concentracion", "% masa/masa", p, opts(f"{fnum(pc, 1)}% m/m", [f"{fnum(s*100/a, 1)}% m/m", f"{fnum(a*100/(s+a), 1)}% m/m", f"{s}% m/m" if s != pc else f"{fnum(pc*2,1)}% m/m"]),
             f"% m/m = masa de soluto / masa de disolución · 100 = {s} / ({s} + {a}) · 100 = <b>{fnum(pc, 1)}%</b>. Ojo: se divide por la masa de la <b>disolución</b>, no solo del agua.")

def q_molar_m(r):
    f, M = r.choice([("NaOH", 40), ("NaCl", 58.5), ("KCl", 74.5), ("C6H12O6", 180)]); n = r.choice([0.1, 0.2, 0.5, 1, 2]); V = r.choice([0.25, 0.5, 1, 2])
    m = n * M; C = n / V
    if round(m, 2) != m: raise ValueError
    p = f"Se disuelven {fnum(m)} g de {fs(f)} (masa molar {fnum(M)} g/mol) en agua hasta completar {fnum(V)} L de disolución. ¿Cuál es su molaridad?"
    return Q("concentracion", "Molaridad", p, opts(f"{fnum(C, 3)} M", [f"{fnum(m/V, 2)} M", f"{fnum(n, 3)} M" if n != C else f"{fnum(n*2, 3)} M", f"{fnum(n*V, 3)} M"], lambda k: f"{fnum(C+0.1*k, 3)} M"),
             f"n = {fnum(m)} / {fnum(M)} = {fnum(n)} mol. M = n / V = {fnum(n)} / {fnum(V)} = <b>{fnum(C, 3)} M</b>.")

def q_dil_v(r):
    C1 = r.choice([2, 4, 5, 6, 10]); C2 = r.choice([0.5, 1, 2]); V2 = r.choice([100, 200, 250, 500, 1000])
    if C2 >= C1: raise ValueError
    V1 = C2 * V2 / C1
    if round(V1, 1) != V1: raise ValueError
    if r.random() < 0.5:
        p = f"¿Qué volumen de una disolución {C1} M se necesita para preparar {V2} mL de disolución {fnum(C2)} M?"
        return Q("dilucion", "Dilución", p, opts(f"{fnum(V1)} mL", [f"{fnum(C1*V2/C2)} mL", f"{fnum(V2-V1)} mL", f"{fnum(V2/C1)} mL" if V2/C1 != V1 else f"{fnum(V1*2)} mL"]), f"C₁·V₁ = C₂·V₂ → V₁ = {fnum(C2)} · {V2} / {C1} = <b>{fnum(V1)} mL</b>.")
    p = f"Se toman {fnum(V1)} mL de una disolución {C1} M y se diluyen hasta {fnum(C2)} M. ¿Cuánta agua hay que agregar?"
    return Q("dilucion", "Dilución", p, opts(f"{fnum(V2-V1)} mL", [f"{fnum(V2)} mL", f"{fnum(V1)} mL", f"{fnum(V2+V1)} mL"]), f"V₂ = {C1} · {fnum(V1)} / {fnum(C2)} = {V2} mL. Agua a agregar: {V2} − {fnum(V1)} = <b>{fnum(V2-V1)} mL</b>.")

IONES = [("Na", 11, 1), ("Mg", 12, 2), ("Al", 13, 3), ("Cl", 17, -1), ("O", 8, -2), ("Ca", 20, 2), ("K", 19, 1), ("S", 16, -2), ("F", 9, -1)]
def q_ion(r):
    el, Z, q = r.choice(IONES); e = Z - q
    carga = (f"{abs(q) if abs(q) > 1 else ''}{'+' if q > 0 else '−'}")
    p = f"En el agua de mar hay iones {el}<sup>{carga}</sup>, que se forman a partir de átomos con Z = {Z}. ¿Cuántos electrones tiene cada ion?"
    return Q("atomo", "Iones", p, opts(str(e), [str(Z), str(Z + q), str(Z + 2 * q) if Z + 2 * q != e else str(Z + 3)], lambda k: str(e + k + 1)),
             f"El ion {'perdió' if q > 0 else 'ganó'} {abs(q)} {'electrones' if abs(q) > 1 else 'electrón'}: {Z} {'−' if q > 0 else '+'} {abs(q)} = <b>{e} electrones</b>. Los protones siguen siendo {Z}.")

ISO = [("C", 6, 12, 14), ("O", 8, 16, 18), ("Cl", 17, 35, 37), ("H", 1, 1, 3), ("U", 92, 235, 238), ("N", 7, 14, 15)]
def q_isotopo(r):
    el, Z, A1, A2 = r.choice(ISO); A = r.choice([A1, A2])
    p = f"Para estudiar muestras antiguas y el ambiente se usa el isótopo {el}-{A}, cuyo número atómico es {Z}. ¿Cuántos neutrones tiene su núcleo?"
    return Q("atomo", "Isótopos", p, opts(str(A - Z), [str(A), str(Z), str(A + Z)], lambda k: str(A - Z + k)), f"Neutrones = A − Z = {A} − {Z} = <b>{A-Z}</b>.")

PREF = {2: "et", 3: "prop", 4: "but", 5: "pent", 6: "hex", 7: "hept", 8: "oct"}
def q_formula_hc(r):
    n = r.randint(2, 8); tipo = r.choice(["eno", "ino"])
    H = 2 * n if tipo == "eno" else 2 * n - 2
    nombre = PREF[n] + tipo
    c = f"C{n}H{H}".translate(SUB)
    p = f"En la industria del plástico se usa el {nombre}, un {'alqueno' if tipo=='eno' else 'alquino'} de cadena abierta con un solo enlace {'doble' if tipo=='eno' else 'triple'}. ¿Cuál es su fórmula molecular?"
    return Q("hidrocarburos", "Fórmula de hidrocarburos", p, opts(c, [f"C{n}H{2*n+2}".translate(SUB), f"C{n}H{2*n-2 if tipo=='eno' else 2*n}".translate(SUB), f"C{n}H{n}".translate(SUB)]),
             f"Alcanos: CₙH₂ₙ₊₂; <b>alquenos: CₙH₂ₙ</b>; <b>alquinos: CₙH₂ₙ₋₂</b>. Con n = {n}: <b>{c}</b>.")

def q_nombre_hc(r):
    n = r.randint(3, 8); tipo = r.choice(["ano", "eno", "ino"])
    H = {"ano": 2 * n + 2, "eno": 2 * n, "ino": 2 * n - 2}[tipo]
    c = PREF[n] + tipo
    ds = [PREF[n] + t for t in ("ano", "eno", "ino") if t != tipo] + [PREF[n + 1 if n < 8 else n - 1] + tipo]
    p = f"Un hidrocarburo de cadena abierta y sin ramificaciones tiene fórmula {f'C{n}H{H}'.translate(SUB)} y a lo más un enlace múltiple. ¿Cuál es su nombre?"
    return Q("hidrocarburos", "Nomenclatura", p, opts(c, ds), f"{n} carbonos → prefijo <b>{PREF[n]}-</b>. H = {H} corresponde a {'CₙH₂ₙ₊₂ (alcano, -ano)' if tipo=='ano' else 'CₙH₂ₙ (alqueno, -eno)' if tipo=='eno' else 'CₙH₂ₙ₋₂ (alquino, -ino)'}: <b>{c}</b>.")

def build():
    fis = hand(F2, "Física")
    fis += gen(f_periodo, 4, "f2-per") + gen(f_lambda, 5, "f2-lam") + gen(f_oscil, 4, "f2-osc") + gen(f_eco, 4, "f2-eco")
    fis += gen(f_espejo, 3, "f2-esp") + gen(f_indice, 4, "f2-ind")
    fis += gen(f_rapidez, 4, "f2-rap") + gen(f_kmh, 4, "f2-kmh") + gen(f_desplaz, 4, "f2-des") + gen(f_relativa, 4, "f2-rel")
    fis += gen(f_encuentro, 4, "f2-enc") + gen(f_mrua_d, 4, "f2-mrua") + gen(f_acel, 4, "f2-ace") + gen(f_caida, 6, "f2-cai")
    fis += gen(f_a_fm, 4, "f2-afm") + gen(f_peso, 3, "f2-pes") + gen(f_neta, 4, "f2-net")
    fis += gen(f_hooke, 6, "f2-hoo") + gen(f_roce, 4, "f2-roc")
    fis += gen(f_corriente, 5, "f2-cor") + gen(f_serie_i, 4, "f2-ser") + gen(f_ip, 3, "f2-ip") + gen(f_kwh, 4, "f2-kwh") + gen(f_costo, 3, "f2-cos")
    qui = hand(Q2, "Química")
    qui += gen(q_masamolar, 9, "q2-mm") + gen(q_moles, 6, "q2-mol") + gen(q_particulas, 4, "q2-par") + gen(q_porcentaje, 9, "q2-por")
    qui += gen(q_lavoisier, 4, "q2-lav") + gen(q_proust, 4, "q2-pro") + gen(q_esteq, 9, "q2-est")
    qui += gen(q_mm, 6, "q2-pmm") + gen(q_molar_m, 6, "q2-mol2") + gen(q_dil_v, 6, "q2-dil")
    qui += gen(q_ion, 7, "q2-ion") + gen(q_isotopo, 5, "q2-iso") + gen(q_formula_hc, 6, "q2-fhc") + gen(q_nombre_hc, 6, "q2-nhc")
    for lst in (fis, qui):
        seen = set()
        for q in lst:
            assert q["p"] not in seen, q["p"]; seen.add(q["p"])
    return {"fis": fis, "qui": qui}
