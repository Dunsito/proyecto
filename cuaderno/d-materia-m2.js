/* Materia completa de M2 (Competencia Matemática 2). Ver MATERIA en main.js.
   MATERIA["m2:<tema>"] = {add:[html al final de la parte i], nuevas:[{t, body}]}.
   Todo el contenido es original. Cada resultado fue recalculado. */
window.MATERIA = window.MATERIA || {};
(function(){
const F=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const R=x=>`√<span class="rad">${x}</span>`;
const PP=(e,pasos,r)=>`<div class="ex"><span class="ex-l">paso a paso</span><p><b>${e}</b></p><ol class="steps">${pasos.map(s=>`<li>${s}</li>`).join("")}</ol>${r?`<p>Respuesta: <b>${r}</b></p>`:""}</div>`;
const PW=e=>(`<p>${e.replace(/<table/g,"</p><table").replace(/<\/table>/g,"</table><p>")}</p>`).replace(/<p><p>/g,"<p>").replace(/<\/p><\/p>/g,"</p>").replace(/<p><\/p>/g,"");
const PAES=(n,e,alts,pasos,r)=>`<div class="ex"><span class="ex-l">estilo PAES · ejemplo ${n}</span>${PW(e)}${alts?`<p>${alts.map((a,i)=>"ABCDE"[i]+") "+a).join("<br>")}</p>`:""}<ol class="steps">${pasos.map(s=>`<li>${s}</li>`).join("")}</ol><p>Respuesta: <b>${r}</b></p></div>`;
const OJO=x=>`<p class="key"><b>Ojo:</b> ${x}</p>`;
const KEY=x=>`<p class="key">${x}</p>`;
const FOR=(...l)=>`<div class="formulas"><h4>Fórmulas</h4><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul></div>`;
const H=t=>`<h4>${t}</h4>`;
const UL=l=>`<ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const TB=(rows,rh)=>`<table class="qtable">${rows.map((r,i)=>`<tr>${r.map((c,j)=>(i===0||(rh&&j===0))?`<th>${c}</th>`:`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const GUIA=(intro,l)=>`<p>${intro}</p><ol>${l.map(([e,s])=>`<li>${e}<details><summary>Ver solución</summary>${s}</details></li>`).join("")}</ol>`;
const ERR=l=>`<ul>${l.map(([mal,bien])=>`<li><b>Error:</b> ${mal}<br><b>Lo correcto:</b> ${bien}</li>`).join("")}</ul>`;
const SD=["(1) por sí sola","(2) por sí sola","Ambas juntas, (1) y (2)","Cada una por sí sola, (1) ó (2)","Se requiere información adicional"];
const SDQ=(p,a1,a2)=>`<p>${p}</p><p>(1) ${a1}<br>(2) ${a2}</p>`;
const M={};

/* ===================== 1. NÚMEROS REALES ===================== */
M.reales={
add:[
`${H("Pasar de decimal a fracción")}
<p>Todo decimal finito o periódico es racional, y siempre se puede escribir como fracción. Hay tres casos:</p>
${TB([["Tipo","Cómo se ve","Regla","Ejemplo"],["Finito","0,375","El número sin coma, dividido por 1 seguido de tantos ceros como decimales",`0,375 = ${F('375','1.000')} = ${F('3','8')}`],["Periódico puro","0,272727…","El período, dividido por tantos 9 como cifras tenga el período",`0,2727… = ${F('27','99')} = ${F('3','11')}`],["Semiperiódico","0,1666…","(Todo el número sin coma − la parte que no se repite), dividido por tantos 9 como cifras periódicas seguidos de tantos 0 como cifras no periódicas",`0,1666… = ${F('16 − 1','90')} = ${F('15','90')} = ${F('1','6')}`]])}
${PP("Escribe 2,34545… como fracción (se repite el 45)",["Número sin coma hasta el final del primer período: 2345","Parte que no se repite (sin coma): 23","Período de 2 cifras → dos 9; antes del período hay 1 decimal (el 3) → un 0: denominador 990",`${F('2.345 − 23','990')} = ${F('2.322','990')} = ${F('129','55')}`],F('129','55'))}
${H("¿Cuándo una fracción da decimal finito?")}
<p>Simplifica la fracción. Si el denominador solo tiene los factores primos 2 y 5, el decimal es <b>finito</b>; si tiene cualquier otro primo (3, 7, 11…), es <b>periódico</b>.</p>
<p>${F('7','40')} = 0,175 (40 = 2³ · 5, finito) · ${F('5','12')} = 0,41666… (12 = 2² · 3, periódico) · ${F('9','12')} = ${F('3','4')} = 0,75 (al simplificar desaparece el 3).</p>
${OJO(`π no es ${F('22','7')} ni 3,14: esos son valores <i>aproximados</i> (y racionales). π es irracional.`)}`,

`${H("Propiedades de las raíces que más se usan")}
${UL([`${R('a · b')} = ${R('a')} · ${R('b')} y ${R(F('a','b'))} = ${F(R('a'),R('b'))} (con a, b ≥ 0 y b ≠ 0)`,`Simplificar: busca el mayor cuadrado perfecto que divide al número. ${R('72')} = ${R('36 · 2')} = 6${R('2')}`,`Solo se suman o restan raíces <b>semejantes</b> (misma raíz e igual número adentro): 3${R('12')} − ${R('27')} = 6${R('3')} − 3${R('3')} = 3${R('3')}`,`Introducir un factor: a${R('b')} = ${R('a² · b')} si a ≥ 0. 5${R('2')} = ${R('50')}`])}
${H("Raíces enésimas y potencias de exponente racional")}
<p class="key">a<sup>m/n</sup> = <sup>n</sup>${R('a<sup>m</sup>')} = (<sup>n</sup>${R('a')})<sup>m</sup> &nbsp;·&nbsp; a<sup>−m/n</sup> = ${F('1','a<sup>m/n</sup>')}</p>
<p>Conviene sacar primero la raíz (números más chicos) y después elevar.</p>
${PP("Calcula 8<sup>2/3</sup> + 27<sup>−1/3</sup>",[`8<sup>2/3</sup> = (∛8)² = 2² = 4`,`27<sup>−1/3</sup> = ${F('1','∛27')} = ${F('1','3')}`,`4 + ${F('1','3')} = ${F('13','3')}`],F('13','3'))}
${H("Cuadrado de binomio con raíces")}
<p>(${R('5')} + ${R('2')})² = 5 + 2${R('10')} + 2 = 7 + 2${R('10')}. El término del medio (2ab) casi nunca desaparece; la suma por diferencia, en cambio, siempre elimina las raíces.</p>
${TB([["Operación","Racional con racional","Irracional con irracional","Racional (≠ 0) con irracional"],["Suma / resta","Siempre racional","Puede ser cualquiera","Siempre irracional"],["Producto / cociente","Siempre racional (sin dividir por 0)","Puede ser cualquiera","Siempre irracional"]])}`,

`${H("Aproximar con más precisión")}
<p>Para ubicar ${R('20')} entre décimas: 4,4² = 19,36 y 4,5² = 20,25. Como 19,36 &lt; 20 &lt; 20,25, entonces 4,4 &lt; ${R('20')} &lt; 4,5.</p>
<p><b>Redondear</b> a una cifra: mira la siguiente; si es 5 o más, sube. <b>Truncar</b>: corta sin mirar. Con π = 3,14159…: redondeado a la milésima 3,142; truncado a la milésima 3,141.</p>
${H("Comparar sumas de raíces")}
<p>Si ambos números son positivos, compara sus cuadrados.</p>
${PP(`¿Qué es mayor, ${R('3')} + ${R('5')} o ${R('2')} + ${R('6')}?`,[`(${R('3')} + ${R('5')})² = 8 + 2${R('15')}`,`(${R('2')} + ${R('6')})² = 8 + 2${R('12')}`,`Como ${R('15')} &gt; ${R('12')}, el primero tiene cuadrado mayor`],`${R('3')} + ${R('5')}`)}
${H("Racionalizar raíces cúbicas")}
<p>Para ${F('1','∛2')} hay que completar un cubo: ∛2 · ∛4 = ∛8 = 2. Entonces ${F('1','∛2')} = ${F('∛4','2')}.</p>
${OJO(`al racionalizar ${F('a','b + √c')} el denominador queda b² − c, que puede ser negativo. Cuida el signo final: ${F('3','2 + √7')} = ${F('3(2 − √7)','4 − 7')} = −(2 − √7) = √7 − 2.`)}`
],
nuevas:[
{t:"Materia completa: el conjunto de los números reales",body:`
${H("1. Los conjuntos numéricos")}
${TB([["Conjunto","Símbolo","Qué contiene","Ejemplos"],["Naturales","ℕ","Para contar","1, 2, 3, 100"],["Cardinales","ℕ₀","Naturales y el cero","0, 1, 2"],["Enteros","ℤ","Naturales, cero y negativos","−7, 0, 12"],["Racionales","ℚ",`Todo número de la forma ${F('a','b')}, a y b enteros, b ≠ 0`,`${F('2','3')}, −0,5, 0,333…, 4`],["Irracionales","𝕀","Decimales infinitos no periódicos",`${R('2')}, π, ${R('3')} + 1`],["Reales","ℝ","Racionales e irracionales juntos","todos los anteriores"]])}
<p>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ y 𝕀 ⊂ ℝ. Un número no puede ser racional e irracional al mismo tiempo: ℚ y 𝕀 no tienen elementos comunes.</p>
${H("2. Densidad y recta numérica")}
<p>Entre dos números reales distintos siempre hay infinitos números (racionales e irracionales). Por ejemplo, entre ${F('1','3')} y ${F('1','2')} está su promedio, ${F('5','12')}. Por eso no existe "el siguiente" de un racional.</p>
<p>Cada real corresponde a un punto de la recta numérica, y cada punto a un real. ${R('2')} se puede ubicar con regla y compás: es la diagonal de un cuadrado de lado 1.</p>
${H("3. Raíces")}
${UL([`${R('a')} con a ≥ 0 es el número no negativo cuyo cuadrado es a. ${R('9')} = 3 (no ±3)`,`La raíz cuadrada de un negativo no es un número real; la raíz cúbica sí existe: ∛(−8) = −2`,`${R('a²')} = |a|. Por ejemplo, ${R('(−5)²')} = 5`,`Una raíz cuadrada de un natural es racional solo si ese natural es cuadrado perfecto`])}
${H("4. Racionalización (tres casos)")}
${TB([["Denominador","Se multiplica por","Ejemplo"],[`${R('b')}`,`${R('b')}`,`${F('10','√5')} = ${F('10√5','5')} = 2√5`],[`a ± ${R('b')} o ${R('a')} ± ${R('b')}`,"el conjugado (cambia el signo del medio)",`${F('4','√7 − √3')} = ${F('4(√7 + √3)','4')} = √7 + √3`],[`∛a`,`∛a²`,`${F('6','∛3')} = ${F('6∛9','3')} = 2∛9`]])}
${H("5. Aproximación y error")}
<p>El error de una aproximación es la diferencia (en valor absoluto) entre el valor real y el aproximado. Si ${R('2')} = 1,41421… y se usa 1,41, el error es cerca de 0,0042. Mientras más decimales, menor error.</p>
${FOR(`Racional ⇔ decimal finito o periódico`,`Periódico puro: ${F('período','99…9')} · Semiperiódico: ${F('número − ante período','99…900…0')}`,`a<sup>m/n</sup> = <sup>n</sup>√a<sup>m</sup>`,`(√a + √b)(√a − √b) = a − b`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,"Una baldosa cuadrada tiene un área de 50 cm². ¿Cuál de las siguientes afirmaciones sobre la medida de su lado es correcta?",["Es un número racional","Mide 25 cm","Está entre 7 cm y 8 cm",`Mide 10${R('5')} cm`],[`El lado es ${R('50')} = 5${R('2')} cm, que es irracional: A es falsa`,"B confunde la raíz con la mitad de 50",`49 &lt; 50 &lt; 64, entonces 7 &lt; ${R('50')} &lt; 8: C es verdadera`,`D: (10${R('5')})² = 500, no 50`],"C")}
${PAES(2,`Sean p = ${R('3')} y q = ${R('12')}. ¿Cuál(es) de las siguientes afirmaciones es (son) verdadera(s)?<br>I) p · q es racional.<br>II) p + q es racional.<br>III) ${F('q','p')} es racional.`,["Solo I","Solo II","Solo I y III","Solo II y III","I, II y III"],[`I) ${R('3')} · ${R('12')} = ${R('36')} = 6 → racional ✓`,`II) ${R('3')} + 2${R('3')} = 3${R('3')} → irracional ✗`,`III) ${R('12')} ÷ ${R('3')} = ${R('4')} = 2 → racional ✓`],"C (solo I y III)")}
${PAES(3,`Un estudiante quiere escribir 0,1222… (solo se repite el 2) como fracción. ¿Cuál es la fracción correcta?`,[F('11','90'),F('12','99'),F('122','1.000'),F('11','99')],["Es semiperiódico: 1 cifra no periódica (el 1) y 1 periódica (el 2)",`${F('12 − 1','90')} = ${F('11','90')}`,`B trata el número como periódico puro (sería 0,1212…)`,`C trata el número como finito`],F('11','90'))}
${PAES(4,`Tres varillas miden a = 3${R('3')} m, b = 2${R('7')} m y c = 5,2 m. ¿Cuál es el orden de menor a mayor?`,["a &lt; c &lt; b","c &lt; a &lt; b","a &lt; b &lt; c","b &lt; c &lt; a"],[`a = ${R('27')}, b = ${R('28')}`,"c = 5,2 = √27,04 (porque 5,2² = 27,04)","27 &lt; 27,04 &lt; 28"],"A")}
${PAES(5,`¿Cuál es el valor de ${F('4','√7 − √3')} − ${R('7')}?`,[R('3'),`−${R('3')}`,`2${R('7')} + ${R('3')}`,"0"],[`Racionaliza: ${F('4(√7 + √3)','7 − 3')} = ${R('7')} + ${R('3')}`,`Resta ${R('7')}: queda ${R('3')}`],R('3'))}
${PAES(6,`¿Cuál es el valor de 16<sup>3/4</sup> · (0,25)<sup>−1/2</sup>?`,["16","8","4","32"],[`16<sup>3/4</sup> = (<sup>4</sup>√16)³ = 2³ = 8`,`0,25 = ${F('1','4')} → (${F('1','4')})<sup>−1/2</sup> = 4<sup>1/2</sup> = 2`,"8 · 2 = 16"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Resuelve en tu cuaderno y luego revisa. Van de básico a nivel PAES.",[
[`¿Cuáles de estos números son irracionales: ${R('45')}, ${R('0,09')}, 2π, ${R(F('18','2'))}?`,`${R('45')} = 3${R('5')} (irracional); ${R('0,09')} = 0,3 (racional); 2π (irracional); ${R('9')} = 3 (racional). <b>Irracionales: ${R('45')} y 2π.</b>`],
[`Escribe 0,363636… como fracción irreducible.`,`${F('36','99')} = <b>${F('4','11')}</b>.`],
[`Escribe 1,2333… como fracción irreducible.`,`${F('123 − 12','90')} = ${F('111','90')} = <b>${F('37','30')}</b>. Comprueba: 37 ÷ 30 = 1,2333…`],
[`Reduce ${R('75')} − ${R('27')} + ${R('12')}.`,`5${R('3')} − 3${R('3')} + 2${R('3')} = <b>4${R('3')}</b>.`],
[`Desarrolla (2${R('3')} − 1)².`,`(2${R('3')})² − 2 · 2${R('3')} · 1 + 1 = 12 − 4${R('3')} + 1 = <b>13 − 4${R('3')}</b>.`],
[`Racionaliza ${F('10','√5')}.`,`${F('10√5','5')} = <b>2${R('5')}</b>.`],
[`Racionaliza ${F('3','2 + √7')}.`,`${F('3(2 − √7)','4 − 7')} = ${F('3(2 − √7)','−3')} = −2 + ${R('7')} = <b>${R('7')} − 2</b>.`],
[`¿Entre qué enteros consecutivos está −${R('30')}?`,`25 &lt; 30 &lt; 36 → 5 &lt; ${R('30')} &lt; 6 → <b>−6 &lt; −${R('30')} &lt; −5</b>. Ojo con el orden en los negativos.`],
[`Ordena de menor a mayor: 2${R('5')}, 3${R('2')}, ${R('19')}.`,`${R('20')}, ${R('18')}, ${R('19')} → <b>3${R('2')} &lt; ${R('19')} &lt; 2${R('5')}</b>.`],
[`Calcula 8<sup>−2/3</sup>.`,`${F('1','8<sup>2/3</sup>')} = ${F('1','(∛8)²')} = <b>${F('1','4')}</b>.`],
[`¿Cuál(es) es (son) <b>siempre</b> verdadera(s)? I) Si a es irracional, a² es irracional. II) Si a es racional distinto de 0 y b irracional, ${F('a','b')} es irracional. III) La suma de dos irracionales positivos es irracional.`,`I) Falsa: (${R('2')})² = 2. II) Verdadera. III) Falsa: ${R('2')} y 3 − ${R('2')} son irracionales positivos y suman 3. <b>Solo II.</b>`],
[`Redondea y trunca ${R('10')} = 3,16227… a la milésima.`,`Redondeo: la cifra siguiente a la milésima es 2 (menor que 5) → <b>3,162</b>. Truncamiento: <b>3,162</b>. Aquí coinciden; con π (3,14159…) no: 3,142 y 3,141.`]
])},

{t:"Errores típicos y trampas",body:`${ERR([[`${R('2')} + ${R('3')} = ${R('5')}`,`no se pueden juntar: ${R('2')} + ${R('3')} ≈ 3,15, mientras ${R('5')} ≈ 2,24`],[`${R('9 + 16')} = 3 + 4 = 7`,`${R('25')} = 5. La raíz no se reparte en una suma`],[`(${R('3')} + 1)² = 3 + 1`,`es 4 + 2${R('3')} (falta el doble producto)`],[`0,999… es menor que 1`,`0,999… = ${F('9','9')} = 1, son el mismo número`],[`"un decimal infinito es irracional"`,`solo si NO es periódico: 0,333… es racional`],[`${R('(−4)²')} = −4`,`${R('16')} = 4. La raíz cuadrada nunca da negativo`]])}
${OJO("en las preguntas de \"siempre verdadera\", un solo contraejemplo basta para descartar una afirmación. Ten a mano √2, −√2, 3 − √2 y √8.")}`}
]};

/* ===================== 2. MATEMÁTICA FINANCIERA ===================== */
M.financiera={
add:[
`${H("Despejar en el interés simple")}
<p>De I = C · i · t se puede despejar cualquier dato: C = ${F('I','i · t')}, i = ${F('I','C · t')}, t = ${F('I','C · i')}.</p>
${PP("Un capital de $1.500.000 generó $90.000 de interés simple en 2 años. ¿Cuál fue la tasa anual?",[`i = ${F('90.000','1.500.000 · 2')} = ${F('90.000','3.000.000')} = 0,03`,"0,03 = 3%"],"3% anual")}
${PP("¿Cuánto interés generan $600.000 al 1,5% mensual simple durante 8 meses?",["Tasa y tiempo ya están en meses","I = 600.000 · 0,015 · 8 = 72.000"],"$72.000")}
<p>Con interés simple el monto crece como una <b>función lineal</b>: M(t) = C + C · i · t. Su gráfico es una recta de pendiente C · i (lo que se gana por período).</p>`,

`${H("Despejar el capital y el tiempo")}
${PP("¿Cuánto hay que depositar hoy al 10% anual compuesto para tener $1.331.000 en 3 años?",[`C · 1,1³ = 1.331.000`,`1,1³ = 1,331`,`C = ${F('1.331.000','1,331')} = 1.000.000`],"$1.000.000")}
${PP("¿Cuántos años tarda en duplicarse un capital al 10% anual compuesto? (log 2 ≈ 0,301; log 1,1 ≈ 0,0414)",[`1,1ⁿ = 2 → n = ${F('log 2','log 1,1')}`,`n ≈ ${F('0,301','0,0414')} ≈ 7,27`,"Los intereses se pagan por año completo: a los 7 años todavía no se duplica, a los 8 sí"],"8 años")}
${H("Tasas equivalentes")}
<p>Una tasa mensual compuesta no equivale a 12 veces esa tasa anual. El 1% mensual compuesto equivale a 1,01¹² − 1 ≈ 0,1268, o sea, cerca de <b>12,68% anual</b>, más que 12%.</p>
<p>Si dicen "12% anual capitalizable mensualmente", cada mes se aplica 12% ÷ 12 = 1%, y en un año el factor es 1,01¹².</p>`,

`${H("Comparar créditos: la CAE")}
<p>Para comparar créditos en Chile se usa la <b>CAE</b> (carga anual equivalente): un porcentaje que resume todos los costos del crédito (intereses, seguros, comisiones). Entre dos créditos por el mismo monto y plazo, conviene el de menor CAE.</p>
${H("Inflación, IPC y UF")}
<p>La inflación es el alza general de precios; se mide con el IPC. La UF se reajusta según la inflación, así que una deuda en UF mantiene su valor "real" aunque cambie en pesos.</p>
${PP("Un depósito rinde 5% en un año y la inflación fue 3%. ¿Cuánto creció realmente el poder de compra?",[`Factor del dinero: 1,05; factor de los precios: 1,03`,`${F('1,05','1,03')} ≈ 1,0194`],"cerca de 1,9% (no exactamente 2%)")}
${H("Por qué conviene ahorrar temprano")}
<p>$1.000.000 al 4% anual compuesto: en 20 años llega a 1,04²⁰ ≈ 2,19 millones; en 40 años a 1,04⁴⁰ ≈ 4,80 millones. El doble de tiempo da más del doble de dinero.</p>`,

`${H("Suma de una progresión geométrica")}
<p class="key">Sₙ = a₁ · ${F('rⁿ − 1','r − 1')} &nbsp;(r ≠ 1)</p>
${PP("Calcula 3 + 6 + 12 + … (6 términos)",["a₁ = 3, r = 2, n = 6",`S₆ = 3 · ${F('2⁶ − 1','2 − 1')} = 3 · 63`,"Comprueba: 3 + 6 + 12 + 24 + 48 + 96 = 189"],"189")}
${H("¿Qué número de término es?")}
${PP("¿Qué lugar ocupa 203 en la progresión 7, 11, 15, …?",["d = 4","203 = 7 + (n − 1) · 4 → (n − 1) · 4 = 196 → n − 1 = 49"],"n = 50")}
<p>Una progresión aritmética es una función lineal (sus puntos están sobre una recta); una geométrica de razón positiva es una función exponencial.</p>`
],
nuevas:[
{t:"Materia completa: interés, créditos y progresiones",body:`
${H("1. Vocabulario")}
${UL(["<b>Capital (C):</b> dinero inicial que se deposita o se pide","<b>Tasa (i):</b> porcentaje que se gana o paga por período. Siempre se usa en decimal: 4% = 0,04","<b>Período (t o n):</b> cantidad de unidades de tiempo (meses, años). Debe coincidir con la unidad de la tasa","<b>Interés (I):</b> lo que se gana o paga, sin contar el capital","<b>Monto (M):</b> capital + interés"])}
${H("2. Simple versus compuesto")}
<p>$1.000.000 al 10% anual:</p>
${TB([["Año","Simple","Compuesto"],["0","1.000.000","1.000.000"],["1","1.100.000","1.100.000"],["2","1.200.000","1.210.000"],["3","1.300.000","1.331.000"],["4","1.400.000","1.464.100"],["5","1.500.000","1.610.510"]])}
<p>En el primer período son iguales. Después el compuesto siempre gana (con la misma tasa), y la diferencia crece cada año. El simple forma una <b>progresión aritmética</b> (suma 100.000); el compuesto, una <b>geométrica</b> (multiplica por 1,1).</p>
${H("3. Depreciación y pérdidas porcentuales")}
<p>Si algo pierde un porcentaje d cada período, su valor es V = V₀ · (1 − d)ᵗ. Un auto de $10.000.000 que pierde 15% anual vale 10.000.000 · 0,85ᵗ.</p>
${H("4. Créditos")}
${UL(["Total pagado = número de cuotas × valor de la cuota (más el pie, si hay)","Costo del crédito = total pagado − monto pedido","Porcentaje de costo = costo ÷ monto pedido","Un crédito hipotecario pide un <b>pie</b> (porcentaje del precio) y financia el resto"])}
${H("5. Ahorro con depósitos periódicos")}
<p>Si se depositan $100.000 al inicio de cada año durante 3 años, al 10% anual compuesto, al final del tercer año el primer depósito creció 3 años, el segundo 2 y el tercero 1:</p>
<p>100.000 · (1,1³ + 1,1² + 1,1) = 100.000 · (1,331 + 1,21 + 1,1) = <b>$364.100</b>. Es una suma geométrica.</p>
${H("6. Progresiones")}
${TB([["","Aritmética","Geométrica"],["Regla","Se suma d","Se multiplica por r"],["Término n","aₙ = a₁ + (n − 1)d","aₙ = a₁ · rⁿ⁻¹"],["Suma de n términos",`Sₙ = ${F('n(a₁ + aₙ)','2')}`,`Sₙ = a₁ · ${F('rⁿ − 1','r − 1')}`],["Gráfico","Puntos en una recta","Puntos en una curva exponencial"]],true)}
<p>Para ver si 5, 10, 20, 40 es geométrica: 10 ÷ 5 = 20 ÷ 10 = 40 ÷ 20 = 2 ✓. Para 5, 10, 15, 20: la resta constante es 5 → aritmética.</p>
${FOR(`Simple: I = C·i·t · M = C(1 + i·t)`,`Compuesto: M = C(1 + i)ⁿ`,`Depreciación: V = V₀(1 − d)ᵗ`,`aₙ = a₁ + (n − 1)d · Sₙ = n(a₁ + aₙ)/2`,`aₙ = a₁ rⁿ⁻¹ · Sₙ = a₁(rⁿ − 1)/(r − 1)`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,"Camila tiene $2.000.000 para invertir durante 3 años. El banco A ofrece 6% anual de interés simple y el banco B, 5,5% anual de interés compuesto. ¿Cuál afirmación es correcta?",["El banco B entrega más, porque el interés compuesto siempre gana","El banco A entrega más dinero al cabo de 3 años","Ambos entregan lo mismo","No se puede comparar porque las tasas son distintas"],["Banco A: 2.000.000 · (1 + 0,06 · 3) = 2.000.000 · 1,18 = $2.360.000","Banco B: 2.000.000 · 1,055³ = 2.000.000 · 1,174241… ≈ $2.348.483","A entrega unos $11.500 más","A es falsa: el compuesto gana solo si las tasas son iguales"],"B")}
${PAES(2,"Un auto cuesta hoy $12.000.000 y cada año pierde el 15% del valor que tenía el año anterior. ¿Qué expresión representa su valor después de n años?",["12.000.000 · 0,15ⁿ","12.000.000 · (1 − 0,15n)","12.000.000 · 0,85ⁿ","12.000.000 · 1,15ⁿ"],["Cada año conserva el 85%: se multiplica por 0,85","Tras n años: 12.000.000 · 0,85ⁿ","A usaría solo lo que pierde; B es una pérdida simple (lineal); D es un aumento"],"C")}
${PAES(3,"Un televisor de $1.500.000 se compra en 18 cuotas de $98.000. ¿En qué porcentaje supera el total pagado al precio contado?",["17,6%","15%","82,4%","6,5%"],["Total: 18 · 98.000 = 1.764.000","Diferencia: 1.764.000 − 1.500.000 = 264.000",`Sobre el contado: ${F('264.000','1.500.000')} = 0,176`],"A")}
${PAES(4,`En un teatro, la primera fila tiene 20 butacas y cada fila tiene 2 más que la anterior. Hay 15 filas. ¿Cuál(es) es (son) verdadera(s)?<br>I) La fila 15 tiene 48 butacas.<br>II) El teatro tiene 510 butacas.<br>III) La fila 10 tiene 40 butacas.`,["Solo I","Solo I y II","Solo I y III","I, II y III"],["I) a₁₅ = 20 + 14 · 2 = 48 ✓",`II) S₁₅ = ${F('15 · (20 + 48)','2')} = 15 · 34 = 510 ✓`,"III) a₁₀ = 20 + 9 · 2 = 38 ✗"],"B")}
${PAES(5,"Un capital se deposita al 8% anual compuesto. ¿Cuál es el menor número de años completos para que el capital al menos se duplique? (1,08⁹ ≈ 1,999 y 1,08¹⁰ ≈ 2,159)",["9","10","13","16"],["Se necesita 1,08ⁿ ≥ 2","Con n = 9 el factor es 1,999…: le falta muy poco, pero no llega","Con n = 10 ya supera 2","C sale de pensar como interés simple (100% ÷ 8% = 12,5 → 13 años); D mezcla los datos (2 · 8)"],"B")}
${PAES(6,"Un arriendo cuesta 15 UF mensuales. Supón que la UF sube de $37.000 a $38.000. ¿Cuánto aumenta el arriendo en pesos?",["$15.000","$1.000","$570.000","No cambia"],["Antes: 15 · 37.000 = 555.000","Después: 15 · 38.000 = 570.000","Aumento: 15 · 1.000 = 15.000"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Usa calculadora solo para revisar. Primero plantea la expresión.",[
["Calcula el interés y el monto de $800.000 al 2% mensual simple durante 6 meses.","I = 800.000 · 0,02 · 6 = <b>$96.000</b>; M = <b>$896.000</b>."],
["¿Cuánto hay tras 2 años si se depositan $500.000 al 4% anual compuesto?","500.000 · 1,04² = 500.000 · 1,0816 = <b>$540.800</b>."],
["Un capital de $2.000.000 se convierte en $2.240.000 en 3 años con interés simple. ¿Cuál es la tasa anual?",`I = 240.000 → i = ${F('240.000','2.000.000 · 3')} = 0,04 → <b>4%</b>.`],
["¿Qué capital, al 10% anual compuesto, se convierte en $1.452.000 en 2 años?",`C = ${F('1.452.000','1,21')} = <b>$1.200.000</b>.`],
["¿A qué tasa anual equivale, aproximadamente, un 2% mensual compuesto? (1,02¹² ≈ 1,268)","1,268 − 1 = 0,268 → <b>cerca de 26,8% anual</b> (no 24%)."],
["Un notebook de $900.000 pierde 20% de su valor cada año. ¿Cuánto vale a los 2 años?","900.000 · 0,8² = 900.000 · 0,64 = <b>$576.000</b>."],
["En una progresión aritmética a₁ = 12 y d = −3. ¿Cuánto vale a₁₅?","a₁₅ = 12 + 14 · (−3) = 12 − 42 = <b>−30</b>."],
["Calcula 5 + 9 + 13 + … + 81.",`n = ${F('81 − 5','4')} + 1 = 20. S = ${F('20 · (5 + 81)','2')} = <b>860</b>.`],
["Suma los 6 primeros términos de la progresión 5, 10, 20, …",`S₆ = 5 · ${F('2⁶ − 1','1')} = 5 · 63 = <b>315</b>.`],
["Un auto de $9.000.000 se compra con 20% de pie y el resto en 36 cuotas de $250.000. ¿Qué porcentaje de lo financiado se paga de más?",`Pie: 1.800.000; financiado: 7.200.000. Cuotas: 36 · 250.000 = 9.000.000. De más: 1.800.000. ${F('1.800.000','7.200.000')} = <b>25%</b>.`],
["Una colonia de 2.000 bacterias se triplica cada 2 horas. ¿Cuántas hay a las 8 horas?","8 horas = 4 períodos: 2.000 · 3⁴ = 2.000 · 81 = <b>162.000</b>."],
["Con igual capital y tasa, ¿cuál(es) es (son) verdadera(s)? I) Tras el primer período, simple y compuesto dan lo mismo. II) El monto compuesto crece linealmente. III) Los montos con interés simple forman una progresión aritmética.","I ✓ (C(1 + i) en ambos). II ✗ (crece exponencialmente). III ✓ (se suma C·i cada período). <b>Solo I y III.</b>"]
])},

