"""Química: preguntas de especialista. Tablas y gráficos, estequiometría en contexto, orgánica y análisis de experimentos.
Los datos de sustancias reales son valores conocidos y redondeados; los inventados se avisan en el enunciado."""
from nv_base import *

_SUB = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")
def _f(partes):
    """[("C", 2), ("H", 6), ("O", 1)] → C₂H₆O. Los elementos con 0 átomos no aparecen."""
    return "".join(x + (str(n).translate(_SUB) if n > 1 else "") for x, n in partes if n)
def _y(xs):
    return ", ".join(xs[:-1]) + " y " + xs[-1]

# ================================================================== MATERIA
_HERVOR = recta_xy([(0, 20), (4, 80), (10, 80)], 10, 120, 2, 20, "Tiempo (min)", "Temperatura (°C)", otras=[[(0, 20), (4, 80), (10, 100)]],
                   label="Temperatura de dos líquidos. A y B suben de 20 a 80 °C en 4 minutos. Desde ahí hasta los 10 minutos, A se mantiene en 80 °C y B sube hasta 100 °C")
lista("qui", "materia", [
 ("Una planta de reciclaje separa trozos de plástico según su densidad. Primero los echa a un estanque con agua (1,00 g/mL) y retira los que flotan. Los que se hunden pasan a un segundo estanque, con agua salada de densidad 1,15 g/mL." + table(["Plástico", "Densidad (g/mL)"], [["Polipropileno", "0,91"], ["Poliestireno", "1,05"], ["PET", "1,38"]]) + "¿Qué plástico se retira flotando en el segundo estanque?",
  "Solo el poliestireno", "Solo el PET", "Solo el polipropileno", "El poliestireno y el PET",
  "El polipropileno (0,91) flota en el agua y se retira en el primer estanque. En el agua salada flota lo que tenga una densidad menor que 1,15 g/mL: <b>el poliestireno</b>, con 1,05. El PET (1,38) es más denso que los dos líquidos y se hunde en ambos."),
 ("El agua que sale de un taller mecánico lleva arena, aceite y sal disuelta. Para recuperar agua limpia, primero se filtra, después se deja en un embudo de decantación y al final se destila. ¿Qué se separa del agua en cada paso, en ese orden?",
  "La arena, el aceite y la sal", "La sal, el aceite y la arena", "La arena, la sal y el aceite", "El aceite, la arena y la sal",
  "El filtro retiene el sólido que no se disolvió, <b>la arena</b>. En el embudo se separa <b>el aceite</b>, que no se mezcla con el agua y es menos denso. <b>La sal</b> está disuelta: pasa por el filtro y no se asienta, así que solo se separa al destilar, porque el agua se evapora y la sal queda."),
 ("Se calientan dos líquidos incoloros, A (línea continua) y B (línea segmentada), a la misma presión. Los dos empezaron a hervir a los 4 minutos y seguían hirviendo a los 10." + _HERVOR + "¿Qué interpretación es coherente con el gráfico?",
  "A se comporta como una sustancia pura y B, como una mezcla", "A se comporta como una mezcla y B, como una sustancia pura", "A y B son la misma sustancia pura, en cantidades distintas", "A y B son dos sustancias puras, porque ambas llegaron a hervir",
  "Mientras hierve una sustancia pura, su temperatura no cambia: eso ocurre con <b>A</b>, que se mantiene en 80 °C. <b>B</b> sigue subiendo de 80 a 100 °C mientras hierve, algo propio de una mezcla: el componente más volátil se va primero y la composición del líquido cambia."),
], "Interpretar datos de la materia")

@T("qui", "materia", 2)
def qe_curva_calentamiento(r):
    d = [r.choice([2, 4]) for _ in range(5)]; Tf = r.choice([40, 60, 80]); Te = Tf + r.choice([40, 60]); Tm = Te + 20; exige(sum(d) <= 18)
    t = [sum(d[:i]) for i in range(6)]; pts = list(zip(t, [20, Tf, Tf, Te, Te, Tm]))
    fig = recta_xy(pts, 18, 160, 2, 20, "Tiempo (min)", "Temperatura (°C)", h=220, label="Curva de calentamiento de X: " + "; ".join(f"{a} min, {b} °C" for a, b in pts))
    p = f"Se calienta en forma constante una muestra de la sustancia pura X, que al comienzo está sólida, y al final queda toda como gas (datos ficticios):{fig}"
    q = r.choice(["dura", "estado", "temp"]); b = f"X se funde a {Tf} °C, entre los minutos {t[1]} y {t[2]}, y hierve a {Te} °C, entre los minutos {t[3]} y {t[4]}"
    if q == "dura":
        return nq("Curva de calentamiento", p + "¿Cuántos minutos demoró en fundirse por completo, desde que apareció la primera gota de líquido?", d[1], [t[2], t[1], d[3], t[3], t[4]], f"Las partes horizontales son cambios de estado. {b}. La fusión dura {t[2]} − {t[1]} = <b>{d[1]} minutos</b>. Leer solo el minuto {t[2]} incluye el tiempo en que el sólido se estaba calentando.", fmt=con("minutos"), chk=sum(y - x for (x, u), (y, v) in zip(pts, pts[1:]) if u == v == Tf))
    if q == "temp":
        return nq("Curva de calentamiento", p + "¿A qué temperatura coexisten el líquido y el gas mientras la sustancia hierve?", Te, [Tf, Tm, Fr(Tf + Te, 2), 100], f"El segundo tramo horizontal es la ebullición: hay líquido y gas a la vez y la temperatura no cambia. {b}. La respuesta es <b>{Te} °C</b>. El primer tramo horizontal, a {Tf} °C, es la fusión.", fmt=con("°C"))
    i = r.randrange(4); m = Fr(t[i] + t[i + 1], 2); exige(m > 1); E = ["Solo sólido", "Sólido y líquido a la vez", "Solo líquido", "Líquido y gas a la vez"]
    return tq("Curva de calentamiento", p + f"¿En qué estado está la muestra a los {m} minutos?", E[i], E[:i] + E[i + 1:], f"En los tramos horizontales la sustancia cambia de estado y coexisten dos; en los inclinados hay uno solo. {b}. A los {m} minutos hay <b>{E[i][0].lower() + E[i][1:]}</b>.")

# ================================================================== ÁTOMO
lista("qui", "atomo", [
 ("La tiroides, una glándula del cuello, usa yodo para fabricar sus hormonas. En medicina se emplea yodo-131, que es radiactivo, y la glándula lo capta igual que al yodo-127 de la sal de mesa. Ambos llegan como ion yoduro, I<sup>−</sup> (Z = 53). ¿Qué tienen igual estos dos iones, que explica por qué el cuerpo no los distingue?",
  "La cantidad de protones y de electrones", "La cantidad de protones y de neutrones", "La cantidad de neutrones y de electrones", "El número másico y el número atómico",
  "Son iones de dos isótopos: ambos tienen 53 protones y, por su carga −1, 54 electrones. El comportamiento químico depende de <b>los protones y los electrones</b>. Se diferencian en los neutrones: 131 − 53 = 78 y 127 − 53 = 74."),
 ("Según el modelo de Thomson, la carga positiva estaba repartida por todo el átomo. Para ponerlo a prueba se lanzaron partículas alfa, positivas y muy veloces, contra una lámina delgada de oro. ¿Qué resultado habría estado de acuerdo con ese modelo?",
  "Que todas la atravesaran casi sin desviarse", "Que unas pocas rebotaran hacia el lugar de origen", "Que la mayoría rebotara al chocar con la lámina", "Que algunas se desviaran en ángulos muy grandes",
  "Con la carga positiva repartida, ninguna zona del átomo podría frenar a las partículas alfa: <b>todas pasarían casi en línea recta</b>. Lo que se observó fue distinto: unas pocas rebotaron o se desviaron mucho. Por eso Rutherford propuso un núcleo pequeño y positivo."),
 ("El litio de los salares del norte de Chile es una mezcla natural de dos isótopos: litio-6 y litio-7. En la tabla periódica, la masa atómica del litio es 6,94 u. ¿Qué se puede deducir de ese valor?",
  "El litio-7 es mucho más abundante que el litio-6", "El litio-6 es mucho más abundante que el litio-7", "Los dos isótopos son igual de abundantes en el salar", "Cada átomo de litio tiene una masa de 6,94 u",
  "La masa atómica es un promedio ponderado por la abundancia. Como 6,94 está muy cerca de 7, <b>el litio-7 es el más abundante</b>. Si hubiera la mitad de cada uno, el promedio sería cercano a 6,5. Ningún átomo tiene masa 6,94 u: cada uno es de litio-6 o de litio-7."),
], "Analizar evidencias del átomo")

