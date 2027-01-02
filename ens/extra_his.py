"""Preguntas nuevas de Historia y Ciencias Sociales para los ensayos.
Mitad escritas a mano (his_qs.py) y mitad armadas con datos verificables:
fechas de hechos, definiciones de conceptos y cálculos económicos simples."""
import random
from lib import Q, opts, fnum, money
from his_qs import H

def hand_list():
    return [{"t": t, "st": "Historia", "p": p, "o": [c, a, b, d], "ex": ex} for t, p, c, a, b, d, ex in H]

# ---------------- tiempo histórico: hechos con su año ----------------
# Solo hechos con un año preciso y conocido. (año, hecho)
EVENTOS = [
    (1776, "la declaración de independencia de Estados Unidos"),
    (1789, "el inicio de la Revolución Francesa"),
    (1810, "la formación de la Primera Junta Nacional de Gobierno en Chile"),
    (1817, "la batalla de Chacabuco"),
    (1823, "la abdicación de Bernardo O'Higgins"),
    (1833, "la promulgación de la Constitución de 1833"),
    (1842, "la fundación de la Universidad de Chile"),
    (1848, "las revoluciones liberales y nacionalistas en Europa"),
    (1879, "el inicio de la Guerra del Pacífico"),
    (1891, "la guerra civil chilena que enfrentó al presidente Balmaceda con el Congreso"),
    (1907, "la matanza de la Escuela Santa María de Iquique"),
    (1914, "el inicio de la Primera Guerra Mundial"),
    (1917, "la Revolución Rusa"),
    (1920, "la Ley de Instrucción Primaria Obligatoria en Chile"),
    (1925, "la promulgación de la Constitución de 1925"),
    (1929, "la caída de la bolsa de Nueva York"),
    (1933, "la llegada de Hitler al poder en Alemania"),
    (1939, "la creación de la CORFO"),
    (1945, "la fundación de la ONU"),
    (1948, "la Declaración Universal de los Derechos Humanos"),
    (1949, "la aprobación del voto femenino en elecciones presidenciales y parlamentarias en Chile"),
    (1959, "el triunfo de la Revolución Cubana"),
    (1961, "la construcción del muro de Berlín"),
    (1967, "la Ley de Reforma Agraria del gobierno de Eduardo Frei Montalva"),
    (1971, "la nacionalización de la gran minería del cobre"),
    (1973, "el golpe de Estado en Chile"),
    (1980, "el plebiscito que aprobó la Constitución de 1980"),
    (1988, "el plebiscito del Sí y el No"),
    (1991, "la disolución de la Unión Soviética"),
    (2004, "la publicación del Informe Valech sobre prisión política y tortura"),
    (2005, "la reforma constitucional que eliminó los senadores designados"),
]
cap = lambda s: s[0].upper() + s[1:]

def pick_events(r, n, gap=4):
    for _ in range(200):
        ev = r.sample(EVENTOS, n)
        ys = sorted(y for y, _ in ev)
        if all(b - a >= gap for a, b in zip(ys, ys[1:])):
            return ev
    raise ValueError("sin combinación")

def es_lado(hecho, antes):
    plural = hecho.lower().startswith(("las ", "los "))
    return ("son " if plural else "es ") + ("anterior" if antes else "posterior") + ("es" if plural else "")

def h_relativo(r, antes):
    """¿Qué hecho ocurrió antes (o después) de un hecho ancla? Una sola alternativa cumple; las otras quedan al otro lado."""
    ay, ae = r.choice(EVENTOS)
    lado_ok = [x for x in EVENTOS if (x[0] <= ay - 4 if antes else x[0] >= ay + 4)]
    lado_no = [x for x in EVENTOS if (x[0] >= ay + 3 if antes else x[0] <= ay - 3)]
    if not lado_ok or len(lado_no) < 3: raise ValueError
    ok = r.choice(lado_ok); ds = r.sample(lado_no, 3)
    p = f"¿Cuál de los siguientes hechos ocurrió <b>{'antes' if antes else 'después'}</b> de {ae} ({ay})?"
    ex = (f"Solo {ok[1]} ({ok[0]}) {es_lado(ok[1], antes)} a {ay}. Las otras: "
          + ", ".join(f"{e} ({y})" for y, e in sorted(ds)) + ".")
    return Q("habilidades", "Tiempo histórico", p, [cap(ok[1])] + [cap(e) for y, e in ds], ex)

