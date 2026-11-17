/* Ciencias (Biología, Física, Química): explicación ampliada. Cada texto se agrega al final de la parte correspondiente
   (mismo orden que en d-bio.js, d-fis.js y d-qui.js): un ejemplo resuelto o aplicado paso a paso y la trampa típica.
   Clave: "<prueba>:<id del tema>". */
window.EXPLICA = window.EXPLICA || {};
(function(){
const PP=(e,pasos,r)=>`<div class="ex"><span class="ex-l">paso a paso</span><p><b>${e}</b></p><ol class="steps">${pasos.map(s=>`<li>${s}</li>`).join("")}</ol>${r?`<p>Respuesta: <b>${r}</b></p>`:""}</div>`;
const OJO=x=>`<p class="key"><b>Ojo:</b> ${x}</p>`;
const HAB=[
`${PP("Un estudiante quiere saber si la cantidad de fertilizante influye en el crecimiento de lechugas. ¿Cuál es una buena hipótesis?",["Debe responder la pregunta","Debe poder comprobarse midiendo algo","Debe relacionar la causa (fertilizante) con el efecto (crecimiento)"],"\"A mayor cantidad de fertilizante, mayor altura alcanzan las lechugas\"")}
${OJO("una hipótesis no es una pregunta ni un resultado. Y una hipótesis que no se cumple no es un \"error\": también aporta conocimiento.")}`,
`${PP("Se riegan 3 grupos de porotos con agua a 10 °C, 20 °C y 30 °C, y se mide cuántos germinan. ¿Cuáles son las variables?",["Lo que el investigador cambia: la temperatura del agua → independiente","Lo que mide: cantidad de porotos germinados → dependiente","Lo que debe mantener igual: tipo de poroto, cantidad de agua, luz, tierra → controladas"],"independiente: temperatura; dependiente: germinación")}
${OJO("si dos cosas cambian a la vez (por ejemplo, luz y temperatura), no se puede saber cuál produjo el efecto. Un buen diseño cambia una sola variable.")}`,
`${PP("Un gráfico muestra que, entre 0 y 30 °C, la actividad de una enzima sube, y sobre 40 °C cae a casi cero. ¿Qué conclusión es correcta?",["Lee solo lo que muestra el gráfico","Hay una temperatura óptima entre 30 y 40 °C","Sobre 40 °C la enzima casi no funciona (probablemente se desnaturaliza)"],"la actividad depende de la temperatura y tiene un óptimo")}
${OJO("no generalices más allá de los datos. Si solo se probó con una especie o un rango de temperaturas, la conclusión vale solo para eso.")}`,
`${PP("¿Cuál es una ley y cuál una teoría? (a) \"La fuerza de un resorte es proporcional a su estiramiento\". (b) \"Las especies cambian por selección natural\".",["(a) describe una regularidad con una fórmula (F = kx) → ley","(b) explica por qué ocurre algo, con mucha evidencia → teoría"],"(a) ley, (b) teoría")}
${OJO("las teorías no se \"convierten\" en leyes con el tiempo: son cosas distintas. Un modelo, además, puede cambiar cuando aparecen nuevas evidencias.")}`
];
Object.assign(window.EXPLICA,{

/* ======================= BIOLOGÍA ======================= */
"bio:celula":[
`${PP("Una célula tiene ADN libre en el citoplasma, ribosomas y pared celular, pero no tiene mitocondrias. ¿Qué es?",["ADN libre (sin núcleo) → procariota","Sin organelos con membrana (no hay mitocondrias)","Pared celular y ribosomas también los tienen las bacterias"],"una célula procariota (bacteria)")}
${OJO("tener pared celular no basta para decir \"vegetal\": bacterias y hongos también tienen pared (de otros materiales).")}`,
`${PP("Las células del páncreas fabrican y exportan muchas enzimas (proteínas). ¿Qué organelos tendrán muy desarrollados?",["Para fabricar proteínas: ribosomas y RER","Para empaquetarlas y enviarlas: aparato de Golgi","Para la energía del proceso: mitocondrias"],"RER, Golgi y mitocondrias")}
<p>Piensa en una fábrica: el núcleo es la oficina con los planos (ADN), los ribosomas son las máquinas, el RER la línea de producción, el Golgi el centro de despacho y las mitocondrias la central eléctrica.</p>
${OJO("los ribosomas no tienen membrana, por eso también están en las procariotas.")}`,
`${PP("¿Qué estructura permite asegurar que una célula es vegetal y no animal?",["Núcleo, mitocondrias y membrana están en ambas","Los cloroplastos solo están en células vegetales (y algas)"],"los cloroplastos (o la pared de celulosa)")}
${OJO("no todas las células vegetales tienen cloroplastos: las de la raíz, que están bajo tierra, no los tienen.")}`
],
"bio:membrana":[
`${PP("¿Por qué el oxígeno atraviesa fácilmente la membrana y la glucosa no?",["La membrana es una bicapa de lípidos","El O₂ es pequeño y sin carga: pasa entre los lípidos","La glucosa es más grande y polar: necesita una proteína transportadora"],"por el tamaño y la polaridad de las moléculas")}
${OJO("\"semipermeable\" no significa que deje pasar la mitad de las cosas: significa que elige qué pasa y qué no.")}`,
`${PP("Se pone una célula vegetal en agua con mucha sal. ¿Qué le pasa?",["Afuera hay más soluto → medio hipertónico","El agua sale de la célula hacia donde hay más soluto","La célula pierde agua y su membrana se separa de la pared (plasmólisis)"],"pierde agua y se encoge")}
${OJO("en la osmosis se mueve el AGUA, no la sal. El agua va de donde hay menos soluto a donde hay más.")}`,
`${PP("Una célula tiene la membrana con muchos pliegues (microvellosidades). ¿Para qué le sirve?",["Los pliegues aumentan la superficie de la membrana","Más superficie → más espacio para absorber"],"para absorber más, como en el intestino")}
${OJO("las células especializadas tienen el mismo ADN que las demás de tu cuerpo; lo que cambia es qué genes usan.")}`
],
"bio:nervioso":[
`${PP("Ordena el camino de la información cuando te pinchas un dedo y retiras la mano",["Receptor en la piel detecta el pinchazo","Nervio sensitivo lleva la señal al SNC","El SNC procesa y elabora la respuesta","Nervio motor lleva la orden","El músculo (efector) se contrae"],"receptor → sensitiva → SNC → motora → efector")}
${OJO("el sistema nervioso periférico no \"decide\" nada: solo transporta información. Las decisiones se toman en el SNC.")}`,
`${PP("¿Qué ocurre durante la despolarización de una neurona?",["En reposo el interior es negativo (≈ −70 mV)","Un estímulo abre canales de sodio","Entra Na⁺ y el interior se vuelve positivo","Luego sale K⁺ y se recupera el reposo (repolarización)"],"entra sodio y el interior se hace positivo")}
${OJO("un axón con mielina conduce más rápido porque el impulso \"salta\" entre los espacios sin mielina; no porque la mielina sea un cable.")}`,
`${PP("Un fármaco bloquea la recaptura de serotonina. ¿Qué efecto tiene en la sinapsis?",["Normalmente, la serotonina se recaptura y deja de actuar","Si no se recaptura, se queda más tiempo en el espacio sináptico","Sigue estimulando a la neurona siguiente"],"aumenta y prolonga el efecto de la serotonina")}
${OJO("la sinapsis química va en un solo sentido: de la neurona que libera el neurotransmisor a la que tiene los receptores.")}`,
`${PP("¿Por qué retiras la mano del fuego antes de sentir dolor?",["El reflejo pasa por la médula espinal, no por el cerebro","La médula responde de inmediato","La señal de dolor llega al cerebro un poco después"],"porque es un arco reflejo medular")}
${OJO("las drogas que generan dependencia actúan sobre los neurotransmisores (como la dopamina). Con el tiempo, el cerebro se adapta y necesita más para el mismo efecto (tolerancia).")}`
],
"bio:reproduccion":[
`${PP("Un espermatozoide con mitocondrias defectuosas, ¿qué problema tendría?",["Las mitocondrias están en la pieza media","Dan la energía (ATP) para mover el flagelo","Sin energía no puede nadar hasta el óvulo"],"poca movilidad: le costaría llegar al óvulo")}
${OJO("el cigoto tiene 46 cromosomas porque junta 23 del óvulo y 23 del espermatozoide. Los gametos son haploides (n); el cigoto, diploide (2n).")}`,
`${PP("¿Dónde ocurre cada proceso? Fecundación, implantación y producción de espermatozoides",["Fecundación: trompas de Falopio","Implantación: endometrio del útero","Espermatozoides: túbulos de los testículos"],"trompas, útero y testículos")}
${OJO("el útero no produce óvulos ni hormonas sexuales: eso lo hacen los ovarios.")}`,
`${PP("¿Por qué ocurre la menstruación si no hay embarazo?",["Sin embarazo, el cuerpo lúteo se degrada","Baja la progesterona","Sin progesterona el endometrio no se mantiene y se desprende"],"porque cae la progesterona")}
${OJO("la ovulación ocurre a mitad del ciclo (≈ día 14 en un ciclo de 28 días), no al final. El día 1 del ciclo es el primer día de menstruación.")}`,
`${PP("En un gráfico hormonal, ¿cómo reconoces cada hormona?",["Pico alto y angosto antes de la ovulación → LH","Sube en la fase folicular, antes de la ovulación → estrógenos","Alta en la segunda mitad del ciclo → progesterona"],"LH: pico; estrógenos: primera mitad; progesterona: segunda mitad")}
${OJO("la FSH y la LH vienen de la hipófisis (en el cerebro), no del ovario. Los anticonceptivos hormonales justamente impiden el pico de LH.")}`
],
"bio:sexualidad":[
`<p>En la PAES este tema se evalúa desde el respeto y la información: las preguntas buscan que reconozcas conductas responsables y saludables, no opiniones personales.</p>
${OJO("el consentimiento debe ser libre, informado y se puede retirar en cualquier momento.")}`,
`${PP("¿Qué método protege a la vez del embarazo y de las ITS?",["Los hormonales solo evitan la ovulación","El DIU actúa en el útero","El condón es una barrera física que impide el contacto de fluidos"],"el condón (preservativo)")}
${OJO("los métodos naturales son los menos efectivos, porque los ciclos pueden variar de un mes a otro.")}`,
`${PP("¿Por qué el VIH debilita las defensas?",["Ataca a los linfocitos T","Los linfocitos T coordinan la respuesta inmune","Al bajar en número, el cuerpo no puede defenderse de otras infecciones"],"porque destruye a los linfocitos T")}
${OJO("los antibióticos sirven contra bacterias (gonorrea, sífilis, clamidia), pero no contra virus como el VIH, el herpes o el VPH.")}`
],
"bio:mitosis":[
`${PP("Una célula tiene 8 cromosomas en G1. ¿Cuántos cromosomas y cuántas cromátidas tiene en G2?",["En la fase S se copia el ADN","El número de cromosomas no cambia: 8","Cada cromosoma ahora tiene 2 cromátidas: 16"],"8 cromosomas y 16 cromátidas")}
${OJO("duplicar el ADN no duplica el número de cromosomas: cada cromosoma queda con dos copias (cromátidas) unidas.")}`,
`${PP("¿En qué fase se ven los cromosomas alineados en el centro y en cuál se separan?",["Alineados en el plano ecuatorial → metafase","Las cromátidas se separan hacia los polos → anafase"],"metafase y anafase")}
<p>Truco para el orden: <b>PRO</b>fase (preparan), <b>META</b>fase (al medio), <b>ANA</b>fase (se separan), <b>TELO</b>fase (dos núcleos).</p>
${OJO("la mitosis da dos células hijas idénticas a la madre, con el mismo número de cromosomas.")}`,
`${PP("¿Por qué el cigarro aumenta el riesgo de cáncer?",["Sus sustancias dañan el ADN","Si se dañan genes que controlan el ciclo, los puntos de control fallan","Las células se dividen sin control y forman un tumor"],"porque daña el ADN de los genes que controlan la división")}
${OJO("un tumor benigno no invade otros tejidos; uno maligno (cáncer) sí puede hacerlo (metástasis).")}`
],
"bio:meiosis":[
`${PP("Una célula de un animal con 2n = 12 hace meiosis. ¿Cuántas células resultan y con cuántos cromosomas?",["La meiosis da 4 células","Cada una es haploide: n = 12 / 2"],"4 células con 6 cromosomas cada una")}
${OJO("la meiosis solo ocurre para formar gametos. Las células de la piel, por ejemplo, se dividen por mitosis.")}`,
`${PP("¿Qué se separa en la anafase I y qué en la anafase II?",["Anafase I: los cromosomas homólogos (uno del padre, uno de la madre)","Anafase II: las cromátidas hermanas, como en la mitosis"],"I: homólogos; II: cromátidas")}
${OJO("después de la meiosis I las células ya son haploides, aunque cada cromosoma todavía tenga dos cromátidas.")}`,
`${PP("¿Cuál de estos procesos NO aumenta la variabilidad genética: entrecruzamiento, segregación independiente, mitosis?",["Entrecruzamiento: mezcla trozos de cromosomas","Segregación independiente: combina cromosomas al azar","Mitosis: produce copias idénticas"],"la mitosis")}
${OJO("las mutaciones también generan variabilidad, pero son cambios en el ADN, no parte normal de la meiosis.")}`
],
"bio:genetica":[
`${PP("¿Por qué se puede producir insulina humana en bacterias?",["El código genético es universal","La bacteria lee el gen humano igual que el suyo","Fabrica la misma proteína: insulina humana"],"porque el código genético es universal")}
${OJO("un gen no es una proteína: es la instrucción (ADN) para fabricarla.")}`,
`${PP("Ordena los pasos para fabricar una proteína humana en bacterias",["Cortar el gen humano con una enzima de restricción","Cortar un plásmido con la misma enzima","Unir el gen al plásmido con ligasa","Introducir el plásmido en la bacteria","La bacteria se multiplica y fabrica la proteína"],"cortar → cortar plásmido → ligar → introducir → multiplicar")}
${OJO("se usa la MISMA enzima de restricción para el gen y el plásmido, para que los extremos encajen.")}`,
`${PP("Un maíz que produce su propio insecticida, ¿qué beneficio y qué riesgo podría tener?",["Beneficio: menos uso de insecticidas químicos y mejores cosechas","Riesgo: efectos sobre otros insectos o paso del gen a otras plantas"],"ambos se evalúan antes de autorizarlo")}
${OJO("en las preguntas de debate, la alternativa correcta suele ser la que menciona beneficios Y riesgos con evidencia, no la más extrema.")}`
],
"bio:evolucion":[
`${PP("Las alas de un murciélago y las de una mariposa, ¿son homólogas o análogas?",["Cumplen la misma función (volar)","Tienen origen y estructura distinta (huesos vs. membrana sin huesos)"],"análogas")}
${PP("¿Y el brazo humano y la aleta de una ballena?",["Misma estructura ósea de base","Distinta función"],"homólogas: indican un ancestro común")}
${OJO("las estructuras análogas NO indican parentesco cercano: aparecen por adaptarse a ambientes parecidos.")}`,
`${PP("\"Los peces de las cuevas perdieron los ojos porque no los usaban\". ¿Qué idea es esa y por qué no es correcta?",["Uso y desuso de órganos → Lamarck","Los cambios que alguien adquiere en su vida no se heredan","Según Darwin: los peces con ojos más pequeños tenían alguna ventaja y dejaron más descendencia"],"es lamarckista; hoy se explica por selección natural")}
${OJO("la selección natural no crea las variaciones: estas ya existen (por mutaciones). La selección solo \"elige\" cuáles sobreviven y se reproducen más.")}`,
`${PP("¿Por qué no hay que dejar a medias un tratamiento con antibióticos?",["El antibiótico mata primero a las bacterias más débiles","Si se deja antes, sobreviven las más resistentes","Esas se multiplican y la infección vuelve más difícil de tratar"],"porque se seleccionan bacterias resistentes")}
${OJO("las bacterias no \"aprenden\" a resistir: las resistentes ya estaban, y el antibiótico deja vivas solo a ellas.")}`
],
"bio:fotosintesis":[
`${PP("En una cadena alimentaria pasto → conejo → zorro → hongos, ¿quiénes son autótrofos?",["Fabrica su materia orgánica con luz: el pasto","Los demás comen o descomponen a otros"],"solo el pasto")}
${OJO("los hongos no hacen fotosíntesis: son heterótrofos y descomponedores.")}`,
`${PP("Si a una planta le das agua marcada con oxígeno radiactivo, ¿dónde aparece ese oxígeno?",["En la etapa luminosa, la luz rompe el agua","El oxígeno del agua se libera como O₂"],"en el O₂ que libera la planta")}
${OJO("el O₂ que liberan las plantas viene del agua, no del CO₂. El carbono del CO₂ termina en la glucosa.")}`,
`${PP("Una planta recibe cada vez más luz, pero deja de producir más oxígeno. ¿Por qué?",["Al principio, la luz era el factor limitante","Al aumentarla, otro factor pasa a limitar (CO₂ o temperatura)"],"porque ahora limita otro factor, como el CO₂")}
${OJO("subir la temperatura ayuda solo hasta el óptimo; si sigue subiendo, las enzimas se dañan y la fotosíntesis cae.")}`,
`${PP("¿Qué hace una planta de noche?",["Sin luz no hay fotosíntesis","La respiración celular sigue, de día y de noche","Consume O₂ y libera CO₂"],"solo respira")}
${OJO("las plantas también respiran (tienen mitocondrias). De día la fotosíntesis supera a la respiración, por eso liberan más O₂ del que consumen.")}`
],
"bio:habilidades":HAB,

/* ======================= FÍSICA ======================= */
"fis:ondas":[
`${PP("¿Por qué en el espacio no se escucha una explosión, pero sí se ve?",["El sonido es una onda mecánica: necesita un medio","En el vacío no hay medio","La luz es electromagnética: viaja en el vacío"],"porque el sonido no viaja en el vacío y la luz sí")}
${OJO("una onda transporta energía, no materia. Las olas mueven un corcho hacia arriba y abajo, pero no lo llevan a la orilla.")}`,
`${PP("Una cuerda vibra 20 veces en 4 segundos. ¿Cuál es su frecuencia y su período?",["f = oscilaciones / tiempo = 20 / 4 = 5 Hz","T = 1 / f = 1 / 5 = 0,2 s"],"f = 5 Hz y T = 0,2 s")}
${OJO("la amplitud no cambia la frecuencia ni la rapidez: un sonido más fuerte no es más agudo ni viaja más rápido.")}`,
`${PP("Una onda en el agua tiene λ = 0,5 m y período 0,25 s. ¿Cuál es su rapidez?",["f = 1 / T = 1 / 0,25 = 4 Hz","v = λ · f = 0,5 · 4"],"2 m/s")}
${OJO("en un mismo medio la rapidez es constante: si la frecuencia sube, λ baja en la misma proporción. La rapidez la decide el medio, no la fuente.")}`
],
"fis:fenomenos":[
`${PP("Un rayo de luz llega a un espejo formando 35° con la normal. ¿Con qué ángulo se refleja?",["Ley de reflexión: ángulo de incidencia = ángulo de reflexión","Ambos se miden desde la normal (la perpendicular al espejo)"],"35° con la normal")}
${OJO("los ángulos se miden desde la normal, no desde la superficie del espejo.")}`,
`${PP("Un sonido pasa del aire (340 m/s) al agua (1.500 m/s). ¿Qué cambia y qué no?",["La frecuencia la fija la fuente: no cambia","La rapidez aumenta","Como v = λ · f con f igual, λ también aumenta"],"cambian la rapidez y λ; la frecuencia se mantiene")}
${OJO("una onda que entra perpendicular a la superficie cambia de rapidez pero no de dirección.")}`,
`${PP("¿Por qué escuchas la música de una fiesta en la pieza de al lado, pero no la ves?",["La longitud de onda del sonido es de metros, como una puerta","Se difracta y rodea los obstáculos","La luz tiene λ muy pequeña: casi no se difracta en una puerta"],"porque el sonido se difracta y la luz casi no")}
${OJO("interferencia destructiva no significa que la energía desaparezca: se redistribuye a otros puntos.")}`,
`${PP("Una ambulancia emite una sirena de 800 Hz. ¿Qué frecuencia escucha una persona mientras se acerca y cuando se aleja?",["Al acercarse: mayor a 800 Hz (más aguda)","Al alejarse: menor a 800 Hz (más grave)","La sirena siempre emite 800 Hz"],"más de 800 Hz al acercarse y menos al alejarse")}
${OJO("el efecto Doppler cambia la frecuencia percibida, no el volumen. Que se escuche más fuerte al acercarse es por la distancia, no por Doppler.")}`
],
"fis:espectro":[
`${PP("Ordena de menor a mayor energía: rayos X, microondas, luz visible",["Mayor frecuencia → mayor energía","Microondas &lt; visible &lt; rayos X"],"microondas, visible, rayos X")}
${OJO("en el vacío todas las ondas electromagnéticas viajan a la misma rapidez. Lo que cambia entre ellas es la frecuencia y la longitud de onda.")}`,
`${PP("¿Por qué los rayos UV y X pueden dañar las células y las ondas de radio no?",["UV, X y gamma tienen mucha energía (alta frecuencia)","Pueden romper moléculas como el ADN (radiación ionizante en el caso de X y gamma)","Las de radio tienen muy poca energía"],"por su alta frecuencia y energía")}
${OJO("el infrarrojo es lo que sientes como calor; no es lo mismo que el ultravioleta, que causa quemaduras solares.")}`,
`${PP("Una polera azul se ilumina solo con luz roja. ¿De qué color se ve?",["La polera azul refleja el azul y absorbe los demás","Con luz roja no hay azul que reflejar","Absorbe el rojo"],"negra (oscura)")}
${OJO("los colores primarios de la luz (rojo, verde, azul) se mezclan distinto que los de la pintura: rojo + verde + azul de luz dan blanco.")}`
],
"fis:optica":[
`${PP("Te paras a 2 m de un espejo plano y te acercas 0,5 m. ¿A qué distancia de ti queda tu imagen?",["Nueva distancia al espejo: 1,5 m","La imagen está a la misma distancia detrás: 1,5 m","Distancia total: 1,5 + 1,5"],"3 m")}
${OJO("una imagen virtual no se puede proyectar en una pantalla; una real sí (como en un proyector o en el ojo).")}`,
`${PP("Una persona ve bien de cerca pero borroso de lejos. ¿Qué tiene y qué lente necesita?",["Ve mal de lejos → miopía (la imagen se forma antes de la retina)","Hay que separar un poco los rayos → lente divergente"],"miopía, lente divergente")}
${OJO("hipermetropía (ve mal de cerca) se corrige con lente convergente. Truco: Miopía → Menos (divergente).")}`,
`${PP("¿Cómo viaja la luz dentro de una fibra óptica?",["Entra con un ángulo grande respecto de la normal","Choca con la pared interna y se refleja completamente","Rebota una y otra vez hasta el otro extremo"],"por reflexión total interna")}
${OJO("un telescopio refractor usa lentes y uno reflector usa espejos. El radiotelescopio no capta luz visible, sino ondas de radio.")}`
],
"fis:movimiento":[
`${PP("Para el conductor de un bus, el pasajero sentado está quieto. Para alguien en la calle, se mueve a 50 km/h. ¿Quién tiene razón?",["El movimiento depende del sistema de referencia","Desde el bus, el pasajero no cambia de posición","Desde la calle, sí cambia"],"los dos, cada uno en su sistema de referencia")}
${OJO("no existe un sistema de referencia \"correcto\"; hay que elegir uno y usarlo de forma consistente.")}`,
`${PP("Una persona camina 30 m al norte y luego 40 m al este. ¿Qué distancia recorrió y cuál fue su desplazamiento?",["Distancia: 30 + 40 = 70 m","Desplazamiento: línea recta del inicio al final → Pitágoras √(30² + 40²) = 50 m"],"distancia 70 m y desplazamiento 50 m")}
${OJO("el desplazamiento nunca es mayor que la distancia recorrida; son iguales solo si el camino es recto y sin volver.")}`,
`${PP("Un auto pasa de 10 m/s a 30 m/s en 5 s. ¿Cuál es su aceleración?",["Cambio de velocidad: 30 − 10 = 20 m/s","a = 20 / 5"],"4 m/s²")}
${OJO("aceleración negativa no siempre significa frenar: depende del sentido de la velocidad. Y un cuerpo que gira a rapidez constante sí acelera (cambia de dirección).")}`,
`${PP("Dos autos se acercan de frente, uno a 60 km/h y otro a 40 km/h. ¿A qué rapidez se acercan entre sí?",["Sentidos opuestos → las velocidades se suman","60 + 40"],"100 km/h")}
${OJO("si van en el mismo sentido, la rapidez relativa es la resta: un auto a 100 km/h adelanta a otro a 80 km/h con 20 km/h.")}`
],
"fis:mru":[
`${PP("Un ciclista parte en x₀ = 100 m y se mueve hacia el origen a 5 m/s. ¿Dónde está a los 12 s?",["Hacia el origen → v negativa: −5 m/s","x = 100 + (−5) · 12 = 100 − 60"],"40 m")}
${OJO("en un gráfico posición-tiempo, una recta más empinada significa mayor rapidez; una recta horizontal significa que está detenido.")}`,
`${PP("Un auto a 15 m/s acelera a 2 m/s² durante 5 s. ¿Qué velocidad alcanza y cuánto avanza?",["v = 15 + 2 · 5 = 25 m/s","x = 15 · 5 + ½ · 2 · 25 = 75 + 25"],"25 m/s y 100 m")}
${PP("En un gráfico velocidad-tiempo, ¿cómo se obtiene la distancia?",["Es el área bajo la recta","En el ejemplo: trapecio con bases 15 y 25 y altura 5 → (15 + 25) / 2 · 5 = 100 m"],"con el área bajo el gráfico")}
${OJO("en el gráfico v-t, la pendiente es la aceleración; en el x-t, la pendiente es la velocidad. No los confundas.")}`,
`${PP("Se deja caer una pelota desde 45 m. ¿Cuánto demora en llegar al suelo? (g = 10 m/s²)",["Parte del reposo: 45 = ½ · 10 · t²","t² = 9"],"3 s")}
${OJO("una pelota lanzada hacia arriba tiene velocidad 0 en el punto más alto, pero su aceleración sigue siendo g hacia abajo.")}`
],
"fis:newton":[
`${PP("Un libro está quieto sobre una mesa. ¿Qué dice la primera ley?",["Está en reposo → la fuerza neta es cero","Su peso (hacia abajo) se equilibra con la normal (hacia arriba)"],"las fuerzas se equilibran: la neta es 0")}
${OJO("\"no hay fuerza neta\" no significa \"no hay fuerzas\": puede haber varias que se anulan.")}`,
`${PP("Se empuja un carro de 20 kg con 80 N y el roce es de 20 N. ¿Cuál es su aceleración?",["Fuerza neta: 80 − 20 = 60 N","a = F / m = 60 / 20"],"3 m/s²")}
${OJO("en F = m · a va la fuerza NETA (la suma con signos), no la fuerza que aplica una sola persona.")}`,
`${PP("Un camión choca con un auto pequeño. ¿Quién recibe más fuerza?",["Por la tercera ley, las fuerzas son iguales y opuestas","El auto tiene menos masa: con la misma fuerza, acelera más","Por eso el auto sufre más daño"],"los dos reciben la misma fuerza")}
${OJO("el peso y la normal NO son par acción-reacción: actúan sobre el mismo cuerpo. El par del peso es la fuerza con que el cuerpo atrae a la Tierra.")}`,
`${PP("Una caja de 5 kg cuelga de una cuerda dentro de un ascensor que sube acelerando a 2 m/s². ¿Cuál es la tensión?",["Fuerzas: tensión T hacia arriba y peso 50 N hacia abajo","Fuerza neta hacia arriba: T − 50 = 5 · 2","T = 60 N"],"60 N")}
${OJO("cuando el ascensor acelera hacia arriba, la cuerda (o la balanza) marca más que el peso; si acelera hacia abajo, marca menos.")}`
],
"fis:fuerzas":[
`${PP("Un astronauta de 80 kg viaja a Marte (g ≈ 3,7 m/s²). ¿Cuál es su masa y cuál su peso allá?",["La masa no cambia: 80 kg","Peso = m · g = 80 · 3,7"],"masa 80 kg y peso 296 N")}
${OJO("la masa se mide en kg y el peso en newtons (N). En la vida diaria se dice \"peso 60 kilos\", pero en física eso es la masa.")}`,
`${PP("Una persona de 60 kg está de pie en un ascensor detenido. ¿Cuánto vale la normal?",["Detenido: fuerza neta 0","Normal = peso = 60 · 10"],"600 N")}
${OJO("la normal no siempre es igual al peso: si empujas una caja hacia abajo o el piso está inclinado, cambia.")}`,
`${PP("Una caja de 10 kg tiene μ = 0,3 con el suelo. ¿Cuánto roce actúa al deslizarla?",["Normal = peso = 100 N","Roce = μ · N = 0,3 · 100"],"30 N")}
${OJO("el roce no siempre es malo: sin roce no podrías caminar ni frenar un auto.")}`,
`${PP("Un resorte se estira 4 cm con 2 N. ¿Cuál es su constante y cuánto se estira con 5 N?",["k = F / x = 2 N / 0,04 m = 50 N/m","x = F / k = 5 / 50 = 0,1 m"],"k = 50 N/m; se estira 10 cm")}
${OJO("x es lo que se estira o comprime desde su largo natural, no el largo total del resorte. Además, la ley de Hooke deja de valer si se estira demasiado (límite elástico).")}`
],
"fis:universo":[
`${PP("¿Qué observación de Galileo contradijo al modelo geocéntrico?",["Vio lunas girando alrededor de Júpiter","Eso prueba que no todo gira en torno a la Tierra","También vio las fases de Venus, que se explican mejor si Venus gira alrededor del Sol"],"las lunas de Júpiter y las fases de Venus")}
${OJO("el modelo geocéntrico no era \"tonto\": explicaba bastante bien lo que se veía a simple vista. Se cambió cuando aparecieron mejores observaciones.")}`,
`${PP("Según Kepler, ¿cuándo un planeta se mueve más rápido en su órbita?",["Las órbitas son elipses con el Sol en un foco","El planeta barre áreas iguales en tiempos iguales","Cerca del Sol debe recorrer más camino en el mismo tiempo"],"cuando está más cerca del Sol")}
${OJO("las órbitas son elípticas, pero casi circulares; las estaciones del año NO se deben a la distancia al Sol, sino a la inclinación del eje de la Tierra.")}`,
`${PP("¿Qué evidencia indica que el universo se expande?",["La luz de las galaxias lejanas llega corrida al rojo (menor frecuencia)","Por el efecto Doppler, eso significa que se alejan","Mientras más lejos están, más rápido se alejan"],"el corrimiento al rojo de las galaxias")}
${OJO("el Big Bang no fue una explosión en un punto del espacio: es la expansión del espacio mismo desde un estado muy denso y caliente.")}`
],
"fis:tierra":[
`${PP("¿En qué capa se generan las corrientes que mueven las placas?",["Las placas son parte de la litósfera (rígida)","Se mueven sobre la astenósfera, que es plástica","Las corrientes de convección del manto las arrastran"],"en el manto (astenósfera)")}
${OJO("modelo químico (corteza, manto, núcleo) y modelo físico (litósfera, astenósfera, mesósfera, núcleos) describen la misma Tierra con criterios distintos.")}`,
`${PP("¿Por qué se encuentran fósiles del mismo reptil en Sudamérica y África?",["Ese reptil no podía cruzar el océano","Entonces, los continentes estuvieron unidos","Es una evidencia de la deriva continental"],"porque los continentes estuvieron unidos (Pangea)")}
${OJO("a Wegener no le creyeron al principio porque no podía explicar qué movía los continentes; eso lo resolvió la tectónica de placas.")}`,
`${PP("¿Por qué Chile tiene tantos sismos y volcanes?",["La placa de Nazca (oceánica) choca con la Sudamericana","Nazca se hunde bajo la Sudamericana: subducción","Se acumula energía (sismos) y se funde roca (volcanes)"],"por la subducción de la placa de Nazca")}
${OJO("en los bordes divergentes se crea corteza nueva; en los convergentes con subducción, se destruye.")}`,
`${PP("Dos ciudades sienten el mismo sismo: en una se cayeron muros y en la otra solo se movieron las lámparas. ¿Cambia la magnitud o la intensidad?",["Magnitud: energía liberada, un solo valor por sismo","Intensidad: efectos en cada lugar"],"cambia la intensidad; la magnitud es la misma")}
${OJO("en la escala de magnitud, subir un grado significa liberar unas 32 veces más energía, no el doble.")}`
],
"fis:circuitos":[
`${PP("Una ampolleta tiene una resistencia de 440 Ω y se conecta a 220 V. ¿Cuánta corriente circula?",["Ley de Ohm: I = V / R","I = 220 / 440"],"0,5 A")}
${OJO("el voltaje se aplica \"entre dos puntos\" y la corriente \"pasa por\" un elemento. Un amperímetro se conecta en serie y un voltímetro en paralelo.")}`,
`${PP("Tres resistencias de 2, 3 y 5 Ω en serie con una pila de 20 V. ¿Cuál es la corriente y el voltaje en la de 5 Ω?",["R eq = 2 + 3 + 5 = 10 Ω","I = 20 / 10 = 2 A (la misma en todas)","V en la de 5 Ω = 2 · 5 = 10 V"],"2 A y 10 V")}
${OJO("en serie, al agregar una resistencia más, la corriente baja para todas (por eso las luces de un árbol de Navidad antiguo brillan menos si agregas ampolletas).")}`,
`${PP("Dos resistencias de 6 Ω y 3 Ω en paralelo con 12 V. ¿Cuál es la corriente total?",["1/R eq = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 → R eq = 2 Ω","I total = 12 / 2 = 6 A","Ramas: 12/6 = 2 A y 12/3 = 4 A (suman 6 A)"],"6 A")}
${OJO("para dos resistencias en paralelo hay un atajo: R eq = (R₁ · R₂)/(R₁ + R₂) = 18/9 = 2 Ω.")}`,
`${PP("Dos resistencias de 4 Ω en paralelo, en serie con una de 3 Ω, conectadas a 10 V. ¿Cuál es la corriente total?",["Paralelo de dos iguales: 4 / 2 = 2 Ω","Más la de 3 Ω en serie: 2 + 3 = 5 Ω","I = 10 / 5"],"2 A")}
${OJO("resuelve siempre de adentro hacia afuera: reemplaza cada grupo por su equivalente y vuelve a dibujar el circuito.")}`
],
"fis:potencia":[
`${PP("Una plancha de 1.100 W se conecta a 220 V. ¿Qué corriente usa?",["P = V · I → I = P / V","I = 1.100 / 220"],"5 A")}
${OJO("más potencia no significa más voltaje: en una casa todos los aparatos reciben 220 V; los más potentes usan más corriente.")}`,
`${PP("Un refrigerador de 150 W funciona 24 horas al día. ¿Cuánto consume en 30 días y cuánto cuesta si el kWh vale $180?",["Energía diaria: 0,15 kW · 24 h = 3,6 kWh","En 30 días: 3,6 · 30 = 108 kWh","Costo: 108 · 180"],"$19.440")}
${OJO("pasa los watts a kilowatts (÷ 1.000) y los minutos a horas (÷ 60) antes de multiplicar.")}`,
`${PP("Un motor recibe 500 J y entrega 350 J de trabajo útil. ¿Cuál es su eficiencia?",["Eficiencia = 350 / 500 · 100%"],"70%")}
${OJO("ninguna máquina tiene 100% de eficiencia: siempre se pierde algo de energía, casi siempre como calor.")}`,
`${PP("Se conectan muchos aparatos a la vez en un mismo enchufe y se corta la luz. ¿Qué pasó?",["Los aparatos están en paralelo: la corriente total es la suma","Demasiada corriente → sobrecarga","El automático se desconecta para evitar que los cables se calienten"],"saltó el automático por sobrecarga")}
${OJO("el automático protege la instalación (los cables); el diferencial protege a las personas de una descarga.")}`
],
"fis:habilidades":HAB,

/* ======================= QUÍMICA ======================= */
"qui:materia":[
`${PP("Clasifica: agua de mar, oxígeno (O₂), sal (NaCl) y aire",["Agua de mar: agua + sales, se ve uniforme → mezcla homogénea","O₂: un solo tipo de átomo → elemento","NaCl: dos elementos en proporción fija → compuesto","Aire: varios gases mezclados → mezcla homogénea"],"mezcla, elemento, compuesto, mezcla")}
${OJO("que algo se vea uniforme no lo hace sustancia pura: el agua con sal es una mezcla homogénea.")}`,
`${PP("¿Cómo separas una mezcla de agua, sal y arena?",["Filtrar: la arena queda en el papel","Evaporar el agua del líquido filtrado: la sal queda en el recipiente"],"filtración y luego evaporación")}
${OJO("para separar dos líquidos que se mezclan (agua y alcohol) se usa destilación; si no se mezclan (agua y aceite), decantación.")}`,
`${PP("Un objeto de 54 g ocupa 20 mL. ¿Cuál es su densidad y flota en agua (1 g/mL)?",["d = 54 / 20 = 2,7 g/mL","2,7 &gt; 1 → es más denso que el agua"],"2,7 g/mL; se hunde")}
${OJO("la densidad no cambia si cortas el objeto por la mitad: es una propiedad intensiva. La masa y el volumen sí cambian.")}`
],
"qui:atomo":[
`${PP("¿Qué concluyó Rutherford del experimento de la lámina de oro?",["La mayoría de las partículas pasó → el átomo es casi todo espacio vacío","Unas pocas rebotaron → hay un núcleo pequeño, denso y positivo"],"el átomo tiene un núcleo pequeño con casi toda la masa")}
${OJO("cada modelo corrigió al anterior con nuevas evidencias: Dalton → Thomson → Rutherford → Bohr → modelo actual.")}`,
`${PP("Un átomo tiene Z = 20 y A = 40. ¿Cuántos protones, neutrones y electrones tiene?",["Protones = Z = 20","Neutrones = A − Z = 20","Neutro → electrones = protones = 20"],"20, 20 y 20")}
${OJO("Z identifica al elemento: si cambia el número de protones, cambia el elemento.")}`,
`${PP("¿Cuántos electrones tiene el ion O²⁻ (Z = 8)?",["Carga −2 → ganó 2 electrones","8 + 2"],"10 electrones")}
${PP("El carbono-12 y el carbono-14, ¿en qué se diferencian?",["Ambos tienen 6 protones (son carbono)","C-12 tiene 6 neutrones y C-14 tiene 8"],"son isótopos: distinto número de neutrones")}
${OJO("un catión PIERDE electrones (queda positivo); un anión los GANA (queda negativo). Los protones nunca cambian.")}`
],
"qui:carbono":[
`${PP("¿Cuántos hidrógenos necesita cada carbono en CH₃–CH=CH–CH₃?",["Cada C forma 4 enlaces","Extremos: 1 enlace con C → 3 H","Centrales: doble enlace (2) + simple (1) → 1 H"],"3, 1, 1, 3")}
${OJO("un doble enlace cuenta como 2 de los 4 enlaces del carbono.")}`,
`${PP("¿Qué hibridación y ángulo tiene cada carbono en HC≡C–CH₃?",["Los del triple enlace: sp, lineales, 180°","El CH₃: solo simples → sp³, 109,5°"],"sp, sp y sp³")}
${OJO("la hibridación depende de los enlaces de ESE carbono, no de la molécula completa.")}`,
`${PP("La fórmula molecular del benceno es C₆H₆. ¿Cuál es su fórmula empírica?",["Divide los subíndices por el máximo común divisor: 6","C₁H₁"],"CH")}
${OJO("en la fórmula esqueletal no se dibujan los C ni los H: cada vértice es un carbono con los H que le falten para llegar a 4 enlaces.")}`
],
"qui:hidrocarburos":[
`${PP("¿Qué tipo de hidrocarburo es C₅H₁₀ (de cadena abierta)?",["Prueba alcano: CₙH₂ₙ₊₂ → C₅H₁₂ ✗","Prueba alqueno: CₙH₂ₙ → C₅H₁₀ ✓"],"un alqueno (penteno)")}
${OJO("un cicloalcano tiene la misma fórmula general que un alqueno (CₙH₂ₙ). Si no te dicen si es abierto o cíclico, revisa la estructura.")}`,
`${PP("¿Cuántos carbonos tiene el heptano y cuál es su fórmula?",["hept = 7","Alcano: C₇H₁₆"],"7 carbonos, C₇H₁₆")}
${OJO("los primeros cuatro prefijos (met, et, prop, but) no siguen el griego; hay que memorizarlos.")}`,
`${PP("Nombra CH₃–CH(CH₃)–CH=CH₂",["Cadena más larga con el doble enlace: 4 C → but-","Numerar desde el doble enlace: C1=C2","El metil queda en el carbono 3","Doble enlace en 1 → -1-eno"],"3-metilbut-1-eno (3-metil-1-buteno)")}
${OJO("la numeración da prioridad al enlace múltiple sobre las ramificaciones.")}`
],
"qui:funcionales":[
`${PP("Identifica el grupo funcional: CH₃–CH₂–CHO, CH₃–CO–CH₃, CH₃–COOH",["–CHO al final → aldehído (propanal)","C=O al medio → cetona (propanona)","–COOH → ácido carboxílico (ácido etanoico)"],"aldehído, cetona y ácido carboxílico")}
${OJO("alcohol (–OH) y ácido carboxílico (–COOH) tienen ambos un OH; la diferencia es el C=O que tiene el ácido.")}`,
`${PP("¿Qué grupos funcionales tiene un aminoácido?",["Un grupo amino (–NH₂)","Un grupo carboxilo (–COOH)"],"amino y ácido carboxílico")}
${OJO("amina (–NH₂ unido a un carbono) y amida (–CO–NH₂) no son lo mismo: la amida tiene un C=O junto al nitrógeno.")}`,
`${PP("¿Qué grupo funcional tiene CH₃–O–CH₂–CH₃?",["Hay un O entre dos carbonos","No tiene C=O ni –OH"],"éter (etil metil éter)")}
${OJO("el éster (–COO–) se parece al éter, pero tiene un C=O. Los ésteres dan muchos aromas de frutas.")}`
],
"qui:leyes":[
`${PP("Se queman 12 g de carbono con 32 g de oxígeno. ¿Cuánto CO₂ se forma si reaccionan completamente?",["Conservación de la masa: masa de reactivos = masa de productos","12 + 32"],"44 g")}
${OJO("si en un experimento \"desaparece\" masa, casi siempre es porque se escapó un gas que no se midió.")}`,
`${PP("El agua tiene 1 g de H por cada 8 g de O. ¿Cuánta agua se forma con 3 g de H y 30 g de O?",["Con 3 g de H se necesitan 3 · 8 = 24 g de O","Hay 30 g: sobran 6 g de O","Agua formada: 3 + 24"],"27 g de agua (sobran 6 g de oxígeno)")}
${OJO("la proporción definida es en MASA, no en número de átomos (en el agua hay 2 H por cada O, pero 1 g de H por cada 8 g de O).")}`,
`${PP("Balancea: Al + O₂ → Al₂O₃",["O: 2 a la izquierda y 3 a la derecha → mcm 6: 3 O₂ y 2 Al₂O₃","Al: a la derecha 2 · 2 = 4 → 4 Al","Revisa: 4 Al = 4 Al; 6 O = 6 O ✓"],"4 Al + 3 O₂ → 2 Al₂O₃")}
${OJO("nunca cambies un subíndice para balancear: H₂O₂ es agua oxigenada, no agua.")}`
],
"qui:mol":[
`${PP("¿Cuántas moléculas hay en 88 g de CO₂?",["Masa molar: 12 + 32 = 44 g/mol","n = 88 / 44 = 2 mol","2 · 6,02 · 10²³"],"1,204 · 10²⁴ moléculas")}
${OJO("un mol de cualquier sustancia tiene la misma cantidad de partículas, pero distinta masa: 1 mol de H₂ pesa 2 g y 1 mol de CO₂, 44 g.")}`,
`${PP("En N₂ + 3 H₂ → 2 NH₃, ¿cuántos gramos de NH₃ se forman con 6 g de H₂?",["H₂: 6 / 2 = 3 mol","Proporción: 3 H₂ → 2 NH₃ → se forman 2 mol","NH₃ = 14 + 3 = 17 g/mol → 2 · 17"],"34 g")}
${OJO("la proporción de los coeficientes es en moles, no en gramos. Siempre pasa a moles primero.")}`,
`${PP("En N₂ + 3 H₂ → 2 NH₃ se mezclan 2 mol de N₂ y 3 mol de H₂. ¿Cuál es el limitante?",["N₂: 2 / 1 = 2","H₂: 3 / 3 = 1 → el menor","El H₂ se acaba primero"],"el H₂; se forman 2 mol de NH₃ y sobra 1 mol de N₂")}
${OJO("el limitante no es necesariamente el que hay en menor cantidad: depende de los coeficientes.")}`
],
"qui:formulas":[
`${PP("¿Qué porcentaje de oxígeno tiene el CaCO₃? (Ca = 40, C = 12, O = 16)",["Masa molar: 40 + 12 + 48 = 100 g/mol","Oxígeno: 3 · 16 = 48","48 / 100 · 100%"],"48%")}
${OJO("multiplica la masa atómica por el subíndice: en CaCO₃ hay 3 oxígenos.")}`,
`${PP("Un compuesto tiene 75% de C y 25% de H. ¿Cuál es su fórmula empírica?",["En 100 g: 75 g C y 25 g H","Moles: C = 75/12 = 6,25; H = 25/1 = 25","Divide por el menor: C = 1, H = 4"],"CH₄")}
${OJO("si al dividir queda algo como 1,5, multiplica todo por 2; si queda 1,33, multiplica por 3.")}`,
`${PP("La fórmula empírica de un compuesto es CH y su masa molar es 78 g/mol. ¿Cuál es su fórmula molecular?",["Masa de CH: 13 g/mol","n = 78 / 13 = 6"],"C₆H₆")}
${OJO("la fórmula empírica puede coincidir con la molecular (por ejemplo, en el agua, H₂O).")}`
],
"qui:disoluciones":[
`${PP("En el agua con azúcar, ¿cuál es el soluto y cuál el disolvente? ¿Y en el aire?",["Agua con azúcar: el azúcar (menor cantidad) es el soluto; el agua, el disolvente","Aire: el nitrógeno (≈ 78%) es el disolvente; el oxígeno y otros gases, los solutos"],"azúcar/agua y oxígeno/nitrógeno")}
${OJO("una disolución sobresaturada es inestable: si se agita o se agrega un cristal, el exceso de soluto precipita.")}`,
`${PP("¿Por qué una bebida pierde el gas más rápido cuando está tibia y destapada?",["La solubilidad de los gases baja al subir la temperatura","Al destapar baja la presión y también la solubilidad del gas"],"por menor presión y mayor temperatura")}
${OJO("para los sólidos es al revés: casi siempre se disuelven más en agua caliente.")}`,
`${PP("La solubilidad de una sal es 30 g/100 g de agua a 20 °C. Si disuelves 40 g en 100 g de agua a esa temperatura, ¿qué pasa?",["Solo se disuelven 30 g","Los 10 g restantes quedan en el fondo","La disolución queda saturada"],"saturada, con 10 g sin disolver")}
${OJO("si te dan 50 g de agua, la solubilidad se ajusta a la mitad: 15 g en 50 g de agua.")}`
],
"qui:concentracion":[
`${PP("Se disuelven 15 g de azúcar en 135 g de agua. ¿Cuál es el % m/m?",["Masa de disolución: 15 + 135 = 150 g","15 / 150 · 100"],"10% m/m")}
${OJO("se divide por la masa de la DISOLUCIÓN (soluto + disolvente), no solo por la del agua.")}`,
`${PP("¿Cuántos gramos de NaCl (58,5 g/mol) se necesitan para 2 L de disolución 0,5 M?",["Moles: 0,5 mol/L · 2 L = 1 mol","Masa: 1 · 58,5"],"58,5 g")}
${OJO("pasa los mL a litros antes de usar la molaridad: 250 mL = 0,25 L.")}`,
`${PP("Se disuelven 4 g de NaOH (40 g/mol) en 200 g de agua. ¿Cuál es la molalidad?",["Moles: 4 / 40 = 0,1 mol","Disolvente: 200 g = 0,2 kg","m = 0,1 / 0,2"],"0,5 molal")}
${OJO("la fracción molar no tiene unidades y la suma de las fracciones de todos los componentes da 1.")}`
],
"qui:dilucion":[
`${PP("¿Cuánta agua hay que agregar a 50 mL de una disolución 4 M para dejarla 1 M?",["C₁V₁ = C₂V₂: 4 · 50 = 1 · V₂ → V₂ = 200 mL","Agua agregada: 200 − 50"],"150 mL")}
${OJO("V₂ es el volumen FINAL, no el agua agregada. Si piden cuánta agua agregar, resta el volumen inicial.")}`,
`${PP("Se mezclan 200 mL de una disolución al 10% m/v con 300 mL al 20% m/v. ¿Cuál es la concentración final?",["Soluto: 0,10 · 200 + 0,20 · 300 = 20 + 60 = 80 g","Volumen: 500 mL","80 / 500 · 100"],"16% m/v")}
${OJO("no se promedian las concentraciones directamente ((10 + 20)/2 = 15 está mal): pesa más la que tiene más volumen.")}`,
`${PP("300 mL de una disolución 0,2 M se evaporan hasta 100 mL. ¿Cuál es la nueva concentración?",["Los moles no cambian: 0,2 · 300 = C₂ · 100","C₂ = 60 / 100"],"0,6 M")}
${OJO("evaporar concentra, diluir baja la concentración. En ambos casos la cantidad de soluto se mantiene.")}`
],
"qui:habilidades":HAB
});
})();
