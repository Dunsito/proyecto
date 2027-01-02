"""Historia y Ciencias Sociales, segunda parte: fuentes ficticias (siempre avisadas), interpretaciones, causas y efectos, casos y datos."""
from nv_base import *

def fuente(s, pie): return f"<i>«{s}»</i><br><b>{pie}</b><br>"
def dos(a, b, pie, n1="Fuente 1", n2="Fuente 2"): return f"<b>{n1}:</b> <i>«{a}»</i><br><b>{n2}:</b> <i>«{b}»</i><br><b>{pie}</b><br>"

# ================================================================== SIGLO XIX
lista("his", "liberalismo", [
 (dos("Mis abuelos sirvieron al rey con la espada. No corresponde que mi familia pague los mismos impuestos que quien ara la tierra.", "Pago impuestos y le presto dinero a la corona, pero no puedo ser oficial del ejército, porque mi padre vendía telas.", "Testimonios ficticios de un noble y de un comerciante, ambientados en Francia en 1788") + "¿Cuál es el punto de fondo en que se oponen?",
  "Si nacer en cierta familia debe dar privilegios", "Si el rey debe ser elegido por votación popular", "Si los comerciantes deben prestar dinero al rey", "Si el ejército debe defender las fronteras del reino",
  "El noble defiende ventajas heredadas, y el comerciante reclama porque su origen le cierra puertas: discuten sobre los <b>privilegios de nacimiento</b>, que el liberalismo quiso reemplazar por la igualdad ante la ley. El préstamo al rey aparece en el texto, pero nadie lo discute."),
 (dos("Las naciones ya existían. El Estado del siglo XIX solo les dio un gobierno propio.", "Fue el Estado del siglo XIX el que formó la nación, al enseñar a todos a sentirse parte de ella.", "Dos interpretaciones sobre los Estados nacionales europeos (textos ficticios)", "Interpretación A", "Interpretación B") + "¿Qué evidencia apoya mejor la interpretación B?",
  "Leyes escolares que imponen un mismo idioma en todas las regiones", "Canciones medievales que comparten pueblos de varias regiones vecinas", "Relatos de viajeros del siglo XVI que describen costumbres comunes", "Una lengua hablada desde antiguo por pueblos sin gobierno propio",
  "La interpretación B dice que el Estado creó el sentimiento nacional. La apoya una acción del Estado, como <b>imponer un idioma por medio de la escuela</b>. Las otras tres muestran rasgos comunes anteriores al Estado, así que sirven a la interpretación A."),
 ("Santiago Arcos y Francisco Bilbao conocieron en Europa las ideas que animaron las revoluciones de 1848. En 1850 participaron en la creación de la Sociedad de la Igualdad, que reunió en Santiago a jóvenes liberales y artesanos. El gobierno la disolvió en noviembre de ese mismo año. ¿Qué conclusión permite este caso?",
  "Las ideas de 1848 llegaron a Chile y chocaron con el orden conservador", "El gobierno chileno adoptó el programa de las revoluciones de 1848", "Los artesanos de Santiago dieron inicio a las revoluciones de 1848", "Las ideas liberales interesaron en Chile solo a los dueños de haciendas",
  "El caso une un proceso europeo con Chile: <b>las ideas circularon</b>, encontraron apoyo en jóvenes y artesanos, y el gobierno conservador las vio como una amenaza. Si las hubiera adoptado, no habría disuelto la Sociedad."),
], "Liberalismo y nacionalismo en contexto")

lista("his", "republica", [
 ("La tabla resume cambios políticos ocurridos en Chile durante el siglo XIX." + table(["Año", "Cambio"], [["1865", "Se permite el culto no católico en recintos privados"], ["1871", "Se prohíbe la reelección inmediata del presidente"], ["1874", "A los hombres que saben leer y escribir ya no se les exige probar una renta para votar"], ["1884", "Se crea el Registro Civil"]]) + "¿Qué rasgo del orden de 1833 se mantuvo a pesar de estos cambios?",
  "La exclusión de las mujeres de las votaciones", "Los diez años seguidos de un mismo presidente", "El registro de los nacimientos solo en las parroquias", "La exigencia de probar una renta para poder votar",
  "La reforma de 1874 amplió el voto solo entre los hombres: <b>las mujeres siguieron excluidas</b>, y la ley electoral de 1884 lo dejó dicho de forma expresa. Cada una de las otras alternativas es desmentida por una fila de la tabla (1871, 1884 y 1874). La fila de 1865 muestra un cambio a medias: el culto no católico se permitió en privado, pero no en público."),
 ("Durante mucho tiempo, varios historiadores llamaron «anarquía» al período de 1823 a 1830. Otros prefieren llamarlo «aprendizaje político». ¿Qué idea supone la segunda denominación?",
  "Que los conflictos fueron parte de la búsqueda de una forma de gobierno", "Que en esos años no hubo ningún conflicto entre los grupos políticos", "Que Chile seguía dependiendo de las decisiones de la Corona española", "Que el país necesitaba que un solo grupo impusiera el orden por la fuerza",
  "Hablar de «aprendizaje» no niega los conflictos, sino que los interpreta como <b>ensayos para organizar la república</b>. La idea de que hacía falta imponer el orden es propia de quienes hablan de «anarquía». El nombre que se da a un período ya es una interpretación."),
 (fuente("Al fin hay orden: los caminos se vigilan y los barcos vuelven al puerto. Pero mi vecino fue desterrado por lo que escribía, y hoy nadie comenta en voz alta las decisiones del gobierno.", "Carta ficticia de un comerciante de Valparaíso, ambientada en 1835") + "¿Qué balance hace el autor del orden conservador?",
  "Valora la estabilidad, pero advierte que se limitó la libertad", "Rechaza el nuevo orden, porque arruinó el comercio del puerto", "Celebra que los opositores ya puedan publicar sus críticas", "Propone volver a depender de España para recuperar la calma",
  "La carta tiene dos partes unidas por un «pero»: <b>reconoce el orden y también su costo</b>, el destierro y el silencio de los críticos. El comercio aparece como algo que mejoró, no como algo que se arruinó."),
], "República: cambios e interpretaciones")

lista("his", "economiaxix", [
 (dos("Se rematan 400 hectáreas fiscales, sin ocupantes y listas para el trigo, cerca de la futura línea del tren.", "En esas lomas pastaban nuestros animales. Un día llegaron con cercos y nos dejaron una tierra chica, con un papel que dice hasta dónde podemos sembrar.", "Aviso de remate y relato de una mujer mapuche; ambos ficticios, ambientados en La Araucanía hacia 1885") + "¿Qué afirmación del aviso queda en duda al leer el relato?",
  "Que las tierras rematadas no tenían ocupantes", "Que las tierras servían para sembrar trigo", "Que el tren llegaría en el futuro a la zona", "Que las tierras se iban a vender en un remate",
  "El aviso dice «sin ocupantes», pero la mujer cuenta que <b>su familia usaba esas lomas</b> hasta que llegaron los cercos. El relato no dice nada sobre el trigo ni sobre el tren. Contrastar fuentes permite ver lo que una de ellas calla."),
 (fuente("Antes vendía mi harina en los pueblos cercanos. Ahora la mando en barco a Iquique, donde miles de obreros comen de lo que llega de afuera, porque en el desierto casi nada se siembra.", "Memoria ficticia de un molinero de la zona central, ambientada en 1895") + "¿Qué efecto del ciclo del salitre describe el autor?",
  "El norte se volvió un mercado para los productos del centro del país", "Los campesinos de la zona central dejaron de cultivar cereales", "El desierto se transformó en una zona de cultivo de trigo", "El Estado prohibió llevar alimentos desde el centro hacia el norte",
  "El salitre no solo dejó impuestos: al reunir a miles de trabajadores en el desierto, <b>creó compradores para la agricultura del centro y sur</b>. El molinero vende más que antes, así que el cereal no se dejó de cultivar."),
 ("Desde 1873, una crisis golpeó a los países industrializados, que compraban el cobre y el trigo chilenos. Las exportaciones bajaron, los bancos se quedaron con poco oro y plata y, en 1878, una ley les permitió no cambiar sus billetes por metal. ¿Qué elemento es el punto de partida de esta cadena de causas?",
  "La crisis en los países que le compraban a Chile", "La baja de las exportaciones chilenas de cobre y trigo", "La falta de oro y plata en los bancos chilenos", "La ley que permitió no cambiar billetes por metal",
  "Primero <b>la crisis redujo las compras de los países industrializados</b>; después vinieron la baja de las exportaciones, la escasez de metal en los bancos y la ley de 1878. También influyó la competencia de minas de otros países. Confundir una consecuencia con la causa es el error típico: pregúntate qué ocurrió antes y qué provocó."),
], "Chile en la economía del siglo XIX")

