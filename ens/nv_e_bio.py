"""Biología: interpretar experimentos, predecir, concluir con los datos, explicar mecanismos y evaluar diseños.

Los datos inventados se avisan en el enunciado («datos ficticios»). La correcta va siempre primero."""
from nv_base import *

FIC = "(datos ficticios)"

# ================================================================== CÉLULA
lista("bio", "celula", [
 ("Unas células de páncreas reciben por unos minutos aminoácidos con una marca radiactiva, que pasan a formar parte de las enzimas que la célula exporta. Luego se mide dónde está la marca " + FIC + ":"
  + table(["Estructura", "3 min", "20 min", "90 min"], [["Retículo endoplasmático rugoso", "86%", "18%", "6%"], ["Aparato de Golgi", "10%", "66%", "9%"], ["Vesículas de secreción", "4%", "16%", "85%"]])
  + "Si en el minuto 20 se agrega una sustancia que impide que salgan vesículas del aparato de Golgi, ¿dónde estaría la mayor parte de la marca en el minuto 90?",
  "En el aparato de Golgi", "En el retículo endoplasmático rugoso", "En las vesículas de secreción", "Fuera de la célula",
  "La tabla muestra el recorrido de la proteína: retículo rugoso, Golgi y vesículas. En el minuto 20 la mayor parte ya está en el Golgi y, si no puede salir de ahí, <b>se queda en el aparato de Golgi</b>. Responder «en las vesículas» es leer el resultado de las células sin la sustancia."),
 ("Se prueba una enzima que digiere almidón. Cada tubo pasa 10 minutos a la temperatura indicada y luego se mide su actividad " + FIC + ":"
  + table(["Tubo", "Tratamiento", "Actividad"], [["1", "37 °C", "100%"], ["2", "5 °C", "6%"], ["3", "5 °C y después 37 °C", "97%"], ["4", "90 °C y después 37 °C", "0%"]])
  + "¿Qué conclusión permiten estos datos?",
  "El calor intenso dañó la enzima de forma permanente; el frío, no", "El frío y el calor intenso dañaron la enzima de forma permanente", "El frío y el calor intenso detuvieron la enzima solo por un rato", "El calor intenso gastó la enzima, porque aceleró la reacción",
  "Al volver a 37 °C, la enzima enfriada recuperó su actividad (97%), pero la calentada a 90 °C no (0%). <b>El calor intenso cambió su forma de manera permanente</b> (se desnaturalizó); el frío solo la hizo más lenta. Las enzimas no se gastan en la reacción: pueden usarse muchas veces."),
], "Interpretar un experimento")
lista("bio", "celula", [
 ("Un paciente toma por varias semanas un antibiótico que bloquea los ribosomas de las bacterias. En sus células musculares, las proteínas del citoplasma se fabrican con normalidad, pero dentro de las mitocondrias se fabrican menos proteínas y baja el consumo de oxígeno. ¿Qué explica mejor este efecto?",
  "Los ribosomas de las mitocondrias se parecen a los de las bacterias", "Los ribosomas del citoplasma humano son iguales a los de las bacterias", "Las mitocondrias no tienen ribosomas propios y usan los del citoplasma", "El antibiótico consume el oxígeno que las mitocondrias necesitan",
  "Las mitocondrias tienen ADN y ribosomas propios, <b>parecidos a los de las bacterias</b>, por eso el antibiótico puede afectarlas. Con menos proteínas mitocondriales, la respiración celular baja y se usa menos oxígeno. Si los ribosomas del citoplasma fueran iguales a los bacterianos, también habrían fallado las proteínas del citoplasma."),
 ("En una muestra se observan tres tipos de células con un microscopio que permite ver todas sus estructuras. En ninguna aparecen cloroplastos:"
  + table(["Célula", "Estructuras que se observan"], [["1", "Pared celular y ribosomas"], ["2", "Pared celular, núcleo y ribosomas"], ["3", "Núcleo y ribosomas"]])
  + "¿Qué conclusión es correcta a partir de la tabla?",
  "La célula 1 es procarionte; la 2 y la 3 son eucariontes", "La célula 2 es vegetal, porque solo las plantas tienen pared", "La célula 2 no puede ser vegetal, porque no tiene cloroplastos", "La célula 1 no puede fabricar proteínas, porque no tiene núcleo",
  "Lo que separa a procariontes de eucariontes es el núcleo: <b>solo la célula 1 carece de él</b>. La célula 2 podría ser de un hongo (también tiene pared) o de la raíz de una planta (que no tiene cloroplastos), así que los datos no alcanzan para decidir. La célula 1 tiene ribosomas, por lo que sí fabrica proteínas."),
], "Sacar conclusiones")

@T("bio", "celula", 3, 12)
def be_cubos(r):
    a, b, c = r.choice([(1, 2, 3), (1, 2, 4), (1, 3, 4), (1, 3, 6), (2, 3, 6), (2, 4, 6), (1, 2, 5), (1, 4, 5)]); d = r.choice([2, 3, 4]); L = (a, b, c)
    te = lambda x: round(100 * (1 - ((10 * x - 2 * d) / (10 * x)) ** 3))
    tb = table(["Lado (cm)", "Superficie (cm²)", "Volumen (cm³)", "Volumen teñido"], [[x, 6 * x * x, x ** 3, f"{te(x)}%"] for x in L])
    base = f"Para representar células de distinto tamaño, se dejan cubos de gelatina por el mismo tiempo en un líquido con colorante. En todos, el colorante avanza {d} mm desde cada cara:{tb}"
    if r.random() < .5:
        return tq("Tamaño de las células", base + f"¿Qué explica que el cubo de {c} cm tenga el menor porcentaje de volumen teñido?", "Al crecer el cubo, su volumen aumenta más que su superficie",
                  ["Al crecer el cubo, el colorante avanza cada vez más lento", "Al crecer el cubo, su superficie se hace cada vez menor", "Al crecer el cubo, superficie y volumen aumentan en la misma proporción"],
                  f"El avance fue de {d} mm en todos, así que no cambió la rapidez. De {a} a {c} cm, la superficie pasó de {6*a*a} a {6*c*c} cm² y el volumen, de {a**3} a {c**3} cm³: <b>el volumen creció mucho más que la superficie</b>. Por eso una célula muy grande tendría problemas para intercambiar sustancias con todo su interior.")
    v = Fr(c, a)
    return nq("Tamaño de las células", base + f"¿Por cuánto se multiplica la relación superficie/volumen al pasar del cubo de {c} cm al de {a} cm?", v, [Fr(c * c, a * a), Fr(c ** 3, a ** 3), c - a, c + a],
              f"En el cubo de {a} cm: {6*a*a} : {a**3} = {fnum(Fr(6, a))} cm² por cada cm³. En el de {c} cm: {6*c*c} : {fnum(c**3)} = {fnum(Fr(6, c))}. La relación se multiplica <b>por {fnum(v)}</b>: el cubo chico tiene más superficie por cada cm³, y por eso el colorante llegó a una parte mayor de su interior. Las células pequeñas aprovechan esa misma ventaja.",
              fmt=lambda x: f"Por {fnum(x)}", chk=Fr(6 * a * a, a ** 3) / Fr(6 * c * c, c ** 3))

