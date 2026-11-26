/* Materia completa de qui: ver MATERIA en main.js. Masas atómicas usadas: H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, S = 32, Cl = 35,5, K = 39, Ca = 40, Fe = 56. */
window.MATERIA = window.MATERIA || {};
Object.assign(window.MATERIA, {
/* ======================= 1. MATERIA, MEZCLAS Y SEPARACIÓN ======================= */
"qui:materia": {
add: [
`<h4>Sustancias puras en detalle</h4>
<p>Una <b>sustancia pura</b> tiene composición fija y propiedades fijas: siempre funde y hierve a la misma temperatura (a una presión dada) y tiene la misma densidad, venga de donde venga.</p>
<ul>
<li><b>Elementos:</b> están formados por átomos con el mismo número de protones. Algunos existen como átomos sueltos (He, Ne, Fe, Cu) y otros como moléculas de átomos iguales (H₂, O₂, N₂, Cl₂, O₃). El O₂ y el O₃ (ozono) son el mismo elemento en dos formas distintas.</li>
<li><b>Compuestos:</b> tienen dos o más elementos unidos químicamente en una proporción fija. Sus propiedades son <b>distintas</b> a las de los elementos que los forman: el sodio es un metal que reacciona violentamente con el agua y el cloro es un gas tóxico, pero juntos forman la sal de mesa (NaCl).</li>
</ul>
<p>Un compuesto <b>solo</b> se separa en sus elementos con un cambio químico. Ejemplo: la <b>electrólisis</b> del agua (pasar corriente eléctrica) la descompone en hidrógeno y oxígeno. Ningún filtro ni destilación separa el H del O del agua.</p>
<h4>Mezclas en detalle</h4>
<ul>
<li>En una mezcla cada componente <b>conserva sus propiedades</b> (el azúcar disuelto sigue siendo dulce) y la proporción puede variar (un café puede tener 1 o 3 cucharadas de azúcar).</li>
<li><b>Homogénea</b> (o disolución): una sola fase, incluso al microscopio común. Ejemplos: agua potable (tiene sales disueltas), aire filtrado, vinagre, bronce (cobre + estaño), acero (hierro + carbono).</li>
<li><b>Heterogénea:</b> se ven dos o más fases. Ejemplos: agua con arena, granito, ensalada, agua con aceite, jugo con pulpa.</li>
</ul>
<table class="qtable"><tr><th>Pregunta</th><th>Si la respuesta es SÍ</th></tr>
<tr><td>¿Se puede separar por medios físicos?</td><td>Es una mezcla (sigue: ¿se ve una fase o varias?)</td></tr>
<tr><td>¿No se separa físicamente, pero sí con una reacción?</td><td>Es un compuesto</td></tr>
<tr><td>¿No se descompone ni con reacciones químicas comunes?</td><td>Es un elemento</td></tr></table>
<p class="key"><b>Ojo:</b> "agua" en una pregunta puede ser agua destilada (compuesto) o agua potable, de mar o de lluvia (mezclas homogéneas). Lee el adjetivo.</p>`,
`<h4>Tabla completa de métodos</h4>
<table class="qtable"><tr><th>Método</th><th>Qué separa</th><th>Propiedad que aprovecha</th><th>Ejemplo cotidiano</th></tr>
<tr><td>Tamizado</td><td>sólido de sólido</td><td>tamaño de partícula</td><td>harina de grumos; arena de piedras en una obra</td></tr>
<tr><td>Filtración</td><td>sólido no disuelto de un líquido (o gas)</td><td>tamaño de partícula</td><td>café de grano; filtro de aire; mascarilla</td></tr>
<tr><td>Decantación</td><td>líquidos inmiscibles o sólido que sedimenta</td><td>densidad</td><td>agua y aceite (embudo de decantación); dejar reposar agua turbia</td></tr>
<tr><td>Destilación simple</td><td>líquido de un sólido disuelto, o líquidos con puntos de ebullición muy distintos</td><td>punto de ebullición</td><td>obtener agua pura del agua de mar</td></tr>
<tr><td>Destilación fraccionada</td><td>varios líquidos con puntos de ebullición cercanos</td><td>punto de ebullición</td><td>refinar petróleo (gas, bencina, kerosene, diésel); destilados como el pisco</td></tr>
<tr><td>Evaporación / cristalización</td><td>sólido disuelto (se pierde el líquido)</td><td>volatilidad</td><td>salinas para obtener sal de mar</td></tr></table>
<p>Otros métodos que conviene reconocer aunque no son los principales del temario: <b>separación magnética</b> (limaduras de hierro y arena), <b>centrifugación</b> (acelera la sedimentación, como al separar el plasma de la sangre) y <b>cromatografía</b> (separa pigmentos de una tinta).</p>
<h4>Partes de una destilación</h4>
<ol><li>Se calienta la mezcla en un matraz.</li><li>El componente con <b>menor punto de ebullición</b> se evapora primero (el termómetro marca su punto de ebullición mientras sale).</li><li>El vapor pasa por el <b>refrigerante</b> (tubo enfriado con agua), se condensa y cae al recipiente colector: ese líquido es el <b>destilado</b>.</li></ol>
<h4>Planta de agua potable (aplicación típica)</h4>
<p>El agua del río se deja reposar para que el barro se vaya al fondo (<b>decantación o sedimentación</b>), luego pasa por capas de arena y grava (<b>filtración</b>) y al final se desinfecta con cloro (eso ya es un proceso químico, no de separación).</p>
<p class="key"><b>Ojo:</b> la filtración no separa nada disuelto. El agua de mar filtrada sigue siendo salada: para quitarle la sal hay que destilar (o usar membranas de ósmosis inversa en una desaladora).</p>`,
`<h4>Extensivas e intensivas</h4>
<table class="qtable"><tr><th>Extensivas (dependen de la cantidad)</th><th>Intensivas (no dependen de la cantidad)</th></tr>
<tr><td>masa, volumen, longitud, calor total</td><td>densidad, punto de fusión, punto de ebullición, temperatura, color, solubilidad</td></tr></table>
<p>Si partes un trozo de hierro por la mitad, cada mitad tiene la mitad de la masa y del volumen, pero la <b>misma densidad</b> y el mismo punto de fusión. Por eso las intensivas sirven para <b>identificar</b> sustancias.</p>
<h4>Densidad con unidades</h4>
<ul><li>1 mL = 1 cm³, así que 1 g/mL = 1 g/cm³.</li><li>1 L = 1.000 mL y 1 g/mL = 1.000 kg/m³ (el agua: 1.000 kg/m³).</li><li>Despejes: m = d · V y V = m ÷ d.</li><li>El volumen de un sólido irregular se mide por <b>desplazamiento de agua</b>: lo que sube el nivel de una probeta.</li><li>Un objeto <b>flota</b> en un líquido si su densidad es menor que la del líquido.</li></ul>
<h4>Fusión, ebullición y estado físico</h4>
<p>Si conoces el punto de fusión (PF) y de ebullición (PE) de una sustancia, sabes su estado a cualquier temperatura T:</p>
<ul><li>T &lt; PF → sólido</li><li>PF &lt; T &lt; PE → líquido</li><li>T &gt; PE → gas</li></ul>
<table class="qtable"><tr><th>Sustancia</th><th>PF (°C)</th><th>PE (°C)</th><th>Estado a 25 °C</th></tr>
<tr><td>Agua</td><td>0</td><td>100</td><td>líquido</td></tr>
<tr><td>Etanol</td><td>−114</td><td>78</td><td>líquido</td></tr>
<tr><td>Mercurio</td><td>−39</td><td>357</td><td>líquido</td></tr>
<tr><td>Hierro</td><td>1.538</td><td>2.862</td><td>sólido</td></tr>
<tr><td>Oxígeno</td><td>−218</td><td>−183</td><td>gas</td></tr></table>
<p class="key"><b>Ojo:</b> el punto de ebullición depende de la presión. En la cordillera, donde la presión atmosférica es menor, el agua hierve bajo 100 °C (por eso cuesta más cocer fideos allá). Los valores de las tablas son a nivel del mar.</p>`
],
nuevas: [
{t:"Materia completa: cambios de la materia y curvas de calentamiento", body:`
<h4>Cambio físico y cambio químico</h4>
<table class="qtable"><tr><th></th><th>Cambio físico</th><th>Cambio químico</th></tr>
<tr><td>¿Se forman sustancias nuevas?</td><td>No</td><td>Sí</td></tr>
<tr><td>Ejemplos</td><td>fundir hielo, disolver sal, moler, evaporar, cortar papel</td><td>quemar papel, oxidarse un clavo, cocinar un huevo, fermentar uva, digerir</td></tr>
<tr><td>Evidencias</td><td>cambia la forma o el estado</td><td>gas que burbujea, cambio de color, precipitado, luz o calor, olor nuevo</td></tr></table>
<p>Todos los <b>métodos de separación de mezclas son cambios físicos</b>: las sustancias se recuperan sin transformarse.</p>
<h4>Estados de la materia (modelo de partículas)</h4>
<ul><li><b>Sólido:</b> partículas muy juntas, ordenadas, que solo vibran. Forma y volumen propios.</li><li><b>Líquido:</b> partículas juntas pero que se deslizan. Volumen propio, toma la forma del recipiente.</li><li><b>Gas:</b> partículas muy separadas y rápidas. Ocupa todo el recipiente y se comprime con facilidad.</li></ul>
<p>Cambios de estado: fusión (s → l), solidificación (l → s), vaporización (l → g; si ocurre en todo el líquido es ebullición, si es solo en la superficie es evaporación), condensación (g → l), sublimación (s → g, como el hielo seco) y sublimación inversa o deposición (g → s, como la escarcha).</p>
<h4>Curva de calentamiento de una sustancia pura</h4>
<p>Si calientas hielo a ritmo constante y anotas la temperatura cada minuto, el gráfico tiene <b>tramos inclinados</b> (sube la temperatura) y <b>mesetas</b> (la temperatura no cambia):</p>
<table class="qtable"><tr><th>Tramo</th><th>Qué ocurre</th><th>Temperatura</th></tr>
<tr><td>1</td><td>se calienta el hielo</td><td>sube hasta 0 °C</td></tr>
<tr><td>2 (meseta)</td><td>fusión: conviven sólido y líquido</td><td>constante en 0 °C</td></tr>
<tr><td>3</td><td>se calienta el agua líquida</td><td>sube de 0 a 100 °C</td></tr>
<tr><td>4 (meseta)</td><td>ebullición: conviven líquido y vapor</td><td>constante en 100 °C</td></tr>
<tr><td>5</td><td>se calienta el vapor</td><td>sube sobre 100 °C</td></tr></table>
<p>Durante una meseta el calor no sube la temperatura: se usa para separar las partículas (romper las atracciones entre ellas).</p>
<p class="key"><b>Clave PAES:</b> una sustancia pura funde y hierve a temperatura <b>constante</b> (meseta horizontal). Una mezcla cambia de estado en un <b>intervalo</b> de temperaturas (la "meseta" queda inclinada). Así se distingue en un gráfico si una muestra es pura.</p>
<h4>Más sobre la densidad</h4>
<ul><li>La densidad de los líquidos y sólidos cambia poco con la temperatura; la de los gases cambia mucho.</li><li>El agua es una excepción: el hielo (≈ 0,92 g/mL) es <b>menos denso</b> que el agua líquida, por eso flota y los lagos se congelan desde arriba.</li><li>En una probeta con líquidos inmiscibles, el más denso queda abajo.</li></ul>
<div class="formulas"><h4>Fórmulas</h4><ul><li>d = m ÷ V · m = d · V · V = m ÷ d</li><li>Volumen de un sólido = volumen final − volumen inicial del agua en la probeta</li><li>Flota si d<sub>objeto</sub> &lt; d<sub>líquido</sub></li></ul></div>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un grupo de estudiantes calienta tres muestras sólidas, X, Y y Z, y registra lo siguiente:</b></p>
<table class="qtable"><tr><th>Muestra</th><th>Comportamiento al fundir</th></tr><tr><td>X</td><td>funde a 80 °C y la temperatura se mantiene constante hasta que todo se derrite</td></tr><tr><td>Y</td><td>empieza a fundir a 62 °C y termina a 71 °C</td></tr><tr><td>Z</td><td>funde a 80 °C con temperatura constante</td></tr></table>
<p><b>¿Cuál(es) de las siguientes afirmaciones es (son) correcta(s)? I. X probablemente es una sustancia pura. II. Y probablemente es una mezcla. III. X y Z son necesariamente la misma sustancia.</b></p>
<ol class="steps"><li>X funde a temperatura constante: comportamiento de sustancia pura. I es correcta.</li><li>Y funde en un intervalo (62–71 °C): típico de una mezcla. II es correcta.</li><li>Que X y Z tengan el mismo punto de fusión es un indicio, pero no prueba que sean iguales: dos sustancias distintas pueden coincidir en una propiedad. Habría que comparar otras (densidad, punto de ebullición). III es incorrecta.</li></ol><p>Respuesta: <b>Solo I y II</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Una comunidad rural saca agua de un estero que arrastra barro y hojas. Proponen: (1) dejar el agua en un estanque varias horas, (2) pasarla por capas de arena y carbón y (3) agregar unas gotas de cloro. ¿Qué afirmación es correcta?</b></p>
<ol class="steps"><li>Paso 1: el barro, más denso, se va al fondo → decantación (sedimentación).</li><li>Paso 2: la arena retiene las partículas pequeñas → filtración.</li><li>Paso 3: el cloro elimina microorganismos con una reacción química; no separa una mezcla.</li><li>Descarta: "el paso 2 elimina las sales disueltas" es falso, la filtración no retiene lo disuelto; "los tres pasos son métodos físicos" es falso por el cloro.</li></ol><p>Respuesta: <b>Los pasos 1 y 2 son métodos de separación de mezclas basados en la densidad y el tamaño de partícula, respectivamente.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. En una probeta se agregan miel (d = 1,4 g/mL), agua (d = 1,0 g/mL) y aceite (d = 0,92 g/mL), que no se mezclan. Luego se deja caer un cubo de plástico de d = 0,95 g/mL. ¿Dónde queda el cubo?</b></p>
<ol class="steps"><li>Orden de las capas, de abajo hacia arriba: miel (1,4), agua (1,0), aceite (0,92).</li><li>El cubo (0,95) es más denso que el aceite (0,92): se hunde en el aceite.</li><li>Es menos denso que el agua (1,0): flota sobre el agua.</li></ol><p>Respuesta: <b>Queda en el límite entre el aceite y el agua.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Para identificar un metal, se mide su masa (27 g) y se sumerge en una probeta con 50,0 mL de agua; el nivel sube a 60,0 mL. Con la tabla, ¿de qué metal se trata?</b></p>
<table class="qtable"><tr><th>Metal</th><th>Aluminio</th><th>Hierro</th><th>Cobre</th><th>Plomo</th></tr><tr><td>d (g/mL)</td><td>2,7</td><td>7,9</td><td>9,0</td><td>11,3</td></tr></table>
<ol class="steps"><li>Volumen del metal: 60,0 − 50,0 = 10,0 mL.</li><li>d = 27 ÷ 10 = 2,7 g/mL.</li><li>Coincide con el aluminio. Error típico: dividir 27 por 60 (usar el volumen final) da 0,45 g/mL, que no es ningún metal.</li></ol><p>Respuesta: <b>Aluminio</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Se destila una mezcla de agua (PE 100 °C) y etanol (PE 78 °C). Durante los primeros minutos el termómetro del destilador marca cerca de 78 °C. ¿Qué se está recogiendo y qué queda en el matraz?</b></p>
<ol class="steps"><li>Se evapora primero el componente de menor punto de ebullición: el etanol.</li><li>El destilado inicial es rico en etanol; en el matraz va quedando una mezcla cada vez más rica en agua.</li><li>Como los puntos de ebullición no están tan lejos, la separación completa requiere destilación fraccionada.</li></ol><p>Respuesta: <b>Se recoge principalmente etanol; en el matraz queda sobre todo agua.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>6. En un pueblo del altiplano una persona hierve agua pura y nota que hierve a una temperatura cercana a 90 °C. ¿Cuál es la explicación más adecuada?</b></p>
<ol class="steps"><li>El agua es pura, así que no se trata de una impureza (además, un soluto subiría el punto de ebullición, no lo bajaría).</li><li>A mayor altura la presión atmosférica es menor; con menos presión, el líquido hierve a menor temperatura.</li></ol><p>Respuesta: <b>La menor presión atmosférica en altura disminuye el punto de ebullición.</b></p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"Se ve uniforme, entonces es pura".</b> Falso: el aire, el vinagre y el bronce se ven uniformes y son mezclas homogéneas.</li>
<li><b>"El agua potable es un compuesto".</b> El agua potable tiene sales y gases disueltos: es una mezcla homogénea. Solo el agua destilada (H₂O) es compuesto.</li>
<li><b>"Un compuesto es una mezcla de elementos".</b> No: en un compuesto los elementos están unidos químicamente en proporción fija y tienen propiedades nuevas; en una mezcla no.</li>
<li><b>Confundir decantación con filtración.</b> Decantar usa la densidad (dejar reposar y separar capas); filtrar usa el tamaño (papel filtro).</li>
<li><b>Filtrar para quitar algo disuelto.</b> Lo disuelto pasa el filtro. Se evapora o se destila.</li>
<li><b>Creer que el más pesado es el más denso.</b> Un tronco grande pesa más que una moneda, pero flota: lo que importa es masa por volumen.</li>
<li><b>Usar el volumen final de la probeta</b> como volumen del objeto. Es la diferencia entre el nivel final y el inicial.</li>
<li><b>Pensar que durante la ebullición la temperatura sigue subiendo.</b> En una sustancia pura se mantiene constante hasta que se evapora todo.</li>
<li><b>Decir que la disolución de azúcar es un cambio químico.</b> Es físico: el azúcar se recupera evaporando el agua.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) Clasifica: a) hierro, b) agua de lluvia, c) dióxido de carbono, d) granito, e) aire.</p><details><summary>Ver solución</summary><p>a) elemento; b) mezcla homogénea (tiene gases disueltos); c) compuesto (C y O en proporción fija); d) mezcla heterogénea (se ven granos distintos); e) mezcla homogénea.</p></details></li>
<li><p>(Básico) ¿Qué método usarías para separar: a) piedras y arena, b) agua y aceite, c) sal disuelta en agua (quieres la sal), d) agua pura desde agua de mar?</p><details><summary>Ver solución</summary><p>a) tamizado; b) decantación; c) evaporación; d) destilación.</p></details></li>
<li><p>(Básico) Un líquido de 150 g ocupa 120 mL. Calcula su densidad e indica si flota en agua.</p><details><summary>Ver solución</summary><p>d = 150 ÷ 120 = 1,25 g/mL. Es mayor que 1 g/mL: no flota, queda bajo el agua.</p></details></li>
<li><p>(Básico) ¿Qué masa tienen 250 mL de etanol (d = 0,79 g/mL)?</p><details><summary>Ver solución</summary><p>m = d · V = 0,79 · 250 = 197,5 g.</p></details></li>
<li><p>(Intermedio) ¿Cuáles de estas propiedades son intensivas: masa, temperatura de ebullición, volumen, densidad, color?</p><details><summary>Ver solución</summary><p>Temperatura de ebullición, densidad y color. La masa y el volumen dependen de la cantidad.</p></details></li>
<li><p>(Intermedio) Indica el estado del etanol (PF −114 °C, PE 78 °C) a: a) −120 °C, b) 25 °C, c) 90 °C.</p><details><summary>Ver solución</summary><p>a) sólido (bajo su PF); b) líquido (entre PF y PE); c) gas (sobre su PE).</p></details></li>
<li><p>(Intermedio) ¿Cuáles son cambios químicos? a) oxidación de un clavo, b) congelar jugo, c) quemar gas, d) disolver café, e) fermentar uva.</p><details><summary>Ver solución</summary><p>a, c y e: se forman sustancias nuevas. b y d son físicos.</p></details></li>
<li><p>(Intermedio) Una mezcla tiene limaduras de hierro, arena y sal. Propón una secuencia para separar los tres componentes.</p><details><summary>Ver solución</summary><p>1) Pasar un imán: retira el hierro. 2) Agregar agua: la sal se disuelve. 3) Filtrar: la arena queda en el papel. 4) Evaporar el agua del filtrado: queda la sal.</p></details></li>
<li><p>(PAES) En una curva de calentamiento, una muestra presenta una meseta horizontal a 100 °C. ¿Cuál(es) es (son) correcta(s)? I. Durante la meseta coexisten dos estados. II. Durante la meseta la muestra no recibe calor. III. La muestra podría ser agua pura a nivel del mar.</p><details><summary>Ver solución</summary><p>I correcta (líquido y vapor). II incorrecta: sí recibe calor, pero se usa para el cambio de estado y no sube la temperatura. III correcta. Respuesta: <b>solo I y III</b>.</p></details></li>
<li><p>(PAES) Un anillo de 21 g desplaza 2,0 mL de agua. El oro tiene d = 19,3 g/mL y la plata 10,5 g/mL. ¿De qué está hecho más probablemente?</p><details><summary>Ver solución</summary><p>d = 21 ÷ 2,0 = 10,5 g/mL: coincide con la plata, no con el oro.</p></details></li>
<li><p>(PAES) Se separan en una refinería los componentes del petróleo. ¿Qué propiedad aprovecha la destilación fraccionada y qué fracción sale primero por arriba de la torre?</p><details><summary>Ver solución</summary><p>Aprovecha los distintos puntos de ebullición. Arriba salen las fracciones más volátiles (menor punto de ebullición), como los gases del tipo propano y butano.</p></details></li>
<li><p>(PAES) Un estudiante afirma: "como el agua de mar se ve transparente y homogénea, es una sustancia pura". ¿Qué experimento simple lo refuta?</p><details><summary>Ver solución</summary><p>Evaporar una muestra: queda un residuo sólido (sales). También podría medir que no hierve a una temperatura constante. Ambos muestran que es una mezcla homogénea.</p></details></li>
</ol>`}
]
},

/* ======================= 2. MODELOS ATÓMICOS Y PARTÍCULAS ======================= */
"qui:atomo": {
add: [
`<h4>Cada modelo: evidencia, idea y límite</h4>
<table class="qtable"><tr><th>Modelo</th><th>Evidencia o idea central</th><th>Qué aportó</th><th>Qué no explicaba</th></tr>
<tr><td>Dalton (inicio del siglo XIX)</td><td>leyes ponderales: los elementos se combinan en proporciones fijas</td><td>la materia está hecha de átomos; los de un elemento son iguales entre sí; las reacciones reordenan átomos</td><td>la electricidad; hoy sabemos que el átomo es divisible y que hay isótopos</td></tr>
<tr><td>Thomson (1897)</td><td>rayos catódicos: se desvían hacia la placa positiva y son iguales con cualquier metal</td><td>existe el electrón, partícula negativa presente en todos los átomos</td><td>cómo se distribuye la carga positiva (no explicaba lo que vería Rutherford)</td></tr>
<tr><td>Rutherford (1911)</td><td>partículas alfa (positivas) sobre una lámina de oro muy delgada</td><td>núcleo pequeño, denso y positivo; el resto del átomo es casi vacío; electrones alrededor</td><td>según la física clásica, un electrón girando perdería energía y caería al núcleo</td></tr>
<tr><td>Bohr (1913)</td><td>espectros de líneas del hidrógeno</td><td>el electrón solo ocupa niveles de energía permitidos; emite o absorbe energía al saltar entre niveles</td><td>funcionaba bien solo para el hidrógeno (átomos de un electrón)</td></tr>
<tr><td>Modelo actual (mecánico-cuántico)</td><td>naturaleza ondulatoria del electrón</td><td>orbitales: zonas donde es más probable encontrar al electrón</td><td>(es el modelo vigente)</td></tr></table>
<h4>Las tres observaciones de Rutherford</h4>
<ol><li>La mayoría de las partículas alfa atravesó la lámina sin desviarse → el átomo es casi todo espacio vacío.</li><li>Algunas se desviaron → hay una zona con carga positiva que las repele.</li><li>Muy pocas rebotaron → esa zona es muy pequeña y concentra casi toda la masa (el núcleo).</li></ol>
<h4>Bohr y la luz</h4>
<p>Cuando un electrón absorbe energía (calor, electricidad) sube a un nivel más alto (estado excitado). Al volver a un nivel más bajo emite esa energía como luz de un color determinado. Como los niveles de cada elemento son distintos, cada elemento emite su propio conjunto de colores (su <b>espectro</b>). Por eso el sodio da luz amarilla, el cobre verde-azulada y el estroncio roja en los fuegos artificiales.</p>
<p class="key"><b>Ojo:</b> los modelos no "se equivocaron por descuido": cada uno explicaba los datos disponibles y se reemplazó cuando apareció una evidencia que no podía explicar. Esa idea (la ciencia cambia con nuevas evidencias) aparece mucho en la PAES.</p>`,
`<h4>Notación nuclear</h4>
<p>Un núclido se escribe <sup>A</sup><sub>Z</sub>X, con A arriba (número másico) y Z abajo (número atómico). Ejemplo: <sup>23</sup><sub>11</sub>Na.</p>
<table class="qtable"><tr><th>Partícula</th><th>Carga relativa</th><th>Masa relativa</th><th>Ubicación</th></tr>
<tr><td>Protón (p⁺)</td><td>+1</td><td>≈ 1</td><td>núcleo</td></tr>
<tr><td>Neutrón (n)</td><td>0</td><td>≈ 1</td><td>núcleo</td></tr>
<tr><td>Electrón (e⁻)</td><td>−1</td><td>≈ 1/1.836 (casi 0)</td><td>alrededor del núcleo</td></tr></table>
<p>Como protones y neutrones pesan casi lo mismo y los electrones casi nada, <b>A ≈ masa del átomo en unidades de masa atómica</b>, y casi toda la masa está en el núcleo. A los protones y neutrones juntos se les llama <b>nucleones</b> (A = número de nucleones).</p>
<table class="qtable"><tr><th>Átomo</th><th>Z</th><th>A</th><th>p⁺</th><th>n</th><th>e⁻ (neutro)</th></tr>
<tr><td>O</td><td>8</td><td>16</td><td>8</td><td>8</td><td>8</td></tr>
<tr><td>Cl</td><td>17</td><td>35</td><td>17</td><td>18</td><td>17</td></tr>
<tr><td>Fe</td><td>26</td><td>56</td><td>26</td><td>30</td><td>26</td></tr>
<tr><td>U</td><td>92</td><td>238</td><td>92</td><td>146</td><td>92</td></tr></table>
<p class="key"><b>Ojo:</b> en un átomo neutro, electrones = protones = Z. Pero el número de neutrones NO tiene por qué ser igual a Z: en el uranio-238 hay 146 neutrones y 92 protones.</p>`,
`<h4>Electrones de un ion: una sola fórmula</h4>
<p class="key">electrones = Z − carga</p>
<table class="qtable"><tr><th>Ion</th><th>Z</th><th>Carga</th><th>Electrones</th></tr>
<tr><td>Na⁺</td><td>11</td><td>+1</td><td>11 − 1 = 10</td></tr>
<tr><td>Al³⁺</td><td>13</td><td>+3</td><td>13 − 3 = 10</td></tr>
<tr><td>Fe³⁺</td><td>26</td><td>+3</td><td>26 − 3 = 23</td></tr>
<tr><td>O²⁻</td><td>8</td><td>−2</td><td>8 − (−2) = 10</td></tr>
<tr><td>S²⁻</td><td>16</td><td>−2</td><td>16 + 2 = 18</td></tr></table>
<p>Na⁺, Al³⁺, O²⁻ y el neón (Ne, Z = 10) tienen 10 electrones: se llaman <b>isoelectrónicos</b> (misma cantidad de electrones), aunque sean elementos distintos.</p>
<h4>Isótopos, isóbaros e isótonos</h4>
<table class="qtable"><tr><th>Nombre</th><th>Tienen igual…</th><th>Ejemplo</th></tr>
<tr><td>Isótopos</td><td>Z (protones): mismo elemento</td><td><sup>12</sup>C y <sup>14</sup>C</td></tr>
<tr><td>Isóbaros</td><td>A (número másico)</td><td><sup>14</sup>C (6 p, 8 n) y <sup>14</sup>N (7 p, 7 n)</td></tr>
<tr><td>Isótonos</td><td>número de neutrones</td><td><sup>13</sup>C (7 n) y <sup>14</sup>N (7 n)</td></tr></table>
<p>Truco para recordar: isóto<b>p</b>os = igual <b>p</b>rotones; isóto<b>n</b>os = igual <b>n</b>eutrones; isóbaros = igual masa (A).</p>
<p>Los isótopos de un elemento tienen las <b>mismas propiedades químicas</b> (mismos electrones) pero distinta masa. El hidrógeno tiene tres: protio (<sup>1</sup>H, 0 neutrones), deuterio (<sup>2</sup>H, 1 neutrón) y tritio (<sup>3</sup>H, 2 neutrones). El carbono-14 es radiactivo y se usa para fechar restos orgánicos.</p>`
],
nuevas: [
{t:"Materia completa: masa atómica promedio y niveles de energía", body:`
<h4>Por qué la masa atómica no es un número entero</h4>
<p>La masa que aparece en la tabla periódica es un <b>promedio ponderado</b> de los isótopos naturales, según su abundancia.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>El cloro natural tiene 75% de cloro-35 y 25% de cloro-37. Calcula su masa atómica promedio.</b></p><ol class="steps"><li>Multiplica cada masa por su fracción: 35 · 0,75 = 26,25 y 37 · 0,25 = 9,25.</li><li>Suma: 26,25 + 9,25 = 35,5.</li></ol><p>Respuesta: <b>35,5 u</b> (por eso la tabla dice Cl = 35,5). El promedio queda más cerca del isótopo más abundante.</p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un elemento tiene dos isótopos de masa 10 y 11. Su masa promedio es 10,8. ¿Qué porcentaje es de masa 11?</b></p><ol class="steps"><li>Sea x la fracción del isótopo 11: 11x + 10(1 − x) = 10,8.</li><li>11x + 10 − 10x = 10,8 → x = 0,8.</li></ol><p>Respuesta: <b>80% de masa 11 y 20% de masa 10</b> (es el boro).</p></div>
<h4>Niveles de energía de Bohr</h4>
<ul><li>Los niveles se numeran n = 1, 2, 3… desde el núcleo hacia afuera. El nivel 1 es el de menor energía.</li><li>Mientras el electrón está en un nivel permitido, no emite energía.</li><li>Para subir de nivel debe <b>absorber</b> exactamente la diferencia de energía; al bajar la <b>emite</b> como luz.</li><li>Un salto más grande (por ejemplo, de 3 a 1) libera más energía que uno pequeño (de 2 a 1).</li></ul>
<p>Para los primeros 18 elementos, los electrones se reparten en niveles con un máximo de 2 en el primero y 8 en el segundo y tercero. Ejemplos: carbono (6 e⁻): 2, 4. Sodio (11 e⁻): 2, 8, 1. Cloro (17 e⁻): 2, 8, 7. Los electrones del último nivel se llaman <b>electrones de valencia</b> y explican cómo se enlaza cada átomo (el carbono tiene 4, por eso forma 4 enlaces).</p>
<h4>Del átomo a la tabla periódica</h4>
<p>La tabla ordena los elementos por <b>Z creciente</b>. Cada casilla trae el símbolo, Z y la masa atómica promedio. En la PAES te dan una tabla periódica: úsala para sacar Z (protones) y la masa molar.</p>
<div class="formulas"><h4>Fórmulas</h4><ul><li>A = p⁺ + n · Z = p⁺ · n = A − Z</li><li>e⁻ = Z − carga del ion</li><li>Masa promedio = Σ (masa del isótopo · fracción de abundancia)</li></ul></div>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. En una réplica del experimento de Rutherford se observa que de cada 100.000 partículas alfa, casi todas atraviesan la lámina, unas pocas se desvían y alrededor de 1 rebota. ¿Qué conclusión NO se desprende de estos resultados?</b></p><p>A) El átomo es mayormente vacío. B) Existe una zona positiva que repele a las partículas alfa. C) El núcleo es muy pequeño comparado con el átomo. D) Los electrones giran en niveles de energía definidos.</p>
<ol class="steps"><li>A, B y C se deducen de las tres observaciones (pasan casi todas, algunas se desvían, muy pocas rebotan).</li><li>Los niveles de energía los propuso Bohr a partir de los espectros, no del experimento de la lámina de oro.</li></ol><p>Respuesta: <b>D</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Observa la tabla:</b></p>
<table class="qtable"><tr><th>Especie</th><th>Protones</th><th>Neutrones</th><th>Electrones</th></tr><tr><td>Q</td><td>12</td><td>12</td><td>10</td></tr><tr><td>R</td><td>12</td><td>13</td><td>12</td></tr><tr><td>T</td><td>13</td><td>12</td><td>10</td></tr></table>
<p><b>¿Cuál(es) es (son) correcta(s)? I. Q y R son isótopos. II. Q y T son isoelectrónicos. III. Q y T son isótonos. IV. R es un ion.</b></p>
<ol class="steps"><li>Q y R: mismos protones (12) y distintos neutrones → isótopos. I correcta.</li><li>Q y T: ambos con 10 electrones → isoelectrónicos. II correcta.</li><li>Q y T: ambos con 12 neutrones → isótonos. III correcta.</li><li>R: 12 protones y 12 electrones → neutro. IV incorrecta.</li></ol><p>Respuesta: <b>I, II y III</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. El ion X²⁺ tiene 18 electrones y 22 neutrones. ¿Cuál es su número másico?</b></p>
<ol class="steps"><li>Carga +2: perdió 2 electrones. Protones = 18 + 2 = 20.</li><li>A = protones + neutrones = 20 + 22 = 42.</li><li>Error típico: sumar electrones y neutrones (18 + 22 = 40).</li></ol><p>Respuesta: <b>A = 42</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Al calentar una sal de sodio en una llama aparece luz amarilla. Según el modelo de Bohr, ¿qué ocurre?</b></p>
<ol class="steps"><li>El calor entrega energía y algunos electrones suben a niveles superiores.</li><li>Al regresar a niveles más bajos emiten la diferencia de energía como luz.</li><li>Esa diferencia es característica del sodio: por eso siempre da el mismo color.</li></ol><p>Respuesta: <b>Los electrones excitados emiten energía al volver a niveles de menor energía.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Un elemento tiene dos isótopos: uno de masa 63 (70%) y otro de masa 65 (30%). ¿Cuál es su masa atómica promedio?</b></p>
<ol class="steps"><li>63 · 0,70 = 44,1.</li><li>65 · 0,30 = 19,5.</li><li>44,1 + 19,5 = 63,6. Queda más cerca de 63, el isótopo más abundante (es el cobre, cuya masa real es ≈ 63,5).</li></ol><p>Respuesta: <b>≈ 63,6 u</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>6. Un estudiante dice: "el modelo de Thomson era correcto porque explicaba que el átomo es neutro". ¿Cómo evaluarías esa afirmación?</b></p>
<ol class="steps"><li>Thomson sí explicaba la neutralidad (carga positiva repartida y electrones incrustados).</li><li>Pero predecía que las partículas alfa pasarían casi sin desviarse todas: no explicaba los rebotes de Rutherford.</li><li>Un modelo se acepta mientras explica todas las evidencias; cuando una evidencia lo contradice, se modifica.</li></ol><p>Respuesta: <b>Es incompleta: el modelo explicaba algunas observaciones, pero fue reemplazado porque no explicaba el experimento de la lámina de oro.</b></p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Sumar o restar protones para formar iones.</b> En los cambios químicos solo cambian los electrones. Un catión perdió electrones; no "ganó protones".</li>
<li><b>Confundir Z con A.</b> Z = protones (identidad del elemento); A = protones + neutrones.</li>
<li><b>Creer que neutrones = protones siempre.</b> Solo pasa en algunos átomos livianos (C-12, O-16).</li>
<li><b>Electrones de un anión.</b> O²⁻ tiene 8 + 2 = 10 electrones, no 6.</li>
<li><b>Mezclar los modelos:</b> el núcleo es de Rutherford; los niveles de energía, de Bohr; el electrón, de Thomson; el átomo indivisible, de Dalton.</li>
<li><b>Pensar que los isótopos tienen distinta química.</b> Tienen los mismos electrones, así que reaccionan igual; cambia la masa (y a veces la estabilidad del núcleo).</li>
<li><b>Promediar sin ponderar.</b> La masa promedio de 35 (75%) y 37 (25%) no es 36: es 35,5.</li>
<li><b>Decir que el electrón "absorbe luz al bajar".</b> Al bajar emite; al subir absorbe.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) Completa para <sup>39</sup><sub>19</sub>K neutro: protones, neutrones y electrones.</p><details><summary>Ver solución</summary><p>19 protones, 39 − 19 = 20 neutrones, 19 electrones.</p></details></li>
<li><p>(Básico) ¿Qué científico propuso cada idea? a) núcleo positivo, b) niveles de energía, c) átomo indivisible, d) electrón.</p><details><summary>Ver solución</summary><p>a) Rutherford; b) Bohr; c) Dalton; d) Thomson.</p></details></li>
<li><p>(Básico) ¿Cuántos electrones tienen Mg²⁺ (Z = 12) y F⁻ (Z = 9)?</p><details><summary>Ver solución</summary><p>Mg²⁺: 12 − 2 = 10. F⁻: 9 + 1 = 10. Son isoelectrónicos.</p></details></li>
<li><p>(Básico) Un átomo tiene 15 protones y 16 neutrones. Escribe Z y A.</p><details><summary>Ver solución</summary><p>Z = 15; A = 15 + 16 = 31 (es el fósforo-31).</p></details></li>
<li><p>(Intermedio) Clasifica cada par como isótopos, isóbaros o isótonos: a) <sup>40</sup><sub>18</sub>Ar y <sup>40</sup><sub>20</sub>Ca; b) <sup>16</sup><sub>8</sub>O y <sup>18</sup><sub>8</sub>O; c) <sup>39</sup><sub>19</sub>K y <sup>40</sup><sub>20</sub>Ca.</p><details><summary>Ver solución</summary><p>a) isóbaros (A = 40); b) isótopos (Z = 8); c) isótonos: K tiene 20 neutrones y Ca tiene 40 − 20 = 20.</p></details></li>
<li><p>(Intermedio) Un ion tiene 16 protones, 16 neutrones y 18 electrones. Indica su carga y su A.</p><details><summary>Ver solución</summary><p>Carga = 16 − 18 = −2 (anión). A = 16 + 16 = 32. Es el S²⁻.</p></details></li>
<li><p>(Intermedio) ¿Por qué casi toda la masa del átomo está en el núcleo?</p><details><summary>Ver solución</summary><p>Porque protones y neutrones están en el núcleo y cada uno pesa unas 1.836 veces más que un electrón.</p></details></li>
<li><p>(Intermedio) Un elemento tiene isótopos de masa 20 (90%) y 22 (10%). Calcula la masa promedio.</p><details><summary>Ver solución</summary><p>20 · 0,9 + 22 · 0,1 = 18 + 2,2 = 20,2 u.</p></details></li>
<li><p>(PAES) Si en el experimento de Rutherford el átomo fuera como lo describía Thomson, ¿qué se habría esperado observar?</p><details><summary>Ver solución</summary><p>Que prácticamente todas las partículas alfa atravesaran la lámina con desviaciones muy pequeñas, sin rebotes, porque la carga positiva estaría repartida y no concentrada.</p></details></li>
<li><p>(PAES) Un electrón puede saltar del nivel 3 al 2 o del nivel 3 al 1. ¿En qué caso emite más energía? Justifica con el modelo de Bohr.</p><details><summary>Ver solución</summary><p>Del 3 al 1: la diferencia de energía entre esos niveles es mayor, y la energía emitida es igual a esa diferencia.</p></details></li>
<li><p>(PAES) ¿Cuál(es) es (son) correcta(s) sobre <sup>12</sup>C y <sup>14</sup>C? I. Tienen igual número de electrones si son neutros. II. Tienen distinta masa. III. Son elementos distintos.</p><details><summary>Ver solución</summary><p>I correcta (6 y 6). II correcta. III incorrecta: ambos son carbono (Z = 6). Respuesta: <b>solo I y II</b>.</p></details></li>
<li><p>(PAES) El ion Y³⁻ tiene 36 electrones y A = 75. ¿Cuántos neutrones tiene?</p><details><summary>Ver solución</summary><p>Ganó 3 electrones: protones = 36 − 3 = 33. Neutrones = 75 − 33 = 42. (Es el arsénico.)</p></details></li>
</ol>`}
]
},

/* ======================= 3. EL CARBONO ======================= */
"qui:carbono": {
add: [
`<h4>Por qué el carbono forma 4 enlaces</h4>
<p>El carbono tiene Z = 6: 2 electrones en el primer nivel y <b>4 en el último</b> (electrones de valencia). Para completar 8 en su último nivel comparte esos 4 electrones formando <b>4 enlaces covalentes</b>. Además, los enlaces C–C son fuertes y estables, por eso el carbono puede formar cadenas muy largas (esta propiedad se llama <b>concatenación</b>).</p>
<h4>Longitud y energía de enlace</h4>
<table class="qtable"><tr><th>Enlace</th><th>Longitud aprox. (pm)</th><th>Energía aprox. (kJ/mol)</th><th>Composición</th></tr>
<tr><td>C–C simple</td><td>154</td><td>348</td><td>1 σ (sigma)</td></tr>
<tr><td>C=C doble</td><td>134</td><td>614</td><td>1 σ + 1 π (pi)</td></tr>
<tr><td>C≡C triple</td><td>120</td><td>839</td><td>1 σ + 2 π</td></tr></table>
<p>A más electrones compartidos, los átomos quedan más cerca (enlace <b>más corto</b>) y cuesta más separarlos (enlace <b>más fuerte</b>). Fíjate en que el doble no es el doble de fuerte que el simple (614 &lt; 2 · 348 = 696): el enlace π es más débil que el σ, y por eso los alquenos y alquinos son más reactivos que los alcanos.</p>
<h4>Clasificación de los carbonos</h4>
<table class="qtable"><tr><th>Tipo</th><th>Está unido a…</th><th>Ejemplo</th></tr>
<tr><td>Primario</td><td>1 carbono</td><td>los CH₃ de los extremos</td></tr>
<tr><td>Secundario</td><td>2 carbonos</td><td>el CH₂ central del propano</td></tr>
<tr><td>Terciario</td><td>3 carbonos</td><td>el CH del 2-metilpropano</td></tr>
<tr><td>Cuaternario</td><td>4 carbonos</td><td>el C central del 2,2-dimetilpropano</td></tr></table>`,
`<h4>Qué significa hibridar</h4>
<p>El carbono mezcla ("hibrida") sus orbitales de valencia para formar orbitales nuevos e iguales entre sí, que se ubican lo más lejos posible unos de otros. Según cuántos mezcle:</p>
<table class="qtable"><tr><th>Hibridación</th><th>Enlaces del C</th><th>σ</th><th>π</th><th>Geometría</th><th>Ángulo</th><th>Ejemplo</th></tr>
<tr><td>sp³</td><td>4 simples</td><td>4</td><td>0</td><td>tetraédrica</td><td>109,5°</td><td>CH₄, etano</td></tr>
<tr><td>sp²</td><td>1 doble + 2 simples</td><td>3</td><td>1</td><td>trigonal plana</td><td>120°</td><td>eteno, C=O de la acetona, benceno</td></tr>
<tr><td>sp</td><td>1 triple + 1 simple, o 2 dobles</td><td>2</td><td>2</td><td>lineal</td><td>180°</td><td>etino, CO₂</td></tr></table>
<p class="key">Regla rápida: cuenta con cuántos átomos está unido el carbono. 4 átomos → sp³; 3 átomos → sp²; 2 átomos → sp.</p>
<h4>Contar enlaces σ y π en una molécula</h4>
<ul><li>Todo enlace simple es 1 σ.</li><li>Un doble = 1 σ + 1 π. Un triple = 1 σ + 2 π.</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>¿Cuántos enlaces σ y π tiene el propino, HC≡C–CH₃?</b></p><ol class="steps"><li>H–C: 1 σ.</li><li>C≡C: 1 σ + 2 π.</li><li>C–C: 1 σ.</li><li>3 enlaces C–H del CH₃: 3 σ.</li><li>Total σ: 1 + 1 + 1 + 3 = 6. Total π: 2.</li></ol><p>Respuesta: <b>6 σ y 2 π</b>.</p></div>`,
`<h4>Una misma molécula en todas las representaciones (propan-1-ol)</h4>
<table class="qtable"><tr><th>Representación</th><th>Cómo se ve</th></tr>
<tr><td>Molecular</td><td>C₃H₈O</td></tr>
<tr><td>Empírica</td><td>C₃H₈O (no se puede simplificar)</td></tr>
<tr><td>Semidesarrollada</td><td>CH₃–CH₂–CH₂–OH</td></tr>
<tr><td>Condensada</td><td>CH₃CH₂CH₂OH</td></tr>
<tr><td>Desarrollada</td><td>todos los enlaces dibujados, incluidos los 7 C–H y el O–H</td></tr>
<tr><td>Esqueletal (topológica)</td><td>zigzag de 3 vértices con "OH" escrito en el extremo</td></tr></table>
<h4>Leer una fórmula esqueletal</h4>
<ol><li>Cada vértice y cada extremo de línea es un carbono.</li><li>Una línea = enlace simple; dos líneas paralelas = doble; tres = triple.</li><li>Los heteroátomos (O, N, Cl…) se escriben con su símbolo.</li><li>Hidrógenos de cada C = 4 − (enlaces dibujados para ese C).</li></ol>
<p>Ejemplo: un zigzag de 4 vértices sin dobles es el butano (C₄H₁₀). Si la primera línea es doble, es el but-1-eno (C₄H₈).</p>
<h4>Modelos tridimensionales</h4>
<ul><li><b>Esferas y varillas:</b> muestran bien los ángulos y la geometría (las varillas son los enlaces).</li><li><b>Compacto (espacial):</b> las esferas se tocan; muestran el tamaño y la forma real del espacio que ocupa la molécula, pero se ven peor los ángulos.</li></ul>
<p class="key"><b>Ojo:</b> compuestos con la misma fórmula molecular y distinta estructura se llaman <b>isómeros</b> (etanol y dimetiléter; butano y 2-metilpropano). Por eso la fórmula molecular sola no basta para identificar un compuesto orgánico.</p>`
],
nuevas: [
{t:"Materia completa: cadenas carbonadas y paso entre representaciones", body:`
<h4>Clasificación de las cadenas</h4>
<table class="qtable"><tr><th>Criterio</th><th>Tipos</th><th>Ejemplo</th></tr>
<tr><td>Forma</td><td>abierta (acíclica) o cerrada (cíclica)</td><td>hexano / ciclohexano</td></tr>
<tr><td>Ramificación</td><td>lineal o ramificada</td><td>butano / 2-metilpropano</td></tr>
<tr><td>Tipo de enlace</td><td>saturada (solo simples) o insaturada (con dobles o triples)</td><td>propano / propeno</td></tr>
<tr><td>Átomos en la cadena</td><td>homogénea (solo C) o heterogénea (con O, N, S intercalado)</td><td>propano / CH₃–O–CH₃</td></tr></table>
<h4>Cómo pasar de semidesarrollada a molecular</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Escribe la fórmula molecular y la empírica de CH₃–CH(CH₃)–CH₂–COOH.</b></p><ol class="steps"><li>Cuenta C: CH₃ (1) + CH (1) + CH₃ ramificado (1) + CH₂ (1) + COOH (1) = 5.</li><li>Cuenta H: 3 + 1 + 3 + 2 + 1 = 10.</li><li>Cuenta O: 2 (en el COOH).</li><li>Molecular: C₅H₁₀O₂. El máximo común divisor de 5, 10 y 2 es 1: la empírica es la misma.</li></ol><p>Respuesta: <b>C₅H₁₀O₂ (molecular y empírica)</b>.</p></div>
<h4>Cómo completar hidrógenos</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>En el esqueleto C–C=C–C≡C, ¿cuántos H lleva cada carbono y cuál es la fórmula molecular?</b></p><ol class="steps"><li>C1: 1 enlace → 3 H.</li><li>C2: 1 simple + 1 doble = 3 → 1 H.</li><li>C3: 1 doble + 1 simple = 3 → 1 H.</li><li>C4: 1 simple + 1 triple = 4 → 0 H.</li><li>C5: 1 triple = 3 → 1 H.</li><li>Total: 3 + 1 + 1 + 0 + 1 = 6 H → C₅H₆.</li></ol><p>Respuesta: <b>C₅H₆</b> (hibridaciones: sp³, sp², sp², sp, sp).</p></div>
<h4>Fórmula empírica vs. molecular</h4>
<ul><li>Se obtiene la empírica dividiendo todos los subíndices por su máximo común divisor.</li><li>C₂H₂ y C₆H₆ tienen la misma empírica (CH) pero son compuestos distintos.</li><li>Si los subíndices no tienen divisor común (C₂H₆O, C₃H₈), la empírica y la molecular coinciden.</li></ul>
<h4>Ángulos en una misma molécula</h4>
<p>En una molécula grande cada carbono tiene su propia geometría. En el ácido acético (CH₃–COOH) el carbono del CH₃ es sp³ (109,5°) y el del COOH es sp² (120°), porque tiene un doble enlace con el oxígeno.</p>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Se analiza la molécula CH₂=CH–C≡N (acrilonitrilo, usada para fabricar fibras sintéticas). ¿Cuál es la hibridación de los carbonos, de izquierda a derecha?</b></p>
<ol class="steps"><li>CH₂= : unido a 3 átomos (2 H y 1 C) con un doble → sp².</li><li>=CH– : unido a 3 átomos → sp².</li><li>–C≡N : unido a 2 átomos (C y N) con un triple → sp.</li></ol><p>Respuesta: <b>sp², sp², sp</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. La tabla muestra datos de tres enlaces carbono-carbono, P, Q y R:</b></p>
<table class="qtable"><tr><th>Enlace</th><th>Longitud (pm)</th><th>Energía (kJ/mol)</th></tr><tr><td>P</td><td>120</td><td>839</td></tr><tr><td>Q</td><td>154</td><td>348</td></tr><tr><td>R</td><td>134</td><td>614</td></tr></table>
<p><b>¿Cuál(es) es (son) correcta(s)? I. P es un enlace triple. II. Q contiene un enlace π. III. A menor longitud, mayor energía de enlace.</b></p>
<ol class="steps"><li>P es el más corto y energético → triple. I correcta.</li><li>Q es el más largo → simple: solo σ, sin π. II incorrecta.</li><li>Ordenando: 120 → 839; 134 → 614; 154 → 348: la energía baja al aumentar la longitud. III correcta.</li></ol><p>Respuesta: <b>solo I y III</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Una fórmula esqueletal muestra un anillo de 6 vértices con una sola línea doble. ¿Cuál es su fórmula molecular?</b></p>
<ol class="steps"><li>6 vértices → 6 carbonos.</li><li>Los 2 C del doble enlace tienen 3 enlaces dibujados (2 por el doble + 1 simple) → 1 H cada uno.</li><li>Los otros 4 C tienen 2 enlaces dibujados → 2 H cada uno.</li><li>H = 2 · 1 + 4 · 2 = 10 → C₆H₁₀ (ciclohexeno).</li></ol><p>Respuesta: <b>C₆H₁₀</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. ¿Qué representación permite distinguir mejor el etanol del dimetiléter?</b></p><p>A) Fórmula molecular. B) Fórmula empírica. C) Fórmula semidesarrollada. D) Masa molar.</p>
<ol class="steps"><li>Ambos son C₂H₆O: misma molecular, misma empírica y misma masa molar (46 g/mol).</li><li>La semidesarrollada muestra la diferencia: CH₃–CH₂–OH frente a CH₃–O–CH₃.</li></ol><p>Respuesta: <b>C</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. En el 2,2-dimetilbutano, CH₃–C(CH₃)₂–CH₂–CH₃, ¿cuántos carbonos primarios, secundarios, terciarios y cuaternarios hay?</b></p>
<ol class="steps"><li>El C2 está unido a 4 carbonos (C1, C3 y dos metilos) → cuaternario.</li><li>El C3 (CH₂) está unido a C2 y C4 → secundario.</li><li>C1, C4 y los dos metilos están unidos a un solo carbono → 4 primarios.</li><li>Terciarios: ninguno.</li></ol><p>Respuesta: <b>4 primarios, 1 secundario, 0 terciarios, 1 cuaternario</b>.</p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>"El triple enlace es el más largo porque tiene más líneas".</b> Es el más corto y el más fuerte.</li>
<li><b>Asignar una sola hibridación a toda la molécula.</b> Cada carbono tiene la suya.</li>
<li><b>Olvidar que el doble enlace cuenta como 2</b> al completar los 4 enlaces del carbono (y el triple como 3).</li>
<li><b>Contar los π como si fueran enlaces aparte del σ.</b> Un doble enlace es 1 σ + 1 π, no "2 σ".</li>
<li><b>Dibujar los H en la esqueletal o pensar que un vértice es un H.</b> Los vértices son carbonos.</li>
<li><b>Creer que la empírica siempre es distinta de la molecular.</b> En C₃H₈ o C₂H₆O coinciden.</li>
<li><b>Confundir el modelo de esferas y varillas con el compacto.</b> El primero muestra ángulos; el segundo, el volumen que ocupa.</li>
<li><b>Pensar que el carbono del CO₂ es sp³ por estar en una molécula "simple".</b> Tiene dos dobles enlaces: es sp, lineal.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) ¿Cuántos electrones de valencia tiene el carbono y cuántos enlaces forma?</p><details><summary>Ver solución</summary><p>4 electrones de valencia; forma 4 enlaces covalentes.</p></details></li>
<li><p>(Básico) Indica la hibridación y el ángulo: a) CH₄, b) CH₂=CH₂, c) HC≡CH.</p><details><summary>Ver solución</summary><p>a) sp³, 109,5°; b) sp², 120°; c) sp, 180°.</p></details></li>
<li><p>(Básico) Ordena los enlaces C–C, C=C y C≡C de menor a mayor longitud.</p><details><summary>Ver solución</summary><p>C≡C &lt; C=C &lt; C–C.</p></details></li>
<li><p>(Básico) Escribe la fórmula empírica de: a) C₄H₁₀, b) C₆H₁₂, c) C₂H₄O₂.</p><details><summary>Ver solución</summary><p>a) C₂H₅; b) CH₂; c) CH₂O.</p></details></li>
<li><p>(Intermedio) ¿Cuántos enlaces σ y π tiene el eteno, CH₂=CH₂?</p><details><summary>Ver solución</summary><p>4 C–H (4 σ) + C=C (1 σ + 1 π) = 5 σ y 1 π.</p></details></li>
<li><p>(Intermedio) Escribe la fórmula molecular de CH₃–CH=CH–CH₂–OH.</p><details><summary>Ver solución</summary><p>C: 4. H: 3 + 1 + 1 + 2 + 1 = 8. O: 1. C₄H₈O.</p></details></li>
<li><p>(Intermedio) Clasifica la cadena de CH₃–CH₂–NH–CH₃ según si es homogénea o heterogénea, y saturada o insaturada.</p><details><summary>Ver solución</summary><p>Heterogénea (hay un N dentro de la cadena) y saturada (solo enlaces simples).</p></details></li>
<li><p>(Intermedio) Un zigzag de 5 vértices tiene una línea triple entre el vértice 1 y el 2. Escribe su fórmula molecular.</p><details><summary>Ver solución</summary><p>C1: 3 enlaces dibujados → 1 H; C2: 4 → 0 H; C3 y C4: 2 → 2 H cada uno; C5: 1 → 3 H. Total H = 1 + 0 + 4 + 3 = 8 → C₅H₈ (pent-1-ino).</p></details></li>
<li><p>(PAES) ¿Cuál(es) es (son) correcta(s) para la acetona, CH₃–CO–CH₃? I. El carbono central es sp². II. Los carbonos de los extremos son sp³. III. Tiene 2 enlaces π.</p><details><summary>Ver solución</summary><p>I correcta (doble enlace C=O). II correcta. III incorrecta: tiene 1 π (el del C=O). Respuesta: <b>solo I y II</b>.</p></details></li>
<li><p>(PAES) ¿Por qué los alquenos reaccionan con más facilidad que los alcanos, si el doble enlace es más fuerte que el simple?</p><details><summary>Ver solución</summary><p>Porque el doble enlace contiene un enlace π, que por sí solo es más débil que un σ y está más expuesto; es lo primero que se rompe en las reacciones de adición.</p></details></li>
<li><p>(PAES) Butano y 2-metilpropano tienen fórmula C₄H₁₀. ¿Qué representación NO permite diferenciarlos? I. Molecular. II. Semidesarrollada. III. Modelo de esferas y varillas.</p><details><summary>Ver solución</summary><p>Solo la molecular (I) es igual para ambos; las otras muestran la ramificación.</p></details></li>
</ol>`}
]
},
/* ======================= 4. HIDROCARBUROS ======================= */
"qui:hidrocarburos": {
add: [
`<h4>Mapa de los hidrocarburos</h4>
<table class="qtable"><tr><th>Familia</th><th>Enlaces</th><th>Fórmula general</th><th>Ejemplo</th></tr>
<tr><td>Alcanos</td><td>solo simples (saturados)</td><td>CₙH₂ₙ₊₂</td><td>propano C₃H₈</td></tr>
<tr><td>Alquenos</td><td>un doble</td><td>CₙH₂ₙ</td><td>eteno C₂H₄</td></tr>
<tr><td>Alquinos</td><td>un triple</td><td>CₙH₂ₙ₋₂</td><td>etino C₂H₂ (acetileno)</td></tr>
<tr><td>Cicloalcanos</td><td>anillo con simples</td><td>CₙH₂ₙ</td><td>ciclopentano C₅H₁₀</td></tr>
<tr><td>Cicloalquenos</td><td>anillo con un doble</td><td>CₙH₂ₙ₋₂</td><td>ciclohexeno C₆H₁₀</td></tr>
<tr><td>Aromáticos</td><td>anillo bencénico</td><td>—</td><td>benceno C₆H₆, tolueno C₇H₈</td></tr></table>
<p>Los alcanos, alquenos, alquinos y cíclicos no aromáticos se llaman <b>alifáticos</b>.</p>
<h4>Grado de insaturación (contar anillos y enlaces múltiples)</h4>
<p class="key">Insaturaciones = (2n + 2 − H) ÷ 2, con n = número de carbonos</p>
<p>Cada doble enlace o anillo suma 1; cada triple suma 2.</p>
<ul><li>C₅H₁₂: (12 − 12) ÷ 2 = 0 → alcano.</li><li>C₅H₁₀: (12 − 10) ÷ 2 = 1 → un doble enlace <b>o</b> un anillo.</li><li>C₅H₈: (12 − 8) ÷ 2 = 2 → un triple, dos dobles, o un anillo y un doble.</li><li>C₆H₆: (14 − 6) ÷ 2 = 4 → benceno: un anillo y tres dobles.</li></ul>
<h4>El benceno</h4>
<p>Anillo plano de 6 carbonos, todos sp², con enlaces dobles y simples alternados. En realidad los electrones π están repartidos por todo el anillo (por eso a veces se dibuja un círculo dentro del hexágono) y los 6 enlaces C–C miden lo mismo. Esto lo hace muy estable.</p>`,
`<h4>Prefijos y alcanos lineales</h4>
<table class="qtable"><tr><th>n</th><th>Prefijo</th><th>Alcano</th><th>Fórmula</th></tr>
<tr><td>1</td><td>met-</td><td>metano</td><td>CH₄</td></tr><tr><td>2</td><td>et-</td><td>etano</td><td>C₂H₆</td></tr><tr><td>3</td><td>prop-</td><td>propano</td><td>C₃H₈</td></tr><tr><td>4</td><td>but-</td><td>butano</td><td>C₄H₁₀</td></tr><tr><td>5</td><td>pent-</td><td>pentano</td><td>C₅H₁₂</td></tr><tr><td>6</td><td>hex-</td><td>hexano</td><td>C₆H₁₄</td></tr><tr><td>7</td><td>hept-</td><td>heptano</td><td>C₇H₁₆</td></tr><tr><td>8</td><td>oct-</td><td>octano</td><td>C₈H₁₈</td></tr><tr><td>9</td><td>non-</td><td>nonano</td><td>C₉H₂₀</td></tr><tr><td>10</td><td>dec-</td><td>decano</td><td>C₁₀H₂₂</td></tr></table>
<h4>Ramificaciones (radicales alquilo)</h4>
<p>Se nombran cambiando -ano por <b>-il</b> (o -ilo): metil (–CH₃), etil (–CH₂–CH₃), propil (–CH₂–CH₂–CH₃), isopropil (–CH(CH₃)₂). Un anillo de benceno como ramificación se llama <b>fenil</b>.</p>`,
`<h4>Reglas completas de nomenclatura IUPAC</h4>
<ol><li><b>Cadena principal:</b> la más larga. Si hay doble o triple, debe contenerlo. Si dos cadenas empatan en largo, elige la que tenga más ramificaciones.</li><li><b>Numeración:</b> desde el extremo que dé el número más bajo al enlace múltiple; si no hay, a la primera ramificación.</li><li><b>Varias ramificaciones iguales:</b> di-, tri-, tetra- (2,3-dimetil…). Cada una lleva su número, aunque se repita (2,2-dimetil).</li><li><b>Distintas ramificaciones:</b> en orden alfabético (etil antes que metil); los prefijos di- y tri- no cuentan para el orden.</li><li><b>Puntuación:</b> comas entre números y guiones entre número y palabra.</li><li>Dos dobles enlaces: -dieno (buta-1,3-dieno, CH₂=CH–CH=CH₂).</li></ol>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Nombra CH₃–CH(CH₃)–CH(CH₂–CH₃)–CH₂–CH₃.</b></p><ol class="steps"><li>Cadena más larga: 5 carbonos (pentano).</li><li>Desde la izquierda las ramas quedan en 2 (metil) y 3 (etil): {2, 3}. Desde la derecha, en 3 y 4. Gana la izquierda.</li><li>Orden alfabético: etil antes que metil.</li></ol><p>Respuesta: <b>3-etil-2-metilpentano</b>.</p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Nombra CH₃–C(CH₃)=CH–CH₃.</b></p><ol class="steps"><li>Cadena: 4 C con el doble enlace → buteno.</li><li>Desde ambos lados el doble queda en la posición 2: empate. Desempata la ramificación: desde la izquierda el metil queda en 2 (desde la derecha, en 3).</li></ol><p>Respuesta: <b>2-metilbut-2-eno</b>.</p></div>
<p>Nombres en anillos: metilciclohexano (no necesita número si hay una sola rama). En el benceno: metilbenceno (tolueno), 1,2-dimetilbenceno.</p>
<p class="key"><b>Ojo:</b> también verás la forma antigua con el número delante (2-buteno, 1-propino). La PAES acepta nombres comunes o IUPAC; reconoce ambos.</p>`
],
nuevas: [
{t:"Materia completa: propiedades, reacciones y usos de los hidrocarburos", body:`
<h4>Propiedades físicas</h4>
<ul><li>Son <b>apolares</b>: no se disuelven en agua, pero sí entre ellos (la bencina disuelve grasa).</li><li>Son <b>menos densos que el agua</b>: flotan (manchas de petróleo en el mar).</li><li>Su punto de ebullición <b>aumenta</b> con el número de carbonos, porque las moléculas más grandes se atraen más.</li><li>Con igual número de carbonos, el isómero <b>más ramificado</b> hierve a menor temperatura (es más "compacto" y se atrae menos).</li></ul>
<table class="qtable"><tr><th>Alcano</th><th>PE aprox. (°C)</th><th>Estado a 25 °C</th></tr>
<tr><td>Metano</td><td>−162</td><td>gas</td></tr><tr><td>Etano</td><td>−89</td><td>gas</td></tr><tr><td>Propano</td><td>−42</td><td>gas</td></tr><tr><td>Butano</td><td>−1</td><td>gas</td></tr><tr><td>Pentano</td><td>36</td><td>líquido</td></tr><tr><td>Hexano</td><td>69</td><td>líquido</td></tr><tr><td>Octano</td><td>126</td><td>líquido</td></tr></table>
<p>En general, los alcanos de 1 a 4 carbonos son gases, los medianos son líquidos y los de cadenas largas (como los de la parafina de las velas) son sólidos.</p>
<h4>Combustión</h4>
<p>Todos los hidrocarburos arden con oxígeno. Si la combustión es completa, producen CO₂ y H₂O y liberan energía:</p>
<ul><li>CH₄ + 2 O₂ → CO₂ + 2 H₂O</li><li>C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O</li></ul>
<p>Con poco oxígeno la combustión es <b>incompleta</b>: se forma monóxido de carbono (CO, gas tóxico) y hollín (C). Por eso los calefactores necesitan ventilación.</p>
<h4>Reactividad según el tipo</h4>
<ul><li><b>Alcanos:</b> poco reactivos (solo enlaces σ). Reaccionan por combustión o sustitución con halógenos.</li><li><b>Alquenos y alquinos:</b> más reactivos: el enlace π se rompe y se <b>adicionan</b> átomos. Ejemplo: CH₂=CH₂ + H₂ → CH₃–CH₃ (hidrogenación). Con muchos eteno unidos se forma el polietileno (plástico de las bolsas).</li><li><b>Aromáticos:</b> muy estables; prefieren reacciones de sustitución que conservan el anillo.</li></ul>
<h4>Usos</h4>
<table class="qtable"><tr><th>Compuesto</th><th>Uso</th></tr>
<tr><td>Metano</td><td>gas natural (cocina, calefacción, centrales)</td></tr>
<tr><td>Propano y butano</td><td>gas licuado de los balones y encendedores</td></tr>
<tr><td>Octano y similares</td><td>bencina</td></tr>
<tr><td>Eteno (etileno)</td><td>fabricación de polietileno; maduración de frutas</td></tr>
<tr><td>Etino (acetileno)</td><td>soldadura (llama muy caliente)</td></tr>
<tr><td>Benceno, tolueno</td><td>disolventes y materia prima industrial</td></tr></table>
<h4>De nombre a fórmula</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Escribe la fórmula de 4-metilpent-2-ino y su fórmula molecular.</b></p><ol class="steps"><li>Pent → 5 C en la cadena; -2-ino → triple entre C2 y C3.</li><li>CH₃–C≡C–CH(CH₃)–CH₃ (metil en el C4).</li><li>C: 5 + 1 = 6. H: 3 + 0 + 0 + 1 + 3 + 3 = 10.</li><li>Comprueba: alquino de 6 C → C₆H₁₀ (2 · 6 − 2 = 10) ✓.</li></ol><p>Respuesta: <b>C₆H₁₀</b>.</p></div>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un laboratorio recibe tres hidrocarburos de cadena abierta, cada uno con <i>a lo más un</i> enlace múltiple: C₇H₁₆, C₇H₁₄ y C₇H₁₂. ¿Cuál(es) es (son) correcta(s)? I. C₇H₁₆ es un alcano. II. C₇H₁₄ tiene un doble enlace. III. C₇H₁₂ tiene un triple enlace.</b></p>
<ol class="steps"><li>Alcano de 7 C: 2 · 7 + 2 = 16 H → C₇H₁₆ es heptano. I correcta.</li><li>C₇H₁₄: faltan 2 H (1 insaturación) y la cadena es abierta, así que no es un anillo → un doble enlace. II correcta.</li><li>C₇H₁₂: faltan 4 H (2 insaturaciones). Con un solo enlace múltiple, tiene que ser un triple. III correcta.</li><li>Fíjate en las condiciones: si no dijeran "abierta" ni "a lo más un enlace múltiple", C₇H₁₄ podría ser un cicloalcano y C₇H₁₂ un dieno.</li></ol><p>Respuesta: <b>I, II y III</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. ¿Cuál es el nombre correcto de CH₂=CH–CH(CH₃)–CH₂–CH₃?</b></p><p>A) 3-metilpent-1-eno. B) 3-metilpent-4-eno. C) 2-etilbut-3-eno. D) 3-metilpentano.</p>
<ol class="steps"><li>Cadena más larga con el doble: 5 C → penteno.</li><li>Numera desde el doble: C1=C2, metil en C3.</li><li>B numera desde el lado equivocado; C no usa la cadena más larga; D ignora el doble enlace.</li></ol><p>Respuesta: <b>A</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. La tabla muestra los puntos de ebullición de tres isómeros de C₅H₁₂:</b></p>
<table class="qtable"><tr><th>Isómero</th><th>Estructura</th><th>PE (°C)</th></tr><tr><td>pentano</td><td>lineal</td><td>36</td></tr><tr><td>2-metilbutano</td><td>una rama</td><td>28</td></tr><tr><td>2,2-dimetilpropano</td><td>dos ramas</td><td>10</td></tr></table>
<p><b>¿Qué conclusión es coherente con los datos?</b></p>
<ol class="steps"><li>Los tres tienen la misma masa molar (72 g/mol), así que la masa no explica la diferencia.</li><li>A más ramificación, menor PE.</li><li>No se puede concluir nada sobre otras familias ni sobre la densidad con estos datos.</li></ol><p>Respuesta: <b>Entre isómeros de igual masa molar, el punto de ebullición disminuye al aumentar la ramificación.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un compuesto C₆H₁₂ no reacciona con hidrógeno (no adiciona H₂). ¿Qué tipo de compuesto es más probable?</b></p>
<ol class="steps"><li>C₆H₁₂ tiene 1 insaturación: un doble enlace o un anillo.</li><li>Si tuviera doble enlace, adicionaría H₂ con facilidad.</li><li>Como no reacciona, la insaturación es un anillo.</li></ol><p>Respuesta: <b>Un cicloalcano (por ejemplo, ciclohexano).</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. ¿Cuántos moles de O₂ se necesitan para la combustión completa de 1 mol de butano, C₄H₁₀?</b></p>
<ol class="steps"><li>C₄H₁₀ + O₂ → 4 CO₂ + 5 H₂O (4 C y 10 H).</li><li>O a la derecha: 4 · 2 + 5 = 13 átomos → 13/2 O₂.</li><li>Ecuación entera: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.</li></ol><p>Respuesta: <b>6,5 mol de O₂ por mol de butano.</b></p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>No incluir el doble enlace en la cadena principal.</b> Aunque haya una cadena más larga sin él, la principal debe contenerlo.</li>
<li><b>Numerar para favorecer a la rama y no al enlace múltiple.</b> El enlace múltiple manda.</li>
<li><b>Confundir alqueno con cicloalcano.</b> Ambos son CₙH₂ₙ.</li>
<li><b>Ordenar ramas por número y no por alfabeto.</b> "2-metil-3-etil" está mal: es 3-etil-2-metil.</li>
<li><b>Llamar "1-metil…" a una rama en el extremo.</b> Un metil en el C1 alarga la cadena: ya no es rama.</li>
<li><b>Escribir "dimetil" con una sola posición.</b> Debe ser 2,2-dimetil o 2,3-dimetil.</li>
<li><b>Creer que los hidrocarburos se disuelven en agua.</b> Son apolares.</li>
<li><b>Pensar que más ramificado hierve más alto.</b> Es al revés (con igual número de C).</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) Escribe la fórmula molecular de: a) heptano, b) hexeno, c) butino.</p><details><summary>Ver solución</summary><p>a) C₇H₁₆; b) C₆H₁₂; c) C₄H₆.</p></details></li>
<li><p>(Básico) Clasifica: C₈H₁₈, C₃H₄ (abierto), C₂H₄.</p><details><summary>Ver solución</summary><p>C₈H₁₈ alcano (octano); C₃H₄ alquino (propino); C₂H₄ alqueno (eteno).</p></details></li>
<li><p>(Básico) Nombra CH₃–CH₂–CH₂–CH₂–CH₂–CH₃.</p><details><summary>Ver solución</summary><p>6 C, solo simples: hexano.</p></details></li>
<li><p>(Intermedio) Nombra CH₃–CH₂–C≡C–CH₃.</p><details><summary>Ver solución</summary><p>5 C con el triple; numerando desde la derecha el triple queda en 2: pent-2-ino.</p></details></li>
<li><p>(Intermedio) Nombra CH₃–CH(CH₃)–CH(CH₃)–CH₃.</p><details><summary>Ver solución</summary><p>Cadena de 4 C con metilos en 2 y 3: 2,3-dimetilbutano.</p></details></li>
<li><p>(Intermedio) Escribe la semidesarrollada de 3-metilhex-1-eno y su fórmula molecular.</p><details><summary>Ver solución</summary><p>CH₂=CH–CH(CH₃)–CH₂–CH₂–CH₃. C₇H₁₄.</p></details></li>
<li><p>(Intermedio) Calcula las insaturaciones de C₄H₆ y propone dos estructuras posibles.</p><details><summary>Ver solución</summary><p>(10 − 6) ÷ 2 = 2. Por ejemplo but-1-ino (HC≡C–CH₂–CH₃) o buta-1,3-dieno (CH₂=CH–CH=CH₂). También ciclobuteno.</p></details></li>
<li><p>(Intermedio) Balancea la combustión completa del etano.</p><details><summary>Ver solución</summary><p>2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O. Revisión: 4 C, 12 H, 14 O a cada lado.</p></details></li>
<li><p>(PAES) Un estudiante nombra un compuesto como "2-etilbutano". ¿Por qué está mal y cuál es el nombre correcto?</p><details><summary>Ver solución</summary><p>Si hay un etilo en el C2 de un butano, la cadena más larga tiene 5 C: CH₃–CH(CH₂CH₃)–CH₂–CH₃ es en realidad 3-metilpentano.</p></details></li>
<li><p>(PAES) ¿Cuál(es) es (son) correcta(s)? I. El propano es gas a 25 °C. II. El octano hierve a mayor temperatura que el pentano. III. El hexano se mezcla bien con agua.</p><details><summary>Ver solución</summary><p>I correcta (PE −42 °C). II correcta (más carbonos). III incorrecta (apolar). Respuesta: <b>solo I y II</b>.</p></details></li>
<li><p>(PAES) ¿Por qué un calefactor a gas en una pieza cerrada puede ser peligroso?</p><details><summary>Ver solución</summary><p>Al faltar oxígeno la combustión es incompleta y se forma monóxido de carbono (CO), gas tóxico, incoloro e inodoro.</p></details></li>
</ol>`}
]
},

/* ======================= 5. GRUPOS FUNCIONALES ======================= */
"qui:funcionales": {
add: [
`<h4>Grupos con oxígeno: fórmula, nombre y usos</h4>
<table class="qtable"><tr><th>Función</th><th>Fórmula general</th><th>Nombre IUPAC</th><th>Ejemplo y uso</th></tr>
<tr><td>Alcohol</td><td>R–OH</td><td>-ol</td><td>etanol (bebidas, alcohol gel); propan-2-ol (alcohol isopropílico, limpieza); metanol (tóxico)</td></tr>
<tr><td>Fenol</td><td>Ar–OH (OH en un anillo bencénico)</td><td>fenol</td><td>antisépticos, resinas</td></tr>
<tr><td>Éter</td><td>R–O–R'</td><td>"R R' éter" o alcoxialcano</td><td>dietiléter (antiguo anestésico)</td></tr>
<tr><td>Aldehído</td><td>R–CHO</td><td>-al</td><td>metanal (formalina); etanal</td></tr>
<tr><td>Cetona</td><td>R–CO–R'</td><td>-ona</td><td>propanona (acetona)</td></tr>
<tr><td>Ácido carboxílico</td><td>R–COOH</td><td>ácido -oico</td><td>ácido metanoico (fórmico, de las hormigas); ácido etanoico (acético, vinagre)</td></tr>
<tr><td>Éster</td><td>R–COO–R'</td><td>-ato de -ilo</td><td>etanoato de etilo (disolvente); aromas de frutas</td></tr>
<tr><td>Anhídrido</td><td>R–CO–O–CO–R'</td><td>anhídrido -oico</td><td>anhídrido acético (se usa para fabricar la aspirina)</td></tr></table>
<h4>Alcoholes primarios, secundarios y terciarios</h4>
<p>Depende del carbono que lleva el –OH: si ese carbono está unido a 1, 2 o 3 carbonos. Etanol: primario. Propan-2-ol, CH₃–CH(OH)–CH₃: secundario. 2-metilpropan-2-ol: terciario.</p>
<h4>Cómo se nombra un éster</h4>
<p>Un éster se forma de un ácido y un alcohol (esterificación): ácido + alcohol → éster + agua.</p>
<p>CH₃–COOH + HO–CH₂–CH₃ → CH₃–COO–CH₂–CH₃ + H₂O</p>
<p>El nombre toma la parte del ácido terminada en <b>-ato</b> y la del alcohol terminada en <b>-ilo</b>: ácido etanoico + etanol → <b>etanoato de etilo</b>. El acetato de isoamilo (de un ácido de 2 C y un alcohol de 5 C ramificado) huele a plátano.</p>
<p class="key"><b>Ojo:</b> en R–COO–R', la parte unida al C=O viene del ácido y se nombra primero; la unida al O simple viene del alcohol. CH₃–COO–CH₃ es etanoato de metilo; H–COO–CH₂–CH₃ es metanoato de etilo.</p>`,
`<h4>Grupos con nitrógeno, azufre y halógenos</h4>
<table class="qtable"><tr><th>Función</th><th>Fórmula</th><th>Nombre</th><th>Ejemplo y uso</th></tr>
<tr><td>Amina</td><td>R–NH₂, R–NH–R', R₃N</td><td>-amina</td><td>metilamina; la trimetilamina da olor a pescado</td></tr>
<tr><td>Amida</td><td>R–CO–NH₂</td><td>-amida</td><td>etanamida; la urea es una diamida; enlace peptídico de las proteínas</td></tr>
<tr><td>Nitrilo</td><td>R–C≡N</td><td>-nitrilo</td><td>etanonitrilo (acetonitrilo, disolvente)</td></tr>
<tr><td>Tiol</td><td>R–SH</td><td>-tiol</td><td>se agregan al gas de cocina para darle olor y detectar fugas</td></tr>
<tr><td>Sulfuro</td><td>R–S–R'</td><td>"R R' sulfuro"</td><td>dimetilsulfuro (olor del mar, de algunas verduras cocidas)</td></tr>
<tr><td>Haluro</td><td>R–X (F, Cl, Br, I)</td><td>prefijo cloro-, bromo-…</td><td>triclorometano (cloroformo); los CFC dañan la capa de ozono</td></tr></table>
<h4>Aminas primarias, secundarias y terciarias</h4>
<p>Aquí se cuenta cuántos carbonos están unidos al <b>nitrógeno</b>: CH₃–NH₂ (primaria), CH₃–NH–CH₃ (secundaria), (CH₃)₃N (terciaria).</p>
<p class="key"><b>Ojo:</b> en los nitrilos el carbono del –C≡N se cuenta en la cadena. CH₃–C≡N tiene 2 C: etanonitrilo. CH₃–CH₂–C≡N es propanonitrilo.</p>`,
`<h4>Clave para reconocer cualquier grupo</h4>
<table class="qtable"><tr><th>Si ves…</th><th>Es…</th></tr>
<tr><td>–OH en un C con solo enlaces simples</td><td>alcohol</td></tr>
<tr><td>–OH en un anillo bencénico</td><td>fenol</td></tr>
<tr><td>C–O–C sin C=O</td><td>éter</td></tr>
<tr><td>C=O en el extremo, con un H (–CHO)</td><td>aldehído</td></tr>
<tr><td>C=O entre dos carbonos</td><td>cetona</td></tr>
<tr><td>C=O con –OH en el mismo C (–COOH)</td><td>ácido carboxílico</td></tr>
<tr><td>C=O con –O–C en el mismo C (–COO–R)</td><td>éster</td></tr>
<tr><td>dos C=O unidos por un O</td><td>anhídrido</td></tr>
<tr><td>N unido a C (sin C=O al lado)</td><td>amina</td></tr>
<tr><td>C=O unido a N (–CONH₂)</td><td>amida</td></tr>
<tr><td>–C≡N</td><td>nitrilo</td></tr></table>
<h4>Moléculas con varios grupos (polifuncionales)</h4>
<ul><li><b>Ácido láctico</b> (músculos, yogur): CH₃–CH(OH)–COOH → alcohol + ácido carboxílico.</li><li><b>Glucosa</b> (forma abierta): un aldehído y cinco –OH.</li><li><b>Aspirina:</b> éster + ácido carboxílico + anillo aromático.</li><li><b>Paracetamol:</b> fenol + amida.</li><li><b>Aminoácidos:</b> amina + ácido carboxílico.</li></ul>
<p>Cuando hay varios grupos, el nombre lo da el de mayor prioridad (el resto va como prefijo). Orden aproximado: ácido &gt; anhídrido &gt; éster &gt; amida &gt; nitrilo &gt; aldehído &gt; cetona &gt; alcohol &gt; amina. Por eso el ácido láctico se llama ácido 2-hidroxipropanoico.</p>`
],
nuevas: [
{t:"Materia completa: nomenclatura y propiedades de los grupos funcionales", body:`
<h4>Nombrar con el grupo funcional</h4>
<ol><li>La cadena principal debe contener el grupo funcional.</li><li>Se numera para que el grupo tenga el número más bajo. En aldehídos y ácidos el carbono del grupo es siempre el 1 (no se escribe el número).</li><li>Se cambia la terminación del alcano por la del grupo.</li></ol>
<table class="qtable"><tr><th>Fórmula</th><th>Nombre IUPAC</th><th>Nombre común</th></tr>
<tr><td>CH₃–OH</td><td>metanol</td><td>alcohol metílico</td></tr>
<tr><td>CH₃–CH₂–CH₂–OH</td><td>propan-1-ol</td><td>alcohol propílico</td></tr>
<tr><td>H–CHO</td><td>metanal</td><td>formaldehído</td></tr>
<tr><td>CH₃–CHO</td><td>etanal</td><td>acetaldehído</td></tr>
<tr><td>CH₃–CO–CH₂–CH₃</td><td>butanona</td><td>metil etil cetona</td></tr>
<tr><td>CH₃–CH₂–COOH</td><td>ácido propanoico</td><td>ácido propiónico</td></tr>
<tr><td>CH₃–O–CH₂–CH₃</td><td>metoxietano</td><td>etil metil éter</td></tr>
<tr><td>CH₃–CH₂–NH₂</td><td>etanamina</td><td>etilamina</td></tr>
<tr><td>CH₃–CONH₂</td><td>etanamida</td><td>acetamida</td></tr>
<tr><td>CH₃–CH₂–Cl</td><td>cloroetano</td><td>cloruro de etilo</td></tr></table>
<h4>Propiedades: el –OH y los puentes de hidrógeno</h4>
<ul><li>Alcoholes, ácidos carboxílicos y aminas primarias forman <b>puentes de hidrógeno</b> entre sus moléculas: hierven a temperaturas más altas que hidrocarburos o éteres de masa parecida.</li><li>Ejemplo: etanol y dimetiléter tienen la misma fórmula (C₂H₆O). El etanol hierve a 78 °C y el dimetiléter a −24 °C: la diferencia la explica el –OH.</li><li>Los de cadena corta (metanol, etanol, ácido acético, acetona) se mezclan con agua. Al alargar la cadena (parte apolar) disminuye la solubilidad.</li><li>Los ácidos carboxílicos son <b>ácidos</b> (liberan H⁺); las aminas son <b>básicas</b>.</li><li>Los ésteres y aldehídos de cadena corta suelen tener olores intensos (aromas y saborizantes).</li></ul>
<h4>Reacciones que conviene reconocer</h4>
<ul><li><b>Esterificación:</b> ácido + alcohol → éster + agua.</li><li><b>Oxidación de alcoholes:</b> un alcohol primario puede oxidarse a aldehído y luego a ácido (el vino que se avinagra: etanol → ácido acético). Un secundario se oxida a cetona.</li><li><b>Formación de amidas:</b> ácido + amina → amida + agua (así se unen los aminoácidos en las proteínas).</li></ul>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. El ácido láctico, CH₃–CH(OH)–COOH, se acumula en los músculos durante el ejercicio intenso. ¿Qué grupos funcionales tiene?</b></p>
<ol class="steps"><li>–OH en un carbono con enlaces simples → alcohol (secundario).</li><li>–COOH → ácido carboxílico.</li><li>No hay C=O sin OH en el mismo C, así que no hay cetona ni aldehído.</li></ol><p>Respuesta: <b>alcohol y ácido carboxílico</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Para fabricar un saborizante, se hace reaccionar ácido etanoico con propan-1-ol. ¿Qué producto se obtiene?</b></p>
<ol class="steps"><li>Ácido + alcohol → éster + agua.</li><li>Parte del ácido: etanoato. Parte del alcohol (3 C): propilo.</li><li>Fórmula: CH₃–COO–CH₂–CH₂–CH₃.</li></ol><p>Respuesta: <b>etanoato de propilo y agua</b> (aroma parecido a pera).</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Observa los datos:</b></p>
<table class="qtable"><tr><th>Compuesto</th><th>Fórmula</th><th>Masa molar (g/mol)</th><th>PE (°C)</th></tr><tr><td>propano</td><td>CH₃–CH₂–CH₃</td><td>44</td><td>−42</td></tr><tr><td>dimetiléter</td><td>CH₃–O–CH₃</td><td>46</td><td>−24</td></tr><tr><td>etanol</td><td>CH₃–CH₂–OH</td><td>46</td><td>78</td></tr></table>
<p><b>¿Cuál(es) es (son) correcta(s)? I. La masa molar explica la gran diferencia entre el éter y el etanol. II. El grupo –OH aumenta el punto de ebullición. III. El etanol y el dimetiléter son isómeros.</b></p>
<ol class="steps"><li>Éter y etanol tienen la misma masa molar (46): I es incorrecta.</li><li>El etanol (con –OH) hierve mucho más alto: II es correcta (puentes de hidrógeno).</li><li>Ambos son C₂H₆O con distinta estructura: III es correcta.</li></ol><p>Respuesta: <b>solo II y III</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. ¿Cuál de los siguientes compuestos es una amida?</b></p><p>A) CH₃–CH₂–NH₂. B) CH₃–CO–NH₂. C) CH₃–C≡N. D) CH₃–NH–CH₃.</p>
<ol class="steps"><li>A y D: N unido solo a carbonos sin C=O → aminas (primaria y secundaria).</li><li>C: –C≡N → nitrilo.</li><li>B: C=O unido a NH₂ → amida (etanamida).</li></ol><p>Respuesta: <b>B</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Una botella de vino abierta se avinagra con el tiempo. ¿Qué cambio de grupo funcional ocurre?</b></p>
<ol class="steps"><li>El vino contiene etanol (alcohol primario).</li><li>Bacterias, con oxígeno del aire, lo oxidan a ácido etanoico.</li><li>El vinagre es una disolución de ácido acético.</li></ol><p>Respuesta: <b>alcohol → ácido carboxílico</b> (etanol → ácido acético).</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>6. El paracetamol contiene un –OH unido a un anillo de benceno y un grupo –NH–CO–CH₃. ¿Qué funciones tiene?</b></p>
<ol class="steps"><li>–OH en el anillo aromático → fenol (no alcohol).</li><li>N unido a un C=O → amida.</li></ol><p>Respuesta: <b>fenol y amida</b>.</p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Ver un –OH y decir "alcohol" siempre.</b> Si está en –COOH es ácido; si está en un anillo bencénico es fenol.</li>
<li><b>Confundir éter (R–O–R') con éster (R–COO–R').</b> El éster tiene un C=O.</li>
<li><b>Confundir amina con amida.</b> La amida tiene un C=O junto al N.</li>
<li><b>Nombrar el éster al revés.</b> Primero la parte del ácido (-ato), después la del alcohol (-ilo).</li>
<li><b>Aldehído vs. cetona.</b> –CHO va al final de la cadena; C=O entre dos carbonos es cetona. Una "cetona de 2 C" no existe.</li>
<li><b>No contar el C del grupo</b> en ácidos, aldehídos y nitrilos: CH₃–COOH tiene 2 C (etanoico), no 1.</li>
<li><b>Creer que todos los compuestos orgánicos son insolubles en agua.</b> Los alcoholes, ácidos y cetonas pequeños se disuelven bien.</li>
<li><b>Primario/secundario en alcoholes y aminas:</b> en alcoholes se mira el carbono del –OH; en aminas, cuántos carbonos tiene el N.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) Identifica la función: a) CH₃–CH₂–CHO, b) CH₃–O–CH₃, c) CH₃–COOH, d) CH₃–NH₂.</p><details><summary>Ver solución</summary><p>a) aldehído (propanal); b) éter; c) ácido carboxílico; d) amina.</p></details></li>
<li><p>(Básico) ¿Qué terminación usa cada función? alcohol, cetona, aldehído, éster.</p><details><summary>Ver solución</summary><p>-ol, -ona, -al, -ato de -ilo.</p></details></li>
<li><p>(Básico) Nombra CH₃–CH₂–CH₂–CH₂–OH.</p><details><summary>Ver solución</summary><p>Butan-1-ol.</p></details></li>
<li><p>(Intermedio) Nombra CH₃–CO–CH₂–CH₂–CH₃.</p><details><summary>Ver solución</summary><p>5 C con el C=O en el carbono 2: pentan-2-ona.</p></details></li>
<li><p>(Intermedio) Escribe la fórmula del metanoato de metilo.</p><details><summary>Ver solución</summary><p>H–COO–CH₃ (ácido metanoico + metanol).</p></details></li>
<li><p>(Intermedio) ¿Qué alcohol y qué ácido forman el butanoato de etilo?</p><details><summary>Ver solución</summary><p>Ácido butanoico y etanol. Fórmula: CH₃–CH₂–CH₂–COO–CH₂–CH₃.</p></details></li>
<li><p>(Intermedio) Clasifica como primario, secundario o terciario: a) CH₃–CH(OH)–CH₃, b) (CH₃)₂NH, c) (CH₃)₃C–OH.</p><details><summary>Ver solución</summary><p>a) alcohol secundario; b) amina secundaria; c) alcohol terciario.</p></details></li>
<li><p>(Intermedio) Nombra CH₃–CH₂–C≡N y CH₃–CH₂–CONH₂.</p><details><summary>Ver solución</summary><p>Propanonitrilo y propanamida (ambos de 3 C, contando el C del grupo).</p></details></li>
<li><p>(PAES) ¿Cuál(es) es (son) correcta(s) sobre la propanona? I. Es una cetona. II. Es isómera del propanal. III. Tiene un grupo –OH.</p><details><summary>Ver solución</summary><p>I correcta. II correcta: ambas son C₃H₆O. III incorrecta. Respuesta: <b>solo I y II</b>.</p></details></li>
<li><p>(PAES) ¿Por qué el ácido propanoico (PE ≈ 141 °C) hierve a una temperatura mucho más alta que el butano (PE ≈ −1 °C)?</p><details><summary>Ver solución</summary><p>El ácido forma puentes de hidrógeno entre sus moléculas por el –COOH; el butano es apolar y solo tiene atracciones débiles. Además el ácido tiene mayor masa molar (74 frente a 58 g/mol).</p></details></li>
<li><p>(PAES) Un aminoácido simple es H₂N–CH₂–COOH (glicina). Al unirse dos glicinas, ¿qué grupo funcional se forma entre ellas?</p><details><summary>Ver solución</summary><p>El –COOH de una reacciona con el –NH₂ de la otra liberando agua: se forma un enlace de tipo amida (enlace peptídico).</p></details></li>
</ol>`}
]
},

/* ======================= 6. LEYES PONDERALES Y BALANCE ======================= */
"qui:leyes": {
add: [
`<h4>Sistema abierto y sistema cerrado</h4>
<p>La ley de conservación de la masa se cumple siempre, pero <b>solo se ve en la balanza si el sistema es cerrado</b>.</p>
<table class="qtable"><tr><th>Situación</th><th>Qué marca la balanza (sistema abierto)</th><th>Explicación</th></tr>
<tr><td>Quemar papel o leña</td><td>la masa baja</td><td>el CO₂ y el vapor de agua se escapan al aire</td></tr>
<tr><td>Oxidar lana de acero o quemar magnesio</td><td>la masa sube</td><td>se incorpora oxígeno del aire, que no se pesó al inicio</td></tr>
<tr><td>Vinagre + bicarbonato en un vaso</td><td>la masa baja</td><td>se escapa CO₂</td></tr>
<tr><td>Lo mismo en una botella con un globo</td><td>la masa no cambia</td><td>el gas queda atrapado</td></tr></table>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se queman 4,8 g de magnesio y se obtienen 8,0 g de óxido de magnesio. ¿Cuánto oxígeno reaccionó?</b></p><ol class="steps"><li>Masa de reactivos = masa de productos: 4,8 + m(O₂) = 8,0.</li><li>m(O₂) = 8,0 − 4,8 = 3,2 g.</li></ol><p>Respuesta: <b>3,2 g</b>.</p></div>
<p class="key"><b>Ojo:</b> lo que se conserva es la masa y el número de átomos de cada elemento. NO se conserva necesariamente el número de moléculas ni el volumen (en N₂ + 3 H₂ → 2 NH₃ hay 4 moléculas antes y 2 después).</p>`,
`<h4>Proporciones definidas (Proust) con exceso</h4>
<p>Si un compuesto tiene sus elementos en proporción fija, al mezclar cantidades que no respetan esa proporción, <b>un elemento sobra</b>.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>En el óxido de calcio (CaO) la proporción en masa es 5 g de Ca por cada 2 g de O. Se mezclan 20 g de Ca con 10 g de O. ¿Cuánto CaO se forma y qué sobra?</b></p><ol class="steps"><li>20 g de Ca necesitan 20 · 2 ÷ 5 = 8 g de O.</li><li>Hay 10 g de O: alcanzan y sobran 10 − 8 = 2 g de O.</li><li>CaO formado: 20 + 8 = 28 g.</li></ol><p>Respuesta: <b>28 g de CaO y sobran 2 g de oxígeno</b>.</p></div>
<p>La proporción se puede sacar de las masas atómicas: en CaO hay 40 g de Ca por 16 g de O, y 40 : 16 = 5 : 2.</p>
<h4>Proporciones múltiples (Dalton) con más ejemplos</h4>
<table class="qtable"><tr><th>Óxido</th><th>g de O por cada 14 g de N</th><th>Razón</th></tr>
<tr><td>N₂O</td><td>8</td><td>1</td></tr><tr><td>NO</td><td>16</td><td>2</td></tr><tr><td>NO₂</td><td>32</td><td>4</td></tr></table>
<p>Las masas de oxígeno que se combinan con la misma masa de nitrógeno están en razón 1 : 2 : 4, números enteros y pequeños.</p>
<p class="key"><b>Ojo:</b> Proust habla de <b>un</b> compuesto (proporción fija). Dalton compara <b>dos o más</b> compuestos de los mismos elementos (razones enteras).</p>`,
`<h4>Partes de una ecuación química</h4>
<p>2 H₂(g) + O₂(g) → 2 H₂O(l)</p>
<ul><li><b>Reactantes</b> (izquierda) y <b>productos</b> (derecha), separados por la flecha.</li><li><b>Coeficientes</b> (números grandes): cuántas moléculas o moles. <b>Subíndices</b> (números pequeños): cuántos átomos hay en cada molécula.</li><li>Estados: (s) sólido, (l) líquido, (g) gas, (ac) disuelto en agua.</li><li>Sobre la flecha puede ir una condición: calor (Δ), luz o un catalizador.</li></ul>
<h4>Más ejemplos de balanceo por tanteo</h4>
<ul>
<li>C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O (C: 3 = 3; H: 8 = 8; O: 10 = 6 + 4).</li>
<li>Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂ (Fe: 2 = 2; C: 3 = 3; O: 3 + 3 = 6 = 6).</li>
<li>2 Al + 6 HCl → 2 AlCl₃ + 3 H₂ (Al: 2; H: 6; Cl: 6).</li>
<li>Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O (con paréntesis: el subíndice 2 multiplica al O y al H).</li>
<li>C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O (O: 1 + 6 = 7 = 4 + 3).</li>
</ul>
<p class="key">Truco para combustiones: balancea C, luego H y al final O. Si el O te da impar, multiplica toda la ecuación por 2.</p>`
],
nuevas: [
{t:"Materia completa: reacciones químicas y método algebraico", body:`
<h4>Evidencias de una reacción química</h4>
<ul><li>Desprendimiento de gas (burbujas).</li><li>Formación de un precipitado (sólido que aparece en una disolución).</li><li>Cambio de color persistente.</li><li>Liberación o absorción de calor o luz.</li><li>Aparición de olor.</li></ul>
<p>Ninguna evidencia sola es prueba segura (hervir agua también produce burbujas): lo que define una reacción es que se forman sustancias nuevas.</p>
<h4>Tipos de reacciones</h4>
<table class="qtable"><tr><th>Tipo</th><th>Esquema</th><th>Ejemplo</th></tr>
<tr><td>Síntesis (combinación)</td><td>A + B → AB</td><td>N₂ + 3 H₂ → 2 NH₃</td></tr>
<tr><td>Descomposición</td><td>AB → A + B</td><td>2 H₂O → 2 H₂ + O₂ (electrólisis); CaCO₃ → CaO + CO₂</td></tr>
<tr><td>Sustitución simple</td><td>A + BC → AC + B</td><td>Zn + 2 HCl → ZnCl₂ + H₂</td></tr>
<tr><td>Doble sustitución</td><td>AB + CD → AD + CB</td><td>NaCl + AgNO₃ → AgCl + NaNO₃</td></tr>
<tr><td>Combustión</td><td>combustible + O₂ → CO₂ + H₂O</td><td>CH₄ + 2 O₂ → CO₂ + 2 H₂O</td></tr></table>
<h4>Método algebraico (cuando el tanteo se complica)</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Balancea a C₂H₆ + b O₂ → c CO₂ + d H₂O.</b></p><ol class="steps"><li>C: 2a = c. H: 6a = 2d. O: 2b = 2c + d.</li><li>Elige a = 1: c = 2; d = 3; 2b = 4 + 3 = 7 → b = 3,5.</li><li>Para tener enteros multiplica todo por 2: a = 2, b = 7, c = 4, d = 6.</li></ol><p>Respuesta: <b>2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O</b> (14 O a cada lado).</p></div>
<h4>Leyes ponderales y teoría atómica</h4>
<p>Las tres leyes se explican con los postulados de Dalton: si los átomos no se crean ni se destruyen, la masa se conserva (Lavoisier); si un compuesto siempre tiene la misma combinación de átomos, su proporción en masa es fija (Proust); y si los átomos se combinan enteros (1, 2, 3…), las razones entre compuestos son de enteros (Dalton).</p>
<h4>Cálculo con datos experimentales</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Tres experimentos forman sulfuro de hierro (FeS). ¿Se cumple la ley de Proust?</b></p>
<table class="qtable"><tr><th>Exp.</th><th>Fe que reacciona (g)</th><th>S que reacciona (g)</th><th>Fe ÷ S</th></tr><tr><td>1</td><td>7</td><td>4</td><td>1,75</td></tr><tr><td>2</td><td>14</td><td>8</td><td>1,75</td></tr><tr><td>3</td><td>3,5</td><td>2</td><td>1,75</td></tr></table>
<ol class="steps"><li>La razón Fe : S es siempre 1,75 (es decir, 7 : 4; con masas atómicas 56 : 32 = 7 : 4).</li><li>Proporción constante → se cumple la ley de proporciones definidas.</li></ol><p>Respuesta: <b>Sí, la razón en masa es constante.</b></p></div>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un estudiante pone vinagre y bicarbonato en un matraz abierto sobre una balanza. La masa inicial es 250,0 g y al terminar la reacción marca 248,9 g. ¿Qué afirmación es correcta?</b></p>
<ol class="steps"><li>Se forma CO₂ gaseoso que escapa del matraz abierto.</li><li>La masa "perdida" (1,1 g) es la masa del gas que salió, no materia destruida.</li><li>Si se repitiera en un sistema cerrado, la balanza marcaría 250,0 g.</li></ol><p>Respuesta: <b>La disminución corresponde al gas que escapó; la ley de conservación de la masa se cumple.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Dos óxidos de cobre tienen, por cada 63,5 g de cobre, 8 g y 16 g de oxígeno respectivamente. ¿Qué ley ilustran y qué fórmulas son coherentes?</b></p>
<ol class="steps"><li>Misma masa de cobre, masas de O en razón 8 : 16 = 1 : 2 → proporciones múltiples.</li><li>63,5 g de Cu es 1 mol de Cu. 8 g de O es 0,5 mol; 16 g es 1 mol.</li><li>Razón Cu : O = 1 : 0,5 = 2 : 1 → Cu₂O; y 1 : 1 → CuO.</li></ol><p>Respuesta: <b>Ley de proporciones múltiples; Cu₂O y CuO.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. ¿Cuál es la suma de los coeficientes de la ecuación balanceada con enteros mínimos: Al + O₂ → Al₂O₃?</b></p>
<ol class="steps"><li>O: 2 a la izquierda y 3 a la derecha; mcm 6 → 3 O₂ y 2 Al₂O₃.</li><li>Al: 2 · 2 = 4 → 4 Al.</li><li>4 Al + 3 O₂ → 2 Al₂O₃. Suma: 4 + 3 + 2 = 9.</li></ol><p>Respuesta: <b>9</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. El agua tiene H y O en proporción 1 : 8 en masa. Se mezclan 5 g de H₂ con 32 g de O₂ y reaccionan. ¿Cuál(es) es (son) correcta(s)? I. Se forman 36 g de agua. II. Sobra 1 g de hidrógeno. III. La masa total final es 37 g.</b></p>
<ol class="steps"><li>32 g de O necesitan 32 ÷ 8 = 4 g de H. Hay 5 g: sobra 1 g de H. II correcta.</li><li>Agua: 4 + 32 = 36 g. I correcta.</li><li>Masa total final: 36 g de agua + 1 g de H₂ sobrante = 37 g = 5 + 32. III correcta.</li></ol><p>Respuesta: <b>I, II y III</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Una estudiante balancea H₂O₂ → H₂O + O₂ escribiendo H₂O₂ → H₂O + O. ¿Cuál es el error y cuál la ecuación correcta?</b></p>
<ol class="steps"><li>El oxígeno gaseoso es O₂, no O: cambió la fórmula de un producto.</li><li>Correcta: 2 H₂O₂ → 2 H₂O + O₂ (H: 4 = 4; O: 4 = 2 + 2).</li></ol><p>Respuesta: <b>No se pueden cambiar fórmulas; 2 H₂O₂ → 2 H₂O + O₂.</b></p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Cambiar subíndices para balancear.</b> Solo se cambian coeficientes.</li>
<li><b>Creer que se conserva el número de moléculas o de moles.</b> Se conservan átomos y masa.</li>
<li><b>Decir que la masa "desapareció"</b> al quemar algo en un recipiente abierto. Se fue como gas.</li>
<li><b>Sumar todas las masas cuando hay exceso.</b> La masa de producto es solo lo que reaccionó; lo que sobra no forma producto.</li>
<li><b>Confundir Proust con Dalton.</b> Un compuesto con proporción fija (Proust) vs. varios compuestos con razones enteras (Dalton).</li>
<li><b>Olvidar que el paréntesis multiplica.</b> Ca(OH)₂ tiene 2 O y 2 H.</li>
<li><b>Dejar coeficientes fraccionarios</b> cuando piden enteros: multiplica todo.</li>
<li><b>Contar el oxígeno solo en un producto.</b> En las combustiones el O está en el CO₂ y en el H₂O.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) 56 g de hierro reaccionan completamente con 32 g de azufre. ¿Cuánto sulfuro de hierro se forma?</p><details><summary>Ver solución</summary><p>56 + 32 = 88 g.</p></details></li>
<li><p>(Básico) Balancea: H₂ + Cl₂ → HCl.</p><details><summary>Ver solución</summary><p>H₂ + Cl₂ → 2 HCl.</p></details></li>
<li><p>(Básico) Balancea: Na + Cl₂ → NaCl.</p><details><summary>Ver solución</summary><p>2 Na + Cl₂ → 2 NaCl.</p></details></li>
<li><p>(Intermedio) Balancea: CH₄ + O₂ → CO₂ + H₂O y C₃H₈ + O₂ → CO₂ + H₂O.</p><details><summary>Ver solución</summary><p>CH₄ + 2 O₂ → CO₂ + 2 H₂O. C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.</p></details></li>
<li><p>(Intermedio) Balancea: N₂ + O₂ → NO₂.</p><details><summary>Ver solución</summary><p>N₂ + 2 O₂ → 2 NO₂ (N: 2 = 2; O: 4 = 4).</p></details></li>
<li><p>(Intermedio) En el CO hay 3 g de C por cada 4 g de O. ¿Cuánto O se necesita para 18 g de C y cuánto CO se forma?</p><details><summary>Ver solución</summary><p>18 · 4 ÷ 3 = 24 g de O; CO = 18 + 24 = 42 g.</p></details></li>
<li><p>(Intermedio) Clasifica: a) CaCO₃ → CaO + CO₂; b) Zn + CuSO₄ → ZnSO₄ + Cu; c) 2 Mg + O₂ → 2 MgO.</p><details><summary>Ver solución</summary><p>a) descomposición; b) sustitución simple; c) síntesis (y también es una combustión del magnesio).</p></details></li>
<li><p>(Intermedio) Balancea: Fe + O₂ → Fe₂O₃.</p><details><summary>Ver solución</summary><p>4 Fe + 3 O₂ → 2 Fe₂O₃ (Fe: 4 = 4; O: 6 = 6).</p></details></li>
<li><p>(PAES) Una vela encendida sobre una balanza pierde masa. ¿Contradice esto la ley de Lavoisier? Explica.</p><details><summary>Ver solución</summary><p>No. La parafina reacciona con O₂ del aire y forma CO₂ y vapor de agua que se escapan. Si se recogieran todos los gases, la masa total (vela + oxígeno consumido) sería igual a la de los productos.</p></details></li>
<li><p>(PAES) Con 12 g de carbono, un compuesto tiene 16 g de O y otro 32 g de O. ¿Cuál(es) es (son) correcta(s)? I. Ilustra la ley de proporciones múltiples. II. Los compuestos podrían ser CO y CO₂. III. Ambos compuestos tienen la misma composición porcentual.</p><details><summary>Ver solución</summary><p>I correcta (razón 1 : 2). II correcta. III incorrecta: son compuestos distintos con distinto % de C. Respuesta: <b>solo I y II</b>.</p></details></li>
<li><p>(PAES) Balancea C₆H₁₂O₆ + O₂ → CO₂ + H₂O (respiración celular).</p><details><summary>Ver solución</summary><p>C: 6 CO₂. H: 12 → 6 H₂O. O a la derecha: 12 + 6 = 18; a la izquierda ya hay 6 en la glucosa, faltan 12 → 6 O₂. C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O.</p></details></li>
</ol>`}
]
},
/* ======================= 7. MOL Y ESTEQUIOMETRÍA ======================= */
"qui:mol": {
add: [
`<h4>Masa atómica, masa molecular y masa molar</h4>
<ul><li><b>Masa atómica</b> (u): masa de un átomo promedio, la que trae la tabla periódica. C = 12 u.</li><li><b>Masa molecular</b> (u): suma de las masas atómicas de una molécula. H₂O = 18 u.</li><li><b>Masa molar</b> (g/mol): es el mismo número, pero en gramos por mol. 1 mol de H₂O pesa 18 g.</li></ul>
<table class="qtable"><tr><th>Sustancia</th><th>Cálculo</th><th>Masa molar (g/mol)</th></tr>
<tr><td>NH₃</td><td>14 + 3 · 1</td><td>17</td></tr>
<tr><td>C₂H₅OH (etanol)</td><td>2 · 12 + 6 · 1 + 16</td><td>46</td></tr>
<tr><td>H₂SO₄</td><td>2 · 1 + 32 + 4 · 16</td><td>98</td></tr>
<tr><td>CaCO₃</td><td>40 + 12 + 3 · 16</td><td>100</td></tr>
<tr><td>Ca(OH)₂</td><td>40 + 2 · (16 + 1)</td><td>74</td></tr>
<tr><td>C₆H₁₂O₆ (glucosa)</td><td>6 · 12 + 12 · 1 + 6 · 16</td><td>180</td></tr></table>
<p>(Masas usadas: H = 1, C = 12, N = 14, O = 16, S = 32, Ca = 40.)</p>
<h4>El triángulo de conversiones</h4>
<p class="key">gramos ⇄ moles ⇄ partículas</p>
<ul><li>gramos → moles: dividir por la masa molar.</li><li>moles → gramos: multiplicar por la masa molar.</li><li>moles → partículas: multiplicar por 6,02 · 10²³.</li><li>partículas → moles: dividir por 6,02 · 10²³.</li></ul>
<h4>Moles de átomos dentro de una molécula</h4>
<p>El subíndice indica cuántos moles de cada átomo hay en 1 mol del compuesto. En 1 mol de H₂SO₄ hay 2 mol de H, 1 mol de S y 4 mol de O (7 mol de átomos en total).</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>¿Cuántos átomos de hidrógeno hay en 9 g de agua?</b></p><ol class="steps"><li>n(H₂O) = 9 ÷ 18 = 0,5 mol.</li><li>Cada molécula tiene 2 H → 0,5 · 2 = 1 mol de átomos de H.</li><li>1 · 6,02 · 10²³ = 6,02 · 10²³ átomos.</li></ol><p>Respuesta: <b>6,02 · 10²³ átomos de H</b>.</p></div>`,
`<h4>Estequiometría completa: gramos → gramos</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se queman 22 g de propano: C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. ¿Cuánto O₂ se consume y cuánto CO₂ y agua se forman?</b></p><ol class="steps"><li>M(C₃H₈) = 36 + 8 = 44 g/mol → n = 22 ÷ 44 = 0,5 mol.</li><li>O₂: 0,5 · 5 = 2,5 mol → 2,5 · 32 = 80 g.</li><li>CO₂: 0,5 · 3 = 1,5 mol → 1,5 · 44 = 66 g.</li><li>H₂O: 0,5 · 4 = 2 mol → 2 · 18 = 36 g.</li><li>Comprueba la conservación de la masa: 22 + 80 = 102 g y 66 + 36 = 102 g ✓.</li></ol><p>Respuesta: <b>80 g de O₂; 66 g de CO₂; 36 g de H₂O</b>.</p></div>
<p>Una forma ordenada de escribirlo es la "regla de tres en moles": debajo de cada sustancia anotas su coeficiente y debajo lo que sabes; luego cruzas.</p>
<table class="qtable"><tr><th></th><th>C₃H₈</th><th>O₂</th><th>CO₂</th><th>H₂O</th></tr><tr><td>Coeficientes (mol)</td><td>1</td><td>5</td><td>3</td><td>4</td></tr><tr><td>Este problema (mol)</td><td>0,5</td><td>2,5</td><td>1,5</td><td>2</td></tr><tr><td>Masa (g)</td><td>22</td><td>80</td><td>66</td><td>36</td></tr></table>
<p class="key"><b>Ojo:</b> los coeficientes se pueden leer como moléculas o como moles, pero nunca como gramos.</p>`,
`<h4>Limitante y exceso con masas</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>N₂ + 3 H₂ → 2 NH₃. Se mezclan 28 g de N₂ y 9 g de H₂. ¿Cuál es el limitante, cuánto NH₃ se forma y cuánto sobra del exceso?</b></p><ol class="steps"><li>Moles: N₂ = 28 ÷ 28 = 1 mol; H₂ = 9 ÷ 2 = 4,5 mol.</li><li>Moles ÷ coeficiente: N₂ = 1 ÷ 1 = 1; H₂ = 4,5 ÷ 3 = 1,5. El menor es N₂ → limitante.</li><li>NH₃: 1 mol de N₂ → 2 mol de NH₃ → 2 · 17 = 34 g.</li><li>H₂ usado: 3 mol = 6 g. Sobran 9 − 6 = 3 g de H₂.</li><li>Comprueba: 28 + 6 = 34 ✓.</li></ol><p>Respuesta: <b>limitante N₂; 34 g de NH₃; sobran 3 g de H₂</b>.</p></div>
<p>Si las cantidades están <b>exactamente</b> en la proporción de los coeficientes, no hay limitante ni exceso: se consumen ambos completos. Ejemplo: 2 Na + Cl₂ → 2 NaCl con 46 g de Na (2 mol) y 71 g de Cl₂ (1 mol) → 117 g de NaCl y no sobra nada.</p>
<p class="key">Truco: piensa en completos. Si tienes 10 panes y 30 vienesas y cada completo lleva 1 pan y 1 vienesa, haces 10 completos: limita el pan. Pero si cada completo llevara 4 vienesas, harías solo 7 (30 ÷ 4 = 7,5) y limitarían las vienesas, aunque haya más vienesas que panes. Eso es dividir por el coeficiente.</p>`
],
nuevas: [
{t:"Materia completa: conversiones, exceso, rendimiento y gases", body:`
<h4>Resumen del cálculo estequiométrico</h4>
<ol><li>Escribe y <b>balancea</b> la ecuación.</li><li>Pasa los datos a <b>moles</b> (masa ÷ masa molar, partículas ÷ 6,02 · 10²³, o M · V si es una disolución).</li><li>Si te dan dos reactivos, busca el <b>limitante</b> (moles ÷ coeficiente, el menor).</li><li>Usa la <b>proporción de coeficientes</b> desde el limitante.</li><li>Convierte a la unidad pedida.</li></ol>
<h4>Masa de una sola partícula</h4>
<p>Una molécula de agua pesa 18 g ÷ 6,02 · 10²³ ≈ 3,0 · 10⁻²³ g. Por eso trabajamos en moles: las partículas son demasiado pequeñas para contarlas una a una.</p>
<h4>Comparar cantidades</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>¿Qué muestra tiene más moléculas: 32 g de O₂, 32 g de CH₄ o 32 g de SO₂? (S = 32)</b></p><ol class="steps"><li>O₂: 32 ÷ 32 = 1 mol. CH₄: 32 ÷ 16 = 2 mol. SO₂: 32 ÷ 64 = 0,5 mol.</li><li>A igual masa, tiene más moléculas la de menor masa molar.</li></ol><p>Respuesta: <b>32 g de CH₄ (2 mol)</b>.</p></div>
<h4>Cuánto sobra del reactivo en exceso</h4>
<p class="key">exceso que sobra = moles iniciales − moles que reaccionan (calculados desde el limitante)</p>
<h4>Rendimiento de una reacción (complemento)</h4>
<p>Lo calculado con la estequiometría es el <b>rendimiento teórico</b>. En la práctica se obtiene menos (pérdidas, reacciones secundarias). Rendimiento % = (masa obtenida ÷ masa teórica) · 100. Si se esperaban 34 g de NH₃ y se obtuvieron 17 g, el rendimiento es 50%.</p>
<h4>Volumen molar de gases (cuando lo entregan)</h4>
<p>A 0 °C y 1 atm (condiciones normales), 1 mol de cualquier gas ocupa aproximadamente 22,4 L. Si un problema entrega este dato, sirve para pasar de litros de gas a moles: 44,8 L de CO₂ en esas condiciones son 2 mol.</p>
<h4>Estequiometría con disoluciones (puente con el eje D)</h4>
<p>Los moles de un soluto disuelto se calculan como n = M · V (molaridad por litros). Ejemplo: 0,5 L de HCl 2 M contienen 1 mol de HCl.</p>
<div class="formulas"><h4>Fórmulas</h4><ul><li>n = m ÷ M · m = n · M</li><li>N° de partículas = n · 6,02 · 10²³</li><li>Limitante: menor valor de (moles ÷ coeficiente)</li><li>Rendimiento % = real ÷ teórico · 100</li></ul></div>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un antiácido contiene CaCO₃, que reacciona con el ácido del estómago: CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. Si una tableta tiene 0,5 g de CaCO₃, ¿cuántos moles de HCl neutraliza? (Ca = 40, C = 12, O = 16)</b></p>
<ol class="steps"><li>M(CaCO₃) = 100 g/mol → n = 0,5 ÷ 100 = 0,005 mol.</li><li>Proporción 1 : 2 → HCl = 0,010 mol.</li></ol><p>Respuesta: <b>0,01 mol de HCl</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Un grupo hace reaccionar siempre 2 g de H₂ con cantidades crecientes de O₂ según 2 H₂ + O₂ → 2 H₂O, y mide el agua formada:</b></p>
<table class="qtable"><tr><th>O₂ agregado (g)</th><th>4</th><th>8</th><th>16</th><th>24</th><th>32</th></tr><tr><td>H₂O formada (g)</td><td>4,5</td><td>9</td><td>18</td><td>18</td><td>18</td></tr></table>
<p><b>¿Cuál(es) es (son) correcta(s)? I. Con 4 g de O₂, el limitante es el O₂. II. Desde 16 g de O₂ en adelante, el limitante es el H₂. III. Con 32 g de O₂ sobran 16 g de O₂.</b></p>
<ol class="steps"><li>2 g de H₂ = 1 mol; necesita 0,5 mol de O₂ = 16 g. Máximo de agua: 1 mol = 18 g.</li><li>Con 4 g de O₂ (menos de 16 g) se acaba el O₂ primero: I correcta (4 g = 0,125 mol → 0,25 mol de agua = 4,5 g ✓).</li><li>Con 16 g o más, el H₂ se acaba primero y el agua se estanca en 18 g: II correcta.</li><li>Con 32 g se usan 16 g; sobran 16 g: III correcta.</li></ol><p>Respuesta: <b>I, II y III</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. En la fotosíntesis, 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. ¿Cuántos gramos de glucosa se producen si una planta consume 264 g de CO₂?</b></p>
<ol class="steps"><li>n(CO₂) = 264 ÷ 44 = 6 mol.</li><li>6 CO₂ → 1 C₆H₁₂O₆: se forma 1 mol de glucosa.</li><li>1 · 180 = 180 g.</li></ol><p>Respuesta: <b>180 g</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Se mezclan 4 mol de Fe con 4 mol de O₂ según 4 Fe + 3 O₂ → 2 Fe₂O₃. ¿Qué afirmación es correcta?</b></p>
<ol class="steps"><li>Fe: 4 ÷ 4 = 1. O₂: 4 ÷ 3 ≈ 1,33. Limitante: Fe (aunque hay la misma cantidad de moles de ambos).</li><li>Fe₂O₃ formado: 4 mol Fe · (2 ÷ 4) = 2 mol.</li><li>O₂ usado: 3 mol; sobra 1 mol.</li></ol><p>Respuesta: <b>El Fe es el limitante; se forman 2 mol de Fe₂O₃ y sobra 1 mol de O₂.</b> Descarta "no hay limitante porque hay igual número de moles": los coeficientes son distintos.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. ¿Cuál de las siguientes muestras tiene mayor número de átomos en total? A) 1 mol de He. B) 1 mol de H₂O. C) 0,5 mol de CH₄. D) 2 mol de O₂.</b></p>
<ol class="steps"><li>A: 1 · 1 = 1 mol de átomos.</li><li>B: 1 · 3 = 3 mol.</li><li>C: 0,5 · 5 = 2,5 mol.</li><li>D: 2 · 2 = 4 mol.</li></ol><p>Respuesta: <b>D</b>.</p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Aplicar los coeficientes a los gramos.</b> 2 H₂ + O₂ no significa 2 g + 1 g.</li>
<li><b>Elegir como limitante el que tiene menos gramos o menos moles.</b> Hay que dividir los moles por el coeficiente.</li>
<li><b>Usar la masa atómica del O (16) para el O₂.</b> El oxígeno gaseoso es O₂: 32 g/mol. Lo mismo con H₂ (2), N₂ (28) y Cl₂ (71).</li>
<li><b>Olvidar multiplicar por el subíndice</b> al calcular masas molares: en CaCO₃ son 3 · 16.</li>
<li><b>Confundir moléculas con átomos:</b> 1 mol de CO₂ tiene 6,02 · 10²³ moléculas, pero 3 · 6,02 · 10²³ átomos.</li>
<li><b>Calcular el producto con el reactivo en exceso.</b> El producto siempre sale del limitante.</li>
<li><b>Escribir 12,04 · 10²³</b> sin pasar a notación científica correcta: 1,204 · 10²⁴.</li>
<li><b>Trabajar con la ecuación sin balancear.</b> Primero balancea; si no, todas las proporciones salen mal.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) Calcula la masa molar de: a) CH₄, b) NaOH, c) H₂SO₄. (Na = 23, S = 32)</p><details><summary>Ver solución</summary><p>a) 12 + 4 = 16 g/mol; b) 23 + 16 + 1 = 40 g/mol; c) 2 + 32 + 64 = 98 g/mol.</p></details></li>
<li><p>(Básico) ¿Cuántos moles hay en 88 g de CO₂?</p><details><summary>Ver solución</summary><p>88 ÷ 44 = 2 mol.</p></details></li>
<li><p>(Básico) ¿Cuál es la masa de 3 mol de NH₃?</p><details><summary>Ver solución</summary><p>3 · 17 = 51 g.</p></details></li>
<li><p>(Básico) ¿Cuántas moléculas hay en 0,5 mol de O₂?</p><details><summary>Ver solución</summary><p>0,5 · 6,02 · 10²³ = 3,01 · 10²³ moléculas.</p></details></li>
<li><p>(Intermedio) ¿Cuántos moles de átomos de O hay en 2 mol de H₂SO₄?</p><details><summary>Ver solución</summary><p>2 · 4 = 8 mol de átomos de O.</p></details></li>
<li><p>(Intermedio) Según 2 H₂ + O₂ → 2 H₂O, ¿cuántos gramos de O₂ se necesitan para formar 54 g de agua?</p><details><summary>Ver solución</summary><p>54 ÷ 18 = 3 mol de agua → 1,5 mol de O₂ → 1,5 · 32 = 48 g.</p></details></li>
<li><p>(Intermedio) Según CH₄ + 2 O₂ → CO₂ + 2 H₂O, ¿cuántos gramos de CO₂ se forman al quemar 8 g de CH₄?</p><details><summary>Ver solución</summary><p>8 ÷ 16 = 0,5 mol de CH₄ → 0,5 mol de CO₂ → 0,5 · 44 = 22 g.</p></details></li>
<li><p>(Intermedio) Según Zn + 2 HCl → ZnCl₂ + H₂, se usan 2 mol de Zn y 3 mol de HCl. ¿Cuál es el limitante y cuántos moles de H₂ se forman?</p><details><summary>Ver solución</summary><p>Zn: 2 ÷ 1 = 2; HCl: 3 ÷ 2 = 1,5. Limitante: HCl. H₂ = 3 ÷ 2 = 1,5 mol. Sobra 0,5 mol de Zn.</p></details></li>
<li><p>(PAES) Según N₂ + 3 H₂ → 2 NH₃, se mezclan 14 g de N₂ y 6 g de H₂. ¿Cuál(es) es (son) correcta(s)? I. El limitante es el N₂. II. Se forman 17 g de NH₃. III. Sobran 3 g de H₂.</p><details><summary>Ver solución</summary><p>N₂: 0,5 mol (0,5 ÷ 1 = 0,5); H₂: 3 mol (3 ÷ 3 = 1). Limitante N₂: I correcta. NH₃: 1 mol = 17 g: II correcta. H₂ usado: 1,5 mol = 3 g; sobran 6 − 3 = 3 g: III correcta. Respuesta: <b>I, II y III</b>.</p></details></li>
<li><p>(PAES) Una industria produce cal viva (CaO) descomponiendo piedra caliza: CaCO₃ → CaO + CO₂. ¿Cuántos kg de CaO se obtienen de 500 kg de CaCO₃ puro?</p><details><summary>Ver solución</summary><p>La proporción en masa es 100 g de CaCO₃ → 56 g de CaO (40 + 16). 500 kg · 56 ÷ 100 = 280 kg de CaO (y 220 kg de CO₂).</p></details></li>
<li><p>(PAES) Se esperaba obtener 88 g de CO₂ en una reacción, pero se recogieron 66 g. ¿Cuál fue el rendimiento?</p><details><summary>Ver solución</summary><p>66 ÷ 88 · 100 = 75%.</p></details></li>
<li><p>(PAES) ¿Qué tienen en común 2 g de H₂ y 32 g de O₂?</p><details><summary>Ver solución</summary><p>Ambos son 1 mol, así que tienen el mismo número de moléculas (6,02 · 10²³) y también el mismo número de átomos (2 · 6,02 · 10²³), aunque su masa sea distinta.</p></details></li>
</ol>`}
]
},

/* ======================= 8. COMPOSICIÓN PORCENTUAL Y FÓRMULAS ======================= */
"qui:formulas": {
add: [
`<h4>Más ejemplos de composición porcentual</h4>
<table class="qtable"><tr><th>Compuesto</th><th>Masa molar</th><th>Cálculo</th><th>Resultado</th></tr>
<tr><td>NaCl</td><td>58,5</td><td>Na: 23 ÷ 58,5 · 100</td><td>≈ 39,3% Na y 60,7% Cl</td></tr>
<tr><td>C₆H₁₂O₆</td><td>180</td><td>C: 72 ÷ 180 · 100; H: 12 ÷ 180 · 100; O: 96 ÷ 180 · 100</td><td>40% C; ≈ 6,7% H; ≈ 53,3% O</td></tr>
<tr><td>NH₄NO₃</td><td>80</td><td>N: 28 ÷ 80 · 100 (hay 2 N)</td><td>35% N</td></tr>
<tr><td>CO(NH₂)₂ (urea)</td><td>60</td><td>N: 28 ÷ 60 · 100</td><td>≈ 46,7% N</td></tr></table>
<p>Los porcentajes de todos los elementos deben <b>sumar 100%</b>: úsalo para comprobar o para calcular el último elemento por diferencia.</p>
<h4>Masa de un elemento dentro de una muestra</h4>
<p class="key">masa del elemento = masa de la muestra · (% ÷ 100)</p>
<p>Ejemplo: 250 g de CaCO₃ (40% de Ca) contienen 250 · 0,40 = 100 g de calcio.</p>
<h4>Composición a partir de un experimento</h4>
<p>Si 2,4 g de magnesio forman 4,0 g de óxido, el oxígeno es 4,0 − 2,4 = 1,6 g. % Mg = 2,4 ÷ 4,0 · 100 = 60% y % O = 40%.</p>`,
`<h4>Casos en que no salen enteros</h4>
<p>Después de dividir por el menor, si un número termina en ,5 multiplica todo por 2; si termina en ,33 o ,67, por 3; si termina en ,25 o ,75, por 4.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un óxido de hierro tiene 70% de Fe y 30% de O. ¿Cuál es su fórmula empírica? (Fe = 56, O = 16)</b></p><ol class="steps"><li>En 100 g: 70 g de Fe y 30 g de O.</li><li>Moles: Fe = 70 ÷ 56 = 1,25; O = 30 ÷ 16 = 1,875.</li><li>Divido por el menor (1,25): Fe = 1; O = 1,5.</li><li>Multiplico por 2: Fe = 2; O = 3.</li></ol><p>Respuesta: <b>Fe₂O₃</b>.</p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Al analizar una muestra se encuentran 2,8 g de nitrógeno y 6,4 g de oxígeno. ¿Cuál es su fórmula empírica?</b></p><ol class="steps"><li>Aquí te dan gramos directamente (no hace falta suponer 100 g).</li><li>N = 2,8 ÷ 14 = 0,2 mol; O = 6,4 ÷ 16 = 0,4 mol.</li><li>Divido por 0,2: N = 1; O = 2.</li></ol><p>Respuesta: <b>NO₂</b>.</p></div>`,
`<h4>Más ejemplos de fórmula molecular</h4>
<table class="qtable"><tr><th>Empírica</th><th>Masa empírica</th><th>Masa molar real</th><th>n</th><th>Molecular</th></tr>
<tr><td>CH</td><td>13</td><td>26</td><td>2</td><td>C₂H₂ (etino)</td></tr>
<tr><td>CH</td><td>13</td><td>78</td><td>6</td><td>C₆H₆ (benceno)</td></tr>
<tr><td>CH₂</td><td>14</td><td>56</td><td>4</td><td>C₄H₈</td></tr>
<tr><td>NO₂</td><td>46</td><td>92</td><td>2</td><td>N₂O₄</td></tr>
<tr><td>CH₂O</td><td>30</td><td>60</td><td>2</td><td>C₂H₄O₂ (ácido acético)</td></tr></table>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un hidrocarburo tiene 85,7% de C y 14,3% de H. Su masa molar es 42 g/mol. ¿Cuál es su fórmula molecular?</b></p><ol class="steps"><li>Moles en 100 g: C = 85,7 ÷ 12 ≈ 7,14; H = 14,3 ÷ 1 = 14,3.</li><li>Divido por 7,14: C = 1; H ≈ 2 → empírica CH₂ (14 g/mol).</li><li>n = 42 ÷ 14 = 3.</li></ol><p>Respuesta: <b>C₃H₆</b> (propeno o ciclopropano).</p></div>
<p class="key"><b>Ojo:</b> n siempre es un número entero. Si te da 2,9 o 3,1, es por redondeo: usa 3. Si te da 2,5, revisa la empírica.</p>`
],
nuevas: [
{t:"Materia completa: del análisis químico a la fórmula", body:`
<h4>Tres caminos para llegar a la fórmula</h4>
<table class="qtable"><tr><th>Te dan…</th><th>Primer paso</th></tr>
<tr><td>Porcentajes en masa</td><td>supón 100 g: los % pasan a gramos</td></tr>
<tr><td>Masas de cada elemento</td><td>divide cada masa por su masa atómica</td></tr>
<tr><td>Masas de CO₂ y H₂O de una combustión</td><td>todo el C del compuesto termina en el CO₂ y todo el H en el H₂O</td></tr></table>
<h4>Fórmula desde una combustión</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Al quemar completamente una muestra de un hidrocarburo se obtienen 44 g de CO₂ y 27 g de H₂O. Su masa molar es 30 g/mol. ¿Cuál es su fórmula molecular?</b></p><ol class="steps"><li>C: 44 g de CO₂ = 1 mol de CO₂ → 1 mol de C.</li><li>H: 27 g de H₂O = 1,5 mol de H₂O → 1,5 · 2 = 3 mol de H.</li><li>Razón C : H = 1 : 3 → empírica CH₃ (15 g/mol).</li><li>n = 30 ÷ 15 = 2 → C₂H₆.</li></ol><p>Respuesta: <b>C₂H₆ (etano)</b>.</p></div>
<h4>Comparar compuestos por su porcentaje</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Un agricultor compara dos fertilizantes nitrogenados: urea, CO(NH₂)₂, y nitrato de amonio, NH₄NO₃. ¿Cuál aporta más nitrógeno por kilo?</b></p><ol class="steps"><li>Urea: M = 12 + 16 + 2 · (14 + 2) = 60. N = 28 ÷ 60 ≈ 46,7%.</li><li>NH₄NO₃: M = 14 + 4 + 14 + 48 = 80. N = 28 ÷ 80 = 35%.</li><li>En 1 kg: urea ≈ 467 g de N; nitrato de amonio 350 g de N.</li></ol><p>Respuesta: <b>La urea.</b></p></div>
<h4>Relación entre las ideas del eje</h4>
<ul><li>La <b>ley de Proust</b> garantiza que la composición porcentual de un compuesto sea siempre la misma.</li><li>Compuestos con la <b>misma fórmula empírica</b> (C₂H₂ y C₆H₆) tienen la <b>misma composición porcentual</b>, aunque sean sustancias distintas. Por eso con los porcentajes solos solo se llega a la empírica; para la molecular se necesita la masa molar.</li><li>Isómeros (misma molecular) tienen, por supuesto, igual composición porcentual.</li></ul>
<div class="formulas"><h4>Fórmulas</h4><ul><li>% elemento = (n.° de átomos · masa atómica ÷ masa molar) · 100</li><li>Empírica: gramos → moles → dividir por el menor → enteros</li><li>n = masa molar real ÷ masa de la empírica · molecular = (empírica)ₙ</li></ul></div>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un análisis de la vitamina C indica 40,9% de C, 4,6% de H y 54,5% de O. Su masa molar es 176 g/mol. ¿Cuál es su fórmula molecular?</b></p>
<ol class="steps"><li>Moles: C = 40,9 ÷ 12 ≈ 3,41; H = 4,6 ÷ 1 = 4,6; O = 54,5 ÷ 16 ≈ 3,41.</li><li>Divido por 3,41: C = 1; H ≈ 1,35 (≈ 1,33); O = 1.</li><li>Multiplico por 3: C₃H₄O₃ (masa 36 + 4 + 48 = 88).</li><li>n = 176 ÷ 88 = 2 → C₆H₈O₆.</li></ol><p>Respuesta: <b>C₆H₈O₆</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. ¿Cuál(es) es (son) correcta(s) respecto del eteno (C₂H₄) y el ciclobutano (C₄H₈)? I. Tienen la misma fórmula empírica. II. Tienen la misma composición porcentual. III. Tienen la misma masa molar.</b></p>
<ol class="steps"><li>Ambas se simplifican a CH₂: I correcta.</li><li>Misma empírica → mismo porcentaje (≈ 85,7% C): II correcta.</li><li>C₂H₄ = 28 g/mol; C₄H₈ = 56 g/mol: III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Un estudiante calcula el % de oxígeno en el agua así: "hay 3 átomos y 1 es O, entonces 33,3%". ¿Qué error comete?</b></p>
<ol class="steps"><li>Calculó un porcentaje en número de átomos, no en masa.</li><li>En masa: O = 16 ÷ 18 · 100 ≈ 88,9%.</li></ol><p>Respuesta: <b>El % en masa debe usar las masas atómicas: ≈ 88,9% de O.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Se calientan 5,6 g de hierro con azufre y se obtienen 8,8 g de un sulfuro. ¿Cuál es la fórmula empírica? (Fe = 56, S = 32)</b></p>
<ol class="steps"><li>Azufre: 8,8 − 5,6 = 3,2 g (conservación de la masa).</li><li>Moles: Fe = 5,6 ÷ 56 = 0,1; S = 3,2 ÷ 32 = 0,1.</li><li>Razón 1 : 1.</li></ol><p>Respuesta: <b>FeS</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. ¿Qué compuesto tiene mayor porcentaje en masa de carbono? A) CH₄. B) C₂H₆. C) C₂H₄. D) CO₂.</b></p>
<ol class="steps"><li>CH₄: 12 ÷ 16 = 75%.</li><li>C₂H₆: 24 ÷ 30 = 80%.</li><li>C₂H₄: 24 ÷ 28 ≈ 85,7%.</li><li>CO₂: 12 ÷ 44 ≈ 27,3%.</li></ol><p>Respuesta: <b>C</b>.</p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Calcular porcentajes con número de átomos</b> en lugar de masas.</li>
<li><b>Olvidar el subíndice:</b> en NH₄NO₃ hay 2 N, en CaCO₃ hay 3 O.</li>
<li><b>Dividir los porcentajes entre sí</b> sin pasar a moles.</li>
<li><b>Redondear 1,5 a 2</b> (o 1,33 a 1). Hay que multiplicar para obtener enteros.</li>
<li><b>Creer que el porcentaje identifica al compuesto.</b> C₂H₂ y C₆H₆ tienen igual porcentaje.</li>
<li><b>Calcular n al revés</b> (masa empírica ÷ masa molar). Es masa real ÷ masa empírica.</li>
<li><b>En combustiones, olvidar que cada H₂O tiene 2 H.</b></li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) Calcula el % de C en el CH₄.</p><details><summary>Ver solución</summary><p>12 ÷ 16 · 100 = 75%.</p></details></li>
<li><p>(Básico) Calcula el % de O en el CaCO₃.</p><details><summary>Ver solución</summary><p>48 ÷ 100 · 100 = 48%.</p></details></li>
<li><p>(Básico) Escribe la fórmula empírica de C₆H₁₂O₆, C₂H₆ y N₂O₄.</p><details><summary>Ver solución</summary><p>CH₂O, CH₃ y NO₂.</p></details></li>
<li><p>(Intermedio) ¿Cuántos gramos de N hay en 160 g de NH₄NO₃?</p><details><summary>Ver solución</summary><p>35% de 160 = 56 g (o bien 2 mol de compuesto · 28 g de N por mol = 56 g).</p></details></li>
<li><p>(Intermedio) Un compuesto tiene 80% de C y 20% de H. Halla su fórmula empírica.</p><details><summary>Ver solución</summary><p>C = 80 ÷ 12 ≈ 6,67; H = 20. Divido: C = 1; H = 3. CH₃.</p></details></li>
<li><p>(Intermedio) Con la empírica CH₃ y masa molar 30 g/mol, ¿cuál es la molecular?</p><details><summary>Ver solución</summary><p>CH₃ = 15; n = 2 → C₂H₆.</p></details></li>
<li><p>(Intermedio) Un compuesto tiene 52,2% C, 13,0% H y 34,8% O. Halla su empírica.</p><details><summary>Ver solución</summary><p>C = 4,35; H = 13; O = 2,175. Divido por 2,175: C = 2; H ≈ 6; O = 1. C₂H₆O (como el etanol).</p></details></li>
<li><p>(Intermedio) Un óxido tiene 2,4 g de C combinados con 6,4 g de O. ¿Cuál es su fórmula empírica?</p><details><summary>Ver solución</summary><p>C = 0,2 mol; O = 0,4 mol → CO₂.</p></details></li>
<li><p>(PAES) La combustión completa de un hidrocarburo produce 88 g de CO₂ y 36 g de H₂O. ¿Cuál es su fórmula empírica?</p><details><summary>Ver solución</summary><p>C: 88 ÷ 44 = 2 mol. H: 36 ÷ 18 = 2 mol de agua → 4 mol de H. C : H = 2 : 4 = 1 : 2 → CH₂.</p></details></li>
<li><p>(PAES) Un compuesto tiene 30,4% de N y 69,6% de O; su masa molar es 92 g/mol. ¿Cuál es su fórmula molecular?</p><details><summary>Ver solución</summary><p>N = 30,4 ÷ 14 ≈ 2,17; O = 69,6 ÷ 16 = 4,35. Razón 1 : 2 → NO₂ (46). n = 92 ÷ 46 = 2 → N₂O₄.</p></details></li>
<li><p>(PAES) ¿Cuál(es) es (son) correcta(s)? I. La empírica y la molecular del agua coinciden. II. Dos compuestos con igual composición porcentual son siempre el mismo compuesto. III. Para obtener la fórmula molecular desde porcentajes hace falta conocer la masa molar.</p><details><summary>Ver solución</summary><p>I correcta. II incorrecta (C₂H₂ y C₆H₆). III correcta. Respuesta: <b>solo I y III</b>.</p></details></li>
</ol>`}
]
},
/* ======================= 9. DISOLUCIONES Y SOLUBILIDAD ======================= */
"qui:disoluciones": {
add: [
`<h4>Características de una disolución</h4>
<ul><li>Es <b>homogénea</b>: una sola fase, igual composición en todas sus partes.</li><li>El soluto está dividido en partículas muy pequeñas (moléculas o iones): <b>no sedimenta</b> al dejarla reposar y <b>atraviesa el papel filtro</b>.</li><li>Sus componentes se separan por métodos físicos (evaporación, destilación).</li><li>Puede tener varios solutos (el agua de mar tiene muchas sales) pero un solo disolvente.</li></ul>
<h4>Tipos según el estado</h4>
<table class="qtable"><tr><th>Soluto</th><th>Disolvente</th><th>Ejemplo</th></tr>
<tr><td>sólido</td><td>líquido</td><td>agua con sal o azúcar</td></tr>
<tr><td>líquido</td><td>líquido</td><td>alcohol en agua, vinagre</td></tr>
<tr><td>gas</td><td>líquido</td><td>CO₂ en bebidas; O₂ en el agua de ríos y mares</td></tr>
<tr><td>gas</td><td>gas</td><td>aire</td></tr>
<tr><td>sólido</td><td>sólido</td><td>aleaciones: bronce, acero</td></tr>
<tr><td>líquido</td><td>sólido</td><td>amalgamas (mercurio en otro metal)</td></tr>
<tr><td>gas</td><td>sólido</td><td>hidrógeno retenido en paladio</td></tr></table>
<h4>Diluida y concentrada</h4>
<p>Son términos <b>relativos</b> y cualitativos: una disolución diluida tiene poco soluto respecto de otra concentrada. No hay que confundirlos con saturada/insaturada, que comparan con el máximo posible (la solubilidad). Una disolución puede estar saturada y ser diluida si el soluto es poco soluble.</p>
<h4>Electrolitos</h4>
<p>Algunos solutos se separan en iones al disolverse (NaCl → Na⁺ + Cl⁻): sus disoluciones <b>conducen la electricidad</b> y se llaman electrolitos. Otros se disuelven como moléculas enteras (azúcar, etanol): no conducen (no electrolitos).</p>`,
`<h4>Qué pasa al disolver</h4>
<p>Las moléculas de agua rodean a cada partícula de soluto y la separan del resto (<b>solvatación</b>; si el disolvente es agua se llama hidratación). Para que ocurra, las atracciones soluto–disolvente deben ser comparables a las que existían antes. Por eso "lo semejante disuelve a lo semejante".</p>
<table class="qtable"><tr><th>Soluto</th><th>Tipo</th><th>¿Se disuelve en agua (polar)?</th><th>¿Y en hexano o bencina (apolar)?</th></tr>
<tr><td>NaCl, azúcar, etanol</td><td>iónico o polar</td><td>sí</td><td>no o muy poco</td></tr>
<tr><td>Aceite, grasa, yodo (I₂)</td><td>apolar</td><td>no o muy poco</td><td>sí</td></tr></table>
<h4>Factores, ordenados</h4>
<table class="qtable"><tr><th>Factor</th><th>Afecta la SOLUBILIDAD (cuánto se disuelve)</th><th>Afecta la RAPIDEZ (qué tan rápido)</th></tr>
<tr><td>Temperatura</td><td>sí (sólidos suelen subir; gases bajan)</td><td>sí</td></tr>
<tr><td>Presión</td><td>sí, solo en gases (más presión, más gas disuelto)</td><td>—</td></tr>
<tr><td>Naturaleza soluto/disolvente</td><td>sí</td><td>—</td></tr>
<tr><td>Agitación</td><td>no</td><td>sí</td></tr>
<tr><td>Tamaño de partícula (moler)</td><td>no</td><td>sí</td></tr></table>
<h4>Aplicación ambiental</h4>
<p>El oxígeno disuelto en agua disminuye al calentarse: a saturación hay unos 14,6 mg/L a 0 °C, 9,1 mg/L a 20 °C y 7,6 mg/L a 30 °C. Cuando una industria devuelve agua caliente a un río (contaminación térmica), baja el oxígeno disponible para los peces.</p>
<p class="key"><b>Ojo:</b> hay sólidos cuya solubilidad casi no cambia con la temperatura (la sal común) y algunos que incluso disminuyen. Si la pregunta trae un gráfico, manda el gráfico.</p>`,
`<h4>Leer una curva de solubilidad (datos en tabla)</h4>
<table class="qtable"><tr><th>T (°C)</th><th>20</th><th>40</th><th>60</th><th>80</th></tr>
<tr><td>KNO₃ (g / 100 g de agua)</td><td>32</td><td>64</td><td>110</td><td>169</td></tr>
<tr><td>NaCl (g / 100 g de agua)</td><td>36</td><td>36</td><td>37</td><td>38</td></tr></table>
<ul><li>A 20 °C el NaCl es más soluble que el KNO₃; a 40 °C o más, el KNO₃ es mucho más soluble. Entre 20 y 40 °C las curvas se cruzan (en ese punto tienen igual solubilidad).</li><li>La curva del KNO₃ sube mucho: es muy sensible a la temperatura. La del NaCl es casi plana.</li></ul>
<h4>Cristalización por enfriamiento</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una disolución saturada de KNO₃ en 100 g de agua a 60 °C se enfría a 20 °C. ¿Cuánto sólido cristaliza?</b></p><ol class="steps"><li>A 60 °C hay disueltos 110 g.</li><li>A 20 °C solo caben 32 g.</li><li>Cristalizan 110 − 32 = 78 g.</li></ol><p>Respuesta: <b>78 g</b>. Si fueran 50 g de agua, todo se reduce a la mitad: 39 g.</p></div>
<h4>Ajustar a otra cantidad de agua</h4>
<p>La solubilidad se da por 100 g de agua; para otra masa, usa proporción. Ejemplo: a 40 °C, en 250 g de agua caben 64 · 2,5 = 160 g de KNO₃.</p>
<h4>Propiedades coligativas (cualitativo)</h4>
<p>Al agregar un soluto no volátil al agua, cambian propiedades que dependen de <b>cuántas partículas</b> de soluto hay, no de cuál es:</p>
<ul><li><b>Baja la presión de vapor</b> (el agua se evapora más lento).</li><li><b>Sube el punto de ebullición</b> (aumento ebulloscópico).</li><li><b>Baja el punto de congelación</b> (descenso crioscópico): sal en carreteras con hielo, anticongelante en radiadores.</li><li>Aparece la <b>presión osmótica</b>: el agua pasa a través de una membrana semipermeable hacia la disolución más concentrada (por eso las frutas en almíbar se arrugan y los glóbulos rojos se hinchan en agua pura).</li></ul>
<p>Como el NaCl se separa en 2 iones, un mol de NaCl produce más efecto que un mol de azúcar (1 partícula).</p>`
],
nuevas: [
{t:"Materia completa: saturación, gráficos y propiedades de las disoluciones", body:`
<h4>Cómo decidir si una disolución está saturada</h4>
<ol><li>Busca la solubilidad a esa temperatura (en tabla o gráfico).</li><li>Ajusta a la masa de agua que tienes.</li><li>Compara la cantidad disuelta con el máximo:</li></ol>
<table class="qtable"><tr><th>Cantidad de soluto</th><th>Tipo</th><th>Lo que se observa</th></tr>
<tr><td>menor que la solubilidad</td><td>insaturada</td><td>todo disuelto; admite más</td></tr>
<tr><td>igual a la solubilidad</td><td>saturada</td><td>si agregas más, queda en el fondo</td></tr>
<tr><td>mayor y todo disuelto</td><td>sobresaturada</td><td>inestable: un cristal o una sacudida hace precipitar el exceso</td></tr>
<tr><td>mayor y con sólido en el fondo</td><td>saturada + sólido sin disolver</td><td>el líquido está saturado; el exceso no cuenta como disuelto</td></tr></table>
<p>Una sobresaturada se prepara disolviendo en caliente y enfriando con mucho cuidado (así se hace el caramelo o los paquetes de calor instantáneo de acetato de sodio).</p>
<h4>Cómo leer un punto en un gráfico de solubilidad</h4>
<ul><li>Sobre la curva → saturada.</li><li>Bajo la curva → insaturada.</li><li>Por encima de la curva → sobresaturada (si todo está disuelto) o saturada con exceso en el fondo.</li><li>Mover un punto horizontalmente hacia la izquierda = enfriar. Si cruza la curva, empieza a cristalizar.</li></ul>
<h4>Polaridad en pocas palabras</h4>
<p>El agua es polar: su oxígeno atrae más a los electrones, quedando con una carga parcial negativa y los hidrógenos con carga parcial positiva. Por eso atrae iones y moléculas polares. Las grasas y aceites son apolares: no tienen esas cargas parciales, y por eso no se mezclan con el agua. El jabón funciona porque sus moléculas tienen una parte polar (que se une al agua) y otra apolar (que se une a la grasa).</p>
<h4>Ejemplos de la vida diaria</h4>
<ul><li>El suero fisiológico es NaCl al 0,9% m/v (isotónico con la sangre).</li><li>El mar Muerto tiene tanta sal que las personas flotan con facilidad (más densidad).</li><li>Las bebidas se sirven frías para que retengan el CO₂.</li><li>Los buzos que suben muy rápido sufren porque el nitrógeno disuelto en la sangre a alta presión forma burbujas al bajar la presión.</li></ul>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Con la tabla de solubilidad del KNO₃ (20 °C: 32; 40 °C: 64; 60 °C: 110 g/100 g de agua), un estudiante disuelve 50 g de KNO₃ en 100 g de agua a 40 °C. ¿Cuál(es) es (son) correcta(s)? I. La disolución está insaturada. II. Si se enfría a 20 °C, cristalizan 18 g. III. Si se calienta a 60 °C, queda saturada.</b></p>
<ol class="steps"><li>A 40 °C caben 64 g; hay 50 g: insaturada. I correcta.</li><li>A 20 °C caben 32 g: cristalizan 50 − 32 = 18 g. II correcta.</li><li>A 60 °C caben 110 g; con 50 g sigue insaturada. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Se mide el oxígeno disuelto en un estero, aguas arriba y aguas abajo de una planta que descarga agua tibia:</b></p>
<table class="qtable"><tr><th>Punto</th><th>Temperatura (°C)</th><th>O₂ disuelto (mg/L)</th></tr><tr><td>Arriba</td><td>12</td><td>10,5</td></tr><tr><td>Abajo</td><td>24</td><td>7,9</td></tr></table>
<p><b>¿Qué conclusión es coherente con los datos?</b></p>
<ol class="steps"><li>Aguas abajo la temperatura es mayor y el oxígeno disuelto es menor.</li><li>Esto concuerda con que la solubilidad de los gases baja al aumentar la temperatura.</li><li>No se puede afirmar con solo dos puntos que la planta sea la única causa (podría haber otros factores), pero los datos son coherentes con esa explicación.</li></ol><p>Respuesta: <b>El aumento de temperatura se asocia a una menor cantidad de oxígeno disuelto.</b></p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Un estudiante quiere disolver más rápido un terrón de azúcar en té. Propone: I. molerlo, II. revolver, III. calentar el té. ¿Cuál(es) aumenta(n) además la cantidad máxima que se puede disolver?</b></p>
<ol class="steps"><li>Moler y revolver solo aceleran: no cambian la solubilidad.</li><li>Calentar acelera y además aumenta la solubilidad del azúcar.</li></ol><p>Respuesta: <b>solo III</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Se preparan tres disoluciones con 1 mol de soluto en 1 kg de agua: azúcar, NaCl y CaCl₂. ¿Cuál se congela a la temperatura más baja?</b></p>
<ol class="steps"><li>Partículas por fórmula: azúcar 1; NaCl 2 (Na⁺ y Cl⁻); CaCl₂ 3 (Ca²⁺ y 2 Cl⁻).</li><li>Más partículas → mayor descenso del punto de congelación.</li></ol><p>Respuesta: <b>La de CaCl₂</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. ¿En cuál de estos disolventes se disolverá mejor una mancha de grasa? A) agua, B) agua con sal, C) vinagre, D) bencina.</b></p>
<ol class="steps"><li>La grasa es apolar.</li><li>Agua, agua con sal y vinagre son polares.</li><li>La bencina (hidrocarburos) es apolar.</li></ol><p>Respuesta: <b>D</b>.</p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Agitar o moler aumenta la solubilidad.</b> Solo aceleran.</li>
<li><b>Los gases se disuelven más en caliente.</b> Al revés.</li>
<li><b>Confundir concentrada con saturada.</b> Concentrada es "mucho soluto" (relativo); saturada es "el máximo posible".</li>
<li><b>Olvidar ajustar a la masa de agua.</b> Las tablas van por 100 g de agua.</li>
<li><b>Contar el sólido del fondo como disuelto.</b> Si hay sólido sin disolver, la disolución está saturada, no sobresaturada.</li>
<li><b>Creer que la presión afecta a sólidos y líquidos.</b> Solo afecta a la solubilidad de los gases.</li>
<li><b>Pensar que el soluto es siempre sólido.</b> En el aire es un gas; en el vinagre, un líquido.</li>
<li><b>Propiedades coligativas según "cuál" soluto.</b> Dependen de cuántas partículas.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) Identifica soluto y disolvente: a) suero (sal en agua), b) bebida gaseosa (respecto del gas), c) bronce (cobre ≈ 88%, estaño ≈ 12%).</p><details><summary>Ver solución</summary><p>a) sal / agua; b) CO₂ / agua; c) estaño / cobre (el que está en mayor cantidad es el disolvente).</p></details></li>
<li><p>(Básico) ¿Qué tipo de disolución es una con 20 g de sal en 100 g de agua si la solubilidad es 36 g/100 g?</p><details><summary>Ver solución</summary><p>Insaturada: admite 16 g más.</p></details></li>
<li><p>(Básico) ¿Por qué una bebida fría conserva mejor el gas que una tibia?</p><details><summary>Ver solución</summary><p>Porque la solubilidad de los gases es mayor a baja temperatura.</p></details></li>
<li><p>(Intermedio) La solubilidad de una sal es 40 g/100 g de agua a 30 °C. ¿Cuánto se disuelve como máximo en 25 g de agua?</p><details><summary>Ver solución</summary><p>40 · 25 ÷ 100 = 10 g.</p></details></li>
<li><p>(Intermedio) Con los datos del KNO₃ (40 °C: 64 g; 80 °C: 169 g por 100 g de agua), una disolución saturada en 100 g de agua a 80 °C se enfría a 40 °C. ¿Cuánto cristaliza?</p><details><summary>Ver solución</summary><p>169 − 64 = 105 g.</p></details></li>
<li><p>(Intermedio) ¿Cuáles conducen la electricidad? a) agua con sal, b) agua con azúcar, c) agua con HCl.</p><details><summary>Ver solución</summary><p>a y c (forman iones). El azúcar se disuelve como molécula.</p></details></li>
<li><p>(Intermedio) ¿Por qué el aceite y el vinagre de una ensalada se separan aunque los agites?</p><details><summary>Ver solución</summary><p>El aceite es apolar y el vinagre (agua + ácido acético) es polar: no se disuelven entre sí. Al dejar de agitar, el aceite (menos denso) sube.</p></details></li>
<li><p>(PAES) A 20 °C la solubilidad del NaCl es 36 g/100 g de agua. Se agregan 45 g de NaCl a 100 g de agua y se agita. ¿Cuál(es) es (son) correcta(s)? I. Quedan 9 g sin disolver. II. La disolución resultante es sobresaturada. III. La masa de la disolución es 136 g.</p><details><summary>Ver solución</summary><p>I correcta (45 − 36). II incorrecta: es saturada con exceso en el fondo. III correcta (100 + 36). Respuesta: <b>solo I y III</b>.</p></details></li>
<li><p>(PAES) ¿Por qué se recomienda no beber solo agua destilada en grandes cantidades tras un ejercicio intenso, y se usa suero isotónico en los hospitales?</p><details><summary>Ver solución</summary><p>Por ósmosis: si el líquido es mucho más diluido que el interior de las células, el agua entra a ellas y pueden hincharse. Una disolución isotónica (como el suero al 0,9%) tiene la misma concentración de partículas que la sangre y no provoca ese flujo neto.</p></details></li>
<li><p>(PAES) Un estudiante dice: "en un gráfico de solubilidad, todo punto sobre la curva representa una disolución sobresaturada". Corrige la afirmación.</p><details><summary>Ver solución</summary><p>Un punto exactamente sobre la curva es saturado. Un punto por encima de la curva puede ser sobresaturado (si todo está disuelto) o saturado con exceso de sólido sin disolver.</p></details></li>
</ol>`}
]
},

/* ======================= 10. UNIDADES DE CONCENTRACIÓN ======================= */
"qui:concentracion": {
add: [
`<h4>Lo que significa cada unidad física</h4>
<table class="qtable"><tr><th>Unidad</th><th>Significa</th><th>Ejemplo</th></tr>
<tr><td>% m/m</td><td>gramos de soluto en 100 g de disolución</td><td>suero al 10% m/m: 10 g en 100 g</td></tr>
<tr><td>% m/v</td><td>gramos de soluto en 100 mL de disolución</td><td>suero al 0,9% m/v: 0,9 g de NaCl en 100 mL</td></tr>
<tr><td>% v/v</td><td>mL de soluto en 100 mL de disolución</td><td>cerveza de 5% v/v: 5 mL de alcohol en 100 mL</td></tr>
<tr><td>ppm</td><td>mg de soluto por kg de disolución (≈ por L en agua diluida)</td><td>3 ppm de cloro: 3 mg por L</td></tr></table>
<p>Cálculo inverso: en una lata de 330 mL de cerveza al 5% v/v hay 330 · 5 ÷ 100 = 16,5 mL de alcohol.</p>
<h4>Del % m/m al % m/v con la densidad</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una disolución al 10% m/m tiene densidad 1,1 g/mL. ¿Cuál es su % m/v?</b></p><ol class="steps"><li>Toma 100 g de disolución: 10 g de soluto.</li><li>Volumen: 100 ÷ 1,1 ≈ 90,9 mL.</li><li>% m/v = 10 ÷ 90,9 · 100 = 11%.</li></ol><p>Respuesta: <b>11% m/v</b> (atajo: % m/v = % m/m · densidad).</p></div>
<h4>ppm y porcentaje</h4>
<p>1% = 1 g en 100 g = 10.000 mg en 1 kg = 10.000 ppm. Así, 0,002% = 20 ppm. Las ppm se usan para cantidades muy pequeñas (contaminantes, flúor en el agua, metales pesados).</p>`,
`<h4>Las tres formas de la molaridad</h4>
<p class="key">M = n ÷ V · n = M · V · V = n ÷ M (V en litros)</p>
<p>Y combinándola con la masa molar: <b>masa de soluto = M · V · masa molar</b>.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>¿Cómo se preparan 250 mL de NaOH 0,2 M? (NaOH = 40 g/mol)</b></p><ol class="steps"><li>n = 0,2 · 0,25 = 0,05 mol.</li><li>masa = 0,05 · 40 = 2 g.</li><li>Procedimiento: pesar 2 g de NaOH, disolverlos en un poco de agua, traspasar a un matraz aforado de 250 mL y completar con agua hasta la marca (aforar).</li></ol><p>Respuesta: <b>2 g de NaOH en 250 mL de disolución</b>.</p></div>
<h4>Del % (con densidad) a molaridad</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>El ácido clorhídrico concentrado tiene 36,5% m/m y densidad 1,2 g/mL. ¿Cuál es su molaridad? (HCl = 36,5 g/mol)</b></p><ol class="steps"><li>Toma 1 L = 1.000 mL → masa = 1.000 · 1,2 = 1.200 g.</li><li>HCl = 36,5% de 1.200 = 438 g.</li><li>n = 438 ÷ 36,5 = 12 mol en 1 L.</li></ol><p>Respuesta: <b>12 M</b>.</p></div>
<p>Del % m/v a molaridad es más directo: 5,85% m/v de NaCl = 58,5 g por litro = 1 mol/L = 1 M.</p>`,
`<h4>Molalidad: por qué existe</h4>
<p>El volumen de un líquido cambia con la temperatura (se dilata); la masa no. Por eso la <b>molalidad</b> (por kg de disolvente) no cambia al calentar, mientras que la molaridad sí cambia un poco. En disoluciones acuosas diluidas ambas dan valores muy parecidos.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se disuelven 9 g de glucosa (180 g/mol) en 250 g de agua. ¿Cuál es la molalidad?</b></p><ol class="steps"><li>n = 9 ÷ 180 = 0,05 mol.</li><li>kg de disolvente = 0,25.</li><li>m = 0,05 ÷ 0,25 = 0,2 mol/kg.</li></ol><p>Respuesta: <b>0,2 m</b>.</p></div>
<h4>Fracción molar</h4>
<ul><li>No tiene unidades y va de 0 a 1.</li><li>X<sub>soluto</sub> + X<sub>disolvente</sub> = 1.</li><li>Hay que pasar <b>todo</b> a moles, incluido el agua (18 g/mol).</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se mezclan 46 g de etanol (46 g/mol) con 36 g de agua. ¿Cuál es la fracción molar del etanol?</b></p><ol class="steps"><li>Etanol: 46 ÷ 46 = 1 mol. Agua: 36 ÷ 18 = 2 mol.</li><li>Total: 3 mol.</li><li>X = 1 ÷ 3 ≈ 0,33. X<sub>agua</sub> ≈ 0,67.</li></ol><p>Respuesta: <b>≈ 0,33</b>.</p></div>`
],
nuevas: [
{t:"Materia completa: cuadro de unidades y conversiones", body:`
<h4>Cuadro resumen</h4>
<table class="qtable"><tr><th>Unidad</th><th>Numerador</th><th>Denominador</th><th>Tipo</th></tr>
<tr><td>% m/m</td><td>g soluto</td><td>g disolución (× 100)</td><td>física</td></tr>
<tr><td>% m/v</td><td>g soluto</td><td>mL disolución (× 100)</td><td>física</td></tr>
<tr><td>% v/v</td><td>mL soluto</td><td>mL disolución (× 100)</td><td>física</td></tr>
<tr><td>ppm</td><td>mg soluto</td><td>kg (o L) de disolución</td><td>física</td></tr>
<tr><td>Molaridad (M)</td><td>mol soluto</td><td>L disolución</td><td>química</td></tr>
<tr><td>Molalidad (m)</td><td>mol soluto</td><td>kg disolvente</td><td>química</td></tr>
<tr><td>Fracción molar (X)</td><td>mol de un componente</td><td>mol totales</td><td>química</td></tr></table>
<p class="key">Las únicas que usan el <b>disolvente</b> en el denominador son la molalidad (kg de disolvente). Todas las demás usan la <b>disolución</b>.</p>
<h4>Cómo pasar de una unidad a otra</h4>
<ol><li>Elige una cantidad base cómoda: 100 g de disolución (si te dan % m/m), 100 mL (si te dan % m/v) o 1 L (si te dan molaridad).</li><li>Calcula gramos y moles de soluto en esa base.</li><li>Si necesitas pasar entre masa y volumen de disolución, usa la densidad.</li><li>Si necesitas el disolvente, réstale el soluto a la disolución (en masa).</li></ol>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una disolución de glucosa es 0,5 M. ¿Cuál es su % m/v? (glucosa = 180 g/mol)</b></p><ol class="steps"><li>En 1 L hay 0,5 mol → 0,5 · 180 = 90 g.</li><li>90 g en 1.000 mL → 9 g en 100 mL.</li></ol><p>Respuesta: <b>9% m/v</b>.</p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Una disolución al 20% m/m de NaOH (40 g/mol). ¿Cuál es su molalidad?</b></p><ol class="steps"><li>En 100 g de disolución: 20 g de NaOH y 80 g de agua.</li><li>n = 20 ÷ 40 = 0,5 mol.</li><li>m = 0,5 ÷ 0,080 = 6,25 mol/kg.</li></ol><p>Respuesta: <b>6,25 m</b>.</p></div>
<h4>Material de laboratorio</h4>
<ul><li><b>Balanza:</b> para masar el soluto sólido.</li><li><b>Matraz aforado:</b> tiene una marca que indica un volumen exacto; se usa para preparar disoluciones de molaridad precisa.</li><li><b>Pipeta:</b> mide volúmenes exactos pequeños (útil en diluciones).</li><li><b>Probeta:</b> mide volúmenes con menos precisión.</li><li><b>Vaso de precipitado:</b> sirve para disolver y calentar, no para medir con precisión.</li></ul>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. La etiqueta de un suero dice "NaCl 0,9% m/v". ¿Cuántos gramos de sal recibe un paciente al que se le administran 500 mL?</b></p>
<ol class="steps"><li>0,9 g por cada 100 mL.</li><li>500 mL son 5 veces 100 mL → 0,9 · 5 = 4,5 g.</li></ol><p>Respuesta: <b>4,5 g</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Dos estudiantes preparan disoluciones: Ana disuelve 10 g de azúcar en 90 g de agua; Benja disuelve 10 g de azúcar en 100 g de agua. ¿Cuál(es) es (son) correcta(s)? I. La de Ana es 10% m/m. II. La de Benja es 10% m/m. III. La de Ana es más concentrada.</b></p>
<ol class="steps"><li>Ana: 10 ÷ (10 + 90) · 100 = 10%. I correcta.</li><li>Benja: 10 ÷ 110 · 100 ≈ 9,1%. II incorrecta (es el error de dividir por el disolvente).</li><li>10% &gt; 9,1%: III correcta.</li></ol><p>Respuesta: <b>solo I y III</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Un análisis detecta 0,15 mg de plomo en 500 mL de agua de una llave. ¿Cuál es la concentración en ppm (mg/L)?</b></p>
<ol class="steps"><li>500 mL = 0,5 L.</li><li>0,15 ÷ 0,5 = 0,3 mg/L.</li></ol><p>Respuesta: <b>0,3 ppm</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Se tienen 200 mL de KOH 0,5 M (KOH = 56 g/mol). ¿Cuál(es) es (son) correcta(s)? I. Contiene 0,1 mol de KOH. II. Contiene 5,6 g de KOH. III. Si se toman 50 mL, su concentración es 0,125 M.</b></p>
<ol class="steps"><li>n = 0,5 · 0,2 = 0,1 mol. I correcta.</li><li>0,1 · 56 = 5,6 g. II correcta.</li><li>Tomar una porción no cambia la concentración: sigue siendo 0,5 M (cambia la cantidad de soluto, que es 0,025 mol). III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Una disolución acuosa de un soluto tiene fracción molar 0,1. Si contiene 1 mol de soluto, ¿cuántos gramos de agua hay?</b></p>
<ol class="steps"><li>X = 1 ÷ (1 + n<sub>agua</sub>) = 0,1 → 1 + n<sub>agua</sub> = 10 → n<sub>agua</sub> = 9 mol.</li><li>9 · 18 = 162 g.</li></ol><p>Respuesta: <b>162 g de agua</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>6. Un pisco tiene 40% v/v de alcohol y una botella contiene 750 mL. ¿Qué volumen de alcohol contiene?</b></p>
<ol class="steps"><li>40 mL de alcohol por cada 100 mL.</li><li>750 · 40 ÷ 100 = 300 mL.</li></ol><p>Respuesta: <b>300 mL</b>.</p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Dividir por la masa del disolvente en el % m/m.</b> Se divide por la disolución (soluto + disolvente).</li>
<li><b>Usar mL en la molaridad.</b> Siempre litros.</li>
<li><b>Confundir molaridad (M, L de disolución) con molalidad (m, kg de disolvente).</b></li>
<li><b>Creer que una porción tiene menor concentración.</b> Si sacas 10 mL de una disolución 1 M, esos 10 mL son 1 M.</li>
<li><b>Olvidar pasar el agua a moles</b> en la fracción molar.</li>
<li><b>Sumar volúmenes de soluto y disolvente</b> para obtener el volumen de la disolución: en general no son exactamente aditivos (por eso se afora).</li>
<li><b>Mezclar mg con g en ppm.</b> ppm = mg/L (o mg/kg).</li>
<li><b>Usar la masa de la disolución como masa de agua</b> en la molalidad: hay que restar el soluto.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) Se disuelven 25 g de sal en 225 g de agua. Calcula el % m/m.</p><details><summary>Ver solución</summary><p>25 ÷ 250 · 100 = 10%.</p></details></li>
<li><p>(Básico) ¿Cuántos gramos de soluto hay en 300 mL de una disolución al 4% m/v?</p><details><summary>Ver solución</summary><p>4 · 3 = 12 g.</p></details></li>
<li><p>(Básico) Calcula la molaridad de 2 mol de soluto en 4 L de disolución.</p><details><summary>Ver solución</summary><p>2 ÷ 4 = 0,5 M.</p></details></li>
<li><p>(Básico) Se disuelven 15 mL de alcohol hasta completar 250 mL. ¿Cuál es el % v/v?</p><details><summary>Ver solución</summary><p>15 ÷ 250 · 100 = 6% v/v.</p></details></li>
<li><p>(Intermedio) ¿Cuántos gramos de NaCl (58,5 g/mol) se necesitan para 500 mL de disolución 0,2 M?</p><details><summary>Ver solución</summary><p>0,2 · 0,5 = 0,1 mol → 0,1 · 58,5 = 5,85 g.</p></details></li>
<li><p>(Intermedio) Se disuelven 4,9 g de H₂SO₄ (98 g/mol) en agua hasta 250 mL. ¿Cuál es la molaridad?</p><details><summary>Ver solución</summary><p>4,9 ÷ 98 = 0,05 mol; 0,05 ÷ 0,25 = 0,2 M.</p></details></li>
<li><p>(Intermedio) Se disuelven 0,5 mol de urea en 2.000 g de agua. ¿Cuál es la molalidad?</p><details><summary>Ver solución</summary><p>0,5 ÷ 2 = 0,25 m.</p></details></li>
<li><p>(Intermedio) Un agua mineral tiene 0,8 ppm de flúor. ¿Cuántos mg de flúor hay en 2,5 L?</p><details><summary>Ver solución</summary><p>0,8 · 2,5 = 2 mg.</p></details></li>
<li><p>(Intermedio) Se mezclan 3 mol de metanol con 7 mol de agua. Calcula ambas fracciones molares.</p><details><summary>Ver solución</summary><p>X<sub>metanol</sub> = 3 ÷ 10 = 0,3; X<sub>agua</sub> = 0,7.</p></details></li>
<li><p>(PAES) Una disolución de NaOH es 2 M. ¿Cuál es su % m/v? (NaOH = 40 g/mol)</p><details><summary>Ver solución</summary><p>2 mol/L · 40 = 80 g/L = 8 g/100 mL → 8% m/v.</p></details></li>
<li><p>(PAES) Una disolución tiene 20% m/m y densidad 1,25 g/mL. ¿Cuántos gramos de soluto hay en 200 mL?</p><details><summary>Ver solución</summary><p>Masa de 200 mL: 200 · 1,25 = 250 g. Soluto: 20% de 250 = 50 g.</p></details></li>
<li><p>(PAES) ¿Cuál(es) es (son) correcta(s)? I. La molalidad no depende de la temperatura. II. Una disolución 1 M y otra 1 m del mismo soluto en agua tienen exactamente la misma composición. III. La suma de las fracciones molares de todos los componentes es 1.</p><details><summary>Ver solución</summary><p>I correcta (solo usa masas). II incorrecta: 1 M es por litro de disolución y 1 m por kg de disolvente; son parecidas en disoluciones diluidas pero no iguales. III correcta. Respuesta: <b>solo I y III</b>.</p></details></li>
</ol>`}
]
},

/* ======================= 11. DILUCIÓN Y MEZCLA ======================= */
"qui:dilucion": {
add: [
`<h4>Por qué funciona C₁V₁ = C₂V₂</h4>
<p>C · V es la <b>cantidad de soluto</b> (con molaridad, C · V = moles; con % m/v, C · V ÷ 100 = gramos). Al diluir, esa cantidad no cambia: lo que había antes (C₁V₁) es lo que hay después (C₂V₂).</p>
<ul><li>V₁ y V₂ deben estar en la misma unidad (ambos en mL o ambos en L).</li><li>V₂ es el volumen <b>final</b>. El agua agregada es V₂ − V₁.</li><li>El <b>factor de dilución</b> es V₂ ÷ V₁: si es 5, la concentración queda dividida por 5.</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se toman 10 mL de HCl 6 M. ¿Hasta qué volumen hay que diluir para obtener HCl 0,3 M y cuánta agua se agrega?</b></p><ol class="steps"><li>6 · 10 = 0,3 · V₂ → V₂ = 60 ÷ 0,3 = 200 mL.</li><li>Agua agregada: 200 − 10 = 190 mL.</li></ol><p>Respuesta: <b>hasta 200 mL; se agregan 190 mL de agua</b>.</p></div>
<h4>Diluciones en serie</h4>
<p>Si diluyes 1 en 10 (10 mL llevados a 100 mL) y repites el proceso con la nueva disolución, cada paso divide por 10: 1 M → 0,1 M → 0,01 M. Se usa en microbiología y en análisis clínicos para llegar a concentraciones muy bajas con precisión.</p>
<p class="key"><b>Ojo:</b> en el laboratorio se agrega siempre el ácido concentrado <b>sobre el agua</b> y no al revés, porque la mezcla libera mucho calor y podría salpicar.</p>`,
`<h4>Casos de mezclas</h4>
<ul><li><b>Mismo soluto:</b> suma la cantidad de soluto y divide por el volumen total (suponiendo volúmenes aditivos).</li><li><b>Con agua pura:</b> el agua es una "disolución" de concentración 0; equivale a diluir.</li><li><b>Tres o más disoluciones:</b> la misma idea: Σ(C · V) ÷ ΣV.</li><li><b>Solutos distintos que no reaccionan:</b> cada uno se diluye por separado en el volumen total.</li></ul>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se mezclan 100 mL de NaCl 0,2 M con 100 mL de KCl 0,4 M. ¿Cuál es la concentración de cada sal y la de iones Cl⁻?</b></p><ol class="steps"><li>Volumen total: 200 mL (cada sal se diluye a la mitad).</li><li>NaCl: 0,2 · 100 ÷ 200 = 0,1 M. KCl: 0,4 · 100 ÷ 200 = 0,2 M.</li><li>Cada sal aporta un Cl⁻: 0,1 + 0,2 = 0,3 M de Cl⁻.</li></ol><p>Respuesta: <b>NaCl 0,1 M; KCl 0,2 M; Cl⁻ 0,3 M</b>.</p></div>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se mezclan 100 mL de 1 M, 200 mL de 2 M y 200 mL de 0,5 M del mismo soluto. ¿Concentración final?</b></p><ol class="steps"><li>Moles: 0,1 · 1 + 0,2 · 2 + 0,2 · 0,5 = 0,1 + 0,4 + 0,1 = 0,6 mol.</li><li>Volumen: 0,5 L.</li><li>0,6 ÷ 0,5 = 1,2 M.</li></ol><p>Respuesta: <b>1,2 M</b>.</p></div>`,
`<h4>Evaporación con límite</h4>
<p>Al evaporar disolvente la concentración sube, pero no indefinidamente: cuando se alcanza la solubilidad, la disolución queda saturada y el exceso <b>cristaliza</b>. Así se obtiene la sal en las salinas.</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se tienen 400 mL de una disolución 0,5 M y se evaporan 150 mL de agua. ¿Cuál es la nueva concentración?</b></p><ol class="steps"><li>Volumen final: 400 − 150 = 250 mL.</li><li>0,5 · 400 = C₂ · 250 → C₂ = 200 ÷ 250 = 0,8 M.</li></ol><p>Respuesta: <b>0,8 M</b>.</p></div>
<p class="key"><b>Ojo:</b> si te dicen "se evaporan 150 mL", el volumen final es 250 mL; si te dicen "se evapora hasta 150 mL", el volumen final es 150 mL. Lee con cuidado.</p>`
],
nuevas: [
{t:"Materia completa: problemas combinados de dilución y mezcla", body:`
<h4>Una sola idea para todo</h4>
<p class="key">cantidad de soluto = concentración · volumen, y el soluto no se crea ni se pierde al diluir, mezclar o evaporar.</p>
<table class="qtable"><tr><th>Operación</th><th>Soluto</th><th>Volumen</th><th>Concentración</th></tr>
<tr><td>Agregar agua (diluir)</td><td>igual</td><td>sube</td><td>baja</td></tr>
<tr><td>Evaporar agua</td><td>igual</td><td>baja</td><td>sube</td></tr>
<tr><td>Sacar una porción</td><td>baja (proporcional)</td><td>baja</td><td>igual</td></tr>
<tr><td>Mezclar dos del mismo soluto</td><td>se suma</td><td>se suma</td><td>queda entre ambas</td></tr>
<tr><td>Agregar más soluto (sin cambiar V)</td><td>sube</td><td>casi igual</td><td>sube</td></tr></table>
<h4>Diseñar una mezcla para obtener cierta concentración</h4>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se necesita 1 L de disolución 1,5 M mezclando una 1 M con otra 3 M. ¿Cuánto de cada una?</b></p><ol class="steps"><li>Sea x el volumen de 1 M e y el de 3 M (en L): x + y = 1.</li><li>Moles: 1 · x + 3 · y = 1,5.</li><li>Restando: 2y = 0,5 → y = 0,25 L; x = 0,75 L.</li><li>Comprueba: 0,75 + 0,75 = 1,5 mol en 1 L ✓.</li></ol><p>Respuesta: <b>750 mL de 1 M y 250 mL de 3 M</b>.</p></div>
<h4>Mezclar con distintas unidades</h4>
<p>Si una disolución viene en % m/v y otra en molaridad, pasa ambas a la misma unidad antes de mezclar (por ejemplo, a gramos o moles de soluto).</p>
<div class="ex"><span class="ex-l">paso a paso</span><p><b>Se mezclan 200 mL de NaOH 1 M con 300 mL de NaOH al 4% m/v (NaOH = 40 g/mol). ¿Cuál es la molaridad final?</b></p><ol class="steps"><li>Primera: 1 · 0,2 = 0,2 mol.</li><li>Segunda: 4 g por 100 mL → 12 g en 300 mL → 12 ÷ 40 = 0,3 mol.</li><li>Total: 0,5 mol en 0,5 L → 1 M.</li></ol><p>Respuesta: <b>1 M</b>.</p></div>
<h4>Gráfico concentración vs. volumen</h4>
<p>Al diluir una misma cantidad de soluto, C y V son <b>inversamente proporcionales</b> (C · V = constante): el gráfico es una curva que baja (hipérbola). Si el volumen se duplica, la concentración se reduce a la mitad.</p>
<table class="qtable"><tr><th>V (mL)</th><th>100</th><th>200</th><th>400</th><th>800</th></tr><tr><td>C (M) partiendo de 0,8 M en 100 mL</td><td>0,8</td><td>0,4</td><td>0,2</td><td>0,1</td></tr></table>`},
{t:"Ejemplos resueltos estilo PAES", body:`
<div class="ex"><span class="ex-l">paso a paso</span><p><b>1. Un jugo concentrado indica: "mezclar 1 parte de jugo con 4 partes de agua". Si el concentrado tiene 50 g de azúcar por litro, ¿qué concentración tiene el jugo listo?</b></p>
<ol class="steps"><li>1 parte de jugo en 5 partes totales: factor de dilución 5.</li><li>50 ÷ 5 = 10 g/L.</li><li>Error típico: dividir por 4 (solo el agua) y obtener 12,5 g/L.</li></ol><p>Respuesta: <b>10 g/L</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>2. Se toman 25 mL de una disolución 2 M y se llevan a 100 mL con agua. ¿Cuál(es) es (son) correcta(s)? I. La nueva concentración es 0,5 M. II. Se agregaron 75 mL de agua. III. Los moles de soluto bajaron a la cuarta parte.</b></p>
<ol class="steps"><li>2 · 25 = C₂ · 100 → C₂ = 0,5 M. I correcta.</li><li>100 − 25 = 75 mL. II correcta.</li><li>Los moles se mantienen (0,05 mol); lo que bajó a la cuarta parte fue la concentración. III incorrecta.</li></ol><p>Respuesta: <b>solo I y II</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>3. Se mezclan 200 mL de HCl 0,6 M con 100 mL de agua destilada. ¿Cuál es la concentración final?</b></p>
<ol class="steps"><li>Moles: 0,6 · 0,2 = 0,12 mol.</li><li>Volumen final: 300 mL = 0,3 L.</li><li>0,12 ÷ 0,3 = 0,4 M.</li></ol><p>Respuesta: <b>0,4 M</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>4. Un técnico debe preparar 2 L de disolución al 0,5% m/v de cloro a partir de un cloro comercial al 5% m/v. ¿Qué volumen de cloro comercial necesita?</b></p>
<ol class="steps"><li>5 · V₁ = 0,5 · 2.000 mL.</li><li>V₁ = 1.000 ÷ 5 = 200 mL.</li><li>Se completan con agua hasta 2 L (se agregan 1.800 mL).</li></ol><p>Respuesta: <b>200 mL</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>5. Se mezclan volúmenes iguales de dos disoluciones de glucosa, una 0,2 M y otra 0,6 M. ¿Qué afirmación es correcta?</b></p><p>A) La concentración final es 0,8 M. B) Es 0,4 M. C) Es 0,6 M. D) No se puede saber sin el volumen exacto.</p>
<ol class="steps"><li>Con volúmenes iguales V: (0,2V + 0,6V) ÷ 2V = 0,4 M, sin importar cuánto valga V.</li><li>A suma concentraciones (error). D es falsa porque V se simplifica.</li></ol><p>Respuesta: <b>B</b>.</p></div>

<div class="ex"><span class="ex-l">paso a paso</span><p><b>6. En una salina se deja evaporar agua de mar con 35 g/L de sales. Si de 1.000 L quedan 100 L antes de que empiece a cristalizar la sal, ¿qué concentración alcanzó?</b></p>
<ol class="steps"><li>Sales totales: 35 · 1.000 = 35.000 g.</li><li>En 100 L: 35.000 ÷ 100 = 350 g/L.</li><li>Equivale a multiplicar la concentración por 10 (el volumen bajó a la décima parte).</li></ol><p>Respuesta: <b>350 g/L</b>.</p></div>`},
{t:"Errores típicos y trampas", body:`
<ul>
<li><b>Confundir V₂ con el agua agregada.</b> V₂ es el volumen final; el agua es V₂ − V₁.</li>
<li><b>Sumar concentraciones al mezclar.</b> Se suman cantidades de soluto, no concentraciones.</li>
<li><b>Promediar sin ponderar.</b> Solo con volúmenes iguales la concentración final es el promedio simple.</li>
<li><b>Mezclar unidades</b> (M con % m/v, o mL con L) sin convertir.</li>
<li><b>Creer que diluir cambia los moles.</b> Solo cambia el volumen.</li>
<li><b>Olvidar que al mezclar solutos distintos cada uno se diluye.</b> No se suman sus concentraciones como si fueran el mismo soluto (salvo los iones comunes, como el Cl⁻).</li>
<li><b>"Se evaporan" vs. "se evapora hasta".</b> Cambia el volumen final.</li>
<li><b>Pensar que la concentración final puede quedar fuera del rango</b> de las iniciales al mezclar el mismo soluto. Siempre queda entre la menor y la mayor.</li>
</ul>`},
{t:"Guía de ejercicios", body:`
<ol>
<li><p>(Básico) 50 mL de una disolución 4 M se diluyen hasta 200 mL. ¿Nueva concentración?</p><details><summary>Ver solución</summary><p>4 · 50 = C₂ · 200 → C₂ = 1 M.</p></details></li>
<li><p>(Básico) ¿Qué volumen de una disolución 5 M se necesita para preparar 250 mL de 1 M?</p><details><summary>Ver solución</summary><p>5 · V₁ = 1 · 250 → V₁ = 50 mL.</p></details></li>
<li><p>(Básico) Una disolución se diluye al triple de su volumen. ¿Qué pasa con su concentración?</p><details><summary>Ver solución</summary><p>Queda a la tercera parte.</p></details></li>
<li><p>(Intermedio) ¿Cuánta agua hay que agregar a 100 mL de una disolución al 12% m/v para dejarla al 3% m/v?</p><details><summary>Ver solución</summary><p>12 · 100 = 3 · V₂ → V₂ = 400 mL. Agua: 300 mL.</p></details></li>
<li><p>(Intermedio) Se mezclan 150 mL de 2 M con 350 mL de 1 M del mismo soluto. ¿Concentración final?</p><details><summary>Ver solución</summary><p>Moles: 0,3 + 0,35 = 0,65 mol; volumen 0,5 L → 1,3 M.</p></details></li>
<li><p>(Intermedio) 500 mL de una disolución al 2% m/v se evaporan hasta 200 mL. ¿Nueva concentración?</p><details><summary>Ver solución</summary><p>2 · 500 = C₂ · 200 → C₂ = 5% m/v.</p></details></li>
<li><p>(Intermedio) Se mezclan 400 mL de NaCl 0,5 M con 100 mL de agua. ¿Cuántos moles de NaCl hay y cuál es la concentración final?</p><details><summary>Ver solución</summary><p>0,5 · 0,4 = 0,2 mol (no cambian). 0,2 ÷ 0,5 = 0,4 M.</p></details></li>
<li><p>(Intermedio) Se diluye 1 mL de una disolución 2 M hasta 10 mL, y luego 1 mL de esa nueva disolución hasta 10 mL. ¿Concentración final?</p><details><summary>Ver solución</summary><p>Cada paso divide por 10: 2 → 0,2 → 0,02 M.</p></details></li>
<li><p>(PAES) Se mezclan 100 mL de una disolución al 10% m/v con 400 mL al 5% m/v del mismo soluto. ¿Cuál(es) es (son) correcta(s)? I. La concentración final es 6% m/v. II. La masa total de soluto es 30 g. III. La concentración final es 7,5% m/v.</p><details><summary>Ver solución</summary><p>Soluto: 10 + 20 = 30 g; volumen 500 mL → 30 ÷ 500 · 100 = 6%. I y II correctas; III es el promedio simple (error). Respuesta: <b>solo I y II</b>.</p></details></li>
<li><p>(PAES) Se necesitan 500 mL de disolución 0,4 M mezclando una 0,2 M con una 1 M. ¿Qué volumen de cada una?</p><details><summary>Ver solución</summary><p>x + y = 0,5 L; 0,2x + 1y = 0,2 mol. Restando 0,2 · (x + y) = 0,1: 0,8y = 0,1 → y = 0,125 L. x = 0,375 L. Es decir, 375 mL de 0,2 M y 125 mL de 1 M. Comprueba: 0,075 + 0,125 = 0,2 mol ✓.</p></details></li>
<li><p>(PAES) Un estudiante grafica concentración vs. volumen final al diluir siempre la misma muestra. ¿Qué forma tiene el gráfico y por qué?</p><details><summary>Ver solución</summary><p>Una curva decreciente (hipérbola): C · V es constante porque la cantidad de soluto no cambia, así que C y V son inversamente proporcionales.</p></details></li>
<li><p>(PAES) Se mezclan 50 mL de CaCl₂ 0,2 M con 50 mL de NaCl 0,2 M. ¿Cuál es la concentración de Cl⁻ en la mezcla?</p><details><summary>Ver solución</summary><p>Cada sal queda 0,1 M en 100 mL. CaCl₂ aporta 2 Cl⁻: 0,2 M; NaCl aporta 1: 0,1 M. Total Cl⁻: 0,3 M.</p></details></li>
</ol>`}
]
}

});
