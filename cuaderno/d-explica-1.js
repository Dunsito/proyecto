/* Explicaciones completas por parte (reemplazan el texto corto de cada parte). Ejes Números y Álgebra.
   ST = subtítulo dentro de la parte; EX = ejemplo con números justo debajo de la regla. */
window.EXPLICA = window.EXPLICA || {};
Object.assign(window.EXPLICA, {

enteros:[
`<p>Los <b>números enteros</b> son los positivos (1, 2, 3…), los negativos (−1, −2, −3…) y el cero. En la recta numérica, mientras más a la derecha está un número, más grande es.</p>
${EX(`−5 &lt; −2, porque −5 está más a la izquierda. Piensa en temperaturas: −5 °C es más frío que −2 °C.`)}
${ST("Sumar enteros")}
<p><b>Mismo signo:</b> sumas los números y conservas el signo.</p>
${EX(`−3 + (−5): los dos son negativos, sumo 3 + 5 = 8 y dejo el signo menos → <b>−8</b>. Es como deber $3 y luego deber $5: debes $8.`)}
<p><b>Distinto signo:</b> restas el mayor menos el menor (sin mirar el signo) y pones el signo del que "pesa más".</p>
${EX(`−9 + 4: 9 − 4 = 5, y gana el signo del 9 → <b>−5</b>. Debes $9, pagas $4: sigues debiendo $5.`)}
${ST("Restar enteros")}
<p>Restar es sumar el opuesto: cambia la resta por suma y cambia el signo del segundo número.</p>
${EX(`5 − (−3) = 5 + 3 = <b>8</b> · −2 − 6 = −2 + (−6) = <b>−8</b>`)}
${ST("Multiplicar y dividir")}
<p>Multiplica o divide los números y luego decide el signo: <b>signos iguales dan positivo, signos distintos dan negativo</b>. Si hay varios factores, cuenta los negativos: cantidad par → positivo; impar → negativo.</p>
${EX(`(−4)·(−2) = <b>8</b> · (−12) ÷ 3 = <b>−4</b> · (−2)·3·(−1) = <b>6</b> (dos negativos, cantidad par)`)}
${ST("Valor absoluto")}
<p>Es la distancia al cero, así que nunca es negativo. Se escribe entre barras.</p>
${EX(`|−7| = 7 · |7| = 7 · |3 − 10| = |−7| = 7`)}
${ST("Orden de las operaciones")}
<ol class="steps"><li>Paréntesis, de adentro hacia afuera</li><li>Potencias</li><li>Multiplicaciones y divisiones, de izquierda a derecha</li><li>Sumas y restas, de izquierda a derecha</li></ol>
${EX(`2 + 3 · 4 = 2 + 12 = <b>14</b> (no 20, porque la multiplicación va primero) · 18 ÷ 3 · 2 = 6 · 2 = <b>12</b> (de izquierda a derecha; no es 18 ÷ 6)`)}
<p class="key">El signo menos sin paréntesis no se eleva: −3² = −(3·3) = −9. Con paréntesis sí: (−3)² = (−3)·(−3) = 9.</p>`,

`<p>Una fracción ${F('a','b')} significa: divido el entero en <b>b</b> partes iguales (denominador) y tomo <b>a</b> de ellas (numerador).</p>
${EX(`${F('3','4')} de una pizza: la cortas en 4 trozos iguales y te comes 3.`)}
${ST("Fracciones equivalentes")}
<p><b>Simplificar</b> es dividir arriba y abajo por el mismo número; <b>amplificar</b> es multiplicar arriba y abajo. La fracción vale lo mismo.</p>
${EX(`${F('12','18')}: divido ambos por 6 → ${F('2','3')} · ${F('2','3')}: multiplico ambos por 4 → ${F('8','12')}`)}
${ST("Números mixtos")}
<p>Una fracción impropia (numerador mayor) se puede escribir como entero + fracción, y al revés.</p>
${EX(`${F('7','3')}: 7 ÷ 3 = 2 y sobra 1 → 2 ${F('1','3')} · Al revés: 2 ${F('1','3')} = ${F('2·3 + 1','3')} = ${F('7','3')}`)}
${ST("Sumar y restar")}
<p>Con <b>igual denominador</b>, sumas los numeradores y mantienes el denominador.</p>
${EX(`${F('2','7')} + ${F('3','7')} = ${F('5','7')}`)}
<p>Con <b>distinto denominador</b>, busca el mínimo común múltiplo (mcm): anota los múltiplos del denominador mayor hasta encontrar uno que también sea múltiplo del otro. Luego amplifica cada fracción a ese denominador.</p>
${EX(`${F('1','4')} + ${F('1','6')}: múltiplos de 6 → 6, 12. El 12 también es múltiplo de 4, así que mcm = 12. ${F('1','4')} = ${F('3','12')} y ${F('1','6')} = ${F('2','12')} → ${F('5','12')}`)}
${ST("Multiplicar")}
<p>Numerador por numerador y denominador por denominador. Conviene simplificar cruzado antes (un número de arriba con uno de abajo).</p>
${EX(`${F('2','3')} · ${F('5','7')} = ${F('10','21')} · ${F('4','9')} · ${F('3','8')}: el 4 con el 8 queda ${F('1','2')}; el 3 con el 9 queda ${F('1','3')} → ${F('1','6')}`)}
${ST("Dividir")}
<p>La primera fracción queda igual, la segunda se da vuelta y se multiplica.</p>
${EX(`${F('3','4')} ÷ ${F('2','5')} = ${F('3','4')} · ${F('5','2')} = ${F('15','8')}`)}
${ST("Fracción de una cantidad")}
<p>La palabra "de" significa multiplicar: divide la cantidad por el denominador y multiplica por el numerador.</p>
${EX(`Los ${F('3','5')} de 40 = 40 ÷ 5 · 3 = 8 · 3 = <b>24</b>`)}`,

`<p>Hay tres tipos de decimales: <b>finitos</b> (terminan: 0,75), <b>periódicos</b> (todo se repite desde la coma: 0,333… = 0,${OV('3')}) y <b>semiperiódicos</b> (algunas cifras no se repiten y después viene el período: 0,1666… = 0,1${OV('6')}). Todos se pueden escribir como fracción.</p>
${ST("Finito a fracción")}
<p>Escribe el número sin coma y abajo un 1 seguido de tantos ceros como decimales tenga. Luego simplifica.</p>
${EX(`0,75 = ${F('75','100')} = ${F('3','4')} · 1,2 = ${F('12','10')} = ${F('6','5')}`)}
${ST("Periódico a fracción")}
<p>Arriba va lo que se repite; abajo, un 9 por cada cifra que se repite. Funciona porque ${F('1','9')} = 0,111…</p>
${EX(`0,${OV('7')} = ${F('7','9')} · 0,${OV('45')} = ${F('45','99')} = ${F('5','11')}`)}
${ST("Semiperiódico a fracción")}
<ol class="steps"><li>Arriba: el número completo sin coma, <b>menos</b> la parte que no se repite</li><li>Abajo: un 9 por cada cifra que se repite, seguido de un 0 por cada cifra decimal que no se repite</li></ol>
${EX(`0,2${OV('3')}: número sin coma 23, parte que no se repite 2 → 23 − 2 = 21. Una cifra se repite (un 9) y una no (un 0) → 90. ${F('21','90')} = ${F('7','30')}. Compruébalo: 7 ÷ 30 = 0,2333…`)}
<p>Con parte entera funciona igual:</p>
${EX(`1,${OV('2')} = ${F('12 − 1','9')} = ${F('11','9')}`)}
${ST("Fracción a decimal")}
<p>Divide el numerador por el denominador.</p>
${EX(`${F('3','8')} = 3 ÷ 8 = 0,375`)}
${ST("Operar con decimales")}
<p>Para sumar y restar, alinea las comas. Para multiplicar, multiplica sin comas y al final pon tantos decimales como sumen los dos factores.</p>
${EX(`2,5 + 0,75 = 3,25 · 0,3 · 0,2: 3 · 2 = 6 y hay dos decimales en total → 0,06`)}`,

`${ST("Comparar fracciones")}
<p><b>Método 1, decimal:</b> divide y compara.</p>
${EX(`${F('3','5')} = 0,6 y ${F('2','3')} = 0,666… → ${F('3','5')} &lt; ${F('2','3')}`)}
<p><b>Método 2, multiplicación cruzada:</b> para comparar ${F('a','b')} con ${F('c','d')}, compara a·d con b·c. El lado con el producto mayor es la fracción mayor.</p>
${EX(`${F('3','5')} vs ${F('2','3')}: 3·3 = 9 y 5·2 = 10. Como 9 &lt; 10, ${F('3','5')} &lt; ${F('2','3')}`)}
<p><b>Mismo numerador:</b> la de denominador más grande es la menor (repartes entre más).</p>
${EX(`${F('1','3')} > ${F('1','5')}: un tercio de pizza es más que un quinto`)}
${ST("Negativos")}
<p>Entre negativos, el que tiene mayor valor absoluto es el menor.</p>
${EX(`−${F('1','2')} = −0,5 y −${F('1','3')} = −0,33… → −${F('1','2')} &lt; −${F('1','3')}`)}
<p>Entre dos fracciones distintas siempre hay otra: su promedio.</p>
${EX(`Entre ${F('1','2')} y 1 está ${F('3','4')}`)}
${ST("Redondear y truncar")}
<p><b>Redondear:</b> mira la cifra que sigue a la posición pedida. Si es 5 o más, la cifra sube en 1; si es menos de 5, queda igual. <b>Truncar:</b> cortas sin mirar nada.</p>
${EX(`3,4762 a la centésima: la cifra siguiente al 7 es 6 → <b>3,48</b>. Truncado a la centésima: <b>3,47</b>. Redondeado a la décima: 3,5`)}
<p><b>Por defecto</b> es aproximar hacia abajo y <b>por exceso</b> hacia arriba.</p>
${EX(`2,67 a la décima: por defecto 2,6; por exceso 2,7`)}`
],

porcentaje:[
`<p>Porcentaje significa "por cada 100". Decir 35% es decir 35 de cada 100, es decir ${F('35','100')} = 0,35.</p>
${ST("Pasar entre %, decimal y fracción")}
<p>De % a decimal, divide por 100. De decimal a %, multiplica por 100.</p>
${EX(`7% = 0,07 · 120% = 1,2 · 0,045 = 4,5% · ${F('3','8')} = 0,375 = 37,5%`)}
${ST("Tipo 1: calcular el x% de un número")}
<p>Multiplica el número por el porcentaje escrito en decimal.</p>
${EX(`35% de 80 = 0,35 · 80 = <b>28</b>. Sin calculadora: 10% de 80 = 8, entonces 30% = 24; 5% = 4; total 28`)}
${ST("Tipo 2: qué porcentaje es A de B")}
<p>Divide la parte por el total y multiplica por 100.</p>
${EX(`¿Qué % es 18 de 72? ${F('18','72')} = ${F('1','4')} = 0,25 → <b>25%</b>`)}
${ST("Tipo 3: encontrar el total")}
<p>Si sabes cuánto vale un porcentaje, el total es: valor · 100 ÷ porcentaje. También sirve la regla de tres.</p>
${EX(`El 15% de un número es 45. Regla de tres: 15% → 45 y 100% → x. Entonces x = ${F('45 · 100','15')} = <b>300</b>`)}
<p class="key"><b>Atajos:</b> 10% = dividir por 10 · 5% = mitad del 10% · 1% = dividir por 100 · 25% = un cuarto · 50% = la mitad · 20% = un quinto.</p>`,

`<p>En vez de calcular el porcentaje y después sumarlo o restarlo, multiplica directo por el <b>factor</b>. Si te descuentan 15%, pagas el 85% → multiplicas por 0,85.</p>
${ST("Descuento de p%")}
<p>Multiplica por (1 − ${F('p','100')}).</p>
${EX(`Chaqueta de $40.000 con 15% de descuento: 40.000 · 0,85 = <b>$34.000</b>. Comprobación: 15% de 40.000 = 6.000 y 40.000 − 6.000 = 34.000`)}
${ST("Aumento de p%")}
<p>Multiplica por (1 + ${F('p','100')}).</p>
${EX(`Sueldo de $500.000 que sube 8%: 500.000 · 1,08 = <b>$540.000</b>`)}
${ST("IVA (19%)")}
<p>Precio con IVA = precio neto · 1,19. Para volver al neto, <b>divide</b> por 1,19.</p>
${EX(`Neto $50.000 → con IVA 50.000 · 1,19 = $59.500. Al revés: 59.500 ÷ 1,19 = $50.000`)}
<p class="key">Restar 19% al precio con IVA está mal: 59.500 · 0,81 = 48.195, que no es 50.000. El 19% se calculó sobre el neto, no sobre el total.</p>
${ST("¿Qué porcentaje de descuento hicieron?")}
<p>Calcula la rebaja y divídela por el precio original.</p>
${EX(`De $25.000 a $20.000: rebaja 5.000. ${F('5.000','25.000')} = 0,2 → <b>20%</b>`)}`,

`${ST("Cambios uno tras otro")}
<p>Cuando hay varios aumentos o descuentos seguidos, <b>se multiplican los factores</b>. No se suman, porque cada cambio se calcula sobre un precio distinto.</p>
${EX(`20% de descuento y luego 10% más: 0,8 · 0,9 = 0,72. Pagas el 72%, o sea, el descuento total es 28% (no 30%). Con $100.000 pagas $72.000`)}
${EX(`Sube 10% y luego baja 10%: 1,1 · 0,9 = 0,99. Terminas 1% más abajo que al inicio`)}
${ST("Variación porcentual")}
<p>Variación = ${F('final − inicial','inicial')} · 100. Si da negativo, es una disminución. Siempre se divide por el valor <b>inicial</b>.</p>
${EX(`De 2.000 a 2.300 habitantes: ${F('300','2.000')} = 0,15 → creció <b>15%</b>`)}
${EX(`De 80 a 60: ${F('−20','80')} = −0,25 → disminuyó <b>25%</b>`)}
${ST("Porcentaje de un porcentaje")}
<p>Se multiplican los dos porcentajes en decimal.</p>
${EX(`El 40% de un curso son mujeres y el 25% de ellas juega fútbol: 0,4 · 0,25 = 0,10 → el <b>10% del curso</b> son mujeres que juegan fútbol`)}`,

`${ST("\"A es 25% mayor que B\" no es lo mismo que \"B es 25% menor que A\"")}
<p>El porcentaje siempre se calcula sobre una base. Si cambias la base, cambia el porcentaje.</p>
${EX(`B cuesta $10.000 y A es 25% más cara: A = 12.500. La diferencia, 2.500, sobre la base A da ${F('2.500','12.500')} = 20%. Entonces B es <b>20%</b> más barata que A`)}
${ST("Puntos porcentuales")}
<p>Si un porcentaje pasa de 20% a 25%, subió <b>5 puntos porcentuales</b>. Pero el aumento relativo es ${F('5','20')} = 25%.</p>
${EX(`Aprobación de 40% a 50%: +10 puntos porcentuales, que es un aumento de ${F('10','40')} = 25% respecto a lo que había`)}
${ST("Porcentajes de grupos distintos no se suman")}
<p>Si las bases son distintas, calcula las cantidades primero.</p>
${EX(`Aprueba el 50% del curso A (20 alumnos) y el 50% del curso B (40 alumnos). No es "100%": aprueban 10 + 20 = 30 de 60, que es el 50% del total`)}`
],

potencias:[
`<p>aⁿ significa multiplicar <b>a</b> por sí mismo <b>n</b> veces. A "a" se le llama base y a "n", exponente.</p>
${EX(`2⁴ = 2·2·2·2 = 16 · 5² = 25 · 10³ = 1.000 · 7¹ = 7`)}
${ST("Signos")}
<p>Base negativa con exponente <b>par</b> da positivo; con exponente <b>impar</b> da negativo. Sin paréntesis, el menos no se eleva.</p>
${EX(`(−2)⁴ = 16 · (−2)³ = −8 · −2⁴ = −16`)}
${ST("Exponente cero y negativo")}
<p>Mira el patrón: 2³ = 8, 2² = 4, 2¹ = 2. Cada vez que el exponente baja 1, el resultado se divide por 2. Siguiendo: 2⁰ = 1, 2⁻¹ = ${F('1','2')}, 2⁻² = ${F('1','4')}. Por eso:</p>
<ul class="steps"><li>a⁰ = 1 (si a ≠ 0)</li><li>a⁻ⁿ = ${F('1','aⁿ')}: el exponente negativo da vuelta la base, <b>no</b> la hace negativa</li><li>(${F('a','b')})⁻ⁿ = (${F('b','a')})ⁿ</li></ul>
${EX(`3⁻² = ${F('1','9')} · (${F('2','3')})⁻² = (${F('3','2')})² = ${F('9','4')} · 7⁰ = 1`)}`,

`${ST("Igual base, multiplicación: se suman los exponentes")}
${EX(`3² · 3³ = (3·3)·(3·3·3) = 3⁵ = 243`)}
${ST("Igual base, división: se restan los exponentes")}
${EX(`5⁶ ÷ 5⁴ = 5² = 25`)}
${ST("Potencia de potencia: se multiplican los exponentes")}
${EX(`(2³)² = 2³ · 2³ = 2⁶ = 64`)}
${ST("Igual exponente: se multiplican las bases")}
${EX(`2³ · 5³ = (2·5)³ = 10³ = 1.000 · (${F('2','3')})² = ${F('2²','3²')} = ${F('4','9')}`)}
${ST("Bases distintas: llévalas a la misma")}
<p>Descompón en primos: 4 = 2², 8 = 2³, 16 = 2⁴, 32 = 2⁵, 9 = 3², 27 = 3³, 25 = 5², 125 = 5³.</p>
${EX(`4³ · 2⁵ ÷ 8² = (2²)³ · 2⁵ ÷ (2³)² = 2⁶ · 2⁵ ÷ 2⁶ = 2⁵ = 32`)}
${ST("Notación científica")}
<p>Se escribe a · 10ⁿ con 1 ≤ a &lt; 10. Si corres la coma a la izquierda, el exponente es positivo; a la derecha, negativo.</p>
${EX(`45.000 = 4,5 · 10⁴ (la coma se corrió 4 lugares) · 0,00045 = 4,5 · 10⁻⁴`)}
<p>Para multiplicar: multiplica los números y suma los exponentes. Si el número queda ≥ 10, ajústalo.</p>
${EX(`(3·10⁵)(2·10⁻²) = 6·10³ · (5·10³)(4·10²) = 20·10⁵ = 2·10⁶`)}`,

`<p>ⁿ√a es el número que elevado a n da a.</p>
${EX(`√49 = 7 porque 7² = 49 · ∛8 = 2 porque 2³ = 8 · ∜81 = 3 porque 3⁴ = 81`)}
<p>La raíz cuadrada de un negativo no es un número real, pero la raíz cúbica sí existe.</p>
${EX(`√−4 no existe en los reales · ∛−8 = −2, porque (−2)³ = −8`)}
${ST("Raíz como potencia")}
<p>a<sup>m/n</sup> = ⁿ√aᵐ: el denominador es el índice de la raíz y el numerador es la potencia. Conviene sacar la raíz primero.</p>
${EX(`9<sup>1/2</sup> = √9 = 3 · 8<sup>2/3</sup> = (∛8)² = 2² = 4 · 16<sup>3/4</sup> = (∜16)³ = 2³ = 8`)}
${ST("Multiplicar y dividir raíces del mismo índice")}
${EX(`√2 · √8 = √16 = 4 · ${F('√50','√2')} = √25 = 5`)}
${ST("Simplificar")}
<p>Busca el cuadrado perfecto más grande que divida al número (4, 9, 16, 25, 36, 49…), sácalo de la raíz y deja el resto adentro.</p>
${EX(`√72 = √(36·2) = 6√2 · √48 = √(16·3) = 4√3`)}
${ST("Sumar y restar")}
<p>Solo se suman raíces iguales, como si fueran términos semejantes.</p>
${EX(`3√2 + 5√2 = 8√2 · √2 + √3 no se puede juntar`)}
${ST("Racionalizar")}
<p>Para sacar la raíz del denominador, multiplica arriba y abajo por esa raíz.</p>
${EX(`${F('6','√2')} = ${F('6√2','2')} = 3√2`)}
${ST("Comparar raíces")}
<p>Mete el número de afuera dentro de la raíz (elevándolo al cuadrado) y compara.</p>
${EX(`2√3 = √(4·3) = √12 y 3√2 = √(9·2) = √18 → 3√2 es mayor`)}`,

`<p>Hay crecimiento <b>exponencial</b> cuando algo se <b>multiplica</b> por el mismo número cada cierto tiempo. Es distinto del crecimiento lineal, en que se <b>suma</b> lo mismo cada vez.</p>
${EX(`Lineal: 3, 5, 7, 9 (suma 2) · Exponencial: 3, 6, 12, 24 (multiplica por 2)`)}
<p>El modelo es <b>C · rᵗ</b>:</p>
<ul class="steps"><li>C = valor inicial</li><li>r = factor: se duplica → 2; se triplica → 3; crece 10% → 1,1; pierde 20% → 0,8; se reduce a la mitad → ${F('1','2')}</li><li>t = cuántas veces ocurre el cambio. Si se duplica cada 3 horas, en 12 horas t = 4</li></ul>
${EX(`1.000 bacterias que se triplican cada hora. Después de 4 horas: 1.000 · 3⁴ = 1.000 · 81 = <b>81.000</b>`)}
${EX(`Un medicamento de 80 mg se reduce a la mitad cada 6 horas. Después de 18 horas pasan 3 períodos: 80 · (${F('1','2')})³ = 80 · ${F('1','8')} = <b>10 mg</b>`)}
${EX(`Un auto de $10.000.000 pierde 20% al año. En 2 años: 10.000.000 · 0,8² = <b>$6.400.000</b>`)}`
],

expresiones:[
`<p>El lenguaje algebraico traduce frases a expresiones con letras. Pruébalo siempre con un número para ver si tu traducción tiene sentido.</p>
<ul class="steps"><li>El doble de un número: 2x · el triple: 3x · la mitad: ${F('x','2')} · el cuadrado: x² · el cubo: x³</li><li>El sucesor de x: x + 1 · el antecesor: x − 1</li><li>Tres números consecutivos: x, x + 1, x + 2</li><li>Un número par: 2n · un impar: 2n + 1</li><li>"a excede a b en 5": a − b = 5</li></ul>
${EX(`Si x = 7: el doble es 14 = 2·7; los consecutivos son 7, 8 y 9; con n = 4, el par 2n es 8 y el impar 2n + 1 es 9`)}
${ST("El orden de las palabras importa")}
${EX(`"El doble de la suma de x e y" = 2(x + y). "La suma del doble de x e y" = 2x + y. Con x = 3 e y = 1: la primera da 8 y la segunda da 7`)}
${EX(`"La diferencia de los cuadrados" = x² − y². "El cuadrado de la diferencia" = (x − y)². Con x = 5 e y = 3: la primera da 16 y la segunda da 4`)}`,

`${ST("Partes de un término")}
<p>Un término algebraico tiene un <b>coeficiente</b> (el número) y un <b>factor literal</b> (las letras con sus exponentes).</p>
${EX(`En −5x²y, el coeficiente es −5 y el factor literal es x²y`)}
${ST("Términos semejantes")}
<p>Son los que tienen <b>exactamente</b> el mismo factor literal. Solo esos se suman o restan, operando sus coeficientes.</p>
${EX(`3x²y y −5x²y son semejantes: 3x²y − 5x²y = −2x²y. En cambio 3x²y y 3xy² no lo son (los exponentes están en distintas letras)`)}
${EX(`4a + 3b − a + 2b = (4a − a) + (3b + 2b) = 3a + 5b`)}
${ST("Eliminar paréntesis")}
<p>Un número o un signo delante del paréntesis multiplica a <b>todos</b> los términos de adentro. Un menos cambia todos los signos.</p>
${EX(`2a − 3(a − 4b) + b = 2a − 3a + 12b + b = −a + 13b`)}
${ST("Valorizar")}
<p>Reemplaza cada letra por su valor <b>entre paréntesis</b> y respeta el orden de las operaciones.</p>
${EX(`x² − 3x + 1 con x = −2: (−2)² − 3·(−2) + 1 = 4 + 6 + 1 = 11`)}`,

`${ST("Monomio por polinomio")}
<p>El término de afuera multiplica a cada término del paréntesis.</p>
${EX(`3x(2x − 5) = 6x² − 15x`)}
${ST("Polinomio por polinomio")}
<p>Cada término del primero multiplica a cada término del segundo; después reduces.</p>
${EX(`(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6`)}
${ST("Productos notables")}
<p>Son multiplicaciones tan frecuentes que conviene saber el resultado de memoria.</p>
<p><b>Cuadrado de binomio:</b> (a + b)² = a² + 2ab + b² y (a − b)² = a² − 2ab + b². El "2ab" sale porque (a + b)² = (a + b)(a + b) = a² + ab + ab + b².</p>
${EX(`(x + 4)² = x² + 8x + 16 · (x − 3)² = x² − 6x + 9`)}
<p><b>Suma por diferencia:</b> (a + b)(a − b) = a² − b². Los términos del medio se anulan.</p>
${EX(`(2a + 1)(2a − 1) = 4a² − 1`)}
<p><b>Binomios con término común:</b> (x + a)(x + b) = x² + (a + b)x + ab.</p>
${EX(`(x + 5)(x − 2) = x² + 3x − 10, porque 5 + (−2) = 3 y 5·(−2) = −10`)}
<p class="key">Sirven para calcular mentalmente: 51² = (50 + 1)² = 2.500 + 100 + 1 = 2.601 y 49 · 51 = (50 − 1)(50 + 1) = 2.500 − 1 = 2.499.</p>`,

`<p>Factorizar es escribir una suma como multiplicación. Revisa en este orden:</p>
${ST("1. Factor común")}
<p>Busca el número y las letras que se repiten en todos los términos.</p>
${EX(`6x² − 9x = 3x(2x − 3), porque 3x divide a 6x² y a 9x`)}
${ST("2. Diferencia de cuadrados")}
<p>Dos cuadrados restados: a² − b² = (a + b)(a − b).</p>
${EX(`x² − 49 = (x + 7)(x − 7) · 4y² − 9 = (2y + 3)(2y − 3)`)}
${ST("3. Trinomio cuadrado perfecto")}
<p>Si el primero y el último son cuadrados y el del medio es el doble de sus raíces: a² ± 2ab + b² = (a ± b)².</p>
${EX(`x² + 10x + 25 = (x + 5)², porque √25 = 5 y 2·x·5 = 10x`)}
${ST("4. Trinomio x² + bx + c")}
<p>Busca dos números que multiplicados den c y sumados den b.</p>
${EX(`x² + x − 12: los números son 4 y −3 (4·(−3) = −12 y 4 + (−3) = 1) → (x + 4)(x − 3)`)}
${ST("Simplificar fracciones algebraicas")}
<p>Factoriza arriba y abajo y tacha los <b>factores</b> iguales. Nunca tachas términos que se suman.</p>
${EX(`${F('x² − 9','x + 3')} = ${F('(x + 3)(x − 3)','x + 3')} = x − 3`)}
${ST("Sumar fracciones algebraicas")}
<p>Igual que con números: mismo denominador.</p>
${EX(`${F('x','2')} + ${F('x','3')} = ${F('3x','6')} + ${F('2x','6')} = ${F('5x','6')}`)}`
],

proporcionalidad:[
`<p>Una <b>razón</b> compara dos cantidades dividiéndolas: a : b = ${F('a','b')}. Se lee "a es a b".</p>
${EX(`En un curso hay 12 hombres y 18 mujeres. La razón hombres : mujeres es 12 : 18 = 2 : 3. Significa que por cada 2 hombres hay 3 mujeres`)}
<p>Una <b>proporción</b> es una igualdad entre dos razones. Se resuelve multiplicando cruzado: si ${F('a','b')} = ${F('c','d')}, entonces a · d = b · c.</p>
${EX(`${F('x','12')} = ${F('5','4')} → 4x = 60 → x = 15`)}
${ST("Repartir según una razón")}
<ol class="steps"><li>Suma las partes de la razón</li><li>Divide el total por esa suma: eso vale cada parte</li><li>Multiplica por las partes de cada uno</li></ol>
${EX(`Curso de 40 estudiantes con hombres : mujeres = 3 : 5. Partes: 8. Cada parte: 40 ÷ 8 = 5. Hombres: 3·5 = 15; mujeres: 5·5 = 25`)}`,

`<p>Dos cantidades son <b>directamente proporcionales</b> si cuando una se multiplica por un número, la otra se multiplica por el mismo número. Más de una → más de la otra, en la misma proporción.</p>
${EX(`Kilos de pan y precio: 1 kg → $1.500 · 2 kg → $3.000 · 3 kg → $4.500. Si duplico los kilos, se duplica el precio`)}
<ul class="steps"><li>El <b>cociente</b> ${F('y','x')} es siempre el mismo (la constante k). En el ejemplo: 3.000 ÷ 2 = 4.500 ÷ 3 = 1.500</li><li>Se escribe y = k · x</li><li>Su gráfico es una <b>recta que pasa por el origen</b></li></ul>
${ST("Regla de tres directa")}
${EX(`3 kg cuestan $4.500. ¿Cuánto cuestan 7 kg? ${F('3','4.500')} = ${F('7','x')} → x = ${F('7 · 4.500','3')} = <b>$10.500</b>`)}`,

`<p>Dos cantidades son <b>inversamente proporcionales</b> si cuando una se multiplica por un número, la otra se <b>divide</b> por ese número. Más de una → menos de la otra.</p>
${EX(`Obreros y días para una obra: 1 obrero → 60 días · 2 → 30 · 3 → 20 · 6 → 10. Si duplico los obreros, los días se reducen a la mitad`)}
<ul class="steps"><li>El <b>producto</b> x · y es siempre el mismo. En el ejemplo: 1·60 = 2·30 = 3·20 = 6·10 = 60</li><li>Se escribe y = ${F('k','x')}</li><li>Su gráfico es una curva (hipérbola) que se acerca a los ejes sin tocarlos</li></ul>
${ST("Regla de tres inversa")}
<p>Multiplica los valores que van juntos y divide por el nuevo valor.</p>
${EX(`6 obreros hacen una obra en 10 días. ¿4 obreros? 6 · 10 = 60 → 60 ÷ 4 = <b>15 días</b>`)}
${EX(`A 80 km/h un viaje dura 3 h. ¿A 120 km/h? 80 · 3 = 240 → 240 ÷ 120 = <b>2 h</b>`)}
<p class="key">Para saber cuál es: si una aumenta, ¿la otra aumenta (directa) o disminuye (inversa)?</p>`,

`${ST("Reparto proporcional")}
<p>Mismo método que con la razón: suma las partes, divide, multiplica.</p>
${EX(`Repartir $900.000 en 2 : 3 : 4. Partes: 9. Cada parte: 100.000. Reciben $200.000, $300.000 y $400.000. Comprueba que suman 900.000`)}
${ST("Conversión de unidades")}
<p>Convertir unidades es una proporción directa. Multiplica por la equivalencia de modo que la unidad vieja se "cancele".</p>
<ul class="steps"><li>1 km = 1.000 m · 1 m = 100 cm · 1 h = 60 min = 3.600 s</li><li>De km/h a m/s divide por 3,6 · de m/s a km/h multiplica por 3,6</li></ul>
${EX(`3,2 km = 3,2 · 1.000 = 3.200 m · 2,5 h = 2,5 · 60 = 150 min`)}
${EX(`72 km/h = 72.000 m en 3.600 s = 20 m/s (o 72 ÷ 3,6 = 20)`)}
${ST("Rapidez, distancia y tiempo")}
<p>Rapidez = distancia ÷ tiempo, entonces distancia = rapidez · tiempo.</p>
${EX(`A 60 km/h durante 2,5 h se recorren 60 · 2,5 = 150 km`)}`
],

ecuaciones:[
`<p>Una ecuación es como una balanza en equilibrio: lo que hagas a un lado se lo tienes que hacer al otro.</p>
${EX(`x + 5 = 12. Resto 5 a ambos lados: x = 7. Compruebo: 7 + 5 = 12 ✓`)}
<ol class="steps"><li>Elimina paréntesis</li><li>Si hay fracciones, multiplica <b>toda</b> la ecuación por el mcm de los denominadores</li><li>Junta las x a un lado y los números al otro (lo que suma pasa restando, lo que multiplica pasa dividiendo)</li><li>Divide por el número que acompaña a la x</li><li>Comprueba reemplazando</li></ol>
${EX(`3(x − 2) = x + 8 → 3x − 6 = x + 8 → 3x − x = 8 + 6 → 2x = 14 → x = 7. Compruebo: 3·5 = 15 y 7 + 8 = 15 ✓`)}
${EX(`${F('x','2')} + ${F('x','3')} = 10. Multiplico todo por 6: 3x + 2x = 60 → 5x = 60 → x = 12`)}
${ST("Cuántas soluciones tiene")}
<p>Si al despejar llegas a algo falso (como 2 = 5), <b>no tiene solución</b>. Si llegas a algo siempre cierto (como 0 = 0), tiene <b>infinitas</b>.</p>
${EX(`2(x + 1) = 2x + 5 → 2 = 5, falso: sin solución · 2(x + 1) = 2x + 2 → 2 = 2: infinitas`)}
${ST("Despejar en una fórmula")}
<p>Se hace igual, tratando las otras letras como números.</p>
${EX(`De d = v · t, despejar t: divido por v → t = ${F('d','v')}`)}`,

`<ol class="steps"><li>Escribe qué es x</li><li>Traduce cada dato a una expresión con x</li><li>Arma la ecuación con la condición</li><li>Resuelve y comprueba con el enunciado</li><li>Responde lo que preguntan, que no siempre es x</li></ol>
${ST("Consecutivos")}
${EX(`Tres consecutivos suman 72: x + (x + 1) + (x + 2) = 72 → 3x + 3 = 72 → x = 23. Son 23, 24 y 25`)}
${ST("Repartos")}
${EX(`Ana tiene el doble que Beto y juntos tienen $450. Beto: x, Ana: 2x. x + 2x = 450 → x = 150. Beto $150 y Ana $300`)}
${ST("Edades")}
<p>Dentro de t años, <b>todos</b> tienen t años más.</p>
${EX(`Un padre tiene el triple de la edad de su hijo y en 12 años tendrá el doble. Hijo x, padre 3x. En 12 años: 3x + 12 = 2(x + 12) → 3x + 12 = 2x + 24 → x = 12. Hijo 12 y padre 36`)}`,

`<p>Una desigualdad compara con &lt;, >, ≤ o ≥. Sus soluciones son <b>intervalos</b>, rangos de números en la recta.</p>
<ul class="steps"><li><b>[a, b]</b> cerrado: incluye a y b. En la recta se marcan con punto relleno</li><li><b>]a, b[</b> abierto: no los incluye. Punto vacío</li><li><b>]a, b]</b> o <b>[a, b[</b>: semiabierto, incluye solo un extremo</li><li>Con infinito el corchete va siempre abierto</li></ul>
${EX(`−1 &lt; x ≤ 4 → ]−1, 4]: el −1 no está, el 4 sí`)}
${EX(`x ≥ 3 → [3, +∞[ · x &lt; 2 → ]−∞, 2[`)}
${EX(`"Entre −1 y 4, ambos incluidos" → [−1, 4]. Los enteros que contiene: −1, 0, 1, 2, 3 y 4`)}
<p class="key">Regla para recordar: el corchete "abraza" al número cuando lo incluye.</p>`,

`<p>Se resuelven como ecuaciones, con una regla extra:</p>
<p class="key">Si multiplicas o divides por un número negativo, el signo de la desigualdad se da vuelta.</p>
<p>¿Por qué? Porque al multiplicar por −1 el orden se invierte:</p>
${EX(`2 &lt; 5, pero −2 > −5`)}
${EX(`−2x > 6 → divido por −2 y doy vuelta el signo → x &lt; −3. Comprueba con x = −4: −2·(−4) = 8 > 6 ✓`)}
${EX(`2x − 5 &lt; 3x + 1 → 2x − 3x &lt; 1 + 5 → −x &lt; 6 → x > −6`)}
${ST("En contexto")}
<p>"A lo más", "como máximo", "no más de" → ≤ · "al menos", "como mínimo", "no menos de" → ≥.</p>
${EX(`Un taxi cobra $500 fijos y $750 por km. Con $5.000, ¿cuántos km como máximo? 500 + 750k ≤ 5.000 → 750k ≤ 4.500 → k ≤ 6`)}
${ST("Enteros que cumplen")}
<p>Si la desigualdad es estricta (&lt; o >), el extremo no cuenta.</p>
${EX(`x &lt; −5: el mayor entero es −6 (el −5 no cumple) · x ≤ −5: el mayor entero es −5`)}`
],

sistemas:[
`<p>Un sistema son dos ecuaciones con dos incógnitas que deben cumplirse <b>a la vez</b>. La solución es un par (x, y).</p>
${EX(`(2, 1) es solución de x + y = 3 y x − y = 1, porque 2 + 1 = 3 ✓ y 2 − 1 = 1 ✓`)}
<p>Cada ecuación es una recta, y la solución es el punto donde se cortan:</p>
<ul class="steps"><li>Se cortan → <b>una</b> solución</li><li>Son paralelas → <b>ninguna</b></li><li>Son la misma recta → <b>infinitas</b></li></ul>
${EX(`x + y = 3 y x + y = 5: la misma suma no puede dar 3 y 5 → sin solución (paralelas)`)}
${EX(`x + y = 3 y 2x + 2y = 6: la segunda es la primera multiplicada por 2 → infinitas soluciones`)}`,

`<p>La idea es <b>eliminar una letra</b> sumando o restando las ecuaciones.</p>
<ol class="steps"><li>Mira si una letra tiene coeficientes opuestos (como +y y −y). Si no, multiplica una ecuación para lograrlo</li><li>Suma las ecuaciones: esa letra desaparece</li><li>Despeja la otra letra</li><li>Reemplaza para encontrar la primera</li></ol>
${EX(`x + y = 10 y x − y = 4. Ya hay +y y −y. Sumo: 2x = 14 → x = 7. Reemplazo: 7 + y = 10 → y = 3. Solución (7, 3)`)}
${EX(`2x + 3y = 13 y 4x − y = 5. Multiplico la segunda por 3: 12x − 3y = 15. Sumo con la primera: 14x = 28 → x = 2. Reemplazo: 4·2 − y = 5 → y = 3. Solución (2, 3)`)}`,

`${ST("Sustitución")}
<p>Despeja una letra en una ecuación y reemplázala en la otra. Conviene cuando una letra está sola o tiene coeficiente 1.</p>
${EX(`y = 2x − 1 y 3x + y = 9. Reemplazo y: 3x + (2x − 1) = 9 → 5x = 10 → x = 2; y = 2·2 − 1 = 3`)}
${ST("Igualación")}
<p>Despeja la misma letra en ambas e iguala. Conviene cuando las dos vienen como "y = …".</p>
${EX(`y = x + 4 e y = −2x + 1. Igualo: x + 4 = −2x + 1 → 3x = −3 → x = −1; y = −1 + 4 = 3`)}`,

`<p>Busca en el enunciado <b>dos condiciones</b>. Casi siempre una cuenta cantidades ("hay 20 vehículos") y la otra cuenta un valor ("hay 64 ruedas", "se recaudó $190.000").</p>
${EX(`20 vehículos entre autos y motos con 64 ruedas. a + m = 20 y 4a + 2m = 64. Multiplico la primera por 2: 2a + 2m = 40. Resto: 2a = 24 → a = 12 autos y m = 8 motos`)}
${EX(`Un número de dos cifras: sus cifras suman 9 y al invertirlas el número baja en 27. Decenas d, unidades u: d + u = 9 y (10d + u) − (10u + d) = 27 → 9d − 9u = 27 → d − u = 3. Entonces d = 6, u = 3: el número es 63`)}
<p class="key">Si no quieres resolver, reemplaza cada alternativa en las dos condiciones. La que cumple ambas es la correcta.</p>`
],

lineal:[
`<p>Una función es como una máquina: entra un número x y sale <b>un único</b> resultado f(x).</p>
${EX(`f(x) = 2x − 5. Entra 4 → sale 2·4 − 5 = 3, es decir f(4) = 3`)}
<ul class="steps"><li><b>Imagen:</b> lo que sale. La imagen de 4 es 3</li><li><b>Preimagen:</b> lo que entró para producir un resultado. La preimagen de 7: 2x − 5 = 7 → x = 6</li><li><b>Dominio:</b> los valores que pueden entrar · <b>Recorrido:</b> los que pueden salir</li></ul>
<p>Si a un mismo x le corresponden dos resultados, no es función. En un gráfico: si una recta vertical toca la curva en dos puntos, no es función.</p>
${EX(`"A cada persona, su RUT" es función (cada uno tiene uno). "A cada persona, sus hermanos" no lo es (alguien puede tener varios)`)}`,

`<p>La <b>función afín</b> es f(x) = mx + n. Cuando n = 0 se llama <b>lineal</b>, f(x) = mx, y pasa por el origen (es una proporción directa).</p>
${ST("La pendiente m")}
<p>Es cuánto cambia y cuando x aumenta en 1. Si m > 0 la recta sube (creciente); si m &lt; 0 baja (decreciente); si m = 0 es horizontal (constante).</p>
${EX(`f(x) = 2x + 1: x = 0 → 1; x = 1 → 3; x = 2 → 5. Cada vez que x sube 1, y sube 2: m = 2`)}
${ST("El coeficiente de posición n")}
<p>Es el valor de y cuando x = 0, es decir, donde la recta corta el eje Y: el punto (0, n).</p>
${EX(`f(x) = −2x + 4 corta al eje Y en (0, 4)`)}
${ST("Corte con el eje X")}
<p>Ahí y vale 0: resuelve mx + n = 0.</p>
${EX(`−2x + 4 = 0 → x = 2: corta al eje X en (2, 0)`)}
<p class="key">En contexto, n es el valor inicial o cobro fijo, y m es lo que cambia por cada unidad (con signo negativo si disminuye).</p>`,

`${ST("Desde dos puntos")}
<ol class="steps"><li>Pendiente: m = ${F('y₂ − y₁','x₂ − x₁')} (la y va arriba)</li><li>Reemplaza un punto en y = mx + n y despeja n</li></ol>
${EX(`Puntos (1, 5) y (3, 9): m = (9 − 5) ÷ (3 − 1) = 2. Con (1, 5): 5 = 2·1 + n → n = 3. f(x) = 2x + 3`)}
${ST("Desde una tabla")}
<p>n es el valor de y cuando x = 0. Para m, divide cuánto cambia y por cuánto cambia x.</p>
${EX(`x: 0, 2, 4 → y: 5, 11, 17. n = 5. Cuando x sube 2, y sube 6 → m = 6 ÷ 2 = 3. f(x) = 3x + 5`)}
${ST("Desde un gráfico")}
<p>Lee dos puntos exactos de la recta (donde cruza bien la cuadrícula) y aplica lo anterior.</p>`,

`<p>Identifica lo fijo (n) y lo que cambia por unidad (m).</p>
${EX(`Un gimnasio cobra $15.000 de matrícula y $20.000 al mes. Costo en x meses: C(x) = 20.000x + 15.000. En 6 meses: 135.000`)}
${EX(`Un estanque con 500 L se vacía a 25 L por minuto: V(t) = 500 − 25t. Se vacía cuando 500 − 25t = 0 → t = 20 minutos`)}
${ST("Comparar dos planes")}
<p>Iguala las dos funciones para encontrar el punto de cambio.</p>
${EX(`Plan A: $10.000 + $20 por minuto. Plan B: $16.000 fijo. Igualo: 10.000 + 20t = 16.000 → t = 300. Con más de 300 minutos conviene B`)}`
],

cuadratica:[
`<p>Tienen la forma ax² + bx + c = 0 (con a ≠ 0) y pueden tener 0, 1 o 2 soluciones. Elige el método según cómo venga:</p>
${ST("Sin término bx: despeja")}
${EX(`x² − 16 = 0 → x² = 16 → x = 4 o x = −4`)}
${ST("Sin término c: factor común")}
${EX(`x² − 5x = 0 → x(x − 5) = 0. Un producto es 0 si alguno de los factores es 0: x = 0 o x = 5`)}
${ST("Factorizando")}
${EX(`x² − x − 12 = 0 → (x − 4)(x + 3) = 0 → x = 4 o x = −3`)}
${ST("Fórmula general (sirve siempre)")}
<p>x = ${F(`−b ± ${R('b² − 4ac')}`,'2a')}</p>
${EX(`2x² − 3x − 2 = 0: a = 2, b = −3, c = −2. b² − 4ac = 9 + 16 = 25. x = ${F('3 ± 5','4')} → x = 2 o x = ${F('−1','2')}`)}
${ST("Discriminante Δ = b² − 4ac")}
<p>Te dice cuántas soluciones hay sin resolver: Δ > 0 dos, Δ = 0 una, Δ &lt; 0 ninguna real.</p>
${EX(`x² − 4x + 4: Δ = 16 − 16 = 0 → una solución · x² + x + 5: Δ = 1 − 20 = −19 → ninguna`)}`,

`<p>f(x) = ax² + bx + c dibuja una <b>parábola</b>.</p>
<ul class="steps"><li><b>a > 0:</b> abre hacia arriba (∪) y tiene un mínimo · <b>a &lt; 0:</b> abre hacia abajo (∩) y tiene un máximo</li><li><b>Corte con el eje Y:</b> (0, c)</li><li><b>Ceros:</b> las soluciones de ax² + bx + c = 0, donde corta el eje X</li><li><b>Eje de simetría:</b> x = ${F('−b','2a')}, justo al medio de los ceros</li><li><b>Vértice:</b> el punto más bajo o más alto, en x = ${F('−b','2a')}</li></ul>
${EX(`f(x) = x² − 6x + 5. a = 1 > 0, abre hacia arriba. Corte eje Y: (0, 5). Ceros: (x − 1)(x − 5) = 0 → 1 y 5. Vértice: x = 6 ÷ 2 = 3 (el medio entre 1 y 5); f(3) = 9 − 18 + 5 = −4 → V(3, −4)`)}
<p>Una tabla de valores muestra la simetría alrededor del vértice:</p>
${EX(`x: 1, 2, 3, 4, 5 → f(x): 0, −3, −4, −3, 0`)}`,

`<p>La forma f(x) = a(x − h)² + k muestra el vértice directo: <b>(h, k)</b>. Compárala con f(x) = x², cuyo vértice es (0, 0):</p>
<ul class="steps"><li><b>+ k</b> sube la parábola k unidades (− k la baja)</li><li><b>(x − h)²</b> la mueve h a la derecha; <b>(x + h)²</b> la mueve a la izquierda. El signo es el contrario al que se ve</li><li><b>a negativo</b> la da vuelta (abre hacia abajo)</li><li><b>|a| > 1</b> la hace más angosta; 0 &lt; |a| &lt; 1, más ancha</li></ul>
${EX(`x² + 3: vértice (0, 3) · (x − 2)²: vértice (2, 0) · (x + 2)²: vértice (−2, 0) · −x²: abre hacia abajo · 2x²: más angosta`)}
${EX(`f(x) = (x − 2)² + 3: vértice (2, 3), abre hacia arriba, valor mínimo 3`)}
${EX(`f(x) = −(x + 1)² + 4: vértice (−1, 4), abre hacia abajo, valor máximo 4`)}`,

`<p>"Altura máxima", "área máxima", "costo mínimo": la respuesta está en el <b>vértice</b>.</p>
<ol class="steps"><li>Calcula x<sub>v</sub> = ${F('−b','2a')}: cuándo o con qué medida ocurre</li><li>Reemplaza en la función para obtener el valor máximo o mínimo</li><li>Fíjate si preguntan el valor (la altura) o el momento (el tiempo)</li></ol>
${EX(`h(t) = −5t² + 20t. t<sub>v</sub> = −20 ÷ (−10) = 2 s. h(2) = −20 + 40 = 20 m. Altura máxima 20 m, a los 2 segundos`)}
${EX(`Con 20 m de malla se cerca un rectángulo. Largo + ancho = 10, entonces A(x) = x(10 − x) = −x² + 10x. x<sub>v</sub> = 5 → A(5) = 25 m² (un cuadrado de 5 × 5)`)}
<p>Para saber cuándo vuelve al suelo, iguala a cero: −5t² + 20t = 0 → t(−5t + 20) = 0 → t = 0 o t = 4 s.</p>`
]
});
