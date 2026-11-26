/* Materia completa de Competencia Lectora (cl): teoría desarrollada, ejemplos resueltos estilo PAES y guías de ejercicios.
   Todos los textos de lectura son originales. Se carga en el navegador; ver MATERIA en main.js. */
window.MATERIA = window.MATERIA || {};
(function(){
const LET="ABCDE";
const TXT=(t,ps)=>`<p class="key">📄 <b>${t}</b></p>`+ps.map((p,i)=>`<p><b>(${i+1})</b> ${p}</p>`).join("");
const ALTS=a=>`<p>${a.map((x,i)=>`${LET[i]}) ${x}`).join("<br>")}</p>`;
const EJ=(enun,alts,pasos,resp)=>`<div class="ex"><span class="ex-l">paso a paso</span><p><b>${enun}</b></p>${alts?ALTS(alts):""}<ol class="steps">${pasos.map(s=>`<li>${s}</li>`).join("")}</ol><p>Respuesta: <b>${resp}</b></p></div>`;
const OJO=x=>`<p class="key"><b>Ojo:</b> ${x}</p>`;
const G=(n,enun,alts,resp,des)=>`<p><b>${n}.</b> ${enun}</p>${alts?ALTS(alts):""}<details><summary>Ver solución</summary><p>Respuesta: <b>${resp}</b></p><p>${des}</p></details>`;
const UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const OL=a=>`<ol>${a.map(x=>`<li>${x}</li>`).join("")}</ol>`;
const TB=(h,rows)=>`<table class="qtable"><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const H4=x=>`<h4>${x}</h4>`;
const NIV=x=>`<p><i>${x}</i></p>`;

/* ======================= ESTRATEGIA ======================= */
const TX_FERIA=TXT("La feria del domingo",[
 `Los domingos, la feria de la avenida se arma antes de que amanezca. A las seis ya hay toldos azules, cajones de tomates apilados y el primer grito de «¡A luca el kilo!». Para muchos vecinos, ir a la feria es más que hacer las compras: es saludar al casero de siempre y enterarse de las novedades del barrio.`,
 `Pero la feria también es un negocio que enfrenta desafíos. Según los propios feriantes, en la última década los supermercados con despacho a domicilio les han quitado clientes, sobre todo entre las familias jóvenes. A eso se suma que muchos puestos dependen de una sola persona, que trabaja más de doce horas los días de feria.`,
 `Algunas ferias han respondido con ideas nuevas: aceptan pago con tarjeta, publican sus precios en redes sociales y organizan ferias nocturnas en verano. En una comuna del sur, por ejemplo, los feriantes crearon un grupo de mensajería donde los vecinos encargan su pedido el sábado y lo retiran el domingo sin hacer fila.`,
 `Quizás el mayor valor de la feria no se mide en pesos. En un tiempo en que comprar se ha vuelto un acto solitario frente a una pantalla, la feria sigue siendo uno de los pocos lugares donde desconocidos conversan, regatean y se ríen juntos.`]);

const TX_SEMILLAS=TXT("Bibliotecas de semillas",[
 `En varias ciudades funcionan bibliotecas de semillas. Operan como una biblioteca común, pero en vez de libros se prestan semillas: la persona se lleva un sobre con semillas de porotos, zapallos o lechugas, las siembra y, al terminar la temporada, devuelve una cantidad parecida de semillas obtenidas de sus propias plantas.`,
 `La idea no es solo ahorrar dinero. Muchas de estas semillas son de variedades locales, cultivadas por generaciones en un mismo valle, que ya no se encuentran en el comercio. Al prestarlas y recibirlas de vuelta, la biblioteca evita que desaparezcan.`,
 `Sin embargo, el sistema tiene un punto débil: depende de que la gente devuelva. Si una temporada es mala, por heladas o sequía, muchos usuarios no logran cosechar semillas y el catálogo se reduce. Por eso, algunas bibliotecas guardan siempre una reserva que nunca se presta.`,
 `Quienes participan dicen que lo más valioso es otra cosa: el intercambio de consejos. Junto con el sobre, cada semilla viaja con una pequeña ficha donde los usuarios anotan cuándo sembraron, cómo regaron y qué resultado obtuvieron.`]);

Object.assign(window.MATERIA,{
"cl:estrategia":{
 add:[
`${H4("Los tipos de texto que te vas a encontrar")}
<p>La prueba mezcla textos <b>literarios</b> y <b>no literarios</b>. Reconocer el tipo en los primeros segundos te dice qué buscar, porque cada tipo tiene preguntas "favoritas":</p>
${TB(["Tipo de texto","Cómo lo reconoces","Qué suelen preguntar"],[
 ["Cuento o fragmento de novela","Hay personajes, acciones, diálogos con raya (—), narrador","Narrador, rasgos y cambios de personajes, inferencias, sentido de un detalle, tema"],
 ["Poema (menos frecuente)","Versos y estrofas, hablante lírico","Actitud del hablante, sentido de una imagen o figura"],
 ["Artículo de divulgación","Explica un fenómeno científico o social con datos y ejemplos","Localizar datos, función de párrafos, relaciones causa-efecto"],
 ["Texto académico o ensayo","Desarrolla una idea con conceptos, citas y razonamientos","Tesis, idea principal, función de una cita, síntesis"],
 ["Columna de opinión / carta al director","Primera persona, postura clara, argumentos","Tesis, argumentos, contraargumentos, hechos y opiniones, propósito"],
 ["Crónica o reportaje","Relato de hechos reales con testimonios y descripciones","Secuencia de hechos, función de testimonios, postura del cronista"],
 ["Texto discontinuo (infografía, tabla, afiche)","Información en recuadros, gráficos, íconos","Leer datos, relacionar imagen y texto, propósito"],
 ["Texto normativo o instructivo","Reglas, pasos, condiciones (\"deberá\", \"se prohíbe\")","Localizar condiciones, excepciones y requisitos"]])}
${H4("Reloj de bolsillo: puntos de control")}
<p>Con 150 minutos y 7 textos, conviene saber en qué minuto deberías ir. Anótalo en la portada del cuadernillo al empezar:</p>
${TB(["Al terminar el texto…","Minutos usados (aprox.)"],[["1","21"],["2","43"],["3","64"],["4","86"],["5","107"],["6","129"],["7","150"]])}
<p>Si vas más de 5 minutos atrasado, no leas todo de nuevo para cada pregunta: confía en tu mapa del margen y vuelve solo al párrafo que la pregunta indica.</p>
${H4("Las 5 preguntas que no cuentan")}
<p>De las 65 preguntas, 60 se usan para tu puntaje y 5 son de prueba (sirven para calibrar futuras pruebas). No sabes cuáles son, así que <b>todas</b> merecen la misma atención. Tampoco te detengas en una pregunta difícil: puede ser justo una de las que no cuentan.</p>
${OJO("el orden de los textos no es obligatorio. Puedes partir por el tipo de texto que te acomoda más y dejar para después el que te cuesta. Lo único importante es marcar bien en la hoja de respuestas el número de cada pregunta.")}`,
`${H4("Prelectura: los paratextos")}
<p>Los <b>paratextos</b> son todo lo que rodea al texto: título, subtítulo, autor, fuente, fecha, imágenes, notas al pie, negritas. Leerlos en 10 a 15 segundos te da el "marco":</p>
${UL([`<b>Título:</b> anticipa el tema y muchas veces la postura ("Celulares en la sala: una regla <i>necesaria</i>" ya dice que el autor está a favor).`,`<b>Fuente:</b> un diario (columna, noticia), una revista científica (divulgación), un libro de cuentos (literario).`,`<b>Fecha:</b> ayuda a entender el contexto ("hace diez años" depende de cuándo se escribió).`,`<b>Notas al pie o glosario:</b> explican palabras difíciles; úsalas, están ahí para ti.`])}
${H4("Lectura con marcas: un código simple")}
<p>No subrayes oraciones completas. Usa un código fijo de pocas marcas:</p>
${TB(["Marca","Qué marca","Ejemplo"],[["Círculo","Conectores","(sin embargo), (por eso), (además)"],["Rectángulo","Datos y cifras","[ 300 plásticos ], [ 2020 ]"],["Signo !","Tesis o idea central","! \"creo que es una de las mejores decisiones\""],["Signo ?","Lo que no entendiste (vuelves si hace falta)","? \"melatonina\""],["Comillas al margen «»","Voces de otros: citas, opiniones ajenas","«los profesores cuentan…»"]])}
${H4("Cómo escribir la idea de cada párrafo")}
<p>La anotación al margen responde "¿qué hace este párrafo?" más que "¿qué dice?". Usa un verbo + tema:</p>
${UL([`"presenta problema: ropa en vertederos"`,`"da ejemplo: Atacama"`,`"contraargumento: celular como herramienta"`,`"concluye: comprar menos"`])}
<p>Así, cuando una pregunta pida la <b>función</b> del párrafo 3 o la <b>relación</b> entre los párrafos 2 y 3, ya tienes media respuesta escrita.</p>
${OJO("si en un cuento no sabes quién habla en un diálogo, detente: casi todas las preguntas literarias dependen de saber quién dice qué y quién narra.")}`,
`${H4("Método de descarte en 4 filtros")}
<p>Para cada alternativa, aplica estos filtros en orden. Basta que falle uno para descartarla:</p>
${OL([`<b>¿Responde lo que se pregunta?</b> Si preguntan una causa y la alternativa da una consecuencia, fuera.`,`<b>¿Lo dice o lo permite el texto?</b> Busca la frase que la respalda.`,`<b>¿Tiene la misma fuerza?</b> Revisa cuantificadores (algunos/todos), modalidad (puede/debe) y tiempo (hizo/hará).`,`<b>¿Es completa?</b> En síntesis, títulos y propósito, la correcta abarca todo, no solo una parte.`])}
${H4("Cuando quedan dos finalistas")}
<p>Compara <b>solo lo que las diferencia</b>. Si A dice "explicar las causas y proponer soluciones" y B dice "explicar las causas", la pregunta es: ¿el texto propone soluciones? Si sí, A; si no, B.</p>
${H4("Preguntas con I, II y III")}
<p>Formato: "¿Cuál(es) de las siguientes afirmaciones es (son) correcta(s)?", con alternativas como "Solo I", "Solo I y II", "I, II y III". Estrategia:</p>
${OL([`Evalúa cada afirmación por separado, como verdadero o falso según el texto.`,`Empieza por la que te parezca más fácil de decidir.`,`Si una es falsa, tacha <b>todas</b> las alternativas que la incluyen. Muchas veces quedan una o dos.`])}
${EJ(`Texto: "Algunas ferias aceptan pago con tarjeta y otras organizan ferias nocturnas". ¿Cuál(es) es (son) correcta(s)? I. Todas las ferias aceptan tarjeta. II. Hay ferias que funcionan de noche. III. El texto menciona ferias que cambiaron su forma de funcionar.`,[`Solo I`,`Solo II`,`Solo II y III`,`I, II y III`],[`I es falsa: el texto dice "algunas", no "todas". Se tachan A y D.`,`II es verdadera: "organizan ferias nocturnas".`,`III es verdadera: aceptar tarjeta y abrir de noche son cambios en su funcionamiento.`,`Entre B y C, como III también es verdadera, queda C.`],`C) Solo II y III`)}
${OJO("la alternativa \"I, II y III\" atrae porque parece la más completa. Elígela solo si de verdad comprobaste las tres.")}`
 ],
 nuevas:[
 {t:"Materia completa: qué evalúa la prueba y cómo se arman los textos",body:`
${H4("1. Las tres habilidades y sus preguntas típicas")}
<p>Cada pregunta de la PAES de Competencia Lectora evalúa una habilidad. Saber cuál es te dice <b>dónde</b> buscar la respuesta:</p>
${TB(["Habilidad","Qué te piden","Cómo empieza la pregunta","Dónde está la respuesta"],[
 ["Localizar","Encontrar información explícita","\"Según el texto…\", \"De acuerdo con el párrafo 2…\", \"¿Qué afirma X sobre…?\"","Escrita en el texto, casi siempre con otras palabras"],
 ["Interpretar","Relacionar ideas, inferir, sintetizar, reconocer funciones, entender lenguaje figurado y vocabulario en contexto","\"Se infiere que…\", \"¿Cuál es la función del párrafo…?\", \"¿Qué relación hay entre…?\", \"La palabra X puede reemplazarse por…\"","No está escrita tal cual: se construye uniendo pistas"],
 ["Evaluar","Juzgar el texto: propósito, postura, validez de los argumentos, suficiencia de datos, aplicación a otra situación","\"¿Cuál es el propósito…?\", \"¿Qué situación ejemplifica…?\", \"¿Qué dato fortalecería…?\"","En la relación entre el texto y algo de afuera (otra situación, otro texto, un criterio)"]])}
${H4("2. Las secuencias o modos del discurso")}
<p>Casi ningún texto es "puro": combina formas de organizar la información. Reconocerlas ayuda en las preguntas de función.</p>
${TB(["Secuencia","Qué hace","Marcas típicas"],[
 ["Narrativa","Cuenta hechos en el tiempo","Verbos en pasado, \"luego\", \"después\", \"cuando\""],
 ["Descriptiva","Muestra cómo es algo o alguien","Adjetivos, verbos \"ser\", \"tener\", \"parecer\""],
 ["Expositiva o explicativa","Informa y explica fenómenos","Definiciones, datos, \"es decir\", \"por ejemplo\", \"esto se debe a\""],
 ["Argumentativa","Defiende una postura","\"Creo que\", \"es necesario\", \"por lo tanto\", contraargumentos"],
 ["Dialogal","Reproduce una conversación","Rayas de diálogo, preguntas y respuestas (entrevistas)"]])}
${H4("3. Estructuras de los textos expositivos")}
<p>Los artículos y textos académicos suelen seguir una de estas estructuras (o varias). Identificarla te da el "esqueleto" del texto:</p>
${UL([`<b>Problema y solución:</b> describe una dificultad y luego propone o muestra salidas ("El precio de la moda rápida").`,`<b>Causa y efecto:</b> explica por qué ocurre algo o qué consecuencias tiene ("El sueño de los adolescentes").`,`<b>Comparación y contraste:</b> muestra semejanzas y diferencias entre dos cosas.`,`<b>Secuencia:</b> etapas de un proceso o hechos en orden (cómo funciona un atrapanieblas).`,`<b>Descripción o enumeración:</b> rasgos o partes de algo, uno tras otro.`])}
${H4("4. Superestructura de los textos más frecuentes")}
${TB(["Texto","Partes habituales"],[
 ["Noticia","Titular, bajada, lead (qué, quién, cuándo, dónde, cómo, por qué), cuerpo en pirámide invertida"],
 ["Columna de opinión","Presentación del tema, tesis, argumentos, contraargumentos y refutación, conclusión"],
 ["Artículo de divulgación","Introducción que engancha, explicación con datos y ejemplos, cierre con proyección o reflexión"],
 ["Cuento","Situación inicial, quiebre o conflicto, desarrollo, clímax, desenlace"],
 ["Reseña o crítica","Presentación de la obra, descripción breve, valoración con argumentos, recomendación"]])}
${H4("5. Vocabulario en contexto")}
<p>Muchas preguntas piden el sentido de una palabra "en el contexto del párrafo". La respuesta no es la definición del diccionario, sino el significado que tiene <b>ahí</b>.</p>
${OL([`Lee la oración completa y la anterior.`,`Tapa la palabra y piensa qué pondrías tú en su lugar.`,`Reemplaza la palabra por cada alternativa y relee: la correcta mantiene el sentido y suena natural.`])}
${EJ(`"Los atrapanieblas no reemplazan a una red de agua potable, pero han permitido abastecer pequeñas crianzas de animales." ¿Qué significa ABASTECER en este contexto?`,[`Proveer de lo necesario`,`Vender`,`Encerrar`,`Alimentar con pasto`],[`Tapo la palabra: "han permitido ___ pequeñas crianzas" de agua.`,`Lo que se hace es darles el agua que necesitan.`,`"Proveer de lo necesario" calza; "alimentar con pasto" es demasiado específico y no tiene que ver con el agua.`],`A) Proveer de lo necesario`)}
${OJO("en vocabulario contextual, la alternativa trampa suele ser otro significado real de la palabra, pero que no corresponde a ese texto. \"Casero\" puede ser \"hecho en casa\", pero en una feria es \"el vendedor de confianza\".")}`},
 {t:"Ejemplos resueltos estilo PAES",body:`
<p>Lee el texto y observa cómo se resuelve cada pregunta aplicando la estrategia completa: tipo de pregunta, volver al texto y descartar.</p>
${TX_FERIA}
${EJ(`1. Según el texto, ¿qué ha provocado que las ferias pierdan clientes en la última década?`,[`La llegada de supermercados con despacho a domicilio`,`El aumento del precio de las verduras`,`La falta de feriantes jóvenes`,`La prohibición de las ferias nocturnas`],[`Tipo: localizar ("según el texto").`,`Palabra clave: "clientes" → párrafo 2: "los supermercados con despacho a domicilio les han quitado clientes".`,`B y D no aparecen en el texto. C mezcla un dato: el texto habla de puestos que dependen de una persona, no de falta de jóvenes.`],`A`)}
${EJ(`2. En el contexto del párrafo 1, la palabra CASERO se refiere a:`,[`Un vendedor habitual con quien se tiene confianza`,`Un producto hecho en casa`,`El dueño de la casa donde se vive`,`Un vecino que no sale de su casa`],[`Tipo: vocabulario en contexto.`,`La oración: "saludar al casero de siempre". "De siempre" indica alguien conocido, y estamos en una feria.`,`B y C son significados reales de la palabra, pero no calzan en este contexto.`],`A`)}
${EJ(`3. ¿Cuál es la función del párrafo 3?`,[`Mostrar cómo algunas ferias se han adaptado a las dificultades descritas, con un ejemplo concreto`,`Explicar por qué los supermercados son más convenientes`,`Concluir que la feria tiene un valor que no es económico`,`Describir el ambiente de la feria en la mañana`],[`Tipo: función (interpretar). Anotación al margen: "respuestas: tarjeta, redes, ferias nocturnas + ejemplo comuna del sur".`,`Párrafo 2 = problemas; párrafo 3 = respuestas a esos problemas.`,`C es la función del párrafo 4 y D la del párrafo 1: son "verdaderas pero no responden".`],`A`)}
${EJ(`4. A partir del párrafo 4, se infiere que el autor considera que:`,[`Comprar por internet reduce el contacto entre las personas`,`Los supermercados deberían desaparecer`,`Las ferias son más baratas que los supermercados`,`Nadie conversa en los supermercados`],[`Tipo: inferencia.`,`Pista: "comprar se ha vuelto un acto solitario frente a una pantalla".`,`B es exagerada (el autor no pide eso). C no se menciona. D exagera con "nadie".`],`A`)}
${EJ(`5. ¿Cuál(es) de las siguientes afirmaciones es (son) correcta(s) según el texto? I. Todas las ferias aceptan pago con tarjeta. II. En una comuna, los vecinos pueden encargar su pedido antes del día de feria. III. El autor valora la feria como un espacio de encuentro social.`,[`Solo II`,`Solo I y II`,`Solo II y III`,`I, II y III`],[`I: el texto dice "algunas ferias", no todas → falsa. Se tachan B y D.`,`II: "encargan su pedido el sábado y lo retiran el domingo" → verdadera.`,`III: "desconocidos conversan, regatean y se ríen juntos" → verdadera.`],`C) Solo II y III`)}`},
 {t:"Guía de ejercicios",body:`
<p>Los ejercicios 1 a 3 practican la estrategia; del 4 al 10 se trabaja con el texto. Intenta cada uno antes de abrir la solución.</p>
${G(1,`Llevas 70 minutos de prueba y terminaste 3 textos. Según el ritmo recomendado, ¿cómo vas?`,[`Unos 6 minutos atrasado: conviene acelerar un poco`,`Muy adelantado: puedes releer todo`,`Exactamente a tiempo`,`Tan atrasado que conviene dejar un texto en blanco`],`A`,`Tres textos a unos 21 minutos cada uno son unos 64 minutos. Llevas 70: vas alrededor de 6 minutos atrasado. No es grave; basta con apoyarte más en tu mapa del margen. Nunca conviene dejar preguntas en blanco.`)}
${G(2,`Te quedan 2 minutos y 4 preguntas sin responder. ¿Qué haces?`,[`Marco en todas la alternativa que me parezca más probable`,`Las dejo en blanco para no perder puntos`,`Respondo solo una con cuidado`,`Marco todas con la letra A sin leer`],`A`,`No hay descuento por respuesta incorrecta, así que dejar en blanco es perder la posibilidad de sumar. Lo mejor es leer rápido y marcar la más probable; si no alcanzas, marca igual.`)}
${TX_SEMILLAS}
${G(3,`¿Qué anotación al margen resume mejor la función del párrafo 3?`,[`"punto débil: depende de devoluciones + solución: reserva"`,`"ejemplos de semillas"`,`"conclusión: intercambio de consejos"`,`"definición de biblioteca de semillas"`],`A`,`El párrafo empieza con "Sin embargo, el sistema tiene un punto débil" y termina con "Por eso, algunas bibliotecas guardan una reserva": problema y respuesta. B y D corresponden al párrafo 1 y C al 4.`)}
${G(4,`Según el texto, ¿qué debe hacer una persona al terminar la temporada?`,[`Pagar una cuota por el préstamo`,`Devolver una cantidad parecida de semillas de sus propias plantas`,`Devolver el mismo sobre sin abrir`,`Entregar parte de su cosecha de verduras`],`B`,`Párrafo 1: "devuelve una cantidad parecida de semillas obtenidas de sus propias plantas". D confunde semillas con verduras.`)}
${G(5,`¿Cuál de las siguientes causas de una mala temporada NO se menciona en el texto?`,[`Las heladas`,`La sequía`,`Las plagas de insectos`,`Ninguna; todas se mencionan`],`C`,`El párrafo 3 nombra "heladas o sequía". Las plagas no aparecen.`)}
${G(6,`En el párrafo 3, el conector "Sin embargo" establece una relación de:`,[`Causa`,`Contraste entre los beneficios descritos y una debilidad del sistema`,`Ejemplificación`,`Conclusión`],`B`,`Los párrafos 1 y 2 presentan ventajas; el 3 introduce una debilidad. Oponer lo positivo a lo negativo es contraste.`)}
${G(7,`¿Por qué, según el párrafo 2, la biblioteca ayuda a que ciertas variedades no desaparezcan?`,[`Porque las vende a bajo precio en el comercio`,`Porque esas variedades ya no se encuentran en el comercio y la biblioteca las mantiene circulando`,`Porque las guarda congeladas`,`Porque solo presta semillas importadas`],`B`,`El texto dice que son variedades "que ya no se encuentran en el comercio" y que "al prestarlas y recibirlas de vuelta" la biblioteca evita que desaparezcan. Si nadie las siembra, se pierden.`)}
${G(8,`En el contexto del párrafo 3, la palabra CATÁLOGO puede reemplazarse por:`,[`Revista`,`Lista de precios`,`Conjunto de semillas disponibles`,`Ficha de cultivo`],`C`,`"El catálogo se reduce" porque hay menos semillas devueltas: se refiere a lo que la biblioteca tiene para prestar. "Revista" y "lista de precios" son otros usos de la palabra que no calzan.`)}
${G(9,`¿Cuál es el propósito principal del texto?`,[`Convencer al lector de que deje de comprar semillas`,`Informar sobre el funcionamiento, el valor y las limitaciones de las bibliotecas de semillas`,`Narrar la historia de un agricultor`,`Criticar a quienes no devuelven las semillas`],`B`,`El texto explica cómo funcionan (1), su valor (2 y 4) y su debilidad (3). A exagera; D toma solo una parte y le agrega una crítica que el texto no hace.`)}
${G(10,`¿Cuál(es) de las siguientes afirmaciones es (son) correcta(s)? I. Todas las semillas prestadas son de variedades locales. II. Los usuarios registran información sobre cómo cultivaron. III. Algunas bibliotecas mantienen semillas que no se prestan.`,[`Solo I`,`Solo II`,`Solo II y III`,`I, II y III`],`C`,`I es falsa: el texto dice "muchas de estas semillas", no todas. II es verdadera (la ficha del párrafo 4). III es verdadera ("guardan siempre una reserva que nunca se presta").`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Qué pasa","Cómo evitarlo"],[
 ["Leer las preguntas antes del texto y \"cazar\" respuestas","Pierdes el sentido global y fallas en función, propósito e inferencias","Lee el texto completo una vez con tu mapa; después las preguntas"],
 ["Quedarse pegado en una pregunta","Pierdes minutos que valen varias preguntas fáciles","Si pasan 3 minutos, marca la más probable, anota el número y sigue"],
 ["Responder con conocimiento propio","Eliges algo cierto en la vida, pero no en el texto","Pregúntate siempre: ¿qué frase del texto lo respalda?"],
 ["No leer la pregunta completa","Se te escapan un \"NO\", un \"principalmente\" o un número de párrafo","Encierra las palabras clave de la pregunta"],
 ["Elegir la primera alternativa que \"suena bien\"","Muchas incorrectas son verdaderas pero no responden","Lee las cuatro alternativas antes de decidir"],
 ["Equivocarse al traspasar a la hoja","Una pregunta corrida arruina todas las siguientes","Traspasa por bloques al terminar cada texto y revisa el número"]])}
