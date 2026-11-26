/* Materia completa de fis: ver MATERIA en main.js. */
window.MATERIA = window.MATERIA || {};

/* ============ 1. ONDAS ============ */
Object.assign(window.MATERIA, {
"fis:ondas": {
add: [
`<h4>Cómo se clasifican las ondas</h4>
<table class="qtable"><tr><th>Según…</th><th>Tipos</th><th>Ejemplos</th></tr>
<tr><td>Si necesitan medio</td><td>Mecánicas / electromagnéticas</td><td>Sonido, olas, ondas sísmicas / luz, radio, microondas, rayos X</td></tr>
<tr><td>Dirección en que vibra el medio</td><td>Transversales / longitudinales</td><td>Cuerda de guitarra, luz, ondas S / sonido, resorte que se comprime, ondas P</td></tr>
<tr><td>Dimensiones en que avanzan</td><td>Unidimensionales / bidimensionales / tridimensionales</td><td>Cuerda / superficie del agua / sonido y luz en el aire</td></tr>
<tr><td>Duración</td><td>Pulso / onda periódica</td><td>Un solo golpe a una cuerda / una cuerda que se agita siempre con el mismo ritmo</td></tr></table>
<p>En una onda <b>longitudinal</b> (como el sonido) el medio se comprime y se estira: las zonas apretadas se llaman <b>compresiones</b> y las zonas sueltas, <b>rarefacciones</b> (o enrarecimientos). En una onda <b>transversal</b>, las partes más altas son <b>crestas</b> y las más bajas, <b>valles</b>.</p>
<p>Las olas del mar son un caso mixto: cada partícula de agua se mueve en pequeños círculos (sube, avanza, baja y retrocede), pero el agua no viaja hacia la playa con la onda.</p>
<p class="key"><b>Ojo:</b> lo que viaja es la <b>energía</b> (y la información). Las partículas del medio solo oscilan alrededor de su posición de equilibrio. Por eso un tsunami puede destruir una costa: transporta enormes cantidades de energía.</p>`,

`<h4>Leer una onda en un gráfico</h4>
<p>En la PAES las ondas casi siempre aparecen dibujadas. Hay dos tipos de gráfico y conviene distinguirlos de inmediato:</p>
<ul><li><b>Gráfico posición vertical (y) versus posición (x):</b> es como una "foto" de la cuerda en un instante. Aquí se leen la <b>amplitud</b> y la <b>longitud de onda</b>.</li>
<li><b>Gráfico posición vertical (y) versus tiempo (t):</b> muestra cómo se mueve <b>un solo punto</b> del medio a lo largo del tiempo. Aquí se leen la <b>amplitud</b> y el <b>período</b>.</li></ul>
<p>Ejemplo de "foto" de una cuerda, descrita en tabla:</p>
<table class="qtable"><tr><th>x (m)</th><td>0</td><td>0,5</td><td>1,0</td><td>1,5</td><td>2,0</td><td>2,5</td><td>3,0</td></tr><tr><th>y (cm)</th><td>0</td><td>3</td><td>0</td><td>−3</td><td>0</td><td>3</td><td>0</td></tr></table>
<p>La cresta está en x = 0,5 m y la siguiente en x = 2,5 m: <b>λ = 2 m</b>. La altura máxima desde el equilibrio es 3 cm: <b>A = 3 cm</b>.</p>
<p class="key"><b>Ojo:</b> la amplitud se mide desde la línea de equilibrio hasta la cresta, NO de cresta a valle (eso sería 6 cm, el doble). Y la distancia entre una cresta y el valle siguiente es λ/2, no λ.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un punto de una cuerda tarda 0,1 s en ir desde su posición más alta hasta su posición más baja. ¿Cuál es el período y la frecuencia?</b></p><ol class="steps"><li>De lo más alto a lo más bajo es media oscilación: 0,1 s = T/2.</li><li>T = 2 · 0,1 = 0,2 s.</li><li>f = 1/T = 1/0,2 = 5 Hz.</li></ol><p>Respuesta: <b>T = 0,2 s y f = 5 Hz</b></p></div>
<p>Unidades: 1 Hz = 1 oscilación por segundo = 1/s. También se usan kHz (1.000 Hz) y MHz (1.000.000 Hz).</p>`,

`<h4>Otras formas de la misma fórmula</h4>
<div class="formulas"><h4>Fórmulas</h4><ul><li>v = λ · f</li><li>v = λ / T (porque f = 1/T)</li><li>v = distancia / tiempo (la onda avanza con rapidez constante en un medio uniforme)</li></ul></div>
<h4>Rapidez del sonido en distintos medios (valores aproximados)</h4>
<table class="qtable"><tr><th>Medio</th><th>Rapidez del sonido</th></tr><tr><td>Aire a 20 °C</td><td>≈ 340 m/s</td></tr><tr><td>Agua</td><td>≈ 1.500 m/s</td></tr><tr><td>Acero</td><td>≈ 5.000 a 6.000 m/s</td></tr></table>
<p>En general el sonido va <b>más rápido en sólidos que en líquidos, y más rápido en líquidos que en gases</b>. En el aire, además, aumenta con la temperatura. La rapidez de una onda en una cuerda aumenta si la cuerda está <b>más tensa</b> y disminuye si la cuerda es más gruesa (más masa por metro).</p>
<h4>El eco y el sonar</h4>
<p>Si un sonido rebota y vuelve, recorre el camino <b>dos veces</b> (ida y vuelta). Por eso: distancia al obstáculo = v · t / 2.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una persona grita frente a un cerro y escucha el eco 1,5 s después. Si el sonido viaja a 340 m/s, ¿a qué distancia está el cerro?</b></p><ol class="steps"><li>Camino total (ida y vuelta): 340 · 1,5 = 510 m.</li><li>Solo ida: 510 / 2 = 255 m.</li></ol><p>Respuesta: <b>255 m</b></p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un barco emite un ultrasonido hacia el fondo del mar y lo recibe de vuelta 0,8 s después. En el agua el sonido viaja a 1.500 m/s. ¿Qué profundidad hay?</b></p><ol class="steps"><li>Ida y vuelta: 1.500 · 0,8 = 1.200 m.</li><li>Profundidad: 1.200 / 2 = 600 m.</li></ol><p>Respuesta: <b>600 m</b> (la alternativa trampa es 1.200 m, que olvida dividir por 2).</p></div>`
],
nuevas: [
{t:"Materia completa: el sonido, sus cualidades y la resonancia", body:`
<h4>1. Qué es el sonido</h4>
<p>El sonido es una <b>onda mecánica longitudinal</b>: se produce cuando algo vibra (una cuerda, las cuerdas vocales, la membrana de un parlante) y empuja el aire, formando compresiones y rarefacciones que viajan hasta nuestro oído. Necesita un medio: no se propaga en el vacío.</p>
<h4>2. Rango audible</h4>
<table class="qtable"><tr><th>Nombre</th><th>Frecuencia</th><th>Ejemplos</th></tr>
<tr><td>Infrasonido</td><td>menos de 20 Hz</td><td>Sismos, algunos sonidos de elefantes y ballenas</td></tr>
<tr><td>Sonido audible (humano)</td><td>de 20 Hz a 20.000 Hz</td><td>La voz, la música</td></tr>
<tr><td>Ultrasonido</td><td>más de 20.000 Hz</td><td>Ecografías, sonar, ecolocalización de murciélagos y delfines</td></tr></table>
<p>Con la edad se pierde la capacidad de oír las frecuencias más altas. Algunos animales, como perros y murciélagos, oyen ultrasonidos.</p>
<h4>3. Cualidades del sonido</h4>
<table class="qtable"><tr><th>Cualidad</th><th>Depende de…</th><th>Permite distinguir…</th></tr>
<tr><td><b>Intensidad</b> (volumen)</td><td>La <b>amplitud</b> (y la distancia a la fuente)</td><td>Sonidos fuertes y débiles</td></tr>
<tr><td><b>Tono</b> o altura</td><td>La <b>frecuencia</b></td><td>Agudos (frecuencia alta) y graves (frecuencia baja)</td></tr>
<tr><td><b>Timbre</b></td><td>La <b>forma</b> de la onda (la mezcla de frecuencias, llamadas armónicos)</td><td>Un piano de una guitarra tocando la misma nota</td></tr></table>
<p>El nivel de intensidad se mide en <b>decibeles (dB)</b>. Valores aproximados: 0 dB es el umbral de audición; una conversación, unos 60 dB; tráfico intenso, 80 a 90 dB; sobre 120 dB el sonido produce dolor. La escala no es lineal: <b>subir 10 dB significa multiplicar por 10 la intensidad</b>. Escuchar por mucho tiempo sonidos sobre unos 85 dB daña el oído de forma permanente.</p>
<h4>4. Cómo escuchamos</h4>
<p>El pabellón de la oreja recoge el sonido, que hace vibrar el <b>tímpano</b>. Tres huesecillos (martillo, yunque y estribo) amplifican esa vibración y la pasan al oído interno, donde la <b>cóclea</b> la transforma en impulsos nerviosos que llegan al cerebro.</p>
<h4>5. Resonancia</h4>
<p>Todo objeto tiene una o más <b>frecuencias naturales</b> en las que vibra con facilidad. Si recibe vibraciones con justo esa frecuencia, absorbe mucha energía y vibra con una amplitud cada vez mayor: eso es la <b>resonancia</b>.</p>
<ul><li>Una copa de cristal puede romperse si se canta una nota con su frecuencia natural.</li><li>La caja de una guitarra resuena y amplifica el sonido de las cuerdas.</li><li>Al columpiar a alguien, empujas con el ritmo del columpio y la amplitud crece.</li><li>Los ingenieros diseñan puentes y edificios para que el viento o los sismos no los hagan entrar en resonancia.</li></ul>
<h4>6. Ondas estacionarias en una cuerda</h4>
<p>Si una cuerda está fija en sus dos extremos (como en una guitarra), las ondas que van y vuelven se superponen y forman una <b>onda estacionaria</b>: hay puntos que no se mueven (<b>nodos</b>) y puntos que vibran al máximo (<b>antinodos</b>). La distancia entre dos nodos seguidos es <b>λ/2</b>.</p>
<p>En el modo más simple (fundamental), la cuerda de largo L forma media onda: λ = 2L. Por eso, en un instrumento de cuerda:</p>
<ul><li>Cuerda <b>más corta</b> (pisar un traste) → λ menor → frecuencia mayor → sonido <b>más agudo</b>.</li><li>Cuerda <b>más tensa</b> → la onda viaja más rápido → frecuencia mayor → <b>más agudo</b> (por eso se afina apretando las clavijas).</li><li>Cuerda <b>más gruesa</b> → onda más lenta → <b>más grave</b>.</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una cuerda de guitarra mide 0,65 m y vibra en su modo fundamental con una frecuencia de 200 Hz. ¿Con qué rapidez viajan las ondas por la cuerda?</b></p><ol class="steps"><li>Modo fundamental: λ = 2L = 2 · 0,65 = 1,3 m.</li><li>v = λ · f = 1,3 · 200 = 260 m/s.</li></ol><p>Respuesta: <b>260 m/s</b>. Ojo: el sonido que sale al aire tiene la misma frecuencia (200 Hz), pero viaja a 340 m/s, así que su λ en el aire es 340/200 = 1,7 m.</p></div>
<div class="formulas"><h4>Fórmulas</h4><ul><li>v = λ · f = λ / T</li><li>Eco: d = v · t / 2</li><li>Rango audible: 20 Hz a 20.000 Hz</li><li>+10 dB → intensidad × 10</li><li>Cuerda fija, modo fundamental: λ = 2L</li></ul></div>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. En una cubeta de ondas, un estudiante genera ondas con distintas frecuencias y mide su longitud de onda. Sus datos son:</b></p>
<table class="qtable"><tr><th>f (Hz)</th><td>2</td><td>4</td><td>5</td><td>8</td></tr><tr><th>λ (cm)</th><td>20</td><td>10</td><td>8</td><td>5</td></tr></table>
<p>¿Cuál(es) de las siguientes afirmaciones es (son) correcta(s)?<br>I. La rapidez de las ondas fue la misma en todos los casos.<br>II. La longitud de onda es directamente proporcional a la frecuencia.<br>III. Si la frecuencia fuera 10 Hz, la longitud de onda sería 4 cm.</p>
<ol class="steps"><li>Calculo v = λ · f en cada fila: 2 · 20 = 40; 4 · 10 = 40; 5 · 8 = 40; 8 · 5 = 40 cm/s. Siempre 40 cm/s: I es correcta.</li><li>Cuando f aumenta, λ disminuye: es <b>inversamente</b> proporcional. II es incorrecta.</li><li>λ = 40 / 10 = 4 cm. III es correcta.</li></ol><p>Respuesta: <b>solo I y III</b>. La rapidez la fija el medio (el agua de la cubeta), no la frecuencia.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. La tabla describe la forma de una cuerda en un instante, mientras pasa por ella una onda generada con una frecuencia de 3 Hz:</b></p>
<table class="qtable"><tr><th>x (cm)</th><td>0</td><td>10</td><td>20</td><td>30</td><td>40</td><td>50</td><td>60</td><td>70</td><td>80</td></tr><tr><th>y (cm)</th><td>0</td><td>4</td><td>0</td><td>−4</td><td>0</td><td>4</td><td>0</td><td>−4</td><td>0</td></tr></table>
<p>¿Cuál es la rapidez de la onda?</p>
<ol class="steps"><li>Crestas en x = 10 cm y x = 50 cm: λ = 40 cm = 0,4 m.</li><li>v = λ · f = 0,4 · 3 = 1,2 m/s.</li><li>Trampas: usar λ = 20 cm (distancia entre ceros seguidos, que es media onda) daría 0,6 m/s; usar la amplitud no tiene sentido en esta fórmula.</li></ol><p>Respuesta: <b>1,2 m/s</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Un parlante dentro de una piscina emite un sonido de 500 Hz que viaja primero por el agua (1.500 m/s) y luego sale al aire (340 m/s). ¿Qué ocurre con la onda al pasar al aire?</b></p>
<ol class="steps"><li>La frecuencia la impone el parlante: sigue siendo 500 Hz.</li><li>En el agua: λ = 1.500 / 500 = 3 m. En el aire: λ = 340 / 500 = 0,68 m.</li><li>Conclusión: la rapidez disminuye y la longitud de onda disminuye; la frecuencia se mantiene.</li></ol><p>Respuesta: <b>disminuyen su rapidez y su longitud de onda; la frecuencia no cambia</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un estudiante pone un celular sonando dentro de un frasco de vidrio cerrado y, con una bomba, va sacando el aire. Observa que el sonido se escucha cada vez más débil, aunque sigue viendo la pantalla encendida. ¿Qué hipótesis está poniendo a prueba?</b></p>
<ol class="steps"><li>Lo que cambia (variable independiente) es la cantidad de aire en el frasco.</li><li>Lo que mide (variable dependiente) es qué tan fuerte se escucha el sonido.</li><li>Que la pantalla se siga viendo muestra que la luz no necesita aire.</li></ol><p>Respuesta: <b>"El sonido necesita un medio material para propagarse"</b>. No prueba que el sonido sea más lento sin aire ni que la luz sea más rápida: eso no se midió.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Una flauta y un piano tocan la misma nota (440 Hz), pero la flauta suena más fuerte. ¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Ambos sonidos tienen el mismo tono.<br>II. Ambos sonidos tienen el mismo timbre.<br>III. La onda de la flauta tiene mayor amplitud.</b></p>
<ol class="steps"><li>Misma nota = misma frecuencia = mismo tono. I correcta.</li><li>Distinguimos que uno es flauta y otro piano gracias al timbre: II incorrecta.</li><li>Más fuerte = mayor intensidad = mayor amplitud. III correcta.</li></ol><p>Respuesta: <b>solo I y III</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>6. Un murciélago emite un ultrasonido de 34.000 Hz para cazar insectos. Si el sonido viaja a 340 m/s, ¿cuál es su longitud de onda y por qué le sirve una tan pequeña?</b></p>
<ol class="steps"><li>λ = 340 / 34.000 = 0,01 m = 1 cm.</li><li>Las ondas se reflejan bien en objetos de tamaño parecido o mayor que λ; con λ de 1 cm, un insecto pequeño devuelve eco. Con un sonido grave (λ de metros) la onda rodearía al insecto.</li></ol><p>Respuesta: <b>1 cm; le permite detectar objetos pequeños</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) Una boya sube y baja 120 veces en un minuto. ¿Cuál es la frecuencia y el período de la oscilación?</p>
<details><summary>Ver solución</summary><p>1 min = 60 s. f = 120 / 60 = <b>2 Hz</b>. T = 1/2 = <b>0,5 s</b>.</p></details>
<p><b>2.</b> (Básico) Una onda tiene un período de 0,04 s. ¿Cuál es su frecuencia?</p>
<details><summary>Ver solución</summary><p>f = 1 / 0,04 = <b>25 Hz</b>.</p></details>
<p><b>3.</b> (Básico) Un sonido de 170 Hz viaja por el aire a 340 m/s. ¿Cuál es su longitud de onda?</p>
<details><summary>Ver solución</summary><p>λ = v / f = 340 / 170 = <b>2 m</b>.</p></details>
<p><b>4.</b> (Básico) En una cuerda, la distancia entre una cresta y el valle siguiente es 15 cm. ¿Cuál es la longitud de onda?</p>
<details><summary>Ver solución</summary><p>De cresta a valle hay media onda: λ = 2 · 15 = <b>30 cm</b>.</p></details>
<p><b>5.</b> (Intermedio) Una onda en una cuerda tiene λ = 0,8 m y viaja a 4 m/s. Calcula f y T.</p>
<details><summary>Ver solución</summary><p>f = 4 / 0,8 = <b>5 Hz</b>; T = 1/5 = <b>0,2 s</b>.</p></details>
<p><b>6.</b> (Intermedio) ¿Cuál(es) de estos sonidos puede escuchar una persona joven: 10 Hz, 440 Hz, 30.000 Hz?</p>
<details><summary>Ver solución</summary><p>Solo <b>440 Hz</b>. 10 Hz es infrasonido y 30.000 Hz es ultrasonido.</p></details>
<p><b>7.</b> (Intermedio) Un excursionista escucha el eco de su voz 3 s después de gritar. ¿A qué distancia está la pared de roca? (v = 340 m/s)</p>
<details><summary>Ver solución</summary><p>Ida y vuelta: 340 · 3 = 1.020 m. Distancia: <b>510 m</b>.</p></details>
<p><b>8.</b> (Intermedio) La tabla muestra cómo se mueve un punto de una cuerda:</p>
<table class="qtable"><tr><th>t (s)</th><td>0</td><td>0,1</td><td>0,2</td><td>0,3</td><td>0,4</td></tr><tr><th>y (cm)</th><td>0</td><td>5</td><td>0</td><td>−5</td><td>0</td></tr></table>
<p>Si la longitud de onda es 1,2 m, ¿cuáles son A, T, f y v?</p>
<details><summary>Ver solución</summary><p>Es un gráfico y-t: se lee el período. Vuelve al mismo estado a los 0,4 s: <b>T = 0,4 s</b>, <b>f = 2,5 Hz</b>, <b>A = 5 cm</b>. v = 1,2 · 2,5 = <b>3 m/s</b>.</p></details>
<p><b>9.</b> (Intermedio) En un mismo medio, se duplica la frecuencia de una onda. ¿Qué pasa con su rapidez, su longitud de onda y su período?</p>
<details><summary>Ver solución</summary><p>Rapidez: <b>igual</b> (depende del medio). λ: <b>se reduce a la mitad</b>. Período: <b>se reduce a la mitad</b> (T = 1/f).</p></details>
<p><b>10.</b> (PAES) Un sonido pasa del aire a una barra de acero. ¿Qué magnitud se mantiene?<br>A) La rapidez B) La longitud de onda C) La frecuencia D) La rapidez y la frecuencia</p>
<details><summary>Ver solución</summary><p><b>C</b>. La frecuencia la fija la fuente. En el acero la rapidez aumenta mucho y, como f es igual, λ también aumenta.</p></details>
<p><b>11.</b> (PAES) Se agita una cuerda con mayor amplitud, pero con la misma frecuencia. ¿Cuál(es) afirmación(es) es (son) correcta(s)? I. La rapidez de la onda no cambia. II. La longitud de onda no cambia. III. La onda transporta más energía.</p>
<details><summary>Ver solución</summary><p><b>I, II y III</b>. La rapidez depende de la cuerda (tensión y grosor); como f tampoco cambió, λ = v/f se mantiene. Mayor amplitud = más energía.</p></details>
<p><b>12.</b> (PAES) Al afinar una guitarra, un músico aprieta la clavija y la cuerda queda más tensa, manteniendo su largo. ¿Qué ocurre con el sonido?</p>
<details><summary>Ver solución</summary><p>Más tensión → la onda viaja más rápido por la cuerda. Como λ = 2L no cambia, f = v/λ aumenta: el sonido queda <b>más agudo</b>.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"La onda lleva el agua hacia la orilla."</b> No: transporta energía; el medio solo oscila.</li>
<li><b>Confundir amplitud con distancia cresta–valle.</b> La amplitud se mide desde el equilibrio.</li>
<li><b>Leer λ en un gráfico y-t.</b> En un gráfico contra el tiempo, la distancia entre crestas es el <b>período</b>, no λ.</li>
<li><b>Creer que un sonido más fuerte es más agudo.</b> Fuerte = amplitud; agudo = frecuencia. Son independientes.</li>
<li><b>Olvidar el "dividido en 2" en el eco.</b> El sonido va y vuelve.</li>
<li><b>Pensar que el sonido va más rápido en el aire que en el agua.</b> Es al revés: aire ≈ 340 m/s, agua ≈ 1.500 m/s, sólidos aún más.</li>
<li><b>Decir que en el vacío el sonido "va muy lento".</b> No se propaga en absoluto.</li>
<li><b>Confundir tono con timbre.</b> Tono: frecuencia (agudo/grave). Timbre: lo que distingue un instrumento de otro.</li>
</ul>
<p class="key"><b>Ojo:</b> si una pregunta dice "en el mismo medio", la rapidez es fija. Si dice "cambia de medio", la frecuencia es fija. Esa sola idea resuelve la mitad de las preguntas de ondas.</p>`}
]
},

/* ============ 2. FENÓMENOS ONDULATORIOS ============ */
"fis:fenomenos": {
add: [
`<h4>Ley de la reflexión, completa</h4>
<ul><li>El rayo incidente, el rayo reflejado y la <b>normal</b> (recta perpendicular a la superficie en el punto donde llega el rayo) están en el mismo plano.</li><li>El ángulo de incidencia es igual al ángulo de reflexión, ambos medidos <b>desde la normal</b>.</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un rayo de luz forma un ángulo de 30° con la superficie de un espejo. ¿Cuál es el ángulo de reflexión y qué ángulo forman entre sí el rayo incidente y el reflejado?</b></p><ol class="steps"><li>La normal forma 90° con el espejo: ángulo de incidencia = 90° − 30° = 60°.</li><li>Ángulo de reflexión = 60°.</li><li>Entre ambos rayos: 60° + 60° = 120°.</li></ol><p>Respuesta: <b>60° (con la normal) y 120° entre los rayos</b></p></div>
<p><b>Reflexión especular y difusa:</b> en una superficie lisa (espejo, agua quieta) los rayos paralelos salen paralelos y se forma imagen. En una superficie rugosa (papel, pared) cada rayo cumple la ley, pero salen en todas direcciones: no hay imagen, pero vemos el objeto desde cualquier lado.</p>
<p><b>Sombra y penumbra:</b> con una fuente pequeña (puntual) la sombra es nítida. Con una fuente grande (extensa), alrededor de la sombra aparece una <b>penumbra</b>, una zona que recibe solo parte de la luz.</p>
<ul><li><b>Eclipse de Sol:</b> la Luna se interpone entre el Sol y la Tierra; su sombra cae sobre una parte de la Tierra.</li><li><b>Eclipse de Luna:</b> la Tierra se interpone entre el Sol y la Luna; la Luna entra en la sombra de la Tierra.</li><li><b>Cámara oscura:</b> la luz entra por un agujero pequeño y forma una imagen <b>invertida</b> en la pared opuesta, porque los rayos viajan en línea recta y se cruzan en el agujero.</li></ul>
<p><b>Reflexión del sonido:</b> el oído distingue dos sonidos si llegan separados por al menos 0,1 s. Como el sonido recorre 340 · 0,1 = 34 m en ese tiempo (ida y vuelta), el obstáculo debe estar a unos <b>17 m</b> o más para oír eco. Si está más cerca, los sonidos se mezclan y se produce <b>reverberación</b> (como en un baño o una iglesia).</p>
<p><b>Absorción:</b> los materiales blandos y porosos (cortinas, espuma, alfombras) absorben el sonido; por eso los estudios de grabación y los cines los usan.</p>`,

`<h4>Índice de refracción</h4>
<p>Cada medio transparente tiene un <b>índice de refracción</b> n, que dice cuántas veces más lento va la luz en ese medio que en el vacío:</p>
<div class="formulas"><h4>Fórmulas</h4><ul><li>n = c / v (c = 3 · 10⁸ m/s)</li><li>Al cambiar de medio: f igual, v y λ cambian en la misma proporción</li><li>Ley de Snell: n₁ · sen θ₁ = n₂ · sen θ₂</li></ul></div>
<table class="qtable"><tr><th>Medio</th><td>Aire</td><td>Agua</td><td>Vidrio</td><td>Diamante</td></tr><tr><th>n (aprox.)</th><td>1,00</td><td>1,33</td><td>1,5</td><td>2,42</td></tr></table>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>¿Con qué rapidez viaja la luz en un vidrio de índice 1,5?</b></p><ol class="steps"><li>v = c / n = 3 · 10⁸ / 1,5.</li><li>v = 2 · 10⁸ m/s.</li></ol><p>Respuesta: <b>2 · 10⁸ m/s</b></p></div>
<h4>Hacia dónde se desvía el rayo</h4>
<ul><li>Si la luz pasa a un medio donde va <b>más lenta</b> (mayor n), se <b>acerca a la normal</b>. Ej.: del aire al agua.</li><li>Si pasa a un medio donde va <b>más rápida</b> (menor n), se <b>aleja de la normal</b>. Ej.: del agua al aire.</li><li>Si entra perpendicular (por la normal), cambia de rapidez pero <b>no se desvía</b>.</li></ul>
<p><b>Reflexión total interna:</b> cuando la luz va de un medio más lento a uno más rápido (por ejemplo, del agua al aire) y llega muy inclinada, por sobre un <b>ángulo crítico</b>, ya no sale: se refleja completa. Así funcionan la fibra óptica y el brillo de los diamantes.</p>
<p>Efectos cotidianos de la refracción: una piscina parece menos profunda de lo que es; el lápiz "quebrado"; los <b>espejismos</b> en el camino un día de calor (el aire caliente cerca del suelo desvía la luz del cielo hacia arriba).</p>
<p><b>Dispersión:</b> el índice de refracción es un poco distinto para cada color: el violeta se desvía más y el rojo, menos. Por eso un prisma separa la luz blanca. En el <b>arcoíris</b>, la luz del Sol (que está a la espalda del observador) se refracta al entrar en las gotas, se refleja dentro y se refracta de nuevo al salir.</p>
<p class="key"><b>Ojo:</b> el sonido también se refracta: va más rápido en el aire caliente que en el frío, y eso curva su camino.</p>`,

`<h4>Más sobre difracción</h4>
<p>La difracción es <b>notoria</b> cuando la abertura o el obstáculo tiene un tamaño parecido a λ, o menor. Compara:</p>
<table class="qtable"><tr><th>Onda</th><th>λ típica</th><th>¿Se difracta en una puerta (≈ 1 m)?</th></tr><tr><td>Sonido de 340 Hz</td><td>340/340 = 1 m</td><td>Sí, mucho</td></tr><tr><td>Luz visible</td><td>400 a 700 nanómetros (millonésimas de mm)</td><td>Casi nada</td></tr><tr><td>Ondas de radio AM</td><td>cientos de metros</td><td>Rodean incluso cerros</td></tr></table>
<p>Por eso la radio AM se escucha detrás de cerros y la señal de TV o de celular (λ más corta) necesita antenas más cerca. Los sonidos graves (λ grande) se difractan más que los agudos: desde otra pieza se escucha sobre todo el "bajo" de la música.</p>
<h4>Más sobre interferencia: principio de superposición</h4>
<p>Cuando dos ondas pasan por el mismo punto, el desplazamiento total es la <b>suma</b> de los desplazamientos de cada una. Luego, cada onda sigue su camino <b>sin cambios</b>, como si nunca se hubieran cruzado.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Dos pulsos viajan por una cuerda en sentidos opuestos: uno de 4 cm hacia arriba y otro de 3 cm. ¿Qué altura máxima tiene la cuerda cuando coinciden si ambos están hacia arriba? ¿Y si el de 3 cm está hacia abajo?</b></p><ol class="steps"><li>Mismo lado: interferencia constructiva → 4 + 3 = 7 cm.</li><li>Lados opuestos: destructiva → 4 − 3 = 1 cm (hacia arriba).</li><li>Después de cruzarse, cada pulso conserva su forma: 4 cm y 3 cm.</li></ol><p>Respuesta: <b>7 cm y 1 cm</b></p></div>
<p>La interferencia de la luz explica los colores de las pompas de jabón y de una mancha de aceite en el pavimento mojado: la luz que se refleja en las dos caras de la capa delgada interfiere, y cada color se refuerza en un grosor distinto.</p>
<p><b>Polarización:</b> solo las ondas <b>transversales</b> se pueden polarizar (dejar vibrando en un solo plano). La luz se polariza (lentes de sol polarizados que quitan el reflejo del agua); el sonido, que es longitudinal, <b>no</b>. Es una prueba de que la luz es una onda transversal.</p>`,

`<h4>Efecto Doppler a fondo</h4>
<p>Cuando la fuente se mueve, las ondas que emite hacia adelante quedan "apretadas" (menor λ) y las de atrás quedan "estiradas" (mayor λ). Quien está adelante recibe más crestas por segundo: percibe mayor frecuencia.</p>
<ul><li>Funciona igual si se mueve la fuente, el observador o ambos: lo que importa es si la distancia entre ellos <b>disminuye</b> (frecuencia percibida mayor) o <b>aumenta</b> (menor).</li><li>Si la ambulancia se acerca con rapidez constante, la frecuencia percibida es <b>mayor y constante</b>; no va subiendo. Lo que sí aumenta es el volumen, porque se acerca.</li><li>Justo al pasar frente a ti, el tono baja de golpe.</li></ul>
<table class="qtable"><tr><th>Situación</th><th>Frecuencia percibida</th><th>Longitud de onda que llega</th></tr><tr><td>Se acercan</td><td>Mayor (más agudo)</td><td>Menor</td></tr><tr><td>Se alejan</td><td>Menor (más grave)</td><td>Mayor</td></tr><tr><td>Ambos quietos, o se mueven juntos</td><td>Igual a la emitida</td><td>Igual</td></tr></table>
<p><b>Aplicaciones:</b> los radares de velocidad de tránsito; la ecografía Doppler, que mide el flujo de sangre; los radares meteorológicos; y en astronomía, el <b>corrimiento al rojo</b> (se aleja) o <b>al azul</b> (se acerca) de estrellas y galaxias.</p>
<p><b>Barrera del sonido:</b> si un avión va más rápido que el sonido, las ondas se acumulan en un cono llamado onda de choque, que se escucha en tierra como un fuerte estampido sónico.</p>`
],
nuevas: [
{t:"Materia completa: cómo reconocer cada fenómeno", body:`
<p>En la PAES casi nunca te dicen el nombre del fenómeno: te describen una situación y tienes que reconocerlo. Esta tabla resume qué cambia en cada uno.</p>
<table class="qtable"><tr><th>Fenómeno</th><th>Qué pasa</th><th>¿Cambia f?</th><th>¿Cambia v?</th><th>Ejemplos</th></tr>
<tr><td>Reflexión</td><td>Rebota en una superficie y vuelve al mismo medio</td><td>No</td><td>No</td><td>Espejo, eco, sonar</td></tr>
<tr><td>Refracción</td><td>Pasa a otro medio y cambia de rapidez (y de dirección si entra inclinada)</td><td>No</td><td>Sí</td><td>Lápiz quebrado, piscina menos profunda</td></tr>
<tr><td>Dispersión</td><td>Refracción distinta para cada color</td><td>No</td><td>Sí</td><td>Prisma, arcoíris</td></tr>
<tr><td>Absorción</td><td>El medio se queda con parte de la energía</td><td>No</td><td>—</td><td>Polera negra al sol, cortinas en un cine</td></tr>
<tr><td>Difracción</td><td>Rodea obstáculos o se abre al pasar por una abertura</td><td>No</td><td>No</td><td>Oír detrás de una pared</td></tr>
<tr><td>Interferencia</td><td>Dos ondas se superponen y se suman</td><td>No</td><td>No</td><td>Audífonos con cancelación de ruido, pompas de jabón</td></tr>
<tr><td>Polarización</td><td>Solo deja pasar la vibración en un plano (solo transversales)</td><td>No</td><td>No</td><td>Lentes de sol polarizados</td></tr>
<tr><td>Efecto Doppler</td><td>Movimiento relativo entre fuente y observador</td><td>Cambia la <b>percibida</b>, no la emitida</td><td>No</td><td>Sirena, radar de velocidad, corrimiento al rojo</td></tr></table>
<h4>Comportamiento de la luz frente a los materiales</h4>
<ul><li><b>Transparentes:</b> dejan pasar la luz y se ve nítido a través (vidrio, agua limpia).</li><li><b>Translúcidos:</b> dejan pasar luz pero dispersada; no se ve nítido (vidrio esmerilado, papel mantequilla).</li><li><b>Opacos:</b> no dejan pasar la luz; la reflejan o absorben (madera, metal). Forman sombras.</li></ul>
<h4>Claves para no confundirse</h4>
<ul><li>"Rebota y vuelve" → reflexión. "Pasa a otro medio" → refracción. "Rodea" o "se abre" → difracción. "Se refuerzan o se anulan" → interferencia.</li><li>En todos los fenómenos la frecuencia que emite la fuente es la misma. Solo en el Doppler cambia la frecuencia <b>que se percibe</b>.</li><li>La difracción ocurre en todas las ondas, pero solo se nota cuando λ es comparable con el obstáculo.</li></ul>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un grupo de estudiantes hace llegar un rayo láser desde el aire a la superficie de una piscina con distintos ángulos de incidencia, y mide el ángulo del rayo dentro del agua (ambos desde la normal):</b></p>
<table class="qtable"><tr><th>Ángulo en el aire</th><td>0°</td><td>30°</td><td>45°</td><td>60°</td></tr><tr><th>Ángulo en el agua</th><td>0°</td><td>22°</td><td>32°</td><td>41°</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Para incidencias distintas de 0°, el rayo se acerca a la normal al entrar al agua.<br>II. Un rayo que llega perpendicular a la superficie no se desvía.<br>III. Dentro del agua, la frecuencia del láser es menor que en el aire.</p>
<ol class="steps"><li>En todas las filas con ángulo mayor que 0°, el ángulo en el agua es menor: se acerca a la normal. I correcta (la luz va más lenta en el agua).</li><li>0° en el aire → 0° en el agua. II correcta.</li><li>La frecuencia nunca cambia al cambiar de medio. III incorrecta (lo que disminuye es λ).</li></ol><p>Respuesta: <b>solo I y II</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Una ambulancia con su sirena encendida pasa frente a un peatón. Un celular del peatón registra la frecuencia que le llega:</b></p>
<table class="qtable"><tr><th>t (s)</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td></tr><tr><th>f percibida (Hz)</th><td>920</td><td>920</td><td>920</td><td>708</td><td>708</td></tr></table>
<p>¿Qué se puede concluir?<br>I. La ambulancia pasó frente al peatón entre los 4 s y los 6 s.<br>II. La frecuencia que emite la sirena está entre 708 Hz y 920 Hz.<br>III. Entre 0 y 4 s la ambulancia se estaba alejando.</p>
<ol class="steps"><li>Una frecuencia percibida mayor indica acercamiento; menor, alejamiento. El cambio ocurre entre 4 y 6 s: I correcta.</li><li>Al acercarse se percibe más que lo emitido; al alejarse, menos. Lo emitido queda entre ambos valores: II correcta (en este caso, 800 Hz).</li><li>De 0 a 4 s percibía 920 Hz, la frecuencia alta: se acercaba. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b>. Nota que mientras se acerca con rapidez constante, la frecuencia percibida es constante.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. En una sala, dos parlantes emiten el mismo tono puro, de manera sincronizada. Una persona camina frente a ellos y nota que en ciertos lugares casi no escucha nada y en otros escucha muy fuerte. ¿Qué fenómeno explica esto?</b></p>
<ol class="steps"><li>Hay dos ondas iguales que llegan a cada punto recorriendo distancias distintas.</li><li>Donde llegan cresta con cresta se refuerzan (fuerte); donde llegan cresta con valle se anulan (silencio).</li><li>No es difracción (no hay obstáculo que rodear) ni Doppler (nada se mueve rápido).</li></ol><p>Respuesta: <b>interferencia</b> (constructiva y destructiva)</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un rayo de luz llega a un espejo plano formando 25° con la superficie del espejo. ¿Cuál es el ángulo de reflexión?</b></p>
<ol class="steps"><li>Los ángulos se miden desde la normal: 90° − 25° = 65°.</li><li>Ángulo de reflexión = ángulo de incidencia = 65°.</li><li>La alternativa trampa es 25°, que usa el ángulo con la superficie.</li></ol><p>Respuesta: <b>65°</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Desde una pieza con la puerta abierta, una persona que está en el pasillo escucha bien la música, pero no puede ver el parlante. ¿Cuál es la mejor explicación?</b></p>
<ol class="steps"><li>Para escuchar sin ver, el sonido debe "doblar la esquina".</li><li>El sonido tiene λ del orden de un metro, parecida al ancho de la puerta: se difracta mucho.</li><li>La luz tiene λ de cientos de nanómetros: casi no se difracta en la puerta y sigue en línea recta.</li></ol><p>Respuesta: <b>el sonido se difracta mucho más que la luz, porque su longitud de onda es comparable a la abertura</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>6. Un astrónomo observa que las líneas del espectro de la galaxia Andrómeda están corridas hacia el azul, mientras que las de galaxias muy lejanas están corridas hacia el rojo. ¿Qué indica cada observación?</b></p>
<ol class="steps"><li>Corrimiento al azul: frecuencia percibida mayor → Andrómeda se <b>acerca</b>.</li><li>Corrimiento al rojo: frecuencia percibida menor → las lejanas se <b>alejan</b>.</li><li>Lo segundo, que ocurre con casi todas las galaxias lejanas, es evidencia de la expansión del universo.</li></ol><p>Respuesta: <b>Andrómeda se acerca; las galaxias lejanas se alejan</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) Un rayo llega a un espejo con 40° respecto de la normal. ¿Con qué ángulo se refleja?</p>
<details><summary>Ver solución</summary><p><b>40°</b> respecto de la normal.</p></details>
<p><b>2.</b> (Básico) Un rayo forma 20° con la superficie de un espejo. ¿Qué ángulo forman entre sí el rayo incidente y el reflejado?</p>
<details><summary>Ver solución</summary><p>Incidencia: 90° − 20° = 70°. Entre los rayos: 70° + 70° = <b>140°</b>.</p></details>
<p><b>3.</b> (Básico) ¿Qué fenómeno explica que una piscina parezca menos profunda de lo que es?</p>
<details><summary>Ver solución</summary><p>La <b>refracción</b>: la luz que sale del agua se aleja de la normal y el cerebro ubica el fondo más arriba.</p></details>
<p><b>4.</b> (Intermedio) La luz pasa del aire a un vidrio de índice 1,5. ¿Cuál es su rapidez en el vidrio?</p>
<details><summary>Ver solución</summary><p>v = 3 · 10⁸ / 1,5 = <b>2 · 10⁸ m/s</b>.</p></details>
<p><b>5.</b> (Intermedio) Una luz roja tiene λ = 600 nm en el aire. ¿Cuál es su λ dentro de ese vidrio (n = 1,5)? ¿Cambia su color?</p>
<details><summary>Ver solución</summary><p>f no cambia y v se divide por 1,5, así que λ también: 600 / 1,5 = <b>400 nm</b>. El color lo determina la frecuencia, que no cambia: sigue siendo <b>roja</b>.</p></details>
<p><b>6.</b> (Intermedio) ¿Por qué el sonido no se puede polarizar y la luz sí?</p>
<details><summary>Ver solución</summary><p>Solo las ondas <b>transversales</b> se polarizan. El sonido es longitudinal; la luz es transversal.</p></details>
<p><b>7.</b> (Intermedio) Dos pulsos de 4 cm y 3 cm se encuentran en una cuerda. ¿Cuál es la altura máxima si están del mismo lado y si están en lados opuestos?</p>
<details><summary>Ver solución</summary><p>Mismo lado: <b>7 cm</b>. Lados opuestos: <b>1 cm</b>. Después, cada uno sigue con su forma original.</p></details>
<p><b>8.</b> (Intermedio) Si el oído separa dos sonidos que llegan con 0,1 s de diferencia, ¿a qué distancia mínima debe estar una pared para escuchar eco? (v = 340 m/s)</p>
<details><summary>Ver solución</summary><p>En 0,1 s el sonido recorre 34 m (ida y vuelta): la pared debe estar al menos a <b>17 m</b>.</p></details>
<p><b>9.</b> (Intermedio) Un auto se acerca con rapidez constante tocando la bocina. ¿Cómo es la frecuencia que percibe un peatón respecto de la emitida, y cómo cambia mientras el auto se acerca?</p>
<details><summary>Ver solución</summary><p>Es <b>mayor</b> que la emitida y se mantiene <b>constante</b> mientras se acerca con rapidez constante. Lo que crece es el volumen.</p></details>
<p><b>10.</b> (PAES) ¿Qué fenómenos ocurren cuando la luz del Sol forma un arcoíris en las gotas de lluvia?</p>
<details><summary>Ver solución</summary><p><b>Refracción</b> al entrar a la gota, <b>dispersión</b> (cada color se desvía distinto), <b>reflexión</b> en la cara interna de la gota y nueva refracción al salir.</p></details>
<p><b>11.</b> (PAES) Un rayo de luz pasa del agua al aire. ¿Cuál(es) afirmación(es) es (son) correcta(s)? I. Su rapidez aumenta. II. Si entra inclinado, se aleja de la normal. III. Su longitud de onda disminuye.</p>
<details><summary>Ver solución</summary><p><b>Solo I y II</b>. Al aire la luz va más rápido; con f igual, λ <b>aumenta</b>, así que III es falsa.</p></details>
<p><b>12.</b> (PAES) Una emisora AM (λ de unos 300 m) se escucha detrás de un cerro, pero una de FM (λ de unos 3 m) no. ¿Qué fenómeno y qué propiedad lo explican?</p>
<details><summary>Ver solución</summary><p>La <b>difracción</b>: es mayor cuando λ es comparable al obstáculo. Las ondas AM, de λ mucho mayor, rodean el cerro.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Medir ángulos desde la superficie.</b> En reflexión y refracción, siempre desde la normal.</li>
<li><b>Decir que en la refracción cambia la frecuencia o el color.</b> El color depende de la frecuencia, que se conserva.</li>
<li><b>Creer que la luz siempre se desvía al cambiar de medio.</b> Si entra perpendicular, no se desvía.</li>
<li><b>Confundir difracción con refracción.</b> Difracción: rodear un obstáculo (mismo medio). Refracción: cambiar de medio.</li>
<li><b>Pensar que en la interferencia destructiva se "pierde" la energía.</b> Se redistribuye: donde hay silencio en un punto, hay refuerzo en otro.</li>
<li><b>Decir que en el Doppler la sirena cambia su frecuencia.</b> La fuente emite siempre igual; cambia la percibida.</li>
<li><b>Creer que con el Doppler el sonido se escucha cada vez más agudo mientras se acerca.</b> Con rapidez constante, la frecuencia percibida es constante; aumenta el volumen.</li>
<li><b>Confundir eclipse de Sol y de Luna.</b> Eclipse de Sol: la Luna tapa al Sol (Luna al medio). Eclipse de Luna: la Tierra al medio.</li>
</ul>`}
]
}
});