# ================================================================== CAMBIO DE SIGLO Y ENTREGUERRAS
lista("his", "cuestionsocial", [
 (dos("Nada esperamos de los diputados. Unidos en el taller y en la calle conseguiremos la jornada de ocho horas.", "Unidos en nuestro partido y con nuestro voto llevaremos obreros al Congreso, y allí conseguiremos la jornada de ocho horas.", "Discursos ficticios de dos dirigentes obreros, ambientados en 1913") + "¿En qué coinciden los dos dirigentes?",
  "En que los obreros deben organizarse para reducir la jornada", "En que el voto es la mejor herramienta que tienen los obreros", "En que los partidos políticos engañan siempre a los obreros", "En que el Congreso puede aprobar leyes a favor de los obreros",
  "Los dos piden la <b>unión de los obreros y las ocho horas</b>. Difieren en el camino: el primero propone la acción directa, cercana al anarquismo, y el segundo, la vía electoral. Las otras alternativas reflejan la opinión de uno solo."),
 ("La tabla reúne hechos ocurridos en Chile a comienzos del siglo XX." + table(["Fecha", "Hecho"], [["Octubre de 1905", "Una protesta en Santiago por el precio de la carne es reprimida y deja muertos"], ["Febrero de 1906", "Se dicta una ley sobre habitaciones obreras"], ["Agosto de 1907", "Se dicta una ley de descanso dominical"], ["Diciembre de 1907", "Militares disparan contra huelguistas en la Escuela Santa María de Iquique"]]) + "¿Qué conclusión sobre la acción del Estado se apoya en la tabla?",
  "Dictó algunas leyes sociales, pero también reprimió", "Dejó de reprimir apenas dictó las primeras leyes sociales", "Dictó leyes sociales antes de que hubiera protestas", "Logró terminar con las huelgas gracias a las leyes",
  "En los mismos años aparecen <b>leyes sociales y represión</b>: una respuesta no reemplazó a la otra. La matanza de Iquique ocurrió después de las dos leyes, así que ni la represión ni las huelgas habían terminado."),
 (fuente("Cosemos las mismas doce horas que ellos y cobramos la mitad. Y cuando pedimos la palabra en la asamblea, nos mandan a preparar el té.", "Artículo ficticio de una costurera en un periódico obrero, ambientado en 1908") + "¿Qué aspecto de la época permite conocer esta fuente?",
  "La desigualdad entre hombres y mujeres dentro del mundo obrero", "La menor cantidad de horas que trabajaban las obreras", "El control de las asambleas obreras por parte de las mujeres", "La prohibición de contratar a mujeres en los talleres de costura",
  "La autora denuncia dos cosas: gana la mitad por el mismo horario y no la escuchan en la asamblea. Es decir, la <b>desigualdad entre hombres y mujeres</b> existía también entre los trabajadores. El texto dice que trabajan «las mismas doce horas», no menos."),
], "Cuestión social: fuentes y respuestas")

lista("his", "entreguerras", [
 ("La tabla muestra la votación del partido nazi en Alemania. En ese período, el número de desempleados subió de cerca de 2 millones en 1929 a más de 5 millones en 1932." + table(["Elección", "Votos del partido nazi"], [["Mayo de 1928", "2,6%"], ["Septiembre de 1930", "18,3%"], ["Julio de 1932", "37,3%"]]) + "¿Qué conclusión se apoya en estos datos?",
  "El voto nazi creció mientras aumentaba el desempleo", "El nazismo ya reunía a la mayoría absoluta de los votantes en 1932", "El desempleo fue la única causa del ascenso del nazismo", "El voto nazi cayó a medida que empeoraba la economía",
  "Las dos cifras <b>suben en los mismos años</b>. Eso muestra una relación, pero no prueba una causa única: también influyeron el resentimiento por el Tratado de Versalles, el temor al comunismo y la debilidad de la República de Weimar. Y 37,3% no es mayoría absoluta."),
 ("<b>Afiche ficticio, al estilo de la propaganda totalitaria de los años treinta:</b> un líder enorme mira al horizonte. Abajo, miles de personas diminutas, todas con el mismo uniforme, levantan la vista hacia él. La leyenda dice: <i>«Él piensa por todos»</i>.<br>¿Qué idea sobre la relación entre las personas y el poder transmite el afiche?",
  "Las personas deben obedecer al líder y fundirse en la masa", "Las personas deben pensar por su cuenta y criticar al gobierno", "Los ciudadanos controlan al líder por medio de las elecciones", "Los trabajadores deben abolir el Estado y todas sus autoridades",
  "El tamaño del líder, los uniformes iguales y la leyenda dicen lo mismo: <b>el individuo desaparece dentro de la masa y obedece</b>. En una imagen de propaganda, el tamaño, la posición y la ropa también son argumentos."),
 (fuente("Dicen que afuera ya nadie compra salitre. Cerraron la oficina, nos subieron a un tren y ahora dormimos en un albergue de Santiago. Comemos de la olla común.", "Carta ficticia de un obrero, ambientada en 1932") + "¿Qué secuencia de causas y consecuencias resume mejor la carta?",
  "Cae la demanda mundial → cierran las oficinas → hay cesantía y migración", "Hay cesantía y migración → cierran las oficinas → cae la demanda mundial", "Cierran las oficinas → cae la demanda mundial → hay cesantía y migración", "Cae la demanda mundial → hay cesantía y migración → cierran las oficinas",
  "La carta sigue el orden de la crisis de 1929 en Chile: <b>el mundo deja de comprar, las oficinas cierran y los obreros quedan sin trabajo</b> y se van a las ciudades. La cesantía no puede ir antes del cierre, porque es su efecto."),
 (dos("El gobierno debe gastar menos y esperar. Cuando bajen los sueldos y los precios, las empresas volverán a contratar.", "Nadie contrata porque nadie compra. Si el Estado da empleo, la gente tendrá dinero y las fábricas volverán a vender.", "Opiniones ficticias de dos economistas estadounidenses, ambientadas en 1932") + "¿Qué medida es coherente con la fuente 2, pero no con la fuente 1?",
  "Contratar a cesantes para construir caminos y represas", "Despedir a empleados públicos para reducir los gastos", "Rebajar los sueldos para que producir sea más barato", "Dejar que quiebren las empresas que no logran vender",
  "La fuente 2 pide que el Estado gaste para crear empleo y consumo: es la lógica de las <b>obras públicas</b> del New Deal. Las otras tres medidas reducen el gasto o esperan que el mercado se ajuste solo, como propone la fuente 1."),
], "Crisis y respuestas de entreguerras")

