/* Eje Números: temas 1 a 3. En cada pregunta la alternativa correcta va primero (o[0]) y la página las desordena; con keep:true el orden se respeta y "a" marca la correcta. */
window.TEMAS = window.TEMAS || [];
window.TEMAS.push(
{id:"enteros",eje:"N",n:1,name:"Enteros, fracciones y decimales",inv:8,range:"7–9",mid:8,level:"siempre",book:"Moraleja cap. 1 y 2 · pág. 19 y 47",
 intro:`Es la base de toda la prueba y el tema que más se repite: entre 7 y 9 preguntas. Casi todas se ganan con dos cosas: respetar el orden de las operaciones y operar fracciones sin errores de signo.`,
 partes:[
  {t:"Signos y orden de las operaciones",
   body:`<p><b>Sumar enteros.</b> Si tienen el mismo signo, sumas y conservas el signo: −3 + (−5) = −8. Si tienen distinto signo, restas y queda el signo del que tiene mayor valor absoluto: −9 + 4 = −5.</p>
   <p><b>Restar un negativo es sumar:</b> 5 − (−3) = 5 + 3 = 8.</p>
   <p><b>Multiplicar y dividir:</b> signos iguales dan positivo, signos distintos dan negativo. (−4)·(−2) = 8 y (−12) ÷ 3 = −4.</p>
   <p><b>Valor absoluto:</b> la distancia al cero, siempre positiva o cero. |−7| = 7 y |7| = 7.</p>
   <p class="key"><b>Orden de las operaciones (siempre):</b></p>
   <ol class="steps"><li>Paréntesis (de adentro hacia afuera)</li><li>Potencias</li><li>Multiplicaciones y divisiones, de izquierda a derecha</li><li>Sumas y restas, de izquierda a derecha</li></ol>
   <p>Cuidado con las potencias: en −3² el menos está <b>fuera</b> de la potencia, así que −3² = −9. En cambio (−3)² = 9.</p>`,
   ej:[
    {e:"Calcula −8 + 3 − (−5)",s:["Restar −5 es sumar 5: −8 + 3 + 5","De izquierda a derecha: −8 + 3 = −5; −5 + 5 = 0"],r:"0"},
    {e:"Calcula 20 − 3 · (2 − 6)² ÷ 4",s:["Paréntesis: 2 − 6 = −4","Potencia: (−4)² = 16","Multiplicación y división de izquierda a derecha: 3 · 16 = 48; 48 ÷ 4 = 12","Resta: 20 − 12 = 8"],r:"8"},
    {e:"Calcula (−2)³ − (−3)² + |−4|",s:["(−2)³ = −8 (exponente impar, queda negativo)","(−3)² = 9","|−4| = 4","−8 − 9 + 4 = −13"],r:"−13"}
   ]},
  {t:"Fracciones: simplificar y operar",
   body:`<p>Una fracción ${F('a','b')} significa: divido en b partes iguales y tomo a. Puedes <b>simplificar</b> dividiendo arriba y abajo por el mismo número (${F('12','18')} = ${F('2','3')}) y <b>amplificar</b> multiplicando arriba y abajo.</p>
   <p><b>Número mixto a fracción:</b> 2 ${F('1','3')} = ${F('2·3 + 1','3')} = ${F('7','3')}.</p>
   <p><b>Sumar y restar:</b> necesitas el mismo denominador. Busca el mínimo común múltiplo (mcm) de los denominadores, amplifica y suma los numeradores.</p>
   <p><b>Multiplicar:</b> arriba con arriba y abajo con abajo. Simplifica cruzado antes para trabajar con números chicos.</p>
   <p><b>Dividir:</b> la primera se queda igual y la segunda se da vuelta; luego multiplicas.</p>
   <p><b>Fracción de una cantidad:</b> los ${F('3','5')} de 40 son 40 ÷ 5 · 3 = 24.</p>`,
   ej:[
    {e:`Calcula ${F('3','4')} − ${F('5','6')}`,s:["mcm(4, 6) = 12",`${F('3','4')} = ${F('9','12')} y ${F('5','6')} = ${F('10','12')}`,`${F('9 − 10','12')} = ${F('−1','12')}`],r:F('−1','12')},
    {e:`Calcula 2 ${F('1','2')} + 1 ${F('1','3')}`,s:[`Pasa a fracción: ${F('5','2')} + ${F('4','3')}`,`mcm = 6: ${F('15','6')} + ${F('8','6')}`],r:F('23','6')},
    {e:`Calcula (${F('2','3')} · ${F('9','4')}) ÷ ${F('3','2')}`,s:[`Simplifica cruzado: ${F('2','3')} · ${F('9','4')} = ${F('1','1')} · ${F('3','2')} = ${F('3','2')}`,`Dividir es multiplicar por el inverso: ${F('3','2')} · ${F('2','3')}`],r:"1"}
   ]},
  {t:"Decimales: pasar a fracción",
   body:`<p><b>Decimal finito:</b> se escribe sobre 10, 100, 1000… según la cantidad de decimales. 0,25 = ${F('25','100')} = ${F('1','4')}.</p>
   <p><b>Periódico</b> (todo se repite después de la coma): la parte que se repite sobre tantos 9 como cifras tenga. 0,${OV('45')} = ${F('45','99')} = ${F('5','11')}.</p>
   <p><b>Semiperiódico</b> (hay cifras que no se repiten antes del período): arriba va el número completo sin coma menos la parte que no se repite; abajo, un 9 por cada cifra del período y un 0 por cada cifra decimal que no se repite.</p>
   <p>Con parte entera funciona igual: 1,${OV('2')} = ${F('12 − 1','9')} = ${F('11','9')}.</p>`,
   ej:[
    {e:`Escribe 0,${OV('45')} como fracción`,s:[`Se repiten dos cifras: ${F('45','99')}`,"Simplifica por 9"],r:F('5','11')},
    {e:`Escribe 0,2${OV('3')} como fracción`,s:["Número completo sin coma: 23. Parte que no se repite: 2",`Una cifra periódica (un 9) y una no periódica (un 0): ${F('23 − 2','90')} = ${F('21','90')}`,"Simplifica por 3"],r:F('7','30')}
   ]},
  {t:"Ordenar y aproximar",
   body:`<p><b>Comparar fracciones:</b> pásalas a decimal con 2 o 3 cifras, o usa multiplicación cruzada: para comparar ${F('a','b')} con ${F('c','d')} (denominadores positivos), compara a·d con b·c.</p>
   <p><b>Negativos:</b> el que está más lejos del cero es el menor. −5 &lt; −2.</p>
   <p><b>Redondear</b> a cierta cifra: mira la cifra siguiente; si es 5 o más, la cifra sube en 1. <b>Truncar:</b> se corta sin mirar nada.</p>`,
   ej:[
    {e:`Ordena de menor a mayor: ${F('3','5')}, ${F('2','3')} y 0,62`,s:[`${F('3','5')} = 0,6`,`${F('2','3')} = 0,666…`,"0,6 &lt; 0,62 &lt; 0,666…"],r:`${F('3','5')} &lt; 0,62 &lt; ${F('2','3')}`},
    {e:"Redondea y trunca 3,4762 a la centésima",s:["La centésima es el 7; la cifra siguiente es 6 (≥ 5), así que sube: 3,48","Truncar: se corta en la centésima: 3,47"],r:"3,48 y 3,47"}
   ]}
 ],
 formulas:[
  [`${F('a','b')} + ${F('c','d')} = ${F('ad + bc','bd')}`,"suma con distinto denominador"],
  [`${F('a','b')} ÷ ${F('c','d')} = ${F('a','b')} · ${F('d','c')}`,"dividir = multiplicar por el inverso"],
  [`0,${OV('ab')} = ${F('ab','99')} &nbsp;·&nbsp; 0,a${OV('b')} = ${F('ab − a','90')}`,"periódico y semiperiódico"],
  [`−3² = −9 &nbsp;·&nbsp; (−3)² = 9`,""]
 ],
 truco:"Para ordenar fracciones, pásalas a decimal con 2 o 3 cifras. Es más rápido que buscar el mcm.",
 errores:[
  {bad:"−3² = 9",good:"−3² = −9",why:"El menos queda fuera de la potencia. Solo (−3)² da 9."},
  {bad:"5 − (−3) = 2",good:"5 − (−3) = 8",why:"Restar un negativo es sumar."}
 ],
 qs:[
  {lvl:1,st:"Cálculo directo",p:`¿Cuál es el valor de −6 + 4 · (−2) − (−10)?`,o:["−4","−24","−14","8"],
   ex:`Primero la multiplicación: 4·(−2) = −8. Restar −10 es sumar 10. Entonces −6 − 8 + 10 = <b>−4</b>. Si te dio −24, restaste el 10 en vez de sumarlo.`},
  {lvl:1,st:"Fracción de una cantidad",p:`En un curso de 60 estudiantes, los ${F('3','4')} aprobaron una prueba. ¿Cuántos estudiantes reprobaron?`,o:["15","45","20","12"],
   ex:`Aprobaron 60 ÷ 4 · 3 = 45. Reprobaron 60 − 45 = <b>15</b>. Ojo: 45 es la cantidad de aprobados, no lo que preguntan.`},
  {lvl:1,st:"Decimal a fracción",p:`¿Cuál fracción es igual a 0,${OV('36')}?`,o:[F('4','11'),F('36','100'),F('9','25'),F('36','90')],
   ex:`Dos cifras se repiten: ${F('36','99')}. Simplificando por 9: <b>${F('4','11')}</b>. ${F('36','100')} sería 0,36 sin período.`},
  {lvl:2,st:"Potencias y signos",p:`¿Cuál es el valor de (−2)³ − (−3)² + |−4|?`,o:["−13","5","−21","13"],
   ex:`(−2)³ = −8, (−3)² = 9 y |−4| = 4. Entonces −8 − 9 + 4 = <b>−13</b>.`},
  {lvl:2,st:"Operatoria con fracciones",p:`¿Cuál es el resultado de (${F('1','2')} − ${F('1','3')}) ÷ ${F('5','6')}?`,o:[F('1','5'),F('5','36'),"5",F('1','36')],
   ex:`Paréntesis: ${F('3','6')} − ${F('2','6')} = ${F('1','6')}. Dividir: ${F('1','6')} · ${F('6','5')} = <b>${F('1','5')}</b>. ${F('5','36')} sale de multiplicar en vez de dividir.`},
  {lvl:2,st:"Orden",p:`Sean a = −0,5; b = −${F('2','3')} y c = −0,${OV('4')}. ¿Cuál es el orden correcto?`,o:["b &lt; a &lt; c","a &lt; b &lt; c","c &lt; a &lt; b","b &lt; c &lt; a"],
   ex:`En decimal: a = −0,5; b = −0,666…; c = −0,444… El más lejano del cero es el menor: <b>b &lt; a &lt; c</b>.`},
  {lvl:3,st:"Análisis de error",keep:true,a:2,p:`Sofía calculó 12 − 4 · 2 + 6 ÷ 3 así:<br>Paso 1: 12 − 8 + 6 ÷ 3<br>Paso 2: 4 + 6 ÷ 3<br>Paso 3: 10 ÷ 3<br>Paso 4: ${F('10','3')}<br>¿En qué paso cometió el <b>primer</b> error?`,o:["Paso 1","Paso 2","Paso 3","Paso 4"],
   ex:`Hasta el paso 2 va bien. En el paso 3 sumó 4 + 6 antes de dividir, pero la división va primero: 4 + 6 ÷ 3 = 4 + 2 = 6. El error está en el <b>paso 3</b>.`},
  {lvl:3,st:"Contexto cotidiano",p:`Una botella contiene ${F('3','4')} de litro de jugo. ¿Cuántos vasos de ${F('1','8')} de litro se pueden llenar completamente?`,o:["6",F('3','32'),"8","24"],
   ex:`Hay que ver cuántas veces cabe ${F('1','8')} en ${F('3','4')}: ${F('3','4')} ÷ ${F('1','8')} = ${F('3','4')} · 8 = <b>6</b>.`},
  {lvl:3,st:"Planteamiento",p:`Un estanque está lleno hasta sus ${F('2','5')}. Se agregan 120 litros y queda lleno hasta sus ${F('4','5')}. ¿Cuál es la capacidad total del estanque?`,o:["300 L","150 L","240 L","600 L"],
   ex:`Los 120 L corresponden a ${F('4','5')} − ${F('2','5')} = ${F('2','5')} del estanque. Si ${F('2','5')} son 120 L, ${F('1','5')} son 60 L y el total es 5 · 60 = <b>300 L</b>.`},
  {lvl:3,st:"Aproximación",p:`Se redondea 2,96 a la décima y también se trunca 2,96 a la décima. ¿Cuál es la diferencia entre ambos resultados?`,o:["0,1","0","0,06","0,04"],
   ex:`Redondeo: la cifra siguiente a la décima es 6, entonces 2,9 sube a 3,0. Truncado: 2,9. Diferencia: 3,0 − 2,9 = <b>0,1</b>.`}
 ]},

{id:"porcentaje",eje:"N",n:2,name:"Porcentaje",inv:6,range:"5–6",mid:5.5,level:"siempre",book:"Moraleja cap. 3 · pág. 73",
 intro:`Sale siempre, entre 5 y 6 preguntas, casi todas en contextos de compras, sueldos, encuestas y precios. Si dominas el "factor multiplicador", resuelves casi todas en una línea.`,
 partes:[
  {t:"Los tres tipos de cálculo",
   body:`<p>Un porcentaje es una fracción de 100: 35% = ${F('35','100')} = 0,35. Todas las preguntas básicas son de uno de estos tres tipos:</p>
   <ol class="steps"><li><b>Calcular el x% de N:</b> ${F('x','100')} · N</li><li><b>¿Qué porcentaje es A de B?:</b> ${F('A','B')} · 100</li><li><b>Encontrar el total si sé que el x% vale A:</b> total = ${F('A · 100','x')}</li></ol>
   <p class="key"><b>Atajos sin calculadora:</b> 10% = dividir por 10; 5% = la mitad del 10%; 1% = dividir por 100; 25% = un cuarto; 50% = la mitad; 20% = un quinto.</p>`,
   ej:[
    {e:"Calcula el 45% de 120",s:["10% de 120 = 12, entonces 40% = 48","5% = la mitad del 10% = 6","45% = 48 + 6"],r:"54"},
    {e:"¿Qué porcentaje es 27 de 90?",s:["<span class=\"fr\"><span>27</span><span>90</span></span> = <span class=\"fr\"><span>3</span><span>10</span></span>","<span class=\"fr\"><span>3</span><span>10</span></span> = 30%"],r:"30%"},
    {e:"El 12% de un número es 30. ¿Cuál es el número?",s:["Total = <span class=\"fr\"><span>30 · 100</span><span>12</span></span>","= 3.000 ÷ 12"],r:"250"}
   ]},
  {t:"Aumentos y descuentos: el factor multiplicador",
   body:`<p>En vez de calcular el porcentaje y después sumarlo o restarlo, multiplica directo por un <b>factor</b>:</p>
   <ul class="steps"><li>Aumentar p%: multiplica por (1 + ${F('p','100')}). Subir 20% → × 1,2. IVA 19% → × 1,19</li><li>Disminuir p%: multiplica por (1 − ${F('p','100')}). Bajar 15% → × 0,85</li></ul>
   <p><b>Precio original:</b> si conoces el precio final, divide por el factor. Si un precio con IVA es P, sin IVA es P ÷ 1,19. No sirve restar el 19% del precio final.</p>`,
   ej:[
    {e:"Unas zapatillas de $60.000 tienen 35% de descuento. ¿Precio final?",s:["Factor: 1 − 0,35 = 0,65","60.000 · 0,65"],r:"$39.000"},
    {e:"Un producto cuesta $59.500 con IVA (19%). ¿Cuánto cuesta sin IVA?",s:["Precio sin IVA · 1,19 = 59.500","59.500 ÷ 1,19","Comprobación: 50.000 · 1,19 = 59.500"],r:"$50.000"}
   ]},
  {t:"Cambios sucesivos y variación porcentual",
   body:`<p><b>Cambios uno después del otro se multiplican, nunca se suman.</b> Un descuento de 20% y luego otro de 10% no es 30%: es 0,8 · 0,9 = 0,72, o sea, pagas el 72% (un descuento total de 28%).</p>
   <p><b>Variación porcentual:</b> ${F('final − inicial','inicial')} · 100. Siempre se divide por el valor <b>inicial</b>.</p>
   <p><b>Porcentaje de un porcentaje:</b> el 20% del 50% es 0,2 · 0,5 = 0,1 = 10%.</p>`,
   ej:[
    {e:"Un precio sube 25% y luego baja 20%. ¿Qué pasó con el precio?",s:["Factores: 1,25 · 0,8","= 1,00"],r:"Volvió exactamente al precio original"},
    {e:"Una población bajó de 2.500 a 2.200 habitantes. ¿En qué porcentaje disminuyó?",s:["Disminución: 300","<span class=\"fr\"><span>300</span><span>2.500</span></span> = 0,12"],r:"12%"}
   ]},
  {t:"Comparar con porcentajes (preguntas trampa)",
   body:`<p><b>"A es 25% mayor que B" no significa que "B es 25% menor que A".</b> Si A = 1,25 · B, entonces B = A ÷ 1,25 = 0,8 · A, o sea, B es 20% menor que A. Cambia la base sobre la que calculas.</p>
   <p><b>Puntos porcentuales:</b> si algo pasa de 20% a 25%, subió <b>5 puntos porcentuales</b>, pero el aumento relativo fue ${F('5','20')} = 25%. La PAES usa esta diferencia en preguntas de "afirmación verdadera".</p>`,
   ej:[
    {e:"Un cuaderno cuesta $4.000 en la tienda B y es 60% más caro en la tienda A. ¿En qué porcentaje es más barato en B que en A?",s:["A = 4.000 · 1,6 = 6.400","Diferencia: 2.400, ahora sobre la base A","<span class=\"fr\"><span>2.400</span><span>6.400</span></span> = 0,375"],r:"En B es 37,5% más barato que en A"}
   ]}
 ],
 formulas:[
  [`x% de N = ${F('x','100')} · N`,""],
  [`Subir p% → · (1 + ${F('p','100')}) &nbsp;·&nbsp; Bajar p% → · (1 − ${F('p','100')})`,""],
  [`% de cambio = ${F('final − inicial','inicial')} · 100`,""],
  [`10% = ÷10 · 25% = ${F('1','4')} · 20% = ${F('1','5')} · 12,5% = ${F('1','8')}`,"atajos sin calculadora"]
 ],
 truco:"Subir 20% = ×1,2. Bajar 15% = ×0,85. Dos cambios seguidos: multiplica los factores.",
 errores:[
  {bad:"+20% y luego −20% = precio original",good:"1,2 · 0,8 = 0,96",why:"Terminas 4% más barato: el segundo 20% se calcula sobre un precio mayor."},
  {bad:"Precio sin IVA = precio con IVA · 0,81",good:"÷ 1,19",why:"El 19% se calculó sobre el precio sin IVA, no sobre el final."}
 ],
 qs:[
  {lvl:1,st:"Cálculo directo",p:`¿Cuánto es el 30% de 250?`,o:["75","7,5","83","220"],
   ex:`10% de 250 = 25, entonces 30% = 3 · 25 = <b>75</b>.`},
  {lvl:1,st:"¿Qué porcentaje es?",p:`¿Qué porcentaje es 12 de 48?`,o:["25%","4%","12%","36%"],
   ex:`${F('12','48')} = ${F('1','4')} = <b>25%</b>.`},
  {lvl:1,st:"Encontrar el total",p:`El 20% de un número es 36. ¿Cuál es el número?`,o:["180","7,2","56","720"],
   ex:`Si el 20% (un quinto) es 36, el total es 5 · 36 = <b>180</b>. 7,2 es el 20% de 36, que es otra cosa.`},
  {lvl:2,st:"Contexto cotidiano",p:`En un curso de 40 estudiantes, 14 llegan en bus. ¿Qué porcentaje del curso <b>no</b> llega en bus?`,o:["65%","35%","14%","74%"],
   ex:`No llegan en bus 40 − 14 = 26. ${F('26','40')} = ${F('65','100')} = <b>65%</b>. El 35% es el porcentaje que sí llega en bus.`},
  {lvl:2,st:"Descuentos sucesivos",p:`Un celular cuesta $250.000. Tiene un 20% de descuento y, sobre ese nuevo precio, un 10% de descuento adicional. ¿Cuál es el precio final?`,o:["$180.000","$175.000","$185.000","$200.000"],
   ex:`Los descuentos se multiplican: 250.000 · 0,8 · 0,9 = 250.000 · 0,72 = <b>$180.000</b>. $175.000 sale de sumar los descuentos como si fueran un 30%.`},
  {lvl:2,st:"Precio sin IVA",p:`El precio de un producto, con IVA de 19% incluido, es $23.800. ¿Cuál es su precio sin IVA?`,o:["$20.000","$19.278","$4.522","$28.322"],
   ex:`Precio sin IVA · 1,19 = 23.800 → 23.800 ÷ 1,19 = <b>$20.000</b>. Comprueba: 20.000 · 1,19 = 23.800. Restar el 19% de 23.800 da $19.278, que es incorrecto.`},
  {lvl:2,st:"Variación porcentual",p:`El precio de un litro de bencina pasó de $1.200 a $1.320. ¿En qué porcentaje aumentó?`,o:["10%","9,1%","12%","110%"],
   ex:`Aumento: 120. Se divide por el valor <b>inicial</b>: ${F('120','1.200')} = 0,1 = <b>10%</b>. Dividir por 1.320 da 9,1%, que es el error típico.`},
  {lvl:3,st:"Aumentos sucesivos",p:`Un sueldo aumenta 10% en enero y luego otro 10% en julio. ¿En qué porcentaje aumentó en total respecto del sueldo original?`,o:["21%","20%","11%","110%"],
   ex:`1,1 · 1,1 = 1,21, es decir, el sueldo final es el 121% del original: subió <b>21%</b>. El segundo 10% se calcula sobre un sueldo ya aumentado.`},
  {lvl:3,st:"Afirmación verdadera",p:`En la tienda A un producto es 25% más caro que en la tienda B. ¿Cuál afirmación es verdadera?`,o:["En B es 20% más barato que en A","En B es 25% más barato que en A","En B cuesta el 75% de lo que cuesta en A","En A cuesta el doble que en B"],
   ex:`Si B = 100, A = 125. La diferencia es 25 sobre una base de 125: ${F('25','125')} = 20%. Entonces <b>en B es 20% más barato que en A</b>. En B cuesta el 80% de A, no el 75%.`},
  {lvl:3,st:"Puntos porcentuales",p:`La aprobación de un candidato pasó de 40% a 50%. ¿Cuál afirmación es verdadera?`,o:["Aumentó 10 puntos porcentuales, lo que equivale a un aumento relativo de 25%","Aumentó exactamente un 10% respecto de su aprobación anterior","Aumentó un 50% respecto de su aprobación anterior","Aumentó un 20% respecto de su aprobación anterior"],
   ex:`La diferencia es 50 − 40 = 10 <b>puntos porcentuales</b>. El aumento relativo es ${F('10','40')} = 25%.`}
 ]},

{id:"potencias",eje:"N",n:3,name:"Potencias, raíces y crecimiento",inv:7,range:"5–7",mid:6,level:"siempre",book:"Moraleja cap. 7 · pág. 168",
 intro:`Entre 5 y 7 preguntas. Aquí entran las propiedades de potencias, las raíces, la notación científica y una novedad que salió dos veces en la última PAES: el crecimiento y decrecimiento exponencial.`,
 partes:[
  {t:"Qué es una potencia y los signos",
   body:`<p>aⁿ significa multiplicar a por sí mismo n veces: 2⁴ = 2·2·2·2 = 16. La base es a y el exponente es n.</p>
   <ul class="steps"><li><b>Base negativa con exponente par</b> → resultado positivo: (−2)⁴ = 16</li><li><b>Base negativa con exponente impar</b> → resultado negativo: (−2)³ = −8</li><li><b>Sin paréntesis</b> el signo no se eleva: −2⁴ = −16</li><li><b>Exponente cero:</b> a⁰ = 1 (si a ≠ 0)</li><li><b>Exponente negativo:</b> da vuelta la base. 3⁻² = ${F('1','3²')} = ${F('1','9')} y (${F('2','3')})⁻² = (${F('3','2')})² = ${F('9','4')}</li></ul>`,
   ej:[
    {e:"Calcula (−2)⁴, −2⁴ y (−2)³",s:["(−2)⁴ = 16 (par)","−2⁴ = −(2⁴) = −16","(−2)³ = −8 (impar)"],r:"16, −16 y −8"},
    {e:`Calcula (${F('2','3')})⁻²`,s:[`Exponente negativo: da vuelta la fracción → (${F('3','2')})²`,`Eleva arriba y abajo: ${F('9','4')}`],r:F('9','4')}
   ]},
  {t:"Propiedades para operar",
   body:`<ul class="steps"><li><b>Igual base, multiplicación:</b> se suman los exponentes. aᵐ · aⁿ = aᵐ⁺ⁿ</li><li><b>Igual base, división:</b> se restan. aᵐ ÷ aⁿ = aᵐ⁻ⁿ</li><li><b>Potencia de potencia:</b> se multiplican. (aᵐ)ⁿ = aᵐ·ⁿ</li><li><b>Igual exponente:</b> se multiplican las bases. aⁿ · bⁿ = (a·b)ⁿ</li></ul>
   <p>Si las bases son distintas, intenta escribirlas con la misma base usando primos: 4 = 2², 8 = 2³, 9 = 3², 27 = 3³, 25 = 5², 125 = 5³.</p>
   <p><b>Notación científica:</b> a · 10ⁿ con 1 ≤ a &lt; 10. 45.000 = 4,5 · 10⁴ y 0,00045 = 4,5 · 10⁻⁴. Para multiplicar, multiplicas los números y sumas los exponentes de 10.</p>`,
   ej:[
    {e:"Calcula 9² · 3⁵ ÷ 27²",s:["Todo en base 3: (3²)² · 3⁵ ÷ (3³)²","= 3⁴ · 3⁵ ÷ 3⁶","= 3⁴⁺⁵⁻⁶ = 3³"],r:"27"},
    {e:"Calcula 6³ ÷ 3³",s:["Igual exponente: (6 ÷ 3)³","= 2³"],r:"8"},
    {e:"Calcula (3 · 10⁵) · (2 · 10⁻²)",s:["3 · 2 = 6","10⁵ · 10⁻² = 10³"],r:"6 · 10³"}
   ]},
  {t:"Raíces",
   body:`<p>ⁿ√a es el número que elevado a n da a. ${R('49')} = 7 porque 7² = 49; ∛8 = 2 porque 2³ = 8.</p>
   <ul class="steps"><li><b>Raíz como potencia:</b> a<sup>m/n</sup> = ⁿ√aᵐ. Por ejemplo, 8<sup>2/3</sup> = (∛8)² = 4</li><li><b>Multiplicar y dividir:</b> ${R('a')} · ${R('b')} = ${R('ab')}</li><li><b>Simplificar:</b> saca el cuadrado perfecto más grande. ${R('72')} = ${R('36 · 2')} = 6${R('2')}</li><li><b>Sumar:</b> solo raíces iguales, como términos semejantes: 3${R('2')} + 5${R('2')} = 8${R('2')}</li><li><b>Racionalizar:</b> ${F('3',R('3'))} = ${F(`3${R('3')}`,'3')} = ${R('3')}</li><li>Raíz cuadrada de un negativo no es un número real; raíz cúbica sí: ∛−8 = −2</li></ul>`,
   ej:[
    {e:`Simplifica ${R('72')}`,s:["72 = 36 · 2 y 36 es cuadrado perfecto",`${R('36')} · ${R('2')}`],r:`6${R('2')}`},
    {e:`Calcula ${R('50')} + ${R('18')} − ${R('8')}`,s:[`${R('50')} = 5${R('2')}; ${R('18')} = 3${R('2')}; ${R('8')} = 2${R('2')}`,"5 + 3 − 2 = 6"],r:`6${R('2')}`}
   ]},
  {t:"Crecimiento y decrecimiento exponencial",
   body:`<p>Cuando algo se multiplica por el mismo número cada cierto tiempo, se modela con <b>C · rᵗ</b>:</p>
   <ul class="steps"><li>C = valor inicial</li><li>r = factor: se duplica → 2; se triplica → 3; crece 10% → 1,1; pierde 20% → 0,8; se reduce a la mitad → ${F('1','2')}</li><li>t = cuántas veces ocurre el cambio (no siempre es el tiempo: si se duplica cada 3 horas, en 12 horas t = 4)</li></ul>`,
   ej:[
    {e:"500 bacterias se duplican cada hora. ¿Cuántas hay después de 6 horas?",s:["C = 500, r = 2, t = 6","500 · 2⁶ = 500 · 64"],r:"32.000 bacterias"},
    {e:"Un auto vale $8.000.000 y pierde 10% de su valor cada año. ¿Cuánto vale en 3 años?",s:["Factor: 0,9","8.000.000 · 0,9³ = 8.000.000 · 0,729"],r:"$5.832.000"}
   ]}
 ],
 formulas:[
  [`aᵐ · aⁿ = aᵐ⁺ⁿ &nbsp;·&nbsp; aᵐ ÷ aⁿ = aᵐ⁻ⁿ &nbsp;·&nbsp; (aᵐ)ⁿ = aᵐ·ⁿ`,""],
  [`a⁰ = 1 &nbsp;·&nbsp; a⁻ⁿ = ${F('1','aⁿ')} &nbsp;·&nbsp; (${F('a','b')})⁻ⁿ = (${F('b','a')})ⁿ`,""],
  [`a<sup>m/n</sup> = ⁿ√aᵐ &nbsp;·&nbsp; ${R('a · b')} = ${R('a')} · ${R('b')}`,""],
  [`Crecimiento: C · rᵗ`,"C inicial, r factor, t cantidad de cambios"]
 ],
 truco:"Descompón en primos para igualar bases: 8 = 2³, 27 = 3³, 32 = 2⁵, 125 = 5³.",
 errores:[
  {bad:`${R('9 + 16')} = 3 + 4`,good:`${R('25')} = 5`,why:"La raíz se reparte en multiplicaciones, nunca en sumas."},
  {bad:"2³ · 2⁴ = 4⁷",good:"2⁷",why:"Con igual base, la base se mantiene y solo se suman los exponentes."}
 ],
 qs:[
  {lvl:1,st:"Signos",p:`¿Cuál es el valor de (−3)² − 3²?`,o:["0","18","−18","12"],
   ex:`(−3)² = 9 y 3² = 9. Entonces 9 − 9 = <b>0</b>.`},
  {lvl:1,st:"Exponente negativo",p:`¿Cuál es el valor de 2⁻³?`,o:[F('1','8'),"−8","−6",F('−1','8')],
   ex:`El exponente negativo da vuelta la base, no cambia el signo: 2⁻³ = ${F('1','2³')} = <b>${F('1','8')}</b>.`},
  {lvl:1,st:"Cálculo directo",p:`¿Cuál es el valor de (${F('1','2')})⁻³ + 4<sup>1/2</sup>?`,o:["10","6",F('17','8'),"−6"],
   ex:`(${F('1','2')})⁻³ = 2³ = 8 y 4<sup>1/2</sup> = ${R('4')} = 2. Suma: <b>10</b>. ${F('17','8')} sale de olvidar dar vuelta la fracción.`},
  {lvl:2,st:"Propiedades",p:`¿Cuál es el valor de ${F('2³ · 2⁻⁵','2⁻⁴')}?`,o:["4",F('1','4'),"2⁻¹²","16"],
   ex:`Arriba: 2³⁺⁽⁻⁵⁾ = 2⁻². Dividir: 2⁻² ÷ 2⁻⁴ = 2⁻²⁻⁽⁻⁴⁾ = 2² = <b>4</b>.`},
  {lvl:2,st:"Raíces",p:`¿Cuál es el resultado de ${R('50')} + ${R('18')} − ${R('8')}?`,o:[`6${R('2')}`,R('60'),`8${R('2')}`,`4${R('2')}`],
   ex:`${R('50')} = 5${R('2')}, ${R('18')} = 3${R('2')}, ${R('8')} = 2${R('2')}. Entonces 5 + 3 − 2 = 6 → <b>6${R('2')}</b>. ${R('60')} sale de sumar "por dentro", que no se puede.`},
  {lvl:2,st:"Notación científica",p:`¿Cuál es el resultado de 0,0003 · 2.000.000 en notación científica?`,o:["6 · 10²","6 · 10⁻²","6 · 10³","5 · 10²"],
   ex:`0,0003 = 3 · 10⁻⁴ y 2.000.000 = 2 · 10⁶. Multiplicando: 6 · 10⁻⁴⁺⁶ = <b>6 · 10²</b> = 600.`},
  {lvl:2,st:"Exponente fraccionario",p:`¿Cuál es el valor de 27<sup>2/3</sup>?`,o:["9","18","3","81"],
   ex:`27<sup>2/3</sup> = (∛27)² = 3² = <b>9</b>. 18 sale de multiplicar 27 · ${F('2','3')}, que no es lo mismo.`},
  {lvl:3,st:"Crecimiento exponencial",p:`Una población de bacterias se duplica cada 3 horas. Si al inicio hay 500 bacterias, ¿cuántas habrá después de 12 horas?`,o:["8.000","2.000","4.000","6.000"],
   ex:`En 12 horas hay 12 ÷ 3 = 4 duplicaciones: 500 · 2⁴ = 500 · 16 = <b>8.000</b>. 2.000 sale de multiplicar por 4 en vez de por 2⁴.`},
  {lvl:3,st:"Decrecimiento exponencial",p:`Un auto se desvaloriza 20% cada año. Si hoy vale $10.000.000, ¿cuánto valdrá en 2 años?`,o:["$6.400.000","$6.000.000","$8.000.000","$9.600.000"],
   ex:`Cada año se multiplica por 0,8: 10.000.000 · 0,8 · 0,8 = 10.000.000 · 0,64 = <b>$6.400.000</b>. $6.000.000 sale de restar 40% de una vez.`},
  {lvl:3,st:"Análisis de error",keep:true,a:0,p:`Andrés calculó (2³)² · 2⁻⁴ así:<br>Paso 1: 2⁵ · 2⁻⁴<br>Paso 2: 2¹<br>Paso 3: 2<br>¿En qué paso está el <b>primer</b> error?`,o:["Paso 1","Paso 2","Paso 3","No hay error"],
   ex:`En una potencia de potencia los exponentes se <b>multiplican</b>: (2³)² = 2⁶, no 2⁵. El error está en el <b>paso 1</b>. Lo correcto es 2⁶ · 2⁻⁴ = 2² = 4.`}
 ]}
);