# ================================================================== MEMBRANA
lista("bio", "membrana", [
 ("En la fibrosis quística falla un canal de la membrana por el que las células de los bronquios sacan cloruro hacia la mucosidad que las cubre. La mucosidad queda espesa y difícil de eliminar. ¿Qué explica mejor este efecto?",
  "Al salir menos cloruro, también sale menos agua por osmosis", "Al salir menos cloruro, el agua sale con más fuerza por osmosis", "Al fallar el canal, la célula gasta más ATP en retener el agua", "Al fallar el canal, el cloruro cruza la bicapa de lípidos sin control",
  "El agua se mueve por osmosis hacia donde hay más soluto. Si llega menos cloruro a la mucosidad, <b>también sale menos agua hacia ella</b> y queda espesa. El cloruro tiene carga eléctrica, así que casi no puede cruzar la bicapa de lípidos sin un canal."),
 ("Se mide cuánto potasio absorben raíces de cebada desde una disolución donde el potasio está menos concentrado que dentro de la raíz " + FIC + ":"
  + table(["Condición", "Potasio absorbido"], [["Con oxígeno", "100%"], ["Sin oxígeno", "18%"], ["Con oxígeno y un inhibidor de la respiración celular", "15%"]])
  + "Un campo pasa dos semanas inundado, con casi nada de oxígeno en el suelo, y a las plantas les falta potasio. ¿Qué explicación apoyan los datos?",
  "Las raíces producen menos ATP y baja el transporte activo", "Las raíces dejan de hacer fotosíntesis y no pueden absorber", "El potasio deja de entrar porque ya no hay osmosis en la raíz", "El oxígeno ya no arrastra el potasio hacia dentro de la raíz",
  "Sin oxígeno o con la respiración bloqueada pasa lo mismo: la absorción cae más de un 80%. El potasio entra en contra de su gradiente y eso necesita el ATP de la respiración, así que <b>con menos ATP baja el transporte activo</b>. Las raíces no hacen fotosíntesis, ni siquiera en un suelo sano."),
], "Mecanismos de transporte")
lista("bio", "membrana", [
 ("Para elegir un suero, se dejan glóbulos rojos en agua con distinta cantidad de sal " + FIC + ":"
  + table(["Sal en el agua", "Glóbulos rotos", "Aspecto de los enteros"], [["0,2%", "100%", "Sin datos"], ["0,9%", "0%", "Normal"], ["3%", "0%", "Encogidos"]])
  + "Una estudiante concluye que el agua con 3% de sal es tan adecuada como la de 0,9%, porque en ambas no se rompen glóbulos. ¿Por qué su conclusión es incorrecta?",
  "Con 3% de sal, los glóbulos perdieron agua por osmosis", "Con 3% de sal, los glóbulos ganaron agua, pero su pared los protegió", "Con 3% de sal, los glóbulos usaron ATP para expulsar el agua", "Con 3% de sal, los glóbulos se llenaron de sal y se achicaron",
  "Que no se rompan no significa que estén bien: se ven encogidos. El medio con 3% de sal está más concentrado que la célula, y <b>el agua salió por osmosis</b>, sin gasto de ATP. Los glóbulos rojos no tienen pared celular; por eso en 0,2% se hinchan hasta romperse."),
], "Evaluar una conclusión")

@T("bio", "membrana", 3, 12)
def be_saturacion(r):
    k = r.choice([Fr(8, 5), 2]); q = r.choice([40, 50, 60]); xs = [0, 10, 20, 30, 40, 50]
    P_ = [(x, k * x) for x in xs]; Q_ = list(zip(xs, [0, Fr(6, 10) * q, Fr(9, 10) * q, q, q, q])); m = int(k * 50)
    fig = recta_xy(P_, 50, 100, 10, 20, "Concentración externa (mmol/L)", "Rapidez de entrada (unidades)", f"Gráfico de rapidez de entrada según la concentración externa. P sube en línea recta hasta {m} en 50 mmol/L. Q sube rápido y se mantiene en {q} desde 30 mmol/L", w=320, h=220, otras=[Q_], marcas=[(50, m, "P"), (50, q, "Q")])
    base = f"Se mide la rapidez con que dos sustancias, P (línea continua) y Q (línea punteada), entran a una célula que al inicio no las contiene. Ninguna de las dos entradas gasta ATP {FIC}:{fig}"
    v = r.choice([0, 1, 2])
    if v == 0:
        return tq("Transporte y gráficos", base + "¿Qué explica que la entrada de Q deje de aumentar desde los 30 mmol/L?", "Todas las proteínas que transportan Q están ocupadas", ["Se agotó el ATP que la célula necesita para transportar Q", "La concentración de Q es igual a ambos lados", "La bicapa de lípidos se cerró por el exceso de Q"],
                  f"Q entra por proteínas transportadoras, que son una cantidad limitada. Desde 30 mmol/L <b>están todas ocupadas</b> y la rapidez se queda en {q}, aunque haya más Q afuera. El enunciado dice que no se gasta ATP, y afuera Q sigue estando más concentrada.")
    if v == 1:
        return tq("Transporte y gráficos", base + "¿Cómo entran más probablemente estas sustancias?", "P por la bicapa de lípidos y Q por proteínas transportadoras", ["P por proteínas transportadoras y Q por la bicapa de lípidos", "P y Q por la bicapa de lípidos, sin ayuda de proteínas", "P y Q por proteínas transportadoras, por transporte activo"],
                  "La entrada de P crece siempre en proporción a su concentración: así ocurre en la <b>difusión simple, por la bicapa</b>. La de Q llega a un máximo porque depende de una cantidad limitada de <b>proteínas</b>: es difusión facilitada. No puede ser transporte activo, porque no se gasta ATP.")
    p60 = k * 60
    return tq("Transporte y gráficos", base + "Si se mantienen las tendencias, ¿qué rapidez se espera con 60 mmol/L?", f"P: {fnum(p60)} y Q: {q} unidades", [f"P: {m} y Q: {q} unidades", f"P: {fnum(p60)} y Q: {fnum(Fr(6, 5) * q)} unidades", f"P: {m} y Q: {fnum(Fr(6, 5) * q)} unidades"],
              f"P aumenta {fnum(k * 10)} unidades cada 10 mmol/L: {m} + {fnum(k * 10)} = {fnum(p60)}. Q ya llegó a su máximo, porque sus proteínas transportadoras están ocupadas, y sigue en {q}. Se espera <b>P: {fnum(p60)} y Q: {q}</b>. El error común es pensar que toda entrada crece siempre con la concentración.")