def h_primero(r): return h_relativo(r, True)
def h_ultimo(r): return h_relativo(r, False)

PERMS = ["I – II – III", "I – III – II", "II – I – III", "II – III – I", "III – I – II", "III – II – I"]
def h_orden(r):
    ev = pick_events(r, 3, gap=5)
    lab = ["I", "II", "III"]
    order = sorted(range(3), key=lambda i: ev[i][0])
    correct = " – ".join(lab[i] for i in order)
    others = [x for x in PERMS if x != correct]
    r.shuffle(others)
    p = ("Ordena cronológicamente, del más antiguo al más reciente:<ol class=\"roman\">"
         + "".join(f"<li><b>{l})</b> {cap(e)}</li>" for l, (y, e) in zip(lab, ev)) + "</ol>")
    ex = "Orden: " + " → ".join(f"{lab[i]}) {cap(ev[i][1])} ({ev[i][0]})" for i in order) + "."
    return Q("habilidades", "Tiempo histórico", p, [correct] + others[:3], ex)

# ---------------- conceptos: (tema, concepto, definición) por grupo ----------------
CONCEPTOS = {
 "economia": [
  ("mercado", "Escasez", "la situación en que los recursos son limitados frente a necesidades que son ilimitadas"),
  ("mercado", "Costo de oportunidad", "el valor de la mejor alternativa a la que se renuncia al tomar una decisión"),
  ("mercado", "Inflación", "el alza sostenida y generalizada del nivel de precios"),
  ("mercado", "Deflación", "la baja sostenida y generalizada del nivel de precios"),
  ("mercado", "Bien sustituto", "un bien que puede reemplazar a otro para satisfacer la misma necesidad"),
  ("mercado", "Bien complementario", "un bien que se consume junto con otro"),
  ("mercado", "Monopolio", "un mercado con un solo vendedor u oferente"),
  ("mercado", "Oligopolio", "un mercado dominado por unos pocos oferentes"),
  ("mercado", "Colusión", "un acuerdo ilegal entre competidores para fijar precios o repartirse el mercado"),
  ("mercado", "Precio de equilibrio", "el precio al que la cantidad ofrecida es igual a la cantidad demandada"),
  ("mercado", "Tasa de interés", "el precio del dinero: lo que se paga por usar dinero prestado"),
  ("mercado", "IVA", "el impuesto que se aplica al precio de la mayoría de los bienes y servicios que se compran"),
  ("mercado", "Índice de Precios al Consumidor (IPC)", "el indicador que mide la variación de precios de una canasta de bienes y servicios"),
  ("desarrollo", "Producto Interno Bruto (PIB)", "el valor de todos los bienes y servicios finales producidos en un país durante un período"),
  ("desarrollo", "Arancel", "el impuesto que se cobra a los productos importados"),
  ("desarrollo", "Tratado de libre comercio", "un acuerdo entre países para reducir o eliminar los aranceles entre ellos"),
  ("desarrollo", "Externalidad negativa", "el costo que una actividad económica impone a terceros que no participan en ella"),
  ("desarrollo", "Desarrollo sustentable", "el desarrollo que satisface las necesidades actuales sin comprometer las de las generaciones futuras"),
 ],
 "laboral": [
  ("laboral", "Contrato de trabajo", "el acuerdo por el que una persona presta servicios bajo dependencia a cambio de una remuneración"),
  ("laboral", "Sindicato", "la organización de trabajadores que defiende sus intereses colectivos"),
  ("laboral", "Negociación colectiva", "el proceso en que trabajadores organizados y empleador acuerdan condiciones de trabajo y remuneraciones"),
  ("laboral", "Huelga", "la paralización del trabajo acordada por los trabajadores dentro de una negociación colectiva"),
  ("laboral", "Finiquito", "el documento que acredita el término de la relación laboral y los pagos correspondientes"),
  ("laboral", "Ingreso mínimo", "el monto más bajo que la ley permite pagar por una jornada completa de trabajo"),
  ("laboral", "Cotización previsional", "el porcentaje del sueldo que se descuenta para financiar la pensión de vejez"),
 ],
 "ciudadania": [
  ("democracia", "Soberanía", "el poder supremo que reside en la nación y que el pueblo ejerce mediante elecciones y plebiscitos"),
  ("democracia", "Separación de poderes", "la distribución de las funciones del Estado en órganos distintos para evitar la concentración del poder"),
  ("democracia", "Sufragio universal", "el derecho a voto de todos los ciudadanos, sin distinción de sexo, riqueza o educación"),
  ("democracia", "Estado de derecho", "la situación en que gobernantes y gobernados están sometidos a la ley"),
  ("democracia", "Plebiscito", "la votación en que la ciudadanía aprueba o rechaza una propuesta"),
  ("democracia", "Probidad", "la conducta honesta y leal en la función pública, que pone el interés general sobre el particular"),
  ("democracia", "Pluralismo", "el reconocimiento y respeto de la diversidad de ideas y grupos en la sociedad"),
 ],
 "instituciones": [
  ("instituciones", "Contraloría General de la República", "controla la legalidad de los actos de la administración del Estado y fiscaliza el uso de los fondos públicos"),
  ("instituciones", "Tribunal Constitucional", "controla que las leyes respeten la Constitución"),
  ("instituciones", "Ministerio Público", "dirige la investigación de los delitos y ejerce la acción penal pública"),
  ("instituciones", "Defensoría Penal Pública", "entrega defensa gratuita a las personas imputadas que no tienen abogado"),
  ("instituciones", "Servicio Electoral (Servel)", "administra el padrón electoral y supervigila los procesos electorales"),
  ("instituciones", "Banco Central", "es un organismo autónomo encargado de velar por la estabilidad de los precios"),
  ("instituciones", "Corte Suprema", "es el máximo tribunal del Poder Judicial"),
  ("instituciones", "Defensoría de la Niñez", "promueve y protege los derechos de niñas, niños y adolescentes"),
  ("instituciones", "Instituto Nacional de Derechos Humanos (INDH)", "promueve y protege los derechos humanos de las personas que habitan en Chile"),
 ],
 "acciones": [
  ("instituciones", "Recurso de protección", "una acción ante la Corte de Apelaciones para resguardar derechos constitucionales amenazados por actos ilegales o arbitrarios"),
  ("instituciones", "Recurso de amparo", "una acción para proteger la libertad personal frente a arrestos o detenciones ilegales"),
  ("instituciones", "Requerimiento de inaplicabilidad", "una solicitud al Tribunal Constitucional para que una ley no se aplique en un caso concreto por ser contraria a la Constitución"),
  ("instituciones", "Acusación constitucional", "un procedimiento en que la Cámara de Diputadas y Diputados acusa a altas autoridades por infracciones graves y el Senado resuelve"),
 ],
 "medios": [
  ("medios", "Desinformación", "la información falsa o engañosa difundida a propósito"),
  ("medios", "Brecha digital", "la desigualdad en el acceso y el uso de las tecnologías de la información"),
  ("medios", "Huella digital", "el rastro de datos que una persona deja al usar internet"),
  ("medios", "Ciberacoso", "el hostigamiento reiterado a una persona por medios digitales"),
  ("medios", "Libertad de expresión", "el derecho a buscar, recibir y difundir informaciones e ideas sin censura previa"),
 ],
 "historia": [
  ("liberalismo", "Liberalismo", "la corriente que defiende las libertades individuales, la limitación del poder y la igualdad ante la ley"),
  ("liberalismo", "Conservadurismo", "la corriente que valora el orden tradicional, la religión y los cambios graduales"),
  ("liberalismo", "Nacionalismo", "la ideología que exalta la identidad de una nación y busca su unidad o autonomía"),
  ("cuestionsocial", "Socialismo", "la doctrina que propone la propiedad colectiva de los medios de producción"),
  ("cuestionsocial", "Cuestión social", "el conjunto de problemas sociales que trajeron la industrialización y la urbanización entre fines del siglo XIX y comienzos del XX"),
  ("entreguerras", "Industrialización por sustitución de importaciones", "el modelo que busca producir en el país lo que antes se importaba, con apoyo del Estado"),
  ("entreguerras", "Populismo", "el liderazgo que apela directamente al pueblo con un discurso de oposición a las élites"),
  ("entreguerras", "Estado de bienestar", "el Estado que garantiza servicios sociales como salud, educación y previsión"),
  ("entreguerras", "Totalitarismo", "el régimen que controla todos los ámbitos de la vida, con partido único y represión"),
  ("posguerra", "Descolonización", "el proceso por el que las colonias de Asia y África obtuvieron su independencia"),
  ("guerrafria", "Guerra Fría", "el enfrentamiento político, ideológico y económico entre EE.UU. y la URSS sin guerra directa entre ellos"),
  ("guerrafria", "Globalización", "la creciente interconexión económica, cultural y tecnológica entre los países"),
  ("transicion", "Neoliberalismo", "el modelo que reduce el rol del Estado en la economía y promueve el libre mercado y las privatizaciones"),
  ("dictadura", "Doctrina de Seguridad Nacional", "la concepción que veía en el \"enemigo interno\" una amenaza y que justificó la represión en dictaduras latinoamericanas"),
 ],
}
REVERSE = {"historia", "instituciones", "acciones", "laboral"}   # grupos que también se preguntan al revés

