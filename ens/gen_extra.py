"""Genera cuaderno/d-ens-extra.js: preguntas nuevas para completar 5 ensayos de M2, Ciencias y CL."""
import json, random, hashlib, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from tpl_m2 import PLAN_M2

def seed(*p): return int(hashlib.sha256("|".join(map(str, p)).encode()).hexdigest()[:12], 16)

def pool_from(plan, per, tag):
    by = {}
    for tema, tpls in plan.items():
        seen, out = set(), []
        for j in range(per * 40):
            if len(out) >= per: break
            try: q = tpls[j % len(tpls)](random.Random(seed(tag, tema, j)))
            except (ValueError, AssertionError, ZeroDivisionError): continue
            if q["p"] in seen: continue
            seen.add(q["p"]); out.append(q)
        assert len(out) == per, (tag, tema, len(out))
        by[tema] = out
    res = []  # round-robin para que cada ensayo quede balanceado
    for i in range(per):
        for tema in plan: res.append(by[tema][i])
    return res

EXTRA = {"m2": pool_from(PLAN_M2, 12, "m2")}
try:
    import extra_cien; EXTRA.update(extra_cien.build(pool_from))
except ImportError: pass
try:
    import extra_cl; EXTRA["cl"] = extra_cl.build()
except ImportError: pass
# Ensayos de Historia, Física y Química. Las preguntas nuevas de Física y Química se agregan AL FINAL
# de las listas: así los ensayos de Biología (que usan las primeras) no cambian.
# M2: 150 preguntas más AL FINAL para llegar a 8 ensayos (sin repetir enunciados ya publicados).
_vistos = {q["p"] for q in EXTRA["m2"]}
for _tag in ("m2b", "m2c", "m2d"):
    for q in pool_from(PLAN_M2, 10, _tag):
        if q["p"] not in _vistos and len(EXTRA["m2"]) < 360: _vistos.add(q["p"]); EXTRA["m2"].append(q)
import extra_his, extra_cien2
EXTRA["his"] = extra_his.build()
_c2 = extra_cien2.build()
EXTRA["fis"] = EXTRA["fis"] + _c2["fis"]
EXTRA["qui"] = EXTRA["qui"] + _c2["qui"]
out = os.path.join(os.path.dirname(__file__), "..", "cuaderno", "d-ens-extra.js")
open(out, "w", encoding="utf-8", newline="\n").write("window.ENS_EXTRA=" + json.dumps(EXTRA, ensure_ascii=False, separators=(",", ":")) + ";\n")
print({k: len(v) for k, v in EXTRA.items()})
