"""Suma a static/carreras.json los puntajes de corte del año pasado que publica cada universidad.
Cada archivo datos/cortes/*.json trae: universidad, tipo ("último matriculado" o "último seleccionado"),
admision (año), fuente (enlace oficial) y cortes {código DEMRE: puntaje}.
Para agregar una universidad: crea su archivo y corre  python datos/cortes.py
(correr también después de regenerar carreras.json con carreras_demre.py)."""
import json, glob, os
P = 'static/carreras.json'
d = json.load(open(P, encoding='utf-8'))
campos = d['campos']
if 'corte' not in campos:
    campos.append('corte'); [r.append(0) for r in d['c']]
ic = campos.index('corte'); idx = {r[0]: r for r in d['c']}
for r in d['c']: r[ic] = 0
fuentes = {}
for f in sorted(glob.glob(os.path.join('datos', 'cortes', '*.json'))):
    j = json.load(open(f, encoding='utf-8'))
    assert j['universidad'] in d['u'], (f, j['universidad'])
    ui = d['u'].index(j['universidad']); n = 0
    for cod, v in j['cortes'].items():
        assert 100 <= v <= 1000, (f, cod, v)
        r = idx.get(cod)
        if r is None or r[3] != ui: print('  ojo:', f, cod, 'no está en la oferta 2027 de esa universidad'); continue
        r[ic] = round(v, 2); n += 1
    fuentes[str(ui)] = {'tipo': j['tipo'], 'admision': j['admision'], 'fuente': j['fuente']}
    print(f, n, 'cortes')
d['cortes'] = fuentes
json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('carreras con corte:', sum(1 for r in d['c'] if r[ic]))