/* ============ 3. ESPECTRO Y 4. ÓPTICA ============ */
Object.assign(window.MATERIA, {
"fis:espectro": {
add: [
`<h4>Todas cumplen c = λ · f</h4>
<p>Como todas las ondas electromagnéticas viajan en el vacío a c = 3 · 10⁸ m/s, si conoces la frecuencia conoces la longitud de onda: λ = c / f. A mayor frecuencia, menor λ.</p>
<table class="qtable"><tr><th>Radiación</th><th>Longitud de onda aproximada</th></tr>
<tr><td>Ondas de radio</td><td>desde unos 30 cm hasta kilómetros</td></tr>
<tr><td>Microondas</td><td>de 1 mm a unos 30 cm</td></tr>
<tr><td>Infrarrojo</td><td>de 700 nm a 1 mm</td></tr>
<tr><td>Luz visible</td><td>de 400 nm (violeta) a 700 nm (rojo)</td></tr>
<tr><td>Ultravioleta</td><td>de unos 10 nm a 400 nm</td></tr>
<tr><td>Rayos X</td><td>de unos 0,01 nm a 10 nm</td></tr>
<tr><td>Rayos gamma</td><td>menos de 0,01 nm</td></tr></table>
<p>(1 nm = un nanómetro = 10⁻⁹ m. Los límites entre zonas son aproximados: el espectro es continuo.)</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una radio FM transmite en 100 MHz. ¿Cuál es la longitud de onda de su señal?</b></p><ol class="steps"><li>100 MHz = 100 · 10⁶ Hz = 10⁸ Hz.</li><li>λ = c / f = 3 · 10⁸ / 10⁸ = 3 m.</li></ol><p>Respuesta: <b>3 m</b></p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un horno microondas funciona a 2,45 GHz. ¿Cuál es la longitud de onda aproximada?</b></p><ol class="steps"><li>2,45 GHz = 2,45 · 10⁹ Hz.</li><li>λ = 3 · 10⁸ / (2,45 · 10⁹) ≈ 0,12 m.</li></ol><p>Respuesta: <b>unos 12 cm</b></p></div>
<p>La energía que transporta cada "paquete" de luz (fotón) es proporcional a su frecuencia. Por eso, de izquierda a derecha en el espectro, cada fotón tiene más energía.</p>`,

`<h4>Radiación ionizante y no ionizante</h4>
<ul><li><b>Ionizante</b> (rayos X, gamma y la parte más energética del UV): tiene energía suficiente para arrancar electrones de los átomos y dañar moléculas como el ADN. Su uso requiere protección (delantal de plomo en radiografías, tiempo de exposición limitado).</li><li><b>No ionizante</b> (radio, microondas, infrarrojo, visible): no rompe moléculas; sus efectos principales son de calentamiento.</li></ul>
<p><b>El Sol</b> emite sobre todo infrarrojo, visible y ultravioleta. La <b>capa de ozono</b> absorbe gran parte del UV más dañino; el que llega se mide con el <b>índice UV</b>, que en Chile es muy alto en verano y en altura.</p>
<p>Todos los cuerpos tibios emiten infrarrojo: las cámaras térmicas ven a las personas en la oscuridad y los termómetros "de pistola" miden la temperatura sin tocar.</p>
<p><b>La atmósfera como filtro:</b> deja pasar bien la luz visible y gran parte de las ondas de radio, pero absorbe los rayos X, gamma y casi todo el UV más energético. Por eso los telescopios ópticos y los radiotelescopios funcionan desde la superficie, mientras que los de rayos X deben ir en satélites. Chile tiene grandes observatorios en el norte porque el aire es muy seco y estable; por ejemplo, ALMA, en el altiplano de Atacama, observa ondas milimétricas y submilimétricas, que el vapor de agua absorbe.</p>`,

`<h4>Mezclas de colores: luz y pigmentos</h4>
<table class="qtable"><tr><th>Mezcla de luces (aditiva)</th><th>Resultado</th></tr><tr><td>Rojo + verde</td><td>Amarillo</td></tr><tr><td>Rojo + azul</td><td>Magenta</td></tr><tr><td>Verde + azul</td><td>Cian</td></tr><tr><td>Rojo + verde + azul</td><td>Blanco</td></tr></table>
<p>Con <b>pinturas</b> (mezcla sustractiva) los primarios son cian, magenta y amarillo: cada pigmento absorbe ("resta") colores, y al mezclar todos se obtiene un color muy oscuro, casi negro.</p>
<h4>Filtros y objetos con luces de colores</h4>
<p>Un <b>filtro</b> de color deja pasar solo su color y absorbe los demás. Un objeto se ve del color que refleja <b>de la luz que recibe</b>:</p>
<table class="qtable"><tr><th>Objeto</th><th>Luz blanca</th><th>Luz roja</th><th>Luz verde</th></tr><tr><td>Blanco</td><td>Blanco</td><td>Rojo</td><td>Verde</td></tr><tr><td>Rojo</td><td>Rojo</td><td>Rojo</td><td>Negro</td></tr><tr><td>Verde</td><td>Verde</td><td>Negro</td><td>Verde</td></tr><tr><td>Negro</td><td>Negro</td><td>Negro</td><td>Negro</td></tr></table>
<p><b>¿Por qué el cielo es azul?</b> Las moléculas del aire dispersan (desvían en todas direcciones) mucho más la luz azul que la roja. Esa luz azul dispersada nos llega desde todo el cielo. Al atardecer la luz recorre más atmósfera, se pierde casi todo el azul y llega sobre todo rojo y anaranjado.</p>`
],
nuevas: [
{t:"Materia completa: naturaleza de la luz y ondas electromagnéticas", body:`
<h4>1. ¿Qué es la luz?</h4>
<p>La pregunta tuvo dos respuestas históricas:</p>
<ul><li><b>Modelo corpuscular</b> (Newton): la luz está formada por partículas. Explicaba bien la propagación rectilínea y la reflexión.</li><li><b>Modelo ondulatorio</b> (Huygens): la luz es una onda. Explicaba la refracción, la difracción y, sobre todo, la <b>interferencia</b>, que demostró Young con su experimento de la doble rendija.</li></ul>
<p>En el siglo XIX, Maxwell mostró que la luz es una <b>onda electromagnética</b>: un campo eléctrico y uno magnético que oscilan, perpendiculares entre sí y a la dirección de avance (por eso es transversal), y que se generan uno al otro sin necesitar medio. Luego, el efecto fotoeléctrico (explicado por Einstein) mostró que la luz también se comporta como partículas, los <b>fotones</b>. Hoy se acepta la <b>dualidad onda-partícula</b>: según el experimento, la luz muestra un comportamiento u otro.</p>
<p class="key"><b>Ojo:</b> este cambio de modelos es un buen ejemplo de cómo funciona la ciencia: un modelo se mantiene mientras explica las observaciones y se modifica cuando aparecen evidencias que no explica.</p>
<h4>2. Fuentes de luz</h4>
<ul><li><b>Cuerpos luminosos:</b> emiten luz propia (el Sol, una ampolleta encendida, el fuego, una pantalla).</li><li><b>Cuerpos iluminados:</b> solo reflejan la luz que reciben (la Luna, un libro). Los vemos porque la luz reflejada llega a nuestros ojos.</li></ul>
<h4>3. Rapidez de la luz y distancias astronómicas</h4>
<p>La luz recorre 300.000 km en un segundo. La luz del Sol tarda unos 8 minutos en llegar a la Tierra (150 millones de km ÷ 300.000 km/s = 500 s ≈ 8,3 min). Un <b>año luz</b> es la distancia que recorre la luz en un año (unos 9,5 billones de km): es una unidad de <b>distancia</b>, no de tiempo.</p>
<h4>4. Resumen del espectro</h4>
<table class="qtable"><tr><th>Radiación</th><th>Fuentes típicas</th><th>Usos</th><th>Riesgos</th></tr>
<tr><td>Radio</td><td>Antenas, estrellas, galaxias</td><td>Radio, TV, radioastronomía</td><td>Prácticamente ninguno</td></tr>
<tr><td>Microondas</td><td>Hornos, antenas de celular</td><td>Calentar alimentos, wifi, celulares, radar</td><td>Calentamiento a alta potencia</td></tr>
<tr><td>Infrarrojo</td><td>Cuerpos tibios, el Sol</td><td>Controles remotos, cámaras térmicas</td><td>Quemaduras por calor intenso</td></tr>
<tr><td>Visible</td><td>Sol, ampolletas</td><td>Ver, fibra óptica, láser</td><td>Daño ocular con luz muy intensa (mirar el Sol)</td></tr>
<tr><td>Ultravioleta</td><td>Sol, lámparas UV</td><td>Esterilizar, detectar billetes falsos; ayuda a producir vitamina D en la piel</td><td>Quemaduras, cáncer de piel, daño ocular</td></tr>
<tr><td>Rayos X</td><td>Tubos de rayos X</td><td>Radiografías, control de equipaje</td><td>Ionizante: daño a células con exposición repetida</td></tr>
<tr><td>Gamma</td><td>Núcleos radiactivos, explosiones estelares</td><td>Radioterapia, esterilizar instrumental</td><td>El más energético: muy dañino</td></tr></table>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. La tabla muestra la frecuencia de cuatro radiaciones electromagnéticas, P, Q, R y S:</b></p>
<table class="qtable"><tr><th>Radiación</th><td>P</td><td>Q</td><td>R</td><td>S</td></tr><tr><th>f (Hz)</th><td>10⁸</td><td>10¹⁵</td><td>10¹⁸</td><td>10¹¹</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. R tiene la menor longitud de onda.<br>II. En el vacío, R viaja más rápido que P.<br>III. Ordenadas de menor a mayor energía: P, S, Q, R.</p>
<ol class="steps"><li>Mayor frecuencia → menor λ. R tiene la mayor f: I correcta.</li><li>Todas viajan a 3 · 10⁸ m/s en el vacío: II incorrecta.</li><li>La energía crece con f: 10⁸ &lt; 10¹¹ &lt; 10¹⁵ &lt; 10¹⁸ → P, S, Q, R. III correcta.</li></ol><p>Respuesta: <b>solo I y III</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. En un experimento se iluminan objetos de colores con una linterna blanca a la que se le pone delante un filtro. Un estudiante anota:</b></p>
<table class="qtable"><tr><th>Objeto (con luz blanca)</th><th>Con filtro rojo</th><th>Con filtro azul</th></tr><tr><td>Pelota blanca</td><td>Roja</td><td>Azul</td></tr><tr><td>Manzana roja</td><td>Roja</td><td>Negra</td></tr><tr><td>Hoja verde</td><td>Negra</td><td>Negra</td></tr></table>
<p>¿Qué conclusión es coherente con los datos?</p>
<ol class="steps"><li>La pelota blanca refleja todos los colores: con cada filtro se ve del color de la luz que recibe.</li><li>La manzana solo refleja rojo: con luz azul no tiene nada que reflejar y se ve negra.</li><li>La hoja solo refleja verde: ningún filtro deja pasar verde, así que siempre se ve negra.</li></ol><p>Respuesta: <b>un objeto se ve del color que refleja de la luz que le llega; si esa luz no contiene su color, se ve negro</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Se quiere comprobar si una crema protege de la radiación UV. Se usan cuentas que cambian de color con UV: unas se cubren con la crema y otras no, y todas se ponen al sol el mismo tiempo. ¿Cuál es la variable independiente y cuál el grupo control?</b></p>
<ol class="steps"><li>Lo que el investigador cambia a propósito, aplicar o no la crema: variable independiente.</li><li>Lo que se mide, el cambio de color de las cuentas: variable dependiente.</li><li>Las cuentas sin crema sirven para comparar: grupo control.</li><li>El tiempo al sol y el tipo de cuentas se mantienen iguales: variables controladas.</li></ol><p>Respuesta: <b>independiente: aplicar la crema; control: las cuentas sin crema</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. ¿Por qué los telescopios que observan rayos X se ponen en satélites, mientras que los radiotelescopios se construyen en la superficie, como en el norte de Chile?</b></p>
<ol class="steps"><li>La atmósfera absorbe los rayos X: no llegan al suelo.</li><li>Las ondas de radio sí atraviesan la atmósfera.</li><li>El aire seco del desierto reduce la absorción por vapor de agua, importante para ondas milimétricas.</li></ol><p>Respuesta: <b>porque la atmósfera bloquea los rayos X pero deja pasar las ondas de radio</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Una radio AM emite a 1.000 kHz y una FM a 100 MHz. ¿Cuál tiene mayor longitud de onda y cuántas veces mayor?</b></p>
<ol class="steps"><li>AM: f = 10⁶ Hz → λ = 3 · 10⁸ / 10⁶ = 300 m.</li><li>FM: f = 10⁸ Hz → λ = 3 m.</li><li>300 / 3 = 100.</li></ol><p>Respuesta: <b>la AM, 100 veces mayor</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) Ordena de menor a mayor frecuencia: luz visible, ondas de radio, rayos X, infrarrojo.</p>
<details><summary>Ver solución</summary><p><b>Radio, infrarrojo, visible, rayos X</b>.</p></details>
<p><b>2.</b> (Básico) ¿Qué radiación usa un control remoto de TV? ¿Y un horno que calienta comida?</p>
<details><summary>Ver solución</summary><p>Control remoto: <b>infrarrojo</b>. Horno: <b>microondas</b>.</p></details>
<p><b>3.</b> (Básico) ¿De qué color se ve una polera blanca iluminada solo con luz verde?</p>
<details><summary>Ver solución</summary><p><b>Verde</b>: refleja todo lo que recibe, y solo recibe verde.</p></details>
<p><b>4.</b> (Intermedio) Una onda electromagnética tiene f = 3 · 10¹⁰ Hz. ¿Cuál es su λ y a qué zona pertenece?</p>
<details><summary>Ver solución</summary><p>λ = 3 · 10⁸ / (3 · 10¹⁰) = 0,01 m = 1 cm: <b>microondas</b>.</p></details>
<p><b>5.</b> (Intermedio) Calcula la frecuencia de la luz violeta (λ = 400 nm) y de la roja (λ = 700 nm). ¿Cuál tiene más energía?</p>
<details><summary>Ver solución</summary><p>Violeta: 3 · 10⁸ / (4 · 10⁻⁷) = <b>7,5 · 10¹⁴ Hz</b>. Roja: 3 · 10⁸ / (7 · 10⁻⁷) ≈ <b>4,3 · 10¹⁴ Hz</b>. Más energía: la <b>violeta</b> (mayor f).</p></details>
<p><b>6.</b> (Intermedio) ¿Qué color resulta de mezclar luz roja y luz verde? ¿Y si se mezclan las tres luces primarias?</p>
<details><summary>Ver solución</summary><p>Rojo + verde = <b>amarillo</b>. Rojo + verde + azul = <b>blanco</b>.</p></details>
<p><b>7.</b> (Intermedio) ¿Cuánto demora la luz del Sol en llegar a la Tierra si la distancia es 1,5 · 10¹¹ m?</p>
<details><summary>Ver solución</summary><p>t = 1,5 · 10¹¹ / (3 · 10⁸) = 500 s ≈ <b>8,3 minutos</b>.</p></details>
<p><b>8.</b> (Intermedio) ¿Por qué en una radiografía el técnico sale de la sala o se protege con plomo?</p>
<details><summary>Ver solución</summary><p>Los rayos X son <b>ionizantes</b>: la exposición repetida puede dañar células. El paciente recibe una dosis única y baja; el técnico se expondría muchas veces al día.</p></details>
<p><b>9.</b> (PAES) Sobre los rayos gamma y las ondas de radio en el vacío, ¿cuál(es) afirmación(es) es (son) correcta(s)? I. Tienen la misma rapidez. II. Los gamma tienen mayor longitud de onda. III. Ambos son ondas transversales.</p>
<details><summary>Ver solución</summary><p><b>Solo I y III</b>. Los gamma tienen la <b>menor</b> λ del espectro.</p></details>
<p><b>10.</b> (PAES) Un "año luz" es una unidad de:<br>A) tiempo B) rapidez C) distancia D) energía</p>
<details><summary>Ver solución</summary><p><b>C</b>: la distancia que recorre la luz en un año.</p></details>
<p><b>11.</b> (PAES) ¿Por qué el cielo se ve rojizo al atardecer?</p>
<details><summary>Ver solución</summary><p>La luz recorre más atmósfera; el azul se <b>dispersa</b> hacia los lados y se pierde en el camino, y llega sobre todo el rojo y el anaranjado.</p></details>
<p><b>12.</b> (PAES) El experimento de la doble rendija de Young, en que la luz forma franjas claras y oscuras, fue una evidencia a favor de:<br>A) el modelo corpuscular B) el modelo ondulatorio C) que la luz necesita un medio D) que la luz es longitudinal</p>
<details><summary>Ver solución</summary><p><b>B</b>. Las franjas son <b>interferencia</b>, un comportamiento típico de las ondas.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"Los rayos X viajan más rápido."</b> Todas las ondas electromagnéticas tienen la misma rapidez en el vacío.</li>
<li><b>Confundir infrarrojo con ultravioleta.</b> Infrarrojo: calor, menos energía que el visible. Ultravioleta: quemaduras, más energía.</li>
<li><b>Mezclar las reglas de luz y de pintura.</b> Luces: rojo, verde y azul suman blanco. Pinturas: cian, magenta y amarillo se acercan al negro.</li>
<li><b>Decir que un objeto rojo "absorbe el rojo".</b> Lo refleja; absorbe los demás.</li>
<li><b>Creer que el año luz es una unidad de tiempo.</b> Es de distancia.</li>
<li><b>Pensar que las microondas o el wifi son ionizantes.</b> No lo son: su energía por fotón es muy baja.</li>
<li><b>Olvidar que el espectro es una sola familia.</b> Radio, luz y rayos X son lo mismo (ondas electromagnéticas) con distinta frecuencia.</li>
</ul>`}
]
},

"fis:optica": {
add: [
`<h4>Elementos de un espejo curvo</h4>
<ul><li><b>Vértice (V):</b> centro del espejo. <b>Eje principal:</b> recta que pasa por el vértice y el centro de curvatura.</li><li><b>Centro de curvatura (C):</b> centro de la esfera de la que forma parte el espejo. <b>Radio (R):</b> distancia de C a V.</li><li><b>Foco (F):</b> punto donde se juntan los rayos paralelos al eje después de reflejarse. La distancia focal es <b>f = R/2</b>.</li></ul>
<h4>Rayos notables (para dibujar imágenes)</h4>
<ol><li>Un rayo <b>paralelo al eje</b> se refleja pasando por el <b>foco</b> (en el convexo, parece venir del foco).</li><li>Un rayo que pasa <b>por el foco</b> se refleja <b>paralelo</b> al eje.</li><li>Un rayo que pasa <b>por el centro de curvatura</b> vuelve sobre sí mismo.</li></ol>
<p>Donde se cruzan los rayos reflejados se forma la imagen. Si se cruzan los rayos de verdad, la imagen es <b>real</b> (se puede proyectar en una pantalla); si solo se cruzan sus prolongaciones detrás del espejo, es <b>virtual</b>.</p>
<h4>Imágenes en un espejo cóncavo según dónde está el objeto</h4>
<table class="qtable"><tr><th>Objeto</th><th>Imagen</th></tr>
<tr><td>Más allá de C</td><td>Real, invertida, más pequeña (entre C y F)</td></tr>
<tr><td>En C</td><td>Real, invertida, del mismo tamaño (en C)</td></tr>
<tr><td>Entre C y F</td><td>Real, invertida, más grande (más allá de C)</td></tr>
<tr><td>En F</td><td>No se forma imagen (los rayos salen paralelos)</td></tr>
<tr><td>Entre F y el espejo</td><td>Virtual, derecha, más grande</td></tr></table>
<p><b>Espejo convexo:</b> esté donde esté el objeto, la imagen es virtual, derecha y más pequeña.</p>
<h4>Ecuación de los espejos y aumento</h4>
<div class="formulas"><h4>Fórmulas</h4><ul><li>1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub></li><li>Aumento: A = −d<sub>i</sub>/d<sub>o</sub> = h<sub>i</sub>/h<sub>o</sub></li><li>Signos: f positiva en el cóncavo y negativa en el convexo; d<sub>i</sub> negativa = imagen virtual; A negativo = imagen invertida</li></ul></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un objeto está a 30 cm de un espejo cóncavo de distancia focal 10 cm. ¿Dónde se forma la imagen y cómo es?</b></p><ol class="steps"><li>1/d<sub>i</sub> = 1/10 − 1/30 = 3/30 − 1/30 = 2/30 → d<sub>i</sub> = 15 cm (positiva: real).</li><li>A = −15/30 = −0,5: invertida y de la mitad del tamaño.</li><li>Coincide con la tabla: el objeto está más allá de C (C está a 20 cm) y la imagen queda entre C y F.</li></ol><p>Respuesta: <b>a 15 cm, real, invertida y de la mitad del tamaño</b></p></div>
<p><b>Espejo plano, dos datos útiles:</b> para verte de cuerpo entero basta un espejo de la <b>mitad de tu altura</b>; y con dos espejos que forman un ángulo θ, el número de imágenes es 360°/θ − 1 (a 90° se ven 3 imágenes).</p>`,

`<h4>Lentes: elementos y potencia</h4>
<p>Una lente tiene dos focos, uno a cada lado, a la misma distancia f. La <b>potencia</b> de una lente se mide en <b>dioptrías</b> (D): P = 1/f, con f en metros. Las convergentes tienen potencia positiva y las divergentes, negativa.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una receta de lentes dice −2 D. ¿Qué tipo de lente es y cuál es su distancia focal? ¿Qué problema corrige?</b></p><ol class="steps"><li>Signo negativo: divergente.</li><li>f = 1/P = 1/(−2) = −0,5 m: su foco está a 50 cm.</li><li>Las divergentes corrigen la miopía.</li></ol><p>Respuesta: <b>divergente, distancia focal de 50 cm, para miopía</b></p></div>
<h4>Imágenes en una lente convergente</h4>
<p>Funciona igual que el espejo cóncavo, con 2F en lugar de C: objeto lejos (más allá de 2F) → imagen real, invertida y pequeña (cámara fotográfica, ojo); objeto entre F y 2F → real, invertida y grande (proyector); objeto entre F y la lente → virtual, derecha y grande (lupa). La misma ecuación 1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub> sirve para lentes.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una lupa tiene f = 5 cm y se pone a 3 cm de una letra. ¿Dónde está la imagen y cuántas veces se ve aumentada?</b></p><ol class="steps"><li>1/d<sub>i</sub> = 1/5 − 1/3 = 3/15 − 5/15 = −2/15 → d<sub>i</sub> = −7,5 cm (virtual, del mismo lado que la letra).</li><li>A = −(−7,5)/3 = +2,5: derecha y 2,5 veces más grande.</li></ol><p>Respuesta: <b>imagen virtual a 7,5 cm, derecha, 2,5 veces mayor</b></p></div>
<p><b>Lente divergente:</b> siempre da imagen virtual, derecha y más pequeña (como la mirilla de una puerta).</p>
<h4>El ojo humano y sus defectos</h4>
<p>La córnea y el cristalino forman un sistema <b>convergente</b> que proyecta una imagen <b>real e invertida</b> en la retina (el cerebro la "endereza"). El cristalino cambia de forma para enfocar objetos a distintas distancias: es la <b>acomodación</b>.</p>
<table class="qtable"><tr><th>Defecto</th><th>Qué ve mal</th><th>Dónde se forma la imagen</th><th>Lente que lo corrige</th></tr>
<tr><td>Miopía</td><td>De lejos</td><td>Antes de la retina</td><td>Divergente</td></tr>
<tr><td>Hipermetropía</td><td>De cerca</td><td>Detrás de la retina</td><td>Convergente</td></tr>
<tr><td>Presbicia ("vista cansada", con la edad)</td><td>De cerca</td><td>Detrás de la retina (el cristalino pierde elasticidad)</td><td>Convergente</td></tr>
<tr><td>Astigmatismo</td><td>Distorsionado a toda distancia</td><td>Córnea con curvatura irregular</td><td>Lentes cilíndricas</td></tr></table>`,

`<h4>Cómo funciona cada instrumento</h4>
<table class="qtable"><tr><th>Instrumento</th><th>Qué usa</th><th>Imagen que forma</th></tr>
<tr><td>Cámara fotográfica</td><td>Lente convergente</td><td>Real, invertida y pequeña sobre el sensor</td></tr>
<tr><td>Proyector</td><td>Lente convergente con el objeto entre F y 2F</td><td>Real, invertida y grande sobre la pantalla (por eso la imagen se pone "al revés" dentro del proyector)</td></tr>
<tr><td>Lupa</td><td>Lente convergente con el objeto dentro del foco</td><td>Virtual, derecha y grande</td></tr>
<tr><td>Microscopio</td><td>Dos lentes convergentes: objetivo y ocular</td><td>Final virtual, invertida y muy aumentada</td></tr>
<tr><td>Telescopio refractor</td><td>Lente objetivo y ocular</td><td>Aumenta el tamaño aparente de objetos lejanos</td></tr>
<tr><td>Telescopio reflector</td><td>Espejo cóncavo principal (más un espejo secundario y ocular)</td><td>Igual, pero con espejos, que se pueden hacer mucho más grandes que una lente</td></tr>
<tr><td>Periscopio</td><td>Dos espejos planos (o prismas) a 45°</td><td>Permite ver por encima de un obstáculo</td></tr></table>
<p>Los grandes telescopios ópticos modernos, como los que hay en el norte de Chile, son <b>reflectores</b>: un espejo grande se puede apoyar por detrás y no se deforma ni separa los colores como una lente gigante.</p>
<p><b>Fibra óptica:</b> un hilo de vidrio muy puro, rodeado de un material con menor índice de refracción. La luz entra con un ángulo tal que, al llegar a la pared, supera el ángulo crítico y se refleja totalmente, una y otra vez. Se usa en internet de alta velocidad y en medicina (endoscopios, para ver dentro del cuerpo).</p>`
],
nuevas: [
{t:"Materia completa: imágenes reales y virtuales, paso a paso", body:`
<h4>1. Real o virtual</h4>
<table class="qtable"><tr><th></th><th>Imagen real</th><th>Imagen virtual</th></tr><tr><td>Cómo se forma</td><td>Se cruzan los rayos de luz</td><td>Se cruzan las prolongaciones de los rayos</td></tr><tr><td>¿Se proyecta en una pantalla?</td><td>Sí</td><td>No</td></tr><tr><td>Orientación (con un solo espejo o lente)</td><td>Invertida</td><td>Derecha</td></tr><tr><td>Ejemplos</td><td>Cine, cámara, retina</td><td>Espejo plano, lupa, retrovisor</td></tr></table>
<h4>2. Resumen de espejos y lentes</h4>
<table class="qtable"><tr><th>Elemento</th><th>Comportamiento</th><th>Imagen típica</th><th>Uso</th></tr>
<tr><td>Espejo plano</td><td>Refleja sin concentrar</td><td>Virtual, derecha, igual tamaño, a la misma distancia</td><td>Espejo del baño</td></tr>
<tr><td>Espejo cóncavo</td><td>Convergente</td><td>Depende de la distancia: real e invertida (lejos) o virtual y aumentada (muy cerca)</td><td>Maquillaje, focos de auto, telescopios, antenas parabólicas</td></tr>
<tr><td>Espejo convexo</td><td>Divergente</td><td>Siempre virtual, derecha y menor</td><td>Retrovisores, esquinas de estacionamientos, supermercados</td></tr>
<tr><td>Lente convergente</td><td>Junta los rayos</td><td>Igual que el cóncavo</td><td>Lupa, cámara, proyector, hipermetropía</td></tr>
<tr><td>Lente divergente</td><td>Separa los rayos</td><td>Siempre virtual, derecha y menor</td><td>Miopía, mirilla</td></tr></table>
<h4>3. Cómo usar la ecuación sin equivocarse</h4>
<ol><li>Escribe f con su signo: + para cóncavo o lente convergente, − para convexo o lente divergente.</li><li>Despeja 1/d<sub>i</sub> = 1/f − 1/d<sub>o</sub>.</li><li>Si d<sub>i</sub> sale positiva → imagen real. Negativa → virtual.</li><li>A = −d<sub>i</sub>/d<sub>o</sub>: si el valor de A (sin signo) es mayor que 1, la imagen es más grande; si A es negativo, está invertida.</li></ol>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un espejo convexo tiene f = −20 cm. Un objeto está a 20 cm del espejo. ¿Cómo es la imagen?</b></p><ol class="steps"><li>1/d<sub>i</sub> = −1/20 − 1/20 = −2/20 = −1/10 → d<sub>i</sub> = −10 cm: virtual.</li><li>A = −(−10)/20 = +0,5: derecha y de la mitad del tamaño.</li></ol><p>Respuesta: <b>virtual, derecha y de la mitad del tamaño</b>. Por eso los retrovisores advierten que los objetos están más cerca de lo que parecen: se ven más pequeños.</p></div>
<h4>4. Espejos parabólicos y antenas</h4>
<p>Un espejo con forma de parábola concentra en su foco todos los rayos paralelos que llegan. Funciona en los dos sentidos: las antenas satelitales y los radiotelescopios reúnen la señal en el foco; los focos de un auto y las linternas ponen la ampolleta en el foco para que la luz salga en un haz paralelo.</p>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Con una lente convergente de distancia focal 10 cm, un grupo de estudiantes mueve una vela y busca en una pantalla la posición donde se ve nítida su imagen:</b></p>
<table class="qtable"><tr><th>Distancia vela–lente (cm)</th><td>15</td><td>20</td><td>30</td><td>60</td></tr><tr><th>Distancia lente–pantalla (cm)</th><td>30</td><td>20</td><td>15</td><td>12</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Al alejar la vela de la lente, la imagen se forma más cerca de la lente.<br>II. Cuando la vela está a 20 cm, la imagen tiene el mismo tamaño que la vela.<br>III. Si la vela se pone a 5 cm, se podrá ver su imagen nítida en la pantalla.</p>
<ol class="steps"><li>De 15 a 60 cm, la pantalla pasa de 30 a 12 cm: I correcta.</li><li>A 20 cm (= 2f), d<sub>i</sub> = 20 cm y A = −20/20 = −1: mismo tamaño (invertida). II correcta.</li><li>A 5 cm la vela está dentro del foco: 1/d<sub>i</sub> = 1/10 − 1/5 = −1/10, d<sub>i</sub> = −10 cm, imagen virtual: no se proyecta. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Una persona está a 3 m de un espejo plano y camina hacia él a 0,5 m/s. ¿A qué distancia está de su imagen después de 2 s, y con qué rapidez se le acerca su imagen?</b></p>
<ol class="steps"><li>En 2 s avanza 1 m: queda a 2 m del espejo.</li><li>La imagen está 2 m detrás del espejo: distancia persona–imagen = 4 m.</li><li>La imagen también se acerca al espejo a 0,5 m/s; respecto de la persona, se acercan a 0,5 + 0,5 = 1 m/s.</li></ol><p>Respuesta: <b>4 m; la imagen se le acerca a 1 m/s</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Un espejo de maquillaje cóncavo tiene f = 20 cm. ¿Dónde debe poner la cara una persona para verse derecha y aumentada? Si la pone a 10 cm, ¿cuánto se aumenta?</b></p>
<ol class="steps"><li>Para imagen virtual, derecha y mayor, el objeto debe estar entre el foco y el espejo: a menos de 20 cm.</li><li>A 10 cm: 1/d<sub>i</sub> = 1/20 − 1/10 = −1/20 → d<sub>i</sub> = −20 cm.</li><li>A = −(−20)/10 = +2.</li></ol><p>Respuesta: <b>a menos de 20 cm; a 10 cm se ve 2 veces más grande</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Una persona lee bien el celular pero ve borrosos los letreros de la calle. ¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Tiene miopía.<br>II. En su ojo, la imagen de los objetos lejanos se forma antes de la retina.<br>III. Debe usar lentes convergentes.</b></p>
<ol class="steps"><li>Ve mal de lejos: miopía. I correcta.</li><li>En la miopía, la imagen se forma antes de la retina. II correcta.</li><li>Se corrige con lente divergente. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Un proyector tiene una lente con f = 10 cm y la diapositiva se pone a 12 cm de la lente. ¿A qué distancia debe estar la pantalla y cuántas veces se amplía la imagen?</b></p>
<ol class="steps"><li>1/d<sub>i</sub> = 1/10 − 1/12 = 6/60 − 5/60 = 1/60 → d<sub>i</sub> = 60 cm.</li><li>A = −60/12 = −5: invertida y 5 veces más grande.</li><li>Por eso la diapositiva se pone al revés: así la imagen sale derecha.</li></ol><p>Respuesta: <b>a 60 cm; 5 veces mayor e invertida</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) Te paras a 1,5 m de un espejo plano. ¿A qué distancia de ti está tu imagen?</p>
<details><summary>Ver solución</summary><p>La imagen está 1,5 m detrás del espejo: <b>3 m</b> de ti.</p></details>
<p><b>2.</b> (Básico) Un espejo cóncavo tiene un radio de curvatura de 40 cm. ¿Cuál es su distancia focal?</p>
<details><summary>Ver solución</summary><p>f = R/2 = <b>20 cm</b>.</p></details>
<p><b>3.</b> (Básico) ¿Qué tipo de espejo se pone en las esquinas de los estacionamientos? ¿Por qué?</p>
<details><summary>Ver solución</summary><p><b>Convexo</b>: muestra un campo de visión más amplio, aunque las imágenes se ven más pequeñas.</p></details>
<p><b>4.</b> (Intermedio) Una lente tiene una potencia de +4 D. ¿Qué tipo de lente es y cuál es su distancia focal?</p>
<details><summary>Ver solución</summary><p>Positiva: <b>convergente</b>. f = 1/4 m = <b>25 cm</b>.</p></details>
<p><b>5.</b> (Intermedio) Un objeto está a 40 cm de una lente convergente de f = 20 cm. ¿Dónde se forma la imagen y cómo es?</p>
<details><summary>Ver solución</summary><p>1/d<sub>i</sub> = 1/20 − 1/40 = 1/40 → d<sub>i</sub> = <b>40 cm</b>. A = −1: <b>real, invertida, mismo tamaño</b> (el objeto está en 2F).</p></details>
<p><b>6.</b> (Intermedio) ¿Cuántas imágenes ves de una moneda entre dos espejos planos que forman 60°?</p>
<details><summary>Ver solución</summary><p>360/60 − 1 = <b>5 imágenes</b>.</p></details>
<p><b>7.</b> (Intermedio) Una persona de 1,70 m quiere verse de cuerpo entero en un espejo plano. ¿Qué altura mínima debe tener el espejo?</p>
<details><summary>Ver solución</summary><p>La mitad de su altura: <b>0,85 m</b> (bien ubicado), sin importar a qué distancia se pare.</p></details>
<p><b>8.</b> (Intermedio) Un objeto se pone justo en el foco de un espejo cóncavo. ¿Qué pasa con la imagen?</p>
<details><summary>Ver solución</summary><p><b>No se forma imagen</b>: los rayos reflejados salen paralelos (así funcionan los focos de un auto).</p></details>
<p><b>9.</b> (PAES) Un abuelo necesita lentes para leer el diario, pero ve bien de lejos. ¿Qué tiene y qué lente necesita?</p>
<details><summary>Ver solución</summary><p><b>Presbicia</b> (vista cansada por la edad): lente <b>convergente</b> para leer.</p></details>
<p><b>10.</b> (PAES) ¿Cuál(es) instrumento(s) forma(n) una imagen real? I. Cámara fotográfica. II. Lupa. III. Proyector.</p>
<details><summary>Ver solución</summary><p><b>Solo I y III</b>: ambos forman la imagen sobre algo (sensor y pantalla). La lupa da imagen virtual.</p></details>
<p><b>11.</b> (PAES) ¿Por qué los telescopios más grandes del mundo son reflectores y no refractores?</p>
<details><summary>Ver solución</summary><p>Un espejo se apoya por detrás y no se deforma con su peso; una lente enorme se deformaría y además separa los colores. Los espejos se pueden hacer <b>mucho más grandes</b>.</p></details>
<p><b>12.</b> (PAES) La imagen en la retina es real e invertida. ¿Por qué vemos el mundo derecho?</p>
<details><summary>Ver solución</summary><p>Porque el <b>cerebro</b> interpreta la información y la "endereza". El ojo funciona como una cámara: una lente convergente forma una imagen real e invertida.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"El espejo plano invierte arriba y abajo."</b> No: la imagen es derecha; lo que percibimos invertido es izquierda-derecha.</li>
<li><b>Creer que el espejo cóncavo siempre aumenta.</b> Solo si el objeto está entre el foco y el espejo; de lejos, achica e invierte.</li>
<li><b>Confundir miopía e hipermetropía.</b> Miope: ve mal de lejos → divergente (truco: Miopía → Menos).</li>
<li><b>Pensar que una imagen virtual "no existe".</b> Se ve perfectamente; lo que no se puede es proyectarla en una pantalla.</li>
<li><b>Olvidar los signos en la ecuación.</b> En el convexo y en la lente divergente, f es negativa.</li>
<li><b>Confundir telescopio reflector con refractor.</b> Reflector = espejos (reflexión). Refractor = lentes (refracción).</li>
<li><b>Decir que la fibra óptica funciona por refracción.</b> Funciona por reflexión total interna.</li>
</ul>`}
]
}
});

