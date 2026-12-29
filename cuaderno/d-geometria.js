/* Eje Geometría: temas 10 a 13. La alternativa correcta va primero (o[0]) salvo keep:true. */
window.TEMAS = window.TEMAS || [];
(function(){
const SVG_SEMI=`<figure><svg viewBox="0 0 200 175" width="200" role="img" aria-label="Cuadrado de 10 cm de lado con un semicírculo recortado en el lado superior"><rect x="30" y="20" width="130" height="130" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2"/><path d="M30,20 A65,65 0 0,0 160,20 Z" fill="var(--card)" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/><text x="95" y="168" text-anchor="middle" font-size="14" fill="currentColor">10 cm</text><text x="12" y="90" text-anchor="middle" font-size="14" fill="currentColor" transform="rotate(-90 12 90)">10 cm</text></svg></figure>`;
const SVG_INSCRITO=`<figure><svg viewBox="0 0 200 200" width="180" role="img" aria-label="Cuadrado de 8 cm de lado con un círculo inscrito; la zona sombreada está entre el cuadrado y el círculo"><rect x="20" y="20" width="160" height="160" fill="var(--marker-soft)" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="100" r="80" fill="var(--card)" stroke="currentColor" stroke-width="2"/><text x="100" y="196" text-anchor="middle" font-size="14" fill="currentColor">8 cm</text></svg></figure>`;
const SVG_THALES=`<figure><svg viewBox="0 0 230 190" width="230" role="img" aria-label="Triángulo ABC con el segmento DE paralelo a BC; AD mide 3, DB mide 6 y DE mide 4"><g stroke="currentColor" stroke-width="2" fill="none"><polygon points="110,15 20,170 200,170"/><line x1="80" y1="66.7" x2="140" y2="66.7" stroke-dasharray="6 3"/></g><g fill="currentColor" font-size="14" font-weight="700"><text x="104" y="11">A</text><text x="6" y="182">B</text><text x="204" y="182">C</text><text x="64" y="66">D</text><text x="146" y="66">E</text></g><g fill="currentColor" font-size="13"><text x="78" y="42">3</text><text x="38" y="124">6</text><text x="104" y="60">4</text><text x="104" y="186">?</text></g></svg></figure>`;
window.TEMAS.push(
{id:"pitagoras",eje:"G",n:10,name:"Pitágoras, áreas y perímetros",inv:4,range:"4–6",mid:5,level:"siempre",book:"Moraleja cap. 11 y 12 · pág. 272 y 290",
 intro:`Entre 4 y 6 preguntas. El teorema de Pitágoras aparece solo o escondido dentro de problemas de áreas. La prueba no permite calculadora, así que los resultados vienen con π o te piden usar π ≈ 3 o 3,14.`,
 partes:[
  {t:"Teorema de Pitágoras",
   body:`<p>Solo sirve en <b>triángulos rectángulos</b> (con un ángulo de 90°). Los dos lados que forman el ángulo recto son los <b>catetos</b> (a y b); el lado opuesto, el más largo, es la <b>hipotenusa</b> (c).</p>
   <p class="key">a² + b² = c²</p>
   <ul class="steps"><li>Para la hipotenusa: c = ${R('a² + b²')}</li><li>Para un cateto: a = ${R('c² − b²')} (se resta)</li><li><b>Tríos pitagóricos</b> que conviene memorizar: 3-4-5, 5-12-13, 8-15-17 y sus múltiplos (6-8-10, 9-12-15)</li><li>Diagonal de un cuadrado de lado l: l${R('2')} · Altura de un triángulo equilátero de lado l: ${F(`l${R('3')}`,'2')}</li></ul>`,
   ej:[
    {e:"Una escalera de 5 m está apoyada en un muro y su base está a 3 m del muro. ¿A qué altura llega?",s:["La escalera es la hipotenusa: 3² + h² = 5²","9 + h² = 25 → h² = 16"],r:"h = 4 m (trío 3-4-5)"},
    {e:"La hipotenusa mide 17 y un cateto 8. ¿Cuánto mide el otro cateto?",s:["b² = 17² − 8² = 289 − 64 = 225"],r:"b = 15"},
    {e:"¿Cuánto mide la diagonal de un cuadrado de lado 4?",s:["d² = 4² + 4² = 32",`d = ${R('32')} = ${R('16 · 2')}`],r:`4${R('2')}`}
   ]},
  {t:"Perímetros",
   body:`<p>El perímetro es el largo del borde: la suma de todos los lados. En el círculo, el borde es la circunferencia: <b>P = 2πr = πd</b>.</p>
   <p>En figuras con arcos, suma solo lo que forma el borde exterior. Un lado que queda "adentro" de la figura no se cuenta.</p>`,
   ej:[
    {e:"¿Cuál es el perímetro de un semicírculo de radio 3?",s:["Arco: la mitad de 2π·3 = 3π","Más el diámetro recto: 6"],r:"3π + 6"}
   ]},
  {t:"Áreas de triángulos y cuadriláteros",
   body:`<ul class="steps"><li><b>Triángulo:</b> ${F('base · altura','2')}. La altura es perpendicular a la base; en un triángulo rectángulo, los catetos son base y altura</li><li><b>Rectángulo:</b> base · altura · <b>Cuadrado:</b> lado²</li><li><b>Paralelogramo:</b> base · altura (no el lado inclinado)</li><li><b>Rombo:</b> ${F('D · d','2')}, con D y d las diagonales</li><li><b>Trapecio:</b> ${F('(B + b) · h','2')}, con B y b las bases paralelas</li></ul>
   <p>En el rombo, las diagonales se cortan en su punto medio formando 4 triángulos rectángulos. Con Pitágoras obtienes el lado.</p>`,
   ej:[
    {e:"Un rombo tiene diagonales de 10 cm y 24 cm. Calcula su área y su perímetro",s:["Área: 10 · 24 ÷ 2 = 120 cm²","Mitades de las diagonales: 5 y 12 → lado = 13 (trío 5-12-13)","Perímetro: 4 · 13 = 52 cm"],r:"120 cm² y 52 cm"},
    {e:"Trapecio de bases 6 y 10 cm y altura 7 cm",s:["(6 + 10) · 7 ÷ 2 = 16 · 7 ÷ 2"],r:"56 cm²"}
   ]},
  {t:"Círculo y áreas sombreadas",
   body:`<p><b>Área del círculo: πr².</b> Si te dan el diámetro, divídelo por 2 primero.</p>
   <p>Para un <b>área sombreada</b>: área de la figura grande menos el área de lo que se recorta. A veces es al revés: suma de partes.</p>
   <p><b>Corona circular</b> (anillo): πR² − πr².</p>`,
   ej:[
    {e:"Área de un anillo con radio exterior 7 y radio interior 4",s:["π·7² − π·4² = 49π − 16π"],r:"33π"},
    {e:"Cuadrado de lado 10 al que se le quita un semicírculo de diámetro 10",s:["Cuadrado: 100","Semicírculo de radio 5: π·25 ÷ 2 = 12,5π"],r:"100 − 12,5π"}
   ]}
 ],
 formulas:[
  [`a² + b² = c²`,"tríos: 3-4-5 · 6-8-10 · 5-12-13 · 8-15-17"],
  [`Triángulo ${F('b · h','2')} · Rombo ${F('D · d','2')} · Trapecio ${F('(B + b) · h','2')}`,""],
  [`Círculo: área πr² · perímetro 2πr`,"r = diámetro ÷ 2"],
  [`Diagonal del cuadrado l${R('2')} · altura del equilátero ${F(`l${R('3')}`,'2')}`,""]
 ],
 truco:"Memoriza los tríos pitagóricos y sus múltiplos. Ahorras muchos cálculos.",
 errores:[
  {bad:"Usar el lado inclinado como altura",good:"la altura es perpendicular a la base",why:"En paralelogramos y trapecios, el lado oblicuo es más largo que la altura."},
  {bad:"Área = π · diámetro²",good:"π · radio²",why:"Si te dan el diámetro, divídelo por 2 antes de elevar."}
 ],
 qs:[
  {lvl:1,st:"Pitágoras",p:`Un rectángulo mide 9 cm por 12 cm. ¿Cuánto mide su diagonal?`,o:["15 cm","13 cm","21 cm",`${R('21')} cm`],
   ex:`9² + 12² = 81 + 144 = 225 → <b>15 cm</b>. Es el trío 3-4-5 multiplicado por 3.`},
  {lvl:1,st:"Cateto",p:`En un triángulo rectángulo, la hipotenusa mide 10 cm y un cateto mide 6 cm. ¿Cuánto mide el otro cateto?`,o:["8 cm","4 cm",`${R('136')} cm`,"16 cm"],
   ex:`b² = 10² − 6² = 100 − 36 = 64 → b = <b>8 cm</b>. ${R('136')} sale de sumar en vez de restar.`},
  {lvl:1,st:"Área",p:`Un trapecio tiene bases de 8 cm y 14 cm, y altura de 5 cm. ¿Cuál es su área?`,o:["55 cm²","110 cm²","70 cm²","27 cm²"],
   ex:`(8 + 14) · 5 ÷ 2 = <b>55 cm²</b>. 110 olvida dividir por 2.`},
  {lvl:1,st:"Círculo",p:`¿Cuál es el área de un círculo de 10 cm de diámetro?`,o:["25π cm²","100π cm²","10π cm²","5π cm²"],
   ex:`Radio = 5 cm. Área = π · 5² = <b>25π cm²</b>. 100π usa el diámetro como radio; 10π es el perímetro.`},
  {lvl:2,st:"Figura compuesta",p:`A un cuadrado de 10 cm de lado se le recorta un semicírculo cuyo diámetro es uno de sus lados, como en la figura. ¿Cuál es el área de la parte que queda?${SVG_SEMI}`,o:["100 − 12,5π cm²","100 − 25π cm²","100 − 5π cm²","50π cm²"],
   ex:`Cuadrado: 100. Semicírculo de radio 5: ${F('π · 5²','2')} = 12,5π. Queda <b>100 − 12,5π cm²</b>. Restar 25π sería quitar un círculo completo.`},
  {lvl:2,st:"Rombo",p:`Las diagonales de un rombo miden 12 cm y 16 cm. ¿Cuál es su perímetro?`,o:["40 cm","96 cm","56 cm","28 cm"],
   ex:`Las mitades de las diagonales son 6 y 8. El lado es la hipotenusa: ${R('36 + 64')} = 10. Perímetro: 4 · 10 = <b>40 cm</b>. 96 es el área.`},
  {lvl:2,st:"Triángulo equilátero",p:`¿Cuál es el área de un triángulo equilátero de 6 cm de lado?`,o:[`9${R('3')} cm²`,"18 cm²",`18${R('3')} cm²`,"36 cm²"],
   ex:`Altura: ${F(`6${R('3')}`,'2')} = 3${R('3')}. Área: ${F(`6 · 3${R('3')}`,'2')} = <b>9${R('3')} cm²</b>.`},
  {lvl:3,st:"Contexto cotidiano",p:`Una antena vertical de 12 m se sujeta con un cable que va desde su punta hasta un punto del suelo a 5 m de la base. ¿Cuánto mide el cable?`,o:["13 m","17 m",`${R('119')} m`,"7 m"],
   ex:`El cable es la hipotenusa: ${R('12² + 5²')} = ${R('169')} = <b>13 m</b> (trío 5-12-13). ${R('119')} sale de restar.`},
  {lvl:3,st:"Área sombreada",p:`En un cuadrado de 8 cm de lado hay un círculo inscrito (toca los cuatro lados). ¿Cuál es el área de la zona sombreada, entre el cuadrado y el círculo?${SVG_INSCRITO}`,o:["64 − 16π cm²","64 − 64π cm²","64 − 8π cm²","16π cm²"],
   ex:`El diámetro del círculo es el lado, 8, así que el radio es 4. Cuadrado: 64. Círculo: 16π. Sombreado: <b>64 − 16π cm²</b>.`},
  {lvl:3,st:"Perímetro compuesto",p:`Una figura está formada por un rectángulo de 10 cm por 6 cm y un semicírculo pegado hacia afuera sobre uno de los lados de 6 cm. ¿Cuál es el perímetro de la figura?`,o:["26 + 3π cm","32 + 3π cm","26 + 6π cm","32 + 6π cm"],
   ex:`El borde tiene: dos lados de 10, un lado de 6 y el arco. El lado de 6 donde va el semicírculo queda adentro y no se cuenta. Arco: π · 3 = 3π. Total: 10 + 10 + 6 + 3π = <b>26 + 3π cm</b>.`}
 ]},

{id:"cuerpos",eje:"G",n:11,name:"Cuerpos geométricos y cilindro",inv:1,range:"1–2",mid:1.5,level:"nuevo",book:"Moraleja cap. 13 · pág. 315 (cilindro: pág. 316)",
 intro:`Entre 1 y 2 preguntas. Entran el paralelepípedo, el cubo y, como novedad del temario, el cilindro. El cilindro no ha salido en ninguna PAES anterior, así que es probable que lo pregunten.`,
 partes:[
  {t:"Paralelepípedo y cubo",
   body:`<p>El <b>paralelepípedo</b> es una caja: 6 caras rectangulares, 12 aristas y 8 vértices. El <b>cubo</b> es el caso con todas sus aristas iguales.</p>
   <ul class="steps"><li><b>Volumen</b> (cuánto cabe): largo · ancho · alto = a · b · c. Cubo: a³</li><li><b>Área total</b> (cuánto material para forrarlo): suma de las 6 caras = 2(ab + bc + ac). Cubo: 6a²</li></ul>`,
   ej:[
    {e:"Caja de 3 × 4 × 5 cm",s:["V = 3 · 4 · 5 = 60 cm³","A = 2(12 + 15 + 20) = 94 cm²"],r:"60 cm³ y 94 cm²"}
   ]},
  {t:"Cilindro (nuevo 2026)",
   body:`<p>Un cilindro tiene dos bases circulares iguales de radio r y una altura h. Si lo abres (su red), ves <b>dos círculos y un rectángulo</b>: el rectángulo mide 2πr de largo (lo que da la vuelta al círculo) y h de alto.</p>
   <ul class="steps"><li><b>Volumen:</b> V = πr²h (área de la base por la altura)</li><li><b>Área lateral:</b> 2πrh (el rectángulo)</li><li><b>Área total:</b> 2πr² + 2πrh (las dos tapas más el rectángulo)</li></ul>
   <p class="key">Sin calculadora: deja el resultado con π o usa el valor que te indiquen (π ≈ 3 o 3,14).</p>`,
   ej:[
    {e:"Cilindro de radio 4 cm y altura 5 cm",s:["V = π · 16 · 5 = 80π cm³","A lateral = 2π · 4 · 5 = 40π cm²","A total = 2π · 16 + 40π = 32π + 40π"],r:"V = 80π cm³ · A total = 72π cm²"}
   ]},
  {t:"Unidades: área, volumen y litros",
   body:`<p>El área se mide en unidades cuadradas (cm², m²) y el volumen en cúbicas (cm³, m³). Equivalencias que más salen:</p>
   <ul class="steps"><li>1 litro = 1 dm³ = 1.000 cm³</li><li>1 m³ = 1.000 litros</li><li>1 m = 100 cm, pero 1 m² = 10.000 cm² y 1 m³ = 1.000.000 cm³</li></ul>`,
   ej:[
    {e:"¿Cuántos litros caben en un acuario de 80 × 30 × 50 cm?",s:["V = 120.000 cm³","120.000 ÷ 1.000"],r:"120 litros"}
   ]},
  {t:"Escalas en cuerpos y cuerpos de revolución",
   body:`<p>Si todas las medidas de un cuerpo se multiplican por k: las longitudes se multiplican por k, <b>las áreas por k²</b> y <b>los volúmenes por k³</b>.</p>
   <p>Si solo cambia una medida, revisa la fórmula: en el cilindro, duplicar el radio multiplica el volumen por 4 (porque r está al cuadrado), pero duplicar la altura solo lo duplica.</p>
   <p><b>Cuerpo de revolución:</b> un rectángulo que gira en torno a uno de sus lados genera un cilindro. El lado del eje es la altura y el otro lado es el radio.</p>`,
   ej:[
    {e:"Un rectángulo de 3 × 8 cm gira en torno al lado de 8 cm. ¿Volumen del cilindro?",s:["Eje = 8 → altura 8; radio = 3","V = π · 9 · 8"],r:"72π cm³"}
   ]}
 ],
 formulas:[
  [`Paralelepípedo: V = abc · A = 2(ab + bc + ac)`,""],
  [`Cubo: V = a³ · A = 6a²`,""],
  [`Cilindro: V = πr²h · A<sub>lat</sub> = 2πrh · A<sub>total</sub> = 2πr² + 2πrh`,""],
  [`1 L = 1.000 cm³ · 1 m³ = 1.000 L`,""]
 ],
 truco:"Si las medidas se multiplican por k: las áreas se multiplican por k² y los volúmenes por k³.",
 errores:[
  {bad:"Duplico la arista → volumen ×2",good:"volumen ×8",why:"Crecen las tres dimensiones: 2 · 2 · 2 = 8."},
  {bad:"Confundir área lateral con área total",good:"total = lateral + 2 tapas",why:"Lee si el problema incluye las tapas (por ejemplo, una lata cerrada) o no (un tubo)."}
 ],
 qs:[
  {lvl:1,st:"Volumen",p:`¿Cuál es el volumen de un cubo de 5 cm de arista?`,o:["125 cm³","150 cm³","25 cm³","75 cm³"],
   ex:`V = 5³ = <b>125 cm³</b>. 150 es el área total (6 · 25).`},
  {lvl:1,st:"Área total",p:`¿Cuál es el área total de una caja de 3 cm × 4 cm × 5 cm?`,o:["94 cm²","60 cm²","47 cm²","120 cm²"],
   ex:`2(3·4 + 4·5 + 3·5) = 2(12 + 20 + 15) = <b>94 cm²</b>. 60 es el volumen; 47 olvida multiplicar por 2.`},
  {lvl:1,st:"Litros",p:`Un estanque tiene forma de paralelepípedo de 2 m de largo, 1,5 m de ancho y 1 m de alto. ¿Cuántos litros de agua caben?`,o:["3.000 L","3 L","300 L","30.000 L"],
   ex:`V = 2 · 1,5 · 1 = 3 m³. Como 1 m³ = 1.000 L, caben <b>3.000 L</b>.`},
  {lvl:2,st:"Cilindro",p:`Una lata cilíndrica tiene 5 cm de radio y 10 cm de altura. Considerando π ≈ 3, ¿cuál es su volumen aproximado?`,o:["750 cm³","300 cm³","150 cm³","1.500 cm³"],
   ex:`V = πr²h ≈ 3 · 25 · 10 = <b>750 cm³</b>. 300 sale de usar el diámetro (10) en vez del radio al cuadrado (25).`},
  {lvl:2,st:"Cilindro",p:`¿Cuál es el área lateral de un cilindro de radio 2 cm y altura 5 cm?`,o:["20π cm²","10π cm²","28π cm²","40π cm²"],
   ex:`A<sub>lat</sub> = 2πrh = 2π · 2 · 5 = <b>20π cm²</b>. 28π es el área total (incluye las tapas: 8π).`},
  {lvl:2,st:"Escala",p:`Si la arista de un cubo se triplica, ¿qué ocurre con su volumen?`,o:["Se multiplica por 27","Se triplica","Se multiplica por 6","Se multiplica por 9"],
   ex:`(3a)³ = 27a³ → se multiplica por <b>27</b>. El área se multiplicaría por 9.`},
  {lvl:3,st:"Cuerpo de revolución",p:`Un rectángulo de 4 cm por 6 cm gira en torno a su lado de 6 cm. ¿Cuál es el volumen del cuerpo generado?`,o:["96π cm³","144π cm³","24π cm³","48π cm³"],
   ex:`Se forma un cilindro de altura 6 (el eje) y radio 4: V = π · 16 · 6 = <b>96π cm³</b>. 144π resulta si gira en torno al lado de 4.`},
  {lvl:3,st:"Trasvasije",p:`Un vaso cilíndrico de 4 cm de radio y 10 cm de altura está lleno de agua. Se vacía en una caja de base cuadrada de 8 cm de lado. Considerando π ≈ 3, ¿qué altura alcanza el agua en la caja?`,o:["7,5 cm","6 cm","10 cm","5 cm"],
   ex:`Agua: 3 · 16 · 10 = 480 cm³. En la caja: 64 · h = 480 → h = <b>7,5 cm</b>.`},
  {lvl:3,st:"Escala parcial",p:`Si se duplica el radio de un cilindro y se mantiene su altura, ¿qué ocurre con su volumen?`,o:["Se multiplica por 4","Se duplica","Se multiplica por 8","No cambia"],
   ex:`V = πr²h. Con radio 2r: π(2r)²h = 4πr²h → se multiplica por <b>4</b>. Por 8 sería si se duplicaran todas las medidas.`}
 ]},

{id:"semejanza",eje:"G",n:12,name:"Semejanza y escalas",inv:0,range:"1–3",mid:2,level:"nuevo",book:"No está en tu libro: contenido nuevo 2026",
 intro:`Contenido nuevo de este año: se espera entre 1 y 3 preguntas. El DEMRE lo describe como aplicar semejanza y proporcionalidad a modelos a escala y situaciones cotidianas: planos, mapas, maquetas y sombras. Las antiguas PSU traían muchas preguntas de esto y sirven para practicar.`,
 partes:[
  {t:"Figuras semejantes",
   body:`<p>Dos figuras son <b>semejantes</b> (símbolo ~) si tienen la misma forma aunque distinto tamaño: sus ángulos son iguales y sus lados correspondientes (homólogos) son proporcionales.</p>
   <p>La <b>razón de semejanza</b> k es lo que se multiplica para pasar de una a otra: ${F('lado figura grande','lado figura chica')} = k.</p>
   <p>Si k = 1, las figuras son congruentes (iguales).</p>
   <p class="key">Arma siempre la proporción en el mismo orden: chico/grande = chico/grande.</p>`,
   ej:[
    {e:"Un triángulo tiene lados 5, 6 y 8. Otro semejante tiene su lado mayor de 24. ¿Cuánto miden sus otros lados?",s:["k = 24 ÷ 8 = 3","5 · 3 = 15 y 6 · 3 = 18"],r:"15, 18 y 24"}
   ]},
  {t:"Triángulos semejantes y paralelas",
   body:`<p>Para saber si dos triángulos son semejantes basta con uno de estos <b>criterios</b>:</p>
   <ul class="steps"><li><b>AA:</b> dos ángulos iguales (el más usado)</li><li><b>LLL:</b> los tres lados proporcionales</li><li><b>LAL:</b> dos lados proporcionales y el ángulo entre ellos igual</li></ul>
   <p><b>Caso típico:</b> en un triángulo ABC, si trazas un segmento DE paralelo a BC, el triángulo chico ADE es semejante al grande ABC (comparten el ángulo A y los otros son iguales por las paralelas). Entonces ${F('AD','AB')} = ${F('DE','BC')}.</p>
   <p class="key">Ojo: AB es el lado completo (AD + DB), no solo DB.</p>`,
   ej:[
    {e:"En el triángulo ABC, DE ∥ BC, AD = 6, DB = 3 y DE = 8. ¿Cuánto mide BC?",s:["AB = 6 + 3 = 9","<span class=\"fr\"><span>6</span><span>9</span></span> = <span class=\"fr\"><span>8</span><span>BC</span></span>","6 · BC = 72"],r:"BC = 12"}
   ]},
  {t:"Escalas: planos, mapas y maquetas",
   body:`<p>Una escala <b>1 : n</b> significa que 1 unidad en el dibujo equivale a n unidades reales (en la misma unidad).</p>
   <ul class="steps"><li>Medida real = medida en el plano · n</li><li>Medida en el plano = medida real ÷ n</li><li>Convierte al final: 100 cm = 1 m · 100.000 cm = 1 km</li></ul>`,
   ej:[
    {e:"En un mapa a escala 1 : 500.000, dos ciudades están a 7 cm. ¿Distancia real?",s:["7 · 500.000 = 3.500.000 cm","3.500.000 cm = 35.000 m"],r:"35 km"},
    {e:"Una maqueta a escala 1 : 50 representa una casa de 12 m de largo. ¿Cuánto mide la maqueta?",s:["12 m = 1.200 cm","1.200 ÷ 50"],r:"24 cm"}
   ]},
  {t:"Perímetros, áreas y volúmenes en figuras semejantes",
   body:`<p>Si la razón de semejanza entre los lados es k:</p>
   <ul class="steps"><li>Perímetros: razón k</li><li><b>Áreas: razón k²</b></li><li><b>Volúmenes: razón k³</b></li></ul>
   <p>En un plano 1 : 100, una superficie real es 100² = 10.000 veces mayor que en el dibujo.</p>
   <p><b>Sombras:</b> a la misma hora, los rayos de sol llegan con el mismo ángulo, así que altura y sombra forman triángulos semejantes: ${F('altura 1','sombra 1')} = ${F('altura 2','sombra 2')}.</p>`,
   ej:[
    {e:"Un árbol proyecta una sombra de 10 m. A la misma hora, una persona de 1,6 m proyecta una sombra de 2 m. ¿Cuánto mide el árbol?",s:["<span class=\"fr\"><span>h</span><span>10</span></span> = <span class=\"fr\"><span>1,6</span><span>2</span></span>","h = 10 · 0,8"],r:"8 m"},
    {e:"En un plano 1 : 50 una pieza mide 10 cm × 6 cm. ¿Área real?",s:["Medidas reales: 500 cm × 300 cm = 5 m × 3 m"],r:"15 m²"}
   ]}
 ],
 formulas:[
  [`${F('lado A','lado B')} = k`,"lados homólogos, siempre en el mismo orden"],
  [`Perímetros × k · Áreas × k² · Volúmenes × k³`,""],
  [`Escala 1 : n → real = plano · n`,""],
  [`DE ∥ BC → ${F('AD','AB')} = ${F('AE','AC')} = ${F('DE','BC')}`,""]
 ],
 truco:"Arma la proporción con palabras primero (alto/sombra = alto/sombra) y recién después pon los números.",
 errores:[
  {bad:"Lados ×3 → área ×3",good:"área ×9",why:"El área crece con el cuadrado de la razón de semejanza."},
  {bad:"DE ∥ BC → AD/DB = DE/BC",good:"AD/AB = DE/BC",why:"El triángulo grande tiene lado AB completo, no solo DB."}
 ],
 qs:[
  {lvl:1,st:"Escala",p:`En un plano a escala 1 : 50, una pared mide 8 cm. ¿Cuál es su largo real?`,o:["4 m","0,4 m","40 m","58 cm"],
   ex:`8 · 50 = 400 cm = <b>4 m</b>.`},
  {lvl:1,st:"Razón de semejanza",p:`Un triángulo tiene lados de 4, 6 y 8 cm. Otro triángulo semejante tiene su lado mayor de 12 cm. ¿Cuánto mide su lado menor?`,o:["6 cm","8 cm","9 cm","4 cm"],
   ex:`k = 12 ÷ 8 = 1,5. Lado menor: 4 · 1,5 = <b>6 cm</b>.`},
  {lvl:1,st:"Mapa",p:`En un mapa a escala 1 : 50.000, dos pueblos están a 4 cm de distancia. ¿Cuál es la distancia real?`,o:["2 km","20 km","200 m","0,2 km"],
   ex:`4 · 50.000 = 200.000 cm = 2.000 m = <b>2 km</b>.`},
  {lvl:2,st:"Sombras",p:`A cierta hora, un árbol proyecta una sombra de 15 m y un palo vertical de 2 m proyecta una sombra de 3 m. ¿Cuál es la altura del árbol?`,o:["10 m","7,5 m","22,5 m","14 m"],
   ex:`${F('h','15')} = ${F('2','3')} → h = 15 · 2 ÷ 3 = <b>10 m</b>. 22,5 invierte la proporción.`},
  {lvl:2,st:"Paralelas",p:`En el triángulo ABC, el segmento DE es paralelo a BC, con AD = 3, DB = 6 y DE = 4. ¿Cuánto mide BC?${SVG_THALES}`,o:["12","8","6","18"],
   ex:`AB = 3 + 6 = 9. ${F('AD','AB')} = ${F('DE','BC')} → ${F('3','9')} = ${F('4','BC')} → BC = <b>12</b>. 8 sale de usar DB en vez de AB.`},
  {lvl:2,st:"Razón de áreas",p:`Dos triángulos son semejantes con razón 1 : 3. Si el área del menor es 5 cm², ¿cuál es el área del mayor?`,o:["45 cm²","15 cm²","30 cm²","135 cm²"],
   ex:`Razón de áreas = 3² = 9. Área mayor = 5 · 9 = <b>45 cm²</b>. 135 usa 3³, que es para volúmenes.`},
  {lvl:3,st:"Maqueta",p:`Una maqueta de un auto a escala 1 : 20 mide 22 cm de largo. ¿Cuál es el largo real del auto?`,o:["4,4 m","44 m","2,2 m","0,44 m"],
   ex:`22 · 20 = 440 cm = <b>4,4 m</b>.`},
  {lvl:3,st:"Área en un plano",p:`En un plano a escala 1 : 500, un terreno tiene un área de 6 cm². ¿Cuál es el área real del terreno?`,o:["150 m²","0,3 m²","1.500 m²","15 m²"],
   ex:`Las áreas se multiplican por 500² = 250.000: 6 · 250.000 = 1.500.000 cm². Como 1 m² = 10.000 cm², son <b>150 m²</b>. 0,3 m² sale de multiplicar solo por 500.`},
  {lvl:3,st:"Criterios",p:`¿Cuál condición <b>asegura</b> que dos triángulos son semejantes?`,o:["Tienen dos ángulos respectivamente iguales","Tienen un ángulo igual","Tienen el mismo perímetro","Tienen un lado de igual medida"],
   ex:`Por el criterio AA, <b>dos ángulos iguales</b> bastan (el tercero queda igual porque los tres suman 180°). Un solo ángulo o un solo lado no alcanzan.`}
 ]},

{id:"isometrias",eje:"G",n:13,name:"Plano, vectores e isometrías",inv:5,range:"4–5",mid:4.5,level:"siempre",book:"Moraleja cap. 14 · pág. 338",
 intro:`Sale siempre, unas 5 preguntas por prueba. Si memorizas las reglas de coordenadas de cada transformación, son puntos casi seguros.`,
 partes:[
  {t:"Plano cartesiano y vectores",
   body:`<p>Un punto (x, y) se ubica avanzando x en horizontal e y en vertical. Los cuadrantes se numeran en sentido antihorario: I (+, +), II (−, +), III (−, −), IV (+, −).</p>
   <ul class="steps"><li><b>Vector de A a B:</b> B − A (final menos inicial)</li><li><b>Suma de vectores:</b> componente con componente. (1, 2) + (3, −5) = (4, −3)</li><li><b>Multiplicar por un número:</b> 3 · (2, −1) = (6, −3)</li><li><b>Módulo (largo):</b> |(a, b)| = ${R('a² + b²')}</li><li><b>Distancia entre puntos:</b> ${R('(x₂ − x₁)² + (y₂ − y₁)²')}</li><li><b>Punto medio:</b> (${F('x₁ + x₂','2')}, ${F('y₁ + y₂','2')})</li></ul>`,
   ej:[
    {e:"A(2, 1) y B(8, 9): vector AB, distancia y punto medio",s:["AB = (8 − 2, 9 − 1) = (6, 8)","Distancia: √<span class=\"rad\">36 + 64</span> = 10","Punto medio: (5, 5)"],r:"(6, 8), 10 y (5, 5)"}
   ]},
  {t:"Traslación",
   body:`<p>Mover una figura sin girarla, según un vector (a, b): <b>(x, y) → (x + a, y + b)</b>. Todos los puntos se mueven igual.</p>
   <p>Para encontrar el vector que lleva P a P', calcula P' − P.</p>`,
   ej:[
    {e:"Traslada A(−2, 4) según el vector (5, −1)",s:["(−2 + 5, 4 + (−1))"],r:"(3, 3)"},
    {e:"¿Qué vector traslada P(4, −1) a P'(1, 3)?",s:["P' − P = (1 − 4, 3 − (−1))"],r:"(−3, 4)"}
   ]},
  {t:"Reflexión (simetría axial y central)",
   body:`<p>La figura se refleja como en un espejo respecto a una recta (eje de simetría). Cada punto y su imagen quedan a la misma distancia del eje.</p>
   <ul class="steps"><li><b>Eje X:</b> (x, y) → (x, −y). Cambia el signo de la y</li><li><b>Eje Y:</b> (x, y) → (−x, y). Cambia el signo de la x</li><li><b>Recta y = x:</b> (x, y) → (y, x). Se intercambian</li><li><b>Respecto al origen (simetría central):</b> (x, y) → (−x, −y)</li></ul>`,
   ej:[
    {e:"Refleja (−4, 5) respecto al eje X, al eje Y y al origen",s:["Eje X: (−4, −5)","Eje Y: (4, 5)","Origen: (4, −5)"],r:"(−4, −5), (4, 5) y (4, −5)"}
   ]},
  {t:"Rotación",
   body:`<p>Girar la figura en torno a un punto. <b>El sentido positivo es antihorario</b> (contrario al reloj). Si no te dicen el sentido, es antihorario.</p>
   <p class="key">Rotaciones en torno al origen:</p>
   <ul class="steps"><li>90° antihorario: (x, y) → (−y, x)</li><li>180°: (x, y) → (−x, −y), igual a la simetría central</li><li>270° antihorario = 90° horario: (x, y) → (y, −x)</li></ul>
   <p><b>En torno a otro punto C:</b> resta C al punto, rota con la regla y vuelve a sumar C.</p>`,
   ej:[
    {e:"Rota P(4, 1) en 90° antihorario respecto al origen",s:["(x, y) → (−y, x)","(4, 1) → (−1, 4)"],r:"(−1, 4)"},
    {e:"Rota P(6, 3) en 90° antihorario en torno a C(2, 3)",s:["P − C = (4, 0)","Rotar: (4, 0) → (0, 4)","Sumar C: (0 + 2, 4 + 3)"],r:"(2, 7)"}
   ]},
  {t:"Composición y propiedades",
   body:`<p>Las isometrías conservan forma, tamaño, ángulos y distancias: la figura no se deforma.</p>
   <p><b>Composición:</b> aplicar una transformación tras otra. Hazlas en orden, una a la vez. Dos resultados útiles:</p>
   <ul class="steps"><li>Reflejar en el eje X y luego en el eje Y equivale a una rotación de 180° en torno al origen</li><li>Dos reflexiones en ejes paralelos equivalen a una traslación</li></ul>`,
   ej:[
    {e:"Refleja (−2, 5) en el eje X y luego en el eje Y",s:["Eje X: (−2, −5)","Eje Y: (2, −5)"],r:"(2, −5), igual que rotar 180°"}
   ]}
 ],
 formulas:[
  [`Traslación por (a, b): (x, y) → (x + a, y + b)`,""],
  [`Reflexión eje X: (x, −y) · eje Y: (−x, y) · origen: (−x, −y)`,""],
  [`Rotación en el origen: 90° → (−y, x) · 180° → (−x, −y) · 270° → (y, −x)`,"sentido antihorario"],
  [`Distancia: ${R('Δx² + Δy²')} · punto medio: promedio de coordenadas`,""]
 ],
 truco:"Dibuja el punto en la pizarra y gira la hoja con la mano. Rotar 180° es lo mismo que reflejar respecto al origen.",
 errores:[
  {bad:"(2, 3) rotado 90° → (3, −2)",good:"(−3, 2)",why:"(3, −2) es el giro horario. Sin indicación, el giro es antihorario."},
  {bad:"Vector de A a B = A − B",good:"B − A",why:"Siempre final menos inicial."}
 ],
 qs:[
  {lvl:1,st:"Traslación",p:`El punto A(4, −1) se traslada según el vector v = (−6, 3). ¿Cuáles son las coordenadas del punto trasladado?`,o:["(−2, 2)","(10, −4)","(−2, −4)","(2, −2)"],
   ex:`(4 + (−6), −1 + 3) = <b>(−2, 2)</b>. (10, −4) resta el vector en vez de sumarlo.`},
  {lvl:1,st:"Reflexión",p:`¿Cuál es la imagen del punto (3, −2) al reflejarlo respecto al eje Y?`,o:["(−3, −2)","(3, 2)","(−3, 2)","(−2, 3)"],
   ex:`Respecto al eje Y cambia el signo de la x: <b>(−3, −2)</b>. (3, 2) sería respecto al eje X.`},
  {lvl:1,st:"Rotación",p:`¿Cuál es la imagen del punto (3, 1) al rotarlo en 90° en sentido antihorario respecto al origen?`,o:["(−1, 3)","(1, −3)","(−3, −1)","(3, −1)"],
   ex:`(x, y) → (−y, x): (3, 1) → <b>(−1, 3)</b>. (1, −3) es el giro horario.`},
  {lvl:2,st:"Composición",p:`El punto B(−2, 5) se refleja respecto al eje Y y luego el resultado se rota 180° respecto al origen. ¿Cuáles son las coordenadas finales?`,o:["(−2, −5)","(2, 5)","(2, −5)","(5, −2)"],
   ex:`Reflexión en el eje Y: (2, 5). Rotación de 180°: <b>(−2, −5)</b>.`},
  {lvl:2,st:"Vector de traslación",p:`¿Qué vector traslada el punto P(2, 5) al punto P'(−1, 7)?`,o:["(−3, 2)","(3, −2)","(1, 12)","(−1, 2)"],
   ex:`P' − P = (−1 − 2, 7 − 5) = <b>(−3, 2)</b>. (3, −2) es P − P', el sentido contrario.`},
  {lvl:2,st:"Distancia",p:`¿Cuál es la distancia entre los puntos A(−1, 2) y B(5, 10)?`,o:["10","14",R('52'),"8"],
   ex:`Δx = 6, Δy = 8 → ${R('36 + 64')} = ${R('100')} = <b>10</b>. 14 sale de sumar 6 + 8 sin Pitágoras.`},
  {lvl:2,st:"Punto medio",p:`¿Cuál es el punto medio del segmento con extremos A(−4, 3) y B(6, −5)?`,o:["(1, −1)","(5, −4)","(2, −2)","(−5, 4)"],
   ex:`(${F('−4 + 6','2')}, ${F('3 + (−5)','2')}) = <b>(1, −1)</b>. (2, −2) olvida dividir por 2.`},
  {lvl:3,st:"Rotación en torno a un punto",p:`El punto P(5, 1) se rota en 90°, en sentido antihorario, en torno al punto C(2, 1). ¿Cuáles son las coordenadas de la imagen?`,o:["(2, 4)","(−1, 5)","(2, −2)","(5, 4)"],
   ex:`P − C = (3, 0). Rotando 90°: (0, 3). Sumando C: <b>(2, 4)</b>. (−1, 5) es la rotación en torno al origen; (2, −2) es el giro horario.`},
  {lvl:3,st:"Análisis de error",keep:true,a:1,p:`Para rotar P(4, 2) en 270° antihorario respecto al origen, Camila hizo:<br>Paso 1: 270° antihorario equivale a 90° horario.<br>Paso 2: la regla de 90° horario es (x, y) → (−y, x).<br>Paso 3: P' = (−2, 4).<br>¿En qué paso está el <b>primer</b> error?`,o:["Paso 1","Paso 2","Paso 3","No hay error"],
   ex:`El paso 1 es correcto. En el <b>paso 2</b> usó la regla de 90° antihorario. La regla de 90° horario es (x, y) → (y, −x), y el resultado correcto es (2, −4).`},
  {lvl:3,st:"Composición",p:`Un triángulo se refleja respecto al eje X y la imagen se refleja respecto al eje Y. ¿Qué transformación única produce el mismo resultado?`,o:["Una rotación de 180° respecto al origen","Una traslación","Una reflexión respecto a la recta y = x","Una rotación de 90° respecto al origen"],
   ex:`(x, y) → (x, −y) → (−x, −y), que es la regla de la <b>rotación de 180°</b> respecto al origen.`}
 ]}
);
})();