@T("qui", "atomo", 2)
def qe_tabla_especies(r):
    # símbolo, Z, A del isótopo 1, A del isótopo 2, carga del ion, y (Z, neutrones) de un átomo de otro elemento que comparte algún número
    s, Z, A1, A2, c, (Zo, No) = r.choice([("Cl", 17, 35, 37, -1, (18, 22)), ("Mg", 12, 24, 26, 2, (13, 14)), ("K", 19, 39, 41, 1, (20, 20)), ("Ca", 20, 40, 44, 2, (19, 20)), ("S", 16, 32, 34, -2, (17, 18)),
        ("Br", 35, 79, 81, -1, (36, 44)), ("Cu", 29, 63, 65, 2, (30, 34)), ("O", 8, 16, 18, -2, (9, 10)), ("Zn", 30, 64, 66, 2, (29, 36)), ("Li", 3, 6, 7, 1, (4, 5))])
    esp = [("n1", Z, A1 - Z, Z), ("n2", Z, A2 - Z, Z), ("ion", Z, A1 - Z, Z - c), ("otro", Zo, No, Zo)]; r.shuffle(esp); L = "PQRS"; letra = {e[0]: L[i] for i, e in enumerate(esp)}
    p = "La tabla muestra las partículas de cuatro átomos o iones:" + table(["Especie", "Protones", "Neutrones", "Electrones"], [[L[i], *e[1:]] for i, e in enumerate(esp)]); q = r.choice(["isotopos", "ion", "masa"]); I = letra["ion"]; sg = f"{abs(c)}{'+' if c > 0 else '−'}"; no = f"{abs(c)}{'−' if c > 0 else '+'}"
    par = lambda a, b: " y ".join(sorted((letra[a], letra[b])))
    if q == "isotopos":
        return tq("Partículas en una tabla", p + "¿Cuáles son dos <b>átomos neutros</b> que son isótopos entre sí?", par("n1", "n2"), [par("n1", "ion"), par("n1", "otro"), par("n2", "otro")], f"Los isótopos tienen igual cantidad de protones y distinta cantidad de neutrones. <b>{par('n1', 'n2')}</b> tienen {Z} protones, con {A1 - Z} y {A2 - Z} neutrones, y son neutros. {I} también tiene {Z} protones, pero es un ion, porque su cantidad de electrones es distinta. {letra['otro']} es de otro elemento.")
    if q == "ion":
        return tq("Partículas en una tabla", p + f"¿Cuál de ellas es un {'catión' if c > 0 else 'anión'}?", f"La especie {I}", [f"La especie {letra[k]}" for k in ("n1", "n2", "otro")], f"Un {'catión tiene menos electrones que protones' if c > 0 else 'anión tiene más electrones que protones'}. Eso solo ocurre en <b>{I}</b>: {Z} protones y {Z - c} electrones, con carga {sg}. En las otras tres esas cantidades son iguales. Los neutrones no influyen en la carga.")
    f = lambda a, k: f"Número másico {a} y carga {k}"
    return tq("Partículas en una tabla", p + f"¿Cuáles son el número másico y la carga de la especie {I}?", f(A1, sg), [f(A1, no), f(Z, sg), f(A1 + Z - c, no)], f"El número másico suma protones y neutrones: {Z} + {A1 - Z} = {A1}. La carga compara protones y electrones: {Z} − {Z - c} = {fnum(c)}. Por eso {I} tiene <b>número másico {A1} y carga {sg}</b>. Los electrones no se suman al número másico, porque su masa es muy pequeña.")

@T("qui", "atomo", cupo=3)
def qe_iguales_electrones(r):
    G = {"neón": (10, "Muchos letreros luminosos rojos contienen gas neón (Z = 10)."), "argón": (18, "Al soldar algunos metales se usa argón (Z = 18) para protegerlos del aire."), "kriptón": (36, "Algunas ampolletas y ventanas aislantes contienen kriptón (Z = 36).")}
    I = [("Na", 11, 1), ("Mg", 12, 2), ("Al", 13, 3), ("F", 9, -1), ("O", 8, -2), ("K", 19, 1), ("Ca", 20, 2), ("Cl", 17, -1), ("S", 16, -2), ("Br", 35, -1), ("Rb", 37, 1), ("Sr", 38, 2), ("Se", 34, -2)]
    g = r.choice(list(G)); n, ctx = G[g]; T = lambda x: f"{x[0]}<sup>{abs(x[2]) if abs(x[2]) > 1 else ''}{'+' if x[2] > 0 else '−'}</sup> (Z = {x[1]})"
    ok = r.choice([x for x in I if x[1] - x[2] == n]); malas = r.sample([x for x in I if x[1] - x[2] != n], 3); exige(any(x[2] * ok[2] > 0 for x in malas))
    return tq("Iones y gases nobles", f"{ctx} ¿Cuál de estos iones tiene la misma cantidad de electrones que un átomo de {g}?", T(ok), [T(x) for x in malas], f"Un átomo neutro de {g} tiene {n} electrones. El ion {T(ok).split(' ')[0]} {'perdió' if ok[2] > 0 else 'ganó'} {abs(ok[2])}: {ok[1]} {'−' if ok[2] > 0 else '+'} {abs(ok[2])} = <b>{n} electrones</b>. Un ion positivo tiene menos electrones que protones y uno negativo tiene más. En los otros iones resultan {_y([str(x[1] - x[2]) for x in malas])}.")

# ================================================================== CARBONO
lista("qui", "carbono", [
 ("Tres componentes de la bencina tienen la misma fórmula molecular, C₆H₁₄:" + table(["Compuesto", "Fórmula condensada", "Punto de ebullición"], [["Hexano", "CH₃CH₂CH₂CH₂CH₂CH₃", "69 °C"], ["2-metilpentano", "CH₃CH(CH₃)CH₂CH₂CH₃", "60 °C"], ["2,2-dimetilbutano", "CH₃C(CH₃)₂CH₂CH₃", "50 °C"]]) + "¿Qué explica la diferencia entre sus puntos de ebullición?",
  "Las moléculas más ramificadas tienen menos superficie de contacto y se atraen menos", "Las moléculas más ramificadas tienen menos átomos y, por lo tanto, menor masa molar", "Las moléculas más ramificadas tienen enlaces C−H más débiles, que se cortan al hervir", "Las moléculas más ramificadas tienen dobles enlaces, que hacen más fácil la evaporación",
  "Son isómeros: tienen los mismos átomos, la misma masa molar y solo enlaces simples. Al ramificarse, la molécula queda más compacta, <b>toca menos a sus vecinas y se atrae menos con ellas</b>, así que se separan con menos energía. Al hervir se separan las moléculas entre sí; no se cortan los enlaces C−H."),
 ("En un laboratorio se busca un isómero del butan-1-ol, CH₃CH₂CH₂CH₂OH, para comparar sus propiedades. ¿Cuál de estos compuestos sirve?",
  "CH₃CH₂OCH₂CH₃", "CH₃CH₂CH₂CHO", "CH₃CH₂CH₂OH", "CH₃CH₂CH₂COOH",
  "Los isómeros tienen la misma fórmula molecular y distinta estructura. El butan-1-ol es C₄H₁₀O, igual que <b>CH₃CH₂OCH₂CH₃</b>: uno es un alcohol y el otro, un éter. Los demás no coinciden: C₄H₈O, C₃H₈O y C₄H₈O₂. Tener cuatro carbonos no basta: también hay que contar los hidrógenos y los oxígenos."),
 ("La tabla compara dos formas del carbono:" + table(["Forma", "Cómo se unen sus átomos", "Uso"], [["Diamante", "Cada carbono se une a otros 4 y forma una red en todas las direcciones", "Brocas y sierras para cortar roca"], ["Grafito", "Cada carbono se une a otros 3 y forma capas planas apiladas", "Minas de lápiz"]]) + "¿Por qué el grafito deja una marca al frotarlo contra el papel?",
  "Porque sus capas se atraen poco entre sí y se deslizan", "Porque sus átomos son más livianos que los del diamante", "Porque sus capas se unen entre sí con enlaces covalentes", "Porque sus enlaces son iónicos y se rompen al frotarlos",
  "Dentro de cada capa los átomos están unidos con mucha fuerza, pero <b>entre una capa y otra la atracción es débil</b>: al frotar, las capas se deslizan y quedan en el papel. En el diamante la red es continua en todas las direcciones y por eso es tan duro. Los átomos son los mismos: carbono en los dos casos."),
], "Estructura y propiedades del carbono")

@T("qui", "carbono", 2)
def qe_esqueleto(r):
    n = r.choice([3, 4, 5, 6]); o = [1] * (n - 1); q = r.choice(["un doble", "un triple", "dos dobles"]); i = r.randrange(n - 1)
    if q == "dos dobles":
        exige(n >= 4); j = r.randrange(n - 1); exige(abs(i - j) >= 2); o[i] = o[j] = 2
    else: o[i] = 2 if q == "un doble" else 3
    H = 4 * n - 2 * sum(o); por_c = [4 - (o[k - 1] if k else 0) - (o[k] if k < n - 1 else 0) for k in range(n)]; assert min(por_c) >= 0 and sum(por_c) == H
    esq = "C" + "".join({1: "−", 2: "=", 3: "≡"}[x] + "C" for x in o); otros = [h for h in dict.fromkeys((2 * n + 2, H + 2, H - 2, H + 4)) if h > 0]
    return tq("Completar una molécula", f"Un programa para dibujar moléculas muestra solo los átomos de carbono y los enlaces entre ellos: <b>{esq}</b>. Si cada carbono completa sus cuatro enlaces con átomos de hidrógeno, ¿cuál es la fórmula molecular del compuesto?", _f([("C", n), ("H", H)]), [_f([("C", n), ("H", h)]) for h in otros],
              f"Cada carbono forma cuatro enlaces. Se cuentan los que ya usa y el resto se completa con hidrógeno; de izquierda a derecha: {_y([str(h) for h in por_c])}. En total son {H} hidrógenos: <b>{_f([('C', n), ('H', H)])}</b>. La fórmula {_f([('C', n), ('H', 2 * n + 2)])} sería la del alcano, con puros enlaces simples.")