# Distractores escritos a mano donde los sorteados dejaban la correcta mucho más larga que el resto.
# Reemplazan a las alternativas 1 a 3 (la pregunta, la correcta y su posición no cambian).
OTROS_TERMINOS = {
    "Costo de oportunidad": ["Precio de equilibrio", "Bien sustituto", "Externalidad negativa"],
    "Índice de Precios al Consumidor (IPC)": ["Producto Interno Bruto (PIB)", "Índice Mensual de Actividad Económica (Imacec)", "Tasa de interés"],
    "Producto Interno Bruto (PIB)": ["Índice de Precios al Consumidor (IPC)", "Deflación", "Oligopolio"],
    "Desarrollo sustentable": ["Tratado de libre comercio", "IVA", "Oligopolio"],
    "Negociación colectiva": ["Contrato individual de trabajo", "Finiquito", "Sindicato"],
    "Cotización previsional": ["Ingreso mínimo mensual", "Negociación colectiva", "Huelga"],
    "Separación de poderes": ["Sufragio universal", "Estado de derecho", "Soberanía"],
    "Instituto Nacional de Derechos Humanos (INDH)": ["Contraloría General de la República", "Servicio Nacional del Consumidor (Sernac)", "Corporación de Asistencia Judicial (CAJ)"],
    "Requerimiento de inaplicabilidad": ["Acción de nulidad de derecho público", "Recurso de protección", "Acusación constitucional"],
    "Libertad de expresión": ["Pluralismo informativo", "Brecha digital", "Ciberacoso"],
}
OTRAS_DEFINICIONES = {
    "Negociación colectiva": ["La paralización del trabajo acordada por los trabajadores dentro de una negociación colectiva",
        "La organización que forman los trabajadores para defender sus intereses ante el empleador",
        "El monto más bajo que la ley permite pagar por una jornada completa de trabajo"],
    "Contraloría General de la República": ["Dirige la investigación de los delitos y ejerce la acción penal pública en nombre de la sociedad",
        "Controla que los proyectos de ley y las leyes respeten lo que dispone la Constitución",
        "Es el máximo tribunal del Poder Judicial y el que revisa en última instancia las sentencias"],
    "Cuestión social": ["La ideología que exalta la identidad de una nación y busca su unidad política o su autonomía frente a otras potencias",
        "El modelo económico que busca producir dentro del país lo que antes se importaba, con apoyo y protección del Estado",
        "La doctrina que propone la propiedad colectiva de los medios de producción para terminar con las clases sociales"],
    "Guerra Fría": ["La creciente interconexión económica, cultural y tecnológica entre los países",
        "El proceso por el que las colonias de Asia y África obtuvieron su independencia",
        "El liderazgo que apela directamente al pueblo con un discurso contrario a las élites y a los partidos"],
    "Doctrina de Seguridad Nacional": ["El modelo que busca producir en el país lo que antes se importaba, con apoyo y protección del Estado",
        "El Estado que garantiza a toda la población servicios sociales como salud, educación y previsión",
        "La creciente interconexión económica, cultural y tecnológica entre los países del mundo actual"],
}

