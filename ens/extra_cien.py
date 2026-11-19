"""Preguntas nuevas de Ciencias: Biología escrita a mano + Física y Química del módulo común con datos calculados."""
from lib import *
from bio_qs import B

def bio_list():
    return [{"t": t, "st": "Biología", "p": p, "o": [c, a, b, d], "ex": ex} for t, p, c, a, b, d, ex in B]

def f_ondas(r):
    f = r.choice([2, 4, 5, 10, 20]); lam = r.choice([0.5, 2, 3, 4, 1.5])
    v = f * lam
    p = f"Una onda tiene frecuencia {f} Hz y longitud de onda {fnum(lam)} m. ¿Cuál es su rapidez de propagación?"
    return Q("ondas", "Rapidez de una onda", p, opts(f"{fnum(v)} m/s", [f"{fnum(f/lam)} m/s", f"{fnum(lam/f)} m/s", f"{fnum(f+lam)} m/s"], lambda k: f"{fnum(v+k)} m/s"), f"v = λ · f = {fnum(lam)} · {f} = <b>{fnum(v)} m/s</b>.")

def f_mru(r):
    v = r.choice([5, 10, 15, 20, 25]); t = r.choice([4, 6, 8, 12])
    p = f"Un ciclista entrena en una ciclovía recta. Un amigo mide que avanza a {v} m/s constantes y lo cronometra durante {t} s. ¿Qué distancia recorrió en ese tiempo?"
    return Q("mru", "MRU", p, opts(f"{v*t} m", [f"{v+t} m", f"{fnum(v/t)} m", f"{v*t*2} m"]), f"En MRU, d = v · t = {v} · {t} = <b>{v*t} m</b>.")

def f_mruv(r):
    a = r.choice([2, 3, 4, 5]); t = r.choice([3, 4, 5, 6]); v0 = r.choice([0, 2, 4])
    v = v0 + a * t
    p = f"Un auto parte con rapidez {v0} m/s y acelera a {a} m/s² durante {t} s. ¿Qué rapidez alcanza?"
    return Q("movimiento", "Aceleración", p, opts(f"{v} m/s", [f"{a*t} m/s" if v0 else f"{a+t} m/s", f"{v0 + a*t*t} m/s", f"{v + a} m/s"]), f"v = v₀ + a·t = {v0} + {a}·{t} = <b>{v} m/s</b>.")

def f_newton(r):
    m = r.choice([2, 4, 5, 10, 20]); a = r.choice([2, 3, 5])
    p = f"Un grupo de estudiantes empuja un carro de supermercado de {m} kg y quiere que acelere a {a} m/s² sobre un piso sin roce. ¿Qué fuerza neta deben aplicarle?"
    return Q("newton", "Segunda ley de Newton", p, opts(f"{m*a} N", [f"{fnum(m/a)} N", f"{m+a} N", f"{m*a*10} N"]), f"F = m · a = {m} · {a} = <b>{m*a} N</b>.")

def f_ohm(r):
    R = r.choice([2, 4, 5, 10, 20]); I = r.choice([0.5, 1, 2, 3])
    V = R * I
    p = f"Por una resistencia de {R} Ω circula una corriente de {fnum(I)} A. ¿Cuál es el voltaje entre sus extremos?"
    return Q("circuitos", "Ley de Ohm", p, opts(f"{fnum(V)} V", [f"{fnum(R/I)} V", f"{fnum(I/R, 3)} V", f"{fnum(R+I)} V"], lambda k: f"{fnum(V+k)} V"), f"V = I · R = {fnum(I)} · {R} = <b>{fnum(V)} V</b>.")

def f_serie(r):
    a, b = r.sample([2, 3, 4, 6, 8, 12], 2)
    tipo = r.choice(["serie", "paralelo"])
    if tipo == "serie":
        c = f"{a+b} Ω"; ex = f"En serie se suman: {a} + {b} = <b>{a+b} Ω</b>."
        ds = [f"{fnum(a*b/(a+b))} Ω", f"{a*b} Ω", f"{abs(a-b)} Ω"]
    else:
        c = f"{fnum(a*b/(a+b))} Ω"; ex = f"En paralelo: R = (R₁·R₂)/(R₁+R₂) = {a*b}/{a+b} = <b>{c}</b>. Es menor que la menor de las dos."
        ds = [f"{a+b} Ω", f"{a*b} Ω", f"{fnum((a+b)/2)} Ω"]
    p = f"Dos resistencias de {a} Ω y {b} Ω se conectan en {tipo}. ¿Cuál es la resistencia equivalente?"
    return Q("circuitos", "Resistencia equivalente", p, opts(c, ds), ex)

def f_potencia(r):
    V = r.choice([110, 220]); I = r.choice([2, 5, 10])
    p = f"En la etiqueta de un artefacto no aparece la potencia, pero un electricista mide que, conectado a {V} V, circulan por él {I} A. ¿Cuál es su potencia?"
    return Q("potencia", "Potencia eléctrica", p, opts(f"{fnum(V*I)} W", [f"{fnum(V/I)} W", f"{fnum(V+I)} W", f"{fnum(V*I*I)} W"]), f"P = V · I = {V} · {I} = <b>{fnum(V*I)} W</b>.")