# ================================================================== POSGUERRA Y GUERRA FRÍA
lista("his", "posguerra", [
 ("En una votación ficticia del Consejo de Seguridad de la ONU, 14 de los 15 miembros apoyan una resolución para detener un conflicto. El único voto en contra es el de un miembro permanente. ¿Qué ocurre, y qué muestra sobre el orden creado en 1945?",
  "Se rechaza: algunas potencias recibieron un poder especial", "Se aprueba: en la ONU todos los países tienen el mismo peso", "Se aprueba: basta con la mayoría de los miembros del Consejo", "Se posterga: la decisión final pasa a la Corte Internacional",
  "Los cinco miembros permanentes tienen <b>derecho a veto</b>: un solo voto en contra de uno de ellos detiene la resolución, aunque los demás la apoyen. Por eso la ONU ha tenido dificultades para actuar cuando una potencia está involucrada."),
 (dos("Les construimos ferrocarriles y puertos. Todavía no están preparados para gobernarse solos.", "El tren va de la mina al puerto, no de un pueblo a otro. Se lleva lo nuestro, y nosotros ni siquiera votamos.", "Declaraciones ficticias de un funcionario colonial y de una dirigenta africana, ambientadas en 1955") + "¿Cómo responde la dirigenta al argumento del funcionario?",
  "Afirma que esas obras servían para llevarse las riquezas", "Niega que la metrópoli haya construido los ferrocarriles", "Acepta que su pueblo no está preparado para gobernarse", "Pide que la metrópoli construya más vías entre los pueblos",
  "La dirigenta no niega que exista el tren: discute <b>a quién beneficia</b>. Si solo une la mina con el puerto, sirve para sacar recursos y no para el desarrollo local. Reconocer cómo una fuente responde a otra es distinto de resumir lo que dice cada una."),
 (fuente("Lo que un gobierno hace con sus propios habitantes es un asunto interno. A los demás países no les corresponde opinar.", "Declaración ficticia de un diplomático, ambientada en 1936") + "¿Qué cambió después de 1945 respecto de esta idea?",
  "Las violaciones de derechos en un país pasaron a ser un asunto internacional", "Los Estados perdieron su soberanía y pasaron a ser gobernados por la ONU", "Solo los países derrotados quedaron obligados a respetar los derechos humanos", "La protección de los derechos quedó en manos de cada gobierno por separado",
  "Tras los crímenes del nazismo, los juicios de Núremberg y la Declaración de 1948 instalaron la idea de que <b>la comunidad internacional puede exigir respeto a los derechos</b> dentro de cualquier país. Los Estados siguen siendo soberanos, pero ese ya no es un argumento para abusar de su población."),
], "El orden de posguerra")

lista("his", "guerrafria", [
 ("En 1961, Estados Unidos lanzó la Alianza para el Progreso, que ofrecía apoyo económico a los países latinoamericanos que hicieran reformas, entre ellas la agraria. En 1962, el gobierno de Jorge Alessandri dictó la primera ley chilena de reforma agraria, de alcance limitado. ¿Qué relación muestran estos hechos?",
  "El contexto de la Guerra Fría influyó en las reformas chilenas", "La Unión Soviética ordenó a Chile repartir las tierras agrícolas", "Estados Unidos se opuso a cualquier cambio en el campo chileno", "La reforma agraria chilena dio origen a la Revolución cubana",
  "Estados Unidos temía que se repitiera la Revolución cubana de 1959 y promovió reformas moderadas para evitarlo. Ese <b>contexto internacional</b> se sumó a las demandas internas por la tierra. La Revolución cubana fue anterior, así que no puede ser consecuencia de la reforma chilena."),
 (dos("En la escuela practicamos cómo escondernos bajo el banco si cae la bomba. Hasta ahora no ha caído ninguna.", "La radio habla de una guerra fría. Aquí quemaron el arrozal, y mi hermano no volvió.", "Testimonios ficticios de una niña estadounidense (1962) y de una campesina vietnamita (1967)") + "¿Qué rasgo de la Guerra Fría se aprecia al leer juntas las dos fuentes?",
  "La amenaza nuclear convivió con guerras reales en otros países", "Las dos superpotencias se atacaron en sus propios territorios", "La guerra se vivió de la misma manera en todos los países", "Los países de Asia lograron mantenerse al margen del conflicto",
  "Una vive con el <b>miedo a una guerra que no llega</b>, y la otra, <b>en medio de una guerra real</b>. Fue «fría» entre las superpotencias, pero no en Vietnam, Corea o Afganistán, donde cada una apoyó a un bando o envió tropas."),
 (dos("La presión militar de Estados Unidos obligó a la URSS a gastar lo que no tenía.", "La URSS cayó sobre todo por problemas propios, que venían de mucho antes.", "Dos interpretaciones sobre el fin de la Unión Soviética (textos ficticios)", "Interpretación A", "Interpretación B") + "¿Qué evidencia apoya mejor la interpretación B?",
  "Informes de 1970 sobre la baja productividad de sus fábricas", "Cifras del aumento del gasto militar de Estados Unidos en los ochenta", "Discursos estadounidenses que anuncian un escudo contra misiles", "Acuerdos de la OTAN para instalar nuevos misiles en Europa",
  "La interpretación B pone el centro en <b>problemas internos y antiguos</b>, como fábricas poco productivas ya en 1970. Las otras tres evidencias hablan de la presión externa de los años ochenta, que es el argumento de A. Muchos historiadores combinan ambas: es un proceso con múltiples causas."),
], "Guerra Fría: relaciones e interpretaciones")

# ================================================================== CHILE EN EL SIGLO XX
lista("his", "chilesxx", [
 (fuente("Nos dejan votar en las elecciones municipales, como si nuestro país terminara en la plaza del pueblo. ¡Queremos elegir también al presidente y al Congreso!", "Discurso ficticio de una dirigenta del movimiento de mujeres de Chile") + "¿En qué momento pudo pronunciarse este discurso?",
  "Entre 1935 y 1948", "Entre 1915 y 1930", "Entre 1953 y 1964", "Entre 1965 y 1973",
  "Las chilenas pudieron votar en las municipales desde la ley de 1934, y en las presidenciales y parlamentarias desde la ley de 1949. El discurso reclama lo segundo cuando ya existe lo primero: corresponde a los años <b>entre ambas leyes</b>."),
 (fuente("Fabricamos telas chilenas, pero los telares y el algodón se pagan en dólares. Cuando baja el precio del cobre, faltan los dólares y la fábrica se detiene.", "Entrevista ficticia al dueño de una fábrica textil, ambientada en 1954") + "¿Qué límite del modelo de industrialización muestra la fuente?",
  "La industria dependía de insumos pagados con el cobre exportado", "La industria vendía casi toda su producción a otros países", "El Estado se negaba a proteger a las fábricas de telas", "Las fábricas chilenas ya no necesitaban máquinas extranjeras",
  "Se dejó de importar telas, pero no máquinas ni materias primas. Para comprarlas se necesitaban dólares, que venían sobre todo del cobre: <b>la dependencia externa cambió de forma, pero siguió</b>. Es una continuidad dentro de un cambio."),
 (dos("El campo produce poco, y gastamos en traer alimentos de afuera. Hay que hacer producir la tierra mal aprovechada.", "Quien ha vivido siempre agachado ante un patrón merece ser dueño y también ciudadano.", "Discursos ficticios de dos partidarios de la reforma agraria, ambientados en 1966") + "¿En qué se diferencian los dos discursos?",
  "El primero da razones económicas, y el segundo, razones sociales", "El primero rechaza la reforma agraria, y el segundo la defiende", "El primero se refiere al campo, y el segundo, a las ciudades", "El primero defiende a los patrones, y el segundo, a los campesinos",
  "Los dos apoyan la reforma, pero por motivos distintos: <b>aumentar la producción</b> o <b>dar dignidad y derechos</b> a los campesinos. Un mismo proceso puede tener varias causas y varios objetivos a la vez."),
 (fuente("Llegamos de noche, con palos y frazadas, cansados de esperar una casa. Al amanecer ya habíamos trazado las calles y elegido una directiva.", "Relato ficticio de una pobladora de Santiago, ambientado en 1957") + "¿Qué muestra este relato sobre los pobladores de la época?",
  "Se organizaron para conseguir un lugar donde vivir", "Prefirieron regresar al campo antes que vivir en la ciudad", "Compraron sus terrenos con créditos de los bancos", "Esperaron a que el Estado les entregara una vivienda",
  "La falta de viviendas llevó a las <b>tomas de terrenos</b>, y el relato muestra organización: trazan calles y eligen dirigentes. Los pobladores no fueron solo víctimas de la pobreza, también actuaron para cambiar su situación."),
], "Chile a mediados del siglo XX")

