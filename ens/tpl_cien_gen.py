"""Plantillas para "Crea tu ensayo" de Física, Química y Biología: problemas con números y
afirmaciones verdaderas/falsas (I, II y III) armadas desde un banco de hechos revisados."""
from fractions import Fraction as Fr
from lib import fnum, opts, Q, combo_q, table

def _ok(r, lst): return r.choice(lst)

# ------------------------------------------------------------------ FÍSICA (números)
def f_onda(r):
    f = r.choice([2, 4, 5, 10, 20, 25, 50]); lam = r.choice([0.5, 1, 2, 3, 4, 5, 8, 10])
    v = f * lam; ctx = r.choice(["Un estudiante sacude una cuerda", "En un experimento con una cubeta de ondas, un vibrador genera ondas",
                                 "Un parlante emite un sonido de prueba y un sensor registra las ondas"])
    p = (f"{ctx} con una frecuencia de {f} Hz. Se mide que la distancia entre dos crestas consecutivas es {fnum(lam)} m. "
         "¿Cuál es la rapidez de propagación de la onda?")
    o = opts(f"{fnum(v)} m/s", [f"{fnum(Fr(f)/Fr(str(lam)))} m/s", f"{fnum(Fr(str(lam))/f)} m/s", f"{fnum(f+lam)} m/s"], lambda k: f"{fnum(v*(k+1))} m/s")
    return Q("ondas", "Rapidez de una onda", p, o, f"La distancia entre crestas es la longitud de onda. v = λ · f = {fnum(lam)} · {f} = <b>{fnum(v)} m/s</b>.")

def f_periodo(r):
    n = r.choice([10, 20, 30, 40, 60]); t = r.choice([2, 4, 5, 10, 20])
    while Fr(n, t).denominator != 1 and Fr(t, n).denominator > 20: t = r.choice([2, 4, 5, 10])
    fq = Fr(n, t); T = Fr(t, n)
    p = (f"Una boya en el mar sube y baja {n} veces en {t} segundos por el paso de las olas. ¿Cuál es el período de la oscilación?")
    o = opts(f"{fnum(T, 3)} s", [f"{fnum(fq, 3)} s", f"{n*t} s", f"{fnum(T*2, 3)} s"], lambda k: f"{fnum(T*(k+2),3)} s")
    return Q("ondas", "Período y frecuencia", p, o, f"Frecuencia: {n} oscilaciones / {t} s = {fnum(fq,3)} Hz. Período = 1/f = <b>{fnum(T,3)} s</b>.")

def f_eco(r):
    t = r.choice([0.4, 0.6, 0.8, 1, 1.2, 1.5, 2]); v = 340
    d = Fr(str(t)) * v / 2
    p = (f"Un excursionista grita frente a un cerro y escucha el eco {fnum(t)} s después. Si el sonido viaja a 340 m/s en el aire, "
         "¿a qué distancia está el cerro?")
    o = opts(f"{fnum(d)} m", [f"{fnum(d*2)} m", f"{fnum(Fr(v)/Fr(str(t)))} m", f"{fnum(d/2)} m"], lambda k: f"{fnum(d+10*k)} m")
    return Q("ondas", "Eco", p, o, f"El sonido va y vuelve: recorre 340 · {fnum(t)} = {fnum(d*2)} m en total. La distancia al cerro es la mitad: <b>{fnum(d)} m</b>.")

def f_mru(r):
    v = r.choice([15, 20, 25, 30, 40, 60, 80, 90]); t = r.choice([2, 3, 4, 5, 1.5, 2.5])
    d = Fr(v) * Fr(str(t)); who = r.choice(["Un bus interurbano", "Un tren", "Un ciclista profesional", "Un camión"])
    unit = "km/h"; tu = "h"
    if who == "Un ciclista profesional": v = r.choice([20, 25, 30, 40]); d = Fr(v) * Fr(str(t))
    p = f"{who} avanza con rapidez constante de {v} {unit} durante {fnum(t)} {tu}. ¿Qué distancia recorre?"
    o = opts(f"{fnum(d)} km", [f"{fnum(Fr(v)/Fr(str(t)),2)} km", f"{fnum(v+Fr(str(t)))} km", f"{fnum(d*2)} km"], lambda k: f"{fnum(d+5*k)} km")
    return Q("mru", "Movimiento rectilíneo uniforme", p, o, f"En MRU, d = v · t = {v} · {fnum(t)} = <b>{fnum(d)} km</b>.")

def f_mru_tiempo(r):
    d = r.choice([120, 180, 240, 300, 360, 450, 600]); v = r.choice([60, 80, 90, 100, 120])
    t = Fr(d, v)
    p = (f"Una familia viaja {d} km por la carretera a una rapidez media de {v} km/h. ¿Cuánto tiempo dura el viaje?")
    hh = int(t); mm = int((t - hh) * 60)
    s = f"{hh} h" + (f" {mm} min" if mm else "")
    o = opts(s, [f"{fnum(Fr(v,d)*60,1)} min", f"{fnum(t+1)} h", f"{hh} h {30 if mm != 30 else 15} min"], lambda k: f"{hh+k} h")
    return Q("mru", "Tiempo de viaje", p, o, f"t = d / v = {d} / {v} = {fnum(t,3)} h = <b>{s}</b>.")

def f_acel(r):
    v0 = r.choice([0, 0, 5, 10]); a = r.choice([2, 3, 4, 5]); t = r.choice([3, 4, 5, 6, 8, 10])
    vf = v0 + a * t
    p = (f"Un auto parte {'desde el reposo' if v0 == 0 else f'con una rapidez de {v0} m/s'} y acelera de manera constante a {a} m/s² durante {t} s. "
         "¿Qué rapidez alcanza al final?")
    o = opts(f"{vf} m/s", [f"{a*t*t} m/s", f"{v0+a+t} m/s", f"{Fr(a*t*t,2)+v0} m/s"], lambda k: f"{vf+2*k} m/s")
    return Q("movimiento", "Movimiento acelerado", p, o, f"v = v₀ + a·t = {v0} + {a}·{t} = <b>{vf} m/s</b>.")

def f_acel_calc(r):
    dv = r.choice([10, 12, 15, 20, 24, 30]); t = r.choice([2, 3, 4, 5, 6])
    while dv % t: t = r.choice([2, 3, 4, 5, 6])
    a = dv // t
    p = (f"Un motociclista que estaba detenido en un semáforo alcanza {dv} m/s en {t} s. ¿Cuál es su aceleración media?")
    o = opts(f"{a} m/s²", [f"{dv*t} m/s²", f"{dv+t} m/s²", f"{fnum(Fr(t,dv),2)} m/s²"], lambda k: f"{a+k} m/s²")
    return Q("movimiento", "Aceleración", p, o, f"a = Δv / Δt = {dv} / {t} = <b>{a} m/s²</b>.")

def f_newton(r):
    m = r.choice([2, 4, 5, 10, 20, 50, 80]); a = r.choice([0.5, 1, 2, 3, 4])
    F = Fr(m) * Fr(str(a)); ctx = r.choice(["un carro de supermercado", "una caja sobre una superficie sin roce", "un trineo sobre hielo"])
    p = f"Se empuja {ctx} de {m} kg y adquiere una aceleración de {fnum(a)} m/s². ¿Qué fuerza neta actúa sobre él?"
    o = opts(f"{fnum(F)} N", [f"{fnum(Fr(m)/Fr(str(a)))} N", f"{fnum(m+Fr(str(a)))} N", f"{fnum(F*10)} N"], lambda k: f"{fnum(F+k)} N")
    return Q("newton", "Segunda ley de Newton", p, o, f"F = m · a = {m} · {fnum(a)} = <b>{fnum(F)} N</b>.")