${OJO("las palabras \"principalmente\", \"fundamentalmente\" o \"principal\" en la pregunta indican que más de una alternativa puede tener algo de verdad. Busca la que abarca más del texto o la que es central, no una secundaria.")}`}
 ]},

/* ======================= LOCALIZAR ======================= */
"cl:localizar":{
 add:[
`${H4("Las formas que toma una pregunta de localizar")}
${TB(["Tipo","Ejemplo de pregunta","Qué buscar"],[
 ["Dato puntual","¿Cuántas horas recomiendan…?","Un número, un nombre, una fecha"],
 ["Quién / dónde / cuándo","¿Quién puede solicitar…?","El sujeto de la acción, no solo la acción"],
 ["Enumeración","¿Qué funciones cumplen los humedales?","Listas separadas por comas o por \"además\", \"también\""],
 ["Secuencia","¿Qué ocurre después de que la niebla atraviesa la malla?","Orden de pasos (primero, luego, finalmente)"],
 ["Según una voz citada","Según los feriantes, ¿qué…?","Lo que dice esa fuente, no lo que opina el autor"],
 ["Condición o excepción","¿En qué caso…?","\"Si\", \"salvo\", \"excepto\", \"solo cuando\""]])}
${H4("Información dispersa")}
<p>A veces la respuesta exige juntar dos datos de lugares distintos. Ejemplo: un texto dice en el párrafo 1 que la piscina cuesta $2.500 y en el párrafo 3 que los niños pagan la mitad. La pregunta "¿cuánto paga un niño?" exige integrar ambos: $1.250. Sigue siendo localizar, porque todo está escrito.</p>
${H4("Localizar en textos discontinuos")}
<p>En tablas, infografías y gráficos: lee primero el título, luego los encabezados de filas y columnas (o los ejes), y recién ahí busca el cruce que te piden. Fíjate en la <b>unidad</b> (miles, porcentaje, kilómetros).</p>
${OJO("en \"según X\", X puede ser el autor, un experto citado o un personaje. Si la pregunta dice \"según los investigadores\", una alternativa que dice lo que opina el autor es incorrecta aunque esté en el texto.")}`,
`${H4("Las 6 maneras de parafrasear")}
<p>Las alternativas correctas de localizar casi nunca copian el texto. Conocer cómo se transforma una oración te ayuda a reconocerla:</p>
${TB(["Técnica","Texto original","Paráfrasis"],[
 ["Sinónimos","Las abejas transportan el polen","Las abejas llevan el polen"],
 ["Nominalización (verbo → sustantivo)","Las colonias disminuyeron","La disminución de las colonias"],
 ["Cambio de voz (activa ↔ pasiva)","Los municipios solicitan la declaración","La declaración es solicitada por los municipios"],
 ["Generalización","Manzanas, paltas y cerezas producen menos","Varios cultivos frutales rinden menos"],
 ["Negación del contrario","Los humedales fueron vistos como terrenos inútiles","No se les reconocía valor"],
 ["Cambio de orden (causa-efecto)","Como duran poco, se desechan rápido","Se desechan rápido debido a su poca duración"]])}
${H4("Prueba de la paráfrasis correcta")}
${OL([`¿Mantiene el mismo sujeto (quién hace)?`,`¿Mantiene la misma acción y el mismo objeto?`,`¿Mantiene la misma fuerza (cantidad, certeza, tiempo)?`,`¿No agrega nada que el texto no dice?`])}
<p>Si cumple los cuatro, es una paráfrasis fiel.</p>
${OJO("la generalización es válida solo si no cambia el sentido: \"manzanas y paltas\" → \"frutas\" está bien; \"manzanas y paltas\" → \"todos los alimentos\" exagera.")}`,
`${H4("Catálogo completo de trampas de localizar")}
${TB(["Trampa","Texto","Alternativa trampa"],[
 ["Cuantificador","Algunos colegios retrasaron la jornada","Los colegios retrasaron la jornada"],
 ["Modalidad (posible → obligatorio)","La ley permite solicitar","La ley obliga a solicitar"],
 ["Tiempo verbal","Se investiga la causa","Se descubrió la causa"],
 ["Sujeto cambiado","Las organizaciones ofrecen recorridos; los municipios solicitan","Las organizaciones solicitan"],
 ["Causa ↔ consecuencia invertida","El sueño llega tarde, por eso duermen poco","Duermen poco, por eso el sueño llega tarde"],
 ["Grado","Reduce las inundaciones","Elimina las inundaciones"],
 ["Información agregada","Filtran contaminantes","Filtran contaminantes y producen agua potable"],
 ["Voz del autor ↔ voz citada","Según los feriantes, perdieron clientes","El autor demuestra que perdieron clientes"]])}
${H4("Preguntas con excepción")}
<p>Además de "¿cuál NO se menciona?", aparecen "¿cuál de las siguientes afirmaciones es FALSA según el texto?" y "todas las siguientes se mencionan, EXCEPTO". Método: pon un visto (✓) junto a cada alternativa que encuentres en el texto, anotando el número de párrafo. La que queda sin visto es la respuesta.</p>
${OJO("en las preguntas de excepción, las tres alternativas \"incorrectas\" son justamente las verdaderas. Es fácil confundirse y marcar una verdadera por costumbre. Antes de marcar, relee la pregunta.")}`
 ],
 nuevas:[]
}
});

const TX_NIEBLA=TXT("Agua que viene de la niebla",[
 `En la costa del norte de Chile, donde casi nunca llueve, hay mañanas en que una niebla espesa cubre los cerros. Los habitantes la llaman camanchaca. Aunque parece apenas una nube baja, transporta millones de gotas diminutas de agua.`,
 `Para aprovecharla se usan los atrapanieblas: grandes paneles de malla instalados en lo alto de los cerros, perpendiculares al viento. Cuando la niebla atraviesa la malla, las gotas chocan con los hilos, se juntan y escurren hacia una canaleta que las conduce a un estanque.`,
 `La cantidad de agua obtenida varía mucho según el lugar y la época del año. En los sitios mejor ubicados, un panel puede reunir varios litros por metro cuadrado en un solo día; en otros, casi nada. Por eso, antes de instalar un sistema, los equipos miden la niebla durante meses.`,
 `Los atrapanieblas no reemplazan a una red de agua potable, pero han permitido regar huertos, abastecer pequeñas crianzas de animales y apoyar emprendimientos en zonas donde antes el agua debía llegar en camiones.`]);

const TX_PISCINA=TXT("Reglamento de uso: piscina municipal, temporada de verano",[
 `La piscina funcionará entre el 2 de enero y el 28 de febrero, de martes a domingo, de 11:00 a 19:30. Los lunes permanecerá cerrada por limpieza, salvo cuando sea feriado; en ese caso, el cierre se trasladará al día hábil siguiente.`,
 `La entrada general cuesta $2.500. Los niños menores de 12 años y las personas mayores de 65 pagan la mitad. Los menores de 5 años no pagan, pero deben ingresar acompañados por un adulto responsable.`,
 `Antes de entrar al agua es obligatorio ducharse y usar gorra de baño. No se permite ingresar con alimentos ni envases de vidrio; sí se pueden traer botellas plásticas con agua.`,
 `Los menores de 14 años solo podrán usar la piscina honda si acreditan saber nadar ante el salvavidas de turno. Quienes no lo acrediten podrán usar la piscina baja.`]);

window.MATERIA["cl:localizar"].nuevas=[
 {t:"Materia completa: localizar, parafrasear y entender palabras en contexto",body:`
${H4("1. Qué significa \"información explícita\"")}
<p>Es la que está <b>dicha</b> en el texto: no hay que deducirla. La dificultad no está en entenderla, sino en <b>encontrarla rápido</b> y en <b>reconocerla</b> cuando la alternativa la dice con otras palabras. Por eso localizar exige dos cosas: un buen mapa del texto y ojo fino para comparar.</p>
${H4("2. El método en 4 pasos")}
${OL([`<b>Palabra clave:</b> subraya en la pregunta el sustantivo o verbo más específico ("canaleta", "declarado urbano", "feriado"). Evita palabras genéricas como "texto" o "importante".`,`<b>Ubicación:</b> usa tu mapa del margen para ir al párrafo. Si la palabra no aparece igual, busca un sinónimo o una palabra de la misma familia.`,`<b>Lectura ampliada:</b> lee la oración completa, la anterior y la siguiente. Las condiciones y excepciones suelen estar después de una coma o un punto y coma.`,`<b>Comparación:</b> contrasta cada alternativa con la oración: sujeto, acción, objeto, cantidad, tiempo.`])}
${H4("3. Información explícita vs. inferida: la frontera")}
${TB(["Enunciado del texto","¿Explícito?","¿Por qué?"],[
 ["\"Los lunes permanecerá cerrada por limpieza\" → la piscina cierra los lunes","Sí","Está escrito"],
 ["→ El personal limpia la piscina los lunes","Sí (paráfrasis)","Se dice que cierra \"por limpieza\""],
 ["→ La piscina se ensucia mucho durante la semana","No (inferencia)","Es razonable, pero no está escrito"],
 ["→ El agua se cambia cada lunes","No (invención)","El texto no da ese dato"]])}
${H4("4. Vocabulario contextual a fondo")}
<p>La PAES pregunta por palabras que tienen varios significados (<b>polisemia</b>) o que se usan en un sentido particular. Hay tres casos frecuentes:</p>
${UL([`<b>Palabra polisémica:</b> "conduce" puede ser manejar un auto o llevar algo hacia un lugar. En "una canaleta que las conduce a un estanque", es <i>lleva</i>.`,`<b>Palabra en sentido figurado:</b> "la esponja de la ciudad" no es una esponja de cocina: es algo que absorbe agua.`,`<b>Palabra técnica explicada en el texto:</b> el propio texto da la definición ("camanchaca", "melatonina, la hormona que induce el sueño"). Úsala.`])}
<p>Recursos del texto que te ayudan a descifrar una palabra:</p>
${TB(["Pista","Ejemplo"],[
 ["Definición directa","\"la camanchaca, una niebla espesa\""],
 ["Aposición entre comas","\"la melatonina, la hormona que induce el sueño,\""],
 ["Reformulación (es decir, o sea)","\"son perpendiculares al viento, es decir, forman un ángulo recto con él\""],
 ["Contraste","\"no era tímido, sino locuaz\" → locuaz es lo contrario de tímido: que habla mucho"],
 ["Ejemplo","\"cultivos como manzanas y paltas\" → \"cultivo\" = lo que se siembra y cosecha"]])}
${EJ(`"Quienes no lo acrediten podrán usar la piscina baja." ¿Qué palabra reemplaza mejor a ACREDITEN?`,[`Demuestren`,`Paguen`,`Crean`,`Pidan`],[`Contexto: los menores de 14 deben "acreditar saber nadar ante el salvavidas".`,`Ante el salvavidas no se paga ni se pide: se muestra que se sabe nadar.`,`"Crean" se parece por la raíz (crédito, creer), pero no calza.`],`A) Demuestren`)}
${H4("5. Cuantificadores y modalizadores: el detalle que decide")}
${TB(["Familia","Débil → fuerte"],[
 ["Cantidad","ninguno · pocos · algunos · varios · muchos · la mayoría · casi todos · todos"],
 ["Frecuencia","nunca · rara vez · a veces · a menudo · casi siempre · siempre"],
 ["Certeza","es posible · podría · probablemente · seguramente · sin duda · es un hecho"],
 ["Obligación","se permite · se recomienda · se debe · es obligatorio · se prohíbe"]])}
<p>Una alternativa correcta conserva el <b>mismo escalón</b> que el texto. Subir o bajar un escalón la vuelve incorrecta.</p>`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_NIEBLA}
${EJ(`1. Según el texto, ¿dónde se instalan los atrapanieblas?`,[`En lo alto de los cerros, perpendiculares al viento`,`En la orilla del mar, junto a los estanques`,`Sobre los techos de las casas`,`En el interior de los valles`],[`Palabra clave: "instalados" → párrafo 2.`,`"Instalados en lo alto de los cerros, perpendiculares al viento".`,`B mezcla: el estanque existe, pero no dice que esté en la orilla del mar ni que ahí se instalen los paneles.`],`A`)}
${EJ(`2. ¿Cuál alternativa expresa con otras palabras el proceso descrito en el párrafo 2?`,[`Las gotas se acumulan en la malla y bajan hacia un conducto que las lleva a un depósito`,`El viento empuja la niebla directamente al estanque`,`La malla calienta la niebla hasta convertirla en lluvia`,`Las gotas se evaporan al tocar los hilos`],[`Original: "chocan con los hilos, se juntan y escurren hacia una canaleta que las conduce a un estanque".`,`A: chocan y se juntan = se acumulan; escurren = bajan; canaleta = conducto; estanque = depósito. Mantiene todo.`,`B se salta la malla; C y D inventan procesos que el texto no menciona.`],`A`)}
${EJ(`3. Según el párrafo 3, ¿qué se puede afirmar sobre la cantidad de agua que reúne un panel?`,[`Depende del lugar y de la época del año`,`Cada panel reúne varios litros diarios en cualquier lugar`,`Es siempre insuficiente`,`Es la misma durante todo el año`],[`Párrafo 3: "varía mucho según el lugar y la época del año".`,`B es la trampa típica: toma un dato real ("varios litros") pero quita la condición ("en los sitios mejor ubicados") y lo generaliza ("en cualquier lugar").`,`C exagera ("siempre") y D contradice el texto.`],`A`)}
${EJ(`4. ¿Cuál de los siguientes usos del agua de niebla NO se menciona en el texto?`,[`Abastecer de agua potable a ciudades completas`,`Regar huertos`,`Abastecer crianzas de animales`,`Apoyar emprendimientos`],[`Marca con ✓ lo que aparece en el párrafo 4: regar huertos ✓, crianzas ✓, emprendimientos ✓.`,`El texto dice lo contrario de A: "no reemplazan a una red de agua potable".`],`A`)}
${EJ(`5. Según el texto, ¿por qué los equipos miden la niebla durante meses antes de instalar un sistema?`,[`Porque la cantidad de agua cambia mucho de un lugar y de una época a otra`,`Porque la ley lo exige`,`Porque la malla demora meses en fabricarse`,`Porque la niebla solo aparece cada varios meses`],[`El párrafo 3 empieza con la variación y sigue con "Por eso… miden la niebla durante meses".`,`"Por eso" conecta la causa (la variación) con la medida. La respuesta integra las dos oraciones.`,`B, C y D no aparecen en el texto.`],`A`)}
${EJ(`6. En el contexto del párrafo 1, la palabra DIMINUTAS significa:`,[`Muy pequeñas`,`Escasas`,`Frías`,`Invisibles`],[`"Millones de gotas diminutas": se habla del tamaño de las gotas.`,`"Escasas" contradice "millones". "Invisibles" va más allá de lo que dice.`],`A`)}`},
 {t:"Guía de ejercicios",body:`
<p>Texto normativo, como los reglamentos o bases de concursos que a veces aparecen en la prueba. Fíjate bien en las condiciones y excepciones.</p>
${TX_PISCINA}
${G(1,`Según el reglamento, ¿qué día de la semana cierra normalmente la piscina?`,[`Domingo`,`Lunes`,`Martes`,`Sábado`],`B`,`Párrafo 1: funciona "de martes a domingo" y "los lunes permanecerá cerrada por limpieza".`)}
${G(2,`Si un lunes es feriado, ¿qué día cierra la piscina esa semana?`,[`Ese mismo lunes`,`No cierra esa semana`,`El martes, día hábil siguiente`,`El domingo anterior`],`C`,`"Salvo cuando sea feriado; en ese caso, el cierre se trasladará al día hábil siguiente". Después de un lunes feriado, el día hábil siguiente es el martes.`)}
${G(3,`¿Cuánto paga un niño de 10 años?`,[`$2.500`,`$1.250`,`Nada`,`$1.000`],`B`,`Los menores de 12 pagan la mitad de $2.500, es decir, $1.250. Hay que integrar dos datos del párrafo 2.`)}
${G(4,`Una familia formada por dos adultos de 40 años, un niño de 8 y una niña de 3 va a la piscina. ¿Cuánto paga en total?`,[`$5.000`,`$6.250`,`$7.500`,`$8.750`],`B`,`Adultos: 2 × $2.500 = $5.000. Niño de 8: $1.250. Niña de 3: no paga (menor de 5). Total: $6.250.`)}
${G(5,`Según el párrafo 3, ¿qué SÍ se puede llevar a la piscina?`,[`Sándwiches envueltos`,`Una botella de vidrio con jugo`,`Una botella plástica con agua`,`Frutas picadas`],`C`,`"No se permite ingresar con alimentos ni envases de vidrio; sí se pueden traer botellas plásticas con agua". A y D son alimentos; B es vidrio.`)}
${G(6,`¿Cuál de los siguientes requisitos NO aparece en el reglamento?`,[`Ducharse antes de entrar al agua`,`Usar gorra de baño`,`Presentar un certificado médico`,`Que los menores de 5 años entren acompañados`],`C`,`Ducharse y la gorra están en el párrafo 3; el acompañamiento, en el 2. El certificado médico no se menciona.`)}
${G(7,`Benjamín tiene 13 años y no logra demostrar al salvavidas que sabe nadar. Según el reglamento:`,[`No puede entrar a ninguna piscina`,`Puede usar la piscina baja`,`Puede usar la honda si va con un adulto`,`Debe pagar entrada general`],`B`,`Párrafo 4: "Quienes no lo acrediten podrán usar la piscina baja". C inventa una condición que no existe.`)}
${G(8,`¿Cuál de las siguientes afirmaciones es correcta según el reglamento?`,[`Los menores de 14 años tienen prohibido usar la piscina honda`,`Los menores de 14 años pueden usar la piscina honda si demuestran que saben nadar`,`Solo los adultos pueden usar la piscina honda`,`Todos deben acreditar saber nadar`],`B`,`A es la trampa: elimina la condición ("solo… si acreditan"). La norma no prohíbe, condiciona. C y D generalizan algo que el texto no dice.`)}
${G(9,`¿Cuánto paga una persona de 70 años?`,[`$2.500`,`Nada`,`$1.250`,`$625`],`C`,`Las personas mayores de 65 pagan la mitad: $1.250.`)}
${G(10,`En el contexto del párrafo 4, ACREDITAN significa:`,[`Creen`,`Demuestran`,`Pagan`,`Solicitan`],`B`,`Se acredita "ante el salvavidas" que se sabe nadar: se demuestra. "Creen" solo se parece por la raíz.`)}
${G(11,`¿Cuál alternativa parafrasea mejor la primera oración del párrafo 3?`,[`Es recomendable ducharse y usar gorra antes de nadar`,`Para entrar al agua hay que ducharse y ponerse gorra de baño`,`Quien no se duche no podrá entrar al recinto`,`La gorra es obligatoria solo en la piscina honda`],`B`,`El texto dice "es obligatorio": A baja la fuerza (recomendable); C cambia el agua por "el recinto"; D inventa una restricción.`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Ejemplo","Corrección"],[
 ["Quitar una condición","Texto: \"pueden usar la honda si acreditan\". Elegir: \"no pueden usar la honda\"","Las normas con \"solo si\", \"salvo\" o \"excepto\" tienen dos partes: léelas juntas"],
 ["Quedarse con un dato sin su contexto","\"Varios litros por metro cuadrado\" → creer que pasa en todos lados","Revisa a qué casos se refiere el dato (\"en los sitios mejor ubicados\")"],
 ["Elegir la alternativa con más palabras del texto","Copia \"canaleta\" y \"estanque\" pero cambia el proceso","Compara el sentido, no las palabras"],
 ["Confundir voces","Atribuir al autor lo que dicen \"los feriantes\"","Fíjate en \"según\", \"afirman\", \"señala\""],
 ["Calcular mal al integrar datos","Olvidar que el menor de 5 no paga","Haz una pequeña tabla con cada persona y su precio"],
 ["Dar el significado de diccionario","\"Conduce\" = maneja un auto","Reemplaza la palabra en la oración y relee"]])}
${OJO("si dos alternativas parecen correctas en una pregunta de localizar, casi siempre una de ellas exagera o cambia un detalle. Busca el detalle: un número, un \"todos\", un \"siempre\", un sujeto distinto.")}`}
];

/* ======================= RELACIONES ======================= */
const TX_BICI=TXT("Ciclovías: una ciudad que pedalea",[
 `Hace veinte años, ver a alguien en bicicleta por el centro de la ciudad era casi una rareza. Hoy, en cambio, en las horas punta las ciclovías se llenan de estudiantes, repartidores y oficinistas.`,
 `Este cambio no ocurrió por casualidad. Por una parte, se construyeron kilómetros de ciclovías separadas de los autos; por otra, el tiempo de viaje en auto aumentó tanto que, en trayectos cortos, la bicicleta pasó a ser más rápida.`,
 `Sin embargo, el crecimiento trajo nuevos problemas. Algunas ciclovías se diseñaron sobre la vereda, de modo que ciclistas y peatones compiten por el mismo espacio. Además, faltan estacionamientos seguros, por lo que muchos prefieren no usar su bicicleta para ir al trabajo.`,
 `En suma, la ciudad ya demostró que puede pedalear; ahora debe aprender a hacerlo sin que nadie quede a un lado del camino.`]);

const TX_VOLCAN=TXT("Vivir junto a un volcán",[
 `Chile es uno de los países con más volcanes activos del mundo. Aun así, miles de personas viven a pocos kilómetros de uno de ellos, ya que los suelos volcánicos son muy fértiles y los paisajes atraen turismo.`,
 `Vivir allí implica riesgos. Una erupción puede generar lluvia de cenizas, flujos de lodo y, en casos graves, obligar a evacuar pueblos completos. Por esta razón, los volcanes más activos son vigilados de forma permanente con instrumentos que registran sismos, gases y deformaciones del terreno.`,
 `Esta vigilancia no permite saber el día exacto de una erupción, pero sí detectar señales de que el volcán está cambiando su comportamiento. Cuando eso ocurre, las autoridades elevan la alerta y preparan a la población.`,
 `Es decir, no se trata de eliminar el riesgo, sino de convivir con él de manera informada. Del mismo modo que los habitantes de zonas sísmicas aprenden qué hacer en un terremoto, quienes viven cerca de un volcán necesitan conocer sus rutas de evacuación.`]);