/* ============ 5. DESCRIPCIÓN DEL MOVIMIENTO Y 6. MRU / MRUA ============ */
Object.assign(window.MATERIA, {
"fis:movimiento": {
add: [
`<h4>Magnitudes escalares y vectoriales</h4>
<p>Para describir un movimiento usamos dos tipos de magnitudes:</p>
<table class="qtable"><tr><th>Escalares (solo un número y unidad)</th><th>Vectoriales (número, dirección y sentido)</th></tr><tr><td>Tiempo, distancia recorrida, rapidez, masa</td><td>Posición, desplazamiento, velocidad, aceleración, fuerza</td></tr></table>
<p>En una línea recta, el <b>sentido</b> se indica con el <b>signo</b>: elegimos un sentido positivo (por ejemplo, hacia la derecha o hacia el norte) y lo contrario es negativo. Una posición x = −20 m significa "20 m del lado negativo del origen".</p>
<h4>La trayectoria depende del observador</h4>
<p>Un pasajero suelta una pelota dentro de un tren que va con velocidad constante. Para el pasajero, la pelota cae en línea recta vertical. Para una persona en el andén, la pelota avanza junto con el tren mientras cae: describe una <b>curva</b> (una parábola). Las dos descripciones son correctas: la trayectoria depende del sistema de referencia.</p>
<p>Un <b>sistema de referencia inercial</b> es uno que está en reposo o se mueve con velocidad constante (sin acelerar). En la práctica, el suelo se considera inercial para movimientos cotidianos.</p>`,

`<h4>Desplazamiento en una recta: Δx = x<sub>final</sub> − x<sub>inicial</sub></h4>
<p>El signo de Δx dice hacia dónde fue el cambio neto de posición.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un perro parte en x = −3 m, corre hasta x = 5 m y luego vuelve hasta x = 1 m. ¿Qué distancia recorrió y cuál fue su desplazamiento?</b></p><ol class="steps"><li>Primer tramo: de −3 a 5, recorre 8 m.</li><li>Segundo tramo: de 5 a 1, recorre 4 m.</li><li>Distancia: 8 + 4 = 12 m.</li><li>Desplazamiento: 1 − (−3) = +4 m (4 m en sentido positivo).</li></ol><p>Respuesta: <b>distancia 12 m, desplazamiento +4 m</b></p></div>
<p class="key"><b>Ojo:</b> la distancia recorrida nunca puede ser menor que el valor del desplazamiento. Son iguales solo si el móvil va en línea recta sin devolverse.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una ciclista da media vuelta a una pista circular de 400 m de perímetro. ¿Qué distancia recorrió y cuánto mide su desplazamiento?</b></p><ol class="steps"><li>Distancia: la mitad del perímetro, 200 m.</li><li>Termina en el punto opuesto: el desplazamiento es el diámetro.</li><li>Perímetro = π · d → d = 400 / π ≈ 127 m.</li></ol><p>Respuesta: <b>200 m y unos 127 m</b></p></div>`,

`<h4>Conversión de unidades</h4>
<p>1 km/h = 1.000 m / 3.600 s = 1/3,6 m/s. Por eso: <b>de km/h a m/s se divide por 3,6</b> y <b>de m/s a km/h se multiplica por 3,6</b>. Valores útiles: 36 km/h = 10 m/s; 72 km/h = 20 m/s; 90 km/h = 25 m/s; 108 km/h = 30 m/s.</p>
<h4>La trampa de la rapidez media</h4>
<p>La rapidez media NO es el promedio de las rapideces de cada tramo (salvo que los tramos duren lo mismo). Siempre se calcula como distancia total dividida por tiempo total.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un auto recorre 60 km a 60 km/h y luego otros 60 km a 30 km/h. ¿Cuál fue su rapidez media?</b></p><ol class="steps"><li>Tiempo del primer tramo: 60 / 60 = 1 h.</li><li>Tiempo del segundo tramo: 60 / 30 = 2 h.</li><li>Rapidez media = 120 km / 3 h = 40 km/h.</li><li>La alternativa trampa es 45 km/h (el promedio de 60 y 30): pasó más tiempo yendo lento.</li></ol><p>Respuesta: <b>40 km/h</b></p></div>
<h4>Más sobre la aceleración</h4>
<ul><li>Si la aceleración tiene el <b>mismo signo</b> que la velocidad, el móvil aumenta su rapidez; si tiene <b>signo contrario</b>, la disminuye (frena).</li><li>Un móvil que va hacia el lado negativo y frena tiene aceleración <b>positiva</b>.</li><li>En un movimiento circular con rapidez constante, la velocidad cambia de dirección: sí hay aceleración (apunta hacia el centro de la curva y se llama centrípeta).</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un bus va a 25 m/s y se detiene en 5 s. ¿Cuál es su aceleración?</b></p><ol class="steps"><li>Δv = 0 − 25 = −25 m/s.</li><li>a = −25 / 5 = −5 m/s².</li></ol><p>Respuesta: <b>−5 m/s²</b> (el signo menos indica que la aceleración apunta contra el movimiento)</p></div>`,

`<h4>El principio de relatividad de Galileo</h4>
<p>Galileo notó que, dentro de un barco que navega con velocidad constante y sin sacudidas, todo ocurre igual que en tierra: una piedra soltada desde el mástil cae al pie del mástil, las moscas vuelan normalmente y no hay experimento mecánico que permita saber, sin mirar afuera, si el barco se mueve. En lenguaje actual: <b>las leyes de la mecánica son las mismas en todos los sistemas de referencia inerciales</b>.</p>
<h4>Suma de velocidades (transformación de Galileo)</h4>
<p class="key">Velocidad respecto del suelo = velocidad respecto del vehículo + velocidad del vehículo respecto del suelo</p>
<p>(con signos según el sentido). Ejemplos:</p>
<ul><li>Escalera mecánica que sube a 1 m/s y persona que sube caminando a 1,5 m/s respecto de la escalera: 2,5 m/s respecto del edificio.</li><li>Si la persona baja caminando a 1,5 m/s por la misma escalera que sube: −1,5 + 1 = −0,5 m/s: baja lentamente.</li><li>Un avión que vuela a 250 km/h respecto del aire, con viento a favor de 50 km/h, avanza a 300 km/h respecto del suelo; con viento en contra, a 200 km/h.</li></ul>
<h4>Velocidades perpendiculares</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un bote cruza un río remando a 4 m/s perpendicular a la orilla. La corriente lleva el agua a 3 m/s. ¿Con qué rapidez se mueve el bote respecto de la orilla?</b></p><ol class="steps"><li>Las velocidades son perpendiculares: se combinan con Pitágoras.</li><li>v = √(4² + 3²) = √25 = 5 m/s.</li><li>Si el río mide 60 m de ancho, cruza en 60 / 4 = 15 s, y la corriente lo arrastra 3 · 15 = 45 m río abajo.</li></ol><p>Respuesta: <b>5 m/s</b></p></div>
<p class="key"><b>Ojo:</b> la relatividad de Galileo funciona muy bien en la vida diaria, pero falla con velocidades cercanas a la de la luz. Para la luz, Einstein mostró que su rapidez es la misma para todos los observadores (relatividad especial).</p>`
],
nuevas: [
{t:"Materia completa: cómo se describe un movimiento", body:`
<h4>1. Los ingredientes de una descripción</h4>
<ol><li><b>Sistema de referencia:</b> origen, ejes con sentido positivo y un reloj.</li><li><b>Posición</b> en cada instante (x).</li><li><b>Trayectoria:</b> la línea que dibuja el móvil.</li><li><b>Cómo cambia la posición</b> (velocidad) y <b>cómo cambia la velocidad</b> (aceleración).</li></ol>
<h4>2. Tipos de movimiento según la trayectoria</h4>
<table class="qtable"><tr><th>Trayectoria</th><th>Nombre</th><th>Ejemplo</th></tr><tr><td>Línea recta</td><td>Rectilíneo</td><td>Auto en una carretera recta, objeto que cae</td></tr><tr><td>Circunferencia</td><td>Circular</td><td>Rueda, satélite, carrusel</td></tr><tr><td>Parábola</td><td>Parabólico</td><td>Pelota lanzada en diagonal</td></tr><tr><td>Otra curva</td><td>Curvilíneo</td><td>Auto en un camino de montaña</td></tr></table>
<h4>3. Las cuatro magnitudes clave</h4>
<table class="qtable"><tr><th>Magnitud</th><th>Definición</th><th>Unidad SI</th><th>Tipo</th></tr>
<tr><td>Distancia recorrida</td><td>Largo total del camino</td><td>m</td><td>Escalar</td></tr>
<tr><td>Desplazamiento</td><td>Δx = x<sub>f</sub> − x<sub>i</sub></td><td>m</td><td>Vector</td></tr>
<tr><td>Rapidez media</td><td>distancia / tiempo</td><td>m/s</td><td>Escalar</td></tr>
<tr><td>Velocidad media</td><td>Δx / Δt</td><td>m/s</td><td>Vector</td></tr>
<tr><td>Aceleración media</td><td>Δv / Δt</td><td>m/s²</td><td>Vector</td></tr></table>
<h4>4. Velocidad media e instantánea</h4>
<p>La <b>velocidad media</b> mira solo el inicio y el final de un intervalo. La <b>instantánea</b> es la de un momento preciso (la del velocímetro). Si la velocidad es constante, ambas coinciden. En un gráfico posición-tiempo, la velocidad instantánea es la pendiente de la recta tangente a la curva en ese punto.</p>
<h4>5. Movimiento relativo</h4>
<ul><li>Mismo sentido: la rapidez de uno respecto del otro es la <b>diferencia</b>.</li><li>Sentidos opuestos: la rapidez con que se acercan o se alejan es la <b>suma</b>.</li><li>Perpendiculares: se combinan con <b>Pitágoras</b>.</li></ul>
<h4>6. Encuentros entre dos móviles</h4>
<p>Si dos móviles se acercan de frente, el tiempo hasta encontrarse es: t = distancia que los separa / (suma de sus rapideces). Si uno persigue al otro en el mismo sentido: t = distancia / (diferencia de rapideces).</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Dos trenes están separados por 300 km y viajan uno hacia el otro: A a 100 km/h y B a 50 km/h. ¿Cuándo y dónde se cruzan?</b></p><ol class="steps"><li>Se acercan a 100 + 50 = 150 km/h.</li><li>t = 300 / 150 = 2 h.</li><li>A recorre 100 · 2 = 200 km; B, 50 · 2 = 100 km (suman 300).</li></ol><p>Respuesta: <b>a las 2 h, a 200 km del punto de partida de A</b></p></div>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un corredor se mueve por una calle recta. Su posición, medida desde un poste, es:</b></p>
<table class="qtable"><tr><th>t (s)</th><td>0</td><td>10</td><td>20</td><td>30</td><td>40</td></tr><tr><th>x (m)</th><td>0</td><td>50</td><td>100</td><td>100</td><td>40</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Entre 20 s y 30 s el corredor estuvo detenido.<br>II. Su rapidez media entre 0 y 40 s fue 4 m/s.<br>III. Su velocidad media entre 0 y 40 s fue 1 m/s.</p>
<ol class="steps"><li>De 20 a 30 s la posición no cambia (100 m): detenido. I correcta.</li><li>Distancia: 100 m de ida + 60 m de vuelta = 160 m. Rapidez media = 160 / 40 = 4 m/s. II correcta.</li><li>Desplazamiento: 40 − 0 = 40 m. Velocidad media = 40 / 40 = 1 m/s. III correcta.</li></ol><p>Respuesta: <b>I, II y III</b>. Dato extra: entre 30 y 40 s su velocidad fue (40 − 100)/10 = −6 m/s (vuelve hacia el poste).</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Dentro de un tren que avanza en línea recta con velocidad constante, un pasajero deja caer una llave. ¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Para el pasajero, la llave cae verticalmente a sus pies.<br>II. Para una persona en el andén, la llave describe una curva.<br>III. Para la persona en el andén, la llave cae detrás del pasajero porque el tren avanza.</b></p>
<ol class="steps"><li>La llave ya tenía la velocidad del tren y la mantiene (inercia). Respecto del tren, solo cae: I correcta.</li><li>Desde el andén, avanza mientras cae: trayectoria curva (parabólica). II correcta.</li><li>Como la llave avanza igual que el tren, cae a los pies del pasajero para cualquier observador. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b>. Es justamente el principio de relatividad de Galileo.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Una persona camina por una escalera mecánica que sube a 0,8 m/s. ¿Con qué velocidad se mueve respecto del edificio si (a) sube caminando a 1,2 m/s respecto de la escalera, (b) baja caminando a 1,2 m/s respecto de la escalera?</b></p>
<ol class="steps"><li>Sentido positivo: hacia arriba.</li><li>(a) 1,2 + 0,8 = 2 m/s hacia arriba.</li><li>(b) −1,2 + 0,8 = −0,4 m/s: baja a 0,4 m/s.</li></ol><p>Respuesta: <b>(a) 2 m/s hacia arriba; (b) 0,4 m/s hacia abajo</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Una persona va a su trabajo en bicicleta a 20 km/h (10 km) y vuelve por el mismo camino a 30 km/h. ¿Cuál fue su rapidez media y su velocidad media en el viaje completo?</b></p>
<ol class="steps"><li>Ida: 10 / 20 = 0,5 h. Vuelta: 10 / 30 = 1/3 h.</li><li>Tiempo total: 0,5 + 0,333… = 5/6 h.</li><li>Rapidez media: 20 km ÷ 5/6 h = 24 km/h (no 25, que sería el promedio simple).</li><li>Velocidad media: volvió al punto de partida, desplazamiento 0 → 0 km/h.</li></ol><p>Respuesta: <b>24 km/h y 0 km/h</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Un auto que va a 90 km/h adelanta a un camión que va a 70 km/h en el mismo sentido. ¿Cuánto tarda en sacarle 1 km de ventaja?</b></p>
<ol class="steps"><li>Rapidez relativa: 90 − 70 = 20 km/h.</li><li>t = 1 km / 20 km/h = 0,05 h.</li><li>0,05 · 60 = 3 min.</li></ol><p>Respuesta: <b>3 minutos</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) Convierte 108 km/h a m/s y 15 m/s a km/h.</p>
<details><summary>Ver solución</summary><p>108 ÷ 3,6 = <b>30 m/s</b>. 15 · 3,6 = <b>54 km/h</b>.</p></details>
<p><b>2.</b> (Básico) Un auto recorre 150 km en 2 h 30 min. ¿Cuál es su rapidez media?</p>
<details><summary>Ver solución</summary><p>2 h 30 min = 2,5 h. 150 / 2,5 = <b>60 km/h</b>.</p></details>
<p><b>3.</b> (Básico) Un móvil pasa de x = 2 m a x = −6 m. ¿Cuál es su desplazamiento?</p>
<details><summary>Ver solución</summary><p>Δx = −6 − 2 = <b>−8 m</b> (8 m en sentido negativo).</p></details>
<p><b>4.</b> (Básico) Una moto parte del reposo y alcanza 72 km/h en 8 s. ¿Cuál es su aceleración media?</p>
<details><summary>Ver solución</summary><p>72 km/h = 20 m/s. a = 20 / 8 = <b>2,5 m/s²</b>.</p></details>
<p><b>5.</b> (Intermedio) Un auto va a 30 m/s y frena hasta detenerse en 6 s. ¿Cuál es su aceleración?</p>
<details><summary>Ver solución</summary><p>a = (0 − 30) / 6 = <b>−5 m/s²</b>.</p></details>
<p><b>6.</b> (Intermedio) Una persona camina hacia atrás a 1,5 m/s dentro de un tren que avanza a 25 m/s. ¿Cuál es su velocidad respecto del andén?</p>
<details><summary>Ver solución</summary><p>25 − 1,5 = <b>23,5 m/s</b> en el sentido del tren.</p></details>
<p><b>7.</b> (Intermedio) Una nadadora cruza un río nadando a 3 m/s perpendicular a la orilla; la corriente es de 4 m/s. El río mide 30 m de ancho. ¿Cuál es su rapidez respecto de la orilla, cuánto tarda en cruzar y cuánto la arrastra la corriente?</p>
<details><summary>Ver solución</summary><p>v = √(9 + 16) = <b>5 m/s</b>. Tiempo: 30 / 3 = <b>10 s</b>. Arrastre: 4 · 10 = <b>40 m</b> río abajo.</p></details>
<p><b>8.</b> (Intermedio) Dos ciclistas parten al mismo tiempo desde dos pueblos separados por 36 km y pedalean uno hacia el otro a 10 km/h y 8 km/h. ¿Cuándo se encuentran?</p>
<details><summary>Ver solución</summary><p>Se acercan a 18 km/h: t = 36 / 18 = <b>2 h</b>.</p></details>
<p><b>9.</b> (Intermedio) ¿Puede un cuerpo tener rapidez constante y, aun así, estar acelerando? Explica.</p>
<details><summary>Ver solución</summary><p><b>Sí</b>: en una curva la velocidad cambia de dirección aunque su valor sea constante. Por ejemplo, un auto en una rotonda a 30 km/h constantes.</p></details>
<p><b>10.</b> (PAES) Un atleta recorre 3 vueltas completas de una pista de 400 m en 4 minutos. ¿Cuál(es) es (son) correcta(s)? I. Su distancia recorrida es 1.200 m. II. Su desplazamiento es 0 m. III. Su rapidez media es 5 m/s.</p>
<details><summary>Ver solución</summary><p>I: 3 · 400 = 1.200 m, correcta. II: vuelve al inicio, correcta. III: 1.200 m / 240 s = 5 m/s, correcta. <b>I, II y III</b>.</p></details>
<p><b>11.</b> (PAES) Según el principio de relatividad de Galileo, una persona dentro de un barco que navega con velocidad constante y sin ventanas:<br>A) puede saber que se mueve porque los objetos caen hacia atrás B) no puede saber si el barco se mueve mediante experimentos mecánicos C) siente una fuerza hacia atrás D) ve que los objetos caen más lento</p>
<details><summary>Ver solución</summary><p><b>B</b>. En un sistema inercial, la mecánica funciona igual que en reposo.</p></details>
<p><b>12.</b> (PAES) Un auto viaja con lluvia que cae verticalmente respecto del suelo. ¿Por qué el conductor ve que las gotas golpean el parabrisas en diagonal?</p>
<details><summary>Ver solución</summary><p>Respecto del auto, cada gota tiene su velocidad de caída más una velocidad <b>hacia atrás</b> igual a la del auto. La combinación es una dirección inclinada: el movimiento depende del sistema de referencia.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Promediar rapideces de tramos.</b> La rapidez media es distancia total / tiempo total.</li>
<li><b>Confundir distancia con desplazamiento.</b> En un viaje de ida y vuelta, el desplazamiento es 0 aunque hayas recorrido mucho.</li>
<li><b>Olvidar convertir unidades.</b> No mezcles km/h con segundos: pasa todo a m y s (÷ 3,6).</li>
<li><b>Pensar que aceleración negativa siempre significa frenar.</b> Depende del signo de la velocidad.</li>
<li><b>Creer que "a rapidez constante no hay aceleración".</b> En una curva, sí la hay.</li>
<li><b>Sumar velocidades cuando van en el mismo sentido para calcular la rapidez relativa.</b> Mismo sentido: se restan. Sentidos opuestos: se suman.</li>
<li><b>Creer que existe un sistema de referencia "verdadero".</b> Todos los inerciales son igual de válidos.</li>
</ul>`}
]
},

"fis:mru": {
add: [
`<h4>MRU con signos</h4>
<p>En x = x₀ + v · t, la velocidad puede ser negativa: significa que el móvil avanza hacia el lado negativo (su posición disminuye).</p>
<table class="qtable"><tr><th>t (s)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>x (m)</th><td>5</td><td>8</td><td>11</td><td>14</td><td>17</td></tr></table>
<p>Cada segundo la posición aumenta 3 m: MRU con v = 3 m/s y x₀ = 5 m. En un gráfico x-t, estos puntos forman una recta de pendiente (17 − 5)/(4 − 0) = 3 m/s.</p>
<h4>Comparar rectas en un gráfico x-t</h4>
<ul><li>Recta más <b>empinada</b> → mayor rapidez.</li><li>Recta que <b>sube</b> → velocidad positiva; que <b>baja</b> → negativa.</li><li>Recta <b>horizontal</b> → reposo.</li><li>Donde se <b>cruzan</b> dos rectas → los móviles están en la misma posición en ese instante (se encuentran).</li></ul>
<h4>Problemas de encuentro</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>El auto A parte desde x = 0 a 10 m/s y el auto B parte al mismo tiempo desde x = 200 m hacia A, a 15 m/s. ¿Cuándo y dónde se encuentran?</b></p><ol class="steps"><li>Ecuaciones: x<sub>A</sub> = 10t; x<sub>B</sub> = 200 − 15t (velocidad negativa).</li><li>Se encuentran cuando x<sub>A</sub> = x<sub>B</sub>: 10t = 200 − 15t → 25t = 200 → t = 8 s.</li><li>Posición: x = 10 · 8 = 80 m.</li></ol><p>Respuesta: <b>a los 8 s, en x = 80 m</b></p></div>
<h4>Área con signo</h4>
<p>En un gráfico v-t, el área bajo el eje horizontal (velocidad negativa) cuenta como desplazamiento negativo. Si un móvil va a −4 m/s durante 5 s, su desplazamiento es −20 m. Para la <b>distancia</b> recorrida se suman todas las áreas como positivas.</p>`,

`<h4>Tres ecuaciones del MRUA</h4>
<div class="formulas"><h4>Fórmulas</h4><ul><li>v = v₀ + a · t</li><li>x = x₀ + v₀ · t + ½ · a · t²</li><li>v² = v₀² + 2 · a · Δx (útil cuando no te dan el tiempo)</li><li>Velocidad media en MRUA: (v₀ + v) / 2, así que Δx = (v₀ + v)/2 · t</li></ul></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un auto a 20 m/s frena con a = −4 m/s². ¿Qué distancia recorre hasta detenerse?</b></p><ol class="steps"><li>Sin tiempo: v² = v₀² + 2aΔx → 0 = 400 + 2 · (−4) · Δx.</li><li>8Δx = 400 → Δx = 50 m.</li><li>Comprobación con el tiempo (5 s): Δx = (20 + 0)/2 · 5 = 50 m. ✓</li></ol><p>Respuesta: <b>50 m</b></p></div>
<p class="key"><b>Ojo:</b> la distancia de frenado es proporcional al <b>cuadrado</b> de la rapidez. Si el auto fuera a 40 m/s (el doble) con la misma aceleración, necesitaría 1.600/8 = 200 m: el cuádruple. Por eso la velocidad es tan peligrosa.</p>
<h4>Cómo se ve un MRUA en una tabla</h4>
<table class="qtable"><tr><th>t (s)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>x (m)</th><td>0</td><td>1</td><td>4</td><td>9</td><td>16</td></tr><tr><th>Avance en ese segundo (m)</th><td>—</td><td>1</td><td>3</td><td>5</td><td>7</td></tr></table>
<p>Parte del reposo con a = 2 m/s² (x = t²). Las distancias recorridas en segundos sucesivos crecen como 1, 3, 5, 7…: esa es la "firma" de un MRUA desde el reposo, que Galileo descubrió con planos inclinados. La posición NO es proporcional al tiempo, sino a su cuadrado: al doble de tiempo, cuatro veces la distancia.</p>
<p><b>Gráfico x-t del MRUA:</b> una parábola. Si acelera en sentido positivo, la curva es cada vez más empinada; si frena, cada vez más plana, hasta quedar horizontal cuando se detiene.</p>`,

`<h4>Lanzamiento vertical hacia arriba</h4>
<p>Es un MRUA con a = −g (tomando hacia arriba como positivo). Al subir, la rapidez disminuye 10 m/s cada segundo; en el punto más alto la velocidad es <b>0</b>, pero la aceleración sigue siendo g hacia abajo. Luego baja como caída libre.</p>
<div class="formulas"><h4>Fórmulas</h4><ul><li>Tiempo de subida: t = v₀ / g</li><li>Altura máxima: h = v₀² / (2g)</li><li>Vuelve al punto de lanzamiento con la misma rapidez, en el doble del tiempo de subida (sin aire)</li></ul></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se lanza una pelota hacia arriba a 20 m/s (g = 10 m/s²). ¿Cuánto tarda en llegar arriba, qué altura alcanza y cuándo vuelve a la mano?</b></p><ol class="steps"><li>Subida: t = 20 / 10 = 2 s.</li><li>Altura: h = 400 / 20 = 20 m (comprobación: 20 · 2 − 5 · 4 = 20 m).</li><li>Vuelve a los 4 s, con 20 m/s hacia abajo.</li></ol><p>Respuesta: <b>2 s, 20 m y 4 s</b></p></div>
<h4>Tabla de la caída libre (g = 10 m/s², desde el reposo)</h4>
<table class="qtable"><tr><th>t (s)</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>Rapidez (m/s)</th><td>10</td><td>20</td><td>30</td><td>40</td></tr><tr><th>Distancia caída (m)</th><td>5</td><td>20</td><td>45</td><td>80</td></tr></table>
<p>Con resistencia del aire, la historia cambia: la fricción crece con la rapidez hasta igualar el peso, y desde ahí el cuerpo cae con <b>velocidad constante</b> (velocidad límite). Una hoja de papel extendida cae lento; la misma hoja arrugada cae casi como una piedra.</p>`
],
nuevas: [
{t:"Materia completa: los tres gráficos del movimiento", body:`
<h4>1. Qué significa la pendiente y el área en cada gráfico</h4>
<table class="qtable"><tr><th>Gráfico</th><th>Pendiente</th><th>Área bajo la curva</th></tr>
<tr><td>Posición-tiempo (x-t)</td><td>Velocidad</td><td>No tiene significado útil</td></tr>
<tr><td>Velocidad-tiempo (v-t)</td><td>Aceleración</td><td>Desplazamiento</td></tr>
<tr><td>Aceleración-tiempo (a-t)</td><td>(no se usa)</td><td>Cambio de velocidad (Δv)</td></tr></table>
<h4>2. Forma de cada gráfico según el movimiento</h4>
<table class="qtable"><tr><th>Movimiento</th><th>x-t</th><th>v-t</th><th>a-t</th></tr>
<tr><td>Reposo</td><td>Recta horizontal</td><td>Sobre el eje (v = 0)</td><td>Sobre el eje (a = 0)</td></tr>
<tr><td>MRU</td><td>Recta inclinada</td><td>Recta horizontal</td><td>Sobre el eje (a = 0)</td></tr>
<tr><td>MRUA que acelera</td><td>Parábola cada vez más empinada</td><td>Recta inclinada que se aleja del eje</td><td>Recta horizontal</td></tr>
<tr><td>MRUA que frena</td><td>Parábola cada vez más plana</td><td>Recta inclinada que se acerca al eje</td><td>Recta horizontal (signo contrario a v)</td></tr></table>
<h4>3. Cómo leer un gráfico v-t por tramos</h4>
<ol><li>Divide el gráfico en tramos donde la línea sea recta.</li><li>En cada tramo, calcula la pendiente (Δv/Δt) → aceleración.</li><li>Calcula el área de cada tramo (rectángulo, triángulo o trapecio) → desplazamiento.</li><li>Suma las áreas para el desplazamiento total (restando las que están bajo el eje).</li></ol>
<p>Fórmulas de área: rectángulo = base · altura; triángulo = base · altura / 2; trapecio = (base mayor + base menor) / 2 · altura.</p>
<h4>4. Pasar de un gráfico a otro</h4>
<ul><li>De x-t a v-t: mide la pendiente en cada tramo. Una recta en x-t es un valor constante en v-t.</li><li>De v-t a a-t: mide la pendiente en cada tramo.</li><li>De v-t a x-t: acumula las áreas.</li></ul>
<h4>5. Cuándo usar cada ecuación</h4>
<table class="qtable"><tr><th>Si no te dan…</th><th>Usa</th></tr><tr><td>La posición o distancia</td><td>v = v₀ + a · t</td></tr><tr><td>La velocidad final</td><td>x = x₀ + v₀ · t + ½ · a · t²</td></tr><tr><td>El tiempo</td><td>v² = v₀² + 2 · a · Δx</td></tr><tr><td>La aceleración</td><td>Δx = (v₀ + v)/2 · t</td></tr></table>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. La tabla describe el gráfico velocidad-tiempo de un auto entre dos semáforos (la velocidad cambia de forma uniforme entre cada par de puntos):</b></p>
<table class="qtable"><tr><th>t (s)</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><th>v (m/s)</th><td>0</td><td>6</td><td>12</td><td>12</td><td>12</td><td>0</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Entre 0 y 4 s la aceleración fue 3 m/s².<br>II. Entre 4 y 8 s el auto estuvo detenido.<br>III. La distancia entre los semáforos es 84 m.</p>
<ol class="steps"><li>Pendiente 0–4 s: 12/4 = 3 m/s². I correcta.</li><li>De 4 a 8 s la velocidad es 12 m/s constante: es un MRU, no reposo. II incorrecta (confunde gráfico v-t con x-t).</li><li>Áreas: triángulo 0–4 s: 4 · 12 / 2 = 24 m; rectángulo 4–8 s: 4 · 12 = 48 m; triángulo 8–10 s: 2 · 12 / 2 = 12 m. Total: 84 m. III correcta.</li></ol><p>Respuesta: <b>solo I y III</b>. Además, al frenar la aceleración fue −12/2 = −6 m/s².</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Dos ciclistas, A y B, se mueven por una ciclovía recta. Sus posiciones son:</b></p>
<table class="qtable"><tr><th>t (s)</th><td>0</td><td>10</td><td>20</td><td>30</td></tr><tr><th>x<sub>A</sub> (m)</th><td>0</td><td>50</td><td>100</td><td>150</td></tr><tr><th>x<sub>B</sub> (m)</th><td>240</td><td>210</td><td>180</td><td>150</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. A tiene mayor rapidez que B.<br>II. Se encuentran a los 30 s en x = 150 m.<br>III. B se mueve en el sentido positivo.</p>
<ol class="steps"><li>A: 50 m cada 10 s → 5 m/s. B: −30 m cada 10 s → −3 m/s (rapidez 3 m/s). I correcta.</li><li>A los 30 s ambos están en 150 m. II correcta.</li><li>La posición de B disminuye: va en sentido negativo. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Para estudiar la caída libre, se suelta una bolita y con sensores se mide cuánto ha caído en distintos instantes:</b></p>
<table class="qtable"><tr><th>t (s)</th><td>0,1</td><td>0,2</td><td>0,3</td><td>0,4</td></tr><tr><th>d (m)</th><td>0,05</td><td>0,20</td><td>0,45</td><td>0,80</td></tr></table>
<p>¿Qué conclusión apoyan los datos?</p>
<ol class="steps"><li>Al duplicar t (0,1 → 0,2 s), d se cuadruplica (0,05 → 0,20 m): d no es proporcional a t sino a t².</li><li>Usando d = ½ g t² con el último dato: 0,80 = ½ · g · 0,16 → g = 1,6 / 0,16 = 10 m/s².</li><li>Por lo tanto, es un MRUA con aceleración constante de unos 10 m/s².</li></ol><p>Respuesta: <b>la distancia caída es proporcional al cuadrado del tiempo, coherente con una aceleración constante de 10 m/s²</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un conductor va a 20 m/s y ve un perro en la calle 45 m más adelante. Tarda 0,5 s en reaccionar y luego frena con a = −5 m/s². ¿Alcanza a detenerse antes del perro?</b></p>
<ol class="steps"><li>Durante la reacción sigue en MRU: 20 · 0,5 = 10 m.</li><li>Frenado: Δx = v₀² / (2 · 5) = 400 / 10 = 40 m.</li><li>Distancia total para detenerse: 10 + 40 = 50 m.</li><li>50 m &gt; 45 m: no alcanza.</li></ol><p>Respuesta: <b>no; necesita 50 m</b>. Si hubiera ido a 15 m/s: 7,5 + 22,5 = 30 m, y sí se habría detenido.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Se lanza una pelota verticalmente hacia arriba a 15 m/s (g = 10 m/s², sin roce). ¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. En el punto más alto, su velocidad y su aceleración son cero.<br>II. Tarda 1,5 s en llegar al punto más alto.<br>III. Alcanza una altura de 11,25 m.</b></p>
<ol class="steps"><li>Arriba v = 0, pero a = g = 10 m/s² hacia abajo (si fuera 0, se quedaría flotando). I incorrecta.</li><li>t = 15 / 10 = 1,5 s. II correcta.</li><li>h = 15² / 20 = 225 / 20 = 11,25 m. III correcta.</li></ol><p>Respuesta: <b>solo II y III</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>6. Un carro parte del reposo y sus posiciones son: t = 0, 1, 2, 3 s → x = 0, 2, 8, 18 m. ¿Qué tipo de movimiento tiene y cuál es su velocidad a los 3 s?</b></p>
<ol class="steps"><li>Avances por segundo: 2, 6, 10 m. No son iguales (no es MRU) y crecen en 4 m cada segundo: MRUA.</li><li>x = 2t² = ½ · a · t² → a = 4 m/s².</li><li>v = 0 + 4 · 3 = 12 m/s.</li></ol><p>Respuesta: <b>MRUA con a = 4 m/s²; 12 m/s a los 3 s</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) Un móvil en MRU parte de x₀ = −10 m con v = 4 m/s. ¿Dónde está a los 6 s?</p>
<details><summary>Ver solución</summary><p>x = −10 + 4 · 6 = <b>14 m</b>.</p></details>
<p><b>2.</b> (Básico) En un gráfico x-t, una recta va desde (0 s, 20 m) hasta (5 s, 0 m). ¿Cuál es la velocidad?</p>
<details><summary>Ver solución</summary><p>v = (0 − 20) / 5 = <b>−4 m/s</b>: se mueve hacia el origen.</p></details>
<p><b>3.</b> (Básico) Un gráfico v-t es una recta horizontal en 15 m/s entre 0 y 8 s. ¿Qué distancia recorre?</p>
<details><summary>Ver solución</summary><p>Área: 15 · 8 = <b>120 m</b>.</p></details>
<p><b>4.</b> (Básico) Un carro parte del reposo con a = 3 m/s². ¿Qué velocidad tiene y cuánto avanzó a los 4 s?</p>
<details><summary>Ver solución</summary><p>v = 3 · 4 = <b>12 m/s</b>. x = ½ · 3 · 16 = <b>24 m</b>.</p></details>
<p><b>5.</b> (Intermedio) Un auto a 30 m/s frena uniformemente y se detiene en 6 s. ¿Cuál es su aceleración y qué distancia recorrió frenando?</p>
<details><summary>Ver solución</summary><p>a = −30/6 = <b>−5 m/s²</b>. Δx = (30 + 0)/2 · 6 = <b>90 m</b>.</p></details>
<p><b>6.</b> (Intermedio) Un auto a 10 m/s acelera a 2 m/s² durante 3 s. ¿Qué velocidad alcanza y cuánto avanza?</p>
<details><summary>Ver solución</summary><p>v = 10 + 6 = <b>16 m/s</b>. x = 10 · 3 + ½ · 2 · 9 = 30 + 9 = <b>39 m</b>.</p></details>
<p><b>7.</b> (Intermedio) Una moto parte del reposo y acelera a 4 m/s². ¿Qué distancia necesita para llegar a 20 m/s?</p>
<details><summary>Ver solución</summary><p>v² = 2aΔx → 400 = 8Δx → <b>Δx = 50 m</b>.</p></details>
<p><b>8.</b> (Intermedio) Se suelta una piedra desde 20 m de altura. ¿Cuánto tarda en llegar al suelo y con qué rapidez llega? (g = 10 m/s²)</p>
<details><summary>Ver solución</summary><p>20 = 5t² → t² = 4 → <b>t = 2 s</b>. v = 10 · 2 = <b>20 m/s</b>.</p></details>
<p><b>9.</b> (Intermedio) Se lanza una pelota hacia arriba a 30 m/s. ¿Cuánto tarda en llegar a la altura máxima y cuál es esa altura?</p>
<details><summary>Ver solución</summary><p>t = 30/10 = <b>3 s</b>. h = 900/20 = <b>45 m</b>.</p></details>
<p><b>10.</b> (Intermedio) A parte de x = 0 a 20 m/s; B parte al mismo tiempo de x = 300 m hacia A a 10 m/s. ¿Cuándo y dónde se encuentran?</p>
<details><summary>Ver solución</summary><p>20t = 300 − 10t → 30t = 300 → <b>t = 10 s</b>, en <b>x = 200 m</b>.</p></details>
<p><b>11.</b> (PAES) Un gráfico v-t es una recta horizontal ubicada en v = −5 m/s. ¿Qué describe?</p>
<details><summary>Ver solución</summary><p>Un <b>MRU</b> en sentido negativo: rapidez constante de 5 m/s, aceleración 0, y la posición disminuye 5 m cada segundo.</p></details>
<p><b>12.</b> (PAES) El gráfico x-t de un móvil es una curva que parte horizontal desde el origen y se vuelve cada vez más empinada. ¿Cuál(es) es (son) correcta(s)? I. Partió del reposo. II. Su velocidad aumenta. III. Su aceleración es cero.</p>
<details><summary>Ver solución</summary><p>Pendiente inicial 0 → partió del reposo (I correcta). La pendiente crece → la velocidad aumenta (II correcta). Si la velocidad cambia, hay aceleración (III incorrecta). <b>Solo I y II</b>.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Leer un gráfico v-t como si fuera x-t.</b> Una recta horizontal en v-t es velocidad constante, no reposo. Mira siempre el nombre de los ejes.</li>
<li><b>Calcular distancia con x = v · t en un MRUA.</b> Si la velocidad cambia, usa el área o las ecuaciones del MRUA.</li>
<li><b>Pensar que en el punto más alto la aceleración es cero.</b> Es g hacia abajo; solo la velocidad es cero.</li>
<li><b>Creer que la distancia de frenado es proporcional a la rapidez.</b> Es proporcional al <b>cuadrado</b>: el doble de rapidez, cuatro veces la distancia.</li>
<li><b>Olvidar el tiempo de reacción.</b> Durante ese tiempo el auto sigue con MRU.</li>
<li><b>Creer que lo más pesado cae más rápido.</b> Sin aire, todo cae con la misma aceleración.</li>
<li><b>Olvidar el ½ en x = ½at².</b> Error muy frecuente: da el doble de la distancia.</li>
</ul>`}
]
}
});