def f_newton_a(r):
    F = r.choice([20, 30, 40, 60, 100, 120]); m = r.choice([2, 4, 5, 10, 20])
    a = Fr(F, m)
    p = (f"Dos estudiantes tiran de un carro de {m} kg con una fuerza neta de {F} N, en línea recta. ¿Qué aceleración tiene el carro?")
    o = opts(f"{fnum(a)} m/s²", [f"{F*m} m/s²", f"{fnum(Fr(m,F),2)} m/s²", f"{F-m} m/s²"], lambda k: f"{fnum(a+k)} m/s²")
    return Q("newton", "Segunda ley de Newton", p, o, f"a = F / m = {F} / {m} = <b>{fnum(a)} m/s²</b>.")

def f_peso(r):
    m = r.choice([2, 5, 10, 40, 50, 60, 70]); g = r.choice([("la Luna", 1.6), ("Marte", 3.7), ("la Tierra", 10)])
    W = Fr(m) * Fr(str(g[1]))
    p = (f"Un instrumento científico tiene una masa de {m} kg. Si en {g[0]} la aceleración de gravedad es {fnum(g[1])} m/s², ¿cuál es su peso allí?")
    o = opts(f"{fnum(W)} N", [f"{m} N", f"{m} kg", f"{fnum(Fr(m)/Fr(str(g[1])),2)} N"], lambda k: f"{fnum(W+k)} N")
    return Q("fuerzas", "Masa y peso", p, o, f"El peso es P = m · g = {m} · {fnum(g[1])} = <b>{fnum(W)} N</b>. La masa ({m} kg) no cambia de un lugar a otro.")

def f_resorte(r):
    k = r.choice([50, 100, 200, 250, 400, 500]); x = r.choice([0.02, 0.04, 0.05, 0.1, 0.2])
    F = Fr(k) * Fr(str(x))
    p = (f"Un resorte de constante elástica {k} N/m se estira {fnum(x)} m al colgarle un objeto. Según la ley de Hooke, ¿qué fuerza ejerce el resorte?")
    o = opts(f"{fnum(F)} N", [f"{fnum(Fr(k)/Fr(str(x)))} N", f"{fnum(k+Fr(str(x)))} N", f"{fnum(F*10)} N"], lambda k_: f"{fnum(F+k_)} N")
    return Q("fuerzas", "Ley de Hooke", p, o, f"F = k · x = {k} · {fnum(x)} = <b>{fnum(F)} N</b>.")

def f_ohm(r):
    V = r.choice([6, 9, 12, 24, 220]); R = r.choice([2, 3, 4, 6, 10, 20, 50, 100])
    I = Fr(V, R)
    if I.denominator > 10: R = r.choice([2, 3, 4, 6]); I = Fr(V, R)
    p = f"Una resistencia de {R} Ω se conecta a una fuente de {V} V. Según la ley de Ohm, ¿qué intensidad de corriente circula por ella?"
    o = opts(f"{fnum(I,2)} A", [f"{V*R} A", f"{fnum(Fr(R,V),2)} A", f"{V+R} A"], lambda k: f"{fnum(I+k,2)} A")
    return Q("circuitos", "Ley de Ohm", p, o, f"I = V / R = {V} / {R} = <b>{fnum(I,2)} A</b>.")

def f_serie(r):
    rs = [r.choice([2, 3, 4, 5, 6, 10]) for _ in range(r.choice([2, 3]))]
    tot = sum(rs); V = tot * r.choice([1, 2, 3])
    p = (f"En un circuito se conectan en serie resistencias de {', '.join(map(str, rs[:-1]))} y {rs[-1]} Ω a una batería de {V} V. "
         "¿Qué corriente circula por el circuito?")
    par = 1 / sum(Fr(1, x) for x in rs)
    o = opts(f"{fnum(Fr(V,tot),2)} A", [f"{fnum(Fr(V)/par,2)} A", f"{V*tot} A", f"{fnum(Fr(V,max(rs)),2)} A"], lambda k: f"{fnum(Fr(V,tot)+k,2)} A")
    return Q("circuitos", "Resistencias en serie", p, o, f"En serie se suman: R = {' + '.join(map(str, rs))} = {tot} Ω. I = {V} / {tot} = <b>{fnum(Fr(V,tot),2)} A</b>.")

def f_potencia(r):
    P = r.choice([100, 500, 800, 1000, 1500, 2000]); h = r.choice([1, 2, 3, 4, 5]); dias = r.choice([10, 20, 30])
    kwh = Fr(P * h * dias, 1000); precio = r.choice([150, 180, 200])
    cost = kwh * precio
    ap = {100: "un televisor", 500: "un computador gamer", 800: "un microondas", 1000: "una plancha", 1500: "un hervidor", 2000: "una estufa eléctrica"}[P]
    p = (f"En una casa se usa {ap} de {P} W durante {h} h al día, por {dias} días. Si el kWh cuesta ${precio}, ¿cuánto cuesta esa energía?")
    o = opts(f"${fnum(cost)}", [f"${fnum(cost*1000)}", f"${fnum(Fr(P*h,1000)*precio)}", f"${fnum(cost/ h)}"], lambda k: f"${fnum(cost+100*k)}")
    return Q("potencia", "Energía eléctrica y costo", p, o, f"E = P · t = {fnum(Fr(P,1000))} kW · {h*dias} h = {fnum(kwh)} kWh. Costo: {fnum(kwh)} · ${precio} = <b>${fnum(cost)}</b>.")

def f_pot_vi(r):
    V = r.choice([12, 110, 220]); I = r.choice([0.5, 1, 2, 5, 10])
    P = Fr(V) * Fr(str(I))
    p = f"Un artefacto conectado a {V} V consume una corriente de {fnum(I)} A. ¿Cuál es su potencia eléctrica?"
    o = opts(f"{fnum(P)} W", [f"{fnum(Fr(V)/Fr(str(I)))} W", f"{fnum(V+Fr(str(I)))} W", f"{fnum(P/10)} W"], lambda k: f"{fnum(P+10*k)} W")
    return Q("potencia", "Potencia eléctrica", p, o, f"P = V · I = {V} · {fnum(I)} = <b>{fnum(P)} W</b>.")

def f_espejo(r):
    d = r.choice([0.5, 1, 1.5, 2, 3])
    p = (f"Una persona se para a {fnum(d)} m de un espejo plano. ¿A qué distancia de la persona se forma su imagen?")
    o = opts(f"{fnum(Fr(str(d))*2)} m", [f"{fnum(d)} m", f"{fnum(Fr(str(d))/2)} m", f"{fnum(Fr(str(d))*4)} m"])
    return Q("optica", "Espejo plano", p, o, f"La imagen está {fnum(d)} m detrás del espejo, así que queda a {fnum(d)} + {fnum(d)} = <b>{fnum(Fr(str(d))*2)} m</b> de la persona.")

def f_luz(r):
    t = r.choice([8.3, 1.3, 4.2]); obj = {8.3: ("el Sol", "8,3 minutos"), 1.3: ("la Luna", "1,3 segundos"), 4.2: ("Próxima Centauri", "4,2 años")}[t]
    p = (f"La luz de {obj[0]} tarda alrededor de {obj[1]} en llegar a la Tierra. ¿Qué significa esto?")
    o = ["Que vemos ese astro como era hace ese tiempo", "Que ese astro está a esa distancia medida en kilómetros",
         "Que la luz viaja más rápido en el vacío que en el aire porque se acelera", "Que el astro emite luz solo cada cierto tiempo"]
    return Q("universo", "Distancias en el universo", p, o, "La luz viaja a una rapidez finita: lo que vemos salió del astro hace ese tiempo, así que lo vemos <b>como era en el pasado</b>.")