lista("his", "dictadura", [
 (fuente("Presenté el recurso de amparo al día siguiente. Tres vecinos vieron cuando se lo llevaron. El ministerio contestó que no estaba detenido, y la Corte rechazó el recurso.", "Registro ficticio de un abogado, ambientado en 1975") + "¿Qué problema de la época permite conocer esta fuente?",
  "La falta de protección judicial a las personas detenidas", "La prohibición de que los abogados presentaran recursos", "La negativa de los vecinos a contar lo que habían visto", "La revisión de los recursos de amparo en el Congreso",
  "Había testigos y se presentó el recurso, pero la Corte aceptó la respuesta del gobierno: <b>los tribunales no protegieron al detenido</b>. El Informe Rettig dedicó un capítulo a criticar la actuación de los tribunales en estos casos. El Congreso estaba cerrado desde 1973."),
 ("<b>Portada de un diario autorizado:</b> <i>«Grupos aislados alteran la calma»</i><br><b>Portada de una revista opositora, con cuadros en blanco donde iban las fotos, prohibidas por la autoridad:</b> <i>«Miles protestan por hambre y falta de trabajo»</i><br><b>Portadas ficticias sobre un mismo día, ambientadas en Chile en 1984</b><br>¿Cómo conviene usar estas fuentes para estudiar las protestas?",
  "Compararlas y considerar la censura con que se publicaron", "Usar solo el diario, porque tenía permiso para circular", "Usar solo la revista, porque la autoridad quiso censurarla", "Descartar las dos, porque no coinciden en lo que informan",
  "Que dos fuentes no coincidan no las hace inútiles: la diferencia es información. Hay que <b>compararlas entre sí y pensar en qué condiciones se publicaron</b>. Ser censurada no vuelve exacta a una fuente, y ser autorizada tampoco."),
 ("Entre 1979 y 1982, el gobierno mantuvo el dólar a un precio fijo de $39, y muchas empresas y familias pidieron préstamos en dólares. En junio de 1982 el peso se devaluó, es decir, cada dólar pasó a costar más pesos. ¿Por qué esto agravó la situación de los deudores?",
  "Necesitaban más pesos para pagar la misma deuda en dólares", "Su deuda en dólares bajó, y los bancos dejaron de cobrarles", "Los productos importados se volvieron más baratos para ellos", "Recibían su sueldo en dólares, que ahora valían menos pesos",
  "La deuda estaba en dólares y los ingresos, en pesos. Si el dólar sube, se necesitan <b>más pesos para pagar lo mismo</b>. A esto se sumaron la recesión mundial y la falta de nuevos créditos: por eso la crisis de 1982 tuvo causas externas e internas."),
 ("En un debate escolar sobre la dictadura en Chile (1973–1990) se escuchan cuatro frases. ¿Cuál es un hecho establecido por las comisiones oficiales del Estado, y no una valoración personal?",
  "Agentes del Estado hicieron desaparecer a personas detenidas", "Fue el período más triste de toda la historia de Chile", "Las reformas económicas de esos años fueron admirables", "La gente de entonces debió reaccionar mucho antes",
  "La desaparición de personas detenidas por agentes del Estado fue <b>acreditada con antecedentes por la Comisión Rettig</b>. Las otras frases usan palabras como «más triste», «admirables» o «debió»: son juicios que se pueden discutir, pero no comprobar."),
], "Chile entre 1973 y 1990: fuentes y causas")

lista("his", "transicion", [
 (dos("Los acuerdos permitieron volver a la democracia sin más violencia. Avanzar de a poco fue lo responsable.", "Los acuerdos dejaron en pie reglas que impedían a la mayoría hacer cambios. Avanzar de a poco tuvo un precio muy alto.", "Opiniones ficticias de dos analistas sobre la transición chilena") + "¿Qué afirmación aceptan los dos analistas?",
  "La transición se hizo de forma gradual y con acuerdos", "Los acuerdos perjudicaron el regreso a la democracia", "Las reglas anteriores cambiaron por completo en 1990", "La transición debió hacerse con mucha más rapidez",
  "Los dos parten del mismo hecho, <b>una transición gradual y pactada</b>, y lo valoran de manera opuesta. Antes de comparar opiniones, conviene separar el hecho que comparten del juicio que las divide."),
 (dos("En los últimos años crecieron las exportaciones y bajó la inflación. El modelo funcionó.", "Los sueldos perdieron valor con la crisis de 1982 y la pobreza afecta a gran parte del país. El modelo fracasó.", "Columnas ficticias sobre la economía chilena, ambientadas en 1988") + "¿Por qué los autores llegan a conclusiones opuestas?",
  "Porque evalúan el modelo con indicadores diferentes", "Porque uno habla de Chile, y el otro, de otro país", "Porque uno usa datos, y el otro no entrega razones", "Porque uno escribe en dictadura, y el otro, en democracia",
  "Uno mira exportaciones e inflación; el otro, sueldos y pobreza. Los datos de ambos pueden ser ciertos a la vez: lo que cambia es <b>qué indicador se elige para juzgar</b>. Por eso siempre conviene preguntar qué deja fuera cada evaluación."),
 ("En octubre de 1998, Augusto Pinochet fue detenido en Londres a petición de un juez español que lo investigaba por crímenes como la tortura. En 2000 regresó a Chile, donde también fue investigado. ¿Qué idea, desarrollada desde 1945, ayuda a explicar la detención?",
  "Los crímenes contra la humanidad pueden perseguirse en otros países", "Las antiguas colonias de España siguen sometidas a sus tribunales", "La ONU puede reemplazar a los tribunales de cualquiera de sus miembros", "Los exgobernantes solo pueden ser juzgados fuera de su propio país",
  "Después de Núremberg se fue aceptando que ciertos crímenes ofenden a toda la humanidad y que <b>tribunales de otros países pueden perseguirlos</b> (jurisdicción universal). España no actuó como antigua metrópoli, ni la ONU ordenó la detención."),
 (fuente("Si la gente no se inscribe, ellos ganan sin esfuerzo. Con un apoderado en cada mesa y nuestro propio conteo, podemos ganarles en la votación que ellos mismos fijaron.", "Acta ficticia de una reunión de opositores, ambientada en Chile en 1987") + "¿Qué estrategia política propone este grupo?",
  "Participar en el plebiscito del régimen para derrotarlo", "Llamar a no votar para quitarle valor al plebiscito", "Exigir una nueva constitución antes de inscribirse", "Pedir a otros países que organicen la votación",
  "El plebiscito de 1988 estaba previsto en la Constitución de 1980. El grupo propone <b>usar esa regla del propio régimen</b>, con inscripción y vigilancia de los votos, para ganarle. Otros opositores dudaban, porque temían un fraude o dar legitimidad al régimen."),
], "Transición: estrategias y evaluaciones")