def concept_qs(seed_tag):
    out = []
    for grupo, items in CONCEPTOS.items():
        for k, (tema, term, d) in enumerate(items):
            r = random.Random(f"{seed_tag}|{grupo}|{k}")
            others = [x for x in items if x[1] != term]
            ds = r.sample(others, 3)
            inst = grupo in ("instituciones",)
            p = (f"Una persona necesita acudir a la institución que {d}. ¿A cuál debe dirigirse?" if inst
                 else f"Al leer una noticia, un estudiante encuentra un fenómeno descrito así: «{d[0].upper() + d[1:]}». ¿Qué concepto corresponde a esa descripción?")
            ex = f"<b>{term}</b>: {d}." if not inst else f"{'La' if term.startswith(('Contraloría', 'Defensoría', 'Corte')) else 'El'} <b>{term}</b> {d}."
            out.append(Q(tema, "Concepto", p, [term] + OTROS_TERMINOS.get(term, [x[1] for x in ds]), ex))
            if grupo in REVERSE:
                ds2 = r.sample(others, 3)
                cap1 = lambda s: s[0].upper() + s[1:]
                if inst:
                    p2 = f"¿Qué afirmación describe correctamente a la institución <b>{term}</b>?"
                    o2 = [cap1(d)] + [cap1(x[2]) for x in ds2]
                else:
                    p2 = f"¿Qué describe mejor el concepto: <b>{term}</b>?"
                    o2 = [cap1(d)] + [cap1(x[2]) for x in ds2]
                if term in OTRAS_DEFINICIONES:
                    o2 = o2[:1] + OTRAS_DEFINICIONES[term]
                out.append(Q(tema, "Concepto", p2, o2, ex))
    return out