Object.assign(window.MATERIA,{
"cl:relaciones":{
 add:[
`${H4("Tabla completa de conectores")}
<p>La lista de la parte anterior es la básica. Esta es la completa, con los matices que la PAES usa para armar alternativas:</p>
${TB(["Relación","Conectores","Ejemplo"],[
 ["Adición","además, también, asimismo, igualmente, incluso, más aún, por otra parte","Filtran contaminantes; <b>asimismo</b>, regulan la temperatura"],
 ["Contraste / oposición","pero, sin embargo, no obstante, en cambio, por el contrario","Antes era una rareza; hoy, <b>en cambio</b>, es común"],
 ["Concesión","aunque, aun así, a pesar de (que), si bien, pese a","<b>Si bien</b> es caro, vale la pena"],
 ["Exclusión / corrección","sino, sino que, más bien","No se trata de eliminar el riesgo, <b>sino</b> de convivir con él"],
 ["Causa","porque, ya que, puesto que, debido a, dado que, como (al inicio)","<b>Como</b> duran poco, se desechan rápido"],
 ["Consecuencia","por eso, por lo tanto, así que, en consecuencia, de modo que, por consiguiente","Compiten por el espacio, <b>de modo que</b> hay roces"],
 ["Condición","si, siempre que, en caso de que, a menos que, con tal de que","Podrán entrar <b>siempre que</b> acrediten"],
 ["Finalidad","para (que), con el fin de, con el objeto de, a fin de","Se mide la niebla <b>con el fin de</b> elegir el lugar"],
 ["Reformulación / explicación","es decir, o sea, en otras palabras, dicho de otro modo, esto es","<b>Es decir</b>, se trata de convivir con el riesgo"],
 ["Ejemplificación","por ejemplo, como, tal como, así, a saber","Cultivos <b>como</b> la palta"],
 ["Comparación / analogía","del mismo modo, así como, de igual manera, al igual que","<b>Del mismo modo que</b> en un terremoto…"],
 ["Orden","en primer lugar, por una parte… por otra, luego, finalmente","<b>Por una parte</b>, ciclovías; <b>por otra</b>, tráfico"],
 ["Tiempo","cuando, mientras, antes de, después de, luego, desde que","<b>Cuando</b> eso ocurre, elevan la alerta"],
 ["Conclusión / resumen","en suma, en definitiva, en conclusión, en resumen, en síntesis","<b>En suma</b>, la ciudad ya demostró…"]])}
${OJO("\"como\" tiene varias funciones: causa (\"Como llovía, no salí\"), ejemplo (\"frutas como la palta\") y comparación (\"duro como una piedra\"). Siempre decide por el contexto.")}`,
`${H4("Contraste, concesión y exclusión: no son iguales")}
<p>Los tres "oponen" ideas, pero de manera distinta. Al reemplazar un conector, hay que mantener la misma familia <b>y</b> la misma estructura de la oración:</p>
${TB(["Tipo","Qué hace","Reemplazos posibles"],[
 ["Contraste (pero, sin embargo)","Pone dos ideas en tensión; la segunda pesa más","no obstante, ahora bien, aun así"],
 ["Concesión (aunque, si bien)","Admite un obstáculo que no impide lo principal","a pesar de que, pese a que, aun cuando"],
 ["Exclusión (sino)","Descarta la primera idea y la reemplaza","sino que, más bien (con cambios)"]])}
${EJ(`"Es verdad que requiere inversión, PERO el ahorro la compensa." ¿Con qué se puede reescribir sin cambiar el sentido?`,[`Aunque requiere inversión, el ahorro la compensa`,`Como requiere inversión, el ahorro la compensa`,`Requiere inversión, por lo tanto, el ahorro la compensa`,`Requiere inversión; es decir, el ahorro la compensa`],[`"Pero" opone un obstáculo (inversión) a lo que pesa más (el ahorro).`,`"Aunque" es concesión: mantiene la misma relación, pero va al inicio, delante del obstáculo.`,`B y C convierten la inversión en causa del ahorro: cambia el sentido. D convierte la segunda idea en una explicación de la primera.`],`A`)}
${H4("Prueba de reemplazo en 3 pasos")}
${OL([`Nombra la relación del conector original (causa, contraste, etc.).`,`Elimina las alternativas de otra familia.`,`Reescribe la oración con cada candidata y léela completa: debe sonar natural y decir lo mismo.`])}
${OJO("\"sin embargo\" y \"sino\" se parecen en el sonido, pero no en la función. \"No vino, sin embargo llamó\" ≠ \"No vino, sino que llamó\".")}`,
`${H4("Relaciones lógicas entre párrafos")}
<p>Entre párrafos casi nunca hay un conector explícito, así que hay que deducir la relación a partir de lo que hace cada uno. Estas son las más preguntadas:</p>
${TB(["Relación","El párrafo B respecto del A…","Pista"],[
 ["Causa","explica por qué ocurre lo de A","\"Este cambio no ocurrió por casualidad\""],
 ["Consecuencia","muestra el efecto de A","\"El problema aparece a la mañana siguiente\""],
 ["Problema-solución","propone salidas al problema de A","\"Algunas alternativas están creciendo\""],
 ["Ejemplificación","da un caso concreto de A","nombres, lugares, anécdotas"],
 ["Contraste","presenta una idea opuesta o una dificultad","\"Sin embargo\" al inicio"],
 ["Ampliación / desarrollo","agrega detalles o aspectos de A","\"Además\", \"También\""],
 ["Precisión o matiz","limita o corrige el alcance de A","\"no permite saber el día exacto, pero sí…\""],
 ["Conclusión / síntesis","resume o cierra","\"En suma\", \"Es decir\""]])}
${EJ(`En "Vivir junto a un volcán" (en los ejemplos de abajo), ¿qué relación hay entre los párrafos 2 y 3?`,null,[`Párrafo 2: los riesgos y la vigilancia con instrumentos.`,`Párrafo 3: lo que la vigilancia permite y lo que no.`,`El 3 toma un elemento del 2 (la vigilancia) y precisa su alcance.`],`el párrafo 3 precisa los alcances y límites de la vigilancia mencionada en el 2`)}
${OJO("una alternativa puede describir bien un párrafo y mal el otro. En las preguntas de relación entre párrafos, verifica las dos mitades de la alternativa.")}`
 ],
 nuevas:[
 {t:"Materia completa: cohesión, referencias y relaciones lógicas",body:`
${H4("1. Coherencia y cohesión")}
<p>Un texto es <b>coherente</b> cuando sus ideas se relacionan con sentido y giran en torno a un tema. Es <b>cohesivo</b> cuando esas relaciones se marcan con elementos del lenguaje: conectores, pronombres, sinónimos. La PAES pregunta por ambas cosas: qué relación hay entre ideas y a qué se refiere una palabra.</p>
${H4("2. Referentes: ¿a qué se refiere \"esto\"?")}
<p>Pregunta frecuente: "En el párrafo 3, la expresión <i>esta vigilancia</i> se refiere a…". Para no repetir palabras, los textos usan <b>mecanismos de referencia</b>:</p>
${TB(["Mecanismo","Ejemplo","Se refiere a"],[
 ["Pronombre (lo, la, les, él, ella)","\"Para aprovecharla se usan los atrapanieblas\"","la niebla (camanchaca)"],
 ["Demostrativo (este, esa, aquello, esto)","\"Este cambio no ocurrió por casualidad\"","que las ciclovías se llenen de ciclistas"],
 ["Sinónimo o hiperónimo","\"las abejas… estos insectos\"","las abejas"],
 ["Elipsis (se omite algo que se entiende)","\"Unos prefieren el bus; otros, la bicicleta\"","otros [prefieren] la bicicleta"],
 ["Expresión resumen","\"Esta situación preocupa a los vecinos\"","todo lo descrito antes"]])}
<p><b>Método:</b> retrocede desde la palabra hasta el sustantivo o la idea anterior que <b>concuerda</b> (género y número) y que tiene sentido en su lugar. Prueba reemplazando: "Para aprovechar <i>la niebla</i> se usan los atrapanieblas" → funciona.</p>
${OJO("\"esto\", \"eso\" y \"ello\" (neutros) casi siempre se refieren a una idea completa, no a un sustantivo. \"Las ciclovías se llenan. Esto muestra un cambio\": \"esto\" = que las ciclovías se llenen.")}
${H4("3. Relaciones lógicas entre ideas (sin conector)")}
<p>Muchas veces la relación está implícita, marcada solo por un punto, un punto y coma o dos puntos:</p>
${UL([`"Las prendas duran poco; se desechan rápido." → consecuencia implícita.`,`"La atención es limitada: cada notificación nos interrumpe." → los dos puntos introducen una explicación o causa.`,`"Antes era una rareza. Hoy, las ciclovías se llenan." → contraste temporal.`])}
${H4("4. Organizadores del texto")}
<p>Además de los conectores entre oraciones, hay <b>marcadores</b> que ordenan el texto completo: "en primer lugar", "por una parte… por otra", "por último", "en suma". Si los ves, son un regalo: te entregan la estructura.</p>
${H4("5. Causa, condición y finalidad: tres preguntas distintas")}
${TB(["Relación","Responde a","Ejemplo"],[
 ["Causa","¿Por qué ocurre?","Se vigilan los volcanes <b>porque</b> las erupciones son peligrosas"],
 ["Finalidad","¿Para qué se hace?","Se vigilan los volcanes <b>para</b> detectar cambios"],
 ["Condición","¿En qué caso ocurre?","<b>Si</b> el volcán cambia su comportamiento, se eleva la alerta"]])}
${OJO("una pregunta que dice \"¿con qué propósito…?\" busca una finalidad; una que dice \"¿por qué razón…?\" busca una causa. Las alternativas a veces mezclan ambas.")}`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_VOLCAN}
${EJ(`1. En el párrafo 1, la expresión "Aun así" puede ser reemplazada, sin alterar el sentido, por:`,[`A pesar de eso`,`Por eso`,`Por ejemplo`,`Es decir`],[`"Chile tiene muchos volcanes activos. Aun así, miles viven cerca": lo esperable sería que nadie viviera allí → concesión/contraste.`,`"A pesar de eso" es de la misma familia.`,`"Por eso" invertiría la lógica (como hay volcanes, la gente vive cerca: absurdo).`],`A`)}
${EJ(`2. Según el párrafo 1, ¿por qué miles de personas viven cerca de volcanes?`,[`Porque los suelos son fértiles y el paisaje atrae turismo`,`Porque el Estado los obliga`,`Porque los volcanes no son peligrosos`,`Porque ahí hay menos sismos`],[`El conector "ya que" introduce la causa: "los suelos volcánicos son muy fértiles y los paisajes atraen turismo".`,`C contradice el texto (párrafo 2: "implica riesgos").`],`A`)}
${EJ(`3. En el párrafo 3, la expresión "Esta vigilancia" se refiere a:`,[`El monitoreo permanente con instrumentos que registran sismos, gases y deformaciones`,`La evacuación de los pueblos`,`La preparación de la población`,`La lluvia de cenizas`],[`Retrocede: la última "vigilancia" mencionada está al final del párrafo 2: "son vigilados de forma permanente con instrumentos…".`,`Reemplaza: "El monitoreo con instrumentos no permite saber el día exacto" → funciona.`],`A`)}
${EJ(`4. ¿Qué relación se establece entre los párrafos 2 y 3?`,[`El 3 precisa qué puede y qué no puede lograr la vigilancia mencionada en el 2`,`El 3 contradice la existencia de riesgos planteada en el 2`,`El 3 presenta las causas de las erupciones descritas en el 2`,`El 3 da un ejemplo de una erupción reciente`],[`El 2 termina con la vigilancia; el 3 dice "no permite saber el día exacto, pero sí detectar señales".`,`Eso es precisar o matizar el alcance.`,`B: el 3 no niega los riesgos. C y D: no hay causas de erupciones ni ejemplos concretos.`],`A`)}
${EJ(`5. ¿Qué función cumple "Es decir" al inicio del párrafo 4?`,[`Introducir una reformulación que resume la idea central del texto`,`Presentar un contraargumento`,`Agregar un nuevo riesgo`,`Dar un ejemplo de evacuación`],[`"Es decir" es un conector de reformulación.`,`Lo que sigue ("no se trata de eliminar el riesgo, sino de convivir con él") resume lo que los párrafos 2 y 3 vinieron mostrando.`],`A`)}
${EJ(`6. En el párrafo 4, "Del mismo modo que los habitantes de zonas sísmicas aprenden qué hacer en un terremoto" establece una relación de:`,[`Comparación o analogía`,`Causa`,`Condición`,`Oposición`],[`"Del mismo modo que" pone en paralelo dos situaciones: terremotos y volcanes.`,`Sirve para mostrar que prepararse es algo conocido y razonable.`],`A`)}`},
 {t:"Guía de ejercicios",body:`
${NIV("Nivel 1: conectores aislados")}
${G(1,`"La entrada estaba gratis; ________, muy pocos fueron." ¿Qué conector completa mejor?`,[`por eso`,`sin embargo`,`además`,`por ejemplo`],`B`,`Lo esperable con entrada gratis era que fuera mucha gente: lo que sigue se opone → contraste.`)}
${G(2,`"Se cortó la luz en todo el barrio, ________ suspendieron las clases." El conector adecuado es:`,[`aunque`,`así que`,`es decir`,`sino que`],`B`,`El corte de luz es la causa; suspender las clases es la consecuencia.`)}
${G(3,`"No es que no le guste leer, ________ prefiere hacerlo en papel." Completa:`,[`sino que`,`sin embargo`,`por lo tanto`,`además`],`A`,`Se descarta la primera idea ("no le gusta leer") y se reemplaza por otra: exclusión → "sino que".`)}
${NIV("Nivel 2: con texto")}
${TX_BICI}
${G(4,`En el párrafo 1, "en cambio" puede reemplazarse sin alterar el sentido por:`,[`por el contrario`,`por lo tanto`,`además`,`es decir`],`A`,`Opone el pasado (rareza) al presente (ciclovías llenas): contraste, igual que "por el contrario".`)}
${G(5,`En el párrafo 2, "Este cambio" se refiere a:`,[`La construcción de ciclovías`,`Que hoy muchas personas usen la bicicleta en la ciudad`,`El aumento del tiempo de viaje en auto`,`Los problemas de las ciclovías sobre la vereda`],`B`,`Retrocede al párrafo 1: el cambio es pasar de "casi una rareza" a ciclovías llenas. A y C son las causas de ese cambio, que vienen después.`)}
${G(6,`¿Qué relación hay entre los párrafos 1 y 2?`,[`El 2 explica las causas del fenómeno descrito en el 1`,`El 2 contradice lo dicho en el 1`,`El 2 da ejemplos de ciclistas`,`El 2 concluye el texto`],`A`,`"Este cambio no ocurrió por casualidad. Por una parte… por otra…": son las razones del aumento de ciclistas.`)}
${G(7,`En el párrafo 3, "de modo que" establece una relación de:`,[`Finalidad`,`Consecuencia`,`Condición`,`Contraste`],`B`,`Las ciclovías se diseñaron sobre la vereda, y el resultado es que ciclistas y peatones compiten: consecuencia.`)}
${G(8,`¿Cuál es la función de "Además" en el párrafo 3?`,[`Agregar un segundo problema al ya mencionado`,`Oponer dos problemas`,`Explicar la causa del primer problema`,`Ejemplificar las ventajas de la bicicleta`],`A`,`Primer problema: ciclovías sobre la vereda. "Además" suma otro: faltan estacionamientos.`)}
${G(9,`¿Qué relación tiene el párrafo 3 con los párrafos 1 y 2?`,[`Presenta las dificultades que surgieron a partir del crecimiento descrito antes`,`Explica por qué creció el uso de la bicicleta`,`Repite la idea del párrafo 1`,`Propone soluciones concretas`],`A`,`"Sin embargo, el crecimiento trajo nuevos problemas": contrasta el avance (1 y 2) con los problemas que generó. D es falsa: el párrafo 3 no propone soluciones.`)}
${NIV("Nivel 3: estilo PAES")}
${G(10,`¿Cuál(es) de los siguientes cambios mantiene(n) el sentido del texto? I. Párrafo 2: "Por una parte… por otra" → "En primer lugar… en segundo lugar". II. Párrafo 3: "Sin embargo" → "Por consiguiente". III. Párrafo 4: "En suma" → "En definitiva".`,[`Solo I`,`Solo III`,`Solo I y III`,`I, II y III`],`C`,`I: ambos son ordenadores, mantienen el sentido. II: cambia contraste por consecuencia, no sirve. III: ambos son de conclusión. Correctas I y III.`)}
${G(11,`La expresión final "sin que nadie quede a un lado del camino" se refiere, en el contexto del texto, a:`,[`Que las ciclovías no dejen fuera ni perjudiquen a peatones ni a quienes no tienen dónde dejar su bicicleta`,`Que se deben construir ciclovías en todas las carreteras`,`Que los autos deben desaparecer`,`Que los ciclistas no deben detenerse`],`A`,`El cierre retoma los problemas del párrafo 3: peatones que compiten por el espacio y ciclistas sin estacionamiento. Es una expresión figurada que resume esos problemas.`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Ejemplo","Corrección"],[
 ["Confundir causa y consecuencia","\"Duermen poco porque el sueño llega tarde\": creer que dormir poco es la causa","Lo que viene después de \"porque\" es la causa; lo que viene después de \"por eso\", la consecuencia"],
 ["Reemplazar con un conector de otra familia","\"Sin embargo\" → \"además\"","Primero nombra la relación, después busca en esa familia"],
 ["Ignorar los cambios de estructura","\"Pero\" → \"aunque\" en el mismo lugar","\"Aunque\" va delante del obstáculo; puede exigir reordenar la oración"],
 ["Buscar el referente demasiado lejos","\"Esta medida\" → elegir algo de tres párrafos atrás","El referente suele estar en la oración anterior o al final del párrafo previo"],
 ["Creer que \"como\" siempre es comparación","\"Como duran poco, se botan\"","Al inicio de oración, \"como\" suele indicar causa"],
 ["Juzgar solo un lado de la relación","Alternativa: \"el 2 da la causa del problema que el 3 resuelve\"","Verifica qué hace cada párrafo por separado"]])}
${OJO("la frase \"no solo… sino también\" no es contraste: es adición reforzada. \"No solo fabricar mejor, sino también comprar menos\" = se necesitan ambas cosas.")}`}
 ]}
});

/* ======================= INFERENCIAS ======================= */
const TX_BICIROJA=TXT("La bicicleta roja",[
 `Durante todo el invierno, Martín pasó frente a la vitrina de la tienda de bicicletas sin detenerse. Solo giraba la cabeza un segundo, como quien saluda a alguien desde lejos, y seguía caminando hacia el colegio con las manos en los bolsillos.`,
 `En la casa, su madre contaba las monedas sobre la mesa de la cocina dos veces al mes. Martín había aprendido a no preguntar por las cosas que costaban más que el gas.`,
 `El día de su cumpleaños, al volver del colegio, encontró una bicicleta roja apoyada contra la pared del patio. No tenía moño ni tarjeta. Su madre lavaba la loza de espaldas y no se dio vuelta.`,
 `—Está bonita —dijo él, con la voz más baja que pudo. —Es usada —respondió ella—. Pero los frenos andan bien. Martín se quedó un rato mirando la nuca de su madre. Después salió al patio sin cerrar la puerta.`]);

Object.assign(window.MATERIA,{
"cl:inferencias":{
 add:[
`${H4("Tipos de inferencia que pregunta la PAES")}
${TB(["Tipo","Qué se deduce","Ejemplo (pista → inferencia)"],[
 ["Causal","Por qué ocurrió algo","\"Llegó empapado\" → llovía o se mojó en el camino"],
 ["De consecuencia","Qué pasará o qué produjo algo","\"El río bajó dos metros\" → los botes no podrán atracar"],
 ["Emocional","Qué siente un personaje","\"Revisó el reloj por quinta vez\" → ansiedad, impaciencia"],
 ["De motivación","Por qué actúa así","\"Giraba la cabeza al pasar por la vitrina\" → desea lo que ve"],
 ["De rasgo","Cómo es un personaje","\"Siempre dejaba la última galleta a su hermano\" → generoso"],
 ["De contexto (lugar, tiempo, situación)","Dónde o cuándo pasa algo","\"Los cajones de tomates, el grito de los precios\" → una feria"],
 ["Presuposición","Lo que la oración da por supuesto","\"Volvió a postular\" → ya había postulado antes"],
 ["Del sentido de una expresión","Qué significa algo figurado","\"Pesaba más de lo que parecía\" → importancia emocional"],
 ["De la postura del autor","Qué piensa quien escribe","\"Comprar se volvió un acto solitario\" → valora el contacto humano"]])}
${H4("La escalera de la lectura")}
<p>Cada alternativa está en uno de estos cuatro escalones. Solo las dos primeras pueden ser respuestas correctas a una pregunta de inferencia (y en "se infiere", normalmente la segunda):</p>
${TB(["Escalón","Qué significa","¿Sirve?"],[
 ["Explícito","Está escrito","Sí, aunque en inferencia rara vez es la clave"],
 ["Inferible","Se deduce con alta seguridad de pistas del texto","Sí: es la respuesta típica"],
 ["Compatible","Podría ser, el texto no lo impide, pero tampoco lo sostiene","No: es la trampa más común"],
 ["Contradictorio","El texto dice lo contrario","No"]])}`,
`${H4("Inferencias globales a fondo")}
<p>Las globales necesitan <b>todo</b> el texto. Las más frecuentes son:</p>
${UL([`<b>Tema</b> del relato o del texto (expresado como concepto: "la espera", "la memoria", "la dignidad en la pobreza").`,`<b>Sentido del final:</b> qué cambió o qué se revela al cerrar.`,`<b>Visión del autor o del narrador:</b> qué valora o critica.`,`<b>Destinatario:</b> a quién se dirige (un texto con "tú" y ejemplos escolares se dirige a estudiantes).`])}
<p>Para comprobar una inferencia global, busca <b>al menos dos pistas en párrafos distintos</b>. Si la alternativa solo se apoya en una frase, probablemente es local y no responde.</p>
${H4("Inferencias en textos no literarios")}
<p>No solo se infiere en cuentos. En un artículo puedes deducir:</p>
${UL([`Una consecuencia no dicha: si los humedales absorben agua, su relleno aumentaría el riesgo de inundaciones.`,`Un supuesto del autor: quien propone "comprar menos" supone que el consumo es parte del problema.`,`Una conclusión de datos: si 140 de 200 leen al mes, la mayoría lee al menos ocasionalmente.`])}
${OJO("en textos informativos, la inferencia correcta suele ser una consecuencia lógica muy cercana a lo dicho. Las alternativas que \"llegan muy lejos\" (soluciones, culpables, predicciones exactas) son trampas.")}`,
`${H4("La prueba del abogado")}
<p>Imagina que el autor es acusado de haber dicho lo que afirma la alternativa. ¿Podría defenderse diciendo "yo nunca dije ni insinué eso"? Si puede, la inferencia no es válida.</p>
${EJ(`Texto: "Camila guardó el celular apenas vio entrar a su papá". ¿Cuál inferencia es válida?`,[`Camila no quería que su papá la viera usando el celular`,`El papá le había prohibido el celular`,`Camila estaba hablando con alguien en secreto`,`El papá le quitaría el celular`],[`A se sostiene en la acción misma: lo guarda justo cuando él entra.`,`B, C y D son explicaciones posibles, pero el texto no da pistas para elegir una. Son "compatibles", no inferibles.`],`A`)}
${H4("Presuposiciones: inferencias \"gratis\"")}
<p>Algunas palabras traen información escondida que se da por segura:</p>
${TB(["Palabra o estructura","Ejemplo","Presupone"],[
 ["volver a, otra vez, de nuevo","Volvió a postular","Ya postuló antes"],
 ["dejar de, ya no","Dejó de usar el auto oficial","Antes lo usaba"],
 ["seguir, todavía, aún","Sigue esperando","Esperaba antes"],
 ["incluso","Incluso los profesores se rieron","No se esperaba que ellos se rieran"],
 ["por fin","Llegó por fin","Se esperaba hace tiempo"],
 ["el / la (artículo definido)","El hijo de doña Elena","Doña Elena tiene un hijo"]])}
${H4("Preguntas de \"NO se puede inferir\"")}
<p>Funcionan al revés: tres alternativas son inferencias válidas y una no. La que buscas suele ser la que <b>agrega un dato</b> (un nombre, una causa precisa, un desenlace) o la que <b>exagera</b>.</p>`
 ],
 nuevas:[
 {t:"Materia completa: cómo se construye una inferencia",body:`
${H4("1. La fórmula")}
<p><b>Pista del texto + conocimiento general razonable = inferencia.</b> El conocimiento general es lo que cualquier lector sabe (que la lluvia moja, que quien cuenta monedas tiene poco dinero). No vale usar conocimiento especializado ni opiniones propias.</p>
${H4("2. Qué pistas mirar en un relato")}
${TB(["Pista","Qué revela","Ejemplo"],[
 ["Gestos y acciones","Emociones y motivos","Lavar la loza de espaldas sin darse vuelta → ocultar la emoción"],
 ["Lo que no se dice","Tensión, pudor, conflicto","El regalo \"sin moño ni tarjeta\""],
 ["Objetos","Situación económica, recuerdos, vínculos","La foto del marinero junto a la carta"],
 ["Repeticiones","Lo que importa al personaje","Mirar la vitrina todo el invierno"],
 ["Contrastes","Cambios, ironía","\"Es usada… pero los frenos andan bien\""],
 ["Forma de hablar","Carácter, emociones","\"Con la voz más baja que pudo\""]])}
${H4("3. Implicaturas: lo que se da a entender")}
<p>En la conversación, decimos más de lo que decimos. Si alguien pregunta "¿Cómo estuvo la película?" y le responden "Las palomitas estaban buenas", se entiende que la película no fue buena. En los diálogos de los cuentos esto es muy frecuente: la respuesta indirecta revela lo que el personaje piensa.</p>
${EJ(`—¿Te gustó la comida? —preguntó la abuela. —Usted siempre se esmera tanto —respondió Lucía, y dejó el tenedor al borde del plato. ¿Qué se infiere?`,null,[`Lucía no responde directamente "sí".`,`Elogia el esfuerzo, no el sabor, y deja de comer.`,`Combinadas, las pistas sugieren que no le gustó, pero no quiere herir a la abuela.`],`a Lucía no le gustó la comida, pero evita decirlo para no ofender`)}
${H4("4. Inferir la actitud y la intención")}
<p>La actitud del autor o del personaje se infiere de la <b>selección de palabras</b>: "apenas seis horas" (pocas, preocupación), "por fin" (alivio), "otra vez" (fastidio). Una sola palabra puede cambiar el sentido de toda una oración.</p>
${H4("5. Inferencias a partir de datos")}
<p>Con tablas o cifras, la inferencia válida respeta tres límites:</p>
${OL([`No pasar de la muestra al total (un liceo no es el país).`,`No pasar de la coincidencia a la causa (que dos cosas suban juntas no prueba que una cause la otra).`,`No pasar de un momento a una tendencia (un dato de un año no muestra si sube o baja).`])}
${OJO("\"se sugiere\", \"se insinúa\" y \"se desprende\" son sinónimos de \"se infiere\" en las preguntas. \"Se afirma\" y \"se señala\", en cambio, apuntan a información explícita.")}`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_BICIROJA}
${EJ(`1. ¿Qué se puede inferir del gesto de Martín descrito en el párrafo 1?`,[`Deseaba la bicicleta, pero no se permitía detenerse porque sabía que no podía tenerla`,`No le interesaban las bicicletas`,`Conocía al dueño de la tienda`,`Planeaba robar la bicicleta`],[`Pistas: pasa "todo el invierno" sin detenerse, pero gira la cabeza "como quien saluda a alguien desde lejos".`,`Mira (deseo) pero no se detiene (contención). El párrafo 2 confirma la razón: no pregunta por cosas caras.`,`B contradice el gesto; C y D no tienen pistas.`],`A`)}
${EJ(`2. La oración "Martín había aprendido a no preguntar por las cosas que costaban más que el gas" permite inferir que:`,[`La familia tiene dificultades económicas y Martín las comprende`,`Martín no sabe cuánto cuesta el gas`,`La madre le prohibió hacer preguntas`,`El gas es muy barato`],[`"Había aprendido" indica una experiencia repetida; "costaban más que el gas" compara con un gasto básico.`,`Junto con "contaba las monedas", muestra escasez y que el niño la entiende.`,`C es la trampa: "aprendió" no significa que se lo prohibieran.`],`A`)}
${EJ(`3. ¿Por qué, probablemente, la madre "no se dio vuelta" (párrafo 3)?`,[`Para no mostrar su emoción ni darle importancia a su propio esfuerzo`,`Porque estaba enojada con Martín`,`Porque no sabía que la bicicleta estaba en el patio`,`Porque no escuchó llegar a su hijo`],[`La bicicleta "no tenía moño ni tarjeta": la madre evita hacer del regalo algo solemne.`,`En el diálogo minimiza el regalo ("Es usada") y agrega algo práctico ("los frenos andan bien").`,`Todo apunta a pudor o contención de la emoción. B no tiene pistas; C es contradictoria (ella le responde sobre la bicicleta).`],`A`)}
${EJ(`4. ¿Qué sugiere que Martín hable "con la voz más baja que pudo"?`,[`Que estaba conmovido y trataba de contener su emoción`,`Que estaba decepcionado de que fuera usada`,`Que tenía miedo de su madre`,`Que estaba enfermo de la garganta`],[`"La más baja que pudo" implica un esfuerzo por controlarse.`,`Luego se queda "un rato mirando la nuca de su madre" y sale "sin cerrar la puerta" (apuro, emoción).`,`B: lo dice antes de saber que es usada, así que no puede ser la causa.`],`A`)}
${EJ(`5. ¿Cuál de las siguientes afirmaciones NO se puede inferir del texto?`,[`La madre compró la bicicleta con un préstamo`,`La madre sabía que Martín deseaba la bicicleta`,`Martín no esperaba recibir la bicicleta`,`Madre e hijo se expresan el cariño con pocas palabras`],[`B se infiere: le regala justamente una bicicleta roja después de un invierno de miradas.`,`C se infiere: aprendió a no pedir cosas caras.`,`D se infiere del diálogo breve y los gestos.`,`A agrega un dato (cómo la pagó) sin ninguna pista.`],`A`)}
${EJ(`6. ¿Cuál es el tema del relato?`,[`El cariño que se expresa sin palabras en una familia con pocos recursos`,`El consumismo infantil`,`El valor de las bicicletas usadas`,`La importancia de celebrar los cumpleaños`],[`Inferencia global: hay que juntar pobreza (párrafo 2), regalo sin ceremonia (3) y diálogo contenido (4).`,`C y D son detalles; B contradice el carácter de Martín, que no pide nada.`],`A`)}`},
 {t:"Guía de ejercicios",body:`
${NIV("Nivel 1: microtextos")}
${G(1,`"Cuando Ana llegó, la mesa ya estaba puesta y las velas, a medio consumir." Se infiere que:`,[`Ana llegó tarde y los demás llevaban rato reunidos`,`Se cortó la luz`,`Ana organizó la cena`,`Nadie esperaba a Ana`],`A`,`Las velas "a medio consumir" indican que llevaban encendidas un buen tiempo antes de que ella llegara. B y D no tienen pistas.`)}
${G(2,`"Este año, Diego volvió a postular a la beca." ¿Qué se da por supuesto?`,[`Que ganó la beca`,`Que ya había postulado antes`,`Que la beca es nueva`,`Que no le interesa estudiar`],`B`,`"Volver a" presupone que la acción ya se había realizado. No dice si ganó.`)}
${G(3,`"Otra vez la reunión empezó con cuarenta minutos de atraso. Ya ni siquiera nos sorprende." ¿Qué actitud tiene el hablante?`,[`Molestia resignada`,`Entusiasmo`,`Sorpresa`,`Indiferencia total, sin molestia`],`A`,`"Otra vez" muestra fastidio; "ya ni siquiera nos sorprende" muestra resignación. C contradice el texto; D ignora la queja implícita.`)}
${G(4,`"Las ventas de paraguas de la tienda se triplicaron en junio respecto de mayo." ¿Cuál afirmación NO se puede inferir?`,[`En junio la tienda vendió más paraguas que en mayo`,`En junio llovió exactamente el triple que en mayo`,`Las ventas de paraguas de la tienda cambiaron de un mes a otro`,`En mayo la tienda vendió menos paraguas que en junio`],`B`,`A, C y D son reformulaciones o consecuencias directas. B pasa de las ventas a la cantidad de lluvia, con una cifra exacta: no se sigue del dato.`)}
${NIV("Nivel 2: fragmentos literarios")}
${G(5,`"Don Raúl revisó otra vez la lista de invitados. Faltaba un nombre, el mismo de todos los años, y él volvió a escribirlo con letra lenta." Lo más probable es que:`,[`Don Raúl se resiste a dejar fuera a alguien importante que ya no asiste`,`Don Raúl tiene mala memoria`,`La lista la hizo otra persona que no conoce a sus amigos`,`El invitado confirmó que vendría`],`A`,`"El mismo de todos los años" y escribirlo "con letra lenta" (con cuidado, con pena) sugieren apego a alguien ausente. B y C dan explicaciones sin pistas; D contradice que "faltaba".`)}
${G(6,`"Mi madre teje en silencio / y entre punto y punto / se le van quedando los años / enredados en la lana." Estos versos sugieren:`,[`El paso del tiempo en la vida de la madre`,`Que la madre trabaja vendiendo chalecos`,`Que la lana es de mala calidad`,`Que la madre está enojada`],`A`,`"Se le van quedando los años enredados en la lana" es una imagen: la vida transcurre mientras teje. Es una lectura del sentido figurado, no literal.`)}
${G(7,`—¿Y cómo te fue en la prueba? —preguntó el papá. —El profe dice que el próximo semestre hay otra oportunidad —contestó Tomás, mirando el plato. Se infiere que:`,[`A Tomás le fue mal en la prueba`,`Tomás no dio la prueba`,`El profesor fue injusto`,`Tomás quiere cambiarse de colegio`],`A`,`No responde directo, menciona "otra oportunidad" (lo que se ofrece a quien no aprobó) y evita la mirada. Es una implicatura.`)}
${NIV("Nivel 3: estilo PAES")}
${G(8,`"En los meses en que más helado se vende, también aumentan los ahogamientos en playas." A partir de este dato, ¿qué es razonable inferir?`,[`Comer helado provoca ahogamientos`,`Ambos aumentos podrían deberse a un factor común, como el calor del verano`,`Prohibir los helados reduciría los ahogamientos`,`Los heladeros deberían ser salvavidas`],`B`,`Que dos fenómenos ocurran juntos no prueba que uno cause el otro. Lo razonable es pensar en una causa común (verano: más calor, más helado y más gente en el agua). A y C cometen el error de confundir coincidencia con causa.`)}
${G(9,`"La biblioteca del barrio, que durante años fue el único lugar con calefacción gratuita, cerró en julio. Desde entonces, los ancianos de la plaza se van a sus casas apenas oscurece." ¿Cuál(es) inferencia(s) es (son) válida(s)? I. Antes, los ancianos pasaban parte del tiempo en la biblioteca. II. El cierre afectó a quienes buscaban un lugar temperado. III. La biblioteca cerró por falta de presupuesto.`,[`Solo I`,`Solo I y II`,`Solo II y III`,`I, II y III`],`B`,`I y II se sostienen en la relación entre "único lugar con calefacción gratuita" y el cambio de rutina "desde entonces". III es compatible, pero el texto no dice por qué cerró.`)}
${G(10,`"La directora agradeció a los apoderados que llegaron puntuales a la reunión. Fueron tres." ¿Qué se infiere de la última oración?`,[`La mayoría de los apoderados llegó tarde`,`Solo tres apoderados fueron invitados`,`La directora estaba contenta con la asistencia`,`La reunión se suspendió`],`A`,`La frase breve, agregada después del agradecimiento, destaca que fueron muy pocos los puntuales. Tiene un tono irónico. B no se sostiene: "fueron tres" se refiere a los puntuales, no a los invitados.`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Por qué falla","Cómo evitarlo"],[
 ["Elegir la alternativa más dramática","El texto suele ser sutil; la alternativa extrema \"vende\" una historia que no está","Prefiere la inferencia más segura y modesta"],
 ["Completar la historia con imaginación","Se agregan causas, nombres o desenlaces sin pistas","Exige al menos una pista concreta para cada parte de la alternativa"],
 ["Confundir compatible con inferible","\"Podría ser\" no basta","Pregúntate: ¿el texto lo hace muy probable o solo no lo prohíbe?"],
 ["Elegir lo explícito en una pregunta de inferencia","Es verdadero, pero no responde a lo que se pide","Si la pregunta pide \"sugiere\", busca lo que se deduce del dato"],
 ["Leer el lenguaje figurado al pie de la letra","\"Pesaba más de lo que parecía\" no habla del peso físico","Si una frase literal no tiene sentido en la escena, es figurada"],
 ["Confundir coincidencia con causa","Dos datos que suben juntos no prueban relación causal","Busca un factor común o falta de evidencia"]])}
${OJO("en una pregunta de inferencia, la alternativa correcta muchas veces tiene palabras más prudentes (\"probablemente\", \"podría\", \"sugiere\") que las incorrectas. La prudencia es una señal, no una debilidad.")}`}
 ]},