/* ============ 7. NEWTON Y 8. FUERZAS ============ */
Object.assign(window.MATERIA, {
"fis:newton": {
add: [
`<h4>La inercia a fondo</h4>
<p>La <b>inercia</b> es la tendencia de los cuerpos a mantener su estado de movimiento: si están quietos, siguen quietos; si se mueven, siguen moviéndose en línea recta con la misma rapidez. La <b>masa</b> es la medida de la inercia: mientras más masa, más cuesta cambiar su movimiento.</p>
<p>Antes de Galileo y Newton se pensaba, siguiendo a Aristóteles, que para mantener un cuerpo en movimiento había que empujarlo siempre. Galileo, con bolas que rodaban por planos inclinados, se dio cuenta de que los cuerpos se detienen por el <b>roce</b>: sin roce, seguirían para siempre.</p>
<ul><li><b>Cinturón de seguridad y apoyacabezas:</b> en un choque el auto se detiene, pero tu cuerpo sigue hacia adelante por inercia; el cinturón te frena. En un choque por detrás, el auto avanza de golpe y tu cabeza "se queda atrás": el apoyacabezas la sostiene.</li><li><b>Truco del mantel:</b> si tiras rápido, la vajilla tiende a quedarse en reposo.</li><li><b>Curvas:</b> en una curva sientes que te "empujan" hacia afuera, pero en realidad tu cuerpo tiende a seguir en línea recta mientras el auto gira.</li></ul>
<p class="key"><b>Ojo:</b> la primera ley es un caso especial de la segunda: si F<sub>neta</sub> = 0, entonces a = 0, es decir, velocidad constante (que puede ser cero).</p>`,

`<h4>Qué dice exactamente F = m · a</h4>
<ul><li>La aceleración es <b>directamente proporcional</b> a la fuerza neta: doble fuerza, doble aceleración.</li><li>La aceleración es <b>inversamente proporcional</b> a la masa: doble masa, mitad de aceleración.</li><li>La aceleración tiene la <b>misma dirección y sentido</b> que la fuerza neta (no necesariamente que la velocidad).</li><li>1 newton (N) es la fuerza que le da a 1 kg una aceleración de 1 m/s²: 1 N = 1 kg · m/s².</li></ul>
<table class="qtable"><tr><th colspan="5">Carro de 2 kg con distintas fuerzas netas</th></tr><tr><th>F (N)</th><td>2</td><td>4</td><td>6</td><td>8</td></tr><tr><th>a (m/s²)</th><td>1</td><td>2</td><td>3</td><td>4</td></tr></table>
<table class="qtable"><tr><th colspan="5">Fuerza neta de 6 N sobre distintas masas</th></tr><tr><th>m (kg)</th><td>1</td><td>2</td><td>3</td><td>6</td></tr><tr><th>a (m/s²)</th><td>6</td><td>3</td><td>2</td><td>1</td></tr></table>
<p>El <b>peso</b> es un caso de la segunda ley: la única fuerza sobre un cuerpo en caída libre es su peso, y le produce la aceleración g. Por eso P = m · g.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>¿Qué fuerza neta se necesita para detener en 4 s un auto de 1.000 kg que va a 20 m/s?</b></p><ol class="steps"><li>a = (0 − 20) / 4 = −5 m/s².</li><li>F = m · a = 1.000 · (−5) = −5.000 N.</li></ol><p>Respuesta: <b>5.000 N en sentido contrario al movimiento</b></p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Sobre un cuerpo de 2 kg actúan dos fuerzas perpendiculares de 6 N y 8 N. ¿Cuál es su aceleración?</b></p><ol class="steps"><li>Fuerzas perpendiculares: se suman con Pitágoras. F<sub>neta</sub> = √(36 + 64) = 10 N.</li><li>a = 10 / 2 = 5 m/s².</li></ol><p>Respuesta: <b>5 m/s²</b> (en la dirección de la fuerza neta, no de una de las dos)</p></div>`,

`<h4>Características del par acción-reacción</h4>
<ol><li>Tienen el <b>mismo valor</b>.</li><li>Tienen la <b>misma dirección</b> y <b>sentidos opuestos</b>.</li><li>Actúan sobre <b>cuerpos distintos</b> (por eso nunca se anulan entre sí).</li><li>Son del <b>mismo tipo</b> (si una es gravitacional, la otra también; si una es de contacto, la otra también).</li><li>Aparecen y desaparecen <b>al mismo tiempo</b>.</li></ol>
<table class="qtable"><tr><th>Acción</th><th>Reacción</th></tr><tr><td>Tu pie empuja el suelo hacia atrás</td><td>El suelo te empuja hacia adelante (así caminas)</td></tr><tr><td>El rifle empuja la bala hacia adelante</td><td>La bala empuja el rifle hacia atrás (retroceso)</td></tr><tr><td>El globo empuja el aire hacia afuera</td><td>El aire empuja el globo en sentido contrario</td></tr><tr><td>La Tierra atrae a la Luna</td><td>La Luna atrae a la Tierra (y produce mareas)</td></tr></table>
<h4>Iguales fuerzas, distintos efectos</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un camión de 10.000 kg choca con un auto de 1.000 kg y, durante el choque, la fuerza entre ellos es de 50.000 N. ¿Qué aceleración sufre cada uno?</b></p><ol class="steps"><li>Por la tercera ley, ambos reciben 50.000 N.</li><li>Camión: a = 50.000 / 10.000 = 5 m/s².</li><li>Auto: a = 50.000 / 1.000 = 50 m/s².</li></ol><p>Respuesta: <b>5 m/s² el camión y 50 m/s² el auto</b>: misma fuerza, pero el auto (menos masa) cambia mucho más su movimiento; por eso sus ocupantes sufren más.</p></div>`,

`<h4>Receta para resolver con el diagrama de cuerpo libre</h4>
<ol><li>Elige <b>un</b> cuerpo y dibújalo como un punto.</li><li>Dibuja solo las fuerzas que actúan <b>sobre él</b>: peso (siempre), normal (si toca una superficie), tensión (si hay cuerda), roce (si hay contacto con tendencia a deslizar), fuerzas aplicadas.</li><li>Elige un sentido positivo (idealmente, el de la aceleración).</li><li>Suma las fuerzas en cada eje con sus signos e iguala a m · a.</li></ol>
<h4>El ascensor (una persona de 60 kg sobre una balanza)</h4>
<p>La balanza marca la <b>normal</b> N. Con hacia arriba positivo: N − 600 = 60 · a.</p>
<table class="qtable"><tr><th>Situación</th><th>Aceleración</th><th>Lo que marca la balanza</th></tr><tr><td>Detenido o con velocidad constante (subiendo o bajando)</td><td>0</td><td>600 N</td></tr><tr><td>Arranca hacia arriba o frena bajando</td><td>2 m/s² hacia arriba</td><td>600 + 120 = 720 N</td></tr><tr><td>Arranca hacia abajo o frena subiendo</td><td>2 m/s² hacia abajo</td><td>600 − 120 = 480 N</td></tr><tr><td>Se corta el cable (caída libre)</td><td>10 m/s² hacia abajo</td><td>0 N ("ingravidez")</td></tr></table>
<p class="key"><b>Ojo:</b> lo que importa es hacia dónde apunta la <b>aceleración</b>, no hacia dónde se mueve el ascensor.</p>
<h4>Dos cuerpos unidos</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Dos bloques de 2 kg y 3 kg, unidos por una cuerda, están sobre una mesa sin roce. Se tira del de 3 kg con 20 N. ¿Cuál es la aceleración y la tensión de la cuerda?</b></p><ol class="steps"><li>Como un solo cuerpo: a = 20 / (2 + 3) = 4 m/s².</li><li>Diagrama del bloque de 2 kg: la única fuerza horizontal es la tensión. T = 2 · 4 = 8 N.</li><li>Comprobación con el de 3 kg: 20 − 8 = 12 = 3 · 4 ✓.</li></ol><p>Respuesta: <b>a = 4 m/s², T = 8 N</b></p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una cuerda pasa por una polea sin roce y en sus extremos cuelgan masas de 3 kg y 2 kg (máquina de Atwood). ¿Cuál es la aceleración?</b></p><ol class="steps"><li>Fuerza que mueve el sistema: diferencia de pesos, 30 − 20 = 10 N.</li><li>Masa total que se acelera: 5 kg. a = 10 / 5 = 2 m/s².</li><li>Tensión (con la masa de 2 kg, que sube): T − 20 = 2 · 2 → T = 24 N.</li></ol><p>Respuesta: <b>2 m/s² y T = 24 N</b></p></div>`
],
nuevas: [
{t:"Materia completa: fuerza, equilibrio y momentum", body:`
<h4>1. La fuerza como vector</h4>
<p>Una fuerza es una interacción entre dos cuerpos que puede cambiar su movimiento o deformarlos. Tiene valor (en newtons), dirección y sentido. Las fuerzas se miden con un <b>dinamómetro</b> (un resorte con escala).</p>
<ul><li><b>Fuerzas de contacto:</b> normal, roce, tensión, empujes.</li><li><b>Fuerzas a distancia:</b> gravitacional (peso), eléctrica, magnética.</li></ul>
<h4>2. Fuerza neta</h4>
<table class="qtable"><tr><th>Caso</th><th>Fuerza neta</th></tr><tr><td>Misma dirección y sentido</td><td>Se suman: F₁ + F₂</td></tr><tr><td>Misma dirección, sentidos opuestos</td><td>Se restan; gana el sentido de la mayor</td></tr><tr><td>Perpendiculares</td><td>√(F₁² + F₂²)</td></tr></table>
<h4>3. Equilibrio</h4>
<p>Un cuerpo está en <b>equilibrio</b> si la fuerza neta es cero. Puede ser:</p>
<ul><li><b>Estático:</b> en reposo (un libro sobre la mesa).</li><li><b>Dinámico:</b> con velocidad constante (un paracaidista a velocidad límite, un auto a 100 km/h constantes en una recta).</li></ul>
<h4>4. Las tres leyes en una tabla</h4>
<table class="qtable"><tr><th>Ley</th><th>Idea</th><th>Frase para recordar</th></tr><tr><td>1ª: inercia</td><td>F<sub>neta</sub> = 0 ⇔ velocidad constante</td><td>"Nada cambia si nada lo obliga"</td></tr><tr><td>2ª: masa</td><td>F<sub>neta</sub> = m · a</td><td>"La fuerza neta acelera; la masa se resiste"</td></tr><tr><td>3ª: acción-reacción</td><td>F<sub>AB</sub> = −F<sub>BA</sub></td><td>"Toda fuerza viene en pareja, en cuerpos distintos"</td></tr></table>
<h4>5. Complemento: momentum e impulso</h4>
<p>El <b>momentum</b> (o cantidad de movimiento) es p = m · v (en kg·m/s). La segunda ley también se escribe: <b>F · Δt = Δp</b>, es decir, una fuerza aplicada durante un tiempo cambia el momentum. Ese producto F · Δt se llama <b>impulso</b>.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un auto de 1.000 kg a 20 m/s choca y se detiene. ¿Qué fuerza media soportan si el choque dura 0,1 s? ¿Y si un sistema de deformación lo alarga a 0,5 s?</b></p><ol class="steps"><li>Δp = 1.000 · 20 = 20.000 kg·m/s (en ambos casos).</li><li>0,1 s: F = 20.000 / 0,1 = 200.000 N.</li><li>0,5 s: F = 20.000 / 0,5 = 40.000 N.</li></ol><p>Respuesta: <b>alargar el tiempo del choque reduce la fuerza</b>. Así funcionan los airbags, las zonas de deformación de los autos, flexionar las piernas al caer y los cascos.</p></div>
<p><b>Conservación del momentum:</b> si sobre un sistema no actúan fuerzas externas netas, su momentum total se mantiene. Ejemplo: dos patinadores en reposo (60 kg y 40 kg) se empujan; si el de 40 kg sale a 3 m/s, el de 60 kg sale en sentido contrario a 40 · 3 / 60 = 2 m/s. Es la tercera ley vista de otra forma.</p>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. En un laboratorio se tira de un carro sobre un riel sin roce con distintas fuerzas, y luego se repite agregándole masa. Los resultados son:</b></p>
<table class="qtable"><tr><th>Ensayo</th><th>Masa (kg)</th><th>Fuerza neta (N)</th><th>Aceleración (m/s²)</th></tr><tr><td>1</td><td>2</td><td>4</td><td>2</td></tr><tr><td>2</td><td>2</td><td>8</td><td>4</td></tr><tr><td>3</td><td>4</td><td>8</td><td>2</td></tr><tr><td>4</td><td>8</td><td>8</td><td>1</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Comparando los ensayos 1 y 2 se concluye que, con masa constante, la aceleración es directamente proporcional a la fuerza.<br>II. Comparando los ensayos 2, 3 y 4 se concluye que, con fuerza constante, la aceleración es inversamente proporcional a la masa.<br>III. Comparando los ensayos 1 y 4 se puede concluir el efecto de la masa.</p>
<ol class="steps"><li>1 y 2: misma masa, doble fuerza → doble aceleración. I correcta.</li><li>2, 3 y 4: misma fuerza; la masa se duplica y la aceleración se reduce a la mitad. II correcta.</li><li>1 y 4: cambian la masa <b>y</b> la fuerza a la vez; no se puede atribuir el efecto a una sola variable. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b>. Para sacar conclusiones, solo debe cambiar una variable a la vez.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Una persona de 60 kg está sobre una balanza (que mide fuerza en newtons) dentro de un ascensor que sube. Registra:</b></p>
<table class="qtable"><tr><th>Etapa</th><th>Arranque</th><th>Tramo central</th><th>Llegada</th></tr><tr><th>Lectura (N)</th><td>660</td><td>600</td><td>540</td></tr></table>
<p>¿Qué aceleración tiene el ascensor en cada etapa? (g = 10 m/s²)</p>
<ol class="steps"><li>Peso: 600 N. Ecuación: N − 600 = 60 · a.</li><li>Arranque: 660 − 600 = 60 → a = +1 m/s² (hacia arriba).</li><li>Tramo central: a = 0 (velocidad constante).</li><li>Llegada: 540 − 600 = −60 → a = −1 m/s² (frena).</li></ol><p>Respuesta: <b>+1 m/s², 0 y −1 m/s²</b>. La masa de la persona no cambió: lo que cambia es la normal.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Un niño de 30 kg y un adulto de 60 kg están en patines, quietos, y el niño empuja al adulto con 60 N. ¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. El adulto empuja al niño con 60 N.<br>II. El niño adquiere una aceleración de 2 m/s² y el adulto de 1 m/s².<br>III. Como las fuerzas son iguales y opuestas, ninguno se mueve.</b></p>
<ol class="steps"><li>Tercera ley: el adulto ejerce 60 N sobre el niño. I correcta.</li><li>Niño: 60/30 = 2 m/s². Adulto: 60/60 = 1 m/s². II correcta.</li><li>Las fuerzas actúan sobre cuerpos distintos: no se anulan. Ambos se mueven, en sentidos opuestos. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un paracaidista de 80 kg salta de un avión. ¿Cómo son las fuerzas en cada etapa? (g = 10 m/s²)</b></p>
<table class="qtable"><tr><th>Etapa</th><th>Peso</th><th>Resistencia del aire</th><th>Fuerza neta</th><th>Movimiento</th></tr><tr><td>Recién salta</td><td>800 N</td><td>Casi 0</td><td>≈ 800 N hacia abajo</td><td>Acelera ≈ 10 m/s²</td></tr><tr><td>Cae más rápido</td><td>800 N</td><td>Crece (p. ej. 400 N)</td><td>400 N hacia abajo</td><td>Sigue acelerando, pero menos (5 m/s²)</td></tr><tr><td>Velocidad límite</td><td>800 N</td><td>800 N</td><td>0</td><td>Velocidad constante</td></tr><tr><td>Abre el paracaídas</td><td>800 N</td><td>Mayor que 800 N</td><td>Hacia arriba</td><td>Frena (sigue bajando, más lento)</td></tr><tr><td>Nueva velocidad límite</td><td>800 N</td><td>800 N</td><td>0</td><td>Velocidad constante y baja</td></tr></table>
<p>Respuesta: <b>a velocidad límite el aire equilibra el peso</b>. Ojo: al abrir el paracaídas no "sube"; la fuerza neta hacia arriba solo lo frena.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Un bus toma una curva hacia la izquierda y un pasajero de pie siente que se va hacia la derecha. ¿Cuál es la explicación correcta?</b></p>
<ol class="steps"><li>Antes de la curva, el pasajero se mueve en línea recta.</li><li>El bus gira a la izquierda, pero el cuerpo del pasajero, por inercia, tiende a seguir derecho.</li><li>Respecto del bus, parece que algo lo empuja a la derecha, pero no hay tal fuerza: es el bus el que se mueve bajo sus pies.</li></ol><p>Respuesta: <b>la inercia (primera ley)</b>, no una fuerza que lo empuje hacia afuera.</p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) ¿Qué fuerza neta necesita un auto de 1.500 kg para acelerar a 2 m/s²?</p>
<details><summary>Ver solución</summary><p>F = 1.500 · 2 = <b>3.000 N</b>.</p></details>
<p><b>2.</b> (Básico) La misma fuerza neta se aplica a un cuerpo de 2 kg y a otro de 6 kg. ¿Cuántas veces mayor es la aceleración del primero?</p>
<details><summary>Ver solución</summary><p>a es inversamente proporcional a m: <b>3 veces mayor</b>.</p></details>
<p><b>3.</b> (Básico) Se empuja una caja de 8 kg con 40 N y el roce es de 16 N. ¿Cuál es su aceleración?</p>
<details><summary>Ver solución</summary><p>Neta: 40 − 16 = 24 N. a = 24/8 = <b>3 m/s²</b>.</p></details>
<p><b>4.</b> (Básico) ¿Cuál es la fuerza neta sobre un auto que va a 50 km/h constantes en una recta?</p>
<details><summary>Ver solución</summary><p><b>Cero</b>: velocidad constante (primera ley). El motor equilibra el roce y la resistencia del aire.</p></details>
<p><b>5.</b> (Intermedio) Un cuerpo de 5 kg parte del reposo con una fuerza neta de 10 N. ¿Qué velocidad tiene y cuánto avanzó a los 4 s?</p>
<details><summary>Ver solución</summary><p>a = 2 m/s². v = 2 · 4 = <b>8 m/s</b>. x = ½ · 2 · 16 = <b>16 m</b>.</p></details>
<p><b>6.</b> (Intermedio) Una persona de 50 kg está sobre una balanza en un ascensor que sube acelerando a 1 m/s². ¿Qué marca la balanza?</p>
<details><summary>Ver solución</summary><p>N − 500 = 50 · 1 → <b>N = 550 N</b>.</p></details>
<p><b>7.</b> (Intermedio) Dos fuerzas perpendiculares de 9 N y 12 N actúan sobre un cuerpo de 3 kg. ¿Cuál es su aceleración?</p>
<details><summary>Ver solución</summary><p>F = √(81 + 144) = √225 = 15 N. a = 15/3 = <b>5 m/s²</b>.</p></details>
<p><b>8.</b> (Intermedio) La Tierra atrae a la Luna. ¿Cuál es la reacción a esa fuerza y sobre quién actúa?</p>
<details><summary>Ver solución</summary><p>La fuerza con que la <b>Luna atrae a la Tierra</b>; actúa sobre la Tierra. Es igual en valor.</p></details>
<p><b>9.</b> (Intermedio) En una máquina de Atwood cuelgan 6 kg y 4 kg. ¿Cuál es la aceleración? (g = 10 m/s²)</p>
<details><summary>Ver solución</summary><p>a = (60 − 40) / 10 = <b>2 m/s²</b>.</p></details>
<p><b>10.</b> (Intermedio) Un rifle de 4 kg dispara una bala de 0,01 kg a 400 m/s. ¿Con qué velocidad retrocede el rifle?</p>
<details><summary>Ver solución</summary><p>Conservación del momentum: 4 · v = 0,01 · 400 = 4 → <b>v = 1 m/s</b> hacia atrás.</p></details>
<p><b>11.</b> (PAES) Un martillo golpea un clavo. ¿Cuál(es) es (son) correcta(s)? I. La fuerza del martillo sobre el clavo es igual en valor a la del clavo sobre el martillo. II. Ambas fuerzas se anulan porque son opuestas. III. El martillo se frena porque el clavo ejerce una fuerza sobre él.</p>
<details><summary>Ver solución</summary><p>I correcta (tercera ley). II incorrecta: actúan sobre cuerpos distintos. III correcta. <b>Solo I y III</b>.</p></details>
<p><b>12.</b> (PAES) ¿Por qué al saltar desde una altura conviene flexionar las rodillas al tocar el suelo?</p>
<details><summary>Ver solución</summary><p>El cambio de momentum es el mismo, pero al flexionar se <b>alarga el tiempo</b> de frenado, y como F · Δt = Δp, la fuerza sobre las piernas es <b>menor</b>.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"Si se mueve, hay una fuerza que lo empuja."</b> Solo si acelera. A velocidad constante, la neta es 0.</li>
<li><b>Poner en F = m · a una sola fuerza.</b> Va la fuerza <b>neta</b> (la suma con signos).</li>
<li><b>Creer que acción y reacción se anulan.</b> Actúan sobre cuerpos distintos.</li>
<li><b>Decir que el peso y la normal son acción-reacción.</b> Actúan sobre el mismo cuerpo; además, no siempre son iguales.</li>
<li><b>Pensar que en un choque el cuerpo más grande ejerce más fuerza.</b> Las fuerzas son iguales; las aceleraciones, distintas.</li>
<li><b>Creer que en el ascensor la balanza depende de si sube o baja.</b> Depende de la aceleración.</li>
<li><b>Pensar que existe una "fuerza centrífuga" que te tira hacia afuera en una curva.</b> Para quien mira desde el suelo, es la inercia.</li>
<li><b>Confundir masa con inercia "que se gasta".</b> La inercia no se acaba: un cuerpo se detiene por el roce.</li>
</ul>`}
]
},

"fis:fuerzas": {
add: [
`<h4>El peso cambia de lugar en lugar</h4>
<table class="qtable"><tr><th>Lugar</th><th>g aproximada (m/s²)</th><th>Peso de una persona de 60 kg</th></tr><tr><td>Tierra</td><td>10 (9,8)</td><td>600 N</td></tr><tr><td>Luna</td><td>1,6</td><td>96 N</td></tr><tr><td>Marte</td><td>3,7</td><td>222 N</td></tr><tr><td>Júpiter</td><td>≈ 25</td><td>≈ 1.500 N</td></tr></table>
<p>Incluso en la Tierra, g disminuye un poco con la altura y es levemente mayor en los polos que en el ecuador.</p>
<h4>Ley de gravitación universal (Newton)</h4>
<p class="key">F = G · m₁ · m₂ / d², con G = 6,67 · 10⁻¹¹ N·m²/kg²</p>
<ul><li>Todo cuerpo con masa atrae a todo otro cuerpo con masa.</li><li>Si se duplica una de las masas, la fuerza se duplica.</li><li>Si se <b>duplica la distancia</b> entre los centros, la fuerza se divide por <b>4</b>; si se triplica, por 9 (ley del inverso del cuadrado).</li><li>Es la fuerza que mantiene a la Luna en órbita y a los planetas girando en torno al Sol.</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un satélite pesa 4.000 N en la superficie terrestre. ¿Cuánto pesaría a una altura igual a un radio terrestre sobre la superficie?</b></p><ol class="steps"><li>La distancia se mide desde el centro de la Tierra: pasa de R a 2R.</li><li>Distancia doble → fuerza dividida por 2² = 4.</li><li>4.000 / 4 = 1.000 N.</li></ol><p>Respuesta: <b>1.000 N</b> (la alternativa trampa, 2.000 N, divide por 2)</p></div>
<p><b>¿Cómo se mide cada una?</b> El peso con un <b>dinamómetro</b> (marca distinto en la Luna). La masa con una <b>balanza de brazos</b>, que compara con masas conocidas (marca lo mismo en la Luna, porque ambos lados se afectan igual).</p>`,

`<h4>La normal en distintos casos</h4>
<table class="qtable"><tr><th>Situación (caja de 5 kg, g = 10 m/s²)</th><th>Normal</th></tr><tr><td>Apoyada en el suelo horizontal</td><td>50 N</td></tr><tr><td>La empujas hacia abajo con 20 N</td><td>50 + 20 = 70 N</td></tr><tr><td>Tiras de ella hacia arriba con 20 N (sin levantarla)</td><td>50 − 20 = 30 N</td></tr><tr><td>Sobre un plano inclinado</td><td>Menor que 50 N (solo equilibra la parte del peso perpendicular al plano)</td></tr></table>
<h4>El plano inclinado</h4>
<p>En un plano inclinado conviene separar el peso en dos partes: una <b>perpendicular</b> al plano (la equilibra la normal) y otra <b>paralela</b> al plano (tiende a hacer bajar el cuerpo). Mientras más inclinado el plano, mayor la parte paralela y menor la normal. Con un ángulo θ: N = m · g · cos θ y la parte paralela es m · g · sen θ. Por ejemplo, sin roce y con θ = 30°, un cuerpo baja con a = g · sen 30° = 10 · 0,5 = 5 m/s².</p>
<h4>La tensión</h4>
<ul><li>Una cuerda ideal (liviana, que no se estira) transmite la misma tensión en todos sus puntos.</li><li>Una <b>polea</b> ideal cambia la dirección de la tensión, no su valor.</li><li>Una cuerda solo puede tirar, nunca empujar.</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una caja de 20 kg está en el suelo. Se tira de ella con una cuerda vertical con 50 N. ¿Cuánto vale la normal? ¿Se levanta la caja?</b></p><ol class="steps"><li>Peso: 200 N hacia abajo. Tensión: 50 N hacia arriba.</li><li>Sigue en reposo: N + 50 = 200 → N = 150 N.</li><li>Para levantarla habría que tirar con más de 200 N.</li></ol><p>Respuesta: <b>N = 150 N; no se levanta</b></p></div>`,

`<h4>El roce en un experimento</h4>
<p>Se tira horizontalmente de una caja de 10 kg (N = 100 N) con un dinamómetro y se anota:</p>
<table class="qtable"><tr><th>Fuerza aplicada (N)</th><td>10</td><td>20</td><td>40</td><td>45</td><td>30 (ya en movimiento)</td></tr><tr><th>¿Qué pasa?</th><td>No se mueve</td><td>No se mueve</td><td>No se mueve</td><td>Empieza a moverse</td><td>Se mueve con velocidad constante</td></tr><tr><th>Roce</th><td>10 N (estático)</td><td>20 N (estático)</td><td>40 N (estático)</td><td>Máximo estático: 45 N</td><td>30 N (cinético)</td></tr></table>
<ul><li>Mientras no se mueve, el roce estático <b>iguala</b> a la fuerza aplicada: no es un valor fijo.</li><li>μ<sub>estático</sub> = 45/100 = 0,45 y μ<sub>cinético</sub> = 30/100 = 0,30.</li><li>Si ya en movimiento se empuja con 50 N: neta = 50 − 30 = 20 N, a = 2 m/s².</li></ul>
<p>El roce depende de los materiales (μ) y de la normal, pero <b>prácticamente no depende del área de contacto</b>: un ladrillo cuesta lo mismo de arrastrar de canto que de plano.</p>
<p><b>El roce es útil:</b> sin roce no podríamos caminar, los autos no podrían frenar ni doblar, y los clavos y tornillos no se sostendrían. Para disminuirlo se usan lubricantes, ruedas y rodamientos; para aumentarlo, neumáticos con dibujo o arena en el hielo.</p>
<p><b>Resistencia del aire:</b> aumenta con la rapidez y con el área que enfrenta el aire. Un paracaídas aumenta mucho el área: la velocidad límite baja a unos pocos m/s.</p>`,

`<h4>Gráfico fuerza-estiramiento</h4>
<p>Si se grafica F (eje vertical) contra x (eje horizontal), se obtiene una recta que pasa por el origen: su <b>pendiente es k</b>. Un resorte más duro tiene una recta más empinada.</p>
<table class="qtable"><tr><th>Masa colgada (g)</th><td>0</td><td>100</td><td>200</td><td>300</td><td>400</td></tr><tr><th>Fuerza (N)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>Estiramiento (cm)</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td></tr></table>
<p>k = 1 N / 0,02 m = <b>50 N/m</b> (recuerda pasar los gramos a kg y los cm a m).</p>
<p><b>Límite elástico:</b> la ley de Hooke solo vale hasta cierto estiramiento. Si se supera, el resorte se deforma de manera permanente (deformación <b>plástica</b>) y no vuelve a su largo original.</p>
<p><b>Aplicaciones:</b> el dinamómetro (mide fuerzas con un resorte calibrado), las balanzas de resorte, los amortiguadores de los autos, los colchones.</p>
<p class="key"><b>Ojo:</b> x es lo que se estira o comprime respecto del largo natural. Si un resorte mide 10 cm y con una masa queda en 14 cm, x = 4 cm.</p>`
],
nuevas: [
{t:"Materia completa: catálogo de fuerzas", body:`
<h4>1. Tabla de las fuerzas que debes reconocer</h4>
<table class="qtable"><tr><th>Fuerza</th><th>Quién la ejerce</th><th>Dirección</th><th>Cómo se calcula</th></tr>
<tr><td>Peso (P)</td><td>El planeta</td><td>Vertical, hacia el centro del planeta</td><td>P = m · g</td></tr>
<tr><td>Normal (N)</td><td>La superficie de apoyo</td><td>Perpendicular a la superficie, hacia afuera de ella</td><td>Se despeja del equilibrio o de F = m · a</td></tr>
<tr><td>Tensión (T)</td><td>Una cuerda o cable</td><td>A lo largo de la cuerda, tirando</td><td>Se despeja del equilibrio o de F = m · a</td></tr>
<tr><td>Roce estático</td><td>La superficie</td><td>Paralela a la superficie, contra la tendencia a deslizar</td><td>Iguala a la fuerza aplicada, hasta μ<sub>e</sub> · N</td></tr>
<tr><td>Roce cinético</td><td>La superficie</td><td>Contra el movimiento</td><td>μ<sub>c</sub> · N</td></tr>
<tr><td>Elástica</td><td>Un resorte</td><td>Contra la deformación (hacia el largo natural)</td><td>F = k · x</td></tr>
<tr><td>Resistencia del aire</td><td>El aire</td><td>Contra el movimiento</td><td>Crece con la rapidez y el área</td></tr>
<tr><td>Gravitacional</td><td>Cualquier masa</td><td>Hacia la otra masa</td><td>F = G · m₁ · m₂ / d²</td></tr></table>
<h4>2. Masa y peso, comparados</h4>
<table class="qtable"><tr><th></th><th>Masa</th><th>Peso</th></tr><tr><td>Qué es</td><td>Cantidad de materia; medida de la inercia</td><td>Fuerza con que un planeta atrae al cuerpo</td></tr><tr><td>Unidad</td><td>kg</td><td>N</td></tr><tr><td>Tipo</td><td>Escalar</td><td>Vector (hacia abajo)</td></tr><tr><td>¿Cambia con el lugar?</td><td>No</td><td>Sí</td></tr><tr><td>Instrumento</td><td>Balanza de brazos</td><td>Dinamómetro</td></tr></table>
<h4>3. Ingravidez en órbita</h4>
<p>Los astronautas de la Estación Espacial flotan, pero <b>no</b> porque no haya gravedad: a esa altura g es todavía cerca de un 90% de la de la superficie. Flotan porque la estación y ellos están cayendo juntos alrededor de la Tierra (en órbita), y nada los empuja contra el piso: la normal es cero, como en un ascensor en caída libre.</p>
<h4>4. Estrategia general para problemas de fuerzas</h4>
<ol><li>Identifica el cuerpo y haz su diagrama de cuerpo libre.</li><li>Peso siempre. Normal si se apoya. Tensión si hay cuerda. Roce si hay contacto y tendencia a deslizar.</li><li>En la dirección donde no hay movimiento, las fuerzas se equilibran (así se calcula la normal).</li><li>En la dirección del movimiento, F<sub>neta</sub> = m · a.</li></ol>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un grupo cuelga masas de un resorte y mide su estiramiento:</b></p>
<table class="qtable"><tr><th>Fuerza (N)</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>Estiramiento (cm)</th><td>2</td><td>4</td><td>6</td><td>8</td><td>11</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Para fuerzas de hasta 4 N, la constante del resorte es 50 N/m.<br>II. Con 2,5 N el resorte se estiraría 5 cm.<br>III. La ley de Hooke se cumple para todos los datos de la tabla.</p>
<ol class="steps"><li>Hasta 4 N: k = 1 N / 0,02 m = 50 N/m (en todas: 2/0,04, 3/0,06, 4/0,08). I correcta.</li><li>x = 2,5 / 50 = 0,05 m = 5 cm. II correcta.</li><li>Con 5 N debería estirarse 10 cm, pero se estiró 11 cm: se superó el límite de proporcionalidad. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Un estudiante tira con un dinamómetro de un bloque de 2 kg sobre distintas superficies, primero hasta que el bloque empieza a moverse y luego manteniéndolo con velocidad constante:</b></p>
<table class="qtable"><tr><th>Superficie</th><th>Fuerza para iniciar el movimiento (N)</th><th>Fuerza para velocidad constante (N)</th></tr><tr><td>Madera</td><td>8</td><td>6</td></tr><tr><td>Lija</td><td>14</td><td>12</td></tr><tr><td>Vidrio</td><td>4</td><td>2</td></tr></table>
<p>¿Qué se puede concluir? (g = 10 m/s²)</p>
<ol class="steps"><li>En todas las superficies cuesta más iniciar el movimiento: el roce estático máximo supera al cinético.</li><li>Normal = 20 N. En madera: μ<sub>e</sub> = 8/20 = 0,4 y μ<sub>c</sub> = 6/20 = 0,3.</li><li>A velocidad constante la fuerza aplicada iguala al roce cinético; la lija tiene el mayor roce y el vidrio el menor.</li><li>La variable independiente es el tipo de superficie; la masa del bloque se mantuvo (variable controlada).</li></ol><p>Respuesta: <b>el roce depende de las superficies, y el estático máximo es mayor que el cinético</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Un astronauta lleva a la Luna (g = 1,6 m/s²) una roca de 5 kg, un dinamómetro y una balanza de brazos. ¿Qué marcará cada instrumento?</b></p>
<ol class="steps"><li>Dinamómetro (mide el peso): 5 · 1,6 = 8 N (en la Tierra marcaría 50 N).</li><li>Balanza de brazos (compara masas): 5 kg, igual que en la Tierra, porque la gravedad afecta igual a ambos platillos.</li></ol><p>Respuesta: <b>dinamómetro 8 N; balanza 5 kg</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. La fuerza gravitacional entre dos asteroides es F. ¿Cuánto vale si se duplica la masa de uno de ellos y, al mismo tiempo, se duplica la distancia entre ambos?</b></p>
<ol class="steps"><li>Duplicar una masa: F × 2.</li><li>Duplicar la distancia: F ÷ 4.</li><li>Total: F · 2 / 4 = F/2.</li></ol><p>Respuesta: <b>F/2</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Se empuja una caja de 40 kg con 160 N sobre un piso donde μ<sub>c</sub> = 0,25. ¿Cuál es su aceleración? (g = 10 m/s²)</b></p>
<ol class="steps"><li>Normal: 400 N (piso horizontal, sin otras fuerzas verticales).</li><li>Roce: 0,25 · 400 = 100 N.</li><li>Neta: 160 − 100 = 60 N.</li><li>a = 60 / 40 = 1,5 m/s².</li></ol><p>Respuesta: <b>1,5 m/s²</b>. Trampa: usar 160/40 = 4 m/s² olvida el roce.</p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) ¿Cuánto pesa en la Tierra una persona de 45 kg?</p>
<details><summary>Ver solución</summary><p>P = 45 · 10 = <b>450 N</b>.</p></details>
<p><b>2.</b> (Básico) Un objeto pesa 30 N en la Tierra. ¿Cuál es su masa y cuánto pesaría en la Luna?</p>
<details><summary>Ver solución</summary><p>m = 30/10 = <b>3 kg</b>. En la Luna: 3 · 1,6 = <b>4,8 N</b>.</p></details>
<p><b>3.</b> (Básico) Un resorte de k = 400 N/m recibe una fuerza de 20 N. ¿Cuánto se estira?</p>
<details><summary>Ver solución</summary><p>x = 20/400 = 0,05 m = <b>5 cm</b>.</p></details>
<p><b>4.</b> (Intermedio) Un resorte se estira 3 cm con 6 N. ¿Cuál es su constante y cuánto se estira con 10 N?</p>
<details><summary>Ver solución</summary><p>k = 6 / 0,03 = <b>200 N/m</b>. x = 10/200 = 0,05 m = <b>5 cm</b>.</p></details>
<p><b>5.</b> (Intermedio) Una caja de 40 kg se desliza con μ<sub>c</sub> = 0,25. ¿Cuánto vale el roce?</p>
<details><summary>Ver solución</summary><p>N = 400 N. f = 0,25 · 400 = <b>100 N</b>.</p></details>
<p><b>6.</b> (Intermedio) Una lámpara de 3 kg cuelga en reposo de un cable. ¿Cuál es la tensión?</p>
<details><summary>Ver solución</summary><p>T = P = <b>30 N</b>.</p></details>
<p><b>7.</b> (Intermedio) Una caja de 10 kg está en el suelo y la empujas verticalmente hacia abajo con 30 N. ¿Cuánto vale la normal?</p>
<details><summary>Ver solución</summary><p>N = 100 + 30 = <b>130 N</b>.</p></details>
<p><b>8.</b> (Intermedio) Si la distancia entre dos cuerpos se triplica, ¿qué pasa con la fuerza gravitacional entre ellos?</p>
<details><summary>Ver solución</summary><p>Se divide por 3² = <b>9</b>.</p></details>
<p><b>9.</b> (Intermedio) Una masa de 2 kg cuelga de un dinamómetro dentro de un ascensor que sube acelerando a 2 m/s². ¿Qué marca el dinamómetro?</p>
<details><summary>Ver solución</summary><p>T − 20 = 2 · 2 → <b>T = 24 N</b>.</p></details>
<p><b>10.</b> (PAES) Un paracaidista cae con velocidad constante. ¿Qué relación hay entre su peso y la resistencia del aire?</p>
<details><summary>Ver solución</summary><p>Son <b>iguales</b> en valor y opuestas: la fuerza neta es cero (primera ley).</p></details>
<p><b>11.</b> (PAES) ¿Cuál(es) es (son) correcta(s)? I. El roce estático tiene siempre el mismo valor. II. El roce depende de la normal. III. El roce cinético se opone al movimiento.</p>
<details><summary>Ver solución</summary><p>I incorrecta: el estático se ajusta a la fuerza aplicada hasta un máximo. II y III correctas. <b>Solo II y III</b>.</p></details>
<p><b>12.</b> (PAES) Un resorte mide 12 cm sin carga y 15 cm al colgarle 300 g. ¿Cuál es su constante? (g = 10 m/s²)</p>
<details><summary>Ver solución</summary><p>F = 0,3 · 10 = 3 N. x = 15 − 12 = 3 cm = 0,03 m. k = 3/0,03 = <b>100 N/m</b>. Trampa: usar 15 cm como x.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Decir "peso 60 kilos".</b> En física eso es la masa; el peso es 600 N.</li>
<li><b>Creer que en el espacio no hay gravedad.</b> Los astronautas en órbita flotan porque caen junto con la nave.</li>
<li><b>Suponer que la normal siempre es igual al peso.</b> Cambia si empujas, tiras o el plano está inclinado.</li>
<li><b>Calcular el roce estático siempre como μ · N.</b> Eso es solo el máximo.</li>
<li><b>Usar el largo total del resorte en Hooke.</b> x es el estiramiento respecto del largo natural.</li>
<li><b>Olvidar pasar gramos a kg y cm a m.</b> 300 g = 0,3 kg; 3 cm = 0,03 m.</li>
<li><b>Dividir por 2 cuando la distancia se duplica en la gravitación.</b> Se divide por 4 (inverso del cuadrado).</li>
<li><b>Creer que el roce siempre es malo.</b> Sin roce no se podría caminar ni frenar.</li>
</ul>`}
]
}
});

