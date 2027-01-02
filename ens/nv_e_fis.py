"""Física (especialista, dic 2026): gráficos, predicciones, diagramas, conclusiones que permiten los datos y diseño de experimentos."""
import math
from nv_base import *

# ================================================================== figuras propias
def flecha(x1, y1, x2, y2, color="var(--accent)", ancho=2.4):
    """Flecha recta de (x1, y1) a (x2, y2)."""
    a = math.atan2(y2 - y1, x2 - x1); p = lambda d, g: f"{x2 - d*math.cos(a+g):.1f},{y2 - d*math.sin(a+g):.1f}"
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2 - 6*math.cos(a):.1f}" y2="{y2 - 6*math.sin(a):.1f}" stroke="{color}" stroke-width="{ancho}"/>'
            f'<polygon points="{x2:.1f},{y2:.1f} {p(10, .45)} {p(10, -.45)}" fill="{color}" stroke="none"/>')

def linea(x1, y1, x2, y2, extra=""):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"{extra}/>'

PUNTEADA = ' stroke-dasharray="4 4"'
SUAVE = ' stroke="var(--rule)" stroke-width="1"'

def onda_t(curvas, tmax, paso, label, ex="tiempo (s)", ey="elongación", h=170):
    """Oscilación según el tiempo. curvas: [(amplitud relativa de 0 a 1, ciclos, punteada)]."""
    L, W, m = 40, 256, 72; b = []
    for i in range(1, int(round(tmax / paso)) + 1):
        x = L + W * i * paso / tmax
        b.append(linea(x, 14, x, 130, SUAVE) + txt(x, 145, fnum(round(i * paso, 4))))
    b.append(linea(L, m, L + W + 8, m) + linea(L, 10, L, 130) + txt(4, 10, ey, 11, "start") + txt(L + W + 8, 163, ex, 11, "end"))
    for A, n, punt in curvas:
        pts = " ".join(f"{L + W*i/120:.1f},{m - 50*A*math.sin(2*math.pi*n*i/120):.1f}" for i in range(121))
        b.append(f'<polyline points="{pts}" stroke="var(--accent)" stroke-width="2.4"' + (' stroke-dasharray="6 4"' if punt else "") + "/>")
    return svg(320, h, "".join(b), label)

def ampolleta(x, y, nombre="", dy=-17):
    d = 7.8
    return (f'<circle cx="{x}" cy="{y}" r="11" fill="var(--accent-soft)"/>' + linea(x - d, y - d, x + d, y + d) + linea(x - d, y + d, x + d, y - d)
            + (txt(x, y + dy, nombre, 12) if nombre else ""))

def amperimetro(x, y, nombre):
    return f'<circle cx="{x}" cy="{y}" r="12" fill="var(--accent-soft)"/>' + txt(x, y + 4, "A", 12) + txt(x, y - 18, nombre, 12)

def bateria(x, y, nombre="", lado="end"):
    """Batería en un cable vertical: deja libre el tramo entre y−5 e y+5."""
    return linea(x - 13, y - 5, x + 13, y - 5) + linea(x - 7, y + 5, x + 7, y + 5, ' stroke-width="4"') + (txt(x - 20, y + 4, nombre, 12, lado) if nombre else "")

# ================================================================== ONDAS
lista("fis", "ondas", [
 ("Un láser emite una luz roja que en el aire tiene una longitud de onda de 640 nm. El rayo entra al agua de un acuario. La luz viaja a cerca de 300.000 km/s en el aire y a 225.000 km/s en el agua. ¿Qué ocurre con la onda de luz al entrar al agua?",
  "Se mantiene la frecuencia y disminuye la longitud de onda", "Se mantiene la longitud de onda y disminuye la frecuencia", "Se mantienen iguales la frecuencia y la longitud de onda", "Disminuyen tanto la frecuencia como la longitud de onda",
  "La frecuencia la fija la fuente, así que no cambia al pasar de un medio a otro. Como λ = v : f y en el agua la rapidez es menor, <b>la longitud de onda disminuye</b>: pasa de 640 nm a cerca de 480 nm. Pensar que baja la frecuencia es confundirla con la rapidez."),
 ("Se ponen una linterna y un sensor de luz dentro de una campana de vidrio y se extrae el aire poco a poco. El sensor mide la luz que recibe (datos ficticios):" + table(["Aire que queda", "Luz medida"], [["100%", "500 lux"], ["50%", "500 lux"], ["10%", "500 lux"], ["1%", "500 lux"]]) + "¿Qué conclusión apoyan estas mediciones?",
  "La luz no necesita aire para propagarse", "La luz viaja más lento si queda menos aire", "La luz necesita un medio material para propagarse", "La linterna alumbra más cuando no hay aire",
  "Al sensor le llegó la misma cantidad de luz con aire y casi sin aire: <b>la luz no necesita un medio material</b>. Por eso la del Sol cruza el espacio vacío y llega a la Tierra. En la tabla no hay mediciones de rapidez, y la linterna no alumbró más, porque el sensor marcó siempre 500 lux."),
], "Ondas y medio de propagación")

@T("fis", "ondas")
def efis_grafico_tiempo(r):
    if r.random() < .5:
        T0 = r.choice([Fr(1, 5), Fr(2, 5), Fr(1, 2), Fr(2), Fr(4), Fr(5)]); n = r.choice([2, 3, 4]); tt = n * T0
        fig = onda_t([(.85, n, False)], float(tt), float(T0) / 2 if n < 4 else float(T0), f"Gráfico del campo eléctrico según el tiempo: {n} oscilaciones completas en {fnum(tt)} microsegundos", "tiempo (µs)", "campo eléctrico")
        return nq("Gráfico de una onda de radio", f"El gráfico muestra cómo oscila el campo eléctrico de una onda de radio al llegar a una antena.{fig}¿Cuál es la frecuencia de la onda? (1 MHz es un ciclo por microsegundo)", 1 / T0, [T0, tt, Fr(n), 1 / tt],
                  f"El eje horizontal es tiempo, así que un ciclo completo muestra el período: {fnum(tt)} : {n} = {fnum(T0)} µs. La frecuencia es f = 1 : T = 1 : {fnum(T0)} = <b>{fnum(1/T0)} MHz</b>. {fnum(T0)} es el valor del período, que se mide en microsegundos, no en megahertz.", fmt=con("MHz"), chk=n / tt)
    (a1, a2), (n1, n2) = r.choice([(.9, .45), (.45, .9)]), r.choice([(4, 2), (2, 4), (3, 6), (6, 3), (5, 2), (2, 5), (3, 2), (2, 3)]); us = 20 if n1 + n2 == 9 else 10
    alta, fuerte = n1 > n2, a1 > a2; m = lambda x: "mayor" if x else "menor"
    fig = onda_t([(a1, n1, False), (a2, n2, True)], us, us / 2, f"Gráfico de dos ondas de radio durante {us} microsegundos. La línea continua hace {n1} oscilaciones y la punteada, {n2}. La mayor altura es la de la línea {'continua' if fuerte else 'punteada'}", "tiempo (µs)", "campo eléctrico")
    t = lambda g, f: f"X tiene {m(g)} longitud de onda y {m(f)} amplitud"
    return tq("Comparar dos ondas de radio", f"Una antena recibe dos ondas de radio: X (línea continua) e Y (línea punteada). Ambas viajan con la misma rapidez.{fig}¿Cómo es la onda X comparada con la onda Y?", t(not alta, fuerte), [t(alta, fuerte), t(not alta, not fuerte), t(alta, not fuerte)],
              f"En el mismo tiempo, X hace {n1} oscilaciones e Y hace {n2}: X tiene {m(alta)} frecuencia. Como λ = v : f y la rapidez es la misma, <b>su longitud de onda es {m(not alta)}</b>. La amplitud se lee en la altura máxima de cada línea, y <b>la de X es {m(fuerte)}</b>. El eje horizontal es tiempo, no distancia: por eso la longitud de onda no se lee directo en el gráfico.")

# ================================================================== FENÓMENOS ONDULATORIOS
lista("fis", "fenomenos", [
 ("Detrás de un cerro, una casa recibe bien una radio AM, con ondas de unos 300 m de largo, pero recibe mal una radio FM, con ondas de unos 3 m. Las dos antenas están en el mismo lugar, al otro lado del cerro. ¿Qué explica la diferencia?",
  "Las ondas más largas rodean mejor el cerro", "Las ondas más cortas rodean mejor el cerro", "Las ondas más largas viajan más rápido por el aire", "El cerro cambia la frecuencia de las ondas más cortas",
  "Es la difracción: una onda rodea mejor un obstáculo mientras más larga es comparada con él. <b>Las ondas de 300 m rodean el cerro</b> mucho mejor que las de 3 m. En el aire, las dos viajan casi a la misma rapidez, y el cerro no cambia la frecuencia, que la fija la antena."),
 ("Un satélite emite siempre una señal de radio de 400 MHz. Una antena en tierra la recibe mientras el satélite se acerca, pasa por encima y se aleja. ¿Qué frecuencia recibe la antena?",
  "Un poco más de 400 MHz al acercarse y un poco menos al alejarse", "Un poco menos de 400 MHz al acercarse y un poco más al alejarse", "Siempre 400 MHz, porque el satélite no cambia la señal que emite", "Siempre más de 400 MHz, porque el satélite está en movimiento",
  "Es el efecto Doppler. Cuando el satélite se acerca, las ondas llegan más juntas y <b>la frecuencia recibida es mayor; cuando se aleja, llegan más separadas y es menor</b>. El satélite emite siempre lo mismo: lo que cambia es la frecuencia que recibe la antena. Por la misma razón, la luz de las galaxias que se alejan llega corrida hacia el rojo."),
 ("En un laboratorio oscuro, la luz de un láser pasa por dos rendijas muy finas y cercanas. En la pantalla aparecen varias franjas brillantes separadas por franjas oscuras. A las franjas oscuras también llega luz de las dos rendijas. ¿Por qué se ven oscuras?",
  "Porque ahí las ondas de las dos rendijas se anulan entre sí", "Porque ahí la pantalla absorbe la luz de las dos rendijas", "Porque ahí la luz cambió de frecuencia y dejó de ser visible", "Porque ahí llega el doble de luz y el ojo no la distingue",
  "Las ondas que salen de las dos rendijas se superponen. Donde coinciden cresta con cresta, se refuerzan y se ve una franja brillante; <b>donde coincide la cresta de una con el valle de la otra, se anulan</b>: es interferencia destructiva. La pantalla es igual en todas partes y la frecuencia del láser no cambia."),
 ("Se busca un vidrio para las ventanas de una casa muy calurosa. Debe dejar pasar más del 60% de la luz visible y menos del 30% del infrarrojo. Estos son los resultados de una prueba (datos ficticios):" + table(["Vidrio", "Luz visible transmitida", "Infrarrojo transmitido", "Infrarrojo reflejado"], [["P", "85%", "75%", "10%"], ["Q", "70%", "20%", "55%"], ["R", "25%", "10%", "60%"], ["S", "75%", "45%", "20%"]]) + "¿Qué vidrio conviene y cuánto infrarrojo absorbe?",
  "El Q, que absorbe el 25% del infrarrojo", "El Q, que absorbe el 75% del infrarrojo", "El R, que absorbe el 30% del infrarrojo", "El S, que absorbe el 35% del infrarrojo",
  "Solo Q cumple las dos condiciones: transmite 70% de la luz visible y 20% del infrarrojo. La radiación que no se transmite ni se refleja es absorbida: 100 − 20 − 55 = <b>25%</b>. R bloquea bien el infrarrojo, pero deja la casa oscura; S deja pasar demasiado infrarrojo."),
], "Explicar y elegir")