/* ======================= IDEA PRINCIPAL ======================= */
"cl:ideaprincipal":{
 add:[
`${H4("Tema, asunto e idea principal")}
${TB(["Concepto","Pregunta que responde","Forma","Ejemplo"],[
 ["Tema","¿De qué trata?","Frase sin verbo conjugado","La contaminación lumínica"],
 ["Asunto o enfoque","¿Qué aspecto del tema?","Frase un poco más precisa","Los efectos de la contaminación lumínica y su solución"],
 ["Idea principal","¿Qué se dice sobre el tema?","Oración completa","La contaminación lumínica afecta a la astronomía, la fauna y las personas, pero puede reducirse con luminarias adecuadas"]])}
${H4("¿Dónde está la idea principal?")}
${TB(["Ubicación","Cómo es el párrafo","Pista"],[
 ["Al inicio (deductivo)","Primero la idea, después ejemplos y datos","Lo más común en textos expositivos"],
 ["Al final (inductivo)","Primero casos y datos, al final la conclusión","\"Por eso\", \"en suma\", \"así\""],
 ["Al inicio y al final (encuadrado)","Se presenta y se retoma","Repetición con otras palabras"],
 ["Implícita","No está escrita en una oración","Hay que construirla uniendo las ideas"]])}
${OJO("no confundas la primera oración con la idea principal. A veces la primera oración es un gancho (una pregunta, una anécdota) y la idea aparece después.")}`,
`${H4("Clases de ideas secundarias")}
<p>Las ideas secundarias "trabajan" para la principal. Reconocer qué trabajo hacen es clave para las preguntas de jerarquía y de función:</p>
${TB(["Clase","Ejemplo (idea principal: \"la contaminación lumínica afecta a la fauna\")"],[
 ["Ejemplo","Las aves migratorias se desvían atraídas por las luces"],
 ["Dato o cifra","Los insectos nocturnos mueren por millones alrededor de los focos"],
 ["Explicación","Porque se orientan por las estrellas"],
 ["Causa","Las luminarias iluminan hacia arriba"],
 ["Consecuencia","El resplandor opaca el cielo"],
 ["Comparación","A diferencia de otras contaminaciones, tiene solución sencilla"],
 ["Cita o testimonio","\"Los astrónomos advierten que…\""]])}
${H4("La prueba de supresión")}
${OL([`Tapa la oración que dudas.`,`Lee el párrafo sin ella.`,`Si el párrafo sigue diciendo lo esencial, era secundaria. Si queda sin sentido o sin punto central, era principal.`])}
${OJO("una idea secundaria puede ser muy llamativa (una cifra impactante, una anécdota). Lo llamativo no la hace principal.")}`,
`${H4("Las tres reglas para resumir (macrorreglas)")}
${TB(["Regla","Qué haces","Ejemplo"],[
 ["Supresión","Eliminas detalles, ejemplos y repeticiones","Se borra \"manzanas, paltas, almendras y cerezas\""],
 ["Generalización","Reemplazas varios elementos por uno que los incluye","\"Aves, insectos y personas\" → \"seres vivos\""],
 ["Construcción","Escribes una idea que integra varias oraciones aunque no esté escrita","\"Usar luminarias hacia abajo, con intensidad justa y apagarlas\" → \"iluminar de manera eficiente\""]])}
<p>Aplicadas al texto completo, estas reglas producen su <b>macroestructura</b>: una o dos oraciones que contienen todo lo esencial.</p>
${H4("Cómo evaluar un título")}
${OL([`¿Nombra el tema correcto?`,`¿Abarca todos los párrafos o solo uno?`,`¿Respeta el enfoque (si el texto es crítico, el título no puede ser elogioso)?`,`¿Agrega algo que el texto no dice?`])}
${OJO("en la PAES, el título correcto suele ser menos llamativo que los incorrectos: su virtud es ser exacto.")}`
 ],
 nuevas:[]
}
});

const TX_LUZ=TXT("La luz que tapa las estrellas",[
 `Basta salir de la ciudad una noche despejada para notar la diferencia: lejos de los focos y letreros, el cielo se llena de estrellas que en el centro parecían no existir. No es que desaparezcan; es que la luz artificial las tapa.`,
 `Este fenómeno se conoce como contaminación lumínica. Se produce cuando las luminarias iluminan hacia arriba o hacia los lados, en vez de dirigir la luz solo hacia el suelo, que es donde se necesita. Esa luz desperdiciada se dispersa en la atmósfera y forma un resplandor que opaca el cielo.`,
 `Sus efectos van más allá de la astronomía. Muchas aves que migran de noche se orientan por las estrellas y pueden desviarse atraídas por las luces de las ciudades. Los insectos nocturnos mueren en grandes cantidades alrededor de los focos. Y en las personas, el exceso de luz durante la noche puede alterar el sueño.`,
 `La buena noticia es que, a diferencia de otras formas de contaminación, esta tiene una solución relativamente sencilla: usar luminarias que apunten hacia abajo, con la intensidad justa y, cuando sea posible, apagarlas en horas sin uso. En Chile existen normas que regulan este tipo de iluminación, pensadas en un comienzo para proteger los cielos del norte, donde funcionan importantes observatorios.`]);

const TX_HUERTO=TXT("Huertos en el patio del colegio",[
 `En muchos colegios, un rincón del patio que antes juntaba basura se ha transformado en huerto. Allí, estudiantes de distintos cursos siembran lechugas, cilantro y habas, riegan por turnos y llevan registro del crecimiento de cada planta.`,
 `Los profesores destacan que el huerto permite enseñar contenidos de varias asignaturas a la vez. En ciencias se observa el ciclo de vida de las plantas; en matemática se miden superficies y se calculan cosechas; en lenguaje se escriben bitácoras.`,
 `Pero el aprendizaje más visible no está en el currículum. Cuidar algo que tarda semanas en dar frutos enseña paciencia, y repartir las tareas obliga a ponerse de acuerdo. Varios apoderados cuentan que sus hijos empezaron a comer verduras que antes rechazaban, simplemente porque las habían cultivado ellos.`,
 `Mantener un huerto, eso sí, exige compromiso: en vacaciones alguien debe regar y, sin un profesor que coordine, el entusiasmo inicial suele apagarse al segundo mes.`]);

window.MATERIA["cl:ideaprincipal"].nuevas=[
 {t:"Materia completa: jerarquía de la información y síntesis",body:`
${H4("1. El texto como una pirámide")}
<p>Todo texto bien construido tiene niveles: arriba, la idea global (o la tesis, si es argumentativo); al medio, la idea principal de cada párrafo; abajo, los detalles que las sostienen. Las preguntas de esta habilidad te piden moverte entre niveles:</p>
${TB(["Pregunta","Nivel"],[
 ["¿Cuál es el tema / la idea central del texto?","Arriba: todo el texto"],
 ["¿Cuál es la idea principal del párrafo 3?","Medio: un párrafo"],
 ["¿Qué alternativa sintetiza el texto?","Arriba, en una oración"],
 ["¿Qué función cumple el ejemplo de las aves?","Abajo, en relación con el medio"]])}
${H4("2. Cómo construir la idea global en 3 pasos")}
${OL([`Junta tus anotaciones del margen (una por párrafo).`,`Busca qué tienen en común: ese es el tema.`,`Escribe una oración que diga qué se afirma sobre el tema, incluyendo el giro principal (si hay un "pero" o una solución, entra en la síntesis).`])}
${EJ(`Anotaciones de "La luz que tapa las estrellas": (1) la luz tapa las estrellas; (2) qué es y cómo se produce; (3) efectos en fauna y personas; (4) solución sencilla y normas. ¿Cuál es la idea global?`,null,[`Tema común: contaminación lumínica.`,`Qué se dice: se produce por luz mal dirigida, tiene efectos amplios y tiene solución.`,`Oración: "La contaminación lumínica, causada por luminarias mal orientadas, afecta a la astronomía, a la fauna y a las personas, pero puede reducirse con una iluminación adecuada".`],`causa + efectos + solución en una oración`)}
${H4("3. La síntesis según el tipo de texto")}
${TB(["Tipo de texto","Qué debe contener la síntesis"],[
 ["Expositivo","Tema + aspectos principales (causas, efectos, soluciones, etapas)"],
 ["Argumentativo","Tesis + argumentos principales (no los ejemplos)"],
 ["Narrativo","Personaje + conflicto + desenlace o cambio (no todas las acciones)"],
 ["Discontinuo (tabla, gráfico)","Tendencia general o dato más relevante, con su unidad"]])}
${H4("4. Tema en textos literarios")}
<p>En un cuento, distingue la <b>trama</b> (lo que pasa: "un niño recibe una bicicleta usada") del <b>tema</b> (de qué trata en el fondo: "el amor expresado sin palabras"). Las preguntas de "tema" en textos literarios buscan conceptos abstractos; las alternativas que resumen la trama suelen ser incorrectas.</p>
${H4("5. Errores de alcance de una síntesis")}
${TB(["Defecto","Ejemplo para \"La luz que tapa las estrellas\""],[
 ["Parcial (solo una parte)","\"La contaminación lumínica afecta a las aves migratorias\""],
 ["Excesiva (más que el texto)","\"La contaminación del planeta amenaza a todas las especies\""],
 ["Desviada (otro foco)","\"Chile tiene los mejores observatorios del mundo\""],
 ["Distorsionada (cambia el sentido)","\"La contaminación lumínica no tiene solución\""],
 ["Adecuada","\"La luz artificial mal dirigida oculta el cielo y afecta a seres vivos, pero puede corregirse con luminarias apropiadas\""]])}`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_LUZ}
${EJ(`1. ¿Cuál es el tema del texto?`,[`La contaminación lumínica`,`Los observatorios astronómicos del norte`,`Las aves migratorias`,`El consumo eléctrico de las ciudades`],[`Todos los párrafos giran en torno a la luz artificial que tapa el cielo, nombrada en el párrafo 2.`,`B y C son detalles; D no se menciona.`],`A`)}
${EJ(`2. ¿Cuál es la idea principal del párrafo 3?`,[`La contaminación lumínica tiene efectos que van más allá de la astronomía`,`Las aves se orientan por las estrellas`,`Los insectos mueren alrededor de los focos`,`La luz nocturna altera el sueño`],[`La primera oración anuncia la idea: "Sus efectos van más allá de la astronomía".`,`B, C y D son los tres ejemplos que la desarrollan (prueba de supresión: si quitas uno, la idea sigue en pie).`],`A`)}
${EJ(`3. En el párrafo 1, la oración "No es que desaparezcan; es que la luz artificial las tapa" cumple la función de:`,[`Aclarar la causa de que no se vean las estrellas en la ciudad`,`Presentar la solución al problema`,`Dar un ejemplo de contaminación del aire`,`Contradecir la idea del párrafo 2`],[`El párrafo describe que en la ciudad las estrellas "parecían no existir".`,`La oración corrige esa impresión y da la razón: la luz las tapa. Prepara el párrafo 2, que nombra el fenómeno.`],`A`)}
${EJ(`4. ¿Cuál es el título más adecuado para el texto?`,[`Contaminación lumínica: un problema con efectos amplios y una solución al alcance`,`Las estrellas del norte de Chile`,`Cómo se orientan las aves de noche`,`El fin de la astronomía`],[`A cubre los cuatro párrafos: qué es, efectos y solución.`,`B y C son parciales. D es distorsionado y exagerado: el texto dice que hay solución.`],`A`)}
${EJ(`5. ¿Cuál(es) de las siguientes afirmaciones corresponde(n) a ideas secundarias del texto? I. Los insectos nocturnos mueren en grandes cantidades alrededor de los focos. II. La contaminación lumínica puede reducirse con una iluminación adecuada. III. En Chile hay normas sobre este tipo de iluminación.`,[`Solo I`,`Solo II`,`Solo I y III`,`I, II y III`],[`I es un ejemplo de los efectos: secundaria.`,`II es la idea principal del párrafo 4 (la solución): no es secundaria. Se tachan B y D.`,`III apoya la idea de que hay soluciones (un caso de aplicación): secundaria.`],`C) Solo I y III`)}
${EJ(`6. ¿Cuál alternativa sintetiza mejor el texto?`,[`La luz artificial mal dirigida oculta el cielo nocturno y afecta a animales y personas, pero puede corregirse con luminarias apropiadas`,`La contaminación lumínica afecta principalmente a los astrónomos del norte`,`Las aves migratorias se desvían por culpa de las ciudades`,`Toda la iluminación nocturna debería prohibirse`],[`A integra causa, efectos y solución.`,`B contradice "van más allá de la astronomía". C es parcial. D exagera: el texto propone apuntar hacia abajo e intensidad justa, no prohibir.`],`A`)}`},
 {t:"Guía de ejercicios",body:`
${TX_HUERTO}
${G(1,`¿Cuál es el tema del texto?`,[`Los huertos escolares`,`Las verduras de temporada`,`El currículum de ciencias`,`Las vacaciones escolares`],`A`,`Todos los párrafos hablan de los huertos en colegios: cómo son, qué enseñan y qué exigen.`)}
${G(2,`¿Cuál es la idea principal del párrafo 2?`,[`El huerto permite enseñar contenidos de varias asignaturas`,`En matemática se miden superficies`,`En lenguaje se escriben bitácoras`,`Los profesores prefieren la ciencia`],`A`,`La primera oración es la idea; lo que sigue son ejemplos por asignatura.`)}
${G(3,`En el párrafo 2, la mención de ciencias, matemática y lenguaje cumple la función de:`,[`Ejemplificar cómo el huerto se usa en distintas asignaturas`,`Presentar la idea principal del texto`,`Contrastar asignaturas buenas y malas`,`Concluir el texto`],`A`,`Son casos concretos que apoyan la idea de que el huerto sirve para varias asignaturas.`)}
${G(4,`¿Cuál es la idea principal del párrafo 3?`,[`El huerto deja aprendizajes que van más allá de los contenidos escolares`,`Los niños comen más verduras`,`Las plantas tardan semanas en crecer`,`Los apoderados aprueban los huertos`],`A`,`"El aprendizaje más visible no está en el currículum": paciencia, acuerdos y hábitos. B y C son ejemplos o detalles que la apoyan.`)}
${G(5,`Si se eliminara la oración sobre los apoderados (párrafo 3), ¿qué pasaría?`,[`El párrafo perdería un ejemplo, pero mantendría su idea principal`,`El párrafo quedaría sin idea principal`,`El texto cambiaría de tema`,`El párrafo 4 dejaría de tener sentido`],`A`,`Es la prueba de supresión: la oración es un testimonio que apoya la idea. Sin ella, la idea sigue intacta.`)}
${G(6,`¿Cuál es la idea principal del párrafo 4?`,[`Los huertos requieren compromiso constante para mantenerse`,`En vacaciones nadie riega`,`Los profesores pierden el entusiasmo`,`Los huertos fracasan al segundo mes`],`A`,`"Mantener un huerto, eso sí, exige compromiso" es la idea; lo demás la ejemplifica. D exagera: el texto dice que el entusiasmo "suele apagarse" sin un coordinador, no que los huertos fracasen siempre.`)}
${G(7,`¿Qué título es el más adecuado?`,[`Huertos escolares: aprendizajes dentro y fuera del currículum, y el compromiso que exigen`,`Cómo sembrar habas`,`La alimentación de los niños chilenos`,`El fracaso de los proyectos escolares`],`A`,`Cubre los cuatro párrafos. B es muy estrecho, C muy amplio y desviado, D distorsiona el párrafo 4.`)}
${G(8,`¿Qué alternativa sintetiza mejor el texto?`,[`Los huertos escolares enseñan contenidos de varias asignaturas y valores como la paciencia, aunque requieren un compromiso sostenido`,`Los huertos escolares son una moda que dura dos meses`,`Los estudiantes aprenden matemática midiendo superficies`,`Los apoderados piden huertos para que sus hijos coman verduras`],`A`,`A integra los párrafos 2, 3 y 4. B distorsiona; C es un ejemplo; D inventa una petición.`)}
${G(9,`¿Qué tipo de ubicación tiene la idea principal en los párrafos 2, 3 y 4?`,[`Al inicio de cada párrafo`,`Al final de cada párrafo`,`Implícita en todos`,`Al medio de cada párrafo`],`A`,`En los tres, la primera oración anuncia la idea y las siguientes la desarrollan: estructura deductiva.`)}
${G(10,`¿Cuál(es) de las siguientes afirmaciones es (son) correcta(s)? I. El párrafo 1 presenta el fenómeno. II. Los párrafos 2 y 3 presentan beneficios. III. El párrafo 4 presenta una dificultad.`,[`Solo I`,`Solo II y III`,`Solo I y III`,`I, II y III`],`D`,`El párrafo 1 describe qué son los huertos (presenta); el 2 y el 3 sus aportes (beneficios); el 4, con "eso sí", su exigencia (dificultad). Las tres son correctas.`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Ejemplo","Corrección"],[
 ["Elegir un ejemplo como idea principal","\"En matemática se miden superficies\"","Pregúntate: ¿esta oración apoya a otra?"],
 ["Elegir siempre la primera oración","Párrafo que parte con una pregunta o anécdota","Verifica si la idea aparece al final o está implícita"],
 ["Elegir la síntesis que \"suena más importante\"","\"La contaminación amenaza al planeta\"","La síntesis debe calzar con el texto, no ser grandiosa"],
 ["Olvidar el giro","Síntesis que menciona los beneficios del huerto y no su exigencia","Si hay \"pero\", \"sin embargo\" o \"eso sí\" importantes, entran en la síntesis"],
 ["Confundir tema con trama en literatura","\"Un niño recibe una bicicleta\" como tema","El tema es un concepto: \"el cariño silencioso\""],
 ["Confundir tema con tesis","\"Los celulares en clases\" como tesis","La tesis es una postura; el tema, solo el asunto"]])}
