/* Eje Probabilidad y estadística: temas 14 a 16. La alternativa correcta va primero (o[0]) salvo keep:true. */
window.TEMAS = window.TEMAS || [];
(function(){
const TABLA_HERMANOS=`<table class="qtable"><tr><th>N° de hermanos</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><th>Estudiantes</th><td>4</td><td>8</td><td>6</td><td>2</td></tr></table>`;
const SVG_ENGANO=`<figure><svg viewBox="0 0 260 175" width="260" role="img" aria-label="Gráfico de barras: empresa A vendió 102 millones y empresa B 108 millones; el eje vertical comienza en 100"><g stroke="currentColor" stroke-width="1.5"><line x1="50" y1="20" x2="50" y2="140"/><line x1="50" y1="140" x2="240" y2="140"/></g><g stroke="var(--rule)" stroke-width="1"><line x1="50" y1="20" x2="240" y2="20"/><line x1="50" y1="44" x2="240" y2="44"/><line x1="50" y1="68" x2="240" y2="68"/><line x1="50" y1="92" x2="240" y2="92"/><line x1="50" y1="116" x2="240" y2="116"/></g><rect x="80" y="116" width="50" height="24" fill="var(--accent)"/><rect x="160" y="44" width="50" height="96" fill="var(--accent)"/><g fill="currentColor" font-size="12" text-anchor="end"><text x="44" y="144">100</text><text x="44" y="120">102</text><text x="44" y="96">104</text><text x="44" y="72">106</text><text x="44" y="48">108</text><text x="44" y="24">110</text></g><g fill="currentColor" font-size="13" text-anchor="middle" font-weight="700"><text x="105" y="158">A</text><text x="185" y="158">B</text></g><text x="145" y="172" fill="currentColor" font-size="11" text-anchor="middle">Ventas (millones de pesos)</text></svg></figure>`;
const SVG_CAJA=`<figure><svg viewBox="0 0 340 92" width="340" role="img" aria-label="Diagrama de cajón: mínimo 10, primer cuartil 20, mediana 25, tercer cuartil 40, máximo 50"><g stroke="currentColor" stroke-width="2" fill="none"><line x1="70" y1="36" x2="120" y2="36"/><line x1="220" y1="36" x2="270" y2="36"/><line x1="70" y1="24" x2="70" y2="48"/><line x1="270" y1="24" x2="270" y2="48"/><rect x="120" y="18" width="100" height="36" fill="var(--marker-soft)"/><line x1="145" y1="18" x2="145" y2="54"/><line x1="20" y1="66" x2="320" y2="66" stroke-width="1.5"/></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="20" y="82">0</text><text x="70" y="82">10</text><text x="120" y="82">20</text><text x="170" y="82">30</text><text x="220" y="82">40</text><text x="270" y="82">50</text><text x="320" y="82">60</text></g></svg></figure>`;
const SVG_DOS_CAJAS=`<figure><svg viewBox="0 0 340 150" width="340" role="img" aria-label="Dos diagramas de cajón de notas. Curso A: mínimo 2, Q1 4, mediana 5, Q3 6, máximo 7. Curso B: mínimo 1, Q1 3, mediana 5, Q3 6,5, máximo 7"><g stroke="currentColor" stroke-width="2" fill="none"><line x1="75" y1="35" x2="165" y2="35"/><line x1="255" y1="35" x2="300" y2="35"/><line x1="75" y1="25" x2="75" y2="45"/><line x1="300" y1="25" x2="300" y2="45"/><rect x="165" y="20" width="90" height="30" fill="var(--marker-soft)"/><line x1="210" y1="20" x2="210" y2="50"/><line x1="30" y1="90" x2="120" y2="90"/><line x1="277.5" y1="90" x2="300" y2="90"/><line x1="30" y1="80" x2="30" y2="100"/><line x1="300" y1="80" x2="300" y2="100"/><rect x="120" y="75" width="157.5" height="30" fill="var(--accent-soft)"/><line x1="210" y1="75" x2="210" y2="105"/><line x1="30" y1="122" x2="300" y2="122" stroke-width="1.5"/></g><g fill="currentColor" font-size="13" font-weight="700"><text x="4" y="40">A</text><text x="4" y="95">B</text></g><g fill="currentColor" font-size="12" text-anchor="middle"><text x="30" y="138">1</text><text x="75" y="138">2</text><text x="120" y="138">3</text><text x="165" y="138">4</text><text x="210" y="138">5</text><text x="255" y="138">6</text><text x="300" y="138">7</text></g></svg></figure>`;
const TABLA_DEPORTE=`<table class="qtable"><tr><th></th><th>Hace deporte</th><th>No hace</th><th>Total</th></tr><tr><th>Mujeres</th><td>18</td><td>12</td><td>30</td></tr><tr><th>Hombres</th><td>14</td><td>6</td><td>20</td></tr><tr><th>Total</th><td>32</td><td>18</td><td>50</td></tr></table>`;
window.TEMAS.push(
{id:"graficos",eje:"D",n:14,name:"Tablas, gráficos y promedio",inv:9,range:"7–9",mid:8,level:"siempre",book:"Moraleja cap. 15 · pág. 366",
 intro:`El tema con más preguntas de toda la prueba: entre 7 y 9. Incluye leer tablas de frecuencia, interpretar gráficos (y detectar los engañosos) y calcular promedio, mediana y moda.`,
 partes:[
  {t:"Tablas de frecuencia",
   body:`<ul class="steps"><li><b>Frecuencia absoluta (f):</b> cuántas veces aparece un dato</li><li><b>Total (n):</b> la suma de todas las frecuencias</li><li><b>Frecuencia relativa:</b> ${F('f','n')}; en porcentaje, ${F('f','n')} · 100</li><li><b>Frecuencia acumulada (F):</b> la suma de las frecuencias hasta ese dato. La última siempre es n</li></ul>
   <p><b>Datos agrupados en intervalos</b> (por ejemplo, estaturas [150, 160[): cada intervalo se representa por su <b>marca de clase</b>, el punto medio (155 en ese caso).</p>`,
   ej:[
    {e:"Valores 1, 2, 3, 4 con frecuencias 5, 8, 4, 3. Completa la tabla",s:["n = 5 + 8 + 4 + 3 = 20","Frecuencias relativas: 25%, 40%, 20%, 15%","Acumuladas: 5, 13, 17, 20"],r:"Por ejemplo, F del valor 3 es 17"}
   ]},
  {t:"Leer gráficos",
   body:`<ul class="steps"><li><b>Barras:</b> comparan categorías. Lee la altura en el eje</li><li><b>Circular:</b> partes de un total. Ángulo = porcentaje · 3,6°. 10% = 36°, 25% = 90°, 50% = 180°</li><li><b>Histograma:</b> barras pegadas para datos en intervalos</li><li><b>Líneas:</b> cómo cambia algo en el tiempo</li></ul>
   <p class="key">Gráficos engañosos: si el eje vertical no parte en 0, las diferencias se ven más grandes de lo que son. Mira los números, no el tamaño de las barras.</p>`,
   ej:[
    {e:"En un gráfico circular de 150 encuestados, un sector mide 120°. ¿Cuántas personas son?",s:["<span class=\"fr\"><span>120</span><span>360</span></span> = <span class=\"fr\"><span>1</span><span>3</span></span>","<span class=\"fr\"><span>1</span><span>3</span></span> de 150"],r:"50 personas"}
   ]},
  {t:"Promedio (media aritmética)",
   body:`<ul class="steps"><li><b>Datos sueltos:</b> suma de los datos ÷ cantidad de datos</li><li><b>En tabla:</b> multiplica cada valor por su frecuencia, suma todo y divide por n: ${F('Σ (x · f)','n')}</li><li><b>Datos agrupados:</b> usa las marcas de clase como x</li><li><b>Promedio ponderado:</b> cada nota por su porcentaje, y se suman</li></ul>
   <p><b>Promedio inverso</b> (¿qué nota necesito?): la suma necesaria es promedio deseado · cantidad de notas. Réstale lo que ya tienes.</p>`,
   ej:[
    {e:"Notas: 4,0 (2 veces), 5,0 (3 veces) y 6,0 (5 veces). Promedio",s:["Σ x·f = 8 + 15 + 30 = 53","n = 10"],r:"5,3"},
    {e:"Control 40% con un 4,5 y prueba 60% con un 6,0. Nota final",s:["0,4 · 4,5 + 0,6 · 6,0 = 1,8 + 3,6"],r:"5,4"}
   ]},
  {t:"Mediana y moda",
   body:`<ul class="steps"><li><b>Moda:</b> el dato que más se repite (puede haber más de una o ninguna)</li><li><b>Mediana:</b> ordena los datos de menor a mayor y toma el del centro. Si la cantidad es par, promedia los dos centrales</li></ul>
   <p class="key">Un valor muy extremo cambia mucho el promedio, pero casi nada la mediana.</p>`,
   ej:[
    {e:"Datos: 4, 5, 5, 6, 8, 50. Promedio, mediana y moda",s:["Promedio: 78 ÷ 6 = 13","Mediana: (5 + 6) ÷ 2 = 5,5","Moda: 5"],r:"El 50 sube el promedio a 13, pero la mediana es 5,5"}
   ]}
 ],
 formulas:[
  [`Promedio = ${F('suma de datos','n')} · En tabla: ${F('Σ (x · f)','n')}`,""],
  [`Frecuencia relativa = ${F('f','n')}`,""],
  [`Gráfico circular: ángulo = % · 3,6°`,"10% = 36° · 25% = 90°"],
  [`Mediana: dato central ordenado · Moda: el más repetido`,""]
 ],
 truco:"Antes de leer la pregunta, lee el título del gráfico, los ejes y las unidades. La mitad de los errores viene de ahí.",
 errores:[
  {bad:"Promediar sumando solo los valores",good:"multiplica por la frecuencia",why:"Si 8 personas tienen 1 hermano, ese 1 cuenta 8 veces."},
  {bad:"Mediana sin ordenar los datos",good:"ordena primero",why:"La mediana es el centro de los datos ordenados, no el que está al medio de la lista."}
 ],
 qs:[
  {lvl:1,st:"Lectura de tabla",p:`La tabla muestra cuántos hermanos tienen los 20 estudiantes de un taller.${TABLA_HERMANOS}¿Cuál es el promedio de hermanos por estudiante?`,o:["1,3","1,5","5","6,5"],
   ex:`(0·4 + 1·8 + 2·6 + 3·2) ÷ 20 = 26 ÷ 20 = <b>1,3</b>. 1,5 promedia 0, 1, 2 y 3 sin frecuencias; 5 promedia las frecuencias.`},
  {lvl:1,st:"Frecuencia relativa",p:`Con la misma tabla del taller, ¿qué porcentaje de los estudiantes tiene 2 o más hermanos?${TABLA_HERMANOS}`,o:["40%","8%","30%","60%"],
   ex:`Con 2 o más: 6 + 2 = 8 de 20. ${F('8','20')} = <b>40%</b>.`},
  {lvl:1,st:"Mediana y moda",p:`¿Cuáles son la moda y la mediana de los datos 4, 7, 2, 7, 9, 3?`,o:["Moda 7 y mediana 5,5","Moda 7 y mediana 4","Moda 9 y mediana 7","Moda 7 y mediana 7"],
   ex:`Ordenados: 2, 3, 4, 7, 7, 9. Moda: 7. Son 6 datos, así que la mediana es (4 + 7) ÷ 2 = <b>5,5</b>.`},
  {lvl:2,st:"Gráfico circular",p:`En una encuesta a 200 personas sobre su deporte favorito, el sector "fútbol" de un gráfico circular mide 72°. ¿Cuántas personas eligieron fútbol?`,o:["40","20","36","72"],
   ex:`${F('72','360')} = ${F('1','5')} = 20%. El 20% de 200 es <b>40</b>.`},
  {lvl:2,st:"Promedio inverso",p:`Javiera tiene las notas 5,5; 6,0 y 4,8. ¿Qué nota necesita en la cuarta evaluación para terminar con promedio 5,5?`,o:["5,7","5,5","5,8","6,0"],
   ex:`Con 4 notas, la suma debe ser 4 · 5,5 = 22. Ya tiene 16,3. Le falta 22 − 16,3 = <b>5,7</b>.`},
  {lvl:2,st:"Promedio ponderado",p:`La nota final de un ramo se calcula con 40% del trabajo y 60% de la prueba. Si Tomás tiene 6,5 en el trabajo y 5,0 en la prueba, ¿cuál es su nota final?`,o:["5,6","5,75","5,9","5,8"],
   ex:`0,4 · 6,5 + 0,6 · 5,0 = 2,6 + 3,0 = <b>5,6</b>. 5,75 es el promedio simple, que no considera los porcentajes.`},
  {lvl:2,st:"Frecuencia acumulada",p:`En una tabla, los valores 1, 2, 3 y 4 tienen frecuencias absolutas 5, 8, 4 y 3, respectivamente. ¿Cuál es la frecuencia acumulada del valor 3?`,o:["17","4","12","20"],
   ex:`F(3) = 5 + 8 + 4 = <b>17</b>. 4 es la frecuencia absoluta del 3, no la acumulada.`},
  {lvl:3,st:"Gráfico engañoso",p:`El gráfico muestra las ventas de dos empresas.${SVG_ENGANO}¿Cuál afirmación es correcta?`,o:["B vendió aproximadamente un 6% más que A","B vendió cuatro veces lo que vendió A","A vendió la mitad de lo que vendió B","No se pueden comparar las ventas"],
   ex:`El eje parte en 100, por eso la barra de B se ve 4 veces más alta. En realidad A = 102 y B = 108: B vendió 6 más, y ${F('6','102')} ≈ 5,9%, es decir <b>cerca de un 6% más</b>.`},
  {lvl:3,st:"Datos agrupados",p:`La tabla muestra las estaturas de 20 estudiantes.<table class="qtable"><tr><th>Estatura (cm)</th><th>[150, 160[</th><th>[160, 170[</th><th>[170, 180[</th></tr><tr><th>Estudiantes</th><td>4</td><td>10</td><td>6</td></tr></table>Usando las marcas de clase, ¿cuál es la estatura promedio?`,o:["166 cm","165 cm","170 cm","160 cm"],
   ex:`Marcas de clase: 155, 165 y 175. (155·4 + 165·10 + 175·6) ÷ 20 = (620 + 1.650 + 1.050) ÷ 20 = 3.320 ÷ 20 = <b>166 cm</b>.`},
  {lvl:3,st:"Valor extremo",p:`Los datos 3, 4, 4, 5 y 6 tienen promedio 4,4 y mediana 4. Se agrega un nuevo dato: 40. ¿Cuál afirmación es verdadera?`,o:["El promedio aumenta mucho más que la mediana","La mediana aumenta más que el promedio","La moda cambia a 40","Ni el promedio ni la mediana cambian"],
   ex:`Nuevo promedio: 62 ÷ 6 ≈ 10,3. Nueva mediana: (4 + 5) ÷ 2 = 4,5. <b>El promedio sube mucho más</b>; la moda sigue siendo 4.`}
 ]},

{id:"posicion",eje:"D",n:15,name:"Cuartiles, percentiles y cajón",inv:2,range:"2–3",mid:2.5,level:"frecuente",book:"Moraleja cap. 16 · pág. 399",
 intro:`Entre 2 y 3 preguntas, casi siempre con un diagrama de cajón para interpretar. La idea más importante: cada tramo del cajón tiene el 25% de los datos.`,
 partes:[
  {t:"Cuartiles con datos sueltos",
   body:`<p>Los cuartiles dividen los datos <b>ordenados</b> en cuatro partes con la misma cantidad de datos:</p>
   <ul class="steps"><li><b>Q₁:</b> deja el 25% de los datos bajo él</li><li><b>Q₂ = mediana:</b> deja el 50%</li><li><b>Q₃:</b> deja el 75%</li></ul>
   <p><b>Método de las mitades:</b> calcula la mediana; Q₁ es la mediana de la mitad inferior y Q₃ la de la mitad superior. Si la cantidad de datos es impar, la mediana no entra en ninguna mitad.</p>`,
   ej:[
    {e:"Datos: 1, 3, 4, 8, 11, 12, 15, 18",s:["Mediana: (8 + 11) ÷ 2 = 9,5","Q₁: mediana de 1, 3, 4, 8 → (3 + 4) ÷ 2 = 3,5","Q₃: mediana de 11, 12, 15, 18 → (12 + 15) ÷ 2 = 13,5"],r:"Q₁ = 3,5 · Me = 9,5 · Q₃ = 13,5"},
    {e:"Datos: 4, 7, 9, 10, 13, 16, 20 (cantidad impar)",s:["Mediana: el 4° dato, 10","Mitad inferior 4, 7, 9 → Q₁ = 7","Mitad superior 13, 16, 20 → Q₃ = 16"],r:"Q₁ = 7 · Me = 10 · Q₃ = 16"}
   ]},
  {t:"Percentiles",
   body:`<p>El percentil P<sub>k</sub> deja aproximadamente el k% de los datos bajo él (o igual). Por eso Q₁ = P₂₅, la mediana = P₅₀ y Q₃ = P₇₅.</p>
   <p class="key">Estar en el percentil 80 no significa sacar 80 puntos ni responder el 80% bien: significa que alrededor del 80% obtuvo un puntaje menor o igual al tuyo.</p>
   <p><b>En una tabla con frecuencias:</b> calcula la posición (k% de n) y busca en la frecuencia acumulada el primer valor que llega a esa posición.</p>`,
   ej:[
    {e:"Valores 1, 2, 3, 4, 5 con frecuencias 2, 4, 3, 7, 4 (n = 20). ¿Mediana?",s:["Posiciones centrales: 10° y 11°","Acumuladas: 2, 6, 9, 16, 20","Los datos 10° al 16° valen 4"],r:"Mediana = 4"}
   ]},
  {t:"Diagrama de cajón",
   body:`<p>Resume los datos con cinco números: <b>mínimo, Q₁, mediana, Q₃ y máximo</b>.</p>
   <ul class="steps"><li>Bigote izquierdo (mínimo a Q₁): 25% de los datos</li><li>Caja (Q₁ a Q₃): 50% central. Su largo es el <b>rango intercuartil</b> RIC = Q₃ − Q₁</li><li>La línea dentro de la caja es la mediana</li><li>Bigote derecho (Q₃ a máximo): 25%</li><li><b>Rango</b> = máximo − mínimo</li></ul>
   <p class="key">Un tramo largo no tiene más datos: tiene datos más separados. Cada tramo tiene siempre el 25%.</p>
   <p><b>Comparar grupos:</b> la mediana dice cuál está "más arriba"; el largo de la caja dice cuál es más disperso.</p>`,
   ej:[
    {e:"Un cajón de 80 datos tiene Q₁ = 20 y Q₃ = 40. ¿Cuántos datos hay entre 20 y 40?",s:["Entre Q₁ y Q₃ está el 50%","50% de 80"],r:"Aproximadamente 40 datos"}
   ]}
 ],
 formulas:[
  [`Q₁ = P₂₅ · Q₂ = P₅₀ = mediana · Q₃ = P₇₅`,""],
  [`RIC = Q₃ − Q₁`,"largo de la caja; contiene el 50% central"],
  [`Rango = máximo − mínimo`,""]
 ],
 truco:"Un tramo largo no tiene más datos: tiene datos más separados. Cada tramo siempre tiene un cuarto de los datos.",
 errores:[
  {bad:"El bigote más largo tiene más datos",good:"todos tienen el 25%",why:"El largo muestra dispersión, no cantidad."},
  {bad:"Percentil 70 = sacó 70 puntos",good:"supera al 70%",why:"El percentil es una posición relativa, no un puntaje."}
 ],
 qs:[
  {lvl:1,st:"Mediana",p:`¿Cuál es la mediana de los datos 3, 8, 5, 10, 6?`,o:["6","5","6,4","8"],
   ex:`Ordenados: 3, 5, 6, 8, 10. El del centro es <b>6</b>. 6,4 es el promedio; 5 es el dato del medio sin ordenar.`},
  {lvl:1,st:"Cuartil",p:`¿Cuál es el primer cuartil (Q₁) de los datos 1, 3, 4, 6, 7, 8, 10, 11, usando el método de las mitades?`,o:["3,5","3","4","6,5"],
   ex:`Mitad inferior: 1, 3, 4, 6. Su mediana es (3 + 4) ÷ 2 = <b>3,5</b>. 6,5 es la mediana de todos los datos.`},
  {lvl:1,st:"Percentil",p:`Si el puntaje de un estudiante está en el percentil 70, ¿qué significa?`,o:["Aproximadamente el 70% obtuvo un puntaje menor o igual al suyo","Obtuvo 70 puntos","Respondió bien el 70% de las preguntas","70 estudiantes obtuvieron más puntaje que él"],
   ex:`El percentil indica posición: <b>cerca del 70% de los estudiantes quedó en su puntaje o bajo él</b>.`},
  {lvl:2,st:"Diagrama de cajón",p:`El diagrama muestra los puntajes de 80 estudiantes en una prueba.${SVG_CAJA}¿Aproximadamente cuántos estudiantes obtuvieron entre 20 y 40 puntos?`,o:["40","20","60","80"],
   ex:`Entre Q₁ = 20 y Q₃ = 40 está la caja: el 50% de los datos. El 50% de 80 es <b>40</b>.`},
  {lvl:2,st:"Afirmación verdadera",p:`Con el mismo diagrama (mín. 10, Q₁ 20, mediana 25, Q₃ 40, máx. 50), ¿cuál afirmación es verdadera?${SVG_CAJA}`,o:["El 25% obtuvo más de 40 puntos","La mitad obtuvo menos de 20 puntos","El rango intercuartil es 40","Entre 40 y 50 hay más estudiantes que entre 20 y 25"],
   ex:`Sobre Q₃ = 40 queda el último 25%: <b>la primera es verdadera</b>. Bajo 20 está solo el 25%; el RIC es 40 − 20 = 20; y ambos tramos de la última alternativa tienen el 25%.`},
  {lvl:2,st:"Cuartil en tabla",p:`Los valores 1, 2, 3, 4 y 5 tienen frecuencias 3, 5, 6, 4 y 2 (20 datos en total). ¿Cuál es el valor del primer cuartil?`,o:["2","3","1","5"],
   ex:`El 25% de 20 es 5: Q₁ está en la posición 5 (y 6). Acumuladas: 3, 8, … Los datos 4° al 8° valen 2, así que <b>Q₁ = 2</b>.`},
  {lvl:3,st:"Comparar cajones",p:`Los diagramas muestran las notas de dos cursos.${SVG_DOS_CAJAS}¿Cuál afirmación es verdadera?`,o:["Ambos cursos tienen la misma mediana","El curso A tiene mayor rango intercuartil que el B","El curso B tiene menor rango que el A","En el curso A, más de la mitad obtuvo sobre 6"],
   ex:`Las dos medianas están en 5: <b>la primera es verdadera</b>. RIC de A: 6 − 4 = 2; de B: 6,5 − 3 = 3,5. Rango de A: 5; de B: 6. En A, sobre 6 está solo el 25%.`},
  {lvl:3,st:"Interpretar",p:`Un diagrama de cajón resume 200 datos. ¿Aproximadamente cuántos datos hay entre el mínimo y la mediana?`,o:["100","50","150","25"],
   ex:`Del mínimo a la mediana hay dos tramos de 25%: el 50%. La mitad de 200 es <b>100</b>.`}
 ]},

{id:"probabilidad",eje:"D",n:16,name:"Probabilidad",inv:4,range:"3–4",mid:3.5,level:"frecuente",book:"Moraleja cap. 17 · pág. 425",
 intro:`Entre 3 y 4 preguntas: dados, monedas, bolitas en bolsas y tablas de doble entrada. Casi todo se resuelve contando bien los casos.`,
 partes:[
  {t:"Contar los casos posibles",
   body:`<p>El <b>espacio muestral</b> es el conjunto de todos los resultados posibles. Antes de calcular, cuenta cuántos son:</p>
   <ul class="steps"><li>1 dado: 6 · 2 dados: 6 · 6 = 36</li><li>n monedas: 2ⁿ (2 monedas: 4; 3 monedas: 8)</li><li><b>Principio multiplicativo:</b> si hay 3 poleras y 2 pantalones, hay 3 · 2 = 6 combinaciones</li><li>El <b>diagrama de árbol</b> sirve para listar todos los casos cuando hay pocos</li></ul>`,
   ej:[
    {e:"Se lanzan 3 monedas. ¿Probabilidad de exactamente 2 caras?",s:["Casos totales: 2³ = 8","Con 2 caras: CCS, CSC, SCC → 3"],r:F('3','8')}
   ]},
  {t:"Regla de Laplace y complemento",
   body:`<p>Si todos los resultados son igual de probables:</p>
   <p class="key">P(A) = ${F('casos favorables','casos totales')}</p>
   <ul class="steps"><li>Siempre 0 ≤ P ≤ 1. P = 0 es imposible; P = 1 es seguro</li><li><b>Complemento:</b> P(no A) = 1 − P(A)</li><li>"<b>Al menos uno</b>" se calcula más fácil como 1 − P(ninguno)</li></ul>`,
   ej:[
    {e:"Se lanza un dado. ¿P(par)? ¿P(no sale 6)?",s:["Pares: 2, 4, 6 → 3 de 6",`No 6: 1 − ${F('1','6')}`],r:`${F('1','2')} y ${F('5','6')}`}
   ]},
  {t:"Regla aditiva: \"o\"",
   body:`<p>P(A o B) = P(A) + P(B) − P(A y B).</p>
   <ul class="steps"><li>Si A y B <b>no pueden ocurrir juntos</b> (mutuamente excluyentes), no se resta nada</li><li>Si pueden ocurrir juntos, se resta la parte común para no contarla dos veces</li></ul>`,
   ej:[
    {e:"Se lanza un dado. ¿P(par o mayor que 4)?",s:[`P(par) = ${F('3','6')} · P(> 4) = ${F('2','6')}`,`Ambos a la vez: el 6 → ${F('1','6')}`,`${F('3','6')} + ${F('2','6')} − ${F('1','6')} = ${F('4','6')}`],r:F('2','3')}
   ]},
  {t:"Regla multiplicativa: \"y\"",
   body:`<p>Si A y B son <b>independientes</b> (uno no afecta al otro): P(A y B) = P(A) · P(B).</p>
   <p><b>Sin reposición:</b> lo que sacas no vuelve, así que para la segunda extracción el total baja en 1 (y los favorables también, si sacaste uno de ese tipo).</p>`,
   ej:[
    {e:"Se lanzan dos dados. ¿P(ambos 6)?",s:[`${F('1','6')} · ${F('1','6')}`],r:F('1','36')},
    {e:"Bolsa con 4 rojas y 6 azules; se sacan 2 sin reposición. ¿P(ambas rojas)?",s:[`Primera roja: ${F('4','10')}`,`Segunda roja: quedan 3 rojas de 9 → ${F('3','9')}`,`${F('4','10')} · ${F('3','9')} = ${F('12','90')}`],r:F('2','15')}
   ]},
  {t:"Tablas de doble entrada",
   body:`<p>Organizan a un grupo según dos características. Lee con cuidado <b>sobre qué total</b> se pregunta:</p>
   <ul class="steps"><li>"Se elige una persona del grupo" → el total es todo el grupo</li><li>"Se elige una mujer" o "si es mujer" → el total son solo las mujeres</li></ul>`,
   ej:[
    {e:"De 40 personas, 16 son hombres y 10 de ellos usan lentes. Se elige un hombre al azar: ¿P(usa lentes)?",s:["El total son solo los hombres: 16",`${F('10','16')}`],r:F('5','8')}
   ]}
 ],
 formulas:[
  [`P(A) = ${F('casos favorables','casos totales')}`,"Laplace"],
  [`P(no A) = 1 − P(A)`,"útil con \"al menos uno\""],
  [`P(A o B) = P(A) + P(B) − P(A y B)`,""],
  [`P(A y B) = P(A) · P(B)`,"eventos independientes"]
 ],
 truco:`"O" → sumar. "Y" → multiplicar. Dos dados tienen 36 casos; tres monedas, 8.`,
 errores:[
  {bad:"P(suma 7 con dos dados) = 1/11",good:"6/36 = 1/6",why:"Las 11 sumas posibles no son igual de probables; hay que contar los 36 pares."},
  {bad:"Sin reposición con el mismo total",good:"el total baja en 1",why:"La bolita que sacaste ya no está en la bolsa."}
 ],
 qs:[
  {lvl:1,st:"Laplace",p:`Se lanza un dado común. ¿Cuál es la probabilidad de obtener un número mayor que 4?`,o:[F('1','3'),F('1','2'),F('2','3'),F('1','6')],
   ex:`Mayores que 4: el 5 y el 6 → ${F('2','6')} = <b>${F('1','3')}</b>.`},
  {lvl:1,st:"Complemento",p:`Se lanzan dos monedas. ¿Cuál es la probabilidad de obtener al menos una cara?`,o:[F('3','4'),F('1','4'),F('1','2'),F('2','3')],
   ex:`Casos: CC, CS, SC, SS. Solo SS no tiene cara. P = 1 − ${F('1','4')} = <b>${F('3','4')}</b>. ${F('2','3')} cuenta "0, 1 o 2 caras" como si fueran igual de probables.`},
  {lvl:1,st:"Laplace",p:`Una bolsa tiene 4 bolitas rojas, 6 verdes y 10 azules. Si se saca una al azar, ¿cuál es la probabilidad de que <b>no</b> sea azul?`,o:[F('1','2'),F('1','5'),F('3','10'),F('2','5')],
   ex:`No azules: 4 + 6 = 10 de 20 → <b>${F('1','2')}</b>.`},
  {lvl:2,st:"Dos dados",p:`Se lanzan dos dados. ¿Cuál es la probabilidad de que la suma sea 8?`,o:[F('5','36'),F('1','6'),F('1','11'),F('8','36')],
   ex:`Pares que suman 8: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 de 36 = <b>${F('5','36')}</b>.`},
  {lvl:2,st:"Regla aditiva",p:`Se lanza un dado. ¿Cuál es la probabilidad de obtener un número par o un número mayor que 4?`,o:[F('2','3'),F('5','6'),F('1','2'),F('1','6')],
   ex:`${F('3','6')} + ${F('2','6')} − ${F('1','6')} = ${F('4','6')} = <b>${F('2','3')}</b>. Se resta el 6 porque es par y mayor que 4 a la vez. ${F('5','6')} olvida restarlo.`},
  {lvl:2,st:"Tres monedas",p:`Se lanzan tres monedas. ¿Cuál es la probabilidad de obtener exactamente dos caras?`,o:[F('3','8'),F('2','3'),F('1','4'),F('1','2')],
   ex:`Casos totales: 8. Con exactamente dos caras: CCS, CSC, SCC → <b>${F('3','8')}</b>.`},
  {lvl:2,st:"Sin reposición",p:`Una bolsa tiene 3 bolitas rojas y 5 azules. Se sacan 2 bolitas al azar, una tras otra y sin reposición. ¿Cuál es la probabilidad de que ambas sean rojas?`,o:[F('3','28'),F('9','64'),F('3','8'),F('1','4')],
   ex:`${F('3','8')} · ${F('2','7')} = ${F('6','56')} = <b>${F('3','28')}</b>. ${F('9','64')} sería con reposición.`},
  {lvl:3,st:"Tabla de doble entrada",p:`La tabla muestra cuántas personas de un grupo hacen deporte.${TABLA_DEPORTE}Si se elige una persona al azar de todo el grupo, ¿cuál es la probabilidad de que sea una mujer que no hace deporte?`,o:[F('12','50'),F('12','30'),F('12','18'),F('18','50')],
   ex:`Favorables: 12. Total: las 50 personas. P = <b>${F('12','50')}</b> = 24%. ${F('12','30')} respondería otra pregunta: "si se elige una mujer, ¿cuál es la probabilidad de que no haga deporte?".`},
  {lvl:3,st:"Principio multiplicativo",p:`Un restaurante ofrece un menú con 3 entradas, 4 platos de fondo y 2 postres. Si un menú tiene una opción de cada tipo, ¿cuántos menús distintos se pueden formar?`,o:["24","9","12","48"],
   ex:`3 · 4 · 2 = <b>24</b>. 9 suma las opciones en vez de multiplicarlas.`},
  {lvl:3,st:"Independientes",p:`La probabilidad de que llueva el sábado es 0,3 y la de que llueva el domingo es 0,4, de forma independiente. ¿Cuál es la probabilidad de que no llueva ninguno de los dos días?`,o:["0,42","0,3","0,12","0,58"],
   ex:`No llueve el sábado: 0,7. No llueve el domingo: 0,6. Ambos: 0,7 · 0,6 = <b>0,42</b>. 0,12 es que llueva ambos días; 0,58 es que llueva al menos uno.`}
 ]}
);
})();
