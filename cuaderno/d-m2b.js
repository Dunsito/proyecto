/* PAES M2: temas 9 a 15. */
window.PRUEBAS = window.PRUEBAS || {};
(function(){
const CEP=p=>`https://www.cec.uchile.cl/~peabingenieria/comagui/${p}`;
const P = window.PRUEBAS.m2 = window.PRUEBAS.m2 || {temas:[]};
const TABLA=`<table class="qtable"><tr><th></th><th>Hace deporte</th><th>No hace</th><th>Total</th></tr><tr><th>Mujeres</th><td>18</td><td>12</td><td>30</td></tr><tr><th>Hombres</th><td>14</td><td>6</td><td>20</td></tr><tr><th>Total</th><td>32</td><td>18</td><td>50</td></tr></table>`;
const SD=["(1) por sí sola","(2) por sí sola","Ambas juntas, (1) y (2)","Cada una por sí sola, (1) ó (2)","Se requiere información adicional"];
const sd=(preg,a1,a2)=>`${preg}<br><br>(1) ${a1}<br>(2) ${a2}`;
P.temas.push(
{id:"circunferencia",eje:"G",n:9,name:"Circunferencia: ángulos, cuerdas y secantes",inv:2,range:"1–3",mid:2,level:"frecuente",
 intro:`Ángulos en la circunferencia y relaciones entre cuerdas, secantes y tangentes. Hay pocas fórmulas y todas se parecen: aprende a reconocer cuál usar.`,
 partes:[
  {t:"Elementos y ángulos principales",body:`<p><b>Cuerda:</b> segmento que une dos puntos de la circunferencia (el diámetro es la más larga). <b>Secante:</b> recta que la corta en dos puntos. <b>Tangente:</b> recta que la toca en un solo punto y es perpendicular al radio en ese punto.</p>
  ${ST("Ángulo del centro")}
  <p>Su vértice es el centro y mide lo mismo que el arco que abarca.</p>
  ${EX(`Arco de 80° → ángulo del centro 80°`)}
  ${ST("Ángulo inscrito")}
  <p>Su vértice está sobre la circunferencia y mide <b>la mitad</b> del arco que abarca.</p>
  ${EX(`Arco de 80° → ángulo inscrito 40°. Si el arco es una semicircunferencia (180°), el inscrito mide 90°`)}`},
  {t:"Ángulos interiores y exteriores",body:`${ST("Semiinscrito (entre una tangente y una cuerda)")}
  <p>Mide la mitad del arco que abarca, igual que el inscrito.</p>
  ${ST("Interior (dos cuerdas que se cortan adentro)")}
  <p>Mide la <b>semisuma</b> de los arcos que abarca él y su opuesto.</p>
  ${EX(`Arcos de 100° y 40° → ${F('100 + 40','2')} = 70°`)}
  ${ST("Exterior (dos secantes o tangentes desde un punto de afuera)")}
  <p>Mide la <b>semidiferencia</b> de los arcos que abarca.</p>
  ${EX(`Arcos de 100° y 40° → ${F('100 − 40','2')} = 30°`)}`},
  {t:"Relaciones métricas",body:`${ST("Dos cuerdas que se cortan")}
  <p>El producto de los trozos de una es igual al de la otra: AP · PB = CP · PD.</p>
  ${EX(`AP = 4, PB = 6 y CP = 3: 4 · 6 = 3 · PD → PD = 8`)}
  ${ST("Dos secantes desde un punto exterior")}
  <p>Segmento exterior por secante completa: PA · PB = PC · PD.</p>
  ${EX(`PA = 2, PB = 9 y PC = 3: 2 · 9 = 3 · PD → PD = 6`)}
  ${ST("Tangente y secante")}
  <p>PT² = PA · PB.</p>
  ${EX(`PA = 4 y PB = 9: PT² = 36 → PT = 6`)}`},
  {t:"Arcos y sectores",body:`<p>Un sector es una "tajada" del círculo. Se calcula como una fracción del total según su ángulo.</p>
  <ul class="steps"><li>Longitud de arco = ${F('α','360°')} · 2πr</li><li>Área del sector = ${F('α','360°')} · πr²</li></ul>
  ${EX(`r = 6 y α = 60°: arco = ${F('1','6')} · 12π = 2π · sector = ${F('1','6')} · 36π = 6π`)}`}
 ],
 formulas:[[`Inscrito = ${F('arco','2')} · Centro = arco`,""],[`Interior = ${F('arco₁ + arco₂','2')} · Exterior = ${F('arco₁ − arco₂','2')}`,""],[`Cuerdas: AP·PB = CP·PD · Tangente: PT² = PA·PB`,""],[`Sector = ${F('α','360')} πr²`,""]],
 truco:"Vértice en el centro: igual al arco. En la circunferencia: la mitad. Adentro: semisuma. Afuera: semidiferencia.",
 errores:[{bad:"Inscrito = arco",good:"la mitad",why:"Solo el ángulo del centro mide igual que el arco."},{bad:"En secantes, multiplicar trozo exterior por trozo interior",good:"exterior por secante completa",why:"PA · PB usa la secante entera, desde P hasta el otro corte."}],
 qs:[
  {lvl:1,st:"Ángulo inscrito",p:`Un ángulo inscrito abarca un arco de 110°. ¿Cuánto mide?`,o:["55°","110°","220°","70°"],ex:`La mitad del arco: <b>55°</b>.`},
  {lvl:1,st:"Semicircunferencia",p:`AB es un diámetro de una circunferencia y C es otro punto de ella. ¿Cuánto mide el ángulo ACB?`,o:["90°","180°","45°","60°"],ex:`Abarca una semicircunferencia (180°): mide la mitad, <b>90°</b>.`},
  {lvl:2,st:"Cuerdas",p:`Dos cuerdas AB y CD se cortan en P. Si AP = 4, PB = 6 y CP = 3, ¿cuánto mide PD?`,o:["8","4,5","7","2"],ex:`4 · 6 = 3 · PD → PD = <b>8</b>.`},
  {lvl:2,st:"Tangente y secante",p:`Desde un punto P se trazan una tangente PT y una secante que corta a la circunferencia en A y B, con PA = 4 y PB = 9. ¿Cuánto mide PT?`,o:["6","36","13",R('13')],ex:`PT² = 4 · 9 = 36 → PT = <b>6</b>.`},
  {lvl:2,st:"Sector",p:`¿Cuál es el área de un sector circular de radio 6 cm y ángulo de 60°?`,o:["6π cm²","2π cm²","36π cm²","12π cm²"],ex:`${F('60','360')} · 36π = <b>6π cm²</b>. 2π es la longitud del arco.`},
  {lvl:3,st:"Ángulo interior",p:`Dos cuerdas se cortan dentro de una circunferencia. Los arcos que abarcan el ángulo y su opuesto miden 100° y 60°. ¿Cuánto mide el ángulo?`,o:["80°","160°","20°","40°"],ex:`Semisuma: ${F('100 + 60','2')} = <b>80°</b>.`},
  {lvl:3,st:"Ángulo exterior",p:`Dos secantes trazadas desde un punto exterior abarcan arcos de 130° y 50°. ¿Cuánto mide el ángulo que forman?`,o:["40°","90°","80°","180°"],ex:`Semidiferencia: ${F('130 − 50','2')} = <b>40°</b>.`}
 ],
 guias:[["Cepech: Circunferencia y círculo",CEP("Geometr%eda/Circunferencia_y_Circulo.pdf")],["Cepech: Circunferencia y círculo II",CEP("Geometr%eda/Circunferencia_y_Circulo_II_Cepech.pdf")]]},

{id:"esfera",eje:"G",n:10,name:"Esfera",inv:0,range:"1–2",mid:1.5,level:"nuevo",
 intro:`Contenido nuevo de 2026: área de superficie y volumen de la esfera. Son dos fórmulas; lo difícil es no confundir radio con diámetro.`,
 partes:[
  {t:"Elementos",body:`<p>La esfera es el conjunto de puntos a la misma distancia (el radio r) de un centro. Si la cortas por el centro, obtienes un <b>círculo máximo</b> de radio r.</p>
  ${EX(`Una pelota de 20 cm de diámetro tiene radio 10 cm`)}`},
  {t:"Área de la superficie",body:`<p class="key">A = 4πr²</p>
  <p>Equivale a cuatro círculos máximos.</p>
  ${EX(`r = 3: A = 4π · 9 = 36π · r = 5: A = 100π`)}`},
  {t:"Volumen",body:`<p class="key">V = ${F('4','3')}πr³</p>
  ${EX(`r = 3: V = ${F('4','3')}π · 27 = 36π · r = 6: V = ${F('4','3')}π · 216 = 288π`)}
  ${ST("Semiesfera")}
  <p>Volumen: la mitad, ${F('2','3')}πr³. Área de una semiesfera cerrada: la mitad de la esfera más el círculo de la tapa, 2πr² + πr² = 3πr².</p>
  ${EX(`Semiesfera de radio 3: V = 18π`)}`},
  {t:"Problemas típicos",body:`${ST("Si el radio se multiplica por k")}
  <p>El área se multiplica por k² y el volumen por k³.</p>
  ${EX(`Duplicar el radio: área × 4, volumen × 8`)}
  ${ST("Esfera dentro de un cilindro")}
  <p>Si una esfera de radio r cabe justa en un cilindro (radio r, altura 2r), la esfera ocupa ${F('2','3')} del cilindro.</p>
  ${EX(`r = 3: cilindro π · 9 · 6 = 54π; esfera 36π; espacio libre 18π`)}
  ${ST("Del área al volumen")}
  ${EX(`Área 64π → 4πr² = 64π → r² = 16 → r = 4 → V = ${F('4','3')}π · 64 = ${F('256π','3')}`)}`}
 ],
 formulas:[[`A = 4πr²`,""],[`V = ${F('4','3')}πr³`,""],[`Semiesfera: V = ${F('2','3')}πr³`,""]],
 truco:"Área lleva r² (cuadrado, como toda área). Volumen lleva r³ (cubo, como todo volumen).",
 errores:[{bad:"Usar el diámetro como radio",good:"r = d ÷ 2",why:"Si te dan 12 cm de diámetro, r = 6."},{bad:"V = 4πr²",good:"esa es el área",why:"El volumen lleva r³ y el factor 4/3."}],
 qs:[
  {lvl:1,st:"Área",p:`¿Cuál es el área de la superficie de una esfera de radio 5 cm?`,o:["100π cm²","25π cm²",`${F('500π','3')} cm²`,"20π cm²"],ex:`4π · 25 = <b>100π cm²</b>. ${F('500π','3')} es el volumen.`},
  {lvl:1,st:"Volumen",p:`¿Cuál es el volumen de una esfera de radio 3 cm?`,o:["36π cm³","12π cm³","27π cm³","108π cm³"],ex:`${F('4','3')}π · 27 = <b>36π cm³</b>.`},
  {lvl:2,st:"Diámetro",p:`¿Cuál es el volumen de una esfera de 12 cm de diámetro?`,o:["288π cm³","2.304π cm³","144π cm³","48π cm³"],ex:`r = 6: ${F('4','3')}π · 216 = <b>288π cm³</b>. 2.304π sale de usar 12 como radio.`},
  {lvl:2,st:"Escala",p:`Si el radio de una esfera se duplica, ¿qué ocurre con su volumen?`,o:["Se multiplica por 8","Se duplica","Se multiplica por 4","Se multiplica por 6"],ex:`El volumen depende de r³: 2³ = <b>8</b>.`},
  {lvl:2,st:"Semiesfera",p:`¿Cuál es el volumen de una semiesfera de radio 3 cm?`,o:["18π cm³","36π cm³","9π cm³","27π cm³"],ex:`La mitad de 36π: <b>18π cm³</b>.`},
  {lvl:3,st:"Esfera en cilindro",p:`Una esfera de radio 3 cm está dentro de un cilindro de radio 3 cm y altura 6 cm. ¿Cuál es el volumen del espacio que queda libre?`,o:["18π cm³","36π cm³","54π cm³","27π cm³"],ex:`Cilindro: π · 9 · 6 = 54π. Esfera: 36π. Libre: <b>18π cm³</b>.`},
  {lvl:3,st:"Del área al volumen",p:`Una esfera tiene un área de 64π cm². ¿Cuál es su volumen?`,o:[`${F('256π','3')} cm³`,"64π cm³","256π cm³",`${F('64π','3')} cm³`],ex:`4πr² = 64π → r = 4. V = ${F('4','3')}π · 64 = <b>${F('256π','3')} cm³</b>.`}
 ],
 guias:[["Cepech: Guía global de geometría (incluye cuerpos de revolución)",CEP("Geometr%eda/Guia_Global_Geometria.pdf")]]},

{id:"dispersion",eje:"D",n:11,name:"Medidas de dispersión",inv:1,range:"1–2",mid:1.5,level:"aveces",
 intro:`El promedio dice dónde están los datos; la dispersión dice qué tan separados están. Rango, varianza y desviación estándar.`,
 partes:[
  {t:"Qué mide la dispersión",body:`<p>Dos grupos pueden tener el mismo promedio y ser muy distintos.</p>
  ${EX(`A: 5, 5, 5 y B: 1, 5, 9. Ambos promedian 5, pero en B los datos están mucho más separados`)}
  ${ST("Rango")}
  <p>Máximo − mínimo. Es simple, pero solo mira los extremos.</p>
  ${EX(`Rango de A: 0 · Rango de B: 9 − 1 = 8`)}`},
  {t:"Varianza y desviación estándar",body:`<ol class="steps"><li>Calcula el promedio x̄</li><li>Resta el promedio a cada dato (desvíos)</li><li>Eleva cada desvío al cuadrado</li><li>Promedia esos cuadrados: esa es la <b>varianza</b> (σ²)</li><li>Saca raíz: esa es la <b>desviación estándar</b> (σ)</li></ol>
  ${EX(`Datos 2, 4, 6. Promedio 4. Desvíos −2, 0, 2. Cuadrados 4, 0, 4. Varianza ${F('8','3')} ≈ 2,67. Desviación estándar ≈ 1,63`)}
  <p class="key">La desviación estándar es, más o menos, cuánto se aleja un dato típico del promedio. Está en las mismas unidades que los datos.</p>`},
  {t:"Propiedades",body:`${ST("Sumar una constante a todos los datos")}
  <p>El promedio se mueve, pero la dispersión <b>no cambia</b> (todos se corren igual).</p>
  ${EX(`Si a todas las notas se les suma 0,5, la desviación estándar sigue igual`)}
  ${ST("Multiplicar todos los datos por k")}
  <p>La desviación estándar se multiplica por |k| y la varianza por k².</p>
  ${EX(`σ = 2 y se multiplica todo por 3: σ = 6, varianza 36`)}
  <p>Si todos los datos son iguales, la desviación estándar es 0.</p>`},
  {t:"Comparar grupos",body:`<p>Menor desviación estándar = datos más <b>homogéneos</b> (parecidos entre sí). Mayor = más dispersos.</p>
  ${EX(`Dos cursos promedian 5,5. El A tiene σ = 0,4 y el B σ = 1,2. En el A las notas están más agrupadas cerca de 5,5; en el B hay notas muy altas y muy bajas`)}`}
 ],
 formulas:[[`Rango = máx − mín`,""],[`σ² = ${F('Σ(x − x̄)²','n')} · σ = √σ²`,""],[`+c: σ igual · ×k: σ × |k|`,""]],
 truco:"Para comparar dispersión no hace falta calcular: mira qué tan lejos del centro están los datos.",
 errores:[{bad:"Sumar 5 a todos aumenta σ en 5",good:"σ no cambia",why:"La distancia entre los datos no cambia."},{bad:"Menor σ = mejor rendimiento",good:"más homogéneo",why:"σ habla de dispersión, no de qué tan altas son las notas."}],
 qs:[
  {lvl:1,st:"Rango",p:`¿Cuál es el rango de los datos 3, 9, 4, 12, 7?`,o:["9","12","7","35"],ex:`12 − 3 = <b>9</b>.`},
  {lvl:2,st:"Varianza",p:`¿Cuál es la varianza de los datos 2, 4 y 6 (dividiendo por n)?`,o:[F('8','3'),"4","2",F('4','3')],ex:`Promedio 4; desvíos al cuadrado 4, 0, 4; suma 8; dividido por 3: <b>${F('8','3')}</b>.`},
  {lvl:2,st:"Propiedad",p:`Si a todos los datos de un conjunto se les suma 5, ¿qué ocurre con la desviación estándar?`,o:["No cambia","Aumenta en 5","Se multiplica por 5","Aumenta en 25"],ex:`Todos se corren igual; las distancias se mantienen: <b>no cambia</b>.`},
  {lvl:2,st:"Propiedad",p:`Un conjunto de datos tiene desviación estándar 2. Si todos los datos se multiplican por 3, ¿cuál es la nueva desviación estándar?`,o:["6","2","18","5"],ex:`σ × 3 = <b>6</b>. La varianza pasa de 4 a 36.`},
  {lvl:3,st:"Comparar",p:`Dos cursos tienen promedio 5,5. La desviación estándar del curso A es 0,4 y la del B es 1,2. ¿Cuál afirmación es verdadera?`,o:["Las notas del A son más homogéneas que las del B","El curso B tiene mejor rendimiento","El curso A tiene notas más altas","Ambos tienen la misma dispersión"],ex:`Menor σ = notas más parecidas entre sí: <b>el A es más homogéneo</b>.`},
  {lvl:3,st:"Caso extremo",p:`¿Cuál es la desviación estándar de los datos 5, 5, 5, 5?`,o:["0","5","1","25"],ex:`No hay ninguna diferencia con el promedio: <b>0</b>.`},
  {lvl:3,st:"Calcular",p:`¿Cuál es la desviación estándar de los datos 1, 3, 5, 7, 9 (dividiendo por n)?`,o:[`2${R('2')}`,"8","4",R('40')],ex:`Promedio 5; cuadrados 16, 4, 0, 4, 16; suma 40; varianza 8; σ = ${R('8')} = <b>2${R('2')}</b>.`}
 ],
 guias:[["Cepech: Probabilidad y estadística",CEP("Probabilidad%20y%20estad%edstica/Probabilidad_y_Estadistica.pdf")]]},

{id:"condicional",eje:"D",n:12,name:"Probabilidad condicional",inv:2,range:"1–2",mid:1.5,level:"frecuente",
 intro:`"¿Cuál es la probabilidad de A, sabiendo que ocurrió B?". La clave es que el total cambia: ya no es todo el grupo, sino solo B. También entra la probabilidad geométrica.`,
 partes:[
  {t:"La idea",body:`<p>P(A | B) se lee "probabilidad de A dado B". Como sabes que B ocurrió, el espacio muestral se reduce a B.</p>
  ${EX(`Se lanza un dado y sale par. ¿Probabilidad de que sea 6? Los pares son 2, 4, 6 → P(6 | par) = ${F('1','3')} (no ${F('1','6')})`)}`},
  {t:"Fórmula y tablas",body:`<p class="key">P(A | B) = ${F('P(A ∩ B)','P(B)')}</p>
  ${EX(`P(A ∩ B) = 0,12 y P(B) = 0,4 → P(A | B) = 0,3`)}
  <p>Con una tabla de doble entrada, divide por el total de la fila o columna de la condición.</p>
  ${EX(`De 30 mujeres, 12 no hacen deporte. P(no hace deporte | mujer) = ${F('12','30')} = ${F('2','5')}`)}`},
  {t:"Regla multiplicativa e independencia",body:`<p>P(A ∩ B) = P(B) · P(A | B). En un diagrama de árbol, multiplicas por las ramas.</p>
  ${EX(`4 rojas y 6 azules, saco 2 sin devolver. P(roja y roja) = ${F('4','10')} · ${F('3','9')} = ${F('12','90')} = ${F('2','15')}. La segunda fracción es una condicional: P(2ª roja | 1ª roja) = ${F('3','9')}`)}
  <p><b>Independientes:</b> si P(A | B) = P(A), saber B no cambia nada. Equivale a P(A ∩ B) = P(A) · P(B).</p>
  ${EX(`P(A) = 0,5, P(B) = 0,4 y P(A ∩ B) = 0,2 = 0,5 · 0,4 → independientes`)}`},
  {t:"Probabilidad total y geométrica",body:`${ST("Probabilidad total")}
  <p>Si algo puede ocurrir por varios caminos, suma cada camino (multiplicando sus ramas).</p>
  ${EX(`El 70% de las piezas viene de la fábrica A (2% defectuosas) y el 30% de la B (5% defectuosas). P(defectuosa) = 0,7 · 0,02 + 0,3 · 0,05 = 0,014 + 0,015 = 0,029`)}
  ${ST("Probabilidad geométrica")}
  <p>Cuando se elige un punto al azar en una figura: área favorable ÷ área total.</p>
  ${EX(`Un dardo cae al azar en un cuadrado de lado 10 con un círculo inscrito de radio 5: P(dentro del círculo) = ${F('25π','100')} = ${F('π','4')}`)}`}
 ],
 formulas:[[`P(A | B) = ${F('P(A ∩ B)','P(B)')}`,""],[`P(A ∩ B) = P(B) · P(A | B)`,""],[`Independientes: P(A ∩ B) = P(A) · P(B)`,""]],
 truco:"Las palabras \"sabiendo que\", \"si se sabe\", \"dado que\" o \"si se eligió un…\" anuncian una condicional: cambia el total.",
 errores:[{bad:"P(A | B) = P(B | A)",good:"en general son distintas",why:"Dividen por totales distintos."},{bad:"Independientes = excluyentes",good:"son cosas distintas",why:"Excluyentes no pueden ocurrir juntos; independientes no se afectan."}],
 qs:[
  {lvl:1,st:"Espacio reducido",p:`Se lanza un dado y se sabe que salió un número par. ¿Cuál es la probabilidad de que sea mayor que 3?`,o:[F('2','3'),F('1','2'),F('1','3'),F('1','6')],ex:`Pares: 2, 4, 6. Mayores que 3: 4 y 6 → <b>${F('2','3')}</b>.`},
  {lvl:2,st:"Tabla",p:`La tabla muestra a un grupo de 50 personas.${TABLA}Si se elige al azar una <b>mujer</b>, ¿cuál es la probabilidad de que no haga deporte?`,o:[F('2','5'),F('6','25'),F('2','3'),F('9','25')],ex:`Total: las 30 mujeres. Favorables: 12. ${F('12','30')} = <b>${F('2','5')}</b>. ${F('12','50')} = ${F('6','25')} sería sobre todo el grupo.`},
  {lvl:2,st:"Fórmula",p:`Si P(A ∩ B) = 0,12 y P(B) = 0,4, ¿cuál es P(A | B)?`,o:["0,3","0,048","0,52","0,12"],ex:`0,12 ÷ 0,4 = <b>0,3</b>.`},
  {lvl:2,st:"Sin reposición",p:`Una caja tiene 4 bolitas rojas y 6 azules. Se saca una roja y no se devuelve. ¿Cuál es la probabilidad de que la segunda también sea roja?`,o:[F('1','3'),F('2','5'),F('4','9'),F('3','10')],ex:`Quedan 3 rojas de 9: ${F('3','9')} = <b>${F('1','3')}</b>.`},
  {lvl:2,st:"Geométrica",p:`Un dardo cae al azar dentro de un cuadrado de lado 10 cm que tiene un círculo inscrito. ¿Cuál es la probabilidad de que caiga dentro del círculo?`,o:[F('π','4'),F('1','2'),F('π','2'),F('1','4')],ex:`Círculo de radio 5: 25π. Cuadrado: 100. P = <b>${F('π','4')}</b>.`},
  {lvl:3,st:"Independencia",p:`Si P(A) = 0,5, P(B) = 0,4 y P(A ∩ B) = 0,2, ¿cuál afirmación es verdadera?`,o:["A y B son independientes","A y B son mutuamente excluyentes","P(A | B) = 0,4","P(A ∪ B) = 0,9"],ex:`0,5 · 0,4 = 0,2 = P(A ∩ B): <b>independientes</b>. P(A | B) = 0,5 y P(A ∪ B) = 0,7.`},
  {lvl:3,st:"Probabilidad total",p:`El 70% de las piezas de una tienda viene de la fábrica A, donde el 2% sale defectuoso, y el resto viene de la fábrica B, con 5% defectuoso. ¿Cuál es la probabilidad de que una pieza elegida al azar sea defectuosa?`,o:["0,029","0,07","0,035","0,0029"],ex:`0,7 · 0,02 + 0,3 · 0,05 = 0,014 + 0,015 = <b>0,029</b>.`}
 ],
 guias:[["Cepech: Probabilidad",CEP("Probabilidad%20y%20estad%edstica/Probabilidad_Cepech.pdf")]]},

{id:"combinatoria",eje:"D",n:13,name:"Permutaciones y combinatoria",inv:2,range:"2",mid:2,level:"frecuente",
 intro:`Contar de cuántas formas se puede hacer algo. La pregunta clave siempre es: ¿importa el orden?`,
 partes:[
  {t:"Principio multiplicativo y factorial",body:`<p>Si hay m formas de hacer una cosa y n de hacer otra, juntas hay m · n.</p>
  ${EX(`3 entradas, 4 fondos y 2 postres: 3 · 4 · 2 = 24 menús`)}
  <p><b>Factorial:</b> n! = n · (n − 1) · … · 1. Por definición 0! = 1.</p>
  ${EX(`4! = 4 · 3 · 2 · 1 = 24: hay 24 formas de ordenar 4 libros en un estante`)}`},
  {t:"Cuando el orden importa",body:`${ST("Permutación: ordenar todos")}
  <p>n elementos se ordenan de n! formas.</p>
  ${ST("Variación: elegir r de n y ordenarlos")}
  <p>${F('n!','(n − r)!')} = n · (n − 1) · … (r factores).</p>
  ${EX(`Podio (1°, 2° y 3°) entre 8 corredores: 8 · 7 · 6 = 336`)}
  ${ST("Con elementos repetidos")}
  <p>Divide por el factorial de cada repetición.</p>
  ${EX(`Ordenar las letras de CASA (A se repite 2 veces): ${F('4!','2!')} = 12`)}
  ${ST("Con repetición permitida")}
  ${EX(`Claves de 3 dígitos (0 a 9) que pueden repetirse: 10 · 10 · 10 = 1.000`)}`},
  {t:"Cuando el orden no importa: combinaciones",body:`<p class="key">C(n, r) = ${F('n!','r! (n − r)!')}</p>
  <p>Sirve para grupos, comités o manos de cartas, donde elegir a Ana y Beto es lo mismo que elegir a Beto y Ana.</p>
  ${EX(`Comité de 3 personas entre 8: ${F('8 · 7 · 6','3 · 2 · 1')} = 56`)}
  ${EX(`Elegir presidente, secretario y tesorero entre 8 sí tiene orden: 336`)}`},
  {t:"Restricciones y probabilidad",body:`<p>Si piden "exactamente 2 mujeres y 1 hombre", multiplica las combinaciones de cada grupo.</p>
  ${EX(`De 5 mujeres y 4 hombres, comité de 3 con exactamente 2 mujeres: C(5, 2) · C(4, 1) = 10 · 4 = 40`)}
  <p>En probabilidad, casos favorables y totales se cuentan con estas fórmulas.</p>
  ${EX(`Se eligen 2 personas de 4 mujeres y 6 hombres. P(ambas mujeres) = ${F('C(4, 2)','C(10, 2)')} = ${F('6','45')} = ${F('2','15')}`)}`}
 ],
 formulas:[[`n! = n · (n − 1) · … · 1 · 0! = 1`,""],[`Con orden: ${F('n!','(n − r)!')}`,""],[`Sin orden: C(n, r) = ${F('n!','r!(n − r)!')}`,""],[`Repetidos: ${F('n!','a! b! …')}`,""]],
 truco:"Pregúntate: si cambio el orden, ¿es otro resultado? Sí → variación. No → combinación.",
 errores:[{bad:"Comité de 3 entre 8 = 336",good:"56",why:"En un comité no hay cargos: el orden no importa."},{bad:"Anagramas de CASA = 24",good:"12",why:"Las dos A son iguales, se divide por 2!."}],
 qs:[
  {lvl:1,st:"Factorial",p:`¿De cuántas formas distintas se pueden ordenar 5 libros en un estante?`,o:["120","25","5","60"],ex:`5! = <b>120</b>.`},
  {lvl:1,st:"Combinación",p:`¿Cuántos grupos de 2 personas se pueden formar con 6 personas?`,o:["15","30","12","36"],ex:`C(6, 2) = ${F('6 · 5','2')} = <b>15</b>. 30 contaría el orden.`},
  {lvl:2,st:"Variación",p:`En una carrera con 8 corredores, ¿de cuántas formas se pueden repartir el 1°, 2° y 3° lugar?`,o:["336","56","512","24"],ex:`El orden importa: 8 · 7 · 6 = <b>336</b>.`},
  {lvl:2,st:"Repetidos",p:`¿Cuántas palabras distintas (con o sin sentido) se pueden formar ordenando las letras de CASA?`,o:["12","24","6","4"],ex:`${F('4!','2!')} = ${F('24','2')} = <b>12</b>.`},
  {lvl:2,st:"Con repetición",p:`¿Cuántas claves de 3 dígitos (del 0 al 9) se pueden formar si los dígitos se pueden repetir?`,o:["1.000","720","30","120"],ex:`10 · 10 · 10 = <b>1.000</b>. 720 sería sin repetir.`},
  {lvl:3,st:"Restricción",p:`De un grupo de 5 mujeres y 4 hombres se forma una comisión de 3 personas con exactamente 2 mujeres. ¿Cuántas comisiones distintas hay?`,o:["40","84","10","20"],ex:`C(5, 2) · C(4, 1) = 10 · 4 = <b>40</b>.`},
  {lvl:3,st:"Con probabilidad",p:`Se eligen al azar 2 personas de un grupo de 4 mujeres y 6 hombres. ¿Cuál es la probabilidad de que ambas sean mujeres?`,o:[F('2','15'),F('4','25'),F('2','5'),F('1','6')],ex:`${F('C(4, 2)','C(10, 2)')} = ${F('6','45')} = <b>${F('2','15')}</b>. ${F('4','25')} sería con reposición.`}
 ],
 guias:[["Cepech: Probabilidad",CEP("Probabilidad%20y%20estad%edstica/Probabilidad_Cepech.pdf")]]},

{id:"modelos",eje:"D",n:14,name:"Modelos binomial y normal",inv:1,range:"1–2",mid:1.5,level:"aveces",
 intro:`El modelo binomial cuenta éxitos en intentos repetidos. La distribución normal es la "curva de campana" de estaturas, puntajes y mediciones.`,
 partes:[
  {t:"Distribución binomial",body:`<p>Se usa cuando se repite n veces un experimento con dos resultados (éxito con probabilidad p, fracaso con q = 1 − p), y cada intento es independiente.</p>
  <p class="key">P(X = k) = C(n, k) · pᵏ · qⁿ⁻ᵏ</p>
  <p>C(n, k) cuenta de cuántas formas pueden caer los k éxitos entre los n intentos.</p>
  ${EX(`Se lanza una moneda 3 veces. P(exactamente 2 caras) = C(3, 2) · (${F('1','2')})² · ${F('1','2')} = 3 · ${F('1','8')} = ${F('3','8')}`)}
  ${EX(`P(al menos un éxito) = 1 − P(ninguno) = 1 − qⁿ. Con p = 0,2 en 3 intentos: 1 − 0,8³ = 0,488`)}`},
  {t:"Valor esperado",body:`<p>El número de éxitos que se espera en promedio es <b>E(X) = n · p</b>. La desviación estándar es ${R('n · p · q')}.</p>
  ${EX(`20 preguntas respondidas al azar con 4 alternativas: E = 20 · 0,25 = 5 correctas`)}
  ${EX(`Un dado lanzado 60 veces: se esperan 60 · ${F('1','6')} = 10 seises`)}`},
  {t:"Distribución normal",body:`<p>Es una curva de campana <b>simétrica</b> alrededor de la media μ. Su ancho lo da la desviación estándar σ. La mitad de los datos queda sobre μ y la mitad bajo μ.</p>
  <p class="key">Regla 68 – 95 – 99,7: cerca del 68% de los datos está a 1σ de la media; el 95% a 2σ y el 99,7% a 3σ.</p>
  ${EX(`Estaturas con μ = 170 cm y σ = 10 cm: 68% entre 160 y 180; 95% entre 150 y 190. Sobre 190 queda la mitad del 5% restante: 2,5%`)}`},
  {t:"Estandarizar",body:`<p>El valor z dice a cuántas desviaciones estándar está un dato de la media:</p>
  <p class="key">z = ${F('x − μ','σ')}</p>
  ${EX(`Puntaje 650 con μ = 500 y σ = 100: z = 1,5. Está 1,5 desviaciones sobre el promedio`)}
  <p>Sirve para comparar resultados de pruebas distintas: el que tenga mayor z está relativamente mejor.</p>
  ${EX(`Ana saca 6,0 en una prueba con μ = 5,0 y σ = 0,5 (z = 2). Beto saca 6,5 en otra con μ = 6,0 y σ = 1 (z = 0,5). Ana estuvo relativamente mejor`)}`}
 ],
 formulas:[[`P(X = k) = C(n, k) pᵏ qⁿ⁻ᵏ`,""],[`E(X) = n · p`,""],[`68% en μ ± σ · 95% en μ ± 2σ · 99,7% en μ ± 3σ`,""],[`z = ${F('x − μ','σ')}`,""]],
 truco:"En la normal, dibuja la campana y marca μ, μ ± σ y μ ± 2σ. Las respuestas salen mirando el dibujo.",
 errores:[{bad:"P(2 caras en 3 lanzamientos) = 1/8",good:"3/8",why:"Hay 3 formas de ubicar las 2 caras: falta C(3, 2)."},{bad:"95% está sobre μ + 2σ",good:"2,5%",why:"El 95% está entre μ − 2σ y μ + 2σ; lo que sobra se reparte a ambos lados."}],
 qs:[
  {lvl:1,st:"Binomial",p:`Se lanza una moneda 4 veces. ¿Cuál es la probabilidad de obtener 4 caras?`,o:[F('1','16'),F('1','4'),F('1','8'),F('1','2')],ex:`(${F('1','2')})⁴ = <b>${F('1','16')}</b>.`},
  {lvl:2,st:"Binomial",p:`Se lanza una moneda 3 veces. ¿Cuál es la probabilidad de obtener exactamente 2 caras?`,o:[F('3','8'),F('1','4'),F('1','8'),F('2','3')],ex:`C(3, 2) · (${F('1','2')})³ = 3 · ${F('1','8')} = <b>${F('3','8')}</b>.`},
  {lvl:2,st:"Valor esperado",p:`Un estudiante responde al azar 20 preguntas de 4 alternativas cada una. ¿Cuántas respuestas correctas se esperan?`,o:["5","4","0,25","20"],ex:`E = 20 · ${F('1','4')} = <b>5</b>.`},
  {lvl:2,st:"Normal",p:`Una variable tiene distribución normal con media 60 y desviación estándar 5. ¿Aproximadamente qué porcentaje de los datos está entre 55 y 65?`,o:["68%","95%","50%","99,7%"],ex:`55 y 65 son μ ± 1σ: <b>68%</b>.`},
  {lvl:3,st:"Normal",p:`Los puntajes de una prueba tienen distribución normal con media 500 y desviación estándar 100. ¿Aproximadamente qué porcentaje supera los 700 puntos?`,o:["2,5%","5%","95%","0,15%"],ex:`700 = μ + 2σ. Fuera de μ ± 2σ queda 5%, la mitad arriba: <b>2,5%</b>.`},
  {lvl:3,st:"Estandarizar",p:`En una prueba con media 500 y desviación estándar 100, ¿cuál es el valor z de un puntaje de 650?`,o:["1,5","150","6,5","−1,5"],ex:`z = ${F('650 − 500','100')} = <b>1,5</b>.`},
  {lvl:3,st:"Al menos uno",p:`La probabilidad de éxito en un intento es 0,2. Si se hacen 3 intentos independientes, ¿cuál es la probabilidad de lograr al menos un éxito?`,o:["0,488","0,6","0,512","0,008"],ex:`1 − 0,8³ = 1 − 0,512 = <b>0,488</b>. 0,512 es la probabilidad de no lograr ninguno.`}
 ],
 guias:[]},

{id:"suficiencia",eje:"S",n:15,name:"Suficiencia de datos",inv:4,range:"4",mid:4,level:"siempre",
 intro:`Siempre salen al final de la M2 (4 preguntas en la última). No piden el resultado: piden decidir si la información alcanza para encontrarlo. Tienen sus propias 5 alternativas fijas.`,
 partes:[
  {t:"El formato",body:`<p>Te dan una pregunta y dos afirmaciones, (1) y (2). Las alternativas son siempre estas:</p>
  <ul class="steps"><li><b>A)</b> (1) por sí sola alcanza, pero (2) por sí sola no</li><li><b>B)</b> (2) por sí sola alcanza, pero (1) por sí sola no</li><li><b>C)</b> Ninguna sola alcanza, pero ambas juntas sí</li><li><b>D)</b> Cada una por sí sola alcanza</li><li><b>E)</b> Ni juntas alcanzan: se requiere información adicional</li></ul>`},
  {t:"El método",body:`<ol class="steps"><li>Lee qué piden: un valor único o una respuesta sí/no</li><li>Mira solo la (1), olvidándote de la (2). ¿Alcanza?</li><li>Mira solo la (2), olvidándote de la (1). ¿Alcanza?</li><li>Si ninguna alcanza sola, júntalas</li></ol>
  <p class="key">No necesitas calcular el valor: basta con saber que se puede calcular y que da un solo resultado.</p>
  ${EX(`¿Cuál es el valor de x? (1) 2x + 1 = 7 (2) x² = 9. La (1) da x = 3: alcanza. La (2) da 3 o −3: no alcanza. Respuesta A`)}`},
  {t:"Trampas típicas",body:`${ST("Dos resultados posibles")}
  <p>Si la información deja dos valores, no alcanza.</p>
  ${EX(`x² = 16 sola no alcanza (x = 4 o −4). Con "x &lt; 0" se define x = −4 → juntas (C)`)}
  ${ST("Las dos dicen lo mismo")}
  <p>Si una es la otra multiplicada, juntas no aportan nada nuevo.</p>
  ${EX(`¿Cuánto es a + b? (1) a = 2b (2) 2a = 4b. Son la misma ecuación: no alcanza (E)`)}
  ${ST("Cada una alcanza")}
  ${EX(`¿Radio de una esfera? (1) Su volumen es 36π (2) Su área es 36π. Cada una da r = 3 → D`)}`},
  {t:"Preguntas de sí o no",body:`<p>Cuando preguntan "¿es x > y?" o "¿es n par?", la información alcanza si la respuesta es <b>siempre</b> la misma (siempre sí o siempre no).</p>
  ${EX(`¿Es x > y? (1) x − y = 3 → siempre sí: alcanza. (2) x = 5 → depende de y: no alcanza. Respuesta A`)}
  ${EX(`¿Es n par? (1) n + 1 es impar → sí, siempre. (2) 3n es par → sí, siempre. Respuesta D`)}`}
 ],
 formulas:[[`A: solo (1) · B: solo (2) · C: juntas · D: cada una · E: falta información`,""]],
 truco:"Tapa con el dedo la afirmación que no estás mirando. El error más común es usar las dos sin darte cuenta.",
 errores:[{bad:"Marcar C cuando (1) ya alcanzaba",good:"A",why:"Si una sola alcanza, la respuesta no es C."},{bad:"Calcular todo hasta el final",good:"basta saber que se puede",why:"Gastas tiempo valioso."}],
 qs:[
  {lvl:1,st:"Suficiencia",keep:true,a:0,p:sd("¿Cuál es el precio de un cuaderno?","3 cuadernos iguales cuestan $4.500.","Un cuaderno y un lápiz cuestan $2.000."),o:SD,ex:`(1) sola: 4.500 ÷ 3 = $1.500, alcanza. (2) sola no, porque no se sabe el precio del lápiz. <b>A</b>.`},
  {lvl:1,st:"Suficiencia",keep:true,a:2,p:sd("¿Cuál es el valor de x?","x² = 16","x &lt; 0"),o:SD,ex:`(1) sola: x = 4 o −4, no alcanza. (2) sola: infinitos valores. Juntas: x = −4. <b>C</b>.`},
  {lvl:2,st:"Suficiencia",keep:true,a:3,p:sd("¿Es n un número par?","n + 1 es impar.","3n es par."),o:SD,ex:`(1): si n + 1 es impar, n es par, siempre. (2): si 3n es par, n es par (3 es impar). Cada una alcanza: <b>D</b>.`},
  {lvl:2,st:"Suficiencia",keep:true,a:4,p:sd("¿Cuál es el valor de a + b?","a = 2b","2a = 4b"),o:SD,ex:`Las dos son la misma ecuación. Ni juntas permiten encontrar a y b: <b>E</b>.`},
  {lvl:2,st:"Suficiencia",keep:true,a:2,p:sd("¿Cuántos estudiantes tiene un curso?","El 40% son mujeres.","Hay 6 hombres más que mujeres."),o:SD,ex:`Juntas: mujeres 0,4n, hombres 0,6n; la diferencia 0,2n = 6 → n = 30. Ninguna sola alcanza: <b>C</b>.`},
  {lvl:3,st:"Suficiencia",keep:true,a:3,p:sd("¿Cuál es el radio de una esfera?","Su volumen es 36π cm³.","El área de su superficie es 36π cm²."),o:SD,ex:`(1): ${F('4','3')}πr³ = 36π → r = 3. (2): 4πr² = 36π → r = 3. Cada una alcanza: <b>D</b>.`},
  {lvl:3,st:"Suficiencia",keep:true,a:2,p:sd("¿Cuál es el área de un rectángulo?","Su perímetro es 20 cm.","Su diagonal mide √50 cm."),o:SD,ex:`(1): a + b = 10, no basta. (2): a² + b² = 50, no basta. Juntas: (a + b)² = 100 = 50 + 2ab → ab = 25. <b>C</b>.`},
  {lvl:3,st:"Suficiencia",keep:true,a:0,p:sd("¿Es x mayor que y?","x − y = 3","x = 5"),o:SD,ex:`(1): x − y = 3 > 0, siempre sí. (2): depende de y. <b>A</b>.`}
 ],
 guias:[["Cepech: Suficiencia de datos",CEP("Suficiencia%20de%20Datos/Suficiencia_de_Datos_Cepech.pdf")]]}
);
})();