def f_sismo(r):
    d = r.choice([40, 60, 80, 120, 160]); vp = r.choice([6, 8]); vs = 4
    tp, ts = Fr(d, vp), Fr(d, vs)
    p = (f"Una estación sismológica está a {d} km del hipocentro de un sismo. Las ondas P viajan a {vp} km/s y las ondas S a {vs} km/s. "
         "¿Cuántos segundos después de las ondas P llegan las ondas S?")
    o = opts(f"{fnum(ts-tp,2)} s", [f"{fnum(ts,2)} s", f"{fnum(tp,2)} s", f"{fnum(ts+tp,2)} s"], lambda k: f"{fnum(ts-tp+k,2)} s")
    return Q("tierra", "Ondas sísmicas", p, o, f"P: {d}/{vp} = {fnum(tp,2)} s. S: {d}/{vs} = {fnum(ts,2)} s. Diferencia: <b>{fnum(ts-tp,2)} s</b>.")

# ------------------------------------------------------------------ QUÍMICA (números)
MM = {"H₂O": 18, "CO₂": 44, "NaCl": 58.5, "CH₄": 16, "O₂": 32, "NH₃": 17, "C₆H₁₂O₆": 180, "NaOH": 40, "CaCO₃": 100, "HCl": 36.5}

def q_moles(r):
    s = r.choice(list(MM)); n = r.choice([0.5, 1, 2, 3, 4, 5, 0.25])
    m = Fr(str(MM[s])) * Fr(str(n))
    p = (f"En un laboratorio se necesitan {fnum(n)} mol de {s}. Si su masa molar es {fnum(MM[s])} g/mol, ¿cuántos gramos hay que pesar?")
    o = opts(f"{fnum(m)} g", [f"{fnum(Fr(str(MM[s]))/Fr(str(n)),2)} g", f"{fnum(MM[s])} g", f"{fnum(m*2)} g"], lambda k: f"{fnum(m+k)} g")
    return Q("mol", "Masa y cantidad de sustancia", p, o, f"m = n · M = {fnum(n)} · {fnum(MM[s])} = <b>{fnum(m)} g</b>.")

def q_moles_inv(r):
    s = r.choice(list(MM)); n = r.choice([0.5, 1, 2, 3, 4, 0.25, 0.1])
    m = Fr(str(MM[s])) * Fr(str(n))
    p = f"Una muestra contiene {fnum(m)} g de {s} (masa molar {fnum(MM[s])} g/mol). ¿Cuántos moles contiene?"
    o = opts(f"{fnum(n,2)} mol", [f"{fnum(m*Fr(str(MM[s])))} mol", f"{fnum(n*2,2)} mol", f"{fnum(m)} mol"], lambda k: f"{fnum(Fr(str(n))+k,2)} mol")
    return Q("mol", "Cantidad de sustancia", p, o, f"n = m / M = {fnum(m)} / {fnum(MM[s])} = <b>{fnum(n,2)} mol</b>.")

def q_particulas(r):
    n = r.choice([0.5, 1, 2, 3, 0.1, 5])
    p = (f"Un frasco contiene {fnum(n)} mol de agua. Usando el número de Avogadro (6,02 · 10<sup>23</sup>), ¿cuántas moléculas de agua hay?")
    v = Fr(str(n)) * Fr("6.02")
    def sci(x):
        e = 23
        while x >= 10: x /= 10; e += 1
        while x < 1: x *= 10; e -= 1
        return f"{fnum(x,3)} · 10<sup>{e}</sup>"
    o = opts(sci(v), [sci(Fr("6.02") / Fr(str(n))), sci(v * 3), f"{fnum(n)} · 10<sup>23</sup>"], lambda k: sci(v * (k + 4)))
    return Q("mol", "Número de Avogadro", p, o, f"N = n · 6,02 · 10<sup>23</sup> = <b>{sci(v)}</b> moléculas.")

def q_mm(r):
    comp = r.choice([("CO₂", {"C": 1, "O": 2}), ("H₂O", {"H": 2, "O": 1}), ("CH₄", {"C": 1, "H": 4}), ("NH₃", {"N": 1, "H": 3}),
                     ("C₂H₆", {"C": 2, "H": 6}), ("H₂SO₄", {"H": 2, "S": 1, "O": 4}), ("C₂H₅OH", {"C": 2, "H": 6, "O": 1}), ("HNO₃", {"H": 1, "N": 1, "O": 3})])
    A = {"H": 1, "C": 12, "N": 14, "O": 16, "S": 32}
    M = sum(A[e] * k for e, k in comp[1].items())
    tb = table(["Elemento", "Masa atómica (g/mol)"], [[e, A[e]] for e in comp[1]])
    p = f"Con los datos de la tabla, ¿cuál es la masa molar de {comp[0]}?{tb}"
    o = opts(f"{M} g/mol", [f"{sum(A[e] for e in comp[1])} g/mol", f"{M+16} g/mol", f"{M-1} g/mol"], lambda k: f"{M+2*k} g/mol")
    return Q("mol", "Masa molar", p, o, " + ".join(f"{k}·{A[e]}" for e, k in comp[1].items()) + f" = <b>{M} g/mol</b>.")

def q_porc(r):
    ms = r.choice([5, 10, 15, 20, 25, 30, 50]); vol = r.choice([100, 200, 250, 500, 1000])
    c = Fr(ms * 100, vol)
    p = (f"Para preparar suero casero se disuelven {ms} g de un soluto en agua hasta completar {vol} mL de solución. ¿Cuál es su concentración en % m/v?")
    o = opts(f"{fnum(c,2)} % m/v", [f"{fnum(Fr(vol,ms),2)} % m/v", f"{ms} % m/v", f"{fnum(c*10,2)} % m/v"], lambda k: f"{fnum(c+k,2)} % m/v")
    return Q("concentracion", "Porcentaje masa/volumen", p, o, f"% m/v = (g de soluto / mL de solución) · 100 = ({ms} / {vol}) · 100 = <b>{fnum(c,2)} %</b>.")

def q_molar(r):
    n = r.choice([0.1, 0.2, 0.5, 1, 2]); V = r.choice([0.25, 0.5, 1, 2])
    M = Fr(str(n)) / Fr(str(V))
    p = f"Se disuelven {fnum(n)} mol de NaCl en agua hasta formar {fnum(V)} L de solución. ¿Cuál es la molaridad?"
    o = opts(f"{fnum(M,2)} mol/L", [f"{fnum(Fr(str(n))*Fr(str(V)),3)} mol/L", f"{fnum(Fr(str(V))/Fr(str(n)),2)} mol/L", f"{fnum(M*2,2)} mol/L"], lambda k: f"{fnum(M+k,2)} mol/L")
    return Q("concentracion", "Molaridad", p, o, f"M = n / V = {fnum(n)} / {fnum(V)} = <b>{fnum(M,2)} mol/L</b>.")

def q_molar_masa(r):
    s = r.choice(["NaOH", "NaCl", "HCl", "C₆H₁₂O₆"]); n = r.choice([0.1, 0.2, 0.5, 1]); V = r.choice([0.5, 1, 2])
    m = Fr(str(MM[s])) * Fr(str(n)); M = Fr(str(n)) / Fr(str(V))
    p = f"Se disuelven {fnum(m)} g de {s} (masa molar {fnum(MM[s])} g/mol) hasta completar {fnum(V)} L de solución. ¿Cuál es la concentración molar?"
    o = opts(f"{fnum(M,2)} mol/L", [f"{fnum(m/Fr(str(V)),2)} mol/L", f"{fnum(n)} mol/L" if V != 1 else f"{fnum(M*4,2)} mol/L", f"{fnum(M*Fr(str(MM[s])),2)} mol/L"], lambda k: f"{fnum(M+k,2)} mol/L")
    return Q("concentracion", "Molaridad", p, o, f"Moles: {fnum(m)} / {fnum(MM[s])} = {fnum(n)} mol. M = {fnum(n)} / {fnum(V)} = <b>{fnum(M,2)} mol/L</b>.")

