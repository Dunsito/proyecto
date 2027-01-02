"""Banco grande para "Crea tu ensayo" (M1 y M2): preguntas nuevas armadas con las plantillas, sin repetir.
Escribe cuaderno/d-gen.js."""
import json, random, hashlib, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import gen_m1 as G
from tpl_m2 import PLAN_M2
BASICAS = {"ent_operaciones","ent_fracciones","ent_decimal_frac","pot_propiedades","pot_negativo","pot_raices","exp_productos",
           "exp_factorizar","exp_valorizar","ecu_fraccion","ecu_inecuacion","sis_resolver","cua_vertice","cua_raices"}
import tpl_n, tpl_a, tpl_gd, tpl_paes
def seed(*p): return int(hashlib.sha256("|".join(map(str,p)).encode()).hexdigest()[:12],16)
def nivel(f):
    if f.__name__ in BASICAS: return 1
    return 3 if f.__module__ == "tpl_paes" else 2
def todas(mod, tema):
    return [f for n,f in vars(mod).items() if callable(f) and getattr(f,"__module__","")==mod.__name__ and not n.startswith("_")]
def armar(tag, plan, per_tpl):
    out=[]
    for tema, tpls in plan:
        seen=set()
        for f in tpls:
            n=0; lim=per_tpl*(3 if tag=="m1" and nivel(f)==3 else 1)
            for j in range(lim*15):
                if n>=lim: break
                try: q=f(random.Random(seed(tag,tema,f.__name__,j)))
                except (ValueError,AssertionError,ZeroDivisionError,IndexError): continue
                if q["p"] in seen or len(q["o"])!=4 or len(set(q["o"]))!=4: continue
                seen.add(q["p"]); q["t"]=tema; q["lvl"]=nivel(f) if tag=="m1" else 3; q.pop("eje",None); out.append(q); n+=1
    return out
# M1: todas las plantillas de cada tema (también las de cálculo directo, como nivel básico)
import gen_m1
orig = {"enteros":tpl_n.ENTEROS,"porcentaje":tpl_n.PORCENTAJE,"potencias":tpl_n.POTENCIAS,"expresiones":tpl_a.EXPRESIONES,
        "proporcionalidad":tpl_a.PROPORCIONALIDAD,"ecuaciones":tpl_a.ECUACIONES,"sistemas":tpl_a.SISTEMAS,"lineal":tpl_a.LINEAL,
        "cuadratica":tpl_a.CUADRATICA}
plan1=[]
for tema,_,_,tpls in G.PLAN:
    fs=list(dict.fromkeys(list(orig.get(tema,[]))+list(tpls)))
    plan1.append((tema,fs))
M1=armar("m1",plan1,80)
M2=armar("m2",list(PLAN_M2.items()),100)
# M2: nivel 2 para las plantillas de cálculo, 3 para situaciones
for q in M2:
    q["lvl"]=2 if len(q["p"])<140 else 3
import tpl_cien_gen as CG, tpl_his_gen as HG
OTROS={}
for pid in ["fis","qui","bio"]:
    OTROS[pid]=armar(pid,CG.plan(pid),90)
OTROS["his"]=armar("his",HG.plan(),130)
for pid,L in OTROS.items():
    for q in L: q["lvl"]=3 if q.get("st")=="Análisis de afirmaciones" else (1 if q.get("st")=="Concepto clave" else 2)
# las tandas de generador.py van siempre al final, para no mover de lugar las preguntas antiguas
import generador
POOL=generador.sumar_tandas(dict({"m1":M1,"m2":M2},**OTROS))
js="/* Banco para \"Crea tu ensayo\": preguntas originales estilo PAES armadas con plantillas (respuestas verificadas). */\nwindow.GEN_POOL="+json.dumps(POOL,ensure_ascii=False,separators=(",",":"))+";\n"
open(os.path.join(os.path.dirname(__file__),"..","cuaderno","d-gen.js"),"w",encoding="utf-8",newline="\n").write(js)
from collections import Counter
print(len(M1),len(M2),{k:len(v) for k,v in OTROS.items()},len(js)//1024,"KB",Counter(q["lvl"] for q in M1),Counter(q["lvl"] for q in M2))