${OJO("en las preguntas de título y síntesis, lee las cuatro alternativas y ordénalas de más estrecha a más amplia: la correcta suele quedar al medio, la que calza justo.")}`}
];

/* ======================= FUNCIÓN ======================= */
const TX_BOSTEZO=TXT("¿Por qué bostezamos?",[
 `¿Has notado que basta ver a alguien bostezar para que te den ganas de hacer lo mismo? Incluso leer sobre bostezos puede provocarlo. Si mientras lees este párrafo sientes la tentación, no estás solo.`,
 `Durante mucho tiempo se creyó que bostezamos porque al cuerpo le falta oxígeno. Sin embargo, esa explicación no ha resistido las pruebas: en experimentos en que las personas respiraron aire con más oxígeno, siguieron bostezando con la misma frecuencia.`,
 `Hoy, una de las hipótesis más estudiadas es otra: el bostezo ayudaría a enfriar el cerebro. Al abrir mucho la boca e inspirar profundamente, entra aire que podría bajar levemente la temperatura de la sangre que llega a la cabeza.`,
 `El contagio, en cambio, parece tener que ver con lo social. Algunos estudios indican que nos contagiamos más con los bostezos de familiares y amigos que con los de desconocidos, como si fuera una forma involuntaria de sintonizar con los demás.`,
 `Así, un gesto que solemos asociar al aburrimiento o al sueño resulta ser una pequeña ventana a cómo funciona nuestro cuerpo y a cómo nos conectamos con otros.`]);

const TX_CINE=TXT("El último cine del barrio",[
 `En la esquina de calle Los Aromos, entre una farmacia y un local de celulares, sobrevive el cine Rex. Su letrero luminoso perdió dos letras hace años y nadie las ha repuesto: de noche se lee «R  X».`,
 `Don Hugo, el proyeccionista, trabaja ahí desde los diecinueve años. «Antes hacíamos fila hasta la otra cuadra», recuerda mientras limpia una butaca con un paño. «Ahora, los martes, a veces doy la función para dos personas. Pero la doy igual».`,
 `Los cines de barrio comenzaron a desaparecer cuando la gente empezó a ver películas en casa, primero con el video y luego con las plataformas digitales. Las grandes salas de los centros comerciales se quedaron con el resto del público.`,
 `El Rex resiste gracias a una mezcla de terquedad y cariño. Los vecinos formaron una agrupación que paga parte de las cuentas y programa ciclos de películas antiguas los fines de semana, cuando la sala vuelve a llenarse.`,
 `Quizás no sobreviva otros diez años. Pero mientras don Hugo siga apagando las luces a la hora exacta, en ese barrio el cine seguirá siendo algo que se hace con otros.`]);

Object.assign(window.MATERIA,{
"cl:funcion":{
 add:[
`${H4("Catálogo de funciones (los verbos de las alternativas)")}
<p>Las alternativas de función empiezan casi siempre con un verbo. Conocer el repertorio y su significado preciso evita confusiones:</p>
${TB(["Verbo","Qué hace el párrafo","Señal típica"],[
 ["Contextualizar / presentar antecedentes","Sitúa en un lugar, época o situación","Fechas, lugares, \"durante mucho tiempo\""],
 ["Introducir / captar la atención","Abre el tema y engancha al lector","Pregunta retórica, anécdota, dato llamativo"],
 ["Definir","Dice qué es algo","\"se conoce como\", \"consiste en\", \"es\""],
 ["Describir","Muestra rasgos de algo o alguien","Adjetivos, detalles sensoriales"],
 ["Explicar","Dice por qué o cómo ocurre","\"se produce cuando\", \"porque\""],
 ["Ejemplificar / ilustrar","Da un caso concreto de una idea","\"por ejemplo\", nombres, lugares"],
 ["Aportar evidencia / respaldar","Prueba una afirmación","Estudios, cifras, experimentos, testimonios"],
 ["Contrastar","Opone una idea a otra","\"sin embargo\", \"en cambio\""],
 ["Refutar / descartar","Muestra que una idea es falsa","\"no ha resistido las pruebas\""],
 ["Matizar / precisar","Limita el alcance de lo dicho","\"no siempre\", \"solo en algunos casos\""],
 ["Plantear un problema","Presenta una dificultad","\"el problema\", \"preocupa\""],
 ["Proponer una solución","Sugiere qué hacer","\"es necesario\", \"una salida es\""],
 ["Reformular / recapitular","Dice de nuevo lo anterior","\"es decir\", \"en otras palabras\""],
 ["Concluir / cerrar","Resume o proyecta","\"así\", \"en suma\", reflexión final"]])}
${H4("El primero y el último")}
<p>El <b>primer párrafo</b> casi siempre introduce, contextualiza o capta la atención. El <b>último</b> casi siempre concluye, recomienda, proyecta o vuelve al inicio (cierre circular). Si la pregunta es por uno de ellos, empieza revisando esas opciones.</p>`,
`${H4("Más recursos y su función")}
${TB(["Recurso","Ejemplo","Función habitual"],[
 ["Cita textual (entre comillas)","«Antes hacíamos fila hasta la otra cuadra»","Dar voz a un testigo, aportar autenticidad o autoridad"],
 ["Cita indirecta","Algunos estudios indican que…","Respaldar con una fuente sin reproducir sus palabras"],
 ["Anécdota","Un caso personal breve","Acercar el tema, humanizar, introducir"],
 ["Ejemplo hipotético","\"Si un estudiante se duerme a las doce…\"","Hacer concreta una idea general"],
 ["Enumeración","\"aves, insectos y personas\"","Mostrar amplitud o variedad"],
 ["Pregunta retórica","\"¿Has notado que…?\"","Involucrar al lector, introducir el tema"],
 ["Analogía","\"Como un terreno que se deja descansar\"","Explicar lo desconocido con lo conocido"],
 ["Metáfora","\"una pequeña ventana a cómo funciona el cuerpo\"","Expresar una idea de forma sugerente"],
 ["Hipérbole","\"montañas de ropa\"","Enfatizar la magnitud"],
 ["Ironía","\"Tiene el mérito de olvidarse antes\"","Criticar con humor"],
 ["Definición","\"la camanchaca, una niebla espesa\"","Aclarar un término al lector"]])}
${H4("Signos de puntuación con función")}
${UL([`<b>Comillas:</b> citar palabras textuales, marcar un término usado de forma especial o irónica ("el «mérito» de la película"), o señalar un título.`,`<b>Paréntesis y rayas:</b> agregar una aclaración, un ejemplo o un comentario al margen.`,`<b>Dos puntos:</b> anunciar una explicación, una enumeración, una consecuencia o una cita.`,`<b>Puntos suspensivos:</b> dejar algo abierto, sugerir, crear expectativa.`])}`,
`${H4("Relación entre imagen y texto")}
<p>En textos con infografías, fotos o gráficos, la pregunta suele ser cómo se relacionan con el texto verbal:</p>
${TB(["Relación","Qué hace la imagen o el gráfico"],[
 ["Ilustra","Muestra visualmente lo mismo que dice el texto"],
 ["Complementa","Agrega información que el texto no da"],
 ["Ejemplifica","Muestra un caso particular de la idea general"],
 ["Respalda / evidencia","Entrega datos que prueban lo afirmado"],
 ["Contradice o tensiona","Muestra algo distinto de lo que afirma el texto"],
 ["Sintetiza","Resume en un esquema lo que el texto desarrolla"]])}
${H4("Elementos gráficos del texto")}
${UL([`<b>Títulos y subtítulos:</b> anticipan el contenido y organizan el texto en secciones.`,`<b>Negritas o destacados:</b> marcan conceptos clave.`,`<b>Epígrafe</b> (cita breve al inicio, antes del texto): anticipa el tema o el tono.`,`<b>Notas al pie:</b> aclaran términos, indican fuentes o agregan información.`,`<b>Bajada</b> (en noticias y reportajes, debajo del título): resume lo esencial.`])}
${OJO("si un gráfico \"complementa\", debe aportar algo nuevo. Si solo repite lo del texto, \"ilustra\" o \"respalda\". Lee bien qué información aporta.")}`
 ],
 nuevas:[
 {t:"Materia completa: cómo determinar la función de cualquier parte del texto",body:`
${H4("1. Qué es la función")}
<p>Es el <b>trabajo</b> que una parte (párrafo, oración, ejemplo, cita, imagen) hace dentro del texto. Se define siempre <b>en relación</b> con otra parte: un ejemplo ejemplifica <i>algo</i>, una cita respalda <i>una afirmación</i>, un párrafo contrasta <i>con lo anterior</i>.</p>
${H4("2. Método de las tres preguntas")}
${OL([`<b>¿Qué dice?</b> Resume la parte en pocas palabras.`,`<b>¿Qué había antes y qué viene después?</b> Mira el contexto.`,`<b>¿Qué agrega?</b> Elige el verbo: ejemplifica, explica, contrasta, concluye…`])}
${EJ(`Párrafo 2 de "¿Por qué bostezamos?": ¿cuál es su función?`,null,[`Qué dice: antes se creía que bostezábamos por falta de oxígeno, pero un experimento lo desmiente.`,`Antes: el párrafo 1 introduce el tema con una pregunta. Después: el 3 presenta "otra" hipótesis.`,`Qué agrega: presenta una explicación tradicional y la descarta, lo que prepara la hipótesis siguiente.`],`presentar y descartar la explicación tradicional del bostezo`)}
${H4("3. Función de una oración dentro de un párrafo")}
${UL([`<b>Oración temática:</b> anuncia la idea del párrafo.`,`<b>Oraciones de desarrollo:</b> explican, ejemplifican o prueban.`,`<b>Oración de cierre o transición:</b> concluye o prepara el párrafo siguiente.`])}
${H4("4. Organización global (estructura)")}
<p>A veces piden la estructura de todo el texto. Escríbela con tus anotaciones del margen, una por párrafo, y compárala con las alternativas, párrafo por párrafo:</p>
${TB(["Estructura frecuente","Secuencia"],[
 ["Divulgativa","Gancho → definición → explicación → evidencia → cierre"],
 ["Refutación de un mito","Creencia común → evidencia en contra → explicación actual → conclusión"],
 ["Crónica","Escena o personaje → testimonio → contexto general → situación actual → reflexión"],
 ["Problema-solución","Problema → causas → consecuencias → soluciones"],
 ["Columna","Tema → tesis → argumentos → contraargumento → conclusión"]])}
${H4("5. Función vs. contenido: la confusión clásica")}
${TB(["Pregunta","Respuesta de contenido (mal)","Respuesta de función (bien)"],[
 ["¿Función del párrafo 3?","\"Dice que el bostezo enfría el cerebro\"","\"Presenta una hipótesis alternativa a la descartada\""],
 ["¿Para qué la cita de don Hugo?","\"Para decir que antes había filas\"","\"Para contrastar, con un testimonio, el pasado y el presente del cine\""]])}`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_BOSTEZO}
${EJ(`1. ¿Cuál es la función del párrafo 1?`,[`Introducir el tema involucrando al lector con una experiencia común`,`Presentar la hipótesis principal del texto`,`Refutar una creencia sobre el bostezo`,`Concluir con una reflexión`],[`Empieza con una pregunta retórica ("¿Has notado…?") y le habla al lector ("no estás solo").`,`No explica nada todavía: engancha.`,`B es la función del párrafo 3, C la del 2 y D la del 5.`],`A`)}
${EJ(`2. En el párrafo 2, el experimento con aire más oxigenado cumple la función de:`,[`Aportar evidencia que pone en duda la explicación tradicional`,`Demostrar que el bostezo enfría el cerebro`,`Ejemplificar el contagio del bostezo`,`Describir cómo se respira correctamente`],[`La creencia: falta de oxígeno. El experimento: con más oxígeno se bosteza igual.`,`Si la causa fuera la falta de oxígeno, al tener más deberían bostezar menos. No pasó: es evidencia en contra.`,`B confunde con el párrafo 3; el experimento no prueba esa hipótesis.`],`A`)}
${EJ(`3. ¿Qué relación tiene el párrafo 3 con el 2?`,[`Presenta una hipótesis alternativa a la explicación descartada en el 2`,`Confirma la explicación del 2`,`Da un ejemplo de lo dicho en el 2`,`Resume el párrafo 2`],[`La palabra "otra" ("una de las hipótesis más estudiadas es otra") marca que viene una explicación distinta.`],`A`)}
${EJ(`4. En el párrafo 4, "como si fuera una forma involuntaria de sintonizar con los demás" sirve para:`,[`Proponer una interpretación del dato sobre familiares y amigos`,`Presentar un dato estadístico`,`Contradecir el párrafo 3`,`Definir qué es el bostezo`],[`El dato: nos contagiamos más con conocidos.`,`"Como si fuera" introduce una interpretación posible, con cautela: el bostezo sería un modo de conectar.`],`A`)}
${EJ(`5. ¿Cuál es la función del párrafo 5?`,[`Cerrar el texto resaltando que el bostezo revela aspectos del cuerpo y de la vida social`,`Agregar una nueva hipótesis`,`Refutar las hipótesis anteriores`,`Narrar una anécdota personal`],[`"Así" introduce una conclusión.`,`Retoma las dos líneas del texto: el cuerpo (párrafos 2 y 3) y la conexión con otros (párrafo 4).`,`La metáfora "una pequeña ventana" expresa que es una forma de asomarse a algo más grande.`],`A`)}
${EJ(`6. ¿Cuál alternativa describe mejor la organización del texto?`,[`Pregunta inicial, creencia descartada, hipótesis actual, explicación del contagio y conclusión`,`Problema, causas y soluciones`,`Narración de un experimento de principio a fin`,`Tesis, argumentos y contraargumentos`],[`Asigna una función a cada párrafo: 1 pregunta; 2 creencia descartada; 3 hipótesis; 4 contagio; 5 conclusión.`,`B y D son estructuras de otros tipos de texto; C toma solo una parte.`],`A`)}`},
 {t:"Guía de ejercicios",body:`
<p>Una crónica, tipo de texto frecuente en la PAES. Mezcla narración, descripción, testimonios y reflexión.</p>
${TX_CINE}
${G(1,`¿Cuál es la función del párrafo 1?`,[`Situar al lector en el lugar y mostrar el estado del cine`,`Explicar por qué cerraron los cines de barrio`,`Presentar el testimonio del proyeccionista`,`Concluir con una reflexión`],`A`,`Ubica el cine (esquina, entre farmacia y local de celulares) y describe su letrero deteriorado: contextualiza y describe.`)}
${G(2,`El detalle del letrero en que "se lee «R  X»" sugiere principalmente:`,[`El deterioro del cine y la falta de recursos para mantenerlo`,`Que el cine cambió de nombre`,`Que los vecinos no saben leer el letrero`,`Que el cine es moderno`],`A`,`Perdió letras "hace años" y "nadie las ha repuesto": abandono y escasez. Es un detalle descriptivo con valor simbólico.`)}
${G(3,`¿Qué función cumplen las citas de don Hugo en el párrafo 2?`,[`Mostrar, con un testimonio directo, el contraste entre el pasado y el presente del cine`,`Aportar datos estadísticos sobre la asistencia`,`Refutar lo dicho en el párrafo 1`,`Explicar por qué los cines desaparecen`],`A`,`"Antes hacíamos fila…" (pasado) / "Ahora… para dos personas" (presente). Las comillas indican palabras textuales: autenticidad.`)}
${G(4,`La frase "Pero la doy igual" revela principalmente:`,[`El compromiso del proyeccionista con su trabajo`,`Su molestia con el público`,`Que gana mucho dinero`,`Que piensa cerrar pronto el cine`],`A`,`Aunque haya dos espectadores, da la función: dedicación, terquedad. Prepara la idea del párrafo 4 ("terquedad y cariño").`)}
${G(5,`¿Cuál es la función del párrafo 3?`,[`Explicar el contexto general que llevó a la desaparición de los cines de barrio`,`Describir el interior del cine Rex`,`Presentar la agrupación de vecinos`,`Dar la opinión de don Hugo`],`A`,`Sale del caso particular hacia lo general: video, plataformas y salas de centros comerciales. Es contexto y causas.`)}
${G(6,`¿Qué relación se establece entre los párrafos 3 y 4?`,[`El 3 presenta la tendencia general y el 4 muestra cómo el Rex logra resistirla`,`El 4 explica las causas del 3`,`El 4 contradice los datos del 3`,`El 3 es un ejemplo del 4`],`A`,`El 3 dice que los cines de barrio desaparecen; el 4, que el Rex "resiste" gracias a los vecinos: es la excepción frente a la tendencia.`)}
${G(7,`La expresión "una mezcla de terquedad y cariño" (párrafo 4) cumple la función de:`,[`Sintetizar las razones afectivas que mantienen vivo el cine`,`Criticar a los vecinos`,`Describir la arquitectura del cine`,`Introducir un dato económico`],`A`,`Resume en dos palabras lo que explican los ejemplos que siguen (agrupación, ciclos) y lo que mostró don Hugo.`)}
${G(8,`¿Cuál es la función del párrafo 5?`,[`Cerrar con una reflexión sobre el valor colectivo del cine, pese a su futuro incierto`,`Anunciar el cierre definitivo del cine`,`Presentar un nuevo personaje`,`Explicar cómo funciona un proyector`],`A`,`"Quizás no sobreviva" (incertidumbre) + "seguirá siendo algo que se hace con otros" (valor). B exagera "quizás".`)}
${G(9,`Si la crónica incluyera un gráfico con la cantidad de cines de barrio en la ciudad durante los últimos 40 años, ¿qué función cumpliría?`,[`Respaldar con datos la tendencia descrita en el párrafo 3`,`Reemplazar el testimonio de don Hugo`,`Contradecir el párrafo 4`,`Introducir el tema del texto`],`A`,`Si el gráfico muestra una disminución, sería evidencia de que los cines de barrio desaparecieron: respalda el párrafo 3.`)}
${G(10,`¿Cuál(es) de las siguientes afirmaciones sobre la organización del texto es (son) correcta(s)? I. Va de lo particular (el Rex) a lo general (los cines de barrio) y vuelve a lo particular. II. Combina descripción, testimonio y reflexión. III. Presenta una tesis y la defiende con argumentos y contraargumentos.`,[`Solo I`,`Solo II`,`Solo I y II`,`I, II y III`],`C`,`I: párrafos 1-2 (Rex), 3 (general), 4-5 (Rex). II: descripción (1), testimonio (2), reflexión (5). III es falsa: una crónica no se organiza como una columna argumentativa, aunque tenga una mirada personal.`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Ejemplo","Corrección"],[
 ["Responder qué dice en vez de qué hace","\"El párrafo 3 dice que el bostezo enfría el cerebro\"","Usa un verbo de función: presenta, contrasta, ejemplifica…"],
 ["Confundir ejemplificar con aportar evidencia","Un experimento llamado \"ejemplo\"","Evidencia prueba algo; un ejemplo solo lo ilustra con un caso"],
 ["Confundir explicar con argumentar","Un texto divulgativo tratado como columna","Explicar es decir cómo o por qué; argumentar es defender una postura"],
 ["Elegir la función de otro párrafo","Responder \"concluir\" para el párrafo 3","Las alternativas suelen traer funciones reales de otros párrafos: ubícalas"],
 ["Ignorar la relación con el contexto","Decir \"presenta una hipótesis\" sin notar que es \"alternativa\"","La función exacta depende del párrafo anterior"],
 ["Creer que la pregunta retórica pide respuesta","\"¿Has notado…?\" → \"pide información al lector\"","Involucra, introduce o hace reflexionar"]])}
${OJO("en las alternativas de función, fíjate en la segunda mitad: \"aportar evidencia <i>que respalda la idea del párrafo 2</i>\". Puede que el verbo sea correcto y el complemento no.")}`}
 ]}
});

/* ======================= ARGUMENTATIVOS ======================= */
const TX_TAREAS=TXT("Tareas: menos es más",[
 `Cada tarde, miles de estudiantes llegan a su casa después de ocho horas de clases y abren otra vez los cuadernos. Se ha vuelto tan normal que pocas veces nos preguntamos si tiene sentido. Yo creo que no: las tareas, tal como se dan hoy, deberían reducirse drásticamente.`,
 `En primer lugar, el descanso también es parte del aprendizaje. Durante el sueño y el tiempo libre, el cerebro ordena lo aprendido en el día. Un estudiante que se acuesta a medianoche terminando una guía no está aprendiendo más: está aprendiendo peor.`,
 `En segundo lugar, las tareas aumentan la desigualdad. No es lo mismo hacer una tarea en una pieza tranquila, con internet y un adulto que ayude, que hacerla en una mesa compartida después de cuidar a los hermanos menores. Lo que se evalúa, entonces, no es solo lo que el estudiante sabe, sino las condiciones de su casa.`,
 `Se dirá que sin tareas los estudiantes no adquieren hábitos de estudio. Es cierto que el hábito importa; pero un hábito se forma con tareas breves y significativas, no con horas de ejercicios repetidos que terminan copiándose del compañero en el recreo.`,
 `No propongo eliminar todas las tareas, sino exigir que cada una tenga un propósito claro y un tiempo razonable. Lo que se aprende en la casa debería sumar a la sala de clases, no reemplazarla.`]);

const TX_CARTAS=`<p class="key">📄 <b>Carta 1</b></p><p>Señor Director: Escribo como estudiante de cuarto medio y usuaria frecuente de la biblioteca municipal. Hoy abre de lunes a viernes, de 9:00 a 17:30, justo el horario en que estamos en clases. Es decir, quienes más la necesitamos no podemos usarla. Propongo que abra los sábados y domingos, aunque sea medio día. En la comuna vecina se hizo hace dos años y, según su propio informe municipal, los préstamos aumentaron en un 40%. Sé que esto implica costos de personal; pero si la biblioteca no está abierta cuando la comunidad puede usarla, ¿para quién existe? <i>Valentina R.</i></p><p class="key">📄 <b>Carta 2 (respuesta)</b></p><p>Señor Director: La estudiante que pide abrir la biblioteca el fin de semana seguramente nunca ha trabajado un domingo. Además, si abrimos la biblioteca los domingos, después pedirán abrir el consultorio, la municipalidad y todo lo demás, y los funcionarios no descansarán nunca. Las bibliotecas siempre han abierto en días hábiles, y así debe seguir. <i>Hernán P.</i></p>`;