# ================================================================== SISTEMA NERVIOSO
lista("bio", "nervioso", [
 ("Una temporera se intoxica con un insecticida que bloquea la enzima que degrada la acetilcolina en la sinapsis entre las neuronas y los músculos. La acetilcolina es la que ordena al músculo contraerse. ¿Qué se espera que ocurra primero en sus músculos?",
  "Reciben la señal por más tiempo y se contraen de más", "Dejan de recibir la señal y se relajan por completo", "Reciben la señal más rápido, porque aumenta la mielina", "Dejan de necesitar a las neuronas para contraerse",
  "Si nadie degrada la acetilcolina, esta se queda en la sinapsis y sigue uniéndose a sus receptores: <b>el músculo recibe la señal por más tiempo</b> y aparecen temblores y contracciones que no se controlan. El error es pensar que bloquear la enzima bloquea la señal; en realidad bloquea su término."),
 ("Durante el día, en el cerebro se acumula adenosina, que al unirse a sus receptores produce sueño. La cafeína tiene una forma parecida y ocupa esos receptores sin activarlos. Cuando su efecto termina, muchas personas vuelven a sentir el cansancio que no notaban. ¿Qué lo explica?",
  "La adenosina siguió acumulándose y encontró sus receptores libres", "La cafeína se transformó en adenosina al salir de los receptores", "La cafeína destruyó los receptores y las neuronas dejaron de actuar", "La energía que la cafeína había dado a las neuronas se terminó",
  "La cafeína no elimina la adenosina: solo le quita el lugar por unas horas. Al irse la cafeína, <b>la adenosina acumulada se une a los receptores que quedaron libres</b> y aparece el sueño. La idea tentadora es que la cafeína «da energía», pero en realidad tapa la señal de cansancio."),
], "Mecanismos en la sinapsis")
lista("bio", "nervioso", [
 ("Se aplican estímulos de distinta intensidad a una neurona y se registran sus impulsos " + FIC + ":"
  + table(["Intensidad del estímulo", "Impulsos por segundo", "Tamaño de cada impulso (mV)"], [["1", "0", "Sin impulso"], ["2", "0", "Sin impulso"], ["3", "5", "100"], ["6", "20", "100"], ["9", "40", "100"]])
  + "¿Qué conclusión permiten estos datos?",
  "Un estímulo más intenso aumenta la frecuencia de los impulsos, no su tamaño", "Un estímulo más intenso aumenta el tamaño de los impulsos, no su frecuencia", "Un estímulo más intenso hace que el impulso avance más rápido por el axón", "Un estímulo muy débil también genera un impulso, pero de menor tamaño",
  "Bajo cierto umbral no hay impulso; sobre él, todos miden 100 mV. Lo que cambia es <b>cuántos impulsos hay por segundo</b> (5, 20, 40): así se distingue un roce de un golpe. La rapidez con que avanza el impulso no se midió, así que nada se puede decir de ella."),
 ("Meses después de una lesión en la médula espinal a la altura del pecho, una persona no siente las piernas ni puede moverlas a voluntad. Sin embargo, al golpear el tendón bajo la rodilla, su pierna se estira. ¿Qué explica este resultado?",
  "El circuito del reflejo está bajo la lesión y funciona sin el encéfalo", "El encéfalo ordena el reflejo por nervios que no pasan por la médula", "El músculo se contrae solo, sin recibir señales de ninguna neurona", "La lesión cortó los nervios de la pierna, pero no los del tendón",
  "El reflejo de la rodilla usa una neurona sensitiva, la parte baja de la médula y una neurona motora: <b>ese circuito quedó intacto bajo la lesión</b>. Lo que se cortó es la comunicación con el encéfalo, necesaria para sentir y para mover a voluntad. Si los nervios de la pierna estuvieran cortados, tampoco habría reflejo."),
], "Interpretar evidencias")

# ================================================================== REPRODUCCIÓN
lista("bio", "reproduccion", [
 ("Un joven se inyecta testosterona sin control médico para aumentar su musculatura. Meses después, sus exámenes muestran:"
  + table(["Examen", "Resultado"], [["Testosterona en la sangre", "Muy alta"], ["LH y FSH en la sangre", "Casi cero"], ["Espermatozoides en el semen", "Muy pocos"]])
  + "¿Qué explica mejor la baja de espermatozoides?",
  "La testosterona alta frenó a la hipófisis, que dejó de estimular los testículos", "La testosterona alta estimuló a la hipófisis, que agotó los testículos", "La testosterona inyectada destruyó los espermatozoides que ya estaban en el semen", "La hipófisis usó la LH y la FSH para fabricar más testosterona",
  "Cuando hay mucha testosterona en la sangre, la hipófisis libera menos LH y FSH: es una <b>retroalimentación negativa</b>. Sin esas hormonas, los testículos reciben menos estímulo y forman menos espermatozoides. Si la hipófisis estuviera estimulada, la LH y la FSH estarían altas, no casi en cero."),
 ("Se comparan tres grupos de ratas adultas " + FIC + ":"
  + table(["Grupo", "Masa del útero (mg)", "FSH en la sangre (unidades)"], [["Con ovarios", "390", "10"], ["Sin ovarios", "110", "62"], ["Sin ovarios, con estrógeno inyectado", "360", "15"]])
  + "¿Qué conclusión apoyan estos datos?",
  "El estrógeno mantiene el tamaño del útero y frena la liberación de FSH", "El estrógeno mantiene el tamaño del útero y estimula la liberación de FSH", "La FSH mantiene el tamaño del útero, aunque falte el estrógeno", "El útero necesita ovarios para crecer, aunque se inyecte estrógeno",
  "Sin ovarios, el útero se achica y la FSH sube; al inyectar estrógeno, ambos vuelven casi a lo normal. Entonces <b>el estrógeno mantiene el útero y frena la FSH</b>. Si la FSH mantuviera el útero, el grupo sin ovarios, que tiene más FSH, tendría el útero más grande."),
 ("La sangre de la madre y la del feto no se mezclan en la placenta. En ovejas preñadas se mide el alcohol en ambas sangres después de darles una dosis (datos ficticios, en g/L):"
  + table(["Tiempo", "Madre", "Feto"], [["30 min", "0,7", "0,4"], ["60 min", "0,8", "0,7"], ["120 min", "0,6", "0,6"]])
  + "¿Qué se puede concluir de estos datos?",
  "El alcohol cruza la placenta y llega al feto en un nivel parecido", "La placenta retiene el alcohol y mantiene protegido al feto", "El feto elimina el alcohol más rápido que la madre", "Una cantidad pequeña de alcohol en la madre no le hace daño al feto",
  "A los 60 y 120 minutos la concentración en el feto es casi igual a la de la madre: <b>el alcohol atraviesa la placenta</b>, aunque las sangres no se mezclen, porque es una molécula pequeña. El estudio no midió daños, así que no permite decir que una dosis pequeña sea segura. La recomendación médica es no beber nada durante el embarazo."),
], "Hormonas y embarazo con datos")