# ================================================================== ESPECTRO
lista("fis", "espectro", [
 ("Una actriz usa una polera que con luz blanca se ve blanca y un pantalón que con luz blanca se ve verde. En una escena, el escenario se ilumina solo con luz roja. ¿Cómo se ven ahora las dos prendas?",
  "La polera, roja; el pantalón, casi negro", "La polera, blanca; el pantalón, verde", "La polera, blanca; el pantalón, casi negro", "La polera, roja; el pantalón, verde",
  "Vemos la luz que un objeto refleja. La polera refleja todos los colores y, como solo recibe luz roja, <b>se ve roja</b>. El pantalón refleja la luz verde y absorbe casi toda la roja: como no recibe luz verde, <b>se ve casi negro</b>. El color no depende solo del objeto, también de la luz que lo ilumina."),
], "Formación de colores")
lista("fis", "espectro", [
 ("En el desierto de Atacama, un conjunto de antenas capta ondas de radio de una galaxia, mientras un telescopio cercano capta su luz visible. Supón que ambas radiaciones salieron de la galaxia en el mismo instante y viajaron siempre por el vacío. ¿Cuál llega primero a la Tierra?",
  "Llegan juntas, porque en el vacío viajan con la misma rapidez", "La luz visible, porque su mayor frecuencia la hace más rápida", "Las ondas de radio, porque cada una de sus ondas es más larga", "La luz visible, porque las ondas de radio viajan como el sonido",
  "Todas las ondas electromagnéticas viajan en el vacío a cerca de 300.000 km/s, sin importar su frecuencia ni su longitud de onda. Por eso <b>llegan juntas</b>. Las ondas de radio no son sonido: una radio las recibe y luego las transforma en sonido."),
 ("Un curso midió el índice de radiación ultravioleta (UV) y la temperatura en un día despejado de enero (datos ficticios):" + table_h([["Hora", "10", "12", "14", "16", "18"], ["Índice UV", "4", "9", "11", "7", "2"], ["Temperatura (°C)", "19", "24", "28", "31", "29"]]) + "¿Qué conclusión permiten estos datos?",
  "La temperatura por sí sola no indica cuánta radiación UV llega", "Mientras más alta es la temperatura, mayor es la radiación UV", "La radiación UV es la que calienta el aire durante la tarde", "Desde las 16 horas ya no se necesita protección contra el sol",
  "A las 18 h hacía 29 °C y el índice era 2; a las 12 h hacía menos calor (24 °C) y el índice era 9. Entonces <b>la temperatura no basta para saber cuánta radiación UV hay</b>. La piel no siente la radiación UV: un día fresco también puede quemar. A las 16 h el índice todavía era 7."),
], "Comparar radiaciones")

@T("fis", "espectro")
def efis_antenas(r):
    if r.random() < .5:
        lam, f = r.choice([(500, 600), (400, 750), (300, 1000), (250, 1200), (200, 1500), (375, 800)])
        return nq("Ondas de radio", f"Una emisora AM transmite con una frecuencia de {fnum(f)} kHz, es decir, {fnum(f*1000)} Hz. Las ondas de radio viajan a 300.000 km/s. ¿Cuál es la longitud de onda de la señal?", lam, [Fr(lam, 1000), lam * 1000, lam * 10],
                  f"λ = v : f. La rapidez en m/s es 300.000.000. Entonces λ = 300.000.000 : {fnum(f*1000)} = <b>{fnum(lam)} m</b>. Si no se pasan los kilómetros a metros, el resultado sale mil veces menor; si se usan {fnum(f)} en vez de {fnum(f*1000)} Hz, sale mil veces mayor.", fmt=lambda x: f"{fnum(x, 3)} m", chk=Fr(300000000) * Fr(1, f * 1000))
    f1, k = r.choice([(700, 5), (750, 2), (900, 4), (900, 2), (850, 2), (700, 2), (800, 3), (900, 3)]); f2 = f1 * k
    menos = {2: "la mitad", 3: "la tercera parte", 4: "la cuarta parte", 5: "la quinta parte"}[k]; mas = {2: "el doble", 3: "el triple", 4: "el cuádruple", 5: "el quíntuple"}[k]
    return tq("Ondas de radio", f"Un celular puede conectarse con dos señales: una de {fnum(f1)} MHz y otra de {fnum(f2)} MHz. Ambas viajan por el aire. ¿Cómo es la señal de {fnum(f2)} MHz comparada con la de {fnum(f1)} MHz?",
              f"Su longitud de onda es {menos} y su rapidez es la misma", [f"Su longitud de onda es {mas} y su rapidez es la misma", f"Su longitud de onda es la misma y su rapidez es {mas}", f"Su longitud de onda es {menos} y su rapidez es {mas}"],
              f"Las dos son ondas electromagnéticas y en el aire viajan casi a 300.000 km/s, así que la rapidez es la misma. Como λ = v : f y la frecuencia es {mas}, <b>la longitud de onda es {menos}</b>. Una mayor frecuencia no hace que la señal viaje más rápido.")

# ================================================================== ÓPTICA
def _fig_laser():
    x, y = 160, 104; g = math.radians
    b = [f'<rect x="20" y="{y}" width="280" height="82" fill="var(--accent-soft)" stroke="none"/>', linea(20, y, 300, y), linea(x, 14, x, 184, PUNTEADA),
         txt(26, y - 8, "aire", 12, "start"), txt(26, y + 18, "agua", 12, "start"), txt(x + 5, 182, "normal", 11, "start"),
         flecha(x - 92 * math.sin(g(35)), y + 92 * math.cos(g(35)), x, y)]
    for a, n in ((-50, "1"), (18, "2"), (35, "3"), (50, "4")):
        X, Y = x + 84 * math.sin(g(a)), y - 84 * math.cos(g(a))
        b.append(linea(x, y, X, Y, ' stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"') + txt(x + 96 * math.sin(g(a)), y - 96 * math.cos(g(a)) + 4, n, 13))
    return svg(320, 192, "".join(b), "Un rayo sube por el agua hacia la derecha y llega a la superficie a 35 grados de la normal. En el aire hay cuatro trayectorias posibles: la 1 va hacia la izquierda; la 2 queda más cerca de la normal; la 3 sigue la misma dirección; la 4 queda más lejos de la normal")

lista("fis", "optica", [
 ("Un láser sumergido en un acuario apunta hacia la superficie. La figura muestra el rayo dentro del agua y cuatro trayectorias posibles en el aire." + _fig_laser() + "El índice de refracción del agua es 1,33 y el del aire, 1. ¿Cuál es la trayectoria del rayo que sale al aire?",
  "La 4, porque en el aire la luz viaja más rápido que en el agua", "La 2, porque en el aire la luz viaja más lento que en el agua", "La 3, porque la luz siempre se propaga en línea recta", "La 1, porque la superficie devuelve el rayo hacia el mismo lado",
  "Al pasar a un medio de menor índice de refracción, la luz aumenta su rapidez y se aleja de la normal: <b>trayectoria 4</b>. La 2 correspondería a un medio donde la luz fuera más lenta. La 3 solo ocurre si el rayo llega perpendicular a la superficie, porque la luz va en línea recta mientras no cambie de medio."),
 ("Una estudiante pone una vela frente a una lente convergente y mueve una pantalla hasta ver una imagen nítida. Anota sus resultados:" + table(["Distancia de la vela a la lente", "Distancia de la pantalla a la lente", "Tamaño de la imagen"], [["60 cm", "30 cm", "la mitad de la vela"], ["40 cm", "40 cm", "igual a la vela"], ["30 cm", "60 cm", "el doble de la vela"]]) + "Si pone la vela a 25 cm de la lente y se mantiene la tendencia, ¿qué debería obtener?",
  "Una imagen más grande que la vela, a más de 60 cm de la lente", "Una imagen más grande que la vela, a menos de 60 cm de la lente", "Una imagen más pequeña que la vela, a más de 60 cm de la lente", "Una imagen más pequeña que la vela, a menos de 60 cm de la lente",
  "En la tabla, al acercar la vela a la lente, la imagen se forma cada vez más lejos y es más grande. Con la vela a 25 cm, la imagen debería ser <b>más grande que la vela y estar a más de 60 cm</b>. La tendencia tiene un límite: si la vela se acerca más que el foco, ya no se forma imagen en la pantalla."),
], "Rayos e imágenes")