{t:"Errores típicos y trampas",body:`${ERR([["Usar la tasa en porcentaje: 1.000.000 · 5 · 2","pasar a decimal: 1.000.000 · 0,05 · 2"],["Tasa anual con tiempo en meses sin convertir","misma unidad: 3% mensual con 2 años → 24 meses"],["C(1 + i)ⁿ con i = 3 para el 3%","i = 0,03 → C · 1,03ⁿ"],["Perder 10% y luego ganar 10% deja igual","0,9 · 1,1 = 0,99: queda 1% menos"],["Porcentaje de costo de un crédito sobre el total pagado","se calcula sobre el monto pedido (o el precio contado)"],["Sₙ geométrica = n · a₁ · r","usa a₁(rⁿ − 1)/(r − 1)"]])}
${OJO("en las preguntas de \"¿qué expresión representa…?\", identifica el factor por período (1 + i para crecer, 1 − d para bajar) y el exponente (cantidad de períodos). Con eso descartas casi todas las alternativas.")}`}
]};

/* ===================== 3. LOGARITMOS ===================== */
M.logaritmos={
add:[
`${H("Más casos de la definición")}
${UL([`Decimales: log 0,001 = −3, porque 10⁻³ = 0,001`,`Base fraccionaria: log<sub>1/2</sub> 8 = −3, porque (${F('1','2')})⁻³ = 2³ = 8`,`Resultado fraccionario: log₈ 4 = ${F('2','3')}, porque 8ˣ = 4 → 2³ˣ = 2² → x = ${F('2','3')}`,`Raíces: log₅ ${R('5')} = ${F('1','2')}, porque ${R('5')} = 5<sup>1/2</sup>`])}
${H("Dos identidades que salen de la definición")}
<p class="key">b<sup>log<sub>b</sub> a</sup> = a &nbsp;·&nbsp; log<sub>b</sub>(bˣ) = x</p>
<p>Ejemplos: 10<sup>log 7</sup> = 7 · log₃ 3⁵ = 5 · 2<sup>log₂ 9</sup> = 9.</p>
<p><b>Logaritmo natural:</b> ln x es el logaritmo en base e (e ≈ 2,718). Cumple las mismas propiedades; ln e = 1 y ln 1 = 0.</p>`,

`${H("Propiedades derivadas")}
${UL([`log<sub>bⁿ</sub> aᵐ = ${F('m','n')} · log<sub>b</sub> a. Ejemplo: log₄ 32 = log<sub>2²</sub> 2⁵ = ${F('5','2')}`,`log<sub>b</sub> a = ${F('1','log<sub>a</sub> b')}. Ejemplo: si log₃ 7 = k, entonces log₇ 3 = ${F('1','k')}`,`Cadena: log<sub>b</sub> a · log<sub>a</sub> c = log<sub>b</sub> c. Ejemplo: log₂ 5 · log₅ 8 = log₂ 8 = 3`])}
${PP("Escribe como un solo logaritmo y calcula: 2 log 3 + log 4 − log 6",["Potencia: 2 log 3 = log 9","Producto: log 9 + log 4 = log 36","Cociente: log 36 − log 6 = log 6"],"log 6 ≈ 0,778")}`,

`${H("Más valores con log 2 ≈ 0,301 y log 3 ≈ 0,477")}
${TB([["Número","Cómo se descompone","Valor aproximado"],["4","2²","0,602"],["5","10 ÷ 2","0,699"],["8","2³","0,903"],["9","3²","0,954"],["15","3 · 5","1,176"],["0,2","2 ÷ 10","−0,699"],[R('3'),"3<sup>1/2</sup>","0,2385"],["log₂ 3",`${F('log 3','log 2')}`,"≈ 1,585"]])}
${H("Cantidad de cifras de un número grande")}
<p>Si log N = 30,1, entonces N = 10<sup>30,1</sup>, que está entre 10³⁰ y 10³¹: tiene <b>31 cifras</b>. Por ejemplo, log 2¹⁰⁰ = 100 · 0,301 = 30,1.</p>`,

`${H("Ecuaciones con distinta base")}
${PP("Resuelve 2ˣ = 3",["No se pueden igualar bases: aplica log a ambos lados","x · log 2 = log 3",`x = ${F('log 3','log 2')} ≈ ${F('0,477','0,301')} ≈ 1,585`],"x ≈ 1,585")}
${H("Ecuaciones que se resuelven con cambio de variable")}
${PP("Resuelve 9ˣ − 4 · 3ˣ + 3 = 0",["9ˣ = (3ˣ)². Llama u = 3ˣ","u² − 4u + 3 = 0 → (u − 1)(u − 3) = 0 → u = 1 o u = 3","3ˣ = 1 → x = 0; 3ˣ = 3 → x = 1"],"x = 0 o x = 1")}
${H("Igualar argumentos")}
<p>Si log<sub>b</sub> M = log<sub>b</sub> N, entonces M = N (y deben ser positivos). log(2x + 1) = log(x + 4) → 2x + 1 = x + 4 → x = 3; revisa: 7 &gt; 0 ✓.</p>`
],
nuevas:[
{t:"Materia completa: logaritmos y sus aplicaciones",body:`
${H("1. Definición y condiciones")}
<p class="key">log<sub>b</sub> a = c ⇔ b<sup>c</sup> = a, con b &gt; 0, b ≠ 1 y a &gt; 0</p>
<p>a es el <b>argumento</b>, b la <b>base</b> y c el <b>logaritmo</b>. Si no se escribe la base, es 10 (logaritmo decimal). El logaritmo sí puede ser negativo o cero; el argumento no.</p>
${H("2. Todas las propiedades")}
${TB([["Propiedad","Fórmula","Ejemplo"],["Logaritmo de 1","log<sub>b</sub> 1 = 0","log₇ 1 = 0"],["Logaritmo de la base","log<sub>b</sub> b = 1","log 10 = 1"],["Producto","log(a·c) = log a + log c","log 2 + log 5 = log 10 = 1"],["Cociente",`log(${F('a','c')}) = log a − log c`,"log 300 − log 3 = 2"],["Potencia","log aⁿ = n log a","log 10⁵ = 5"],["Raíz",`log <sup>n</sup>√a = ${F('1','n')} log a`,`log ${R('10')} = ${F('1','2')}`],["Cambio de base",`log<sub>b</sub> a = ${F('log a','log b')}`,`log₂ 10 = ${F('1','log 2')} ≈ 3,32`]])}
${H("3. Ecuaciones exponenciales")}
${UL(["<b>Igualar bases:</b> 4ˣ⁺¹ = 8 → 2²ˣ⁺² = 2³ → 2x + 2 = 3 → x = ½","<b>Aplicar logaritmo:</b> 5ˣ = 20 → x = log 20 ÷ log 5","<b>Cambio de variable:</b> cuando aparecen 4ˣ y 2ˣ, o 9ˣ y 3ˣ"])}
${H("4. Ecuaciones logarítmicas")}
<ol class="steps"><li>Junta los logaritmos con las propiedades hasta tener uno solo de cada lado</li><li>Pasa a potencia (o iguala argumentos)</li><li>Resuelve la ecuación que queda</li><li><b>Comprueba</b>: todo argumento debe quedar positivo</li></ol>
${H("5. Escalas logarítmicas")}
${TB([["Escala","Fórmula","Qué significa sumar 1"],["pH","pH = −log[H⁺]","La acidez (concentración de H⁺) se divide por 10"],["Richter",`M = log ${F('A','A₀')}`,"La amplitud se multiplica por 10"],["Decibeles",`β = 10 · log ${F('I','I₀')}`,"Sumar 10 dB multiplica la intensidad por 10"]])}
<p>En todas, una diferencia de k unidades significa un factor 10ᵏ (en decibeles, 10 dB equivalen a un factor 10).</p>
${H("6. Despejar tiempos en modelos exponenciales")}
<p>Si P = P₀ · bᵗ y quieres el tiempo para llegar a P: t = ${F('log(P ÷ P₀)','log b')}. Por ejemplo, ¿cuándo 500 · 2ᵗ llega a 4.000? 2ᵗ = 8 → t = 3.</p>
${FOR(`log<sub>b</sub> a = c ⇔ bᶜ = a`,`log(ac) = log a + log c · log(a/c) = log a − log c`,`log aⁿ = n log a`,`log<sub>b</sub> a = log a / log b`,`b<sup>log<sub>b</sub> a</sup> = a`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,`La magnitud de un sismo se calcula con M = log ${F('A','A₀')}, donde A es la amplitud registrada y A₀ una amplitud de referencia. Si la amplitud de un sismo es 1.000 veces la de otro, ¿cuánto mayor es su magnitud?`,["3 unidades","1.000 unidades","30 unidades","300 unidades"],[`M₁ − M₂ = log ${F('A₁','A₀')} − log ${F('A₂','A₀')} = log ${F('A₁','A₂')}`,"log 1.000 = 3"],"A")}
${PAES(2,"Un jugo tiene pH 3 y el agua pura pH 7. ¿Cuántas veces mayor es la concentración de H⁺ del jugo que la del agua?",["10.000 veces","4 veces","4.000 veces",`${F('7','3')} veces`],["[H⁺] = 10<sup>−pH</sup>","Jugo: 10⁻³; agua: 10⁻⁷",`${F('10⁻³','10⁻⁷')} = 10⁴ = 10.000`,"B resta los pH sin pensar que la escala es logarítmica"],"A")}
${PAES(3,"Un cultivo tiene 500 bacterias y su cantidad se duplica cada 3 horas: P(t) = 500 · 2<sup>t/3</sup>. ¿Después de cuántas horas habrá 16.000 bacterias?",["15 horas","5 horas","32 horas","96 horas"],[`2<sup>t/3</sup> = ${F('16.000','500')} = 32 = 2⁵`,`${F('t','3')} = 5 → t = 15`,"B es el número de duplicaciones, no las horas"],"A")}
${PAES(4,"¿Cuál de las siguientes expresiones es igual a log₃ 20?",[`${F('1 + log 2','log 3')}`,"1 + log 2 − log 3","(log 2 + log 10) · log 3",`${F('20','3')}`],[`Cambio de base: log₃ 20 = ${F('log 20','log 3')}`,"log 20 = log(2 · 10) = log 2 + 1","B y C confunden la división con resta o multiplicación"],"A")}
${PAES(5,`¿Cuál(es) de las siguientes igualdades es (son) verdadera(s)?<br>I) log 5 + log 20 = 2<br>II) log₂ 6 − log₂ 3 = 1<br>III) (log 3)² = 2 log 3`,["Solo I","Solo II","Solo I y II","I, II y III"],["I) log 100 = 2 ✓","II) log₂ 2 = 1 ✓","III) (log 3)² ≈ 0,228 y 2 log 3 ≈ 0,954 ✗: la propiedad de la potencia es para log(3²)"],"C")}
${PAES(6,`Para resolver log(x + 1) + log(x − 1) = log 8, Daniela escribió:<br>Paso 1: log[(x + 1)(x − 1)] = log 8<br>Paso 2: x² − 1 = 8<br>Paso 3: x = 3 o x = −3, y ambas son soluciones.<br>¿Qué afirmación es correcta?`,["El error está en el paso 3","El error está en el paso 1","El error está en el paso 2","No hay error"],["Pasos 1 y 2 están bien (producto e igualar argumentos)","x = −3 deja log(−2), que no existe: hay que descartarla","La única solución es x = 3"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Traduce cada logaritmo a una potencia antes de calcular.",[
["log₅ 125","5³ = 125 → <b>3</b>."],
[`log₂ ${F('1','16')}`,`2⁻⁴ = ${F('1','16')} → <b>−4</b>.`],
["log 0,01","10⁻² → <b>−2</b>."],
["log<sub>1/3</sub> 9",`(${F('1','3')})⁻² = 9 → <b>−2</b>.`],
["log₆ 4 + log₆ 9","log₆ 36 = <b>2</b>."],
["log₂ 40 − log₂ 5","log₂ 8 = <b>3</b>."],
["Si log 2 ≈ 0,301 y log 3 ≈ 0,477, calcula log 36.","36 = 2² · 3² → 2(0,301 + 0,477) = <b>1,556</b>."],
["log₈ 32",`8ˣ = 32 → 2³ˣ = 2⁵ → x = <b>${F('5','3')}</b>.`],
[`Resuelve 2ˣ⁺³ = ${F('1','4')}.`,"2ˣ⁺³ = 2⁻² → x + 3 = −2 → <b>x = −5</b>."],
["Resuelve log₃(2x − 1) = 2.","2x − 1 = 9 → <b>x = 5</b> (argumento 9 &gt; 0 ✓)."],
["Resuelve log₂ x + log₂(x + 2) = 3.","x(x + 2) = 8 → x² + 2x − 8 = 0 → (x + 4)(x − 2) = 0. x = −4 se descarta (log de negativo). <b>x = 2</b>."],
[`El nivel de sonido es β = 10 · log ${F('I','I₀')} (en dB). Si la intensidad de un sonido se multiplica por 1.000, ¿cuántos decibeles aumenta?`,"10 · log 1.000 = 10 · 3 = <b>30 dB</b>."]
])},

{t:"Errores típicos y trampas",body:`${ERR([["log(a + b) = log a + log b","no hay propiedad para la suma de argumentos"],[`${F('log a','log b')} = log(a − b) o log ${F('a','b')}`,`${F('log a','log b')} es un cambio de base: log<sub>b</sub> a`],["log(2x) = 2 log x","log(2x) = log 2 + log x; 2 log x = log(x²)"],["log₂ 0 = 0","no existe; el que vale 0 es log₂ 1"],["Dejar soluciones sin comprobar","descarta las que dejan un argumento ≤ 0"],["−log 10⁻³ = −3","−(−3) = 3"]])}
${OJO("si dudas de una propiedad, pruébala con números fáciles: log 100 + log 10 = 2 + 1 = 3 = log 1.000 ✓; en cambio log(100 + 10) = log 110 ≈ 2,04 ≠ 3.")}`}
]};

/* ===================== 4. RECTAS EN EL PLANO Y SISTEMAS ===================== */
M.rectas={
add:[
`${H("Pendiente, distancia y punto medio")}
${UL([`<b>Pendiente</b> entre (x₁, y₁) y (x₂, y₂): m = ${F('y₂ − y₁','x₂ − x₁')}`,`<b>Distancia:</b> d = ${R('(x₂ − x₁)² + (y₂ − y₁)²')} (es Pitágoras)`,`<b>Punto medio:</b> (${F('x₁ + x₂','2')}, ${F('y₁ + y₂','2')})`])}
${PP("Para A(−2, 5) y B(4, −1), calcula la pendiente, el punto medio y la distancia",[`m = ${F('−1 − 5','4 − (−2)')} = ${F('−6','6')} = −1`,`Punto medio: (${F('−2 + 4','2')}, ${F('5 + (−1)','2')}) = (1, 2)`,`d = ${R('6² + (−6)²')} = ${R('72')} = 6${R('2')}`],"m = −1; M(1, 2); d = 6√2")}
${H("Rectas especiales")}
${UL(["<b>Horizontal</b> y = c: pendiente 0","<b>Vertical</b> x = c: pendiente no definida (no se escribe como y = mx + n)","<b>Por el origen</b> y = mx: n = 0 (proporcionalidad directa)"])}
${H("Cortes con los ejes y ecuación segmentaria")}
<p>Corte con el eje X: haz y = 0. Corte con el eje Y: haz x = 0. En 2x + 3y − 6 = 0: (3, 0) y (0, 2).</p>
<p>Si una recta corta los ejes en (a, 0) y (0, b), su ecuación es ${F('x','a')} + ${F('y','b')} = 1. Con a = 3 y b = 2: ${F('x','3')} + ${F('y','2')} = 1, que multiplicada por 6 da 2x + 3y = 6.</p>
<p><b>Ángulo de inclinación:</b> la pendiente es la tangente del ángulo que forma la recta con el eje X: m = tan θ. Si m = 1, θ = 45°; si m = ${R('3')}, θ = 60°.</p>`,

`${H("Paralela y perpendicular por un punto")}
${PP("Encuentra la paralela a 3x − y + 2 = 0 que pasa por (2, −1)",["Pendiente de la recta dada: y = 3x + 2 → m = 3","Punto-pendiente: y − (−1) = 3(x − 2)","y + 1 = 3x − 6"],"y = 3x − 7")}
${PP("Encuentra la perpendicular a 2x + 5y = 10 que pasa por (2, 3)",[`m₁ = −${F('2','5')}`,`Perpendicular: m = ${F('5','2')} (se da vuelta y cambia el signo)`,`y − 3 = ${F('5','2')}(x − 2) → y = ${F('5','2')}x − 5 + 3`],`y = ${F('5','2')}x − 2`)}
${H("Criterio directo con la forma general")}
<p>Para a₁x + b₁y + c₁ = 0 y a₂x + b₂y + c₂ = 0:</p>
${UL(["Paralelas (o coincidentes): a₁ · b₂ = a₂ · b₁","Perpendiculares: a₁ · a₂ + b₁ · b₂ = 0"])}
<p>Ejemplo: 2x − y = 3 y x + 2y = 4 → 2 · 1 + (−1) · 2 = 0 → perpendiculares.</p>`,

`${H("Tres métodos para resolver un sistema")}
${TB([["Método","Cuándo conviene","Idea"],["Sustitución","Una variable ya está casi despejada","Despejas y reemplazas en la otra"],["Igualación","Las dos vienen como y = …","Igualas las expresiones"],["Reducción","Los coeficientes se pueden cancelar","Sumas o restas las ecuaciones (amplificándolas si hace falta)"]])}
${PP("Resuelve 3x + 2y = 12 y x − y = −1",["De la segunda: x = y − 1","Sustituye: 3(y − 1) + 2y = 12 → 5y − 3 = 12 → y = 3","x = 3 − 1 = 2","Comprueba: 3·2 + 2·3 = 12 ✓; 2 − 3 = −1 ✓"],"(2, 3)")}
${PP("¿Para qué k el sistema kx + 2y = 6 y 3x + y = 3 tiene infinitas soluciones?",[`Se necesita ${F('k','3')} = ${F('2','1')} = ${F('6','3')}`,"2 = 2 ✓ (los términos libres ya cumplen)","k = 6"],"k = 6")}`,

`${H("Figuras formadas por rectas")}
${PP("¿Qué área tiene el triángulo que forma y = −2x + 6 con los ejes?",["Corte con Y: (0, 6)","Corte con X: −2x + 6 = 0 → x = 3 → (3, 0)",`Triángulo rectángulo de catetos 3 y 6: ${F('3 · 6','2')}`],"9 unidades²")}
${H("¿Un punto está en la recta?")}
<p>Reemplaza sus coordenadas: si la igualdad se cumple, el punto pertenece. ¿(4, 5) está en 2x − y = 3? 8 − 5 = 3 ✓. ¿(1, 1)? 2 − 1 = 1 ≠ 3 ✗.</p>
${OJO("al resolver un sistema por gráfico, la solución es el punto de corte. Si las rectas no se cortan dentro del dibujo, igual puede existir la solución fuera de él.")}`
],
nuevas:[
{t:"Materia completa: geometría analítica de la recta",body:`
${H("1. Las formas de la ecuación")}
${TB([["Forma","Ecuación","Se usa cuando conoces"],["Principal","y = mx + n","Pendiente y coeficiente de posición"],["General","ax + by + c = 0","Es la forma \"ordenada\"; m = −a/b, n = −c/b"],["Punto-pendiente","y − y₁ = m(x − x₁)","Un punto y la pendiente"],["Dos puntos",`y − y₁ = ${F('y₂ − y₁','x₂ − x₁')}(x − x₁)`,"Dos puntos"],["Segmentaria",`${F('x','a')} + ${F('y','b')} = 1`,"Los cortes con los ejes"]])}
${H("2. Qué dice la pendiente")}
${UL(["m &gt; 0: la recta sube (creciente) · m &lt; 0: baja · m = 0: horizontal","|m| grande: más inclinada","En un contexto, m es la <b>tasa de cambio</b>: cuánto cambia y por cada unidad de x (pesos por minuto, litros por hora…)","n es el <b>valor inicial</b>: el valor de y cuando x = 0 (costo fijo, cantidad inicial)"])}
${H("3. Posiciones relativas")}
${TB([["Posición","Pendientes","Coef. de posición","Sistema"],["Coincidentes","iguales","iguales","Infinitas soluciones"],["Paralelas","iguales","distintos","Sin solución"],["Secantes","distintas","—","Una solución"],["Perpendiculares","m₁ · m₂ = −1","—","Una solución"]])}
<p>Caso especial: una recta vertical (x = c) y una horizontal (y = k) son perpendiculares, aunque la vertical no tenga pendiente.</p>
${H("4. Sistemas 2 × 2")}
<p>En a₁x + b₁y = c₁, a₂x + b₂y = c₂, compara ${F('a₁','a₂')}, ${F('b₁','b₂')} y ${F('c₁','c₂')}:</p>
${UL([`${F('a₁','a₂')} ≠ ${F('b₁','b₂')}: solución única`,`${F('a₁','a₂')} = ${F('b₁','b₂')} ≠ ${F('c₁','c₂')}: sin solución`,`${F('a₁','a₂')} = ${F('b₁','b₂')} = ${F('c₁','c₂')}: infinitas`])}
${H("5. Modelos lineales en contexto")}
<p>Un plan telefónico cuesta $8.000 fijos más $50 por minuto: C = 50x + 8.000. Comparar dos planes es buscar dónde se cortan sus rectas (punto de equilibrio). A la izquierda del corte conviene el de menor costo fijo; a la derecha, el de menor pendiente.</p>
${FOR(`m = (y₂ − y₁)/(x₂ − x₁)`,`d = √((x₂ − x₁)² + (y₂ − y₁)²)`,`Punto medio: ((x₁ + x₂)/2, (y₁ + y₂)/2)`,`Paralelas m₁ = m₂ · Perpendiculares m₁·m₂ = −1`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,`El plan A de telefonía cobra $8.000 fijos más $50 por minuto, y el plan B, $5.000 fijos más $80 por minuto. ¿Cuál(es) de las siguientes afirmaciones es (son) verdadera(s)?<br>I) Con 100 minutos ambos planes cuestan lo mismo.<br>II) Para más de 100 minutos conviene el plan A.<br>III) Las rectas que representan los costos son paralelas.`,["Solo I","Solo I y II","Solo II y III","I, II y III"],["A: C = 50x + 8.000; B: C = 80x + 5.000","Iguala: 50x + 8.000 = 80x + 5.000 → 30x = 3.000 → x = 100 (costo $13.000) ✓","Después de 100 min, B sube más rápido (pendiente 80 &gt; 50): conviene A ✓","Pendientes distintas: no son paralelas ✗"],"B")}
${PAES(2,"¿Cuál es la ecuación de la recta que pasa por A(−1, 4) y B(3, −4)?",["y = −2x + 2","y = −2x + 6","y = 2x + 6",`y = −${F('1','2')}x + ${F('7','2')}`],[`m = ${F('−4 − 4','3 − (−1)')} = ${F('−8','4')} = −2`,"y − 4 = −2(x + 1) → y = −2x + 2","Comprueba con B: −2 · 3 + 2 = −4 ✓"],"A")}
${PAES(3,`Un camino recto sigue la recta y = ${F('3','4')}x + 3. Desde una casa en P(7, 2) se construirá un acceso perpendicular al camino. ¿Cuál es la ecuación del acceso y cuánto mide?`,["4x + 3y − 34 = 0 y mide 5","3x − 4y − 13 = 0 y mide 5","4x + 3y − 34 = 0 y mide 7","4x − 3y − 22 = 0 y mide 25"],[`Pendiente del acceso: −${F('4','3')}`,`y − 2 = −${F('4','3')}(x − 7) → 3y − 6 = −4x + 28 → 4x + 3y − 34 = 0`,`Intersección: ${F('3','4')}x + 3 = −${F('4','3')}x + ${F('34','3')} → multiplica por 12: 9x + 36 = −16x + 136 → 25x = 100 → x = 4, y = 6`,`Largo: distancia de (7, 2) a (4, 6) = ${R('9 + 16')} = 5`],"A")}
${PAES(4,`Considera el sistema 2x − ky = 3 y 6x + 9y = 9. ¿Cuál(es) es (son) verdadera(s)?<br>I) Si k = −3, tiene infinitas soluciones.<br>II) Si k ≠ −3, tiene solución única.<br>III) Existe un valor de k para el cual no tiene solución.`,["Solo I","Solo I y II","Solo II y III","I, II y III"],[`Razones: ${F('2','6')} = ${F('1','3')}; ${F('−k','9')}; ${F('3','9')} = ${F('1','3')}`,`Si ${F('−k','9')} = ${F('1','3')} → k = −3, las tres razones son iguales: infinitas ✓`,"Si k ≠ −3, las razones de x e y son distintas: única ✓","Para no tener solución, la razón de los términos libres tendría que ser distinta de 1/3, pero siempre es 1/3 ✗"],"B")}
${PAES(5,"Las rectas y = x e y = −x + 6 junto con el eje X forman un triángulo. ¿Cuál es su área?",["9","18","6","36"],["Se cortan donde x = −x + 6 → x = 3, y = 3","y = x corta al eje X en (0, 0); y = −x + 6 en (6, 0)",`Base 6 y altura 3: ${F('6 · 3','2')} = 9`],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Haz un dibujo rápido en cada uno: ayuda a detectar errores de signo.",[
["Calcula la pendiente de la recta que pasa por (1, −2) y (5, 6).",`${F('6 − (−2)','5 − 1')} = ${F('8','4')} = <b>2</b>.`],
["Escribe la ecuación de la recta de pendiente 4 que corta al eje Y en −3.","<b>y = 4x − 3</b>."],
["Encuentra la pendiente y el coeficiente de posición de 4x + 2y − 10 = 0.","2y = −4x + 10 → y = −2x + 5. <b>m = −2, n = 5</b>."],
["Calcula el punto medio y la distancia entre (−3, 1) y (5, 7).",`M = (1, 4); d = ${R('8² + 6²')} = ${R('100')} = <b>10</b>.`],
["¿El punto (2, 5) pertenece a y = 3x − 1?","3 · 2 − 1 = 5 ✓ <b>Sí</b>."],
["Escribe la paralela a y = −x + 4 que pasa por (3, 2).","m = −1: 2 = −3 + n → n = 5. <b>y = −x + 5</b>."],
["Escribe la perpendicular a y = 3x − 2 que pasa por (3, 0).",`m = −${F('1','3')}: 0 = −1 + n → n = 1. <b>y = −${F('1','3')}x + 1</b>.`],
["Resuelve x + y = 10 y 2x − y = 5.","Sumando: 3x = 15 → x = 5, y = 5. <b>(5, 5)</b>."],
["¿Cuántas soluciones tiene 3x − 6y = 9 con x − 2y = 4?",`${F('3','1')} = ${F('−6','−2')} = 3, pero ${F('9','4')} ≠ 3 → paralelas: <b>ninguna</b>.`],
["¿Para qué k son perpendiculares y = kx + 1 y 2x + 3y = 6?",`m₂ = −${F('2','3')} → k · (−${F('2','3')}) = −1 → <b>k = ${F('3','2')}</b>.`],
["Un técnico cobra un cargo fijo más un valor por hora. Por 2 horas cobró $35.000 y por 5 horas $65.000. Escribe el costo C en función de las horas h.",`m = ${F('65.000 − 35.000','5 − 2')} = 10.000 por hora. 35.000 = 20.000 + n → n = 15.000. <b>C = 10.000h + 15.000</b>.`],
["¿Qué área tiene el triángulo que forma 3x + 4y = 24 con los ejes?",`Cortes (8, 0) y (0, 6): ${F('8 · 6','2')} = <b>24</b>.`]
])},