@T("bio", "reproduccion", 3, 8)
def be_ciclo(r):
    c = r.choice([26, 27, 30, 31, 32, 33, 35, 36]); o = sorted(r.sample([24, 25, 28, 29, 34], 3))
    tb = table(["Duración del ciclo (días)", "Día de la ovulación"], [[x, x - 14] for x in o])
    return nq("Ovulación y ciclo menstrual", f"Con un test de LH se estima el día de la ovulación en tres personas con ciclos regulares. El día 1 es el primer día de la menstruación {FIC}:{tb}Según este patrón, ¿qué día ovularía una persona con ciclos regulares de {c} días?",
              c - 14, [14, c // 2, c - 7, c - 10], f"En los tres casos pasan 14 días entre la ovulación y la menstruación siguiente. Entonces: {c} − 14 = <b>día {c - 14}</b>. El error común es creer que todas las personas ovulan el día 14: eso solo ocurre en ciclos de 28 días. En la vida real la fecha varía de un ciclo a otro, por eso contar días es poco seguro para evitar un embarazo.",
              fmt=lambda x: f"El día {fnum(x)}")

# ================================================================== SEXUALIDAD
lista("bio", "sexualidad", [
 ("La tabla muestra cuántos embarazos ocurren, aproximadamente, por cada 100 personas que usan un método durante un año:"
  + table(["Método", "Uso perfecto", "Uso habitual"], [["Implante hormonal", "Menos de 1", "Menos de 1"], ["Píldora combinada", "Menos de 1", "7"], ["Condón externo", "2", "13"]])
  + "¿Qué conclusión permiten estos datos?",
  "La eficacia de la píldora y del condón depende mucho de cómo se usen", "El implante protege mejor que el condón de las infecciones de transmisión sexual", "El condón falla en la mayoría de los casos, aunque se use bien", "La píldora deja de hacer efecto cuando se usa durante un año",
  "En la píldora y el condón hay mucha diferencia entre el uso perfecto y el habitual: olvidos o errores al ponerlo <b>bajan su eficacia</b>. El implante no depende de la persona cada día. La tabla habla solo de embarazos: de estos métodos, el condón es el único que además protege de las infecciones de transmisión sexual."),
 ("Una persona con VIH comienza su tratamiento el día del diagnóstico. Estos son sus controles " + FIC + ":"
  + table(["Control", "Virus en la sangre (copias/mL)", "Linfocitos T CD4 (por mm³)"], [["Diagnóstico", "90.000", "310"], ["A los 6 meses", "Menos de 50", "430"], ["A los 2 años", "Menos de 50", "620"]])
  + "¿Qué conclusión permiten estos datos?",
  "El tratamiento frenó al virus y sus defensas se recuperaron", "El tratamiento eliminó el virus y la persona quedó curada", "Sus defensas subieron y ya puede dejar el tratamiento", "El virus se volvió resistente y dejó de atacar linfocitos",
  "El virus en la sangre bajó a niveles que casi no se detectan y los linfocitos T subieron de 310 a 620: <b>el tratamiento frena al virus y permite recuperar defensas</b>. «Menos de 50» no es cero: el virus queda guardado en algunas células y volvería a multiplicarse al dejar los medicamentos. Con el virus indetectable de forma sostenida, la persona no lo transmite por vía sexual."),
], "Interpretar datos de salud")
lista("bio", "sexualidad", [
 ("Una persona tuvo una relación sexual sin protección y a los 5 días se hace un test que detecta anticuerpos contra el VIH. El resultado es negativo y no tiene síntomas. ¿Cuál es la interpretación correcta?",
  "Todavía podría no tener anticuerpos detectables: debe repetir el test", "No tiene el virus: el test lo detecta desde el día del contagio", "No tiene el virus: si lo tuviera, ya habría presentado síntomas", "Tiene el virus, pero en una cantidad que no se puede transmitir",
  "El cuerpo tarda semanas en fabricar anticuerpos suficientes: es el <b>período ventana</b>, que puede durar hasta 3 meses. A los 5 días un resultado negativo no descarta la infección, y por eso el test se repite en la fecha que indique el centro de salud. La falta de síntomas tampoco sirve: el VIH puede pasar años sin dar señales. Tras una exposición hay que consultar de inmediato: existe un tratamiento preventivo de urgencia, pero debe comenzar antes de 72 horas."),
 ("Se busca el virus del papiloma humano (VPH) en tres grupos de personas de 25 años " + FIC + ":"
  + table(["Grupo", "Personas con VPH de alto riesgo"], [["Vacunadas antes de iniciar su vida sexual", "2%"], ["Vacunadas después de iniciarla", "9%"], ["Sin vacuna", "17%"]])
  + "¿Qué medida de salud pública apoyan estos datos?",
  "Vacunar en la niñez, antes de un posible contacto con el virus", "Vacunar solo a quienes ya tienen el virus, para eliminarlo", "Reemplazar la vacuna por antibióticos, que eliminan el virus", "Suspender el Papanicolaou en todas las personas que se vacunaron",
  "El grupo vacunado antes de iniciar su vida sexual tiene menos infecciones (2%). La vacuna previene, pero no cura una infección que ya existe, por eso conviene <b>aplicarla antes de la exposición</b>. Los antibióticos no actúan sobre virus. Como quedan infecciones en los vacunados, los controles siguen siendo necesarios."),
], "Prevención de ITS")

# ================================================================== MITOSIS
lista("bio", "mitosis", [
 ("Un medicamento contra el cáncer impide que las células completen la mitosis. Antes de usarlo, se mide qué porcentaje de células se está dividiendo en distintos tejidos de un paciente " + FIC + ":"
  + table(["Tejido", "Células en división"], [["Tumor", "14%"], ["Raíz del pelo", "11%"], ["Médula ósea", "9%"], ["Músculo de la pierna", "0,1%"]])
  + "Durante el tratamiento, el tumor se achica, pero al paciente se le cae el pelo. ¿Qué explica la caída del pelo?",
  "Las células sanas de la raíz del pelo también se dividen mucho", "Las células de la raíz del pelo se dividen por meiosis", "El medicamento convirtió en tumorales las células del pelo", "El tumor ya se había extendido hasta la raíz del pelo",
  "El medicamento actúa sobre cualquier célula que esté en mitosis, no reconoce si es tumoral. La raíz del pelo tiene 11% de células en división, casi como el tumor: <b>por dividirse mucho, también se ve afectada</b>. Por lo mismo se espera que bajen las células de la sangre (médula ósea) y que el músculo casi no cambie."),
 ("La piel que recibe radiación ultravioleta (UV) sufre daños en su ADN. Se compara la piel normal con otra cuyas células no fabrican una proteína de control del ciclo celular " + FIC + ":"
  + table(["Células", "En división sin UV", "En división después de UV"], [["Normales", "8%", "1%"], ["Sin la proteína", "8%", "8%"]])
  + "¿Qué consecuencia tiene la falta de esta proteína en una piel muy expuesta al sol?",
  "Se siguen dividiendo células que tienen el ADN dañado", "Se detienen las células antes de copiar el ADN dañado", "Se dividen menos células y las heridas no se cierran", "Se evita que la radiación ultravioleta dañe el ADN",
  "Las células normales casi dejan de dividirse después de la radiación (de 8% a 1%), lo que da tiempo para reparar el ADN. Sin la proteína <b>continúan dividiéndose con el daño</b>, y las mutaciones pasan a las células hijas: así aumenta el riesgo de cáncer de piel. La proteína no evita el daño; evita que se propague."),
], "Ciclo celular y cáncer")
lista("bio", "mitosis", [
 ("Las células de una planta de sandía tienen 22 cromosomas. Para obtener nuevas variedades, se aplica a sus brotes colchicina, una sustancia que impide que se forme el huso mitótico, aunque el ADN se duplica. Las cromátidas se separan, pero quedan todas en una sola célula. ¿Cuántos cromosomas tendrá esa célula?",
  "44 cromosomas", "22 cromosomas", "11 cromosomas", "33 cromosomas",
  "En una mitosis normal se forman dos células de 22 cromosomas. Aquí los 22 cromosomas se duplicaron, sus cromátidas se separaron y no se repartieron entre dos células: 22 · 2 = <b>44 cromosomas</b>. Responder 22 es olvidar que sin huso no hay reparto; responder 11 es confundir este proceso con la meiosis."),
], "Predecir el efecto de una sustancia")

@T("bio", "mitosis", 3, 8)
def be_indice(r):
    m = r.choice([24, 36, 40, 48, 60]); D = [p for p in (3, 4, 5, 6, 8, 10, 12, 15) if m * 100 % p == 0 and m * 100 // p <= 1200]; p2, p1 = sorted(r.sample(D, 2)); exige(2 * p1 >= 3 * p2)
    s = r.choice(["agua con extracto de eucalipto", "agua con plomo", "agua con un herbicida", "agua con detergente"]); N1, N2 = m * 100 // p1, m * 100 // p2
    return tq("Proporción de células en división", f"Unas cebollas desarrollan sus raíces en agua (control) y otras, en {s}. Luego se cuentan células al microscopio {FIC}:{table(['Grupo', 'Células contadas', 'Células en mitosis'], [['Control', fnum(N1), m], ['Tratado', fnum(N2), m]])}Un estudiante afirma que el tratamiento no afectó la división celular, porque en ambos grupos hay {m} células en mitosis. ¿Es correcta su afirmación?",
              f"No: la proporción de células en división bajó de {p1}% a {p2}%", [f"No: la proporción de células en división subió de {p2}% a {p1}%", "Sí: en ambos grupos se divide la misma proporción de células", "Sí: la cantidad de células contadas no influye en el resultado"],
              f"Como se contó distinta cantidad de células, hay que comparar porcentajes. Control: {m} de {fnum(N1)} = {p1}%. Tratado: {m} de {fnum(N2)} = {p2}%. <b>La proporción de células en división bajó</b>, así que el tratamiento parece frenar el crecimiento de la raíz. Comparar solo los {m} de cada grupo lleva al error del estudiante.")

# ================================================================== MEIOSIS
lista("bio", "meiosis", [
 ("Se sigue el ADN de células de dos tejidos de un mismo animal " + FIC + ":"
  + table(["Tejido", "Al inicio", "Antes de dividirse", "En cada célula final", "Células finales"], [["1", "6 pg", "12 pg", "6 pg", "2"], ["2", "6 pg", "12 pg", "3 pg", "4"]])
  + "¿Qué conclusión es coherente con los datos?",
  "El tejido 1 podría ser piel y el 2, testículo", "El tejido 1 podría ser testículo y el 2, piel", "Ambos podrían ser piel, porque duplican su ADN", "El tejido 2 no duplicó su ADN antes de dividirse",
  "En el tejido 1 cada célula final tiene el mismo ADN que la inicial: es mitosis, como en la piel. En el tejido 2 se forman cuatro células con la mitad del ADN: es <b>meiosis, que ocurre en testículos y ovarios</b>. En los dos hubo duplicación (de 6 a 12 pg); lo que cambia es que en la meiosis hay dos divisiones seguidas."),
 ("El cariotipo de una persona muestra 47 cromosomas, con un cromosoma X y dos cromosomas Y (XYY). Si el error ocurrió al formarse los gametos, ¿en qué momento se produjo?",
  "En la meiosis II del padre, al separarse las cromátidas del Y", "En la meiosis I del padre, al separarse los cromosomas X e Y", "En la meiosis I de la madre, al separarse sus dos cromosomas X", "En la meiosis II de la madre, al separarse las cromátidas del X",
  "Los cromosomas Y solo pueden venir del padre, así que el espermatozoide llevaba dos (YY). Eso pasa si <b>las cromátidas hermanas del Y no se separan en la meiosis II</b>. Si el error fuera en la meiosis I del padre, no se separarían X e Y y el espermatozoide llevaría XY: el resultado sería XXY."),
], "Analizar el proceso")
lista("bio", "meiosis", [
 ("Dos campos de papas sufren la misma enfermedad. El campo A se plantó con trozos de papa de una sola planta. El campo B, con semillas obtenidas al cruzar plantas distintas " + FIC + ":"
  + table(["Campo", "Plantas muertas"], [["A", "96%"], ["B", "41%"]])
  + "¿Qué explica mejor la diferencia?",
  "En B, la meiosis y la fecundación dieron plantas con distinta resistencia", "En B, las plantas cambiaron sus genes al sentir la enfermedad", "En A, la mitosis redujo los cromosomas y debilitó las plantas", "En A, la meiosis dio plantas idénticas entre sí, todas sensibles a la enfermedad",
  "Las papas de A vienen de la mitosis: son genéticamente iguales y, si una es sensible, casi todas lo son. En B, <b>la meiosis y la fecundación combinaron genes de distinta forma</b>, y algunas plantas resultaron resistentes. La mitosis no reduce cromosomas, y las plantas no cambian sus genes porque lo necesiten."),
], "Variabilidad y agricultura")

@T("bio", "meiosis", 3, 12)
def be_etapas(r):
    sp, n2 = r.choice([("cebolla", 16), ("maíz", 20), ("poroto", 22), ("tomate", 24), ("arveja", 14), ("haba", 12), ("palto", 24), ("zanahoria", 18)]); n = n2 // 2
    est = [("ini", n2, "Una"), ("dup", n2, "Dos"), ("m1", n, "Dos"), ("m2", n, "Una")]; r.shuffle(est); L = "PQRS"; k = r.choice(["dup", "m1", "m2"])
    let = {e[0]: L[i] for i, e in enumerate(est)}; tb = table(["Célula", "Número de cromosomas", "Cromátidas por cromosoma"], [[L[i], e[1], e[2]] for i, e in enumerate(est)])
    preg = {"dup": "¿Cuál de ellas ya duplicó su ADN y está lista para comenzar la meiosis?", "m1": "¿Cuál de ellas acaba de terminar la primera división de la meiosis?", "m2": "¿Cuál de ellas es el resultado de la segunda división de la meiosis?"}[k]
    ex = {"dup": f"Al duplicarse el ADN, el número de cromosomas no cambia ({n2}), pero cada uno queda formado por dos cromátidas: es la <b>célula {let['dup']}</b>. La célula {let['ini']} también tiene {n2} cromosomas, pero todavía no copia su ADN.",
          "m1": f"En la primera división se separan los cromosomas homólogos: el número baja de {n2} a {n}, pero cada cromosoma conserva sus dos cromátidas. Es la <b>célula {let['m1']}</b>. La célula {let['m2']} también tiene {n} cromosomas, pero de una cromátida: ya pasó por la segunda división.",
          "m2": f"En la segunda división se separan las cromátidas hermanas: quedan {n} cromosomas de una sola cromátida. Es la <b>célula {let['m2']}</b>. La célula {let['m1']} también tiene {n} cromosomas, pero con dos cromátidas: solo ha terminado la primera división."}[k]
    return tq("Etapas de la meiosis", f"Las células del cuerpo de una planta de {sp} tienen {n2} cromosomas. En sus flores se observan cuatro células en distintos momentos de la formación del polen:{tb}{preg}", f"La célula {let[k]}", [f"La célula {let[x]}" for x in ("ini", "dup", "m1", "m2") if x != k], ex)

# ================================================================== GENÉTICA
lista("bio", "genetica", [
 ("Se mezclan bacterias con un plásmido que lleva un gen de resistencia a la ampicilina, un antibiótico. Luego se siembra la misma cantidad de bacterias en cuatro placas " + FIC + ":"
  + table(["Placa", "Bacterias", "Ampicilina", "Resultado"], [["1", "Sin plásmido", "No", "Placa cubierta de bacterias"], ["2", "Sin plásmido", "Sí", "0 colonias"], ["3", "Mezcladas con plásmido", "No", "Placa cubierta de bacterias"], ["4", "Mezcladas con plásmido", "Sí", "45 colonias"]])
  + "¿Qué permite concluir la comparación de las placas 2, 3 y 4?",
  "Solo una parte de las bacterias mezcladas incorporó el plásmido", "Todas las bacterias mezcladas incorporaron el plásmido", "La ampicilina creó la resistencia en las bacterias de la placa 4", "Las bacterias eran resistentes antes de recibir el plásmido",
  "La placa 2 muestra que sin plásmido no sobrevive ninguna. En la 4 crecen 45 colonias, que recibieron el gen; pero la 3, sin antibiótico, está cubierta: <b>la mayoría vivía, aunque no había incorporado el plásmido</b>. El antibiótico no crea la resistencia: solo deja ver qué bacterias la tienen."),
 ("Se compara maíz común con maíz Bt, que lleva un gen bacteriano que lo hace fabricar una proteína insecticida " + FIC + ":"
  + table(["Maíz", "Plantas dañadas por orugas", "Plantas dañadas por pulgones"], [["Común", "31%", "17%"], ["Bt", "3%", "18%"]])
  + "¿Qué conclusión permiten estos datos?",
  "La proteína protege contra las orugas, pero no contra los pulgones", "La proteína protege contra cualquier insecto que ataque el maíz", "El maíz Bt puede ser dañino para las personas que lo comen", "El maíz Bt rinde más que el común en todo tipo de suelos",
  "El daño por orugas baja de 31% a 3%, pero el de pulgones casi no cambia (17% y 18%): <b>la protección es específica</b>. El rendimiento y los efectos en personas no se midieron, así que esas conclusiones van más allá de los datos."),
], "Interpretar resultados")
lista("bio", "genetica", [
 ("Una bacteria que recibe una copia del gen humano de la insulina fabrica una proteína con los mismos aminoácidos, y en el mismo orden, que la insulina humana. ¿Por qué esto es posible?",
  "Porque ambas especies leen el código genético de la misma manera", "Porque las bacterias y las personas tienen los mismos genes", "Porque la bacteria copia la insulina que toma del ambiente", "Porque el gen transforma a la bacteria en una célula humana",
  "El <b>código genético es casi universal</b>: cada grupo de tres bases indica el mismo aminoácido en una bacteria y en una persona. Por eso los ribosomas de la bacteria arman la misma proteína a partir del gen humano. Compartir el código no es tener los mismos genes: es usar el mismo «idioma»."),
 ("Una lechería clona a su mejor vaca y compara la producción de leche " + FIC + ":"
  + table(["Vaca", "Alimentación", "Leche por día"], [["Original", "Buena", "32 L"], ["Clon 1", "Buena", "31 L"], ["Clon 2", "Escasa", "19 L"], ["Otra vaca, sin parentesco", "Buena", "21 L"]])
  + "¿Qué explica mejor el resultado del clon 2?",
  "El ambiente también influye, aunque los genes sean iguales", "El clon 2 recibió genes distintos a los de la vaca original", "La clonación reduce la producción de leche de las vacas", "La producción de leche depende solo de la alimentación",
  "Los dos clones tienen los mismos genes nucleares que la original; lo que cambia en el clon 2 es la alimentación. <b>Un rasgo resulta de los genes y del ambiente</b>. No es efecto de la clonación, porque el clon 1 produce casi lo mismo que la original. Tampoco depende solo de la alimentación: la vaca sin parentesco come bien y da apenas 21 L."),
], "Genes, ambiente y biotecnología")

@T("bio", "genetica", 3, 12)
def be_padre(r):
    M = []
    for _ in range(3):
        a, b, f, *x = r.sample(range(7, 22), 9); M.append((a, b, f, x))
    par = lambda u, v: f"{min(u, v)} y {max(u, v)}"
    si = [par(f, x[0]) for a, b, f, x in M]
    dos = [par(M[0][2], M[0][3][1]), par(M[1][2], M[1][3][1]), par(M[2][3][1], M[2][3][2])]
    otro = [par(M[0][3][2], M[0][3][3]), par(M[1][2], M[1][3][2]), par(M[2][2], M[2][3][3])]
    mat = [par(a, x[4]) for a, b, f, x in M]
    H = [("si", si), ("dos", dos), ("otro", otro), ("mat", mat)]; r.shuffle(H); num = {k: i for i, (k, _) in enumerate(H, 1)}
    tb = table(["Persona", "Marcador A", "Marcador B", "Marcador C"], [["Madre", *[par(a, b) for a, b, f, x in M]], ["Hija", *[par(a, f) for a, b, f, x in M]]] + [[f"Hombre {i}", *v] for i, (k, v) in enumerate(H, 1)])
    return tq("Huella genética", f"Para saber quién es el padre biológico de una niña, se analizan tres marcadores de ADN. En cada marcador, una persona tiene dos variantes (los números de la tabla): una heredada de su madre y otra de su padre {FIC}:{tb}¿Cuál de los hombres puede ser el padre biológico?", f"El hombre {num['si']}", [f"El hombre {num[k]}" for k in ("mat", "dos", "otro")],
              f"Primero se descarta lo que la niña heredó de su madre: {M[0][0]}, {M[1][0]} y {M[2][0]}. Lo que queda ({M[0][2]}, {M[1][2]} y {M[2][2]}) debe venir del padre biológico, y solo <b>el hombre {num['si']}</b> tiene los tres. El hombre {num['mat']} coincide con la niña en los tres marcadores, pero en las variantes que ella recibió de su madre. Los hombres {min(num['dos'], num['otro'])} y {max(num['dos'], num['otro'])} fallan en un marcador.")

# ================================================================== EVOLUCIÓN
lista("bio", "evolucion", [
 ("En un sector con suelo claro y otro cubierto de roca volcánica oscura se liberan ratones marcados: 100 claros y 100 oscuros en cada uno. Un mes después se cuentan los que siguen vivos " + FIC + ":"
  + table(["Sector", "Claros", "Oscuros"], [["Suelo claro", "44", "17"], ["Roca volcánica", "15", "41"]])
  + "Si una erupción cubre de roca oscura todo el lugar, ¿qué se espera tras muchas generaciones, si el color se hereda?",
  "Habrá mayor proporción de ratones oscuros que antes", "Cada ratón claro se irá oscureciendo para camuflarse", "Habrá mayor proporción de ratones claros que antes", "La proporción seguirá igual, porque el color se hereda",
  "En la roca volcánica sobreviven más los oscuros (41 contra 15), seguramente porque los depredadores los ven menos. Al sobrevivir más, dejan más crías con su color, y <b>su proporción aumenta</b>: es selección natural. Cambia la población a través de las generaciones; cada ratón conserva el color con que nació."),
 ("Una persona con gripe, causada por un virus, toma por su cuenta antibióticos que le sobraron. ¿Qué efecto se espera?",
  "No la mejoran y favorecen a las bacterias resistentes de su cuerpo", "Eliminan al virus, pero más lento que si fuera una bacteria", "No tienen ningún efecto, ni en el virus ni en las bacterias de su cuerpo", "Hacen que su cuerpo se vuelva resistente al antibiótico",
  "Los antibióticos actúan sobre estructuras de las bacterias que los virus no tienen. Además, matan a las bacterias sensibles que viven en el cuerpo y <b>las resistentes quedan con menos competencia y se multiplican</b>: es selección natural. Las que se vuelven resistentes son las poblaciones de bacterias, no la persona."),
], "Predecir con selección natural")
lista("bio", "evolucion", [
 ("La hemoglobina de los guanacos se une al oxígeno con más facilidad que la humana, lo que ayuda en la altura, donde hay poco oxígeno. Un estudiante escribe: «Los guanacos cambiaron su hemoglobina porque la necesitaban». ¿Cuál es la corrección adecuada?",
  "Los que nacieron con esa variante dejaron más crías en la altura", "Cada guanaco cambió su hemoglobina al subir y la heredó a sus crías", "La falta de oxígeno provocó justo la mutación que hacía falta", "Los guanacos que más se esforzaron al respirar mejoraron su sangre",
  "Las mutaciones ocurren al azar, no cuando se necesitan. Los guanacos que <b>ya tenían la variante favorable sobrevivieron y se reprodujeron más</b>, y con las generaciones se hizo común. Los cambios que un animal logra durante su vida, por esfuerzo o costumbre, no pasan a los genes de sus crías."),
 ("Una especie de mamífero marino fue cazada hasta que quedaron unos 200 animales. Un siglo después hay decenas de miles, pero todos son genéticamente muy parecidos. ¿Por qué esto puede ser un riesgo para la especie?",
  "Ante una enfermedad nueva, es menos probable que haya animales resistentes", "Al ser tan parecidos, los animales ya no pueden reproducirse entre ellos", "Al ser tan parecidos, los genes de los animales dejan de tener mutaciones", "Al ser una población tan numerosa, su variedad genética bajará cada año",
  "Los pocos sobrevivientes tenían solo una parte de las variantes genéticas originales, y sus descendientes heredaron esa poca variedad. La selección natural actúa sobre las diferencias que ya existen: <b>con menos variantes, es menos probable que alguna sirva</b> ante un cambio. Una población puede crecer rápido en número, pero recuperar variedad genética toma muchísimo más tiempo."),
], "Explicar y corregir")

@T("bio", "evolucion", 3, 12)
def be_adn_especies(r):
    A = r.choice([("zorro culpeo", "zorro chilla", "perro", "gato"), ("huemul", "pudú", "toro", "caballo"), ("cóndor", "jote", "águila", "ñandú"), ("pingüino de Humboldt", "pingüino de Magallanes", "albatros", "ñandú")])
    x = r.randint(2, 5); m = r.randint(10, 15); g = r.randint(26, 34); d = {(0, 1): x, (0, 2): m, (1, 2): m + r.choice([-1, 1]), (0, 3): g, (1, 3): g + r.choice([-1, 1]), (2, 3): g + r.choice([-2, 2])}
    may = lambda s: s[0].upper() + s[1:]
    tb = table(["Especie", *[may(s) for s in A[1:]]], [[may(A[i]), *[d[i, j] if i < j else "·" for j in (1, 2, 3)]] for i in range(3)])
    base = f"Se compara un mismo trozo de ADN en cuatro especies. La tabla muestra cuántas bases difieren entre cada par {FIC}:{tb}"
    if r.random() < .5:
        return tq("Parentesco con ADN", base + "¿Qué par de especies comparte el ancestro común más reciente?", f"El {A[0]} y el {A[1]}", [f"El {A[2]} y el {A[3]}", f"El {A[0]} y el {A[3]}", f"El {A[1]} y el {A[2]}"],
                  f"Desde que dos linajes se separan, cada uno acumula mutaciones. Mientras menos diferencias, más reciente es la separación: <b>el {A[0]} y el {A[1]}</b> difieren solo en {x} bases. El número más alto de la tabla indica justo lo contrario: el parentesco más lejano.")
    return tq("Parentesco con ADN", base + f"¿Qué se puede inferir sobre el {A[3]}?", "Su linaje se separó antes que los de las otras tres especies", ["Es el antepasado del que nacieron las otras tres especies", "Es una especie menos evolucionada que las otras tres", "No comparte antepasados con ninguna de las otras tres especies"],
              f"El {A[3]} difiere en {min(d[0, 3], d[1, 3], d[2, 3])} bases o más con todas las demás; las otras se parecen más entre sí. Por eso se infiere que <b>su linaje se separó antes</b>. Las especies actuales son «primas», no antepasadas unas de otras, y todas llevan el mismo tiempo evolucionando. Que compartan la mayor parte del ADN indica que tienen un ancestro común.")

# ================================================================== FOTOSÍNTESIS Y ECOSISTEMAS
lista("bio", "fotosintesis", [
 ("Un cultivo de algas recibe luz y CO₂. En el segundo 0 se apaga la luz, pero se sigue entregando CO₂. El gráfico muestra cuánto CO₂ fijan las algas, como porcentaje del valor inicial " + FIC + ":"
  + line_chart(["0 s", "10 s", "20 s", "30 s", "40 s"], [100, 80, 35, 8, 2], 100, 20, "Gráfico de líneas del CO₂ fijado, en porcentaje: 100 a los 0 segundos, 80 a los 10, 35 a los 20, 8 a los 30 y 2 a los 40")
  + "El ciclo de Calvin no usa la luz directamente. ¿Por qué se detiene entonces la fijación de CO₂?",
  "Se agotan el ATP y el NADPH que se formaron con la luz", "Se agota el oxígeno que el ciclo de Calvin necesita", "Se agota la clorofila que fija el CO₂ en el estroma", "Se detiene la respiración, que entrega el CO₂ al ciclo",
  "La fase dependiente de la luz produce el ATP y el NADPH que gasta el ciclo de Calvin. Por unos segundos quedan reservas y la fijación continúa, pero <b>al agotarse esas moléculas se detiene</b>. El oxígeno es un producto de la fase con luz, no un ingrediente del ciclo, y el CO₂ se siguió entregando."),
 ("Un indicador de color se pone azul si el agua tiene poco CO₂, verde si tiene una cantidad intermedia y amarillo si tiene mucho. Tres tubos parten verdes y se revisan al día siguiente:"
  + table(["Tubo", "Contenido", "Color final"], [["1", "Planta acuática con luz", "Azul"], ["2", "Planta acuática a oscuras", "Amarillo"], ["3", "Solo agua, con luz", "Verde"]])
  + "Un estudiante concluye que la planta respira solo cuando está a oscuras. ¿Cuál es la crítica correcta?",
  "Con luz también respira, pero consume más CO₂ del que libera", "Con luz respira más que a oscuras, y por eso baja el CO₂ del tubo", "A oscuras no respira: el CO₂ del tubo 2 salió del agua", "A oscuras hace fotosíntesis, y por eso libera CO₂",
  "Las células de la planta <b>respiran todo el tiempo</b>. Con luz, la fotosíntesis gasta más CO₂ que el que libera la respiración, y el resultado final es que el CO₂ baja (azul). A oscuras solo queda la respiración y el CO₂ sube (amarillo). El tubo 3 muestra que ni el agua ni la luz cambian el color por sí solas."),
], "Fotosíntesis y respiración con datos")
lista("bio", "fotosintesis", [
 ("Se cultivan lechugas en agua con minerales, sin tierra. Al final se secan para eliminar el agua y se mide su masa " + FIC + ":"
  + table(["Medición", "Resultado"], [["Masa seca al inicio", "0,1 g"], ["Masa seca al final", "12 g"], ["Minerales que absorbieron", "1,6 g"]])
  + "¿De dónde proviene la mayor parte de la masa seca que ganaron?",
  "Del CO₂ del aire, usado en la fotosíntesis", "De los minerales disueltos en el agua de cultivo", "De la luz, que se convirtió en materia", "Del oxígeno que absorbieron las raíces",
  "La masa seca es sobre todo celulosa, almidón y otras moléculas con carbono, que la planta arma con el <b>CO₂ que fija en la fotosíntesis</b>. Los minerales explican solo 1,6 de los 11,9 g ganados. La luz aporta la energía para el proceso, pero no se convierte en masa de la planta."),
 ("A una laguna del sur de Chile llegan fertilizantes de los campos vecinos y el agua se llena de algas, que después mueren. Se mide el oxígeno disuelto " + FIC + ":"
  + table(["Momento", "Oxígeno (mg/L)"], [["Antes de los fertilizantes", "9"], ["Dos semanas después de la muerte de las algas", "2"]])
  + "En esos días aparecen muchos peces muertos. ¿Cuál es la causa más probable de la baja de oxígeno?",
  "La respiración de los descomponedores que consumen las algas muertas", "La reacción de los fertilizantes con el oxígeno disuelto en el agua", "La mayor fotosíntesis de las algas, que consume el oxígeno del agua", "La mayor respiración de los peces, que comieron demasiadas algas",
  "Los fertilizantes hacen crecer las algas; al morir, sirven de alimento a bacterias que se multiplican y <b>gastan el oxígeno al respirar</b>. Los peces mueren por falta de oxígeno: es consecuencia, no causa. La fotosíntesis libera oxígeno, no lo consume."),
], "Materia y ecosistemas")

@T("bio", "fotosintesis", 3, 12)
def be_intercambio(r):
    b = r.choice([2, 3, 4, 5, 6]); a = b + r.choice([4, 6, 8, 10, 12, 14]); s = r.choice(["dos trozos iguales de huiro, un alga marina,", "dos plantas acuáticas iguales", "dos cultivos iguales de algas microscópicas"])
    tb = table(["Condición", "Cambio de oxígeno en una hora"], [["Frasco con luz", f"+{a} mg"], ["Frasco a oscuras", f"{MINUS}{b} mg"]])
    base = f"Se ponen {s} en frascos cerrados con agua{' de mar' if 'marina' in s else ''}, uno con luz y el otro a oscuras {FIC}:{tb}Supón que la respiración es igual con luz y a oscuras. "
    if r.random() < .55:
        return nq("Fotosíntesis y respiración", base + "¿Cuánto oxígeno produjo en total la fotosíntesis en una hora de luz?", a + b, [a, a - b, b], f"En el frasco a oscuras solo hay respiración: gasta {b} mg por hora. Con luz, los {a} mg son lo que sobra después de ese gasto. Entonces la fotosíntesis produjo {a} + {b} = <b>{a + b} mg</b>. Responder {a} mg es olvidar que la respiración también ocurre con luz.", fmt=con("mg"))
    h = r.choice([10, 12, 14]); v = h * a - (24 - h) * b; exige(v > 0)
    return nq("Fotosíntesis y respiración", base + f"Si el primer frasco pasa {h} horas con luz y luego {24 - h} a oscuras, ¿cuánto oxígeno habrá ganado su agua en total?", v, [h * a, h * a + (24 - h) * b, h * (a - b)], f"Con luz gana {h} · {a} = {h * a} mg y a oscuras pierde {24 - h} · {b} = {(24 - h) * b} mg. En total: {h * a} − {(24 - h) * b} = <b>{v} mg</b>. Responder {h * a} mg es olvidar que la respiración sigue de noche.", fmt=con("mg"), chk=24 * -b + h * (a + b))

# ================================================================== HABILIDADES DE INVESTIGACIÓN
lista("bio", "habilidades", [
 ("Una encuesta a 1.500 estudiantes registra cuánto duermen y sus notas " + FIC + ":"
  + table(["Horas de sueño", "Promedio de notas"], [["Menos de 6", "4,9"], ["De 6 a 8", "5,4"], ["Más de 8", "5,7"]])
  + "¿Qué conclusión permiten estos datos?",
  "En el grupo encuestado, dormir más se asocia con mejores notas", "Dormir más es la causa de que suban las notas", "Cualquier estudiante que duerma más horas subirá su promedio de notas", "Tener buenas notas es la causa de que se duerma más",
  "La encuesta muestra que dos cosas <b>ocurren juntas en ese grupo</b>, pero no cuál causa la otra: podrían influir, por ejemplo, el tiempo de viaje al colegio o el estrés. Para hablar de causa habría que hacer un experimento que controle esos factores. Tampoco se puede asegurar lo que pasará con cada estudiante."),
 ("Se comparan dos fertilizantes en 10 plantas de tomate cada uno. La tabla muestra la altura a los dos meses " + FIC + ":"
  + table(["Fertilizante", "Promedio (cm)", "Planta más baja (cm)", "Planta más alta (cm)"], [["A", "61", "42", "83"], ["B", "63", "41", "85"]])
  + "¿Se puede afirmar que B hace crecer más las plantas que A?",
  "No: la diferencia es muy pequeña frente a la variación de cada grupo", "No: los dos grupos tuvieron exactamente el mismo promedio de altura", "Sí: el promedio de altura del grupo B es mayor que el promedio del grupo A", "Sí: la planta más alta de todo el experimento está en el grupo B",
  "Los promedios difieren en 2 cm, pero dentro de cada grupo las plantas varían más de 40 cm. <b>Una diferencia tan chica puede deberse al azar</b>; habría que repetir con más plantas. Quedarse solo con el promedio, o con la planta más alta, lleva a una conclusión apurada."),
], "Concluir con los datos")
lista("bio", "habilidades", [
 ("Para probar un abono, una agricultora usa dos invernaderos con la misma variedad de tomate. En uno pone abono y riega todos los días. En el otro no pone abono y riega cada tres días. El primero da más tomates y ella concluye que el abono funciona. ¿Está bien apoyada su conclusión?",
  "No, porque el riego también fue distinto entre los dos grupos", "No, porque debió usar una variedad distinta en cada invernadero", "Sí, porque el invernadero con abono dio más tomates que el otro", "Sí, porque comparó el resultado con un grupo que no tenía abono",
  "Entre los invernaderos cambiaron dos cosas a la vez: el abono y el riego. <b>No se puede saber cuál produjo la diferencia</b>. Tener un grupo sin abono es necesario, pero solo sirve de control si todo lo demás es igual. Usar variedades distintas agregaría otro problema."),
 ("Un aviso dice: «El 90% de las 200 personas resfriadas que tomaron este jarabe se sintió bien en una semana». ¿Qué dato falta para saber si el jarabe sirve?",
  "Cuántas personas resfriadas mejoran en una semana sin tomarlo", "Cuántas personas compran el jarabe cada año en las farmacias", "Cuántas de las 200 personas volverían a tomar el jarabe", "Cuántas de las 200 personas se habían resfriado antes",
  "Un resfrío casi siempre se pasa solo en cerca de una semana. Sin un <b>grupo de comparación que no tome el jarabe</b>, no se sabe si ese 90% se debe al producto o al paso del tiempo. Las ventas o el gusto de las personas no miden si funciona."),
], "Evaluar una investigación")
lista("bio", "habilidades", [
 ("Se hierve caldo de carne en dos matraces para eliminar sus microbios. Uno queda abierto. El otro tiene un cuello largo y curvo, que deja pasar el aire, pero retiene el polvo. Se quiere probar la hipótesis de que los microbios que descomponen el caldo llegan con el polvo del aire. ¿Qué resultado la apoyaría?",
  "Solo se descompone el caldo del matraz abierto", "Se descomponen los dos caldos al mismo tiempo", "Solo se descompone el caldo del cuello curvo", "Ninguno de los dos caldos se descompone",
  "Ambos caldos tienen aire, pero solo el abierto recibe polvo. Si la hipótesis es cierta, <b>solo ese caldo se descompone</b>. Si se descompusieran los dos, los microbios podrían surgir del caldo o venir en el aire sin polvo. Si no se descompusiera ninguno, el polvo no los estaría llevando."),
 ("En un centro de cultivo se mide cuánto oxígeno consumen los salmones, en mg por hora por cada kilo de pez, según la temperatura del agua " + FIC + ":"
  + line_chart(["6 °C", "8 °C", "10 °C", "12 °C", "14 °C"], [100, 125, 150, 175, 200], 200, 50, "Gráfico de líneas del consumo de oxígeno en mg por hora por cada kilo de pez: 100 a 6 °C, 125 a 8 °C, 150 a 10 °C, 175 a 12 °C y 200 a 14 °C")
  + "Con estos datos, alguien calcula cuánto consumirán a 35 °C, alargando la línea. ¿Es confiable esa predicción?",
  "No: 35 °C está muy lejos de las temperaturas que se midieron", "No: el consumo no mostró relación con la temperatura", "Sí: el consumo aumentó en todas las mediciones que se hicieron", "Sí: a mayor temperatura, un ser vivo siempre consume más",
  "Los datos muestran un aumento, pero solo entre 6 y 14 °C. <b>Fuera de ese rango la tendencia puede cambiar</b>: con agua tan caliente las proteínas y las células de un pez de agua fría se dañan, y no sobreviviría. Que algo aumente en un tramo no significa que lo haga siempre."),
], "Hipótesis y predicciones")