# ================================================================== HIDROCARBUROS
lista("qui", "hidrocarburos", [
 ("Unos montañistas acampan a −15 °C. La cocinilla con cartucho de butano casi no entrega gas, pero la de propano funciona bien. La tabla muestra los puntos de ebullición a presión normal:" + table(["Hidrocarburo", "Fórmula", "Punto de ebullición (°C)"], [["Propano", "C₃H₈", "−42"], ["Butano", "C₄H₁₀", "−1"], ["Pentano", "C₅H₁₂", "36"]]) + "¿En qué estado están estas sustancias a −15 °C y presión normal, según la tabla?",
  "El butano es líquido y el propano es un gas", "El butano es un gas y el propano es líquido", "El butano y el propano son gases, y el pentano es líquido", "El butano y el pentano son gases, y el propano es líquido",
  "Una sustancia es un gas por sobre su punto de ebullición. Como −15 °C es menor que −1 °C, <b>el butano se mantiene líquido</b> y casi no sale gas del cartucho. En cambio, −15 °C es mayor que −42 °C: <b>el propano es un gas</b>. Con números negativos es fácil invertir la comparación."),
 ("El bromo es de color anaranjado y pierde su color cuando se agrega a un doble enlace entre carbonos. En la oscuridad no reacciona con los enlaces simples. ¿Cuál de estas sustancias hace desaparecer el color del bromo en la oscuridad?",
  "But-2-eno, CH₃CH=CHCH₃", "Butano, CH₃CH₂CH₂CH₃", "Metilpropano, CH₃CH(CH₃)CH₃", "Ciclohexano, un anillo de fórmula C₆H₁₂",
  "Solo <b>el but-2-eno</b> tiene un doble enlace, C=C, y lo indica su terminación -eno. El butano y el metilpropano son alcanos. El ciclohexano cumple la fórmula CₙH₂ₙ, igual que un alqueno, pero le faltan dos hidrógenos porque forma un anillo, no porque tenga un doble enlace."),
 ("En invierno, una estufa a gas en una pieza sin ventilación puede quemar el propano con poco oxígeno y formar monóxido de carbono, un gas tóxico y sin olor. ¿Qué ecuación representa correctamente esa combustión?",
  "2 C₃H₈ + 7 O₂ → 6 CO + 8 H₂O", "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O", "C₃H₈ + 3 O₂ → 3 CO + 4 H₂O", "C₃H₈ + 2 O₂ → 3 C + 4 H₂O",
  "Debe formarse CO y haber igual cantidad de átomos a ambos lados. En <b>2 C₃H₈ + 7 O₂ → 6 CO + 8 H₂O</b> hay 6 C, 16 H y 14 O en cada lado. La ecuación con 3 O₂ no está balanceada: tiene 6 átomos de oxígeno a la izquierda y 7 a la derecha. La que forma CO₂ es la combustión completa, y la que forma C produce hollín, no monóxido."),
], "Hidrocarburos en la vida diaria")

_PREF = {1: "met", 2: "et", 3: "prop", 4: "but", 5: "pent", 6: "hex", 7: "hept", 8: "oct", 9: "non"}
@T("qui", "hidrocarburos")
def qe_nombre_ramificado(r):
    n = r.choice([4, 5, 6, 7]); g = r.choice([1, 1, 2]); p = r.randint(g + 1, n - g); exige(n > 4 or g == 1); q = n + 1 - p; ok = min(p, q); S = {1: "metil", 2: "etil"}[g]; G = {1: "CH₃", 2: "CH₂CH₃"}[g]
    cond = "".join("CH₃" if k in (1, n) else f"CH({G})" if k == p else "CH₂" for k in range(1, n + 1)); nom = lambda i, s, m: f"{i}-{s}{_PREF[m]}ano"; N = nom(ok, S, n)
    malas = ([nom(max(p, q), S, n)] if p != q else []) + [nom(ok, S, n + g), f"{_PREF[n + g].capitalize()}ano", nom(ok + 1 if ok + 1 != max(p, q) else ok + 2, S, n)]
    return tq("Nombrar un alcano ramificado", f"En una muestra de bencina se identificó un compuesto de fórmula <b>{cond}</b>. ¿Cuál es su nombre sistemático?", N, malas,
              f"La cadena más larga tiene {n} carbonos: {_PREF[n]}ano. El grupo entre paréntesis es una rama de {g} carbono{'s' if g > 1 else ''}, {S}, y la cadena se numera desde el extremo más cercano a la rama, que queda en el carbono {ok}: <b>{N}</b>. Los carbonos de la rama no se cuentan en la cadena principal.")

# ================================================================== GRUPOS FUNCIONALES
lista("qui", "funcionales", [
 ("La tabla compara tres compuestos de masa molar parecida:" + table(["Compuesto", "Fórmula", "Masa molar (g/mol)", "Punto de ebullición"], [["Propano", "CH₃CH₂CH₃", "44", "−42 °C"], ["Dimetil éter", "CH₃OCH₃", "46", "−24 °C"], ["Etanol", "CH₃CH₂OH", "46", "78 °C"]]) + "¿Qué explica que el etanol hierva a una temperatura mucho mayor?",
  "Sus moléculas forman puentes de hidrógeno entre sí", "Sus moléculas son apolares y se atraen con más fuerza", "Sus enlaces covalentes son más difíciles de romper", "Sus moléculas tienen más átomos que las del dimetil éter",
  "El etanol tiene el grupo −OH, y sus moléculas se atraen entre sí por <b>puentes de hidrógeno</b>; hace falta más energía para separarlas. El dimetil éter tiene los mismos átomos (C₂H₆O), pero ningún hidrógeno unido al oxígeno. Al hervir no se rompen los enlaces covalentes: solo se separan las moléculas."),
 ("La tabla muestra cuánto se disuelven en agua, a 25 °C, cuatro alcoholes con el −OH en un extremo de la cadena:" + table(["Alcohol", "Carbonos", "Solubilidad (g en 100 mL de agua)"], [["Etanol", "2", "Se mezcla en cualquier proporción"], ["Butan-1-ol", "4", "Cerca de 7"], ["Hexan-1-ol", "6", "Cerca de 0,6"], ["Octan-1-ol", "8", "Cerca de 0,05"]]) + "¿Qué explica la tendencia?",
  "Al alargarse la cadena, crece la parte apolar de la molécula", "Al alargarse la cadena, aumenta la cantidad de grupos −OH", "Al alargarse la cadena, disminuye la masa molar del compuesto", "Al alargarse la cadena, desaparece el oxígeno de la molécula",
  "El grupo −OH es polar y se atrae con el agua, pero la cadena de carbono e hidrógeno es apolar. Los cuatro alcoholes tienen un solo −OH, así que, <b>mientras más larga es la cadena, más influye su parte apolar</b> y menos se disuelve en agua. La masa molar no disminuye: aumenta con cada carbono."),
 ("Una fábrica de helados usa un aroma a manzana, CH₃CH₂CH₂COOCH₃, que se obtiene al hacer reaccionar un ácido carboxílico con un alcohol. ¿Qué dos sustancias necesita?",
  "Ácido butanoico y metanol", "Ácido metanoico y butan-1-ol", "Ácido propanoico y metanol", "Ácido butanoico y etanol",
  "La parte que tiene el C=O viene del ácido: CH₃CH₂CH₂COOH tiene cuatro carbonos y es el ácido butanoico. El grupo −OCH₃ viene del alcohol de un carbono, el metanol. Por eso se usan <b>ácido butanoico y metanol</b>. El error más común es olvidar el carbono del C=O al contar, lo que lleva al ácido propanoico."),
 ("Parte del olor fuerte del pescado se debe a la trimetilamina, (CH₃)₃N, una sustancia que se evapora con facilidad. Al agregar jugo de limón, que contiene ácido cítrico, el olor disminuye. ¿Qué explica este cambio?",
  "La amina es una base y forma con el ácido una sal que casi no se evapora", "La amina es un ácido y forma con el limón una base que casi no se evapora", "La amina reacciona con el ácido y se convierte en un alcohol sin olor", "La amina es apolar y queda atrapada en la grasa que contiene el limón",
  "Las aminas son bases, como el amoníaco. Al reaccionar con el ácido cítrico forman <b>una sal, que no se evapora con facilidad</b>, y por eso llega menos sustancia a la nariz. Un alcohol no se forma en esta reacción, y el jugo de limón es casi todo agua, no grasa."),
], "Grupos funcionales y propiedades")

