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
out = os.path.join(os.path.dirname(__file__), "..", "cuaderno", "d-ens-extra.js")
open(out, "w", encoding="utf-8").write("window.ENS_EXTRA=" + json.dumps(EXTRA, ensure_ascii=False, separators=(",", ":")) + ";\n")
print({k: len(v) for k, v in EXTRA.items()})