{t:"Errores típicos y trampas",body:`${ERR([["En 3x − 2y + 4 = 0 decir m = 3","despeja y: m = 3/2"],["Perpendicular a m = 2/3 es m = −2/3","es −3/2 (se invierte y cambia el signo)"],["m = (x₂ − x₁)/(y₂ − y₁)","la diferencia de y va arriba"],["Restar en distinto orden arriba y abajo","si arriba es y₂ − y₁, abajo es x₂ − x₁"],["Decir que paralelas tienen infinitas soluciones","paralelas: ninguna; coincidentes: infinitas"],["Comprobar el punto de corte en una sola ecuación","debe cumplir las dos"]])}`}
]};

/* ===================== 5. FUNCIONES POTENCIA, EXPONENCIAL Y LOGARÍTMICA ===================== */
M.funciones={
add:[
`${H("El efecto de a y de n")}
${UL(["|a| &gt; 1 estira el gráfico verticalmente; 0 &lt; |a| &lt; 1 lo achata","a &lt; 0 lo refleja respecto del eje X","Entre 0 y 1, potencias más altas dan valores más chicos: con x = 0,5, x² = 0,25 y x³ = 0,125","Para x &gt; 1 pasa lo contrario: con x = 2, x² = 4 y x³ = 8","Todas las y = xⁿ (n natural) pasan por (0, 0) y (1, 1)"])}
${TB([["x","−2","−1","0","1","2"],["x²","4","1","0","1","4"],["x³","−8","−1","0","1","8"],["−x²","−4","−1","0","−1","−4"]],true)}
<p><b>Exponente negativo:</b> f(x) = x⁻¹ = ${F('1','x')} no está definida en x = 0; su gráfico (hipérbola) tiene dos ramas y se acerca a los ejes sin tocarlos.</p>`,

`${H("Traslaciones y asíntota")}
<p>En f(x) = a · bˣ + k, el gráfico se acerca a la recta horizontal <b>y = k</b> sin tocarla (asíntota). Si a &gt; 0, el recorrido es y &gt; k.</p>
${PP("Analiza f(x) = 2ˣ − 3",["Asíntota: y = −3","Corte con Y: f(0) = 1 − 3 = −2","Corte con X: 2ˣ = 3 → x = log₂ 3 ≈ 1,58","Recorrido: y &gt; −3 · Creciente (base 2 &gt; 1)"],"asíntota y = −3, corta Y en −2")}
<p>f(x) = 2ˣ⁻¹ es 2ˣ corrida 1 unidad a la <b>derecha</b>; f(x) = 2ˣ⁺¹ va a la izquierda.</p>
<p><b>Porcentaje y base:</b> crecer r% por período es multiplicar por 1 + r; decrecer r% es multiplicar por 1 − r. Base 1,07 → crece 7%; base 0,93 → decrece 7%.</p>`,

`${H("Inversa de la exponencial")}
<p>Si y = 2ˣ, despejar x da x = log₂ y. Por eso log₂ x es la inversa de 2ˣ: cambian dominio y recorrido, y los puntos (a, b) pasan a (b, a). (0, 1) en la exponencial ↔ (1, 0) en la logarítmica; (3, 8) ↔ (8, 3).</p>
${H("Traslaciones")}
${PP("Analiza f(x) = log₂(x + 4)",["Dominio: x + 4 &gt; 0 → x &gt; −4","Asíntota vertical: x = −4","Corte con X: x + 4 = 1 → x = −3","Corte con Y: f(0) = log₂ 4 = 2"],"dominio x &gt; −4; corta X en −3 e Y en 2")}
<p>La logarítmica crece muy lento: log₂ 1.024 = 10. Para que log₂ x llegue a 20, x tiene que pasar el millón (2²⁰ = 1.048.576).</p>`,

`${H("Encontrar el modelo a partir de datos")}
${PP("Una población es P(t) = a · bᵗ. Se sabe que P(0) = 300 y P(2) = 1.200. Encuentra el modelo",["P(0) = a · 1 = 300 → a = 300","300 · b² = 1.200 → b² = 4 → b = 2 (b &gt; 0)","P(t) = 300 · 2ᵗ"],"P(t) = 300 · 2ᵗ")}
${H("Lineal o exponencial: mira la tabla")}
${TB([["t","0","1","2","3"],["Lineal","100","120","140","160"],["Exponencial","100","120","144","172,8"]],true)}
<p>En la lineal se <b>suma</b> lo mismo (20); en la exponencial se <b>multiplica</b> por lo mismo (1,2). Al principio se parecen, pero la exponencial termina ganando siempre.</p>`
],
nuevas:[
{t:"Materia completa: las tres familias de funciones",body:`
${H("1. Conceptos básicos")}
${UL(["<b>Dominio:</b> valores de x que se pueden usar","<b>Recorrido:</b> valores que toma y","<b>Creciente:</b> si x aumenta, y aumenta · <b>decreciente:</b> si x aumenta, y disminuye","<b>Asíntota:</b> recta a la que el gráfico se acerca sin tocarla"])}
${H("2. Comparación general")}
${TB([["","Potencia a·xⁿ","Exponencial a·bˣ","Logarítmica log<sub>b</sub> x"],["Dominio","Todos los reales (n natural)","Todos los reales","x &gt; 0"],["Recorrido","n par, a &gt; 0: y ≥ 0; n impar: todos","y &gt; 0 (si a &gt; 0)","Todos los reales"],["Punto clave","(0, 0)","(0, a)","(1, 0)"],["Crece si…","depende de n y a","b &gt; 1","b &gt; 1"],["Asíntota","no tiene","y = 0 (horizontal)","x = 0 (vertical)"]],true)}
${H("3. Función potencia")}
<p>Con n par (x², x⁴) la gráfica es simétrica respecto del eje Y: f(−x) = f(x) (función <b>par</b>). Con n impar (x³, x⁵) es simétrica respecto del origen: f(−x) = −f(x) (función <b>impar</b>).</p>
${H("4. Función exponencial y sus modelos")}
${UL(["Crecimiento porcentual: Q(t) = Q₀ · (1 + r)ᵗ","Decrecimiento porcentual: Q(t) = Q₀ · (1 − r)ᵗ",`Duplicación cada T: Q(t) = Q₀ · 2<sup>t/T</sup>`,`Vida media T (se reduce a la mitad cada T): Q(t) = Q₀ · (${F('1','2')})<sup>t/T</sup>`])}
${H("5. Función logarítmica")}
<p>f(x) = log<sub>b</sub> x es la inversa de bˣ. Si b &gt; 1 crece; si 0 &lt; b &lt; 1 decrece (log<sub>1/2</sub> 8 = −3). Su gráfico es el reflejo de bˣ en la recta y = x.</p>
${H("6. Cómo reconocer cada una en un gráfico")}
${UL(["Pasa por el origen y es parábola o \"S\": potencia","Corta al eje Y y nunca toca el eje X: exponencial","Corta al eje X en 1 y nunca toca el eje Y: logarítmica"])}
${FOR(`Q(t) = Q₀(1 ± r)ᵗ`,`Vida media: Q₀(1/2)^(t/T)`,`f(x) = a·bˣ + k: asíntota y = k`,`log<sub>b</sub>(x − h): dominio x &gt; h`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,`Una función f cumple con la siguiente tabla:${TB([["x","0","1","2","3"],["f(x)","3","6","12","24"]],true)}¿Cuál puede ser f?`,["f(x) = 3 · 2ˣ","f(x) = 3x + 3","f(x) = 2 · 3ˣ","f(x) = 3x²"],["Cada valor es el doble del anterior → exponencial de base 2","f(0) = 3 → a = 3","B da 3, 6, 9 (no 12); C da f(0) = 2; D da f(0) = 0"],"A")}
${PAES(2,`Una persona toma 200 mg de un medicamento y cada hora su cuerpo elimina el 25% de lo que queda. ¿Cuál(es) es (son) verdadera(s)?<br>I) Después de 2 horas quedan 112,5 mg.<br>II) Cada hora se elimina la misma cantidad de miligramos.<br>III) Según el modelo, la cantidad nunca llega a 0.`,["Solo I","Solo I y III","Solo II y III","I, II y III"],["Q(t) = 200 · 0,75ᵗ","I) 200 · 0,5625 = 112,5 ✓","II) Primera hora elimina 50 mg; segunda, 37,5 mg ✗","III) 0,75ᵗ es siempre positivo ✓"],"B")}
${PAES(3,"Respecto de f(x) = log₂(x − 1) + 3, ¿cuál afirmación es FALSA?",["El gráfico corta al eje Y en (0, 3)","Su dominio es x &gt; 1","f(2) = 3","f(5) = 5"],["Dominio: x − 1 &gt; 0 → x &gt; 1 (B verdadera)","f(2) = log₂ 1 + 3 = 3 (C verdadera)","f(5) = log₂ 4 + 3 = 5 (D verdadera)","x = 0 no está en el dominio: no corta al eje Y"],"A")}
${PAES(4,"La empresa A tiene 1.000 clientes y suma 100 por mes. La empresa B tiene 1.000 clientes y crece 5% mensual compuesto. (1,05¹² ≈ 1,80; 1,05³⁰ ≈ 4,32) ¿Cuál afirmación es correcta?",["A los 12 meses A tiene más clientes, pero a los 30 meses B ya la superó","B siempre tiene más clientes","A siempre tiene más clientes","A los 12 meses ambas tienen 1.600 clientes"],["Mes 12: A = 1.000 + 1.200 = 2.200; B ≈ 1.000 · 1,80 = 1.800","Mes 30: A = 4.000; B ≈ 4.320","El crecimiento exponencial termina superando al lineal"],"A")}
${PAES(5,"Una sustancia tiene una vida media de 8 días. Si hay 160 g, ¿en cuántos días quedarán 5 g?",["40 días","32 días","20 días","155 días"],[`${F('160','5')} = 32 = 2⁵ → se necesitan 5 vidas medias`,"5 · 8 = 40 días","B confunde 32 (el factor) con los días"],"A")}
${PAES(6,`Si g es la función inversa de f(x) = 2ˣ, ¿cuál es el valor de g(32) + g(${F('1','2')})?`,["4","6","16,5","32,5"],[`g(x) = log₂ x`,`g(32) = 5 y g(${F('1','2')}) = −1`,"5 + (−1) = 4"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Para cada función, piensa primero qué familia es.",[
["Si f(x) = −2x³, calcula f(−1).","−2 · (−1) = <b>2</b>."],
["Si f(x) = x⁴, calcula f(−3).","(−3)⁴ = <b>81</b> (exponente par)."],
["Si f(x) = 5 · (0,2)ˣ, calcula f(2).","5 · 0,04 = <b>0,2</b>."],
["¿Dónde corta al eje Y f(x) = 4 · 3ˣ − 1?","f(0) = 4 − 1 = 3 → <b>(0, 3)</b>."],
["¿Cuál es el recorrido de f(x) = 2ˣ + 5?","2ˣ &gt; 0 → <b>y &gt; 5</b>."],
["¿Cuál es el dominio de f(x) = log₃(2x + 8)?","2x + 8 &gt; 0 → <b>x &gt; −4</b>."],
[`Si f(x) = log₂ x, calcula f(8) − f(${F('1','4')}).`,"3 − (−2) = <b>5</b>."],
["Una población de 1.000 individuos se triplica cada 4 horas. Escribe el modelo y calcula la población a las 12 horas.",`P(t) = 1.000 · 3<sup>t/4</sup>. P(12) = 1.000 · 27 = <b>27.000</b>.`],
["Una moto de $3.000.000 pierde 10% de su valor cada año. ¿Cuánto vale a los 3 años?","3.000.000 · 0,9³ = 3.000.000 · 0,729 = <b>$2.187.000</b>."],
["Si f(x) = a · bˣ con f(0) = 5 y f(3) = 40, encuentra a y b.","a = 5; 5b³ = 40 → b³ = 8 → <b>a = 5, b = 2</b>."],
[`¿Cuál es creciente? f(x) = (${F('3','2')})ˣ, g(x) = (${F('2','3')})ˣ, h(x) = log<sub>1/2</sub> x.`,`<b>f</b>, porque su base es mayor que 1. g y h tienen base entre 0 y 1: decrecen.`],
["Resuelve 3 · 2ˣ = 96.","2ˣ = 32 → <b>x = 5</b>."]
])},

{t:"Errores típicos y trampas",body:`${ERR([["3 · 2ˣ = 6ˣ","primero la potencia: 3 · 2³ = 24, no 6³ = 216"],["La exponencial corta al eje X","a · bˣ (a &gt; 0) nunca vale 0"],["log x corta al eje Y","nunca: x = 0 no está en el dominio"],["Bajar 20% dos veces = bajar 40%","0,8² = 0,64: baja 36%"],["(0,5)ˣ es creciente","base entre 0 y 1: decreciente"],["2ˣ⁻¹ se corre a la izquierda","x − 1 corre a la derecha"]])}`}
]};

/* ===================== 6. FUNCIONES SENO Y COSENO ===================== */
M.trigfun={
add:[
`${H("Qué es un radián")}
<p>Un radián es el ángulo del centro que abarca un arco del mismo largo que el radio. Como la circunferencia completa mide 2πr, una vuelta tiene 2π radianes.</p>
<p class="key">Largo de arco: s = r · θ (con θ en radianes)</p>
${PP("Una rueda de radio 5 cm gira 2 radianes. ¿Cuánto avanza un punto del borde?",["s = r · θ = 5 · 2"],"10 cm")}
${TB([["Grados","0°","30°","45°","60°","90°","180°","270°","360°"],["Radianes","0",F('π','6'),F('π','4'),F('π','3'),F('π','2'),"π",F('3π','2'),"2π"]],true)}`,

`${H("La circunferencia unitaria")}
<p>En una circunferencia de radio 1 centrada en el origen, el punto que forma un ángulo θ con el eje X positivo tiene coordenadas <b>(cos θ, sen θ)</b>. Por eso el coseno es "la x" y el seno es "la y".</p>
${TB([["Cuadrante","Ángulos","sen","cos"],["I","0° a 90°","+","+"],["II","90° a 180°","+","−"],["III","180° a 270°","−","−"],["IV","270° a 360°","−","+"]])}
${H("Ángulo de referencia")}
<p>Se calcula el valor con el ángulo agudo que se forma con el eje X y se pone el signo del cuadrante: sen 150° = sen 30° = ${F('1','2')}; cos 120° = −cos 60° = −${F('1','2')}; sen 210° = −${F('1','2')}; cos 300° = ${F('1','2')}.</p>
<p><b>Paridad:</b> sen(−x) = −sen x (impar) y cos(−x) = cos x (par).</p>`,

`${H("Desfase (corrimiento horizontal)")}
<p>f(x) = A · sen(B(x − C)) + D está corrida C unidades a la derecha. Además, cos x = sen(x + 90°): el coseno es el seno adelantado un cuarto de período.</p>
${H("Período en grados")}
<p>sen(3x) se repite cada ${F('360°','3')} = 120°.</p>
${H("Leer la fórmula desde el gráfico")}
${PP("Un gráfico sinusoidal tiene máximo 7, mínimo 1 y se repite cada 6 unidades. Encuentra A, D y B",[`D = ${F('7 + 1','2')} = 4 (línea media)`,`A = ${F('7 − 1','2')} = 3 (amplitud)`,`Período 6 = ${F('2π','B')} → B = ${F('π','3')}`],`por ejemplo f(x) = 3 sen(${F('π','3')}x) + 4`)}`,

`${H("Calcular valores en un instante")}
${PP(`Una cabina de rueda de la fortuna está a h(t) = 12 − 10 cos(${F('πt','15')}) metros, con t en minutos. ¿A qué altura está a los 5 minutos y cuánto dura una vuelta?`,[`t = 5: cos(${F('5π','15')}) = cos(${F('π','3')}) = ${F('1','2')}`,"h = 12 − 5 = 7 m",`Período: ${F('2π','π/15')} = 30 minutos`],"7 m; una vuelta dura 30 minutos")}
<p>En t = 0 está abajo (12 − 10 = 2 m) y en t = 15 arriba (12 + 10 = 22 m).</p>`
],
nuevas:[
{t:"Materia completa: funciones trigonométricas",body:`
${H("1. Valores en los ángulos más usados")}
${TB([["θ","0°","30°","45°","60°","90°","120°","135°","150°","180°","270°","360°"],["sen θ","0",F('1','2'),F('√2','2'),F('√3','2'),"1",F('√3','2'),F('√2','2'),F('1','2'),"0","−1","0"],["cos θ","1",F('√3','2'),F('√2','2'),F('1','2'),"0",`−${F('1','2')}`,`−${F('√2','2')}`,`−${F('√3','2')}`,"−1","0","1"]],true)}
${H("2. Propiedades de f(x) = sen x y g(x) = cos x")}
${TB([["","sen x","cos x"],["Dominio","Todos los reales","Todos los reales"],["Recorrido","[−1, 1]","[−1, 1]"],["Período","2π (360°)","2π (360°)"],["Ceros","0, π, 2π, … (múltiplos de π)",`${F('π','2')}, ${F('3π','2')}, …`],["Máximo 1 en",F('π','2')+" + 2kπ","0 + 2kπ"],["Mínimo −1 en",F('3π','2')+" + 2kπ","π + 2kπ"],["Simetría","Impar","Par"]],true)}
${H("3. Transformaciones: f(x) = A · sen(Bx − C) + D")}
${UL(["<b>|A|</b>: amplitud. Si A &lt; 0 la curva se invierte",`<b>B</b>: cambia el período a ${F('2π','|B|')}. B grande → oscila más rápido`,"<b>C</b>: corre el gráfico hacia los lados","<b>D</b>: corre el gráfico arriba o abajo; es la línea media","Máximo = D + |A| · Mínimo = D − |A|"])}
${H("4. Identidad fundamental")}
<p>sen² x + cos² x = 1 para cualquier x (sale de Pitágoras en la circunferencia unitaria).</p>
${H("5. Fenómenos periódicos")}
<p>Ruedas, mareas, temperaturas, péndulos y sonidos se modelan así. Para interpretar: D es el nivel medio, |A| cuánto se aleja de él, el período cuánto dura un ciclo.</p>
${FOR(`180° = π rad · s = rθ`,`Período: 2π/|B| · Amplitud: |A|`,`Recorrido de A sen(Bx) + D: [D − |A|, D + |A|]`,`sen²x + cos²x = 1`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,`La altura del agua en un puerto, en metros, es h(t) = 4 + 1,5 sen(${F('πt','6')}), con t en horas. ¿Cuál(es) es (son) verdadera(s)?<br>I) La altura máxima es 5,5 m.<br>II) El ciclo de la marea dura 6 horas.<br>III) A las 3 horas la marea está en su punto más alto.`,["Solo I","Solo I y III","Solo II y III","I, II y III"],["I) 4 + 1,5 = 5,5 ✓",`II) Período ${F('2π','π/6')} = 12 h ✗`,`III) sen(${F('3π','6')}) = sen(${F('π','2')}) = 1 → h = 5,5 ✓`],"B")}
${PAES(2,"Una función de la forma f(x) = A sen(Bx), con A y B positivos, tiene valor máximo 3 y se repite cada π unidades. ¿Cuál es f?",["f(x) = 3 sen(2x)",`f(x) = 3 sen(${F('x','2')})`,"f(x) = 2 sen(3x)","f(x) = 3 sen(πx)"],["Máximo 3 → A = 3",`${F('2π','B')} = π → B = 2`,"B tendría período 4π; D, período 2"],"A")}
${PAES(3,`La temperatura de un día, en °C, es T(t) = 15 − 6 cos(${F('πt','12')}), con t en horas desde la medianoche. ¿A qué hora se alcanza la temperatura máxima y cuál es?`,["A las 12:00, 21 °C","A las 0:00, 21 °C","A las 12:00, 15 °C","A las 6:00, 21 °C"],["El máximo ocurre cuando cos = −1","cos(π) = −1 → t = 12","T = 15 + 6 = 21 °C","A medianoche (t = 0) cos = 1 → T = 9 °C, la mínima"],"A")}
${PAES(4,"¿Cuál de las siguientes afirmaciones es verdadera?",["sen 100° = sen 80°","cos 100° = cos 80°","sen 200° &gt; 0","cos 300° &lt; 0"],["sen 100° = sen(180° − 80°) = sen 80° ✓","cos 100° es negativo (cuadrante II) y cos 80° positivo","200° está en el III: seno negativo","300° está en el IV: coseno positivo"],"A")}
${PAES(5,"¿Cuántas soluciones tiene 2 sen x − 1 = 0 en el intervalo [0, 2π]?",["2","1","4","Ninguna"],[`sen x = ${F('1','2')}`,`Seno positivo en cuadrantes I y II: x = ${F('π','6')} y x = ${F('5π','6')}`],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Ten a mano la tabla de valores y los signos por cuadrante.",[
["Pasa 225° a radianes.",`225 · ${F('π','180')} = <b>${F('5π','4')}</b>.`],
[`Pasa ${F('7π','6')} a grados.`,`7 · 30° = <b>210°</b>.`],
["Calcula sen 270° + cos 0°.","−1 + 1 = <b>0</b>."],
["Calcula cos 120°.",`−cos 60° = <b>−${F('1','2')}</b>.`],
[`Da amplitud, período y recorrido de f(x) = 5 cos(${F('x','2')}) − 2.`,`Amplitud 5; período ${F('2π','1/2')} = 4π; recorrido <b>[−7, 3]</b>.`],
["¿Cuál es el máximo de f(x) = −3 sen x y en qué ángulo de [0°, 360°] ocurre?",`Máximo 3 cuando sen x = −1: <b>x = 270°</b> (${F('3π','2')}).`],
[`¿Cuál es el período de f(x) = sen(${F('πx','4')})?`,`${F('2π','π/4')} = <b>8</b>.`],
["¿Cuántas veces vale 1 la función sen x en [0, 4π]?",`En ${F('π','2')} y ${F('5π','2')}: <b>2 veces</b>.`],
[`¿Cuánto mide el arco de una circunferencia de radio 6 con ángulo ${F('π','3')}?`,`s = 6 · ${F('π','3')} = <b>2π</b>.`],
[`La altura de una cabina es h(t) = 20 − 18 cos(${F('πt','10')}) m (t en minutos). ¿Cuál es el diámetro de la rueda y cuánto dura una vuelta?`,`Amplitud 18 = radio → <b>diámetro 36 m</b>. Período ${F('2π','π/10')} = <b>20 minutos</b>.`],
["Una función f(x) = a sen x + d (a &gt; 0) tiene máximo 10 y mínimo 4. Encuentra a y d.",`d = ${F('10 + 4','2')} = 7; a = ${F('10 − 4','2')} = 3. <b>a = 3, d = 7</b>.`],
["Calcula sen² 35° + cos² 35°.","Identidad fundamental: <b>1</b>."]
])}
]};