def q_dil(r):
    c1 = r.choice([1, 2, 4, 5, 6, 10]); v1 = r.choice([50, 100, 200, 250]); f = r.choice([2, 4, 5, 10])
    v2 = v1 * f; c2 = Fr(c1, f)
    p = (f"Un técnico toma {v1} mL de una solución {c1} mol/L y le agrega agua hasta completar {v2} mL. ¿Cuál es la nueva concentración?")
    o = opts(f"{fnum(c2,3)} mol/L", [f"{c1*f} mol/L", f"{c1} mol/L", f"{fnum(Fr(c1*v1, v2+v1),3)} mol/L"], lambda k: f"{fnum(c2*(k+2),3)} mol/L")
    return Q("dilucion", "Dilución", p, o, f"C₁·V₁ = C₂·V₂ → {c1}·{v1} = C₂·{v2} → C₂ = <b>{fnum(c2,3)} mol/L</b>.")

def q_dil_v(r):
    c1 = r.choice([2, 4, 5, 6, 10, 12]); c2 = r.choice([0.5, 1, 2]); v2 = r.choice([100, 250, 500, 1000])
    if Fr(str(c2)) >= c1: c1 = 10
    v1 = Fr(str(c2)) * v2 / c1
    p = (f"Se necesitan {v2} mL de una solución {fnum(c2)} mol/L y se cuenta con una solución madre {c1} mol/L. ¿Qué volumen de la solución madre hay que usar?")
    o = opts(f"{fnum(v1,2)} mL", [f"{fnum(Fr(c1*v2)/Fr(str(c2)),2)} mL", f"{fnum(v2-v1,2)} mL", f"{fnum(v1*2,2)} mL"], lambda k: f"{fnum(v1+5*k,2)} mL")
    return Q("dilucion", "Dilución", p, o, f"V₁ = C₂·V₂ / C₁ = {fnum(c2)}·{v2} / {c1} = <b>{fnum(v1,2)} mL</b>.")

def q_lavoisier(r):
    a = r.choice([10, 12, 20, 24, 40, 56]); b = r.choice([4, 8, 16, 32]); c = r.choice([5, 6, 9, 14])
    if c >= a + b: c = (a + b) // 2
    d = a + b - c
    p = (f"En un recipiente cerrado reaccionan {a} g de A con {b} g de B y se forman {c} g de C y una cantidad desconocida de D. Si no sobra reactivo, ¿cuántos gramos de D se formaron?")
    o = opts(f"{d} g", [f"{a+b+c} g", f"{abs(a-b)} g", f"{c} g" if c != d else f"{d+4} g"], lambda k: f"{d+2*k} g")
    return Q("leyes", "Conservación de la masa", p, o, f"Según Lavoisier, la masa se conserva: {a} + {b} = {c} + D → D = <b>{d} g</b>.")

def q_proust(r):
    k = r.choice([2, 3, 4, 5, 10]);
    p = (f"El agua siempre se forma con 1 g de hidrógeno por cada 8 g de oxígeno. Si reaccionan {k} g de hidrógeno con oxígeno suficiente, ¿cuántos gramos de agua se forman?")
    o = opts(f"{9*k} g", [f"{8*k} g", f"{k+8} g", f"{9} g"], lambda j: f"{9*k+j} g")
    return Q("leyes", "Proporciones definidas", p, o, f"Proporción 1 : 8 → {k} g de H con {8*k} g de O forman <b>{9*k} g</b> de agua (ley de Proust).")

def q_atomo(r):
    el = r.choice([("C", 6, 12), ("N", 7, 14), ("O", 8, 16), ("Na", 11, 23), ("Mg", 12, 24), ("Al", 13, 27), ("Cl", 17, 35), ("K", 19, 39), ("Ca", 20, 40), ("Fe", 26, 56)])
    s, Z, A = el; n = A - Z; ask = r.choice(["neutrones", "protones", "electrones"])
    ans = {"neutrones": n, "protones": Z, "electrones": Z}[ask]
    p = f"Un átomo neutro de {s} tiene número atómico Z = {Z} y número másico A = {A}. ¿Cuántos {ask} tiene?"
    o = opts(str(ans), [str(A), str(A + Z), str(n if ask != "neutrones" else Z)], lambda k: str(ans + k))
    return Q("atomo", "Partículas del átomo", p, o, f"Z = protones = {Z}; en el átomo neutro, electrones = {Z}; neutrones = A − Z = {A} − {Z} = {n}. Respuesta: <b>{ans}</b>.")

def q_ion(r):
    el = r.choice([("Na", 11, 1), ("Mg", 12, 2), ("Al", 13, 3), ("K", 19, 1), ("Ca", 20, 2), ("Cl", 17, -1), ("O", 8, -2), ("S", 16, -2), ("F", 9, -1)])
    s, Z, q = el; e = Z - q
    ch = f"{abs(q) if abs(q) > 1 else ''}{'+' if q > 0 else '−'}"
    p = f"El ion {s}<sup>{ch}</sup> se forma a partir de un átomo con Z = {Z}. ¿Cuántos electrones tiene el ion?"
    o = opts(str(e), [str(Z), str(Z + q), str(Z + 2 * abs(q))], lambda k: str(e + k + 1))
    return Q("atomo", "Iones", p, o, f"Un catión pierde electrones y un anión gana. Carga {ch}: {Z} − ({q}) = <b>{e} electrones</b>.")

def q_alcano(r):
    n = r.choice([1, 2, 3, 4, 5, 6, 7, 8]); nom = ["metano", "etano", "propano", "butano", "pentano", "hexano", "heptano", "octano"][n - 1]
    h = 2 * n + 2
    p = f"Los alcanos siguen la fórmula general C<sub>n</sub>H<sub>2n+2</sub>. ¿Cuál es la fórmula molecular del {nom}?"
    f = lambda c, hh: f"C{'<sub>'+str(c)+'</sub>' if c > 1 else ''}H<sub>{hh}</sub>"
    o = opts(f(n, h), [f(n, 2 * n), f(n, 2 * n - 2) if n > 1 else f(n, 3), f(n, h + 2)])
    return Q("hidrocarburos", "Fórmula de alcanos", p, o, f"{nom.capitalize()} tiene {n} carbono(s): H = 2·{n} + 2 = {h}. Fórmula: <b>{f(n, h)}</b>.")

def q_alqueno(r):
    n = r.choice([2, 3, 4, 5, 6]); nom = {2: "eteno", 3: "propeno", 4: "buteno", 5: "penteno", 6: "hexeno"}[n]
    f = lambda c, hh: f"C<sub>{c}</sub>H<sub>{hh}</sub>"
    p = f"Un alqueno tiene un doble enlace y fórmula general C<sub>n</sub>H<sub>2n</sub>. ¿Cuál es la fórmula del {nom}?"
    o = opts(f(n, 2 * n), [f(n, 2 * n + 2), f(n, 2 * n - 2), f(n + 1, 2 * n)])
    return Q("hidrocarburos", "Fórmula de alquenos", p, o, f"Con n = {n}: H = 2·{n} = {2*n}. Fórmula: <b>{f(n, 2*n)}</b>.")

# ------------------------------------------------------------------ BIOLOGÍA (números)
GENES = [("color de semilla", "amarilla", "verde"), ("forma de semilla", "lisa", "rugosa"), ("color de flor", "morada", "blanca"),
         ("altura de planta", "alta", "enana"), ("color de pelaje", "negro", "café")]

def b_cruce(r):
    car, dom, rec = r.choice(GENES); P1, P2 = r.choice([("Aa", "Aa"), ("Aa", "aa"), ("AA", "aa"), ("AA", "Aa")])
    hijos = [a + b for a in P1 for b in P2]
    nd = sum(1 for h in hijos if "A" in h); pr = Fr(nd, 4)
    pct = f"{fnum(pr*100)} %"
    p = (f"En una especie, el alelo A ({car} {dom}) domina sobre a ({car} {rec}). Se cruzan dos individuos {P1} × {P2}. "
         f"¿Qué porcentaje de la descendencia se espera con fenotipo {dom}?")
    o = opts(pct, [f"{p_} %" for p_ in ["25", "50", "75", "100", "0"] if f"{p_} %" != pct][:3])
    return Q("genetica", "Cruce monohíbrido", p, o, f"Cuadro de Punnett {P1} × {P2}: {', '.join(hijos)}. {nd} de 4 tienen al menos un A → <b>{pct}</b>.")