Object.assign(window.MATERIA,{
"cl:argumentativos":{
 add:[
`${H4("La tesis: dónde y cómo aparece")}
<p>La tesis puede ser <b>explícita</b> (escrita en una oración: "creo que…", "es necesario que…") o <b>implícita</b> (se deduce del conjunto, por ejemplo en una crónica crítica o en una reseña irónica). Suele estar en el primer párrafo (estructura deductiva) o en el último (estructura inductiva), y a veces en ambos.</p>
${H4("El esquema de un argumento (modelo de Toulmin)")}
<p>En los textos escolares chilenos se usa este modelo para analizar argumentos. Conviene conocerlo:</p>
${TB(["Elemento","Qué es","Ejemplo (\"Tareas: menos es más\")"],[
 ["Tesis o conclusión","Lo que se quiere demostrar","Las tareas deberían reducirse"],
 ["Base o datos","El hecho o la evidencia en que se apoya","El cerebro ordena lo aprendido durante el descanso"],
 ["Garantía","El principio que une la base con la tesis","Lo que perjudica el aprendizaje debería limitarse"],
 ["Respaldo","Lo que sostiene la garantía","Estudios sobre memoria y sueño"],
 ["Modalizador","Palabra que indica el grado de certeza","\"drásticamente\", \"probablemente\""],
 ["Reserva","Excepción o condición","\"No propongo eliminar todas las tareas\""]])}
${H4("Tipos de argumento, con su fuerza y su punto débil")}
${TB(["Tipo","Ejemplo","Punto débil"],[
 ["Datos / estadísticas","Los préstamos aumentaron un 40%","¿De dónde salen? ¿Muestra suficiente?"],
 ["Autoridad","Según especialistas en sueño…","¿El experto es de esa área? ¿Es imparcial?"],
 ["Ejemplificación","En la comuna vecina funcionó","Un caso no garantiza que funcione en todos"],
 ["Causa-consecuencia","Si duermen poco, aprenden peor","¿La relación causal está probada?"],
 ["Analogía","Como un músculo que se ejercita","¿Los casos son realmente comparables?"],
 ["Experiencia / testimonio","Los profesores cuentan que…","Es subjetivo y limitado"],
 ["Valores / principios","La educación debe ser igualitaria","Depende de que el lector comparta el valor"]])}`,
`${H4("Estrategias de refutación")}
<p>Refutar es responder a una objeción. Hay varias formas, y la PAES pregunta cuál usa el autor:</p>
${TB(["Estrategia","Ejemplo"],[
 ["Negar la premisa (el dato es falso)","\"No es cierto que el uso de la biblioteca haya bajado\""],
 ["Conceder y superar (sí, pero…)","\"Es cierto que el hábito importa; pero se forma con tareas breves\""],
 ["Mostrar una alternativa","\"Para eso existen los computadores de la sala\""],
 ["Mostrar consecuencias negativas de la postura contraria","\"Si se mantiene el horario, quienes más la necesitan no podrán usarla\""],
 ["Reducir el alcance","\"Eso vale para algunos cursos, no para todos\""]])}
${H4("Marcas de la voz contraria")}
${UL([`"Hay quienes dicen…", "Se dirá que…", "Algunos sostienen…", "Podría objetarse que…"`,`"Es cierto que…", "Es verdad que…", "Si bien…" (concesión)`,`"Pero…", "Sin embargo…", "No obstante…" (vuelta a la tesis)`])}
${OJO("la concesión no es un cambio de postura. Cuando el autor dice \"tienen razón en parte\", está mostrando que es razonable y fortaleciendo su tesis, no abandonándola.")}`,
`${H4("Cinco clases de enunciados")}
${TB(["Clase","Cómo reconocerlo","Ejemplo"],[
 ["Hecho","Se puede comprobar (verdadero o falso)","La biblioteca abre de 9:00 a 17:30"],
 ["Opinión o juicio de valor","Valora: bueno, malo, justo, mejor","Es una de las mejores decisiones"],
 ["Hipótesis o conjetura","Supone algo probable","Quizás no sobreviva otros diez años"],
 ["Recomendación o propuesta","Indica qué hacer","Propongo que abra los sábados"],
 ["Predicción","Afirma algo del futuro","Si abre los domingos, aumentarán los préstamos"]])}
${H4("Modalizadores: las huellas de la subjetividad")}
${UL([`<b>Adjetivos valorativos:</b> impecable, grave, injusto, absurdo, valioso.`,`<b>Adverbios:</b> lamentablemente, afortunadamente, sin duda, claramente, apenas.`,`<b>Verbos de opinión:</b> creo, pienso, considero, me parece.`,`<b>Verbos de obligación:</b> debe, es necesario, hay que.`,`<b>Condicional y subjuntivo de deseo:</b> debería, sería bueno que, ojalá.`])}
${OJO("un enunciado puede tener un dato y una valoración a la vez: \"Apenas el 30% de los estudiantes lee\" mezcla un dato (30%) con una valoración (\"apenas\" indica que le parece poco). Si te piden un hecho puro, busca uno sin valoraciones.")}`,
`${H4("Catálogo completo de falacias")}
${TB(["Falacia","En qué consiste","Ejemplo original"],[
 ["Ataque personal (ad hominem)","Descalifica a la persona, no a su argumento","\"Qué va a saber de economía, si ni terminó la universidad\""],
 ["Tú también (tu quoque)","Rechaza una crítica porque quien la hace incurre en lo mismo","\"Me dices que no use el celular en la mesa, pero tú lo usas\""],
 ["Apelación a la mayoría (ad populum)","Algo es verdad o bueno porque muchos lo creen o lo hacen","\"Todos mis amigos lo compraron, así que es buen producto\""],
 ["Autoridad irrelevante","Cita a alguien que no es experto en el tema","\"Un futbolista famoso dice que esta dieta cura la gripe\""],
 ["Generalización apresurada","Concluye sobre todos a partir de pocos casos","\"Dos turistas fueron groseros: los extranjeros son groseros\""],
 ["Falso dilema","Presenta solo dos opciones cuando hay más","\"O aprobamos esta ley o el país se hunde\""],
 ["Pendiente resbaladiza","Supone una cadena de consecuencias cada vez peores sin pruebas","\"Si hoy faltas a clases, mañana dejarás el colegio y terminarás sin futuro\""],
 ["Hombre de paja","Deforma la postura contraria para atacarla fácil","\"Los que piden ciclovías quieren prohibir los autos\""],
 ["Causa falsa (post hoc)","Supone que si algo pasó después, fue causado por lo anterior","\"Usé mi polera de la suerte y ganamos: la polera nos hizo ganar\""],
 ["Petición de principio (circular)","La conclusión ya está en la premisa","\"Es el mejor libro porque no hay otro mejor\""],
 ["Apelación a la emoción (ad misericordiam)","Busca compasión en lugar de razones","\"Merezco un 7, piense en todo lo que he sufrido este año\""],
 ["Apelación a la fuerza (ad baculum)","Amenaza en lugar de argumentar","\"Acepten la propuesta o habrá consecuencias\""],
 ["Apelación a la ignorancia","Algo es verdad porque no se ha probado lo contrario","\"Nadie ha demostrado que los fantasmas no existan; entonces, existen\""],
 ["Apelación a la tradición","Algo es correcto porque siempre se ha hecho así","\"Siempre se ha hecho así, y así debe seguir\""]])}
${OJO("una cita de autoridad NO es falacia si el experto es del área y su opinión es pertinente. Lo falaz es la autoridad irrelevante o usar la autoridad como única prueba en algo que exige evidencia.")}`
 ],
 nuevas:[
 {t:"Materia completa: el texto argumentativo de punta a punta",body:`
${H4("1. Géneros argumentativos")}
${TB(["Género","Rasgos"],[
 ["Columna de opinión","Firmada por un columnista; postura personal; lenguaje cuidado, a veces irónico"],
 ["Editorial","Postura del medio (diario o revista), sin firma personal; tono institucional"],
 ["Carta al director","Breve; escrita por un lector; suele responder a una noticia o a otra carta"],
 ["Ensayo","Reflexión extensa y personal; mezcla argumentos, citas, experiencias"],
 ["Crítica o reseña","Evalúa una obra (libro, película, disco) y la recomienda o no"],
 ["Discurso","Pensado para ser dicho ante un público; apela directamente a los oyentes"]])}
${H4("2. Convencer y persuadir")}
<p><b>Convencer</b> es apelar a la razón con argumentos y evidencias. <b>Persuadir</b> es mover a la acción o a la adhesión apelando también a emociones y valores. La tradición distingue tres recursos:</p>
${TB(["Recurso","A qué apela","Ejemplo"],[
 ["Logos","La razón: datos, lógica, causas","\"Los préstamos aumentaron un 40%\""],
 ["Ethos","La credibilidad de quien habla","\"Escribo como estudiante y usuaria frecuente de la biblioteca\""],
 ["Pathos","Las emociones del receptor","\"¿Para quién existe la biblioteca, si no para nosotros?\""]])}
${H4("3. Cómo evaluar la calidad de un argumento")}
${OL([`<b>Pertinencia:</b> ¿tiene que ver con la tesis?`,`<b>Aceptabilidad:</b> ¿la base es verdadera o creíble?`,`<b>Suficiencia:</b> ¿alcanza para la conclusión, o es un solo caso?`])}
${H4("4. Fortalecer y debilitar")}
<p>Preguntas muy típicas: "¿Qué información fortalecería (o debilitaría) el argumento del autor?". Para resolverlas:</p>
${OL([`Identifica la base y la conclusión del argumento específico.`,`Fortalece: un dato que confirme la base o que amplíe la muestra (más casos, mejor fuente).`,`Debilita: un dato que contradiga la base, que muestre otra causa posible o que indique que el caso no es comparable.`])}
${EJ(`Argumento: "La comuna vecina abrió su biblioteca los fines de semana y los préstamos subieron un 40%; por eso, aquí también deberíamos abrir". ¿Qué debilitaría el argumento?`,[`Que en la comuna vecina el aumento coincidió con la compra de miles de libros nuevos`,`Que otras dos comunas lograron resultados parecidos`,`Que los estudiantes de esta comuna digan que irían los sábados`,`Que la biblioteca de esta comuna tenga una buena colección`],[`El argumento supone que la apertura del fin de semana causó el aumento.`,`A muestra otra causa posible (los libros nuevos): debilita la relación causal.`,`B y C la fortalecen; D no tiene relación directa.`],`A`)}
${H4("5. Postura del autor frente a otras voces")}
<p>En los textos argumentativos aparecen voces ajenas: expertos, opositores, el sentido común. Pregúntate en cada caso si el autor <b>se apoya en ella</b> (la usa como respaldo), <b>la discute</b> (la refuta) o <b>la matiza</b> (concede una parte).</p>`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_TAREAS}
${EJ(`1. ¿Cuál es la tesis del autor?`,[`Las tareas deberían reducirse y tener un propósito claro y un tiempo razonable`,`Las tareas deben eliminarse por completo`,`Las tareas generan hábitos de estudio`,`Los estudiantes duermen poco`],[`Párrafo 1: "deberían reducirse drásticamente"; párrafo 5: "No propongo eliminar todas… sino exigir que cada una tenga un propósito claro y un tiempo razonable".`,`B es la trampa: exagera lo que el autor mismo niega en el párrafo 5. C es el contraargumento; D, parte de un argumento.`],`A`)}
${EJ(`2. ¿Qué tipo de argumento predomina en el párrafo 3?`,[`Una comparación entre dos situaciones de estudio para mostrar una consecuencia injusta`,`Una cita de autoridad`,`Un dato estadístico`,`Una anécdota personal del autor`],[`Contrasta "una pieza tranquila, con internet" con "una mesa compartida después de cuidar a los hermanos".`,`De esa comparación saca una consecuencia: se evalúan las condiciones de la casa. No hay cifras ni expertos.`],`A`)}
${EJ(`3. ¿Qué hace el autor en el párrafo 4?`,[`Presenta una objeción, la acepta en parte y la refuta`,`Abandona su tesis`,`Presenta un nuevo argumento a favor de las tareas`,`Ataca a quienes defienden las tareas`],[`"Se dirá que…" introduce la objeción.`,`"Es cierto que el hábito importa" es la concesión.`,`"Pero un hábito se forma con tareas breves…" es la refutación.`],`A`)}
${EJ(`4. ¿Cuál de los siguientes enunciados del texto es una opinión?`,[`Las tareas, tal como se dan hoy, deberían reducirse drásticamente`,`Muchos estudiantes tienen ocho horas de clases`,`Durante el sueño, el cerebro ordena lo aprendido`,`Algunos estudiantes hacen tareas en mesas compartidas`],[`"Deberían" y "drásticamente" marcan una valoración y una propuesta.`,`B, C y D son afirmaciones comprobables.`],`A`)}
${EJ(`5. Un lector responde: "El autor dice que las tareas no sirven para nada y que los estudiantes deben pasar la tarde jugando". ¿Qué falacia comete?`,[`Hombre de paja`,`Pendiente resbaladiza`,`Apelación a la mayoría`,`Causa falsa`],[`El autor no dijo que las tareas "no sirven para nada": dijo que deben reducirse y tener propósito.`,`El lector deforma la postura para atacarla más fácil.`],`A`)}
${EJ(`6. ¿Cuál de los siguientes datos FORTALECERÍA el argumento del párrafo 2?`,[`Un estudio que muestre que dormir menos de siete horas empeora la memoria al día siguiente`,`Una encuesta que indique que a los apoderados les gustan las tareas`,`Un dato sobre cuántas horas de clases hay en otros países`,`El testimonio de un estudiante que disfruta haciendo tareas`],[`La base del párrafo 2 es que el descanso es necesario para aprender.`,`A la confirma con evidencia sobre sueño y memoria.`,`B y D son opiniones que no tocan la relación descanso-aprendizaje; C no se relaciona directamente.`],`A`)}`},
 {t:"Guía de ejercicios",body:`
${TX_CARTAS}
${G(1,`¿Cuál es la tesis de la carta 1?`,[`La biblioteca municipal debería abrir los fines de semana`,`La biblioteca tiene pocos libros`,`Los funcionarios trabajan demasiado`,`Los estudiantes no leen`],`A`,`"Propongo que abra los sábados y domingos, aunque sea medio día". Todo lo demás la apoya.`)}
${G(2,`El caso de la comuna vecina es un argumento basado en:`,[`Un ejemplo con un dato estadístico`,`La opinión de un experto`,`Una analogía con un músculo`,`Una apelación a la tradición`],`A`,`Es un caso concreto ("en la comuna vecina se hizo") con una cifra ("aumentaron en un 40%") tomada de un informe.`)}
${G(3,`¿Qué hace la autora de la carta 1 en la oración "Sé que esto implica costos de personal; pero…"?`,[`Concede un punto en contra y lo supera con otro argumento`,`Abandona su propuesta`,`Ataca a los funcionarios`,`Presenta un dato estadístico`],`A`,`Reconoce un costo (concesión) y responde con "pero" que la biblioteca debe estar abierta cuando la comunidad puede usarla (refutación).`)}
${G(4,`¿Qué función cumple la pregunta final de la carta 1?`,[`Reforzar la tesis haciendo reflexionar al lector sobre el propósito de la biblioteca`,`Pedir información al director del diario`,`Introducir un tema nuevo`,`Presentar un contraargumento`],`A`,`Es una pregunta retórica: no espera respuesta, sino que el lector concluya que la biblioteca debe servir a quienes la necesitan.`)}
${G(5,`¿Cuál de los siguientes enunciados de la carta 1 es un hecho?`,[`Hoy abre de lunes a viernes, de 9:00 a 17:30`,`Quienes más la necesitamos no podemos usarla`,`Propongo que abra los sábados y domingos`,`¿Para quién existe?`],`A`,`Es comprobable. B es una valoración (aunque se apoye en el horario); C es una propuesta; D es una pregunta retórica.`)}
${G(6,`La primera oración de la carta 2 ("seguramente nunca ha trabajado un domingo") es un ejemplo de:`,[`Ataque personal`,`Falso dilema`,`Generalización apresurada`,`Argumento de autoridad`],`A`,`No discute la propuesta: descalifica a quien la hace, suponiendo algo de su vida.`)}
${G(7,`La segunda oración de la carta 2 comete la falacia de:`,[`Pendiente resbaladiza`,`Apelación a la emoción`,`Petición de principio`,`Tú también`],`A`,`Supone sin pruebas una cadena: biblioteca → consultorio → municipalidad → funcionarios que nunca descansan.`)}
${G(8,`"Las bibliotecas siempre han abierto en días hábiles, y así debe seguir" es una:`,[`Apelación a la tradición`,`Cita de autoridad`,`Estadística`,`Concesión`],`A`,`Justifica que algo es correcto solo porque siempre se ha hecho así.`)}
${G(9,`¿Cuál de los siguientes datos FORTALECERÍA la propuesta de la carta 1?`,[`Una encuesta en la comuna donde la mayoría de los estudiantes declara que iría a la biblioteca los fines de semana`,`Que la biblioteca tiene una sala de computadores`,`Que los funcionarios prefieren no trabajar los domingos`,`Que la comuna vecina tiene más habitantes`],`A`,`Muestra que existe una demanda real en esta comuna, lo que hace más probable que la apertura sirva. C debilita; D podría incluso debilitar (no son comparables).`)}
${G(10,`¿Cuál de los siguientes hechos DEBILITARÍA el argumento basado en la comuna vecina?`,[`Que allí el aumento de préstamos coincidió con la apertura de una sala de estudio nueva`,`Que el aumento se mantuvo durante los dos años`,`Que otras comunas también ampliaron horarios con éxito`,`Que el informe municipal fue revisado por expertos`],`A`,`Si hubo otro cambio al mismo tiempo, el aumento podría deberse a él y no al nuevo horario. B, C y D fortalecen.`)}
${G(11,`¿Cuál(es) de las siguientes afirmaciones sobre la relación entre las cartas es (son) correcta(s)? I. La carta 2 no responde al argumento del horario de la carta 1. II. La carta 2 usa razonamientos falaces. III. Ambas cartas comparten la misma tesis.`,[`Solo II`,`Solo I y II`,`Solo II y III`,`I, II y III`],`B`,`I: la carta 2 no discute que el horario coincida con las clases: verdadera. II: usa ataque personal, pendiente resbaladiza y apelación a la tradición: verdadera. III: sus tesis son opuestas: falsa.`)}
${G(12,`"Si no apoyas la jornada completa, es que no te importa la educación de los niños." ¿Qué falacia es?`,[`Falso dilema`,`Causa falsa`,`Apelación a la ignorancia`,`Autoridad irrelevante`],`A`,`Reduce todo a dos opciones (apoyar la jornada o despreciar la educación), cuando se puede valorar la educación y discrepar de esa medida.`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Ejemplo","Corrección"],[
 ["Confundir la tesis con un argumento","\"El descanso es parte del aprendizaje\" como tesis","La tesis es lo que se quiere demostrar; los argumentos la sostienen"],
 ["Exagerar la tesis","\"El autor quiere eliminar las tareas\"","Lee las reservas: \"no propongo eliminar todas\""],
 ["Atribuir al autor la voz contraria","\"El autor piensa que sin tareas no hay hábitos\"","\"Se dirá que…\" introduce lo que otros piensan"],
 ["Llamar falacia a todo argumento débil","Un ejemplo único llamado \"ataque personal\"","Cada falacia tiene un mecanismo propio: identifícalo"],
 ["Confundir generalización con pendiente resbaladiza","\"Si hoy faltas, mañana dejarás el colegio\" como generalización","Generalización: de pocos a todos. Pendiente: cadena de consecuencias"],
 ["Confundir ataque personal con tú también","\"Tú también lo haces\" como ataque personal","Tú también responde a una crítica señalando la incoherencia del crítico"],
 ["Pensar que un dato hace objetivo un texto","Una columna con cifras","Los datos sirven a una postura; el texto sigue siendo argumentativo"]])}
${OJO("en las preguntas de fortalecer y debilitar, ignora si el dato es \"interesante\". Lo único que importa es si afecta la relación entre la base y la conclusión del argumento específico.")}`}
 ]},

/* ======================= LITERARIOS ======================= */
"cl:literarios":{
 add:[
`${H4("Persona gramatical y grado de conocimiento")}
<p>Para definir un narrador hay que mirar dos cosas: <b>en qué persona</b> habla y <b>cuánto sabe</b>.</p>
${TB(["Narrador","Persona","Cuánto sabe","Señal"],[
 ["Protagonista","1.ª","Su propia vida, sus pensamientos","\"Yo me aburría\""],
 ["Testigo","1.ª (a veces 3.ª)","Lo que vio u oyó de otros; no lee mentes","\"La vi salir con su maleta\""],
 ["Omnisciente","3.ª","Todo: pasado, futuro, pensamientos de todos; puede opinar","\"Clara pensaba en la entrevista\""],
 ["De conocimiento relativo (equisciente)","3.ª","Lo que sabe un solo personaje, a quien acompaña","Sigue a un personaje y solo conoce su mente"],
 ["Objetivo (de cámara)","3.ª","Solo lo observable: acciones y diálogos","\"Se secó las manos en el delantal\""]])}
${H4("Las formas de reproducir lo que dicen o piensan los personajes")}
${TB(["Estilo","Cómo es","Ejemplo"],[
 ["Directo","Se reproducen las palabras exactas, con raya o comillas","—Llegó por fin —dijo."],
 ["Indirecto","El narrador cuenta lo que dijo el personaje con \"que\"","Dijo que por fin había llegado."],
 ["Indirecto libre","El pensamiento del personaje se mezcla con la voz del narrador, sin verbo introductorio","Clara miró sus zapatos. ¿Y si llegaba tarde?"]])}
${OJO("en el estilo indirecto libre, la voz del narrador en tercera persona \"se contagia\" del modo de pensar del personaje. Si aparece una pregunta o una exclamación que claramente es del personaje, pero sin raya ni \"pensó\", es indirecto libre.")}`,
`${H4("Personajes: clasificaciones")}
${TB(["Criterio","Tipos"],[
 ["Importancia","Protagonista (principal), antagonista (se opone), secundarios, incidentales"],
 ["Profundidad","Planos (un solo rasgo, previsibles) / redondos (complejos, contradictorios)"],
 ["Evolución","Estáticos (no cambian) / dinámicos (cambian durante el relato)"],
 ["Caracterización","Directa (el narrador dice cómo es) / indirecta (se deduce de sus acciones y palabras)"]])}
${H4("Tiempo: historia y relato")}
<p>La <b>historia</b> es el orden real de los hechos; el <b>relato</b> es el orden en que se cuentan.</p>
${TB(["Técnica","Qué es","Ejemplo"],[
 ["Lineal","Orden cronológico","Del amanecer a la noche"],
 ["In media res","Empieza en medio de la acción","\"Ya iban por la tercera curva cuando…\""],
 ["In extrema res","Empieza por el final","\"Nadie supo por qué Elena dejó la casa\""],
 ["Analepsis (retrospección)","Salto al pasado","\"Cuando era niño, mi abuelo…\""],
 ["Prolepsis (anticipación)","Salto al futuro","\"Años después recordaría esa tarde\""],
 ["Elipsis","Se omite un tiempo","\"Treinta años después…\""],
 ["Resumen","Mucho tiempo en pocas líneas","\"Durante todo el invierno pasó frente a la vitrina\""],
 ["Escena","El tiempo del relato se acerca al de la historia","Diálogos"]])}
${H4("Espacio y ambiente")}
${UL([`<b>Espacio físico:</b> dónde ocurre (un paradero, un muelle, una cocina).`,`<b>Espacio social:</b> el medio económico y cultural (una familia con pocos recursos).`,`<b>Espacio psicológico o ambiente:</b> la atmósfera emocional (lluvia y espera = incomodidad, ansiedad).`])}`,
`${H4("Tipos de conflicto")}
${TB(["Conflicto","Ejemplo"],[
 ["Interno (consigo mismo)","Clara duda de sí misma antes de la entrevista"],
 ["Con otro personaje","Dos hermanos disputan la herencia"],
 ["Con la sociedad","Un personaje enfrenta prejuicios o normas"],
 ["Con la naturaleza","Un pescador enfrenta una tormenta"],
 ["Con el destino o lo sobrenatural","Un personaje no puede escapar de una profecía"]])}
${H4("Estructura del relato")}
${OL([`<b>Situación inicial:</b> presenta personajes, espacio y equilibrio.`,`<b>Quiebre o conflicto:</b> algo rompe el equilibrio.`,`<b>Desarrollo:</b> acciones para resolver el conflicto.`,`<b>Clímax:</b> momento de máxima tensión.`,`<b>Desenlace:</b> resolución. Puede ser <b>cerrado</b> (se resuelve) o <b>abierto</b> (queda en suspenso).`])}
${H4("Tema, motivo y símbolo")}
${UL([`<b>Tema:</b> idea abstracta de fondo (la memoria, la soledad, la solidaridad).`,`<b>Motivo:</b> situación o elemento que se repite y ayuda a construir el tema (el viaje, la espera, la casa vacía).`,`<b>Símbolo:</b> objeto concreto que representa algo abstracto, sostenido por pistas del texto (la carpeta apretada = ansiedad; soltarla = alivio).`])}
${OJO("un símbolo necesita apoyo textual: aparece en un momento clave, se repite o cambia junto con el personaje. No todo objeto es un símbolo.")}`
 ],
 nuevas:[]
}
});

const TX_PARADERO=TXT("El paradero",[
 `Llovía desde el lunes. En el paradero de la esquina, bajo un techo que goteaba por tres agujeros, esperaban una señora con bolsas de feria, un hombre de corbata que miraba el celular cada diez segundos y Clara, que tenía dieciséis años y una carpeta forrada en plástico apretada contra el pecho.`,
 `La micro no llegaba. El hombre de corbata resopló y dijo, a nadie en particular, que este país no tenía remedio. La señora le ofreció un pan amasado de su bolsa. Él dudó, como si aceptar fuera una derrota, y finalmente lo tomó.`,
 `Clara pensaba en la entrevista. Había ensayado frente al espejo cada respuesta, pero ahora, con los zapatos mojados, todas le parecían de otra persona. ¿Y si llegaba tarde? ¿Y si le miraban los zapatos?`,
 `—¿Para dónde va, mijita? —le preguntó la señora. —A una beca —dijo Clara, y se sorprendió de decirlo en voz alta. La señora sacó un pañuelo de la bolsa y le secó la carpeta sin pedir permiso. El hombre de corbata guardó el celular.`,
 `Cuando la micro apareció por fin, doblando la esquina con los focos encendidos a plena mañana, los tres subieron en silencio. Nadie dijo nada más. Pero Clara, mientras pagaba, notó que ya no apretaba la carpeta.`]);

const TX_POEMA=`<p class="key">📄 <b>Texto A: "Puerto" (poema)</b></p><p>Te escribo, mar, desde la orilla gris<br>donde mi padre ataba sus redes al alba.<br>Tú te llevaste sus botes y su voz,<br>y me dejaste esta sal en la garganta.<br>Aun así vuelvo cada tarde a mirarte,<br>como quien visita una casa<br>donde ya nadie abre la puerta.</p>`;
const TX_DRAMA=`<p class="key">📄 <b>Texto B: fragmento dramático</b></p><p><i>(Cocina de una casa modesta. Noche. ROSA plancha una camisa. Entra JULIO, con uniforme de guardia de seguridad, y se sienta sin saludar.)</i></p><p>ROSA: Te guardé comida.<br>JULIO: No tengo hambre.<br>ROSA: <i>(Sin dejar de planchar.)</i> Llamaron del liceo. Dicen que la Pía es la mejor del curso.<br>JULIO: <i>(Levanta la vista por primera vez.)</i> ¿La mejor?<br>ROSA: La mejor. <i>(Pausa.)</i> Quieren que postule a la universidad.<br>JULIO: <i>(Se pone de pie y va hacia la ventana. Aparte.)</i> Y yo que pensaba que este uniforme no servía para nada.</p>`;

window.MATERIA["cl:literarios"].nuevas=[
 {t:"Materia completa: géneros literarios, lírica, drama y figuras",body:`
${H4("1. Los tres géneros literarios")}
${TB(["Género","Quién habla","Forma","Elementos clave"],[
 ["Narrativo","Un narrador","Prosa: cuento, novela, microcuento, leyenda","Narrador, personajes, acciones, tiempo, espacio"],
 ["Lírico","Un hablante lírico","Generalmente en verso: poema","Hablante, objeto, motivo, temple de ánimo, figuras"],
 ["Dramático","Los personajes, sin narrador","Diálogos y acotaciones: obra de teatro","Conflicto dramático, acotaciones, actos y escenas"]])}
${H4("2. El género lírico")}
${UL([`<b>Hablante lírico:</b> la voz que expresa el poema (no es el autor).`,`<b>Objeto lírico:</b> el ser, cosa o situación que provoca el sentimiento (en "Puerto", el mar).`,`<b>Motivo lírico:</b> el sentimiento o idea central (la pérdida del padre, el duelo).`,`<b>Temple de ánimo:</b> el estado emocional del hablante (nostálgico, dolido, esperanzado).`])}
${TB(["Actitud lírica","Qué hace el hablante","Ejemplo"],[
 ["Enunciativa","Describe o narra algo externo, en tercera persona","\"La tarde cae sobre el puerto viejo\""],
 ["Apostrófica","Se dirige a un tú (persona, objeto, idea)","\"Te escribo, mar\""],
 ["Carmínica","Expresa su propio mundo interior, en primera persona","\"Tengo el pecho lleno de inviernos\""]])}
${H4("3. El género dramático")}
${UL([`<b>Diálogo:</b> lo que dicen los personajes; es la base del texto.`,`<b>Acotaciones:</b> indicaciones en cursiva o paréntesis sobre espacio, gestos, tono y movimientos. Revelan emociones que el diálogo no dice ("Levanta la vista por primera vez").`,`<b>Aparte:</b> lo que un personaje dice para sí o para el público; los demás personajes no lo escuchan.`,`<b>Monólogo:</b> un personaje habla solo, en voz alta, durante un tiempo largo.`,`<b>Acto y escena:</b> el acto es una gran unidad (suele cerrar con el telón); la escena cambia cuando entra o sale un personaje.`,`<b>Subgéneros:</b> tragedia (conflicto que termina en la caída del protagonista), comedia (conflicto cotidiano con humor y final feliz), drama (mezcla ambos, cercano a la vida real).`])}
${H4("4. Figuras literarias (con ejemplos originales)")}
${TB(["Figura","Qué es","Ejemplo"],[
 ["Comparación o símil","Relaciona dos elementos con un nexo (como, igual que, cual)","Sus ojos brillaban como faroles en la niebla"],
 ["Metáfora","Identifica un elemento con otro sin nexo","La ciudad es una colmena de ventanas"],
 ["Personificación","Atribuye rasgos humanos a algo no humano","El viento golpeaba la puerta pidiendo entrar"],
 ["Hipérbole","Exageración expresiva","Te he llamado un millón de veces"],
 ["Antítesis","Contrapone ideas opuestas","Tan cerca de la casa y tan lejos de la familia"],
 ["Oxímoron","Une dos palabras contradictorias","Un silencio ensordecedor"],
 ["Paradoja","Idea aparentemente absurda que esconde una verdad","Su silencio lo decía todo"],
 ["Anáfora","Repite palabras al inicio de versos o frases","Te busqué en la plaza, te busqué en la playa, te busqué en cada calle"],
 ["Sinestesia","Mezcla sensaciones de distintos sentidos","El amarillo tibio de la tarde"],
 ["Hipérbaton","Altera el orden habitual de la oración","De la casa vieja las ventanas cerradas están"],
 ["Metonimia","Nombra algo por otra cosa relacionada (contenido por continente, autor por obra)","Se tomó dos tazas"],
 ["Sinécdoque","Nombra el todo por una parte o viceversa","Hay cuatro bocas que alimentar"],
 ["Epíteto","Adjetivo que destaca una cualidad propia del sustantivo","La blanca nieve"],
 ["Enumeración","Serie de elementos","Había libros, cajas, platos, recuerdos"],
 ["Apóstrofe","Dirigirse a alguien o algo ausente","Oh mar, ¿por qué te llevaste a mi padre?"],
 ["Aliteración","Repetición de sonidos","Susurra el sauce su sueño silencioso"],
 ["Ironía","Decir lo contrario de lo que se piensa","\"¡Qué día tan lindo!\", bajo un aguacero"]])}
${H4("5. Tipos de mundo narrado")}
${TB(["Mundo","Rasgo"],[
 ["Realista","Todo ocurre como en la vida real"],
 ["Fantástico","Un hecho inexplicable irrumpe en un mundo real y produce duda o inquietud"],
 ["Maravilloso","Lo sobrenatural es normal y nadie se sorprende (cuentos de hadas)"],
 ["Ciencia ficción","Avances científicos o tecnológicos imaginados"],
 ["Policial","Un enigma o crimen que se investiga"]])}
${OJO("la PAES no pide definiciones memorizadas: pide reconocer el efecto. \"Me dejaste esta sal en la garganta\" no se pregunta como \"¿qué figura es?\", sino como \"¿qué expresa?\" (un dolor, un llanto contenido).")}`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_PARADERO}
${EJ(`1. ¿Qué tipo de narrador tiene el relato?`,[`Un narrador en tercera persona que conoce los pensamientos de Clara`,`Un narrador protagonista en primera persona`,`Un narrador testigo que es uno de los pasajeros`,`Un narrador objetivo que solo registra acciones`],[`No hay "yo": tercera persona. Se descartan B y C.`,`El narrador dice "Clara pensaba en la entrevista" y "todas le parecían de otra persona": accede a su mente. Se descarta D.`],`A`)}
${EJ(`2. Las preguntas "¿Y si llegaba tarde? ¿Y si le miraban los zapatos?" corresponden a:`,[`Pensamientos de Clara presentados en estilo indirecto libre`,`Un diálogo entre Clara y la señora`,`Preguntas del narrador al lector`,`Palabras del hombre de corbata`],[`No hay raya ni verbo "pensó", pero son claramente las dudas de Clara (vienen después de "Clara pensaba en la entrevista").`,`El narrador en tercera persona se mezcla con la voz de la personaje: indirecto libre.`],`A`)}
${EJ(`3. "Él dudó, como si aceptar fuera una derrota" sugiere que el hombre de corbata:`,[`Es orgulloso y le cuesta recibir ayuda de otros`,`No tenía hambre`,`Desconfiaba de la higiene del pan`,`Estaba enojado con la señora`],[`La comparación "como si aceptar fuera una derrota" muestra que para él recibir es perder: orgullo.`,`Es coherente con su actitud: se queja "a nadie en particular" y mira el celular aislado.`],`A`)}
${EJ(`4. ¿Qué indica que, al final, Clara "ya no apretaba la carpeta"?`,[`Que su ansiedad disminuyó gracias al gesto de los desconocidos`,`Que perdió la carpeta en la micro`,`Que decidió no ir a la entrevista`,`Que la carpeta ya estaba seca`],[`Al inicio, la carpeta "apretada contra el pecho" expresa tensión.`,`Entre medio: la señora le seca la carpeta y el hombre guarda el celular (atención hacia ella).`,`Soltar la carpeta es el símbolo del cambio interior: se calmó.`],`A`)}
${EJ(`5. ¿Cuál de los personajes muestra un cambio de actitud en el relato?`,[`El hombre de corbata, que pasa del aislamiento y la queja a prestar atención a los demás`,`La señora, que pasa de la generosidad al enojo`,`El chofer de la micro`,`Ninguno cambia`],[`Al inicio: mira el celular "cada diez segundos" y se queja.`,`Luego acepta el pan y, tras oír a Clara, "guardó el celular": se abre a los otros.`,`Clara también cambia, pero no está entre las alternativas; la señora es constante en su generosidad.`],`A`)}
${EJ(`6. ¿Cuál es el tema del relato?`,[`La solidaridad silenciosa entre desconocidos`,`La mala calidad del transporte público`,`La importancia de las becas`,`El clima lluvioso de la ciudad`],[`Tres desconocidos, cada uno en su mundo, se conectan con gestos mínimos (pan, pañuelo, celular guardado) y sin grandes palabras ("Nadie dijo nada más").`,`B y D son parte del ambiente; C es un detalle de la trama.`],`A`)}`},
 {t:"Guía de ejercicios",body:`
${NIV("Parte 1: lírica")}
${TX_POEMA}
${G(1,`¿A quién se dirige el hablante lírico?`,[`Al mar`,`A su padre`,`A un pescador`,`Al lector`],`A`,`"Te escribo, mar": se dirige al mar como a un tú. Es una actitud apostrófica.`)}
${G(2,`¿Cuál es el motivo lírico del poema?`,[`El dolor por la pérdida del padre, que el mar se llevó`,`La belleza del paisaje costero`,`El oficio de los pescadores`,`El deseo de viajar`],`A`,`"Tú te llevaste sus botes y su voz": el padre ya no está. Todo el poema gira en torno a esa ausencia.`)}
${G(3,`La expresión "me dejaste esta sal en la garganta" sugiere:`,[`Un dolor o un llanto contenido`,`Que el hablante tragó agua de mar`,`Que el hablante trabaja salando pescado`,`Que el hablante está enfermo`],`A`,`La sal se asocia a las lágrimas y al mar; "en la garganta" evoca la sensación de un nudo al contener el llanto. Es lenguaje figurado.`)}
${G(4,`Los últimos tres versos ("como quien visita una casa / donde ya nadie abre la puerta") son una comparación que expresa:`,[`La fidelidad del hablante a un lugar marcado por la ausencia`,`El deseo de comprar una casa frente al mar`,`El enojo del hablante con sus vecinos`,`Que el mar está cerrado al público`],`A`,`Vuelve "cada tarde" aunque nadie lo espere: como visitar una casa vacía. Expresa una costumbre de duelo y fidelidad. El nexo "como" marca la comparación.`)}
${G(5,`¿Qué temple de ánimo predomina?`,[`Nostálgico y doliente`,`Eufórico`,`Indiferente`,`Burlón`],`A`,`Orilla "gris", pérdida, "sal en la garganta", casa vacía: tristeza y añoranza.`)}
${NIV("Parte 2: drama")}
${TX_DRAMA}
${G(6,`¿Qué función cumplen las acotaciones del fragmento?`,[`Indicar el espacio, los gestos y los cambios de actitud de los personajes`,`Reproducir los pensamientos del autor`,`Narrar hechos ocurridos antes de la escena`,`Presentar la opinión del público`],`A`,`Ubican la escena (cocina, noche) y muestran gestos clave: Julio se sienta sin saludar, levanta la vista "por primera vez", va a la ventana.`)}
${G(7,`La acotación "Levanta la vista por primera vez" muestra que:`,[`La noticia sobre su hija rompe la indiferencia con que Julio había llegado`,`Julio tiene problemas de visión`,`Julio no escuchó la primera frase de Rosa`,`Julio está enojado con Rosa`],`A`,`Hasta ese momento, Julio llega sin saludar y rechaza la comida. La noticia de la Pía es lo primero que lo hace reaccionar.`)}
${G(8,`¿Qué significa que la última intervención de Julio sea un "aparte"?`,[`Que Rosa no la escucha: Julio la dice para sí o para el público`,`Que Julio sale de escena`,`Que Julio habla por teléfono`,`Que Julio grita`],`A`,`Por convención teatral, el aparte no lo oyen los otros personajes. Así, el público conoce un sentimiento íntimo que Julio no comparte con Rosa.`)}
${G(9,`¿Qué se infiere de "Y yo que pensaba que este uniforme no servía para nada"?`,[`Julio descubre que su trabajo sacrificado tiene sentido porque ayuda al futuro de su hija`,`Julio quiere renunciar a su trabajo`,`Julio cree que el uniforme es feo`,`Julio se siente avergonzado de su hija`],`A`,`El uniforme representa su trabajo. Antes lo sentía inútil; la noticia de la Pía le da sentido a su esfuerzo. Es un cambio en el personaje.`)}
${NIV("Parte 3: narrador y figuras")}
${G(10,`"Nunca le conté a nadie lo que vi esa noche en la casa de los Méndez. Ellos tampoco supieron que yo estaba detrás de la reja." ¿Qué narrador es?`,[`Testigo, en primera persona`,`Protagonista, en primera persona`,`Omnisciente, en tercera persona`,`Objetivo, en tercera persona`],`A`,`Habla en primera persona ("yo estaba"), pero cuenta lo que vio de otros (los Méndez) desde afuera, escondido. Es testigo.`)}
${G(11,`"La micro avanzaba tosiendo humo, cansada de subir la misma cuesta todos los días." ¿Qué figura predomina?`,[`Personificación`,`Hipérbaton`,`Antítesis`,`Epíteto`],`A`,`"Tosiendo" y "cansada" son acciones y estados humanos atribuidos a un vehículo.`)}
${G(12,`¿Cuál(es) de los siguientes enunciados es (son) correcto(s)? I. En un texto dramático, las acotaciones las dice un narrador en voz alta. II. Un poema puede tener un hablante lírico que no coincide con el autor. III. En el estilo indirecto, el narrador reproduce lo que dijo un personaje usando "que".`,[`Solo I`,`Solo II`,`Solo II y III`,`I, II y III`],`C`,`I es falsa: en el drama no hay narrador; las acotaciones son indicaciones escritas para la puesta en escena. II y III son correctas.`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Ejemplo","Corrección"],[
 ["Confundir autor con narrador o hablante","\"El autor siente pena por su padre\"","Di \"el hablante\" o \"el narrador\": son voces creadas"],
 ["Creer que primera persona = protagonista","Narrador testigo que dice \"yo\"","Pregunta: ¿de quién es la historia?"],
 ["Resumir la trama como tema","\"Tres personas esperan la micro\"","El tema es un concepto: \"la solidaridad\""],
 ["Ver símbolos en todo","El color de la micro como símbolo de esperanza","Un símbolo necesita pistas: repetición, momento clave, cambio"],
 ["Leer literalmente el lenguaje figurado","\"Sal en la garganta\" = comió algo salado","Pregunta qué emoción o idea expresa"],
 ["Ignorar las acotaciones en el drama","Responder solo con los diálogos","Las acotaciones muestran lo que los personajes no dicen"],
 ["Confundir comparación con metáfora","\"Como faroles\" llamado metáfora","Si hay nexo (como, cual, igual que), es comparación"]])}
${OJO("en los cuentos de la PAES, los detalles finales casi siempre cierran un círculo con el inicio (la carpeta apretada / soltada, el niño aburrido / el adulto que repite el gesto). Compara el primer y el último párrafo.")}`}
];

/* ======================= PROPÓSITO, TONO Y POSTURA ======================= */
const TX_ASCENSOR=TXT("Elogio del ascensor descompuesto",[
 `Quiero agradecer públicamente a la administración del edificio por mantener el ascensor descompuesto durante los últimos tres meses. Gracias a su generosa falta de diligencia, los vecinos del piso doce hemos descubierto el ejercicio físico.`,
 `Doña Marta, del 1204, ya sube las bolsas del supermercado en solo veinte minutos, con apenas cuatro pausas. Los niños del 1208 aprendieron a contar hasta 240, que es el número exacto de peldaños. Y yo, que antes saludaba a los vecinos con prisa dentro de un cubículo metálico, ahora converso largamente con ellos en cada descanso, porque ninguno tiene aire para seguir subiendo.`,
 `Algunos malagradecidos han enviado cartas. Dicen que hay personas mayores que no han salido de su departamento desde agosto. Exageran: salir está sobrevalorado.`,
 `En la última reunión, la administración nos aseguró que el repuesto «está en camino». No sabemos desde dónde viene. Sospechamos que a pie, y por la escalera.`]);

Object.assign(window.MATERIA,{
"cl:proposito":{
 add:[
`${H4("Propósito según el tipo de texto")}
${TB(["Texto","Propósito principal","Pistas"],[
 ["Noticia","Informar un hecho reciente","Tercera persona, datos, fuentes, sin opinión explícita"],
 ["Artículo de divulgación","Explicar un fenómeno a no especialistas","Definiciones, ejemplos, analogías"],
 ["Columna, editorial, carta","Persuadir u opinar","Primera persona, valoraciones, argumentos"],
 ["Reseña o crítica","Evaluar una obra","Adjetivos valorativos, recomendación"],
 ["Afiche o publicidad","Persuadir para actuar o comprar","Imperativos, eslóganes, imágenes"],
 ["Instructivo, receta, reglamento","Instruir o normar","Pasos, imperativos, \"debe\", \"se prohíbe\""],
 ["Cuento, poema","Expresar, recrear, entretener","Mundo ficticio, lenguaje figurado"],
 ["Crónica","Relatar y hacer vivir un hecho real, con mirada personal","Descripción, testimonios, reflexión"]])}
${H4("Cómo determinar el propósito en 3 pasos")}
${OL([`<b>¿Quién escribe y dónde?</b> Un columnista en un diario, un científico en una revista, un lector en una carta.`,`<b>¿Qué verbos predominan?</b> Explicar (\"se produce\", \"consiste\") vs. persuadir (\"debemos\", \"es necesario\") vs. narrar (pasados).`,`<b>¿Qué quiere que haga o piense el lector al terminar?</b> Que sepa algo, que cambie de opinión, que actúe, que sienta.`])}
${OJO("las alternativas de propósito suelen tener dos verbos: \"explicar… y proponer…\". Revisa que el texto haga <b>ambas</b> cosas.")}`,
`${H4("Repertorio de tonos")}
${TB(["Tono","Cómo se nota","Ejemplo"],[
 ["Objetivo / neutro","Datos, tercera persona, sin adjetivos valorativos","El sismo tuvo magnitud 5,1"],
 ["Crítico","Señala defectos con argumentos","El guion no está a la altura del elenco"],
 ["Irónico","Dice lo contrario de lo que piensa","Gracias a su generosa falta de diligencia…"],
 ["Sarcástico","Ironía más agresiva y mordaz, con intención de herir o ridiculizar","Exageran: salir está sobrevalorado"],
 ["Humorístico","Busca hacer reír, sin necesariamente criticar","Juegos de palabras, situaciones absurdas"],
 ["Nostálgico","Añora el pasado","Aquellas tardes no volverán"],
 ["Entusiasta","Celebra con energía","¡Una experiencia imperdible!"],
 ["Preocupado","Advierte un problema con moderación","Preocupa la disminución de colonias"],
 ["Alarmista","Exagera el peligro","Si no actuamos hoy, mañana no habrá nada"],
 ["Reflexivo","Medita, plantea preguntas, matiza","Quizás el mayor valor no se mide en pesos"],
 ["Indignado","Expresa enojo por una injusticia","¡Es inaceptable que…!"],
 ["Conciliador","Busca acuerdo entre posturas","Ambas partes tienen algo de razón"]])}
${H4("Cómo reconocer la ironía")}
${OL([`Compara lo que se dice con la situación: ¿un elogio para algo claramente malo?`,`Busca exageraciones de cortesía ("generosa", "agradecer públicamente").`,`Busca el contraste que delata: "sube las bolsas en <i>solo</i> veinte minutos" (veinte minutos es mucho).`])}`,
`${H4("Tipos de postura")}
${TB(["Postura","Ejemplo"],[
 ["A favor","\"Es una de las mejores decisiones\""],
 ["En contra","\"Insistir en esto es un error\""],
 ["Matizada (a favor o en contra con reparos)","\"Desfavorable, aunque reconoce la calidad de los efectos\""],
 ["Neutral o expositiva","Presenta las posturas sin tomar partido"]])}
${H4("Los verbos introductores delatan al autor")}
<p>Cuando el autor cita a otros, el verbo que elige muestra si está de acuerdo:</p>
${TB(["Verbo","Qué sugiere del autor"],[
 ["explica, demuestra, muestra, aclara","Acepta lo que dice el otro"],
 ["afirma, señala, sostiene, indica","Neutral"],
 ["admite, reconoce","El otro concede algo que le costaba aceptar"],
 ["pretende, alega, asegura, insiste en","Desconfianza o distancia"],
 ["reconoce por fin","Crítica: debió reconocerlo antes"]])}
${H4("Comillas de distancia")}
<p>Cuando el autor pone entre comillas una palabra ajena sin necesidad, suele marcar que no está de acuerdo: la administración dijo que el repuesto «está en camino» → el autor duda de esa promesa.</p>
${OJO("una concesión (\"eso sí\", \"aunque\") no cambia la postura general. Para determinar la postura, mira el peso final del texto y la conclusión.")}`
 ],
 nuevas:[
 {t:"Materia completa: funciones del lenguaje, géneros periodísticos y situación comunicativa",body:`
${H4("1. Las funciones del lenguaje")}
<p>Cada mensaje cumple una función predominante, según el elemento de la comunicación en que se centra:</p>
${TB(["Función","Se centra en","Ejemplo"],[
 ["Referencial (informativa)","El tema o referente","La camanchaca es una niebla costera"],
 ["Apelativa (conativa)","El receptor: busca que actúe","¡Inscríbete hoy!"],
 ["Emotiva (expresiva)","El emisor: sus emociones","¡Qué pena tan grande siento!"],
 ["Poética (estética)","La forma del mensaje","Susurra el sauce su sueño silencioso"],
 ["Fática","El canal: abrir, mantener o cerrar el contacto","¿Aló? ¿Me escuchas?"],
 ["Metalingüística","El código: habla del lenguaje","\"Procrastinar\" significa postergar sin razón"]])}
${H4("2. Géneros periodísticos")}
${TB(["Tipo","Géneros","Rasgo"],[
 ["Informativos","Noticia, reportaje, entrevista","Predomina lo referencial; el periodista no opina explícitamente"],
 ["De opinión","Columna, editorial, carta al director, crítica","Postura explícita; argumentos"],
 ["Mixtos o interpretativos","Crónica, reportaje interpretativo","Hechos reales con mirada personal"]])}
${H4("3. Situación comunicativa")}
${UL([`<b>Emisor:</b> quién escribe y desde qué rol (vecino, experto, estudiante).`,`<b>Receptor o destinatario:</b> a quién se dirige (lectores de un diario, vecinos, estudiantes). Pistas: el "tú" o "usted", los ejemplos que usa, el vocabulario.`,`<b>Registro:</b> formal (vocabulario preciso, sin modismos) o informal (coloquial, cercano: "mijita", "luca").`,`<b>Contexto:</b> época, lugar y circunstancia que explican el texto.`])}
${H4("4. Propósito explícito e implícito")}
<p>A veces el propósito aparente no es el real. Una "carta de agradecimiento" irónica tiene como propósito real <b>criticar</b>. Un artículo "informativo" con muchos adjetivos valorativos puede buscar <b>persuadir</b>. La PAES suele premiar la lectura del propósito real.</p>
${H4("5. Recursos para expresar postura")}
${UL([`Adjetivación valorativa ("generosa falta de diligencia").`,`Selección de datos (qué se cuenta y qué se calla).`,`Orden: lo que se pone al final queda con más peso.`,`Ironía, hipérbole, preguntas retóricas.`,`Comillas de distancia y verbos introductores con carga.`])}`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_ASCENSOR}
${EJ(`1. ¿Cuál es el propósito principal del texto?`,[`Criticar con ironía la negligencia de la administración del edificio`,`Agradecer sinceramente a la administración`,`Promover el ejercicio físico entre los vecinos`,`Informar el número de peldaños del edificio`],[`El texto dice "agradecer", pero describe problemas graves (tres meses sin ascensor, personas mayores encerradas).`,`El contraste entre lo que dice y lo que describe revela ironía: el propósito real es criticar.`,`B toma el texto al pie de la letra; C y D son detalles usados para la burla.`],`A`)}
${EJ(`2. ¿Qué tono predomina en el texto?`,[`Irónico`,`Objetivo`,`Nostálgico`,`Entusiasta`],[`"Generosa falta de diligencia", "en solo veinte minutos", "salir está sobrevalorado": elogios absurdos para hechos negativos.`,`D es la lectura literal, que la ironía desmiente.`],`A`)}
${EJ(`3. ¿Qué efecto tiene la oración "Exageran: salir está sobrevalorado" (párrafo 3)?`,[`Hacer evidente, mediante la burla, la gravedad de que haya personas mayores encerradas`,`Mostrar que el autor está de acuerdo con la administración`,`Desmentir los reclamos de los vecinos`,`Recomendar no salir de casa`],[`Justo antes se menciona algo serio: personas mayores que no salen desde agosto.`,`La respuesta absurda del autor (fingir que no importa) deja en evidencia lo grave del problema. Es sarcasmo.`],`A`)}
${EJ(`4. ¿Por qué el autor escribe «está en camino» entre comillas?`,[`Para citar las palabras de la administración y mostrar que duda de ellas`,`Porque es el nombre del repuesto`,`Para destacar que el repuesto llegará pronto`,`Porque es una expresión en otro idioma`],[`Son palabras textuales de la administración ("nos aseguró que…").`,`El remate ("Sospechamos que a pie, y por la escalera") confirma la desconfianza: son comillas de distancia.`],`A`)}
${EJ(`5. ¿Qué postura tiene el autor frente a la administración?`,[`Crítica, aunque la expresa en forma de elogio`,`Favorable, con algunas dudas`,`Neutral`,`Favorable sin reparos`],[`Todo el "elogio" es irónico: la postura real es de crítica.`,`El "aseguró" del párrafo 4 y las comillas refuerzan la desconfianza.`],`A`)}
${EJ(`6. ¿Cuál(es) de los siguientes recursos usa el autor para expresar su postura? I. Hipérbole. II. Ironía. III. Datos estadísticos de una encuesta.`,[`Solo II`,`Solo I y II`,`Solo II y III`,`I, II y III`],[`II: presente en todo el texto.`,`I: hay exageraciones con efecto humorístico (conversar largamente "porque ninguno tiene aire", el repuesto que viene "a pie").`,`III: no hay encuestas; los números (240 peldaños, 20 minutos) son detalles de la burla, no estadísticas.`],`B) Solo I y II`)}`},
 {t:"Guía de ejercicios",body:`
${NIV("Nivel 1: propósito y función del lenguaje")}
${G(1,`"Para reiniciar el router, desconéctelo de la corriente, espere 30 segundos y vuelva a enchufarlo." Propósito:`,[`Instruir`,`Persuadir`,`Expresar emociones`,`Criticar`],`A`,`Indica pasos para hacer algo, con imperativos (desconéctelo, espere): instruir.`)}
${G(2,`"¡Dona sangre! Una hora tuya puede ser la vida de otra persona." ¿Qué función del lenguaje predomina?`,[`Apelativa`,`Referencial`,`Metalingüística`,`Fática`],`A`,`Se dirige al receptor con un imperativo para que actúe.`)}
${G(3,`"«Procrastinar» significa postergar tareas sin una razón válida." ¿Qué función predomina?`,[`Metalingüística`,`Emotiva`,`Apelativa`,`Poética`],`A`,`Usa el lenguaje para explicar el significado de una palabra.`)}
${G(4,`"Ayer, a las 18:00, se registró un sismo de magnitud 5,1 con epicentro a 30 kilómetros de la costa. No se informaron daños." Propósito y tono:`,[`Informar, con tono objetivo`,`Alarmar, con tono alarmista`,`Persuadir, con tono crítico`,`Entretener, con tono humorístico`],`A`,`Hora, magnitud, ubicación y consecuencias, sin valoraciones: noticia informativa.`)}
${NIV("Nivel 2: tono y postura")}
${G(5,`"Aquellas tardes de verano en la casa de la abuela no volverán, pero todavía huelo el pan recién salido del horno." Tono:`,[`Nostálgico`,`Irónico`,`Indignado`,`Objetivo`],`A`,`Añora un pasado querido ("no volverán") que sigue vivo en el recuerdo sensorial.`)}
${G(6,`"Si no actuamos HOY, mañana no quedará una gota de agua para nadie." ¿Qué tono tiene?`,[`Alarmista`,`Reflexivo`,`Nostálgico`,`Neutro`],`A`,`Exagera las consecuencias ("ni una gota", "para nadie") y usa mayúsculas para urgir: alarmista. Un tono preocupado sería más moderado.`)}
${G(7,`"El gerente pretende que creamos que los despidos son temporales." ¿Qué revela el verbo "pretende"?`,[`Que el autor desconfía de lo que dice el gerente`,`Que el autor está de acuerdo con el gerente`,`Que el autor no tiene opinión`,`Que los despidos son temporales`],`A`,`"Pretender que creamos" implica un intento de convencer de algo que el autor considera falso. Compara con "explica que", que sería neutral o favorable.`)}
${G(8,`"La empresa llamó «ajuste» al despido de doscientos trabajadores." Las comillas en «ajuste» sirven para:`,[`Marcar distancia y criticar el uso de una palabra que suaviza un hecho grave`,`Destacar una palabra técnica correcta`,`Citar una opinión con la que el autor coincide`,`Indicar el título de un documento`],`A`,`El autor reproduce la palabra de la empresa, pero las comillas señalan que no la acepta: llama "ajuste" a algo mucho más grave (un eufemismo).`)}
${G(9,`"La novela tiene un comienzo lento; sin embargo, sus últimos capítulos justifican cada página." Postura del autor:`,[`Favorable, con un reparo`,`Desfavorable, con un elogio`,`Neutral`,`Totalmente negativa`],`A`,`El reparo (comienzo lento) va antes del "sin embargo"; lo que pesa es la valoración final positiva.`)}
${NIV("Nivel 3: estilo PAES")}
${G(10,`Un texto publicado en la sección de opinión de un diario comienza con datos sobre accidentes de tránsito y termina con la frase "Es hora de que el municipio deje de mirar para el lado". ¿Cuál es su propósito principal?`,[`Exigir al municipio que actúe frente a los accidentes, apoyándose en datos`,`Informar estadísticas de accidentes`,`Narrar un accidente`,`Explicar cómo se calculan las estadísticas`],`A`,`Los datos están al servicio de una exigencia final, en la sección de opinión. El propósito principal es persuadir o exigir; informar es secundario.`)}
${G(11,`"¿Aló? ¿Aló? ¿Se cortó? ¿Me escuchas ahora?" ¿Qué función predomina?`,[`Fática`,`Referencial`,`Poética`,`Metalingüística`],`A`,`Busca comprobar que el canal de comunicación funciona.`)}
${G(12,`Lee: "El nuevo parque tiene juegos modernos y amplias áreas verdes. Lástima que lo hayan construido junto a una autopista donde el ruido impide conversar." ¿Cuál(es) afirmación(es) es (son) correcta(s)? I. El autor reconoce aspectos positivos del parque. II. La postura final es crítica. III. El tono es objetivo, sin valoraciones.`,[`Solo I`,`Solo I y II`,`Solo II y III`,`I, II y III`],`B`,`I: "juegos modernos y amplias áreas verdes". II: "Lástima que…" cierra con una crítica que pesa más. III es falsa: "lástima" y "amplias" son valoraciones.`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Ejemplo","Corrección"],[
 ["Leer la ironía al pie de la letra","\"El autor agradece a la administración\"","Compara las palabras con los hechos que describe"],
 ["Confundir propósito con contenido","\"Propósito: hablar del ascensor\"","El propósito es un verbo: informar, criticar, persuadir…"],
 ["Elegir un propósito secundario","\"Informar sobre accidentes\" en un texto que exige al municipio","Pregunta qué quiere lograr al final el autor"],
 ["Confundir preocupado con alarmista","Un texto que advierte con datos, llamado alarmista","Alarmista exagera; preocupado advierte con medida"],
 ["Pensar que las comillas siempre citan","«ajuste»","Pueden marcar distancia, ironía o un uso especial"],
 ["Ignorar la sección o el soporte","Una columna tratada como noticia","Sección de opinión = postura; noticia = información"]])}
${OJO("ironía y sarcasmo son parientes. Si la alternativa dice \"irónico\" y no aparece \"sarcástico\", elige irónico aunque la burla sea fuerte.")}`}
 ]}
});