/* ===================== 7. RAZONES TRIGONOMÉTRICAS ===================== */
M.trigrazones={
add:[
`${H("Las razones no dependen del tamaño")}
<p>Dos triángulos rectángulos con el mismo ángulo agudo son semejantes, así que sus lados son proporcionales. Por eso sen 30° vale ${F('1','2')} en un triángulo chico o gigante: es una propiedad del <b>ángulo</b>, no del triángulo.</p>
${H("Ángulos complementarios")}
<p>En un triángulo rectángulo, los dos ángulos agudos suman 90°. El cateto opuesto a uno es el adyacente al otro, entonces:</p>
<p class="key">sen α = cos(90° − α) &nbsp;·&nbsp; cos α = sen(90° − α) &nbsp;·&nbsp; tan α · tan(90° − α) = 1</p>
<p>Ejemplo: sen 70° = cos 20°; tan 40° · tan 50° = 1.</p>
<p><b>Razones recíprocas</b> (casi no aparecen, pero conviene reconocerlas): cosecante = ${F('1','sen')}, secante = ${F('1','cos')}, cotangente = ${F('1','tan')}.</p>`,

`${H("De dónde salen los valores notables")}
${UL([`<b>45°:</b> la mitad de un cuadrado de lado 1. Catetos 1 y 1, hipotenusa ${R('2')}. sen 45° = ${F('1','√2')} = ${F('√2','2')}`,`<b>30° y 60°:</b> la mitad de un triángulo equilátero de lado 2. Lados 1, ${R('3')} y 2. sen 30° = ${F('1','2')}, sen 60° = ${F('√3','2')}, tan 60° = ${R('3')}`])}
${TB([["","30°","45°","60°"],["sen",F('1','2'),F('√2','2'),F('√3','2')],["cos",F('√3','2'),F('√2','2'),F('1','2')],["tan",F('√3','3'),"1",R('3')]],true)}
<p>Al aumentar el ángulo agudo, el seno y la tangente aumentan, y el coseno disminuye.</p>`,

`${H("Problemas con dos ángulos")}
${PP("Desde un punto A se ve la punta de una torre con elevación de 30°. Al acercarse 20 m (punto B), el ángulo es de 60°. ¿Cuánto mide la torre?",["Llama x a la distancia de B a la torre y h a la altura","Desde B: tan 60° = h/x → h = √3 · x",`Desde A: tan 30° = h/(x + 20) → h = ${F('x + 20','√3')}`,`Iguala: √3 x = ${F('x + 20','√3')} → 3x = x + 20 → x = 10`,"h = 10√3 ≈ 17,3 m"],"10√3 m")}
${H("Pendiente de una rampa")}
<p>La pendiente en porcentaje es tan α · 100. Una rampa de 8% sube 8 cm por cada 100 cm horizontales (tan α = 0,08).</p>
${OJO("si la altura se mide desde los ojos de una persona, súmale la estatura (hasta los ojos) al resultado.")}`,

`${H("Otras identidades útiles")}
${UL([`1 + tan² α = ${F('1','cos² α')}`,"(sen α + cos α)² = 1 + 2 sen α cos α","(sen α − cos α)² = 1 − 2 sen α cos α"])}
${PP(`Simplifica ${F('1 − cos² α','sen α')}`,["1 − cos² α = sen² α (identidad fundamental)",`${F('sen² α','sen α')} = sen α`],"sen α")}
${H("Área de un triángulo con un ángulo")}
<p class="key">Área = ${F('1','2')} · a · b · sen γ, donde γ es el ángulo entre los lados a y b</p>
<p>Lados 8 y 5 con ángulo de 30° entre ellos: ${F('1','2')} · 8 · 5 · ${F('1','2')} = 10.</p>`
],
nuevas:[
{t:"Materia completa: trigonometría en el triángulo rectángulo",body:`
${H("1. Nombres de los lados")}
<p>En un triángulo rectángulo, la <b>hipotenusa</b> es el lado opuesto al ángulo recto (el más largo). Los <b>catetos</b> forman el ángulo recto. Para un ángulo agudo α, el cateto <b>opuesto</b> está enfrente y el <b>adyacente</b> lo toca.</p>
<p>Siempre se cumple Pitágoras: a² + b² = c².</p>
${H("2. Las tres razones")}
${TB([["Razón","Definición","Rango para α agudo"],["sen α",`${F('opuesto','hipotenusa')}`,"entre 0 y 1"],["cos α",`${F('adyacente','hipotenusa')}`,"entre 0 y 1"],["tan α",`${F('opuesto','adyacente')} = ${F('sen α','cos α')}`,"cualquier positivo"]])}
${H("3. Resolver un triángulo rectángulo")}
<p>Resolver es encontrar todos sus lados y ángulos. Necesitas dos datos, al menos uno de ellos un lado:</p>
${UL(["Un lado y un ángulo agudo: usa la razón que une el dato con lo que buscas; el otro ángulo es 90° − α","Dos lados: el tercero con Pitágoras; los ángulos con una razón"])}
${H("4. Elevación y depresión")}
<p>Ambos se miden desde la <b>horizontal</b>. Elevación: miras hacia arriba. Depresión: miras hacia abajo. Por ser ángulos alternos entre paralelas, el ángulo de depresión desde arriba es igual al de elevación desde abajo.</p>
${H("5. Con valores aproximados")}
<p>Cuando el ángulo no es notable, la PAES entrega el valor: por ejemplo, "considera tan 35° ≈ 0,7".</p>
${FOR(`SOH-CAH-TOA`,`sen²α + cos²α = 1 · tan α = sen α / cos α`,`sen α = cos(90° − α)`,`Área = ½ab sen γ`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,"El hilo de un volantín mide 50 m, está tenso y forma un ángulo de 60° con el suelo. Si se desprecia la altura de la mano, ¿a qué altura está el volantín?",[`25${R('3')} m`,"25 m",`50${R('3')} m`,`${F('100','√3')} m`],["Hilo = hipotenusa; altura = cateto opuesto a 60°",`sen 60° = ${F('h','50')} → h = 50 · ${F('√3','2')} = 25√3 ≈ 43,3 m`,"B usa sen 30°; C olvida dividir por 2"],"A")}
${PAES(2,"Una norma exige que una rampa tenga una pendiente de 8% como máximo. ¿Cuál es la menor distancia horizontal que necesita una rampa para subir 0,6 m?",["7,5 m","4,8 m","0,048 m","13,3 m"],["Pendiente = tan α = altura ÷ horizontal","0,08 = 0,6 ÷ d → d = 0,6 ÷ 0,08 = 7,5 m","B multiplica en vez de dividir (0,6 · 8)"],"A")}
${PAES(3,"Desde un punto A se ve la cima de un edificio con un ángulo de elevación de 30°; desde un punto B, 20 m más cerca, con 60°. ¿Cuál es la altura del edificio?",[`10${R('3')} m`,"20 m",`20${R('3')} m`,"10 m"],["Distancia desde B: x; h = √3 x y h = (x + 20)/√3","3x = x + 20 → x = 10 → h = 10√3 m","Curiosidad: el triángulo ABcima es isósceles (ángulos de 30° y 30°), así que la distancia de B a la cima es 20 m"],"A")}
${PAES(4,`Si α es agudo y sen α = ${F('5','13')}, ¿cuál(es) es (son) verdadera(s)?<br>I) cos α = ${F('12','13')}<br>II) tan α &gt; 1<br>III) sen(90° − α) = ${F('12','13')}`,["Solo I","Solo I y III","Solo II y III","I, II y III"],[`Opuesto 5, hipotenusa 13 → adyacente ${R('169 − 25')} = 12`,`I) ✓ · II) tan α = ${F('5','12')} &lt; 1 ✗ · III) sen(90° − α) = cos α = ${F('12','13')} ✓`],"B")}
${PAES(5,`Un poste de 6 m proyecta una sombra de 6${R('3')} m. ¿Cuál es el ángulo de elevación del Sol?`,["30°","60°","45°","No se puede saber"],[`tan α = ${F('6','6√3')} = ${F('1','√3')} = ${F('√3','3')}`,"Ese es el valor de tan 30°"],"A")}
${PAES(6,"Una persona, cuyos ojos están a 1,5 m del suelo, está a 15 m de un árbol y ve su copa con un ángulo de elevación de 35°. Considerando tan 35° ≈ 0,7, ¿cuál es la altura aproximada del árbol?",["12 m","10,5 m","9 m","21,4 m"],["Desde los ojos: tan 35° = x ÷ 15 → x ≈ 10,5 m","Hay que sumar la altura de los ojos: 10,5 + 1,5 = 12 m","B olvida la altura de los ojos; D divide en vez de multiplicar"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Dibuja siempre el triángulo y marca el ángulo.",[
["En un triángulo rectángulo de catetos 8 y 15, α es el ángulo opuesto al cateto 8. Calcula sen α, cos α y tan α.",`Hipotenusa ${R('64 + 225')} = 17. <b>sen α = ${F('8','17')}, cos α = ${F('15','17')}, tan α = ${F('8','15')}</b>.`],
["Calcula cos 30° · tan 60°.",`${F('√3','2')} · ${R('3')} = <b>${F('3','2')}</b>.`],
["Calcula sen² 45° + cos² 60°.",`${F('1','2')} + ${F('1','4')} = <b>${F('3','4')}</b>.`],
["La hipotenusa mide 10 y un ángulo agudo 60°. Calcula los catetos.",`Opuesto: 10 sen 60° = <b>5${R('3')}</b>; adyacente: 10 cos 60° = <b>5</b>.`],
["Una escalera de 5 m tiene su pie a 2,5 m del muro. ¿Qué ángulo forma con el suelo?",`cos α = ${F('2,5','5')} = ${F('1','2')} → <b>α = 60°</b>.`],
["Desde lo alto de una torre de 30 m se ve un auto con ángulo de depresión de 30°. ¿A qué distancia de la base está el auto?",`tan 30° = ${F('30','d')} → d = ${F('30','√3/3')} = <b>30${R('3')} m</b> ≈ 52 m.`],
["Si α es agudo y tan α = 2, calcula sen α.",`Opuesto 2, adyacente 1, hipotenusa ${R('5')}. sen α = ${F('2','√5')} = <b>${F('2√5','5')}</b>.`],
[`Simplifica ${F('1 − cos² α','sen α')}.`,"<b>sen α</b>."],
["Calcula el área de un triángulo con lados 8 y 5 que forman un ángulo de 30°.",`${F('1','2')} · 8 · 5 · ${F('1','2')} = <b>10</b>.`],
["Un avión vuela a 3.000 m de altura y ve el aeropuerto con un ángulo de depresión de 30°. ¿A qué distancia horizontal está?",`tan 30° = ${F('3.000','d')} → d = 3.000${R('3')} ≈ <b>5.196 m</b>.`],
["Si α es agudo y sen α = cos α, ¿cuánto mide α?","tan α = 1 → <b>α = 45°</b>."],
["Un triángulo isósceles tiene los lados iguales de 10 cm y ángulos basales de 30°. Calcula su área.",`Altura: 10 · sen 30° = 5. Media base: 10 · cos 30° = 5${R('3')} → base 10${R('3')}. Área: ${F('10√3 · 5','2')} = <b>25${R('3')} cm²</b>.`]
])},

{t:"Errores típicos y trampas",body:`${ERR([["Usar la hipotenusa en la tangente","tan = opuesto ÷ adyacente"],["sen 60° = 1/2","sen 60° = √3/2; el que vale 1/2 es sen 30°"],["Medir el ángulo de depresión desde la vertical","se mide desde la horizontal"],["sen(2α) = 2 sen α","sen 60° ≈ 0,87 y 2 sen 30° = 1: no son iguales"],["Olvidar la altura de los ojos o del instrumento","súmala al final"],["Un seno de 1,2","seno y coseno de un ángulo agudo están entre 0 y 1: revisa el planteamiento"]])}`}
]};

/* ===================== 8. HOMOTECIA ===================== */
M.homotecia={
add:[
`${H("Propiedades que siempre se cumplen")}
${UL(["El centro es el único punto que no se mueve (si k ≠ 1)","Cada punto, su imagen y el centro están en una misma recta","Un segmento y su imagen son <b>paralelos</b> (o están en la misma recta)","Se conservan los ángulos, el paralelismo y la forma; cambian las longitudes (salvo |k| = 1)",`La razón entre la imagen y el original de cualquier segmento es |k|: ${F("A'B'","AB")} = |k|`])}
${PP("O es el centro, OA = 4 cm y OA' = 10 cm, con A' en la misma semirrecta que A. ¿Cuál es k?",[`k = ${F("OA'","OA")} = ${F('10','4')}`,"Mismo lado → k positivo"],"k = 2,5")}
<p>Si A' quedara al otro lado de O, sería k = −2,5.</p>`,

