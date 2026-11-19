"""Suma a static/carreras.json los puntajes de corte del año pasado.
1) Base: datos/cortes_mineduc.json, el último seleccionado de TODAS las carreras, calculado con la base oficial
   del Ministerio de Educación (ver datos/cortes_mineduc.py).
2) Encima, si existe, el dato que publica la propia universidad (datos/cortes/*.json: universidad, tipo
   "último matriculado" o "último seleccionado", admision, fuente y cortes {código DEMRE: puntaje}).
En carreras.json, el campo "cs" dice de dónde viene cada corte: 1 = Mineduc, 0 = la universidad.
Correr también después de regenerar carreras.json con carreras_demre.py."""
import json, glob, os
P = 'static/carreras.json'
d = json.load(open(P, encoding='utf-8'))
campos = d['campos']
for k in ('corte', 'cs'):
    if k not in campos:
        campos.append(k); [r.append(0) for r in d['c']]
ic, ics = campos.index('corte'), campos.index('cs'); idx = {r[0]: r for r in d['c']}
for r in d['c']: r[ic] = 0; r[ics] = 0
fuentes = {}
M = os.path.join('datos', 'cortes_mineduc.json')
if os.path.exists(M):
    j = json.load(open(M, encoding='utf-8')); n = 0
    for cod, v in j['cortes'].items():
        r = idx.get(cod)
        if r is None or not (100 <= v <= 1000): continue
        r[ic] = round(v, 2); r[ics] = 1; n += 1
    fuentes['m'] = {'tipo': j['tipo'], 'admision': j['admision'], 'fuente': j['fuente']}
    print(M, n, 'cortes (de', len(j['cortes']), 'en la base; el resto no está en la oferta 2027)')
for f in sorted(glob.glob(os.path.join('datos', 'cortes', '*.json'))):
    j = json.load(open(f, encoding='utf-8'))
    assert j['universidad'] in d['u'], (f, j['universidad'])
    ui = d['u'].index(j['universidad']); n = 0
    for cod, v in j['cortes'].items():
        assert 100 <= v <= 1000, (f, cod, v)
        r = idx.get(cod)
        if r is None or r[3] != ui: print('  ojo:', f, cod, 'no está en la oferta 2027 de esa universidad'); continue
        r[ic] = round(v, 2); r[ics] = 0; n += 1
    fuentes[str(ui)] = {'tipo': j['tipo'], 'admision': j['admision'], 'fuente': j['fuente']}
    print(f, n, 'cortes')
d['cortes'] = fuentes
json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('carreras con corte:', sum(1 for r in d['c'] if r[ic]), 'de', len(d['c']))