@T("qui", "funcionales")
def qe_nombre_funcion(r):
    c = lambda k: "CH₃" + "CH₂" * (k - 1); P = _PREF; q = r.choice(["ácido", "aldehído", "cetona", "alcohol", "éster"]); n = r.choice([3, 4, 5, 6])
    if q == "ácido":
        F, ok, malas = c(n - 1) + "COOH", f"Ácido {P[n]}anoico", [f"Ácido {P[n-1]}anoico", f"{P[n].capitalize()}an-1-ol", f"{P[n].capitalize()}anal"]; ex = f"El grupo −COOH indica un ácido carboxílico. Su carbono también se cuenta: son {n} en total, <b>ácido {P[n]}anoico</b>. Con −OH unido a un CH₂ sería un alcohol, y con −CHO, un aldehído."
    elif q == "aldehído":
        F, ok, malas = c(n - 1) + "CHO", f"{P[n].capitalize()}anal", [f"{P[n-1].capitalize()}anal", f"{P[n].capitalize()}an-1-ol", f"Ácido {P[n]}anoico"]; ex = f"El grupo −CHO, en un extremo de la cadena, indica un aldehído, de terminación -al. Al contar también su carbono hay {n}: <b>{P[n]}anal</b>. Un alcohol terminaría en -ol y tendría el grupo −OH."
    elif q == "cetona":
        exige(n >= 4); nom = lambda m: "Propanona" if m == 3 else "Butanona" if m == 4 else f"{P[m].capitalize()}an-2-ona"
        F, ok, malas = "CH₃CO" + "CH₂" * (n - 3) + "CH₃", nom(n), [nom(n - 1), f"{P[n].capitalize()}anal", f"{P[n].capitalize()}an-2-ol"]; ex = f"El grupo CO está entre dos carbonos: es una cetona, de terminación -ona. La cadena tiene {n} carbonos, contando el del C=O: <b>{ok.lower()}</b>. Si el C=O estuviera en un extremo, sería un aldehído, terminado en -al."
    elif q == "alcohol":
        F, ok, malas = "CH₃CH(OH)" + "CH₂" * (n - 3) + "CH₃", f"{P[n].capitalize()}an-2-ol", [f"{P[n].capitalize()}an-1-ol", f"{P[n].capitalize()}an-{n - 1}-ol" if n > 3 else "Propanal", "Propanona" if n == 3 else "Butanona" if n == 4 else f"{P[n].capitalize()}an-2-ona"]; ex = f"El grupo −OH indica un alcohol, de terminación -ol. La cadena tiene {n} carbonos y se numera desde el extremo más cercano al −OH, que queda en el carbono 2: <b>{P[n]}an-2-ol</b>. Una cetona tendría el grupo C=O, sin hidrógeno unido al oxígeno."
    else:
        a, b = r.choice([(2, 1), (3, 1), (2, 3), (3, 2), (4, 2), (5, 1), (5, 2), (3, 4)]); R = lambda k: P[k] + "ilo"
        F, ok, malas = c(a - 1) + "COO" + ("CH₃" if b == 1 else c(b - 1)[3:] + "CH₂CH₃"), f"{P[a].capitalize()}anoato de {R(b)}", [f"{P[b].capitalize()}anoato de {R(a)}", f"{P[a-1].capitalize()}anoato de {R(b)}", f"Ácido {P[a+b]}anoico"]
        ex = f"El grupo −COO− entre dos cadenas indica un éster. La parte con el C=O tiene {a} carbonos ({P[a]}anoato) y la unida al otro oxígeno tiene {b} ({R(b)}): <b>{P[a]}anoato de {R(b)}</b>. Hay que contar el carbono del C=O y no invertir las dos partes."
    return tq("Nombrar por la fórmula", f"En la bodega de un laboratorio se despegó el nombre de un frasco y solo se lee la fórmula <b>{F}</b>. ¿Qué nombre debe llevar la etiqueta nueva?", ok, malas, ex)

# ================================================================== LEYES
lista("qui", "leyes", [
 ("Sobre una balanza se quema al aire un trozo de virutilla de hierro de 5,0 g. El sólido oscuro que queda tiene una masa de 5,8 g. Un estudiante cree que esto contradice la ley de conservación de la masa. ¿Cuál es la explicación correcta del resultado?",
  "El hierro se combinó con 0,8 g de oxígeno del aire", "El calor de la llama creó 0,8 g de hierro adicional", "El hierro se dilató con el calor y aumentó su masa", "El hierro liberó 0,8 g de un gas mientras se quemaba",
  "El oxígeno del aire quedó unido al hierro y formó un óxido: 5,0 + 0,8 = 5,8 g. <b>La masa sí se conserva</b> cuando se cuentan todos los reactivos, también los gases. Dilatarse cambia el volumen, no la masa; y si se hubiera liberado un gas, la balanza marcaría menos de 5,0 g."),
 ("El laboratorio de una minera analiza cuatro muestras puras, formadas solo por cobre y oxígeno:" + table(["Muestra", "Masa de cobre (g)", "Masa de oxígeno (g)"], [["1", "8", "2"], ["2", "20", "5"], ["3", "24", "3"], ["4", "12", "3"]]) + "Según la ley de las proporciones definidas, ¿cuál es un compuesto distinto de los demás?",
  "La muestra 3, porque tiene 8 g de cobre por gramo de oxígeno", "La muestra 2, porque es la que tiene la mayor masa de oxígeno", "La muestra 1, porque es la que tiene la menor masa en total", "La muestra 4, porque tiene menos cobre que las muestras 2 y 3",
  "Se divide la masa de cobre por la de oxígeno: 8 : 2 = 4; 20 : 5 = 4; 24 : 3 = 8 y 12 : 3 = 4. Las muestras 1, 2 y 4 tienen la misma proporción, así que <b>la 3 es otro compuesto</b>. La masa total puede variar de una muestra a otra; lo que se mantiene en un mismo compuesto es la proporción."),
], "Leyes ponderales con datos")

@T("qui", "leyes")
def qe_masa_tiempo(r):
    m0 = r.choice([80, 100, 120, 150, 160, 180, 200]); baja = r.choice([[0, 4, 6, 7, 8, 8, 8], [0, 3, 5, 6, 6, 6, 6], [0, 2, 3, 4, 4, 4, 4], [0, 4, 6, 6, 6, 6, 6], [0, 5, 8, 9, 10, 10, 10], [0, 2, 4, 5, 5, 5, 5]]); D = baja[-1]; fin = baja.index(D); V = [m0 - x for x in baja]
    fig = line_chart(list(range(7)), V, m0 + 1, 1, f"Masa del frasco en función del tiempo: " + "; ".join(f"minuto {i}, {v} g" for i, v in enumerate(V)), w=310, h=230, y0=m0 - D - 1)
    X = r.choice(["cáscaras de huevo molidas y ácido clorhídrico", "bicarbonato de sodio y ácido cítrico disuelto en agua", "mármol molido y ácido clorhídrico"])
    p = f"En un frasco abierto, puesto sobre una balanza, reaccionan {X}. Se libera dióxido de carbono. El gráfico muestra la masa total del frasco con su contenido, en gramos, en cada minuto:{fig}"; q = r.choice(["gas", "cerrado", "fin"])
    if q == "gas":
        return nq("Masa en función del tiempo", p + "¿Qué masa de gas se liberó en total?", D, [baja[1], m0 - D, D - baja[1], m0], f"La masa que falta es la del gas que salió del frasco: {m0} − {m0 - D} = <b>{D} g</b>. Desde el minuto {fin} la masa ya no cambia, porque la reacción terminó. En el primer minuto salieron solo {baja[1]} g.", fmt=con("g"), chk=sum(a - b for a, b in zip(V, V[1:])))
    if q == "cerrado":
        return nq("Masa en función del tiempo", p + "Si se repite con las mismas cantidades en un frasco hermético y resistente, ¿qué masa marcará la balanza al final?", m0, [m0 - D, m0 + D, m0 - baja[1], D], f"En un frasco cerrado el gas no puede salir, y la masa total de reactivos y productos es la misma: <b>{m0} g</b>. Los {m0 - D} g del gráfico se deben a los {D} g de gas que escaparon. La masa no aumenta por formarse un gas: sus átomos ya estaban en los reactivos.", fmt=con("g"), chk=V[-1] + D)
    return nq("Masa en función del tiempo", p + "Según el gráfico, ¿cuál es el primer minuto en que la masa ya tiene su valor final?", fin, [6, 1, fin - 1, fin + 1], f"Mientras hay reacción sale gas y la masa baja. Desde el <b>minuto {fin}</b> la masa se mantiene en {m0 - D} g: ya no se libera gas, porque la reacción terminó. El minuto 6 es solo el final de las mediciones.", fmt=lambda x: f"Minuto {x}", chk=next(i for i in range(7) if V[i] == V[-1]))