`${H("Resumen de casos")}
${TB([["Valor de k","Tamaño","Posición de la imagen"],["k &gt; 1","Amplía","Mismo lado del centro"],["k = 1","Igual","Es la misma figura"],["0 &lt; k &lt; 1","Reduce","Mismo lado"],["−1 &lt; k &lt; 0","Reduce","Lado opuesto, invertida"],["k = −1","Igual","Simetría central"],["k &lt; −1","Amplía","Lado opuesto, invertida"]])}
${H("Componer dos homotecias")}
<p>Si se aplican dos homotecias con el <b>mismo centro</b>, primero k₁ y después k₂, el resultado es una homotecia de razón k₁ · k₂. Con k₁ = 2 y k₂ = −${F('1','4')}: k = −${F('1','2')}.</p>`,

`${H("Encontrar el centro")}
<p>De P' = C + k(P − C) se despeja C = ${F("P' − kP",'1 − k')} (coordenada por coordenada).</p>
${PP("Una homotecia de razón 2 lleva P(2, 1) a P'(5, 7). ¿Cuál es el centro?",[`C = ${F("P' − 2P",'1 − 2')} = ${F("(5 − 4, 7 − 2)",'−1')} = ${F('(1, 5)','−1')}`,"C = (−1, −5)","Comprueba: (−1, −5) + 2 · (3, 6) = (5, 7) ✓"],"C(−1, −5)")}
${H("Mirada con vectores")}
<p>La homotecia multiplica el vector que va del centro al punto: ${"CP'"} = k · CP. Si CP = (3, 6) y k = 2, CP' = (6, 12).</p>
<p>Geométricamente, el centro está donde se cortan las rectas que unen cada punto con su imagen (AA', BB', CC').</p>`,

`${H("Volumen y relación inversa")}
<p>Si la figura es un cuerpo, su volumen se multiplica por |k|³. Un cubo de 10 cm³ con k = 3 pasa a 270 cm³.</p>
${PP("La imagen de un polígono tiene área 8 cm² y el original 50 cm². ¿Cuánto vale |k|?",[`k² = ${F('8','50')} = ${F('4','25')}`,`|k| = ${F('2','5')}`],`|k| = ${F('2','5')}`)}
${TB([["Medida","Se multiplica por"],["Longitudes, perímetro","|k|"],["Áreas","k²"],["Volúmenes","|k|³"],["Ángulos","no cambian"]])}`
],
nuevas:[
{t:"Materia completa: homotecia y semejanza",body:`
${H("1. Definición")}
<p>Una homotecia de centro O y razón k (k ≠ 0) transforma cada punto P en el punto P' de la recta OP que cumple OP' = |k| · OP, del mismo lado de O si k &gt; 0 y del lado contrario si k &lt; 0.</p>
${H("2. Construcción con regla")}
<ol class="steps"><li>Traza una recta desde el centro O por cada vértice de la figura</li><li>Mide la distancia de O a cada vértice y multiplícala por |k|</li><li>Marca el punto imagen sobre esa recta (del mismo lado si k &gt; 0, al otro lado si k &lt; 0)</li><li>Une los puntos imagen en el mismo orden</li></ol>
${H("3. En coordenadas")}
${UL(["Centro en el origen: (x, y) → (kx, ky)","Centro C(a, b): (x, y) → (a + k(x − a), b + k(y − b))"])}
${H("4. Relación con la semejanza y Tales")}
<p>Toda figura homotética es semejante a la original con razón de semejanza |k|. Al revés, dos figuras semejantes con lados correspondientes paralelos siempre son homotéticas. El teorema de Tales justifica que los lados queden paralelos y proporcionales.</p>
${H("5. Aplicaciones")}
${UL(["Proyectores y sombras: la lámpara es el centro","Ampliar o reducir fotos y planos",`Escalas de mapas y maquetas (escala 1 : 100 es una razón de ${F('1','100')})`])}
${FOR(`OP' = |k| · OP`,`Origen: (x, y) → (kx, ky)`,`P' = C + k(P − C) · C = (P' − kP)/(1 − k)`,`Longitudes ×|k| · Áreas ×k² · Volúmenes ×|k|³`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,`El triángulo de vértices A(2, 1), B(4, 1) y C(2, 4) se transforma con una homotecia de centro en el origen y razón −${F('1','2')}. ¿Cuál(es) es (son) verdadera(s)?<br>I) La imagen de A es (−1, −${F('1','2')}).<br>II) El área de la imagen es ${F('3','4')}.<br>III) La imagen tiene ángulos distintos a los del original.`,["Solo I","Solo I y II","Solo II y III","I, II y III"],[`I) (−${F('1','2')} · 2, −${F('1','2')} · 1) = (−1, −${F('1','2')}) ✓`,`II) Original: base AB = 2, altura AC = 3 → área 3. Imagen: 3 · ${F('1','4')} = ${F('3','4')} ✓`,"III) La homotecia conserva los ángulos ✗"],"B")}
${PAES(2,"Una linterna está a 2 m de una figura de cartón de 30 cm de alto, y la pared está a 5 m de la linterna. La sombra es una homotecia con centro en la linterna. ¿Cuánto mide la sombra?",["75 cm","12 cm","45 cm","150 cm"],[`k = ${F('5','2')} = 2,5`,"Sombra: 30 · 2,5 = 75 cm","B divide en vez de multiplicar; D usa 5 en vez de 2,5"],"A")}
${PAES(3,"Una homotecia de razón 3 transforma A(3, 5) en A'(7, 13). ¿Cuál es su centro?",["(1, 1)","(0, 0)","(2, 4)","(−2, −2)"],[`C = ${F("A' − 3A",'1 − 3')} = ${F('(7 − 9, 13 − 15)','−2')} = ${F('(−2, −2)','−2')} = (1, 1)`,"Comprueba: (1, 1) + 3 · (2, 4) = (7, 13) ✓","D es el numerador sin dividir"],"A")}
${PAES(4,"Una foto de 10 cm × 15 cm se amplía con una homotecia y su área queda 2,25 veces mayor. ¿Cuáles son las nuevas medidas?",["15 cm × 22,5 cm","22,5 cm × 33,75 cm","12,25 cm × 17,25 cm","20 cm × 30 cm"],["k² = 2,25 → k = 1,5","10 · 1,5 = 15; 15 · 1,5 = 22,5","B multiplica los lados por 2,25; D duplica"],"A")}
${PAES(5,"El triángulo A'B'C' es la imagen de ABC por una homotecia de centro O. Se sabe que A está entre O y A', OA = 6 cm y AA' = 9 cm. Si B'C' = 10 cm, ¿cuánto mide BC?",["4 cm","25 cm","15 cm","6,67 cm"],["OA' = 6 + 9 = 15 → k = 15/6 = 2,5","BC = B'C' ÷ k = 10 ÷ 2,5 = 4 cm","B multiplica; D usa k = 9/6 = 1,5"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Antes de calcular, decide si la imagen será más grande o más chica, y de qué lado quedará.",[
[`Imagen de (−4, 6) con centro en el origen y k = ${F('1','2')}.`,"<b>(−2, 3)</b>."],
["Imagen de (3, −2) con centro en el origen y k = −3.","<b>(−9, 6)</b>."],
["Imagen de P(5, 4) con centro C(2, 0) y k = 2.","(2, 0) + 2(3, 4) = <b>(8, 8)</b>."],
[`Imagen de P(5, 6) con centro C(1, 2) y k = −${F('1','2')}.`,`(1, 2) − ${F('1','2')}(4, 4) = (1 − 2, 2 − 2) = <b>(−1, 0)</b>.`],
["Con centro en el origen, P(6, −9) va a P'(−2, 3). ¿Cuánto vale k?",`${F('−2','6')} = <b>−${F('1','3')}</b>.`],
["Un polígono de perímetro 24 cm se transforma con k = −1,5. ¿Cuál es el perímetro de la imagen?","24 · 1,5 = <b>36 cm</b>."],
["Un polígono de área 50 cm² tiene una imagen de área 8 cm². ¿Cuánto vale |k|?",`k² = ${F('8','50')} = ${F('4','25')} → <b>|k| = ${F('2','5')}</b>.`],
["Un cubo de volumen 10 cm³ se transforma con k = 3. ¿Cuál es el volumen de la imagen?","10 · 27 = <b>270 cm³</b>."],
["OA = 4 cm, A' está al otro lado del centro y AA' = 6 cm. ¿Cuánto vale k?",`OA' = 6 − 4 = 2 → k = <b>−${F('1','2')}</b>.`],
["¿Qué NO conserva en general una homotecia: los ángulos, el paralelismo o las longitudes?","<b>Las longitudes</b> (se multiplican por |k|)."],
[`Se aplica una homotecia de razón 2 y luego otra de razón −${F('1','4')}, ambas con el mismo centro. ¿A qué homotecia equivale?`,`k = 2 · (−${F('1','4')}) = <b>−${F('1','2')}</b>, mismo centro.`],
["Una homotecia de razón 3 lleva P(4, 1) a P'(10, 4). ¿Cuál es el centro?",`C = ${F('(10 − 12, 4 − 3)','−2')} = <b>(1, −${F('1','2')})</b>. Comprueba: (1; −0,5) + 3(3; 1,5) = (10, 4) ✓.`]
])}
]};

/* ===================== 9. CIRCUNFERENCIA ===================== */
M.circunferencia={
add:[
`${H("Teoremas que se usan juntos")}
${UL(["Todos los ángulos inscritos que abarcan el mismo arco miden lo mismo","Todo ángulo inscrito en una semicircunferencia mide 90°","En un <b>cuadrilátero inscrito</b>, los ángulos opuestos suman 180°","La tangente es perpendicular al radio en el punto de tangencia","Un diámetro perpendicular a una cuerda la divide en dos partes iguales"])}
${PP("ABCD es un cuadrilátero inscrito y el ángulo A mide 75°. ¿Cuánto mide el ángulo C?",["A y C son opuestos","A + C = 180°","C = 180° − 75°"],"105°")}`,

`${H("Más casos de ángulo exterior")}
<p>La fórmula de la semidiferencia sirve para dos secantes, para una tangente y una secante, y para dos tangentes.</p>
${PP("Desde P se trazan dos tangentes; el arco menor entre los puntos de tangencia mide 120°. ¿Cuánto mide el ángulo P?",["Arco mayor: 360° − 120° = 240°",`P = ${F('240° − 120°','2')} = 60°`,"Atajo: con dos tangentes, P = 180° − arco menor = 180° − 120° = 60°"],"60°")}
${PP("Una tangente y una cuerda forman un ángulo semiinscrito que abarca un arco de 140°. ¿Cuánto mide?",["Semiinscrito = mitad del arco"],"70°")}`,

`${H("Tangentes desde un punto exterior")}
<p>Las dos tangentes trazadas desde un mismo punto exterior miden lo mismo. Además, el radio, la tangente y el segmento al centro forman un triángulo rectángulo: d² = r² + t².</p>
${PP("Una circunferencia tiene radio 5 y un punto P está a 13 del centro. ¿Cuánto mide la tangente desde P?",[`t² = 13² − 5² = 169 − 25 = 144`],"t = 12")}
${H("Largo de una cuerda")}
<p>Si una cuerda está a distancia d del centro, mide 2 · ${R('r² − d²')}.</p>
${PP("Radio 10 y cuerda a 6 del centro. ¿Cuánto mide la cuerda?",[`Media cuerda: ${R('100 − 36')} = 8`,"Cuerda: 16"],"16")}`,

`${H("Segmento circular y corona")}
<p><b>Segmento circular:</b> la parte entre una cuerda y su arco. Área = sector − triángulo.</p>
${PP("Radio 4 y ángulo del centro 90°. ¿Cuál es el área del segmento circular?",[`Sector: ${F('1','4')} · 16π = 4π`,`Triángulo (rectángulo de catetos 4 y 4): ${F('4 · 4','2')} = 8`,"Segmento: 4π − 8"],"4π − 8 ≈ 4,57")}
<p><b>Corona circular:</b> el anillo entre dos circunferencias concéntricas. Área = π(R² − r²). Con R = 5 y r = 3: π(25 − 9) = 16π.</p>
<p>En radianes, el arco es s = rθ y el sector, ${F('1','2')}r²θ.</p>`
],
nuevas:[
{t:"Materia completa: circunferencia y círculo",body:`
${H("1. Elementos")}
${TB([["Elemento","Qué es"],["Radio","Segmento del centro a la circunferencia"],["Diámetro","Cuerda que pasa por el centro (= 2r)"],["Cuerda","Segmento que une dos puntos de la circunferencia"],["Arco","Parte de la circunferencia entre dos puntos"],["Secante","Recta que corta en dos puntos"],["Tangente","Recta que toca en un solo punto"],["Sector","Región entre dos radios y un arco"],["Segmento circular","Región entre una cuerda y un arco"]])}
${H("2. Todos los ángulos")}
${TB([["Ángulo","Dónde está el vértice","Cuánto mide"],["Del centro","En el centro","Igual al arco"],["Inscrito","Sobre la circunferencia (dos cuerdas)","Mitad del arco"],["Semiinscrito","Sobre la circunferencia (tangente y cuerda)","Mitad del arco"],["Interior","Dentro del círculo","Semisuma de los arcos"],["Exterior","Fuera del círculo","Semidiferencia de los arcos"]])}
${H("3. Relaciones métricas")}
${UL(["Dos cuerdas que se cortan: AP · PB = CP · PD","Dos secantes desde P: PA · PB = PC · PD (exterior × completa)","Tangente y secante: PT² = PA · PB","Dos tangentes desde P: PT₁ = PT₂"])}
${H("4. Longitudes y áreas")}
${TB([["Medida","Fórmula"],["Perímetro","2πr"],["Área del círculo","πr²"],["Arco de α°",`${F('α','360')} · 2πr`],["Sector de α°",`${F('α','360')} · πr²`],["Segmento","sector − triángulo"],["Corona","π(R² − r²)"]])}
${FOR(`Inscrito = arco/2 · Centro = arco`,`Interior = (a₁ + a₂)/2 · Exterior = (a₁ − a₂)/2`,`Cuadrilátero inscrito: ángulos opuestos suman 180°`,`AP·PB = CP·PD · PT² = PA·PB`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,"En una circunferencia, AB es diámetro, C es un punto de ella y el ángulo CAB mide 35°. ¿Cuánto mide el arco AC que no contiene a B?",["110°","55°","70°","145°"],["Ángulo ACB = 90° (inscrito en semicircunferencia)","Ángulo ABC = 180° − 90° − 35° = 55°","ABC es inscrito y abarca el arco AC: arco = 2 · 55° = 110°","B es el ángulo, no el arco; C es el arco BC"],"A")}
${PAES(2,"Dos cuerdas AB y CD se cortan en P. Se sabe que AP = x, PB = 8, CP = 4 y PD = x + 2. ¿Cuánto mide AB?",["10","2","8","12"],["x · 8 = 4 · (x + 2) → 8x = 4x + 8 → x = 2","AB = AP + PB = 2 + 8 = 10","B es solo x"],"A")}
${PAES(3,`Un punto P está a 10 cm del centro O de una circunferencia de radio 6 cm. Desde P se traza una tangente que toca en T. ¿Cuál(es) es (son) verdadera(s)?<br>I) PT = 8 cm<br>II) Cualquier otra tangente desde P también mide 8 cm.<br>III) El ángulo OTP mide 90°.`,["Solo I","Solo I y III","Solo II y III","I, II y III"],[`I) ${R('100 − 36')} = 8 ✓`,"II) Las tangentes desde un punto miden lo mismo ✓","III) La tangente es perpendicular al radio ✓"],"D")}
${PAES(4,"Desde un punto exterior se trazan dos secantes que forman un ángulo de 25°. Si el arco menor que abarcan mide 40°, ¿cuánto mide el arco mayor?",["90°","65°","50°","130°"],[`25° = ${F('x − 40°','2')} → x − 40° = 50° → x = 90°`,"B suma 25 + 40; C es solo la diferencia"],"A")}
${PAES(5,"Un aspersor riega un sector circular de 120° y 9 m de radio. ¿Cuál es el área regada?",["27π m²","6π m²","81π m²","54π m²"],[`${F('120','360')} = ${F('1','3')} del círculo`,`${F('1','3')} · 81π = 27π ≈ 84,8 m²`,"B es el largo del arco (6π m)"],"A")}
${PAES(6,"En un cuadrilátero inscrito ABCD, el ángulo A mide (2x + 10)° y el ángulo C mide (3x − 5)°. ¿Cuánto mide el ángulo C?",["100°","80°","35°","90°"],["Opuestos suplementarios: 2x + 10 + 3x − 5 = 180 → 5x = 175 → x = 35","C = 3 · 35 − 5 = 100°; A = 80°"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Primero ubica el vértice del ángulo: centro, circunferencia, adentro o afuera.",[
["Un ángulo del centro mide 84°. ¿Cuánto mide un inscrito que abarca el mismo arco?","<b>42°</b>."],
["Un ángulo inscrito mide 38°. ¿Cuánto mide su arco?","<b>76°</b>."],
["Dos cuerdas se cortan adentro; los arcos que abarcan el ángulo y su opuesto miden 90° y 50°. ¿Cuánto mide el ángulo?",`${F('90 + 50','2')} = <b>70°</b>.`],
["Dos secantes desde un punto exterior abarcan arcos de 150° y 40°. ¿Cuánto mide el ángulo?",`${F('150 − 40','2')} = <b>55°</b>.`],
["Un ángulo semiinscrito abarca un arco de 100°. ¿Cuánto mide?","<b>50°</b>."],
["Cuerdas que se cortan: AP = 6, PB = 4, CP = 8. ¿Cuánto mide PD?","6 · 4 = 8 · PD → <b>PD = 3</b>."],
["Desde P, una secante corta en A y B (PA = 4, AB = 5) y otra en C y D (PC = 3). ¿Cuánto mide CD?","PB = 9: 4 · 9 = 3 · PD → PD = 12 → <b>CD = 9</b>."],
["PT es tangente, PT = 10 y una secante desde P corta en A y B con PA = 5. ¿Cuánto mide AB?","100 = 5 · PB → PB = 20 → <b>AB = 15</b>."],
["En una circunferencia de radio 13, una cuerda está a 5 del centro. ¿Cuánto mide la cuerda?",`Media cuerda ${R('169 − 25')} = 12 → <b>24</b>.`],
["Calcula el área y el arco de un sector de radio 10 y ángulo 72°.",`${F('72','360')} = ${F('1','5')}: área <b>20π</b>; arco <b>4π</b>.`],
["En un cuadrilátero inscrito, el ángulo B mide 110°. ¿Cuánto mide D?","<b>70°</b>."],
["Desde P se trazan dos tangentes que forman 50°. ¿Cuánto mide el arco menor entre los puntos de tangencia?",`180° − 50° = <b>130°</b>. Comprueba: ${F('230 − 130','2')} = 50 ✓.`]
])}
]};

/* ===================== 10. ESFERA ===================== */
M.esfera={
add:[
`${H("Más vocabulario")}
${UL(["<b>Cuerpo de revolución:</b> la esfera se obtiene al girar un semicírculo en torno a su diámetro","<b>Superficie esférica:</b> la \"cáscara\" (solo el borde). <b>Esfera:</b> el cuerpo completo (cáscara y su interior)","<b>Círculo máximo:</b> corte por el centro; tiene el mismo radio que la esfera (como el ecuador de la Tierra)","<b>Semiesfera:</b> cada mitad que deja un círculo máximo"])}
<p>Todos los puntos de la superficie están a la misma distancia del centro: si un punto está a menos de r, es interior; a más de r, exterior.</p>`,

`${H("Cálculos con aproximaciones")}
<p>Si piden un valor numérico, usa el π que indique el enunciado (3 o 3,14).</p>
${PP("¿Cuánta pintura se necesita para una esfera de 2 m de radio, si cada litro cubre 4 m²? (usa π ≈ 3)",["Área: 4 · 3 · 2² = 48 m²","Litros: 48 ÷ 4"],"12 litros")}
<p>El área de la esfera es exactamente igual al área lateral del cilindro que la contiene justa (radio r, altura 2r): 2πr · 2r = 4πr².</p>`,

`${H("La relación de Arquímedes")}
<p>Con el mismo radio r y altura 2r:</p>
${TB([["Cuerpo","Volumen"],["Cilindro","πr² · 2r = 2πr³"],["Esfera",`${F('4','3')}πr³`],["Cono",`${F('1','3')}πr² · 2r = ${F('2','3')}πr³`]])}
<p>Cilindro : esfera : cono = 3 : 2 : 1. La esfera es ${F('2','3')} del cilindro, y el cono es la mitad de la esfera.</p>`,

`${H("Unidades de capacidad")}
<p class="key">1 litro = 1 dm³ = 1.000 cm³ &nbsp;·&nbsp; 1 m³ = 1.000 litros</p>
${H("Esfera dentro de un cubo")}
<p>Una esfera inscrita en un cubo de arista a tiene radio ${F('a','2')}. Ocupa ${F('π','6')} ≈ 52% del cubo: con a = 10, la esfera tiene ${F('500π','3')} ≈ 523,6 cm³ y el cubo 1.000 cm³.</p>`
],
nuevas:[
{t:"Materia completa: la esfera y los cuerpos compuestos",body:`
${H("1. Fórmulas principales")}
${TB([["Cuerpo","Área","Volumen"],["Esfera","4πr²",`${F('4','3')}πr³`],["Semiesfera (solo la parte curva)","2πr²",`${F('2','3')}πr³`],["Semiesfera cerrada (con tapa)","3πr²",`${F('2','3')}πr³`]])}
${H("2. Cómo cambian con el radio")}
${TB([["Si el radio se multiplica por","El área se multiplica por","El volumen se multiplica por"],["2","4","8"],["3","9","27"],["½","¼","⅛"],["k","k²","k³"]])}
${H("3. Del dato al radio")}
${UL([`Del diámetro: r = d ÷ 2`,`Del área: r = ${R('A ÷ 4π')}`,`Del volumen: r = ∛(3V ÷ 4π)`,`Del perímetro del círculo máximo: r = P ÷ 2π`])}
${H("4. Cortes de una esfera")}
<p>Un plano a distancia d del centro (d &lt; r) corta la esfera en un círculo de radio ${R('r² − d²')}.</p>
${H("5. Cuerpos compuestos")}
${UL(["<b>Cápsula:</b> cilindro con dos semiesferas en los extremos = cilindro + una esfera","<b>Helado:</b> cono con una semiesfera encima","<b>Espacio libre:</b> volumen del recipiente − volumen de lo que contiene","<b>Fundir y rehacer:</b> el volumen se conserva"])}
${FOR(`A = 4πr² · V = (4/3)πr³`,`Semiesfera: V = (2/3)πr³`,`Cilindro: V = πr²h · Cono: V = (1/3)πr²h`,`1 L = 1.000 cm³`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,"Un helado tiene forma de cono de radio 3 cm y altura 10 cm, con una semiesfera de helado del mismo radio encima. ¿Cuál es el volumen total?",["48π cm³","30π cm³","66π cm³","126π cm³"],[`Cono: ${F('1','3')}π · 9 · 10 = 30π`,`Semiesfera: ${F('2','3')}π · 27 = 18π`,"Total: 48π cm³","C usa la esfera completa (36π)"],"A")}
${PAES(2,"Un estanque esférico tiene 1 m de radio. Usando π ≈ 3, ¿cuántos litros caben aproximadamente?",["4.000 L","12.000 L","400 L","4 L"],[`V = ${F('4','3')} · 3 · 1³ = 4 m³`,"4 m³ = 4.000 L","B usa el área (4πr² = 12); D olvida pasar a litros"],"A")}
${PAES(3,`Dos esferas tienen radios 2 cm y 6 cm. ¿Cuál(es) es (son) verdadera(s)?<br>I) El área de la mayor es 9 veces la de la menor.<br>II) El volumen de la mayor es 3 veces el de la menor.<br>III) Con 27 esferas chicas se iguala el volumen de la grande.`,["Solo I","Solo I y III","Solo II y III","I, II y III"],["k = 3","I) Área × 9 ✓","II) Volumen × 27, no × 3 ✗","III) ✓"],"B")}
${PAES(4,"Una cápsula tiene forma de cilindro de radio 2 mm y largo 6 mm, con una semiesfera de radio 2 mm en cada extremo. ¿Cuál es su volumen?",[`${F('104π','3')} mm³`,"24π mm³",`${F('56π','3')} mm³`,"40π mm³"],["Cilindro: π · 4 · 6 = 24π",`Dos semiesferas = una esfera: ${F('4','3')}π · 8 = ${F('32π','3')}`,`Total: ${F('72π + 32π','3')} = ${F('104π','3')}`,"D es el área de la cápsula (24π + 16π), no su volumen"],"A")}
${PAES(5,"Se sumerge completamente una bola de radio 3 cm en un vaso cilíndrico de radio 6 cm con agua (sin que se rebalse). ¿Cuánto sube el nivel del agua?",["1 cm","3 cm","4 cm","0,5 cm"],["El agua sube lo que ocupa la bola: 36π cm³","π · 36 · h = 36π → h = 1 cm"],"A")}
${PAES(6,"Una esfera tiene un volumen de 288π cm³. ¿Cuál es el área de su superficie?",["144π cm²","36π cm²","72π cm²","576π cm²"],[`${F('4','3')}πr³ = 288π → r³ = 216 → r = 6`,"A = 4π · 36 = 144π"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Antes de usar una fórmula, escribe cuánto mide el radio.",[
["Área de una esfera de radio 7 cm.","4π · 49 = <b>196π cm²</b>."],
["Volumen de una esfera de 6 cm de diámetro.",`r = 3: ${F('4','3')}π · 27 = <b>36π cm³</b>.`],
["Volumen de una esfera de radio 1,5 cm.",`${F('4','3')}π · 3,375 = <b>4,5π cm³</b>.`],
["Una esfera tiene área 100π cm². ¿Cuál es su volumen?",`r = 5 → ${F('4','3')}π · 125 = <b>${F('500π','3')} cm³</b>.`],
["Volumen y área total de una semiesfera cerrada de radio 6.",`V = ${F('2','3')}π · 216 = <b>144π</b>; A = 3π · 36 = <b>108π</b>.`],
["Si el radio se triplica, ¿qué pasa con el área y el volumen?","Área <b>× 9</b>; volumen <b>× 27</b>."],
["El volumen de una esfera se dividió por 8. ¿Qué le pasó al radio?","k³ = ⅛ → <b>el radio quedó a la mitad</b>."],
["Una esfera está inscrita en un cubo de arista 10 cm. ¿Qué fracción del cubo ocupa?",`${F('500π/3','1.000')} = <b>${F('π','6')}</b> ≈ 52%.`],
["¿Cuántas bolitas de radio 1 cm se obtienen al fundir una esfera de radio 4 cm?","Razón de radios 4 → volumen × 64: <b>64 bolitas</b>."],
["Un cono y una esfera tienen el mismo radio r, y la altura del cono es 2r. ¿Qué fracción de la esfera es el cono?",`${F('(2/3)πr³','(4/3)πr³')} = <b>${F('1','2')}</b>.`],
["Una esfera de radio 5 se corta con un plano a 3 del centro. ¿Cuál es el área del círculo que se forma?",`Radio ${R('25 − 9')} = 4 → <b>16π</b>.`],
["Si el radio de la Tierra fuera 6.400 km, ¿cuál sería su área aproximada? (π ≈ 3,14)","4 · 3,14 · 6.400² = 12,56 · 40.960.000 ≈ <b>514.457.600 km²</b> (unos 5,1 · 10⁸ km²)."]
])},