/* ======================= APLICAR, RELACIONAR, EVALUAR ======================= */
const TX_AGUA=`<p class="key">📄 <b>Texto 1: Consumo promedio de agua por persona en una comuna (litros diarios)</b></p>${TB(["Año","Litros por persona al día"],[["2019","190"],["2020","205"],["2021","198"],["2022","176"],["2023","168"]])}<p><i>Nota del informe: en 2022 comenzó una campaña municipal de ahorro de agua y, ese mismo año, se instalaron medidores inteligentes en la mitad de las viviendas.</i></p><p class="key">📄 <b>Texto 2: fragmento de una columna</b></p><p>"Las campañas de ahorro de agua no sirven: la gente escucha el mensaje, asiente y sigue duchándose veinte minutos. Lo único que funciona es subir las tarifas."</p>`;
const TX_PAPEL=`<p class="key">📄 <b>Texto 1: un experimento escolar</b></p><p>En un liceo, un grupo de profesores pidió a 120 estudiantes de tercero medio leer un mismo artículo de cuatro páginas. La mitad lo leyó impreso y la otra mitad, en una tablet. Después, todos respondieron diez preguntas de comprensión.</p>${TB(["Formato","Promedio de respuestas correctas (de 10)","Tiempo promedio de lectura"],[["Papel","7,2","11 minutos"],["Tablet","6,1","9 minutos"]])}<p class="key">📄 <b>Texto 2: fragmento de una columna</b></p><p>"Insistir en que los jóvenes lean en papel es pura nostalgia. Las pantallas llegaron para quedarse, y quien no lo acepte está condenado a enseñar como en el siglo pasado. Además, en pantalla se lee más rápido, lo que demuestra que es un formato más eficiente."</p>`;