# ================================================================== CIUDADANÍA
lista("his", "democracia", [
 ("En un país ficticio, un plebiscito aprueba con 62% de los votos prohibir que una minoría religiosa se reúna en público. Una autoridad dice: <i>«Ganó la mayoría, así que la medida es democrática»</i>. ¿Qué objeción es coherente con los principios de una democracia actual?",
  "La mayoría no puede anular los derechos básicos de una minoría", "Un plebiscito solo es válido si lo aprueba la población completa", "Una autoridad elegida no puede opinar sobre un plebiscito", "Una minoría debe tener más votos por persona que la mayoría",
  "La democracia combina la regla de la mayoría con el <b>respeto a los derechos de todas las personas</b>. La libertad de culto no se pierde por votación. Si bastara con ganar, cualquier grupo pequeño quedaría desprotegido."),
 (dos("Elegimos concejales para que estudien los problemas. No todos podemos ser expertos en todo.", "La plaza es de todos. Nadie debería decidir a solas qué se hace con ella.", "Opiniones ficticias de dos vecinos sobre la remodelación de una plaza") + "¿Qué propuesta recoge las dos opiniones?",
  "Que el concejo estudie las opciones y los vecinos elijan una", "Que el concejo decida a solas y después avise a los vecinos", "Que los vecinos decidan sin contar con ningún estudio", "Que el gobierno central escoja el diseño de la nueva plaza",
  "La primera opinión valora el trabajo de los representantes, y la segunda, la participación directa. <b>Combinar estudio previo y votación de los vecinos</b> recoge ambas, y es lo que buscan mecanismos como el plebiscito comunal. Las demás propuestas dejan fuera a uno de los dos."),
 ("Un presidente ficticio ganó una elección limpia. Dos años después cierra el canal que lo critica, reemplaza por decreto a los jueces que fallan en su contra y suspende la siguiente elección. Cuando lo cuestionan, responde: <i>«A mí me eligió el pueblo»</i>. ¿Qué enseña este caso sobre la democracia?",
  "Ser elegido no basta, porque el poder también debe tener límites", "Quien gana una elección puede ejercer el poder como le parezca", "Los jueces deben obedecer a quien ganó la última elección", "Las elecciones no aportan nada a la democracia de un país",
  "Una democracia necesita elecciones y además <b>prensa libre, jueces independientes y nuevas elecciones</b> que limiten a quien gobierna. El presidente tuvo un origen democrático, pero dejó de gobernar democráticamente."),
], "Democracia: casos y dilemas")

lista("his", "instituciones", [
 ("En un caso ficticio, un grupo de diputadas y diputados acusa constitucionalmente a un ministro de Estado por no cumplir la ley. La Cámara aprueba la acusación. ¿Qué ocurre después en Chile, y por qué?",
  "El Senado resuelve, para que no juzgue el mismo órgano que acusa", "La Cámara lo destituye, porque representa a la mayoría del país", "El presidente decide, porque los ministros son de su confianza", "La Contraloría resuelve, porque revisa la legalidad de los actos",
  "En la acusación constitucional, la Cámara acusa y <b>el Senado decide como jurado</b>. Repartir la tarea evita que un solo órgano concentre el poder de acusar y castigar. El presidente puede cambiar a sus ministros cuando quiera, pero no resuelve la acusación."),
 ("En un caso ficticio, un servicio público clausura la librería de Rosa sin darle razones. Ella cree que es un acto arbitrario que vulnera su derecho a desarrollar una actividad económica, y quiere que un tribunal actúe rápido. ¿Qué acción corresponde?",
  "Un recurso de protección presentado en la Corte de Apelaciones", "Un recurso de amparo, propio de quien pierde su libertad personal", "Una denuncia en el Ministerio Público por un delito económico", "Un reclamo en la Dirección del Trabajo por despido injustificado",
  "El <b>recurso de protección</b> sirve para que la Corte de Apelaciones restablezca con rapidez ciertos derechos frente a actos ilegales o arbitrarios. El de amparo protege la libertad personal y la seguridad individual, y aquí nadie está detenido."),
 ("Un proyecto de ley comenzó en la Cámara de Diputadas y Diputados, que lo aprobó. Después, el Senado también lo aprobó, pero le cambió dos artículos. ¿Qué paso sigue en Chile?",
  "La Cámara debe votar los cambios que hizo el Senado", "El presidente debe promulgar la versión del Senado", "El Tribunal Constitucional debe elegir una versión", "El proyecto debe archivarse por falta de acuerdo",
  "Las dos cámaras deben aprobar el mismo texto, así que el proyecto <b>vuelve a la cámara donde comenzó</b>, que acepta o rechaza los cambios. Si los rechaza, una comisión mixta de diputados y senadores busca un acuerdo. Solo después interviene el presidente."),
], "Instituciones: casos")

lista("his", "medios", [
 ("Un sitio de noticias publica este gráfico (datos ficticios) con el titular <i>«¡Se dispara el apoyo a la alcaldesa!»</i>." + bar_chart(["Marzo", "Abril"], [50, 52], 53, 1, "Apoyo (%)", "Gráfico de barras con eje vertical de 49 a 53. Marzo, 50; abril, 52", y0=49) + "¿Por qué este gráfico puede engañar a quien lo mira rápido?",
  "Porque el eje no parte de cero y exagera la diferencia", "Porque el apoyo a la alcaldesa bajó entre marzo y abril", "Porque las barras no sirven para mostrar porcentajes", "Porque un gráfico debe incluir los doce meses del año",
  "El apoyo subió solo de 50% a 52%, pero la segunda barra se ve tres veces más alta porque <b>el eje comienza en 49</b>. Antes de creer lo que muestran las barras, lee los números del eje."),
 (fuente("El concejo aprobó ayer la ciclovía por seis votos contra dos. La obra es un capricho de la alcaldesa, y los vecinos merecían algo más útil. Nadie sensato gastaría así el dinero.", "Fragmento de una noticia ficticia") + "¿Qué afirmación es un hecho que se puede comprobar en un documento?",
  "El concejo aprobó la ciclovía por seis votos contra dos", "La ciclovía es un capricho de la alcaldesa de la comuna", "Los vecinos merecían una obra más útil que la ciclovía", "Una persona sensata no gastaría el dinero de esa forma",
  "La votación queda en el <b>acta del concejo</b> y cualquiera puede revisarla. «Capricho», «merecían» y «sensato» expresan juicios de quien escribe. Una noticia puede mezclar hechos y opiniones, y a ti te toca separarlos."),
 ("Un programa de televisión pregunta a sus seguidores en una red social si apoyan una ley. Responden 40.000 cuentas, y 85% la rechaza. El programa informa: <i>«El 85% del país rechaza la ley»</i> (caso ficticio). ¿Cuál es el principal error de esa conclusión?",
  "Quienes siguen el programa y responden no representan a todo el país", "Una encuesta solo es válida cuando responde la población completa", "Un porcentaje no sirve para resumir las opiniones de las personas", "Una consulta por internet siempre entrega resultados inventados",
  "La muestra <b>se eligió sola</b>: contestaron quienes ya siguen el programa y quisieron opinar. Que sean muchas cuentas no corrige el problema. Una encuesta seria tampoco pregunta a todos, pero elige a las personas de modo que representen al conjunto."),
], "Leer los medios con cuidado")