def q_mol(r):
    sp, M = r.choice([("H₂O", 18), ("CO₂", 44), ("NaCl", 58.5), ("O₂", 32), ("CH₄", 16)])
    n = r.choice([0.5, 2, 3, 4])
    m = n * M
    p = f"Para un experimento, un estudiante necesita exactamente {fnum(n)} mol de {sp}. ¿Cuántos gramos debe masar en la balanza? (masa molar {fnum(M)} g/mol)"
    return Q("mol", "Masa y mol", p, opts(f"{fnum(m)} g", [f"{fnum(M/n)} g", f"{fnum(M)} g", f"{fnum(m*2)} g"]), f"m = n · M = {fnum(n)} · {fnum(M)} = <b>{fnum(m)} g</b>.")

def q_conc(r):
    m = r.choice([10, 20, 30, 40]); V = r.choice([200, 250, 500])
    pv = m * 100 / V
    p = f"Se disuelven {m} g de soluto hasta completar {V} mL de disolución. ¿Cuál es la concentración en % m/v?"
    return Q("concentracion", "% masa/volumen", p, opts(f"{fnum(pv)} % m/v", [f"{fnum(m/V, 3)} % m/v", f"{fnum(V/m)} % m/v", f"{fnum(pv*2)} % m/v"]), f"% m/v = (g de soluto / mL de disolución) · 100 = {m}/{V} · 100 = <b>{fnum(pv)} %</b>.")

def q_molar(r):
    n = r.choice([0.5, 1, 2]); V = r.choice([0.25, 0.5, 2])
    M = n / V
    p = f"Se disuelven {fnum(n)} mol de soluto en agua hasta formar {fnum(V)} L de disolución. ¿Cuál es la molaridad?"
    return Q("concentracion", "Molaridad", p, opts(f"{fnum(M)} M", [f"{fnum(n*V)} M", f"{fnum(V/n)} M", f"{fnum(n+V)} M"], lambda k: f"{fnum(M+k)} M"), f"M = mol / L = {fnum(n)} / {fnum(V)} = <b>{fnum(M)} M</b>.")

def q_dil(r):
    C1 = r.choice([2, 4, 6]); V1 = r.choice([100, 200, 250]); k = r.choice([2, 4, 5])
    V2 = V1 * k; C2 = C1 / k
    p = f"Se toman {V1} mL de una disolución {C1} M y se agrega agua hasta {V2} mL. ¿Cuál es la nueva concentración?"
    return Q("dilucion", "Dilución", p, opts(f"{fnum(C2)} M", [f"{fnum(C1*k)} M", f"{C1} M", f"{fnum(C1 - 1)} M" if C1 - 1 != C2 else f"{fnum(C1+1)} M"]), f"C₁V₁ = C₂V₂ → C₂ = {C1}·{V1}/{V2} = <b>{fnum(C2)} M</b>.")

def q_atomo(r):
    el, Z, A = r.choice([("Na", 11, 23), ("Cl", 17, 35), ("Ca", 20, 40), ("Fe", 26, 56), ("Al", 13, 27), ("K", 19, 39)])
    p = f"En una tabla periódica, un estudiante lee que el {el} tiene Z = {Z} y que su isótopo más común tiene A = {A}. ¿Cuántos neutrones tiene un átomo neutro de ese isótopo?"
    return Q("atomo", "Partículas subatómicas", p, opts(str(A - Z), [str(Z), str(A), str(A + Z)]), f"Neutrones = A − Z = {A} − {Z} = <b>{A-Z}</b>.")

def q_carbono(r):
    n = r.randint(2, 6)
    nom = {2: "etano", 3: "propano", 4: "butano", 5: "pentano", 6: "hexano"}[n]
    p = f"Un combustible está formado principalmente por {nom}, un alcano de cadena abierta con {n} carbonos. ¿Cuál es su fórmula molecular?"
    return Q("hidrocarburos", "Alcanos", p, opts(f"C{n}H{2*n+2}".translate(str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")), [f"C{n}H{2*n}".translate(str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")), f"C{n}H{2*n-2}".translate(str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")), f"C{n}H{n+2}".translate(str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉"))]), f"Los alcanos siguen CₙH₂ₙ₊₂: con n = {n}, <b>C{n}H{2*n+2}</b>.")

def build(pool_from):
    return {"bio": bio_list(),
            "fis": pool_from({"ondas": [f_ondas], "mru": [f_mru], "movimiento": [f_mruv], "newton": [f_newton], "circuitos": [f_ohm, f_serie], "potencia": [f_potencia]}, 4, "fis"),
            "qui": pool_from({"mol": [q_mol], "concentracion": [q_conc, q_molar], "dilucion": [q_dil]}, 7, "qui") + pool_from({"atomo": [q_atomo]}, 5, "qui2") + pool_from({"hidrocarburos": [q_carbono]}, 3, "qui3")}