{t:"Errores típicos y trampas",body:`${ERR([["Usar el diámetro como radio","divide por 2 antes de todo"],["V = 4πr³","falta el 1/3: V = (4/3)πr³"],["Área de la semiesfera cerrada = 2πr²","falta la tapa: 3πr²"],["Duplicar el radio duplica el volumen","lo multiplica por 8"],["Olvidar convertir a litros","1 m³ = 1.000 L; 1.000 cm³ = 1 L"],["En la cápsula sumar dos esferas","dos semiesferas forman una sola esfera"]])}`}
]};

/* ===================== 11. MEDIDAS DE DISPERSIÓN ===================== */
M.dispersion={
add:[
`${H("El rango y los datos extremos")}
<p>El rango solo usa el mayor y el menor dato, así que un solo valor extremo lo cambia mucho. En 2, 3, 3, 4, 30 el rango es 28, aunque casi todos los datos están entre 2 y 4.</p>
<p>Dos conjuntos con el mismo rango pueden tener dispersión muy distinta: 0, 5, 5, 5, 10 y 0, 0, 5, 10, 10 tienen rango 10, pero en el segundo los datos están más lejos del promedio.</p>`,

`${H("Fórmula alternativa (más rápida)")}
<p class="key">σ² = ${F('Σx²','n')} − x̄² &nbsp;(promedio de los cuadrados menos el cuadrado del promedio)</p>
${PP("Calcula la varianza de 2, 4, 6 con la fórmula alternativa",["Σx² = 4 + 16 + 36 = 56",`${F('56','3')} − 4² = ${F('56','3')} − ${F('48','3')}`],F('8','3'))}
${H("Datos en tabla de frecuencias")}
<p>Cada desvío al cuadrado se multiplica por su frecuencia: σ² = ${F('Σ f · (x − x̄)²','n')}.</p>
${H("¿Dividir por n o por n − 1?")}
<p>Si los datos son toda la población se divide por n. Para estimar a partir de una muestra a veces se divide por n − 1. En la PAES, salvo que se indique otra cosa, se usa n.</p>`,

`${H("Transformación lineal completa")}
<p>Si cada dato x se transforma en y = a · x + b:</p>
${TB([["Medida","Nuevo valor"],["Promedio","a · x̄ + b"],["Desviación estándar","|a| · σ"],["Varianza","a² · σ²"],["Rango","|a| · rango"]])}
${PP("Temperaturas con promedio 20 °C y σ = 4 °C se pasan a °F con F = 1,8 · C + 32. ¿Promedio y σ en °F?",["Promedio: 1,8 · 20 + 32 = 68 °F","σ: 1,8 · 4 = 7,2 °F (el +32 no influye)"],"68 °F y 7,2 °F")}
${H("Coeficiente de variación")}
<p>CV = ${F('σ','x̄')} (en %). Sirve para comparar la dispersión de grupos con promedios muy distintos o en unidades distintas.</p>`,

`${H("Comparar sin calcular todo")}
${UL(["Si los datos de un grupo están más \"pegados\" al centro, su σ es menor","Agregar un dato igual al promedio no cambia el promedio, pero <b>baja</b> la varianza (el mismo total de desvíos se reparte entre más datos)","Agregar un dato muy lejano <b>sube</b> la varianza","Si σ = 0, todos los datos son iguales"])}`
],
nuevas:[
{t:"Materia completa: dispersión de datos",body:`
${H("1. Posición versus dispersión")}
<p>Las medidas de <b>tendencia central</b> (media, mediana, moda) dicen alrededor de qué valor están los datos. Las de <b>dispersión</b> (rango, varianza, desviación estándar) dicen qué tan separados están.</p>
${H("2. Las medidas")}
${TB([["Medida","Cálculo","Unidad","Ventaja / desventaja"],["Rango","máx − mín","la de los datos","Fácil, pero solo mira dos datos"],["Varianza σ²",`${F('Σ(x − x̄)²','n')}`,"la de los datos al cuadrado","Usa todos los datos"],["Desviación estándar σ",`${R('σ²')}`,"la de los datos","Fácil de interpretar"],["Coef. de variación",`${F('σ','x̄')}`,"sin unidad (%)","Compara grupos distintos"]])}
${H("3. Ejemplo completo con tabla de frecuencias")}
${TB([["Nota x","Frecuencia f","f · x","x − x̄","f · (x − x̄)²"],["4","2","8","−1,1","2 · 1,21 = 2,42"],["5","5","25","−0,1","5 · 0,01 = 0,05"],["6","3","18","0,9","3 · 0,81 = 2,43"],["Total","10","51","","4,90"]])}
<p>x̄ = 51 ÷ 10 = 5,1. σ² = 4,9 ÷ 10 = 0,49. σ = 0,7.</p>
${H("4. Propiedades")}
${UL(["σ ≥ 0 siempre, y σ = 0 solo si todos los datos son iguales","Sumar una constante: σ no cambia","Multiplicar por k: σ se multiplica por |k|, la varianza por k²","La suma de los desvíos (x − x̄) siempre es 0"])}
${H("5. Interpretación")}
<p>Una σ pequeña indica un grupo <b>homogéneo</b> (datos parecidos); una σ grande, un grupo <b>heterogéneo</b>. La σ no dice si los datos son altos o bajos: para eso está el promedio.</p>
${FOR(`Rango = máx − mín`,`σ² = Σ(x − x̄)²/n = Σx²/n − x̄²`,`σ = √σ²`,`y = ax + b → σ_y = |a|σ_x`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,`La tabla muestra los tiempos, en segundos, de dos atletas en 5 carreras.${TB([["Atleta","C1","C2","C3","C4","C5"],["A","11","12","12","12","13"],["B","9","10","12","14","15"]],true)}¿Cuál(es) es (son) verdadera(s)?<br>I) Ambos tienen el mismo tiempo promedio.<br>II) El rango de B es 6 s.<br>III) La desviación estándar de B es menor que la de A.`,["Solo I","Solo I y II","Solo II y III","I, II y III"],["I) A: 60 ÷ 5 = 12; B: 60 ÷ 5 = 12 ✓","II) 15 − 9 = 6 ✓","III) Varianza A: (1 + 0 + 0 + 0 + 1) ÷ 5 = 0,4. Varianza B: (9 + 4 + 0 + 4 + 9) ÷ 5 = 5,2. B es más disperso ✗"],"B")}
${PAES(2,"Las temperaturas de una semana tienen promedio 20 °C y desviación estándar 4 °C. Si se convierten a °F con F = 1,8C + 32, ¿cuáles son el nuevo promedio y la nueva desviación estándar?",["68 °F y 7,2 °F","68 °F y 39,2 °F","36 °F y 7,2 °F","68 °F y 4 °F"],["Promedio: 1,8 · 20 + 32 = 68","σ: solo la multiplica el 1,8 → 7,2","B le suma 32 a la σ; D cree que la σ no cambia"],"A")}
${PAES(3,"¿Cuál de estos conjuntos tiene la mayor desviación estándar?<br>P: 10, 20, 30, 40, 50 · Q: 28, 29, 30, 31, 32 · R: 10, 10, 30, 50, 50",["R","P","Q","P y R tienen la misma"],["Los tres tienen promedio 30","P: desvíos² 400, 100, 0, 100, 400 → suma 1.000","R: 400, 400, 0, 400, 400 → suma 1.600","Q tiene los datos muy juntos","P y R tienen el mismo rango (40), pero R tiene más datos lejos del centro"],"A")}
${PAES(4,"Un conjunto de 4 datos tiene promedio 6 y varianza 4. Se agrega un quinto dato igual a 6. ¿Qué ocurre?",["El promedio no cambia y la varianza disminuye","El promedio y la varianza no cambian","El promedio aumenta y la varianza no cambia","Ambos disminuyen"],["Promedio: (24 + 6) ÷ 5 = 6","Suma de desvíos²: 4 · 4 = 16, y el nuevo dato aporta 0","Nueva varianza: 16 ÷ 5 = 3,2 &lt; 4"],"A")}
${PAES(5,`Las notas de un curso de 10 estudiantes se resumen así:${TB([["Nota","4","5","6"],["Frecuencia","2","5","3"]],true)}¿Cuál es la desviación estándar?`,["0,7","0,49","5,1","1"],["x̄ = (8 + 25 + 18) ÷ 10 = 5,1","Σf(x − x̄)² = 2 · 1,21 + 5 · 0,01 + 3 · 0,81 = 4,9","σ² = 0,49 → σ = 0,7","B es la varianza; C, el promedio"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Organiza los cálculos en una tabla: dato, desvío, desvío al cuadrado.",[
["Rango de 15, 22, 9, 31, 18.","31 − 9 = <b>22</b>."],
["Varianza y desviación estándar de 1, 2, 3, 4, 5.",`x̄ = 3; desvíos² 4, 1, 0, 1, 4 → 10 ÷ 5 = <b>2</b>; σ = <b>${R('2')}</b>.`],
["Desviación estándar de 10, 10, 10.","<b>0</b>."],
["Desviación estándar de 4, 8, 6, 2.",`x̄ = 5; desvíos² 1, 9, 1, 9 → 20 ÷ 4 = 5; σ = <b>${R('5')}</b>.`],
["Un conjunto tiene σ = 3. A cada dato se le resta 2. ¿Nueva σ?","<b>3</b> (restar no cambia la dispersión)."],
["Un conjunto tiene σ = 1,5. Cada dato se multiplica por 4. ¿Nueva σ y nueva varianza?","σ = <b>6</b>; varianza <b>36</b>."],
["De 6 datos se sabe que Σx² = 120 y x̄ = 4. Calcula σ.",`σ² = ${F('120','6')} − 16 = 4 → <b>σ = 2</b>.`],
["Datos: el 1 aparece 3 veces, el 2 aparece 4 veces y el 3 aparece 3 veces. Calcula la varianza.","x̄ = (3 + 8 + 9) ÷ 10 = 2. Σf(x − x̄)² = 3 + 0 + 3 = 6 → <b>0,6</b>."],
["El grupo A tiene x̄ = 50 y σ = 5; el B, x̄ = 200 y σ = 10. ¿Cuál es relativamente más disperso?","CV de A = 10%; CV de B = 5%. <b>A es relativamente más disperso.</b>"],
["Si cada dato se multiplica por −1, ¿qué pasa con el promedio, la σ y la varianza?","Promedio <b>cambia de signo</b>; σ y varianza <b>no cambian</b>."],
["La varianza de un conjunto es 0,25. ¿Cuál es su desviación estándar?","<b>0,5</b>."],
["Juan tiene notas 5,0; 5,0; 5,0 y 7,0. Calcula su promedio y su varianza.","x̄ = 5,5. Desvíos² 0,25 · 3 + 2,25 = 3 → varianza <b>0,75</b> (σ ≈ 0,87)."]
])}
]};

/* ===================== 12. PROBABILIDAD CONDICIONAL ===================== */
M.condicional={
add:[
`${H("Lectura correcta")}
<p>En P(A | B), lo que va <b>después de la barra</b> es lo que ya se sabe (la condición) y define el nuevo total. Lo que va antes es lo que se pregunta.</p>
${PP("De un naipe inglés de 52 cartas (12 figuras: J, Q y K de cada pinta) se saca una y es figura. ¿Probabilidad de que sea un rey (K)?",["Nuevo total: las 12 figuras","Reyes entre ellas: 4",`P = ${F('4','12')}`],F('1','3'))}
<p>Sin la información, la probabilidad sería ${F('4','52')} = ${F('1','13')}: saber algo cambia la probabilidad.</p>`,

`${H("Complemento dentro de la condición")}
<p>P(no A | B) = 1 − P(A | B). Si el 30% de quienes usan bus llega tarde, el 70% de quienes usan bus llega a tiempo.</p>
${H("Con porcentajes en la tabla")}
<p>Si la tabla está en porcentajes del total, la condicional se calcula igual: casilla ÷ total de la fila o columna de la condición. Si 12% del total son mujeres que fuman y 40% del total son mujeres, P(fuma | mujer) = 12 ÷ 40 = 0,3.</p>
${H("Unión")}
<p class="key">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</p>`,

`${H("Árbol completo")}
<p>Con 4 rojas y 6 azules, sacando 2 sin devolver:</p>
${TB([["Camino","Cálculo","Probabilidad"],["Roja, roja",`${F('4','10')} · ${F('3','9')}`,F('12','90')],["Roja, azul",`${F('4','10')} · ${F('6','9')}`,F('24','90')],["Azul, roja",`${F('6','10')} · ${F('4','9')}`,F('24','90')],["Azul, azul",`${F('6','10')} · ${F('5','9')}`,F('30','90')],["Total","",`${F('90','90')} = 1`]])}
<p>P(una de cada color) = ${F('48','90')} = ${F('8','15')}. Las ramas de un árbol siempre suman 1: sirve para revisar.</p>
${H("Revisar independencia en una tabla")}
<p>Compara P(A | B) con P(A). En la tabla de 50 personas del tema: P(deporte) = ${F('32','50')} = 0,64 y P(deporte | mujer) = ${F('18','30')} = 0,6. Como son distintas, "hacer deporte" y "ser mujer" <b>no</b> son independientes.</p>`,

`${H("Teorema de Bayes (dar vuelta la condición)")}
<p class="key">P(B | A) = ${F('P(B) · P(A | B)','P(A)')}</p>
${PP("En el ejemplo de las fábricas (70% de A con 2% defectuosas; 30% de B con 5%), se elige una pieza defectuosa. ¿Probabilidad de que venga de A?",["P(defectuosa) = 0,014 + 0,015 = 0,029 (probabilidad total)","Camino \"A y defectuosa\": 0,7 · 0,02 = 0,014",`P(A | defectuosa) = ${F('0,014','0,029')} ≈ 0,483`],"≈ 0,48")}
${H("Geométrica en una dimensión")}
<p>Si se elige un número al azar entre 0 y 10, P(menor que 3) = ${F('3','10')}: largo favorable ÷ largo total. Un bus pasa cada 15 minutos y llegas a una hora al azar: P(esperar menos de 5 minutos) = ${F('5','15')} = ${F('1','3')}.</p>`
],
nuevas:[
{t:"Materia completa: probabilidades",body:`
${H("1. Conceptos base")}
${UL(["<b>Experimento aleatorio:</b> no se sabe el resultado de antemano","<b>Espacio muestral (Ω):</b> todos los resultados posibles","<b>Evento:</b> un subconjunto de Ω",`<b>Regla de Laplace</b> (resultados igualmente probables): P(A) = ${F('casos favorables','casos totales')}`,"0 ≤ P(A) ≤ 1 · P(no A) = 1 − P(A)"])}
${H("2. Unión e intersección")}
${UL(["P(A ∪ B) = P(A) + P(B) − P(A ∩ B) (\"A o B\")","<b>Mutuamente excluyentes:</b> no pueden ocurrir juntos: P(A ∩ B) = 0","<b>Independientes:</b> uno no afecta al otro: P(A ∩ B) = P(A) · P(B)"])}
${H("3. Probabilidad condicional")}
<p class="key">P(A | B) = ${F('P(A ∩ B)','P(B)')}, con P(B) &gt; 0</p>
${UL(["En tabla: casilla ÷ total de la condición","En árbol: las ramas del segundo nivel ya son condicionales","Regla multiplicativa: P(A ∩ B) = P(B) · P(A | B); con tres eventos: P(A ∩ B ∩ C) = P(A) · P(B | A) · P(C | A ∩ B)"])}
${H("4. Probabilidad total y Bayes")}
<p>Si B₁, B₂, … son los caminos posibles (sin traslaparse y cubriendo todo): P(A) = Σ P(Bᵢ) · P(A | Bᵢ). Bayes da vuelta la condición: P(Bᵢ | A) = ${F('P(Bᵢ) · P(A | Bᵢ)','P(A)')}.</p>
${H("5. Probabilidad geométrica")}
<p>Cuando el resultado es un punto al azar en un segmento, una región o un intervalo de tiempo: P = ${F('medida favorable','medida total')} (largo, área o tiempo).</p>
${H("6. Con y sin reposición")}
${TB([["","Con reposición","Sin reposición"],["Total en cada extracción","No cambia","Baja en 1"],["Extracciones","Independientes","Dependientes (condicionales)"],["2 rojas de 4 rojas y 6 azules",`${F('4','10')} · ${F('4','10')} = ${F('4','25')}`,`${F('4','10')} · ${F('3','9')} = ${F('2','15')}`]],true)}
${FOR(`P(A | B) = P(A ∩ B)/P(B)`,`P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`,`Independencia: P(A ∩ B) = P(A)P(B)`,`Total: P(A) = ΣP(Bᵢ)P(A | Bᵢ)`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,`La tabla muestra cómo llegan al colegio 200 estudiantes de 3° y 4° medio.${TB([["","Bus","Metro","Caminando","Total"],["3° medio","30","40","30","100"],["4° medio","20","50","30","100"],["Total","50","90","60","200"]],true)}<p>¿Cuál(es) es (son) verdadera(s)?<br>I) Si se elige un estudiante de 3° medio, la probabilidad de que llegue en metro es 0,4.<br>II) Si se elige un estudiante que llega en metro, la probabilidad de que sea de 4° medio es ${F('5','9')}.<br>III) La probabilidad de que un estudiante al azar llegue en bus es 0,5.</p>`,["Solo I","Solo I y II","Solo II y III","I, II y III"],[`I) ${F('40','100')} = 0,4 ✓`,`II) Total: los 90 del metro; de 4°: 50 → ${F('50','90')} = ${F('5','9')} ✓`,`III) ${F('50','200')} = 0,25 ✗`],"B")}
${PAES(2,"Una enfermedad afecta al 2% de una población. Un examen detecta al 90% de los enfermos, pero da positivo en el 5% de los sanos. Si una persona da positivo, ¿cuál es aproximadamente la probabilidad de que esté enferma?",["27%","90%","2%","18%"],["Enfermo y positivo: 0,02 · 0,9 = 0,018","Sano y positivo: 0,98 · 0,05 = 0,049","P(positivo) = 0,067",`P(enfermo | positivo) = ${F('0,018','0,067')} ≈ 0,27`,"B confunde P(positivo | enfermo) con P(enfermo | positivo)"],"A")}
${PAES(3,"Se lanzan dos dados y la suma es 8. ¿Cuál es la probabilidad de que el primer dado sea par?",[F('3','5'),F('1','2'),F('1','12'),F('3','36')],["Con suma 8: (2,6), (3,5), (4,4), (5,3), (6,2): 5 casos","Con el primero par: (2,6), (4,4), (6,2): 3 casos",`P = ${F('3','5')}`,"D divide por los 36 resultados, ignorando la condición"],"A")}
${PAES(4,"A y B son independientes, con P(A) = 0,3 y P(B) = 0,5. ¿Cuál es P(A ∪ B)?",["0,65","0,8","0,15","0,5"],["P(A ∩ B) = 0,3 · 0,5 = 0,15","P(A ∪ B) = 0,3 + 0,5 − 0,15 = 0,65","B olvida restar la intersección"],"A")}
${PAES(5,"Una diana circular de radio 30 cm tiene al centro un círculo rojo de radio 10 cm. Si un dardo cae al azar en la diana, ¿cuál es la probabilidad de que caiga en el rojo?",[F('1','9'),F('1','3'),F('1','6'),F('2','3')],[`Áreas: ${F('100π','900π')} = ${F('1','9')}`,`B compara radios (${F('10','30')}), no áreas`],"A")}
${PAES(6,"Una bolsa tiene 5 dulces de frutilla y 3 de menta. Se sacan 3 al azar, uno tras otro, sin devolver. ¿Cuál es la probabilidad de que los 3 sean de frutilla?",[F('5','28'),F('125','512'),F('15','56'),F('5','8')],[`${F('5','8')} · ${F('4','7')} · ${F('3','6')} = ${F('60','336')} = ${F('5','28')}`,`B sería con reposición: (${F('5','8')})³`],"A")}`},

{t:"Guía de ejercicios",body:`<p>Usa esta tabla para los ejercicios 4 y 5:</p>${TB([["","Hace deporte","No hace","Total"],["Mujeres","18","12","30"],["Hombres","14","6","20"],["Total","32","18","50"]],true)}`+GUIA("Identifica la condición antes de calcular.",[
["Se lanza un dado y sale impar. ¿Probabilidad de que sea 5?",`Impares: 1, 3, 5 → <b>${F('1','3')}</b>.`],
["Si P(A ∩ B) = 0,15 y P(B) = 0,6, calcula P(A | B).","0,15 ÷ 0,6 = <b>0,25</b>."],
["Si P(B) = 0,5 y P(A | B) = 0,4, calcula P(A ∩ B).","0,5 · 0,4 = <b>0,2</b>."],
["Si se elige un hombre, ¿probabilidad de que haga deporte?",`${F('14','20')} = <b>${F('7','10')}</b>.`],
["Si se elige a alguien que hace deporte, ¿probabilidad de que sea mujer?",`${F('18','32')} = <b>${F('9','16')}</b>.`],
["Una caja tiene 3 bolitas verdes y 7 blancas. Se sacan 2 sin reposición. ¿Probabilidad de que ambas sean verdes?",`${F('3','10')} · ${F('2','9')} = ${F('6','90')} = <b>${F('1','15')}</b>.`],
["Con la misma caja, ¿probabilidad de sacar una de cada color?",`${F('3','10')} · ${F('7','9')} + ${F('7','10')} · ${F('3','9')} = ${F('42','90')} = <b>${F('7','15')}</b>.`],
["P(A) = 0,4, P(B) = 0,25 y P(A ∩ B) = 0,1. ¿Son independientes?","0,4 · 0,25 = 0,1 → <b>sí</b>."],
["Se lanza una moneda: si sale cara se saca una bolita de la urna 1 (2 rojas de 5), si no, de la urna 2 (3 rojas de 4). ¿Probabilidad de sacar roja?",`${F('1','2')} · ${F('2','5')} + ${F('1','2')} · ${F('3','4')} = ${F('8','40')} + ${F('15','40')} = <b>${F('23','40')}</b>.`],
["En el ejercicio anterior salió roja. ¿Probabilidad de que venga de la urna 2?",`${F('15/40','23/40')} = <b>${F('15','23')}</b>.`],
["Se elige un número real al azar entre 0 y 12. ¿Probabilidad de que esté entre 3 y 7?",`${F('4','12')} = <b>${F('1','3')}</b>.`],
["Un punto cae al azar en un cuadrado de lado 10 que tiene un círculo inscrito. ¿Probabilidad de que caiga fuera del círculo?",`1 − ${F('25π','100')} = <b>1 − ${F('π','4')}</b> ≈ 0,21.`]
])},

{t:"Errores típicos y trampas",body:`${ERR([["P(A | B) = P(B | A)","se dividen por totales distintos"],["Dividir por el total general en una condicional","divide por el total de la condición"],["Independientes = excluyentes","excluyentes no ocurren juntos; independientes no se afectan (si P(A), P(B) &gt; 0, no pueden ser ambas cosas)"],["Sin reposición usar siempre el mismo total","el total baja en cada extracción"],["Sumar en vez de multiplicar en un camino del árbol","se multiplica a lo largo de un camino; se suman caminos distintos"],["En probabilidad geométrica comparar radios","compara áreas: el radio se eleva al cuadrado"]])}`}
]};

/* ===================== 13. PERMUTACIONES Y COMBINATORIA ===================== */
M.combinatoria={
add:[
`${H("Principio aditivo")}
<p>Si una tarea se hace de una forma <b>o</b> de otra (caminos que no se pueden dar juntos), se <b>suman</b>. Si hay 3 buses y 2 trenes para ir a una ciudad, hay 3 + 2 = 5 formas de viajar.</p>
<p>Regla rápida: "y" (una decisión tras otra) → multiplica; "o" (caminos alternativos) → suma.</p>
${H("Simplificar factoriales")}
<p>${F('10!','8!')} = ${F('10 · 9 · 8!','8!')} = 90. Nunca calcules los factoriales completos: cancela primero. Recuerda 0! = 1 y 1! = 1.</p>`,

`${H("Permutaciones circulares")}
<p>n personas alrededor de una mesa redonda se ubican de (n − 1)! formas: se fija a una persona y se ordena al resto, porque girar a todos no cambia la ubicación relativa.</p>
${PP("¿De cuántas formas se sientan 6 personas en una mesa redonda?",["(6 − 1)! = 5!"],"120")}
${H("\"No juntos\" = total − juntos")}
${PP("¿De cuántas formas se ordenan 5 amigos en fila si Ana y Beto NO deben ir juntos?",["Total: 5! = 120","Juntos (bloque): 4! · 2 = 48","No juntos: 120 − 48"],"72")}`,

`${H("Propiedades de las combinaciones")}
${UL(["C(n, 0) = C(n, n) = 1","C(n, 1) = n","C(n, r) = C(n, n − r): elegir los que van es lo mismo que elegir los que se quedan","C(n, r) = C(n − 1, r − 1) + C(n − 1, r) (regla del triángulo de Pascal)","C(n, 0) + C(n, 1) + … + C(n, n) = 2ⁿ (cantidad de subconjuntos)"])}
${H("Triángulo de Pascal")}
${TB([["n","Fila"],["0","1"],["1","1 · 1"],["2","1 · 2 · 1"],["3","1 · 3 · 3 · 1"],["4","1 · 4 · 6 · 4 · 1"],["5","1 · 5 · 10 · 10 · 5 · 1"]])}
<p>Cada número es la suma de los dos de arriba. La fila n da los C(n, r).</p>
${H("Dos aplicaciones clásicas")}
${UL([`Saludos entre n personas (cada par se saluda una vez): C(n, 2) = ${F('n(n − 1)','2')}`,`Diagonales de un polígono de n lados: ${F('n(n − 3)','2')}. Hexágono: ${F('6 · 3','2')} = 9`])}`,

`${H("\"Al menos uno\" con combinaciones")}
<p>Al menos uno = total − ninguno. Ejemplo: comités de 3 de 6 hombres y 4 mujeres con al menos una mujer: C(10, 3) − C(6, 3) = 120 − 20 = 100.</p>
${H("Probabilidad con cartas o fichas")}
${PP("De una caja con 3 fichas rojas y 5 negras se sacan 2 al mismo tiempo. ¿Probabilidad de que sean de distinto color?",["Total: C(8, 2) = 28","Favorables: C(3, 1) · C(5, 1) = 15",`P = ${F('15','28')}`],F('15','28'))}`
],
nuevas:[
{t:"Materia completa: técnicas de conteo",body:`
${H("1. La pregunta clave")}
<p>Antes de elegir fórmula, responde: ¿uso <b>todos</b> los elementos o solo algunos? ¿Importa el <b>orden</b>? ¿Se pueden <b>repetir</b>?</p>
${TB([["","Sin repetición","Con repetición"],["Importa el orden",`Variación: ${F('n!','(n − r)!')} (si r = n, permutación n!)`,"nʳ"],["No importa el orden",`Combinación: C(n, r) = ${F('n!','r!(n − r)!')}`,"(casi no aparece en la PAES)"]],true)}
${H("2. Permutaciones")}
${UL(["<b>Simples:</b> ordenar n elementos distintos: n!",`<b>Con elementos repetidos:</b> ${F('n!','a! · b! · …')}, donde a, b, … son las repeticiones`,"<b>Circulares:</b> (n − 1)!"])}
${H("3. Variaciones (orden importa, se eligen r de n)")}
<p>Sin repetición: n · (n − 1) · … (r factores). Con repetición: nʳ. Ejemplos: podios, claves, cargos, números de varias cifras.</p>
${H("4. Combinaciones (orden no importa)")}
<p>Grupos, comités, manos de cartas, selecciones de preguntas. C(n, r) = ${F('variaciones','r!')}: se divide por r! porque cada grupo aparece r! veces si se cuentan los órdenes.</p>
${H("5. Restricciones frecuentes")}
${UL(["<b>Elementos juntos:</b> trátalos como un bloque y multiplica por los órdenes internos","<b>Posición fija</b> (empieza con vocal, termina en par): llena primero las posiciones con restricción","<b>Exactamente k de un grupo:</b> C(grupo₁, k) · C(grupo₂, r − k)","<b>Al menos uno:</b> total − ninguno"])}
${H("6. Conteo y probabilidad")}
<p>P = ${F('casos favorables','casos totales')}, contando ambos con el <b>mismo criterio</b> (si los totales se cuentan sin orden, los favorables también).</p>
${FOR(`n! = n(n − 1)…1 · 0! = 1`,`V(n, r) = n!/(n − r)! · con repetición nʳ`,`C(n, r) = n!/(r!(n − r)!)`,`Repetidos: n!/(a!b!…) · Circular: (n − 1)!`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,"Una contraseña tiene 2 letras distintas (de un alfabeto de 26) seguidas de 3 dígitos distintos (del 0 al 9). ¿Cuántas contraseñas se pueden formar?",["468.000","676.000","1.296","2.600"],["Letras: 26 · 25 = 650","Dígitos: 10 · 9 · 8 = 720","Total: 650 · 720 = 468.000","B permite repetir (26² · 10³)"],"A")}
${PAES(2,`Un club tiene 10 socios. ¿Cuál(es) es (son) verdadera(s)?<br>I) Hay 90 formas de elegir presidente y tesorero.<br>II) Hay 45 formas de elegir una comisión de 2 socios.<br>III) Hay 10 · 9 · 8 formas de elegir una comisión de 3 socios.`,["Solo I","Solo I y II","Solo II y III","I, II y III"],["I) Cargos distintos, importa el orden: 10 · 9 = 90 ✓",`II) Sin orden: ${F('90','2')} = 45 ✓`,"III) Sin orden: C(10, 3) = 120, no 720 ✗"],"B")}
${PAES(3,"¿Cuántas palabras distintas, con o sin sentido, se forman con todas las letras de BANANA?",["60","720","120","20"],["6 letras: A se repite 3 veces y N 2 veces",`${F('6!','3! · 2!')} = ${F('720','12')} = 60`,"B no descuenta las repeticiones; C solo divide por 3!"],"A")}
${PAES(4,"Se eligen al azar 3 personas de un grupo de 5 mujeres y 3 hombres. ¿Cuál es la probabilidad de elegir exactamente 2 mujeres?",[F('15','28'),F('5','8'),F('10','56'),F('3','8')],["Total: C(8, 3) = 56","Favorables: C(5, 2) · C(3, 1) = 10 · 3 = 30",`P = ${F('30','56')} = ${F('15','28')}`,"C olvida elegir al hombre"],"A")}
${PAES(5,"En una cuadrícula, una hormiga va desde la esquina (0, 0) hasta (4, 2) moviéndose solo una unidad a la derecha o una hacia arriba. ¿Cuántos caminos distintos puede seguir?",["15","8","6","30"],["Siempre hace 6 movimientos: 4 a la derecha (D) y 2 hacia arriba (A)","Un camino es una palabra como DDADAD",`Elegir dónde van las 2 A entre 6 posiciones: C(6, 2) = 15 (o ${F('6!','4! · 2!')})`],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Para cada uno, decide primero: ¿importa el orden? ¿se repite?",[
["¿De cuántas formas se ordenan 6 libros distintos en un estante?","6! = <b>720</b>."],
[`Calcula ${F('8!','6!')}.`,"8 · 7 = <b>56</b>."],
["Con 4 poleras, 3 pantalones y 2 pares de zapatillas, ¿cuántas tenidas distintas hay?","4 · 3 · 2 = <b>24</b>."],
["¿Cuántos números de 3 cifras distintas se forman con 1, 2, 3, 4, 5?","5 · 4 · 3 = <b>60</b>."],
["¿Y si las cifras se pueden repetir?","5³ = <b>125</b>."],
["¿Cuántos números pares de 3 cifras distintas se forman con 1, 2, 3, 4, 5?","Última cifra 2 o 4 (2 formas); luego 4 · 3 para las otras: <b>24</b>."],
["¿Cuántas comisiones de 3 se forman con 9 personas?",`C(9, 3) = ${F('9 · 8 · 7','6')} = <b>84</b>.`],
["¿Cuántos anagramas tiene PERRO?",`${F('5!','2!')} = <b>60</b>.`],
["8 personas se saludan una vez cada par. ¿Cuántos saludos hay?","C(8, 2) = <b>28</b>."],
["¿Cuántas diagonales tiene un octágono?",`${F('8 · 5','2')} = <b>20</b>.`],
["¿De cuántas formas se ordenan 7 personas en fila si A y B deben ir juntos?","6! · 2 = 720 · 2 = <b>1.440</b>."],
["Se forma un comité de 4 personas con 6 hombres y 5 mujeres. ¿Cuántos tienen al menos una mujer?","C(11, 4) − C(6, 4) = 330 − 15 = <b>315</b>."]
])},