/* ============ 9. UNIVERSO Y 10. TIERRA ============ */
Object.assign(window.MATERIA, {
"fis:universo": {
add: [
`<h4>El modelo geocéntrico en detalle</h4>
<ul><li><b>Aristóteles</b> (siglo IV a.C.) imaginó la Tierra inmóvil en el centro, rodeada de esferas transparentes que llevaban a la Luna, el Sol, los planetas y las estrellas. Distinguía un mundo "sublunar" (cambiante e imperfecto) y un cielo perfecto e inmutable, donde los movimientos debían ser circulares.</li><li><b>Ptolomeo</b> (siglo II d.C.) lo convirtió en un modelo matemático capaz de predecir posiciones. Para explicar el <b>movimiento retrógrado</b> (por temporadas, Marte parece detenerse, retroceder y luego seguir avanzando entre las estrellas), puso a cada planeta girando en un círculo pequeño (<b>epiciclo</b>) cuyo centro giraba en un círculo grande (<b>deferente</b>) alrededor de la Tierra.</li></ul>
<p>El modelo de Ptolomeo predecía bastante bien lo que se veía a simple vista y se usó cerca de 1.400 años. Sus problemas: necesitaba cada vez más círculos para ajustarse a las observaciones y no explicaba de forma natural por qué Mercurio y Venus siempre se ven cerca del Sol.</p>
<p class="key"><b>Ojo:</b> ya en la Antigüedad, Aristarco de Samos había propuesto que la Tierra giraba en torno al Sol, pero su idea no fue aceptada en su época.</p>`,

`<h4>De Copérnico a Newton</h4>
<table class="qtable"><tr><th>Científico</th><th>Aporte</th></tr>
<tr><td>Copérnico</td><td>Publicó en 1543 el modelo heliocéntrico: el Sol al centro, la Tierra como un planeta más que gira en torno a él y rota sobre su eje. Explicó el movimiento retrógrado de forma simple: la Tierra, que va más rápido por una órbita interior, "adelanta" a Marte. Mantuvo órbitas circulares.</td></tr>
<tr><td>Tycho Brahe</td><td>Hizo las mediciones a simple vista más precisas de su época, que luego usó Kepler.</td></tr>
<tr><td>Galileo</td><td>Fue de los primeros en usar el telescopio para observar el cielo (1609-1610): lunas de Júpiter, fases completas de Venus, montañas y cráteres en la Luna, manchas solares y que la Vía Láctea está formada por muchísimas estrellas. Todo contradecía la idea de cielos perfectos y de que todo gira en torno a la Tierra.</td></tr>
<tr><td>Kepler</td><td>Con los datos de Tycho, descubrió que las órbitas son elipses y formuló sus tres leyes.</td></tr>
<tr><td>Newton</td><td>Con la ley de gravitación universal (1687) explicó <b>por qué</b> se cumplen las leyes de Kepler: la misma fuerza que hace caer una manzana mantiene a la Luna en órbita.</td></tr></table>
<h4>La tercera ley de Kepler con números</h4>
<p>Si el período T se mide en años terrestres y la distancia media al Sol (a) en unidades astronómicas (1 UA = distancia media Tierra-Sol, unos 150 millones de km), para los planetas del Sistema Solar se cumple: <b>T² = a³</b>.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un asteroide orbita el Sol a una distancia media de 4 UA. ¿Cuánto dura su año?</b></p><ol class="steps"><li>T² = 4³ = 64.</li><li>T = √64 = 8 años.</li></ol><p>Respuesta: <b>8 años terrestres</b></p></div>
<p><b>Segunda ley y la Tierra:</b> la Tierra está más cerca del Sol (perihelio) a comienzos de enero y más lejos (afelio) a comienzos de julio. Por eso va un poco más rápido en enero. Las <b>estaciones no se deben a la distancia</b>: se deben a la inclinación del eje terrestre (unos 23,5°). Prueba: cuando en Chile es verano, en el hemisferio norte es invierno.</p>`,

`<h4>La historia de la teoría del Big Bang</h4>
<ul><li>En la década de 1920, Lemaître propuso que el universo se expande desde un estado inicial muy denso, y <b>Hubble</b> (1929) mostró que las galaxias se alejan con una rapidez proporcional a su distancia: <b>v = H · d</b> (ley de Hubble). Mientras más lejos, más rápido se alejan.</li><li>La teoría rival, del <b>estado estacionario</b>, decía que el universo siempre ha sido igual. Perdió fuerza en 1965, cuando Penzias y Wilson detectaron por casualidad la <b>radiación de fondo de microondas</b>, que el Big Bang predecía: hoy corresponde a una temperatura de unos 2,7 K (cerca de −270 °C).</li></ul>
<h4>Línea de tiempo simplificada</h4>
<table class="qtable"><tr><th>Momento</th><th>Qué ocurre</th></tr><tr><td>Primeros instantes</td><td>Universo extremadamente denso y caliente; se forman partículas</td></tr><tr><td>Primeros minutos</td><td>Se forman los núcleos de hidrógeno y helio</td></tr><tr><td>Unos 380.000 años</td><td>Se forman los primeros átomos; la luz puede viajar libremente: es la radiación de fondo que vemos hoy</td></tr><tr><td>Cientos de millones de años</td><td>Nacen las primeras estrellas y galaxias</td></tr><tr><td>Desde entonces</td><td>Dentro de las estrellas y en sus explosiones (supernovas) se forman los elementos más pesados, como el carbono, el oxígeno y el hierro</td></tr><tr><td>Hoy (unos 13.800 millones de años)</td><td>El universo sigue expandiéndose</td></tr></table>
<p><b>El futuro:</b> desde 1998 se sabe que la expansión se está <b>acelerando</b>, lo que se atribuye a una "energía oscura" cuya naturaleza aún no se conoce. Hipótesis: <b>Big Freeze</b> (expansión eterna y enfriamiento), <b>Big Crunch</b> (la expansión se revierte y todo se contrae), <b>Big Rip</b> (la expansión se acelera tanto que lo desgarra todo). Con los datos actuales, la más favorecida es la expansión indefinida.</p>
<p class="key"><b>Ojo:</b> el Big Bang no fue una explosión "en un punto del espacio": es el espacio mismo el que se expande. Y las galaxias no se alejan de nosotros porque seamos el centro: desde cualquier galaxia se vería lo mismo.</p>`
],
nuevas: [
{t:"Materia completa: estructuras y escalas del universo", body:`
<h4>1. Unidades de distancia astronómica</h4>
<table class="qtable"><tr><th>Unidad</th><th>Equivale a</th><th>Se usa para</th></tr><tr><td>Unidad astronómica (UA)</td><td>≈ 150 millones de km (distancia media Tierra-Sol)</td><td>Distancias dentro del Sistema Solar</td></tr><tr><td>Año luz</td><td>≈ 9,5 billones de km (distancia que recorre la luz en un año)</td><td>Distancias entre estrellas y galaxias</td></tr></table>
<p>Mirar lejos es mirar al pasado: la luz de una estrella a 100 años luz salió de ella hace 100 años.</p>
<h4>2. De lo más pequeño a lo más grande</h4>
<table class="qtable"><tr><th>Estructura</th><th>Descripción</th></tr>
<tr><td>Planetas y satélites</td><td>Cuerpos que no producen luz; orbitan una estrella o un planeta</td></tr>
<tr><td>Sistema Solar</td><td>El Sol, 8 planetas (Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano, Neptuno), planetas enanos, asteroides y cometas</td></tr>
<tr><td>Estrellas</td><td>Esferas de gas que producen energía por fusión nuclear del hidrógeno. La más cercana después del Sol, Próxima Centauri, está a unos 4,2 años luz</td></tr>
<tr><td>Galaxias</td><td>Enormes agrupaciones de estrellas, gas y polvo unidas por la gravedad. La nuestra, la Vía Láctea, es espiral y mide unos 100.000 años luz</td></tr>
<tr><td>Grupos y cúmulos de galaxias</td><td>La Vía Láctea pertenece al Grupo Local, junto con Andrómeda (a unos 2,5 millones de años luz)</td></tr>
<tr><td>Supercúmulos</td><td>Agrupaciones de cúmulos; forman una red de filamentos con grandes vacíos</td></tr></table>
<h4>3. La gravedad organiza el universo</h4>
<p>La fuerza gravitacional F = G · m₁ · m₂ / d² explica la forma de los planetas (esféricos), las órbitas, las mareas (la Luna atrae más al océano del lado más cercano), la formación de estrellas a partir de nubes de gas y la unión de las galaxias. Además, el movimiento de las estrellas en las galaxias indica que hay más masa que la que vemos: la <b>materia oscura</b>.</p>
<h4>4. Ciencia y cambio de modelos</h4>
<p>El paso del geocentrismo al heliocentrismo y luego al Big Bang muestra cómo funciona la ciencia: los modelos se construyen para explicar observaciones, se ponen a prueba con nuevas evidencias (el telescopio, las mediciones de Tycho, el corrimiento al rojo, la radiación de fondo) y se reemplazan o mejoran cuando aparecen datos que no pueden explicar. Un modelo no es "verdadero" para siempre: es el que mejor explica la evidencia disponible.</p>
<h4>5. Chile y la astronomía</h4>
<p>El norte de Chile concentra una gran parte de los grandes observatorios del mundo por sus cielos despejados, su aire seco, la altura y la baja contaminación lumínica. Allí se estudian, entre otras cosas, exoplanetas (planetas de otras estrellas), galaxias lejanas y la expansión del universo.</p>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. La tabla muestra la distancia media al Sol (a, en UA) y el período orbital (T, en años) de cinco planetas:</b></p>
<table class="qtable"><tr><th>Planeta</th><td>Mercurio</td><td>Venus</td><td>Tierra</td><td>Marte</td><td>Júpiter</td></tr><tr><th>a (UA)</th><td>0,39</td><td>0,72</td><td>1</td><td>1,52</td><td>5,2</td></tr><tr><th>T (años)</th><td>0,24</td><td>0,62</td><td>1</td><td>1,88</td><td>11,9</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. Mientras más lejos del Sol está un planeta, más largo es su año.<br>II. El período es directamente proporcional a la distancia.<br>III. Para Marte, T² y a³ son aproximadamente iguales.</p>
<ol class="steps"><li>T crece cuando a crece. I correcta.</li><li>Si fuera proporcional, al multiplicar a por 5,2 (Júpiter) T sería 5,2, pero es 11,9. II incorrecta.</li><li>Marte: T² = 1,88² ≈ 3,53 y a³ = 1,52³ ≈ 3,51. III correcta (tercera ley de Kepler).</li></ol><p>Respuesta: <b>solo I y III</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Un equipo mide la distancia y la rapidez con que se alejan cuatro galaxias:</b></p>
<table class="qtable"><tr><th>Galaxia</th><td>A</td><td>B</td><td>C</td><td>D</td></tr><tr><th>Distancia (millones de años luz)</th><td>100</td><td>200</td><td>300</td><td>400</td></tr><tr><th>Rapidez de alejamiento (km/s)</th><td>2.200</td><td>4.400</td><td>6.600</td><td>8.800</td></tr></table>
<p>¿Qué conclusión apoyan los datos?</p>
<ol class="steps"><li>Todas se alejan: su luz debe llegar corrida al rojo.</li><li>Al duplicar la distancia, se duplica la rapidez: v es proporcional a d (2.200 / 100 = 4.400 / 200 = … = 22).</li><li>Eso es lo que se espera si el espacio entero se expande: mientras más espacio hay entre dos galaxias, más rápido aumenta.</li></ol><p>Respuesta: <b>las galaxias se alejan con rapidez proporcional a su distancia, evidencia de un universo en expansión</b>. No prueba que estemos en el centro.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Galileo observó que Venus muestra un ciclo completo de fases (llena, menguante, nueva, creciente) y que su tamaño aparente cambia mucho. ¿Por qué esto apoyó al heliocentrismo?</b></p>
<ol class="steps"><li>En el modelo de Ptolomeo, Venus estaría siempre entre la Tierra y el Sol: solo mostraría fases "nueva" y crecientes delgadas, nunca "llena".</li><li>Si Venus gira alrededor del Sol, a veces está detrás del Sol (se ve llena y pequeña, lejos) y a veces entre el Sol y nosotros (se ve como una delgada media luna grande, cerca).</li><li>Lo observado coincide con la segunda opción.</li></ol><p>Respuesta: <b>porque las fases completas solo se explican si Venus gira alrededor del Sol</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un cometa tiene una órbita muy alargada. ¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. El Sol está en el centro de la elipse.<br>II. El cometa es más rápido cuando está más cerca del Sol.<br>III. En tiempos iguales, la línea Sol-cometa barre áreas iguales.</b></p>
<ol class="steps"><li>El Sol está en uno de los <b>focos</b>, no en el centro. I incorrecta.</li><li>Segunda ley de Kepler: cerca del Sol va más rápido. II correcta.</li><li>Es el enunciado de la segunda ley. III correcta.</li></ol><p>Respuesta: <b>solo II y III</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. ¿Cuál de las siguientes observaciones NO es una evidencia del Big Bang?<br>A) La radiación de fondo de microondas. B) El corrimiento al rojo de las galaxias lejanas. C) La abundancia de hidrógeno y helio. D) Las fases de la Luna.</b></p>
<ol class="steps"><li>A, B y C son las tres evidencias clásicas.</li><li>Las fases de la Luna se deben a cómo vemos iluminada la Luna mientras gira en torno a la Tierra; no dicen nada del origen del universo.</li></ol><p>Respuesta: <b>D</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) ¿Quién propuso el modelo geocéntrico con epiciclos?</p>
<details><summary>Ver solución</summary><p><b>Ptolomeo</b>.</p></details>
<p><b>2.</b> (Básico) Menciona tres observaciones de Galileo con el telescopio.</p>
<details><summary>Ver solución</summary><p>Las <b>lunas de Júpiter</b>, las <b>fases de Venus</b>, los <b>cráteres de la Luna</b> (también manchas solares y las estrellas de la Vía Láctea).</p></details>
<p><b>3.</b> (Básico) ¿Qué forma tienen las órbitas planetarias según Kepler y dónde está el Sol?</p>
<details><summary>Ver solución</summary><p><b>Elipses</b>, con el Sol en <b>uno de los focos</b>.</p></details>
<p><b>4.</b> (Intermedio) Un cuerpo orbita el Sol con un período de 27 años. ¿A qué distancia media está?</p>
<details><summary>Ver solución</summary><p>a³ = T² = 729 → a = <b>9 UA</b> (9 · 9 · 9 = 729).</p></details>
<p><b>5.</b> (Intermedio) ¿Por qué el modelo de Copérnico explicaba más simplemente el movimiento retrógrado de Marte?</p>
<details><summary>Ver solución</summary><p>Porque el retroceso es <b>aparente</b>: la Tierra, en su órbita interior y más rápida, adelanta a Marte, y desde aquí parece que Marte retrocede. No hacen falta epiciclos.</p></details>
<p><b>6.</b> (Intermedio) ¿Qué es la radiación de fondo de microondas y por qué apoya el Big Bang?</p>
<details><summary>Ver solución</summary><p>Es una radiación muy fría (unos 2,7 K) que llega de <b>todas direcciones</b>. Es el "eco" del universo temprano, cuando se formaron los primeros átomos; el Big Bang la predecía y el modelo estacionario no la explica.</p></details>
<p><b>7.</b> (Intermedio) ¿Por qué no es correcto decir que en enero es verano en Chile porque la Tierra está más cerca del Sol?</p>
<details><summary>Ver solución</summary><p>Porque en enero el hemisferio norte está en <b>invierno</b> con la misma distancia. Las estaciones se deben a la <b>inclinación del eje</b> terrestre.</p></details>
<p><b>8.</b> (Intermedio) La luz de una galaxia tarda 2 millones de años en llegar. ¿A qué distancia está y qué vemos de ella?</p>
<details><summary>Ver solución</summary><p>A <b>2 millones de años luz</b>. La vemos <b>como era hace 2 millones de años</b>.</p></details>
<p><b>9.</b> (PAES) ¿Qué científico explicó por qué los planetas cumplen las leyes de Kepler?<br>A) Copérnico B) Galileo C) Newton D) Ptolomeo</p>
<details><summary>Ver solución</summary><p><b>C</b>: con la ley de gravitación universal.</p></details>
<p><b>10.</b> (PAES) ¿Cuál(es) afirmación(es) sobre la expansión del universo es (son) correcta(s)? I. Las galaxias más lejanas se alejan más rápido. II. La Vía Láctea está en el centro de la expansión. III. Actualmente la expansión se está acelerando.</p>
<details><summary>Ver solución</summary><p><b>Solo I y III</b>. Desde cualquier galaxia se vería a las demás alejándose: no hay centro.</p></details>
<p><b>11.</b> (PAES) ¿Qué hipótesis plantea que la expansión continuará para siempre y el universo se enfriará?</p>
<details><summary>Ver solución</summary><p>El <b>Big Freeze</b> (o muerte térmica). El Big Crunch plantea lo contrario: una contracción final.</p></details>
<p><b>12.</b> (PAES) ¿Por qué el modelo geocéntrico se mantuvo tanto tiempo si era incorrecto?</p>
<details><summary>Ver solución</summary><p>Porque <b>explicaba y predecía razonablemente bien</b> lo que se observaba a simple vista y coincidía con la experiencia cotidiana (no sentimos que la Tierra se mueva). Se abandonó cuando nuevas observaciones (telescopio) y mejores datos lo contradijeron.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"Galileo propuso el heliocentrismo."</b> Lo propuso Copérnico; Galileo aportó evidencias.</li>
<li><b>"Kepler dijo que las órbitas son círculos."</b> Son elipses, con el Sol en un foco (no en el centro).</li>
<li><b>Creer que el planeta va más lento cerca del Sol.</b> Va más rápido.</li>
<li><b>Explicar las estaciones por la distancia al Sol.</b> Se deben a la inclinación del eje.</li>
<li><b>Pensar que el Big Bang fue una explosión en un lugar.</b> Es la expansión del espacio mismo.</li>
<li><b>Confundir corrimiento al rojo con temperatura.</b> Indica alejamiento (efecto Doppler), no que la galaxia sea más fría.</li>
<li><b>Usar el año luz como tiempo.</b> Es una distancia.</li>
<li><b>Creer que estamos en el centro del universo porque todo se aleja de nosotros.</b> Cualquier observador vería lo mismo.</li>
</ul>`}
]
},

"fis:tierra": {
add: [
`<h4>Las capas en números (aproximados)</h4>
<table class="qtable"><tr><th>Capa (modelo químico)</th><th>Profundidad</th><th>Composición</th></tr><tr><td>Corteza oceánica</td><td>5 a 10 km de espesor</td><td>Rocas densas como el basalto</td></tr><tr><td>Corteza continental</td><td>30 a 70 km de espesor (más gruesa bajo las cordilleras)</td><td>Rocas como el granito, ricas en silicio y aluminio</td></tr><tr><td>Manto</td><td>Hasta unos 2.900 km</td><td>Silicatos ricos en hierro y magnesio</td></tr><tr><td>Núcleo</td><td>De 2.900 km hasta el centro (unos 6.370 km)</td><td>Hierro y níquel</td></tr></table>
<p>La temperatura y la presión aumentan con la profundidad. El núcleo interno es sólido a pesar de estar muy caliente porque la presión es enorme.</p>
<h4>Cómo se conoce el interior: las ondas sísmicas</h4>
<p>Nadie ha perforado más allá de unos 12 km. El interior se estudia con las ondas de los sismos: cambian de rapidez y de dirección (se refractan y reflejan) al pasar de una capa a otra. Los límites entre capas se llaman <b>discontinuidades</b>: la de Mohorovičić (entre corteza y manto) y la de Gutenberg (entre manto y núcleo).</p>
<p>Las ondas S no aparecen en los sismógrafos ubicados a más de unos 104° del epicentro (medidos desde el centro de la Tierra): es la <b>zona de sombra</b>, prueba de que el núcleo externo es líquido. Las ondas P sí lo atraviesan, pero se desvían, y dejan su propia zona de sombra.</p>`,

`<h4>Las evidencias, con ejemplos concretos</h4>
<ul><li><b>Fósiles:</b> el Mesosaurus, un pequeño reptil de agua dulce, aparece en Sudamérica y en África; la planta Glossopteris, en Sudamérica, África, India, Australia y la Antártica.</li><li><b>Geológicas:</b> cadenas montañosas y tipos de roca que "continúan" de un continente a otro.</li><li><b>Paleoclimáticas:</b> marcas de glaciares en zonas hoy tropicales y restos de carbón (bosques) en la Antártica.</li><li><b>Geográficas:</b> la costa de Sudamérica encaja con la de África.</li></ul>
<p><b>Wegener</b> presentó su hipótesis a comienzos del siglo XX, pero fue rechazada porque no explicaba <b>qué fuerza</b> movía los continentes. Según su idea, todos estuvieron unidos en un supercontinente, <b>Pangea</b>, que comenzó a separarse hace unos 200 millones de años.</p>
<h4>La expansión del fondo oceánico</h4>
<p>En los años 60 se descubrió que en el centro de los océanos hay cordilleras submarinas (<b>dorsales</b>) por donde sube magma y se forma corteza nueva. Evidencias: las rocas son más jóvenes junto a la dorsal y más antiguas a medida que se alejan, de forma simétrica a ambos lados; y el magnetismo "grabado" en las rocas forma bandas simétricas. Con esto, y las corrientes de convección del manto como motor, nació la <b>teoría de la tectónica de placas</b>.</p>
<p>Las placas se mueven unos pocos centímetros por año, más o menos lo que crecen las uñas. Parece poco, pero en millones de años son miles de kilómetros.</p>`,

`<h4>Los tres tipos de borde convergente</h4>
<table class="qtable"><tr><th>Choque entre…</th><th>Qué ocurre</th><th>Ejemplo</th></tr><tr><td>Oceánica y continental</td><td>La oceánica (más densa) subduce: fosa, cordillera con volcanes y sismos</td><td>Nazca bajo la Sudamericana: fosa de Atacama y los Andes</td></tr><tr><td>Oceánica y oceánica</td><td>Una subduce bajo la otra: fosa profunda y arco de islas volcánicas</td><td>Fosa de las Marianas, Japón</td></tr><tr><td>Continental y continental</td><td>Ninguna subduce (son poco densas): se pliegan y forman grandes cordilleras, con sismos pero pocos volcanes</td><td>India contra Asia: el Himalaya</td></tr></table>
<h4>Bordes divergentes y transformantes</h4>
<ul><li><b>Divergentes:</b> en el océano forman dorsales (dorsal del Atlántico, que aflora en Islandia); en los continentes forman valles de rift que pueden llegar a abrir un nuevo océano (el Gran Valle del Rift en África).</li><li><b>Transformantes:</b> las placas se deslizan una al lado de la otra; no se crea ni se destruye corteza. Ejemplo: la falla de San Andrés, en California.</li></ul>
<h4>Chile y sus placas</h4>
<p>El territorio continental está sobre la placa Sudamericana. Frente a la costa, la placa de <b>Nazca</b> subduce bajo ella desde el norte hasta la península de Taitao; más al sur lo hace la placa <b>Antártica</b>, que se mueve más lento. La Isla de Pascua está sobre la placa de Nazca, cerca de la dorsal del Pacífico oriental. Chile es parte del <b>Cinturón de Fuego del Pacífico</b>, la zona con más sismos y volcanes del planeta.</p>`,

`<h4>Las ondas sísmicas, completas</h4>
<table class="qtable"><tr><th>Onda</th><th>Tipo de vibración</th><th>Rapidez</th><th>Medios</th></tr><tr><td>P (primarias)</td><td>Longitudinal: comprime y estira</td><td>La más rápida: llega primero</td><td>Sólidos, líquidos y gases</td></tr><tr><td>S (secundarias)</td><td>Transversal: sacude de lado a lado</td><td>Más lenta que la P</td><td>Solo sólidos</td></tr><tr><td>Superficiales</td><td>Viajan por la superficie, con movimientos ondulantes</td><td>Las más lentas</td><td>Superficie</td></tr></table>
<p>Las <b>superficiales</b> suelen ser las más destructivas. El instrumento que registra el movimiento es el <b>sismógrafo</b>, y su registro, el <b>sismograma</b>.</p>
<h4>Ubicar el epicentro</h4>
<p>Como las P llegan antes que las S, la <b>diferencia de tiempo</b> entre ambas dice a qué distancia ocurrió el sismo: mientras mayor la diferencia, más lejos. Con la distancia desde <b>tres</b> estaciones se trazan tres circunferencias, y el epicentro está donde se cruzan (triangulación).</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Supón que las ondas P viajan a 8 km/s y las S a 4 km/s. En una estación, las S llegan 15 s después que las P. ¿A qué distancia está el hipocentro?</b></p><ol class="steps"><li>Tiempo de cada onda: d/4 y d/8. Diferencia: d/4 − d/8 = d/8.</li><li>d/8 = 15 → d = 120 km.</li></ol><p>Respuesta: <b>120 km</b></p></div>
<h4>Magnitud y energía</h4>
<p>Hoy se usa la escala de <b>magnitud de momento</b> (Mw); la de Richter es la histórica. Son escalas logarítmicas: subir 1 grado significa liberar unas <b>32 veces</b> más energía, y subir 2 grados, unas 1.000 veces (32 · 32 ≈ 1.000). El terremoto más grande registrado con instrumentos fue el de Valdivia, en 1960, de magnitud 9,5. El del 27 de febrero de 2010 tuvo magnitud 8,8.</p>
<p>La <b>intensidad</b> (escala de Mercalli, en números romanos del I al XII) describe los efectos en cada lugar, y depende de la distancia al epicentro, la profundidad del sismo, el tipo de suelo y la calidad de las construcciones.</p>
<h4>Volcanes</h4>
<p>Partes: <b>cámara magmática</b> (depósito de magma bajo tierra), <b>chimenea</b> (conducto por donde sube) y <b>cráter</b> (abertura en la superficie). El magma que sale a la superficie se llama <b>lava</b>. Además de las zonas de subducción y las dorsales, hay volcanes en <b>puntos calientes</b>, lugares donde sube material muy caliente del manto en medio de una placa (como Hawái o el origen de la Isla de Pascua).</p>`
],
nuevas: [
{t:"Materia completa: riesgos, tsunamis y prevención", body:`
<h4>1. Por qué Chile es tan sísmico</h4>
<p>La placa de Nazca avanza bajo la Sudamericana varios centímetros por año. Las placas no se deslizan suavemente: se traban, acumulan deformación durante años o siglos y, cuando la roca no resiste más, se liberan de golpe. Esa liberación de energía es el sismo. El proceso también funde roca en profundidad, que sube y alimenta los volcanes de la cordillera.</p>
<h4>2. Tsunamis</h4>
<p>Un tsunami es una serie de olas causadas por un desplazamiento brusco de una gran masa de agua, sobre todo por sismos grandes con epicentro en el mar (también por erupciones o deslizamientos submarinos).</p>
<ul><li>En alta mar las olas tienen poca altura pero una longitud de onda enorme y viajan muy rápido (cientos de km/h).</li><li>Al acercarse a la costa, el fondo se hace menos profundo: la onda se frena y su altura crece mucho.</li><li>A veces el mar se recoge antes de que llegue la primera ola. La primera ola no siempre es la más grande.</li><li>Regla práctica en Chile: si un sismo en la costa no te permite mantenerte en pie, evacúa de inmediato a una zona alta, sin esperar alarmas.</li></ul>
<h4>3. Prevención</h4>
<ul><li>Normas de construcción antisísmica (Chile tiene normas estrictas).</li><li>Mapas de riesgo y zonas de evacuación ante tsunami y erupciones.</li><li>Monitoreo: redes de sismógrafos, boyas y mareógrafos, y vigilancia de volcanes activos.</li><li>Durante un sismo: protégete lejos de ventanas y objetos que puedan caer; no uses ascensores.</li></ul>
<h4>4. Resumen: modelos de la Tierra</h4>
<table class="qtable"><tr><th>Modelo químico (composición)</th><th>Modelo físico (comportamiento)</th></tr><tr><td>Corteza</td><td>Litósfera (rígida): corteza + manto superior</td></tr><tr><td rowspan="2">Manto</td><td>Astenósfera (plástica)</td></tr><tr><td>Mesósfera (manto inferior)</td></tr><tr><td rowspan="2">Núcleo</td><td>Núcleo externo (líquido)</td></tr><tr><td>Núcleo interno (sólido)</td></tr></table>
<p class="key"><b>Ojo:</b> la litósfera no es lo mismo que la corteza: incluye además la parte superior, rígida, del manto.</p>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Tres estaciones registran un mismo sismo. Se supone que las ondas P viajan a 8 km/s y las S a 4 km/s:</b></p>
<table class="qtable"><tr><th>Estación</th><td>A</td><td>B</td><td>C</td></tr><tr><th>Retraso de las S respecto de las P (s)</th><td>10</td><td>25</td><td>40</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. La estación A es la más cercana al sismo.<br>II. La estación C está a 320 km del hipocentro.<br>III. Con estos tres datos se puede ubicar el epicentro.</p>
<ol class="steps"><li>Menor retraso → menor distancia. I correcta.</li><li>Como vimos, d = 8 · Δt: C está a 8 · 40 = 320 km. II correcta (A: 80 km; B: 200 km).</li><li>Tres circunferencias centradas en las estaciones se cortan en un punto: triangulación. III correcta.</li></ol><p>Respuesta: <b>I, II y III</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Un sismo de magnitud 7,5 se registró así en tres ciudades:</b></p>
<table class="qtable"><tr><th>Ciudad</th><td>X</td><td>Y</td><td>Z</td></tr><tr><th>Distancia al epicentro (km)</th><td>60</td><td>200</td><td>400</td></tr><tr><th>Intensidad (Mercalli)</th><td>VIII</td><td>VI</td><td>IV</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. En las tres ciudades la magnitud fue 7,5.<br>II. En este caso, la intensidad disminuye con la distancia.<br>III. En la ciudad Z se liberó menos energía.</p>
<ol class="steps"><li>La magnitud es una sola por sismo. I correcta.</li><li>Los datos muestran menor intensidad a mayor distancia. II correcta.</li><li>La energía se libera en el hipocentro, una sola vez; en Z solo llegan efectos más débiles. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Un barco de investigación toma muestras del fondo oceánico a distintas distancias de una dorsal, hacia el este y hacia el oeste:</b></p>
<table class="qtable"><tr><th>Distancia a la dorsal (km)</th><td>0</td><td>50</td><td>100</td><td>150</td></tr><tr><th>Edad de la roca, lado este (millones de años)</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>Edad de la roca, lado oeste (millones de años)</th><td>0</td><td>1</td><td>2</td><td>3</td></tr></table>
<p>¿Qué se concluye y con qué rapidez se separa cada lado?</p>
<ol class="steps"><li>Las rocas son más jóvenes junto a la dorsal y la edad es simétrica: se forma corteza nueva en la dorsal y se aleja hacia ambos lados (borde divergente).</li><li>Rapidez: 100 km en 2 millones de años. 100 km = 10.000.000 cm.</li><li>10.000.000 cm / 2.000.000 años = 5 cm por año.</li></ol><p>Respuesta: <b>expansión del fondo oceánico; cada lado se aleja unos 5 cm por año</b> (las placas se separan entre sí a 10 cm por año)</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Relaciona cada lugar con su tipo de borde: Himalaya, dorsal del Atlántico, falla de San Andrés, cordillera de los Andes.</b></p>
<table class="qtable"><tr><th>Lugar</th><th>Borde</th><th>Por qué</th></tr><tr><td>Himalaya</td><td>Convergente continental-continental</td><td>Dos continentes chocan y se pliegan</td></tr><tr><td>Dorsal del Atlántico</td><td>Divergente</td><td>Las placas se separan y sale magma</td></tr><tr><td>Falla de San Andrés</td><td>Transformante</td><td>Las placas se deslizan lateralmente</td></tr><tr><td>Andes</td><td>Convergente con subducción</td><td>Nazca (oceánica) se hunde bajo la Sudamericana</td></tr></table></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. ¿Cuántas veces más energía libera, aproximadamente, un terremoto de magnitud 8 que uno de magnitud 6?</b></p>
<ol class="steps"><li>Cada grado: unas 32 veces.</li><li>Dos grados: 32 · 32 ≈ 1.000.</li><li>La alternativa trampa es "2 veces" (8 no es el doble de 6 en energía) o "64" (sumar en vez de multiplicar).</li></ol><p>Respuesta: <b>unas 1.000 veces</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) ¿Cuál es la diferencia entre hipocentro y epicentro?</p>
<details><summary>Ver solución</summary><p>Hipocentro: punto <b>bajo tierra</b> donde se libera la energía. Epicentro: punto de la <b>superficie</b> justo encima.</p></details>
<p><b>2.</b> (Básico) ¿Qué capa está formada por la corteza y la parte superior del manto?</p>
<details><summary>Ver solución</summary><p>La <b>litósfera</b>.</p></details>
<p><b>3.</b> (Básico) ¿Qué ondas sísmicas llegan primero a un sismógrafo?</p>
<details><summary>Ver solución</summary><p>Las ondas <b>P</b>, que son las más rápidas.</p></details>
<p><b>4.</b> (Intermedio) ¿Por qué no se aceptó la deriva continental de Wegener en su época?</p>
<details><summary>Ver solución</summary><p>Porque <b>no explicaba qué movía</b> los continentes. La tectónica de placas lo resolvió con la convección del manto.</p></details>
<p><b>5.</b> (Intermedio) ¿Qué tipo de borde forma el Himalaya y por qué casi no tiene volcanes?</p>
<details><summary>Ver solución</summary><p><b>Convergente continental-continental</b>: ninguna placa subduce, así que no se funde roca en profundidad como en la subducción.</p></details>
<p><b>6.</b> (Intermedio) Con P = 8 km/s y S = 4 km/s, las S llegan 20 s después que las P. ¿A qué distancia ocurrió el sismo?</p>
<details><summary>Ver solución</summary><p>d/8 = 20 → <b>d = 160 km</b>.</p></details>
<p><b>7.</b> (Intermedio) ¿Por qué un mismo sismo puede tener intensidad VII en una ciudad y V en otra que está a la misma distancia?</p>
<details><summary>Ver solución</summary><p>La intensidad también depende del <b>tipo de suelo</b> (suelos blandos amplifican la vibración) y de la <b>calidad de las construcciones</b>.</p></details>
<p><b>8.</b> (Intermedio) ¿Qué ocurre con la edad de las rocas del fondo oceánico al alejarse de una dorsal?</p>
<details><summary>Ver solución</summary><p>Aumenta, de forma <b>simétrica</b> a ambos lados: la corteza nueva se forma en la dorsal.</p></details>
<p><b>9.</b> (PAES) ¿Cuál(es) es (son) evidencia(s) de la deriva continental? I. Fósiles del mismo reptil en Sudamérica y África. II. Marcas de glaciares antiguos en zonas tropicales. III. El encaje de las costas de Sudamérica y África.</p>
<details><summary>Ver solución</summary><p><b>I, II y III</b>.</p></details>
<p><b>10.</b> (PAES) ¿Qué indica que las ondas S no se registren en el lado opuesto de la Tierra respecto de un sismo?</p>
<details><summary>Ver solución</summary><p>Que encuentran una capa <b>líquida</b> que no pueden atravesar: el <b>núcleo externo</b>.</p></details>
<p><b>11.</b> (PAES) ¿Por qué ante un sismo fuerte en la costa hay que evacuar a zonas altas aunque no se vea el mar?</p>
<details><summary>Ver solución</summary><p>Porque puede generar un <b>tsunami</b> que llegue en pocos minutos; las olas crecen mucho al acercarse a la costa.</p></details>
<p><b>12.</b> (PAES) ¿Cuántas veces más energía libera aproximadamente un sismo de magnitud 9 que uno de magnitud 8?</p>
<details><summary>Ver solución</summary><p>Unas <b>32 veces</b>.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Confundir magnitud con intensidad.</b> Magnitud: energía, un valor. Intensidad: efectos, cambia con el lugar.</li>
<li><b>Confundir litósfera con corteza.</b> La litósfera incluye la parte superior del manto.</li>
<li><b>Decir que las placas "flotan sobre magma líquido".</b> La astenósfera es sólida pero plástica (fluye muy lento).</li>
<li><b>Creer que todo el núcleo es líquido.</b> Solo el externo; el interno es sólido.</li>
<li><b>Pensar que subir un grado de magnitud duplica la energía.</b> La multiplica por unas 32.</li>
<li><b>Creer que en los bordes divergentes se destruye corteza.</b> Se crea; se destruye en la subducción.</li>
<li><b>Confundir hipocentro con epicentro.</b> Hipocentro: abajo (hipo = debajo). Epicentro: encima (epi = sobre).</li>
<li><b>Creer que todas las cordilleras tienen volcanes.</b> El Himalaya casi no tiene; los Andes, sí.</li>
</ul>`}
]
}
});