# ---------------- oferta y demanda ----------------
# bien, sustituto, complementario, ¿se cultiva? (para plagas o sequías)
BIENES = [("café", "té", "azúcar", True), ("mantequilla", "margarina", "pan", False),
          ("entradas al cine", "suscripciones a plataformas de streaming", "cabritas", False),
          ("bicicletas", "scooters eléctricos", "cascos", False), ("paltas", None, None, True),
          ("manzanas", "peras", None, True), ("autos a bencina", "autos eléctricos", "bencina", False),
          ("consolas de videojuegos", None, "videojuegos", False)]
EFECTO = {("D", "+"): "Sube el precio y aumenta la cantidad transada", ("D", "-"): "Baja el precio y disminuye la cantidad transada",
          ("S", "+"): "Baja el precio y aumenta la cantidad transada", ("S", "-"): "Sube el precio y disminuye la cantidad transada"}
CURVA = {("D", "+"): "La demanda se desplaza a la derecha", ("D", "-"): "La demanda se desplaza a la izquierda",
         ("S", "+"): "La oferta se desplaza a la derecha", ("S", "-"): "La oferta se desplaza a la izquierda"}

def causas(b):
    bien, sus, com, agri = b
    c = [("aumenta el ingreso de los consumidores (y es un bien normal)", "D", "+"),
         (f"se publica un estudio que advierte que consumir {bien} en exceso daña la salud" if bien in ("café", "mantequilla") else f"se pone de moda comprar {bien}", "D", "-" if bien in ("café", "mantequilla") else "+"),
         ("baja el costo de los insumos necesarios para su producción", "S", "+"),
         ("una nueva tecnología abarata su producción", "S", "+"),
         ("suben los sueldos de quienes trabajan en su producción", "S", "-"),
         ("entran nuevas empresas a este mercado", "S", "+")]
    if sus: c += [(f"sube el precio de {sus}, que es un bien sustituto", "D", "+"), (f"baja el precio de {sus}, que es un bien sustituto", "D", "-")]
    if com: c += [(f"baja el precio de {com}, que es un bien complementario", "D", "+"), (f"sube el precio de {com}, que es un bien complementario", "D", "-")]
    if agri: c += [("una sequía destruye parte de la cosecha", "S", "-")]
    return c

def h_mercado(r):
    b = r.choice(BIENES); txt, cur, sg = r.choice(causas(b))
    if r.random() < 0.5:
        p = f"En el mercado de {b[0]}, {txt}. Si todo lo demás se mantiene, ¿qué ocurre con el precio y la cantidad transada de {b[0]}?"
        c = EFECTO[(cur, sg)]; o = [c] + [v for k, v in EFECTO.items() if v != c]
    else:
        p = f"En el mercado de {b[0]}, {txt}. ¿Qué ocurre con las curvas de oferta y demanda de {b[0]}?"
        c = CURVA[(cur, sg)]; o = [c] + [v for k, v in CURVA.items() if v != c]
    quien = "la <b>demanda</b>" if cur == "D" else "la <b>oferta</b>"
    hacia = "a la derecha (aumenta)" if sg == "+" else "a la izquierda (disminuye)"
    ex = f"Este cambio mueve {quien} {hacia}. Resultado: {EFECTO[(cur, sg)].lower()}."
    return Q("mercado", "Oferta y demanda", p, o, ex)