Object.assign(window.MATERIA,{
"cl:aplicar":{
 add:[
`${H4("Método para aplicar una idea a otra situación")}
${OL([`<b>Abstrae:</b> escribe la idea del texto sin sus detalles concretos. "Las campañas no sirven, solo subir tarifas" → "solo los incentivos económicos cambian conductas".`,`<b>Identifica la estructura:</b> quién hace qué, con qué resultado. "Algo parece improductivo, pero prepara lo que viene" (el aburrimiento, el terreno en descanso).`,`<b>Compara:</b> busca la alternativa con la misma estructura, aunque hable de otro tema.`])}
${EJ(`Idea de un texto: "el aburrimiento parece improductivo, pero prepara la creatividad". ¿Qué situación sigue la misma lógica?`,[`Un deportista que descansa un día entero y al siguiente rinde mejor`,`Un estudiante que se aburre en clases de historia`,`Una persona que nunca se aburre porque siempre usa el celular`,`Un artista que pinta todos los días sin parar`],[`Estructura abstracta: un tiempo aparentemente "perdido" mejora lo que viene después.`,`A: descanso (parece perder tiempo) → mejor rendimiento. Misma lógica.`,`B comparte el tema (aburrimiento), pero no la lógica. C y D no tienen el tiempo "improductivo" que prepara algo.`],`A`)}
${OJO("la alternativa trampa en aplicar casi siempre comparte las <b>palabras</b> o el <b>tema</b> del texto. La correcta comparte la <b>lógica</b>, aunque hable de algo muy distinto.")}`,
`${H4("Tipos de relación entre dos textos")}
${TB(["Relación","Qué significa","Ejemplo"],[
 ["Complementa / amplía","Agrega información en la misma línea","Texto 1 explica la contaminación lumínica; texto 2 da datos de aves desviadas"],
 ["Contradice / refuta","Afirma lo opuesto o lo pone en duda","Una encuesta muestra que la mayoría lee; una columna dice que nadie lee"],
 ["Ejemplifica","Uno es un caso concreto de la idea del otro","Texto general sobre ferias; crónica de una feria"],
 ["Aplica","Uno usa la idea del otro en una situación nueva","Texto sobre el sueño; horario de un colegio que retrasa la entrada"],
 ["Mismo tema, distinto enfoque","Hablan de lo mismo con propósitos distintos","Una noticia y una columna sobre la misma ley"],
 ["Respalda","Uno aporta evidencia para lo que el otro afirma","Un estudio que confirma la tesis de una columna"]])}
${H4("Tabla comparativa rápida")}
<p>Ante dos textos, completa mentalmente: <b>tema</b> de cada uno, <b>postura o idea central</b> de cada uno, <b>tipo de texto</b> (dato, opinión, relato). Con eso, la relación sale casi sola.</p>
${OJO("\"contradice\" es fuerte. Si el texto 2 solo muestra un caso que no calza, la relación es \"cuestiona\" o \"matiza\", no \"refuta totalmente\".")}`,
`${H4("Criterios para evaluar una fuente")}
${TB(["Criterio","Pregunta","Señal de buena fuente"],[
 ["Autoría","¿Quién lo dice?","Institución o experto identificable del área"],
 ["Evidencia","¿En qué se basa?","Datos, método explicado, muestra descrita"],
 ["Actualidad","¿De cuándo es?","Reciente, si el tema cambia rápido"],
 ["Intereses","¿Gana algo con esa conclusión?","Sin conflicto de interés evidente"],
 ["Verificabilidad","¿Se puede comprobar?","Indica dónde están los datos"]])}
${H4("Tres errores de razonamiento con datos")}
${UL([`<b>Muestra no representativa:</b> pocos casos o casos de un solo tipo (un liceo, una comuna, los amigos del autor).`,`<b>Correlación no es causalidad:</b> que dos cosas cambien juntas no prueba que una cause la otra. Puede haber una tercera causa o coincidencia.`,`<b>Variables simultáneas:</b> si en el mismo momento cambiaron dos cosas (campaña y medidores), no se sabe cuál produjo el efecto.`])}
${OJO("\"los datos permiten concluir…\" solo es correcta si la conclusión no va más allá de la muestra, del período y del tipo de relación (asociación, no causa) que los datos muestran.")}`,
`${H4("Tipos de gráfico y para qué sirven")}
${TB(["Gráfico","Muestra","Pregunta típica"],[
 ["Barras","Comparación entre categorías","¿Qué grupo tiene el mayor valor?"],
 ["Líneas","Evolución en el tiempo","¿Cuál es la tendencia? ¿Cuándo hubo un cambio?"],
 ["Circular (torta)","Partes de un total (suman 100%)","¿Qué porcentaje representa X?"],
 ["Tabla","Valores exactos cruzados","¿Cuánto vale X en el año Y?"],
 ["Infografía","Proceso o datos con íconos y texto","¿Qué etapa sigue? ¿Qué relación hay entre imagen y texto?"]])}
${H4("Cálculos que pueden aparecer (simples)")}
${UL([`<b>Diferencia:</b> 198 − 168 = 30 litros menos.`,`<b>Porcentaje de un total:</b> 140 de 200 = 140 ÷ 200 = 0,7 = 70%.`,`<b>Variación porcentual:</b> de 190 a 205 es un aumento de 15; 15 ÷ 190 ≈ 0,079 ≈ 8%.`])}
${H4("Trampas de los gráficos")}
${UL([`Eje vertical que no parte en cero: exagera diferencias pequeñas.`,`Confundir números absolutos con porcentajes: "más casos" puede ser solo porque hay más población.`,`Extrapolar: suponer que la tendencia seguirá igual en el futuro.`,`Confundir la unidad (miles, millones, por persona, por hogar).`])}`
 ],
 nuevas:[
 {t:"Materia completa: evaluar la información y sacar conclusiones válidas",body:`
${H4("1. Qué es evaluar")}
<p>Evaluar es salir del texto y juzgarlo con un criterio: ¿es confiable?, ¿alcanza para lo que concluye?, ¿se puede aplicar a otro caso?, ¿cómo se relaciona con otro texto? Son las preguntas más difíciles, porque exigen haber comprendido bien primero (localizar e interpretar) y luego razonar.</p>
${H4("2. La escalera de las conclusiones")}
${TB(["Nivel","Ejemplo con el texto del agua","¿Válida?"],[
 ["Describe los datos","El consumo bajó de 198 a 168 litros entre 2021 y 2023","Sí"],
 ["Asocia","La baja coincidió con la campaña y los medidores","Sí"],
 ["Atribuye una causa única","La campaña provocó la baja","No: hubo otra intervención al mismo tiempo"],
 ["Generaliza a otros","Las campañas funcionan en todas las comunas","No: es una sola comuna"],
 ["Predice","En 2025 el consumo será de 150 litros","No: los datos no lo permiten"]])}
${H4("3. Fortalecer y debilitar conclusiones basadas en datos")}
${UL([`<b>Fortalece:</b> muestra más grande y variada, repetir el estudio, controlar otras variables (grupo de comparación), fuente independiente.`,`<b>Debilita:</b> otra causa posible, muestra sesgada, datos contradictorios, conflicto de interés de quien publica.`])}
${H4("4. Grupo de comparación")}
<p>Para saber si algo produce un efecto, se necesita comparar con un grupo que no lo recibió. En el texto del agua, comparar el consumo de viviendas <b>con</b> medidor y <b>sin</b> medidor ayudaría a separar el efecto de los medidores del de la campaña.</p>
${H4("5. Textos múltiples")}
<p>La PAES puede presentar dos textos (por ejemplo, un dato y una opinión, o dos opiniones). Las preguntas típicas son: ¿en qué coinciden?, ¿en qué difieren?, ¿qué haría el autor 1 frente a lo que dice el 2?, ¿el texto 1 apoya o cuestiona al 2?</p>
${EJ(`Texto 1: "El 70% de los estudiantes de un liceo lee al menos una vez al mes". Texto 2: "Los jóvenes de hoy ya no leen". ¿Qué haría probablemente el autor del texto 1 frente al texto 2?`,null,[`El texto 1 es un dato; el 2, una generalización.`,`El dato muestra lo contrario en un caso concreto.`,`Un autor que trabaja con datos pediría evidencia y señalaría que, al menos en ese liceo, la afirmación no se cumple.`],`cuestionaría la afirmación del texto 2 con evidencia, sin pretender refutarla para todo el país`)}`},
 {t:"Ejemplos resueltos estilo PAES",body:`
${TX_AGUA}
${EJ(`1. Según el texto 1, ¿en qué año fue mayor el consumo de agua por persona?`,[`2020`,`2019`,`2021`,`2023`],[`Recorre la columna: 190, 205, 198, 176, 168.`,`El mayor es 205, en 2020.`],`A`)}
${EJ(`2. ¿Cuántos litros diarios por persona bajó el consumo entre 2021 y 2023?`,[`30`,`22`,`37`,`8`],[`2021: 198. 2023: 168.`,`198 − 168 = 30.`,`22 es la diferencia 2021-2022; 37 la diferencia 2020-2023; 8 la diferencia 2022-2023.`],`A`)}
${EJ(`3. ¿Qué relación hay entre los datos del texto 1 y la afirmación del texto 2?`,[`Los datos ponen en duda que las campañas no sirvan, aunque no prueban que la baja se deba solo a la campaña`,`Los datos demuestran que el texto 2 tiene razón`,`Los datos prueban que la campaña fue la única causa de la baja`,`No hay ninguna relación entre ambos textos`],[`Después de la campaña (2022) el consumo bajó, lo que no calza con "no sirven".`,`Pero ese mismo año se instalaron medidores: no se sabe cuánto aportó cada medida.`,`C es la trampa: exagera la conclusión.`],`A`)}
${EJ(`4. ¿Por qué NO se puede concluir, solo con estos datos, que la campaña causó la disminución del consumo?`,[`Porque ese mismo año se instalaron medidores, que también podrían explicar la baja`,`Porque el consumo subió en 2020`,`Porque la tabla no incluye 2018`,`Porque 168 litros sigue siendo mucho`],[`Dos intervenciones ocurrieron al mismo tiempo (variables simultáneas).`,`Además, podría haber otras causas (lluvias, tarifas) que los datos no muestran.`],`A`)}
${EJ(`5. ¿Qué información permitiría evaluar mejor el efecto de los medidores?`,[`Comparar el consumo de las viviendas con medidor y sin medidor después de 2022`,`Conocer el consumo de 2018`,`Saber cuántos afiches tuvo la campaña`,`Preguntar a los vecinos si les gusta la campaña`],[`Como solo la mitad tiene medidor, existe un grupo de comparación natural.`,`Si las casas con medidor bajaron mucho más, el medidor tendría un efecto propio.`],`A`)}
${EJ(`6. ¿Cuál de las siguientes situaciones sigue la misma lógica que el texto 2?`,[`Un municipio sostiene que educar no reduce la basura en las calles y que solo sirven las multas`,`Un colegio hace una campaña para reciclar y otra para ahorrar luz`,`Una familia instala un medidor de agua`,`Una empresa sube sus precios por la inflación`],[`Lógica abstracta del texto 2: "los mensajes no cambian conductas; solo los castigos o costos económicos".`,`A reproduce exactamente esa lógica con otro tema (basura y multas).`,`B, C y D comparten palabras o temas, no la lógica.`],`A`)}`},
 {t:"Guía de ejercicios",body:`
${TX_PAPEL}
${NIV("Nivel 1: leer los datos")}
${G(1,`¿Cuántos estudiantes leyeron el artículo en tablet?`,[`60`,`120`,`30`,`61`],`A`,`120 estudiantes, la mitad en cada formato: 60.`)}
${G(2,`¿Cuál es la diferencia entre los promedios de respuestas correctas?`,[`1,1 puntos a favor del papel`,`2 puntos a favor del papel`,`1,1 puntos a favor de la tablet`,`No hay diferencia`],`A`,`7,2 − 6,1 = 1,1, a favor de quienes leyeron en papel.`)}
${G(3,`En papel, el promedio de 7,2 respuestas correctas de 10 equivale a:`,[`72%`,`7,2%`,`27%`,`61%`],`A`,`7,2 ÷ 10 = 0,72 = 72%.`)}
${NIV("Nivel 2: conclusiones")}
${G(4,`¿Cuál de las siguientes afirmaciones se apoya en el texto 1?`,[`En este experimento, quienes leyeron en papel obtuvieron un mejor promedio de comprensión`,`Leer en papel mejora la comprensión de todos los estudiantes chilenos`,`Las tablets deberían prohibirse en los colegios`,`Los estudiantes prefieren leer en papel`],`A`,`A se limita a la muestra ("en este experimento"). B generaliza; C es una propuesta que los datos no justifican; D habla de preferencias, que no se midieron.`)}
${G(5,`¿Por qué los datos del texto 1 NO permiten concluir que el papel es mejor para todos los estudiantes del país?`,[`Porque se trata de un solo liceo, un solo nivel y un solo artículo`,`Porque 120 estudiantes es un número demasiado grande`,`Porque las tablets son caras`,`Porque la diferencia es de más de un punto`],`A`,`La muestra es limitada: un liceo, un curso, un texto. Para generalizar se necesitarían muchos liceos y distintos textos.`)}
${G(6,`Según los datos del texto 1, la afirmación del texto 2 "en pantalla se lee más rápido, lo que demuestra que es un formato más eficiente" es débil porque:`,[`Ignora que, en el experimento, leer más rápido fue acompañado de menor comprensión`,`En el experimento la tablet fue más lenta`,`El texto 1 no mide el tiempo de lectura`,`El autor del texto 2 no es profesor`],`A`,`La tablet fue más rápida (9 vs 11 min), pero con menos respuestas correctas. Si la eficiencia incluye comprender, la rapidez no basta. D sería un ataque personal.`)}
${G(7,`La frase "quien no lo acepte está condenado a enseñar como en el siglo pasado" es un ejemplo de:`,[`Falso dilema que descalifica a quien piensa distinto`,`Argumento de autoridad`,`Dato estadístico`,`Concesión`],`A`,`Presenta solo dos opciones (aceptar las pantallas o quedar en el pasado), sin considerar posturas intermedias, como combinar formatos.`)}
${NIV("Nivel 3: evaluar y aplicar")}
${G(8,`¿Qué dato FORTALECERÍA la conclusión de que leer en papel favorece la comprensión?`,[`Que el experimento se repitió en varios liceos con distintos textos y se obtuvieron resultados similares`,`Que los profesores prefieren el papel`,`Que las tablets se cargaron la noche anterior`,`Que el artículo trataba sobre deportes`],`A`,`Repetir el estudio con muestras y textos distintos hace más sólida la conclusión.`)}
${G(9,`Si se supiera que la mitad de quienes leyeron en tablet nunca había usado una, ¿qué efecto tendría sobre la conclusión del texto 1?`,[`La debilitaría, porque la falta de práctica, y no el formato, podría explicar parte de la diferencia`,`La fortalecería, porque confirma que la tablet es peor`,`No tendría ningún efecto`,`Demostraría que el papel es peor`],`A`,`Es una variable que se mezcla con el formato: no se sabría si la diferencia se debe a la pantalla o a la falta de costumbre.`)}
${G(10,`¿Qué situación comete el mismo error que el texto 2 al confundir rapidez con eficiencia?`,[`Un taller que repara autos en la mitad del tiempo, aunque la mitad vuelve con fallas, se declara "el más eficiente"`,`Un corredor que gana una carrera por ser el más rápido`,`Un estudiante que lee dos libros en un mes`,`Una panadería que abre más temprano`],`A`,`Igual que en el texto 2, se mide solo la velocidad y se ignora la calidad del resultado. B es legítimo: en una carrera, la rapidez sí es el criterio.`)}
${G(11,`¿Cuál(es) de las siguientes afirmaciones es (son) correcta(s)? I. Los textos 1 y 2 tratan el mismo tema con propósitos distintos. II. El texto 1 cuestiona, al menos en parte, el argumento de la eficiencia del texto 2. III. El texto 1 demuestra que las pantallas deben eliminarse de la educación.`,[`Solo I`,`Solo I y II`,`Solo II y III`,`I, II y III`],`B`,`I: ambos tratan papel vs pantalla; el 1 informa resultados, el 2 opina. II: los datos muestran menor comprensión con la pantalla. III es falsa: el texto 1 no propone nada y su muestra es limitada.`)}
${G(12,`¿Cuál de las siguientes fuentes sería la más confiable para conocer los hábitos de lectura de los jóvenes de todo el país?`,[`Un estudio con una muestra nacional, de una institución reconocida, que publica su método`,`La opinión de un columnista en una red social`,`Una encuesta a los seguidores de una librería`,`El testimonio de un profesor sobre su curso`],`A`,`Combina muestra amplia y representativa, autoría identificable y método verificable. C tiene una muestra sesgada (personas a las que ya les interesan los libros).`)}`},
 {t:"Errores típicos y trampas",body:`
${TB(["Error","Ejemplo","Corrección"],[
 ["Generalizar desde una muestra pequeña","\"En este liceo → en Chile\"","La conclusión no puede ir más allá de la muestra"],
 ["Confundir correlación con causa","\"El consumo bajó después de la campaña, así que la campaña lo causó\"","Busca otras causas o intervenciones simultáneas"],
 ["Elegir la situación con el mismo tema","Para aplicar \"el aburrimiento prepara\" elegir otra historia de aburrimiento","Busca la misma lógica, aunque sea otro tema"],
 ["Leer mal la tabla","Usar la fila de 2022 cuando se pregunta por 2021","Señala con el dedo fila y columna antes de leer"],
 ["Calcular porcentajes con la base equivocada","45% en vez de 70% (solo una fila)","Pregúntate: ¿qué filas incluye lo que me piden?"],
 ["Elegir \"contradice totalmente\"","Un caso que no calza llamado refutación","Prefiere \"cuestiona\" o \"pone en duda\" cuando la evidencia es parcial"],
 ["Juzgar una fuente por la fama de quien habla","Un futbolista opinando de nutrición","La autoridad vale solo en su área"]])}
${OJO("en evaluar, la alternativa correcta suele contener palabras de límite: \"en este caso\", \"al menos en parte\", \"no permite asegurar\". Las incorrectas afirman con demasiada seguridad.")}`}
 ]}
});
})();