@T("fis", "optica")
def efis_espejo_angulo(r):
    th = r.choice([20, 25, 30, 35, 40, 50, 55, 60, 65, 70]); q = r.choice(["reflexion", "entre"]); quien = ["Un rayo láser", "Un rayo de sol", "El haz de una linterna"][th // 5 % 3]; x, y, R = 160, 120, 96; g = math.radians(th)
    arco = f'<path d="M{x-34} {y}A34 34 0 0 1 {x-34*math.cos(g):.1f} {y-34*math.sin(g):.1f}" stroke-width="1.4"/>'
    fig = svg(320, 146, linea(40, y, 280, y, ' stroke-width="3"') + "".join(linea(50 + 20 * i, y, 42 + 20 * i, y + 10, ' stroke-width="1"') for i in range(12)) + linea(x, 14, x, y, PUNTEADA) + txt(x + 5, 20, "normal", 11, "start")
              + flecha(x - R * math.cos(g), y - R * math.sin(g), x, y) + arco + txt(x - 52 * math.cos(g / 2), y - 52 * math.sin(g / 2) + 4, f"{th}°", 12) + txt(284, y + 5, "espejo", 11, "start"), f"Rayo que llega a un espejo plano formando un ángulo de {th} grados con la superficie del espejo. La normal es perpendicular al espejo")
    base = f"{quien} llega a un espejo plano, como muestra la figura.{fig}"; i = 90 - th
    if q == "reflexion":
        return nq("Reflexión en un espejo", base + "¿Cuánto mide el ángulo de reflexión?", i, [th, 2 * i, 180 - th, 90], f"Los ángulos de incidencia y de reflexión se miden desde la normal, no desde el espejo. Incidencia: 90° − {th}° = {i}°. La reflexión mide lo mismo: <b>{i}°</b>. El error más común es usar los {th}° que forma el rayo con el espejo.", fmt=lambda v: f"{fnum(v)}°", chk=180 - 90 - th)
    return nq("Reflexión en un espejo", base + "¿Cuánto mide el ángulo entre el rayo que llega y el rayo que se refleja?", 2 * i, [2 * th, i, th, 180 - th], f"Respecto de la normal, el rayo llega con 90° − {th}° = {i}° y se refleja con otros {i}°. Entre los dos rayos hay {i}° + {i}° = <b>{2*i}°</b>. Duplicar los {th}° es olvidar que los ángulos se miden desde la normal.", fmt=lambda v: f"{fnum(v)}°", chk=180 - 2 * th)

# ================================================================== MOVIMIENTO
lista("fis", "movimiento", [
 ("Un tren del metro avanza en línea recta con velocidad constante. Una pasajera que va de pie deja caer sus llaves. Sin considerar el roce con el aire, ¿cómo ven la caída la pasajera y una persona que mira desde el andén?",
  "La pasajera, vertical; la persona del andén, como una curva", "La pasajera, hacia atrás; la persona del andén, vertical", "La pasajera, hacia atrás; la persona del andén, como una curva", "Las dos ven caer las llaves en forma vertical",
  "Las llaves ya se movían junto con el tren y conservan esa velocidad horizontal mientras caen. Por eso <b>la pasajera las ve caer verticales, junto a sus pies, y desde el andén se ve una curva</b>, porque caen y avanzan a la vez. Creer que quedan atrás es suponer que pierden su velocidad al soltarlas."),
 ("Una autopista controla la rapidez con dos cámaras separadas por 10 km. El límite es de 100 km/h. Un auto pasa por la primera a las 15:00 y por la segunda a las 15:05, y en ambas cámaras iba a 90 km/h. ¿Qué se puede asegurar sobre el viaje entre las dos cámaras?",
  "En algún momento superó los 100 km/h", "Siempre respetó el límite de 100 km/h", "Viajó a 90 km/h durante los 5 minutos", "Viajó a 120 km/h durante los 5 minutos",
  "Recorrió 10 km en 5 minutos, que son 1/12 de hora: su rapidez media fue 10 · 12 = 120 km/h. Para lograr ese promedio, <b>en algún momento tuvo que superar los 100 km/h</b>. No pudo ir siempre a 120 km/h, porque en las cámaras iba a 90 km/h: la rapidez media no dice cuánto marcaba en cada instante."),
], "Describir el movimiento")

@T("fis", "movimiento")
def efis_ida_vuelta(r):
    x1 = r.choice([40, 50, 60, 80, 90, 100]); x2 = r.choice([10, 20, 30, 40, 50]); exige(x1 - x2 >= 20); t1 = r.choice([20, 30, 40]); t2 = t1 + r.choice([10, 20]); t3 = t2 + r.choice([10, 20, 30]); exige(t3 <= 80)
    v1, v2 = Fr(x1, t1), Fr(x1 - x2, t3 - t2); exige(Fr(1, 2) <= v1 <= 3 and Fr(1, 2) <= v2 <= 3 and x2 != x1 - x2); d = 2 * x1 - x2; q = r.choice(["dist", "desp", "media"])
    quien = r.choice(["una niña que anda en monopatín", "una repartidora que anda en bicicleta", "un robot repartidor que se mueve", "un estudiante que anda en bicicleta"])
    fig = recta_xy([(0, 0), (t1, x1), (t2, x1), (t3, x2)], t3, x1, 10, 10, "tiempo (s)", "posición (m)", f"Gráfico de posición y tiempo: sube de 0 a {x1} metros en {t1} segundos, sigue en {x1} hasta los {t2} segundos y baja a {x2} metros a los {t3} segundos", h=200 if x1 <= 60 else 240)
    base = f"El gráfico muestra la posición de {quien} por una vereda recta.{fig}"; camino = f"Avanza {x1} m, se detiene y retrocede {x1} − {x2} = {x1-x2} m"
    if q == "dist":
        return nq("Leer un gráfico de posición", base + f"¿Qué distancia recorre en los {t3} s?", d, [x2, x1, x1 + x2, x1 - x2], f"{camino}. La distancia suma todo el camino: {x1} + {x1-x2} = <b>{d} m</b>. Los {x2} m finales indican su posición (y su desplazamiento), no el camino que recorrió.", fmt=con("m"), chk=v1 * t1 + v2 * (t3 - t2))
    if q == "desp":
        return nq("Leer un gráfico de posición", base + f"¿Cuál es la magnitud de su desplazamiento en los {t3} s?", x2, [d, x1, x1 - x2, x1 + x2], f"El desplazamiento compara solo la posición final con la inicial: {x2} − 0 = <b>{x2} m</b>. {camino}, así que la distancia es mayor: {d} m.", fmt=con("m"), chk=x1 - v2 * (t3 - t2))
    vm = Fr(d, t3); exige(vm.denominator in (1, 2, 5, 10)); f1 = lambda v: f"{fnum(v, 2)} m/s"
    return nq("Leer un gráfico de posición", base + f"¿Cuál es su rapidez media en los {t3} s?", vm, [Fr(x2, t3), Fr(x1, t3), v1, (v1 + v2) / 2], f"{camino}: en total recorre {d} m. La rapidez media es la distancia total dividida por todo el tiempo, incluida la pausa: {d} : {t3} = <b>{fnum(vm)} m/s</b>. Usar los {x2} m finales es confundir la distancia con el desplazamiento.", fmt=f1, chk=(v1 * t1 + v2 * (t3 - t2)) / t3)

# ================================================================== MRU Y MOVIMIENTO ACELERADO
lista("fis", "mru", [
 ("La moto A pasa junto a la moto B, que está detenida. En ese instante, B parte en el mismo sentido por la misma calle recta. El gráfico muestra la rapidez de A (línea continua) y de B (línea punteada) desde ese momento." + recta_xy([(0, 10), (10, 10)], 10, 20, 1, 5, "tiempo (s)", "rapidez (m/s)", "Gráfico de rapidez y tiempo. La línea continua se mantiene en 10 metros por segundo. La punteada sube de 0 a 20 metros por segundo en 10 segundos. Se cruzan a los 5 segundos", otras=[[(0, 0), (10, 20)]]) + "¿Qué ocurre a los 5 s?",
  "Tienen la misma rapidez, pero A va más adelante", "B alcanza a A, porque las dos líneas se cruzan", "B va más adelante, porque es la que acelera", "Tienen la misma rapidez y la misma posición",
  "El cruce indica que en ese instante las dos van a 10 m/s, no que estén en el mismo lugar. La distancia es el área bajo cada línea: A recorrió 10 · 5 = 50 m y B, 5 · 10 : 2 = 25 m. Entonces <b>tienen la misma rapidez, pero A va adelante</b>. El cruce significaría un encuentro si el gráfico fuera de posición."),
 ("En un laboratorio se sueltan una bolita de acero y una pluma desde 1 m de altura, primero en un tubo con aire y luego en el mismo tubo sin aire:" + table(["Objeto", "Tiempo con aire", "Tiempo sin aire"], [["Bolita de acero", "0,45 s", "0,45 s"], ["Pluma", "1,80 s", "0,45 s"]]) + "¿Qué conclusión apoyan estos resultados?",
  "Sin aire, el tiempo de caída no depende de la masa", "Sin aire, los objetos caen sin que actúe su peso", "Con aire o sin aire, el más pesado cae primero", "Con aire, todos los objetos demoran lo mismo",
  "Sin aire, la bolita y la pluma tardan lo mismo aunque sus masas son muy distintas: <b>el tiempo de caída no depende de la masa</b>. La pluma demora más en el tubo con aire porque el aire la frena. Sin aire el peso sigue actuando: es lo que las hace caer."),
 ("Al comenzar un partido de vóleibol, una jugadora lanza la pelota verticalmente hacia arriba. Considera g = 10 m/s² y no consideres el roce con el aire. ¿Cómo son la velocidad y la aceleración de la pelota justo en el punto más alto?",
  "Velocidad 0 y aceleración de 10 m/s² hacia abajo", "Velocidad 0 y aceleración de 10 m/s² hacia arriba", "Velocidad 0 y aceleración 0, porque se detiene", "Velocidad de 10 m/s hacia abajo y aceleración 0",
  "En el punto más alto la pelota deja de subir y su velocidad es cero por un instante. Pero la Tierra la sigue atrayendo, así que <b>su aceleración es de 10 m/s² hacia abajo durante todo el vuelo</b>. Si ahí la aceleración fuera cero, la pelota se quedaría quieta en el aire."),
], "Movimiento con rapidez variable")

@T("fis", "mru")
def efis_frenado(r):
    a, suelo = r.choice([(2, "sobre un camino con nieve"), (Fr(5, 2), "sobre pavimento muy mojado"), (5, "sobre pavimento seco"), (Fr(25, 4), "sobre pavimento seco")]); D = lambda v: Fr(v * v) / (2 * a); v0, v1, v = r.choice([(10, 20, 30), (10, 20, 40), (5, 10, 20)])
    exige(all(D(z).denominator == 1 for z in (v0, v1, v)) and D(v) <= 250); d0, d1, d = D(v0), D(v1), D(v)
    return nq("Distancia de frenado", f"En una pista de pruebas se mide cuánto avanza un auto {suelo} desde que comienza a frenar hasta que se detiene. La desaceleración es siempre la misma (datos ficticios):{table(['Rapidez inicial (m/s)', 'Distancia de frenado (m)'], [[v0, fnum(d0)], [v1, fnum(d1)]])}¿Qué distancia necesita si comienza a frenar a {v} m/s?", d,
              [d1 * v / v1, d1 + (d1 - d0), d0 * v / v0, d1 * 2], f"Al pasar de {v0} a {v1} m/s, la rapidez se multiplica por {fnum(Fr(v1, v0))} y la distancia, por {fnum(Fr(d1) / d0)}: la distancia crece con el cuadrado de la rapidez. De {v0} a {v} m/s la rapidez se multiplica por {v//v0}, y la distancia, por {v//v0}² = {(v//v0)**2}: {fnum(d0)} · {(v//v0)**2} = <b>{fnum(d)} m</b>. Suponer que ambas crecen en la misma proporción hace creer que se frena en menos espacio.",
              fmt=con("m"), chk=Fr(v) / 2 * (Fr(v) / a))

@T("fis", "mru")
def efis_alcance(r):
    vA, vB, tc, extra, paso = r.choice([(10, 5, 4, 2, 10), (15, 5, 4, 2, 10), (15, 10, 4, 2, 10), (20, 10, 4, 2, 20), (10, 5, 6, 2, 10), (20, 15, 4, 2, 10), (20, 10, 3, 3, 20), (15, 10, 6, 2, 20), (25, 15, 4, 2, 10)]); x0 = (vA - vB) * tc; tf = tc + extra; q = r.choice(["dif", "qué", "sep"]); T2 = tf + r.choice([2, 4])
    xm = math.ceil(vA * tf / paso) * paso; quien = "dos ciclistas" if vA == 10 else "dos motos" if vB == 5 or vA == 25 else "dos autos"; una = quien == "dos motos"
    fig = recta_xy([(0, 0), (tf, vA * tf)], tf, xm, 1, paso, "tiempo (s)", "posición (m)", f"Gráfico de posición y tiempo. La línea continua va de 0 a {vA*tf} metros en {tf} segundos. La punteada va de {x0} a {x0+vB*tf} metros. Se cruzan a los {tc} segundos, en los {vA*tc} metros", otras=[[(0, x0), (tf, x0 + vB * tf)]], h=220)
    base = f"El gráfico muestra la posición de {quien} que avanzan por un camino recto: A (línea continua) y B (línea punteada).{fig}"
    vel = f"A avanza {vA*tc} m en {tc} s, a {vA} m/s. B avanza {vA*tc} − {x0} = {vB*tc} m en {tc} s, a {vB} m/s"
    if q == "dif":
        return nq("Dos móviles en un gráfico", base + "¿Cuántos metros por segundo más rápido va A que B?", vA - vB, [vA, vB, vA + vB, x0], f"La rapidez es la inclinación de cada línea. {vel}. La diferencia es <b>{vA-vB} m/s</b>. B comienza en los {x0} m: esa ventaja no se debe contar como distancia recorrida.", fmt=con("m/s"), chk=Fr(x0, tc))
    if q == "sep":
        s = (vA - vB) * (T2 - tc)
        return nq("Dos móviles en un gráfico", base + f"Si ambos mantienen su rapidez, ¿qué distancia los separa a los {T2} s?".replace("ambos", "ambas" if una else "ambos").replace("los separa", "las separa" if una else "los separa"), s, [(vA - vB) * T2, vA * T2 - vB * T2 + x0, x0, (vA - vB) * extra], f"{vel}. A los {T2} s, A está en {vA} · {T2} = {vA*T2} m y B, en {x0} + {vB} · {T2} = {x0+vB*T2} m. La separación es <b>{s} m</b>. No hay que olvidar que B partió {x0} m más adelante.", fmt=con("m"), chk=abs(vA * T2 - (x0 + vB * T2)))
    return tq("Dos móviles en un gráfico", base + f"¿Qué ocurre a los {tc} s?", f"A alcanza a B, que había partido {x0} m más adelante", [f"A y B tienen la misma rapidez, porque sus líneas se cruzan", f"B alcanza a A, que había partido {x0} m más adelante", f"A y B se detienen a {vA*tc} m del punto de partida"],
              f"En un gráfico de posición, el cruce de las líneas indica que están en el mismo lugar al mismo tiempo: <b>A alcanza a B</b> en los {vA*tc} m. No tienen la misma rapidez, porque las líneas tienen distinta inclinación: A va a {vA} m/s y B, a {vB} m/s.")

# ================================================================== LEYES DE NEWTON
lista("fis", "newton", [
 ("En un cruce, un camión de 8.000 kg choca de frente con un auto de 1.000 kg. Durante el choque, ¿cómo son las fuerzas que se ejercen entre sí y las aceleraciones que recibe cada uno?",
  "Las fuerzas son de igual magnitud; el auto recibe mayor aceleración", "La fuerza sobre el auto es mayor; el auto recibe mayor aceleración", "La fuerza sobre el auto es mayor; ambos reciben igual aceleración", "Las fuerzas son de igual magnitud; ambos reciben igual aceleración",
  "Por acción y reacción, <b>el camión y el auto se ejercen fuerzas de igual magnitud</b> y sentido contrario. Pero a = F : m, y el auto tiene la octava parte de la masa del camión, por lo que <b>su aceleración es 8 veces la del camión</b>. Que el auto quede más dañado no significa que recibió una fuerza mayor."),
 ("Una persona se para sobre una balanza que marca en newton, dentro de un ascensor que sube desde el piso 1 hasta el piso 15:" + table(["Momento", "Lectura de la balanza"], [["Detenido en el piso 1", "600 N"], ["Primeros 2 s de subida", "660 N"], ["Siguientes 18 s de subida", "600 N"], ["Últimos 2 s de subida", "540 N"]]) + "¿Qué indica la lectura de 600 N durante los 18 s en que el ascensor sigue subiendo?",
  "Que sube con velocidad constante, porque la fuerza neta es cero", "Que la fuerza hacia arriba es mayor que el peso, porque va subiendo", "Que sube cada vez más rápido, con una aceleración constante", "Que el peso de la persona no actúa mientras el ascensor sube",
  "La balanza marca la fuerza que hace hacia arriba. Si es de 600 N, igual al peso, la fuerza neta es cero y <b>la persona sube con velocidad constante</b>. Solo se necesita una fuerza mayor que el peso para comenzar a subir (660 N). Creer que siempre hace falta una fuerza neta para seguir moviéndose es un error muy común."),
 ("Un libro está en reposo sobre una mesa. La Tierra lo atrae con una fuerza de 8 N. Según la tercera ley de Newton, ¿cuál es la reacción a esa fuerza?",
  "La fuerza de 8 N con que el libro atrae a la Tierra", "La fuerza de 8 N con que la mesa empuja al libro", "La fuerza de 8 N con que el libro empuja a la mesa", "No existe, porque el libro se encuentra en reposo",
  "La acción y la reacción ocurren entre los mismos dos cuerpos y nunca actúan sobre el mismo. Si la Tierra atrae al libro, la reacción es que <b>el libro atrae a la Tierra</b> con 8 N. La fuerza de la mesa sobre el libro también mide 8 N, pero equilibra al peso: las dos actúan sobre el libro, así que no son un par de acción y reacción."),
], "Aplicar las leyes de Newton")

@T("fis", "newton")
def efis_grafico_af(r):
    m1, m2 = r.sample([2, 3, 4, 6], 2); F = 12; a1, a2 = F // m1, F // m2; q = r.choice(["masa", "comparar", "predecir"]); F2 = r.choice([18, 24, 30, 36])
    fig = recta_xy([(0, 0), (F, a1)], F, max(a1, a2), 2, 1, "fuerza neta (N)", "aceleración (m/s²)", f"Gráfico de aceleración según la fuerza neta. Con 12 newton, la línea continua llega a {a1} metros por segundo al cuadrado y la punteada, a {a2}", otras=[[(0, 0), (F, a2)]])
    base = f"En un riel sin roce se aplican distintas fuerzas a dos carritos: X (línea continua) e Y (línea punteada).{fig}"
    if q == "masa":
        return nq("Gráfico fuerza-aceleración", base + "¿Cuál es la masa del carrito X?", m1, [m2, Fr(a1, F), a1, F * a1], f"Se elige un punto de la línea continua: con {F} N acelera a {a1} m/s². Entonces m = F : a = {F} : {a1} = <b>{m1} kg</b>. {m2} kg es la masa de Y, y dividir al revés ({a1} : {F}) no entrega la masa.", fmt=con("kg"), chk=Fr(F, a1))
    if q == "predecir":
        a = Fr(F2, m1); exige(a.denominator in (1, 2)); return nq("Gráfico fuerza-aceleración", base + f"Si se mantiene la relación, ¿qué aceleración tendrá el carrito X con una fuerza neta de {F2} N?", a, [Fr(F2, m2), a1 + F2 - F, a1, F2 * m1], f"La aceleración es proporcional a la fuerza neta. Con {F} N, X acelera a {a1} m/s²; {F2} N es {fnum(Fr(F2, F))} veces esa fuerza, así que la aceleración es {fnum(Fr(F2, F))} · {a1} = <b>{fnum(a)} m/s²</b>. No basta con sumar los {F2-F} N que se agregaron.", fmt=con("m/s²"), chk=Fr(F2, F) * a1)
    g, c = ("X", "Y") if m1 > m2 else ("Y", "X")
    return tq("Gráfico fuerza-aceleración", base + "¿Qué se puede concluir de las masas de los carritos?", f"La masa de {g} es mayor, porque acelera menos con la misma fuerza", [f"La masa de {c} es mayor, porque acelera más con la misma fuerza", "Las masas son iguales, porque a los dos se les aplicaron 12 N", "La masa de ambos aumenta cuando aumenta la fuerza aplicada"],
              f"Con {F} N, X acelera a {a1} m/s² e Y, a {a2} m/s². Como m = F : a, las masas son {m1} kg y {m2} kg: <b>{g} tiene más masa</b>. Una línea menos inclinada indica un cuerpo que cuesta más acelerar. La masa no cambia al empujar con más fuerza: por eso cada gráfico es una recta.")

# ================================================================== FUERZAS
lista("fis", "fuerzas", [
 ("Una jugadora golpea un disco de hockey, que luego se desliza en línea recta por el hielo. Si no se considera el roce, ¿qué fuerzas actúan sobre el disco mientras se desliza, después del golpe?",
  "Su peso y la fuerza normal, que se equilibran entre sí", "Su peso, la fuerza normal y la fuerza del golpe hacia adelante", "Solo la fuerza del golpe, que se va gastando al avanzar", "Ninguna, porque se mueve con velocidad constante",
  "Una fuerza actúa solo mientras hay interacción. Al separarse del palo, ya no hay fuerza del golpe: quedan <b>el peso y la normal, que se equilibran</b>. La fuerza neta es cero, pero eso no significa que no haya fuerzas. El disco sigue avanzando por inercia, sin necesitar una fuerza que lo mantenga en movimiento."),
 ("Diego empuja un ropero con una fuerza horizontal cada vez mayor y anota lo que ocurre:" + table(["Fuerza aplicada", "¿Se mueve?"], [["30 N", "No"], ["60 N", "No"], ["90 N", "No"], ["120 N", "Sí"]]) + "¿Cuánto mide la fuerza de roce entre el ropero y el piso cuando Diego empuja con 60 N?",
  "60 N, porque el ropero sigue en reposo", "0 N, porque el ropero todavía no se desliza", "Más de 60 N, porque el roce le gana al empuje", "90 N, porque el roce siempre tiene ese valor",
  "Si el ropero está en reposo, la fuerza neta es cero: el roce equilibra al empuje y mide <b>60 N</b>. El roce estático no tiene un valor fijo, sino que crece junto con el empuje hasta un máximo. Si el roce fuera mayor que el empuje, el ropero se movería hacia Diego."),
 ("Un equipo cuelga pesas de un resorte y grafica la fuerza aplicada según el estiramiento." + recta_xy([(0, 0), (2, 10), (4, 20), (6, 30), (8, 34), (10, 36)], 10, 40, 2, 10, "estiramiento (cm)", "fuerza (N)", "Gráfico de fuerza y estiramiento: línea recta desde el origen hasta 6 centímetros y 30 newton; luego se curva y pasa por 8 centímetros con 34 newton y 10 centímetros con 36 newton") + "¿Qué conclusión permite el gráfico?",
  "El resorte cumple la ley de Hooke solo hasta los 6 cm", "El resorte cumple la ley de Hooke en todo el gráfico", "El resorte se estira 8 cm cuando se le aplican 40 N", "El resorte deja de estirarse después de los 6 cm",
  "Hasta los 6 cm el gráfico es una recta que parte del origen: la fuerza y el estiramiento son proporcionales (5 N por cada cm). Después la línea se curva, así que <b>la ley de Hooke solo se cumple hasta los 6 cm</b>. Calcular 40 : 5 = 8 cm supone que la recta continúa, pero el gráfico muestra 34 N para 8 cm."),
], "Analizar fuerzas")

def _bloque(der, izq, w):
    """Bloque con sus cuatro fuerzas; el largo de cada flecha sigue a su valor."""
    mx = max(der, izq, w); lar = lambda F: 18 + 46 * F / mx; cx, cy = 165, 100; v = lar(w)
    return svg(330, 200, linea(40, cy + 22, 290, cy + 22, SUAVE) + f'<rect x="{cx-30}" y="{cy-22}" width="60" height="44" fill="var(--accent-soft)"/>'
               + flecha(cx + 30, cy, cx + 30 + lar(der), cy) + txt(cx + 34 + lar(der) / 2, cy - 9, f"{der} N", 12) + flecha(cx - 30, cy, cx - 30 - lar(izq), cy) + txt(cx - 34 - lar(izq) / 2, cy - 9, f"{izq} N", 12)
               + flecha(cx, cy - 22, cx, cy - 22 - v) + txt(cx + 8, cy - 18 - v / 2, f"{w} N", 12, "start") + flecha(cx, cy + 22, cx, cy + 22 + v) + txt(cx + 8, cy + 28 + v / 2, f"{w} N", 12, "start"),
               f"Bloque sobre una superficie horizontal con cuatro fuerzas: {der} newton hacia la derecha, {izq} newton hacia la izquierda, {w} newton hacia arriba y {w} newton hacia abajo")

@T("fis", "fuerzas")
def efis_diagrama(r):
    q = r.choice(["neta", "acel", "equilibrio"]); m = r.choice([2, 4, 5, 8, 10]); w = m * 10; quien = r.choice(["una caja", "un cajón", "un bloque de madera"])
    if q == "equilibrio":
        F = r.choice([15, 20, 25, 30, 35, 40, 50]); hacia, otro = r.choice([("derecha", "izquierda"), ("izquierda", "derecha")])
        return tq("Diagrama de fuerzas", f"El diagrama muestra todas las fuerzas que actúan sobre {quien} que ya se estaba moviendo hacia la {hacia}.{_bloque(F, F, w)}¿Cómo continúa su movimiento?", f"Sigue hacia la {hacia} con velocidad constante", [f"Se frena poco a poco hasta quedar en reposo", f"Se detiene en el instante en que se igualan las fuerzas", f"Sigue hacia la {hacia} cada vez más rápido"],
                  f"Las fuerzas horizontales se equilibran ({F} N hacia cada lado) y las verticales también ({w} N). Con fuerza neta cero no hay aceleración: <b>sigue hacia la {hacia} con velocidad constante</b>. Fuerza neta cero no significa que esté en reposo, sino que su velocidad no cambia.")
    a = r.choice([1, 2, 3, 4, 5]); ch = r.choice([10, 15, 20, 25, 30]); gr = ch + m * a; exige(gr <= 90 and (gr + ch) % m == 0); derecha = r.choice([True, False]); der, izq = (gr, ch) if derecha else (ch, gr); d, o = ("derecha", "izquierda") if derecha else ("izquierda", "derecha")
    base = f"El diagrama muestra todas las fuerzas que actúan sobre {quien}.{_bloque(der, izq, w)}"
    if q == "neta":
        return tq("Diagrama de fuerzas", base + "¿Cuál es la fuerza neta sobre el cuerpo?", f"{gr-ch} N hacia la {d}", [f"{gr-ch} N hacia la {o}", f"{gr+ch} N hacia la {d}", f"{gr-ch+w} N hacia la {d}" if gr - ch + w != gr + ch else f"{gr} N hacia la {d}"],
                  f"Las fuerzas verticales ({w} N hacia arriba y {w} N hacia abajo) se anulan. Las horizontales tienen sentidos contrarios y se restan: {gr} − {ch} = <b>{gr-ch} N hacia la {d}</b>, el sentido de la mayor. Se suman solo las fuerzas que van en el mismo sentido.")
    return nq("Diagrama de fuerzas", base + "Si g = 10 m/s², ¿cuál es la magnitud de su aceleración?", a, [Fr(gr + ch, m), Fr(gr - ch, w), Fr(gr, m), gr - ch], f"El peso es de {w} N, así que la masa es {w} : 10 = {m} kg. La fuerza neta es {gr} − {ch} = {gr-ch} N. Entonces a = {gr-ch} : {m} = <b>{a} m/s²</b>. Dividir por {w} es confundir el peso, en newton, con la masa, en kilogramos.", fmt=con("m/s²"), chk=Fr((gr - ch) * 10, w))

@T("fis", "fuerzas")
def efis_dos_resortes(r):
    k1, k2 = r.sample([2, 4, 5, 10], 2); X = 5; mx = max(k1, k2) * X; paso = {50: 10, 25: 5, 20: 5, 10: 2}[mx]; q = r.choice(["k", "duro", "estira"])
    fig = recta_xy([(0, 0), (X, k1 * X)], X, mx, 1, paso, "estiramiento (cm)", "fuerza (N)", f"Gráfico de fuerza y estiramiento de dos resortes. Con 5 centímetros, la línea continua llega a {k1*X} newton y la punteada, a {k2*X} newton", otras=[[(0, 0), (X, k2 * X)]])
    base = f"El gráfico muestra la fuerza necesaria para estirar dos resortes: P (línea continua) y Q (línea punteada).{fig}"
    if q == "k":
        return nq("Gráfico fuerza-estiramiento", base + "¿Cuál es la constante elástica del resorte P, en N/m?", k1 * 100, [k1, k2 * 100, k1 * X * X, Fr(k1, 100) * 100 * 10], f"La constante es la fuerza dividida por el estiramiento. En la línea continua, {k1*X} N estiran 5 cm, que son 0,05 m: k = {k1*X} : 0,05 = <b>{fnum(k1*100)} N/m</b>. Si no se pasan los centímetros a metros, se obtiene {k1}, que está en N/cm.", fmt=con("N/m"), chk=Fr(k1 * X) / Fr(5, 100))
    if q == "estira":
        F = r.choice([20, 40, 60]); e1, e2 = Fr(F, k1), Fr(F, k2); s = abs(e1 - e2); b, d = ("P", "Q") if e1 > e2 else ("Q", "P")
        return nq("Gráfico fuerza-estiramiento", base + f"Se cuelga un peso de {F} N de cada resorte y ambos mantienen la misma relación del gráfico. ¿Cuántos centímetros más se estira {b} que {d}?", s, [abs(k1 - k2), max(e1, e2), min(e1, e2), e1 + e2], f"P necesita {k1} N por cada cm y Q, {k2} N por cada cm. Con {F} N, P se estira {F} : {k1} = {fnum(e1)} cm y Q, {F} : {k2} = {fnum(e2)} cm. La diferencia es <b>{fnum(s)} cm</b>. El resorte de línea menos inclinada es el que más se estira.", fmt=con("cm"), chk=Fr(F * abs(k1 - k2), k1 * k2))
    g, c = ("P", "Q") if k1 > k2 else ("Q", "P"); gk, ck = max(k1, k2), min(k1, k2)
    return tq("Gráfico fuerza-estiramiento", base + "Se necesita el resorte más duro para la suspensión de un carrito. ¿Cuál conviene y por qué?", f"El {g}, porque hay que aplicar más fuerza para estirarlo 1 cm", [f"El {c}, porque hay que aplicar más fuerza para estirarlo 1 cm", f"El {c}, porque se estira más cuando se aplica la misma fuerza", "Cualquiera, porque los dos se estiraron hasta los 5 cm"],
              f"Para estirarlos 1 cm, {g} necesita {gk} N y {c}, {ck} N. Un resorte más duro tiene mayor constante elástica, es decir, la línea más inclinada: <b>el {g}</b>. {c} se estira más con la misma fuerza, por eso es más blando.")

# ================================================================== UNIVERSO
lista("fis", "universo", [
 ("La tabla muestra la distancia media al Sol, en unidades astronómicas (UA), y la duración del año de algunos planetas:" + table(["Planeta", "Distancia al Sol (UA)", "Duración de su año (años terrestres)"], [["Tierra", "1", "1"], ["Marte", "1,5", "1,9"], ["Júpiter", "5,2", "11,9"], ["Urano", "19,2", "84"]]) + "Ceres es un planeta enano que gira alrededor del Sol a una distancia media de 2,8 UA. Según la tendencia de los datos, ¿cuánto dura su año?",
  "Entre 1,9 y 11,9 años terrestres", "Entre 11,9 y 84 años terrestres", "Menos de 1,9 años terrestres", "Lo mismo que un año de la Tierra",
  "Mientras más lejos del Sol está un planeta, más tarda en dar una vuelta. Ceres está entre Marte (1,5 UA) y Júpiter (5,2 UA), así que su año debe durar <b>entre 1,9 y 11,9 años terrestres</b>. Los más lejanos demoran más porque recorren una órbita más larga y además avanzan más lento."),
 ("Una persona afirma: «En enero es verano en Chile porque ese mes la Tierra está más cerca del Sol». Es verdad que la Tierra pasa por el punto más cercano al Sol a comienzos de enero. ¿Qué dato muestra que esa no es la causa del verano?",
  "En enero es invierno en gran parte del hemisferio norte", "En enero también es verano en Argentina y en Australia", "En enero la Tierra avanza más rápido por su órbita", "La Tierra tarda un año en dar una vuelta alrededor del Sol",
  "Si el verano se debiera a la distancia al Sol, en enero sería verano en todo el planeta. Pero <b>en el hemisferio norte es invierno</b>, aunque está a la misma distancia. La causa es la inclinación del eje de la Tierra: en enero el hemisferio sur recibe la luz más directa y durante más horas. Los otros datos son verdaderos, pero no contradicen la afirmación."),
 ("Noche a noche, Marte avanza respecto de las estrellas, pero durante algunas semanas parece retroceder y después vuelve a avanzar. El modelo geocéntrico lo explicaba agregando círculos pequeños a la órbita de Marte. ¿Cómo lo explica el modelo heliocéntrico?",
  "La Tierra se mueve más rápido y adelanta a Marte", "Marte se detiene y cambia de sentido en su órbita", "Las estrellas adelantan a Marte por unas semanas", "El Sol empuja a Marte cuando este se le acerca",
  "Los planetas más cercanos al Sol se mueven más rápido. <b>Cuando la Tierra adelanta a Marte</b>, lo vemos retroceder contra el fondo de estrellas, igual que un auto más lento parece ir hacia atrás cuando lo pasamos. Marte nunca cambia de sentido: el retroceso es aparente. Así, el modelo heliocéntrico lo explica sin agregar esos círculos."),
], "Modelos y datos del cielo")

@T("fis", "universo")
def efis_hubble(r):
    H = 22; q = r.choice(["rapidez", "distancia", "comparar"])
    fig = recta_xy([(0, 0), (500, 500 * H)], 500, 500 * H, 100, 100 * H, "distancia (millones de años luz)", "rapidez con que se aleja (km/s)", "Gráfico de rapidez y distancia de galaxias: recta desde el origen que pasa por 100 millones de años luz con 2.200 kilómetros por segundo y llega a 500 millones de años luz con 11.000 kilómetros por segundo", w=320)
    base = f"El gráfico muestra, con datos aproximados, la rapidez con que se alejan las galaxias según la distancia a la que están.{fig}"
    if q == "rapidez":
        D = r.choice([600, 700, 800, 900, 1000]); v = D * H
        return nq("Expansión del universo", base + f"Si se mantiene la misma relación, ¿con qué rapidez se aleja una galaxia que está a {fnum(D)} millones de años luz?", v, [11000, 13200, 11000 + D, v + 4400, v - 2200], f"El gráfico es una recta que parte del origen: la rapidez es proporcional a la distancia. Por cada 100 millones de años luz aumenta 2.200 km/s: {D//100} · 2.200 = <b>{fnum(v)} km/s</b>. Las galaxias más lejanas se alejan más rápido, lo que indica que el universo se expande.", fmt=con("km/s"), chk=Fr(11000 * D, 500))
    if q == "distancia":
        D = r.choice([600, 700, 800, 900, 1000]); v = D * H
        return nq("Expansión del universo", base + f"Si se mantiene la misma relación, ¿a qué distancia está una galaxia que se aleja a {fnum(v)} km/s?", D, [500, D + 200, D - 100, D * 2], f"La rapidez es proporcional a la distancia: 2.200 km/s por cada 100 millones de años luz. {fnum(v)} : 2.200 = {D//100}, así que está a {D//100} · 100 = <b>{fnum(D)} millones de años luz</b>. 500 es solo el último valor del gráfico.", fmt=con("millones de años luz"), chk=Fr(v * 500, 11000))
    d1, k = r.choice([(100, 2), (100, 3), (100, 4), (100, 5), (200, 2)]); d2 = d1 * k; vez = {2: "el doble", 3: "el triple", 4: "el cuádruple", 5: "el quíntuple"}[k]
    return tq("Expansión del universo", base + f"La galaxia M está a {d1} millones de años luz y la galaxia N, a {d2} millones de años luz. ¿Qué se puede concluir?", f"La rapidez de N es {vez} de la de M", [f"La rapidez de M es {vez} de la de N", "M y N se alejan con la misma rapidez", f"N se aleja {fnum(d1*H)} km/s más rápido que M" if k > 2 else "N se acerca y M se aleja de nosotros"],
              f"La recta parte del origen: si la distancia se multiplica por {k}, la rapidez también. M se aleja a {fnum(d1*H)} km/s y N, a {fnum(d2*H)} km/s: <b>{vez}</b>. Si todas se alejaran con la misma rapidez, el gráfico sería una línea horizontal.")

# ================================================================== TIERRA Y SISMOS
lista("fis", "tierra", [
 ("Después de un sismo de magnitud 7,0 se comparan tres ciudades (datos ficticios):" + table(["Ciudad", "Distancia al epicentro", "Tipo de suelo", "Intensidad (Mercalli)"], [["P", "60 km", "roca firme", "V"], ["Q", "60 km", "arena y relleno", "VII"], ["R", "250 km", "roca firme", "III"]]) + "¿Qué conclusión permiten los datos?",
  "La intensidad cambió con la distancia y con el tipo de suelo", "La magnitud fue mayor en la ciudad Q que en las otras dos", "La intensidad cambió con la distancia, pero no con el suelo", "La ciudad Q estaba más cerca del epicentro que la ciudad P",
  "P y R tienen el mismo suelo y distinta distancia: la intensidad baja de V a III. P y Q están a la misma distancia y tienen distinto suelo: sube de V a VII. Entonces <b>influyen la distancia y el suelo</b>. La magnitud es una sola para todo el sismo, 7,0; lo que cambia en cada lugar es la intensidad."),
 ("Una red de estaciones ubica sismos en una franja del norte de Chile, desde el mar hacia la cordillera (datos simplificados):" + table_h([["Distancia desde la fosa marina, hacia el este (km)", "100", "200", "300", "400"], ["Profundidad de los sismos (km)", "30", "60", "110", "170"]]) + "¿Qué modelo explica mejor estos datos?",
  "La placa de Nazca se hunde hacia el este bajo el continente", "La placa Sudamericana se hunde hacia el oeste bajo el mar", "Las dos placas se separan y sube magma cerca de la costa", "Las dos placas se deslizan de lado sin que una se hunda",
  "Los sismos son cada vez más profundos hacia el este, como si siguieran un plano inclinado bajo el continente. Eso es lo que se espera si <b>la placa de Nazca se hunde (subducción) hacia el este</b>. Si las placas solo se separaran o se deslizaran de lado, los sismos serían poco profundos en toda la franja."),
], "Interpretar datos de sismos")

@T("fis", "tierra")
def efis_ondas_ps(r):
    vp, vs, dm, dx, dy = r.choice([(6, 4, 480, 120, 20), (5, 3, 300, 75, 20)]); q = r.choice(["dist", "alerta"]); dt = r.choice([10, 15, 20, 30, 40, 50, 60]) if vp == 6 else r.choice([10, 20, 30, 40, 50, 60]); d = Fr(dt) / (Fr(1, vs) - Fr(1, vp)); entero(d); exige(d != dm)
    fig = recta_xy([(0, 0), (dm, Fr(dm, vp))], dm, Fr(dm, vs), dx, dy, "distancia al origen del sismo (km)", "tiempo de llegada (s)", f"Gráfico del tiempo de llegada según la distancia. A {dm} kilómetros, la onda P (línea continua) llega a los {dm//vp} segundos y la onda S (línea punteada), a los {dm//vs} segundos", otras=[[(0, 0), (dm, Fr(dm, vs))]], w=320, h=210)
    base = f"El gráfico muestra cuánto tardan en llegar las ondas P (línea continua) y las ondas S (línea punteada) de un sismo, según la distancia.{fig}" + ("Supón que la relación se mantiene a mayor distancia. " if d > dm else ""); tp, ts = Fr(dm, vp), Fr(dm, vs)
    if q == "dist":
        return nq("Tiempo de llegada de las ondas", base + f"En una estación, las ondas S llegan {dt} s después que las ondas P. ¿A qué distancia del origen del sismo está la estación?", d, [dt * vs, dt * vp, d * 2, dt * (vp + vs)], f"La clave es la separación vertical entre las líneas. A {dm} km, las ondas S llegan {fnum(ts)} − {fnum(tp)} = {fnum(ts-tp)} s después. Esa diferencia es proporcional a la distancia: con {dt} s, está a {dm} · {dt} : {fnum(ts-tp)} = <b>{fnum(d)} km</b>. Leer solo una de las líneas entrega una distancia equivocada.", fmt=con("km"), chk=Fr(dm * dt) / (ts - tp))
    return nq("Tiempo de llegada de las ondas", base + f"Una ciudad está a {fnum(d)} km del origen del sismo. ¿Cuántos segundos pasan entre la llegada de las ondas P y la llegada de las ondas S, que mueven el suelo con más fuerza?", dt, [d / vs, d / vp, d / vs + d / vp, dt * 2], f"Las ondas P llegan a los {fnum(d)} : {vp} = {fnum(d/vp)} s y las ondas S, a los {fnum(d)} : {vs} = {fnum(d/vs)} s. La diferencia es <b>{dt} s</b>. Las ondas P sirven como aviso, y ese tiempo es mayor mientras más lejos está el origen.", fmt=con("s"), chk=(ts - tp) * d / dm)

# ================================================================== CIRCUITOS
def _fig_amperimetros():
    return svg(300, 150, linea(50, 40, 74, 40) + linea(98, 40, 139, 40) + linea(161, 40, 202, 40) + linea(226, 40, 250, 40) + linea(250, 40, 250, 126) + linea(250, 126, 50, 126) + linea(50, 126, 50, 88) + linea(50, 78, 50, 40)
               + bateria(50, 83) + amperimetro(86, 40, "1") + ampolleta(150, 40) + amperimetro(214, 40, "2"), "Circuito de un solo camino: batería, amperímetro 1, ampolleta y amperímetro 2")
def _fig_mixto():
    return svg(320, 176, linea(50, 40, 99, 40) + linea(121, 40, 180, 40) + linea(180, 40, 180, 79) + linea(180, 101, 180, 150) + linea(180, 40, 260, 40) + linea(260, 40, 260, 79) + linea(260, 101, 260, 150) + linea(260, 150, 50, 150) + linea(50, 150, 50, 100) + linea(50, 90, 50, 40)
               + bateria(50, 95) + ampolleta(110, 40, "L1") + ampolleta(180, 90) + txt(162, 94, "L2", 12, "end") + ampolleta(260, 90) + txt(278, 94, "L3", 12, "start"), "Circuito con una batería. La ampolleta L1 está en el camino principal. Después el circuito se divide en dos ramas: una tiene la ampolleta L2 y la otra, la ampolleta L3")

lista("fis", "circuitos", [
 ("En este circuito, el amperímetro 1 está antes de la ampolleta y el amperímetro 2, después." + _fig_amperimetros() + "El amperímetro 1 marca 0,4 A. ¿Cuánto marca el amperímetro 2?",
  "0,4 A, porque la corriente es la misma en todo el circuito", "0 A, porque la ampolleta usa toda la corriente que recibe", "Menos de 0,4 A, porque la ampolleta gasta parte de la corriente", "Más de 0,4 A, porque la corriente se acelera en la ampolleta",
  "En un circuito de un solo camino, por cada punto pasa la misma cantidad de carga por segundo: el amperímetro 2 también marca <b>0,4 A</b>. La corriente no se gasta. Lo que la ampolleta transforma en luz y calor es la energía que transportan las cargas."),
 ("La figura muestra tres ampolletas encendidas: L1, L2 y L3." + _fig_mixto() + "Si se quema L2, ¿qué ocurre con las otras dos?",
  "L1 y L3 siguen encendidas", "L1 y L3 se apagan", "L1 se apaga y L3 sigue encendida", "L1 sigue encendida y L3 se apaga",
  "L2 y L3 están en ramas distintas. Al quemarse L2 se corta solo su rama, y la corriente todavía puede pasar por L1 y L3: <b>las dos siguen encendidas</b>, aunque cambie su brillo. Si se quemara L1 se apagarían todas, porque toda la corriente pasa por ella."),
 ("Un grupo mide el voltaje y la corriente en una ampolleta antigua, de filamento, que se calienta mucho al brillar:" + table(["Corriente (A)", "Voltaje (V)"], [["0,5", "2"], ["1", "5"], ["1,5", "9"], ["2", "14"]]) + "¿Qué conclusión permiten los datos?",
  "Su resistencia aumenta cuando aumenta la corriente", "Su resistencia disminuye cuando aumenta la corriente", "Su resistencia es siempre de 4 Ω, según la ley de Ohm", "Su voltaje y su corriente son directamente proporcionales",
  "R = V : I. En cada fila se obtiene 4 Ω, 5 Ω, 6 Ω y 7 Ω: <b>la resistencia aumenta</b> a medida que el filamento se calienta. No basta con calcular la primera fila (4 Ω) y suponer que se mantiene: si el voltaje y la corriente fueran proporcionales, con 2 A habría 8 V."),
], "Analizar circuitos")

@T("fis", "circuitos")
def efis_agregar_ampolleta(r):
    I = r.choice([1, 2, 3, 4]); R = r.choice([2, 3, 4, 6, 10, 12]); V = I * R; exige(V in (6, 9, 12, 24, 36)); serie = r.choice([True, False]); q = r.choice(["fuente", "brillo"]); modo = "en serie" if serie else "en paralelo"
    if serie:
        fig = svg(300, 150, linea(60, 40, 119, 40) + linea(141, 40, 189, 40) + linea(211, 40, 260, 40) + linea(260, 40, 260, 126) + linea(260, 126, 60, 126) + linea(60, 126, 60, 88) + linea(60, 78, 60, 40) + bateria(60, 83, f"{V} V") + ampolleta(130, 40, "1") + ampolleta(200, 40, "2"),
                  f"Circuito con una batería de {V} voltios y dos ampolletas, una después de la otra, en un solo camino")
    else:
        fig = svg(300, 150, linea(60, 28, 240, 28) + linea(240, 28, 240, 66) + linea(240, 88, 240, 126) + linea(160, 28, 160, 66) + linea(160, 88, 160, 126) + linea(240, 126, 60, 126) + linea(60, 126, 60, 82) + linea(60, 72, 60, 28) + bateria(60, 77, f"{V} V") + ampolleta(160, 77) + txt(142, 81, "1", 12, "end") + ampolleta(240, 77) + txt(258, 81, "2", 12, "start"),
                  f"Circuito con una batería de {V} voltios y dos ampolletas en ramas distintas, cada una conectada directamente a la batería")
    base = f"La ampolleta 1, de {R} Ω, estaba conectada sola a una batería de {V} V. Después se agrega {modo} la ampolleta 2, que es idéntica. Supón que la resistencia de cada una no cambia.{fig}"
    if q == "fuente":
        I2 = Fr(I, 2) if serie else 2 * I; Rt = 2 * R if serie else Fr(R, 2); assert Fr(V) / Rt == I2
        ok, otra = (f"Baja de {I} A a {fnum(I2)} A", f"Sube de {I} A a {2*I} A") if serie else (f"Sube de {I} A a {I2} A", f"Baja de {I} A a {fnum(Fr(I, 2))} A")
        return tq("Agregar una ampolleta", base + "¿Qué ocurre con la corriente que entrega la batería?", ok, [otra, f"Se mantiene en {I} A", f"Baja de {I} A a {fnum(Fr(I, 4))} A" if serie else f"Sube de {I} A a {4*I} A"],
                  f"Antes: {V} : {R} = {I} A. " + (f"En serie las resistencias se suman: {R} + {R} = {2*R} Ω, y la corriente es {V} : {2*R} = {fnum(I2)} A. <b>{ok}</b>." if serie else f"En paralelo cada ampolleta recibe los {V} V y por cada una pasa{'n' if I > 1 else ''} {I} A, así que la batería entrega {I} + {I} = {I2} A. <b>{ok}</b>.") + " Una batería no entrega siempre la misma corriente: depende de lo que se conecta a ella.")
    ok = "Ambas brillan igual, pero menos que la 1 cuando estaba sola" if serie else "Ambas brillan igual que la 1 cuando estaba sola"; mal = "Ambas brillan igual que la 1 cuando estaba sola" if serie else "Ambas brillan igual, pero menos que la 1 cuando estaba sola"
    return tq("Agregar una ampolleta", base + "¿Cómo brillan ahora las ampolletas?", ok, [mal, "La 1 brilla más que la 2, porque recibe primero la corriente", "La 2 brilla más que la 1, porque se suma a la que ya estaba"],
              (f"En serie, la misma corriente pasa por las dos, pero es menor: baja de {I} A a {fnum(Fr(I, 2))} A. Por eso <b>ambas brillan igual, pero menos que antes</b>. La 1 no recibe más corriente por estar primero, porque la corriente no se gasta en el camino." if serie else
               f"En paralelo, cada ampolleta recibe los {V} V completos y por cada una pasa{'n' if I > 1 else ''} {I} A, igual que antes: <b>ambas brillan como la 1 cuando estaba sola</b>. La batería entrega más corriente en total ({2*I} A), por eso se descarga antes."))

# ================================================================== POTENCIA Y ENERGÍA ELÉCTRICA
lista("fis", "potencia", [
 ("Un hervidor hecho para 220 V tiene una potencia de 2.000 W. Una persona lo lleva a un país donde los enchufes entregan 110 V y lo conecta con un adaptador que solo cambia la forma del enchufe. Si la resistencia del hervidor no cambia, ¿con qué potencia funciona?",
  "500 W", "1.000 W", "2.000 W", "4.000 W",
  "Con la mitad del voltaje, por la misma resistencia pasa la mitad de la corriente. Como P = V · I, la potencia baja a la mitad de la mitad: 2.000 : 4 = <b>500 W</b>. Responder 1.000 W es considerar que cambia el voltaje, pero olvidar que también cambia la corriente."),
 ("Para hervir la misma cantidad de agua, que está a la misma temperatura inicial, el hervidor A, de 2.000 W, tarda 3 minutos, y el hervidor B, de 1.000 W, tarda 6 minutos. Una persona quiere comprar el B «porque gasta la mitad de la energía». ¿Es correcta su idea?",
  "No, porque los dos usan la misma energía para hervir el agua", "No, porque B usa el doble de energía al demorar el doble", "Sí, porque B tiene la mitad de la potencia de A y gasta la mitad", "Sí, porque B entrega el calor más lento y así ahorra energía",
  "La energía es potencia por tiempo. A: 2 kW · 0,05 h = 0,1 kWh. B: 1 kW · 0,1 h = 0,1 kWh. <b>Los dos usan la misma energía</b>. Una potencia menor solo significa que usa la energía más lento; para saber cuánto gasta también hay que mirar el tiempo."),
], "Potencia y energía en la casa")

@T("fis", "potencia")
def efis_mas_energia(r):
    ap = {"refrigerador": (50, [24]), "hervidor": (2000, [Fr(1, 4), Fr(1, 2)]), "microondas": (1200, [Fr(1, 4), Fr(1, 2)]), "televisor": (100, [4, 5, 6]), "computador": (200, [4, 6, 8, 10]), "calefactor": (1500, [1, 2, 3]), "lavadora": (500, [1, 2]), "secador": (1800, [Fr(1, 4), Fr(1, 2)]), "ventilador": (60, [8, 10])}
    L = r.sample(list(ap), 4); hs = {x: r.choice(ap[x][1]) for x in L}; E = {x: entero(ap[x][0] * hs[x]) for x in L}; exige(len(set(E.values())) == 4); g = max(L, key=lambda x: E[x])
    pmax = max(L, key=lambda x: ap[x][0]); exige(pmax != g); hmax = max(L, key=lambda x: hs[x]); art = lambda x: ("la " if x == "lavadora" else "el ") + x; may = lambda x: x[0].upper() + x[1:]
    otro = f"; {art(hmax)} funciona más horas, pero con poca potencia" if hmax != g else ""
    return tq("Energía de los artefactos", f"En una casa se anota cuánto se usan cuatro artefactos en un día:{table(['Artefacto', 'Potencia media (W)', 'Horas de uso al día'], [[may(x), fnum(ap[x][0]), fnum(hs[x])] for x in L])}¿Cuál consume más energía en el día?", may(g), [may(pmax)] + [may(x) for x in L if x not in (g, pmax)],
              "La energía es potencia por tiempo. " + may("; ".join(f"{x}: {fnum(ap[x][0])} · {fnum(hs[x])} = {fnum(E[x])} Wh" for x in L)) + f". La mayor cantidad la usa <b>{art(g)}</b>. {may(art(pmax))} tiene la mayor potencia, pero se usa menos tiempo{otro}.")

@T("fis", "potencia")
def efis_potencia_dia(r):
    q = r.choice(["total", "tramo"]); p = [r.choice([Fr(1, 2), 1]), r.choice([1, 2, 3]), r.choice([Fr(1, 2), 1, Fr(3, 2)] if q == "total" else [2, Fr(5, 2)]), r.choice([2, 3, 4])]; p = [p[2], p[1], p[0], p[3]] if q == "tramo" and r.random() < .5 else p; exige(all(p[i] != p[i+1] for i in range(3))); h = [0, 8, 12, 20, 24]; dur = [8, 4, 8, 4]; E = [Fr(p[i]) * dur[i] for i in range(4)]; f = lambda i: f"Entre las {h[i]} y las {h[i+1]} h"
    pts = [(h[i + j], p[i]) for i in range(4) for j in (0, 1)]; mx = int(max(p)) + 1
    fig = recta_xy(pts, 24, mx, 4, .5, "hora del día", "potencia (kW)", "Gráfico de la potencia que usa una casa: " + "; ".join(f"{fnum(p[i])} kW entre las {h[i]} y las {h[i+1]} horas" for i in range(4)), w=320)
    base = f"El gráfico muestra la potencia eléctrica que usa una casa durante un día.{fig}"
    if q == "total":
        tot = sum(E); return nq("Consumo de una casa", base + "¿Cuánta energía consume en el día completo?", tot, [sum(p) * 24 / 4, max(p) * 24, sum(p), tot + E[0]], "La energía es potencia por tiempo, es decir, el área bajo la línea. " + " + ".join(f"{fnum(p[i])} · {dur[i]}" for i in range(4)) + f" = <b>{fnum(tot)} kWh</b>. No se pueden promediar las cuatro potencias, porque los tramos no duran lo mismo.", fmt=con("kWh"), chk=sum(Fr(p[next(i for i in range(4) if h[i] <= x < h[i+1])]) for x in range(24)))
    top = max(E); exige(E.count(top) == 1); i = E.index(top); j = p.index(max(p)); exige(i != j)
    return tq("Consumo de una casa", base + "¿En qué tramo se consume más energía?", f(i), [f(k) for k in range(4) if k != i], "La energía es potencia por tiempo. " + "; ".join(f"{h[k]} a {h[k+1]} h: {fnum(p[k])} · {dur[k]} = {fnum(E[k])} kWh" for k in range(4)) + f". El mayor consumo es <b>{f(i)[0].lower() + f(i)[1:]}</b>. Entre las {h[j]} y las {h[j+1]} h la potencia es más alta, pero dura menos tiempo.")

# ================================================================== HABILIDADES CIENTÍFICAS
lista("fis", "habilidades", [
 ("Para saber si el tamaño de un paracaídas influye en la caída, un grupo suelta dos desde 3 m de altura, con la misma carga: uno de papel, de 30 cm de diámetro, y otro de plástico, de 60 cm. El segundo tarda más, y el grupo concluye que a mayor tamaño, más lenta es la caída. ¿Cuál es la principal debilidad de este experimento?",
  "Cambiaron el tamaño y también el material del paracaídas", "Usaron la misma carga en los dos paracaídas que compararon", "Soltaron los dos paracaídas desde una misma altura de 3 m", "Midieron el tiempo de caída en lugar de medir la rapidez",
  "Como <b>cambiaron dos variables a la vez, el tamaño y el material</b>, no se puede saber cuál causó la diferencia. Para probar el tamaño, los dos paracaídas deben ser del mismo material. Usar la misma carga y la misma altura no es un defecto: es justo lo que se debe mantener igual."),
 ("Se deja caer una misma pelota sobre el piso de una sala y se mide hasta dónde rebota:" + table(["Altura de caída (cm)", "Altura del rebote (cm)"], [["50", "35"], ["100", "70"], ["150", "105"], ["200", "140"]]) + "¿Qué conclusión se puede sacar solo con estos datos?",
  "En el rango medido, la pelota rebota al 70% de su altura inicial", "Todas las pelotas rebotan al 70% de la altura desde la que caen", "Desde cualquier altura, por grande que sea, la pelota rebota al 70%", "En cada caída, el rebote es 15 cm más bajo que la altura inicial",
  "35 : 50, 70 : 100, 105 : 150 y 140 : 200 dan 0,7. Entonces, <b>para esta pelota y entre 50 y 200 cm, el rebote es el 70% de la altura</b>. No se midieron otras pelotas ni alturas mayores: desde 20 m, por ejemplo, el roce con el aire influye más. Esas conclusiones van más allá de los datos."),
 ("Para medir el período de un péndulo, Martina cronometra a mano 10 oscilaciones seguidas y divide el tiempo por 10, en vez de medir una sola oscilación. ¿Qué ventaja tiene su método?",
  "El error al apretar el cronómetro se reparte entre las 10", "El péndulo oscila más lento y resulta más fácil medirlo", "El período se hace 10 veces mayor y se mide con más detalle", "El roce con el aire deja de influir después de 10 oscilaciones",
  "Al apretar el cronómetro a mano se cometen errores de algunas décimas de segundo. Si se miden 10 oscilaciones, ese error se comete una vez y <b>se reparte entre las 10</b>, así que el período queda más preciso. El período del péndulo no cambia: solo cambia la forma de medirlo."),
 ("Una estudiante cree que la fuerza de roce depende del área de apoyo. Tiene ladrillos iguales, un dinamómetro para arrastrarlos y varias superficies. ¿Qué procedimiento pone a prueba su idea?",
  "Arrastrar un ladrillo sobre la misma mesa, apoyado en caras de distinta área", "Arrastrar uno, dos y tres ladrillos apilados, siempre sobre la misma mesa", "Arrastrar un ladrillo apoyado en la misma cara, sobre madera, vidrio y alfombra", "Arrastrar un ladrillo sobre su cara mayor en madera y sobre su cara menor en vidrio",
  "Hay que cambiar solo el área de apoyo y mantener igual lo demás: <b>el mismo ladrillo, la misma mesa y caras de distinta área</b>. Al apilar ladrillos cambia el peso; al usar otras superficies cambia el material. En la última opción cambian dos variables a la vez y no se sabría cuál produjo el efecto."),
 ("Un grupo plantea esta hipótesis: «Mientras más intensa es la luz, más rápido viaja». Para probarla, envía pulsos de luz láser de distinta potencia a un sensor ubicado a 300 m y mide cuánto tardan en llegar (datos ficticios):" + table(["Potencia del láser", "Tiempo de llegada"], [["1 mW", "1,0 millonésima de segundo"], ["5 mW", "1,0 millonésima de segundo"], ["20 mW", "1,0 millonésima de segundo"]]) + "¿Qué indican estos datos sobre la hipótesis?",
  "No la apoyan, porque el tiempo no cambió con la intensidad", "La apoyan, porque el pulso de 20 mW llegó con más energía", "La apoyan, porque los tres pulsos de luz llegaron al sensor", "No la apoyan, porque el pulso más intenso fue el más lento",
  "Si la hipótesis fuera correcta, el pulso de 20 mW habría llegado antes. Pero los tres tardaron lo mismo en recorrer 300 m, es decir, viajaron a 300.000 km/s: <b>los datos contradicen la hipótesis</b>. Para estar más seguros, habría que repetir las mediciones. La intensidad se relaciona con la amplitud y la energía de la onda, no con su rapidez."),
], "Evaluar una investigación")