# ================================================================== MOL Y ESTEQUIOMETRÍA
lista("qui", "mol", [
 ("En una fundición de cobre ocurre, en forma simplificada, la reacción Cu₂S + O₂ → 2 Cu + SO₂. El SO₂ es un gas contaminante que se debe capturar. ¿Cuántas toneladas de SO₂ se forman por cada tonelada de cobre obtenida? (Masas molares en g/mol: Cu₂S = 160, Cu = 64, SO₂ = 64)",
  "0,5 toneladas", "1 tonelada", "2 toneladas", "0,4 toneladas",
  "Por cada 2 mol de Cu (2 · 64 = 128 g) se forma 1 mol de SO₂ (64 g). La razón de masas es 64 : 128 = <b>0,5</b>, y es la misma en gramos o en toneladas. Responder 1 es olvidar el coeficiente 2 del cobre; 0,4 compara el SO₂ con el Cu₂S y no con el cobre."),
 ("Una dosis de leche de magnesia contiene 580 mg de hidróxido de magnesio, que neutraliza el ácido del estómago: Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O. ¿Cuántos moles de HCl neutraliza una dosis? (Masa molar del Mg(OH)₂: 58 g/mol)",
  "0,02 mol", "0,01 mol", "0,005 mol", "20 mol",
  "Primero se pasa la masa a gramos: 580 mg = 0,58 g. Los moles de Mg(OH)₂ son 0,58 : 58 = 0,01 mol. Cada mol reacciona con 2 mol de HCl, así que neutraliza <b>0,02 mol</b>. Responder 0,01 mol es olvidar el coeficiente 2, y 20 mol es no convertir los miligramos."),
], "Estequiometría en contexto")