# ================================================================== ECONOMÍA
lista("his", "mercado", [
 ("En un país ficticio, el gobierno fija por ley el precio del arroz muy por debajo del que tenía en el mercado. A los dos meses hay filas, estantes vacíos y reventa a precios altos. ¿Qué explica esta situación?",
  "A ese precio se quiere comprar más de lo que se ofrece", "A ese precio los productores ofrecen mucho más que antes", "El precio fijo hizo que la gente quisiera menos arroz", "El precio legal quedó por sobre el precio de equilibrio",
  "Con un precio máximo bajo, más personas quieren comprar y a los productores les conviene vender menos: <b>la demanda supera a la oferta</b>. La medida buscaba ayudar, pero sin aumentar la oferta aparecen la escasez y el mercado informal."),
 (dos("Con el impuesto, la bebida costará más, la gente tomará menos y habrá menos enfermos.", "Con el impuesto, la bebida costará más, la gente comprará menos y mi negocio ganará menos.", "Opiniones ficticias de una nutricionista y del dueño de un quiosco sobre un impuesto a las bebidas azucaradas") + "¿Qué supuesto económico comparten las dos opiniones?",
  "Si sube el precio, baja la cantidad que se compra", "Si sube el precio, aumenta la cantidad que se compra", "Si hay un impuesto, el precio final no cambia", "Si interviene el Estado, todos los negocios ganan",
  "Una apoya el impuesto y el otro lo lamenta, pero ambos razonan con la <b>ley de la demanda</b>: a mayor precio, menor cantidad comprada. Difieren en qué consecuencia les importa, la salud pública o las ventas."),
 ("En un país ficticio, la inflación está por debajo de la meta, sube el desempleo y las empresas detienen sus proyectos. El banco central decide bajar la tasa de interés. ¿Qué busca con esta medida?",
  "Que los créditos sean más baratos y aumente el gasto", "Que ahorrar sea más atractivo y disminuya el gasto", "Que los precios bajen todavía más en todo el país", "Que las empresas paguen menos impuestos al Estado",
  "Con una tasa más baja, pedir un crédito cuesta menos: familias y empresas <b>consumen e invierten más</b>, y eso ayuda al empleo. Cuando la inflación es alta se hace lo contrario. Los impuestos no los decide el banco central."),
], "Decisiones económicas")

lista("his", "laboral", [
 ("Un joven (caso ficticio) lleva tres meses trabajando en una bodega, con jefe, horario y sueldo. Nunca le entregaron un contrato escrito, y el dueño le dice: <i>«Sin papel firmado, no tienes derechos»</i>. ¿Qué respuesta se ajusta a la ley chilena?",
  "La relación laboral existe igual, y puede hacer una denuncia", "El dueño tiene razón, porque sin contrato escrito no hay derechos", "El joven debe cumplir un año de trabajo para exigir un contrato", "El joven tendría derechos solo si firmó un acuerdo ante notario",
  "Si alguien trabaja bajo las órdenes de otro y recibe un sueldo, <b>hay contrato aunque no esté escrito</b>. Ponerlo por escrito es obligación del empleador, y su falta se puede denunciar en la Dirección del Trabajo. Creer que sin papel no hay derechos es un error muy común."),
 (dos("Ocho horas para trabajar, ocho para descansar y ocho para vivir.", "Con menos horas de trabajo a la semana, por fin podré ver crecer a mi hija.", "Volante ficticio inspirado en las demandas obreras de 1915 y opinión ficticia de una trabajadora en 2023") + "¿Qué continuidad se aprecia entre las dos fuentes?",
  "La demanda de tener tiempo para la vida fuera del trabajo", "La exigencia de recibir el sueldo en dinero y no en fichas", "La falta de leyes que pongan un límite a la jornada laboral", "La cantidad de horas que se trabaja durante cada semana",
  "Entre ambas fuentes hay más de un siglo y muchas leyes, así que la jornada y su regulación cambiaron. Lo que permanece es la <b>demanda de tiempo libre</b> para descansar y estar con la familia. Ninguna de las dos habla de fichas."),
 (fuente("La aplicación dice que soy mi propio jefe. Uso mi bicicleta y elijo los días. Pero ella decide cuánto gano, me pone nota y me bloquea si rechazo pedidos.", "Relato ficticio de un repartidor") + "¿Qué parte del relato sirve para sostener que existe una relación de dependencia?",
  "La aplicación fija el pago y castiga a quien rechaza pedidos", "El repartidor trabaja con una bicicleta que es de su propiedad", "El repartidor elige los días en que se conecta a la aplicación", "La aplicación le asegura al repartidor que es su propio jefe",
  "Hay dependencia cuando alguien trabaja <b>bajo el control de otro</b>, que da instrucciones, evalúa y sanciona. Usar una bicicleta propia y elegir los días apunta a lo contrario, a un trabajo independiente. Lo que la empresa declara no basta: importa cómo se trabaja de verdad."),
], "Trabajo: casos y cambios")

lista("his", "desarrollo", [
 ("Una comuna ficticia con poca agua debe decidir si autoriza una planta que daría 300 empleos, pero que ocuparía el agua subterránea que usan los agricultores. ¿Qué decisión se acerca más al desarrollo sustentable?",
  "Autorizarla si usa agua reciclada y acepta controles públicos", "Autorizarla si paga a los agricultores el agua que pierdan", "Autorizarla si contrata a quienes tengan que dejar de cultivar", "Autorizarla por diez años y medir el daño al final del plazo",
  "El desarrollo sustentable busca <b>equilibrar economía, sociedad y ambiente</b>, sin quitar recursos a las generaciones futuras. Pagarles a los agricultores o contratarlos compensa a las personas, pero el agua se agota igual. Medir el daño a los diez años es llegar tarde."),
 (dos("El clima es de todos. Cada país debe reducir sus emisiones en el mismo porcentaje.", "Ustedes llevan más de un siglo quemando carbón. Nosotros casi no contaminamos, y el mar ya entra en nuestras casas.", "Intervenciones ficticias de los delegados de un país industrializado y de una pequeña isla en una cumbre climática") + "¿En qué se basa la respuesta de la fuente 2?",
  "En que los países tienen distinta responsabilidad en el problema", "En que el cambio climático no afecta a los países más pobres", "En que todos los países han contaminado en la misma medida", "En que reducir las emisiones no sirve para enfrentar el problema",
  "La delegada de la isla recuerda que unos países han emitido mucho más, y durante más tiempo, y que otros sufren los efectos. Es la idea de <b>responsabilidades comunes, pero diferenciadas</b>, presente en los acuerdos climáticos. No niega que haya que reducir: discute quién debe reducir más."),
 ("La tabla muestra la basura que produce una comuna (datos ficticios)." + table(["Año", "Basura total (toneladas)", "Basura reciclada (toneladas)"], [["2015", "1.000", "100"], ["2025", "1.400", "280"]]) + "¿Qué conclusión se obtiene de la tabla?",
  "Se recicla más, pero también aumentó la basura sin reciclar", "Se recicla más y, gracias a eso, bajó la basura sin reciclar", "Se recicla una parte menor de la basura que diez años antes", "Se recicla más de la mitad de la basura que produce la comuna",
  "El reciclaje pasó de 10% a 20% del total. Pero la basura <b>sin reciclar</b> también creció: de 900 a 1.120 toneladas (1.000 − 100 y 1.400 − 280). Reciclar ayuda, pero además hay que producir menos residuos."),
], "Desarrollo y ambiente: casos")

