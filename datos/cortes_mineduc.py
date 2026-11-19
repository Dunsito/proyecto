"""Puntaje de corte de TODAS las carreras, calculado desde la base oficial del Ministerio de Educación.

Fuente: datosabiertos.mineduc.cl → Pruebas de admisión a la educación superior → "PAES 2026 – Postulantes"
(archivo C_POSTULANTES_SELECCION_PAES_<año>_PUB_MRUN.csv, datos anonimizados: sin nombres ni RUT).
El corte es el puntaje ponderado más bajo entre los SELECCIONADOS por cupo regular de cada carrera
(ESTADO_PREF = 24 "en lista de seleccionados", TIPO_PREF = REGULAR): el "último seleccionado".

Uso (cada año, cuando el Mineduc publique la base nueva, más o menos en julio):
  python datos/cortes_mineduc.py <ruta al CSV de postulantes> <año de admisión>
  python datos/cortes.py
El CSV no se guarda en el proyecto: solo el resultado, datos/cortes_mineduc.json (código DEMRE → puntaje).
"""
import csv, json, sys

ruta, anio = sys.argv[1], int(sys.argv[2])
corte = {}
with open(ruta, encoding='latin-1', newline='') as f:
    for row in csv.DictReader(f, delimiter=';'):
        if row['ESTADO_PREF'].strip() != '24' or row['TIPO_PREF'].strip() != 'REGULAR':
            continue
        cod, p = row['COD_CARRERA_PREF'].strip(), float(row['PTJE_PREF'].replace(',', '.'))
        if 100 <= p <= 1000 and (cod not in corte or p < corte[cod]):
            corte[cod] = p
out = {
    'tipo': 'último seleccionado (cupo regular)',
    'admision': anio,
    'fuente': 'https://datosabiertos.mineduc.cl/pruebas-de-admision-a-la-educacion-superior/',
    'cortes': {k: round(v, 2) for k, v in sorted(corte.items())},
}
json.dump(out, open('datos/cortes_mineduc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(corte), 'carreras con corte')