/* ============ 11. CIRCUITOS Y 12. POTENCIA ============ */
Object.assign(window.MATERIA, {
"fis:circuitos": {
add: [
`<h4>La corriente, con más detalle</h4>
<p>La corriente es la cantidad de carga que pasa por una sección del conductor en cada segundo:</p>
<div class="formulas"><h4>Fórmulas</h4><ul><li>I = q / t (1 A = 1 C/s; C = coulomb, unidad de carga)</li><li>V = I · R (ley de Ohm)</li><li>R = ρ · L / A (ρ: resistividad del material; L: largo; A: área de la sección)</li></ul></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Por un cable pasan 30 C de carga en 10 s. ¿Cuál es la corriente?</b></p><ol class="steps"><li>I = q / t = 30 / 10.</li></ol><p>Respuesta: <b>3 A</b></p></div>
<ul><li>En los metales, lo que se mueve son <b>electrones</b> (carga negativa). Por convención histórica, el <b>sentido convencional</b> de la corriente es del polo positivo al negativo por el circuito externo, contrario al movimiento real de los electrones.</li><li><b>Corriente continua (CC):</b> las cargas se mueven siempre en el mismo sentido (pilas, baterías). <b>Corriente alterna (CA):</b> cambian de sentido muchas veces por segundo (la red de las casas, 50 Hz en Chile).</li></ul>
<h4>¿De qué depende la resistencia de un cable?</h4>
<table class="qtable"><tr><th>Si…</th><th>La resistencia…</th></tr><tr><td>El cable es más largo</td><td>Aumenta (proporcional al largo)</td></tr><tr><td>El cable es más grueso</td><td>Disminuye (inversamente proporcional al área)</td></tr><tr><td>El material conduce mejor (cobre en vez de hierro)</td><td>Disminuye</td></tr><tr><td>Aumenta la temperatura (en metales)</td><td>Aumenta</td></tr></table>
<p>Por eso los aparatos de mucha potencia, como las estufas eléctricas, usan cables más gruesos. Un material es <b>óhmico</b> si su resistencia se mantiene constante (el gráfico V-I es una recta que pasa por el origen). El filamento de una ampolleta no es óhmico: su resistencia sube al calentarse.</p>
<h4>Instrumentos de medición</h4>
<ul><li><b>Amperímetro:</b> mide corriente. Se conecta en <b>serie</b> (la corriente debe pasar por él). Tiene resistencia muy baja.</li><li><b>Voltímetro:</b> mide voltaje. Se conecta en <b>paralelo</b> con el elemento (entre sus dos extremos). Tiene resistencia muy alta.</li></ul>`,

`<h4>El circuito en serie, más a fondo</h4>
<p>En serie el voltaje se reparte en proporción a cada resistencia: la resistencia mayor recibe más voltaje. La suma de los voltajes es igual al de la fuente.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Tres ampolletas idénticas de 4 Ω están en serie con 12 V. ¿Qué pasa si se agrega una cuarta igual?</b></p><ol class="steps"><li>Con tres: R = 12 Ω, I = 12/12 = 1 A, cada una recibe 4 V.</li><li>Con cuatro: R = 16 Ω, I = 12/16 = 0,75 A, cada una recibe 3 V.</li><li>Menos corriente y menos voltaje en cada una: <b>brillan menos</b>.</li></ol><p>Respuesta: <b>al agregar ampolletas en serie, todas brillan menos</b>. Y si una se quema, el circuito se abre y se apagan todas.</p></div>
<p><b>Circuito abierto:</b> hay un corte (interruptor abierto, ampolleta quemada): no circula corriente. <b>Cortocircuito:</b> la corriente encuentra un camino de resistencia casi nula; la corriente se dispara y puede calentar peligrosamente los cables.</p>`,

`<h4>El circuito en paralelo, más a fondo</h4>
<ul><li>Cada rama recibe el voltaje completo de la fuente.</li><li>La corriente total es la <b>suma</b> de las corrientes de las ramas (lo que entra a un nudo es igual a lo que sale).</li><li>Por la rama de menor resistencia pasa <b>más</b> corriente.</li><li>n resistencias iguales R en paralelo: R<sub>eq</sub> = R / n.</li><li>Al <b>agregar una rama</b>, la resistencia equivalente baja y la corriente total <b>sube</b>, pero cada rama sigue igual (con una fuente ideal).</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Tres resistencias de 12 Ω en paralelo se conectan a 12 V. ¿Cuál es la resistencia equivalente, la corriente total y la de cada rama?</b></p><ol class="steps"><li>R<sub>eq</sub> = 12 / 3 = 4 Ω.</li><li>I total = 12 / 4 = 3 A.</li><li>Cada rama: 12 V / 12 Ω = 1 A (1 + 1 + 1 = 3 A ✓).</li></ol><p>Respuesta: <b>4 Ω, 3 A en total, 1 A por rama</b></p></div>`,

`<h4>Un circuito mixto resuelto completo</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>R₁ = 2 Ω está en serie con un grupo de R₂ = 6 Ω y R₃ = 3 Ω en paralelo. La fuente es de 12 V. Calcula todas las corrientes y voltajes.</b></p><ol class="steps"><li>Paralelo: R<sub>p</sub> = 6 · 3 / (6 + 3) = 18/9 = 2 Ω.</li><li>Total: 2 + 2 = 4 Ω. Corriente total: I = 12 / 4 = 3 A (pasa entera por R₁).</li><li>V₁ = 3 · 2 = 6 V. Al grupo paralelo le queda 12 − 6 = 6 V.</li><li>I₂ = 6 / 6 = 1 A; I₃ = 6 / 3 = 2 A (1 + 2 = 3 A ✓).</li></ol><p>Respuesta: <b>I₁ = 3 A, V₁ = 6 V; I₂ = 1 A, I₃ = 2 A, ambas con 6 V</b></p></div>
<p><b>Dos reglas que siempre se cumplen</b> (leyes de Kirchhoff, en versión simple):</p>
<ol><li><b>Nudos:</b> la corriente que entra a un punto de unión es igual a la que sale.</li><li><b>Mallas:</b> en cualquier camino cerrado, la suma de los voltajes que se "gastan" en las resistencias es igual al voltaje de la fuente.</li></ol>`
],
nuevas: [
{t:"Materia completa: carga eléctrica y electrización", body:`
<h4>1. La carga eléctrica</h4>
<ul><li>La materia está formada por átomos con <b>protones</b> (carga positiva, en el núcleo), <b>neutrones</b> (sin carga) y <b>electrones</b> (carga negativa, alrededor del núcleo).</li><li>Un cuerpo está <b>neutro</b> si tiene igual número de protones y electrones. Se carga negativamente si <b>gana electrones</b> y positivamente si <b>pierde electrones</b>. Los protones no se mueven de un cuerpo a otro en la electrización.</li><li>Cargas del mismo signo se <b>repelen</b>; de signo contrario se <b>atraen</b>.</li><li>La carga se <b>conserva</b>: no se crea ni se destruye, solo se traspasa.</li><li>La carga de un electrón es 1,6 · 10⁻¹⁹ C (en valor).</li></ul>
<h4>2. Conductores y aislantes</h4>
<table class="qtable"><tr><th>Conductores</th><th>Aislantes</th><th>Semiconductores</th></tr><tr><td>Tienen electrones que se mueven con facilidad: metales (cobre, aluminio), agua con sales, el cuerpo humano</td><td>Sus electrones casi no se mueven: plástico, vidrio, goma, madera seca</td><td>Conducen en condiciones intermedias: silicio (base de los chips)</td></tr></table>
<h4>3. Formas de electrizar un cuerpo</h4>
<table class="qtable"><tr><th>Método</th><th>Cómo ocurre</th><th>Resultado</th></tr>
<tr><td>Frotación</td><td>Al frotar dos materiales distintos, uno le pasa electrones al otro</td><td>Quedan con cargas <b>opuestas</b> e iguales en valor</td></tr>
<tr><td>Contacto</td><td>Un cuerpo cargado toca a uno neutro y comparten carga</td><td>Quedan con carga del <b>mismo signo</b></td></tr>
<tr><td>Inducción</td><td>Un cuerpo cargado se acerca (sin tocar) y reordena las cargas del otro; si se conecta a tierra y luego se separa, queda cargado</td><td>Queda con carga <b>opuesta</b> a la del inductor</td></tr></table>
<p>Un globo frotado se pega a la pared por <b>polarización</b>: sus cargas reordenan levemente las de la pared, y la parte más cercana queda con carga opuesta. El <b>electroscopio</b> detecta si un cuerpo está cargado: sus láminas se separan porque se cargan con el mismo signo y se repelen.</p>
<p><b>Conexión a tierra:</b> la Tierra es un enorme conductor que puede entregar o recibir electrones; un cuerpo conectado a tierra se descarga. Los pararrayos conducen la descarga de un rayo hacia la tierra.</p>
<h4>4. Ley de Coulomb</h4>
<p class="key">F = k · q₁ · q₂ / d², con k = 9 · 10⁹ N·m²/C²</p>
<p>Se parece a la ley de gravitación: si la distancia se <b>reduce a la mitad</b>, la fuerza se <b>cuadruplica</b>; si una carga se duplica, la fuerza se duplica. La diferencia: la fuerza eléctrica puede ser de atracción o de repulsión; la gravitacional solo atrae.</p>
<h4>5. Circuito eléctrico básico</h4>
<p>Un circuito necesita: una <b>fuente</b> (pila, batería) que da el voltaje, <b>conductores</b> (cables), uno o más <b>receptores</b> (ampolletas, motores, resistencias) y, normalmente, un <b>interruptor</b>. Solo circula corriente si el circuito está <b>cerrado</b>.</p>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un grupo aplica distintos voltajes a dos elementos, una resistencia R y una ampolleta L, y mide la corriente:</b></p>
<table class="qtable"><tr><th>V (V)</th><td>3</td><td>6</td><td>9</td><td>12</td></tr><tr><th>I en R (A)</th><td>0,5</td><td>1,0</td><td>1,5</td><td>2,0</td></tr><tr><th>I en L (A)</th><td>0,6</td><td>0,9</td><td>1,1</td><td>1,25</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. R es un elemento óhmico de 6 Ω.<br>II. La resistencia de L aumenta al aumentar el voltaje.<br>III. Con 12 V, la resistencia de L es menor que la de R.</p>
<ol class="steps"><li>En R, V/I = 6 en todas las filas: resistencia constante. I correcta.</li><li>En L: 3/0,6 = 5 Ω; 6/0,9 ≈ 6,7 Ω; 9/1,1 ≈ 8,2 Ω; 12/1,25 = 9,6 Ω. Aumenta (el filamento se calienta). II correcta.</li><li>A 12 V, L tiene 9,6 Ω, mayor que 6 Ω. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Se mide la resistencia de alambres del mismo material:</b></p>
<table class="qtable"><tr><th>Alambre</th><th>Largo (m)</th><th>Área (mm²)</th><th>R (Ω)</th></tr><tr><td>1</td><td>1</td><td>1</td><td>2</td></tr><tr><td>2</td><td>2</td><td>1</td><td>4</td></tr><tr><td>3</td><td>3</td><td>1</td><td>6</td></tr><tr><td>4</td><td>1</td><td>2</td><td>1</td></tr></table>
<p>¿Qué se puede concluir? ¿Qué resistencia tendría un alambre de 2 m y 2 mm²?</p>
<ol class="steps"><li>Alambres 1, 2 y 3 (misma área): R proporcional al largo.</li><li>Alambres 1 y 4 (mismo largo): doble área, mitad de resistencia.</li><li>2 m y 2 mm²: el largo duplica (×2) y el área duplica (÷2): R = 2 Ω.</li></ol><p>Respuesta: <b>R es proporcional al largo e inversamente proporcional al área; 2 Ω</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Una batería de 12 V alimenta una ampolleta A en serie con un grupo de dos ampolletas B y C en paralelo. Las tres son iguales, de 4 Ω. ¿Cuál brilla más? ¿Qué pasa si C se quema?</b></p>
<ol class="steps"><li>B y C en paralelo: 2 Ω. Total: 4 + 2 = 6 Ω. I = 12/6 = 2 A.</li><li>A recibe 2 A (8 V); B y C, 1 A cada una (4 V). A brilla más.</li><li>Si C se quema: quedan A y B en serie, 8 Ω. I = 12/8 = 1,5 A; cada una recibe 6 V.</li><li>A baja de 8 V a 6 V (brilla menos); B sube de 4 V a 6 V (brilla más).</li></ol><p>Respuesta: <b>A brilla más; si C se quema, A brilla menos y B brilla más</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un estudiante quiere medir la corriente que pasa por una ampolleta y el voltaje entre sus extremos. ¿Cómo debe conectar los instrumentos?</b></p>
<ol class="steps"><li>El amperímetro, en serie con la ampolleta (la corriente debe atravesarlo).</li><li>El voltímetro, en paralelo con la ampolleta (sus puntas en los dos extremos).</li><li>Si pusiera el amperímetro en paralelo, como tiene resistencia casi nula, haría un cortocircuito y podría dañarse.</li></ol><p>Respuesta: <b>amperímetro en serie y voltímetro en paralelo</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Se frota un globo con el pelo y el globo queda con carga negativa. ¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. El globo ganó electrones.<br>II. El pelo quedó con carga positiva.<br>III. El pelo le pasó protones al globo.</b></p>
<ol class="steps"><li>Carga negativa = exceso de electrones. I correcta.</li><li>La carga se conserva: lo que ganó el globo lo perdió el pelo, que queda positivo. II correcta.</li><li>Los protones están en el núcleo y no se traspasan al frotar. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) Por un cable circulan 5 A durante 2 minutos. ¿Cuánta carga pasó?</p>
<details><summary>Ver solución</summary><p>q = I · t = 5 · 120 = <b>600 C</b>.</p></details>
<p><b>2.</b> (Básico) Una resistencia conectada a 9 V deja pasar 0,3 A. ¿Cuánto vale?</p>
<details><summary>Ver solución</summary><p>R = 9 / 0,3 = <b>30 Ω</b>.</p></details>
<p><b>3.</b> (Básico) ¿Qué voltaje necesita una resistencia de 40 Ω para que circulen 0,5 A?</p>
<details><summary>Ver solución</summary><p>V = 0,5 · 40 = <b>20 V</b>.</p></details>
<p><b>4.</b> (Intermedio) Resistencias de 5, 10 y 15 Ω en serie con 60 V. Calcula la corriente y el voltaje de cada una.</p>
<details><summary>Ver solución</summary><p>R = 30 Ω; I = <b>2 A</b>. V: <b>10 V, 20 V y 30 V</b> (suman 60 V).</p></details>
<p><b>5.</b> (Intermedio) Resistencias de 4 Ω y 12 Ω en paralelo con 12 V. Calcula R<sub>eq</sub> y las corrientes.</p>
<details><summary>Ver solución</summary><p>R<sub>eq</sub> = 48/16 = <b>3 Ω</b>. Ramas: 12/4 = <b>3 A</b> y 12/12 = <b>1 A</b>; total <b>4 A</b> (= 12/3 ✓).</p></details>
<p><b>6.</b> (Intermedio) ¿Cuál es la resistencia equivalente de cuatro resistencias de 20 Ω en paralelo?</p>
<details><summary>Ver solución</summary><p>20 / 4 = <b>5 Ω</b>.</p></details>
<p><b>7.</b> (Intermedio) Una resistencia de 2 Ω está en serie con un grupo paralelo de 6 Ω y 12 Ω, todo con 18 V. Calcula la corriente total y la de cada rama.</p>
<details><summary>Ver solución</summary><p>Paralelo: 72/18 = 4 Ω. Total: 6 Ω; I = <b>3 A</b>. V en la de 2 Ω: 6 V; en el paralelo: 12 V. Ramas: 12/6 = <b>2 A</b> y 12/12 = <b>1 A</b>.</p></details>
<p><b>8.</b> (Intermedio) Un alambre se reemplaza por otro del mismo material, con el doble de largo y el doble de área. ¿Qué pasa con su resistencia?</p>
<details><summary>Ver solución</summary><p>×2 por el largo y ÷2 por el área: <b>no cambia</b>.</p></details>
<p><b>9.</b> (Intermedio) Si la distancia entre dos cargas se reduce a la mitad, ¿qué pasa con la fuerza entre ellas?</p>
<details><summary>Ver solución</summary><p>Se multiplica por 2² = <b>4</b>.</p></details>
<p><b>10.</b> (PAES) Una guirnalda antigua tiene sus ampolletas en serie. Si una se quema, ¿qué ocurre y por qué?</p>
<details><summary>Ver solución</summary><p><b>Se apagan todas</b>: en serie hay un solo camino, y la ampolleta quemada abre el circuito.</p></details>
<p><b>11.</b> (PAES) A una batería ideal se le conectan ampolletas iguales en paralelo, una por una. ¿Cuál(es) es (son) correcta(s)? I. Cada ampolleta mantiene su brillo. II. La corriente que entrega la batería aumenta. III. La resistencia equivalente aumenta.</p>
<details><summary>Ver solución</summary><p>I y II correctas: cada rama tiene el mismo voltaje, y la corriente total es la suma. III incorrecta: la resistencia equivalente <b>disminuye</b>. <b>Solo I y II</b>.</p></details>
<p><b>12.</b> (PAES) Una barra metálica neutra se acerca, sin tocarla, a una esfera con carga positiva. ¿Qué ocurre en la barra?</p>
<details><summary>Ver solución</summary><p>Sus electrones son atraídos hacia el extremo cercano a la esfera, que queda negativo, y el extremo lejano queda positivo: <b>inducción</b> (polarización). La barra sigue neutra en total y es atraída por la esfera.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"En serie la corriente se reparte."</b> En serie se reparte el voltaje; la corriente es la misma.</li>
<li><b>"En paralelo se suman las resistencias."</b> Se suman los inversos; el equivalente es menor que la menor.</li>
<li><b>Creer que la corriente "se gasta" en las ampolletas.</b> La corriente que sale de la pila es la que vuelve; lo que se transforma es energía.</li>
<li><b>Conectar el voltímetro en serie o el amperímetro en paralelo.</b> Es al revés.</li>
<li><b>Pensar que al agregar ampolletas en paralelo todas brillan menos.</b> Con una fuente ideal, cada una mantiene su brillo; la pila se agota más rápido.</li>
<li><b>Decir que un cuerpo se carga positivamente porque "gana protones".</b> Pierde electrones.</li>
<li><b>Creer que la resistencia de una ampolleta es constante.</b> Aumenta con la temperatura del filamento.</li>
<li><b>Resolver un circuito mixto sumando todo.</b> Primero reduce los grupos en paralelo o en serie, de adentro hacia afuera.</li>
</ul>`}
]
},

"fis:potencia": {
add: [
`<h4>Las tres formas de la potencia y cuándo usar cada una</h4>
<table class="qtable"><tr><th>Fórmula</th><th>Conviene cuando conoces…</th></tr><tr><td>P = V · I</td><td>El voltaje y la corriente</td></tr><tr><td>P = I² · R</td><td>La corriente y la resistencia (útil en serie, donde I es común)</td></tr><tr><td>P = V² / R</td><td>El voltaje y la resistencia (útil en paralelo, donde V es común)</td></tr></table>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una ampolleta dice "60 W – 220 V". ¿Qué corriente usa y cuál es su resistencia de funcionamiento?</b></p><ol class="steps"><li>I = P / V = 60 / 220 ≈ 0,27 A.</li><li>R = V² / P = 48.400 / 60 ≈ 807 Ω.</li></ol><p>Respuesta: <b>unos 0,27 A y unos 807 Ω</b></p></div>
<p class="key"><b>Ojo:</b> con la misma resistencia, si el voltaje se reduce a la mitad, la potencia se reduce a la <b>cuarta parte</b> (P = V²/R). Y si la corriente se duplica, la potencia se cuadruplica (P = I²R).</p>
<h4>¿Qué ampolleta brilla más?</h4>
<ul><li>Conectadas <b>en paralelo</b> a 220 V (como en una casa): brilla más la de mayor potencia nominal (100 W más que 60 W).</li><li>Conectadas <b>en serie</b>: brilla más la de <b>mayor resistencia</b>, que es la de menor potencia nominal. Con 60 W (807 Ω) y 100 W (484 Ω) en serie a 220 V: I ≈ 0,17 A; la de 60 W disipa unos 23 W y la de 100 W unos 14 W. ¡Brilla más la de 60 W!</li></ul>
<p><b>Efecto Joule:</b> toda corriente que pasa por una resistencia la calienta. Ese efecto es útil en hervidores, estufas, planchas, secadores y fusibles, y es una pérdida en motores, cargadores y cables.</p>`,

`<h4>Joules y kilowatt-hora</h4>
<p>La energía en el Sistema Internacional se mide en joules: 1 J = 1 W durante 1 s. Como es una unidad muy pequeña para el consumo de una casa, se usa el kWh:</p>
<p class="key">1 kWh = 1.000 W · 3.600 s = 3.600.000 J = 3,6 · 10⁶ J</p>
<h4>Una boleta de luz hecha a mano</h4>
<table class="qtable"><tr><th>Aparato</th><th>Potencia</th><th>Uso diario</th><th>kWh al día</th><th>kWh en 30 días</th></tr>
<tr><td>Ampolleta LED</td><td>10 W</td><td>6 h</td><td>0,06</td><td>1,8</td></tr>
<tr><td>Televisor</td><td>100 W</td><td>4 h</td><td>0,4</td><td>12</td></tr>
<tr><td>Hervidor</td><td>2.000 W</td><td>15 min</td><td>0,5</td><td>15</td></tr>
<tr><td>Lavadora</td><td>500 W</td><td>1 h</td><td>0,5</td><td>15</td></tr>
<tr><th colspan="4">Total del mes</th><th>43,8 kWh</th></tr></table>
<p>Si el kWh cuesta $200, el mes cuesta 43,8 · 200 = <b>$8.760</b>. Fíjate: el hervidor, aunque se usa poco, consume lo mismo que la lavadora, porque su potencia es muy alta.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un aparato en "stand-by" consume 5 W las 24 horas. ¿Cuánta energía gasta en un año?</b></p><ol class="steps"><li>Al día: 5 · 24 = 120 Wh.</li><li>Al año: 120 · 365 = 43.800 Wh = 43,8 kWh.</li></ol><p>Respuesta: <b>43,8 kWh</b> (lo mismo que todo el mes de la tabla, solo por dejarlo enchufado)</p></div>`,

`<h4>Eficiencia: dónde va la energía</h4>
<p>La energía no se crea ni se destruye: se transforma. En todo aparato, la energía eléctrica que entra se reparte entre energía <b>útil</b> (la que queremos) y energía <b>disipada</b> (casi siempre calor, a veces sonido).</p>
<table class="qtable"><tr><th>Aparato</th><th>Energía útil</th><th>Energía "perdida"</th></tr><tr><td>Ampolleta</td><td>Luz</td><td>Calor</td></tr><tr><td>Motor (ventilador, lavadora)</td><td>Movimiento</td><td>Calor y sonido</td></tr><tr><td>Hervidor, estufa</td><td>Calor (aquí el calor ES lo útil)</td><td>Calor que se escapa al ambiente</td></tr><tr><td>Parlante</td><td>Sonido</td><td>Calor</td></tr><tr><td>Panel solar</td><td>Electricidad (convierte cerca de un 20% de la luz)</td><td>Calor y luz reflejada</td></tr></table>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un motor recibe 800 J de energía eléctrica y entrega 600 J de energía mecánica. ¿Cuál es su eficiencia y cuánta energía se disipa?</b></p><ol class="steps"><li>Eficiencia = 600 / 800 · 100% = 75%.</li><li>Disipada: 800 − 600 = 200 J (como calor y sonido).</li></ol><p>Respuesta: <b>75% y 200 J</b></p></div>
<p>Una ampolleta incandescente convierte solo una pequeña parte de la energía en luz (del orden de un 5 a 10%); el resto es calor. Por eso las LED, que dan la misma luz con mucha menos potencia, ahorran energía. Las <b>etiquetas de eficiencia energética</b> de los electrodomésticos (letras y colores) permiten comparar cuánta energía usan para hacer el mismo trabajo.</p>`,

`<h4>Cómo se arma la instalación de una casa</h4>
<ul><li>Llegan dos cables principales: <b>fase</b> (con voltaje) y <b>neutro</b>, más un tercer cable de <b>tierra</b> conectado a una barra enterrada.</li><li>Los enchufes en Chile tienen tres orificios en línea: los dos de los extremos son fase y neutro, y el del centro es la tierra.</li><li>Cada circuito de la casa (enchufes de la cocina, luces, etc.) tiene su propio <b>automático</b>, que soporta una corriente máxima (por ejemplo 10 A o 16 A).</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un circuito de la cocina tiene un automático de 16 A a 220 V. ¿Qué potencia máxima soporta? ¿Se puede usar a la vez un hervidor de 2.000 W, una estufa de 1.500 W y una radio de 100 W?</b></p><ol class="steps"><li>Potencia máxima: P = V · I = 220 · 16 = 3.520 W.</li><li>Los aparatos están en paralelo: sus potencias se suman. 2.000 + 1.500 + 100 = 3.600 W.</li><li>Corriente: 3.600 / 220 ≈ 16,4 A &gt; 16 A.</li></ol><p>Respuesta: <b>3.520 W; no: el automático se desconectaría</b>. Sin la radio (3.500 W, unos 15,9 A) estaría justo en el límite.</p></div>
<table class="qtable"><tr><th>Dispositivo</th><th>Protege a…</th><th>Actúa cuando…</th></tr><tr><td>Automático (o fusible)</td><td>La instalación (cables)</td><td>Hay sobrecarga o cortocircuito (demasiada corriente)</td></tr><tr><td>Diferencial</td><td>Las personas</td><td>Detecta que parte de la corriente se "fuga" (por ejemplo, a través de una persona)</td></tr><tr><td>Conexión a tierra</td><td>Las personas</td><td>Desvía hacia el suelo la corriente de una carcasa metálica con falla</td></tr></table>
<p><b>Consejos de seguridad:</b> no usar aparatos con las manos mojadas, no sobrecargar enchufes con alargadores en cadena, no tirar del cable para desenchufar y cortar la luz desde el tablero antes de cambiar un enchufe.</p>`
],
nuevas: [
{t:"Materia completa: de la central a tu enchufe", body:`
<h4>1. Cómo se genera la electricidad</h4>
<p>Casi toda la electricidad se produce con <b>generadores</b>: al hacer girar bobinas de cable dentro de un campo magnético (o imanes frente a bobinas) se produce una corriente. Es la <b>inducción electromagnética</b>, descubierta por Faraday. Lo que cambia entre centrales es <b>qué hace girar</b> la turbina del generador.</p>
<table class="qtable"><tr><th>Central</th><th>Transformación de energía</th><th>¿Renovable?</th></tr>
<tr><td>Hidroeléctrica</td><td>Energía potencial del agua → movimiento de la turbina → eléctrica</td><td>Sí</td></tr>
<tr><td>Termoeléctrica (carbón, gas, diésel)</td><td>Química del combustible → calor → vapor → movimiento → eléctrica</td><td>No; emite CO₂</td></tr>
<tr><td>Eólica</td><td>Energía del viento → movimiento de las aspas → eléctrica</td><td>Sí</td></tr>
<tr><td>Solar fotovoltaica</td><td>Luz → eléctrica directamente (sin turbina), en paneles de silicio</td><td>Sí</td></tr>
<tr><td>Geotérmica</td><td>Calor del interior de la Tierra → vapor → movimiento → eléctrica</td><td>Sí</td></tr>
<tr><td>Nuclear</td><td>Fisión de núcleos → calor → vapor → movimiento → eléctrica</td><td>No (pero no emite CO₂ al operar)</td></tr></table>
<p>En Chile, la energía solar del norte y la eólica han crecido mucho en los últimos años, junto con la hidroeléctrica del centro y sur.</p>
<h4>2. Por qué se transporta a alto voltaje</h4>
<p>Los cables de transmisión tienen resistencia y pierden energía como calor: P<sub>pérdida</sub> = I² · R. Para transportar la misma potencia (P = V · I), si se sube el voltaje, la corriente baja. Por ejemplo, al <b>duplicar el voltaje</b>, la corriente se reduce a la mitad y las pérdidas se reducen a la <b>cuarta parte</b>. Por eso las líneas de alta tensión llevan cientos de miles de volts, y cerca de las casas los <b>transformadores</b> bajan el voltaje a 220 V. Los transformadores solo funcionan con corriente alterna: es una de las razones por las que la red usa CA.</p>
<h4>3. Resumen de fórmulas</h4>
<div class="formulas"><h4>Fórmulas</h4><ul><li>P = V · I = I² · R = V² / R (watts)</li><li>E = P · t (J si P en W y t en s; kWh si P en kW y t en h)</li><li>1 kWh = 3,6 · 10⁶ J</li><li>Costo = energía (kWh) · precio del kWh</li><li>Eficiencia = energía útil / energía consumida · 100%</li><li>Potencia máxima de un circuito = 220 V · corriente del automático</li></ul></div>
<h4>4. Ahorro de energía</h4>
<ul><li>Cambiar ampolletas incandescentes por LED.</li><li>Desenchufar aparatos en stand-by y cargadores.</li><li>Preferir electrodomésticos con mejor etiqueta de eficiencia.</li><li>Usar el hervidor solo con el agua necesaria (calentar más agua cuesta más energía).</li></ul>`},

{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Una familia compara dos ampolletas que iluminan igual, usadas 5 horas diarias durante un año (365 días), con el kWh a $200:</b></p>
<table class="qtable"><tr><th>Ampolleta</th><th>Potencia</th></tr><tr><td>Incandescente</td><td>60 W</td></tr><tr><td>LED</td><td>9 W</td></tr></table>
<p>¿Cuánto dinero se ahorra en un año con la LED?</p>
<ol class="steps"><li>Incandescente: 60 · 5 · 365 = 109.500 Wh = 109,5 kWh.</li><li>LED: 9 · 5 · 365 = 16.425 Wh = 16,425 kWh.</li><li>Diferencia: 109,5 − 16,425 = 93,075 kWh.</li><li>Ahorro: 93,075 · 200 = $18.615.</li></ol><p>Respuesta: <b>$18.615 al año, por una sola ampolleta</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Se comparan dos motores:</b></p>
<table class="qtable"><tr><th>Motor</th><th>Energía eléctrica consumida (J)</th><th>Energía mecánica útil (J)</th></tr><tr><td>A</td><td>1.000</td><td>800</td></tr><tr><td>B</td><td>500</td><td>350</td></tr></table>
<p>¿Cuál(es) afirmación(es) es (son) correcta(s)?<br>I. El motor A es más eficiente que el B.<br>II. El motor B disipa más energía que el A.<br>III. Ningún motor tiene eficiencia de 100%.</p>
<ol class="steps"><li>A: 800/1.000 = 80%. B: 350/500 = 70%. I correcta.</li><li>A disipa 200 J; B disipa 150 J. B disipa menos. II incorrecta (es más eficiente A, aunque en este ensayo perdió más joules, porque consumió el doble).</li><li>Ambos pierden energía. III correcta.</li></ol><p>Respuesta: <b>solo I y III</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Una ampolleta de 60 W y otra de 100 W (ambas para 220 V) se conectan primero en paralelo y luego en serie a 220 V. ¿Cuál brilla más en cada caso?</b></p>
<ol class="steps"><li>Resistencias: R₆₀ = 48.400/60 ≈ 807 Ω; R₁₀₀ = 48.400/100 = 484 Ω.</li><li>En paralelo, cada una tiene 220 V y funciona a su potencia nominal: brilla más la de 100 W.</li><li>En serie, la corriente es común; P = I²R es mayor en la de mayor resistencia: la de 60 W.</li></ol><p>Respuesta: <b>en paralelo la de 100 W; en serie la de 60 W</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un hervidor de 2.200 W funciona a 220 V. ¿Qué corriente usa, cuál es su resistencia y cuánta energía entrega en 90 s?</b></p>
<ol class="steps"><li>I = 2.200 / 220 = 10 A.</li><li>R = V / I = 220 / 10 = 22 Ω (o V²/P = 48.400/2.200 = 22 Ω ✓).</li><li>E = P · t = 2.200 · 90 = 198.000 J.</li></ol><p>Respuesta: <b>10 A, 22 Ω y 198.000 J</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Una persona toca la carcasa metálica de una lavadora con una falla interna y el tablero corta la luz de inmediato. ¿Qué dispositivo actuó y por qué no fue el automático?</b></p>
<ol class="steps"><li>La corriente que se "fuga" por la persona es pequeña comparada con el límite del automático (por ejemplo, 16 A): el automático no la detectaría.</li><li>El diferencial compara la corriente que va por la fase con la que vuelve por el neutro; si no coinciden, es que parte se está fugando, y corta.</li><li>Si la carcasa hubiera estado conectada a tierra, la fuga se habría ido por ese cable.</li></ol><p>Respuesta: <b>el diferencial, que detecta fugas pequeñas de corriente y protege a las personas</b></p></div>`},

{t:"Guía de ejercicios", body:`
<p><b>1.</b> (Básico) ¿Qué potencia tiene un aparato que funciona a 220 V con 2 A?</p>
<details><summary>Ver solución</summary><p>P = 220 · 2 = <b>440 W</b>.</p></details>
<p><b>2.</b> (Básico) Un microondas de 1.320 W funciona a 220 V. ¿Qué corriente usa?</p>
<details><summary>Ver solución</summary><p>I = 1.320 / 220 = <b>6 A</b>.</p></details>
<p><b>3.</b> (Básico) Un aparato de 1,5 kW funciona 2 horas. ¿Cuánta energía consume?</p>
<details><summary>Ver solución</summary><p>E = 1,5 · 2 = <b>3 kWh</b>.</p></details>
<p><b>4.</b> (Intermedio) Una resistencia de 44 Ω se conecta a 220 V. ¿Qué potencia disipa?</p>
<details><summary>Ver solución</summary><p>P = 220² / 44 = 48.400 / 44 = <b>1.100 W</b>.</p></details>
<p><b>5.</b> (Intermedio) Un microondas de 800 W se usa 15 minutos diarios durante 30 días. Si el kWh cuesta $180, ¿cuánto cuesta?</p>
<details><summary>Ver solución</summary><p>0,8 kW · 0,25 h · 30 = 6 kWh. 6 · 180 = <b>$1.080</b>.</p></details>
<p><b>6.</b> (Intermedio) ¿A cuántos joules equivalen 2 kWh?</p>
<details><summary>Ver solución</summary><p>2 · 3,6 · 10⁶ = <b>7,2 · 10⁶ J</b>.</p></details>
<p><b>7.</b> (Intermedio) Una ampolleta de 40 W entrega 6 W como luz. ¿Cuál es su eficiencia?</p>
<details><summary>Ver solución</summary><p>6/40 · 100% = <b>15%</b>.</p></details>
<p><b>8.</b> (Intermedio) Un circuito tiene un automático de 10 A a 220 V. ¿Se pueden usar a la vez un hervidor de 1.500 W y una plancha de 1.000 W?</p>
<details><summary>Ver solución</summary><p>Máximo: 220 · 10 = 2.200 W. Juntos: 2.500 W (unos 11,4 A). <b>No</b>: el automático se desconecta.</p></details>
<p><b>9.</b> (Intermedio) Si la corriente por una resistencia se duplica, ¿qué pasa con la potencia que disipa?</p>
<details><summary>Ver solución</summary><p>P = I²R: se <b>cuadruplica</b>.</p></details>
<p><b>10.</b> (PAES) ¿Cuál(es) es (son) correcta(s)? I. El automático protege la instalación de sobrecargas. II. El diferencial protege a las personas de descargas. III. La conexión a tierra desvía las fugas de corriente hacia el suelo.</p>
<details><summary>Ver solución</summary><p><b>I, II y III</b>.</p></details>
<p><b>11.</b> (PAES) ¿Por qué la electricidad se transporta por líneas de alta tensión?</p>
<details><summary>Ver solución</summary><p>Para la misma potencia, a mayor voltaje <b>menor corriente</b>, y las pérdidas por calor en los cables (I²R) son <b>mucho menores</b>.</p></details>
<p><b>12.</b> (PAES) En una central hidroeléctrica, ¿cuál es la secuencia correcta de transformaciones de energía?</p>
<details><summary>Ver solución</summary><p>Energía <b>potencial gravitatoria</b> del agua embalsada → energía <b>cinética</b> del agua y de la turbina → energía <b>eléctrica</b> en el generador.</p></details>`},

{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"El kWh es una unidad de potencia."</b> Es de energía (potencia por tiempo).</li>
<li><b>Olvidar convertir W a kW o minutos a horas.</b> 1.500 W = 1,5 kW; 15 min = 0,25 h.</li>
<li><b>Creer que los aparatos más potentes usan más voltaje.</b> En una casa todos tienen 220 V; los más potentes usan más corriente.</li>
<li><b>Pensar que en serie siempre brilla más la ampolleta "más potente".</b> En serie brilla más la de mayor resistencia (menor potencia nominal).</li>
<li><b>Confundir automático con diferencial.</b> Automático: protege los cables. Diferencial: protege a las personas.</li>
<li><b>Creer que la energía "perdida" desaparece.</b> Se transforma, casi siempre en calor.</li>
<li><b>Decir que un aparato con eficiencia mayor pierde siempre menos joules.</b> Depende de cuánta energía consuma; la eficiencia compara proporciones.</li>
</ul>`}
]
}
});