# ================================================================== HABILIDADES
lista("his", "habilidades", [
 ("Una dirigenta escribió en 1995 sus recuerdos de una huelga en la que participó en 1953 (caso ficticio). ¿Qué precaución debe tomar una historiadora al usar ese texto?",
  "Compararlo con otras fuentes, porque los recuerdos cambian", "Descartarlo, porque quien participó en un hecho siempre miente", "Aceptarlo completo, porque quien estuvo allí no se equivoca", "Reemplazarlo por una novela actual sobre la misma huelga",
  "Un testimonio es valioso porque lo escribe alguien que vivió los hechos, pero pasaron 42 años, y lo ocurrido después pudo influir en la memoria. Por eso conviene <b>contrastarlo</b> con diarios, actas o fotos de 1953. Ni creer todo ni descartar todo."),
 ("Un curso reúne causas de la Primera Guerra Mundial: rivalidad entre imperios, carrera armamentista, alianzas militares, nacionalismos y el asesinato del archiduque Francisco Fernando en Sarajevo, en junio de 1914. ¿Qué clasificación es correcta?",
  "El asesinato fue el detonante, y las demás, causas de fondo", "Las alianzas fueron el detonante, y el asesinato, causa de fondo", "El asesinato fue la única causa, y las demás, consecuencias", "La carrera armamentista fue el detonante, y las demás, efectos",
  "Las causas de fondo se acumulan durante años; el <b>detonante</b> es el hecho puntual que hace estallar el conflicto. Sin las alianzas y rivalidades previas, el atentado difícilmente habría provocado una guerra entre tantos países."),
 ("Una estudiante quiere investigar a las mujeres que trabajaban en un puerto chileno. ¿Qué pregunta le permite explicar un cambio histórico a partir de evidencias?",
  "¿Por qué cambiaron sus oficios entre 1900 y 1930?", "¿En qué año se construyó el primer muelle del puerto?", "¿Eran mejores personas que las mujeres de hoy?", "¿Qué pensarían ellas de las redes sociales?",
  "Una buena pregunta de investigación tiene un <b>problema, un período y evidencias posibles</b>. La del muelle se responde con un solo dato, la de «mejores personas» pide un juicio de valor y la de las redes sociales no se puede investigar con fuentes."),
], "Pensar históricamente")

# ================================================================== PLANTILLAS CON DATOS FICTICIOS
@T("his", "economiaxix", 3, 6)
def dependencia_fiscal(r):
    prod = r.choice(["salitre", "cobre", "plata"]); a = r.choice([1865, 1870, 1880, 1885]); b = a + 15; sube = r.random() < .5
    t1, t2 = r.choice([40, 50, 60, 80, 100]), r.choice([60, 80, 100, 120, 150]); p1, p2 = r.choice([20, 25, 30, 35, 40, 45, 50, 55, 60]), r.choice([20, 25, 30, 35, 40, 45, 50, 55, 60])
    if sube: t1, t2 = t2, t1
    s1, s2 = entero(Fr(t1 * p1, 100)), entero(Fr(t2 * p2, 100)); exige((s2 < s1 and p2 >= p1 + 10) if sube else (s2 > s1 and p2 <= p1 - 10)); exige(max(t1, t2) <= 2 * min(t1, t2))
    dif = abs(s2 - s1); exige(dif > 1)
    t = table(["Año", "Ingresos totales del Estado", f"Impuesto a la exportación de {prod}"], [[str(a), str(t1), str(s1)], [str(b), str(t2), str(s2)]])
    si, no = ("Aumentó", "Disminuyó") if sube else ("Disminuyó", "Aumentó")
    return tq("Dependencia de una exportación", f"La tabla muestra los ingresos de un Estado exportador del siglo XIX, en millones de pesos (datos ficticios).{t}¿Qué pasó con la dependencia del Estado respecto de ese impuesto?",
              f"{si}: pasó de {p1}% a {p2}% de los ingresos totales", [f"{no}: el impuesto aportó {dif} millones {'menos' if sube else 'más'} que antes", f"{no}: pasó de {p2}% a {p1}% de los ingresos totales", "Se mantuvo: el impuesto siguió siendo parte de los ingresos"],
              f"La dependencia se mide comparando el impuesto con el total: {s1} de {t1} es {p1}% y {s2} de {t2} es {p2}%. Por eso <b>{si.lower()}</b>, aunque el monto en pesos haya {'bajado' if sube else 'subido'}. Mirar solo el monto lleva a la conclusión contraria.")

@T("his", "democracia", 3, 6)
def participacion(r):
    h1 = r.choice([20, 25, 40, 50]) * 1000; h2 = h1 * r.choice([12, 13, 14, 15, 16]) // 10
    if r.random() < .5: h1, h2 = h2, h1
    p1, p2 = r.sample(range(40, 81, 5), 2); v1, v2 = entero(Fr(h1 * p1, 100)), entero(Fr(h2 * p2, 100)); mas, subio = v2 > v1, p2 > p1
    exige(abs(v2 - v1) >= 500)
    t = table(["Elección", "Personas habilitadas para votar", "Personas que votaron"], [["Primera", fnum(h1), fnum(v1)], ["Segunda", fnum(h2), fnum(v2)]])
    fr = lambda m, s: f"Votaron {'más' if m else 'menos'} personas{', pero' if m != s else ' y'} {'subió' if s else 'bajó'} el porcentaje de participación"
    return tq("Participación electoral", f"La tabla muestra datos de dos elecciones en una comuna ficticia.{t}¿Qué cambió entre la primera y la segunda elección?", fr(mas, subio), [fr(mas, not subio), fr(not mas, subio), fr(not mas, not subio)],
              f"Primera elección: {fnum(v1)} de {fnum(h1)}, es decir, {p1}%. Segunda: {fnum(v2)} de {fnum(h2)}, es decir, {p2}%. <b>{fr(mas, subio)}</b>. La cantidad de votos y el porcentaje no siempre cambian en el mismo sentido, porque también cambia el número de habilitados: hay que calcular los dos.")

