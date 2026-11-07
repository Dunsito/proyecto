/* PAES M2: datos generales y temas 1 a 8. La alternativa correcta va primero (o[0]) salvo keep:true. */
window.PRUEBAS = window.PRUEBAS || {};
(function(){
const CEP=p=>`https://www.cec.uchile.cl/~peabingenieria/comagui/${p}`;
const P = window.PRUEBAS.m2 = window.PRUEBAS.m2 || {temas:[]};
Object.assign(P,{
 id:"m2", short:"M2", name:"Competencia Matemática 2", tipo:"Electiva",
 kicker:"Electiva · diciembre 2026",
 h1:`Competencia<br>Matemática <em>2</em>`,
 lead:`La M2 incluye todo lo de la M1 y suma 14 contenidos propios. Aquí están todos, explicados parte por parte con ejemplos, más preguntas estilo PAES y el formato de suficiencia de datos.`,
 facts:[["55","preguntas (50 cuentan)"],["2 h 20 min","≈ 2,5 min c/u"],["4 o 5","alternativas"],["4","de suficiencia de datos"]],
 ejes:[{id:"N",name:"Números"},{id:"A",name:"Álgebra y funciones"},{id:"G",name:"Geometría"},{id:"D",name:"Probabilidad y estadística"},{id:"S",name:"Suficiencia de datos"}],
 radar:{rows:[{label:"Invierno · Adm. 2027",sub:"rendida junio 2026",parts:[["N",15],["A",17],["G",9],["D",10],["S",4]]}],total:55,
   note:`Cerca de 30 de las 55 preguntas fueron de contenidos que también están en la M1 (porcentajes, potencias, funciones, cuadrática, estadística), pero con más dificultad. Por eso conviene dominar la M1 antes.`},
 novedades:`El DEMRE agregó a la M2 <mark>rectas en el plano</mark> (posiciones relativas) y <mark>esferas</mark> (área y volumen). Están en los temas 4 y 10.`,
 formatos:[["Suficiencia de datos","Las últimas preguntas no piden calcular, sino decidir si los datos alcanzan. Tienen 5 alternativas fijas (tema 15)."],["Modelos en contexto","Logaritmos, exponenciales e interés compuesto aplicados a sismos, bacterias o créditos."],["Combinar contenidos","Una misma pregunta puede mezclar, por ejemplo, logaritmos con crecimiento exponencial."]],
 plan:[["Semana 1","Repasa los temas 1, 2, 3 y 14 de la M1 (porcentaje, potencias, enteros y gráficos) y el tema 15 de M2 (suficiencia)."],["Semana 2","Temas 3, 5, 2 y 1: logaritmos, funciones exponenciales, financiera y reales."],["Semana 3","Geometría: temas 7, 8, 9, 10, 4 y 6."],["Última semana","Temas 11 a 14 de datos y azar, y ensayos oficiales con reloj."]],
 ensayos:[["PAES de Invierno M2, Adm. 2027 (junio 2026)","https://demre.cl/publicaciones/pdf/2027-26-06-15-paes-invierno-oficial-matematica2-p2027.pdf"],["PAES de Invierno M2, Adm. 2026","https://portaldemre.demre.cl/publicaciones/pdf/2026-25-06-16-paes-invierno-oficial-matematica2-p2026.pdf"],["PAES Regular M2, Adm. 2025","https://portaldemre.demre.cl/publicaciones/pdf/2025-24-12-02-paes-regular-matematica2-p2025.pdf"],["Respuestas PAES Regular M2, Adm. 2025","https://portaldemre.demre.cl/publicaciones/pdf/2025-25-01-06-clavijero-paes-regular-m2.pdf"],["Temario oficial M2, Adm. 2027","https://demre.cl/publicaciones/pdf/2027-26-03-19-temario-paes-regular-m2.pdf"]]
});
P.temas.push(
{id:"reales",eje:"N",n:1,name:"Números reales e irracionales",inv:1,range:"1–2",mid:1.5,level:"aveces",
 intro:`Los números reales juntan a los racionales (los que son fracción) y a los irracionales (los que no). Sale en 1 o 2 preguntas, a veces dentro de una de suficiencia de datos.`,
 partes:[
  {t:"Racionales e irracionales",body:`<p>Los conjuntos numéricos van uno dentro del otro: naturales ⊂ enteros ⊂ racionales ⊂ reales.</p>
  <p>Un número es <b>racional</b> si se puede escribir como fracción ${F('a','b')} (con b ≠ 0). Su decimal termina o es periódico.</p>
  ${EX(`0,75 = ${F('3','4')} · 0,121212… = ${F('12','99')} · √9 = 3 · −5 = ${F('−5','1')}: todos racionales`)}
  <p>Un número es <b>irracional</b> si no se puede escribir como fracción: su decimal es infinito y <b>no</b> periódico.</p>
  ${EX(`√2 = 1,41421…, √8, π = 3,14159…, 0,1010010001… (los ceros van aumentando, no hay período): todos irracionales`)}
  <p class="key">La raíz cuadrada de un número que no es cuadrado perfecto es irracional: √2, √3, √5, √12… En cambio √16 = 4 es racional.</p>`},
  {t:"Operar con irracionales",body:`${ST("Racional con irracional")}
  <p>Racional + irracional da siempre irracional. Racional (distinto de 0) por irracional da siempre irracional.</p>
  ${EX(`3 + √2 es irracional · 5√2 es irracional`)}
  ${ST("Irracional con irracional")}
  <p>Aquí <b>puede dar cualquier cosa</b>. Por eso la PAES pregunta "¿cuál es siempre verdadera?".</p>
  ${EX(`√2 · √2 = 2 (racional) · √2 · √8 = √16 = 4 (racional) · √2 · √3 = √6 (irracional) · √2 + (−√2) = 0 (racional) · √2 + √2 = 2√2 (irracional)`)}
  ${ST("Suma por diferencia con raíces")}
  <p>(a + b)(a − b) = a² − b² hace desaparecer las raíces.</p>
  ${EX(`(√3 + 1)(√3 − 1) = 3 − 1 = 2, racional`)}`},
  {t:"Ubicar, ordenar y racionalizar",body:`${ST("Ubicar una raíz entre enteros")}
  <p>Busca los cuadrados perfectos más cercanos.</p>
  ${EX(`√20: como 16 &lt; 20 &lt; 25, √20 está entre 4 y 5 (≈ 4,47)`)}
  ${ST("Ordenar")}
  <p>Mete todo dentro de la raíz y compara los números de adentro.</p>
  ${EX(`2√3 = √12, 4 = √16 y 3√2 = √18 → 2√3 &lt; 4 &lt; 3√2`)}
  ${ST("Racionalizar con dos términos")}
  <p>Si el denominador es a − √b o √a − √b, multiplica arriba y abajo por el "conjugado" (cambiando el signo del medio).</p>
  ${EX(`${F('2','√5 − √3')} · ${F('√5 + √3','√5 + √3')} = ${F('2(√5 + √3)','5 − 3')} = √5 + √3`)}`}
 ],
 formulas:[[`Racionales: ${F('a','b')} · Irracionales: decimal infinito no periódico`,""],[`(√a + √b)(√a − √b) = a − b`,"para racionalizar"],[`√a · √b = √(ab)`,""]],
 truco:"Si te preguntan qué es SIEMPRE cierto con irracionales, busca un contraejemplo con √2.",
 errores:[{bad:"irracional · irracional = irracional",good:"no siempre",why:"√2 · √2 = 2."},{bad:"√2 + √3 = √5",good:"no se juntan",why:"Solo se suman raíces iguales."}],
 qs:[
  {lvl:1,st:"Clasificar",p:`¿Cuál de los siguientes números es irracional?`,o:[R('12'),R('16'),"0,25",F('2','3')],ex:`12 no es cuadrado perfecto, así que <b>${R('12')}</b> = 2√3 es irracional. ${R('16')} = 4.`},
  {lvl:1,st:"Operar raíces",p:`¿Cuál es el resultado de ${R('2')} + ${R('8')}?`,o:[`3${R('2')}`,R('10'),"4",`2${R('2')}`],ex:`${R('8')} = 2${R('2')}, entonces ${R('2')} + 2${R('2')} = <b>3${R('2')}</b>.`},
  {lvl:2,st:"Ordenar",p:`Sean a = 2${R('3')}, b = 3${R('2')} y c = 4. ¿Cuál es el orden correcto?`,o:["a &lt; c &lt; b","b &lt; c &lt; a","c &lt; a &lt; b","a &lt; b &lt; c"],ex:`a = ${R('12')}, b = ${R('18')}, c = ${R('16')}. Orden: <b>a &lt; c &lt; b</b>.`},
  {lvl:2,st:"Siempre verdadera",p:`¿Cuál afirmación es <b>siempre</b> verdadera?`,o:["El producto de un racional distinto de cero y un irracional es irracional","La suma de dos irracionales es irracional","El cuadrado de un irracional es irracional","El cociente de dos irracionales es irracional"],ex:`Contraejemplos: √2 + (−√2) = 0; (√2)² = 2; √8 ÷ √2 = 2. Solo <b>racional (≠ 0) por irracional</b> es siempre irracional.`},
  {lvl:2,st:"Ubicar",p:`¿Entre qué números enteros consecutivos se encuentra ${R('50')}?`,o:["7 y 8","6 y 7","24 y 26","8 y 9"],ex:`49 &lt; 50 &lt; 64, entonces ${R('50')} está entre <b>7 y 8</b>.`},
  {lvl:3,st:"Racionalizar",p:`¿Cuál es el resultado de racionalizar ${F('2',`${R('5')} − ${R('3')}`)}?`,o:[`${R('5')} + ${R('3')}`,`${R('5')} − ${R('3')}`,`2(${R('5')} + ${R('3')})`,F(`${R('5')} + ${R('3')}`,'2')],ex:`Multiplico por el conjugado: ${F(`2(${R('5')} + ${R('3')})`,'5 − 3')} = <b>${R('5')} + ${R('3')}</b>.`},
  {lvl:3,st:"Racional o no",p:`¿Cuál de las siguientes expresiones da un número racional?`,o:[`(${R('3')} + 1)(${R('3')} − 1)`,`(${R('3')} + 1)²`,`${R('3')} + 1`,`${R('3')} · ${R('2')}`],ex:`Suma por diferencia: 3 − 1 = <b>2</b>. En cambio (${R('3')} + 1)² = 4 + 2${R('3')}, irracional.`}
 ],
 guias:[]},

{id:"financiera",eje:"N",n:2,name:"Matemática financiera y progresiones",inv:3,range:"1–3",mid:2,level:"frecuente",
 intro:`Interés simple y compuesto, créditos, ahorro y AFP, más las progresiones, que en la última PAES aparecieron dos veces. El interés compuesto es crecimiento exponencial con otro nombre.`,
 partes:[
  {t:"Interés simple",body:`<p>El interés se calcula siempre sobre el capital inicial: cada período se gana lo mismo.</p>
  <p class="key">Interés = C · i · t &nbsp;·&nbsp; Monto final = C(1 + i · t)</p>
  <p>C es el capital, i la tasa en decimal y t la cantidad de períodos (en la misma unidad que la tasa).</p>
  ${EX(`$1.000.000 al 5% anual simple durante 3 años: interés = 1.000.000 · 0,05 · 3 = $150.000. Monto = $1.150.000`)}`},
  {t:"Interés compuesto",body:`<p>El interés de cada período se suma al capital y genera más interés ("interés sobre interés").</p>
  <p class="key">Monto = C · (1 + i)ⁿ</p>
  ${EX(`$1.000.000 al 10% anual compuesto por 2 años: 1.000.000 · 1,1² = $1.210.000. Con interés simple serían $1.200.000`)}
  <p>La tasa y los períodos deben estar en la misma unidad: si la tasa es mensual, n se cuenta en meses.</p>
  ${EX(`Al 2% mensual durante 1 año: C · 1,02¹² (no C · 1,02 · 12)`)}`},
  {t:"Créditos, ahorro y AFP",body:`${ST("Crédito de consumo")}
  <p>Pides un monto y lo devuelves en cuotas. Lo que pagas de más es el costo del crédito.</p>
  ${EX(`Pides $2.000.000 y pagas 24 cuotas de $110.000: total 2.640.000. El crédito te costó $640.000, un 32% más`)}
  ${ST("Crédito hipotecario")}
  <p>Para comprar una vivienda se paga un pie (un porcentaje) y el resto se financia. En Chile suele expresarse en UF, una unidad que se reajusta con la inflación.</p>
  ${EX(`Casa de 3.000 UF con pie de 20%: pie 600 UF y crédito 2.400 UF`)}
  ${ST("AFP y ahorro")}
  <p>Cada mes se descuenta un porcentaje del sueldo, que se acumula y rinde con interés compuesto. Por eso empezar antes rinde mucho más.</p>
  ${EX(`Si 10% de un sueldo de $800.000 va a la AFP, cada mes se ahorran $80.000`)}`},
  {t:"Progresiones",body:`${ST("Aritmética: se suma siempre lo mismo")}
  <p>aₙ = a₁ + (n − 1)·d, con d la diferencia.</p>
  ${EX(`3, 7, 11, 15… d = 4. El término 10: 3 + 9 · 4 = 39`)}
  <p>Suma de los n primeros: Sₙ = ${F('n(a₁ + aₙ)','2')}.</p>
  ${EX(`1 + 2 + … + 100 = ${F('100 · 101','2')} = 5.050`)}
  ${ST("Geométrica: se multiplica siempre por lo mismo")}
  <p>aₙ = a₁ · rⁿ⁻¹, con r la razón. El interés compuesto es una progresión geométrica de razón (1 + i).</p>
  ${EX(`2, 6, 18, 54… r = 3. El término 5: 2 · 3⁴ = 162`)}`}
 ],
 formulas:[[`Simple: M = C(1 + i·t)`,""],[`Compuesto: M = C(1 + i)ⁿ`,"tasa y n en la misma unidad"],[`aₙ = a₁ + (n − 1)d · aₙ = a₁ · rⁿ⁻¹`,"aritmética y geométrica"]],
 truco:"Interés compuesto = multiplicar por (1 + tasa) tantas veces como períodos. Es lo mismo que los descuentos sucesivos de M1.",
 errores:[{bad:"Compuesto 2% mensual en 1 año = 24%",good:"1,02¹² ≈ 1,268",why:"Es casi 27%, porque el interés también gana interés."},{bad:"aₙ = a₁ + n·d",good:"(n − 1)·d",why:"Del primer término al n-ésimo hay n − 1 saltos."}],
 qs:[
  {lvl:1,st:"Interés simple",p:`Se invierten $500.000 al 4% anual de interés simple durante 3 años. ¿Cuánto interés se gana?`,o:["$60.000","$20.000","$560.000","$62.432"],ex:`500.000 · 0,04 · 3 = <b>$60.000</b>. $62.432 sería con interés compuesto; $560.000 es el monto final.`},
  {lvl:2,st:"Interés compuesto",p:`Se depositan $1.000.000 al 10% anual de interés compuesto. ¿Cuál es el monto al cabo de 2 años?`,o:["$1.210.000","$1.200.000","$1.100.000","$1.020.000"],ex:`1.000.000 · 1,1² = <b>$1.210.000</b>. $1.200.000 es el resultado con interés simple.`},
  {lvl:2,st:"Crédito",p:`Una persona pide un crédito de $2.000.000 y lo paga en 24 cuotas de $110.000. ¿Cuánto pagó de más (costo del crédito)?`,o:["$640.000","$2.640.000","$110.000","$240.000"],ex:`Total pagado: 24 · 110.000 = 2.640.000. De más: 2.640.000 − 2.000.000 = <b>$640.000</b>.`},
  {lvl:2,st:"Progresión aritmética",p:`¿Cuál es el término 20 de la progresión 3, 7, 11, 15, …?`,o:["79","83","80","76"],ex:`d = 4. a₂₀ = 3 + 19 · 4 = <b>79</b>. 83 usa 20 · 4 en vez de 19 · 4.`},
  {lvl:2,st:"Progresión geométrica",p:`¿Cuál es el quinto término de la progresión 2, 6, 18, …?`,o:["162","54","486","30"],ex:`r = 3. a₅ = 2 · 3⁴ = 2 · 81 = <b>162</b>.`},
  {lvl:3,st:"Modelar",p:`Se deposita un capital C al 3% mensual de interés compuesto. ¿Qué expresión representa el monto después de un año?`,o:["C · 1,03¹²","C · 1,36","C · 1,03 · 12","C · 1,3¹²"],ex:`12 meses al 3% compuesto: <b>C · 1,03¹²</b>. C · 1,36 sería interés simple (12 · 3% = 36%).`},
  {lvl:3,st:"Hipotecario",p:`Una casa cuesta 3.000 UF y el banco exige un pie del 20%. ¿Cuánto se debe financiar con el crédito?`,o:["2.400 UF","600 UF","2.800 UF","3.600 UF"],ex:`Pie: 20% de 3.000 = 600 UF. Crédito: 3.000 − 600 = <b>2.400 UF</b>.`},
  {lvl:3,st:"Afirmación verdadera",p:`Con la misma tasa positiva y el mismo capital, durante más de un período, ¿cuál afirmación es verdadera?`,o:["El interés compuesto genera más dinero que el simple","El interés simple genera más dinero que el compuesto","Siempre generan lo mismo","Depende de cuál capital sea mayor"],ex:`En el compuesto los intereses también generan intereses, así que <b>genera más</b> desde el segundo período.`}
 ],
 guias:[]},

{id:"logaritmos",eje:"N",n:3,name:"Logaritmos",inv:3,range:"2–4",mid:3,level:"frecuente",
 intro:`Tres preguntas en la última PAES. Un logaritmo responde "¿a qué exponente hay que elevar la base para obtener este número?". Con eso y cinco propiedades se resuelven casi todas.`,
 partes:[
  {t:"Qué es un logaritmo",body:`<p class="key">log<sub>b</sub> a = c significa b<sup>c</sup> = a</p>
  <p>Es la operación inversa de la potencia: te dan la base y el resultado, y buscas el exponente.</p>
  ${EX(`log₂ 8 = 3 porque 2³ = 8 · log 1.000 = 3 porque 10³ = 1.000 (sin base escrita, es base 10) · log₃ ${F('1','9')} = −2 porque 3⁻² = ${F('1','9')}`)}
  <p>Reglas: la base es positiva y distinta de 1, y solo existe el logaritmo de números positivos.</p>
  ${EX(`log<sub>b</sub> 1 = 0 (porque b⁰ = 1) · log<sub>b</sub> b = 1 · log(−5) no existe`)}`},
  {t:"Propiedades",body:`${ST("Producto: se suman")}
  <p>log(a · b) = log a + log b</p>
  ${EX(`log₂(8 · 4) = log₂ 8 + log₂ 4 = 3 + 2 = 5, y efectivamente 2⁵ = 32`)}
  ${ST("Cociente: se restan")}
  <p>log(${F('a','b')}) = log a − log b</p>
  ${EX(`log 1.000 − log 10 = log 100 = 2`)}
  ${ST("Potencia: el exponente baja multiplicando")}
  <p>log aⁿ = n · log a. Las raíces son potencias fraccionarias: log √a = ${F('1','2')} log a.</p>
  ${EX(`log₂ 8⁵ = 5 · log₂ 8 = 15`)}
  ${ST("Cambio de base")}
  <p>log<sub>b</sub> a = ${F('log a','log b')} (en cualquier base común).</p>
  ${EX(`log₉ 27 = ${F('log₃ 27','log₃ 9')} = ${F('3','2')}`)}`},
  {t:"Calcular con valores dados",body:`<p>La PAES suele dar log 2 ≈ 0,301 y log 3 ≈ 0,477, y pide otros. Descompón el número en 2, 3 y 10.</p>
  ${EX(`log 6 = log 2 + log 3 ≈ 0,778`)}
  ${EX(`log 5 = log(${F('10','2')}) = 1 − log 2 ≈ 0,699`)}
  ${EX(`log 12 = log(4 · 3) = 2 log 2 + log 3 ≈ 1,079`)}
  <p class="key">log(a + b) NO es log a + log b. La propiedad es para el producto.</p>`},
  {t:"Ecuaciones exponenciales y logarítmicas",body:`${ST("Exponenciales: igualar bases")}
  ${EX(`2ˣ = 32 = 2⁵ → x = 5 · 3ˣ⁺¹ = 81 = 3⁴ → x + 1 = 4 → x = 3`)}
  ${ST("Si no se pueden igualar bases, aplica logaritmo")}
  ${EX(`10ˣ = 50 → x = log 50 ≈ 1,699`)}
  ${ST("Logarítmicas: pasar a potencia")}
  ${EX(`log₂(x − 1) = 3 → x − 1 = 2³ = 8 → x = 9. Comprueba que lo de adentro sea positivo: 9 − 1 = 8 ✓`)}
  ${ST("En contexto")}
  ${EX(`Una población se duplica cada 3 horas: P = 1.000 · 2^(t/3). ¿Cuándo llega a 8.000? 2^(t/3) = 8 = 2³ → t = 9 horas`)}`}
 ],
 formulas:[[`log<sub>b</sub> a = c ⇔ b<sup>c</sup> = a`,""],[`log(ab) = log a + log b · log(a/b) = log a − log b`,""],[`log aⁿ = n log a · log<sub>b</sub> a = ${F('log a','log b')}`,""],[`log<sub>b</sub> 1 = 0 · log<sub>b</sub> b = 1`,""]],
 truco:"Para calcular log₂ 32, pregúntate: ¿2 elevado a cuánto da 32? Siempre traduce el logaritmo a potencia.",
 errores:[{bad:"log(a + b) = log a + log b",good:"solo con producto",why:"log(ab) = log a + log b."},{bad:"log₂(−8) = −3",good:"no existe",why:"No hay logaritmo de negativos: 2 elevado a cualquier cosa es positivo."}],
 qs:[
  {lvl:1,st:"Definición",p:`¿Cuál es el valor de log₂ 32?`,o:["5","16","6","2⁵"],ex:`2⁵ = 32, entonces log₂ 32 = <b>5</b>.`},
  {lvl:1,st:"Exponente negativo",p:`¿Cuál es el valor de log₃ ${F('1','27')}?`,o:["−3",F('1','3'),"3",F('−1','3')],ex:`3⁻³ = ${F('1','27')}, entonces el resultado es <b>−3</b>.`},
  {lvl:2,st:"Propiedades",p:`¿Cuál es el valor de log 2 + log 50?`,o:["2","log 52","100","1"],ex:`log 2 + log 50 = log(2 · 50) = log 100 = <b>2</b>.`},
  {lvl:2,st:"Valores dados",p:`Si log 2 ≈ 0,3 y log 3 ≈ 0,48, ¿cuál es el valor aproximado de log 12?`,o:["1,08","0,78","1,38","0,144"],ex:`log 12 = log 4 + log 3 = 2 · 0,3 + 0,48 = <b>1,08</b>. 0,78 es log 6.`},
  {lvl:2,st:"Cambio de base",p:`¿Cuál es el valor de log₄ 8?`,o:[F('3','2'),"2",F('2','3'),"32"],ex:`En base 2: ${F('log₂ 8','log₂ 4')} = <b>${F('3','2')}</b>. Comprueba: 4<sup>3/2</sup> = (√4)³ = 8.`},
  {lvl:3,st:"Ecuación exponencial",p:`¿Cuál es el valor de x en 3ˣ⁻¹ = 81?`,o:["5","4","27","3"],ex:`81 = 3⁴ → x − 1 = 4 → x = <b>5</b>.`},
  {lvl:3,st:"Ecuación logarítmica",p:`¿Cuál es el valor de x en log₂(x + 3) = 4?`,o:["13","5","8","−1"],ex:`x + 3 = 2⁴ = 16 → x = <b>13</b>.`},
  {lvl:3,st:"Análisis de error",keep:true,a:0,p:`Javier calculó log 20 + log 5 así:<br>Paso 1: log(20 + 5)<br>Paso 2: log 25<br>Paso 3: ≈ 1,4<br>¿En qué paso está el <b>primer</b> error?`,o:["Paso 1","Paso 2","Paso 3","No hay error"],ex:`La suma de logaritmos es el logaritmo del <b>producto</b>: log(20 · 5) = log 100 = 2. El error está en el <b>paso 1</b>.`}
 ],
 guias:[["Cepech: Función exponencial y logarítmica I",CEP("Ecuaciones%20y%20funciones/Funcion_Exponencial_y_Logaritmica_I_Cepech.pdf")],["Cepech: Función exponencial y logarítmica II",CEP("Ecuaciones%20y%20funciones/Funcion_Exponencial_y_Logaritmica_II_Cepech.pdf")]]},

{id:"rectas",eje:"A",n:4,name:"Rectas en el plano y sistemas",inv:2,range:"2–3",mid:2.5,level:"nuevo",
 intro:`Las rectas en el plano son contenido nuevo de 2026. Se unen con los sistemas 2×2: cada ecuación es una recta, y su posición dice cuántas soluciones tiene el sistema.`,
 partes:[
  {t:"La ecuación de la recta",body:`<p>Se puede escribir de tres formas:</p>
  <ul class="steps"><li><b>Principal:</b> y = mx + n (m pendiente, n corte con el eje Y)</li><li><b>General:</b> ax + by + c = 0. Despejando y: m = −${F('a','b')} y n = −${F('c','b')}</li><li><b>Punto-pendiente:</b> y − y₁ = m(x − x₁), si conoces un punto y la pendiente</li></ul>
  ${EX(`2x + 3y − 6 = 0 → 3y = −2x + 6 → y = −${F('2','3')}x + 2. Pendiente −${F('2','3')}, corta al eje Y en (0, 2)`)}
  ${EX(`Recta con pendiente 3 que pasa por (1, 4): y − 4 = 3(x − 1) → y = 3x + 1`)}`},
  {t:"Posiciones relativas",body:`<ul class="steps"><li><b>Paralelas:</b> igual pendiente y distinto n. No se tocan</li><li><b>Coincidentes:</b> igual pendiente e igual n. Son la misma recta</li><li><b>Secantes:</b> distinta pendiente. Se cortan en un punto</li><li><b>Perpendiculares:</b> secantes que forman 90°: m₁ · m₂ = −1</li></ul>
  ${EX(`y = 2x + 1 e y = 2x − 3: misma pendiente, distinto n → paralelas`)}
  ${EX(`y = 2x + 1 e y = −${F('1','2')}x + 4: 2 · (−${F('1','2')}) = −1 → perpendiculares`)}
  ${ST("Perpendicular por un punto")}
  <p>Da vuelta la pendiente y cámbiale el signo.</p>
  ${EX(`Perpendicular a y = 2x + 3 que pasa por (0, 5): m = −${F('1','2')} → y = −${F('1','2')}x + 5`)}`},
  {t:"Sistemas: cuántas soluciones",body:`<p>Resolver un sistema es encontrar dónde se cortan dos rectas.</p>
  <ul class="steps"><li>Secantes → <b>una</b> solución</li><li>Paralelas → <b>ninguna</b></li><li>Coincidentes → <b>infinitas</b></li></ul>
  <p>Con el sistema a₁x + b₁y = c₁ y a₂x + b₂y = c₂, compara las razones:</p>
  <ul class="steps"><li>${F('a₁','a₂')} ≠ ${F('b₁','b₂')} → una solución</li><li>${F('a₁','a₂')} = ${F('b₁','b₂')} ≠ ${F('c₁','c₂')} → ninguna</li><li>${F('a₁','a₂')} = ${F('b₁','b₂')} = ${F('c₁','c₂')} → infinitas</li></ul>
  ${EX(`x + 2y = 5 con 2x + 4y = 10: ${F('1','2')} = ${F('2','4')} = ${F('5','10')} → infinitas. Con 2x + 4y = 7: ${F('5','7')} ≠ ${F('1','2')} → ninguna. Con 2x + y = 7: ${F('1','2')} ≠ ${F('2','1')} → una`)}`},
  {t:"Punto de intersección",body:`<p>Para saber dónde se cortan dos rectas, resuelve el sistema (por igualación si ambas vienen como y = …).</p>
  ${EX(`y = 2x − 1 e y = −x + 5: 2x − 1 = −x + 5 → x = 2; y = 3. Se cortan en (2, 3)`)}`}
 ],
 formulas:[[`y = mx + n · ax + by + c = 0 → m = −${F('a','b')}`,""],[`Paralelas: m₁ = m₂ · Perpendiculares: m₁ · m₂ = −1`,""],[`y − y₁ = m(x − x₁)`,"punto-pendiente"]],
 truco:"Para la perpendicular: da vuelta la fracción de la pendiente y cámbiale el signo. 2 → −1/2.",
 errores:[{bad:"Perpendicular a m = 2 tiene m = −2",good:"m = −1/2",why:"Debe cumplirse 2 · m = −1."},{bad:"En 3x − 2y + 4 = 0, m = 3",good:"m = 3/2",why:"Primero despeja y: divide por el coeficiente de y."}],
 qs:[
  {lvl:1,st:"Pendiente",p:`¿Cuál es la pendiente de la recta 3x − 2y + 4 = 0?`,o:[F('3','2'),F('−3','2'),F('2','3'),"3"],ex:`2y = 3x + 4 → y = ${F('3','2')}x + 2. Pendiente <b>${F('3','2')}</b>.`},
  {lvl:1,st:"Paralelas",p:`¿Cuál recta es paralela a y = 4x − 1?`,o:["y = 4x + 7","y = −4x − 1",`y = ${F('1','4')}x − 1`,`y = −${F('1','4')}x + 2`],ex:`Paralelas tienen igual pendiente: <b>y = 4x + 7</b>.`},
  {lvl:2,st:"Perpendicular",p:`¿Cuál es la ecuación de la recta perpendicular a y = 2x + 3 que pasa por (0, 5)?`,o:[`y = −${F('1','2')}x + 5`,"y = 2x + 5",`y = ${F('1','2')}x + 5`,"y = −2x + 5"],ex:`m = −${F('1','2')} (porque 2 · (−${F('1','2')}) = −1) y n = 5: <b>y = −${F('1','2')}x + 5</b>.`},
  {lvl:2,st:"Tipo de sistema",p:`¿Cuántas soluciones tiene el sistema x + 2y = 5 y 2x + 4y = 10?`,o:["Infinitas","Una única solución","Ninguna","Exactamente dos"],ex:`La segunda ecuación es la primera multiplicada por 2: son la misma recta → <b>infinitas</b>.`},
  {lvl:2,st:"Parámetro",p:`¿Para qué valor de k el sistema kx + 3y = 2 y 4x + 6y = 1 <b>no</b> tiene solución?`,o:["2","4","8","−2"],ex:`Se necesita ${F('k','4')} = ${F('3','6')} → k = <b>2</b>, y ${F('2','1')} ≠ ${F('1','2')} ✓, así que son paralelas.`},
  {lvl:3,st:"Intersección",p:`¿En qué punto se cortan las rectas y = 2x − 1 e y = −x + 5?`,o:["(2, 3)","(3, 5)","(1, 1)","(−2, −5)"],ex:`2x − 1 = −x + 5 → x = 2, y = 3: <b>(2, 3)</b>.`},
  {lvl:3,st:"Posición relativa",p:`¿Cómo son las rectas 2x − y = 3 y x + 2y = 4?`,o:["Perpendiculares","Paralelas","Coincidentes","Secantes no perpendiculares"],ex:`m₁ = 2 y m₂ = −${F('1','2')}. Su producto es −1: <b>perpendiculares</b>.`}
 ],
 guias:[["Cepech: Geometría analítica de la línea recta",CEP("Geometr%eda/Geometria_analitica_en_linea_recta_Cepech.pdf")],["Cepech: Geometría analítica II",CEP("Geometr%eda/Geometria_Analitica_II_Cepech.pdf")]]},

{id:"funciones",eje:"A",n:5,name:"Funciones potencia, exponencial y logarítmica",inv:1,range:"1–3",mid:2,level:"frecuente",
 intro:`Gráficos y modelos: crecimiento de poblaciones, decaimiento radiactivo, sismos, pH. Aparece solo o mezclado con logaritmos.`,
 partes:[
  {t:"Función potencia",body:`<p>f(x) = a · xⁿ. Su forma depende de n:</p>
  <ul class="steps"><li><b>n par</b> (x², x⁴): forma de U, simétrica respecto al eje Y. f(−2) = f(2)</li><li><b>n impar</b> (x³, x⁵): pasa por el origen y sigue el signo de x</li><li>a negativo da vuelta el gráfico</li></ul>
  ${EX(`f(x) = x³: f(2) = 8 y f(−2) = −8 · g(x) = x⁴: g(2) = g(−2) = 16`)}`},
  {t:"Función exponencial",body:`<p>f(x) = a · bˣ con b > 0 y b ≠ 1.</p>
  <ul class="steps"><li>b > 1: <b>creciente</b> · 0 &lt; b &lt; 1: <b>decreciente</b></li><li>Corta al eje Y en (0, a), porque b⁰ = 1</li><li>Nunca toca el eje X: si a > 0 siempre es positiva</li></ul>
  ${EX(`f(x) = 2ˣ: x = −1 → ${F('1','2')}; x = 0 → 1; x = 1 → 2; x = 3 → 8. Crece cada vez más rápido`)}
  ${EX(`g(x) = (${F('1','2')})ˣ es decreciente: 1, ${F('1','2')}, ${F('1','4')}…`)}`},
  {t:"Función logarítmica",body:`<p>f(x) = log<sub>b</sub> x es la inversa de la exponencial (su gráfico es el reflejo respecto a la recta y = x).</p>
  <ul class="steps"><li>Solo existe para x > 0 (dominio)</li><li>Siempre pasa por (1, 0), porque log<sub>b</sub> 1 = 0</li><li>b > 1: creciente, pero cada vez más lento</li></ul>
  ${EX(`f(x) = log₂ x: x = ${F('1','2')} → −1; x = 1 → 0; x = 2 → 1; x = 8 → 3`)}
  ${EX(`Dominio de log(x − 2): x − 2 > 0 → x > 2`)}`},
  {t:"Modelos en contexto",body:`${ST("Crecimiento y decaimiento")}
  ${EX(`Una muestra de 80 g pierde la mitad cada 5 años: M(t) = 80 · (${F('1','2')})^(t/5). En 15 años: 80 · ${F('1','8')} = 10 g`)}
  ${ST("Escalas logarítmicas")}
  <p>En escalas como Richter o pH, sumar 1 significa multiplicar por 10.</p>
  ${EX(`pH = −log[H⁺]. Si [H⁺] = 10⁻³, pH = 3`)}
  ${EX(`Un sismo de magnitud 7 tiene una amplitud 10² = 100 veces mayor que uno de magnitud 5`)}`}
 ],
 formulas:[[`Exponencial a·bˣ: corta Y en (0, a); b > 1 crece`,""],[`Logarítmica log<sub>b</sub> x: x > 0; pasa por (1, 0)`,""],[`pH = −log[H⁺]`,""]],
 truco:"Exponencial: pasa por (0, 1). Logarítmica: pasa por (1, 0). Son reflejo una de la otra.",
 errores:[{bad:"2⁻¹ = −2",good:"1/2",why:"El exponente negativo da vuelta la base; la exponencial nunca es negativa."},{bad:"Magnitud 8 es el doble que magnitud 4",good:"10⁴ veces",why:"Cada punto en una escala logarítmica multiplica por 10."}],
 qs:[
  {lvl:1,st:"Evaluar",p:`Si f(x) = 3 · 2ˣ, ¿cuál es el valor de f(3)?`,o:["24","18","216","48"],ex:`3 · 2³ = 3 · 8 = <b>24</b>. 216 sale de calcular (3 · 2)³.`},
  {lvl:1,st:"Punto fijo",p:`¿Qué punto pertenece siempre al gráfico de f(x) = log<sub>b</sub> x, con b > 0 y b ≠ 1?`,o:["(1, 0)","(0, 1)","(0, 0)","(b, 0)"],ex:`log<sub>b</sub> 1 = 0 para cualquier base: <b>(1, 0)</b>.`},
  {lvl:2,st:"Crecimiento",p:`¿Cuál de las siguientes funciones es decreciente?`,o:["f(x) = (0,5)ˣ","f(x) = 2ˣ","f(x) = log₃ x","f(x) = x³"],ex:`Una exponencial con base entre 0 y 1 es decreciente: <b>(0,5)ˣ</b>.`},
  {lvl:2,st:"Dominio",p:`¿Cuál es el dominio de f(x) = log(x − 2)?`,o:["x > 2","x ≥ 2","x > 0","Todos los reales"],ex:`Lo de adentro debe ser positivo: x − 2 > 0 → <b>x > 2</b>.`},
  {lvl:2,st:"pH",p:`El pH se calcula como pH = −log[H⁺]. Si [H⁺] = 10⁻⁴, ¿cuál es el pH?`,o:["4","−4","10⁻⁴","0,0001"],ex:`−log 10⁻⁴ = −(−4) = <b>4</b>.`},
  {lvl:3,st:"Escala Richter",p:`En la escala Richter, cada punto más equivale a una amplitud 10 veces mayor. ¿Cuántas veces mayor es la amplitud de un sismo de magnitud 8 que la de uno de magnitud 6?`,o:["100 veces","2 veces","20 veces","1.000 veces"],ex:`Diferencia de 2 puntos: 10² = <b>100 veces</b>.`},
  {lvl:3,st:"Afirmación verdadera",p:`Respecto de f(x) = 2ˣ, ¿cuál afirmación es verdadera?`,o:["Nunca toma valores negativos","Corta al eje X en (0, 1)","Es decreciente","f(−1) = −2"],ex:`2ˣ es siempre positiva: <b>nunca toma valores negativos</b>. Corta al eje <b>Y</b> en (0, 1), y f(−1) = ${F('1','2')}.`}
 ],
 guias:[["Cepech: Función exponencial y logarítmica I",CEP("Ecuaciones%20y%20funciones/Funcion_Exponencial_y_Logaritmica_I_Cepech.pdf")],["Cepech: Función exponencial y logarítmica II",CEP("Ecuaciones%20y%20funciones/Funcion_Exponencial_y_Logaritmica_II_Cepech.pdf")]]},

{id:"trigfun",eje:"A",n:6,name:"Funciones seno y coseno",inv:0,range:"1–2",mid:1.5,level:"aveces",
 intro:`Gráficos de seno y coseno y problemas de fenómenos que se repiten: mareas, ruedas de la fortuna, temperaturas. Lo clave es leer amplitud, período y recorrido.`,
 partes:[
  {t:"Grados y radianes",body:`<p>En las funciones trigonométricas los ángulos suelen ir en radianes: <b>180° = π radianes</b>.</p>
  ${EX(`90° = ${F('π','2')} · 60° = ${F('π','3')} · 120° = ${F('2π','3')} · 360° = 2π`)}
  <p>Para pasar de grados a radianes, multiplica por ${F('π','180')}.</p>`},
  {t:"Seno y coseno como funciones",body:`<ul class="steps"><li>Se repiten cada 360° (2π): son <b>periódicas</b> con período 2π</li><li>Su recorrido es [−1, 1]: nunca pasan de 1 ni bajan de −1</li><li>El coseno es el seno corrido 90°</li></ul>
  <p>Valores clave:</p>
  ${EX(`sen 0° = 0 · sen 90° = 1 · sen 180° = 0 · sen 270° = −1 · sen 360° = 0`)}
  ${EX(`cos 0° = 1 · cos 90° = 0 · cos 180° = −1 · cos 270° = 0 · cos 360° = 1`)}`},
  {t:"Amplitud, período y desplazamiento",body:`<p>En f(x) = A · sen(Bx) + D (igual con coseno):</p>
  <ul class="steps"><li><b>Amplitud</b> = |A|: cuánto sube y baja desde el centro</li><li><b>Período</b> = ${F('2π','B')} (o ${F('360°','B')}): cada cuánto se repite</li><li><b>D</b> sube o baja todo el gráfico</li><li><b>Recorrido</b> = [D − |A|, D + |A|]</li></ul>
  ${EX(`f(x) = 3 sen(2x) + 1: amplitud 3, período ${F('2π','2')} = π, recorrido [1 − 3, 1 + 3] = [−2, 4]`)}`},
  {t:"Modelos periódicos",body:`<p>La altura de una cabina en una rueda de la fortuna, el nivel del mar con las mareas o la temperatura en un día se modelan con seno o coseno.</p>
  ${EX(`h(t) = 12 − 10 cos(t): el coseno va de −1 a 1, así que h va de 12 − 10 = 2 m (mínimo) a 12 + 10 = 22 m (máximo). El centro de la rueda está a 12 m y su radio es 10 m`)}`}
 ],
 formulas:[[`180° = π rad`,""],[`A·sen(Bx) + D: amplitud |A|, período ${F('2π','B')}, recorrido [D − |A|, D + |A|]`,""],[`sen 90° = 1 · cos 0° = 1 · cos 180° = −1`,""]],
 truco:"Para el recorrido: centro D, más y menos la amplitud.",
 errores:[{bad:"Período de sen(2x) = 4π",good:"π",why:"B multiplica la velocidad: el período se divide por B."},{bad:"Amplitud de −3 sen x = −3",good:"3",why:"La amplitud es una distancia, siempre positiva."}],
 qs:[
  {lvl:1,st:"Valores",p:`¿Cuál es el valor de sen 90° + cos 180°?`,o:["0","1","2","−1"],ex:`sen 90° = 1 y cos 180° = −1: 1 + (−1) = <b>0</b>.`},
  {lvl:1,st:"Recorrido",p:`¿Cuál es el recorrido de f(x) = sen x?`,o:["[−1, 1]","[0, 1]","Todos los reales","[0, 2π]"],ex:`El seno toma valores entre −1 y 1: <b>[−1, 1]</b>.`},
  {lvl:2,st:"Amplitud y período",p:`¿Cuáles son la amplitud y el período de f(x) = 4 cos(2x)?`,o:["Amplitud 4 y período π","Amplitud 2 y período 4π","Amplitud 4 y período 2π","Amplitud 8 y período π"],ex:`Amplitud |4| = 4; período ${F('2π','2')} = π: <b>amplitud 4 y período π</b>.`},
  {lvl:2,st:"Recorrido",p:`¿Cuál es el recorrido de f(x) = 2 sen x + 3?`,o:["[1, 5]","[−1, 1]","[2, 3]","[−2, 5]"],ex:`Centro 3 y amplitud 2: <b>[1, 5]</b>.`},
  {lvl:2,st:"Radianes",p:`¿A cuántos radianes equivalen 120°?`,o:[F('2π','3'),F('π','3'),F('3π','2'),F('4π','3')],ex:`120 · ${F('π','180')} = <b>${F('2π','3')}</b>.`},
  {lvl:3,st:"Modelo",p:`La altura de una cabina de una rueda de la fortuna, en metros, es h(t) = 12 − 10 cos(t). ¿Cuál es la altura máxima?`,o:["22 m","12 m","10 m","2 m"],ex:`El máximo ocurre cuando cos(t) = −1: 12 + 10 = <b>22 m</b>.`},
  {lvl:3,st:"Ceros",p:`¿Cuántas veces vale 0 la función sen x entre 0° y 360°, incluyendo ambos extremos?`,o:["3","2","1","4"],ex:`sen x = 0 en 0°, 180° y 360°: <b>3</b> veces.`}
 ],
 guias:[]},

{id:"trigrazones",eje:"G",n:7,name:"Razones trigonométricas",inv:2,range:"2–3",mid:2.5,level:"frecuente",
 intro:`Seno, coseno y tangente en triángulos rectángulos para calcular alturas y distancias que no se pueden medir directo: edificios, rampas, escaleras.`,
 partes:[
  {t:"Definiciones",body:`<p>En un triángulo rectángulo, para un ángulo agudo α:</p>
  <ul class="steps"><li>sen α = ${F('cateto opuesto','hipotenusa')}</li><li>cos α = ${F('cateto adyacente','hipotenusa')}</li><li>tan α = ${F('cateto opuesto','cateto adyacente')}</li></ul>
  <p>El cateto <b>opuesto</b> está frente al ángulo; el <b>adyacente</b> es el que lo forma junto con la hipotenusa.</p>
  ${EX(`Triángulo 3-4-5, con α frente al lado 3: sen α = ${F('3','5')}, cos α = ${F('4','5')}, tan α = ${F('3','4')}`)}`},
  {t:"Ángulos notables",body:`<p>Vale la pena memorizar estos valores:</p>
  ${EX(`sen 30° = ${F('1','2')} · cos 30° = ${F('√3','2')} · tan 30° = ${F('√3','3')}`)}
  ${EX(`sen 45° = cos 45° = ${F('√2','2')} · tan 45° = 1`)}
  ${EX(`sen 60° = ${F('√3','2')} · cos 60° = ${F('1','2')} · tan 60° = √3`)}
  <p class="key">El seno de un ángulo es el coseno de su complemento: sen 30° = cos 60°.</p>`},
  {t:"Calcular lados",body:`<ol class="steps"><li>Dibuja el triángulo y marca el ángulo</li><li>Identifica qué lado conoces y cuál buscas (opuesto, adyacente o hipotenusa)</li><li>Elige la razón que los relaciona</li></ol>
  ${EX(`Una escalera de 6 m forma 60° con el suelo. ¿A qué altura llega? Altura = opuesto, escalera = hipotenusa → sen 60° = ${F('h','6')} → h = 6 · ${F('√3','2')} = 3√3 m`)}
  ${EX(`Desde 50 m de un edificio se ve su punta con un ángulo de elevación de 45°. tan 45° = ${F('h','50')} → h = 50 m`)}`},
  {t:"Identidades básicas",body:`<p class="key">sen² α + cos² α = 1 &nbsp;·&nbsp; tan α = ${F('sen α','cos α')}</p>
  <p>Con una razón conocida puedes encontrar las otras.</p>
  ${EX(`Si sen α = ${F('3','5')} (α agudo): cos² α = 1 − ${F('9','25')} = ${F('16','25')} → cos α = ${F('4','5')} y tan α = ${F('3','4')}`)}`}
 ],
 formulas:[[`sen = ${F('op','hip')} · cos = ${F('ady','hip')} · tan = ${F('op','ady')}`,""],[`sen²α + cos²α = 1`,""],[`sen 30° = cos 60° = ${F('1','2')} · tan 45° = 1`,""]],
 truco:"SOH-CAH-TOA: Seno Opuesto/Hipotenusa, Coseno Adyacente/Hipotenusa, Tangente Opuesto/Adyacente.",
 errores:[{bad:"Usar la hipotenusa en la tangente",good:"tan = op/ady",why:"La tangente no usa la hipotenusa."},{bad:"Confundir opuesto y adyacente",good:"depende del ángulo",why:"El cateto opuesto a un ángulo es el adyacente del otro."}],
 qs:[
  {lvl:1,st:"Definición",p:`En un triángulo rectángulo de catetos 5 y 12 e hipotenusa 13, α es el ángulo opuesto al cateto 5. ¿Cuál es sen α?`,o:[F('5','13'),F('12','13'),F('5','12'),F('13','5')],ex:`sen = opuesto/hipotenusa = <b>${F('5','13')}</b>.`},
  {lvl:1,st:"Valores notables",p:`¿Cuál es el valor de sen 30° + tan 45°?`,o:[F('3','2'),"1","2",F('1','2')],ex:`${F('1','2')} + 1 = <b>${F('3','2')}</b>.`},
  {lvl:2,st:"Escalera",p:`Una escalera de 8 m está apoyada en un muro y forma un ángulo de 30° con el suelo. ¿A qué altura del muro llega?`,o:["4 m",`4${R('3')} m`,"8 m","2 m"],ex:`sen 30° = ${F('h','8')} → h = 8 · ${F('1','2')} = <b>4 m</b>.`},
  {lvl:2,st:"Ángulo de elevación",p:`Desde un punto a 50 m de la base de un edificio, se ve su punta con un ángulo de elevación de 45°. ¿Cuál es la altura del edificio?`,o:["50 m","25 m",`50${R('2')} m`,"100 m"],ex:`tan 45° = 1 = ${F('h','50')} → <b>50 m</b>.`},
  {lvl:2,st:"Identidad",p:`Si α es agudo y sen α = 0,6, ¿cuál es cos α?`,o:["0,8","0,4","0,6","1,6"],ex:`cos² α = 1 − 0,36 = 0,64 → cos α = <b>0,8</b>.`},
  {lvl:3,st:"Rampa",p:`Una rampa sube 2 m de altura con una inclinación de 30°. ¿Cuánto mide la rampa?`,o:["4 m","1 m",`2${R('3')} m`,`${R('3')} m`],ex:`sen 30° = ${F('2','L')} → L = 2 ÷ ${F('1','2')} = <b>4 m</b>. 2√3 m es la distancia horizontal.`},
  {lvl:3,st:"Desde la tangente",p:`Si α es agudo y tan α = ${F('3','4')}, ¿cuál es sen α?`,o:[F('3','5'),F('4','5'),F('3','4'),F('5','3')],ex:`Catetos 3 y 4 → hipotenusa 5. sen α = <b>${F('3','5')}</b>.`}
 ],
 guias:[["Cepech: Trigonometría en el triángulo rectángulo",CEP("Ecuaciones%20y%20funciones/Trigonometria_en_triangulo_rectangulo.pdf")]]},

{id:"homotecia",eje:"G",n:8,name:"Homotecia",inv:2,range:"1–2",mid:1.5,level:"frecuente",
 intro:`Una homotecia agranda o achica una figura desde un punto fijo. Es como un proyector: la imagen mantiene la forma, cambia el tamaño.`,
 partes:[
  {t:"Qué es una homotecia",body:`<p>Tiene un <b>centro</b> O y una <b>razón</b> k. Cada punto P se lleva a P' sobre la recta OP, con OP' = k · OP.</p>
  <p>La figura imagen es <b>semejante</b> a la original: mismos ángulos, lados proporcionales. No es una isometría (salvo cuando k = 1 o k = −1).</p>
  ${EX(`Con k = 2, un punto a 3 cm del centro queda a 6 cm, en la misma dirección`)}`},
  {t:"El valor de k",body:`<ul class="steps"><li>k > 1: amplía</li><li>0 &lt; k &lt; 1: reduce</li><li>k &lt; 0: la imagen queda al otro lado del centro, invertida</li><li>k = −1: misma medida, invertida: es una simetría central (rotación de 180°)</li></ul>
  ${EX(`k = ${F('1','2')}: la figura queda a la mitad · k = −2: el doble, al otro lado del centro`)}`},
  {t:"En coordenadas",body:`<p>Con centro en el origen: <b>(x, y) → (kx, ky)</b>.</p>
  ${EX(`P(2, 3) con k = 3 → (6, 9) · con k = −1 → (−2, −3)`)}
  <p>Con centro C: <b>P' = C + k(P − C)</b>.</p>
  ${EX(`Centro C(1, 1), P(3, 2), k = 2: P − C = (2, 1); por 2: (4, 2); más C: (5, 3)`)}`},
  {t:"Medidas de la imagen",body:`<ul class="steps"><li>Longitudes y perímetro: se multiplican por |k|</li><li>Áreas: se multiplican por k²</li></ul>
  ${EX(`Triángulo de área 6 cm² con k = −2: área imagen 6 · 4 = 24 cm². Un lado de 5 cm queda de 10 cm`)}`}
 ],
 formulas:[[`OP' = k · OP`,""],[`Centro origen: (x, y) → (kx, ky)`,""],[`Centro C: P' = C + k(P − C)`,""],[`Lados × |k| · Áreas × k²`,""]],
 truco:"El signo de k solo dice hacia qué lado queda la imagen. El tamaño lo da |k|.",
 errores:[{bad:"k = −2 → área × (−4)",good:"× 4",why:"El área se multiplica por k², que es positivo."},{bad:"Con centro C, multiplicar P directo por k",good:"P' = C + k(P − C)",why:"Hay que medir desde el centro, no desde el origen."}],
 qs:[
  {lvl:1,st:"Coordenadas",p:`Se aplica una homotecia de centro en el origen y razón 3 al punto (2, −1). ¿Cuál es la imagen?`,o:["(6, −3)","(5, 2)",`(${F('2','3')}, −${F('1','3')})`,"(−6, 3)"],ex:`(3 · 2, 3 · (−1)) = <b>(6, −3)</b>.`},
  {lvl:1,st:"Razón",p:`Si una homotecia tiene razón k = ${F('1','2')}, ¿qué le ocurre a la figura?`,o:["Se reduce a la mitad de su tamaño","Se duplica","Se invierte y mantiene su tamaño","No cambia"],ex:`0 &lt; k &lt; 1 reduce: <b>queda a la mitad</b>.`},
  {lvl:2,st:"Área",p:`Un cuadrado de área 9 cm² se transforma con una homotecia de razón −2. ¿Cuál es el área de la imagen?`,o:["36 cm²","18 cm²","−18 cm²","12 cm²"],ex:`Área × k² = 9 · 4 = <b>36 cm²</b>.`},
  {lvl:2,st:"Centro fuera del origen",p:`Una homotecia de centro C(1, 1) y razón 2 se aplica al punto P(3, 2). ¿Cuál es la imagen?`,o:["(5, 3)","(6, 4)","(7, 5)","(4, 3)"],ex:`C + 2(P − C) = (1, 1) + 2(2, 1) = <b>(5, 3)</b>. (6, 4) es lo que da si el centro fuera el origen.`},
  {lvl:2,st:"Longitud",p:`Un segmento de 5 cm se transforma con una homotecia de razón −3. ¿Cuánto mide la imagen?`,o:["15 cm","−15 cm","5 cm","45 cm"],ex:`Longitud × |k| = 5 · 3 = <b>15 cm</b>.`},
  {lvl:3,st:"Equivalencia",p:`Una homotecia de razón k = −1 equivale a:`,o:["Una simetría central (rotación de 180°) respecto del centro","Una reflexión respecto al eje X","Una traslación","Una ampliación al doble"],ex:`Cada punto queda a la misma distancia, al otro lado del centro: <b>simetría central</b>.`},
  {lvl:3,st:"Proyector",p:`Una diapositiva de 4 cm de alto está a 10 cm de la lámpara de un proyector, y la pantalla está a 300 cm de la lámpara. Si la lámpara es el centro de la homotecia, ¿cuánto mide la imagen en la pantalla?`,o:["120 cm","30 cm","1,2 cm","12 cm"],ex:`k = ${F('300','10')} = 30. Imagen: 4 · 30 = <b>120 cm</b>.`}
 ],
 guias:[["Cepech: Geometría de proporción (semejanza)",CEP("Geometr%eda/Geometria_de_Proporcion_Cepech.pdf")]]}
);
})();
