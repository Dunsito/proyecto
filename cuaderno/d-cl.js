/* PAES Competencia Lectora. Textos originales de práctica; q.tx indica qué texto del tema acompaña la pregunta. */
window.PRUEBAS = window.PRUEBAS || {};
(function(){
const P = window.PRUEBAS.cl = window.PRUEBAS.cl || {temas:[]};
const T=(titulo,parrafos)=>`<p class="tx-t">${titulo}</p>`+parrafos.map((p,i)=>`<p><span class="pn">${i+1}</span>${p}</p>`).join("");
Object.assign(P,{
 id:"cl", short:"CL", name:"Competencia Lectora", tipo:"Obligatoria",
 kicker:"Obligatoria · PAES 2027",
 h1:`Competencia<br><em>Lectora</em>`,
 lead:`La prueba no evalúa contenidos que se memorizan: evalúa cómo lees. Aquí aprendes cada tipo de pregunta con su estrategia y practicas con textos originales al estilo PAES.`,
 facts:[["65","preguntas (60 cuentan)"],["2 h 30 min","≈ 21 min por texto"],["7","textos"],["4","alternativas"]],
 ejes:[{id:"X",name:"Estrategia"},{id:"L",name:"Localizar"},{id:"I",name:"Interpretar"},{id:"E",name:"Evaluar"}],
 radar:{rows:[{label:"Invierno · Adm. 2027",sub:"rendida junio 2026",parts:[["L",24],["I",33],["E",8]]}],total:65,
   note:`Más de un tercio de la prueba es localizar información, y la mitad es interpretar. Los textos fueron: dos artículos de divulgación, dos académicos, un cuento, una columna de opinión, un ensayo y una crónica.`},
 novedades:`El temario de Competencia Lectora no tiene cambios recientes. Siguen 7 textos, literarios y no literarios, con 65 preguntas.`,
 formatos:[["Información explícita","\"Según el texto…\": la respuesta está escrita, muchas veces con otras palabras."],["Función","\"¿Cuál es la función del párrafo 3?\" o \"¿Qué función cumple el ejemplo…?\". Salieron 10 en junio."],["Inferencia","\"Se puede inferir que…\". Hay que deducir algo no dicho, sin inventar."],["Aplicar o relacionar","Llevar la idea del texto a una situación nueva o compararla con otro fragmento."]],
 plan:[["Semana 1","Temas 1 y 2: estrategia y localizar. Haz un texto al día."],["Semana 2","Temas 3, 4 y 6: relaciones, inferencias y función."],["Semana 3","Temas 5, 7, 8, 9 y 10."],["Última semana","Ensayos oficiales completos con reloj: 2 h 30 min."]],
});

const TX_SUENO=T("El sueño de los adolescentes",[
 "Durante la adolescencia, el reloj biológico se desplaza: el cuerpo comienza a producir melatonina, la hormona que induce el sueño, más tarde que en la infancia. Por eso, muchos jóvenes no sienten sueño antes de la medianoche, aunque estén cansados.",
 "El problema aparece a la mañana siguiente. Si las clases comienzan temprano, un estudiante que se durmió a las doce y se levanta a las seis y media alcanza apenas seis horas y media de descanso, bastante menos de las ocho a diez que recomiendan los especialistas para esta edad.",
 "La falta de sueño no solo produce bostezos. Afecta la memoria, la atención y el ánimo, y se ha asociado a un menor rendimiento escolar. Algunos colegios de distintos países han probado retrasar el inicio de la jornada y han reportado estudiantes más atentos durante las primeras horas.",
 "Mientras esos cambios llegan, hay medidas que dependen de cada uno: apagar las pantallas una hora antes de dormir, mantener horarios parecidos incluso los fines de semana y evitar la cafeína en la tarde."]);
const TX_HUMEDAL=T("Humedales urbanos: la esponja de la ciudad",[
 "Los humedales urbanos son lagunas, vegas, esteros o pantanos que se encuentran total o parcialmente dentro de una ciudad. Durante décadas fueron vistos como terrenos baldíos: lugares húmedos, con mosquitos, que convenía rellenar para construir.",
 "Hoy se sabe que cumplen funciones valiosas. Funcionan como esponjas: durante las lluvias intensas absorben agua y la liberan lentamente, lo que reduce las inundaciones en los barrios cercanos. Además, filtran contaminantes, regulan la temperatura y sirven de refugio a aves que llegan cada temporada desde otros continentes.",
 "En Chile, una ley aprobada en 2020 permite a los municipios solicitar que un humedal sea declarado urbano, lo que obliga a considerarlo antes de aprobar construcciones en su entorno.",
 "Sin embargo, la protección legal no basta si los vecinos no conocen el humedal que tienen al lado. Por eso, varias organizaciones ofrecen recorridos guiados y talleres de observación de aves, con la idea de que lo que se conoce se cuida."]);
const TX_MODA=T("El precio de la moda rápida",[
 "En las últimas décadas, la ropa se volvió mucho más barata. Las grandes cadenas renuevan sus colecciones cada pocas semanas y venden prendas a precios que antes parecían imposibles.",
 "Este modelo, conocido como moda rápida, tiene un costo que no aparece en la etiqueta. Para producir tanto y tan barato, muchas fábricas usan fibras sintéticas derivadas del petróleo y pagan salarios muy bajos. Además, como las prendas duran poco, se desechan rápido: montañas de ropa terminan en vertederos, como ocurre en algunos sectores del desierto de Atacama.",
 "Sin embargo, algunas alternativas están creciendo. Las tiendas de segunda mano, el arriendo de ropa para eventos y los talleres de reparación permiten usar las prendas por más tiempo.",
 "Por lo tanto, el problema no se resuelve solo con fabricar mejor, sino también con comprar menos y usar más lo que ya tenemos."]);
const TX_CARTA=T("La carta",[
 "Doña Elena abrió la puerta antes de que tocaran. Desde la ventana había visto al cartero detenerse frente a la reja, buscar en su bolso y mirar el número de la casa dos veces.",
 "—Llegó por fin —dijo, y se secó las manos en el delantal.",
 "El cartero le entregó un sobre delgado, con estampillas de otro país. Ella lo sostuvo un momento sin abrirlo, como si pesara más de lo que parecía. Después lo dejó sobre la mesa, junto a la foto de un joven con uniforme de marinero, y puso agua a hervir para dos tazas, aunque vivía sola desde hacía años.",
 "Esa tarde no prendió la radio."]);
const TX_ABEJAS=T("Abejas: más que miel",[
 "Cuando se habla de abejas, casi todos piensan en miel. Pero su aporte más importante es otro: la polinización. Al moverse de flor en flor, transportan el polen que muchas plantas necesitan para formar frutos y semillas.",
 "De este trabajo depende una parte considerable de lo que comemos. Manzanas, paltas, almendras y cerezas, entre muchos otros cultivos, producen menos y frutos de peor calidad cuando faltan polinizadores.",
 "Por eso preocupa la disminución de colonias registrada en distintas regiones del mundo. Entre las causas que se investigan están el uso de ciertos pesticidas, la pérdida de flores silvestres y algunas enfermedades.",
 "Proteger a las abejas, entonces, no es solo una cuestión de conservar una especie: es también una forma de cuidar la producción de alimentos."]);
const TX_ABURRIR=T("¿Para qué sirve aburrirse?",[
 "¿Cuándo fue la última vez que te aburriste de verdad, sin tomar el celular para escapar? Para muchos, la respuesta es: hace años.",
 "El aburrimiento tiene mala fama. Lo asociamos con la pérdida de tiempo, con algo que hay que evitar a toda costa. Sin embargo, varios investigadores lo describen como una señal: el cerebro avisa que lo que hacemos no le resulta significativo y lo empuja a buscar otra cosa.",
 "En un experimento citado con frecuencia, a un grupo de personas se le pidió copiar números de una guía telefónica durante quince minutos antes de una tarea creativa; a otro grupo, no. Quienes se habían aburrido propusieron más ideas y más originales.",
 "Es como un terreno que se deja descansar entre una siembra y otra: parece improductivo, pero está recuperando lo que necesita para la siguiente cosecha.",
 "No se trata de buscar el aburrimiento, sino de no huir de él apenas aparece. A veces, las mejores ideas llegan justo cuando no tenemos nada que hacer."]);
const TX_CELU=T("Celulares en la sala: una regla necesaria",[
 "Este año, varios colegios decidieron que los celulares queden guardados durante las clases. La medida ha generado debate, pero creo que es una de las mejores decisiones que podían tomar.",
 "El primer argumento es simple: la atención es limitada. Cada notificación interrumpe lo que estamos haciendo, y recuperar la concentración toma tiempo. Un estudiante que revisa su teléfono diez veces en una clase no tuvo una clase: tuvo diez fragmentos.",
 "Además, la medida protege algo que no aparece en las notas: la conversación. En los recreos de los colegios que la aplicaron, los profesores cuentan que volvieron los juegos y las conversaciones cara a cara.",
 "Hay quienes dicen que el teléfono es una herramienta de aprendizaje. Es cierto que puede serlo; pero para eso existen los computadores de la sala, que el profesor puede usar con un propósito claro, y no un aparato lleno de redes sociales en el bolsillo de cada alumno.",
 "Otros argumentan que prohibir no educa. Tienen razón en parte: la regla debería ir acompañada de conversaciones sobre el uso responsable. Pero aprender a usar algo con medida también requiere, a veces, espacios sin ese algo."]);
const TX_MUELLE=T("El muelle",[
 "Cuando era niño, mi abuelo me llevaba los domingos al muelle. Él no pescaba ni compraba nada: solo miraba los barcos y, de vez en cuando, decía en voz baja nombres de puertos que yo nunca había oído. Yo me aburría, contaba los minutos, pedía volver.",
 "Ayer volví al muelle, treinta años después. Me senté en el mismo banco, que ahora tiene la pintura descascarada, y esperé no sé qué. Un barco carguero salía lento hacia el horizonte. Sin darme cuenta, empecé a decir en voz baja: Hamburgo, Callao, Yokohama.",
 "Un niño que pasaba con su madre se detuvo a mirarme, extrañado. Le sonreí. Él tiró de la mano de su madre y le pidió que se fueran."]);
const TX_RESENA=T("Reseña: Galaxia Infinita 3",[
 "Hay películas que uno olvida al salir del cine. Galaxia Infinita 3 tiene el mérito de lograrlo antes: a los veinte minutos ya no recordaba por qué los protagonistas viajaban a otro planeta, y sospecho que los guionistas tampoco.",
 "Los efectos visuales, eso sí, son impecables. Cada explosión está tan bien hecha que da pena que no ocurra nada entre una y otra. Las actuaciones cumplen, aunque el villano parece más preocupado de su capa que de sus planes.",
 "Quien busque dos horas de luces y ruido saldrá satisfecho. Quien espere una historia, tendrá que traerla de casa."]);
const TX_LECTURA=`<p class="tx-t">Texto 1: Resultados de una encuesta</p><p>En un liceo de una ciudad del sur se preguntó a 200 estudiantes con qué frecuencia leen libros por gusto, fuera de las lecturas obligatorias.</p><div class="tbl-wrap"><table class="qtable"><tr><th>Frecuencia</th><th>Estudiantes</th></tr><tr><td>Al menos una vez por semana</td><td>50</td></tr><tr><td>Al menos una vez al mes</td><td>90</td></tr><tr><td>Nunca o casi nunca</td><td>60</td></tr></table></div><p class="tx-t">Texto 2: Columna de un apoderado</p><p>"Los jóvenes de hoy ya no leen. Basta ver a mi hijo: pasa el día en el celular y no ha tocado un libro en meses. Las pantallas acabaron con la lectura."</p>`;

P.temas.push(
{id:"estrategia",eje:"X",n:1,name:"Cómo es la prueba y cómo leer",inv:0,range:"todas",mid:9,level:"siempre",
 intro:`Antes de los tipos de pregunta, la estrategia: cómo administrar el tiempo, cómo leer cada texto y cómo descartar alternativas. Sirve para las 65 preguntas.`,
 partes:[
  {t:"La prueba por dentro",body:`<p>Son <b>7 textos</b> y <b>65 preguntas</b> en <b>2 horas y 30 minutos</b>. Eso da unos <b>21 minutos por texto</b>: unos 6 u 8 para leerlo y el resto para sus 7 a 13 preguntas.</p>
  <p>Hay textos literarios (cuentos, fragmentos de novelas) y no literarios (artículos, columnas, ensayos, crónicas, reportajes, leyes, infografías). Cada pregunta evalúa una de tres habilidades:</p>
  <ul class="steps"><li><b>Localizar:</b> encontrar información que está escrita</li><li><b>Interpretar:</b> relacionar ideas, inferir, sintetizar, reconocer funciones</li><li><b>Evaluar:</b> juzgar el texto: propósito, postura, calidad, o aplicarlo a otra situación</li></ul>
  ${EX(`En junio 2026 hubo 24 preguntas de localizar, 33 de interpretar y 8 de evaluar`)}
  <p class="key">No hay descuento por respuesta mala: nunca dejes una pregunta en blanco.</p>`},
  {t:"Cómo leer un texto",body:`${ST("Antes")}
  <p>Mira el título, la fuente y el tipo de texto. En 10 segundos ya sabes si es un cuento, una columna o un artículo.</p>
  ${ST("Durante")}
  <p>Al terminar cada párrafo, escribe al margen <b>3 a 5 palabras</b> con su idea: es tu mapa para volver rápido. Encierra los conectores (sin embargo, por eso, además) porque muestran cómo se relacionan las ideas.</p>
  ${EX(`Párrafo sobre la melatonina y el reloj biológico → al margen: "causa: reloj se atrasa"`)}
  ${ST("Después")}
  <p>Antes de mirar las preguntas, dite en una frase de qué trata y para qué se escribió.</p>
  ${EX(`"Explica por qué los adolescentes duermen poco y propone medidas"`)}`},
  {t:"Cómo responder",body:`<ol class="steps"><li>Lee la pregunta y fíjate si indica un párrafo</li><li><b>Vuelve al texto</b> antes de mirar las alternativas. No respondas de memoria</li><li>Descarta alternativas</li></ol>
  <p>Las alternativas incorrectas suelen ser de cuatro tipos:</p>
  <ul class="steps"><li><b>Falsas:</b> contradicen el texto</li><li><b>Exageradas:</b> usan "siempre", "nunca", "todos", "solo" cuando el texto es más moderado</li><li><b>Verdaderas pero no responden:</b> dicen algo del texto, pero no lo que se pregunta</li><li><b>Fuera del texto:</b> pueden ser ciertas en la vida real, pero el texto no lo dice</li></ul>
  ${EX(`Texto: "algunos colegios han probado retrasar la jornada". Alternativa trampa: "los colegios retrasaron la jornada". El texto dice algunos, no todos`)}`}
 ],
 formulas:[["21 minutos por texto · ~2 minutos por pregunta",""],["Localizar · Interpretar · Evaluar",""],["Trampas: falsa, exagerada, verdadera que no responde, fuera del texto",""]],
 truco:"Escribe 3 a 5 palabras al margen de cada párrafo. Cuando una pregunta diga \"párrafo 3\", sabrás al tiro de qué se trata.",
 errores:[{bad:"Responder de memoria",good:"vuelve al texto",why:"La alternativa trampa se parece a lo que recuerdas, pero cambia un detalle."},{bad:"Elegir lo que es cierto en la vida real",good:"lo que dice el texto",why:"La prueba evalúa la lectura, no tu conocimiento general."}],
 textos:{a:TX_SUENO},
 qs:[
  {lvl:1,st:"Localizar",tx:"a",p:`Según el texto, ¿qué función cumple la melatonina?`,o:["Induce el sueño","Mejora la memoria","Eleva el ánimo","Sostiene la atención"],ex:`El párrafo 1 dice que es "la hormona que <b>induce el sueño</b>".`},
  {lvl:1,st:"Localizar",tx:"a",p:`¿Cuántas horas de sueño recomiendan los especialistas para los adolescentes, según el texto?`,o:["Entre ocho y diez","Cerca de seis y media","Entre diez y doce","Alrededor de siete"],ex:`Párrafo 2: "las <b>ocho a diez</b> que recomiendan los especialistas". Seis y media es lo que alcanza el estudiante del ejemplo.`},
  {lvl:2,st:"Relación",tx:"a",p:`¿Qué relación hay entre los párrafos 1 y 2?`,o:["El 2 presenta una consecuencia del fenómeno explicado en el 1","El 2 contradice lo que el 1 afirma sobre el cansancio","El 2 explica la causa biológica de lo descrito en el 1","El 2 propone una solución al problema que se plantea en el 1"],ex:`El párrafo 1 explica que el sueño llega tarde; el 2 muestra la <b>consecuencia</b>: con clases temprano, se duerme poco. La causa biológica ya estaba en el 1, no en el 2.`},
  {lvl:2,st:"Función",tx:"a",p:`¿Cuál es la función del párrafo 4?`,o:["Proponer medidas que cada persona puede aplicar","Exponer los efectos que produce dormir menos de lo recomendado","Describir los cambios que algunos colegios ya pusieron en práctica","Explicar por qué las medidas de los colegios no han dado resultado"],ex:`Empieza con "hay medidas que dependen de cada uno" y las enumera: <b>propone medidas</b>. Los efectos y los cambios de los colegios están en el párrafo 3.`},
  {lvl:2,st:"Inferencia",tx:"a",p:`Según el texto, ¿por qué un adolescente que se acuesta a las 22:00 podría no quedarse dormido de inmediato?`,o:["Porque su cuerpo produce melatonina más tarde que en la infancia","Porque su cuerpo deja de producir melatonina al llegar la adolescencia","Porque las clases comienzan temprano y eso atrasa su reloj biológico","Porque su reloj biológico se adelanta respecto del que tenía cuando niño"],ex:`El párrafo 1 explica que el reloj biológico se desplaza: <b>la melatonina se produce más tarde</b>. Las clases temprano no atrasan el reloj: agravan la falta de sueño.`},
  {lvl:3,st:"Propósito",tx:"a",p:`¿Cuál es el propósito principal del texto?`,o:["Explicar por qué los adolescentes duermen poco y sugerir cómo mejorarlo","Convencer a los colegios de que eliminen las primeras horas de clases","Informar los resultados de los colegios que retrasaron el inicio de la jornada","Advertir que el uso de pantallas es la causa principal del mal dormir adolescente"],ex:`Explica la causa (reloj biológico), las consecuencias y propone medidas: <b>explicar y sugerir</b>. Los colegios que retrasaron la jornada son solo una parte del texto.`},
  {lvl:3,st:"Aplicar",tx:"a",p:`¿Cuál situación corresponde a una de las medidas del párrafo 4?`,o:["Sofía deja el celular cargando en el living una hora antes de acostarse","Tomás toma un café a las 19:00 para mantenerse despierto mientras estudia","Martina duerme hasta mediodía los sábados para recuperar el sueño de la semana","Diego estudia con el celular en la cama hasta que le da sueño"],ex:`"Apagar las pantallas una hora antes de dormir": <b>Sofía</b>. Martina rompe la regla de mantener horarios parecidos también el fin de semana.`}
 ],
 guias:[]},

{id:"localizar",eje:"L",n:2,name:"Localizar información",inv:24,range:"20–25",mid:22,level:"siempre",
 intro:`Es la habilidad con más preguntas: más de un tercio de la prueba. La respuesta está escrita en el texto, pero casi nunca con las mismas palabras.`,
 partes:[
  {t:"Información explícita",body:`<p>Las preguntas de localizar empiezan con "según el texto…", "de acuerdo con el párrafo…" o "¿qué afirma el autor sobre…?". La respuesta <b>está escrita</b>.</p>
  <ol class="steps"><li>Identifica la palabra clave de la pregunta</li><li>Búscala en el texto (o un sinónimo)</li><li>Lee la oración completa, más la anterior y la siguiente</li></ol>
  ${EX(`Pregunta: "¿Quién puede pedir que un humedal sea declarado urbano?". Palabra clave: "declarado urbano" → párrafo 3: "permite a los municipios solicitar…". Respuesta: los municipios`)}`},
  {t:"Paráfrasis y sinónimos",body:`<p>La alternativa correcta suele decir lo mismo que el texto <b>con otras palabras</b>. Las incorrectas, en cambio, a veces copian palabras del texto pero cambian el sentido.</p>
  ${EX(`Texto: "absorben agua y la liberan lentamente". Paráfrasis correcta: "retienen el agua de lluvia y la sueltan de a poco"`)}
  ${EX(`Texto: "lo que se conoce se cuida". Paráfrasis: "las personas tienden a proteger lo que conocen"`)}`},
  {t:"Trampas de localizar",body:`${ST("Exageración")}
  ${EX(`Texto: la ley "obliga a considerarlo antes de aprobar construcciones". Trampa: "la ley prohíbe toda construcción cerca de los humedales"`)}
  ${ST("Mezclar datos de distintos párrafos")}
  ${EX(`Trampa: "las organizaciones solicitan la declaración de humedal urbano". Las organizaciones hacen recorridos; quienes solicitan son los municipios`)}
  ${ST("Preguntas con NO")}
  <p>"¿Cuál de las siguientes NO se menciona?": marca con un visto cada alternativa que sí aparece, y queda la que falta.</p>`}
 ],
 formulas:[["Palabra clave → buscar → leer la oración completa",""],["La correcta suele ser una paráfrasis",""]],
 truco:"Si una alternativa copia palabra por palabra el texto, revísala dos veces: a veces cambia el sujeto o el sentido.",
 errores:[{bad:"Elegir por las palabras repetidas",good:"elegir por el sentido",why:"Las trampas copian palabras y cambian quién hace qué."},{bad:"Saltarse el \"NO\" de la pregunta",good:"enciérralo",why:"Buscas la que no aparece."}],
 textos:{a:TX_HUMEDAL},
 qs:[
  {lvl:1,st:"Explícita",tx:"a",p:`Según el párrafo 1, ¿cómo se consideraba antes a los humedales urbanos?`,o:["Como terrenos baldíos que convenía rellenar","Como reservas de agua que convenía resguardar","Como refugios de aves que valía la pena visitar","Como simples parques de barrio"],ex:`Párrafo 1: "fueron vistos como <b>terrenos baldíos</b>… que convenía rellenar para construir".`},
  {lvl:1,st:"Explícita",tx:"a",p:`Según el texto, ¿quién puede solicitar que un humedal sea declarado urbano?`,o:["Los municipios","Los vecinos","Las constructoras","Las organizaciones"],ex:`Párrafo 3: la ley "permite a <b>los municipios</b> solicitar…". Las organizaciones hacen recorridos y talleres, pero no piden la declaración.`},
  {lvl:2,st:"Paráfrasis",tx:"a",p:`De acuerdo con el párrafo 2, ¿de qué manera los humedales reducen las inundaciones?`,o:["Retienen el agua de lluvia y la sueltan de a poco","Desvían el agua de lluvia hacia ríos y esteros cercanos","Evaporan con rapidez el agua que se acumula en las calles","Filtran la lluvia y eliminan el agua contaminada"],ex:`"Absorben agua y la liberan lentamente" = <b>la retienen y la sueltan de a poco</b>. Filtrar contaminantes es otra función; no es la que reduce las inundaciones.`},
  {lvl:2,st:"Pregunta con NO",tx:"a",p:`¿Cuál de las siguientes funciones de los humedales <b>NO</b> se menciona en el texto?`,o:["Proveer agua potable a la ciudad","Filtrar sustancias contaminantes","Regular la temperatura del entorno","Dar refugio a aves migratorias"],ex:`Las otras tres aparecen en el párrafo 2. <b>El agua potable no se menciona</b>.`},
  {lvl:2,st:"Explícita",tx:"a",p:`Según el párrafo 4, ¿qué ofrecen varias organizaciones?`,o:["Recorridos guiados y talleres de observación de aves","Campañas de limpieza y turnos de vigilancia del humedal","Asesorías legales para pedir la declaración de humedal urbano","Charlas en colegios y becas de estudio sobre aves"],ex:`"Ofrecen <b>recorridos guiados y talleres de observación de aves</b>".`},
  {lvl:3,st:"Trampa de exageración",tx:"a",p:`Según el texto, ¿qué establece la ley aprobada en 2020?`,o:["Que un humedal declarado urbano debe considerarse antes de aprobar construcciones cercanas","Que se prohíbe toda construcción en el entorno de un humedal que sea declarado urbano","Que todos los humedales que están dentro de una ciudad quedan declarados urbanos de inmediato","Que los municipios deben organizar recorridos para que los vecinos conozcan sus humedales"],ex:`El texto dice que "obliga a considerarlo antes de aprobar construcciones". <b>No prohíbe</b> construir ni declara todos los humedales: la declaración hay que pedirla.`},
  {lvl:3,st:"Paráfrasis",tx:"a",p:`¿Qué significa la idea de que "lo que se conoce se cuida", en el párrafo 4?`,o:["Las personas tienden a proteger aquello que conocen","Las personas se interesan en conocer lo que ya está protegido","La protección legal basta para que los vecinos conozcan su entorno","Cuidar es tarea de los expertos"],ex:`Es la razón de los recorridos: si los vecinos conocen el humedal, <b>lo van a querer proteger</b>. El orden importa: primero conocer, después cuidar.`}
 ],
 guias:[]},

{id:"relaciones",eje:"I",n:3,name:"Relaciones entre ideas y conectores",inv:5,range:"4–6",mid:5,level:"frecuente",
 intro:`Los textos se arman con relaciones: causa y efecto, contraste, problema y solución, ejemplo. Los conectores son las señales que las muestran.`,
 partes:[
  {t:"Tipos de relación y sus conectores",body:`<ul class="steps"><li><b>Causa:</b> porque, ya que, debido a, puesto que</li><li><b>Consecuencia:</b> por eso, por lo tanto, así que, en consecuencia</li><li><b>Contraste:</b> pero, sin embargo, no obstante, aunque, en cambio</li><li><b>Adición:</b> además, también, asimismo</li><li><b>Ejemplo:</b> por ejemplo, como, tal es el caso de</li><li><b>Condición:</b> si, siempre que, en caso de que</li><li><b>Conclusión:</b> en suma, en definitiva, por último</li></ul>
  ${EX(`"Las prendas duran poco; <b>por eso</b> se desechan rápido" (consecuencia). "La ropa es barata; <b>sin embargo</b>, tiene costos ocultos" (contraste)`)}`},
  {t:"Reemplazar un conector",body:`<p>Una pregunta frecuente pide cambiar un conector sin cambiar el sentido. Primero identifica <b>qué relación</b> marca y después busca otro de la misma familia.</p>
  ${EX(`"Sin embargo, algunas alternativas están creciendo" → "No obstante, …" (ambos son contraste). "Por lo tanto, …" → "En consecuencia, …" (ambos son consecuencia)`)}
  <p class="key">"Aunque" también es contraste, pero cambia la estructura de la oración: no siempre se puede usar en el mismo lugar.</p>`},
  {t:"Relaciones entre párrafos",body:`<p>También los párrafos se relacionan: uno presenta un problema y el siguiente sus causas; uno da una idea y el siguiente un ejemplo; uno expone una postura y el siguiente la contradice.</p>
  ${EX(`En "El precio de la moda rápida": el párrafo 1 describe un fenómeno (ropa barata), el 2 sus costos ocultos (problema), el 3 alternativas (soluciones) y el 4 concluye`)}`}
 ],
 formulas:[["Causa: porque · Consecuencia: por eso · Contraste: sin embargo",""],["Adición: además · Ejemplo: por ejemplo · Conclusión: en suma",""]],
 truco:"Encierra cada conector al leer. Son las flechas del mapa del texto.",
 errores:[{bad:"Confundir causa con consecuencia",good:"mira el orden",why:"\"A porque B\": B es la causa. \"A, por eso B\": B es la consecuencia."},{bad:"Reemplazar \"sin embargo\" por \"además\"",good:"debe ser contraste",why:"\"Además\" suma; \"sin embargo\" opone."}],
 textos:{a:TX_MODA},
 qs:[
  {lvl:1,st:"Conector",tx:"a",p:`En el párrafo 3, ¿qué relación establece "Sin embargo"?`,o:["Contraste entre el problema descrito y las alternativas que están creciendo","Causa que explica por qué la moda rápida genera tanta ropa desechada","Ejemplo de las formas en que las fábricas abaratan sus productos","Conclusión que resume los costos ocultos mencionados antes"],ex:`Opone lo negativo del párrafo 2 a algo positivo: <b>contraste</b>.`},
  {lvl:1,st:"Reemplazo",tx:"a",p:`¿Por cuál expresión se puede reemplazar "Por lo tanto" (párrafo 4) sin cambiar el sentido?`,o:["En consecuencia","Aun así","Por otra parte","A pesar de ello"],ex:`"Por lo tanto" marca consecuencia, igual que <b>"en consecuencia"</b>.`},
  {lvl:2,st:"Causa",tx:"a",p:`Según el párrafo 2, ¿por qué las prendas de moda rápida se desechan rápido?`,o:["Porque duran poco","Porque pasan de moda","Porque cuestan caro","Porque usan petróleo"],ex:`"<b>Como las prendas duran poco</b>, se desechan rápido": "como" introduce la causa. El cambio de colecciones es del párrafo 1 y ahí no se habla de desechar.`},
  {lvl:2,st:"Función de un conector",tx:"a",p:`En el párrafo 2, la palabra "Además" sirve para:`,o:["Agregar otro efecto negativo del modelo","Contrastar ese modelo con otro","Explicar la causa del bajo salario","Cerrar el párrafo con una conclusión"],ex:`Después de las fibras y los salarios, <b>suma otro costo</b>: la ropa desechada.`},
  {lvl:2,st:"Ejemplo",tx:"a",p:`La expresión "como ocurre en algunos sectores del desierto de Atacama" cumple la función de:`,o:["Dar un ejemplo concreto de ropa acumulada en vertederos","Explicar por qué las prendas de moda rápida duran tan poco","Contrastar lo que pasa en Chile con lo que ocurre en otros países","Indicar dónde se fabrica esa ropa"],ex:`"Como ocurre en…" introduce un <b>ejemplo</b> real del problema.`},
  {lvl:3,st:"Relación entre párrafos",tx:"a",p:`¿Qué relación hay entre los párrafos 2 y 3?`,o:["El 2 plantea un problema y el 3 presenta alternativas para enfrentarlo","El 2 expone una causa y el 3 describe las consecuencias que produce","El 2 presenta una postura y el 3 entrega datos que la respaldan","El 2 describe un fenómeno y el 3 ofrece un ejemplo concreto de este"],ex:`Costos ocultos (problema) → segunda mano, arriendo y reparación (alternativas): <b>problema y solución</b>.`},
  {lvl:3,st:"Conclusión",tx:"a",p:`Según el párrafo 4, ¿qué se necesita para resolver el problema?`,o:["Fabricar mejor y, además, comprar menos y usar más lo que ya se tiene","Fabricar con mejores materiales para que las personas puedan seguir comprando igual","Reemplazar las compras nuevas por el arriendo de ropa para cada evento","Prohibir que las grandes cadenas renueven sus colecciones cada pocas semanas"],ex:`"No se resuelve solo con fabricar mejor, sino <b>también</b> con comprar menos y usar más lo que tenemos". Fabricar mejor para seguir comprando igual deja fuera la mitad.`}
 ],
 guias:[]},

{id:"inferencias",eje:"I",n:4,name:"Inferencias",inv:12,range:"10–12",mid:11,level:"siempre",
 intro:`Inferir es deducir lo que el texto no dice directamente, a partir de pistas. Fueron 12 preguntas en junio. La clave: inferir no es inventar.`,
 partes:[
  {t:"Qué es inferir",body:`<p>Una inferencia une pistas del texto para llegar a algo que no está escrito, pero que <b>se desprende</b> de lo escrito.</p>
  ${EX(`"Llegó empapado y dejó el paraguas cerrado en la entrada." No dice que llovía, pero se infiere. Y se puede inferir que no usó el paraguas (o no le sirvió)`)}
  <p>Las preguntas dicen "se infiere que…", "se puede deducir…", "¿por qué el personaje…?" o "¿qué sugiere…?".</p>`},
  {t:"Locales y globales",body:`<p><b>Local:</b> sobre una frase o un detalle. <b>Global:</b> sobre el sentido de todo el texto.</p>
  ${EX(`Local: "abrió la puerta antes de que tocaran" → estaba atenta, esperando. Global: el cuento trata de la espera y de la ausencia de alguien querido`)}`},
  {t:"Cómo comprobar una inferencia",body:`<ol class="steps"><li>Busca en el texto la pista que la sostiene</li><li>Pregúntate: ¿es muy probable según el texto, o solo posible?</li><li>Descarta las que agregan información que el texto no da</li></ol>
  ${EX(`De "puso agua para dos tazas, aunque vivía sola" se puede inferir que piensa en alguien ausente. No se puede inferir "que esperaba una visita esa tarde": nada lo indica`)}
  <p class="key">La mejor inferencia es la más segura, no la más interesante.</p>`}
 ],
 formulas:[["Pista del texto + razonamiento = inferencia",""],["Probable según el texto, no solo posible",""]],
 truco:"Para cada alternativa, pregúntate: ¿qué frase del texto me permite decir esto? Si no la encuentras, descártala.",
 errores:[{bad:"Elegir lo más emotivo o creativo",good:"lo más sostenido por el texto",why:"Una inferencia es una deducción, no una interpretación libre."},{bad:"Inferir datos precisos (nombres, fechas)",good:"solo lo que las pistas permiten",why:"Si el texto no da el dato, no se puede deducir con certeza."}],
 textos:{a:TX_CARTA},
 qs:[
  {lvl:1,st:"Inferencia local",tx:"a",p:`A partir de la frase "Llegó por fin", se puede inferir que doña Elena:`,o:["Esperaba esa carta desde hace tiempo","Se había olvidado de que le escribirían","Estaba molesta con la tardanza del cartero","Había escrito ella misma la carta que llegaba"],ex:`"Por fin" indica una <b>espera larga</b>. Además, abrió antes de que tocaran.`},
  {lvl:2,st:"Inferencia local",tx:"a",p:`¿Qué sugiere que el cartero mirara el número de la casa dos veces?`,o:["Que no estaba seguro de la dirección, quizás porque es una carta poco habitual","Que conocía bien la casa, porque allí entregaba cartas casi todas las semanas","Que dudaba si entregar la carta, porque sospechaba que traía una mala noticia","Que quería asegurarse de que doña Elena lo estuviera mirando desde la ventana"],ex:`Revisar dos veces indica <b>duda</b>: no es una entrega rutinaria. Nada muestra que el cartero sospeche lo que dice la carta.`},
  {lvl:2,st:"Inferencia",tx:"a",p:`¿Quién es más probablemente el remitente de la carta, según las pistas del texto?`,o:["El joven de la foto, alguien querido que está en otro país","Una empresa extranjera que le envía un cobro","Un antiguo vecino que anuncia su visita","Un familiar que vive en la misma ciudad y le envía una foto"],ex:`El sobre trae estampillas de otro país y ella lo deja <b>junto a la foto del joven marinero</b>.`},
  {lvl:2,st:"Lenguaje figurado",tx:"a",p:`¿Qué sugiere la expresión "como si pesara más de lo que parecía"?`,o:["Que la carta tiene una gran importancia emocional para ella","Que el sobre traía, además del papel, un objeto de cierto peso","Que a doña Elena le costaba sostener cosas a causa de su edad","Que ella ya conocía lo que decía y no le interesaba abrirlo"],ex:`El sobre es delgado; lo que "pesa" es lo que significa: <b>importancia emocional</b>.`},
  {lvl:3,st:"Inferencia",tx:"a",p:`¿Qué se puede inferir del detalle de las "dos tazas, aunque vivía sola desde hacía años"?`,o:["Que la carta la hace sentir cerca de alguien ausente","Que esperaba que alguien llegara a visitarla esa misma tarde","Que acostumbraba invitar al cartero a tomar algo con ella","Que la noticia la confundió y ya no recuerda que vive sola"],ex:`El "aunque" marca lo extraño del gesto: prepara para dos porque <b>piensa en alguien que no está</b>. No hay pistas de una visita.`},
  {lvl:3,st:"Inferencia",tx:"a",p:`El final, "Esa tarde no prendió la radio", sugiere que:`,o:["La carta cambió su rutina y la dejó absorta en sus pensamientos","La noticia la alegró tanto que salió a contarla a sus vecinos","La radio dejó de funcionar justo el día en que llegó la carta","Prefirió el silencio porque la radio le recordaba al cartero"],ex:`Señala un quiebre en su costumbre: está <b>concentrada en lo que la carta significa</b>.`},
  {lvl:3,st:"Inferencia global",tx:"a",p:`¿Cuál es el tema del relato?`,o:["La espera y la ausencia de un ser querido","El abandono de los adultos mayores por sus hijos","La vida de un marinero en alta mar","El oficio de repartir cartas lejanas"],ex:`Todo gira en torno a la carta esperada y al joven de la foto: <b>la espera y la ausencia</b>.`}
 ],
 guias:[]},

{id:"ideaprincipal",eje:"I",n:5,name:"Tema, idea principal y síntesis",inv:7,range:"6–8",mid:7,level:"siempre",
 intro:`"¿Cuál es la idea principal?", "¿qué título es más adecuado?", "¿cuál alternativa sintetiza el párrafo?". Son preguntas de jerarquía: separar lo central de lo que lo apoya.`,
 partes:[
  {t:"Tema e idea principal",body:`<p>El <b>tema</b> es de qué trata el texto, en pocas palabras (sin verbo). La <b>idea principal</b> es lo que se dice sobre ese tema (una oración).</p>
  ${EX(`Tema: "la importancia de las abejas". Idea principal: "el aporte más importante de las abejas es la polinización, de la que depende parte de nuestros alimentos"`)}`},
  {t:"Ideas secundarias y jerarquía",body:`<p>Las ideas secundarias apoyan a la principal: ejemplos, datos, explicaciones, causas.</p>
  ${EX(`"Manzanas, paltas, almendras y cerezas…" es una idea secundaria: ejemplifica que muchos alimentos dependen de la polinización`)}
  <p>Prueba: si la eliminas y el párrafo sigue teniendo sentido, era secundaria.</p>`},
  {t:"Síntesis y título",body:`<p>Una buena síntesis o título debe cubrir <b>todo</b> el texto o párrafo, ni más ni menos.</p>
  <ul class="steps"><li><b>Muy estrecho:</b> solo una parte ("Las causas de la disminución de abejas")</li><li><b>Muy amplio:</b> más que el texto ("Los insectos del mundo")</li><li><b>Desviado:</b> toca el tema pero dice otra cosa ("Cómo producir miel")</li></ul>
  ${EX(`Título adecuado para "Abejas: más que miel": "La polinización de las abejas y su importancia para la alimentación"`)}`}
 ],
 formulas:[["Tema: de qué trata · Idea principal: qué se dice",""],["Síntesis: ni muy estrecha ni muy amplia",""]],
 truco:"La idea principal suele estar al inicio o al final del párrafo, y la conclusión del texto suele repetirla.",
 errores:[{bad:"Elegir un ejemplo como idea principal",good:"es secundaria",why:"Los ejemplos apoyan la idea, no son la idea."},{bad:"Elegir el título más general",good:"el que calza justo",why:"Uno muy amplio habla de más cosas que el texto."}],
 textos:{a:TX_ABEJAS},
 qs:[
  {lvl:1,st:"Tema",tx:"a",p:`¿Cuál es el tema del texto?`,o:["La importancia de las abejas como polinizadoras","La producción de miel y sus distintos usos caseros","Los daños que los pesticidas causan en los cultivos","Las enfermedades que atacan a los árboles frutales"],ex:`Desde el párrafo 1 dice que lo más importante es la polinización: <b>abejas como polinizadoras</b>.`},
  {lvl:1,st:"Idea principal",tx:"a",p:`¿Cuál es la idea principal del párrafo 2?`,o:["Parte importante de los alimentos depende de la polinización","Las manzanas y las paltas son los alimentos que más consumimos","Las abejas se alimentan de frutas","Sin polinizadores dejaría de existir todo alimento de origen vegetal"],ex:`"De este trabajo depende una parte considerable de lo que comemos". Lo demás son ejemplos. Decir que sin polinizadores no habría ningún alimento vegetal exagera.`},
  {lvl:2,st:"Jerarquía",tx:"a",p:`En el párrafo 2, la enumeración "Manzanas, paltas, almendras y cerezas" cumple la función de:`,o:["Ejemplificar los cultivos que dependen de los polinizadores","Comparar cuáles frutas tienen mejor calidad al venderse","Explicar las causas por las que disminuyen las colonias","Demostrar que las abejas producen distintos tipos de miel"],ex:`Son <b>ejemplos</b> de la idea del párrafo.`},
  {lvl:2,st:"Idea principal",tx:"a",p:`¿Qué plantea el párrafo 3?`,o:["Que la disminución de colonias es preocupante y se investigan sus causas","Que ya está probado que los pesticidas causan la disminución","Que las colonias se recuperan donde abundan las flores silvestres","Que las abejas enfermas contagian a las plantas que polinizan"],ex:`"Preocupa la disminución… Entre las causas que se investigan…". Los pesticidas son una causa en estudio: <b>no está probado</b>.`},
  {lvl:3,st:"Título",tx:"a",p:`¿Cuál de los siguientes es el título más adecuado para el texto?`,o:["Polinización: el trabajo de las abejas que sostiene nuestra alimentación","El mundo de los insectos: la enorme variedad de especies del planeta","Pesticidas: la causa comprobada de que hoy desaparezcan las abejas","Manzanas, paltas y cerezas: los frutales más delicados de cultivar"],ex:`Cubre todo el texto, ni más ni menos. El mundo de los insectos es demasiado amplio; los pesticidas y los frutales son solo una parte, y dicha con exageración.`},
  {lvl:3,st:"Síntesis",tx:"a",p:`¿Cuál alternativa sintetiza mejor el texto completo?`,o:["Las abejas son clave para polinizar cultivos, por lo que su disminución amenaza parte de la producción de alimentos","Aunque se las conoce por la miel, las abejas están desapareciendo porque los pesticidas destruyeron las flores silvestres","Frutas como manzanas, paltas, almendras y cerezas producen menos y peor cuando faltan abejas y otros polinizadores en los huertos","La polinización permite formar frutos y semillas, por lo que las abejas bastan para asegurar la producción de alimentos del mundo"],ex:`Incluye la idea central (polinización), la consecuencia (alimentos) y el problema (disminución). La enumeración de frutas es un detalle, no el resumen de todo.`}
 ],
 guias:[]},

{id:"funcion",eje:"I",n:6,name:"Función de párrafos y recursos",inv:10,range:"8–10",mid:9,level:"siempre",
 intro:`"¿Cuál es la función del párrafo 3?", "¿para qué se incluye el ejemplo…?". En junio fueron 10 preguntas. No piden qué dice, sino para qué está ahí.`,
 partes:[
  {t:"Funciones de un párrafo",body:`<p>Pregúntate: ¿qué hace este párrafo por el texto?</p>
  <ul class="steps"><li><b>Introducir</b> el tema o captar la atención</li><li><b>Explicar</b> o definir algo</li><li><b>Dar evidencia</b>: datos, estudios, experiencias</li><li><b>Ejemplificar</b></li><li><b>Contrastar</b> o presentar una postura opuesta</li><li><b>Concluir</b> o recomendar</li></ul>
  ${EX(`En "¿Para qué sirve aburrirse?", el párrafo 3 describe un experimento: su función es aportar evidencia que respalda la idea del párrafo 2`)}`},
  {t:"Recursos del lenguaje",body:`<ul class="steps"><li><b>Pregunta retórica:</b> no busca respuesta; involucra al lector. "¿Cuándo fue la última vez que te aburriste?"</li><li><b>Analogía o comparación:</b> explica algo con algo más conocido. "Es como un terreno que se deja descansar"</li><li><b>Cita de autoridad:</b> da credibilidad con la voz de un experto</li><li><b>Datos:</b> números que respaldan</li><li><b>Metáfora, hipérbole, ironía:</b> dan expresividad o critican</li></ul>
  ${EX(`"Un estudiante que revisa su teléfono diez veces no tuvo una clase: tuvo diez fragmentos" → imagen que hace concreta la idea de la atención interrumpida`)}`},
  {t:"Recursos no verbales",body:`<p>Gráficos, tablas, imágenes, negritas, títulos y subtítulos también tienen función: resumir datos, destacar una idea, ordenar la información.</p>
  ${EX(`Un gráfico que muestra la caída de las colonias de abejas sirve como evidencia visual de la afirmación del párrafo 3`)}`}
 ],
 formulas:[["Introducir · explicar · evidenciar · ejemplificar · contrastar · concluir",""],["Pregunta retórica · analogía · cita · datos · figuras",""]],
 truco:"Para la función de un párrafo, mira el anterior y el siguiente: ¿qué agrega este?",
 errores:[{bad:"Responder qué dice el párrafo",good:"para qué está",why:"Función = propósito dentro del texto."},{bad:"Creer que la pregunta retórica espera respuesta",good:"busca involucrar o hacer reflexionar",why:"El autor no espera que respondas."}],
 textos:{a:TX_ABURRIR},
 qs:[
  {lvl:1,st:"Recurso",tx:"a",p:`¿Qué función cumple la pregunta con que comienza el texto?`,o:["Involucrar al lector y hacerlo pensar en su propia experiencia","Pedir al lector un dato que luego se usará en el experimento","Demostrar con cifras que hoy casi nadie llega a aburrirse","Criticar a quienes usan el celular para estudiar"],ex:`Es una pregunta retórica: no espera respuesta, <b>involucra al lector</b>.`},
  {lvl:2,st:"Función de párrafo",tx:"a",p:`¿Cuál es la función del párrafo 3?`,o:["Aportar evidencia que respalda la visión del aburrimiento presentada antes","Contradecir con un estudio a los investigadores que se citaron antes","Narrar una experiencia del autor para explicar por qué dejó de aburrirse","Explicar qué actividades conviene hacer para no aburrirse antes de crear"],ex:`El experimento muestra que aburrirse favoreció la creatividad: es <b>evidencia</b> de la idea del párrafo 2.`},
  {lvl:2,st:"Recurso",tx:"a",p:`En el párrafo 4, la comparación con un terreno que se deja descansar sirve para:`,o:["Explicar, con una imagen conocida, que el aburrimiento puede preparar la creatividad","Mostrar, con un caso del campo, que quien se aburre termina perdiendo el tiempo","Presentar un dato agrícola que confirma los resultados del experimento anterior","Sostener que el cerebro, igual que un campo, necesita largas temporadas sin ninguna actividad"],ex:`Es una <b>analogía</b>: parece improductivo, pero prepara lo que viene. No habla de largas temporadas ni entrega datos de agricultura.`},
  {lvl:2,st:"Conector",tx:"a",p:`En el párrafo 2, "Sin embargo" introduce:`,o:["Una visión de los investigadores que contrasta con la mala fama del aburrimiento","Un ejemplo de cómo el aburrimiento se asocia con la pérdida de tiempo","Una consecuencia de evitar el aburrimiento usando el celular a cada rato","Una postura del autor que rechaza lo que los investigadores han dicho sobre el cerebro"],ex:`Opone la idea común (algo a evitar) a la de los investigadores (una señal útil): <b>contraste</b>.`},
  {lvl:3,st:"Función de párrafo",tx:"a",p:`¿Cuál es la función del párrafo 5?`,o:["Cerrar el texto con una recomendación moderada","Definir qué es aburrirse","Retirar lo dicho sobre las ventajas de aburrirse","Proponer que busquemos aburrirnos a diario"],ex:`"No se trata de buscar el aburrimiento, sino de no huir de él": <b>conclusión con recomendación</b>. Justamente dice que no hay que salir a buscarlo.`},
  {lvl:3,st:"Estructura",tx:"a",p:`¿Cómo se organiza el texto?`,o:["Pregunta inicial, idea común contrastada, evidencia, analogía y conclusión","Anécdota personal, problema, causas, soluciones técnicas y balance final","Pregunta inicial, experimento, críticas al experimento y rechazo de sus resultados","Definición del aburrimiento, tipos, ejemplos de cada tipo y recomendación"],ex:`Párrafo a párrafo: pregunta (1), contraste (2), evidencia (3), analogía (4), conclusión (5).`}
 ],
 guias:[]},

{id:"argumentativos",eje:"I",n:7,name:"Textos argumentativos",inv:6,range:"5–8",mid:6.5,level:"frecuente",
 intro:`Columnas, cartas al director y ensayos defienden una postura. Hay que reconocer la tesis, los argumentos, los contraargumentos, distinguir hechos de opiniones y detectar falacias.`,
 partes:[
  {t:"Tesis y argumentos",body:`<p>La <b>tesis</b> es la postura del autor sobre un tema discutible. Los <b>argumentos</b> son las razones que la sostienen.</p>
  ${EX(`Tesis: "guardar los celulares en clases es una de las mejores decisiones que podían tomar los colegios". Argumentos: la atención es limitada; protege la conversación`)}
  <p>Tipos de argumento: datos o estadísticas, autoridad (un experto), ejemplos o casos, experiencia o testimonio, causa-consecuencia, analogía.</p>
  ${EX(`"Los profesores cuentan que volvieron los juegos" es un argumento de testimonio`)}`},
  {t:"Contraargumento y refutación",body:`<p>Un buen texto argumentativo considera la postura contraria (<b>contraargumento</b>) y responde (<b>refutación</b>). A veces el autor concede una parte.</p>
  ${EX(`"Hay quienes dicen que el teléfono es una herramienta de aprendizaje. Es cierto que puede serlo; pero para eso existen los computadores de la sala…" → presenta la objeción, concede en parte y refuta`)}`},
  {t:"Hechos y opiniones",body:`<p>Un <b>hecho</b> se puede comprobar. Una <b>opinión</b> es una valoración personal.</p>
  ${EX(`Hecho: "varios colegios decidieron que los celulares queden guardados". Opinión: "es una de las mejores decisiones"`)}
  <p>Pistas de opinión: "creo", "es necesario", adjetivos valorativos (mejor, grave, injusto).</p>`},
  {t:"Falacias",body:`<p>Son razonamientos que parecen válidos, pero no lo son:</p>
  <ul class="steps"><li><b>Generalización apresurada:</b> de un caso a todos. "Mi hijo no lee, así que los jóvenes no leen"</li><li><b>Ataque personal:</b> descalifica a quien argumenta, no su argumento</li><li><b>Falso dilema:</b> solo dos opciones cuando hay más. "O prohibimos los celulares o aceptamos el fracaso escolar"</li><li><b>Apelación a la emoción:</b> busca conmover en vez de dar razones</li><li><b>Exageración:</b> agranda una consecuencia</li></ul>`}
 ],
 formulas:[["Tesis + argumentos + contraargumento + refutación",""],["Hecho: comprobable · Opinión: valoración",""]],
 truco:"Busca la tesis en el primer y en el último párrafo. Casi siempre está en uno de los dos.",
 errores:[{bad:"Confundir el tema con la tesis",good:"la tesis es una postura",why:"Tema: los celulares en clases. Tesis: guardarlos es una buena medida."},{bad:"Creer que el autor está de acuerdo con el contraargumento",good:"lo presenta para refutarlo",why:"\"Hay quienes dicen…\" introduce la voz contraria."}],
 textos:{a:TX_CELU},
 qs:[
  {lvl:1,st:"Tesis",tx:"a",p:`¿Cuál es la tesis del autor?`,o:["Guardar los celulares durante las clases es una muy buena medida","La atención de las personas es limitada","Los celulares sirven como herramienta para aprender en clases","Los colegios deberían conversar sobre uso responsable en vez de prohibir"],ex:`Párrafo 1: "creo que es una de las mejores decisiones…". La atención limitada es solo un argumento para sostener esa tesis.`},
  {lvl:1,st:"Hecho u opinión",tx:"a",p:`¿Cuál de las siguientes afirmaciones del texto es un hecho y no una opinión?`,o:["Varios colegios decidieron que los celulares queden guardados durante las clases","Guardar el celular es una de las mejores decisiones que un colegio podía tomar","La regla debería ir acompañada de conversaciones sobre el uso responsable","Aprender a usar algo con medida requiere, a veces, espacios sin ese algo"],ex:`Es <b>comprobable</b>. Las demás son valoraciones del autor.`},
  {lvl:2,st:"Tipo de argumento",tx:"a",p:`El argumento del párrafo 3 se apoya principalmente en:`,o:["El testimonio de profesores de los colegios que aplicaron la medida","Cifras de notas de antes y después de aplicar la nueva regla","La explicación de especialistas sobre cómo funciona la atención","Una comparación con colegios de otros países que tienen la norma"],ex:`"Los profesores cuentan que…": <b>testimonio</b>.`},
  {lvl:2,st:"Contraargumento",tx:"a",p:`¿Qué hace el autor en el párrafo 4?`,o:["Presenta una objeción a su postura, la acepta en parte y la refuta","Presenta una objeción y termina dándole toda la razón","Expone un ejemplo propio de cómo usa el teléfono para enseñar","Plantea que los computadores también distraen y deben guardarse"],ex:`"Hay quienes dicen…" (objeción), "es cierto que puede serlo" (concesión), "pero…" (<b>refutación</b>).`},
  {lvl:2,st:"Recurso",tx:"a",p:`¿Qué función cumple la frase "no tuvo una clase: tuvo diez fragmentos"?`,o:["Hacer concreta y visible la idea de que la atención se fragmenta","Entregar el resultado de un estudio sobre el uso del celular en clases","Criticar a los profesores que permiten revisar el teléfono en clases","Reprochar a los estudiantes su flojera y su falta de esfuerzo en clases"],ex:`Es una imagen que <b>concreta</b> el argumento de la atención limitada.`},
  {lvl:3,st:"Falacia",tx:"a",p:`Un lector responde a la columna: "El autor seguro no usa redes sociales, así que no sabe de lo que habla". ¿Qué falacia comete?`,o:["Ataque personal","Generalización apresurada","Falso dilema","Apelación a la autoridad"],ex:`Descalifica al autor en vez de responder sus argumentos: <b>ataque personal</b>.`},
  {lvl:3,st:"Concesión",tx:"a",p:`En el párrafo 5, cuando el autor dice "Tienen razón en parte", ¿qué hace?`,o:["Reconoce algo válido de la postura contraria sin abandonar la suya","Abandona su tesis y acepta que prohibir el celular no sirve para educar","Descalifica a quienes opinan distinto antes de responder sus razones","Cambia su propuesta inicial por otra que consiste en conversar"],ex:`Concede que la regla debe ir con conversaciones, pero <b>mantiene</b> que se necesitan espacios sin celular.`}
 ],
 guias:[]},

{id:"literarios",eje:"I",n:8,name:"Textos literarios",inv:8,range:"7–9",mid:8,level:"siempre",
 intro:`Siempre hay al menos un cuento o fragmento narrativo. Se pregunta por el narrador, los personajes, el tiempo, el conflicto y el sentido de ciertos elementos.`,
 partes:[
  {t:"El narrador",body:`<ul class="steps"><li><b>Protagonista</b> (primera persona): cuenta su propia historia. "Yo me aburría…"</li><li><b>Testigo</b> (primera persona): cuenta lo que vio de otros</li><li><b>Omnisciente</b> (tercera persona): sabe todo, incluso lo que piensan los personajes</li><li><b>Objetivo</b> (tercera persona): solo cuenta lo que se ve, como una cámara</li></ul>
  ${EX(`"La carta" tiene un narrador en tercera persona que casi no dice lo que siente doña Elena: lo muestra con gestos`)}`},
  {t:"Personajes, tiempo y espacio",body:`<p>Fíjate en los <b>rasgos</b> (cómo son), las <b>motivaciones</b> (por qué actúan) y la <b>evolución</b> (cómo cambian).</p>
  ${EX(`En "El muelle", el narrador pasa de aburrirse junto a su abuelo a repetir, sin darse cuenta, el mismo gesto: evoluciona`)}
  <p>El <b>orden de los hechos</b> puede no ser lineal: hay saltos al pasado (retrospección) o al futuro (anticipación).</p>
  ${EX(`"Cuando era niño…" → pasado. "Ayer volví…" → presente. El relato alterna dos tiempos`)}
  <p>El espacio y los objetos también dicen algo: "la pintura descascarada" muestra el paso del tiempo.</p>`},
  {t:"Conflicto, tema y símbolos",body:`<p>El <b>conflicto</b> es el problema humano de la historia. El <b>tema</b> es la idea general que trata (la memoria, la pérdida, la libertad). Un <b>símbolo</b> es un elemento concreto que representa algo abstracto.</p>
  ${EX(`En "El muelle", el barco que sale hacia el horizonte puede simbolizar lo lejano, lo que se va o los viajes soñados del abuelo`)}
  ${EX(`El niño del final se parece al narrador cuando era niño: muestra que la historia se repite entre generaciones`)}`}
 ],
 formulas:[["Narrador: protagonista · testigo · omnisciente · objetivo",""],["Personaje: rasgos · motivación · evolución",""],["Conflicto · tema · símbolo",""]],
 truco:"Subraya los verbos de tiempo (era, volví, ayer, treinta años después). Te ordenan la historia.",
 errores:[{bad:"Confundir al narrador con el autor",good:"el narrador es una voz del relato",why:"El autor inventa al narrador."},{bad:"Interpretar un símbolo sin pistas",good:"apóyate en el texto",why:"La interpretación debe estar sostenida por detalles del relato."}],
 textos:{a:TX_MUELLE},
 qs:[
  {lvl:1,st:"Narrador",tx:"a",p:`¿Qué tipo de narrador tiene el relato?`,o:["Protagonista, en primera persona","Omnisciente, en tercera persona","Testigo de la vida del abuelo, sin participar","Objetivo, en tercera persona"],ex:`"Yo me aburría", "Ayer volví": cuenta su propia historia en <b>primera persona</b>.`},
  {lvl:1,st:"Tiempo",tx:"a",p:`¿Cómo se organiza el tiempo en el relato?`,o:["Alterna un recuerdo de la infancia con el presente del narrador","Sigue en orden las horas de un mismo domingo junto a su abuelo","Parte en el presente y anticipa lo que hará el niño en el futuro","Transcurre por completo en la infancia, sin saltos a otra época"],ex:`Párrafo 1: "cuando era niño". Párrafo 2: "ayer… treinta años después". Son <b>dos tiempos</b>.`},
  {lvl:2,st:"Personaje",tx:"a",p:`¿Cómo cambia el narrador entre el primer y el segundo párrafo?`,o:["De aburrirse con las visitas al muelle pasa a repetir el gesto de su abuelo","De disfrutar las visitas al muelle pasa a sentir que ya no quiere volver allí","De admirar a su abuelo pasa a criticar la costumbre que tenía de mirar barcos","De niño inquieto pasa a ser un pescador que sale a trabajar cada domingo al muelle"],ex:`De niño "contaba los minutos"; de adulto dice nombres de puertos <b>como su abuelo</b>.`},
  {lvl:2,st:"Detalle",tx:"a",p:`¿Qué indica el detalle de "la pintura descascarada" del banco?`,o:["El paso del tiempo desde la infancia del narrador","El abandono definitivo del muelle, donde ya no llegan barcos","La tristeza del abuelo porque nunca pudo viajar","El poco interés que el narrador tenía de niño"],ex:`El mismo banco, ahora deteriorado: <b>el tiempo pasó</b>.`},
  {lvl:3,st:"Símbolo",tx:"a",p:`¿Qué función cumple el niño que aparece al final?`,o:["Refleja al narrador cuando era niño y sugiere que la historia se repite","Representa al abuelo de joven, cuando empezaba a aprender los puertos","Introduce un conflicto nuevo, porque su madre desconfía del narrador","Permite mostrar que el narrador ha vuelto para enseñar a los niños los nombres de los puertos"],ex:`Mira extrañado y pide irse, como el narrador de niño: <b>un espejo de la infancia</b>.`},
  {lvl:3,st:"Tema",tx:"a",p:`¿Cuál es el tema del relato?`,o:["La memoria y la herencia afectiva entre generaciones","La pesca artesanal","El aburrimiento de los niños en los paseos familiares","El rechazo entre desconocidos en los lugares públicos"],ex:`El narrador recupera, sin buscarlo, el gesto de su abuelo: <b>memoria y herencia</b>.`},
  {lvl:3,st:"Interpretación",tx:"a",p:`¿Qué sugiere que el narrador empiece a decir nombres de puertos "sin darse cuenta"?`,o:["Que el recuerdo del abuelo quedó dentro de él más de lo que creía","Que aprendió a propósito esos nombres para rendirle un homenaje","Que conoce los puertos porque viajó a ellos durante treinta años","Que empieza a confundir sus recuerdos con lo que está viendo"],ex:`Lo hace sin proponérselo: <b>el abuelo lo marcó</b> más de lo que el niño aburrido imaginaba.`}
 ],
 guias:[]},

{id:"proposito",eje:"E",n:9,name:"Propósito, tono y postura",inv:4,range:"3–5",mid:4,level:"frecuente",
 intro:`Preguntas de evaluar: ¿para qué escribe el autor?, ¿con qué actitud?, ¿qué piensa del tema? Las pistas están en las palabras que elige.`,
 partes:[
  {t:"Propósito comunicativo",body:`<ul class="steps"><li><b>Informar:</b> explica, da datos (artículos, noticias)</li><li><b>Persuadir:</b> busca convencer (columnas, cartas, publicidad)</li><li><b>Criticar o evaluar:</b> juzga algo (reseñas, críticas)</li><li><b>Entretener o expresar:</b> cuenta o comunica emociones (cuentos, poemas)</li><li><b>Instruir:</b> enseña a hacer algo (instructivos)</li></ul>
  ${EX(`Una reseña de película busca evaluarla para orientar a quien decide si verla`)}`},
  {t:"Tono y actitud",body:`<p>El tono es la actitud que se nota en la manera de escribir: objetivo, irónico, crítico, nostálgico, entusiasta, preocupado, humorístico.</p>
  ${EX(`Objetivo: "La película dura dos horas y tiene muchos efectos". Irónico: "Quien espere una historia, tendrá que traerla de casa"`)}
  <p>La <b>ironía</b> dice algo para dar a entender lo contrario o para burlarse.</p>
  ${EX(`"Tiene el mérito de lograrlo antes": parece un elogio, pero critica que se olvida rápido`)}`},
  {t:"Postura del autor",body:`<p>Busca adjetivos valorativos (impecable, pobre), adverbios (lamentablemente, sin duda) y concesiones ("eso sí", "aunque").</p>
  ${EX(`"Los efectos visuales, eso sí, son impecables": reconoce algo positivo dentro de una crítica negativa`)}`}
 ],
 formulas:[["Informar · persuadir · criticar · entretener · instruir",""],["Tono: objetivo · irónico · crítico · nostálgico · entusiasta",""]],
 truco:"Si el texto parece elogiar algo de forma exagerada o rara, revisa si es ironía.",
 errores:[{bad:"Leer la ironía al pie de la letra",good:"busca la intención",why:"\"Tiene el mérito de…\" puede ser una crítica."},{bad:"Creer que una concesión cambia la postura",good:"la postura sigue siendo la principal",why:"Reconocer algo bueno no hace favorable a una crítica negativa."}],
 textos:{a:TX_RESENA},
 qs:[
  {lvl:1,st:"Propósito",tx:"a",p:`¿Cuál es el propósito principal del texto?`,o:["Evaluar críticamente una película","Resumir la trama de una película","Invitar al público a ver un estreno","Explicar cómo se crean los efectos visuales"],ex:`Es una reseña que juzga la película: <b>evaluar</b>.`},
  {lvl:1,st:"Tono",tx:"a",p:`¿Qué tono predomina en el texto?`,o:["Irónico","Nostálgico","Entusiasta","Objetivo"],ex:`Frases como "tendrá que traerla de casa" se burlan: tono <b>irónico</b>.`},
  {lvl:2,st:"Ironía",tx:"a",p:`¿Qué quiere decir el autor con "Quien espere una historia, tendrá que traerla de casa"?`,o:["Que la película no tiene una historia que valga la pena","Que conviene leer en casa el libro en que se basa antes de ir al cine","Que la película es apropiada para verla en casa y en familia","Que la historia es tan compleja que conviene prepararse antes de verla"],ex:`Es una burla: la película <b>no ofrece historia</b>.`},
  {lvl:2,st:"Concesión",tx:"a",p:`¿Qué función cumple "eso sí" en el párrafo 2?`,o:["Introducir un aspecto positivo dentro de una evaluación negativa","Reforzar la crítica que se hizo a los guionistas en el párrafo 1","Anunciar que el autor cambió de opinión sobre toda la película","Presentar la conclusión a la que llega después de ver la película"],ex:`Concede algo bueno (<b>los efectos</b>) sin cambiar la postura general.`},
  {lvl:3,st:"Postura",tx:"a",p:`¿Cuál es la postura del autor sobre la película?`,o:["Desfavorable, aunque reconoce la calidad de sus efectos","Favorable, aunque reprocha que haya demasiados efectos","Totalmente favorable, porque cumple con entretener","Neutral, porque suma virtudes y defectos sin inclinarse"],ex:`Critica el guion y la historia, pero elogia los efectos: <b>desfavorable con una concesión</b>.`},
  {lvl:3,st:"Ironía",tx:"a",p:`"Tiene el mérito de lograrlo antes" (párrafo 1) es una crítica porque:`,o:["Presenta como logro que la película se olvide rápido","Elogia con sinceridad que la película dure menos que otras","Destaca que la cinta se haya estrenado antes de lo previsto","Alaba la rapidez de su trama"],ex:`El "mérito" es que <b>se olvida antes de terminar</b>: ironía.`}
 ],
 guias:[]},

{id:"aplicar",eje:"E",n:10,name:"Aplicar, relacionar y evaluar la información",inv:8,range:"6–8",mid:7,level:"frecuente",
 intro:`Las preguntas de evaluar más difíciles: llevar una idea del texto a otra situación, comparar dos textos, decidir si la información alcanza para una conclusión, y juzgar gráficos y tablas.`,
 partes:[
  {t:"Aplicar a un nuevo contexto",body:`<p>Te dan una situación que no está en el texto y preguntan cuál se parece a la idea del autor. Primero resume la idea en abstracto; después búscala en las alternativas.</p>
  ${EX(`Idea del texto: "aprender a usar algo con medida requiere espacios sin ese algo". Situación análoga: una familia que acuerda no usar pantallas durante la cena`)}`},
  {t:"Relacionar textos",body:`<p>Dos textos pueden <b>complementarse</b> (uno agrega información al otro), <b>contradecirse</b> u ofrecer un <b>ejemplo</b> del otro.</p>
  ${EX(`Un texto dice que los jóvenes no leen; una encuesta muestra que el 70% lee al menos una vez al mes. La encuesta contradice, al menos en parte, la afirmación`)}`},
  {t:"Calidad y suficiencia de la información",body:`<p>Pregúntate si los datos permiten la conclusión:</p>
  <ul class="steps"><li>¿La muestra es suficiente? (un caso no permite generalizar)</li><li>¿Compara lo que dice comparar? (para decir "leen más que antes" se necesitan datos de antes)</li><li>¿La fuente es confiable?</li></ul>
  ${EX(`Una encuesta en un liceo no permite afirmar algo sobre "los jóvenes chilenos" en general`)}`},
  {t:"Gráficos y tablas",body:`<p>Lee título, ejes y unidades. Pregúntate si el gráfico apoya, ilustra o contradice el texto.</p>
  ${EX(`50 + 90 = 140 de 200 estudiantes leen al menos una vez al mes: el 70%`)}`}
 ],
 formulas:[["Aplicar: idea abstracta → situación nueva",""],["Relación: complementa · contradice · ejemplifica",""],["¿Los datos alcanzan para concluir?",""]],
 truco:"En las preguntas de aplicar, escribe la idea del texto sin los detalles concretos. Así reconoces la situación que se le parece.",
 errores:[{bad:"Elegir una situación con el mismo tema",good:"la misma idea",why:"Puede hablar de celulares y no tener la misma lógica."},{bad:"Aceptar una conclusión general con pocos datos",good:"evalúa la muestra",why:"Un caso o un solo liceo no representan a todos."}],
 textos:{a:TX_LECTURA},
 qs:[
  {lvl:1,st:"Leer tabla",tx:"a",p:`Según el texto 1, ¿qué porcentaje de los encuestados lee por gusto al menos una vez al mes?`,o:["70%","45%","25%","30%"],ex:`50 + 90 = 140 de 200 = <b>70%</b>. 45% es solo la fila "una vez al mes".`},
  {lvl:2,st:"Relacionar",tx:"a",p:`¿Qué relación hay entre los datos del texto 1 y la afirmación del texto 2?`,o:["Los datos contradicen, al menos en parte, que los jóvenes ya no lean","Los datos confirman que las pantallas terminaron con el gusto por la lectura","Los datos explican por qué el hijo del apoderado ya no quiere leer libros","Los datos y la columna coinciden en que la mayoría de los jóvenes lee menos que antes"],ex:`El 70% lee al menos una vez al mes: <b>contradice</b> que "ya no leen".`},
  {lvl:2,st:"Falacia",tx:"a",p:`¿Qué problema tiene el razonamiento del texto 2?`,o:["Generaliza a todos los jóvenes a partir de un solo caso","Concluye que las pantallas sirven para leer más libros","Se basa en la encuesta hecha en un solo liceo","Presenta solo hechos comprobables y evita opinar"],ex:`De "mi hijo" pasa a "los jóvenes de hoy": <b>generalización apresurada</b>.`},
  {lvl:3,st:"Suficiencia",tx:"a",p:`¿Permiten los datos del texto 1 concluir que los jóvenes chilenos leen más que hace diez años?`,o:["No, porque no hay datos de hace diez años y la encuesta es de un solo liceo","Sí, porque 140 de los 200 encuestados leen por gusto al menos una vez al mes","Sí, porque encuestar a 200 estudiantes basta para representar a los del país","No, porque 60 de los encuestados declaran que no leen nunca o casi nunca"],ex:`Para comparar con el pasado se necesitan datos del pasado, y un liceo no representa al país: <b>no alcanza</b>. Que 60 no lean tampoco dice nada sobre hace diez años.`},
  {lvl:3,st:"Aplicar",tx:"a",p:`¿Cuál de las siguientes situaciones cometería el mismo error de razonamiento que el texto 2?`,o:["\"Mi vecina tuvo un auto de esa marca y se le echó a perder; esa marca es mala\"","\"Según una encuesta nacional, el 60% de los consultados prefiere tomar té\"","\"Los registros de diez años muestran que en mi ciudad llueve cada vez menos\"","\"Revisamos cientos de autos de esa marca y fallan más que el promedio; conviene evitarla\""],ex:`Un solo caso para juzgar a todos: <b>la misma generalización</b>. Revisar cientos de autos sí permite decir algo sobre la marca.`},
  {lvl:3,st:"Evaluar",tx:"a",p:`¿Qué dato haría más sólida una conclusión sobre los hábitos de lectura de los jóvenes del país?`,o:["Una encuesta con estudiantes de muchos liceos de distintas regiones","La opinión de muchos más apoderados sobre lo que ven en sus casas","Una segunda encuesta a los mismos 200 estudiantes del mismo liceo","El registro de todos los libros que la biblioteca de ese liceo prestó durante el año pasado"],ex:`Una <b>muestra más amplia y variada</b> permite generalizar mejor. Más datos del mismo liceo siguen hablando solo de ese liceo.`}
 ],
 guias:[]}
);
})();