{t:"Errores típicos y trampas",body:`${ERR([["Usar variación en un comité sin cargos","sin cargos no importa el orden: combinación"],["Usar combinación en una clave o un podio","ahí el orden importa"],["Olvidar dividir por las letras repetidas","n!/(a!b!…)"],["Mesa redonda = n!","(n − 1)!"],["\"Al menos uno\" sumando caso por caso y repitiendo grupos","total − ninguno"],["Contar favorables con orden y totales sin orden","ambos con el mismo criterio"]])}`}
]};

/* ===================== 14. MODELOS BINOMIAL Y NORMAL ===================== */
M.modelos={
add:[
`${H("La distribución completa en un ejemplo")}
<p>Moneda lanzada 3 veces, X = número de caras:</p>
${TB([["k","0","1","2","3"],["C(3, k)","1","3","3","1"],["P(X = k)",F('1','8'),F('3','8'),F('3','8'),F('1','8')]],true)}
<p>Las probabilidades suman 1. Los coeficientes son la fila 3 del triángulo de Pascal.</p>
${H("\"A lo más\" y \"al menos\"")}
${UL(["P(X ≤ k): suma desde 0 hasta k","P(X ≥ k): suma desde k hasta n, o 1 − P(X ≤ k − 1)",`Moneda 4 veces: P(a lo más 1 cara) = ${F('1 + 4','16')} = ${F('5','16')}`])}`,

`${H("Valor esperado de cualquier variable discreta")}
<p class="key">E(X) = Σ x · P(X = x)</p>
${PP("Un juego cuesta $1.000. Se lanza un dado y si sale 6 se reciben $3.000. ¿Cuál es la ganancia esperada?",[`Ganancia si sale 6: 3.000 − 1.000 = 2.000, con probabilidad ${F('1','6')}`,`Ganancia si no: −1.000, con probabilidad ${F('5','6')}`,`E = ${F('2.000','6')} − ${F('5.000','6')} = ${F('−3.000','6')}`],"−$500 por juego (no conviene jugar)")}
<p>En la binomial: E(X) = n · p, varianza n · p · q y desviación estándar ${R('n · p · q')}.</p>`,

`${H("Las franjas de la curva normal")}
${TB([["Franja","Porcentaje aproximado"],["Entre μ y μ + σ","34%"],["Entre μ + σ y μ + 2σ","13,5%"],["Entre μ + 2σ y μ + 3σ","2,35%"],["Sobre μ + 3σ","0,15%"]])}
<p>Por simetría, lo mismo pasa bajo la media. Sumando: μ ± σ → 68%; μ ± 2σ → 95%; μ ± 3σ → 99,7%.</p>
${UL(["Media, mediana y moda coinciden en μ","El área total bajo la curva es 1 (100%)","La curva nunca toca el eje horizontal","σ mayor → campana más ancha y más baja"])}`,

`${H("Tabla de la normal estándar")}
<p>Si Z sigue una normal con μ = 0 y σ = 1, la tabla da P(Z ≤ z). Algunos valores:</p>
${TB([["z","0","0,5","1","1,5","1,96","2","2,5","3"],["P(Z ≤ z)","0,500","0,691","0,841","0,933","0,975","0,977","0,994","0,999"]],true)}
${UL(["P(Z ≥ z) = 1 − P(Z ≤ z)","P(Z ≤ −z) = 1 − P(Z ≤ z) (simetría)","P(a ≤ Z ≤ b) = P(Z ≤ b) − P(Z ≤ a)"])}
${PP("Puntajes con μ = 500 y σ = 100. ¿Qué proporción obtiene a lo más 650?",[`z = ${F('650 − 500','100')} = 1,5`,"P(Z ≤ 1,5) ≈ 0,933"],"≈ 93,3%")}`
],
nuevas:[
{t:"Materia completa: variables aleatorias y modelos",body:`
${H("1. Variable aleatoria")}
<p>Asigna un número a cada resultado de un experimento. Es <b>discreta</b> si toma valores que se pueden contar (cantidad de caras, de alumnos) y <b>continua</b> si puede tomar cualquier valor en un intervalo (estatura, tiempo, peso).</p>
${H("2. Esperanza y varianza (discreta)")}
${UL(["E(X) = Σ x · P(x): el promedio a largo plazo","Var(X) = Σ (x − E)² · P(x) · σ = √Var"])}
${H("3. Modelo binomial")}
<p><b>Condiciones:</b> n intentos fijos, cada uno con dos resultados (éxito/fracaso), probabilidad p constante, intentos independientes.</p>
${TB([["Medida","Fórmula"],["P(X = k)","C(n, k) · pᵏ · qⁿ⁻ᵏ, con q = 1 − p"],["Esperanza","n · p"],["Varianza","n · p · q"],["P(al menos uno)","1 − qⁿ"]])}
<p>Ejemplos que <b>no</b> son binomiales: sacar bolitas sin reposición (p cambia), lanzar un dado hasta que salga 6 (n no es fijo).</p>
${H("4. Modelo normal")}
<p>Modela variables continuas que se agrupan en torno a un promedio de forma simétrica: estaturas, pesos de productos, errores de medición, puntajes. Se escribe X ~ N(μ, σ).</p>
${H("5. Estandarización")}
<p class="key">z = ${F('x − μ','σ')} &nbsp;⇔&nbsp; x = μ + z · σ</p>
<p>Convierte cualquier normal en la normal estándar N(0, 1), para usar una sola tabla y comparar datos de distintas distribuciones.</p>
${H("6. Relación entre ambos")}
<p>Cuando n es grande, la binomial se parece a una normal con μ = np y σ = ${R('npq')}. Por ejemplo, 100 lanzamientos de moneda: μ = 50 y σ = 5, así que cerca del 95% de las veces saldrán entre 40 y 60 caras.</p>
${FOR(`P(X = k) = C(n, k)pᵏqⁿ⁻ᵏ`,`E = np · Var = npq`,`68 – 95 – 99,7`,`z = (x − μ)/σ`)}`},

{t:"Ejemplos resueltos estilo PAES",body:`
${PAES(1,"Cada semilla de un tipo germina con probabilidad 0,9, independientemente de las demás. Si se plantan 5, ¿qué expresión representa la probabilidad de que germinen exactamente 4?",["C(5, 4) · 0,9⁴ · 0,1","0,9⁴ · 0,1","C(5, 4) · 0,1⁴ · 0,9","4 · 0,9"],["n = 5, k = 4, p = 0,9, q = 0,1","P = C(5, 4) · 0,9⁴ · 0,1 = 5 · 0,6561 · 0,1 ≈ 0,328","B olvida las 5 posiciones posibles de la semilla que no germina; C intercambia p y q"],"A")}
${PAES(2,`El peso de unos paquetes sigue una distribución normal con media 1.000 g y desviación estándar 10 g. ¿Cuál(es) es (son) verdadera(s)?<br>I) Aproximadamente el 16% pesa menos de 990 g.<br>II) Aproximadamente el 95% pesa entre 980 g y 1.020 g.<br>III) Aproximadamente el 50% pesa más de 1.010 g.`,["Solo I","Solo I y II","Solo II y III","I, II y III"],["I) 990 = μ − σ. Bajo μ hay 50%; entre μ − σ y μ hay 34% → 50 − 34 = 16% ✓","II) μ ± 2σ → 95% ✓","III) Sobre μ + σ hay 16%, no 50% ✗"],"B")}
${PAES(3,"Ana obtuvo 80 puntos en Física (media 70, desviación estándar 5) y 75 en Química (media 60, desviación estándar 10). ¿En qué prueba tuvo un mejor resultado relativo a su curso?",["En Física, porque su z es 2","En Química, porque su z es 1,5","En Física, porque su puntaje es mayor","Son equivalentes"],[`Física: z = ${F('80 − 70','5')} = 2`,`Química: z = ${F('75 − 60','10')} = 1,5`,"Mayor z = mejor posición relativa","C acierta la prueba pero da una razón incorrecta: no se comparan puntajes directos"],"A")}
${PAES(4,"Un boleto de rifa cuesta $500. Se gana un premio de $10.000 con probabilidad 1/50. ¿Cuál es la ganancia esperada por boleto?",["−$300","$200","−$500","$9.500"],[`Valor esperado del premio: 10.000 · ${F('1','50')} = 200`,"Ganancia esperada: 200 − 500 = −300","B olvida restar el costo del boleto"],"A")}
${PAES(5,"Un test tiene 4 preguntas de verdadero o falso y se responden al azar. ¿Cuál es la probabilidad de acertar al menos una?",[F('15','16'),F('1','16'),F('1','4'),F('1','2')],[`P(ninguna) = (${F('1','2')})⁴ = ${F('1','16')}`,`Al menos una: 1 − ${F('1','16')} = ${F('15','16')}`],"A")}
${PAES(6,"Los puntajes de un examen siguen una normal con media 600 y desviación estándar 80. Usando P(Z ≤ 1,5) ≈ 0,933, ¿qué porcentaje supera los 720 puntos?",["6,7%","93,3%","15%","2,5%"],[`z = ${F('720 − 600','80')} = 1,5`,"P(Z &gt; 1,5) = 1 − 0,933 = 0,067","B es el porcentaje que NO supera los 720"],"A")}`},