@T("his", "instituciones", 3, 6)
def cifra_repartidora(r):
    n = r.choice([4, 5]); v = sorted((r.randrange(6, 61) * 1000 for _ in range(3)), reverse=True); L = ["Lista A", "Lista B", "Lista C"]
    q = sorted(((Fr(v[i], d), i) for i in range(3) for d in range(1, n + 1)), reverse=True); exige(q[n - 1][0] != q[n][0]); exige(len(set(v)) == 3)
    s = [sum(1 for _, i in q[:n] if i == k) for k in range(3)]; tot = sum(v)
    base = [v[k] * n // tot for k in range(3)]; resto = sorted(range(3), key=lambda k: -(v[k] * n % tot))
    for k in resto[:n - sum(base)]: base[k] += 1
    fmt = lambda x: f"A: {x[0]}, B: {x[1]} y C: {x[2]}"; exige(s[0] < n)
    malas = [m for m in ([base] if base != s else []) + [[n, 0, 0], [n - 2, 1, 1], [n - 1, 1, 0], [n - 2, 2, 0], [s[0] - 1, s[1] + 1, s[2]]] if m != s and min(m) >= 0]
    unicas = []; [unicas.append(m) for m in malas if m not in unicas]; exige(len(unicas) >= 3)
    coc = table(["Lista"] + [f"Votos : {d}" for d in range(1, 5)], [[L[k]] + [fnum(Fr(v[k], d), 0) for d in range(1, 5)] for k in range(3)])
    gana = ", ".join(f"{fnum(x, 0)} ({'ABC'[i]})" for x, i in q[:n])
    return tq("Reparto de cargos", f"En Chile, los cargos de diputados de un distrito se reparten primero entre las listas: los votos de cada lista se dividen por 1, 2, 3 y así sucesivamente, y los cargos corresponden a los resultados más altos. Un distrito ficticio elige {n} cargos, y estos son los resultados de las divisiones.{coc}¿Cuántos cargos obtiene cada lista?",
              fmt(s), [fmt(m) for m in unicas[:3]], f"Se buscan los {n} números más altos de toda la tabla: {gana}. Cada uno da un cargo a su lista: <b>{fmt(s)}</b>. Es un sistema proporcional: el número de cargos se acerca al peso de cada lista, y no se los lleva todos la más votada.")

@T("his", "mercado", 3, 6)
def dolar_exportador(r):
    quien, prod = r.choice([("Una agricultora", "cerezas"), ("Un productor", "nueces"), ("Una cooperativa", "arándanos"), ("Un viñatero", "vino")]); q = r.choice([5, 8, 10, 12, 20]) * 1000
    d1 = r.choice([800, 850, 900, 950]); k = r.choice([-80, -50, 50, 80, 100]); d2 = d1 + k; dif = abs(k) * q; sube = k > 0
    v = lambda s, x: f"{'Suben' if s else 'Bajan'} en {money(x)}"
    return tq("Tipo de cambio", f"{quien} exporta {prod} y recibe US$ {fnum(q)} por cada embarque. El dólar pasa de {money(d1)} a {money(d2)} (datos ficticios), y el precio del embarque en dólares no cambia. ¿Qué ocurre con sus ingresos en pesos por cada embarque?",
              v(sube, dif), [v(not sube, dif), v(sube, abs(k)), "No cambian, porque recibe los mismos dólares"],
              f"Antes recibía {fnum(q)} × {money(d1)} = {money(q*d1)}, y ahora, {fnum(q)} × {money(d2)} = {money(q*d2)}. La diferencia es <b>{money(dif)}</b>. {'Un dólar más caro favorece a quien exporta y encarece lo que se importa' if sube else 'Un dólar más barato perjudica a quien exporta y abarata lo que se importa'}. Los {money(abs(k))} son la variación por cada dólar, no por el embarque completo.")

@T("his", "mercado", 3, 6)
def credito_total(r):
    n1, n2 = r.choice([(12, 24), (12, 36), (18, 36), (24, 48)]); c2 = r.randrange(24, 61, 2) * 1000; c1 = r.randrange(40, 111, 5) * 1000; exige(c1 > c2 * 5 // 4 and n1 * c1 < n2 * c2 - 60000)
    monto = r.choice([400, 500, 600, 700, 800, 900, 1000, 1200]) * 1000; exige(monto * 105 // 100 < n1 * c1 < monto * 13 // 10 and n2 * c2 < monto * 17 // 10); dif = n2 * c2 - n1 * c1
    x, y = r.choice([("A", "B"), ("B", "A")]); f = {x: [f"Opción {x}", str(n1), money(c1)], y: [f"Opción {y}", str(n2), money(c2)]}; n = r.choice(["Camila", "Matías", "Javiera", "Tomás"])
    return tq("Comparar créditos", f"{n} necesita un préstamo de {money(monto)} y compara dos ofertas que entregan ese mismo monto (datos ficticios, sin otros cobros).{table(['', 'Número de cuotas', 'Valor de cada cuota'], [f['A'], f['B']])}Puede pagar cualquiera de las dos cuotas y quiere gastar lo menos posible en total. ¿Qué opción le conviene?",
              f"La opción {x}, porque en total paga {money(dif)} menos", [f"La opción {y}, porque su cuota mensual es más baja", f"La opción {y}, porque en total paga {money(dif)} menos", "Cualquiera de las dos, porque el préstamo es el mismo"],
              f"Hay que multiplicar cuotas por valor. Opción {x}: {n1} × {money(c1)} = {money(n1*c1)}. Opción {y}: {n2} × {money(c2)} = {money(n2*c2)}. Le conviene <b>la opción {x}</b>. Una cuota más baja puede salir más cara si se paga durante más meses.")

@T("his", "laboral", 3, 6)
def tasa_desempleo(r):
    F = r.choice([200, 300, 400, 500, 600]); p = r.randrange(5, 16); D = entero(Fr(F * p, 100)); O = F - D; I = entero(Fr(F * r.choice([25, 50, 60]), 100)); tot = F + I
    uno = lambda x: Fr(round(float(x) * 10), 10); z = r.choice(["una región", "una provincia", "una zona minera", "una zona agrícola"])
    t = table(["Población en edad de trabajar", "Personas"], [["Tienen empleo", fnum(O * 1000)], ["No tienen empleo y lo buscan", fnum(D * 1000)], ["No trabajan ni buscan empleo (estudian, jubilaron u otro motivo)", fnum(I * 1000)]])
    return nq("Tasa de desempleo", f"La tabla muestra la situación laboral de {z} (datos ficticios).{t}La tasa de desempleo se calcula sobre la fuerza de trabajo, es decir, quienes tienen empleo o lo buscan. ¿Cuál es la tasa de desempleo?",
              p, [uno(Fr(100 * D, tot)), uno(Fr(100 * (D + I), tot)), uno(Fr(100 * D, O))], f"La fuerza de trabajo es {fnum(O*1000)} + {fnum(D*1000)} = {fnum(F*1000)} personas. La tasa es {fnum(D*1000)} : {fnum(F*1000)} = <b>{p}%</b>. Quienes no buscan empleo no se cuentan: si los sumas al total o a los desempleados, el resultado cambia.", pct, chk=100 - Fr(100 * O, F))

@T("his", "desarrollo", 3, 6)
def emisiones(r):
    a, b = r.sample([5, 8, 10, 20, 25, 40, 50, 80], 2); ea, eb = r.sample([2, 3, 4, 5, 6, 8, 9, 12, 15], 2); ta, tb = a * ea, b * eb; mas, por = ta > tb, ea > eb
    exige(abs(ta - tb) >= 10)
    t = table(["", "Emisiones de CO₂ al año (millones de toneladas)", "Población (millones)"], [["País A", str(ta), str(a)], ["País B", str(tb), str(b)]])
    fr = lambda m, s: f"El país A emite {'más' if m else 'menos'} en total{', pero' if m != s else ' y'} {'más' if s else 'menos'} por habitante"
    return tq("Emisiones por habitante", f"La tabla compara dos países ficticios.{t}¿Qué conclusión se obtiene al comparar el país A con el país B?", fr(mas, por), [fr(mas, not por), fr(not mas, por), fr(not mas, not por)],
              f"En total, A emite {ta} y B emite {tb} millones de toneladas. Por habitante, A emite {ta} : {a} = {ea} toneladas y B, {tb} : {b} = {eb}. <b>{fr(mas, por)}</b>. El total y la cantidad por habitante responden preguntas distintas, y por eso se discuten en las negociaciones climáticas.")

@T("his", "habilidades", 3, 6)
def dato_o_explicacion(r):
    a = r.choice([1920, 1930, 1940]); u = [r.randrange(20, 45, 5)]; c = [r.randrange(80, 121, 5)]
    for _ in range(2): u.append(u[-1] + r.randrange(25, 51, 5)); c.append(c[-1] - r.randrange(5, 21, 5))
    exige(u[1] < c[1] and u[2] > c[2] + 5); an = [a, a + 20, a + 40]
    causa = r.choice(["Muchos campesinos migraron porque los sueldos del campo eran bajos", "Las familias se fueron a la ciudad para que sus hijos estudiaran", "La llegada de máquinas dejó sin trabajo a muchos campesinos", "Las nuevas industrias atrajeron a los campesinos a la ciudad"])
    t = table(["Año", "Población urbana (miles)", "Población rural (miles)"], [[str(an[i]), str(u[i]), str(c[i])] for i in range(3)])
    return tq("Dato o explicación", f"La tabla muestra la población de una provincia ficticia.{t}¿Cuál de estas afirmaciones <b>no</b> se puede comprobar solo con la tabla?", causa,
              ["La población urbana creció más de lo que disminuyó la población rural", f"En {an[1]} todavía vivía más gente en el campo que en la ciudad", "La población total de la provincia aumentó de un registro al siguiente"],
              f"Las otras tres se comprueban con los números: la población urbana creció en {u[2]-u[0]} mil y la rural bajó en {c[0]-c[2]} mil; en {an[1]} había {c[1]} mil personas en el campo y {u[1]} mil en la ciudad, y el total subió de {u[0]+c[0]} a {u[1]+c[1]} y a {u[2]+c[2]} mil. La tabla dice <b>qué cambió, pero no por qué</b>: para explicar la causa hacen falta otras fuentes, como cartas, diarios o estudios.")
