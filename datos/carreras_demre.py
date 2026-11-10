"""Arma static/carreras.json con la Oferta Definitiva de Carreras, Vacantes y Ponderaciones (Admisión 2027) del DEMRE.
Uso:  pip install pdfplumber
      python datos/carreras_demre.py ruta/al/2027-26-09-24-oferta-definitiva-carreras-p2027.pdf
PDF oficial: https://demre.cl/publicaciones/pdf/2027-26-09-24-oferta-definitiva-carreras-p2027.pdf
Solo se guardan datos públicos de las carreras (código, nombre, sede, ponderaciones, mínimos, vacantes)."""
import pdfplumber, re, json, collections, sys, os

PDF = sys.argv[1]
KEYS = [('nem', ['NEM']), ('rk', ['RANKING']), ('cl', ['LECTORA']), ('m1', ['MATEMÁTICA 1']), ('his', ['CIENCIAS  SOCIALES', 'HISTORIA']),
        ('cien', ['CIENCIAS']), ('m2', ['MATEMÁTICA 2']), ('esp', ['ESPECIAL']), ('minp', ['PONDERADO']), ('minm', ['PROMEDIO']), ('vac', ['REGULAR'])]
CAMPOS = ['nem', 'rk', 'cl', 'm1', 'his', 'cien', 'm2', 'esp', 'minp', 'minm']
CHICAS = {'de', 'del', 'en', 'y', 'e', 'con', 'la', 'el', 'los', 'las', 'a', 'para', 'por', 'o', 'u', 'al'}
SIGLAS = {'UC', 'UDP', 'UAI', 'UTEM', 'UCSC', 'UST', 'II', 'III', 'IV', 'TIC', 'TI', 'PACE', 'UNAB', 'USS', 'CS.'}

def bonito(s):
    out = []
    for i, w in enumerate(s.lower().split()):
        if w.upper() in SIGLAS: out.append(w.upper())
        elif i and w in CHICAS: out.append(w)
        else: out.append(w[:1].upper() + w[1:])
    return ' '.join(out).replace(' ,', ',')

p = pdfplumber.open(PDF)
# Índice (página 2): "N NOMBRE PÁGINA"
indice = []
for m in re.finditer(r'^\d+ ((?:PONTIFICIA )?UNIVERSIDAD[^\n]*?) (\d+)$', p.pages[1].extract_text(), re.M):
    indice.append((int(m.group(2)), bonito(m.group(1)).replace("O’higgins", "O’Higgins").replace('CS.', 'Cs.').replace('Bío-bío', 'Bío-Bío')
                   .replace('de la Frontera', 'de La Frontera').replace('de la Serena', 'de La Serena').replace('de los Lagos', 'de Los Lagos')))
indice.sort()
assert len(indice) >= 40, indice

def uni_de(pagina_impresa):
    u = None
    for ini, nombre in indice:
        if pagina_impresa >= ini: u = nombre
    return u

filas = []
for i, pg in enumerate(p.pages):
    txt = pg.extract_text() or ''
    if 'PONDERACIÓN' not in txt or 'COD' not in txt or i + 1 < indice[0][0]: continue
    g = collections.defaultdict(list)
    for c in pg.chars:
        if not c.get('upright', True): g[round((c['x0'] + c['x1']) / 2)].append(c)
    labels = [(x, ''.join(c['text'] for c in sorted(g[x], key=lambda c: -c['top']))) for x in sorted(g)]
    cols = {}
    for x, l in labels:
        for k, kw in KEYS:
            if k in cols: continue
            if any(w in l for w in kw):
                if k == 'cien' and ('SOCIALES' in l or 'HISTORIA' in l): continue
                if k == 'cl' and 'MATEM' in l: continue
                cols[k] = x; break
    if len(cols) < 10: continue
    ws = pg.extract_words()
    lug = [w for w in ws if w['text'] == 'LUGAR']
    lugx = lug[0]['x0'] - 8 if lug else 270
    codes = [w for w in ws if re.fullmatch(r'\d{5}', w['text']) and w['x0'] < 130]
    for k, cw in enumerate(codes):
        top = cw['top']; vals = {}
        for w in ws:
            if abs(w['top'] - top) >= 3 or w['x0'] <= cols['nem'] - 14 or w['text'] == 'o': continue
            xc = (w['x0'] + w['x1']) / 2
            kk = min(cols, key=lambda c: abs(cols[c] + 4 - xc))
            if abs(cols[kk] + 4 - xc) < 14: vals[kk] = w['text']
        prev = codes[k - 1]['top'] if k else top - 30
        nxt = codes[k + 1]['top'] if k + 1 < len(codes) else top + 30
        nw = [w for w in ws if w['x0'] > cw['x1'] + 3 and w['x1'] < lugx and (prev + top) / 2 < w['top'] < (top + nxt) / 2]
        nombre = ' '.join(w['text'] for w in sorted(nw, key=lambda w: (round(w['top']), w['x0'])))
        nombre = re.sub(r'\s*(\(\d+\))+', '', nombre).strip()
        pw = [w for w in ws if w['x0'] >= lugx - 2 and w['x1'] < cols['nem'] - 10 and abs(w['top'] - top) < 9]
        sede = re.sub(r'\s*(\(\d+\))+', '', ' '.join(w['text'] for w in sorted(pw, key=lambda w: (round(w['top']), w['x0'])))).strip()
        num = {c: (int(vals[c]) if vals.get(c, '').isdigit() else 0) for c in CAMPOS}
        filas.append((cw['text'], bonito(nombre), bonito(sede), uni_de(i + 1), num))

unis = sorted({f[3] for f in filas})
vistos, out = set(), []
for cod, nombre, sede, uni, n in filas:
    if cod in vistos: continue
    vistos.add(cod)
    suma = n['nem'] + n['rk'] + n['cl'] + n['m1'] + max(n['his'], n['cien']) + n['m2'] + n['esp']
    assert suma == 100, (cod, nombre, n)
    out.append([cod, nombre, sede, unis.index(uni)] + [n[c] for c in CAMPOS])
os.makedirs('static', exist_ok=True)
json.dump({'fuente': 'DEMRE, Oferta Definitiva de Carreras, Vacantes y Ponderaciones, Admisión 2027 (24 de septiembre de 2026)',
           'campos': ['cod', 'nombre', 'sede', 'u'] + CAMPOS, 'u': unis, 'c': out},
          open('static/carreras.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'carreras de', len(unis), 'universidades')
