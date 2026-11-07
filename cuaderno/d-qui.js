/* PAES Ciencias: Química. Masas atómicas usadas: H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35,5. */
window.PRUEBAS = window.PRUEBAS || {};
(function(){
const C=window.CIENCIAS;
const P = window.PRUEBAS.qui = {temas:[]};
const sub=n=>String(n).replace(/\d/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d]);
Object.assign(P,{
 id:"qui", short:"QUI", name:"Ciencias · Química", tipo:"Electiva",
 kicker:"Ciencias · diciembre 2026",
 h1:`Ciencias<br><em>Química</em>`,
 lead:`Materia y átomos, química orgánica, estequiometría y disoluciones: todo el temario de Química 2027, con los cálculos paso a paso y preguntas estilo PAES.`,
 facts:C.facts,
 ejes:[{id:"A",name:"Materia y átomo"},{id:"O",name:"Química orgánica"},{id:"R",name:"Reacciones y estequiometría"},{id:"D",name:"Disoluciones"},{id:"K",name:"Habilidades científicas"}],
 radar:{rows:[{label:"Química en la PAES de Invierno · Adm. 2027",sub:"18 del común + 26 del electivo",parts:[["A",11],["O",10],["R",10],["D",9],["K",4]]}],total:44,
   note:C.estructura+` La prueba trae una tabla periódica con las masas atómicas. En junio, los cuatro ejes salieron casi parejo.`},
 novedades:`El temario de Química no tiene cambios para diciembre 2026.`,
 formatos:[["Cálculos","Moles, masa molar, concentraciones y diluciones. Llegan con números redondos: practica sin calculadora."],["Nombrar y reconocer","Grupos funcionales y nombres de compuestos orgánicos."],["Experimentos","Gráficos de solubilidad, tablas de datos, variables."]],
 plan:[["Semana 1","Temas 7, 10 y 11: mol, concentración y dilución (los cálculos que más se repiten)."],["Semana 2","Temas 3, 4 y 5: química orgánica."],["Semana 3","Temas 1, 2, 6, 8 y 9. Más Biología y Física del módulo común."],["Última semana","Tema 12 y ensayos oficiales con reloj (2 h 40 min)."]],
 ensayos:[["PAES de Invierno Química, Adm. 2027 (junio 2026)","https://demre.cl/publicaciones/pdf/2027-26-06-16-paes-invierno-oficial-ciencias-quimica-p2027.pdf"],["PAES de Invierno Química, Adm. 2026","https://portaldemre.demre.cl/publicaciones/pdf/2026-25-06-17-paes-invierno-oficial-ciencias-quimica-p2026.pdf"],["Temario oficial Ciencias, Adm. 2027","https://demre.cl/publicaciones/pdf/2027-26-03-19-temario-paes-regular-ciencias.pdf"]]
});
P.temas.push(
{id:"materia",eje:"A",n:1,name:"Materia, mezclas y separación",inv:5,range:"4–6",mid:5,level:"siempre",
 intro:`Cómo se clasifica la materia, cómo se separan las mezclas y qué propiedades físicas sirven para identificar una sustancia.`,
 partes:[
  {t:"Clasificación de la materia",body:`<ul class="steps"><li><b>Sustancia pura:</b> composición fija</li><li>· <b>Elemento:</b> un solo tipo de átomo (O₂, Fe, C)</li><li>· <b>Compuesto:</b> dos o más elementos unidos en proporción fija (H₂O, NaCl). Solo se separa por medios químicos</li><li><b>Mezcla:</b> dos o más sustancias sin proporción fija, que se separan por medios físicos</li><li>· <b>Homogénea:</b> se ve una sola fase (agua con sal, aire, bronce)</li><li>· <b>Heterogénea:</b> se distinguen fases (agua y aceite, arena y agua)</li></ul>
  ${EX(`El agua destilada es un compuesto; el agua de mar es una mezcla homogénea; una ensalada es una mezcla heterogénea`)}`},
  {t:"Métodos de separación",body:`<ul class="steps"><li><b>Filtración:</b> sólido no disuelto de un líquido, según el tamaño de partícula. Arena y agua</li><li><b>Decantación:</b> líquidos que no se mezclan, o un sólido que se va al fondo, por diferencia de densidad. Agua y aceite</li><li><b>Tamizado:</b> sólidos de distinto tamaño. Arena y piedras</li><li><b>Destilación:</b> líquidos con distinto punto de ebullición; se evapora uno y se condensa. Agua y alcohol</li><li><b>Evaporación o cristalización:</b> recuperar un sólido disuelto. Sal del agua de mar</li></ul>
  ${EX(`Para separar agua, arena y sal: primero filtrar (queda la arena) y luego evaporar el agua (queda la sal)`)}`},
  {t:"Propiedades físicas",body:`<p>Algunas dependen de cuánta materia hay (<b>masa, volumen</b>: extensivas). Otras son características de cada sustancia y sirven para identificarla (<b>densidad, punto de fusión, punto de ebullición</b>: intensivas).</p>
  <p class="key">Densidad = ${F('masa','volumen')}</p>
  ${EX(`Un líquido de 200 g que ocupa 250 mL: d = 0,8 g/mL. Como el agua tiene 1 g/mL, ese líquido flota sobre ella`)}
  ${EX(`El agua pura hierve a 100 °C a nivel del mar. Si agregas sal, hierve a una temperatura un poco mayor: ya no es una sustancia pura`)}`}
 ],
 formulas:[["Elemento · compuesto · mezcla homogénea · heterogénea",""],["Filtración: tamaño · Decantación: densidad · Destilación: ebullición",""],[`d = ${F('m','V')}`,"agua: 1 g/mL"]],
 truco:"Para elegir el método de separación, pregúntate en qué se diferencian las sustancias: tamaño, densidad o punto de ebullición.",
 errores:[{bad:"Separar sal y agua filtrando",good:"evaporar o destilar",why:"La sal está disuelta y pasa por el filtro."},{bad:"La masa identifica una sustancia",good:"la densidad o el punto de ebullición",why:"La masa depende de cuánto hay."}],
 qs:[
  {lvl:1,st:"Clasificar",p:`¿Cómo se clasifica el agua con sal completamente disuelta?`,o:["Mezcla homogénea","Mezcla heterogénea","Compuesto","Elemento"],ex:`Se ve una sola fase y no tiene proporción fija: <b>mezcla homogénea</b>.`},
  {lvl:1,st:"Separar",p:`¿Qué método conviene para separar agua y aceite?`,o:["Decantación","Filtración","Tamizado","Evaporación"],ex:`No se mezclan y tienen distinta densidad: <b>decantación</b>.`},
  {lvl:2,st:"Separar",p:`¿Qué método permite separar una mezcla de agua y alcohol?`,o:["Destilación","Filtración","Decantación","Tamizado"],ex:`Tienen distinto punto de ebullición: <b>destilación</b>.`},
  {lvl:2,st:"Densidad",p:`Un líquido tiene una masa de 200 g y ocupa 250 mL. ¿Cuál es su densidad?`,o:["0,8 g/mL","1,25 g/mL","50 g/mL","450 g/mL"],ex:`${F('200','250')} = <b>0,8 g/mL</b>.`},
  {lvl:2,st:"Clasificar",p:`¿Cuál de las siguientes es un compuesto?`,o:["Cloruro de sodio (NaCl)","Oxígeno (O₂)","Aire","Bronce"],ex:`NaCl tiene dos elementos en proporción fija: <b>compuesto</b>. O₂ es elemento; aire y bronce son mezclas.`},
  {lvl:3,st:"Propiedades",p:`¿Qué propiedad sirve para identificar una sustancia desconocida?`,o:["Su punto de ebullición","Su masa","Su volumen","La forma del recipiente"],ex:`Es una propiedad <b>característica</b>; la masa y el volumen dependen de la cantidad.`},
  {lvl:3,st:"Separar",p:`Se tiene una mezcla de arena, sal y agua. ¿Qué secuencia de métodos permite recuperar la arena y la sal?`,o:["Filtrar y luego evaporar el agua","Evaporar y luego filtrar","Decantar y luego tamizar","Tamizar y luego destilar"],ex:`La filtración retiene la arena; al evaporar el líquido queda la <b>sal</b>.`}
 ],
 guias:[]},

{id:"atomo",eje:"A",n:2,name:"Modelos atómicos y partículas",inv:6,range:"4–6",mid:5,level:"siempre",
 intro:`Cómo cambió la idea del átomo, de Dalton a Bohr, y cómo calcular protones, neutrones y electrones a partir de Z y A.`,
 partes:[
  {t:"Modelos atómicos",body:`<ul class="steps"><li><b>Dalton:</b> el átomo es una esfera indivisible; los átomos de un mismo elemento son iguales</li><li><b>Thomson:</b> descubre el <b>electrón</b> (rayos catódicos). Modelo del "budín de pasas": esfera positiva con electrones incrustados</li><li><b>Rutherford:</b> experimento de la lámina de oro. Casi todas las partículas pasaban, pero algunas rebotaban. Conclusión: el átomo es casi todo <b>espacio vacío</b>, con un <b>núcleo pequeño, denso y positivo</b> y electrones alrededor</li><li><b>Bohr:</b> los electrones giran en <b>niveles de energía</b> definidos. Al saltar de nivel absorben o emiten energía (luz)</li></ul>
  ${EX(`Que la mayoría de las partículas atravesara la lámina sin desviarse mostró que el átomo es mayormente vacío`)}`},
  {t:"Partículas subatómicas",body:`<ul class="steps"><li><b>Protón:</b> carga +, en el núcleo</li><li><b>Neutrón:</b> sin carga, en el núcleo</li><li><b>Electrón:</b> carga −, fuera del núcleo; su masa es casi 2.000 veces menor que la del protón</li></ul>
  <p class="key">Z (número atómico) = protones · A (número másico) = protones + neutrones</p>
  ${EX(`Sodio con Z = 11 y A = 23: 11 protones, 23 − 11 = 12 neutrones y, si es neutro, 11 electrones`)}`},
  {t:"Iones e isótopos",body:`<p>Un <b>ion</b> es un átomo que ganó o perdió electrones (los protones no cambian):</p>
  <ul class="steps"><li><b>Catión</b> (+): perdió electrones. Na⁺ tiene 11 protones y 10 electrones</li><li><b>Anión</b> (−): ganó electrones. Cl⁻ (Z = 17) tiene 17 protones y 18 electrones</li></ul>
  <p><b>Isótopos:</b> átomos del mismo elemento (mismo Z) con distinto número de neutrones (distinto A).</p>
  ${EX(`Carbono-12 y carbono-14: ambos con 6 protones; el primero con 6 neutrones y el segundo con 8`)}`}
 ],
 formulas:[["Z = protones · A = protones + neutrones",""],["Neutrones = A − Z",""],["Catión: pierde e⁻ · Anión: gana e⁻",""],["Isótopos: mismo Z, distinto A",""]],
 truco:"El número atómico Z es la identidad del elemento. Si cambia Z, cambia el elemento; si cambian los electrones, es un ion; si cambian los neutrones, es un isótopo.",
 errores:[{bad:"Un catión ganó protones",good:"perdió electrones",why:"Los protones no cambian en una reacción química."},{bad:"Isótopos tienen distinto Z",good:"mismo Z, distinto A",why:"Si cambia Z, es otro elemento."}],
 qs:[
  {lvl:1,st:"Partículas",p:`Un átomo neutro tiene Z = 11 y A = 23. ¿Cuántos neutrones tiene?`,o:["12","11","23","34"],ex:`A − Z = 23 − 11 = <b>12</b>.`},
  {lvl:1,st:"Modelos",p:`¿Qué científico descubrió el electrón y propuso el modelo del "budín de pasas"?`,o:["Thomson","Dalton","Rutherford","Bohr"],ex:`<b>Thomson</b>, con los rayos catódicos.`},
  {lvl:2,st:"Rutherford",p:`En el experimento de Rutherford, la mayoría de las partículas atravesó la lámina de oro sin desviarse. ¿Qué concluyó?`,o:["Que el átomo es en su mayor parte espacio vacío","Que el átomo es una esfera maciza","Que los electrones están en el núcleo","Que el átomo es indivisible"],ex:`Si casi todo pasa, el átomo es mayormente <b>vacío</b>.`},
  {lvl:2,st:"Iones",p:`¿Cuántos electrones tiene el ion Cl⁻ (Z = 17)?`,o:["18","17","16","35"],ex:`Anión: ganó un electrón. 17 + 1 = <b>18</b>.`},
  {lvl:2,st:"Bohr",p:`Según el modelo de Bohr, ¿qué ocurre cuando un electrón pasa de un nivel de mayor energía a uno de menor energía?`,o:["Emite energía en forma de luz","Absorbe energía","Se transforma en protón","Sale del átomo"],ex:`Al bajar de nivel <b>emite</b> energía.`},
  {lvl:3,st:"Isótopos",p:`¿Qué tienen en común el carbono-12 y el carbono-14?`,o:["El mismo número de protones","El mismo número de neutrones","El mismo número másico","La misma masa"],ex:`Son isótopos: mismo Z (<b>6 protones</b>), distinto número de neutrones.`},
  {lvl:3,st:"Iones",p:`Un ion tiene 12 protones y 10 electrones. ¿Qué carga tiene?`,o:["+2","−2","+12","0"],ex:`Hay 2 cargas positivas más que negativas: <b>+2</b> (catión).`}
 ],
 guias:[]},

{id:"carbono",eje:"O",n:3,name:"El carbono y las moléculas orgánicas",inv:3,range:"2–4",mid:3,level:"frecuente",
 intro:`Por qué el carbono forma tantos compuestos: sus cuatro enlaces, su hibridación y las distintas formas de dibujar una molécula orgánica.`,
 partes:[
  {t:"Tetravalencia y enlaces",body:`<p>El carbono forma siempre <b>4 enlaces</b> (es tetravalente). Puede unirse a otros carbonos y formar cadenas largas, ramificadas o anillos.</p>
  <ul class="steps"><li><b>Simple</b> (C–C): más largo y menos energético</li><li><b>Doble</b> (C=C): intermedio</li><li><b>Triple</b> (C≡C): más corto y más energético</li></ul>
  ${EX(`En el etano (CH₃–CH₃) cada carbono tiene 1 enlace con el otro C y 3 con H: 4 en total`)}`},
  {t:"Hibridación y geometría",body:`<ul class="steps"><li><b>sp³:</b> solo enlaces simples. Geometría tetraédrica, ángulos de 109,5°. Ejemplo: metano, CH₄</li><li><b>sp²:</b> un enlace doble. Trigonal plana, 120°. Ejemplo: eteno, CH₂=CH₂</li><li><b>sp:</b> un triple (o dos dobles). Lineal, 180°. Ejemplo: etino, HC≡CH</li></ul>
  ${EX(`En CH₃–CH=CH₂, el primer carbono es sp³ y los otros dos son sp²`)}`},
  {t:"Formas de representar",body:`<ul class="steps"><li><b>Molecular:</b> cuántos átomos hay. C₂H₆O</li><li><b>Empírica:</b> la proporción más simple. Para C₆H₁₂O₆ es CH₂O</li><li><b>Desarrollada o estructural:</b> se dibujan todos los enlaces</li><li><b>Semidesarrollada o condensada:</b> CH₃–CH₂–OH</li><li><b>Esqueletal:</b> líneas en zigzag; cada vértice y cada extremo es un carbono y los H no se dibujan</li><li><b>Modelos 3D:</b> de barras y esferas, o compacto</li></ul>
  ${EX(`El etanol y el dimetiléter tienen la misma fórmula molecular (C₂H₆O) pero distinta estructura: CH₃–CH₂–OH y CH₃–O–CH₃`)}`}
 ],
 formulas:[["C forma 4 enlaces",""],["sp³: 109,5° · sp²: 120° · sp: 180°",""],["Largo: simple > doble > triple · Energía: triple > doble > simple",""]],
 truco:"Cuenta los enlaces múltiples de cada carbono: ninguno → sp³; uno doble → sp²; uno triple → sp.",
 errores:[{bad:"El enlace triple es el más largo",good:"es el más corto",why:"Más electrones compartidos acercan más los átomos."},{bad:"Misma fórmula molecular = mismo compuesto",good:"puede cambiar la estructura",why:"Etanol y dimetiléter son distintos."}],
 qs:[
  {lvl:1,st:"Tetravalencia",p:`¿Cuántos enlaces forma normalmente un átomo de carbono?`,o:["4","2","3","6"],ex:`El carbono es <b>tetravalente</b>.`},
  {lvl:2,st:"Hibridación",p:`¿Qué hibridación tienen los carbonos del eteno (CH₂=CH₂)?`,o:["sp²","sp³","sp","sp⁴"],ex:`Un enlace doble: <b>sp²</b>, geometría plana de 120°.`},
  {lvl:2,st:"Geometría",p:`¿Qué ángulo de enlace tiene un carbono con hibridación sp³?`,o:["109,5°","120°","180°","90°"],ex:`Tetraédrica: <b>109,5°</b>.`},
  {lvl:2,st:"Enlaces",p:`¿Cuál de los siguientes enlaces carbono-carbono es el más corto?`,o:["Triple","Doble","Simple","Todos miden lo mismo"],ex:`El <b>triple</b> es el más corto y el de mayor energía.`},
  {lvl:3,st:"Fórmulas",p:`¿Cuál es la fórmula empírica de la glucosa, C₆H₁₂O₆?`,o:["CH₂O","C₆H₁₂O₆","C₃H₆O₃","CHO"],ex:`Se divide todo por 6: <b>CH₂O</b>.`},
  {lvl:3,st:"Representación",p:`¿Qué tienen en común el etanol (CH₃–CH₂–OH) y el dimetiléter (CH₃–O–CH₃)?`,o:["La misma fórmula molecular, C₂H₆O","La misma fórmula estructural","El mismo grupo funcional","Las mismas propiedades"],ex:`Ambos tienen 2 C, 6 H y 1 O, pero distinta estructura.`}
 ],
 guias:[]},

{id:"hidrocarburos",eje:"O",n:4,name:"Hidrocarburos y nomenclatura",inv:4,range:"3–4",mid:3.5,level:"frecuente",
 intro:`Compuestos de solo carbono e hidrógeno: alcanos, alquenos, alquinos, cíclicos y aromáticos, y cómo nombrarlos.`,
 partes:[
  {t:"Tipos de hidrocarburos",body:`<ul class="steps"><li><b>Alcanos</b> (solo enlaces simples): CₙH₂ₙ₊₂, terminan en <b>-ano</b>. Propano: C₃H₈</li><li><b>Alquenos</b> (un doble enlace): CₙH₂ₙ, terminan en <b>-eno</b>. Propeno: C₃H₆</li><li><b>Alquinos</b> (un triple): CₙH₂ₙ₋₂, terminan en <b>-ino</b>. Propino: C₃H₄</li><li><b>Cíclicos:</b> forman un anillo. Ciclohexano: C₆H₁₂</li><li><b>Aromáticos:</b> tienen el anillo del benceno (C₆H₆)</li></ul>
  ${EX(`Un alcano de 5 carbonos tiene 2 · 5 + 2 = 12 hidrógenos: pentano, C₅H₁₂`)}`},
  {t:"Prefijos",body:`<p>Según el número de carbonos de la cadena principal:</p>
  <p class="key">1 met · 2 et · 3 prop · 4 but · 5 pent · 6 hex · 7 hept · 8 oct · 9 non · 10 dec</p>
  ${EX(`CH₄ metano · C₂H₆ etano · C₄H₁₀ butano (el gas de los encendedores)`)}`},
  {t:"Nombrar paso a paso",body:`<ol class="steps"><li>Elige la <b>cadena más larga</b> (que contenga el enlace doble o triple, si hay)</li><li><b>Numérala</b> desde el extremo más cercano al enlace múltiple (o a la ramificación)</li><li>Nombra las <b>ramificaciones</b> como metil (–CH₃), etil (–CH₂CH₃), con su número</li><li>Indica la posición del enlace múltiple antes de la terminación</li></ol>
  ${EX(`CH₃–CH=CH–CH₃: 4 carbonos, doble enlace en el carbono 2 → but-2-eno`)}
  ${EX(`CH₃–CH(CH₃)–CH₃: cadena de 3 carbonos con un metil en el carbono 2 → 2-metilpropano`)}`}
 ],
 formulas:[["Alcano CₙH₂ₙ₊₂ · Alqueno CₙH₂ₙ · Alquino CₙH₂ₙ₋₂",""],["-ano · -eno · -ino",""],["met, et, prop, but, pent, hex…",""]],
 truco:"Para saber si es alcano, alqueno o alquino sin dibujar: compara los H con 2n + 2. Si faltan 2, hay un doble; si faltan 4, un triple.",
 errores:[{bad:"Numerar desde cualquier lado",good:"desde el más cercano al enlace múltiple",why:"Los localizadores deben ser los menores posibles."},{bad:"C₆H₁₂ es siempre un alqueno",good:"también puede ser cíclico",why:"El ciclohexano tiene la misma fórmula general que un alqueno."}],
 qs:[
  {lvl:1,st:"Tipo",p:`¿Qué tipo de hidrocarburo es el C₃H₈?`,o:["Alcano","Alqueno","Alquino","Aromático"],ex:`2 · 3 + 2 = 8 hidrógenos: <b>alcano</b> (propano).`},
  {lvl:1,st:"Prefijos",p:`¿Cómo se llama el alcano de 4 carbonos?`,o:["Butano","Propano","Pentano","Buteno"],ex:`4 carbonos = but; solo enlaces simples = -ano: <b>butano</b>.`},
  {lvl:2,st:"Fórmula",p:`¿Cuál es la fórmula molecular del pentano?`,o:["C₅H₁₂","C₅H₁₀","C₅H₈","C₆H₁₄"],ex:`CₙH₂ₙ₊₂ con n = 5: <b>C₅H₁₂</b>.`},
  {lvl:2,st:"Tipo",p:`El compuesto C₄H₆ de cadena abierta tiene un solo enlace múltiple. ¿Qué tipo es?`,o:["Alquino","Alcano","Alqueno","Cicloalcano"],ex:`Un alcano de 4 C tendría 10 H; faltan 4: hay un <b>triple</b> enlace.`},
  {lvl:3,st:"Nomenclatura",p:`¿Cuál es el nombre de CH₃–CH=CH–CH₃?`,o:["But-2-eno","But-1-eno","Butano","Prop-1-eno"],ex:`4 carbonos con el doble enlace en el carbono 2: <b>but-2-eno</b>.`},
  {lvl:3,st:"Nomenclatura",p:`¿Cuál es el nombre de CH₃–CH(CH₃)–CH₃?`,o:["2-metilpropano","Butano","1-metilpropano","2-metilbutano"],ex:`Cadena de 3 C (propano) con un metil en el carbono 2: <b>2-metilpropano</b>.`}
 ],
 guias:[]},

{id:"funcionales",eje:"O",n:5,name:"Grupos funcionales",inv:3,range:"2–4",mid:3,level:"frecuente",
 intro:`Los grupos de átomos que definen cómo se comporta un compuesto orgánico: alcoholes, ácidos, ésteres, aminas y más.`,
 partes:[
  {t:"Con oxígeno",body:`<ul class="steps"><li><b>Alcohol</b> (–OH): termina en <b>-ol</b>. Etanol, CH₃–CH₂–OH (alcohol de las bebidas)</li><li><b>Fenol:</b> –OH unido a un anillo aromático</li><li><b>Éter</b> (R–O–R'): dimetiléter, CH₃–O–CH₃</li><li><b>Aldehído</b> (–CHO, el C=O en el extremo): termina en <b>-al</b>. Metanal (formaldehído)</li><li><b>Cetona</b> (C=O en medio de la cadena): termina en <b>-ona</b>. Propanona (acetona, quitaesmalte)</li><li><b>Ácido carboxílico</b> (–COOH): ácido …-<b>oico</b>. Ácido etanoico (acético, el del vinagre)</li><li><b>Éster</b> (–COO– entre dos cadenas): "…-ato de …-ilo". Dan aromas a frutas</li><li><b>Anhídrido:</b> dos grupos acilo unidos por un oxígeno</li></ul>
  ${EX(`La diferencia entre aldehído y cetona es dónde está el C=O: en el extremo (aldehído) o en el medio (cetona)`)}`},
  {t:"Con nitrógeno, azufre y halógenos",body:`<ul class="steps"><li><b>Amina</b> (–NH₂): metilamina</li><li><b>Amida</b> (–CO–NH₂): las proteínas se unen por enlaces de tipo amida</li><li><b>Nitrilo</b> (–C≡N)</li><li><b>Sulfuro</b> (R–S–R') y tioles (–SH)</li><li><b>Haluros</b> (–F, –Cl, –Br, –I): clorometano</li></ul>
  ${EX(`El grupo –COOH es ácido; el –NH₂ es básico. Los aminoácidos tienen los dos`)}`},
  {t:"Reconocer en una fórmula",body:`<ol class="steps"><li>Busca qué átomos distintos de C y H hay (O, N, S, halógeno)</li><li>Mira cómo están unidos: ¿–OH?, ¿C=O al final o en medio?, ¿–COOH?, ¿–COO– entre dos carbonos?</li></ol>
  ${EX(`CH₃–CO–CH₃: C=O en medio → cetona (propanona). CH₃–COO–CH₂–CH₃: éster (etanoato de etilo)`)}`}
 ],
 formulas:[["–OH alcohol · –CHO aldehído · C=O interno cetona",""],["–COOH ácido · –COO– éster · R–O–R éter",""],["–NH₂ amina · –CONH₂ amida",""]],
 truco:"Terminaciones: -ol alcohol, -al aldehído, -ona cetona, ácido -oico, -ato de -ilo éster.",
 errores:[{bad:"–COOH es un alcohol porque tiene OH",good:"es ácido carboxílico",why:"El OH está unido a un C=O."},{bad:"Aldehído = cetona",good:"cambia la posición del C=O",why:"Extremo: aldehído. Medio: cetona."}],
 qs:[
  {lvl:1,st:"Reconocer",p:`¿Qué grupo funcional tiene el etanol (CH₃–CH₂–OH)?`,o:["Alcohol","Ácido carboxílico","Cetona","Éter"],ex:`El –OH unido a un carbono saturado: <b>alcohol</b>.`},
  {lvl:1,st:"Reconocer",p:`¿Qué grupo funcional da el sabor ácido al vinagre?`,o:["Ácido carboxílico (–COOH)","Alcohol (–OH)","Amina (–NH₂)","Éster (–COO–)"],ex:`El ácido acético tiene el grupo <b>–COOH</b>.`},
  {lvl:2,st:"Reconocer",p:`¿Qué tipo de compuesto es CH₃–CO–CH₃?`,o:["Cetona","Aldehído","Éster","Alcohol"],ex:`C=O en medio de la cadena: <b>cetona</b> (propanona o acetona).`},
  {lvl:2,st:"Nomenclatura",p:`¿Qué terminación usan los aldehídos?`,o:["-al","-ol","-ona","-ano"],ex:`Aldehído: <b>-al</b>. Por ejemplo, metanal.`},
  {lvl:3,st:"Reconocer",p:`¿Qué grupo funcional tiene CH₃–COO–CH₂–CH₃?`,o:["Éster","Ácido carboxílico","Éter","Cetona"],ex:`–COO– entre dos cadenas: <b>éster</b> (etanoato de etilo).`},
  {lvl:3,st:"Reconocer",p:`¿Qué grupo funcional contiene nitrógeno y está presente en los aminoácidos junto al grupo carboxilo?`,o:["Amina","Nitrilo","Haluro","Éter"],ex:`Los aminoácidos tienen un grupo <b>amino (–NH₂)</b> y un carboxilo.`}
 ],
 guias:[]},

{id:"leyes",eje:"R",n:6,name:"Leyes ponderales y balance de ecuaciones",inv:3,range:"2–4",mid:3,level:"frecuente",
 intro:`Las reglas que cumplen las masas en una reacción química y cómo balancear una ecuación.`,
 partes:[
  {t:"Conservación de la masa (Lavoisier)",body:`<p>En una reacción química la masa total de los reactivos es igual a la masa total de los productos: los átomos se reordenan, pero no se crean ni se destruyen.</p>
  ${EX(`4 g de hidrógeno reaccionan con 32 g de oxígeno y forman 36 g de agua`)}`},
  {t:"Proporciones definidas y múltiples",body:`<p><b>Proust (proporciones definidas):</b> un compuesto siempre tiene sus elementos en la misma proporción en masa.</p>
  ${EX(`El agua siempre tiene 1 g de hidrógeno por cada 8 g de oxígeno, venga de donde venga`)}
  <p><b>Dalton (proporciones múltiples):</b> si dos elementos forman más de un compuesto, las masas de uno que se combinan con una masa fija del otro están en una razón de números enteros pequeños.</p>
  ${EX(`Con 12 g de carbono, el CO tiene 16 g de oxígeno y el CO₂ tiene 32 g: razón 1 : 2`)}`},
  {t:"Balancear ecuaciones",body:`<p>Una ecuación balanceada tiene el <b>mismo número de átomos de cada elemento</b> a ambos lados. Solo se cambian los coeficientes (los números de adelante), nunca los subíndices.</p>
  <ol class="steps"><li>Balancea primero los elementos que aparecen en un solo compuesto de cada lado</li><li>Deja para el final el H y el O</li><li>Comprueba contando átomos</li></ol>
  ${EX(`CH₄ + O₂ → CO₂ + H₂O. C: 1 = 1. H: 4 a la izquierda, así que 2 H₂O. O: a la derecha hay 2 + 2 = 4, así que 2 O₂. Resultado: CH₄ + 2 O₂ → CO₂ + 2 H₂O`)}
  ${EX(`N₂ + 3 H₂ → 2 NH₃: 2 N y 6 H a cada lado`)}`}
 ],
 formulas:[["Lavoisier: masa reactivos = masa productos",""],["Proust: proporción fija en un compuesto",""],["Dalton: razones de enteros pequeños",""],["Balancear: solo coeficientes",""]],
 truco:"Para balancear, haz una tabla con cada elemento y cuenta a la izquierda y a la derecha después de cada cambio.",
 errores:[{bad:"Cambiar subíndices para balancear",good:"solo coeficientes",why:"Cambiar H₂O por H₂O₂ cambia la sustancia."},{bad:"Se conservan las moléculas",good:"se conservan los átomos y la masa",why:"El número de moléculas puede cambiar."}],
 qs:[
  {lvl:1,st:"Lavoisier",p:`12 g de carbono reaccionan completamente con 32 g de oxígeno. ¿Cuánto CO₂ se forma?`,o:["44 g","20 g","32 g","12 g"],ex:`Se conserva la masa: 12 + 32 = <b>44 g</b>.`},
  {lvl:1,st:"Balance",p:`¿Qué coeficiente debe ir delante del O₂ en CH₄ + __ O₂ → CO₂ + 2 H₂O?`,o:["2","1","3","4"],ex:`A la derecha hay 2 + 2 = 4 O; con <b>2 O₂</b> hay 4 a la izquierda.`},
  {lvl:2,st:"Balance",p:`¿Cuál es la ecuación balanceada para la formación del amoníaco?`,o:["N₂ + 3 H₂ → 2 NH₃","N₂ + H₂ → NH₃","N₂ + 2 H₂ → 2 NH₃","2 N₂ + 3 H₂ → 2 NH₃"],ex:`2 N y 6 H a cada lado: <b>N₂ + 3 H₂ → 2 NH₃</b>.`},
  {lvl:2,st:"Proust",p:`El agua siempre tiene 1 g de H por cada 8 g de O. ¿Cuánto oxígeno se necesita para formar agua con 5 g de hidrógeno?`,o:["40 g","8 g","13 g","45 g"],ex:`Proporción 1 : 8 → 5 · 8 = <b>40 g</b>.`},
  {lvl:3,st:"Dalton",p:`Con 14 g de nitrógeno, en un óxido se combinan 16 g de oxígeno y en otro 32 g. ¿Qué ley ilustra esto?`,o:["Proporciones múltiples","Conservación de la masa","Proporciones definidas","Ley de Boyle"],ex:`Razón 16 : 32 = 1 : 2 entre dos compuestos distintos: <b>proporciones múltiples</b>.`},
  {lvl:3,st:"Balance",p:`¿Por qué no se puede balancear H₂ + O₂ → H₂O cambiándola por H₂ + O₂ → H₂O₂?`,o:["Porque cambiar el subíndice cambia la sustancia formada","Porque el oxígeno no reacciona","Porque la masa no se conserva","Porque el H₂O₂ no existe"],ex:`H₂O₂ es otra sustancia (agua oxigenada). Se balancea con coeficientes: 2 H₂ + O₂ → 2 H₂O.`}
 ],
 guias:[]},

{id:"mol",eje:"R",n:7,name:"Mol, masa molar y estequiometría",inv:5,range:"4–6",mid:5,level:"siempre",
 intro:`El cálculo más importante de la química: pasar de gramos a moles, usar los coeficientes de la ecuación y encontrar el reactivo limitante.`,
 partes:[
  {t:"El mol y la masa molar",body:`<p>Un <b>mol</b> es una cantidad: 6,02 · 10²³ partículas (como una docena son 12).</p>
  <p>La <b>masa molar</b> (g/mol) es la masa de un mol. Se calcula sumando las masas atómicas.</p>
  ${EX(`H₂O: 2 · 1 + 16 = 18 g/mol · CO₂: 12 + 2 · 16 = 44 g/mol · NaCl: 23 + 35,5 = 58,5 g/mol`)}
  <p class="key">n = ${F('masa','masa molar')}</p>
  ${EX(`36 g de agua = ${F('36','18')} = 2 mol · 2 mol de CO₂ = 2 · 44 = 88 g`)}`},
  {t:"Estequiometría",body:`<p>Los coeficientes de una ecuación balanceada indican la proporción en <b>moles</b>.</p>
  <ol class="steps"><li>Pasa lo que te dan a moles</li><li>Usa la proporción de los coeficientes</li><li>Pasa a la unidad que te piden</li></ol>
  ${EX(`2 H₂ + O₂ → 2 H₂O. Con 8 g de H₂ (4 mol) se forman 4 mol de agua = 4 · 18 = 72 g`)}
  ${EX(`CH₄ + 2 O₂ → CO₂ + 2 H₂O. Por cada mol de metano se necesitan 2 mol de O₂`)}`},
  {t:"Reactivo limitante",body:`<p>Es el reactivo que se acaba primero y determina cuánto producto se forma. El otro queda en exceso.</p>
  <ol class="steps"><li>Pasa ambos reactivos a moles</li><li>Divide cada uno por su coeficiente: el menor resultado es el limitante</li><li>Calcula el producto con el limitante</li></ol>
  ${EX(`2 H₂ + O₂ → 2 H₂O con 2 mol de H₂ y 2 mol de O₂. H₂: 2 ÷ 2 = 1; O₂: 2 ÷ 1 = 2. El limitante es el H₂. Se usa 1 mol de O₂ (sobra 1) y se forman 2 mol de agua`)}`}
 ],
 formulas:[[`n = ${F('m','M')}`,"mol = gramos ÷ g/mol"],["1 mol = 6,02 · 10²³ partículas",""],["Coeficientes = proporción en moles",""],["Limitante: menor moles ÷ coeficiente",""]],
 truco:"Nunca uses los coeficientes con gramos. Siempre pasa a moles primero.",
 errores:[{bad:"Usar la proporción de coeficientes en gramos",good:"en moles",why:"2 H₂ + O₂ no significa 2 g y 1 g."},{bad:"El limitante es el que tiene menos gramos",good:"el que alcanza para menos",why:"Depende de los moles y de los coeficientes."}],
 qs:[
  {lvl:1,st:"Masa molar",p:`¿Cuál es la masa molar del CO₂? (C = 12, O = 16)`,o:["44 g/mol","28 g/mol","40 g/mol","32 g/mol"],ex:`12 + 2 · 16 = <b>44 g/mol</b>.`},
  {lvl:1,st:"Moles",p:`¿Cuántos moles hay en 36 g de agua? (H₂O = 18 g/mol)`,o:["2 mol","0,5 mol","18 mol","648 mol"],ex:`${F('36','18')} = <b>2 mol</b>.`},
  {lvl:2,st:"Masa",p:`¿Cuál es la masa de 0,5 mol de NaCl? (Na = 23, Cl = 35,5)`,o:["29,25 g","58,5 g","117 g","11,7 g"],ex:`M = 58,5 g/mol → 0,5 · 58,5 = <b>29,25 g</b>.`},
  {lvl:2,st:"Estequiometría",p:`Según 2 H₂ + O₂ → 2 H₂O, ¿cuántos gramos de agua se forman con 8 g de H₂? (H = 1, O = 16)`,o:["72 g","36 g","8 g","144 g"],ex:`8 g de H₂ = 4 mol → 4 mol de H₂O → 4 · 18 = <b>72 g</b>.`},
  {lvl:2,st:"Proporción",p:`Según CH₄ + 2 O₂ → CO₂ + 2 H₂O, ¿cuántos moles de O₂ se necesitan para quemar 3 mol de CH₄?`,o:["6 mol","3 mol","1,5 mol","2 mol"],ex:`Proporción 1 : 2 → 3 · 2 = <b>6 mol</b>.`},
  {lvl:3,st:"Limitante",p:`Según 2 H₂ + O₂ → 2 H₂O, se mezclan 2 mol de H₂ con 2 mol de O₂. ¿Cuál es el reactivo limitante y cuánta agua se forma?`,o:["H₂; se forman 2 mol de agua","O₂; se forman 4 mol de agua","H₂; se forman 4 mol de agua","No hay limitante; se forman 2 mol"],ex:`H₂: 2 ÷ 2 = 1; O₂: 2 ÷ 1 = 2. Limitante: <b>H₂</b>. Se forman <b>2 mol</b> de agua y sobra 1 mol de O₂.`},
  {lvl:3,st:"Partículas",p:`¿Cuántas moléculas hay en 2 mol de agua?`,o:["1,204 · 10²⁴","6,02 · 10²³","3,01 · 10²³","36"],ex:`2 · 6,02 · 10²³ = 12,04 · 10²³ = <b>1,204 · 10²⁴</b>.`}
 ],
 guias:[]},

{id:"formulas",eje:"R",n:8,name:"Composición porcentual y fórmulas",inv:2,range:"1–2",mid:1.5,level:"aveces",
 intro:`Qué porcentaje de un compuesto es cada elemento, y cómo encontrar la fórmula empírica y la molecular.`,
 partes:[
  {t:"Composición porcentual",body:`<p class="key">% del elemento = ${F('masa del elemento en la fórmula','masa molar')} · 100</p>
  ${EX(`H₂O (18 g/mol): H = ${F('2','18')} · 100 ≈ 11,1% y O = ${F('16','18')} · 100 ≈ 88,9%`)}
  ${EX(`CO₂ (44 g/mol): C = ${F('12','44')} · 100 ≈ 27,3%`)}`},
  {t:"Fórmula empírica",body:`<p>Es la proporción más simple de átomos. Para obtenerla desde los porcentajes:</p>
  <ol class="steps"><li>Supón 100 g: los porcentajes pasan a ser gramos</li><li>Divide cada masa por la masa atómica (obtienes moles)</li><li>Divide todos por el menor valor</li><li>Si no quedan enteros, multiplica por un número pequeño</li></ol>
  ${EX(`40% C, 6,7% H y 53,3% O. C: 40 ÷ 12 = 3,33; H: 6,7 ÷ 1 = 6,7; O: 53,3 ÷ 16 = 3,33. Divido por 3,33: 1 : 2 : 1 → CH₂O`)}`},
  {t:"Fórmula molecular",body:`<p>Es un múltiplo de la empírica: molecular = n · empírica, con n = ${F('masa molar real','masa de la fórmula empírica')}.</p>
  ${EX(`Empírica CH₂O (30 g/mol) y masa molar 180 g/mol: n = 6 → C₆H₁₂O₆ (glucosa)`)}`}
 ],
 formulas:[[`% = ${F('masa del elemento','masa molar')} · 100`,""],["Empírica: 100 g → moles → dividir por el menor",""],[`Molecular = n · empírica, n = ${F('M real','M empírica')}`,""]],
 truco:"Suponer 100 g transforma los porcentajes directamente en gramos.",
 errores:[{bad:"Dividir los porcentajes entre sí directamente",good:"primero pasa a moles",why:"Cada elemento tiene distinta masa atómica."},{bad:"La empírica y la molecular son siempre distintas",good:"pueden coincidir",why:"En el agua ambas son H₂O."}],
 qs:[
  {lvl:1,st:"Porcentaje",p:`¿Qué porcentaje en masa de hidrógeno tiene el agua? (H = 1, O = 16)`,o:["≈ 11,1%","≈ 66,7%","≈ 88,9%","≈ 5,6%"],ex:`${F('2','18')} · 100 ≈ <b>11,1%</b>. 66,7% sería contar átomos en vez de masa.`},
  {lvl:2,st:"Empírica",p:`¿Cuál es la fórmula empírica del C₂H₄?`,o:["CH₂","C₂H₄","CH","C₄H₈"],ex:`Divido por 2: <b>CH₂</b>.`},
  {lvl:2,st:"Desde porcentajes",p:`Un compuesto tiene 40% de C, 6,7% de H y 53,3% de O. ¿Cuál es su fórmula empírica? (C = 12, H = 1, O = 16)`,o:["CH₂O","C₂H₄O","CHO","CH₄O"],ex:`Moles: 3,33 : 6,7 : 3,33 → 1 : 2 : 1 → <b>CH₂O</b>.`},
  {lvl:3,st:"Molecular",p:`Un compuesto tiene fórmula empírica CH₂O y masa molar 180 g/mol. ¿Cuál es su fórmula molecular?`,o:["C₆H₁₂O₆","C₃H₆O₃","CH₂O","C₁₈₀H₃₆₀O₁₈₀"],ex:`CH₂O pesa 30; 180 ÷ 30 = 6 → <b>C₆H₁₂O₆</b>.`},
  {lvl:3,st:"Porcentaje",p:`¿Qué porcentaje de carbono tiene el CO₂ aproximadamente? (C = 12, O = 16)`,o:["27%","33%","50%","73%"],ex:`${F('12','44')} · 100 ≈ <b>27%</b>.`}
 ],
 guias:[]},

{id:"disoluciones",eje:"D",n:9,name:"Disoluciones y solubilidad",inv:3,range:"2–4",mid:3,level:"frecuente",
 intro:`Qué es una disolución, qué tan saturada está y qué factores cambian cuánto soluto se puede disolver.`,
 partes:[
  {t:"Componentes y tipos",body:`<p>Una disolución es una mezcla homogénea de <b>soluto</b> (lo que se disuelve, en menor cantidad) y <b>disolvente</b> (en mayor cantidad; muchas veces agua).</p>
  ${EX(`Agua con azúcar (sólido en líquido) · bebida con gas (gas en líquido) · aire (gas en gas) · bronce (sólido en sólido)`)}
  <ul class="steps"><li><b>Insaturada:</b> admite más soluto</li><li><b>Saturada:</b> tiene el máximo de soluto disuelto a esa temperatura</li><li><b>Sobresaturada:</b> tiene más del máximo; es inestable</li></ul>`},
  {t:"Solubilidad y factores",body:`<p>La <b>solubilidad</b> es la máxima cantidad de soluto que se disuelve en una cantidad de disolvente a cierta temperatura (por ejemplo, g por 100 g de agua).</p>
  <ul class="steps"><li><b>Temperatura:</b> la solubilidad de la mayoría de los sólidos <b>aumenta</b> con la temperatura; la de los gases <b>disminuye</b></li><li><b>Presión:</b> solo afecta a los gases: más presión, más gas disuelto</li><li><b>Naturaleza:</b> "lo semejante disuelve a lo semejante": sustancias polares (sal, azúcar) en agua; apolares (aceite) en disolventes apolares</li></ul>
  ${EX(`Una bebida se desgasifica al abrirla (baja la presión) y más rápido si está tibia (sube la temperatura)`)}
  <p class="key">Agitar o moler el soluto hace que se disuelva más rápido, pero no aumenta la solubilidad.</p>`},
  {t:"Curvas de solubilidad y propiedades",body:`<p>Una curva de solubilidad muestra cuánto soluto se disuelve a cada temperatura. Un punto <b>sobre</b> la curva es saturado; <b>bajo</b> la curva, insaturado.</p>
  ${EX(`Si a 40 °C la solubilidad es 60 g/100 g de agua y disuelves 45 g, la disolución está insaturada: admite 15 g más`)}
  <p>Agregar un soluto al agua cambia algunas de sus propiedades: hierve a mayor temperatura y se congela a menor temperatura.</p>
  ${EX(`Por eso se echa sal en caminos con hielo: el agua salada se congela bajo 0 °C`)}`}
 ],
 formulas:[["Soluto + disolvente = disolución",""],["Sólidos: más T, más solubilidad · Gases: más T, menos solubilidad",""],["Más presión → más gas disuelto",""]],
 truco:"Gases al revés: les gusta el frío y la presión. Por eso las bebidas se guardan frías y cerradas.",
 errores:[{bad:"Revolver aumenta la solubilidad",good:"solo acelera la disolución",why:"La cantidad máxima depende de la temperatura."},{bad:"Los gases se disuelven más en caliente",good:"menos",why:"Al calentar, el gas escapa."}],
 qs:[
  {lvl:1,st:"Componentes",p:`En una disolución de azúcar en agua, ¿cuál es el soluto?`,o:["El azúcar","El agua","La mezcla","El vaso"],ex:`El <b>azúcar</b> se disuelve; el agua es el disolvente.`},
  {lvl:1,st:"Gases",p:`¿Qué ocurre con la solubilidad de un gas en agua cuando aumenta la temperatura?`,o:["Disminuye","Aumenta","No cambia","Se duplica siempre"],ex:`Los gases son <b>menos solubles</b> en caliente.`},
  {lvl:2,st:"Saturación",p:`A 40 °C se pueden disolver como máximo 60 g de una sal en 100 g de agua. Si se disuelven 45 g, la disolución es:`,o:["Insaturada","Saturada","Sobresaturada","Heterogénea"],ex:`Está bajo el máximo: <b>insaturada</b>.`},
  {lvl:2,st:"Factores",p:`¿Cuál de las siguientes acciones aumenta la solubilidad de la mayoría de los sólidos en agua?`,o:["Aumentar la temperatura","Agitar la mezcla","Moler el sólido","Usar un recipiente más grande"],ex:`Agitar y moler solo aceleran; <b>aumentar la temperatura</b> aumenta la solubilidad.`},
  {lvl:3,st:"Presión",p:`¿Por qué una bebida gaseosa pierde gas al abrirla?`,o:["Porque disminuye la presión y el gas se vuelve menos soluble","Porque aumenta la presión","Porque el azúcar reacciona con el gas","Porque el agua se evapora"],ex:`Al abrir baja la <b>presión</b> y el CO₂ escapa.`},
  {lvl:3,st:"Semejante",p:`¿Por qué el aceite no se disuelve en agua?`,o:["Porque el aceite es apolar y el agua es polar","Porque el aceite es más denso","Porque el agua es apolar","Porque el aceite es un sólido"],ex:`"Lo semejante disuelve a lo semejante": <b>apolar no se disuelve en polar</b>.`}
 ],
 guias:[]},

{id:"concentracion",eje:"D",n:10,name:"Unidades de concentración",inv:3,range:"3–4",mid:3.5,level:"siempre",
 intro:`Cuánto soluto hay en una disolución, expresado en porcentajes, ppm, molaridad, molalidad o fracción molar.`,
 partes:[
  {t:"Unidades físicas",body:`<ul class="steps"><li><b>% m/m</b> = ${F('g de soluto','g de disolución')} · 100</li><li><b>% m/v</b> = ${F('g de soluto','mL de disolución')} · 100</li><li><b>% v/v</b> = ${F('mL de soluto','mL de disolución')} · 100</li><li><b>ppm</b> (partes por millón) = mg de soluto por L de disolución (en disoluciones acuosas diluidas) o por kg</li></ul>
  <p class="key">Disolución = soluto + disolvente</p>
  ${EX(`20 g de sal en 180 g de agua: disolución de 200 g → ${F('20','200')} · 100 = 10% m/m`)}
  ${EX(`5 g de azúcar en 250 mL de disolución: 2% m/v · Un vino con 12% v/v tiene 12 mL de alcohol por cada 100 mL`)}
  ${EX(`3 mg de un contaminante en 1 L de agua: 3 ppm`)}`},
  {t:"Molaridad",body:`<p class="key">M = ${F('moles de soluto','litros de disolución')}</p>
  ${EX(`0,5 mol de soluto en 250 mL (0,25 L): ${F('0,5','0,25')} = 2 M`)}
  ${EX(`20 g de NaOH (40 g/mol) en 500 mL: 0,5 mol ÷ 0,5 L = 1 M`)}`},
  {t:"Molalidad y fracción molar",body:`<p class="key">m = ${F('moles de soluto','kg de disolvente')}</p>
  ${EX(`1 mol de soluto en 500 g de agua: ${F('1','0,5')} = 2 m (molal)`)}
  <p class="key">X<sub>soluto</sub> = ${F('moles de soluto','moles totales')}</p>
  ${EX(`1 mol de soluto y 9 mol de agua: X = ${F('1','10')} = 0,1`)}
  <p>Fíjate en la diferencia: la molaridad usa <b>litros de disolución</b>; la molalidad, <b>kilos de disolvente</b>.</p>`}
 ],
 formulas:[[`% m/m = ${F('g soluto','g disolución')} · 100`,""],[`% m/v = ${F('g soluto','mL disolución')} · 100`,""],[`M = ${F('mol soluto','L disolución')} · m = ${F('mol soluto','kg disolvente')}`,""],[`X = ${F('mol soluto','mol totales')} · ppm = mg/L`,""]],
 truco:"Antes de calcular, anota: ¿me dan la masa de la disolución o la del disolvente? Si es el disolvente, súmale el soluto.",
 errores:[{bad:"20 g en 180 g de agua = 11,1%",good:"10%",why:"Se divide por la masa de la disolución (200 g), no del agua."},{bad:"Molaridad con mL",good:"con litros",why:"250 mL son 0,25 L."}],
 qs:[
  {lvl:1,st:"% m/m",p:`Se disuelven 20 g de sal en 180 g de agua. ¿Cuál es la concentración en % m/m?`,o:["10%","11,1%","20%","9%"],ex:`Disolución: 200 g. ${F('20','200')} · 100 = <b>10%</b>.`},
  {lvl:1,st:"Molaridad",p:`Se disuelven 0,5 mol de soluto hasta completar 250 mL de disolución. ¿Cuál es la molaridad?`,o:["2 M","0,125 M","0,5 M","125 M"],ex:`${F('0,5','0,25')} = <b>2 M</b>.`},
  {lvl:2,st:"Molaridad",p:`Se disuelven 20 g de NaOH (40 g/mol) en agua hasta completar 500 mL. ¿Cuál es la molaridad?`,o:["1 M","0,5 M","40 M","0,04 M"],ex:`20 ÷ 40 = 0,5 mol; 0,5 ÷ 0,5 L = <b>1 M</b>.`},
  {lvl:2,st:"% m/v",p:`¿Cuántos gramos de glucosa hay en 500 mL de una disolución al 5% m/v?`,o:["25 g","5 g","100 g","2,5 g"],ex:`5 g por cada 100 mL → en 500 mL: <b>25 g</b>.`},
  {lvl:2,st:"ppm",p:`Una muestra de 2 L de agua contiene 6 mg de plomo. ¿Cuál es su concentración en ppm?`,o:["3 ppm","12 ppm","6 ppm","0,003 ppm"],ex:`${F('6 mg','2 L')} = <b>3 ppm</b>.`},
  {lvl:3,st:"Molalidad",p:`Se disuelve 1 mol de soluto en 500 g de agua. ¿Cuál es la molalidad?`,o:["2 m","0,5 m","1 m","500 m"],ex:`${F('1 mol','0,5 kg')} = <b>2 m</b>.`},
  {lvl:3,st:"Fracción molar",p:`Una disolución tiene 2 mol de soluto y 8 mol de disolvente. ¿Cuál es la fracción molar del soluto?`,o:["0,2","0,25","0,8","2"],ex:`${F('2','10')} = <b>0,2</b>. 0,25 sería dividir por el disolvente solo.`}
 ],
 guias:[]},

{id:"dilucion",eje:"D",n:11,name:"Dilución y mezcla de disoluciones",inv:3,range:"2–3",mid:2.5,level:"frecuente",
 intro:`Qué pasa con la concentración cuando se agrega agua o se mezclan dos disoluciones. Una sola fórmula resuelve casi todo.`,
 partes:[
  {t:"Dilución",body:`<p>Al agregar disolvente, los moles de soluto <b>no cambian</b>; solo aumenta el volumen y baja la concentración.</p>
  <p class="key">C₁ · V₁ = C₂ · V₂</p>
  ${EX(`100 mL de una disolución 2 M se diluyen hasta 400 mL: 2 · 100 = C₂ · 400 → C₂ = 0,5 M`)}
  ${EX(`Para preparar 500 mL de una disolución 0,2 M desde una 1 M: 1 · V₁ = 0,2 · 500 → V₁ = 100 mL. Se toman 100 mL y se completa con agua hasta 500 mL`)}
  <p>Funciona con cualquier unidad de concentración, siempre que uses la misma a ambos lados.</p>`},
  {t:"Mezclar disoluciones del mismo soluto",body:`<p>Suma los moles (o gramos) de soluto y divide por el volumen total.</p>
  <p class="key">C<sub>final</sub> = ${F('C₁·V₁ + C₂·V₂','V₁ + V₂')}</p>
  ${EX(`100 mL de 1 M con 300 mL de 3 M: ${F('100 + 900','400')} = 2,5 M`)}
  <p class="key">La concentración final siempre queda entre las dos concentraciones iniciales.</p>`},
  {t:"Evaporar disolvente",body:`<p>Si se evapora disolvente, el soluto se queda y la concentración <b>aumenta</b>. Se usa la misma fórmula.</p>
  ${EX(`200 mL de una disolución al 5% m/v se evaporan hasta 100 mL: 5 · 200 = C₂ · 100 → 10% m/v`)}`}
 ],
 formulas:[["C₁V₁ = C₂V₂",""],[`Mezcla: ${F('C₁V₁ + C₂V₂','V₁ + V₂')}`,""],["Diluir: baja C · Evaporar: sube C",""]],
 truco:"Si diluyes al doble de volumen, la concentración queda a la mitad. Al cuádruple, a la cuarta parte.",
 errores:[{bad:"Al diluir cambian los moles de soluto",good:"no cambian",why:"Solo se agrega disolvente."},{bad:"Mezclar 1 M y 3 M da 4 M",good:"queda entre 1 y 3",why:"No se suman concentraciones."}],
 qs:[
  {lvl:1,st:"Dilución",p:`100 mL de una disolución 2 M se diluyen con agua hasta 400 mL. ¿Cuál es la nueva concentración?`,o:["0,5 M","8 M","2 M","1 M"],ex:`2 · 100 = C₂ · 400 → <b>0,5 M</b>.`},
  {lvl:1,st:"Dilución",p:`Al agregar agua a una disolución, ¿qué permanece constante?`,o:["La cantidad de soluto","La concentración","El volumen","La molaridad"],ex:`Solo se agrega disolvente: los <b>moles de soluto</b> no cambian.`},
  {lvl:2,st:"Preparar",p:`¿Qué volumen de una disolución 1 M se necesita para preparar 500 mL de disolución 0,2 M?`,o:["100 mL","250 mL","50 mL","400 mL"],ex:`1 · V₁ = 0,2 · 500 → V₁ = <b>100 mL</b>.`},
  {lvl:2,st:"Mezcla",p:`Se mezclan 100 mL de una disolución 1 M con 300 mL de otra 3 M del mismo soluto. ¿Cuál es la concentración final?`,o:["2,5 M","4 M","2 M","1,5 M"],ex:`${F('1 · 100 + 3 · 300','400')} = ${F('1.000','400')} = <b>2,5 M</b>.`},
  {lvl:3,st:"Evaporar",p:`Se tienen 200 mL de una disolución al 5% m/v y se evapora agua hasta quedar 100 mL. ¿Cuál es la nueva concentración?`,o:["10% m/v","2,5% m/v","5% m/v","20% m/v"],ex:`5 · 200 = C₂ · 100 → <b>10% m/v</b>.`},
  {lvl:3,st:"Razonar",p:`Si una disolución se diluye hasta 4 veces su volumen inicial, ¿qué ocurre con su concentración?`,o:["Queda a la cuarta parte","Se cuadruplica","Queda a la mitad","No cambia"],ex:`C₂ = C₁ · ${F('V₁','4V₁')} = ${F('C₁','4')}: <b>la cuarta parte</b>.`}
 ],
 guias:[]},

C.habilidades("K",12,`Para estudiar cómo influye la temperatura en la solubilidad del azúcar, se usa agua a 20, 40 y 60 °C (independiente) y se mide cuántos gramos se disuelven (dependiente), con la misma cantidad de agua y el mismo tipo de azúcar (controladas)`)
);
})();