@T("qui", "mol")
def qe_limitante(r):
    ec, A, na, MA, B, nb, MB, C, nc, MC, ctx = r.choice([
        ("N₂ + 3 H₂ → 2 NH₃", "N₂", 1, 28, "H₂", 3, 2, "NH₃", 2, 17, "Una planta fabrica amoníaco para producir fertilizantes"),
        ("2 H₂ + O₂ → 2 H₂O", "H₂", 2, 2, "O₂", 1, 32, "H₂O", 2, 18, "En una prueba con hidrógeno verde, este gas reacciona con oxígeno"),
        ("CH₄ + 2 O₂ → CO₂ + 2 H₂O", "CH₄", 1, 16, "O₂", 2, 32, "H₂O", 2, 18, "En una cámara cerrada se quema gas natural, que es casi todo metano"),
        ("2 Al + Fe₂O₃ → Al₂O₃ + 2 Fe", "Al", 2, 27, "Fe₂O₃", 1, 160, "Fe", 2, 56, "Para soldar rieles de tren se obtiene hierro fundido a partir de su óxido"),
        ("Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂", "Fe₂O₃", 1, 160, "CO", 3, 28, "Fe", 2, 56, "Una siderúrgica obtiene hierro a partir de su mineral"),
        ("2 Mg + O₂ → 2 MgO", "Mg", 2, 24, "O₂", 1, 32, "MgO", 2, 40, "En un recipiente cerrado se quema magnesio")])
    k = r.choice([1, 2, 3, 4, 5]); e = r.choice([1, 2, 3]); xa, xb = (k, k + e) if r.random() < .5 else (k + e, k); mA, mB = xa * na * MA, xb * nb * MB
    L, S = (A, B) if xa < xb else (B, A); ext = min(Fr(mA, MA) / na, Fr(mB, MB) / nb); m = entero(ext * nc * MC); exige(ext == k); mal = (k + e) * nc * MC; suma = mA + mB; exige(suma not in (m, mal))
    f = lambda x, g: f"Se agota el {x} y se forman {fnum(g)} g de {C}"; nA, nB = xa * na, xb * nb
    return tq("Reactivo limitante", f"{ctx}: {ec}. Se ponen {fnum(mA)} g de {A} y {fnum(mB)} g de {B}, y la reacción avanza hasta que se acaba uno de los dos. ¿Qué ocurre? (Masas molares en g/mol: {A} = {MA}, {B} = {MB}, {C} = {MC})", f(L, m), [f(S, mal), f(L, suma), f(S, m) if r.random() < .5 or nc == 1 else f(L, m // nc)],
              f"Hay {nA} mol de {A} y {nB} mol de {B}. Cada cantidad se divide por su coeficiente: {nA} : {na} = {xa} para el {A} y {nB} : {nb} = {xb} para el {B}. El menor resultado indica que <b>se agota el {L}</b>. Se forman {k * nc} mol de {C}, es decir, {k * nc} · {MC} = <b>{fnum(m)} g</b>. Lo que sobra de {S} no forma producto.")

@T("qui", "mol")
def qe_recta_masa_mol(r):
    M = {"CH₄": (16, 100, 20), "N₂": (28, 160, 20), "O₂": (32, 200, 40), "NaOH": (40, 240, 40), "SO₂": (64, 400, 80), "CaCO₃": (100, 600, 100), "CuO": (80, 480, 80), "C₂H₄O₂": (60, 360, 60)}; X = r.choice(list(M)); mm, ymax, dy = M[X]
    fig = recta_xy([(0, 0), (5, 5 * mm)], 5, ymax, 1, dy, "Cantidad (mol)", "Masa (g)", marcas=[(5, 5 * mm, "")], label=f"Recta que parte en el origen y llega al punto 5 mol, {5 * mm} g")
    p = f"Un laboratorio midió la masa de distintas cantidades de una sustancia pura y obtuvo esta recta:{fig}"
    if r.random() < .6:
        o = r.sample([x for x in M if x != X], 3); n = lambda x: f"{x} ({M[x][0]} g/mol)"
        return tq("Masa y cantidad de sustancia", p + "¿De qué sustancia se puede tratar, según su masa molar?", n(X), [n(x) for x in o], f"La masa molar es la masa de 1 mol: se divide la masa por los moles. En el punto final, {5 * mm} g : 5 mol = {mm} g/mol, que corresponde a <b>{X}</b>. La masa molar es la inclinación de la recta y no depende de la cantidad que se use.")
    k = r.choice([7, 8, 10, 12]); v = k * mm
    return nq("Masa y cantidad de sustancia", p + f"¿Qué masa tendrán {k} mol de la misma sustancia?", v, [5 * mm + k, mm, 5 * mm * k, 5 * mm + (k - 5)], f"En el gráfico, 5 mol tienen una masa de {5 * mm} g, así que 1 mol tiene {5 * mm} : 5 = {mm} g. Para {k} mol: {k} · {mm} = <b>{fnum(v)} g</b>. La masa es proporcional a los moles, por eso se multiplica y no se suma.", fmt=con("g"), chk=Fr(5 * mm * k, 5))

# ================================================================== FÓRMULAS
lista("qui", "formulas", [
 ("Una minera compara cuatro minerales puros para saber cuál entrega más cobre por kilogramo:" + table(["Mineral", "Fórmula", "Masa molar (g/mol)"], [["Calcopirita", "CuFeS₂", "184"], ["Covelina", "CuS", "96"], ["Calcosina", "Cu₂S", "160"], ["Cuprita", "Cu₂O", "144"]]) + "¿Cuál es? (Masa molar del cobre: 64 g/mol)",
  "La cuprita", "La calcosina", "La covelina", "La calcopirita",
  "Se divide la masa de cobre de 1 mol por la masa molar. Resulta 128 : 144 ≈ 89% en la cuprita, 128 : 160 = 80% en la calcosina, 64 : 96 ≈ 67% en la covelina y 64 : 184 ≈ 35% en la calcopirita. La mayor proporción es la de <b>la cuprita</b>. Contar los átomos de cobre no basta: la calcosina también tiene 2, pero su masa molar es mayor."),
 ("Un laboratorio recibe un cilindro sin etiqueta con un hidrocarburo. El análisis indica 92,3% de carbono y 7,7% de hidrógeno en masa. Puede ser acetileno, C₂H₂, o vapor de benceno, C₆H₆. ¿Qué dato adicional permite saber cuál de los dos es?",
  "La masa molar del compuesto", "La masa de la muestra analizada", "El porcentaje exacto de hidrógeno", "La razón entre átomos de C y de H",
  "Las dos sustancias tienen la misma fórmula empírica, CH, y por eso los mismos porcentajes y la misma razón de átomos. <b>La masa molar</b> sí las distingue: 26 g/mol el acetileno y 78 g/mol el benceno. La masa de la muestra solo indica cuánto se analizó."),
], "Composición y fórmulas")

@T("qui", "formulas")
def qe_empirica(r):
    # contexto, fórmula, [(elemento, símbolo, masa atómica, átomos)], errores: usar los porcentajes como subíndices, invertirlos, suponer 1 : 1
    ctx, ok, E, malas = r.choice([
        ("hematita, un mineral del que se obtiene hierro", "Fe₂O₃", [("hierro", "Fe", 56, 2), ("oxígeno", "O", 16, 3)], ["Fe₇O₃", "Fe₃O₂", "FeO"]),
        ("un gas contaminante que forma ácido sulfúrico con el agua de la atmósfera", "SO₃", [("azufre", "S", 32, 1), ("oxígeno", "O", 16, 3)], ["S₂O₃", "S₃O", "SO"]),
        ("la sustancia principal de las conchas marinas", "CaCO₃", [("calcio", "Ca", 40, 1), ("carbono", "C", 12, 1), ("oxígeno", "O", 16, 3)], ["Ca₁₀C₃O₁₂", "CaC₃O", "CaCO"]),
        ("una sal de cobre que se usa contra los hongos de las parras", "CuSO₄", [("cobre", "Cu", 64, 1), ("azufre", "S", 32, 1), ("oxígeno", "O", 16, 4)], ["Cu₂SO₂", "Cu₄SO", "CuSO"]),
        ("el pigmento blanco de muchas pinturas", "TiO₂", [("titanio", "Ti", 48, 1), ("oxígeno", "O", 16, 2)], ["Ti₃O₂", "Ti₂O", "TiO"]),
        ("un sólido que se usa para producir acetileno", "CaC₂", [("calcio", "Ca", 40, 1), ("carbono", "C", 12, 2)], ["Ca₅C₃", "Ca₂C", "CaC"]),
        ("el sólido blanco que queda al quemar magnesio", "MgO", [("magnesio", "Mg", 24, 1), ("oxígeno", "O", 16, 1)], ["Mg₃O₂", "Mg₂O₃", "MgO₂"]),
        ("tenorita, un mineral oscuro de cobre", "CuO", [("cobre", "Cu", 64, 1), ("oxígeno", "O", 16, 1)], ["Cu₄O", "CuO₄", "Cu₂O"]),
        ("el gas principal del biogás que se obtiene en un relleno sanitario", "CH₄", [("carbono", "C", 12, 1), ("hidrógeno", "H", 1, 4)], ["C₃H", "C₄H", "CH"]),
        ("un sólido que se usa en algunos fertilizantes", "N₂H₄O₃", [("nitrógeno", "N", 14, 2), ("hidrógeno", "H", 1, 4), ("oxígeno", "O", 16, 3)], ["N₇HO₁₂", "N₄H₂O₃", "NHO"])])
    M = sum(a * n for _, _, a, n in E); T = r.choice([100, 200, 50, None]); pc = [Fr(a * n * 100, M) for _, _, a, n in E]; exige(all((x * 10).denominator == 1 for x in pc)); assert sum(pc) == 100
    g = [x * Fr(T or 100, 100) for x in pc]; mol = [x / a for x, (_, _, a, _) in zip(g, E)]; assert all(x / min(mol) * min(e[3] for e in E) == e[3] for x, e in zip(mol, E)), ok; u = "g" if T else "%"
    p = f"Se analiza una muestra pura de {ctx}. ".replace("de el ", "del ") + (f"En {T} g de muestra se encuentra:" if T else "Estos son sus porcentajes en masa:")
    return tq("Fórmula empírica", p + table(["Elemento", "Masa (g)" if T else "Porcentaje en masa", "Masa molar (g/mol)"], [[n.capitalize(), fnum(x) + ("" if T else "%"), a] for x, (n, _, a, _) in zip(g, E)]) + "¿Cuál es su fórmula empírica?", ok, malas,
              ("" if T else "Se supone una muestra de 100 g, así cada porcentaje equivale a gramos. ") + "Se divide cada masa por su masa molar: " + "; ".join(f"{s}, {fnum(x)} : {a} = {fnum(y, 4)} mol" for x, y, (_, s, a, _) in zip(g, mol, E)) + f". Al dividir por el menor y buscar los enteros más pequeños resulta {' : '.join(str(e[3]) for e in E)}, es decir, <b>{ok}</b>. Las masas no se usan directamente como subíndices: los subíndices cuentan átomos.")

@T("qui", "formulas")
def qe_molecular(r):
    ctx, e, k = r.choice([("el ácido del vinagre", (1, 2, 1), 2), ("el ácido que se forma en el yogur", (1, 2, 1), 3), ("la vitamina C", (3, 4, 3), 2), ("un disolvente de pinturas", (2, 4, 1), 2), ("el gas de un encendedor", (2, 5, 0), 2),
        ("un ácido presente en las espinacas", (1, 1, 2), 2), ("un anticongelante para autos", (1, 3, 1), 2), ("un azúcar que forma parte del ARN", (1, 2, 1), 5), ("un líquido inflamable de olor fuerte, componente de la bencina", (1, 1, 0), 6)])
    A = (12, 1, 16); f = lambda j: _f([(x, n * j) for x, n in zip("CHO", e)]); me = sum(a * n for a, n in zip(A, e)); M = me * k; s = r.choice([Fr(1, 2), 1, 2, 3]); g = [a * n * s for a, n in zip(A, e)]; tot = me * s; mol = [x / a for x, a in zip(g, A)]
    assert Fr(tot, 1) * k == sum(g) * k and [x / s for x in mol] == list(e); filas = [[n, fnum(x)] for n, x in zip(("Carbono", "Hidrógeno", "Oxígeno"), g) if x]
    return tq("De la muestra a la fórmula molecular", f"Se analizan {fnum(tot)} g de una sustancia pura, {ctx}, y se obtienen estos datos:{table(['Elemento', 'Masa (g)'], filas)}Otra medición indica que su masa molar es {M} g/mol. ¿Cuál es su fórmula molecular? (Masas molares en g/mol: C = 12, H = 1, O = 16)", f(k), [f(1), f(k + 1), f(2 * k), f(k + 2)],
              f"Al dividir cada masa por la masa molar del elemento se obtienen {_y([f'{fnum(y)} mol de {n}' for y, n in zip(mol, 'CHO') if y])}: la razón es {' : '.join(str(n) for n in e if n)}, así que la fórmula empírica es {f(1)}, con {me} g/mol. Como {M} : {me} = {k}, la molécula tiene {k} veces esos átomos: <b>{f(k)}</b>. La fórmula empírica muestra solo la proporción; la molecular, los átomos que hay de verdad.")

# ================================================================== DISOLUCIONES
lista("qui", "disoluciones", [
 ("En una piscicultura se cría una especie de pez que necesita al menos 8 mg de oxígeno disuelto por litro de agua. La tabla muestra el máximo de oxígeno que se disuelve en agua dulce a presión normal:" + table(["Temperatura (°C)", "Oxígeno disuelto (mg/L)"], [["5", "12,8"], ["10", "11,3"], ["15", "10,1"], ["20", "9,1"], ["25", "8,3"], ["30", "7,6"]]) + "¿En cuáles de estas temperaturas el agua puede tener el oxígeno que la especie necesita?",
  "Desde 5 hasta 25 °C", "Solo a 30 °C", "Desde 25 hasta 30 °C", "En todas las de la tabla",
  "Se buscan los valores de 8 mg/L o más: aparecen <b>desde 5 hasta 25 °C</b>. A 30 °C el máximo es 7,6 mg/L y no alcanza. Al revés de lo que pasa con la mayoría de los sólidos, los gases se disuelven menos cuando el agua se calienta."),
 ("Un laboratorio midió cuánto se disuelven dos vitaminas a 25 °C:" + table(["Vitamina", "En 100 mL de agua", "En aceite"], [["P", "33 g", "Casi nada"], ["Q", "Casi nada", "Se disuelve muy bien"]]) + "¿Qué estructura es coherente con estos datos?",
  "P tiene varios grupos −OH y Q es casi solo una cadena de C e H", "P es casi solo una cadena de C e H y Q tiene varios grupos −OH", "P y Q son casi solo cadenas de C e H, pero P tiene una más corta", "P y Q tienen varios grupos −OH, pero Q tiene una masa molar mayor",
  "Lo semejante disuelve a lo semejante. El agua es polar, así que disuelve bien a <b>P, con varios grupos −OH</b>, que también son polares. El aceite es apolar y disuelve a <b>Q, formada casi solo por carbono e hidrógeno</b>. Por la misma razón, la vitamina C se elimina con facilidad en la orina y la vitamina A se guarda en la grasa del cuerpo."),
 ("En las piscinas de un salar, el Sol evapora el agua de la salmuera y las sales van apareciendo como sólidos. Supón una salmuera con igual masa de estas tres sales y que ninguna influye en las otras:" + table(["Sal", "Solubilidad a 20 °C (g en 100 g de agua)"], [["Cloruro de sodio", "36"], ["Cloruro de potasio", "34"], ["Cloruro de litio", "84"]]) + "¿Cuál permanece disuelta por más tiempo?",
  "El cloruro de litio, porque es el más soluble", "El cloruro de potasio, porque es el menos soluble", "El cloruro de sodio, porque es el más abundante", "Las tres por igual, porque hay la misma masa de cada una",
  "Una sal empieza a cristalizar cuando el agua que queda ya no alcanza para mantenerla disuelta. <b>El cloruro de litio</b> es el más soluble, necesita menos agua y es el último en cristalizar. El cloruro de potasio, el menos soluble, es el primero. Por eso la salmuera se va enriqueciendo en litio."),
], "Solubilidad con datos")

@T("qui", "disoluciones")
def qe_curva_solubilidad(r):
    S = r.choice([[20, 40, 60, 100, 140], [20, 40, 80, 120, 160], [40, 60, 80, 100, 120], [20, 60, 80, 100, 140], [40, 60, 100, 120, 160]]); T = [0, 20, 40, 60, 80]; i = r.choice([1, 2, 3]); w = r.choice([50, 100, 200]); s = S[i]; L = entero(Fr(s * w, 100)); d = r.choice([-30, -20, -10, 10, 20, 30]); m = L + d; exige(m >= 10)
    fig = recta_xy(list(zip(T, S)), 80, 160, 20, 20, "Temperatura (°C)", "g de X en 100 g de agua", h=230, marcas=[(a, b, "") for a, b in zip(T, S)], label="Solubilidad de X en 100 g de agua: " + "; ".join(f"{a} °C, {b} g" for a, b in zip(T, S)))
    todo = lambda e: f"Se disuelven los {m} g y la disolución queda {e}"; queda = lambda x: f"Se disuelven {fnum(x)} g y quedan {fnum(m - x)} g sin disolver"; sobra = m > L; assert sobra == (Fr(m * 100, w) > s)
    malos = [x for x in dict.fromkeys([Fr(s), Fr(S[i - 1] * w, 100), Fr(m, 2), Fr(s, 2)]) if 0 < x < m and x != L and x.denominator == 1]; exige(malos)
    ok, malas = (queda(L), [todo("insaturada"), queda(malos[0]), todo("saturada")]) if sobra else (todo("insaturada"), [todo("saturada"), queda(malos[0]), todo("sobresaturada")])
    cuenta = f"A {T[i]} °C se disuelven como máximo {s} g de X en 100 g de agua" + (f"; en {w} g de agua, {'la mitad' if w == 50 else 'el doble'}: {L} g" if w != 100 else "")
    return tq("Leer una curva de solubilidad", f"El gráfico muestra la solubilidad de una sal X (datos ficticios):{fig}Se agregan {m} g de X a <b>{w} g</b> de agua a {T[i]} °C y se revuelve bien, sin cambiar la temperatura. ¿Qué ocurre?", ok, malas,
              cuenta + (f". Como se agregaron {m} g, <b>quedan {d} g en el fondo</b> y la disolución está saturada." if sobra else f". Como {m} g es menos que ese máximo, <b>todo se disuelve y la disolución queda insaturada</b>: todavía admite {-d} g más.") + (" Hay que fijarse en la masa de agua: el gráfico está hecho para 100 g." if w != 100 else " Cada punto de la curva indica el máximo que se disuelve a esa temperatura."))

# ================================================================== CONCENTRACIÓN
lista("qui", "concentracion", [
 ("Para preparar 500 mL de una disolución de NaCl 1 mol/L, una estudiante pesa 29,25 g de sal y la mezcla con 500 mL de agua. ¿Qué debe corregir? (Masa molar del NaCl: 58,5 g/mol)",
  "Agregar agua solo hasta completar 500 mL de disolución", "Pesar 58,5 g de sal, que es la masa de 1 mol de NaCl", "Agregar 1 L de agua, porque la concentración es por litro", "Pesar 500 g de agua, porque la sal se mide en gramos",
  "La masa está bien: 0,5 L · 1 mol/L = 0,5 mol, que son 29,25 g. El error es el volumen, porque los moles por litro se refieren a litros de <b>disolución</b>, no de agua. Se disuelve la sal en un poco de agua y <b>se completa hasta 500 mL</b>. Si se usan 500 mL de agua más la sal, el volumen final es mayor y la concentración, menor que 1 mol/L."),
 ("Supón que una bebida debe llevar un sello de advertencia cuando supera los 5 g de azúcares por cada 100 mL. Una tienda revisa cuatro productos:" + table(["Bebida", "Contenido del envase (mL)", "Azúcares en el envase (g)"], [["A", "200", "8"], ["B", "350", "21"], ["C", "500", "20"], ["D", "1.500", "60"]]) + "¿Cuáles deben llevar el sello?",
  "Solo la B", "Solo la D", "La B y la D", "Las cuatro bebidas",
  "Se calculan los gramos en 100 mL: A tiene 8 : 2 = 4 g; B, 21 : 3,5 = 6 g; C, 20 : 5 = 4 g, y D, 60 : 15 = 4 g. <b>Solo la B</b> supera los 5 g. La botella D tiene más azúcar en total, pero repartida en mucho más volumen: la concentración no es lo mismo que la cantidad de soluto."),
], "Concentración en contexto")

@T("qui", "concentracion", 2)
def qe_comparar(r):
    q = r.choice(["más", "más", "menos"]); C = r.sample([2, 4, 5, 6, 8, 10, 12, 15], 4); V = r.sample([100, 150, 200, 250, 300, 400, 500, 600], 4); m = [entero(Fr(c * v, 100)) for c, v in zip(C, V)]; i = C.index((max if q == "más" else min)(C))
    exige(m[i] != (max if q == "más" else min)(m) and V[i] != (min if q == "más" else max)(V) and len(set(m)) == 4); assert all((m[i] * V[j] > m[j] * V[i]) == (q == "más") for j in range(4) if j != i)
    X, s = r.choice([("limonada", "azúcar"), ("salmuera para aceitunas", "sal"), ("fertilizante líquido", "soluto"), ("jarabe", "azúcar")]); L = "PQRS"; peor = m.index((max if q == "más" else min)(m))
    return tq("Comparar disoluciones", f"Se prepararon cuatro frascos de {X}:" + table(["Frasco", f"Masa de {s} (g)", "Volumen de la disolución (mL)"], [[L[j], m[j], V[j]] for j in range(4)]) + f"¿En cuál la disolución está <b>{q} concentrada</b>?", f"En el frasco {L[i]}", [f"En el frasco {L[j]}" for j in range(4) if j != i],
              f"Se comparan los gramos por cada 100 mL: " + "; ".join(f"{L[j]}, {m[j]} : {V[j]} · 100 = {C[j]}" for j in range(4)) + f". La {q} concentrada es <b>la del frasco {L[i]}</b>. El frasco {L[peor]} tiene {q} {s} en total, pero eso no basta: también importa el volumen en que está repartido.")

@T("qui", "concentracion")
def qe_masa_matraz(r):
    n, M, tope, ctx = r.choice([("bicarbonato de sodio", 84, 1, "Para una práctica de laboratorio"), ("sulfato de cobre", 160, 0.5, "Para tratar los hongos de unas parras"), ("glucosa", 180, 1, "Para alimentar un cultivo de levaduras"), ("nitrato de potasio", 101, 1, "Para preparar el concentrado de nutrientes de un cultivo hidropónico"), ("cloruro de calcio", 111, 2, "Para preparar queso fresco"), ("hidróxido de sodio", 40, 1, "Para medir la acidez de un vinagre")])
    C = Fr(r.choice([1, 2, 4, 5, 10, 20]), 10); exige(C <= tope); V = r.choice([100, 200, 250, 500, 2000]); mol = C * V / 1000; m = mol * M; exige((m * 100).denominator == 1 and m >= 1 and (mol * 1000).denominator == 1); vol = f"{V} mL" if V < 1000 else f"{V // 1000} L"
    return nq("Preparar una disolución", f"{ctx} se necesitan {vol} de una disolución de {n} {fnum(C)} mol/L. ¿Qué masa de {n} hay que pesar? (Masa molar: {M} g/mol)", m, [C * M, Fr(M * V, 1000), mol, C * V, M / mol], f"Los moles que se necesitan son {fnum(C)} mol/L · {fnum(Fr(V, 1000))} L = {fnum(mol, 3)} mol. La masa es {fnum(mol, 3)} · {M} = <b>{fnum(m)} g</b>. " + (f"Responder {fnum(C * M)} g es calcular la masa para 1 litro completo." if V != 1000 else ""), fmt=lambda x: f"{fnum(x, 3)} g", chk=Fr(V, 1000) * (C * M))

# ================================================================== DILUCIÓN
lista("qui", "dilucion", [
 ("En un hospital hay una disolución de glucosa al 50% m/v y se necesitan 500 mL al 5% m/v. ¿Cómo se prepara a partir de la concentrada, si los volúmenes se suman?",
  "Con 50 mL de la concentrada y 450 mL de agua estéril", "Con 50 mL de la concentrada y 500 mL de agua estéril", "Con 25 mL de la concentrada y 475 mL de agua estéril", "Con 10 mL de la concentrada y 490 mL de agua estéril",
  "La glucosa necesaria es 5 g por cada 100 mL: 25 g en 500 mL. En la concentrada hay 50 g por cada 100 mL, así que esos 25 g están en 50 mL. Se completa hasta 500 mL: <b>50 mL de la concentrada y 450 mL de agua</b>. Si se agregan 500 mL de agua, el volumen final es 550 mL; y 25 es la masa en gramos, no el volumen."),
 ("De una botella con 200 mL de una disolución de CuSO₄ 0,8 mol/L se saca una muestra de 50 mL, sin agregar agua. ¿Cómo es la muestra, comparada con lo que había en la botella?",
  "Tiene igual concentración y la cuarta parte de los moles", "Tiene la cuarta parte de la concentración e iguales moles", "Tiene la cuarta parte de la concentración y de los moles", "Tiene igual concentración e igual cantidad de moles",
  "La disolución es homogénea: cualquier porción tiene la <b>misma concentración</b>, 0,8 mol/L. La cantidad de soluto sí depende del volumen: en la botella había 0,8 · 0,2 = 0,16 mol y en la muestra hay 0,8 · 0,05 = 0,04 mol, <b>la cuarta parte</b>. La concentración solo baja si se agrega disolvente."),
 ("Una olla tiene 2 L de caldo con 10 g de sal por litro. Se deja hervir destapada, se evapora solo agua y al final quedan 1,25 L. ¿Cuál es la concentración de sal en el caldo que queda?",
  "16 g/L", "6,25 g/L", "10 g/L", "20 g/L",
  "La sal no se evapora: había 2 · 10 = 20 g y siguen ahí. Ahora están en 1,25 L: 20 : 1,25 = <b>16 g/L</b>. Es lo contrario de diluir: el soluto se mantiene y baja el volumen, por eso el caldo queda más salado. El valor 6,25 g/L sale de invertir los volúmenes, y 20 es la masa de sal, no la concentración."),
], "Diluir y concentrar")

@T("qui", "dilucion")
def qe_dos_diluciones(r):
    C0 = r.choice([1, 2, 3, 4, 5, 6, 8]); a, A = r.choice([(10, 50), (10, 100), (20, 100), (25, 100), (50, 200), (50, 100), (20, 200)]); b, B = r.choice([(10, 50), (10, 100), (20, 100), (25, 100), (50, 100), (50, 250), (25, 250)]); f1, f2 = A // a, B // b; exige(f1 != f2); v = Fr(C0, f1 * f2); exige((v * 1000).denominator == 1)
    x = r.choice([("hidróxido de sodio", "un limpiador"), ("ácido clorhídrico", "un producto para quitar sarro"), ("cloruro de sodio", "una salmuera")]); exige(C0 <= 5 or x[0] != "cloruro de sodio"); F = lambda c: f"{fnum(c, 3)} mol/L"; limpio = lambda L: [c for c in L if (c * 1000).denominator == 1]
    return nq("Dos diluciones seguidas", f"Para analizar {x[1]}, que contiene {x[0]} {C0} mol/L, se hacen dos diluciones seguidas:" + table(["Paso", "Se toman", "Se completa con agua hasta"], [["1", f"{a} mL del producto original", f"{A} mL"], ["2", f"{b} mL de la disolución del paso 1", f"{B} mL"]]) + f"¿Cuál es la concentración final de {x[0]}?", v,
              limpio([Fr(C0, f1), Fr(C0, f1 + f2), Fr(C0, f2), Fr(C0, f1 * f1), Fr(C0, f2 * f2)]), f"En el paso 1 el volumen aumenta {f1} veces y la concentración baja a {fnum(C0)} : {f1} = {fnum(Fr(C0, f1), 4)} mol/L. En el paso 2 aumenta {f2} veces: {fnum(Fr(C0, f1), 4)} : {f2} = <b>{F(v)}</b>. En total se diluyó {f1} · {f2} = {f1 * f2} veces: los factores se multiplican, no se suman.", fmt=F, chk=Fr(C0) * a / A * b / B)

# ================================================================== HABILIDADES
_GAS = recta_xy([(0, 0), (1, 30), (2, 50), (3, 60), (8, 60)], 8, 80, 1, 20, "Tiempo (min)", "Volumen de CO₂ (mL)", otras=[[(0, 0), (2, 20), (4, 40), (6, 55), (7, 60), (8, 60)]], label="Volumen de gas. En polvo: llega a 60 mL a los 3 minutos y se mantiene. En trozos: llega a 60 mL a los 7 minutos y se mantiene")
_CALIB = recta_xy([(0, 0), (10, Fr(1, 2))], 10, Fr(1, 2), 2, Fr(1, 10), "Cobre (mg/L)", "Absorbancia", label="Recta que parte en el origen y llega a una absorbancia de 0,5 para 10 mg/L")
lista("qui", "habilidades", [
 ("Un grupo quiere saber si la temperatura del agua influye en el tiempo que demora en disolverse una tableta efervescente. En un vaso pone una tableta entera en 200 mL de agua a 10 °C, y en otro, una tableta molida en 200 mL de agua a 40 °C. La molida desaparece primero. ¿Cuál es el principal problema del diseño?",
  "Cambiaron dos variables a la vez: la temperatura y el tamaño", "Usaron el mismo volumen de agua en los dos vasos comparados", "Usaron dos temperaturas distintas y debía ser una sola", "Midieron cuál terminó primero y no la masa de cada vaso",
  "Como cambiaron <b>la temperatura y el tamaño de las partículas</b> al mismo tiempo, no se puede saber cuál produjo la diferencia. Para estudiar la temperatura, todo lo demás debe ser igual: dos tabletas enteras o dos molidas. Usar el mismo volumen de agua es correcto, y las dos temperaturas son necesarias para comparar."),
 ("Se hacen reaccionar 0,25 g de carbonato de calcio con ácido clorhídrico en exceso: una vez en polvo (línea continua) y otra en trozos (línea segmentada)." + _GAS + "¿Qué conclusión permiten estos datos?",
  "El polvo reacciona más rápido, y ambos liberan igual volumen de gas", "El polvo libera más gas en total, porque reacciona más rápido", "Los trozos reaccionan más rápido, porque demoran más en detenerse", "Los trozos liberan menos gas, porque contienen menos carbonato",
  "La curva del polvo sube con más inclinación y llega a 60 mL a los 3 minutos; la de los trozos, a los 7. Pero las dos terminan en el mismo valor: <b>el polvo es más rápido y el volumen final es igual</b>, porque se usó la misma masa de carbonato. La rapidez no cambia la cantidad de producto."),
 ("El cobre disuelto se puede medir con un equipo que entrega la absorbancia de la muestra. Este gráfico se hizo con disoluciones de concentración conocida (datos ficticios):" + _CALIB + "Una muestra de agua de un relave se diluyó 10 veces antes de medirla, y su absorbancia fue 0,3. ¿Cuál era la concentración de cobre en el agua original?",
  "60 mg/L", "6 mg/L", "0,6 mg/L", "3 mg/L",
  "En el gráfico, a una absorbancia de 0,3 le corresponden 6 mg/L. Esa es la concentración de la muestra diluida. Como se diluyó 10 veces, la original era 10 veces mayor: <b>60 mg/L</b>. Responder 6 mg/L es olvidar la dilución, y 0,6 mg/L es dividir en vez de multiplicar."),
 ("Una investigadora plantea que, mientras más concentrado es el ácido de la lluvia, más masa pierde el mármol de un monumento en un mismo tiempo. ¿Qué diseño permite poner a prueba esa idea?",
  "Trozos iguales de mármol en igual volumen de ácido de tres concentraciones", "Trozos iguales de mármol en igual volumen de ácido a tres temperaturas", "Trozos de mármol de tres tamaños en igual volumen de ácido de una concentración", "Trozos iguales de mármol en tres volúmenes de ácido de tres concentraciones",
  "La idea relaciona la concentración del ácido con la masa perdida. Por eso debe cambiar <b>solo la concentración</b>, con trozos, volumen, temperatura y tiempo iguales. Los otros diseños cambian la temperatura o el tamaño, o cambian el volumen junto con la concentración, y entonces no se sabe qué causó la diferencia."),
 ("Un curso midió tres veces la solubilidad de una sal a distintas temperaturas, en gramos por 100 g de agua:" + table(["Temperatura", "Medición 1", "Medición 2", "Medición 3"], [["20 °C", "34", "35", "34"], ["40 °C", "41", "40", "28"], ["60 °C", "46", "47", "46"]]) + "¿Qué conviene hacer con el valor 28 antes de sacar conclusiones?",
  "Repetir la medición y revisar si hubo un error al hacerla", "Cambiarlo por 41, para que coincida con los otros dos", "Dejarlo en el promedio, porque todo dato medido es exacto", "Borrar la fila de 40 °C y estimarla con las otras dos filas",
  "El 28 se aleja mucho de 41 y 40, y también rompe la tendencia. Eso hace sospechar un error, por ejemplo, no haber revuelto lo suficiente. Lo correcto es <b>repetir la medición y revisar el procedimiento</b>. Cambiar un dato a mano es falsearlo, y promediar sin revisar arrastra el posible error a la conclusión."),
], "Analizar experimentos")

lista("qui", "dilucion", [
 ("Una agricultora mezcla en un estanque 100 L de fertilizante líquido de 2 g/L con 300 L del mismo fertilizante, pero de 6 g/L. Si los volúmenes se suman, ¿cuál es la concentración de la mezcla?",
  "5 g/L", "4 g/L", "8 g/L", "3 g/L",
  "Se suman las masas de soluto y se dividen por el volumen total. Hay 100 · 2 = 200 g y 300 · 6 = 1.800 g, en total 2.000 g, repartidos en 400 L: 2.000 : 400 = <b>5 g/L</b>. El promedio simple, 4 g/L, solo serviría si se mezclaran volúmenes iguales. La mezcla nunca queda más concentrada que la más concentrada de las dos."),
], "Mezclar disoluciones")