def b_genotipo(r):
    car, dom, rec = r.choice(GENES); P1, P2 = r.choice([("Aa", "Aa"), ("Aa", "aa")])
    hijos = [a + b for a in P1 for b in P2]; hijos = ["".join(sorted(h)) for h in hijos]
    ask = r.choice(["AA", "Aa", "aa"]); k = hijos.count(ask)
    pr = Fr(k, 4); s = f"{fnum(pr*100)} %"
    p = f"Se cruzan dos plantas {P1} × {P2} para el gen del {car}. ¿Qué proporción de la descendencia se espera con genotipo {ask}?"
    o = opts(s, [f"{x} %" for x in ["0", "25", "50", "75", "100"] if f"{x} %" != s][:3])
    return Q("genetica", "Proporción de genotipos", p, o, f"Combinaciones: {', '.join(hijos)}. {k} de 4 son {ask} → <b>{s}</b>.")

def b_meiosis(r):
    n2 = r.choice([(46, "humano"), (48, "chimpancé"), (78, "perro"), (38, "gato"), (8, "mosca de la fruta"), (14, "arveja")])
    tipo = r.choice(["un gameto", "una célula hija de la mitosis", "un cigoto"])
    v = n2[0] // 2 if tipo == "un gameto" else n2[0]
    p = f"Las células somáticas del {n2[1]} tienen {n2[0]} cromosomas. ¿Cuántos cromosomas tiene {tipo} de esa especie?"
    o = opts(str(v), [str(n2[0] // 2 if v == n2[0] else n2[0]), str(n2[0] * 2), str(n2[0] // 4)])
    ex = {"un gameto": "La meiosis reduce a la mitad el número de cromosomas", "una célula hija de la mitosis": "La mitosis mantiene el número de cromosomas",
          "un cigoto": "El cigoto une dos gametos haploides y recupera el número diploide"}[tipo]
    return Q("meiosis" if tipo != "una célula hija de la mitosis" else "mitosis", "Número de cromosomas", p, o, f"{ex}: <b>{v}</b>.")

def b_mitosis_n(r):
    c = r.choice([1, 2, 4, 5, 10]); k = r.choice([2, 3, 4, 5, 6])
    tot = c * 2 ** k
    p = (f"En un cultivo hay {c} célula{'s' if c > 1 else ''}. Cada célula se divide por mitosis una vez por hora. Si ninguna muere, ¿cuántas células habrá después de {k} horas?")
    o = opts(str(tot), [str(c * 2 * k), str(c * k), str(c * 2 ** (k - 1))], lambda j: str(tot + j))
    return Q("mitosis", "Crecimiento por mitosis", p, o, f"Cada hora se duplican: {c} · 2<sup>{k}</sup> = <b>{tot}</b> células.")

def b_ciclo(r):
    T = r.choice([20, 24, 30, 36]); pct = r.choice([5, 10]);
    m = Fr(T * 60 * pct, 100)
    p = (f"En una muestra de tejido, el {pct} % de las células observadas está en mitosis y el resto en interfase. Si el ciclo celular dura {T} horas, "
         "¿cuántos minutos dura aproximadamente la mitosis?")
    o = opts(f"{fnum(m)} min", [f"{fnum(Fr(T*pct,100),2)} min", f"{fnum(T*60-m)} min", f"{pct*T} min"], lambda k: f"{fnum(m+10*k)} min")
    return Q("mitosis", "Ciclo celular", p, o, f"La fracción de células en una etapa refleja su duración: {pct} % de {T} h = {pct} % de {T*60} min = <b>{fnum(m)} min</b>.")

def b_tabla_ph(r):
    temps = [20, 37, 60]; act = [r.randint(15, 45), r.randint(80, 100), r.randint(2, 20)]; ans = 37
    tb = table(["Temperatura (°C)", "Actividad de la enzima (%)"], [[t, a] for t, a in zip(temps, act)])
    p = f"Un grupo midió la actividad de una enzima digestiva humana a distintas temperaturas. A partir de la tabla, ¿cuál es la conclusión más adecuada?{tb}"
    o = [f"En los datos, la actividad es mayor a {ans} °C", "La enzima aumenta su actividad siempre que sube la temperatura",
         "La temperatura no afecta la actividad de la enzima", "A 60 °C la enzima trabaja mejor que a 37 °C"]
    return Q("celula", "Análisis de datos", p, o, f"La tabla muestra la mayor actividad a <b>{ans} °C</b>. No se puede decir que siempre aumente con la temperatura.")

# ------------------------------------------------------------------ AFIRMACIONES (I, II, III)
HECHOS = {
 "fis": {
  "ondas": ([("Las ondas mecánicas necesitan un medio material para propagarse.", 1), ("La frecuencia de una onda depende de la fuente que la genera.", 1),
             ("En una onda transversal, las partículas oscilan perpendicularmente a la dirección de propagación.", 1), ("El sonido es una onda longitudinal.", 1),
             ("Las ondas transportan energía.", 1)],
            [("Las ondas transportan materia de un lugar a otro.", 0), ("El sonido se propaga en el vacío.", 0), ("La luz es una onda mecánica.", 0),
             ("Un sonido más agudo tiene menor frecuencia.", 0), ("La amplitud de una onda determina su frecuencia.", 0)]),
  "fenomenos": ([("En la refracción cambia la rapidez de la onda al pasar de un medio a otro.", 1), ("En la reflexión la onda vuelve al mismo medio.", 1),
                 ("La difracción ocurre cuando una onda rodea un obstáculo o pasa por una abertura.", 1), ("El efecto Doppler hace que una ambulancia que se acerca se escuche más aguda.", 1),
                 ("La interferencia ocurre cuando dos ondas se superponen.", 1)],
                [("En la reflexión cambia la frecuencia de la onda.", 0), ("La refracción solo ocurre con la luz y no con el sonido.", 0),
                 ("En el efecto Doppler cambia la frecuencia emitida por la fuente.", 0), ("La difracción solo ocurre con ondas electromagnéticas.", 0),
                 ("En la refracción la frecuencia de la onda cambia.", 0)]),
  "espectro": ([("Todas las ondas electromagnéticas viajan a la misma rapidez en el vacío.", 1), ("Los rayos gamma tienen mayor frecuencia que la luz visible.", 1),
                ("Las ondas de radio tienen mayor longitud de onda que los rayos X.", 1), ("La radiación ultravioleta puede dañar la piel.", 1),
                ("Las microondas son ondas electromagnéticas.", 1)],
               [("La luz visible tiene mayor frecuencia que los rayos X.", 0), ("Las ondas de radio necesitan aire para propagarse.", 0),
                ("El infrarrojo tiene mayor energía que el ultravioleta.", 0), ("El sonido forma parte del espectro electromagnético.", 0),
                ("La luz roja tiene mayor frecuencia que la luz violeta.", 0)]),
  "optica": ([("Una lente convergente puede formar imágenes reales.", 1), ("La miopía se corrige con lentes divergentes.", 1),
              ("En un espejo plano la imagen es virtual y del mismo tamaño que el objeto.", 1), ("La hipermetropía se corrige con lentes convergentes.", 1),
              ("La luz blanca se descompone en colores al pasar por un prisma.", 1)],
             [("Los espejos planos forman imágenes reales.", 0), ("La miopía se corrige con lentes convergentes.", 0),
              ("Una lente divergente forma imágenes reales de objetos reales.", 0), ("El color de un objeto es la luz que absorbe.", 0),
              ("La luz viaja más rápido en el vidrio que en el aire.", 0)]),
  "movimiento": ([("La velocidad es una magnitud vectorial.", 1), ("Si un cuerpo vuelve al punto de partida, su desplazamiento es cero.", 1),
                  ("La distancia recorrida es siempre mayor o igual que el módulo del desplazamiento.", 1), ("El movimiento depende del sistema de referencia elegido.", 1),
                  ("La aceleración indica cuánto cambia la velocidad en el tiempo.", 1)],
                 [("La rapidez es una magnitud vectorial.", 0), ("Si la rapidez es constante, la aceleración siempre es cero, aunque cambie la dirección.", 0),
                  ("La distancia recorrida y el desplazamiento siempre son iguales.", 0), ("Un cuerpo en reposo lo está para cualquier sistema de referencia.", 0),
                  ("Una aceleración negativa siempre significa que el cuerpo está frenando.", 0)]),
  "mru": ([("En el MRU la velocidad es constante.", 1), ("En un gráfico posición-tiempo del MRU, la pendiente es la velocidad.", 1),
           ("En el MRU la aceleración es cero.", 1), ("En un gráfico velocidad-tiempo, el área bajo la curva es el desplazamiento.", 1)],
          [("En el MRU la posición no cambia.", 0), ("En el MRU el gráfico velocidad-tiempo es una recta inclinada.", 0),
           ("En el MRU la distancia recorrida es igual en tiempos distintos.", 0), ("En el MRU la aceleración es constante y distinta de cero.", 0)]),
  "newton": ([("Si la fuerza neta sobre un cuerpo es cero, puede moverse con velocidad constante.", 1), ("A toda acción corresponde una reacción de igual módulo y sentido opuesto.", 1),
              ("Las fuerzas de acción y reacción actúan sobre cuerpos distintos.", 1), ("Para una misma fuerza, a mayor masa, menor aceleración.", 1),
              ("La inercia es la tendencia de un cuerpo a mantener su estado de movimiento.", 1)],
             [("Un cuerpo en movimiento necesita una fuerza neta para seguir moviéndose a velocidad constante.", 0), ("Las fuerzas de acción y reacción se anulan porque actúan sobre el mismo cuerpo.", 0),
              ("Para una misma fuerza, a mayor masa, mayor aceleración.", 0), ("La masa de un cuerpo cambia si se lleva a la Luna.", 0),
              ("Si un cuerpo está en reposo, no actúa ninguna fuerza sobre él.", 0)]),
  "fuerzas": ([("El peso de un cuerpo depende de la gravedad del lugar.", 1), ("La fuerza normal es perpendicular a la superficie de contacto.", 1),
               ("El roce se opone al deslizamiento entre superficies.", 1), ("Un resorte ideal se estira en proporción a la fuerza aplicada.", 1)],
              [("El peso y la masa son la misma magnitud.", 0), ("La fuerza de roce siempre favorece el movimiento.", 0),
               ("La fuerza normal siempre es igual al peso, en cualquier situación.", 0), ("El peso se mide en kilogramos.", 0)]),
  "universo": ([("El Sol es una estrella.", 1), ("La Vía Láctea es una galaxia.", 1), ("El año luz es una unidad de distancia.", 1),
                ("Las estrellas se forman a partir de nubes de gas y polvo.", 1), ("La fuerza de gravedad mantiene a los planetas orbitando el Sol.", 1)],
               [("El año luz es una unidad de tiempo.", 0), ("La Luna emite luz propia.", 0), ("Las estrellas no cambian durante su vida.", 0),
                ("El Sol es la estrella más grande del universo.", 0), ("Los planetas emiten luz propia como las estrellas.", 0)]),
  "tierra": ([("Chile es un país sísmico porque está en una zona de subducción de placas.", 1), ("El hipocentro es el punto del interior donde se origina un sismo.", 1),
              ("Las ondas P son más rápidas que las ondas S.", 1), ("La corteza es la capa más externa de la Tierra.", 1), ("El epicentro está en la superficie, sobre el hipocentro.", 1)],
             [("Las ondas S son más rápidas que las ondas P.", 0), ("El epicentro es el punto en el interior de la Tierra donde se origina el sismo.", 0),
              ("El núcleo es la capa más externa de la Tierra.", 0), ("La magnitud de un sismo mide los daños que produce.", 0), ("Las placas tectónicas no se mueven.", 0)]),
  "circuitos": ([("En un circuito en serie la corriente es la misma en todas las resistencias.", 1), ("En un circuito en paralelo, el voltaje es el mismo en cada rama.", 1),
                 ("Los metales son buenos conductores eléctricos.", 1), ("Al agregar resistencias en serie, la resistencia total aumenta.", 1)],
                [("En un circuito en serie, si se corta una ampolleta, las demás siguen encendidas.", 0), ("En paralelo, la resistencia total es mayor que la mayor de las resistencias.", 0),
                 ("El plástico es buen conductor eléctrico.", 0), ("En serie, el voltaje es el mismo en cada resistencia aunque sean distintas.", 0)]),
  "potencia": ([("La potencia eléctrica se mide en watts.", 1), ("El kWh es una unidad de energía.", 1), ("Un artefacto de mayor potencia consume más energía en el mismo tiempo.", 1),
                ("La potencia eléctrica se calcula como P = V · I.", 1)],
               [("El kWh es una unidad de potencia.", 0), ("Un artefacto consume la misma energía sin importar el tiempo de uso.", 0),
                ("El watt es una unidad de carga eléctrica.", 0), ("Una ampolleta LED de 10 W consume más que una incandescente de 60 W en el mismo tiempo.", 0)]),
 },
 "qui": {
  "materia": ([("Una mezcla homogénea tiene una sola fase visible.", 1), ("La destilación separa líquidos con distinto punto de ebullición.", 1),
               ("La filtración separa un sólido no disuelto de un líquido.", 1), ("Un compuesto está formado por dos o más elementos combinados químicamente.", 1),
               ("Al evaporarse el agua ocurre un cambio físico.", 1)],
              [("El aire es una sustancia pura.", 0), ("La filtración separa la sal disuelta del agua.", 0), ("Al fundirse el hielo ocurre un cambio químico.", 0),
               ("Una mezcla heterogénea tiene composición uniforme.", 0), ("Un elemento puede separarse en sustancias más simples por métodos físicos.", 0)]),
  "atomo": ([("El número atómico indica la cantidad de protones.", 1), ("Los isótopos de un elemento tienen distinto número de neutrones.", 1),
             ("Los electrones tienen carga negativa.", 1), ("El núcleo contiene casi toda la masa del átomo.", 1), ("Un catión tiene más protones que electrones.", 1)],
            [("Los isótopos tienen distinto número de protones.", 0), ("Los neutrones tienen carga positiva.", 0), ("El electrón tiene mayor masa que el protón.", 0),
             ("Un anión se forma cuando un átomo pierde electrones.", 0), ("El número másico es la cantidad de electrones.", 0)]),
  "carbono": ([("El carbono puede formar cuatro enlaces covalentes.", 1), ("El carbono puede formar cadenas largas y anillos.", 1),
               ("El carbono puede formar enlaces simples, dobles y triples.", 1), ("El diamante y el grafito son formas alotrópicas del carbono.", 1)],
              [("El carbono forma normalmente dos enlaces.", 0), ("El carbono solo forma enlaces simples.", 0), ("El diamante y el grafito son compuestos distintos de carbono e hidrógeno.", 0),
               ("Los compuestos orgánicos no contienen carbono.", 0)]),
  "hidrocarburos": ([("Los hidrocarburos están formados solo por carbono e hidrógeno.", 1), ("Los alcanos tienen solo enlaces simples entre carbonos.", 1),
                     ("Los alquinos tienen al menos un triple enlace.", 1), ("El metano es el principal componente del gas natural.", 1)],
                    [("Los alcanos tienen al menos un doble enlace.", 0), ("Los hidrocarburos siempre contienen oxígeno.", 0),
                     ("Los alquenos tienen solo enlaces simples.", 0), ("El metano tiene fórmula C₂H₆.", 0)]),
  "funcionales": ([("Los alcoholes tienen el grupo –OH.", 1), ("Los ácidos carboxílicos tienen el grupo –COOH.", 1), ("Las aminas contienen nitrógeno.", 1),
                   ("Las cetonas tienen un grupo carbonilo unido a dos carbonos.", 1)],
                  [("Los alcoholes tienen el grupo –COOH.", 0), ("Las aminas contienen azufre en su grupo funcional.", 0),
                   ("Los éteres tienen el grupo –OH.", 0), ("Los aldehídos no tienen oxígeno.", 0)]),
  "leyes": ([("En una reacción en sistema cerrado, la masa total se conserva.", 1), ("Un compuesto puro siempre tiene la misma proporción en masa de sus elementos.", 1),
             ("Una ecuación química balanceada tiene la misma cantidad de átomos de cada elemento a ambos lados.", 1), ("En una reacción química los átomos se reordenan.", 1)],
            [("En una reacción química se crean átomos nuevos.", 0), ("La masa de los productos es siempre mayor que la de los reactivos.", 0),
             ("Para balancear una ecuación se cambian los subíndices de las fórmulas.", 0), ("En una reacción química los átomos de un elemento se transforman en otro.", 0)]),
  "mol": ([("Un mol contiene 6,02 · 10²³ partículas.", 1), ("La masa molar se expresa en g/mol.", 1), ("Un mol de distintas sustancias puede tener distinta masa.", 1),
           ("Un mol de cualquier sustancia tiene el mismo número de partículas.", 1)],
          [("Un mol de cualquier sustancia pesa 1 gramo.", 0), ("Un mol de agua y un mol de CO₂ tienen la misma masa.", 0), ("La masa molar se expresa en mol/g.", 0),
           ("Un mol de hierro tiene más átomos que un mol de carbono.", 0)]),
  "formulas": ([("La fórmula empírica muestra la proporción mínima entera de átomos.", 1), ("La fórmula molecular indica el número real de átomos en la molécula.", 1),
                ("La glucosa C₆H₁₂O₆ tiene fórmula empírica CH₂O.", 1), ("Dos compuestos distintos pueden tener la misma fórmula empírica.", 1)],
               [("La fórmula empírica siempre es igual a la fórmula molecular.", 0), ("La fórmula empírica del C₂H₆ es C₂H₆.", 0),
                ("La fórmula molecular muestra solo la proporción mínima de átomos.", 0), ("El agua oxigenada H₂O₂ tiene fórmula empírica H₂O.", 0)]),
  "disoluciones": ([("En una disolución, el soluto es el componente en menor cantidad.", 1), ("El agua es un solvente muy usado por su polaridad.", 1),
                    ("Una disolución saturada no admite más soluto a esa temperatura.", 1), ("La solubilidad de muchos sólidos aumenta con la temperatura.", 1),
                    ("La solubilidad de los gases en agua disminuye al aumentar la temperatura.", 1)],
                   [("Una disolución es una mezcla heterogénea.", 0), ("En una disolución insaturada no se puede disolver más soluto.", 0),
                    ("La solubilidad de los gases en agua aumenta al calentar el agua.", 0), ("El aceite se disuelve fácilmente en agua.", 0), ("El solvente es siempre un sólido.", 0)]),
  "concentracion": ([("A mayor cantidad de soluto en el mismo volumen, mayor concentración.", 1), ("La molaridad expresa moles de soluto por litro de solución.", 1),
                     ("El % m/v expresa gramos de soluto en 100 mL de solución.", 1), ("Si se evapora solvente, la concentración aumenta.", 1)],
                    [("La molaridad expresa gramos de soluto por litro de solución.", 0), ("Si se agrega solvente, la concentración aumenta.", 0),
                     ("Al sacar la mitad de una solución, su concentración baja a la mitad.", 0), ("El % m/v expresa moles de soluto por litro.", 0)]),
  "dilucion": ([("Al diluir, la cantidad de soluto se mantiene.", 1), ("Al diluir, la concentración disminuye.", 1), ("En una dilución se cumple C₁·V₁ = C₂·V₂.", 1),
                ("Al duplicar el volumen por dilución, la concentración queda a la mitad.", 1)],
               [("Al diluir, la cantidad de soluto aumenta.", 0), ("Al diluir, la concentración aumenta.", 0), ("Al duplicar el volumen por dilución, la concentración se duplica.", 0),
                ("Diluir significa agregar más soluto.", 0)]),
 },
 "bio": {
  "celula": ([("Las células procariontes no tienen núcleo definido.", 1), ("Las mitocondrias participan en la respiración celular.", 1), ("Los ribosomas sintetizan proteínas.", 1),
              ("Las células vegetales tienen pared celular.", 1), ("Los cloroplastos realizan la fotosíntesis.", 1)],
             [("Las bacterias tienen núcleo definido.", 0), ("Las células animales tienen pared celular.", 0), ("Los ribosomas producen energía en forma de ATP.", 0),
              ("Las células animales tienen cloroplastos.", 0), ("La mitocondria almacena la información genética de toda la célula.", 0)]),
  "membrana": ([("La membrana plasmática es selectivamente permeable.", 1), ("En la osmosis el agua pasa hacia el medio con más solutos.", 1),
                ("El transporte activo requiere gasto de energía.", 1), ("La membrana está formada principalmente por una bicapa de fosfolípidos.", 1),
                ("Un glóbulo rojo en agua destilada se hincha.", 1)],
               [("La difusión simple requiere gasto de ATP.", 0), ("En la osmosis el agua pasa hacia el medio con menos solutos.", 0),
                ("Un glóbulo rojo en una solución muy salada se hincha.", 0), ("La membrana deja pasar cualquier sustancia por igual.", 0), ("El transporte activo va siempre a favor del gradiente.", 0)]),
  "nervioso": ([("La neurona es la unidad funcional del sistema nervioso.", 1), ("La sinapsis es la comunicación entre una neurona y otra célula.", 1),
                ("Los neurotransmisores se liberan en la sinapsis química.", 1), ("El encéfalo y la médula espinal forman el sistema nervioso central.", 1),
                ("La vaina de mielina aumenta la velocidad del impulso nervioso.", 1)],
               [("Los nervios forman parte del sistema nervioso central.", 0), ("El impulso nervioso viaja de la terminal del axón hacia las dendritas en la misma neurona.", 0),
                ("La mielina disminuye la velocidad del impulso nervioso.", 0), ("Los actos reflejos siempre son controlados por la corteza cerebral.", 0), ("La médula espinal forma parte del sistema nervioso periférico.", 0)]),
  "reproduccion": ([("Los testículos producen espermatozoides y testosterona.", 1), ("Los ovarios producen ovocitos y hormonas como estrógenos.", 1),
                    ("La fecundación ocurre normalmente en las trompas de Falopio.", 1), ("La LH estimula la ovulación.", 1)],
                   [("La fecundación ocurre normalmente en el útero.", 0), ("Los ovarios producen testosterona como hormona principal.", 0),
                    ("La placenta se forma antes de la fecundación.", 0), ("La menstruación ocurre cuando hay embarazo.", 0)]),
  "sexualidad": ([("El condón ayuda a prevenir infecciones de transmisión sexual.", 1), ("El VIH puede transmitirse por relaciones sexuales sin protección.", 1),
                  ("Los métodos hormonales no protegen contra las infecciones de transmisión sexual.", 1), ("Algunas ITS pueden no presentar síntomas.", 1)],
                 [("Las pastillas anticonceptivas protegen contra el VIH.", 0), ("Todas las ITS presentan síntomas visibles.", 0),
                  ("El VIH se transmite por compartir un vaso.", 0), ("Las ITS solo afectan a personas adultas mayores.", 0)]),
  "mitosis": ([("La mitosis produce dos células hijas genéticamente iguales.", 1), ("La mitosis permite el crecimiento y la reparación de tejidos.", 1),
               ("Antes de la mitosis el ADN se duplica en la interfase.", 1), ("En la anafase se separan las cromátidas hermanas.", 1)],
              [("La mitosis produce gametos.", 0), ("La mitosis reduce a la mitad el número de cromosomas.", 0), ("El ADN se duplica durante la anafase.", 0),
               ("La mitosis produce cuatro células distintas entre sí.", 0)]),
  "meiosis": ([("La meiosis produce células haploides.", 1), ("En la meiosis ocurre entrecruzamiento entre cromosomas homólogos.", 1),
               ("La meiosis genera variabilidad genética.", 1), ("La meiosis tiene dos divisiones sucesivas.", 1)],
              [("La meiosis produce dos células diploides idénticas.", 0), ("La meiosis ocurre en todas las células del cuerpo.", 0),
               ("En la meiosis no hay variabilidad genética.", 0), ("La meiosis tiene una sola división.", 0)]),
  "genetica": ([("Un individuo heterocigoto tiene dos alelos distintos para un gen.", 1), ("El fenotipo depende del genotipo y del ambiente.", 1),
                ("Un alelo recesivo se expresa solo en homocigosis.", 1), ("Los genes están formados por ADN.", 1)],
               [("Un alelo recesivo se expresa siempre que está presente.", 0), ("El genotipo es la característica observable.", 0),
                ("Un homocigoto tiene dos alelos distintos.", 0), ("Los genes están formados por proteínas.", 0)]),
  "evolucion": ([("La selección natural favorece a los individuos mejor adaptados a su ambiente.", 1), ("La variabilidad genética es materia prima de la evolución.", 1),
                 ("Los fósiles son evidencia de la evolución.", 1), ("Las estructuras homólogas sugieren un ancestro común.", 1), ("Las mutaciones pueden originar nuevos alelos.", 1)],
                [("Los individuos cambian a propósito para adaptarse al ambiente.", 0), ("Los caracteres adquiridos durante la vida se heredan a los hijos.", 0),
                 ("La evolución ocurre en un solo individuo durante su vida.", 0), ("Las estructuras análogas indican un ancestro común cercano.", 0), ("La selección natural crea las mutaciones que necesita.", 0)]),
  "fotosintesis": ([("La fotosíntesis ocurre en los cloroplastos.", 1), ("En la fotosíntesis se libera oxígeno.", 1), ("La fotosíntesis usa CO₂ y agua para producir glucosa.", 1),
                    ("La energía de la fotosíntesis proviene de la luz.", 1), ("Los productores son la base de las tramas alimentarias.", 1)],
                   [("La fotosíntesis ocurre en las mitocondrias.", 0), ("En la fotosíntesis se consume oxígeno y se libera CO₂.", 0),
                    ("Las plantas solo hacen respiración celular de noche.", 0), ("La energía pasa completa de un nivel trófico al siguiente.", 0), ("Los descomponedores producen su alimento por fotosíntesis.", 0)]),
 },
}

STEMS = ["Con respecto a {tema}, ¿cuál(es) de las siguientes afirmaciones es (son) correcta(s)?",
         "Un estudiante prepara un resumen sobre {tema} y escribe estas afirmaciones. ¿Cuál(es) es (son) correcta(s)?",
         "En una evaluación sobre {tema}, una profesora pide marcar las afirmaciones verdaderas. ¿Cuál(es) lo es (son)?",
         "Tres compañeros discuten sobre {tema} y dicen lo siguiente. ¿Cuál(es) afirmación(es) es (son) correcta(s)?"]
NOMBRE = {"ondas": "las ondas", "fenomenos": "los fenómenos ondulatorios", "espectro": "el espectro electromagnético", "optica": "la luz y la óptica",
          "movimiento": "la descripción del movimiento", "mru": "el movimiento rectilíneo uniforme", "newton": "las leyes de Newton", "fuerzas": "las fuerzas",
          "universo": "el universo", "tierra": "la Tierra y los sismos", "circuitos": "los circuitos eléctricos", "potencia": "la energía y potencia eléctrica",
          "materia": "la materia y sus separaciones", "atomo": "la estructura del átomo", "carbono": "el átomo de carbono", "hidrocarburos": "los hidrocarburos",
          "funcionales": "los grupos funcionales", "leyes": "las leyes de la combinación química", "mol": "el concepto de mol", "formulas": "las fórmulas químicas",
          "disoluciones": "las disoluciones", "concentracion": "la concentración", "dilucion": "la dilución",
          "celula": "la célula", "membrana": "la membrana y el transporte", "nervioso": "el sistema nervioso", "reproduccion": "la reproducción humana",
          "sexualidad": "la sexualidad responsable", "mitosis": "la mitosis", "meiosis": "la meiosis", "genetica": "la herencia", "evolucion": "la evolución",
          "fotosintesis": "la fotosíntesis y los ecosistemas"}

def _de(s): return s.replace(" a el ", " al ").replace(" de el ", " del ")

def hechos_tpl(pid, tema):
    V, F = HECHOS[pid][tema]
    def combo(r):
        k = r.choice([1, 1, 2, 2, 3]) if len(V) >= 3 else r.choice([1, 2])
        sts = [(t[0], True) for t in r.sample(V, k)] + [(t[0], False) for t in r.sample(F, 3 - k)]
        r.shuffle(sts)
        html, o = combo_q(r, sts)
        ok = [rr for rr, (_, v) in zip(["I", "II", "III"], sts) if v]
        bad = [rr for rr, (_, v) in zip(["I", "II", "III"], sts) if not v]
        ex = "Correctas: " + ", ".join(ok) + "." + (f" Incorrecta(s): {', '.join(bad)}." if bad else "")
        return Q(tema, "Análisis de afirmaciones", _de(r.choice(STEMS).format(tema=NOMBRE[tema])) + html, o, ex)
    combo.__name__ = f"combo_{pid}_{tema}"
    def una(r):
        v = r.choice(V); fs = r.sample(F, 3)
        modo = r.random() < 0.5
        if modo:
            p = r.choice(["Sobre {tema}, ¿cuál de estas afirmaciones es correcta?", "Al repasar {tema}, un estudiante debe elegir la única afirmación correcta. ¿Cuál es?"]).format(tema=NOMBRE[tema]); p = _de(p)
            return Q(tema, "Concepto clave", p, [v[0]] + [f[0] for f in fs], f"La afirmación correcta es: <b>{v[0]}</b> Las demás contienen errores.")
        vs = r.sample(V, 3); f = r.choice(F)
        p = r.choice(["Sobre {tema}, ¿cuál de estas afirmaciones es <b>incorrecta</b>?", "Un compañero repasa {tema} y comete un error en una de estas afirmaciones. ¿Cuál es la incorrecta?"]).format(tema=NOMBRE[tema]); p = _de(p)
        return Q(tema, "Detectar el error", p, [f[0]] + [x[0] for x in vs], f"Es incorrecta: <b>{f[0]}</b>")
    una.__name__ = f"una_{pid}_{tema}"
    return [combo, una]

NUM = {
 "fis": {"ondas": [f_onda, f_periodo, f_eco], "mru": [f_mru, f_mru_tiempo], "movimiento": [f_acel, f_acel_calc], "newton": [f_newton, f_newton_a],
         "fuerzas": [f_peso, f_resorte], "circuitos": [f_ohm, f_serie], "potencia": [f_potencia, f_pot_vi], "optica": [f_espejo], "universo": [f_luz], "tierra": [f_sismo]},
 "qui": {"mol": [q_moles, q_moles_inv, q_particulas, q_mm], "concentracion": [q_porc, q_molar, q_molar_masa], "dilucion": [q_dil, q_dil_v],
         "leyes": [q_lavoisier, q_proust], "atomo": [q_atomo, q_ion], "hidrocarburos": [q_alcano, q_alqueno]},
 "bio": {"genetica": [b_cruce, b_genotipo], "meiosis": [b_meiosis], "mitosis": [b_mitosis_n, b_ciclo], "celula": [b_tabla_ph]},
}

def plan(pid):
    out = []
    for tema in HECHOS[pid]:
        out.append((tema, NUM[pid].get(tema, []) + hechos_tpl(pid, tema)))
    return out
