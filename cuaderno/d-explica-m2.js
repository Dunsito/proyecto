/* M2: explicación ampliada. Cada texto se agrega al final de la parte correspondiente (mismo orden que en d-m2a.js / d-m2b.js):
   un ejemplo resuelto paso a paso al estilo PAES y la trampa típica. Clave: "m2:<id del tema>". */
window.EXPLICA = window.EXPLICA || {};
(function(){
const PP=(e,pasos,r)=>`<div class="ex"><span class="ex-l">paso a paso</span><p><b>${e}</b></p><ol class="steps">${pasos.map(s=>`<li>${s}</li>`).join("")}</ol>${r?`<p>Respuesta: <b>${r}</b></p>`:""}</div>`;
const OJO=x=>`<p class="key"><b>Ojo:</b> ${x}</p>`;
Object.assign(window.EXPLICA,{

"m2:reales":[
`${ST("Cómo reconocerlo rápido")}
<p>Pregúntate: ¿puedo escribirlo como una fracción de enteros? Si es un decimal que termina o que se repite, sí. Si es una raíz que no da exacta, o π, no.</p>
${PP("¿Cuál de estos números es racional: √18, π/2, 0,333…, √7?",["√18 = 3√2: no es exacta → irracional","π/2: π es irracional, dividido por 2 sigue siéndolo","0,333… = 1/3 → racional","√7: 7 no es cuadrado perfecto → irracional"],"0,333…")}
${OJO("√(4/9) = 2/3 es racional: si el número de adentro (o arriba y abajo de la fracción) es cuadrado perfecto, la raíz es exacta.")}`,
`${PP("¿Qué tipo de número es (2 + √3)(2 − √3)?",["Es suma por diferencia: a² − b²","2² − (√3)² = 4 − 3","= 1"],"racional (vale 1)")}
<p>La PAES usa mucho esta idea: multiplicar por el "conjugado" hace desaparecer la raíz. Por eso también sirve para racionalizar.</p>
${OJO("(√3 + 1)² NO es 3 + 1. Es un cuadrado de binomio: 3 + 2√3 + 1 = 4 + 2√3, que es irracional.")}`,
`${PP("Ordena de menor a mayor: a = 3√5, b = 5√2, c = 7",["Mete los números dentro de la raíz: a = √(9·5) = √45","b = √(25·2) = √50","c = √49","Compara los de adentro: 45 &lt; 49 &lt; 50"],"a &lt; c &lt; b")}
${PP(`Racionaliza ${F('6','√3')}`,[`Multiplica arriba y abajo por √3: ${F('6√3','3')}`,"Simplifica 6 con 3"],"2√3")}
${OJO("para racionalizar a − √b se multiplica por a + √b (el conjugado), no por √b.")}`
],

"m2:financiera":[
`${PP("Un capital de $400.000 se deposita al 6% anual simple. ¿Cuánto hay después de 5 años?",["Pasa la tasa a decimal: 6% = 0,06","Interés de un año: 400.000 · 0,06 = 24.000","En 5 años: 24.000 · 5 = 120.000","Monto: 400.000 + 120.000"],"$520.000")}
<p>Con interés simple el dinero crece en línea recta: cada año suma lo mismo. Es una función lineal del tiempo.</p>
${OJO("si la tasa es mensual y el tiempo está en años, primero pasa todo a la misma unidad (3 años = 36 meses).")}`,
`${PP("¿Cuánto hay tras 3 años si se depositan $200.000 al 10% anual compuesto?",["Factor de cada año: 1 + 0,10 = 1,1","Tres años: 1,1³ = 1,331","Monto: 200.000 · 1,331"],"$266.200")}
<p>Compara: con interés simple serían 200.000 · (1 + 0,1 · 3) = $260.000. La diferencia ($6.200) son los "intereses de los intereses".</p>
${OJO("el exponente es la cantidad de períodos, no la tasa. C · 1,1³ es correcto; C · 1,3 sería interés simple.")}`,
`${PP("Un celular cuesta $300.000 al contado o 12 cuotas de $30.000. ¿Qué porcentaje más se paga en cuotas?",["Total en cuotas: 12 · 30.000 = 360.000","Diferencia: 360.000 − 300.000 = 60.000","Porcentaje sobre el precio contado: 60.000 / 300.000 = 0,2"],"20% más")}
<p>Las preguntas de créditos casi siempre se resuelven igual: calcula el total pagado, réstale lo pedido y compara.</p>
${OJO("el porcentaje se calcula sobre el precio original (contado), no sobre el total pagado.")}`,
`${PP("En una progresión aritmética a₁ = 5 y a₆ = 30. ¿Cuánto vale d?",["Usa aₙ = a₁ + (n − 1)d con n = 6","30 = 5 + 5d","5d = 25"],"d = 5")}
${PP("¿Cuánto suman los 10 primeros términos de 2, 5, 8, …?",["d = 3, a₁₀ = 2 + 9 · 3 = 29","S₁₀ = 10 · (2 + 29) / 2 = 10 · 31 / 2"],"155")}
<p>Para distinguirlas: si entre términos consecutivos la <b>resta</b> es constante, es aritmética; si el <b>cociente</b> es constante, es geométrica.</p>
${OJO("en la geométrica el exponente es n − 1: el primer término no se multiplica por la razón.")}`
],

"m2:logaritmos":[
`${PP("Calcula log₄ 64 + log₅ (1/25)",["log₄ 64: ¿4 elevado a qué da 64? 4³ = 64 → 3","log₅ (1/25): 1/25 = 5⁻² → −2","Suma: 3 + (−2)"],"1")}
<p>Truco para leerlo: "log base b de a" es la pregunta "¿a qué exponente elevo b para obtener a?".</p>
${OJO("el logaritmo puede ser negativo o cero (log 0,01 = −2, log 1 = 0), pero lo de adentro siempre debe ser positivo.")}`,
`${PP("Simplifica log 50 + log 2",["Producto: log(50 · 2) = log 100","10² = 100"],"2")}
${PP("Escribe log(x³ · y / z) separado",["Producto y cociente: log x³ + log y − log z","Potencia: el 3 baja"],"3 log x + log y − log z")}
${OJO("(log a)² no es 2 log a. La propiedad baja el exponente solo cuando eleva a lo de adentro: log(a²) = 2 log a.")}`,
`${PP("Si log 2 ≈ 0,3 y log 3 ≈ 0,48, ¿cuánto es log 18?",["Descompón: 18 = 2 · 9 = 2 · 3²","log 18 = log 2 + 2 log 3","≈ 0,3 + 0,96"],"≈ 1,26")}
${PP("Con los mismos datos, ¿cuánto es log 1,5?",["1,5 = 3/2","log 3 − log 2 ≈ 0,48 − 0,3"],"≈ 0,18")}
${OJO("log 5 se saca como log(10/2) = 1 − log 2. Es un clásico porque 5 no se puede escribir con 2 y 3 multiplicando.")}`,
`${PP("Resuelve 4ˣ = 8",["Escribe ambos como potencias de 2: (2²)ˣ = 2³","2²ˣ = 2³ → 2x = 3"],"x = 3/2")}
${PP("Resuelve log₃ x + log₃ (x − 8) = 2",["Junta: log₃[x(x − 8)] = 2","Pasa a potencia: x(x − 8) = 9 → x² − 8x − 9 = 0","Factoriza: (x − 9)(x + 1) = 0 → x = 9 o x = −1","Revisa: x = −1 deja log₃(−1), que no existe"],"x = 9")}
${OJO("en ecuaciones logarítmicas siempre comprueba la respuesta: las que dejan un logaritmo de algo negativo o cero se descartan.")}`
],

"m2:rectas":[
`${PP("Encuentra la ecuación de la recta que pasa por (1, 2) y (3, 8)",["Pendiente: m = (8 − 2)/(3 − 1) = 6/2 = 3","Punto-pendiente con (1, 2): y − 2 = 3(x − 1)","Despeja: y = 3x − 3 + 2"],"y = 3x − 1")}
<p>La pendiente dice cuánto sube y por cada 1 que avanza x. Positiva: la recta sube; negativa: baja; cero: horizontal.</p>
${OJO("en la forma general ax + by + c = 0 la pendiente es −a/b, con el signo menos. En 2x + 3y − 6 = 0, m = −2/3.")}`,
`${PP("¿Qué valor debe tener k para que y = (k − 1)x + 4 sea paralela a y = 5x − 2?",["Paralelas: igual pendiente","k − 1 = 5"],"k = 6")}
${PP("¿Y para que sea perpendicular?",["Perpendiculares: m₁ · m₂ = −1","(k − 1) · 5 = −1 → k − 1 = −1/5"],"k = 4/5")}
${OJO("la recta vertical x = 3 no tiene pendiente (no se puede escribir como y = mx + n); es perpendicular a cualquier recta horizontal y = c.")}`,
`${PP("¿Para qué valor de a el sistema 2x + ay = 4 y 4x + 6y = 1 no tiene solución?",["Sin solución: rectas paralelas, 2/4 = a/6 ≠ 4/1","2/4 = a/6 → a = 3","Revisa: 4/1 = 4 es distinto de 1/2 ✓"],"a = 3")}
<p>Lo que se compara son las razones de los coeficientes. Si x e y van en la misma proporción, las rectas tienen la misma pendiente.</p>
${OJO("si además los términos libres están en la misma proporción, las rectas son la misma: infinitas soluciones, no ninguna.")}`,
`${PP("¿Dónde se cortan 3x + y = 7 y x − y = 1?",["Suma las ecuaciones (se va la y): 4x = 8 → x = 2","Reemplaza en x − y = 1: 2 − y = 1 → y = 1"],"(2, 1)")}
<p>Para comprobar, reemplaza el punto en las <b>dos</b> ecuaciones: 3·2 + 1 = 7 ✓ y 2 − 1 = 1 ✓.</p>
${OJO("muchas alternativas cumplen una sola de las ecuaciones. El punto de corte tiene que cumplir ambas.")}`
],

"m2:funciones":[
`${PP("¿Cuál es la imagen de −3 en f(x) = −2x² y en g(x) = −2x³?",["f(−3) = −2 · (−3)² = −2 · 9 = −18","g(−3) = −2 · (−3)³ = −2 · (−27) = 54"],"f(−3) = −18 y g(−3) = 54")}
<p>Con exponente par, el signo de x se pierde; con exponente impar, se conserva. Por eso x² y x⁴ tienen forma de U y x³ cruza del tercer al primer cuadrante.</p>
${OJO("−3² = −9 pero (−3)² = 9. Al evaluar, reemplaza x con paréntesis.")}`,
`${PP("Una población de bacterias es P(t) = 500 · 3ᵗ (t en horas). ¿Cuántas hay a las 2 horas y cada cuánto se triplican?",["P(0) = 500 · 1 = 500 (valor inicial)","P(2) = 500 · 9 = 4.500","La base 3 indica que cada hora se multiplica por 3"],"4.500; se triplican cada hora")}
<p>En a · bˣ: <b>a</b> es el valor inicial y <b>b</b> es el factor por cada unidad de tiempo. Si b = 1,05, crece 5% por período; si b = 0,8, baja 20%.</p>
${OJO("un crecimiento exponencial no es \"sumar lo mismo\": se multiplica, por eso al final crece mucho más rápido que una recta.")}`,
`${PP("¿Cuál es el dominio de f(x) = log₂(6 − 2x)?",["Lo de adentro debe ser positivo: 6 − 2x &gt; 0","6 &gt; 2x → x &lt; 3"],"x &lt; 3")}
${PP("¿Cuánto vale f(16) − f(2) si f(x) = log₂ x?",["log₂ 16 = 4","log₂ 2 = 1"],"3")}
${OJO("el gráfico de log x corta al eje X en x = 1, no en el origen, y nunca toca el eje Y.")}`,
`${PP("Un auto de $10.000.000 pierde el 20% de su valor cada año. ¿Qué expresión da su valor tras t años y cuánto vale a los 2 años?",["Si pierde 20%, conserva 80% → factor 0,8","V(t) = 10.000.000 · 0,8ᵗ","V(2) = 10.000.000 · 0,64"],"$6.400.000")}
<p>Para "se duplica cada 4 años" el exponente es t/4: P = P₀ · 2^(t/4). A los 4 años es 2¹, a los 8 años 2², y así.</p>
${OJO("perder 20% dos veces no es perder 40%: queda 0,8 · 0,8 = 0,64, o sea, pierde 36%.")}`
],

"m2:trigfun":[
`${PP("Pasa 150° a radianes y 5π/4 a grados",["150° · π/180 = 150π/180 = 5π/6","5π/4 · 180/π = 5 · 45°"],"5π/6 y 225°")}
<p>Ayuda pensar que π = media vuelta. Entonces π/2 es un cuarto de vuelta (90°) y 2π es la vuelta completa (360°).</p>
${OJO("cuando el ángulo aparece sin el símbolo °, está en radianes: sen(1) es el seno de 1 radián (unos 57°), no de 1 grado.")}`,
`${PP("¿Cuánto vale sen(450°)?",["Las funciones se repiten cada 360°","450° − 360° = 90°","sen 90° = 1"],"1")}
<p>Para recordar los signos: el seno es positivo arriba del eje X (entre 0° y 180°) y el coseno es positivo a la derecha del eje Y (entre −90° y 90°).</p>
${OJO("sen(x) nunca vale 2 ni −1,5. Si una alternativa da un seno o coseno fuera de [−1, 1], está mala.")}`,
`${PP("Para f(x) = −2 cos(4x) + 3, encuentra amplitud, período, máximo y mínimo",["Amplitud = |−2| = 2 (el signo menos solo voltea la curva)","Período = 2π/4 = π/2","Máximo = 3 + 2 = 5; mínimo = 3 − 2 = 1"],"amplitud 2, período π/2, recorrido [1, 5]")}
${OJO("un B más grande hace el período más corto: la función se repite más rápido. sen(2x) se repite cada π, no cada 4π.")}`,
`${PP("La marea en un puerto es h(t) = 3 + 2 sen(πt/6), con t en horas. ¿Cuál es la altura máxima y cada cuántas horas se repite?",["El seno vale como máximo 1: h = 3 + 2 = 5 m","Período = 2π / (π/6) = 12 horas"],"5 m; cada 12 horas")}
<p>En los modelos, el número sumado (D) es el nivel medio, la amplitud es cuánto sube y baja, y el período es la duración de un ciclo completo.</p>
${OJO("el mínimo se da cuando el seno vale −1: h = 3 − 2 = 1 m. No confundas el mínimo con 0.")}`
],

"m2:trigrazones":[
`${PP("En un triángulo rectángulo los catetos miden 5 y 12. Si α está frente al cateto 5, ¿cuánto valen sen α y cos α?",["Hipotenusa con Pitágoras: √(25 + 144) = √169 = 13","sen α = opuesto/hipotenusa = 5/13","cos α = adyacente/hipotenusa = 12/13"],"sen α = 5/13 y cos α = 12/13")}
<p>Para recordar: <b>SOH-CAH-TOA</b> (Seno = Opuesto/Hipotenusa, Coseno = Adyacente/Hipotenusa, Tangente = Opuesto/Adyacente).</p>
${OJO("seno y coseno de un ángulo agudo siempre dan entre 0 y 1, porque la hipotenusa es el lado más largo. La tangente sí puede ser mayor que 1.")}`,
`${PP("Calcula 2 sen 30° + cos 60° · tan 45°",["sen 30° = 1/2 → 2 · 1/2 = 1","cos 60° · tan 45° = 1/2 · 1 = 1/2","1 + 1/2"],"3/2")}
<p>Los valores salen de dos triángulos: el de 45° es medio cuadrado (lados 1, 1, √2) y el de 30°–60° es medio triángulo equilátero (lados 1, √3, 2).</p>
${OJO("sen 60° = √3/2 y no 1/2. Si dudas, recuerda que el seno crece con el ángulo: sen 30° &lt; sen 45° &lt; sen 60°.")}`,
`${PP("Un avión despega con un ángulo de 30° y recorre 2.000 m en línea recta. ¿A qué altura está?",["Recorrido = hipotenusa; altura = cateto opuesto al ángulo","sen 30° = h / 2.000","h = 2.000 · 1/2"],"1.000 m")}
${PP("Desde lo alto de un faro de 40 m se ve un bote con ángulo de depresión de 45°. ¿A qué distancia del faro está?",["El ángulo de depresión es igual al de elevación desde el bote","tan 45° = 40 / d → 1 = 40 / d"],"40 m")}
${OJO("ángulo de elevación = mirando hacia arriba desde el suelo; ángulo de depresión = mirando hacia abajo desde arriba. Ambos se miden desde la horizontal.")}`,
`${PP("Si cos α = 0,6 y α es agudo, ¿cuánto vale tan α?",["sen² α = 1 − 0,36 = 0,64 → sen α = 0,8","tan α = sen α / cos α = 0,8 / 0,6"],"4/3")}
<p>Otra forma: dibuja un triángulo con adyacente 3 e hipotenusa 5 (porque 0,6 = 3/5). El opuesto es 4 y tan α = 4/3.</p>
${OJO("sen² α significa (sen α)², no sen(α²).")}`
],

"m2:homotecia":[
`${PP("Con centro O y razón 3, un punto P está a 4 cm de O. ¿A qué distancia de O queda P' y a qué distancia de P?",["OP' = 3 · 4 = 12 cm","P y P' están en la misma recta y del mismo lado (k positivo)","PP' = 12 − 4 = 8 cm"],"12 cm de O y 8 cm de P")}
<p>La homotecia es como una fotocopia ampliada o reducida desde un punto fijo: las líneas que unen cada punto con su imagen se juntan todas en el centro.</p>
${OJO("la figura imagen tiene los mismos ángulos que la original; lo único que cambia son las longitudes (y la posición).")}`,
`${PP("Un triángulo de lados 4, 6 y 8 se transforma con k = −1/2. ¿Cuánto miden los lados de la imagen y cómo queda?",["Las longitudes se multiplican por |k| = 1/2","4 → 2, 6 → 3, 8 → 4","k negativo: queda al otro lado del centro, girado en 180°"],"2, 3 y 4, invertido")}
${OJO("con k negativo las medidas se calculan con el valor absoluto. Un lado nunca mide un número negativo.")}`,
`${PP("El triángulo A(1, 2), B(3, 0), C(0, −1) se transforma con centro en el origen y k = −2. ¿Cuáles son los vértices de la imagen?",["Multiplica cada coordenada por −2","A' = (−2, −4), B' = (−6, 0), C' = (0, 2)"],"(−2, −4), (−6, 0), (0, 2)")}
${PP("¿Cuál es la razón si P(4, 6) se transforma en P'(2, 3) con centro en el origen?",["Cada coordenada quedó a la mitad: 2 = k · 4"],"k = 1/2")}
${OJO("la fórmula (kx, ky) sirve solo con centro en el origen. Con otro centro, usa P' = C + k(P − C).")}`,
`${PP("Un rectángulo de 3 cm × 5 cm se transforma con k = 3. ¿Cuál es el área de la imagen?",["Área original: 15 cm²","El área se multiplica por k² = 9","15 · 9"],"135 cm²")}
${PP("Si la imagen de un cuadrado tiene un área 4 veces mayor, ¿cuánto vale |k|?",["k² = 4"],"|k| = 2")}
${OJO("triplicar los lados no triplica el área: la multiplica por 9. Y el volumen de un cuerpo se multiplicaría por 27.")}`
],

"m2:circunferencia":[
`${PP("En una circunferencia, el ángulo del centro AOB mide 110°. ¿Cuánto mide un ángulo inscrito ACB que abarca el mismo arco?",["El arco AB mide 110° (igual que el del centro)","El inscrito mide la mitad del arco"],"55°")}
<p>Todos los ángulos inscritos que abarcan el mismo arco miden lo mismo, aunque su vértice esté en distintos puntos de la circunferencia.</p>
${OJO("un triángulo inscrito con un lado igual al diámetro siempre es rectángulo: el ángulo opuesto al diámetro mide 90°.")}`,
`${PP("Dos cuerdas se cortan dentro de una circunferencia. Los arcos que abarcan el ángulo y su opuesto miden 70° y 130°. ¿Cuánto mide el ángulo?",["Ángulo interior = semisuma de los arcos","(70 + 130) / 2 = 200 / 2"],"100°")}
<p>Para recordar: ángulo <b>inter</b>ior → se <b>suman</b> los arcos; ángulo <b>ex</b>terior → se <b>restan</b>. Y en los dos casos se divide por 2.</p>
${OJO("en el ángulo exterior se resta el arco grande menos el chico (el que queda más cerca del vértice es el chico).")}`,
`${PP("Desde un punto P exterior se traza una tangente PT y una secante que corta en A y B, con PA = 3 y AB = 9. ¿Cuánto mide PT?",["PB es la secante completa: PA + AB = 3 + 9 = 12","PT² = PA · PB = 3 · 12 = 36"],"PT = 6")}
${OJO("en las secantes se multiplica el segmento exterior por la secante COMPLETA (desde P hasta el segundo punto), no por la parte de adentro.")}`,
`${PP("Una pizza de radio 15 cm se corta en 8 trozos iguales. ¿Cuál es el área de un trozo y el largo de su borde curvo?",["Cada trozo tiene un ángulo de 360° / 8 = 45° → es 1/8 del círculo","Área: πr²/8 = 225π/8 cm²","Arco: 2πr/8 = 30π/8 = 15π/4 cm"],"225π/8 cm² y 15π/4 cm")}
${OJO("el área del sector usa r² y el arco usa r (sin elevar). Confundirlas es el error más común.")}`
],

"m2:esfera":[
`${PP("Se corta una esfera de radio 10 cm por un plano a 6 cm del centro. ¿Cuál es el radio del círculo que se forma?",["Se forma un triángulo rectángulo: radio de la esfera (hipotenusa) = 10, distancia al centro = 6","r² = 10² − 6² = 100 − 36 = 64"],"8 cm")}
<p>Los cortes que pasan por el centro dan los círculos más grandes (círculos máximos). Mientras más lejos del centro, más chico el círculo.</p>
${OJO("el diámetro es el doble del radio. Si te dan el diámetro, divide por 2 antes de usar las fórmulas.")}`,
`${PP("¿Cuánta tela se necesita para forrar una pelota de 14 cm de diámetro? (usa π ≈ 3,14)",["Radio = 7 cm","A = 4πr² = 4 · 3,14 · 49","= 615,44"],"≈ 615 cm²")}
${OJO("el área es 4πr² (cuatro círculos), no 2πr² ni πr².")}`,
`${PP("¿Cuántas bolitas de radio 1 cm se pueden fundir de una esfera de metal de radio 3 cm?",["Volumen grande: 4/3 π · 27 = 36π","Volumen de una bolita: 4/3 π · 1 = 4π/3","36π ÷ (4π/3) = 36 · 3/4"],"27 bolitas")}
<p>Fíjate que 27 = 3³: al dividir el radio por 3, el volumen se divide por 27.</p>
${OJO("en el volumen el radio va al cubo. Si el radio se duplica, el volumen se multiplica por 8, no por 2.")}`,
`${PP("Tres pelotas de radio 3 cm caben justas en un tubo cilíndrico. ¿Qué volumen del tubo queda vacío?",["Cilindro: radio 3, altura 3 · 6 = 18 → π · 9 · 18 = 162π","Pelotas: 3 · (4/3)π · 27 = 108π","Vacío: 162π − 108π"],"54π cm³")}
${OJO("la altura del cilindro es la suma de los diámetros (6 cm por pelota), no de los radios.")}`
],

"m2:dispersion":[
`${PP("Dos jugadores anotaron estos puntos en 4 partidos. A: 10, 10, 10, 10. B: 2, 18, 5, 15. ¿Cuál es más regular?",["Ambos promedian 10","A: rango 0 (todos iguales)","B: rango 18 − 2 = 16"],"A, porque sus datos no se dispersan")}
<p>Las medidas de tendencia central (promedio, mediana, moda) dicen dónde está el centro. Las de dispersión dicen qué tan juntos o separados están los datos de ese centro.</p>
${OJO("un rango grande puede deberse a un solo dato extremo; por eso la desviación estándar describe mejor al grupo completo.")}`,
`${PP("Calcula la desviación estándar de 3, 5, 7, 9",["Promedio: 24 / 4 = 6","Desvíos: −3, −1, 1, 3","Cuadrados: 9, 1, 1, 9 → suma 20","Varianza: 20 / 4 = 5"],"σ = √5 ≈ 2,24")}
${OJO("la suma de los desvíos siempre da 0 (los positivos y negativos se compensan). Por eso se elevan al cuadrado.")}`,
`${PP("Unas notas tienen promedio 5,0 y σ = 0,8. Si a cada nota se le multiplica por 2 y luego se le suma 1, ¿cuál es el nuevo promedio y la nueva σ?",["Promedio: 5,0 · 2 + 1 = 11","σ: solo afecta la multiplicación → 0,8 · 2 = 1,6"],"promedio 11 y σ = 1,6")}
${OJO("sumar una constante NO cambia la desviación estándar, pero multiplicar sí. La varianza se multiplica por el cuadrado (0,64 · 4 = 2,56).")}`,
`${PP("El curso A tiene promedio 5,8 y σ = 0,3; el B, promedio 5,8 y σ = 1,1. ¿Cuál afirmación es correcta?",["Mismo promedio: el centro es igual","σ menor en A: sus notas están más cerca de 5,8","En B es más probable encontrar notas muy bajas o muy altas"],"A es más homogéneo que B")}
${OJO("una σ mayor no significa mejores ni peores notas: solo que están más dispersas.")}`
],

"m2:condicional":[
`${PP("En un curso hay 18 mujeres y 12 hombres. 6 mujeres y 8 hombres usan lentes. Si se elige al azar a alguien que usa lentes, ¿cuál es la probabilidad de que sea mujer?",["La condición es \"usa lentes\": el total ahora son 6 + 8 = 14","De ellos, 6 son mujeres","P = 6/14"],"3/7")}
${OJO("P(mujer | lentes) y P(lentes | mujer) son distintas: la segunda es 6/18 = 1/3. Lo que va después de la barra es el nuevo total.")}`,
`${PP("P(A) = 0,5, P(B) = 0,6 y P(A ∩ B) = 0,3. Calcula P(A | B) y P(B | A)",["P(A | B) = 0,3 / 0,6 = 0,5","P(B | A) = 0,3 / 0,5 = 0,6"],"0,5 y 0,6")}
<p>En una tabla de doble entrada: busca la fila o columna de la condición, y divide la casilla de la intersección por el total de esa fila o columna.</p>
${OJO("se divide por la probabilidad de la condición (lo que está después de la barra), no por la del evento que preguntan.")}`,
`${PP("Una urna tiene 3 bolitas blancas y 2 negras. Se sacan 2 con reposición. ¿P(las dos negras)?",["Con reposición, la segunda extracción no depende de la primera","P = 2/5 · 2/5"],"4/25")}
${PP("¿Y sin reposición?",["Primera negra: 2/5","Segunda negra, sabiendo que ya salió una: 1/4","P = 2/5 · 1/4 = 2/20"],"1/10")}
${OJO("con reposición los eventos son independientes; sin reposición, cambian los totales en cada extracción.")}`,
`${PP("El 60% de los alumnos estudia y aprueba con probabilidad 0,9; el resto no estudia y aprueba con 0,3. ¿Qué probabilidad tiene un alumno al azar de aprobar?",["Camino 1 (estudia y aprueba): 0,6 · 0,9 = 0,54","Camino 2 (no estudia y aprueba): 0,4 · 0,3 = 0,12","Suma los caminos"],"0,66")}
${OJO("en un árbol se multiplica a lo largo de cada rama y se suman las ramas que llevan al resultado pedido.")}`
],

"m2:combinatoria":[
`${PP("¿Cuántas patentes distintas hay con 2 letras (de 26) seguidas de 3 dígitos (de 10), si se pueden repetir?",["Letras: 26 · 26 = 676","Dígitos: 10 · 10 · 10 = 1.000","Principio multiplicativo: 676 · 1.000"],"676.000")}
<p>El principio multiplicativo se usa cuando las decisiones se toman una tras otra y todas deben cumplirse ("esto Y aquello"). Si son caminos alternativos ("esto O aquello"), se suman.</p>
${OJO("5! = 120 crece muy rápido: 10! ya pasa los 3 millones. Simplifica los factoriales antes de multiplicar: 8!/6! = 8 · 7 = 56.")}`,
`${PP("¿De cuántas formas se pueden sentar 5 amigos en una fila si Ana y Beto deben ir juntos?",["Trata a Ana y Beto como un solo bloque: hay 4 \"elementos\" → 4! = 24","Dentro del bloque pueden ir Ana-Beto o Beto-Ana: 2","24 · 2"],"48")}
${PP("¿Cuántas palabras distintas (con o sin sentido) se forman con las letras de PAPA?",["4 letras: 4! = 24","P se repite 2 veces y A también: 2! · 2! = 4","24 / 4"],"6")}
${OJO("cuando hay letras repetidas, intercambiarlas no crea una palabra nueva; por eso se divide.")}`,
`${PP("De 10 libros se quieren llevar 4 de vacaciones. ¿De cuántas formas se pueden elegir?",["No importa el orden → combinación","C(10, 4) = (10 · 9 · 8 · 7) / (4 · 3 · 2 · 1)","= 5.040 / 24"],"210")}
<p>Pregunta clave: si cambio el orden de los elegidos, ¿cambia el resultado? Si cambia (podio, clave, cargos), es variación; si no cambia (grupo, comité, mano de cartas), es combinación.</p>
${OJO("C(n, r) = C(n, n − r): elegir 4 de 10 para llevar es lo mismo que elegir 6 para dejar.")}`,
`${PP("De 6 hombres y 4 mujeres se forma una comisión de 3. ¿De cuántas formas puede tener al menos una mujer?",["Total de comisiones: C(10, 3) = 120","Sin ninguna mujer (solo hombres): C(6, 3) = 20","Al menos una = total − ninguna = 120 − 20"],"100")}
${OJO("\"al menos uno\" casi siempre conviene calcularlo como el total menos el caso contrario (ninguno).")}`
],

"m2:modelos":[
`${PP("Un jugador acierta un penal con probabilidad 0,8. Si patea 4, ¿cuál es la probabilidad de que acierte exactamente 3?",["n = 4, k = 3, p = 0,8, q = 0,2","C(4, 3) = 4","P = 4 · 0,8³ · 0,2 = 4 · 0,512 · 0,2"],"0,4096")}
<p>Antes de usar la fórmula, revisa que se cumplan las condiciones: número fijo de intentos, solo dos resultados, la misma probabilidad en cada intento e intentos independientes.</p>
${OJO("sin el factor C(n, k) solo calculas UNA forma de ordenar los aciertos (por ejemplo, acierto-acierto-acierto-falla).")}`,
`${PP("Un examen tiene 40 preguntas con 5 alternativas. Si alguien responde todo al azar, ¿cuántas correctas se esperan y cuál es la desviación estándar?",["p = 1/5 = 0,2; q = 0,8","E = 40 · 0,2 = 8","σ = √(40 · 0,2 · 0,8) = √6,4 ≈ 2,53"],"8 correctas, σ ≈ 2,5")}
${OJO("el valor esperado es un promedio de largo plazo: puede no ser un resultado posible en un solo intento (por ejemplo, 2,5 caras).")}`,
`${PP("Los tiempos de un trayecto se distribuyen normal con μ = 40 min y σ = 5 min. ¿Qué porcentaje demora entre 35 y 50 minutos?",["35 está a 1σ bajo la media; 50 está a 2σ sobre la media","Entre μ − σ y μ: 68% / 2 = 34%","Entre μ y μ + 2σ: 95% / 2 = 47,5%","Suma: 34 + 47,5"],"81,5%")}
${OJO("la curva es simétrica: la mitad de cada porcentaje (68, 95, 99,7) queda a cada lado de la media.")}`,
`${PP("En una prueba con μ = 60 y σ = 8, ¿qué puntaje corresponde a z = −1,5?",["Despeja x de z = (x − μ)/σ: x = μ + z · σ","x = 60 + (−1,5) · 8 = 60 − 12"],"48")}
<p>z positivo: sobre el promedio; z negativo: bajo el promedio; z = 0: justo en el promedio.</p>
${OJO("para comparar dos resultados de pruebas distintas, compara sus z, no los puntajes directos.")}`
],

"m2:suficiencia":[
`${PP("Ejemplo completo: ¿Cuál es el área de un rectángulo? (1) Su perímetro es 20 cm. (2) Su largo es el cuádruple de su ancho.",["Solo (1): 2(l + a) = 20, pero hay muchos rectángulos (9 × 1, 6 × 4…) → no alcanza","Solo (2): l = 4a, pero no sé el tamaño → no alcanza","Juntas: 2(4a + a) = 20 → a = 2, l = 8 → área 16 ✓"],"C")}
<p>Memoriza bien el orden de las alternativas: en la prueba no conviene perder tiempo releyéndolas en cada pregunta.</p>`,
`${PP("¿Cuál es el valor de x + y? (1) x = 2y. (2) 3x + 3y = 12.",["Solo (1): una ecuación con dos incógnitas → muchos valores de x + y → no","Solo (2): divide por 3: x + y = 4 → ¡alcanza, aunque no sepas x ni y!","Ya hay una que alcanza sola; (1) no alcanza"],"B")}
${OJO("no siempre necesitas cada incógnita por separado: a veces la expresión que piden aparece entera.")}`,
`${PP("¿Cuánto vale n? (1) n es un número primo entre 10 y 16. (2) n es impar y múltiplo de 13.",["Solo (1): primos entre 10 y 16 → 11 y 13 → dos valores → no","Solo (2): 13, 39, 65… → infinitos → no","Juntas: el único que cumple ambas es 13 ✓"],"C")}
${OJO("antes de marcar E, prueba siempre juntar las dos afirmaciones; antes de marcar C, revisa bien que ninguna alcance sola.")}`,
`${PP("¿Es x positivo? (1) x² = 25. (2) x³ = 125.",["Solo (1): x = 5 o x = −5 → a veces sí, a veces no → no alcanza","Solo (2): x = 5 (la raíz cúbica es única) → siempre sí → alcanza"],"B")}
${OJO("en las de sí o no, \"siempre NO\" también alcanza: lo que no sirve es que la respuesta dependa del caso.")}`
]
});
})();
