/* Competencia Lectora: explicación ampliada. Cada texto se agrega al final de la parte correspondiente (mismo orden que en d-cl.js):
   un mini texto original con una pregunta resuelta paso a paso y la trampa típica. Clave: "cl:<id del tema>". */
window.EXPLICA = window.EXPLICA || {};
(function(){
const PP=(e,pasos,r)=>`<div class="ex"><span class="ex-l">paso a paso</span><p><b>${e}</b></p><ol class="steps">${pasos.map(s=>`<li>${s}</li>`).join("")}</ol>${r?`<p>Respuesta: <b>${r}</b></p>`:""}</div>`;
const TX=x=>`<p class="key">📄 <i>${x}</i></p>`;
const OJO=x=>`<p class="key"><b>Ojo:</b> ${x}</p>`;
Object.assign(window.EXPLICA,{

"cl:estrategia":[
`${PP("¿Cómo repartir el tiempo en la prueba?",["Calcula el ritmo: 150 minutos ÷ 65 preguntas ≈ 2 minutos y 20 segundos por pregunta, contando la lectura","Si un texto te toma más de 25 minutos, marca lo que te falte y sigue: puedes volver al final","Deja 5 minutos al cierre para revisar que marcaste todo en la hoja"],"unos 20 minutos por texto")}
${OJO("en la PAES no se descuenta por respuesta mala: nunca dejes preguntas en blanco.")}`,
`${TX("(1) Cada verano se repite la escena: playas llenas de botellas. (2) Un estudio de 2024 contó más de 300 plásticos por cada 100 metros de costa. (3) Sin embargo, algunas comunas ya prohibieron las bolsas y la cifra bajó. (4) Por eso, reducir el plástico desde el origen sería la medida más efectiva.")}
${PP("Arma el mapa del texto con 3 a 5 palabras por oración",["(1) problema: basura en playas","(2) dato que lo prueba","(3) contraste: hay soluciones que funcionan","(4) conclusión: reducir desde el origen"],"problema → dato → contraste → conclusión")}
${OJO("subrayar todo es como no subrayar nada. Marca solo conectores, datos y la idea de cada párrafo.")}`,
`${PP("Con el texto anterior: «Según el texto, la cifra de plásticos bajó porque…». ¿Cómo se responde?",["La pregunta dice \"según el texto\": la respuesta está escrita","Busca \"bajó\": oración (3)","Lee qué la causó: algunas comunas prohibieron las bolsas","Elige la alternativa que lo diga con otras palabras"],"algunas comunas prohibieron las bolsas plásticas")}
${OJO("una alternativa puede ser verdadera en el mundo real (\"la gente recicla más\") y aun así ser incorrecta, porque el texto no lo dice.")}`
],

"cl:localizar":[
`${TX("La biblioteca municipal abrirá de lunes a sábado, de 9:00 a 19:00. Los domingos solo funcionará la sala infantil, y únicamente en la mañana.")}
${PP("Según el texto, ¿cuándo se puede ir a la sala infantil un domingo?",["Palabra clave: \"domingo\"","Oración: \"los domingos solo funcionará la sala infantil, y únicamente en la mañana\""],"el domingo en la mañana")}
${OJO("lee la oración completa: el detalle importante (\"únicamente en la mañana\") suele estar al final.")}`,
`${TX("Las especies invasoras desplazan a las nativas porque compiten por el mismo alimento y, en muchos casos, no tienen depredadores naturales en el nuevo territorio.")}
${PP("¿Cuál alternativa parafrasea mejor el texto? A) Las especies nativas atacan a las invasoras. B) Las invasoras prosperan, entre otras razones, porque nadie las caza en su nuevo hábitat.",["A cambia quién hace qué: el texto no dice que las nativas ataquen","B dice lo mismo que \"no tienen depredadores naturales\" con otras palabras"],"B")}
${OJO("desconfía de la alternativa que copia muchas palabras del texto pero cambia el orden o el sujeto.")}`,
`${PP("Texto: \"Algunos expertos recomiendan dormir entre 8 y 10 horas en la adolescencia\". ¿Qué alternativa es una trampa?",["\"Los expertos exigen dormir 10 horas\": exagera (algunos, recomiendan, entre 8 y 10)","\"Todos los adolescentes duermen poco\": agrega información que el texto no da","\"Hay especialistas que sugieren dormir al menos 8 horas\": correcta"],"las dos primeras son trampas")}
${OJO("compara palabra por palabra las cantidades (algunos/todos), la fuerza (recomienda/exige) y los números.")}`
],

"cl:relaciones":[
`${TX("El agua del lago bajó dos metros; por consiguiente, los botes ya no pueden llegar al muelle.")}
${PP("¿Qué relación marca \"por consiguiente\"?",["Primera parte: el agua bajó (lo que pasa primero)","Segunda parte: los botes no llegan (resultado)"],"consecuencia")}
${OJO("\"porque\" introduce la CAUSA y \"por eso\" introduce la CONSECUENCIA: miran en direcciones opuestas.")}`,
`${PP("\"Estudió toda la noche; aun así, no le fue bien.\" ¿Con qué se puede reemplazar \"aun así\"?",["Relación: lo esperado era que le fuera bien → contraste (concesión)","Opciones de la misma familia: sin embargo, no obstante, pese a eso","\"Por lo tanto\" cambiaría el sentido (consecuencia)"],"sin embargo / no obstante")}
${OJO("al reemplazar, lee la oración completa con el nuevo conector: a veces hay que cambiar también la puntuación.")}`,
`${PP("Un texto tiene 3 párrafos: (1) los perros callejeros aumentaron, (2) eso se debe al abandono tras las vacaciones, (3) proponen campañas de tenencia responsable. ¿Qué relación hay entre 2 y 1?",["El párrafo 2 explica por qué ocurre lo del 1","Esa es una relación de causa"],"el 2 da la causa del fenómeno del 1")}
${OJO("la relación entre párrafos casi nunca está escrita con un conector: tienes que deducirla de lo que hace cada uno.")}`
],

"cl:inferencias":[
`${TX("Tomás revisó el reloj por quinta vez, se arregló el cuello de la camisa y volvió a ensayar en voz baja la primera frase que diría.")}
${PP("¿Qué se infiere?",["Pistas: mira el reloj muchas veces, se arregla, ensaya","Todas apuntan a nervios por algo importante que va a ocurrir"],"Tomás está nervioso antes de un encuentro o una presentación")}
${OJO("no se puede inferir con quién se va a reunir ni para qué: el texto no da pistas sobre eso.")}`,
`${TX("La abuela guardaba las cartas en una caja de lata. Cada noche sacaba una, la leía sin anteojos —se las sabía de memoria— y la volvía a guardar.")}
${PP("¿Qué inferencia es local y cuál global?",["Local: lee sin anteojos porque ya conoce el texto de memoria","Global: el texto habla del recuerdo y del cariño por alguien (quizás ausente)"],"local: se sabe las cartas; global: memoria y afecto")}
${OJO("las inferencias globales deben valer para todo el texto, no solo para una frase.")}`,
`${PP("Con el texto de la abuela: ¿se puede inferir que \"quien escribió las cartas murió\"?",["¿Hay una pista que lo sostenga? Solo que relee cartas viejas","Eso es compatible con muchas situaciones (alguien lejos, un amor antiguo)","Es posible, pero no muy probable según el texto"],"no: es una sobreinterpretación")}
${OJO("la alternativa correcta es la más apoyada por el texto, no la más interesante o dramática.")}`
],

"cl:ideaprincipal":[
`${TX("Las bicicletas compartidas reducen el uso del auto en trayectos cortos. En Santiago, además, han hecho que más personas descubran ciclovías que antes no usaban. Su desafío, eso sí, es mantener las bicicletas en buen estado.")}
${PP("¿Cuál es el tema y cuál la idea principal?",["Tema (sin verbo): las bicicletas compartidas","Idea principal: qué se dice → tienen beneficios para la movilidad, aunque enfrentan el desafío del mantenimiento"],"tema: bicicletas compartidas; idea: sus beneficios y un desafío")}
${OJO("el tema es una frase corta; la idea principal es una oración completa que dice algo sobre el tema.")}`,
`${PP("En el texto anterior, ¿la frase \"en Santiago han hecho que más personas descubran ciclovías\" es principal o secundaria?",["Si la quitas, la idea de que reducen el uso del auto sigue en pie","Funciona como un ejemplo o un beneficio adicional"],"secundaria")}
${OJO("la idea principal no siempre está en la primera oración; a veces está al final, como conclusión.")}`,
`${PP("¿Qué título es el más adecuado? A) Las ciclovías de Santiago. B) Bicicletas compartidas: beneficios y desafíos. C) El transporte en Chile.",["A es muy estrecho: solo un detalle","C es muy amplio: el texto no habla de todo el transporte","B cubre todo: beneficios y el desafío del final"],"B")}
${OJO("prueba cada título preguntándote: ¿cubre todos los párrafos y nada más?")}`
],

"cl:funcion":[
`${PP("Un artículo sobre el sueño tiene un párrafo que dice: \"Un estudio con 2.000 estudiantes mostró que quienes dormían menos de 6 horas obtenían peores notas\". ¿Cuál es su función?",["Contiene datos de un estudio","Sirve para respaldar la idea de que dormir poco afecta el rendimiento"],"aportar evidencia")}
${OJO("en las preguntas de función, las alternativas empiezan con verbos (ejemplificar, contrastar, concluir…). Elige el verbo que describe lo que HACE el párrafo, no lo que DICE.")}`,
`${PP("\"La memoria es como un músculo: si no se ejercita, se debilita\". ¿Qué recurso es y para qué se usa?",["Compara la memoria con algo conocido (un músculo)","Ayuda a entender una idea abstracta"],"analogía, para explicar")}
${OJO("una pregunta retórica no espera respuesta: sirve para que el lector reflexione o para introducir el tema.")}`,
`${PP("Un texto sobre el reciclaje incluye una tabla con el porcentaje reciclado por región. ¿Qué función cumple?",["Resume datos numéricos","Permite comparar regiones de un vistazo y respalda lo que dice el texto"],"presentar evidencia de forma ordenada")}
${OJO("los títulos y subtítulos también se preguntan: anticipan el contenido y ordenan el texto.")}`
],

"cl:argumentativos":[
`${TX("Las ciudades deberían ampliar sus áreas verdes. Un parque cercano reduce la temperatura del barrio en verano y, según la OMS, mejora la salud mental de quienes lo visitan.")}
${PP("Identifica la tesis y los argumentos",["Tesis (postura): las ciudades deberían ampliar sus áreas verdes","Argumento 1: reducen la temperatura","Argumento 2 (de autoridad): según la OMS, mejoran la salud mental"],"tesis + dos argumentos")}
${OJO("la tesis suele ser una opinión discutible (alguien podría estar en contra). Un dato aislado no es una tesis.")}`,
`${TX("Algunos dirán que mantener parques es caro. Es verdad que requiere inversión, pero el ahorro en salud y energía la compensa con creces.")}
${PP("¿Qué hace el autor en este fragmento?",["\"Algunos dirán que…\": presenta la postura contraria (contraargumento)","\"Es verdad que…\": concede una parte","\"pero…\": responde (refutación)"],"presenta un contraargumento, concede y refuta")}
${OJO("que el autor mencione una idea no significa que la apoye: fíjate en quién la dice (\"algunos dirán\").")}`,
`${PP("¿Cuál es un hecho y cuál una opinión? (a) \"El parque tiene 3 hectáreas\". (b) \"El parque es el lugar más agradable de la comuna\".",["(a) se puede medir y comprobar → hecho","(b) \"más agradable\" es una valoración → opinión"],"(a) hecho, (b) opinión")}
${OJO("una opinión puede incluir un dato (\"es preocupante que 3 de cada 10…\"); sigue siendo opinión por la valoración \"preocupante\".")}`,
`${PP("\"Si dejamos que los estudiantes usen el celular en el recreo, después lo usarán en clases y nadie aprenderá nada\". ¿Qué falla tiene?",["Supone una cadena de consecuencias cada vez peores sin pruebas","Exagera el resultado final (\"nadie aprenderá nada\")"],"es una falacia de pendiente resbaladiza (y exagera)")}
${OJO("una falacia puede llegar a una conclusión verdadera; lo que falla es el razonamiento, no necesariamente la idea.")}`
],

"cl:literarios":[
`${TX("Nadie supo nunca por qué Elena dejó la casa. Yo la vi salir esa mañana, con su maleta azul, y no me atreví a preguntarle nada.")}
${PP("¿Qué tipo de narrador es?",["Usa primera persona (\"yo la vi\")","Cuenta la historia de otra persona (Elena), no la suya","No sabe lo que Elena piensa"],"narrador testigo")}
${OJO("que el narrador use \"yo\" no lo hace protagonista: hay que ver de quién es la historia.")}`,
`${PP("En un cuento, una niña tímida termina defendiendo a su hermano frente a todo el curso. ¿Qué se puede decir del personaje?",["Rasgo inicial: tímida","Acción final: se atreve a hablar en público","Hay un cambio"],"es un personaje que evoluciona (se vuelve valiente)")}
${OJO("si el relato empieza por el final y luego vuelve atrás, hay retrospección (analepsis): el orden del texto no es el orden de los hechos.")}`,
`${PP("En un cuento, una ventana siempre cerrada se abre al final, cuando el protagonista decide irse de su pueblo. ¿Qué puede simbolizar?",["Objeto concreto: la ventana","Cambia junto con la decisión del personaje","Representa la apertura a algo nuevo"],"la libertad o las nuevas posibilidades")}
${OJO("el tema de un texto literario se expresa con un concepto (la soledad, el paso del tiempo), no resumiendo lo que pasa.")}`
],

"cl:proposito":[
`${PP("¿Cuál es el propósito de este texto? \"¡No te quedes fuera! Inscríbete en el taller de teatro: cupos limitados\".",["Usa imperativos (\"inscríbete\", \"no te quedes\")","Busca que el lector haga algo"],"persuadir (convencer de inscribirse)")}
${OJO("un texto puede informar y persuadir a la vez; la pregunta pide el propósito PRINCIPAL.")}`,
`${TX("Felicitaciones a la empresa: en solo cinco años logró que el río dejara de tener peces.")}
${PP("¿Qué tono tiene?",["\"Felicitaciones\" y \"logró\" son palabras positivas","Pero el hecho (que el río se quede sin peces) es negativo","Dice lo contrario de lo que piensa para criticar"],"irónico (crítico)")}
${OJO("para detectar ironía, compara las palabras con la situación: si no calzan, probablemente es ironía.")}`,
`${PP("\"La obra tiene un elenco talentoso; lamentablemente, el guion no está a su altura\". ¿Qué postura tiene el autor?",["Reconoce algo positivo: el elenco","\"Lamentablemente\" marca una valoración negativa del guion","El peso final está en lo negativo"],"una postura crítica, aunque reconoce un aspecto positivo")}
${OJO("los adverbios como \"lamentablemente\", \"afortunadamente\" o \"sin duda\" son pistas directas de la postura.")}`
],

"cl:aplicar":[
`${PP("Idea de un texto: \"los errores son necesarios para aprender\". ¿Qué situación la ejemplifica mejor?",["Resume la idea en abstracto: equivocarse ayuda a aprender","Busca una situación con un error que lleva a aprender algo","Un estudiante que revisa por qué falló un ensayo y mejora en el siguiente"],"el estudiante que aprende de su ensayo fallado")}
${OJO("descarta las situaciones que solo comparten el tema (\"estudiar\") pero no la idea central (aprender de los errores).")}`,
`${PP("Texto 1: \"el teletrabajo aumenta la productividad\". Texto 2: \"una encuesta mostró que 6 de cada 10 trabajadores se distraen más en casa\". ¿Cómo se relacionan?",["El texto 2 pone en duda lo que afirma el 1","No lo refuta del todo: es una encuesta, no prueba lo contrario para todos"],"el texto 2 cuestiona (contradice parcialmente) al 1")}
${OJO("\"complementar\" es agregar información en la misma línea; \"contradecir\" es plantear algo opuesto.")}`,
`${PP("Un estudio entrevistó a 15 personas de una comuna y concluye que \"los chilenos prefieren el té al café\". ¿Qué problema tiene?",["La muestra es muy pequeña","Es de una sola comuna: no representa a todo Chile"],"generaliza con una muestra insuficiente")}
${OJO("una conclusión válida solo afirma lo que permiten los datos: \"en esa muestra, la mayoría prefirió el té\".")}`,
`${PP("Un gráfico de barras muestra que las horas de lectura semanal fueron 3 en 2022, 2,5 en 2023 y 2 en 2024. ¿Qué afirmación se apoya?",["La tendencia es a la baja","Bajó 1 hora en dos años","No dice por qué bajó"],"la lectura semanal disminuyó entre 2022 y 2024")}
${OJO("revisa dónde parte el eje vertical: si no parte en 0, las diferencias pueden verse más grandes de lo que son.")}`
]
});
})();
