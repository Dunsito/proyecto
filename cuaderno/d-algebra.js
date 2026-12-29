/* Eje Álgebra y funciones: temas 4 a 9. La alternativa correcta va primero (o[0]) salvo keep:true. */
window.TEMAS = window.TEMAS || [];
window.TEMAS.push(
{id:"expresiones",eje:"A",n:4,name:"Expresiones algebraicas",inv:2,range:"2–4",mid:3,level:"frecuente",book:"Moraleja cap. 4 · pág. 95",
 intro:`Entre 2 y 4 preguntas directas, pero se usa en casi todo el eje de álgebra. Lo que más preguntan: traducir frases a expresiones, productos notables, factorizar y detectar errores en un desarrollo.`,
 partes:[
  {t:"Lenguaje algebraico",
   body:`<p>Traducir del español a símbolos. Las frases más comunes:</p>
   <ul class="steps"><li>El doble de un número: 2x · el triple: 3x · la mitad: ${F('x','2')}</li><li>El cuadrado de un número: x² · el cubo: x³</li><li>Dos números consecutivos: x y x + 1 · un número par: 2n · un impar: 2n + 1</li><li>La diferencia entre a y b: a − b · "a excede a b en 5": a − b = 5</li><li>El doble de la suma de x e y: 2(x + y) · la suma del doble de x e y: 2x + y</li></ul>
   <p class="key">El orden de las palabras decide qué se hace primero: "la mitad del cuadrado" es ${F('x²','2')}, pero "el cuadrado de la mitad" es (${F('x','2')})².</p>`,
   ej:[
    {e:"Traduce: el triple de un número, disminuido en 5",s:["El triple de un número: 3x","Disminuido en 5: − 5"],r:"3x − 5"},
    {e:"Traduce: el cuadrado de la diferencia entre un número y 4",s:["La diferencia entre un número y 4: x − 4","Todo eso al cuadrado"],r:"(x − 4)²"}
   ]},
  {t:"Reducir y valorizar",
   body:`<p><b>Términos semejantes</b> son los que tienen exactamente las mismas letras con los mismos exponentes. Solo esos se suman: 3x²y − 5x²y = −2x²y, pero 3x² + 2x no se puede juntar.</p>
   <p><b>Paréntesis precedido de menos:</b> cambia el signo de todo lo de adentro. −(a − 4b) = −a + 4b.</p>
   <p><b>Valorizar</b> es reemplazar la letra por un número. Pon siempre el número entre paréntesis para no equivocarte con los signos.</p>`,
   ej:[
    {e:"Reduce 2a − 3(a − 4b) + b",s:["Distribuye el −3: 2a − 3a + 12b + b","Junta semejantes: (2a − 3a) + (12b + b)"],r:"−a + 13b"},
    {e:"Valoriza 2x² − x + 3 para x = −3",s:["2 · (−3)² − (−3) + 3","18 + 3 + 3"],r:"24"}
   ]},
  {t:"Multiplicar y productos notables",
   body:`<p>Para multiplicar polinomios, cada término del primero multiplica a cada término del segundo. Los <b>productos notables</b> son atajos que conviene saber de memoria:</p>
   <ul class="steps"><li>(a + b)² = a² + 2ab + b²</li><li>(a − b)² = a² − 2ab + b²</li><li>(a + b)(a − b) = a² − b² (suma por diferencia)</li><li>(x + a)(x + b) = x² + (a + b)x + ab</li></ul>
   <p class="key">El término del medio, 2ab, es el que todos olvidan. Pruébalo con números: (2 + 3)² = 25, pero 2² + 3² = 13.</p>
   <p>Un truco útil: si sabes a + b y a·b, puedes calcular a² + b² sin conocer a ni b, porque a² + b² = (a + b)² − 2ab.</p>`,
   ej:[
    {e:"Desarrolla (x + 4)²",s:["a = x, b = 4","x² + 2·x·4 + 4²"],r:"x² + 8x + 16"},
    {e:"Desarrolla (3a − 2b)(3a + 2b)",s:["Suma por diferencia: (3a)² − (2b)²"],r:"9a² − 4b²"},
    {e:"Desarrolla (x + 3)(x − 7)",s:["Suma de los números: 3 + (−7) = −4","Producto: 3 · (−7) = −21"],r:"x² − 4x − 21"}
   ]},
  {t:"Factorizar y simplificar",
   body:`<p>Factorizar es el camino inverso: escribir una expresión como multiplicación. Revisa en este orden:</p>
   <ol class="steps"><li><b>Factor común:</b> 6x² − 9x = 3x(2x − 3)</li><li><b>Diferencia de cuadrados:</b> x² − 49 = (x + 7)(x − 7)</li><li><b>Trinomio cuadrado perfecto:</b> x² + 10x + 25 = (x + 5)²</li><li><b>Trinomio x² + bx + c:</b> busca dos números que multiplicados den c y sumados den b. x² + x − 12 = (x + 4)(x − 3)</li></ol>
   <p><b>Simplificar fracciones algebraicas:</b> factoriza arriba y abajo y tacha los factores iguales. Solo se tachan factores (cosas que multiplican), nunca términos que suman.</p>`,
   ej:[
    {e:"Factoriza x² − 2x − 15",s:["Dos números que multiplicados den −15 y sumados −2","Son −5 y 3"],r:"(x − 5)(x + 3)"},
    {e:`Simplifica ${F('x² − 9','x + 3')}`,s:[`Diferencia de cuadrados arriba: ${F('(x + 3)(x − 3)','x + 3')}`,"Tacha (x + 3)"],r:"x − 3"}
   ]}
 ],
 formulas:[
  [`(a ± b)² = a² ± 2ab + b²`,"cuadrado de binomio"],
  [`(a + b)(a − b) = a² − b²`,"suma por diferencia"],
  [`(x + a)(x + b) = x² + (a + b)x + ab`,""],
  [`a² + b² = (a + b)² − 2ab`,"truco cuando te dan la suma y el producto"]
 ],
 truco:"Para factorizar x² + bx + c busca dos números que multiplicados den c y sumados den b.",
 errores:[
  {bad:"(a + b)² = a² + b²",good:"falta el 2ab",why:"Pruébalo: (2 + 3)² = 25, pero 2² + 3² = 13."},
  {bad:"−(x² − 2x + 1) = −x² − 2x + 1",good:"−x² + 2x − 1",why:"El menos cambia el signo de todos los términos del paréntesis."}
 ],
 qs:[
  {lvl:1,st:"Lenguaje algebraico",p:`¿Qué expresión representa "el triple de un número x, disminuido en 5"?`,o:["3x − 5","3(x − 5)","x³ − 5","5 − 3x"],
   ex:`Primero el triple: 3x. Luego se le resta 5: <b>3x − 5</b>. 3(x − 5) sería "el triple de la diferencia entre x y 5".`},
  {lvl:1,st:"Valorizar",p:`Si x = −2, ¿cuál es el valor de x² − 3x + 1?`,o:["11","−1","3","−9"],
   ex:`(−2)² − 3·(−2) + 1 = 4 + 6 + 1 = <b>11</b>. Si te dio −1, olvidaste que −3·(−2) es positivo.`},
  {lvl:1,st:"Reducir",p:`¿Cuál es la forma reducida de 2a − 3(a − 4b) + b?`,o:["−a + 13b","−a − 11b","5a + 13b","−a + 5b"],
   ex:`2a − 3a + 12b + b = <b>−a + 13b</b>. El −3 multiplica también al −4b, y menos por menos da más.`},
  {lvl:2,st:"Productos notables",p:`¿Cuál es el desarrollo de (2x − 3)²?`,o:["4x² − 12x + 9","4x² − 9","4x² − 6x + 9","4x² + 9"],
   ex:`(2x)² − 2·(2x)·3 + 3² = <b>4x² − 12x + 9</b>. 4x² − 6x + 9 olvida multiplicar por 2 el término del medio.`},
  {lvl:2,st:"Factorizar",p:`¿Cuál es la factorización de x² − 2x − 15?`,o:["(x − 5)(x + 3)","(x + 5)(x − 3)","(x − 15)(x + 1)","(x − 3)(x − 5)"],
   ex:`Buscamos dos números que multiplicados den −15 y sumados −2: −5 y 3. Queda <b>(x − 5)(x + 3)</b>. Verifica: x² + 3x − 5x − 15 = x² − 2x − 15.`},
  {lvl:2,st:"Simplificar",p:`¿Cuál es la simplificación de ${F('x² − 25','x² + 5x')}?`,o:[F('x − 5','x'),F('−25','5x'),F('x + 5','x'),"x − 5"],
   ex:`Arriba: (x + 5)(x − 5). Abajo: x(x + 5). Se tacha (x + 5) y queda <b>${F('x − 5','x')}</b>. No se puede tachar x² con x² porque son términos que se suman.`},
  {lvl:3,st:"Análisis de error",keep:true,a:1,p:`Tomás redujo (x + 5)(x − 5) − (x − 1)² así:<br>Paso 1: x² − 25 − (x² − 2x + 1)<br>Paso 2: x² − 25 − x² − 2x + 1<br>Paso 3: −2x − 24<br>¿En qué paso está el <b>primer</b> error?`,o:["Paso 1","Paso 2","Paso 3","No hay error"],
   ex:`El menos delante del paréntesis cambia <b>todos</b> los signos: −(x² − 2x + 1) = −x² + 2x − 1. En el <b>paso 2</b> dejó −2x y +1. Lo correcto es 2x − 26.`},
  {lvl:3,st:"Lenguaje algebraico",p:`¿Qué expresión representa "el cuadrado de la diferencia entre un número x y 4, disminuido en el triple del número"?`,o:["(x − 4)² − 3x","x² − 4 − 3x","(x² − 4) · 3x","x − 4² − 3x"],
   ex:`"El cuadrado de la diferencia" eleva al cuadrado toda la resta: (x − 4)². "Disminuido en el triple del número": − 3x. Queda <b>(x − 4)² − 3x</b>.`},
  {lvl:3,st:"Modelar un área",p:`Un rectángulo mide (x + 5) cm de largo y (x − 2) cm de ancho. ¿Qué expresión representa su área, en cm²?`,o:["x² + 3x − 10","x² − 10","4x + 6","x² + 7x − 10"],
   ex:`Área = (x + 5)(x − 2) = x² − 2x + 5x − 10 = <b>x² + 3x − 10</b>. 4x + 6 es el perímetro.`},
  {lvl:3,st:"Suma y producto",p:`Si a + b = 7 y a · b = 10, ¿cuál es el valor de a² + b²?`,o:["29","49","69","39"],
   ex:`(a + b)² = a² + 2ab + b², entonces 49 = a² + b² + 20. Despejando: a² + b² = <b>29</b>. Comprueba con a = 5 y b = 2: 25 + 4 = 29.`}
 ]},

{id:"proporcionalidad",eje:"A",n:5,name:"Proporcionalidad",inv:5,range:"3–5",mid:4,level:"frecuente",book:"Moraleja cap. 5 · pág. 119",
 intro:`Entre 3 y 5 preguntas. Incluye razones, proporción directa e inversa, reparto proporcional y conversión de unidades. La clave es reconocer si la relación es directa o inversa.`,
 partes:[
  {t:"Razón y proporción",
   body:`<p>Una <b>razón</b> compara dos cantidades por división: a : b = ${F('a','b')}. Si en un curso hay 12 hombres y 18 mujeres, la razón hombres : mujeres es 12 : 18 = 2 : 3.</p>
   <p>Una <b>proporción</b> es una igualdad de razones: ${F('a','b')} = ${F('c','d')}. Se resuelve con el <b>producto cruzado</b>: a · d = b · c.</p>
   <p><b>Repartir según una razón:</b> si hombres : mujeres = 2 : 3 en un curso de 30, hay 2 + 3 = 5 partes; cada parte vale 30 ÷ 5 = 6. Hombres: 12, mujeres: 18.</p>`,
   ej:[
    {e:`Resuelve ${F('x','14')} = ${F('3','7')}`,s:["Producto cruzado: 7x = 42"],r:"x = 6"},
    {e:"Una bolsa tiene 56 dulces y la razón menta : frutilla es 2 : 5. ¿Cuántos son de frutilla?",s:["Partes: 2 + 5 = 7","Cada parte: 56 ÷ 7 = 8","Frutilla: 5 · 8"],r:"40 dulces de frutilla"}
   ]},
  {t:"Proporcionalidad directa",
   body:`<p>Dos variables son <b>directamente proporcionales</b> si al multiplicar una por un número, la otra se multiplica por el mismo número. Ejemplos: kilos y precio, horas trabajadas y sueldo.</p>
   <ul class="steps"><li>El cociente es constante: ${F('y','x')} = k</li><li>Se escribe y = k · x</li><li>Su gráfico es una recta que <b>pasa por el origen</b></li><li>En una tabla, al dividir y por x siempre da lo mismo</li></ul>`,
   ej:[
    {e:"5 entradas al cine cuestan $21.000. ¿Cuánto cuestan 8?",s:["Precio por entrada: k = 21.000 ÷ 5 = 4.200","8 · 4.200"],r:"$33.600"},
    {e:"¿Es directa la tabla x: 2, 5, 8 → y: 6, 15, 24?",s:["6 ÷ 2 = 3; 15 ÷ 5 = 3; 24 ÷ 8 = 3","El cociente es constante"],r:"Sí, con k = 3 (y = 3x)"}
   ]},
  {t:"Proporcionalidad inversa",
   body:`<p>Dos variables son <b>inversamente proporcionales</b> si al multiplicar una por un número, la otra se <b>divide</b> por ese número. Ejemplos: trabajadores y días, velocidad y tiempo, llaves y horas para llenar un estanque.</p>
   <ul class="steps"><li>El producto es constante: x · y = k</li><li>Se escribe y = ${F('k','x')}</li><li>Su gráfico es una curva (hipérbola) que nunca toca los ejes</li></ul>
   <p class="key">Pregúntate: si una aumenta, ¿la otra aumenta o disminuye? Más obreros → menos días: inversa.</p>`,
   ej:[
    {e:"8 máquinas iguales hacen un pedido en 9 horas. ¿Cuánto demoran 6 máquinas?",s:["Inversa: 8 · 9 = 72","6 · t = 72"],r:"12 horas"},
    {e:"4 llaves iguales llenan un estanque en 6 horas. ¿Cuánto demoran 3 llaves?",s:["4 · 6 = 24","3 · h = 24"],r:"8 horas"}
   ]},
  {t:"Reparto proporcional y unidades",
   body:`<p><b>Reparto proporcional:</b> para repartir un total en la razón a : b : c, suma las partes, divide el total por esa suma y multiplica por la parte de cada uno.</p>
   <p><b>Conversión de unidades</b> (también es proporcionalidad directa):</p>
   <ul class="steps"><li>1 km = 1.000 m · 1 m = 100 cm · 1 h = 60 min = 3.600 s</li><li>km/h a m/s: divide por 3,6 · m/s a km/h: multiplica por 3,6</li><li>Rapidez = distancia ÷ tiempo</li></ul>`,
   ej:[
    {e:"Reparte $720.000 en la razón 1 : 3 : 4",s:["Partes: 1 + 3 + 4 = 8","Cada parte: 720.000 ÷ 8 = 90.000","1, 3 y 4 partes"],r:"$90.000, $270.000 y $360.000"},
    {e:"Pasa 72 km/h a m/s",s:["72 km = 72.000 m y 1 h = 3.600 s","72.000 ÷ 3.600 (o 72 ÷ 3,6)"],r:"20 m/s"}
   ]}
 ],
 formulas:[
  [`${F('a','b')} = ${F('c','d')} → a · d = b · c`,"producto cruzado"],
  [`Directa: ${F('y','x')} = k`,"más → más; recta por el origen"],
  [`Inversa: x · y = k`,"más → menos; hipérbola"],
  [`Reparto a : b : c → cada parte = ${F('total','a + b + c')}`,""]
 ],
 truco:"Pregúntate: si una aumenta, ¿la otra aumenta o disminuye? Eso te dice si es directa o inversa.",
 errores:[
  {bad:"Más obreros → más días",good:"es inversa",why:"Con más obreros la obra se termina antes. El producto se mantiene."},
  {bad:"Cualquier recta es proporción directa",good:"solo si pasa por el origen",why:"y = 2x + 3 es afín: el cociente y/x no es constante."}
 ],
 qs:[
  {lvl:1,st:"Proporción",p:`¿Cuál es el valor de x en la proporción ${F('3','x')} = ${F('9','15')}?`,o:["5","45","27","1,8"],
   ex:`Producto cruzado: 9x = 45 → x = <b>5</b>.`},
  {lvl:1,st:"Razón",p:`En un curso de 30 estudiantes, la razón entre hombres y mujeres es 2 : 3. ¿Cuántas mujeres hay?`,o:["18","12","20","10"],
   ex:`Partes: 2 + 3 = 5. Cada parte: 30 ÷ 5 = 6. Mujeres: 3 · 6 = <b>18</b>. 12 es la cantidad de hombres.`},
  {lvl:1,st:"Directa",p:`Si 4 cuadernos cuestan $6.000, ¿cuánto cuestan 10 cuadernos iguales?`,o:["$15.000","$12.000","$24.000","$2.400"],
   ex:`Cada cuaderno: 6.000 ÷ 4 = $1.500. Diez cuadernos: <b>$15.000</b>.`},
  {lvl:2,st:"Reparto proporcional",p:`Tres socios se reparten $900.000 en la razón 2 : 3 : 4. ¿Cuánto recibe el socio que recibe más?`,o:["$400.000","$300.000","$360.000","$450.000"],
   ex:`Partes: 9. Cada parte vale 100.000. El mayor recibe 4 partes: <b>$400.000</b>.`},
  {lvl:2,st:"Inversa en contexto",p:`Un auto a 80 km/h demora 3 horas en un trayecto. ¿A qué velocidad debe ir para hacer el mismo trayecto en 2 horas?`,o:["120 km/h","53,3 km/h","100 km/h","160 km/h"],
   ex:`Distancia = 80 · 3 = 240 km. En 2 horas: 240 ÷ 2 = <b>120 km/h</b>. 53,3 km/h sale de tratarlo como proporción directa.`},
  {lvl:2,st:"Inversa",p:`Las variables x e y son inversamente proporcionales. Cuando x = 4, y = 9. ¿Cuánto vale y cuando x = 6?`,o:["6","13,5","11","3"],
   ex:`x · y = 4 · 9 = 36. Entonces y = 36 ÷ 6 = <b>6</b>. 13,5 sería la respuesta si fuera directa.`},
  {lvl:2,st:"Reconocer en tabla",p:`¿En cuál de las siguientes tablas x e y son <b>directamente</b> proporcionales?`,o:["x: 1, 2, 3 → y: 4, 8, 12","x: 1, 2, 3 → y: 6, 3, 2","x: 1, 2, 3 → y: 3, 5, 7","x: 1, 2, 3 → y: 1, 4, 9"],
   ex:`Solo en la primera el cociente es constante: 4 ÷ 1 = 8 ÷ 2 = 12 ÷ 3 = 4. La de 6, 3, 2 es inversa (producto 6); la de 3, 5, 7 es afín (y = 2x + 1); la de 1, 4, 9 es cuadrática.`},
  {lvl:3,st:"Inversa en contexto",p:`Tres llaves iguales llenan un estanque en 8 horas. ¿Cuánto demoran 4 llaves iguales en llenar el mismo estanque?`,o:["6 horas","10,7 horas","32 horas","24 horas"],
   ex:`Más llaves → menos tiempo: inversa. 3 · 8 = 24 → 24 ÷ 4 = <b>6 horas</b>.`},
  {lvl:3,st:"Conversión de unidades",p:`Un tren viaja a 90 km/h. ¿Cuál es su rapidez en metros por segundo?`,o:["25 m/s","324 m/s","1,5 m/s","90.000 m/s"],
   ex:`90 km/h = 90.000 m en 3.600 s → 90.000 ÷ 3.600 = <b>25 m/s</b>. También: 90 ÷ 3,6 = 25. 324 sale de multiplicar por 3,6.`},
  {lvl:3,st:"Argumentar",p:`Si y es inversamente proporcional a x, ¿qué ocurre con y cuando x se triplica?`,o:["Se reduce a la tercera parte","Se triplica","Disminuye en 3 unidades","No cambia"],
   ex:`Como x · y es constante, si x se multiplica por 3, y debe dividirse por 3: <b>se reduce a la tercera parte</b>.`}
 ]},

{id:"ecuaciones",eje:"A",n:6,name:"Ecuaciones e inecuaciones",inv:5,range:"3–5",mid:4,level:"frecuente",book:"Moraleja cap. 6 y 8 · pág. 143 y 189",
 intro:`Entre 3 y 5 preguntas. En la última PAES salieron tres solo de intervalos e inecuaciones. Además, despejar ecuaciones lo vas a usar en casi todos los temas.`,
 partes:[
  {t:"Ecuaciones de primer grado",
   body:`<p>Una ecuación es una igualdad con una incógnita. Para despejar, haz <b>la misma operación a ambos lados</b>:</p>
   <ol class="steps"><li>Elimina paréntesis (distribuye)</li><li>Si hay fracciones, multiplica todo por el mcm de los denominadores</li><li>Junta las x a un lado y los números al otro</li><li>Divide por el número que acompaña a la x</li></ol>
   <p><b>Tipos de solución:</b> única (lo normal); ninguna si llegas a algo falso como 0 = 5; infinitas si llegas a algo siempre verdadero como 0 = 0.</p>`,
   ej:[
    {e:"Resuelve 5(x − 1) = 2x + 10",s:["Distribuye: 5x − 5 = 2x + 10","Junta: 5x − 2x = 10 + 5 → 3x = 15"],r:"x = 5"},
    {e:`Resuelve ${F('x','3')} − ${F('x','5')} = 4`,s:["Multiplica todo por 15: 5x − 3x = 60","2x = 60"],r:"x = 30"},
    {e:"¿Cuántas soluciones tiene 3(x − 2) = 3x − 6?",s:["3x − 6 = 3x − 6","0 = 0, que siempre es cierto"],r:"Infinitas soluciones"}
   ]},
  {t:"Problemas de planteamiento",
   body:`<p>Pasos para cualquier problema:</p>
   <ol class="steps"><li>Define qué es x (escríbelo)</li><li>Traduce cada dato a una expresión con x</li><li>Escribe la ecuación con la condición del problema</li><li>Resuelve y <b>verifica</b> con el enunciado</li><li>Revisa qué te preguntan: a veces piden otra cosa, no x</li></ol>
   <p><b>Típicos:</b> consecutivos (x, x + 1, x + 2), pares consecutivos (x, x + 2, x + 4), edades (en t años, todos suman t), dinero y fracciones de una cantidad.</p>`,
   ej:[
    {e:"La suma de tres números consecutivos es 72. ¿Cuáles son?",s:["x + (x + 1) + (x + 2) = 72","3x + 3 = 72 → x = 23"],r:"23, 24 y 25"},
    {e:"Un padre tiene el triple de la edad de su hijo. En 12 años tendrá el doble. ¿Qué edades tienen hoy?",s:["Hijo: x · Padre: 3x","En 12 años: 3x + 12 = 2(x + 12)","3x + 12 = 2x + 24 → x = 12"],r:"Hijo 12 años, padre 36"}
   ]},
  {t:"Desigualdades e intervalos",
   body:`<p>Las soluciones de una inecuación son <b>intervalos</b>, es decir, rangos de números:</p>
   <ul class="steps"><li><b>[a, b]</b> cerrado: incluye a y b (a ≤ x ≤ b). En la recta: puntos rellenos</li><li><b>]a, b[</b> abierto: no los incluye (a &lt; x &lt; b). En la recta: puntos vacíos</li><li><b>]a, b]</b> mixto: incluye solo b</li><li>Con infinito el corchete siempre va abierto: x ≥ 3 → [3, +∞[</li></ul>
   <p class="key">Regla para recordar: el corchete "abraza" al número cuando lo incluye.</p>`,
   ej:[
    {e:"Escribe 2 ≤ x &lt; 7 como intervalo",s:["2 sí se incluye: [2","7 no se incluye: 7["],r:"[2, 7["},
    {e:"Escribe x &lt; 2 como intervalo",s:["Va desde −∞ hasta 2, sin incluir el 2"],r:"]−∞, 2["}
   ]},
  {t:"Inecuaciones",
   body:`<p>Se resuelven igual que una ecuación, con <b>una regla extra</b>:</p>
   <p class="key">Si multiplicas o divides ambos lados por un número negativo, el signo de la desigualdad se da vuelta.</p>
   <p>Ejemplo: −2x > 6 → x &lt; −3. Compruébalo con x = −4: −2·(−4) = 8 > 6, correcto.</p>
   <p><b>En contexto:</b> "a lo más", "como máximo", "no más de" → ≤ · "al menos", "como mínimo", "no menos de" → ≥.</p>`,
   ej:[
    {e:"Resuelve x − 7 &lt; 4x + 2",s:["x − 4x &lt; 2 + 7 → −3x &lt; 9","Divido por −3 y doy vuelta el signo"],r:"x > −3"},
    {e:"Un local cobra $1.200 fijos y $80 por página impresa. Con $6.000, ¿cuántas páginas como máximo?",s:["1.200 + 80p ≤ 6.000","80p ≤ 4.800 → p ≤ 60"],r:"60 páginas"}
   ]}
 ],
 formulas:[
  [`−2x > 6 → x &lt; −3`,"dividir por negativo invierte el signo"],
  [`[a, b] incluye ambos · ]a, b[ no incluye ninguno`,""],
  [`x ≥ a → [a, +∞[ &nbsp;·&nbsp; x &lt; b → ]−∞, b[`,"el infinito siempre va abierto"],
  [`"a lo más" ≤ &nbsp;·&nbsp; "al menos" ≥`,""]
 ],
 truco:"Si no sabes despejar, reemplaza las alternativas en la ecuación. En la PAES suele ser más rápido.",
 errores:[
  {bad:"−2x > 6 → x > −3",good:"x &lt; −3",why:"Prueba con x = 0: −2·0 > 6 es falso, así que 0 no puede ser solución."},
  {bad:"Resolver y marcar x",good:"lee qué preguntan",why:"Muchas veces piden la edad del padre, el número mayor o el total, no x."}
 ],
 qs:[
  {lvl:1,st:"Ecuación",p:`¿Cuál es la solución de 5x − 7 = 2x + 8?`,o:["5",F('1','3'),"15","3"],
   ex:`5x − 2x = 8 + 7 → 3x = 15 → x = <b>5</b>.`},
  {lvl:1,st:"Ecuación con fracciones",p:`¿Cuál es la solución de ${F('x','4')} − 1 = ${F('x','6')}?`,o:["12","6","−12","2"],
   ex:`Multiplica todo por 12: 3x − 12 = 2x → x = <b>12</b>. Comprueba: 3 − 1 = 2 ✓.`},
  {lvl:1,st:"Intervalos",p:`¿Qué intervalo representa a los números mayores que −2 y menores o iguales que 5?`,o:["]−2, 5]","[−2, 5]","[−2, 5[","]−2, 5["],
   ex:`"Mayor que −2" no incluye al −2: ]−2. "Menor o igual que 5" sí incluye al 5: 5]. Queda <b>]−2, 5]</b>.`},
  {lvl:2,st:"Inecuación",p:`¿Cuál es el conjunto solución de 5 − 2x ≥ 11?`,o:["x ≤ −3","x ≥ −3","x ≥ 3","x ≤ 8"],
   ex:`5 − 2x ≥ 11 → −2x ≥ 6. Al dividir por −2 el signo se invierte: <b>x ≤ −3</b>, es decir ]−∞, −3].`},
  {lvl:2,st:"Consecutivos",p:`La suma de tres números pares consecutivos es 78. ¿Cuál es el mayor de ellos?`,o:["28","24","26","30"],
   ex:`x + (x + 2) + (x + 4) = 78 → 3x + 6 = 78 → x = 24. Los números son 24, 26 y 28. El mayor es <b>28</b>.`},
  {lvl:2,st:"Contexto cotidiano",p:`Un plan de celular cobra $8.000 fijos más $50 por cada MB extra. Camila no quiere pagar más de $10.500 al mes. ¿Cuántos MB extra puede usar como máximo?`,o:["50","40","210","250"],
   ex:`8.000 + 50x ≤ 10.500 → 50x ≤ 2.500 → x ≤ <b>50</b>. 210 sale de dividir 10.500 por 50 sin restar el cargo fijo.`},
  {lvl:2,st:"Tipos de solución",p:`¿Cuál de las siguientes ecuaciones <b>no</b> tiene solución?`,o:["3x − 1 = 3x + 4","2(x + 1) = 2x + 2","x + 5 = 2x","4x = 0"],
   ex:`En 3x − 1 = 3x + 4, al restar 3x queda −1 = 4, que es falso: <b>no tiene solución</b>. 2(x + 1) = 2x + 2 tiene infinitas; las otras dos tienen una (x = 5 y x = 0).`},
  {lvl:3,st:"Edades",p:`Un padre tiene el triple de la edad de su hijo. Dentro de 12 años, el padre tendrá el doble de la edad del hijo. ¿Qué edad tiene hoy el padre?`,o:["36 años","12 años","24 años","48 años"],
   ex:`Hijo: x, padre: 3x. En 12 años: 3x + 12 = 2(x + 12) → x = 12. El padre tiene 3 · 12 = <b>36 años</b>. Ojo: 12 es la edad del hijo.`},
  {lvl:3,st:"Inecuación en contexto",p:`Para eximirse, el promedio de tres notas debe ser al menos 5,0. Paula tiene un 4,2 y un 5,5. ¿Cuál es la nota mínima que necesita en la tercera evaluación?`,o:["5,3","5,0","5,5","4,8"],
   ex:`${F('4,2 + 5,5 + x','3')} ≥ 5,0 → 9,7 + x ≥ 15 → x ≥ <b>5,3</b>.`},
  {lvl:3,st:"Inecuación",p:`¿Cuál es el <b>mayor</b> número entero que cumple 3(x − 2) > 5x + 4?`,o:["−6","−5","−4","5"],
   ex:`3x − 6 > 5x + 4 → −2x > 10 → x &lt; −5 (se invierte el signo). Los enteros menores que −5 son −6, −7, … El mayor es <b>−6</b>. El −5 no sirve porque la desigualdad es estricta.`}
 ]},

{id:"sistemas",eje:"A",n:7,name:"Sistemas de ecuaciones 2×2",inv:2,range:"2",mid:2,level:"aveces",book:"Moraleja cap. 6 · pág. 148",
 intro:`Unas 2 preguntas, casi siempre como problema: entradas, monedas, vehículos y ruedas, cifras de un número. Si sabes plantear las dos ecuaciones, el resto es mecánico.`,
 partes:[
  {t:"Qué es un sistema",
   body:`<p>Son dos ecuaciones con dos incógnitas que se deben cumplir <b>al mismo tiempo</b>. La solución es un par (x, y).</p>
   <p>Cada ecuación es una recta, y la solución es el punto donde se cortan:</p>
   <ul class="steps"><li>Rectas que se cortan → <b>una</b> solución</li><li>Rectas paralelas (misma pendiente, distinto corte) → <b>ninguna</b> solución</li><li>La misma recta → <b>infinitas</b> soluciones</li></ul>`,
   ej:[
    {e:"¿Es (3, 1) solución de x + y = 4 y x − y = 1?",s:["3 + 1 = 4 ✓","3 − 1 = 2, no 1 ✗"],r:"No: cumple solo la primera"}
   ]},
  {t:"Método de reducción",
   body:`<p>Es el más rápido en la mayoría de los casos. Multiplicas una o ambas ecuaciones para que una letra tenga coeficientes opuestos, y luego <b>sumas</b> las ecuaciones para eliminarla.</p>`,
   ej:[
    {e:"Resuelve x + y = 15 y x − y = 3",s:["Sumo: 2x = 18 → x = 9","Reemplazo: 9 + y = 15 → y = 6"],r:"(9, 6)"},
    {e:"Resuelve 3x + 2y = 16 y 5x − y = 5",s:["Multiplico la segunda por 2: 10x − 2y = 10","Sumo con la primera: 13x = 26 → x = 2","Reemplazo: 5·2 − y = 5 → y = 5"],r:"(2, 5)"}
   ]},
  {t:"Sustitución e igualación",
   body:`<p><b>Sustitución:</b> despeja una letra en una ecuación y reemplázala en la otra. Conviene cuando una letra ya está sola o tiene coeficiente 1.</p>
   <p><b>Igualación:</b> despeja la misma letra en ambas e iguala. Conviene cuando las dos ecuaciones vienen como "y = …".</p>`,
   ej:[
    {e:"Resuelve y = 3x − 4 y 2x + y = 11",s:["Sustituyo y: 2x + 3x − 4 = 11","5x = 15 → x = 3; y = 3·3 − 4 = 5"],r:"(3, 5)"},
    {e:"Resuelve y = 2x + 1 e y = −x + 7",s:["Igualo: 2x + 1 = −x + 7","3x = 6 → x = 2; y = 2·2 + 1 = 5"],r:"(2, 5)"}
   ]},
  {t:"Problemas con sistemas",
   body:`<p>Busca <b>dos condiciones</b> en el enunciado. Casi siempre una cuenta "cuántos hay" y la otra cuenta "cuánto valen" (o cuántas ruedas, patas, etc.).</p>
   <p class="key">Si no quieres resolver, prueba las alternativas en las dos condiciones. La que cumple ambas es la correcta.</p>`,
   ej:[
    {e:"Un local tiene 25 mesas, unas para 2 personas y otras para 4, con 70 puestos en total. ¿Cuántas mesas son para 4?",s:["d + c = 25 · 2d + 4c = 70","Multiplico la primera por 2: 2d + 2c = 50","Resto: 2c = 20 → c = 10; d = 15"],r:"10 mesas para 4"}
   ]}
 ],
 formulas:[
  [`Reducción: suma o resta ecuaciones para eliminar una letra`,""],
  [`Sustitución: despeja y reemplaza`,""],
  [`Paralelas → sin solución · misma recta → infinitas`,""]
 ],
 truco:"En los problemas, prueba las alternativas en las dos condiciones. La que cumple ambas es la correcta.",
 errores:[
  {bad:"Comprobar solo una ecuación",good:"deben cumplirse las dos",why:"Un par que cumple una sola condición no es solución del sistema."}
 ],
 qs:[
  {lvl:1,st:"Reducción",p:`Si x + y = 10 y x − y = 4, ¿cuál es el valor de x?`,o:["7","3","14","6"],
   ex:`Sumando: 2x = 14 → x = <b>7</b>. El 3 es el valor de y.`},
  {lvl:1,st:"Verificar",p:`¿Cuál de los siguientes pares es solución del sistema 2x − y = 4 y x + y = 5?`,o:["(3, 2)","(2, 3)","(4, 1)","(1, 4)"],
   ex:`(3, 2): 2·3 − 2 = 4 ✓ y 3 + 2 = 5 ✓. Con (4, 1) se cumple la segunda, pero 2·4 − 1 = 7 ≠ 4.`},
  {lvl:2,st:"Sustitución",p:`Si 2x + 3y = 12 y x − y = 1, ¿cuál es el valor de x · y?`,o:["6","5","8","12"],
   ex:`De la segunda, x = y + 1. Reemplazo: 2(y + 1) + 3y = 12 → 5y = 10 → y = 2 y x = 3. Entonces x · y = <b>6</b>.`},
  {lvl:2,st:"Igualación",p:`Si y = 3x − 2 e y = x + 6, ¿cuál es el valor de x + y?`,o:["14","10","4","18"],
   ex:`Igualo: 3x − 2 = x + 6 → x = 4. Entonces y = 10 y x + y = <b>14</b>.`},
  {lvl:2,st:"Contexto cotidiano",p:`En un cine, la entrada de adulto cuesta $5.000 y la de niño $3.000. Se vendieron 50 entradas y se recaudaron $190.000. ¿Cuántas entradas de adulto se vendieron?`,o:["20","25","30","35"],
   ex:`x + y = 50 y 5x + 3y = 190 (en miles). Con y = 50 − x: 5x + 150 − 3x = 190 → x = <b>20</b>. Comprueba: 20·5.000 + 30·3.000 = 190.000.`},
  {lvl:3,st:"Monedas",p:`Pedro tiene 25 monedas, todas de $100 y de $500, que suman $6.500. ¿Cuántas monedas de $500 tiene?`,o:["10","15","13","5"],
   ex:`c + q = 25 y 100c + 500q = 6.500 → c + 5q = 65. Restando la primera: 4q = 40 → q = <b>10</b>. Comprueba: 15·100 + 10·500 = 6.500.`},
  {lvl:3,st:"Cifras",p:`En un número de dos cifras, la suma de las cifras es 9. Si se invierte el orden de las cifras, el número disminuye en 27. ¿Cuál es el número?`,o:["63","36","54","72"],
   ex:`Decenas d, unidades u: d + u = 9 y (10d + u) − (10u + d) = 27 → 9d − 9u = 27 → d − u = 3. Entonces d = 6, u = 3: <b>63</b>. Al invertir: 36, y 63 − 36 = 27 ✓.`},
  {lvl:3,st:"Sin solución",p:`¿Para qué valor de k el sistema x + 2y = 5 y 2x + ky = 7 <b>no</b> tiene solución?`,o:["4","2","−4","1"],
   ex:`No tiene solución si las rectas son paralelas: los coeficientes de x e y deben ser proporcionales (${F('2','1')} = ${F('k','2')} → k = <b>4</b>), pero no los términos libres (${F('7','5')} ≠ 2). Con k = 4: 2x + 4y = 7 y 2x + 4y = 10, que se contradicen.`}
 ]},

{id:"lineal",eje:"A",n:8,name:"Función lineal y afín",inv:3,range:"2–4",mid:3,level:"frecuente",book:"Moraleja cap. 9 · pág. 212",
 intro:`Entre 2 y 4 preguntas. Lo típico: interpretar la pendiente y el coeficiente de posición en un contexto (cobros, estanques), leer un gráfico y encontrar la recta desde dos puntos o una tabla.`,
 partes:[
  {t:"Qué es una función",
   body:`<p>Una función asigna a cada valor de x <b>un único</b> valor f(x). Si a un x le corresponden dos valores, no es función.</p>
   <ul class="steps"><li><b>Evaluar:</b> f(3) significa reemplazar x por 3</li><li><b>Imagen:</b> el resultado f(x) · <b>preimagen:</b> el x que produce un resultado</li><li><b>Dominio:</b> los x permitidos · <b>recorrido:</b> los valores que toma f(x)</li></ul>`,
   ej:[
    {e:"Si f(x) = 2x − 5, calcula f(4) y la preimagen de 7",s:["f(4) = 2·4 − 5 = 3","Preimagen de 7: 2x − 5 = 7 → x = 6"],r:"f(4) = 3; la preimagen de 7 es 6"}
   ]},
  {t:"Lineal y afín: m y n",
   body:`<p><b>Función afín:</b> f(x) = mx + n. <b>Función lineal:</b> el caso n = 0, f(x) = mx, que pasa por el origen y es una proporción directa.</p>
   <ul class="steps"><li><b>m, la pendiente:</b> cuánto cambia y cuando x aumenta en 1. m > 0 sube (creciente), m &lt; 0 baja (decreciente), m = 0 es horizontal (constante)</li><li><b>n, el coeficiente de posición:</b> donde la recta corta al eje Y, en el punto (0, n)</li><li><b>Corte con el eje X:</b> resuelve mx + n = 0</li></ul>
   <p class="key">En contexto: n es el valor inicial o cobro fijo; m es lo que cambia por cada unidad.</p>`,
   ej:[
    {e:"Describe f(x) = −2x + 4",s:["m = −2: decreciente; baja 2 por cada unidad que avanza x","n = 4: corta al eje Y en (0, 4)","−2x + 4 = 0 → x = 2: corta al eje X en (2, 0)"],r:"Recta decreciente que pasa por (0, 4) y (2, 0)"}
   ]},
  {t:"Encontrar la recta",
   body:`<p><b>Desde dos puntos:</b></p>
   <ol class="steps"><li>Pendiente: m = ${F('y₂ − y₁','x₂ − x₁')} (la y va arriba)</li><li>Reemplaza un punto en y = mx + n para encontrar n</li></ol>
   <p><b>Desde una tabla:</b> si x aumenta de 1 en 1, m es cuánto aumenta y cada vez; n es el valor de y cuando x = 0.</p>`,
   ej:[
    {e:"Encuentra la recta que pasa por (2, 1) y (5, 10)",s:["m = (10 − 1) ÷ (5 − 2) = 3","1 = 3·2 + n → n = −5"],r:"f(x) = 3x − 5"},
    {e:"Encuentra f si x: 0, 1, 2 → y: 3, 5, 7",s:["Cuando x = 0, y = 3 → n = 3","Por cada 1 en x, y sube 2 → m = 2"],r:"f(x) = 2x + 3"}
   ]},
  {t:"Modelar situaciones",
   body:`<p>Muchas preguntas son de cobros, planes o estanques que se llenan o vacían. Identifica lo fijo (n) y lo que cambia por unidad (m), con signo negativo si disminuye.</p>
   <p>Para <b>comparar dos planes</b>, iguala las dos funciones: el punto de corte te dice desde cuándo conviene uno u otro.</p>`,
   ej:[
    {e:"Plan A: $8.000 + $30 por minuto. Plan B: $14.000 fijo. ¿Desde cuántos minutos conviene B?",s:["A(t) = 8.000 + 30t · B = 14.000","Conviene B si 8.000 + 30t > 14.000","30t > 6.000 → t > 200"],r:"Desde más de 200 minutos"},
    {e:"Una vela mide 24 cm y se consume 3 cm por hora. ¿Función y cuándo se acaba?",s:["L(t) = 24 − 3t","24 − 3t = 0 → t = 8"],r:"Se acaba a las 8 horas"}
   ]}
 ],
 formulas:[
  [`f(x) = mx + n`,"m pendiente, n corte con el eje Y"],
  [`m = ${F('y₂ − y₁','x₂ − x₁')}`,"pendiente entre dos puntos"],
  [`Corte eje X: mx + n = 0 · Corte eje Y: (0, n)`,""]
 ],
 truco:"En problemas de cobros: lo que se paga una vez es n; lo que se paga por cada cosa es m.",
 errores:[
  {bad:`m = ${F('x₂ − x₁','y₂ − y₁')}`,good:"la y va arriba",why:"Pendiente = cambio vertical sobre cambio horizontal."},
  {bad:"Un estanque que se vacía tiene m positiva",good:"m negativa",why:"Si la cantidad disminuye con el tiempo, la pendiente es negativa."}
 ],
 qs:[
  {lvl:1,st:"Evaluar",p:`Si f(x) = 3x − 4, ¿cuál es el valor de f(−2)?`,o:["−10","2","−2","10"],
   ex:`f(−2) = 3·(−2) − 4 = −6 − 4 = <b>−10</b>.`},
  {lvl:1,st:"Pendiente",p:`¿Cuál es la pendiente de la recta que pasa por (2, 1) y (4, 7)?`,o:["3",F('1','3'),"4","2"],
   ex:`m = (7 − 1) ÷ (4 − 2) = 6 ÷ 2 = <b>3</b>. ${F('1','3')} sale de poner las x arriba.`},
  {lvl:1,st:"Afirmación verdadera",p:`Respecto de la función f(x) = −3x + 6, ¿cuál afirmación es verdadera?`,o:["Corta al eje X en (2, 0)","Es creciente","Corta al eje Y en (0, −3)","Pasa por el origen"],
   ex:`−3x + 6 = 0 → x = 2, así que <b>corta al eje X en (2, 0)</b>. Es decreciente (m = −3), corta al eje Y en (0, 6) y no pasa por el origen porque n ≠ 0.`},
  {lvl:2,st:"Desde una tabla",p:`La tabla muestra valores de una función afín: x = 0, 2, 4 → y = 5, 11, 17. ¿Cuál es la función?`,o:["f(x) = 3x + 5","f(x) = 5x + 3","f(x) = 6x + 5","f(x) = 2x + 5"],
   ex:`Con x = 0, y = 5 → n = 5. Cuando x sube 2, y sube 6 → m = 6 ÷ 2 = 3. <b>f(x) = 3x + 5</b>. 6x + 5 olvida dividir por 2.`},
  {lvl:2,st:"Preimagen",p:`Si f(x) = ${F('x','2')} + 1, ¿para qué valor de x se cumple f(x) = 4?`,o:["6","3","2,5","8"],
   ex:`${F('x','2')} + 1 = 4 → ${F('x','2')} = 3 → x = <b>6</b>. Si calculaste f(4) = 3, respondiste otra pregunta.`},
  {lvl:2,st:"Modelar",p:`Un taxi cobra $500 fijos al subir y $150 por cada 200 metros recorridos. ¿Qué función entrega el costo C, en pesos, de un viaje de d kilómetros?`,o:["C(d) = 750d + 500","C(d) = 150d + 500","C(d) = 500d + 150","C(d) = 750d + 150"],
   ex:`1 km = 5 tramos de 200 m → 5 · 150 = $750 por km. El cargo fijo es 500: <b>C(d) = 750d + 500</b>. 150d + 500 olvida pasar de tramos a kilómetros.`},
  {lvl:3,st:"Comparar planes",p:`El plan A cobra $10.000 mensuales más $20 por minuto. El plan B cobra $16.000 mensuales con minutos ilimitados. ¿Desde cuántos minutos al mes conviene el plan B?`,o:["Más de 300 minutos","Más de 800 minutos","Más de 500 minutos","Más de 30 minutos"],
   ex:`B conviene cuando A cuesta más: 10.000 + 20t > 16.000 → 20t > 6.000 → <b>t > 300</b>.`},
  {lvl:3,st:"Afirmación verdadera",p:`Un estanque tiene 500 litros y se vacía a razón constante de 25 litros por minuto. ¿Cuál afirmación es verdadera?`,o:["Se vacía completamente a los 20 minutos","A los 10 minutos tiene 300 litros","La pendiente de la función es 25","La función es V(t) = 25t − 500"],
   ex:`V(t) = 500 − 25t. Se vacía cuando 500 − 25t = 0 → t = 20: <b>la primera es verdadera</b>. A los 10 minutos tiene 250 L, y la pendiente es −25 porque disminuye.`}
 ]},

{id:"cuadratica",eje:"A",n:9,name:"Función cuadrática",inv:2,range:"2–3",mid:2.5,level:"frecuente",book:"Moraleja cap. 10 · pág. 237",
 intro:`Entre 2 y 3 preguntas: resolver una ecuación de segundo grado, interpretar el gráfico de una parábola (vértice, cortes, concavidad) y problemas de lanzamientos o áreas máximas.`,
 partes:[
  {t:"Ecuaciones de segundo grado",
   body:`<p>Tienen la forma ax² + bx + c = 0 y pueden tener 0, 1 o 2 soluciones. Elige el método según la ecuación:</p>
   <ul class="steps"><li><b>Sin término bx:</b> despeja. x² = 9 → x = 3 o x = −3</li><li><b>Sin término c:</b> factor común. x² − 5x = 0 → x(x − 5) = 0 → x = 0 o x = 5</li><li><b>Completa y fácil:</b> factoriza. x² − x − 12 = (x − 4)(x + 3) = 0 → x = 4 o x = −3</li><li><b>Cualquier caso:</b> fórmula general x = ${F(`−b ± ${R('b² − 4ac')}`,'2a')}</li></ul>
   <p><b>Discriminante Δ = b² − 4ac:</b> si es positivo hay dos soluciones; si es cero, una; si es negativo, ninguna real.</p>`,
   ej:[
    {e:"Resuelve x² + 7x = 0",s:["Factor común: x(x + 7) = 0","x = 0 o x + 7 = 0"],r:"x = 0 y x = −7"},
    {e:"Resuelve 3x² − 5x + 2 = 0",s:["a = 3, b = −5, c = 2","Δ = 25 − 24 = 1 → √Δ = 1","x = <span class=\"fr\"><span>5 ± 1</span><span>6</span></span>"],r:"x = 1 y x = <span class=\"fr\"><span>2</span><span>3</span></span>"}
   ]},
  {t:"El gráfico: la parábola",
   body:`<p>f(x) = ax² + bx + c dibuja una parábola. Lee estos datos:</p>
   <ul class="steps"><li><b>a > 0:</b> abre hacia arriba (∪) y tiene un <b>mínimo</b> · <b>a &lt; 0:</b> abre hacia abajo (∩) y tiene un <b>máximo</b></li><li><b>Corte con el eje Y:</b> (0, c)</li><li><b>Cortes con el eje X (ceros):</b> las soluciones de ax² + bx + c = 0</li><li><b>Eje de simetría:</b> x = ${F('−b','2a')}, justo al medio de los dos ceros</li><li><b>Vértice:</b> (${F('−b','2a')}, f(${F('−b','2a')})), el punto más alto o más bajo</li></ul>`,
   ej:[
    {e:"Analiza f(x) = x² − 2x − 8",s:["a = 1 > 0: abre hacia arriba, tiene mínimo","Corte eje Y: (0, −8)","Ceros: (x + 2)(x − 4) = 0 → x = −2 y x = 4","Vértice: x = 2 ÷ 2 = 1; f(1) = 1 − 2 − 8 = −9"],r:"V(1, −9), mínimo −9"}
   ]},
  {t:"Desplazamientos: la forma a(x − h)² + k",
   body:`<p>Si la función viene escrita como f(x) = a(x − h)² + k, el vértice se lee directo: <b>(h, k)</b>.</p>
   <ul class="steps"><li>k mueve la parábola arriba (k > 0) o abajo (k &lt; 0)</li><li>h la mueve a la derecha si es (x − h) y a la izquierda si es (x + h). Ojo con el signo: (x + 2)² tiene h = −2</li><li>Si |a| es mayor que 1, la parábola es más angosta; si está entre 0 y 1, más ancha</li></ul>`,
   ej:[
    {e:"¿Cuál es el vértice de f(x) = (x − 2)² + 3?",s:["h = 2, k = 3","a = 1 > 0: mínimo"],r:"V(2, 3), valor mínimo 3"},
    {e:"¿Cuál es el vértice de f(x) = −(x + 5)² + 2?",s:["(x + 5) = (x − (−5)) → h = −5","k = 2 y a = −1 &lt; 0: máximo"],r:"V(−5, 2), valor máximo 2"}
   ]},
  {t:"Problemas de máximos y mínimos",
   body:`<p>Cuando preguntan "altura máxima", "área máxima" o "costo mínimo", la respuesta está en el <b>vértice</b>:</p>
   <ol class="steps"><li>Calcula x<sub>v</sub> = ${F('−b','2a')} (el momento o la medida donde ocurre)</li><li>Reemplaza en la función para obtener el valor máximo o mínimo</li><li>Fíjate si preguntan el valor (la altura) o cuándo ocurre (el tiempo)</li></ol>`,
   ej:[
    {e:"Con 20 m de malla se cerca un terreno rectangular. ¿Cuál es el área máxima?",s:["Perímetro 20 → largo + ancho = 10","Área: A(x) = x(10 − x) = −x² + 10x","x<sub>v</sub> = −10 ÷ (−2) = 5 → A(5) = 25"],r:"25 m² (un cuadrado de 5 × 5)"}
   ]}
 ],
 formulas:[
  [`x = ${F(`−b ± ${R('b² − 4ac')}`,'2a')}`,"fórmula general"],
  [`Δ = b² − 4ac: > 0 dos cortes · = 0 uno · &lt; 0 ninguno`,""],
  [`x<sub>v</sub> = ${F('−b','2a')}, y<sub>v</sub> = f(x<sub>v</sub>)`,"vértice"],
  [`f(x) = a(x − h)² + k → vértice (h, k)`,""]
 ],
 truco:"Si conoces los dos cortes con el eje X, el vértice está justo en el punto medio entre ellos.",
 errores:[
  {bad:"x² = 9 → x = 3",good:"x = 3 o x = −3",why:"Las dos elevadas al cuadrado dan 9."},
  {bad:"(x + 2)² + 1 → vértice (2, 1)",good:"(−2, 1)",why:"En la forma (x − h)², el signo de h es el contrario al que se ve."}
 ],
 qs:[
  {lvl:1,st:"Ecuación incompleta",p:`¿Cuáles son las soluciones de x² − 16 = 0?`,o:["4 y −4","Solo 4","16 y −16","8 y −8"],
   ex:`x² = 16 → x = <b>4 o x = −4</b>.`},
  {lvl:1,st:"Factorizar",p:`¿Cuáles son las soluciones de x² − x − 12 = 0?`,o:["4 y −3","−4 y 3","6 y −2","12 y −1"],
   ex:`Dos números que multiplicados den −12 y sumados −1: −4 y 3. (x − 4)(x + 3) = 0 → <b>x = 4 y x = −3</b>.`},
  {lvl:1,st:"Corte con eje Y",p:`¿En qué punto corta al eje Y el gráfico de f(x) = 2x² − 3x + 7?`,o:["(0, 7)","(7, 0)","(0, 2)","(0, −3)"],
   ex:`En el eje Y, x = 0: f(0) = 7. El punto es <b>(0, 7)</b>.`},
  {lvl:2,st:"Discriminante",p:`¿Cuántas veces corta al eje X el gráfico de f(x) = x² − 4x + 4?`,o:["Una","Ninguna","Dos","Infinitas"],
   ex:`Δ = (−4)² − 4·1·4 = 0 → corta <b>una vez</b>. De hecho, x² − 4x + 4 = (x − 2)², y el vértice (2, 0) toca el eje X.`},
  {lvl:2,st:"Vértice",p:`¿Cuál es el vértice de la parábola f(x) = x² + 4x − 1?`,o:["(−2, −5)","(2, 11)","(−2, −1)","(4, −1)"],
   ex:`x<sub>v</sub> = −4 ÷ 2 = −2. f(−2) = 4 − 8 − 1 = −5. Vértice <b>(−2, −5)</b>.`},
  {lvl:2,st:"Lanzamiento",p:`La altura de una pelota, en metros, está dada por h(t) = −5t² + 20t, con t en segundos. ¿Cuál es la altura máxima que alcanza?`,o:["20 m","2 m","15 m","40 m"],
   ex:`t<sub>v</sub> = −20 ÷ (2·(−5)) = 2 s. h(2) = −20 + 40 = <b>20 m</b>. El 2 es el tiempo en que la alcanza, no la altura.`},
  {lvl:2,st:"Afirmación verdadera",p:`Respecto de f(x) = −(x − 3)² + 4, ¿cuál afirmación es verdadera?`,o:["Tiene un valor máximo igual a 4, en x = 3","Tiene un valor mínimo igual a 4, en x = 3","Su vértice es (−3, 4)","Su gráfico abre hacia arriba"],
   ex:`Vértice (3, 4) y a = −1 &lt; 0: abre hacia abajo, así que <b>tiene un máximo de 4 en x = 3</b>.`},
  {lvl:3,st:"Área máxima",p:`Con 40 metros de malla se quiere cercar un terreno rectangular. ¿Cuál es el área máxima que se puede cercar?`,o:["100 m²","400 m²","200 m²","40 m²"],
   ex:`Largo + ancho = 20 → A(x) = x(20 − x). El máximo está en x = 10: A = 10 · 10 = <b>100 m²</b>.`},
  {lvl:3,st:"Leer el gráfico",p:`Para f(x) = x² − 2x − 8, ¿para qué valores de x el gráfico está <b>bajo</b> el eje X?`,o:["Entre x = −2 y x = 4","Para x &lt; −2 o x > 4","Entre x = −4 y x = 2","Solo para x > 4"],
   ex:`Ceros: (x − 4)(x + 2) = 0 → x = −2 y x = 4. Como a > 0 la parábola abre hacia arriba, así que queda bajo el eje <b>entre −2 y 4</b>.`}
 ]}
);
