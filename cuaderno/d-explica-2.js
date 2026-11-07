/* Explicaciones completas por parte. Ejes Geometría y Probabilidad y estadística. */
window.EXPLICA = window.EXPLICA || {};
Object.assign(window.EXPLICA, {

pitagoras:[
`<p>Solo sirve en <b>triángulos rectángulos</b> (los que tienen un ángulo de 90°). Los dos lados que forman el ángulo recto son los <b>catetos</b>; el lado opuesto al ángulo recto, el más largo, es la <b>hipotenusa</b>.</p>
<p class="key">cateto² + cateto² = hipotenusa²</p>
<p>Significa que el cuadrado dibujado sobre la hipotenusa tiene la misma área que los dos cuadrados de los catetos juntos.</p>
${EX(`Catetos 3 y 4: 3² + 4² = 9 + 16 = 25 = 5². La hipotenusa mide 5`)}
${ST("Buscar la hipotenusa: se suma")}
${EX(`Catetos 9 y 12: 81 + 144 = 225 → hipotenusa = √225 = 15`)}
${ST("Buscar un cateto: se resta")}
${EX(`Hipotenusa 13 y cateto 5: 169 − 25 = 144 → cateto = 12`)}
${ST("Tríos pitagóricos")}
<p>Son tríos de enteros que cumplen el teorema. Memoriza 3-4-5, 5-12-13 y 8-15-17; sus múltiplos también sirven.</p>
${EX(`6-8-10 (el 3-4-5 por 2) · 9-12-15 (por 3) · 10-24-26 (el 5-12-13 por 2)`)}
${ST("¿Es rectángulo?")}
<p>Si el cuadrado del lado mayor es igual a la suma de los cuadrados de los otros dos, sí lo es.</p>
${EX(`Lados 4, 5 y 6: 16 + 25 = 41 y 6² = 36. No son iguales → no es rectángulo`)}
${ST("Casos que se repiten")}
${EX(`Diagonal de un cuadrado de lado 4: √(16 + 16) = √32 = 4√2. En general, lado · √2`)}
${EX(`Altura de un triángulo equilátero de lado 6: divide la base en 3 y 3. h² = 6² − 3² = 27 → h = 3√3. En general, ${F('lado · √3','2')}`)}`,

`<p>El perímetro es el largo del borde de la figura: la suma de todos sus lados.</p>
${EX(`Rectángulo de 8 × 5: 8 + 5 + 8 + 5 = 2(8 + 5) = 26`)}
${ST("Circunferencia")}
<p>El borde del círculo mide <b>2πr</b> (o π · diámetro).</p>
${EX(`Radio 5: 2π · 5 = 10π ≈ 31,4`)}
${ST("Figuras con arcos")}
<p>Suma solo lo que forma el borde exterior. Un lado que queda "adentro" no se cuenta.</p>
${EX(`Semicírculo de radio 3: el arco mide la mitad de 2π·3 = 3π, más el diámetro recto 6 → 3π + 6`)}
${EX(`Rectángulo de 10 × 6 con un semicírculo pegado sobre un lado de 6: lados 10 + 10 + 6 y el arco π·3 → 26 + 3π. El lado de 6 donde va el semicírculo queda adentro`)}`,

`<p>El área es la superficie que ocupa la figura (en cm², m²).</p>
${ST("Rectángulo y cuadrado")}
<p>Base · altura. Cuadrado: lado².</p>
${EX(`8 × 5 = 40 · cuadrado de lado 7: 49`)}
${ST("Triángulo")}
<p>${F('base · altura','2')}. Es la mitad de un rectángulo. La altura es <b>perpendicular</b> a la base (forma 90° con ella). En un triángulo rectángulo, los catetos son base y altura.</p>
${EX(`Base 10, altura 6: 10 · 6 ÷ 2 = 30 · Triángulo rectángulo de catetos 3 y 4: 3 · 4 ÷ 2 = 6`)}
${ST("Paralelogramo")}
<p>Base · altura. No uses el lado inclinado.</p>
${EX(`Base 10, lado inclinado 5 y altura 4: área = 10 · 4 = 40 (no 50)`)}
${ST("Rombo")}
<p>${F('diagonal mayor · diagonal menor','2')}. Las diagonales se cortan en su punto medio formando ángulo recto, y con Pitágoras sale el lado.</p>
${EX(`Diagonales 6 y 8: área = 48 ÷ 2 = 24. Mitades 3 y 4 → lado 5 → perímetro 20`)}
${ST("Trapecio")}
<p>${F('(base mayor + base menor) · altura','2')}. Las bases son los dos lados paralelos.</p>
${EX(`Bases 8 y 14, altura 5: (8 + 14) · 5 ÷ 2 = 55`)}`,

`${ST("Círculo")}
<p>Área = <b>πr²</b>. Si te dan el diámetro, divídelo por 2 antes de elevar.</p>
${EX(`Diámetro 10 → radio 5 → área 25π ≈ 78,5`)}
${ST("Áreas sombreadas")}
<p>Casi siempre: área de la figura grande menos el área de lo que se quita.</p>
${EX(`Cuadrado de lado 10 al que se le quita un semicírculo de diámetro 10: 100 − ${F('π · 5²','2')} = 100 − 12,5π`)}
${EX(`Cuadrado de lado 8 con un círculo inscrito (que toca los 4 lados, radio 4): zona entre ambos = 64 − 16π`)}
${ST("Corona (anillo)")}
<p>Círculo grande menos círculo chico: πR² − πr².</p>
${EX(`R = 5, r = 3: 25π − 9π = 16π`)}
<p class="key">Sin calculadora, la PAES deja los resultados con π o te pide usar π ≈ 3 o 3,14.</p>`
],

cuerpos:[
`<p>El <b>paralelepípedo</b> es una caja: 6 caras rectangulares, 12 aristas y 8 vértices. El <b>cubo</b> es una caja con todas las aristas iguales.</p>
${ST("Volumen: cuánto cabe")}
<p>Largo · ancho · alto. Es la cantidad de cubitos de 1 cm de lado que caben adentro.</p>
${EX(`Caja de 2 × 3 × 4 cm: en el fondo caben 2 · 3 = 6 cubitos, y hay 4 capas → 24 cm³`)}
${ST("Área total: cuánto material para forrarla")}
<p>Hay 3 pares de caras iguales: A = 2(ab + bc + ac).</p>
${EX(`Caja de 2 × 3 × 4: caras de 6, 12 y 8 cm², dos de cada una → 2(6 + 12 + 8) = 52 cm²`)}
${ST("Cubo de arista a")}
<p>V = a³ y A = 6a² (seis caras cuadradas).</p>
${EX(`Arista 3: V = 27 cm³ y A = 6 · 9 = 54 cm²`)}`,

`<p>Un cilindro tiene dos bases circulares iguales de radio r, separadas por una altura h. Es como un tarro o una lata.</p>
${ST("Volumen")}
<p>Área de la base por la altura: <b>V = πr²h</b>.</p>
${EX(`Radio 3 y altura 10: π · 9 · 10 = 90π cm³. Con π ≈ 3: 270 cm³`)}
${ST("Área")}
<p>Si abres el cilindro (su red) ves dos círculos y un rectángulo. El rectángulo mide 2πr de largo, porque envuelve el borde del círculo, y h de alto.</p>
<ul class="steps"><li>Área lateral (el rectángulo): <b>2πrh</b></li><li>Área total (más las dos tapas): <b>2πr² + 2πrh</b></li></ul>
${EX(`Radio 3 y altura 10: lateral = 2π · 3 · 10 = 60π; tapas = 2 · 9π = 18π; total = 78π cm²`)}
<p class="key">Lee si el problema incluye las tapas. Una lata cerrada sí; un tubo o la etiqueta de una lata, no.</p>`,

`<p>El área se mide en unidades cuadradas (cm², m²) y el volumen en cúbicas (cm³, m³).</p>
<ul class="steps"><li>1 litro = 1 dm³ = 1.000 cm³ · 1 cm³ = 1 mL</li><li>1 m³ = 1.000 litros</li><li>1 m = 100 cm, pero 1 m² = 100 · 100 = 10.000 cm² y 1 m³ = 1.000.000 cm³</li></ul>
${EX(`Pecera de 50 × 30 × 40 cm: 60.000 cm³ = 60 litros`)}
${EX(`Estanque de 2 × 1,5 × 1 m: 3 m³ = 3.000 litros`)}`,

`${ST("Si todas las medidas se multiplican por k")}
<p>Las longitudes se multiplican por k, las áreas por <b>k²</b> y los volúmenes por <b>k³</b>.</p>
${EX(`Cubo de arista 2 → arista 4 (k = 2). Área: 24 → 96 (×4). Volumen: 8 → 64 (×8)`)}
${ST("Si cambia solo una medida")}
<p>Mira la fórmula. En el cilindro, el radio está al cuadrado y la altura no.</p>
${EX(`Duplicar el radio de un cilindro multiplica su volumen por 4. Duplicar su altura lo multiplica por 2`)}
${ST("Cuerpos de revolución")}
<p>Si un rectángulo gira en torno a uno de sus lados, forma un cilindro: el lado del eje es la altura y el otro lado es el radio.</p>
${EX(`Rectángulo de 4 × 6 que gira en torno al lado de 6: cilindro de altura 6 y radio 4 → V = π · 16 · 6 = 96π`)}`
],

semejanza:[
`<p>Dos figuras son <b>semejantes</b> (~) si tienen la misma forma aunque distinto tamaño, como una foto y su ampliación. Sus ángulos son iguales y sus lados correspondientes son proporcionales.</p>
<p>La <b>razón de semejanza</b> k es el número por el que se multiplica para pasar de una a la otra.</p>
${EX(`Un triángulo de lados 3, 4 y 5 y otro de lados 6, 8 y 10 son semejantes con k = 2: 6 ÷ 3 = 8 ÷ 4 = 10 ÷ 5 = 2`)}
<p>Si k = 1, las figuras son <b>congruentes</b> (iguales en forma y tamaño).</p>
<p class="key">Arma la proporción siempre en el mismo orden: chico/grande = chico/grande. Los lados que se comparan deben ser los correspondientes (los que están frente a ángulos iguales).</p>
${EX(`Triángulo de lados 4, 6 y 8; otro semejante con lado mayor 12. k = 12 ÷ 8 = 1,5. Los otros lados: 4 · 1,5 = 6 y 6 · 1,5 = 9`)}`,

`${ST("Criterios para triángulos")}
<p>Para saber si dos triángulos son semejantes basta con uno de estos:</p>
<ul class="steps"><li><b>AA:</b> dos ángulos iguales (el tercero queda igual porque los tres suman 180°)</li><li><b>LLL:</b> los tres pares de lados proporcionales</li><li><b>LAL:</b> dos pares de lados proporcionales y el ángulo entre ellos igual</li></ul>
${EX(`Un triángulo con ángulos de 50° y 60°, y otro con ángulos de 60° y 70°: el primero tiene un tercer ángulo de 70°. Tienen dos ángulos iguales → semejantes`)}
${ST("Segmento paralelo a un lado")}
<p>Si en un triángulo ABC trazas DE paralelo a BC (D en AB, E en AC), el triángulo chico ADE es semejante al grande ABC. Entonces ${F('AD','AB')} = ${F('AE','AC')} = ${F('DE','BC')}. Ojo: AB es el lado completo.</p>
${EX(`AD = 4, DB = 6, DE = 5. AB = 4 + 6 = 10. ${F('4','10')} = ${F('5','BC')} → BC = 12,5`)}
${ST("Teorema de Thales")}
<p>Si varias rectas paralelas cortan a dos rectas, los segmentos que se forman en una son proporcionales a los de la otra.</p>
${EX(`En una recta los segmentos miden 2 y 3; en la otra, 4 y x. ${F('2','3')} = ${F('4','x')} → x = 6`)}`,

`<p>Una escala <b>1 : n</b> significa que 1 unidad en el dibujo corresponde a n unidades reales (en la misma unidad).</p>
<ul class="steps"><li>Medida real = medida en el dibujo · n</li><li>Medida en el dibujo = medida real ÷ n</li><li>Haz el cálculo en cm y convierte al final: 100 cm = 1 m · 100.000 cm = 1 km</li></ul>
${EX(`Mapa 1 : 200.000 y 3 cm entre dos ciudades: 3 · 200.000 = 600.000 cm = 6 km`)}
${EX(`Maqueta 1 : 100 de un edificio de 30 m: 3.000 cm ÷ 100 = 30 cm`)}
${ST("Encontrar la escala")}
<p>Pon ambas medidas en la misma unidad y divide la real por la del dibujo.</p>
${EX(`Una pared de 5 m mide 2 cm en el plano: 500 cm ÷ 2 cm = 250 → escala 1 : 250`)}`,

`<p>Si la razón entre los lados es k:</p>
<ul class="steps"><li>Perímetros: se multiplican por k</li><li><b>Áreas: por k²</b></li><li><b>Volúmenes: por k³</b></li></ul>
${EX(`Dos triángulos semejantes con razón 1 : 3. Si el chico tiene área 5 cm², el grande tiene 5 · 9 = 45 cm²`)}
${EX(`Plano 1 : 100, pieza de 4 × 3 cm. En la realidad mide 4 × 3 m, es decir 12 m². En el plano son 12 cm²: el área real es 10.000 veces mayor (100²)`)}
${ST("Sombras")}
<p>A la misma hora, los rayos del sol llegan con el mismo ángulo. El objeto y su sombra forman triángulos semejantes, así que ${F('altura 1','sombra 1')} = ${F('altura 2','sombra 2')}.</p>
${EX(`Un poste da una sombra de 6 m y una persona de 1,8 m da una sombra de 1,2 m. ${F('h','6')} = ${F('1,8','1,2')} → h = 6 · 1,5 = 9 m`)}`
],

isometrias:[
`<p>Un punto (x, y) se ubica avanzando x en horizontal y luego y en vertical. Los cuadrantes van en sentido antihorario: I (+, +), II (−, +), III (−, −), IV (+, −).</p>
${EX(`(−3, 2) está en el II cuadrante: 3 a la izquierda y 2 arriba`)}
${ST("Vector entre dos puntos")}
<p>Final menos inicial: el vector de A a B es B − A.</p>
${EX(`A(1, 2) y B(4, 6): AB = (4 − 1, 6 − 2) = (3, 4)`)}
${ST("Operar vectores")}
<p>Se suman componente con componente. Multiplicar por un número multiplica cada componente.</p>
${EX(`(1, 2) + (3, −5) = (4, −3) · 3 · (2, −1) = (6, −3)`)}
${ST("Módulo y distancia")}
<p>El largo de un vector (a, b) es ${R('a² + b²')} (es Pitágoras). La distancia entre dos puntos es el módulo del vector que los une.</p>
${EX(`|(3, 4)| = √(9 + 16) = 5. La distancia entre A(1, 2) y B(4, 6) también es 5`)}
${ST("Punto medio")}
<p>El promedio de las coordenadas.</p>
${EX(`Entre (−4, 3) y (6, −5): (${F('−4 + 6','2')}, ${F('3 − 5','2')}) = (1, −1)`)}`,

`<p>Trasladar es mover la figura en línea recta, sin girarla. Todos los puntos se mueven según el mismo vector (a, b): <b>(x, y) → (x + a, y + b)</b>.</p>
${EX(`Triángulo A(1, 1), B(3, 1), C(2, 4) trasladado por (2, −3): A'(3, −2), B'(5, −2), C'(4, 1). Cada punto: 2 a la derecha y 3 abajo`)}
<p>Para saber qué vector llevó P a P', calcula P' − P.</p>
${EX(`P(2, 5) a P'(−1, 7): (−1 − 2, 7 − 5) = (−3, 2)`)}`,

`<p>Reflejar es como mirar la figura en un espejo (el eje de simetría). Cada punto y su imagen quedan a la misma distancia del eje.</p>
${ST("Respecto al eje X: cambia el signo de y")}
${EX(`(3, −2) → (3, 2)`)}
${ST("Respecto al eje Y: cambia el signo de x")}
${EX(`(3, −2) → (−3, −2)`)}
${ST("Respecto al origen (simetría central): cambian los dos")}
${EX(`(3, −2) → (−3, 2)`)}
${ST("Respecto a la recta y = x: se intercambian")}
${EX(`(2, 5) → (5, 2)`)}`,

`<p>Rotar es girar la figura en torno a un punto. <b>El sentido positivo es antihorario</b> (contrario a las manecillas del reloj); si no dicen nada, es antihorario.</p>
${ST("Rotaciones en torno al origen")}
<ul class="steps"><li>90°: (x, y) → (−y, x)</li><li>180°: (x, y) → (−x, −y), igual que la simetría central</li><li>270° (= 90° horario): (x, y) → (y, −x)</li></ul>
${EX(`P(2, 3): rotado 90° → (−3, 2) · rotado 180° → (−2, −3) · rotado 270° → (3, −2)`)}
<p>Para comprobar: dibuja el punto y gira la hoja un cuarto de vuelta hacia la izquierda.</p>
${ST("En torno a otro punto C")}
<ol class="steps"><li>Resta C al punto (lo llevas al origen)</li><li>Aplica la regla de rotación</li><li>Vuelve a sumar C</li></ol>
${EX(`Rotar P(5, 1) en 90° en torno a C(2, 1): P − C = (3, 0) → rotado (0, 3) → + C = (2, 4)`)}`,

`<p>Las isometrías (traslación, reflexión y rotación) conservan la forma, el tamaño, los ángulos y las distancias.</p>
<p><b>Composición</b> es aplicar una transformación después de otra. Hazlas en orden, una a la vez.</p>
${EX(`(4, 1) reflejado en el eje X → (4, −1), y luego en el eje Y → (−4, −1). Es lo mismo que rotarlo 180°`)}
<ul class="steps"><li>Reflejar en el eje X y luego en el eje Y = rotar 180° en torno al origen</li><li>Dos reflexiones en ejes paralelos = una traslación</li></ul>`
],

graficos:[
`<p>Una tabla de frecuencias ordena los datos y cuenta cuántas veces aparece cada uno.</p>
<ul class="steps"><li><b>Frecuencia absoluta (f):</b> cuántas veces aparece el dato</li><li><b>n:</b> el total de datos (la suma de las f)</li><li><b>Frecuencia relativa:</b> ${F('f','n')}; en porcentaje, ${F('f','n')} · 100</li><li><b>Frecuencia acumulada (F):</b> la suma de las f hasta ese dato. La última es n</li></ul>
${EX(`Mascotas de 20 estudiantes: 0 → 6, 1 → 9, 2 → 4, 3 → 1. Relativas: 30%, 45%, 20% y 5%. Acumuladas: 6, 15, 19 y 20. "Tienen 1 mascota o menos" = F(1) = 15 estudiantes`)}
${ST("Datos en intervalos")}
<p>Cuando los datos se agrupan en intervalos, cada intervalo se representa por su <b>marca de clase</b>: el punto medio.</p>
${EX(`Intervalo [150, 160[: marca de clase ${F('150 + 160','2')} = 155. El corchete [150 incluye el 150; el 160[ no incluye el 160`)}`,

`<ul class="steps"><li><b>Barras:</b> comparan categorías; lee la altura en el eje</li><li><b>Circular:</b> muestra partes de un total. El ángulo es el porcentaje · 3,6°</li><li><b>Histograma:</b> barras pegadas para datos en intervalos</li><li><b>Líneas:</b> muestran cómo cambia algo en el tiempo</li></ul>
${EX(`En un gráfico circular, 25% ocupa 0,25 · 360° = 90°. Al revés: un sector de 72° es ${F('72','360')} = 20%. Si hay 200 encuestados, son 40 personas`)}
${ST("Gráficos engañosos")}
<p>Si el eje vertical no parte en 0, las diferencias se ven más grandes de lo que son. Lee los números, no el tamaño de las barras.</p>
${EX(`A vendió 102 y B vendió 108, con el eje partiendo en 100. La barra de B se ve 4 veces más alta, pero B vendió solo 6 más: cerca de un 6% más que A`)}
<p class="key">Antes de leer la pregunta, lee el título, los ejes y las unidades del gráfico.</p>`,

`${ST("Datos sueltos")}
<p>Suma todos los datos y divide por cuántos son.</p>
${EX(`4, 5, 6, 7, 8: suma 30, cinco datos → promedio 6`)}
${ST("Datos en tabla")}
<p>Multiplica cada valor por su frecuencia, suma y divide por n.</p>
${EX(`Notas 5,0 (3 veces), 6,0 (5 veces) y 7,0 (2 veces): (15 + 30 + 14) ÷ 10 = 5,9`)}
${ST("Datos agrupados")}
<p>Usa las marcas de clase como valores.</p>
${EX(`[150, 160[ con 4, [160, 170[ con 10, [170, 180[ con 6: (155·4 + 165·10 + 175·6) ÷ 20 = 3.320 ÷ 20 = 166 cm`)}
${ST("Promedio ponderado")}
<p>Cada nota se multiplica por su porcentaje y se suman.</p>
${EX(`Control 30% con un 5,0 y prueba 70% con un 6,0: 0,3 · 5,0 + 0,7 · 6,0 = 1,5 + 4,2 = 5,7`)}
${ST("¿Qué nota necesito?")}
<p>La suma necesaria es promedio deseado · cantidad de notas. Réstale lo que ya tienes.</p>
${EX(`Notas 5,5; 6,0 y 4,8. Para promedio 5,5 con 4 notas: 4 · 5,5 = 22. Tengo 16,3 → necesito 5,7`)}`,

`${ST("Moda")}
<p>El dato que más se repite. Puede haber más de una, o ninguna si todos aparecen igual.</p>
${EX(`2, 3, 3, 5, 7: moda 3`)}
${ST("Mediana")}
<p>Ordena los datos de menor a mayor y toma el del centro. Si hay una cantidad par, promedia los dos del centro.</p>
${EX(`Impar: 3, 8, 5, 10, 6 → ordenados 3, 5, 6, 8, 10 → mediana 6`)}
${EX(`Par: 2, 3, 4, 7, 7, 9 → los centrales son 4 y 7 → mediana 5,5`)}
${ST("Datos extremos")}
<p>Un valor muy alejado mueve mucho el promedio pero casi nada la mediana.</p>
${EX(`2, 3, 3, 5, 7, 40: promedio 60 ÷ 6 = 10, pero mediana (3 + 5) ÷ 2 = 4. La mediana representa mejor a la mayoría`)}`
],

posicion:[
`<p>Los cuartiles dividen los datos <b>ordenados</b> en cuatro grupos con la misma cantidad de datos (25% cada uno).</p>
<ul class="steps"><li><b>Q₁:</b> deja el 25% de los datos bajo él</li><li><b>Q₂</b> = mediana: deja el 50%</li><li><b>Q₃:</b> deja el 75%</li></ul>
${ST("Método de las mitades")}
<ol class="steps"><li>Ordena los datos y calcula la mediana</li><li>Q₁ es la mediana de la mitad de abajo</li><li>Q₃ es la mediana de la mitad de arriba</li><li>Si la cantidad de datos es impar, la mediana no entra en ninguna mitad</li></ol>
${EX(`Par: 2, 4, 5, 7, 8, 9, 10, 12. Mediana (7 + 8) ÷ 2 = 7,5. Mitad de abajo 2, 4, 5, 7 → Q₁ = 4,5. Mitad de arriba 8, 9, 10, 12 → Q₃ = 9,5`)}
${EX(`Impar: 3, 5, 6, 8, 9, 11, 14. Mediana 8 (el 4° dato). Abajo 3, 5, 6 → Q₁ = 5. Arriba 9, 11, 14 → Q₃ = 11`)}`,

`<p>El percentil P<sub>k</sub> es el valor que deja aproximadamente el k% de los datos bajo él o igual a él. Por eso Q₁ = P₂₅, la mediana = P₅₀ y Q₃ = P₇₅.</p>
${EX(`Si tu puntaje está en el percentil 80, alrededor del 80% obtuvo un puntaje menor o igual al tuyo. No significa que sacaste 80 puntos ni que respondiste el 80% bien`)}
${ST("Ubicar un percentil")}
<p>Calcula la posición k% de n en los datos ordenados. Si da un número entero, promedia ese dato con el siguiente; si da decimal, sube al siguiente entero.</p>
${EX(`40 datos, P₂₅: 25% de 40 = 10 → promedio de los datos 10° y 11°`)}
${ST("En una tabla con frecuencias")}
<p>Usa la frecuencia acumulada para ver en qué valor cae esa posición.</p>
${EX(`Valores 1, 2, 3, 4, 5 con f = 3, 5, 6, 4, 2 (n = 20). Acumuladas: 3, 8, 14, 18, 20. La mediana está en las posiciones 10 y 11; del 9° al 14° dato vale 3 → mediana 3`)}`,

`<p>Resume los datos con cinco números: <b>mínimo, Q₁, mediana, Q₃ y máximo</b>.</p>
<ul class="steps"><li>Bigote izquierdo (mínimo a Q₁): 25% de los datos</li><li>Caja (Q₁ a Q₃): el 50% central. Su largo es el <b>rango intercuartil</b>, RIC = Q₃ − Q₁</li><li>La línea dentro de la caja es la mediana</li><li>Bigote derecho (Q₃ a máximo): 25%</li><li><b>Rango</b> = máximo − mínimo</li></ul>
${EX(`Mínimo 2, Q₁ 5, mediana 7, Q₃ 9, máximo 14. RIC = 9 − 5 = 4. Rango = 14 − 2 = 12. El 50% de los datos está entre 5 y 9, y el 25% supera el 9`)}
<p class="key">Un tramo largo no tiene más datos: tiene datos más separados. Cada tramo tiene siempre el 25%.</p>
${ST("Comparar dos grupos")}
<p>La mediana indica cuál grupo está más alto; el largo de la caja (RIC), cuál es más disperso.</p>
${EX(`Curso A: mediana 5, RIC 2. Curso B: mediana 5, RIC 3,5. Tienen el mismo centro, pero las notas del B están más repartidas`)}`
],

probabilidad:[
`<p>Antes de calcular, cuenta todos los resultados posibles (el <b>espacio muestral</b>).</p>
<ul class="steps"><li>1 dado: 6 resultados · 2 dados: 6 · 6 = 36</li><li>1 moneda: 2 · n monedas: 2ⁿ (2 monedas: 4; 3 monedas: 8)</li></ul>
${ST("Principio multiplicativo")}
<p>Si una elección tiene m opciones y otra tiene n, juntas tienen m · n combinaciones.</p>
${EX(`3 poleras y 2 pantalones: 3 · 2 = 6 tenidas distintas`)}
${ST("Diagrama de árbol")}
<p>Sirve para listar todos los casos cuando son pocos.</p>
${EX(`3 monedas: CCC, CCS, CSC, CSS, SCC, SCS, SSC, SSS → 8 casos. Con exactamente dos caras: CCS, CSC, SCC → 3 casos`)}`,

`<p>Si todos los resultados son igual de probables:</p>
<p class="key">P(A) = ${F('casos favorables','casos totales')}</p>
<p>La probabilidad va de 0 (imposible) a 1 (seguro). También se puede dar en porcentaje.</p>
${EX(`Dado: P(par) = ${F('3','6')} = ${F('1','2')} (los pares son 2, 4 y 6)`)}
${ST("Complemento")}
<p>P(no A) = 1 − P(A).</p>
${EX(`P(no sale 6) = 1 − ${F('1','6')} = ${F('5','6')}`)}
<p>"<b>Al menos uno</b>" casi siempre se calcula como 1 − P(ninguno).</p>
${EX(`3 monedas, al menos una cara: la única opción sin caras es SSS → 1 − ${F('1','8')} = ${F('7','8')}`)}`,

`<p>P(A o B) = P(A) + P(B) − P(A y B).</p>
${ST("Eventos que no pueden ocurrir juntos (excluyentes)")}
<p>No se resta nada.</p>
${EX(`Dado: P(sale 1 o sale 2) = ${F('1','6')} + ${F('1','6')} = ${F('2','6')} = ${F('1','3')}`)}
${ST("Eventos que pueden ocurrir juntos")}
<p>Se resta la parte común para no contarla dos veces.</p>
${EX(`Dado: P(par o mayor que 4). Pares: 2, 4, 6 → ${F('3','6')}. Mayores que 4: 5, 6 → ${F('2','6')}. El 6 está en los dos → ${F('1','6')}. Total: ${F('3 + 2 − 1','6')} = ${F('4','6')} = ${F('2','3')}`)}`,

`<p>Si A y B son <b>independientes</b> (uno no influye en el otro): P(A y B) = P(A) · P(B).</p>
${EX(`Dos dados: P(ambos 6) = ${F('1','6')} · ${F('1','6')} = ${F('1','36')}`)}
${EX(`Moneda y dado: P(cara y 6) = ${F('1','2')} · ${F('1','6')} = ${F('1','12')}`)}
${ST("Sin reposición")}
<p>Lo que sacas no vuelve: para la segunda extracción hay uno menos en total (y uno menos del tipo que sacaste).</p>
${EX(`3 rojas y 5 azules, saco 2 sin devolver. P(roja y roja) = ${F('3','8')} · ${F('2','7')} = ${F('6','56')} = ${F('3','28')}. Con reposición sería ${F('3','8')} · ${F('3','8')} = ${F('9','64')}`)}`,

`<p>Una tabla de doble entrada clasifica a un grupo según dos características. La clave es leer <b>sobre qué total</b> se pregunta.</p>
${EX(`50 personas: 30 mujeres (18 hacen deporte, 12 no) y 20 hombres (14 hacen, 6 no)`)}
<ul class="steps"><li>"Se elige una persona del grupo y es mujer que no hace deporte" → ${F('12','50')}</li><li>"Se elige una mujer; ¿probabilidad de que no haga deporte?" → el total son solo las mujeres → ${F('12','30')}</li><li>"Se elige una persona; ¿probabilidad de que haga deporte?" → ${F('18 + 14','50')} = ${F('32','50')}</li></ul>`
]
});
