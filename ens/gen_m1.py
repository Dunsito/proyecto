"""Arma 5 ensayos completos de M1 (65 preguntas cada uno) y escribe cuaderno/d-ens-m1.js."""
import json, random, hashlib, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from tpl_n import ENTEROS, PORCENTAJE, POTENCIAS
from tpl_a import EXPRESIONES, PROPORCIONALIDAD, ECUACIONES, SISTEMAS, LINEAL, CUADRATICA
from tpl_gd import PITAGORAS, CUERPOS, SEMEJANZA, ISOMETRIAS, GRAFICOS, POSICION, PROBABILIDAD
import tpl_paes as P

# Estilo PAES real: se quitan los ejercicios de cálculo directo ("¿cuál es el valor de…?") y se cambian por
# situaciones de la vida diaria, preguntas de "¿qué expresión representa…?" y análisis de errores (tpl_paes.py).
def _sin(lista, *quitar):
    return [f for f in lista if f.__name__ not in quitar]
ENTEROS = _sin(ENTEROS, "ent_operaciones", "ent_fracciones", "ent_decimal_frac") + [P.ent_compra, P.ent_bencina, P.ent_ahorro_modelo]
PORCENTAJE = PORCENTAJE + [P.por_modelo_desc, P.por_anterior]
POTENCIAS = _sin(POTENCIAS, "pot_propiedades", "pot_negativo", "pot_raices") + [P.pot_archivos, P.pot_terrenos, P.pot_error]
EXPRESIONES = _sin(EXPRESIONES, "exp_productos", "exp_factorizar", "exp_valorizar") + [P.exp_cinta, P.exp_costo, P.exp_plaza]
ECUACIONES = _sin(ECUACIONES, "ecu_fraccion", "ecu_inecuacion") + [P.ecu_presupuesto, P.ecu_dinero]
SISTEMAS = _sin(SISTEMAS, "sis_resolver") + [P.sis_modelo]
CUADRATICA = _sin(CUADRATICA, "cua_vertice", "cua_raices") + [P.cua_area, P.cua_suelo]

# Distribución por tema: sigue lo que trajeron las PAES oficiales (Invierno 2026 ≈ N18 · A20 · G11 · D16)
PLAN = [  # (tema, eje, cantidad, plantillas)
    ("enteros", "N", 7, ENTEROS), ("porcentaje", "N", 5, PORCENTAJE), ("potencias", "N", 6, POTENCIAS),
    ("expresiones", "A", 3, EXPRESIONES), ("proporcionalidad", "A", 4, PROPORCIONALIDAD), ("ecuaciones", "A", 5, ECUACIONES),
    ("sistemas", "A", 2, SISTEMAS), ("lineal", "A", 3, LINEAL), ("cuadratica", "A", 3, CUADRATICA),
    ("pitagoras", "G", 4, PITAGORAS), ("cuerpos", "G", 2, CUERPOS), ("semejanza", "G", 2, SEMEJANZA), ("isometrias", "G", 3, ISOMETRIAS),
    ("graficos", "D", 8, GRAFICOS), ("posicion", "D", 3, POSICION), ("probabilidad", "D", 5, PROBABILIDAD),
]
assert sum(n for _, _, n, _ in PLAN) == 65

# Tabla oficial de transformación de puntaje, PAES Regular M1, Admisión 2026 (correctas de 60 → puntaje)
CONV = [100, 170, 194, 216, 236, 256, 275, 292, 307, 320, 334, 349, 365, 380, 393, 403, 412, 421, 432, 446, 460,
        474, 486, 495, 502, 508, 516, 526, 539, 553, 567, 579, 587, 595, 601, 609, 618, 631, 645, 660, 672,
        682, 690, 699, 710, 723, 738, 753, 767, 780, 793, 807, 824, 842, 861, 880, 900, 923, 948, 975, 1000]
assert len(CONV) == 61

def seed(*parts):
    return int(hashlib.sha256("|".join(map(str, parts)).encode()).hexdigest()[:12], 16)

def build(k):
    qs = []
    seen = set()
    for tema, eje, n, tpls in PLAN:
        L = len(tpls)
        for j in range(n):
            f = tpls[(k * n + j) % L]
            for attempt in range(30):
                q = f(random.Random(seed("m1", k, tema, j, attempt)))
                key = q["p"]
                if key not in seen:
                    seen.add(key); break
            q["eje"] = eje
            qs.append(q)
    # orden: por eje (como en la PAES) y mezclado dentro de cada eje
    rng = random.Random(seed("orden", k))
    out = []
    for e in "NAGD":
        grupo = [q for q in qs if q["eje"] == e]
        rng.shuffle(grupo)
        out += grupo
    piloto = sorted(random.Random(seed("piloto", k)).sample(range(1, 66), 5))
    return {"id": f"m1-{k+1}", "n": k + 1, "qs": out, "piloto": piloto}

ENS = [build(k) for k in range(8)]  # 8 ensayos (antes 5: los 5 primeros no cambian)
# chequeos
for e in ENS:
    assert len(e["qs"]) == 65
    for q in e["qs"]:
        assert len(q["o"]) == 4 and len(set(q["o"])) == 4
data = {"m1": {"conv": CONV, "convFuente": "Tabla de transformación de puntaje · PAES Regular M1, Admisión 2026 (DEMRE)",
               "minutos": 140, "ensayos": ENS}}
js = "/* Ultra intensivo: ensayos completos de M1 generados con respuestas verificadas. */\nwindow.ENSAYOS = window.ENSAYOS || {};\nObject.assign(window.ENSAYOS, " + json.dumps(data, ensure_ascii=False) + ");\n"
dst = os.path.join(os.path.dirname(__file__), "..", "cuaderno", "d-ens-m1.js")
open(dst, "w", encoding="utf-8", newline="\n").write(js)
tot = sum(len(e["qs"]) for e in ENS)
plantillas = sum(len(t) for _, _, _, t in PLAN)
print(f"{len(ENS)} ensayos · {tot} preguntas · {plantillas} plantillas · {len(js)//1024} KB")
from collections import Counter
for e in ENS:
    c = Counter(q["eje"] for q in e["qs"]); print(e["id"], dict(c), "piloto", e["piloto"])