# ---------------- inflación, poder adquisitivo, desempleo e interés ----------------
def h_ipc(r):
    base = r.choice([100, 110, 120, 125, 150, 200]); pct = r.choice([2, 3, 4, 5, 6, 8, 10, 12])
    nuevo = base * (100 + pct) / 100
    if not float(nuevo).is_integer() and round(nuevo, 1) != nuevo: raise ValueError
    p = f"El IPC de un país pasó de {fnum(base)} a {fnum(nuevo)} puntos en un año. ¿Cuál fue la inflación de ese año?"
    return Q("mercado", "Inflación", p, opts(f"{pct}%", [f"{fnum(nuevo - base)}%" if nuevo - base != pct else f"{pct * 2}%", f"{fnum(nuevo)}%", f"{fnum(100 - pct)}%"], lambda k: f"{pct + k}%"),
             f"Inflación = (IPC final − IPC inicial) / IPC inicial · 100 = ({fnum(nuevo)} − {fnum(base)}) / {fnum(base)} · 100 = <b>{pct}%</b>.")

def h_poder(r):
    s = r.choice([2, 3, 4, 5, 6, 7, 8]); i = r.choice([2, 3, 4, 5, 6, 7, 8])
    if s > i: c, ex = "Aumentó, porque el sueldo subió más que los precios", f"El sueldo subió {s}% y los precios {i}%: con el sueldo se pueden comprar <b>más</b> cosas que antes."
    elif s < i: c, ex = "Disminuyó, porque los precios subieron más que el sueldo", f"Los precios subieron {i}% y el sueldo solo {s}%: alcanza para <b>menos</b> cosas. El sueldo real bajó."
    else: c, ex = "Se mantuvo, porque el sueldo y los precios subieron lo mismo", f"Ambos subieron {s}%: el poder de compra se <b>mantiene</b>."
    o = ["Aumentó, porque el sueldo subió más que los precios", "Disminuyó, porque los precios subieron más que el sueldo",
         "Se mantuvo, porque el sueldo y los precios subieron lo mismo", "No cambia nunca, porque el poder adquisitivo depende solo del sueldo"]
    p = f"En un año, el sueldo de Camila subió {s}% y la inflación fue de {i}%. ¿Qué pasó con su poder adquisitivo?"
    return Q("laboral", "Poder adquisitivo", p, [c] + [x for x in o if x != c], ex)

