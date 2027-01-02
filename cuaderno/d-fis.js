/* PAES Ciencias: Física. */
window.PRUEBAS = window.PRUEBAS || {};
(function(){
const C=window.CIENCIAS;
const P = window.PRUEBAS.fis = {temas:[]};
Object.assign(P,{
 id:"fis", short:"FIS", name:"Ciencias · Física", tipo:"Electiva",
 kicker:"Ciencias · PAES 2027",
 h1:`Ciencias<br><em>Física</em>`,
 lead:`Ondas y luz, movimiento y fuerzas, la Tierra y el universo, y electricidad: todo el temario de Física 2027 con fórmulas, ejemplos con números y preguntas estilo PAES.`,
 facts:C.facts,
 ejes:[{id:"O",name:"Ondas y luz"},{id:"M",name:"Mecánica"},{id:"T",name:"Tierra y universo"},{id:"E",name:"Electricidad"},{id:"K",name:"Habilidades científicas"}],
 radar:{rows:[{label:"Física en la PAES de Invierno · Adm. 2027",sub:"18 del común + 26 del electivo",parts:[["O",13],["M",12],["T",8],["E",9],["K",2]]}],total:44,
   note:C.estructura+` En junio, ondas y mecánica fueron lo que más salió.`},
 novedades:`Respecto del temario anterior se agregaron a Mecánica la <mark>descripción del movimiento</mark>, la <mark>relatividad de Galileo</mark>, el <mark>MRU y el MRUA</mark> (ecuaciones y gráficos), los <mark>modelos geocéntrico y heliocéntrico</mark> y las <mark>teorías del origen del universo</mark>. No salieron en junio: es muy probable que aparezcan.`,
 formatos:[["Gráficos de movimiento","Leer posición-tiempo y velocidad-tiempo: pendientes y áreas."],["Circuitos","Calcular corriente, resistencia equivalente o potencia en circuitos simples."],["Fenómenos cotidianos","Explicar con física lo que pasa con una ambulancia, un lápiz en un vaso o un sismo."]],
 plan:[["Semana 1","Temas 5, 6 y 9: lo nuevo de mecánica y cosmología."],["Semana 2","Temas 7, 8, 1 y 2: fuerzas y ondas."],["Semana 3","Temas 3, 4, 10, 11 y 12. Más Biología y Química del módulo común."],["Última semana","Tema 13 y ensayos oficiales con reloj (2 h 40 min)."]],
});
P.temas.push(
{id:"ondas",eje:"O",n:1,name:"Ondas: elementos y rapidez",inv:3,range:"2–4",mid:3,level:"frecuente",
 intro:`Qué es una onda, sus elementos y la fórmula más usada de este eje: v = λ · f.`,
 partes:[
  {t:"Qué es una onda",body:`<p>Una onda es una perturbación que transporta <b>energía</b> sin transportar materia.</p>
  <ul class="steps"><li><b>Mecánicas:</b> necesitan un medio (sonido, olas). No viajan en el vacío</li><li><b>Electromagnéticas:</b> no necesitan medio (luz, radio, rayos X). Viajan en el vacío a 300.000 km/s (3 · 10⁸ m/s)</li><li><b>Transversales:</b> la vibración es perpendicular a la dirección de avance (luz, cuerda)</li><li><b>Longitudinales:</b> la vibración es en la misma dirección de avance (sonido)</li></ul>
  ${EX(`En el espacio no se escucha una explosión (el sonido necesita medio), pero sí se ve (la luz no lo necesita)`)}`},
  {t:"Elementos",body:`<ul class="steps"><li><b>Amplitud:</b> altura máxima desde el equilibrio. Se relaciona con la energía (en la luz, con el brillo; en el sonido, con el volumen)</li><li><b>Longitud de onda (λ):</b> distancia entre dos crestas seguidas</li><li><b>Frecuencia (f):</b> oscilaciones por segundo, en hertz (Hz)</li><li><b>Período (T):</b> tiempo de una oscilación. T = ${F('1','f')}</li></ul>
  ${EX(`f = 50 Hz → T = ${F('1','50')} = 0,02 s`)}`},
  {t:"Rapidez de propagación",body:`<p class="key">v = λ · f</p>
  <p>La rapidez depende del <b>medio</b>. En un mismo medio, si la frecuencia aumenta, la longitud de onda disminuye.</p>
  ${EX(`λ = 2 m y f = 5 Hz → v = 10 m/s`)}
  ${EX(`Sonido en el aire (≈ 340 m/s) con f = 680 Hz → λ = ${F('340','680')} = 0,5 m`)}
  ${EX(`En el mismo medio, si la frecuencia se duplica, la longitud de onda queda a la mitad (v no cambia)`)}`}
 ],
 formulas:[[`v = λ · f`,""],[`T = ${F('1','f')}`,""],[`Luz en el vacío: 3 · 10⁸ m/s · Sonido en aire: ≈ 340 m/s`,""]],
 truco:"La rapidez la pone el medio. La frecuencia la pone la fuente. La longitud de onda se acomoda: λ = v/f.",
 errores:[{bad:"El sonido viaja en el vacío",good:"necesita un medio",why:"Es una onda mecánica."},{bad:"Más frecuencia → más rapidez",good:"en el mismo medio la rapidez no cambia",why:"Cambia la longitud de onda."}],
 qs:[
  {lvl:1,st:"Fórmula",p:`Una onda tiene una longitud de onda de 2 m y una frecuencia de 5 Hz. ¿Cuál es su rapidez?`,o:["10 m/s","2,5 m/s","0,4 m/s","7 m/s"],ex:`v = λ · f = 2 · 5 = <b>10 m/s</b>.`},
  {lvl:1,st:"Período",p:`Una onda tiene una frecuencia de 50 Hz. ¿Cuál es su período?`,o:["0,02 s","50 s","0,5 s","2 s"],ex:`T = ${F('1','50')} = <b>0,02 s</b>.`},
  {lvl:2,st:"Tipos",p:`¿Por qué en el espacio no se puede escuchar una explosión, pero sí se puede ver?`,o:["Porque el sonido necesita un medio y la luz no","Porque la luz viaja mucho más rápido que el sonido","Porque el sonido se refleja en el vacío del espacio","Porque el frío del espacio apaga las ondas sonoras"],ex:`El sonido es una onda <b>mecánica</b>; la luz es electromagnética.`},
  {lvl:2,st:"Longitud de onda",p:`Un sonido de 680 Hz viaja por el aire a 340 m/s. ¿Cuál es su longitud de onda?`,o:["0,5 m","2 m","231.200 m","1.020 m"],ex:`λ = ${F('v','f')} = ${F('340','680')} = <b>0,5 m</b>.`},
  {lvl:3,st:"Relación",p:`En un mismo medio, si la frecuencia de una onda se duplica, ¿qué ocurre con su longitud de onda?`,o:["Se reduce a la mitad","Se duplica, igual que la frecuencia","Se mantiene sin cambios","Aumenta cuatro veces"],ex:`v es constante en el medio: si f × 2, entonces λ ÷ 2.`},
  {lvl:3,st:"Amplitud",p:`Al subir el volumen de un parlante, ¿qué característica de la onda sonora aumenta?`,o:["La amplitud","La frecuencia","La rapidez","La longitud de onda"],ex:`El volumen se relaciona con la <b>amplitud</b>. La frecuencia define si es agudo o grave.`}
 ],
 guias:[]},

{id:"fenomenos",eje:"O",n:2,name:"Fenómenos ondulatorios y efecto Doppler",inv:4,range:"3–4",mid:3.5,level:"frecuente",
 intro:`Qué le pasa a una onda cuando choca, cambia de medio, rodea obstáculos o se encuentra con otra. Y por qué la sirena de la ambulancia cambia de tono.`,
 partes:[
  {t:"Reflexión y propagación rectilínea",body:`<p>La luz viaja en <b>línea recta</b>: por eso se forman sombras y eclipses.</p>
  <p><b>Reflexión:</b> la onda rebota en una superficie. El ángulo de incidencia es igual al de reflexión.</p>
  ${EX(`Un espejo, el eco en una quebrada (reflexión del sonido)`)}
  <p><b>Absorción:</b> la superficie se queda con parte de la energía. Una polera negra al sol se calienta más porque absorbe más luz.</p>`},
  {t:"Refracción",body:`<p>Cuando una onda pasa de un medio a otro, <b>cambia su rapidez</b> y, si entra inclinada, <b>cambia de dirección</b>.</p>
  <ul class="steps"><li>La <b>frecuencia no cambia</b> (la fija la fuente)</li><li>Cambian la rapidez y la longitud de onda</li><li>La luz va más lenta en el agua y en el vidrio que en el aire</li></ul>
  ${EX(`Un lápiz dentro de un vaso con agua se ve "quebrado"`)}
  <p><b>Dispersión:</b> un prisma separa la luz blanca en colores porque cada color se refracta distinto. Así se forma el arcoíris.</p>`},
  {t:"Difracción e interferencia",body:`<p><b>Difracción:</b> la onda rodea obstáculos o se abre al pasar por una abertura. Es notoria cuando el tamaño del obstáculo es parecido a la longitud de onda.</p>
  ${EX(`Escuchas a alguien que habla detrás de una pared, aunque no lo ves`)}
  <p><b>Interferencia:</b> dos ondas se superponen. Si coinciden cresta con cresta se refuerzan (<b>constructiva</b>); si cresta con valle se anulan (<b>destructiva</b>).</p>
  ${EX(`Los audífonos con cancelación de ruido producen una onda que interfiere destructivamente con el ruido`)}`},
  {t:"Efecto Doppler",body:`<p>Si la fuente y el observador se acercan, se percibe una frecuencia <b>mayor</b> (sonido más agudo). Si se alejan, <b>menor</b> (más grave). La frecuencia que emite la fuente no cambia.</p>
  ${EX(`La sirena de una ambulancia suena más aguda cuando viene y más grave cuando se va`)}
  <p>Con la luz pasa lo mismo: una galaxia que se aleja se ve corrida hacia el rojo (menor frecuencia). Es una evidencia de la expansión del universo.</p>`}
 ],
 formulas:[["Reflexión: ángulo incidencia = ángulo reflexión",""],["Refracción: cambian v y λ, f se mantiene",""],["Doppler: se acerca → más agudo · se aleja → más grave",""]],
 truco:"En cualquier cambio de medio, la frecuencia es la única que no cambia.",
 errores:[{bad:"En el Doppler cambia la frecuencia que emite la fuente",good:"cambia la que percibe el observador",why:"La sirena siempre emite igual."},{bad:"En la refracción cambia la frecuencia",good:"cambian rapidez y λ",why:"La frecuencia la fija la fuente."}],
 qs:[
  {lvl:1,st:"Refracción",p:`Un lápiz dentro de un vaso con agua se ve quebrado. ¿Qué fenómeno lo explica?`,o:["Refracción","Reflexión","Difracción","Efecto Doppler"],ex:`La luz cambia de dirección al pasar del agua al aire: <b>refracción</b>.`},
  {lvl:1,st:"Doppler",p:`¿Por qué la sirena de una ambulancia suena más aguda cuando se acerca?`,o:["Porque la frecuencia percibida aumenta (efecto Doppler)","Porque la sirena emite con más volumen al avanzar","Porque el sonido se refleja en los edificios cercanos","Porque la rapidez del sonido en el aire aumenta"],ex:`Al acercarse, el observador percibe una <b>frecuencia mayor</b>.`},
  {lvl:2,st:"Refracción",p:`Cuando la luz pasa del aire al agua, ¿qué se mantiene constante?`,o:["La frecuencia","La rapidez","La longitud de onda","La dirección, siempre"],ex:`La <b>frecuencia</b> no cambia; la rapidez y λ disminuyen.`},
  {lvl:2,st:"Interferencia",p:`Dos ondas iguales se superponen de modo que la cresta de una coincide con el valle de la otra. ¿Qué ocurre?`,o:["Interferencia destructiva: se anulan","Interferencia constructiva: se refuerzan","Difracción","Refracción"],ex:`Cresta con valle: <b>destructiva</b>.`},
  {lvl:2,st:"Propagación",p:`¿Qué propiedad de la luz explica la formación de sombras?`,o:["Su propagación en línea recta","Su difracción","Su interferencia","Su efecto Doppler"],ex:`La luz viaja en <b>línea recta</b>: donde un objeto la bloquea, queda sombra.`},
  {lvl:3,st:"Difracción",p:`Puedes escuchar a alguien que habla al otro lado de una esquina aunque no lo veas. ¿Qué fenómeno lo explica principalmente?`,o:["La difracción del sonido","La refracción de la luz","El efecto Doppler","La absorción del sonido"],ex:`Las ondas sonoras tienen λ comparable a los obstáculos y los <b>rodean</b>.`},
  {lvl:3,st:"Doppler en la luz",p:`La luz de las galaxias lejanas se observa corrida hacia el rojo. ¿Qué indica?`,o:["Que se están alejando de nosotros","Que se están acercando a nosotros","Que son mucho más calientes","Que son mucho más pequeñas"],ex:`Corrimiento al rojo = menor frecuencia percibida = se <b>alejan</b>.`}
 ],
 guias:[]},

{id:"espectro",eje:"O",n:3,name:"Espectro electromagnético y color",inv:3,range:"2–3",mid:2.5,level:"frecuente",
 intro:`Desde las ondas de radio hasta los rayos gamma: su orden, sus usos y cómo se forman los colores que vemos.`,
 partes:[
  {t:"El espectro",body:`<p>De <b>mayor a menor longitud de onda</b> (o de menor a mayor frecuencia y energía):</p>
  <p class="key">Radio → Microondas → Infrarrojo → Visible (rojo … violeta) → Ultravioleta → Rayos X → Gamma</p>
  <p>Todas son ondas electromagnéticas y viajan en el vacío a la <b>misma rapidez</b>, 3 · 10⁸ m/s.</p>
  ${EX(`Los rayos gamma tienen la mayor frecuencia y energía; las ondas de radio, la menor. En la luz visible, el violeta tiene más frecuencia que el rojo`)}`},
  {t:"Usos",body:`<ul class="steps"><li><b>Radio:</b> radio, televisión, comunicaciones</li><li><b>Microondas:</b> hornos, celulares, wifi, radar</li><li><b>Infrarrojo:</b> controles remotos, cámaras térmicas</li><li><b>Visible:</b> lo que vemos; fibra óptica, láser</li><li><b>Ultravioleta:</b> esterilización; causa quemaduras solares</li><li><b>Rayos X:</b> radiografías</li><li><b>Gamma:</b> radioterapia contra el cáncer, esterilización</li></ul>
  ${EX(`El protector solar bloquea la radiación UV, que tiene más energía que la luz visible y daña la piel`)}`},
  {t:"Color",body:`<p>Un objeto se ve del color de la luz que <b>refleja</b>; los demás colores los absorbe.</p>
  ${EX(`Una manzana roja refleja el rojo y absorbe los otros colores. Un objeto blanco refleja todos; uno negro absorbe todos`)}
  ${EX(`Una hoja verde iluminada solo con luz roja se ve negra: absorbe el rojo y no hay verde que reflejar`)}
  <p>Los colores primarios de la luz son rojo, verde y azul: combinados forman el blanco (así funcionan las pantallas).</p>`}
 ],
 formulas:[["Radio → micro → IR → visible → UV → X → gamma",""],["→ aumenta f y energía, disminuye λ",""],["Color = luz reflejada",""]],
 truco:"\"Ricardo Mira Imágenes Viendo Una X-Gamma\": Radio, Microondas, Infrarrojo, Visible, Ultravioleta, X, Gamma.",
 errores:[{bad:"Los rayos X viajan más rápido que la luz",good:"misma rapidez",why:"Todas las ondas electromagnéticas viajan igual en el vacío."},{bad:"Un objeto rojo absorbe el rojo",good:"lo refleja",why:"Vemos el color que llega a nuestros ojos."}],
 qs:[
  {lvl:1,st:"Orden",p:`¿Cuál de las siguientes radiaciones tiene mayor frecuencia?`,o:["Rayos gamma","Ondas de radio","Luz visible","Infrarrojo"],ex:`Los <b>rayos gamma</b> están en el extremo de mayor frecuencia.`},
  {lvl:1,st:"Usos",p:`¿Qué tipo de radiación se usa para tomar radiografías?`,o:["Rayos X","Microondas","Infrarrojo","Ondas de radio"],ex:`<b>Rayos X</b>: atraviesan tejidos blandos, no huesos.`},
  {lvl:2,st:"Rapidez",p:`¿Cuál afirmación sobre las ondas del espectro electromagnético en el vacío es correcta?`,o:["Todas viajan con la misma rapidez","Las de mayor frecuencia viajan más rápido","Las de mayor longitud de onda viajan más rápido","Solo la luz visible viaja en el vacío"],ex:`Todas a <b>3 · 10⁸ m/s</b>.`},
  {lvl:2,st:"Energía",p:`¿Por qué la radiación ultravioleta es más dañina para la piel que la luz visible?`,o:["Porque tiene mayor frecuencia y energía","Porque tiene mayor longitud de onda","Porque viaja más rápido en el aire","Porque es una onda de tipo mecánico"],ex:`Más frecuencia = <b>más energía</b>.`},
  {lvl:3,st:"Color",p:`Una hoja verde se ilumina solo con luz roja. ¿De qué color se ve?`,o:["Negra","Verde","Roja","Blanca"],ex:`Absorbe el rojo y no hay luz verde que reflejar: se ve <b>negra</b>.`},
  {lvl:3,st:"Orden",p:`¿Cuál de las siguientes secuencias está ordenada de menor a mayor longitud de onda?`,o:["Rayos X, ultravioleta, visible, infrarrojo","Infrarrojo, visible, ultravioleta, rayos X","Visible, rayos X, infrarrojo, ultravioleta","Ultravioleta, rayos X, infrarrojo, visible"],ex:`A mayor frecuencia, menor λ: <b>X &lt; UV &lt; visible &lt; IR</b>.`}
 ],
 guias:[]},

{id:"optica",eje:"O",n:4,name:"Espejos, lentes e instrumentos ópticos",inv:3,range:"2–4",mid:3,level:"frecuente",
 intro:`Cómo forman imágenes los espejos y las lentes, y cómo se usan en lupas, anteojos, telescopios y fibra óptica.`,
 partes:[
  {t:"Espejos",body:`<ul class="steps"><li><b>Plano:</b> imagen virtual (detrás del espejo), derecha, del mismo tamaño y a la misma distancia, con izquierda y derecha invertidas</li><li><b>Cóncavo</b> (convergente, curvado hacia adentro): si el objeto está lejos, da una imagen real e invertida; si está muy cerca (entre el foco y el espejo), una imagen virtual, derecha y <b>aumentada</b></li><li><b>Convexo</b> (divergente, curvado hacia afuera): siempre imagen virtual, derecha y <b>más pequeña</b>, pero con un campo de visión más amplio</li></ul>
  ${EX(`Espejo de maquillaje: cóncavo (aumenta). Retrovisor de auto y espejos de supermercado: convexos (muestran más espacio)`)}`},
  {t:"Lentes",body:`<ul class="steps"><li><b>Convergentes</b> (más gruesas al centro): juntan los rayos en el foco. Lupa, cámara, cristalino del ojo. Corrigen la <b>hipermetropía</b></li><li><b>Divergentes</b> (más delgadas al centro): separan los rayos; dan imágenes virtuales y más pequeñas. Corrigen la <b>miopía</b></li></ul>
  ${EX(`Una lupa es una lente convergente: si pones el objeto más cerca que el foco, ves una imagen virtual, derecha y aumentada`)}
  ${EX(`Una persona miope ve mal de lejos porque la imagen se forma antes de la retina; usa lentes divergentes`)}`},
  {t:"Instrumentos",body:`<ul class="steps"><li><b>Telescopio refractor:</b> usa lentes · <b>reflector:</b> usa espejos</li><li><b>Radiotelescopio:</b> capta ondas de radio del espacio con una antena parabólica</li><li><b>Binoculares:</b> lentes y prismas</li><li><b>Fibra óptica:</b> la luz viaja dentro de un hilo de vidrio por <b>reflexión total interna</b></li><li><b>Láser:</b> luz de un solo color, muy concentrada</li><li><b>Radar:</b> emite ondas de radio o microondas y mide su reflexión</li></ul>`}
 ],
 formulas:[["Cóncavo y lente convergente: juntan rayos",""],["Convexo y lente divergente: separan rayos, imagen menor",""],["Miopía → divergente · Hipermetropía → convergente",""]],
 truco:"Convexo y divergente: ambos achican y amplían el campo. Cóncavo y convergente: pueden aumentar.",
 errores:[{bad:"El espejo plano invierte arriba y abajo",good:"invierte izquierda y derecha",why:"La imagen es derecha (no de cabeza)."},{bad:"La miopía se corrige con lente convergente",good:"con divergente",why:"La imagen se forma antes de la retina y hay que separar los rayos."}],
 qs:[
  {lvl:1,st:"Espejos",p:`¿Qué tipo de espejo se usa en los retrovisores de los autos para ver un campo más amplio?`,o:["Convexo","Cóncavo","Plano","Parabólico cóncavo"],ex:`El <b>convexo</b> da imágenes más pequeñas pero muestra más espacio.`},
  {lvl:1,st:"Espejo plano",p:`¿Cómo es la imagen en un espejo plano?`,o:["Virtual, derecha y del mismo tamaño","Real, invertida y más pequeña","Virtual, invertida y más grande","Real, derecha y del mismo tamaño"],ex:`<b>Virtual, derecha, mismo tamaño</b>.`},
  {lvl:2,st:"Visión",p:`¿Qué lente corrige la miopía?`,o:["Divergente","Convergente","Una lupa","Un prisma"],ex:`En la miopía la imagen se forma antes de la retina: una lente <b>divergente</b> la corre hacia atrás.`},
  {lvl:2,st:"Lupa",p:`¿Qué tipo de lente es una lupa?`,o:["Convergente","Divergente","Plana","Cóncava"],ex:`Una lupa es una lente <b>convergente</b> que aumenta los objetos cercanos.`},
  {lvl:3,st:"Fibra óptica",p:`¿Qué fenómeno permite que la luz viaje dentro de una fibra óptica aunque esta se curve?`,o:["La reflexión total interna","La difracción en los bordes","El efecto Doppler","La absorción de la luz"],ex:`La luz rebota en las paredes internas: <b>reflexión total interna</b>.`},
  {lvl:3,st:"Telescopios",p:`¿Qué diferencia a un telescopio reflector de uno refractor?`,o:["El reflector usa espejos y el refractor usa lentes","El reflector usa lentes, mientras el refractor usa espejos","El reflector capta solamente ondas de radio","El refractor solo puede usarse durante el día"],ex:`Reflector: <b>espejos</b>. Refractor: <b>lentes</b>.`}
 ],
 guias:[]},

{id:"movimiento",eje:"M",n:5,name:"Descripción del movimiento",inv:0,range:"2–4",mid:3,level:"nuevo",
 intro:`Contenido nuevo de 2026: posición, distancia, desplazamiento, rapidez, velocidad y aceleración, y cómo cambia el movimiento según quién lo observa (relatividad de Galileo).`,
 partes:[
  {t:"Sistema de referencia y posición",body:`<p>Para describir un movimiento se necesita un <b>sistema de referencia</b>: un punto de origen, una dirección y un reloj. La <b>posición</b> dice dónde está el cuerpo respecto a ese origen.</p>
  <p>La <b>trayectoria</b> es el camino que recorre.</p>
  ${EX(`"El auto está a 300 m al norte de la plaza": la plaza es el origen`)}`},
  {t:"Distancia y desplazamiento",body:`<ul class="steps"><li><b>Distancia recorrida:</b> largo total del camino (escalar, siempre positiva)</li><li><b>Desplazamiento:</b> cambio de posición, desde donde partió hasta donde llegó (vector: tiene dirección)</li></ul>
  ${EX(`Una atleta da una vuelta completa a una pista de 400 m: distancia 400 m, desplazamiento 0 m (terminó donde empezó)`)}
  ${EX(`Caminas 3 m al este y luego 4 m al norte: distancia 7 m, desplazamiento 5 m (por Pitágoras)`)}`},
  {t:"Rapidez, velocidad y aceleración",body:`<ul class="steps"><li><b>Rapidez media</b> = ${F('distancia recorrida','tiempo')}</li><li><b>Velocidad media</b> = ${F('desplazamiento','tiempo')} (tiene dirección)</li><li><b>Velocidad instantánea:</b> la de un momento preciso (la que marca el velocímetro)</li><li><b>Aceleración</b> = ${F('cambio de velocidad','tiempo')}, en m/s²</li></ul>
  ${EX(`La atleta de la pista demora 80 s: rapidez media 400 ÷ 80 = 5 m/s; velocidad media 0 m/s`)}
  ${EX(`Un auto pasa de 10 m/s a 30 m/s en 5 s: a = ${F('30 − 10','5')} = 4 m/s²`)}
  <p>Para pasar de km/h a m/s, divide por 3,6: 72 km/h = 20 m/s.</p>`},
  {t:"Relatividad de Galileo",body:`<p>El movimiento depende de quién lo observa. Las velocidades se <b>suman</b> si van en el mismo sentido y se <b>restan</b> si van en sentidos opuestos.</p>
  ${EX(`En un tren que va a 20 m/s, caminas hacia adelante a 2 m/s. Para un pasajero sentado vas a 2 m/s; para alguien en el andén, a 22 m/s`)}
  ${EX(`Dos autos van en la misma dirección a 80 y 100 km/h: uno ve al otro alejarse a 20 km/h. Si van en sentidos opuestos, se acercan a 180 km/h`)}`}
 ],
 formulas:[[`Rapidez media = ${F('distancia','tiempo')}`,""],[`Velocidad media = ${F('desplazamiento','tiempo')}`,""],[`a = ${F('Δv','Δt')}`,"m/s²"],[`Mismo sentido: se restan para la relativa · Opuesto: se suman`,""]],
 truco:"Distancia es lo que marca el cuentakilómetros. Desplazamiento es la flecha desde donde partiste hasta donde llegaste.",
 errores:[{bad:"Velocidad media = rapidez media",good:"no siempre",why:"Si vuelves al punto de partida, la velocidad media es 0."},{bad:"Aceleración = mucha velocidad",good:"cambio de velocidad",why:"Un auto a 100 km/h constantes no acelera."}],
 qs:[
  {lvl:1,st:"Desplazamiento",p:`Una atleta da una vuelta completa a una pista de 400 m. ¿Cuál es su desplazamiento?`,o:["0 m","400 m","200 m","800 m"],ex:`Termina donde empezó: desplazamiento <b>0 m</b>. La distancia es 400 m.`},
  {lvl:1,st:"Aceleración",p:`Un auto pasa de 10 m/s a 30 m/s en 5 s. ¿Cuál es su aceleración?`,o:["4 m/s²","8 m/s²","6 m/s²","20 m/s²"],ex:`a = ${F('20','5')} = <b>4 m/s²</b>.`},
  {lvl:2,st:"Distancia y desplazamiento",p:`Una persona camina 3 m hacia el este y luego 4 m hacia el norte. ¿Cuáles son la distancia recorrida y la magnitud del desplazamiento?`,o:["7 m y 5 m","5 m y 7 m","7 m y 7 m","5 m y 5 m"],ex:`Distancia: 3 + 4 = 7 m. Desplazamiento: ${R('9 + 16')} = 5 m.`},
  {lvl:2,st:"Rapidez media",p:`Un ciclista recorre 12 km en 30 minutos. ¿Cuál es su rapidez media?`,o:["24 km/h","6 km/h","0,4 km/h","36 km/h"],ex:`30 min = 0,5 h → 12 ÷ 0,5 = <b>24 km/h</b>.`},
  {lvl:3,st:"Relatividad",p:`Un tren viaja a 20 m/s y un pasajero camina hacia adelante dentro del tren a 2 m/s. ¿Cuál es la velocidad del pasajero para una persona en el andén?`,o:["22 m/s","18 m/s","2 m/s","20 m/s"],ex:`Mismo sentido: se suman, <b>22 m/s</b>.`},
  {lvl:3,st:"Relatividad",p:`Dos autos van por una carretera en sentidos opuestos, uno a 80 km/h y otro a 100 km/h. ¿Con qué rapidez se acercan uno al otro?`,o:["180 km/h","20 km/h","90 km/h","100 km/h"],ex:`Sentidos opuestos: <b>80 + 100 = 180 km/h</b>.`}
 ],
 guias:[]},

{id:"mru",eje:"M",n:6,name:"MRU y MRUA: ecuaciones y gráficos",inv:0,range:"2–4",mid:3,level:"nuevo",
 intro:`Contenido nuevo de 2026. Dos tipos de movimiento en línea recta: con velocidad constante (MRU) y con aceleración constante (MRUA). Lo que más se pregunta son los gráficos.`,
 partes:[
  {t:"MRU: velocidad constante",body:`<p class="key">x = x₀ + v · t</p>
  <p>Recorre distancias iguales en tiempos iguales. Su aceleración es 0.</p>
  ${EX(`Un auto parte en x₀ = 5 m con v = 3 m/s. A los 4 s está en x = 5 + 3 · 4 = 17 m`)}
  ${ST("Gráficos")}
  <ul class="steps"><li><b>Posición-tiempo:</b> una recta inclinada. Su <b>pendiente es la velocidad</b></li><li><b>Velocidad-tiempo:</b> una recta horizontal. El <b>área bajo ella es el desplazamiento</b></li></ul>
  ${EX(`Si la recta x-t pasa por (0, 0) y (10 s, 50 m), la velocidad es 50 ÷ 10 = 5 m/s`)}`},
  {t:"MRUA: aceleración constante",body:`<p class="key">v = v₀ + a · t &nbsp;·&nbsp; x = x₀ + v₀ · t + ${F('1','2')} a · t²</p>
  ${EX(`Parte del reposo con a = 2 m/s² durante 5 s: v = 0 + 2 · 5 = 10 m/s y recorre ${F('1','2')} · 2 · 25 = 25 m`)}
  ${EX(`Un auto a 20 m/s frena con a = −4 m/s²: se detiene cuando 0 = 20 − 4t → t = 5 s`)}
  ${ST("Gráficos")}
  <ul class="steps"><li><b>Velocidad-tiempo:</b> una recta inclinada. Su <b>pendiente es la aceleración</b> y el <b>área es el desplazamiento</b></li><li><b>Posición-tiempo:</b> una curva (parábola)</li><li><b>Aceleración-tiempo:</b> una recta horizontal</li></ul>
  ${EX(`En un gráfico v-t que va de 0 a 10 m/s en 5 s, el área del triángulo es ${F('5 · 10','2')} = 25 m`)}`},
  {t:"Caída libre",body:`<p>Sin roce del aire, todo cuerpo que cae tiene un MRUA con a = g ≈ 10 m/s², sin importar su masa.</p>
  ${EX(`Se suelta una piedra: después de 2 s su rapidez es 10 · 2 = 20 m/s y ha caído ${F('1','2')} · 10 · 4 = 20 m`)}
  <p class="key">Sin aire, una pluma y un martillo caen igual (se comprobó en la Luna).</p>`}
 ],
 formulas:[[`MRU: x = x₀ + v·t`,""],[`MRUA: v = v₀ + a·t · x = x₀ + v₀t + ½at²`,""],[`Pendiente x-t = velocidad · Pendiente v-t = aceleración · Área v-t = desplazamiento`,""]],
 truco:"En cualquier gráfico, pregúntate: ¿qué significa la pendiente y qué significa el área? En v-t, pendiente = aceleración y área = distancia.",
 errores:[{bad:"Una recta horizontal en x-t es MRU",good:"es reposo",why:"La posición no cambia: v = 0."},{bad:"Lo más pesado cae más rápido",good:"sin aire caen igual",why:"La aceleración de gravedad no depende de la masa."}],
 qs:[
  {lvl:1,st:"MRU",p:`Un móvil con MRU parte en x₀ = 5 m con velocidad 3 m/s. ¿En qué posición está a los 4 s?`,o:["17 m","12 m","20 m","7 m"],ex:`x = 5 + 3 · 4 = <b>17 m</b>.`},
  {lvl:1,st:"Gráficos",p:`En un gráfico posición-tiempo, ¿qué representa la pendiente de la recta?`,o:["La velocidad","La aceleración","El desplazamiento","El tiempo"],ex:`Pendiente de x-t = <b>velocidad</b>.`},
  {lvl:2,st:"MRUA",p:`Un auto parte del reposo con una aceleración de 2 m/s². ¿Qué distancia recorre en 5 s?`,o:["25 m","10 m","50 m","5 m"],ex:`x = ${F('1','2')} · 2 · 5² = <b>25 m</b>.`},
  {lvl:2,st:"Frenado",p:`Un auto va a 20 m/s y frena con una aceleración de −4 m/s². ¿Cuánto tiempo demora en detenerse?`,o:["5 s","80 s","16 s","4 s"],ex:`0 = 20 − 4t → t = <b>5 s</b>.`},
  {lvl:2,st:"Caída libre",p:`Se deja caer una piedra (g = 10 m/s²). ¿Qué rapidez tiene a los 3 s?`,o:["30 m/s","45 m/s","10 m/s","3 m/s"],ex:`v = g · t = 10 · 3 = <b>30 m/s</b>. 45 m es lo que cayó.`},
  {lvl:3,st:"Área v-t",p:`En un gráfico velocidad-tiempo, la velocidad aumenta de manera uniforme de 0 a 10 m/s en 5 s. ¿Qué distancia recorrió el móvil?`,o:["25 m","50 m","2 m","10 m"],ex:`Área del triángulo: ${F('5 · 10','2')} = <b>25 m</b>.`},
  {lvl:3,st:"Interpretar",p:`En un gráfico posición-tiempo, un tramo es una recta horizontal. ¿Qué indica?`,o:["Que el móvil está detenido","Que se mueve con velocidad constante","Que acelera","Que retrocede"],ex:`La posición no cambia: <b>reposo</b>.`}
 ],
 guias:[]},

{id:"newton",eje:"M",n:7,name:"Leyes de Newton",inv:6,range:"3–5",mid:4,level:"siempre",
 intro:`Las tres leyes que relacionan las fuerzas con el movimiento y el diagrama de cuerpo libre para aplicarlas.`,
 partes:[
  {t:"Primera ley: inercia",body:`<p>Si la <b>fuerza neta</b> sobre un cuerpo es cero, sigue en reposo o con velocidad constante en línea recta.</p>
  ${EX(`Cuando un bus frena de golpe, los pasajeros se van hacia adelante: su cuerpo tiende a seguir moviéndose`)}
  ${EX(`Un auto que va a 80 km/h constantes por una recta tiene fuerza neta cero (el motor compensa el roce)`)}`},
  {t:"Segunda ley: F = m · a",body:`<p class="key">F<sub>neta</sub> = m · a</p>
  <p>La fuerza neta (suma de todas las fuerzas) produce una aceleración en su misma dirección. A mayor masa, menor aceleración con la misma fuerza.</p>
  ${EX(`Una fuerza neta de 20 N sobre una caja de 4 kg: a = 20 ÷ 4 = 5 m/s²`)}
  ${EX(`Dos fuerzas de 30 N y 10 N en sentidos opuestos sobre 5 kg: neta 20 N → a = 4 m/s²`)}`},
  {t:"Tercera ley: acción y reacción",body:`<p>Si A ejerce una fuerza sobre B, B ejerce sobre A una fuerza <b>igual y opuesta</b>. Actúan sobre <b>cuerpos distintos</b>, por eso no se anulan.</p>
  ${EX(`Al nadar empujas el agua hacia atrás y el agua te empuja hacia adelante. Un cohete expulsa gases hacia abajo y los gases lo empujan hacia arriba`)}
  <p class="key">El peso de un libro sobre la mesa y la normal NO son par de acción-reacción: actúan sobre el mismo cuerpo. El par del peso es la fuerza con que el libro atrae a la Tierra.</p>`},
  {t:"Diagrama de cuerpo libre",body:`<p>Dibuja el cuerpo como un punto y todas las fuerzas que actúan <b>sobre él</b> como flechas. Luego suma las de cada dirección.</p>
  ${EX(`Una caja de 10 kg sobre el suelo: peso 100 N hacia abajo y normal 100 N hacia arriba. Si la empujas con 30 N y el roce es 10 N, la neta horizontal es 20 N → a = 2 m/s²`)}`}
 ],
 formulas:[[`F<sub>neta</sub> = m · a`,"N = kg · m/s²"],[`F<sub>neta</sub> = 0 → reposo o velocidad constante`,""],[`Acción y reacción: iguales, opuestas, en cuerpos distintos`,""]],
 truco:"Velocidad constante = fuerzas equilibradas. Si la velocidad cambia, hay fuerza neta.",
 errores:[{bad:"Si se mueve, hay fuerza neta",good:"si acelera, hay fuerza neta",why:"Con velocidad constante la neta es cero."},{bad:"Acción y reacción se anulan",good:"actúan sobre cuerpos distintos",why:"Solo se anulan fuerzas sobre el mismo cuerpo."}],
 qs:[
  {lvl:1,st:"Segunda ley",p:`Sobre una caja de 4 kg actúa una fuerza neta de 20 N. ¿Cuál es su aceleración?`,o:["5 m/s²","80 m/s²","16 m/s²","0,2 m/s²"],ex:`a = ${F('20','4')} = <b>5 m/s²</b>.`},
  {lvl:1,st:"Inercia",p:`Cuando un bus frena bruscamente, los pasajeros se van hacia adelante. ¿Qué ley lo explica?`,o:["La primera ley (inercia)","La segunda ley (F = m · a)","La tercera ley (acción y reacción)","La ley de Hooke de los resortes"],ex:`Los cuerpos tienden a mantener su movimiento: <b>inercia</b>.`},
  {lvl:2,st:"Fuerza neta",p:`Sobre un cuerpo de 5 kg actúan dos fuerzas horizontales opuestas de 30 N y 10 N. ¿Cuál es su aceleración?`,o:["4 m/s²","8 m/s²","2 m/s²","6 m/s²"],ex:`Neta: 30 − 10 = 20 N. a = ${F('20','5')} = <b>4 m/s²</b>.`},
  {lvl:2,st:"Velocidad constante",p:`Un auto avanza en línea recta a 80 km/h constantes. ¿Qué se puede afirmar?`,o:["La fuerza neta sobre el auto es cero","No actúa ninguna fuerza sobre el auto","La fuerza del motor es mayor que el roce","El auto está acelerando"],ex:`Velocidad constante → <b>fuerza neta cero</b>: el motor y el roce se equilibran.`},
  {lvl:3,st:"Tercera ley",p:`Un libro está en reposo sobre una mesa. ¿Cuál es el par de acción y reacción del peso del libro?`,o:["La fuerza con que el libro atrae a la Tierra","La fuerza normal de la mesa sobre el libro","La fuerza con que el libro presiona sobre la mesa","El roce entre el libro y la mesa"],ex:`El peso es la Tierra atrayendo al libro; su par es el <b>libro atrayendo a la Tierra</b>. La normal actúa sobre el mismo libro.`},
  {lvl:3,st:"Diagrama",p:`Se empuja una caja de 10 kg con 30 N y el roce es de 10 N. ¿Cuál es la aceleración de la caja?`,o:["2 m/s²","3 m/s²","4 m/s²","1 m/s²"],ex:`Neta: 30 − 10 = 20 N → a = <b>2 m/s²</b>.`}
 ],
 guias:[]},

{id:"fuerzas",eje:"M",n:8,name:"Tipos de fuerzas y ley de Hooke",inv:6,range:"3–5",mid:4,level:"siempre",
 intro:`Peso, normal, tensión, roce y la fuerza de un resorte. Saber cuál actúa y hacia dónde es la mitad de cualquier problema de fuerzas.`,
 partes:[
  {t:"Peso y masa",body:`<p>La <b>masa</b> (kg) es la cantidad de materia y no cambia de lugar en lugar. El <b>peso</b> (N) es la fuerza con que un planeta atrae al cuerpo.</p>
  <p class="key">P = m · g, con g ≈ 10 m/s² en la Tierra</p>
  ${EX(`Una persona de 60 kg pesa 600 N en la Tierra. En la Luna (g ≈ 1,6 m/s²) pesa 96 N, pero su masa sigue siendo 60 kg`)}`},
  {t:"Normal y tensión",body:`<p><b>Normal:</b> la fuerza que hace una superficie sobre un cuerpo apoyado, siempre <b>perpendicular</b> a la superficie.</p>
  ${EX(`Una caja de 10 kg sobre el suelo horizontal: normal = 100 N hacia arriba`)}
  <p><b>Tensión:</b> la fuerza que hace una cuerda o cable tenso, siempre a lo largo de la cuerda.</p>
  ${EX(`Una lámpara de 2 kg colgada en reposo: la tensión del cable es 20 N`)}`},
  {t:"Roce y resistencia del aire",body:`<ul class="steps"><li><b>Roce estático:</b> impide que un cuerpo empiece a moverse. Crece hasta un valor máximo</li><li><b>Roce cinético:</b> actúa cuando ya se mueve. Suele ser menor que el estático máximo</li><li>Ambos se oponen al movimiento (o a la intención de movimiento) y dependen de las superficies y de la normal: f = μ · N</li></ul>
  ${EX(`Cuesta más empezar a mover un mueble que mantenerlo en movimiento: el roce estático máximo es mayor que el cinético`)}
  <p><b>Resistencia del aire:</b> se opone al movimiento y aumenta con la rapidez. Por eso un paracaidista llega a una velocidad constante (velocidad límite).</p>`},
  {t:"Ley de Hooke",body:`<p class="key">F = k · x</p>
  <p>La fuerza de un resorte es proporcional a cuánto se estira o comprime (x). k es la constante del resorte (N/m): mientras mayor, más duro.</p>
  ${EX(`Un resorte de k = 200 N/m estirado 0,1 m ejerce 20 N`)}
  ${EX(`Si con 10 N un resorte se estira 2 cm, con 30 N se estira 6 cm (proporcional)`)}`}
 ],
 formulas:[[`P = m · g (g ≈ 10 m/s²)`,""],[`Normal: perpendicular a la superficie`,""],[`Roce: f = μ · N`,""],[`Hooke: F = k · x`,""]],
 truco:"Masa en kg, peso en newton. Si te preguntan qué cambia en la Luna, es el peso.",
 errores:[{bad:"La masa cambia en la Luna",good:"cambia el peso",why:"La masa es la misma en cualquier lugar."},{bad:"La normal siempre es igual al peso",good:"solo en superficie horizontal sin otras fuerzas verticales",why:"En un plano inclinado o si empujas hacia abajo, cambia."}],
 qs:[
  {lvl:1,st:"Peso",p:`¿Cuál es el peso de una persona de 60 kg en la Tierra (g = 10 m/s²)?`,o:["600 N","60 N","6 N","60 kg"],ex:`P = 60 · 10 = <b>600 N</b>.`},
  {lvl:1,st:"Hooke",p:`Un resorte de constante 200 N/m se estira 0,1 m. ¿Qué fuerza ejerce?`,o:["20 N","2.000 N","2 N","200 N"],ex:`F = 200 · 0,1 = <b>20 N</b>.`},
  {lvl:2,st:"Masa y peso",p:`Un astronauta viaja de la Tierra a la Luna. ¿Qué ocurre con su masa y su peso?`,o:["La masa se mantiene y el peso disminuye","Ambos disminuyen en la misma proporción","La masa disminuye y el peso se mantiene","Ninguno de los dos cambia"],ex:`La masa no depende del lugar; el peso sí, porque g es menor: <b>masa igual, peso menor</b>.`},
  {lvl:2,st:"Proporcionalidad",p:`Un resorte se estira 2 cm al colgarle 10 N. ¿Cuánto se estira con 30 N?`,o:["6 cm","3 cm","15 cm","4 cm"],ex:`Proporcional: triple de fuerza, triple de estiramiento: <b>6 cm</b>.`},
  {lvl:3,st:"Roce",p:`¿Por qué cuesta más empezar a mover un mueble que mantenerlo en movimiento?`,o:["Porque el roce estático máximo es mayor que el roce cinético","Porque el peso del mueble aumenta al comenzar a empujarlo","Porque la fuerza normal desaparece cuando se mueve","Porque el roce cinético es mayor que el roce estático"],ex:`El <b>roce estático máximo</b> supera al cinético.`},
  {lvl:3,st:"Tensión",p:`Una lámpara de 2 kg cuelga en reposo de un cable (g = 10 m/s²). ¿Cuál es la tensión del cable?`,o:["20 N","2 N","10 N","0 N"],ex:`En reposo, la tensión equilibra el peso: <b>20 N</b>.`}
 ],
 guias:[]},

{id:"universo",eje:"T",n:9,name:"Modelos del universo y Big Bang",inv:2,range:"1–3",mid:2,level:"nuevo",
 intro:`Contenido nuevo de 2026: cómo cambió la idea del lugar de la Tierra en el universo, las leyes de Kepler y las teorías sobre el origen y el futuro del universo.`,
 partes:[
  {t:"Modelo geocéntrico",body:`<p><b>Aristóteles</b> y luego <b>Ptolomeo</b> propusieron que la Tierra está inmóvil en el centro y que el Sol, la Luna, los planetas y las estrellas giran a su alrededor. Ptolomeo agregó <b>epiciclos</b> (círculos sobre círculos) para explicar por qué algunos planetas parecen retroceder en el cielo.</p>`},
  {t:"Heliocentrismo, Galileo y Kepler",body:`<p><b>Copérnico</b> propuso el modelo <b>heliocéntrico</b>: el Sol está en el centro y la Tierra gira a su alrededor.</p>
  <p><b>Galileo</b> usó el telescopio y encontró evidencias a favor: las <b>lunas de Júpiter</b> (no todo gira en torno a la Tierra) y las <b>fases de Venus</b>.</p>
  <p><b>Kepler</b> describió cómo se mueven los planetas:</p>
  <ul class="steps"><li><b>1ª ley:</b> las órbitas son elipses, con el Sol en uno de los focos</li><li><b>2ª ley:</b> el planeta barre áreas iguales en tiempos iguales: va <b>más rápido cuando está más cerca del Sol</b></li><li><b>3ª ley:</b> mientras más lejos del Sol, más largo es su año (T² es proporcional a la distancia media al cubo)</li></ul>
  ${EX(`La Tierra va un poco más rápido en enero, cuando está más cerca del Sol, que en julio`)}`},
  {t:"Origen y evolución del universo",body:`<p>La teoría del <b>Big Bang</b> plantea que el universo comenzó hace unos 13.800 millones de años en un estado muy denso y caliente, y desde entonces se expande y se enfría.</p>
  <p>Evidencias:</p>
  <ul class="steps"><li>Las galaxias se alejan (su luz está <b>corrida al rojo</b>): el universo se expande</li><li>La <b>radiación de fondo de microondas</b>, un "eco" del universo temprano que llega de todas direcciones</li><li>La abundancia de hidrógeno y helio, que coincide con lo que predice la teoría</li></ul>
  <p>Sobre el futuro hay hipótesis: el <b>Big Crunch</b> (la expansión se detiene y el universo se contrae) o una expansión indefinida en que el universo se enfría (a veces llamada Big Freeze).</p>`}
 ],
 formulas:[["Geocéntrico: Aristóteles, Ptolomeo · Heliocéntrico: Copérnico",""],["Galileo: lunas de Júpiter y fases de Venus",""],["Kepler: elipses · más rápido cerca del Sol",""],["Big Bang: expansión, radiación de fondo, H y He",""]],
 truco:"Corrimiento al rojo = se alejan = el universo se expande.",
 errores:[{bad:"Galileo propuso el heliocentrismo",good:"lo propuso Copérnico",why:"Galileo aportó evidencias con el telescopio."},{bad:"Las órbitas son círculos",good:"son elipses",why:"Primera ley de Kepler."}],
 qs:[
  {lvl:1,st:"Modelos",p:`¿Quién propuso el modelo heliocéntrico?`,o:["Copérnico","Ptolomeo","Aristóteles","Newton"],ex:`<b>Copérnico</b>. Ptolomeo y Aristóteles defendían el geocéntrico.`},
  {lvl:1,st:"Galileo",p:`¿Qué observación de Galileo apoyó el modelo heliocéntrico?`,o:["Las cuatro lunas que giran alrededor de Júpiter","Que la Tierra es plana y está inmóvil","Que el Sol gira alrededor de la Tierra","Los epiciclos que describe Marte en el cielo"],ex:`Mostró que <b>no todo gira en torno a la Tierra</b>.`},
  {lvl:2,st:"Kepler",p:`Según la segunda ley de Kepler, ¿cuándo se mueve más rápido un planeta en su órbita?`,o:["Cuando está más cerca del Sol","Cuando está más lejos del Sol","Siempre con la misma rapidez","Cuando está entre la Tierra y el Sol"],ex:`Áreas iguales en tiempos iguales: <b>más rápido cerca del Sol</b>.`},
  {lvl:2,st:"Big Bang",p:`¿Cuál de las siguientes es una evidencia de la teoría del Big Bang?`,o:["La radiación de fondo de microondas","Los epiciclos de los planetas","Las fases que muestra la Luna","Las mareas de los océanos"],ex:`La <b>radiación de fondo</b> es un remanente del universo temprano.`},
  {lvl:3,st:"Expansión",p:`¿Qué indica que la luz de casi todas las galaxias lejanas llegue corrida hacia el rojo?`,o:["Que el universo se está expandiendo","Que el universo se está contrayendo","Que las galaxias son más frías","Que la luz pierde rapidez en el espacio"],ex:`Se alejan de nosotros: el universo <b>se expande</b>.`},
  {lvl:3,st:"Futuro",p:`¿Qué plantea la hipótesis del Big Crunch?`,o:["Que la expansión del universo se frenará y luego se contraerá","Que el universo se expandirá para siempre y se enfriará","Que el universo comenzó con una gran explosión caliente","Que la Tierra ocupa el centro del universo observable"],ex:`<b>Contracción</b> final del universo.`}
 ],
 guias:[]},

{id:"tierra",eje:"T",n:10,name:"Tectónica de placas, sismos y volcanes",inv:6,range:"4–6",mid:5,level:"siempre",
 intro:`Muy importante en Chile: la estructura interna de la Tierra, la deriva continental, la tectónica de placas y sus consecuencias.`,
 partes:[
  {t:"Estructura interna",body:`${ST("Modelo físico (según cómo se comportan las capas)")}
  <ul class="steps"><li><b>Litósfera:</b> rígida; incluye la corteza y la parte superior del manto. Está dividida en placas</li><li><b>Astenósfera:</b> plástica; sobre ella se mueven las placas</li><li><b>Mesósfera:</b> manto inferior</li><li><b>Núcleo externo:</b> líquido</li><li><b>Núcleo interno:</b> sólido</li></ul>
  ${ST("Modelo químico (según su composición)")}
  <p>Corteza, manto y núcleo.</p>
  ${EX(`Las ondas sísmicas S no atraviesan líquidos y no pasan por el núcleo externo: así se supo que es líquido`)}`},
  {t:"De la deriva continental a la tectónica",body:`<p><b>Wegener</b> propuso que los continentes estuvieron unidos (Pangea) y se separaron. Evidencias:</p>
  <ul class="steps"><li>Los bordes de los continentes encajan, como Sudamérica y África</li><li>Fósiles de las mismas especies en continentes separados por océanos</li><li>Rocas y montañas iguales a ambos lados del océano</li><li>Marcas de glaciares antiguos en zonas hoy tropicales</li></ul>
  <p>La <b>tectónica de placas</b> explicó el mecanismo: corrientes de convección del manto mueven las placas litosféricas.</p>`},
  {t:"Bordes de placas",body:`<ul class="steps"><li><b>Convergentes:</b> las placas chocan. Si una oceánica se hunde bajo otra (<b>subducción</b>), se forman fosas, cordilleras, sismos y volcanes</li><li><b>Divergentes:</b> se separan; sale magma y se forma corteza nueva (dorsales oceánicas)</li><li><b>Transformantes:</b> se deslizan lateralmente; producen sismos</li></ul>
  ${EX(`La placa de Nazca se hunde bajo la Sudamericana: por eso Chile tiene la cordillera de los Andes, muchos sismos y volcanes`)}`},
  {t:"Sismos y volcanes",body:`<ul class="steps"><li><b>Hipocentro:</b> punto bajo tierra donde se libera la energía · <b>Epicentro:</b> punto en la superficie justo encima</li><li><b>Ondas P:</b> más rápidas, atraviesan sólidos y líquidos · <b>Ondas S:</b> más lentas, solo sólidos</li><li><b>Magnitud:</b> energía liberada (un solo valor por sismo) · <b>Intensidad</b> (escala de Mercalli): efectos en un lugar; cambia según el lugar</li></ul>
  ${EX(`Un mismo terremoto tiene una magnitud, pero se siente con intensidad VIII cerca del epicentro y IV lejos`)}
  <p>Los volcanes se forman donde sube magma, sobre todo en zonas de subducción y bordes divergentes.</p>`}
 ],
 formulas:[["Litósfera rígida · astenósfera plástica · núcleo externo líquido",""],["Subducción → fosas, cordilleras, sismos, volcanes",""],["Magnitud: energía · Intensidad: efectos en un lugar",""]],
 truco:"P = Primeras (llegan antes). S = Segundas, y solo por Sólidos.",
 errores:[{bad:"Magnitud e intensidad son lo mismo",good:"son distintas",why:"La magnitud es una; la intensidad cambia según el lugar."},{bad:"El núcleo es todo líquido",good:"el interno es sólido",why:"Solo el externo es líquido."}],
 qs:[
  {lvl:1,st:"Chile",p:`¿Qué proceso explica la gran actividad sísmica y volcánica de Chile?`,o:["La subducción de la placa de Nazca bajo la placa Sudamericana","La separación entre las placas Sudamericana y Africana","El roce lateral entre dos placas oceánicas del Pacífico","El enfriamiento y contracción del núcleo terrestre"],ex:`<b>Subducción</b> de Nazca bajo la Sudamericana.`},
  {lvl:1,st:"Sismos",p:`¿Cómo se llama el punto de la superficie ubicado justo sobre donde se origina un sismo?`,o:["Epicentro","Hipocentro","Foco profundo","Falla"],ex:`<b>Epicentro</b>. El hipocentro está bajo tierra.`},
  {lvl:2,st:"Wegener",p:`¿Cuál de las siguientes fue una evidencia de la deriva continental?`,o:["Fósiles de la misma especie en continentes separados por océanos","La existencia de volcanes activos en la cordillera de los Andes","La rotación diaria de la Tierra sobre su propio eje","Las mareas que produce la atracción de la Luna"],ex:`Indica que esos continentes <b>estuvieron unidos</b>.`},
  {lvl:2,st:"Estructura",p:`¿Qué capa de la Tierra es plástica y permite el movimiento de las placas?`,o:["Astenósfera","Litósfera","Núcleo interno","Corteza"],ex:`Las placas se mueven sobre la <b>astenósfera</b>.`},
  {lvl:3,st:"Ondas sísmicas",p:`Las ondas S no atraviesan el núcleo externo de la Tierra. ¿Qué indica esto?`,o:["Que el núcleo externo es líquido","Que el núcleo externo es sólido","Que el núcleo externo está vacío","Que las ondas S son más rápidas"],ex:`Las ondas S no viajan por líquidos: el núcleo externo es <b>líquido</b>.`},
  {lvl:3,st:"Magnitud e intensidad",p:`Un terremoto se siente fuerte en una ciudad y débil en otra más lejana. ¿Qué cambia entre ambas ciudades?`,o:["La intensidad","La magnitud","El hipocentro","La energía liberada"],ex:`La magnitud es una; la <b>intensidad</b> depende del lugar.`}
 ],
 guias:[]},

{id:"circuitos",eje:"E",n:11,name:"Corriente, ley de Ohm y circuitos",inv:5,range:"3–5",mid:4,level:"siempre",
 intro:`Corriente, voltaje y resistencia, y cómo se comportan los circuitos en serie, en paralelo y mixtos.`,
 partes:[
  {t:"Corriente, voltaje y resistencia",body:`<ul class="steps"><li><b>Corriente (I):</b> flujo de cargas por un conductor, en amperes (A). En corriente continua las cargas fluyen en un solo sentido</li><li><b>Voltaje o diferencia de potencial (V):</b> la "fuerza" que empuja las cargas, en volts (V). La da una pila o batería</li><li><b>Resistencia (R):</b> oposición al paso de corriente, en ohm (Ω)</li></ul>
  <p class="key">Ley de Ohm: V = I · R</p>
  ${EX(`Una ampolleta de 6 Ω conectada a 12 V: I = ${F('12','6')} = 2 A`)}`},
  {t:"Circuito en serie",body:`<p>Las resistencias van una tras otra, en un solo camino.</p>
  <ul class="steps"><li>R<sub>eq</sub> = R₁ + R₂ + …</li><li>La <b>corriente es la misma</b> en todas</li><li>El voltaje se reparte</li><li>Si una se corta, se apagan todas</li></ul>
  ${EX(`R₁ = 2 Ω y R₂ = 4 Ω en serie con 12 V: R<sub>eq</sub> = 6 Ω, I = 2 A. Voltajes: 2 · 2 = 4 V y 2 · 4 = 8 V (suman 12)`)}`},
  {t:"Circuito en paralelo",body:`<p>Cada resistencia está en su propia rama.</p>
  <ul class="steps"><li>${F('1','R<sub>eq</sub>')} = ${F('1','R₁')} + ${F('1','R₂')} + …</li><li>El <b>voltaje es el mismo</b> en todas</li><li>La corriente se reparte entre las ramas</li><li>R<sub>eq</sub> es menor que la menor de las resistencias</li><li>Si una se corta, las demás siguen funcionando (así es la instalación de una casa)</li></ul>
  ${EX(`Dos resistencias de 6 Ω en paralelo: ${F('1','R')} = ${F('1','6')} + ${F('1','6')} = ${F('1','3')} → R<sub>eq</sub> = 3 Ω`)}
  ${EX(`R₁ = 3 Ω y R₂ = 6 Ω en paralelo: R<sub>eq</sub> = ${F('3 · 6','3 + 6')} = 2 Ω`)}`},
  {t:"Circuitos mixtos",body:`<p>Resuelve por partes: primero las que están en paralelo (o en serie) entre sí, reemplázalas por su equivalente y sigue.</p>
  ${EX(`Una de 4 Ω en serie con dos de 6 Ω en paralelo: las paralelas dan 3 Ω; total 4 + 3 = 7 Ω`)}`}
 ],
 formulas:[[`V = I · R`,"Ohm"],[`Serie: R = R₁ + R₂ · misma I`,""],[`Paralelo: ${F('1','R')} = ${F('1','R₁')} + ${F('1','R₂')} · mismo V`,""],[`Dos en paralelo: R = ${F('R₁ · R₂','R₁ + R₂')}`,""]],
 truco:"Serie: sumas y comparten corriente. Paralelo: el equivalente es más chico y comparten voltaje.",
 errores:[{bad:"En paralelo se suman las resistencias",good:"se suman los inversos",why:"El equivalente en paralelo es menor."},{bad:"En serie la corriente se reparte",good:"es la misma en todo el circuito",why:"Hay un solo camino."}],
 qs:[
  {lvl:1,st:"Ohm",p:`Una ampolleta de 6 Ω se conecta a 12 V. ¿Qué corriente circula?`,o:["2 A","72 A","0,5 A","18 A"],ex:`I = ${F('V','R')} = ${F('12','6')} = <b>2 A</b>.`},
  {lvl:1,st:"Serie",p:`¿Cuál es la resistencia equivalente de tres resistencias de 2 Ω, 3 Ω y 5 Ω conectadas en serie?`,o:["10 Ω","30 Ω","1 Ω",F('1','10')+" Ω"],ex:`En serie se suman: <b>10 Ω</b>.`},
  {lvl:2,st:"Paralelo",p:`¿Cuál es la resistencia equivalente de dos resistencias de 6 Ω conectadas en paralelo?`,o:["3 Ω","12 Ω","6 Ω","36 Ω"],ex:`${F('6 · 6','6 + 6')} = <b>3 Ω</b>.`},
  {lvl:2,st:"Serie",p:`En un circuito en serie con R₁ = 2 Ω y R₂ = 4 Ω conectado a 12 V, ¿cuál es el voltaje en R₂?`,o:["8 V","4 V","12 V","6 V"],ex:`I = 12 ÷ 6 = 2 A. V₂ = 2 · 4 = <b>8 V</b>.`},
  {lvl:3,st:"Casa",p:`¿Por qué los aparatos de una casa se conectan en paralelo?`,o:["Para que reciban igual voltaje y funcionen por separado","Para que por todos circule exactamente la misma corriente","Para aumentar la resistencia total de la instalación","Para que al apagar uno se apaguen también los demás"],ex:`En paralelo cada uno tiene <b>el mismo voltaje</b> y si uno falla los demás siguen.`},
  {lvl:3,st:"Mixto",p:`Una resistencia de 4 Ω está en serie con un grupo de dos resistencias de 6 Ω en paralelo. ¿Cuál es la resistencia total?`,o:["7 Ω","16 Ω","10 Ω","2,4 Ω"],ex:`Paralelo: 3 Ω. Total: 4 + 3 = <b>7 Ω</b>.`}
 ],
 guias:[]},

{id:"potencia",eje:"E",n:12,name:"Potencia, energía eléctrica y el hogar",inv:4,range:"3–4",mid:3.5,level:"frecuente",
 intro:`Cuánta energía consumen los aparatos, cómo se calcula la cuenta de la luz, qué es la eficiencia y para qué sirven las partes de una instalación eléctrica.`,
 partes:[
  {t:"Potencia eléctrica",body:`<p>Es la energía que usa un aparato por segundo, en watts (W).</p>
  <p class="key">P = V · I</p>
  <p>Combinando con la ley de Ohm: P = I² · R = ${F('V²','R')}.</p>
  ${EX(`Un hervidor conectado a 220 V por el que circulan 10 A tiene una potencia de 2.200 W`)}`},
  {t:"Energía consumida",body:`<p class="key">E = P · t</p>
  <p>En las cuentas de luz se mide en <b>kilowatt-hora (kWh)</b>: la energía de 1.000 W funcionando 1 hora.</p>
  ${EX(`Un hervidor de 2.000 W (2 kW) usado 6 minutos (0,1 h): 2 · 0,1 = 0,2 kWh. Si el kWh cuesta $200, ese uso cuesta $40`)}
  ${EX(`Una ampolleta de 10 W encendida 5 horas al día durante 30 días: 10 · 5 · 30 = 1.500 Wh = 1,5 kWh`)}`},
  {t:"Eficiencia",body:`<p class="key">Eficiencia = ${F('energía útil','energía consumida')} · 100%</p>
  <p>Parte de la energía siempre se pierde, casi siempre como calor.</p>
  ${EX(`Una ampolleta LED que da la misma luz que una incandescente gastando mucho menos es más eficiente: la incandescente pierde la mayor parte de la energía como calor`)}`},
  {t:"Instalación eléctrica domiciliaria",body:`<ul class="steps"><li>En Chile la red domiciliaria es de <b>220 V</b> (corriente alterna de 50 Hz)</li><li><b>Medidor:</b> registra la energía consumida en kWh</li><li><b>Tablero</b> con <b>automáticos</b> (disyuntores): cortan la corriente si hay sobrecarga o cortocircuito, para evitar incendios</li><li><b>Protector diferencial:</b> corta si detecta una fuga de corriente, por ejemplo hacia una persona. Protege a las personas</li><li><b>Conexión a tierra:</b> desvía la corriente de fuga hacia el suelo</li><li>Los enchufes están conectados <b>en paralelo</b></li></ul>
  ${EX(`Conectar muchos aparatos de alta potencia en un mismo enchufe aumenta la corriente total: el automático se baja para proteger los cables`)}`}
 ],
 formulas:[[`P = V · I = I² · R`,"watts"],[`E = P · t`,"kWh = kW · h"],[`Eficiencia = ${F('útil','consumida')} · 100%`,""]],
 truco:"Para la cuenta de luz: pasa los watts a kW (divide por 1.000) y los minutos a horas (divide por 60).",
 errores:[{bad:"kWh es una unidad de potencia",good:"es de energía",why:"Es potencia por tiempo."},{bad:"El automático protege a las personas de la electrocución",good:"eso lo hace el diferencial",why:"El automático protege la instalación de sobrecargas."}],
 qs:[
  {lvl:1,st:"Potencia",p:`Un aparato funciona a 220 V y circulan por él 5 A. ¿Cuál es su potencia?`,o:["1.100 W","44 W","225 W","215 W"],ex:`P = 220 · 5 = <b>1.100 W</b>.`},
  {lvl:1,st:"Energía",p:`Un hervidor de 2.000 W se usa durante 6 minutos. ¿Cuánta energía consume?`,o:["0,2 kWh","12 kWh","2 kWh","0,02 kWh"],ex:`2 kW · 0,1 h = <b>0,2 kWh</b>.`},
  {lvl:2,st:"Costo",p:`Una ampolleta de 10 W está encendida 5 horas diarias durante 30 días. Si el kWh cuesta $200, ¿cuánto cuesta ese consumo?`,o:["$300","$3.000","$1.500","$30"],ex:`10 · 5 · 30 = 1.500 Wh = 1,5 kWh. 1,5 · 200 = <b>$300</b>.`},
  {lvl:2,st:"Eficiencia",p:`Un motor consume 500 J de energía eléctrica y entrega 400 J de energía útil. ¿Cuál es su eficiencia?`,o:["80%","20%","125%","40%"],ex:`${F('400','500')} = 0,8 = <b>80%</b>.`},
  {lvl:3,st:"Seguridad",p:`¿Qué dispositivo de una instalación domiciliaria corta la corriente cuando detecta una fuga, protegiendo a las personas?`,o:["El protector diferencial","El medidor de consumo eléctrico","El enchufe de la pared","El interruptor de la luz"],ex:`El <b>diferencial</b> detecta fugas; el automático protege de sobrecargas.`},
  {lvl:3,st:"Ampolletas",p:`Una ampolleta LED de 9 W ilumina igual que una incandescente de 60 W. ¿Qué se puede concluir?`,o:["La LED es más eficiente: pierde menos energía como calor","La incandescente es más eficiente, porque usa más potencia","Ambas son igual de eficientes, porque iluminan lo mismo","La LED consume más energía para entregar la misma luz"],ex:`Misma luz con mucha menos energía: <b>más eficiente</b>.`}
 ],
 guias:[]},

C.habilidades("K",13,`Para estudiar de qué depende el período de un péndulo, se cambia el largo del hilo (independiente) y se mide el tiempo de cada oscilación (dependiente), manteniendo la misma masa y el mismo ángulo de soltado (controladas)`)
);
})();