{t:"Guía de ejercicios",body:GUIA("Antes de usar la binomial, revisa sus cuatro condiciones.",[
["Se lanza una moneda 5 veces. ¿Probabilidad de no obtener ninguna cara?",`(${F('1','2')})⁵ = <b>${F('1','32')}</b>.`],
["Se lanza una moneda 4 veces. ¿Probabilidad de exactamente 2 caras?",`C(4, 2) · ${F('1','16')} = <b>${F('6','16')} = ${F('3','8')}</b>.`],
["Se lanza un dado 3 veces. ¿Probabilidad de obtener exactamente un 6?",`3 · ${F('1','6')} · (${F('5','6')})² = ${F('75','216')} = <b>${F('25','72')}</b>.`],
["Esperanza y desviación estándar de una binomial con n = 100 y p = 0,5.",`E = <b>50</b>; σ = ${R('25')} = <b>5</b>.`],
["Esperanza y varianza de una binomial con n = 10 y p = 0,3.","E = <b>3</b>; Var = 10 · 0,3 · 0,7 = <b>2,1</b>."],
["X es normal con μ = 50 y σ = 4. ¿Qué porcentaje está entre 42 y 58?","42 y 58 son μ ± 2σ: <b>95%</b>."],
["Con la misma X, ¿qué porcentaje supera 54?","54 = μ + σ: 50% − 34% = <b>16%</b>."],
["Calcula z para x = 35, con μ = 50 y σ = 10.",`${F('35 − 50','10')} = <b>−1,5</b>.`],
["¿Qué valor x corresponde a z = 2 si μ = 170 y σ = 8?","170 + 2 · 8 = <b>186</b>."],
["¿Por qué sacar 3 cartas de un naipe sin devolverlas y contar los ases no es un experimento binomial?","Porque al no devolver, <b>la probabilidad de éxito cambia</b> en cada extracción (los intentos no son independientes)."],
["Usando P(Z ≤ 1) ≈ 0,841, calcula P(−1 ≤ Z ≤ 1).","0,841 − (1 − 0,841) = 0,841 − 0,159 = <b>0,682</b>."],
["¿Cuál es el valor esperado al lanzar un dado?",`${F('1 + 2 + 3 + 4 + 5 + 6','6')} = <b>3,5</b>.`]
])},

{t:"Errores típicos y trampas",body:`${ERR([["Olvidar el factor C(n, k)","sin él calculas un solo orden de los éxitos"],["Intercambiar p y q en los exponentes","pᵏ va con los éxitos, qⁿ⁻ᵏ con los fracasos"],["Pensar que el 95% está sobre μ + 2σ","el 95% está ENTRE μ − 2σ y μ + 2σ; sobre μ + 2σ hay 2,5%"],["Comparar puntajes de pruebas distintas directamente","compara sus z"],["z negativo es un error","solo indica que el dato está bajo la media"],["Usar la binomial sin reposición","la probabilidad debe ser constante"]])}`}
]};

/* ===================== 15. SUFICIENCIA DE DATOS ===================== */
M.suficiencia={
add:[
`${H("Las alternativas tal como aparecen")}
${TB([["Alternativa","Texto","Significa"],["A","(1) por sí sola","(1) alcanza y (2) NO alcanza"],["B","(2) por sí sola","(2) alcanza y (1) NO alcanza"],["C","Ambas juntas, (1) y (2)","Ninguna alcanza sola, pero juntas sí"],["D","Cada una por sí sola, (1) ó (2)","Las dos alcanzan, cada una por separado"],["E","Se requiere información adicional","Ni juntas alcanzan"]])}
<p>El enunciado y las condiciones que trae (por ejemplo, "x es un entero positivo") siempre se pueden usar, junto con cualquier afirmación.</p>`,

`${H("Árbol de decisión")}
<ol class="steps"><li>¿(1) sola alcanza? Anota sí o no</li><li>¿(2) sola alcanza? Anota sí o no</li><li>Sí y sí → <b>D</b> · Sí y no → <b>A</b> · No y sí → <b>B</b></li><li>No y no → júntalas: si alcanzan → <b>C</b>; si no → <b>E</b></li></ol>
<p>Con esto, la alternativa C solo se puede marcar cuando ya comprobaste que <b>ninguna</b> sirve sola.</p>
${OJO("\"alcanza\" quiere decir que se obtiene una única respuesta (un valor, o siempre sí / siempre no). Si sale una ecuación de segundo grado con dos soluciones válidas, no alcanza.")}`,

`${H("Más trampas")}
${UL(["<b>Restricciones escondidas:</b> si se habla de personas, lados o precios, solo valen valores positivos (o enteros). x² = 25 con \"x es una longitud\" da x = 5: alcanza","<b>Figuras no a escala:</b> no supongas ángulos rectos, paralelas ni medidas iguales que el enunciado no diga","<b>Datos que parecen distintos pero son lo mismo:</b> \"el perímetro de un cuadrado es 20\" y \"su lado es 5\" dicen lo mismo","<b>Lo que preguntan no es una incógnita suelta:</b> si piden x + y, puede bastar una ecuación como 2x + 2y = 10"])}
${PP("¿Cuál es el valor de x? (1) x² = 25 (2) x es la medida de un lado de un triángulo",["(1) sola: 5 o −5 → no","(2) sola: cualquier positivo → no","Juntas: un lado es positivo → x = 5"],"C")}`,

`${H("Preguntas de sí o no: prueba casos")}
<p>Para ver si una afirmación alcanza, busca un ejemplo que dé "sí" y otro que dé "no". Si encuentras ambos, no alcanza. Si todos los casos dan lo mismo, alcanza.</p>
${PP("¿Es x · y &gt; 0? (1) x &gt; 0 (2) x ÷ y &gt; 0",["(1): x = 1, y = 2 → sí; x = 1, y = −2 → no. No alcanza","(2): x ÷ y &gt; 0 significa que x e y tienen el mismo signo, entonces x · y &gt; 0 siempre. Alcanza"],"B")}`
],
nuevas:[
{t:"Materia completa: qué datos determinan qué",body:`
<p>Para decidir rápido si alcanza, conviene saber de antemano cuántos datos necesita cada cálculo típico.</p>
${H("Números y álgebra")}
${TB([["Para encontrar…","Se necesita"],["Un número desconocido","Una ecuación de primer grado (no repetida)"],["Dos incógnitas","Dos ecuaciones independientes (no proporcionales)"],["Una expresión como x + y o xy","A veces basta una ecuación que la contenga entera"],["Un porcentaje de algo","El total y la parte, o la parte y el porcentaje"],["Interés compuesto","Capital, tasa y número de períodos"],["Un término de una progresión","Dos datos: (a₁ y d), (a₁ y r), o dos términos"]])}
${H("Geometría")}
${TB([["Para encontrar…","Se necesita"],["Todo de un círculo o una esfera","Un solo dato: radio, diámetro, perímetro, área o volumen"],["Todo de un cuadrado o un cubo","Un dato: lado, diagonal, perímetro, área o volumen"],["Área de un rectángulo","Dos datos independientes (ej. perímetro y diagonal, o largo y ancho)"],["Triángulo rectángulo","Dos datos, al menos un lado (dos lados, o un lado y un ángulo agudo)"],["Una recta","Dos puntos, o un punto y la pendiente"],["Razón de una homotecia","Magnitud (distancias) y sentido (de qué lado queda la imagen)"]])}
${H("Datos y azar")}
${TB([["Para encontrar…","Se necesita"],["Promedio","La suma y la cantidad de datos"],["Promedio de dos grupos juntos","Los promedios de cada grupo y sus tamaños (o la proporción)"],["Probabilidad de Laplace","Favorables y totales, o su razón"],["P(A | B)","P(A ∩ B) y P(B), o saber que son independientes y P(A)"],["Desviación estándar","Los datos, o cómo se transformaron datos con σ conocida"]])}
${OJO("en geometría muchas veces un solo dato basta (círculo, esfera, cuadrado). En las figuras con dos medidas libres (rectángulo, cilindro, cono) se necesitan dos datos independientes.")}`},

{t:"Ejemplos resueltos estilo PAES",body:`
<p>En todas, las alternativas son: A) ${SD[0]} · B) ${SD[1]} · C) ${SD[2]} · D) ${SD[3]} · E) ${SD[4]}.</p>
${PAES(1,SDQ("En un curso de 30 estudiantes, ¿cuál es el promedio de notas del curso?","Las mujeres promedian 5,8 y los hombres 5,2.","En el curso hay 18 mujeres."),null,["(1) sola: sin saber cuántos hay de cada uno no se puede ponderar → no","(2) sola: no dice nada de las notas → no",`Juntas: ${F('18 · 5,8 + 12 · 5,2','30')} = ${F('104,4 + 62,4','30')} = 5,56 → sí`],"C")}
${PAES(2,SDQ("¿Cuál es la ecuación de la recta L?","L es paralela a la recta y = 2x + 1.","L pasa por el punto (1, 5)."),null,["(1) sola: da m = 2, pero hay infinitas paralelas → no","(2) sola: infinitas rectas pasan por un punto → no","Juntas: 5 = 2 · 1 + n → n = 3 → y = 2x + 3"],"C")}
${PAES(3,SDQ("¿Cuál es el volumen de un cilindro?","Su radio es igual a su altura.","Su área lateral es 32π cm²."),null,["(1) sola: no da el tamaño → no","(2) sola: 2πrh = 32π → rh = 16, con infinitas posibilidades → no","Juntas: r² = 16 → r = h = 4 → V = π · 16 · 4 = 64π cm³"],"C")}
${PAES(4,SDQ("Una caja tiene solo bolitas rojas y azules. ¿Cuál es la probabilidad de sacar una roja al azar?","Hay 12 bolitas en total.","Hay el doble de azules que de rojas."),null,["(1) sola: no se sabe cuántas son rojas → no",`(2) sola: si hay r rojas, hay 2r azules y 3r en total → P = ${F('r','3r')} = ${F('1','3')}, sin importar r → sí`,"No hace falta el total: la probabilidad es una razón"],"B")}
${PAES(5,SDQ("Si a y b son números positivos distintos de 1, ¿cuál es el valor de log<sub>a</sub> b?","log<sub>b</sub> a = 2","a = b²"),null,[`(1): log<sub>a</sub> b = ${F('1','log<sub>b</sub> a')} = ${F('1','2')} → sí`,`(2): log<sub>b²</sub> b = ${F('1','2')} → sí`,"Cada una alcanza (en el fondo dicen lo mismo)"],"D")}
${PAES(6,SDQ("¿Es x · y &gt; 0?","x &gt; 0","x ÷ y &gt; 0"),null,["(1): depende del signo de y → no","(2): mismo signo → producto positivo siempre → sí"],"B")}`},

{t:"Guía de ejercicios",body:`<p>Alternativas para todos: A) ${SD[0]} · B) ${SD[1]} · C) ${SD[2]} · D) ${SD[3]} · E) ${SD[4]}.</p>`+GUIA("Tapa con el dedo la afirmación que no estás usando.",[
[SDQ("¿Cuál es el valor de x?","3x − 2 = 10","x² = 16"),"(1): x = 4 ✓. (2): 4 o −4 ✗. <b>A</b>."],
[SDQ("¿Cuánto mide el lado de un cuadrado?",`Su diagonal mide 6${R('2')} cm.`,"Su perímetro es 24 cm."),"(1): lado 6 ✓. (2): lado 6 ✓. <b>D</b>."],
[SDQ("¿Cuál es el valor de a · b?","a + b = 7","a − b = 1"),"Solas no alcanzan. Juntas: a = 4, b = 3 → 12. <b>C</b>."],
[SDQ("¿Cuántos años tiene Pedro?","En 5 años tendrá el doble de la edad que tenía hace 5 años.","Pedro es 3 años mayor que su hermana."),"(1): p + 5 = 2(p − 5) → p = 15 ✓. (2): falta la edad de la hermana ✗. <b>A</b>."],
[SDQ("¿Cuál es el monto final de un depósito a interés compuesto durante 2 años?","El capital es $1.000.000.","La tasa es 5% anual."),"Se necesitan capital, tasa y tiempo; el tiempo ya está en la pregunta. Juntas: 1.000.000 · 1,05² = $1.102.500. <b>C</b>."],
[SDQ("Si n es un número entero, ¿es n divisible por 6?","n es divisible por 3.","n es par."),"(1): 3 no, 6 sí ✗. (2): 2 no, 6 sí ✗. Juntas: divisible por 2 y por 3 → por 6 ✓. <b>C</b>."],
[SDQ("¿Cuál es el área de un triángulo rectángulo?","Su hipotenusa mide 10 cm.","Uno de sus ángulos agudos mide 30°."),`Solas no. Juntas: catetos 5 y 5${R('3')} → área ${F('25√3','2')} cm². <b>C</b>.`],
[SDQ("¿Cuál es el valor de P(A | B)?","P(A ∩ B) = 0,2","A y B son independientes y P(A) = 0,3."),"(1): falta P(B) ✗. (2): si son independientes, P(A | B) = P(A) = 0,3 ✓. <b>B</b>."],
[SDQ("¿Cuál es el promedio de cinco números?","Su suma es 40.","Su mediana es 8."),"(1): 40 ÷ 5 = 8 ✓. (2): la mediana no determina el promedio ✗. <b>A</b>."],
[SDQ("¿Es a &gt; b?","a² &gt; b²","b &lt; 0"),"Juntas: a = 5, b = −1 → sí; a = −5, b = −1 → no (25 &gt; 1 pero −5 &lt; −1). Ni juntas alcanzan. <b>E</b>."],
[SDQ("Una homotecia de centro O transforma A en A'. ¿Cuál es su razón k?","OA = 4 cm y OA' = 12 cm.","O está entre A y A'."),"(1): |k| = 3, pero falta el signo ✗. (2): k es negativo, sin magnitud ✗. Juntas: k = −3. <b>C</b>."],
[SDQ("¿Cuál es la desviación estándar de los datos x, x + 1 y x + 2?","x = 5","El promedio de los datos es 10."),"Los datos están siempre separados igual, así que σ no depende de x: ya se puede calcular con el enunciado (σ² = 2/3). Cuando la pregunta se responde sin las afirmaciones, cada una por sí sola también \"alcanza\": <b>D</b>."]
])},

{t:"Errores típicos y trampas",body:`${ERR([["Marcar C cuando una sola ya alcanzaba","si una alcanza sola, la respuesta es A, B o D"],["Usar sin querer la información de (1) al revisar (2)","revisa cada una por separado, tapando la otra"],["Pensar que \"no se puede calcular x\" significa que no alcanza","a veces piden x + y o una razón, y eso sí se obtiene"],["Aceptar dos soluciones como suficiente","debe salir una única respuesta (o siempre sí / siempre no)"],["Olvidar que \"siempre no\" también alcanza","en las de sí o no, lo que no alcanza es \"depende\""],["Calcular el valor completo","basta saber que se puede obtener uno único"],["Suponer datos del dibujo","solo vale lo que dice el texto"]])}
${OJO("en la PAES estas preguntas están al final. Deja tiempo para ellas: cada una se resuelve en 1 o 2 minutos si sigues el árbol de decisión.")}`}
]};

const out={}; Object.keys(M).forEach(k=>{out["m2:"+k]=M[k]});
Object.assign(window.MATERIA,out);
})();