def h_precio(r):
    p0 = r.choice([1000, 2000, 2500, 4000, 5000, 8000, 10000]); i = r.choice([3, 4, 5, 10, 12, 20])
    p1 = p0 * (100 + i) // 100
    if p0 * (100 + i) % 100: raise ValueError
    p = f"Un producto costaba {money(p0)}. Si su precio subió igual que la inflación, que fue de {i}%, ¿cuánto cuesta ahora?"
    return Q("mercado", "Inflación", p, opts(money(p1), [money(p0 + i), money(p0 * i // 100), money(p0 + 2 * (p1 - p0))]),
             f"{i}% de {money(p0)} es {money(p1 - p0)}. Nuevo precio: {money(p0)} + {money(p1 - p0)} = <b>{money(p1)}</b>.")

def h_desempleo(r):
    ft = r.choice([200, 400, 500, 800, 1000, 2000]) * 1000; tasa = r.choice([5, 6, 8, 10, 12])
    des = ft * tasa // 100
    p = f"En una región, la fuerza de trabajo es de {fnum(ft)} personas y {fnum(des)} están desocupadas. ¿Cuál es la tasa de desocupación?"
    wrong1 = round(des / (ft - des) * 100, 1)
    return Q("laboral", "Desempleo", p, opts(f"{tasa}%", [f"{fnum(wrong1)}%", f"{100 - tasa}%", f"{tasa * 10}%"]),
             f"Tasa de desocupación = desocupados / fuerza de trabajo · 100 = {fnum(des)} / {fnum(ft)} · 100 = <b>{tasa}%</b>.")

def h_interes(r):
    C = r.choice([100000, 200000, 500000, 1000000]); i = r.choice([2, 3, 4, 5, 6]); t = r.choice([1, 2, 3])
    I = C * i * t // 100
    p = f"Pides {money(C)} prestados a un interés simple de {i}% anual durante {t} año{'s' if t > 1 else ''}. ¿Cuánto pagas solo en intereses?"
    return Q("mercado", "Crédito", p, opts(money(I), [money(C * i // 100) if t > 1 else money(C * i * 2 // 100), money(C + I), money(I * 10)]),
             f"Interés simple = capital · tasa · tiempo = {money(C)} · {i}% · {t} = <b>{money(I)}</b>.")

def gen(f, n, tag):
    out, seen = [], set()
    for j in range(n * 80):
        if len(out) >= n: break
        try: q = f(random.Random(f"{tag}|{j}"))
        except (ValueError, AssertionError, ZeroDivisionError): continue
        if q["p"] in seen: continue
        seen.add(q["p"]); out.append(q)
    assert len(out) == n, (tag, len(out))
    return out

# Mismo arreglo para preguntas de "¿qué hecho ocurrió antes/después de…?": otros tres hechos del lado equivocado.
# Clave: (True si pregunta "antes", año del hecho ancla, hecho correcto).
OTROS_HECHOS = {
    (True, 1925, "La declaración de independencia de Estados Unidos"): [(2004, "La publicación del Informe Valech sobre prisión política y tortura"), (1988, "El plebiscito del Sí y el No"), (1980, "El plebiscito que aprobó la Constitución de 1980")],
    (True, 1920, "La declaración de independencia de Estados Unidos"): [(1949, "La aprobación del voto femenino en elecciones presidenciales y parlamentarias en Chile"), (1973, "El golpe de Estado en Chile"), (1948, "La Declaración Universal de los Derechos Humanos")],
    (False, 1959, "La Ley de Reforma Agraria del gobierno de Eduardo Frei Montalva"): [(1949, "La aprobación del voto femenino en elecciones presidenciales y parlamentarias en Chile"), (1929, "La caída de la bolsa de Nueva York"), (1810, "La formación de la Primera Junta Nacional de Gobierno en Chile")],
    (False, 1925, "La aprobación del voto femenino en elecciones presidenciales y parlamentarias en Chile"): [(1891, "La guerra civil chilena que enfrentó al presidente Balmaceda con el Congreso"), (1810, "La formación de la Primera Junta Nacional de Gobierno en Santiago de Chile"), (1920, "La promulgación de la Ley de Instrucción Primaria Obligatoria en Chile")],
    (False, 1991, "La reforma constitucional que eliminó los senadores designados"): [(1949, "La aprobación del voto femenino en elecciones presidenciales y parlamentarias en Chile"), (1823, "La abdicación de Bernardo O'Higgins"), (1907, "La matanza de la Escuela Santa María de Iquique")],
}

def cambiar_hechos(qs):
    for q in qs:
        for (antes, ay, ok), otros in OTROS_HECHOS.items():
            lado = "<b>antes</b>" if antes else "<b>después</b>"
            if lado not in q["p"] or f"({ay})?" not in q["p"] or q["o"][0] != ok: continue
            q["o"] = [ok] + [t for _, t in otros]
            oky = next(y for y, e in EVENTOS if cap(e) == ok)
            q["ex"] = (f"Solo {ok[0].lower() + ok[1:]} ({oky}) {es_lado(ok, antes)} a {ay}. Las otras: "
                       + ", ".join(f"{t[0].lower() + t[1:]} ({y})" for y, t in sorted(otros)) + ".")

def build():
    qs = hand_list() + concept_qs("his-conc")
    qs += gen(h_primero, 16, "his-pri") + gen(h_ultimo, 12, "his-ult") + gen(h_orden, 22, "his-ord")
    qs += gen(h_mercado, 12, "his-mer") + gen(h_ipc, 6, "his-ipc") + gen(h_poder, 6, "his-pod")
    qs += gen(h_precio, 4, "his-pre") + gen(h_desempleo, 5, "his-des") + gen(h_interes, 5, "his-int")
    cambiar_hechos(qs)
    seen = set()
    for q in qs:
        assert q["p"] not in seen, q["p"]; seen.add(q["p"])
    return qs
