/* PAES Ciencias: Biología. */
window.PRUEBAS = window.PRUEBAS || {};
(function(){
const C=window.CIENCIAS;
const P = window.PRUEBAS.bio = {temas:[]};
Object.assign(P,{
 id:"bio", short:"BIO", name:"Ciencias · Biología", tipo:"Electiva",
 kicker:"Ciencias · PAES 2027",
 h1:`Ciencias<br><em>Biología</em>`,
 lead:`Todos los temas de Biología del temario 2027, del módulo común y del electivo, explicados con ejemplos y con preguntas estilo PAES.`,
 facts:C.facts,
 ejes:[{id:"C",name:"Organización celular"},{id:"P",name:"Procesos y funciones"},{id:"H",name:"Herencia y evolución"},{id:"O",name:"Organismo y ambiente"},{id:"K",name:"Habilidades científicas"}],
 radar:{rows:[{label:"Biología en la PAES de Invierno · Adm. 2027",sub:"18 del común + 26 del electivo",parts:[["C",8],["P",13],["H",14],["O",8],["K",1]]}],total:44,
   note:C.estructura+` En junio, lo que más salió fue reproducción (13) y herencia y evolución (14).`},
 novedades:`Respecto del temario anterior se agregaron <mark>el sistema nervioso</mark> (neurona, impulso nervioso, sinapsis, arco reflejo, efectos de drogas) y <mark>los aspectos biológicos de la sexualidad y reproducción</mark>. El sistema nervioso no salió en junio porque esa prueba usó el temario anterior: es probable que aparezca.`,
 formatos:[["Interpretar gráficos","Curvas hormonales del ciclo, fotosíntesis según la luz, cantidad de ADN en el ciclo celular."],["Experimentos","Identificar variables, hipótesis y conclusiones con contenido biológico."],["Relación estructura-función","Por qué una célula tiene muchas mitocondrias, microvellosidades o mucho retículo."]],
 plan:[["Semana 1","Temas 4, 5 y 3: reproducción, sexualidad y sistema nervioso (nuevo)."],["Semana 2","Temas 1, 2, 6 y 7: célula, transporte, mitosis y meiosis."],["Semana 3","Temas 8, 9 y 10: manipulación genética, evolución y fotosíntesis. Más Física y Química del módulo común."],["Última semana","Tema 11 y ensayos oficiales con reloj (2 h 40 min)."]],
});
P.temas.push(
{id:"celula",eje:"C",n:1,name:"La célula y sus organelos",inv:7,range:"5–8",mid:6.5,level:"siempre",
 intro:`Tipos de célula y la función de cada organelo. Es la base de casi todo lo demás y salió 7 veces en junio (2 en el común y 5 en el electivo).`,
 partes:[
  {t:"Procariotas y eucariotas",body:`<p>Todos los seres vivos están formados por células. Hay dos grandes tipos:</p>
  <ul class="steps"><li><b>Procariota:</b> sin núcleo; su ADN (circular) está libre en el citoplasma, en una zona llamada nucleoide. No tiene organelos con membrana. Tiene ribosomas, membrana, pared celular y a veces cápsula y flagelo. Ejemplo: las bacterias</li><li><b>Eucariota:</b> con núcleo, donde está el ADN, y organelos rodeados de membrana. Ejemplos: células de animales, plantas y hongos</li></ul>
  ${EX(`Una bacteria de yogur es procariota. Una célula de la mejilla es eucariota animal`)}
  <p class="key">Los ribosomas y la membrana plasmática están en ambos tipos de célula.</p>`},
  {t:"Organelos y funciones",body:`<ul class="steps"><li><b>Núcleo:</b> guarda el ADN y controla la célula. <b>Nucléolo:</b> forma ribosomas</li><li><b>Ribosomas:</b> fabrican proteínas</li><li><b>Retículo endoplasmático rugoso (RER):</b> tiene ribosomas; fabrica y transporta proteínas</li><li><b>Retículo liso (REL):</b> fabrica lípidos y ayuda a eliminar tóxicos</li><li><b>Aparato de Golgi:</b> modifica, empaqueta y envía proteínas fuera de la célula</li><li><b>Lisosomas:</b> digieren sustancias dentro de la célula</li><li><b>Peroxisomas:</b> degradan sustancias como el peróxido de hidrógeno</li><li><b>Mitocondrias:</b> respiración celular; producen la energía (ATP)</li><li><b>Cloroplastos:</b> fotosíntesis (solo en plantas y algas)</li><li><b>Vacuolas:</b> almacenan agua y sustancias</li><li><b>Citoesqueleto:</b> da forma y permite el movimiento interno</li><li><b>Centriolos:</b> organizan la división en células animales · <b>Cilios y flagelos:</b> movimiento</li></ul>
  ${EX(`Una célula que exporta muchas enzimas tiene mucho RER (para fabricarlas) y mucho Golgi (para empaquetarlas y enviarlas)`)}
  ${EX(`Una célula muscular, que gasta mucha energía, tiene muchas mitocondrias`)}`},
  {t:"Célula animal y célula vegetal",body:`<ul class="steps"><li><b>Solo en la vegetal:</b> pared celular de celulosa, cloroplastos y una vacuola central grande</li><li><b>Solo en la animal:</b> centriolos; los lisosomas son más abundantes</li><li><b>En ambas:</b> núcleo, mitocondrias, ribosomas, retículos, Golgi y membrana</li></ul>
  ${EX(`Una célula con pared y cloroplastos es vegetal. Ojo: las plantas también tienen mitocondrias`)}`}
 ],
 formulas:[["Procariota: sin núcleo · Eucariota: con núcleo",""],["Proteínas: ribosomas, RER y Golgi",""],["Energía: mitocondria · Fotosíntesis: cloroplasto",""]],
 truco:"Piensa en la célula como una fábrica: el núcleo es la gerencia, los ribosomas los obreros, el Golgi el despacho y la mitocondria la central eléctrica.",
 errores:[{bad:"Las plantas no tienen mitocondrias",good:"sí tienen",why:"Hacen fotosíntesis y también respiración celular."},{bad:"Las bacterias no tienen ribosomas",good:"sí tienen",why:"Los ribosomas están en todas las células; lo que no tienen es núcleo."}],
 qs:[
  {lvl:1,st:"Organelos",p:`¿En qué organelo ocurre la respiración celular?`,o:["Mitocondria","Cloroplasto","Aparato de Golgi","Lisosoma"],ex:`La <b>mitocondria</b> produce la energía (ATP) de la célula.`},
  {lvl:1,st:"Procariotas",p:`¿Qué estructura está presente tanto en células procariotas como eucariotas?`,o:["Ribosomas","Núcleo","Mitocondrias","Retículo endoplasmático"],ex:`Los procariotas no tienen organelos con membrana, pero sí <b>ribosomas</b>.`},
  {lvl:2,st:"Estructura y función",p:`Una célula tiene abundante retículo endoplasmático rugoso y un aparato de Golgi muy desarrollado. ¿Qué función cumple probablemente?`,o:["Fabricar y secretar proteínas","Almacenar agua y sales en vacuolas","Captar luz y sintetizar glucosa","Producir y acumular lípidos de reserva"],ex:`El RER fabrica proteínas y el Golgi las envía: es una célula <b>secretora de proteínas</b>, como las del páncreas.`},
  {lvl:2,st:"Vegetal y animal",p:`¿Qué estructura tiene una célula vegetal y no una animal?`,o:["Pared celular de celulosa","Membrana plasmática","Mitocondrias","Ribosomas"],ex:`La <b>pared celular</b> (y los cloroplastos) son exclusivos de la célula vegetal.`},
  {lvl:2,st:"Organelos",p:`¿Cuál es la función de los lisosomas?`,o:["Digerir sustancias dentro de la célula","Fabricar proteínas","Almacenar el ADN","Realizar la fotosíntesis"],ex:`Contienen enzimas para la <b>digestión intracelular</b>.`},
  {lvl:3,st:"Estructura y función",p:`Al observar al microscopio una célula, se ve una cantidad muy alta de mitocondrias. ¿Qué se puede inferir?`,o:["Que tiene un alto gasto de energía, como una célula muscular","Que capta la luz y fabrica su propio alimento por fotosíntesis","Que es una célula procariota con gran actividad metabólica","Que ha perdido para siempre la capacidad de dividirse"],ex:`Muchas mitocondrias = mucha producción de ATP: <b>alto gasto energético</b>.`},
  {lvl:3,st:"Clasificar",p:`Una célula no tiene núcleo definido, su ADN es circular y tiene pared celular. ¿Qué tipo de célula es?`,o:["Procariota, como una bacteria","Eucariota vegetal con pared de celulosa","Eucariota animal sin organelos","Eucariota de un hongo unicelular"],ex:`Sin núcleo y con ADN circular: <b>procariota</b>.`}
 ],
 guias:[]},

{id:"membrana",eje:"C",n:2,name:"Membrana, transporte y células especializadas",inv:1,range:"1–3",mid:2,level:"frecuente",
 intro:`Cómo entran y salen sustancias de la célula, y por qué cada tipo de célula tiene la forma y los organelos que tiene.`,
 partes:[
  {t:"La membrana plasmática",body:`<p>Es una <b>bicapa de fosfolípidos</b> con proteínas incrustadas (modelo de mosaico fluido). Es <b>semipermeable</b>: deja pasar algunas sustancias y otras no.</p>
  ${EX(`El oxígeno y el CO₂, que son pequeños, la atraviesan fácilmente; la glucosa necesita proteínas de transporte`)}`},
  {t:"Transporte pasivo y activo",body:`${ST("Pasivo: sin gasto de energía, a favor de la concentración")}
  <ul class="steps"><li><b>Difusión simple:</b> de donde hay más a donde hay menos. Ejemplo: O₂ y CO₂</li><li><b>Difusión facilitada:</b> igual, pero a través de proteínas. Ejemplo: glucosa</li><li><b>Osmosis:</b> paso de <b>agua</b> hacia donde hay más soluto</li></ul>
  ${EX(`Un glóbulo rojo en agua destilada (medio hipotónico) recibe agua, se hincha y puede reventar. En agua muy salada (hipertónico) pierde agua y se arruga. En suero fisiológico (isotónico) no cambia`)}
  ${EX(`Una papa en agua con mucha sal pierde masa: el agua sale de sus células hacia el medio más concentrado`)}
  ${ST("Activo: con gasto de ATP, en contra de la concentración")}
  ${EX(`La bomba de sodio y potasio saca Na⁺ y mete K⁺ aunque haya más afuera o adentro`)}
  ${ST("Por vesículas")}
  <p><b>Endocitosis:</b> la membrana envuelve algo para meterlo. <b>Exocitosis:</b> una vesícula se fusiona con la membrana para sacar algo, como las enzimas que secreta el páncreas.</p>`},
  {t:"Células especializadas",body:`<p>La forma y los organelos de una célula dependen de su función:</p>
  <ul class="steps"><li><b>Enterocito</b> (intestino): tiene <b>microvellosidades</b> que aumentan la superficie para absorber nutrientes</li><li><b>Célula muscular esquelética:</b> larga, con varios núcleos, muchas mitocondrias y fibras contráctiles</li><li><b>Neurona:</b> dendritas para recibir señales y un axón largo para conducirlas</li><li><b>Célula secretora del páncreas:</b> mucho RER, Golgi y vesículas para fabricar y secretar enzimas</li></ul>
  ${EX(`Si las microvellosidades se dañan (como en la enfermedad celíaca), disminuye la absorción de nutrientes`)}`}
 ],
 formulas:[["Pasivo: sin ATP · Activo: con ATP",""],["Osmosis: el agua va hacia más soluto",""],["Hipotónico: entra agua · Hipertónico: sale agua",""]],
 truco:"En osmosis, piensa que \"el agua persigue a la sal\".",
 errores:[{bad:"En osmosis se mueve el soluto",good:"se mueve el agua",why:"El soluto no atraviesa la membrana; el agua sí."},{bad:"Difusión facilitada gasta ATP",good:"no gasta",why:"Usa proteínas, pero sigue siendo pasiva."}],
 qs:[
  {lvl:1,st:"Osmosis",p:`¿Qué es la osmosis?`,o:["El paso de agua a través de una membrana hacia el lado donde hay más soluto","El paso de soluto por una membrana hacia donde hay más agua disponible","El paso de agua en contra de su gradiente, usando energía del ATP","La salida de líquidos desde la célula dentro de vesículas"],ex:`Es el movimiento del <b>agua</b> hacia el lado más concentrado.`},
  {lvl:2,st:"Osmosis",p:`¿Qué le ocurre a un glóbulo rojo puesto en agua destilada?`,o:["Entra agua, se hincha y puede romperse","Sale agua de la célula y se arruga","No le ocurre nada, pues el agua no cruza membranas","Salen sus sales y conserva la forma"],ex:`El agua destilada es hipotónica: <b>entra agua</b> a la célula.`},
  {lvl:2,st:"Tipos de transporte",p:`¿Qué tipo de transporte requiere gasto de ATP?`,o:["Transporte activo","Difusión simple","Difusión facilitada","Osmosis"],ex:`El <b>transporte activo</b> mueve sustancias en contra de su concentración y gasta energía.`},
  {lvl:2,st:"Especialización",p:`¿Qué función cumplen las microvellosidades de los enterocitos?`,o:["Aumentar la superficie de absorción de nutrientes","Producir las enzimas que secreta el páncreas","Impulsar el alimento a lo largo del intestino","Impedir que las bacterias entren a la célula"],ex:`Multiplican la superficie de la membrana: <b>más absorción</b>.`},
  {lvl:3,st:"Experimento",p:`Un trozo de papa se deja en agua con mucha sal y después de una hora pesa menos. ¿Cuál es la explicación?`,o:["El agua salió de las células de la papa por osmosis, hacia el agua salada","La sal entró a las células de la papa y disolvió parte de su contenido","La papa respiró dentro del agua y perdió masa","El agua entró a la papa por transporte activo, con gasto de ATP"],ex:`El medio es hipertónico: <b>el agua sale</b> de las células.`},
  {lvl:3,st:"Especialización",p:`¿Por qué una célula del páncreas que secreta enzimas tiene muchas vesículas?`,o:["Porque las enzimas se secretan por exocitosis, dentro de vesículas","Porque almacena en ellas el agua que necesita para digerir los alimentos","Porque las vesículas captan la luz y le entregan energía","Porque incorpora por endocitosis las enzimas de la sangre"],ex:`Las enzimas se empaquetan en el Golgi y salen en <b>vesículas por exocitosis</b>.`}
 ],
 guias:[]},

{id:"nervioso",eje:"P",n:3,name:"Sistema nervioso",inv:0,range:"2–4",mid:3,level:"nuevo",
 intro:`Contenido nuevo para diciembre 2026: la neurona, el impulso nervioso, la sinapsis, el arco reflejo y cómo actúan sustancias como la cafeína y el alcohol.`,
 partes:[
  {t:"Organización",body:`<p>El sistema nervioso recibe estímulos, los procesa y elabora respuestas. Junto con el sistema endocrino (hormonas), coordina el cuerpo.</p>
  <ul class="steps"><li><b>Sistema nervioso central (SNC):</b> encéfalo (cerebro, cerebelo, tronco encefálico) y médula espinal. Procesa la información</li><li><b>Sistema nervioso periférico (SNP):</b> nervios que conectan el SNC con el resto del cuerpo</li></ul>
  ${EX(`Al tocar algo caliente, los receptores de la piel envían la señal por nervios (SNP) a la médula (SNC), que ordena retirar la mano`)}`},
  {t:"La neurona y el impulso nervioso",body:`<ul class="steps"><li><b>Dendritas:</b> reciben señales</li><li><b>Cuerpo celular (soma):</b> tiene el núcleo</li><li><b>Axón:</b> conduce el impulso hacia otras células</li><li><b>Vaina de mielina:</b> envuelve el axón y hace que el impulso viaje mucho más rápido</li><li><b>Terminales del axón:</b> liberan neurotransmisores</li></ul>
  ${ST("Cómo se genera el impulso")}
  <ol class="steps"><li><b>Reposo:</b> el interior de la neurona es negativo respecto al exterior (cerca de −70 mV)</li><li><b>Despolarización:</b> un estímulo abre canales y <b>entra Na⁺</b>: el interior se vuelve positivo (potencial de acción)</li><li><b>Repolarización:</b> <b>sale K⁺</b> y el interior vuelve a ser negativo</li><li>La bomba de sodio y potasio restablece las concentraciones</li></ol>
  ${EX(`El potencial de acción viaja por el axón como una ola de despolarización. En axones con mielina "salta" entre los espacios sin mielina, y por eso es más rápido`)}`},
  {t:"La sinapsis química",body:`<p>Es la comunicación entre una neurona y otra célula. No se tocan: hay un espacio sináptico.</p>
  <ol class="steps"><li>El impulso llega al terminal del axón</li><li>Se liberan <b>neurotransmisores</b> al espacio sináptico (por exocitosis)</li><li>Se unen a <b>receptores</b> de la célula siguiente y la estimulan o la inhiben</li><li>Luego se degradan o se recapturan</li></ol>
  ${EX(`Acetilcolina (contracción muscular), dopamina (motivación y placer), serotonina (ánimo y sueño)`)}
  <p class="key">La sinapsis química va en un solo sentido: de la neurona que libera a la que recibe.</p>`},
  {t:"Arco reflejo, drogas y cuidado",body:`${ST("Arco reflejo")}
  <p>Respuesta rápida e involuntaria: <b>receptor → neurona sensitiva → médula espinal → neurona motora → efector</b> (músculo o glándula). No pasa primero por el cerebro, y por eso es tan rápida.</p>
  ${EX(`El reflejo rotuliano: un golpe bajo la rodilla hace que la pierna se estire sola`)}
  ${ST("Sustancias")}
  <ul class="steps"><li><b>Cafeína:</b> estimulante. Bloquea los receptores de adenosina (una molécula que da sensación de cansancio): disminuye el sueño</li><li><b>Alcohol:</b> depresor del SNC. Hace más lentos los reflejos y afecta la coordinación y el juicio</li><li><b>Otras drogas</b> alteran los neurotransmisores. La cocaína, por ejemplo, impide la recaptación de dopamina y genera adicción</li></ul>
  ${ST("Cuidado del sistema nervioso")}
  <p>Dormir lo suficiente, evitar drogas y prevenir traumatismos (casco, cinturón de seguridad).</p>`}
 ],
 formulas:[["SNC: encéfalo + médula · SNP: nervios",""],["Despolarización: entra Na⁺ · Repolarización: sale K⁺",""],["Arco reflejo: receptor → sensitiva → médula → motora → efector",""]],
 truco:"Dendrita recibe, axón entrega. En el impulso: primero entra sodio, después sale potasio.",
 errores:[{bad:"El reflejo lo decide el cerebro",good:"lo coordina la médula",why:"Por eso es tan rápido e involuntario."},{bad:"La cafeína da energía",good:"bloquea la sensación de cansancio",why:"Actúa sobre los receptores de adenosina."}],
 qs:[
  {lvl:1,st:"Neurona",p:`¿Qué parte de la neurona recibe las señales de otras neuronas?`,o:["Las dendritas","El axón","La vaina de mielina","Los terminales del axón"],ex:`Las <b>dendritas</b> reciben; el axón conduce.`},
  {lvl:1,st:"Organización",p:`¿Qué estructuras forman el sistema nervioso central?`,o:["El encéfalo y la médula espinal","Los nervios y los ganglios","El cerebro y los nervios","La médula espinal y los músculos"],ex:`SNC = <b>encéfalo y médula espinal</b>. Los nervios forman el periférico.`},
  {lvl:2,st:"Impulso nervioso",p:`¿Qué provoca la despolarización de la membrana de una neurona?`,o:["La entrada de iones sodio (Na⁺)","La salida de iones sodio (Na⁺)","La entrada de iones potasio (K⁺)","La liberación de neurotransmisores"],ex:`Se abren canales y <b>entra Na⁺</b>; el interior se vuelve positivo.`},
  {lvl:2,st:"Mielina",p:`¿Cuál es la función de la vaina de mielina?`,o:["Aumentar la velocidad de conducción del impulso","Producir neurotransmisores","Recibir estímulos","Nutrir a la neurona"],ex:`El impulso "salta" entre los espacios sin mielina: <b>más rápido</b>.`},
  {lvl:2,st:"Sinapsis",p:`En una sinapsis química, ¿cómo se transmite la información de una neurona a otra?`,o:["Mediante neurotransmisores liberados al espacio sináptico","Por contacto directo entre las membranas de ambas neuronas","Por el paso del impulso eléctrico a través de la sangre","Mediante hormonas que viajan por la sangre hasta la otra neurona"],ex:`Las neuronas no se tocan: se comunican con <b>neurotransmisores</b>.`},
  {lvl:3,st:"Arco reflejo",p:`¿Cuál es el orden correcto de un arco reflejo?`,o:["Receptor → neurona sensitiva → médula espinal → neurona motora → efector","Efector → neurona motora → cerebro → neurona sensitiva → receptor","Receptor → cerebro → médula espinal → efector","Receptor → neurona motora → médula espinal → neurona sensitiva → efector"],ex:`El estímulo entra por la vía <b>sensitiva</b>, se procesa en la <b>médula</b> y sale por la vía <b>motora</b>.`},
  {lvl:3,st:"Drogas",p:`¿Por qué es peligroso conducir después de beber alcohol?`,o:["Porque deprime el sistema nervioso central y hace más lentos los reflejos","Porque estimula en exceso el sistema nervioso y adelanta los reflejos","Porque impide que el oxígeno ingrese a los pulmones al respirar","Porque acelera la conducción del impulso nervioso"],ex:`El alcohol es <b>depresor del SNC</b>: reflejos lentos y peor coordinación.`}
 ],
 guias:[]},

{id:"reproduccion",eje:"P",n:4,name:"Gametos, fecundación y ciclo menstrual",inv:7,range:"5–7",mid:6,level:"siempre",
 intro:`Lo que más salió en Biología en junio: reproducción sumó 13 preguntas entre este tema y el siguiente. Lo clave son los ciclos ovárico y uterino y sus hormonas.`,
 partes:[
  {t:"Gametos y fecundación",body:`<ul class="steps"><li><b>Óvulo:</b> grande, inmóvil, con reservas de nutrientes. Se forma en los ovarios</li><li><b>Espermatozoide:</b> pequeño y móvil. Tiene cabeza (núcleo y <b>acrosoma</b>, con enzimas para atravesar las cubiertas del óvulo), pieza media (con mitocondrias que dan energía) y flagelo. Se forma en los testículos</li><li>Ambos tienen <b>23 cromosomas</b> (son haploides)</li></ul>
  <p>La <b>fecundación</b> ocurre normalmente en las <b>trompas de Falopio</b>: se unen óvulo y espermatozoide y se forma el cigoto, con 46 cromosomas, que luego se implanta en el útero.</p>
  ${EX(`23 cromosomas del padre + 23 de la madre = 46 en el cigoto`)}`},
  {t:"Sistemas reproductores",body:`<ul class="steps"><li><b>Masculino:</b> testículos (espermatozoides y testosterona), epidídimo (maduran), conductos deferentes (transporte), vesículas seminales y próstata (líquido seminal), uretra</li><li><b>Femenino:</b> ovarios (óvulos, estrógenos y progesterona), trompas de Falopio (fecundación), útero (con el endometrio, donde se implanta el embrión), vagina</li></ul>`},
  {t:"Ciclo ovárico y ciclo uterino",body:`<p>Duran en promedio 28 días y ocurren al mismo tiempo. El día 1 es el primer día de menstruación.</p>
  ${ST("Ciclo ovárico (en el ovario)")}
  <ul class="steps"><li><b>Fase folicular:</b> la FSH (de la hipófisis) hace madurar un folículo, que produce <b>estrógenos</b></li><li><b>Ovulación</b> (cerca del día 14): un <b>pico de LH</b> hace que el folículo libere el óvulo</li><li><b>Fase lútea:</b> el folículo vacío se transforma en <b>cuerpo lúteo</b>, que produce <b>progesterona</b></li></ul>
  ${ST("Ciclo uterino (en el endometrio)")}
  <ul class="steps"><li><b>Menstrual</b> (días 1 a 5): se desprende el endometrio</li><li><b>Proliferativa:</b> los estrógenos engrosan el endometrio</li><li><b>Secretora:</b> la progesterona lo mantiene y prepara para una posible implantación</li></ul>
  ${EX(`Si no hay fecundación, el cuerpo lúteo degenera, baja la progesterona y el endometrio se desprende: comienza una nueva menstruación`)}`},
  {t:"Hormonas en resumen",body:`<ul class="steps"><li><b>FSH y LH:</b> de la hipófisis. Controlan ovarios y testículos</li><li><b>Estrógenos:</b> del folículo. Engrosan el endometrio y desarrollan los caracteres sexuales femeninos</li><li><b>Progesterona:</b> del cuerpo lúteo. Mantiene el endometrio</li><li><b>Testosterona:</b> de los testículos. Formación de espermatozoides y caracteres sexuales masculinos</li></ul>
  ${EX(`En un gráfico hormonal, el pico alto y angosto cerca del día 14 es la LH; la curva que sube en la segunda mitad del ciclo es la progesterona`)}`}
 ],
 formulas:[["Fecundación: trompas de Falopio",""],["Pico de LH → ovulación",""],["Estrógenos → proliferativa · Progesterona → secretora",""]],
 truco:"FSH hace crecer el Folículo; LH \"libera\" el óvulo; Progesterona \"protege\" el endometrio.",
 errores:[{bad:"La fecundación ocurre en el útero",good:"en las trompas",why:"En el útero ocurre la implantación."},{bad:"La menstruación la causa un aumento de hormonas",good:"una caída de progesterona",why:"Sin progesterona el endometrio no se mantiene."}],
 qs:[
  {lvl:1,st:"Fecundación",p:`¿Dónde ocurre normalmente la fecundación en el ser humano?`,o:["En las trompas de Falopio","En el útero","En el ovario","En la vagina"],ex:`En las <b>trompas</b>. El útero es donde se implanta el embrión.`},
  {lvl:1,st:"Gametos",p:`¿Qué estructura del espermatozoide contiene enzimas que le permiten atravesar las cubiertas del óvulo?`,o:["El acrosoma","El flagelo","La pieza media","El núcleo"],ex:`El <b>acrosoma</b>, en la cabeza.`},
  {lvl:2,st:"Hormonas",p:`¿Qué hormona, al alcanzar un pico, provoca la ovulación?`,o:["LH","FSH","Progesterona","Testosterona"],ex:`El <b>pico de LH</b> desencadena la liberación del óvulo.`},
  {lvl:2,st:"Ciclo uterino",p:`¿En qué fase del ciclo uterino se engrosa el endometrio por acción de los estrógenos?`,o:["Proliferativa","Menstrual","Secretora","Lútea"],ex:`<b>Proliferativa</b>. La lútea es una fase del ciclo ovárico.`},
  {lvl:2,st:"Hormonas",p:`¿Qué hormona produce el cuerpo lúteo?`,o:["Progesterona","LH","FSH","Testosterona"],ex:`El cuerpo lúteo secreta <b>progesterona</b>, que mantiene el endometrio.`},
  {lvl:3,st:"Ciclo",p:`¿Qué causa la menstruación cuando no hay fecundación?`,o:["La degeneración del cuerpo lúteo y la caída de la progesterona","El aumento brusco de la LH que ocurre antes de ovular","El aumento de los estrógenos que produce el folículo","La implantación del embrión en la pared del útero"],ex:`Sin cuerpo lúteo, <b>baja la progesterona</b> y el endometrio se desprende.`},
  {lvl:3,st:"Cromosomas",p:`¿Cuántos cromosomas tiene un óvulo humano?`,o:["23","46","22","92"],ex:`Los gametos son haploides: <b>23</b>. Al unirse dan un cigoto de 46.`}
 ],
 guias:[]},

{id:"sexualidad",eje:"P",n:5,name:"Anticoncepción, ITS y sexualidad",inv:6,range:"4–6",mid:5,level:"siempre",
 intro:`Métodos anticonceptivos, infecciones de transmisión sexual y la sexualidad en sus aspectos biológicos, afectivos y sociales.`,
 partes:[
  {t:"Sexualidad",body:`<p>La sexualidad humana tiene dimensiones <b>biológicas</b> (anatomía, hormonas, reproducción), <b>afectivas</b>, <b>psicológicas</b> y <b>sociales</b>. Una sexualidad sana incluye el respeto, el consentimiento, la responsabilidad y el cuidado propio y de la pareja.</p>`},
  {t:"Métodos anticonceptivos",body:`${ST("Naturales (baja efectividad)")}
  <ul class="steps"><li><b>Calendario:</b> evita los días fértiles calculados según los ciclos anteriores</li><li><b>Billings:</b> observa el moco cervical, que se vuelve más elástico y transparente cerca de la ovulación</li><li><b>Temperatura basal:</b> la temperatura del cuerpo sube unas décimas después de la ovulación</li></ul>
  ${ST("Artificiales reversibles")}
  <ul class="steps"><li><b>Hormonales</b> (píldora, inyección, implante, parche): inhiben la ovulación</li><li><b>De barrera</b> (condón masculino y femenino, diafragma): impiden que los espermatozoides lleguen al óvulo</li><li><b>DIU:</b> dispositivo que se pone en el útero</li></ul>
  ${ST("Quirúrgicos (difíciles de revertir)")}
  <ul class="steps"><li><b>Vasectomía:</b> se cortan los conductos deferentes; el semen sale sin espermatozoides</li><li><b>Ligadura de trompas:</b> impide que el óvulo y el espermatozoide se encuentren</li></ul>
  <p class="key">El condón es el único método que además protege de las infecciones de transmisión sexual.</p>`},
  {t:"Infecciones de transmisión sexual (ITS)",body:`<ul class="steps"><li><b>VIH</b> (virus): ataca a los linfocitos T del sistema inmune; sin tratamiento lleva al SIDA. Se transmite por relaciones sexuales sin protección, sangre y de madre a hijo. No tiene cura, pero sí tratamiento (antirretrovirales)</li><li><b>Herpes genital</b> (virus): lesiones con vesículas dolorosas que reaparecen. No tiene cura</li><li><b>Gonorrea</b> (bacteria): secreción y ardor al orinar. Se trata con antibióticos</li><li><b>Clamidia</b> (bacteria): muchas veces sin síntomas. Se trata con antibióticos</li></ul>
  ${EX(`Los antibióticos sirven contra bacterias (gonorrea, clamidia), no contra virus (VIH, herpes)`)}
  <p>Prevención: condón, examen periódico y conversación con la pareja.</p>`}
 ],
 formulas:[["Hormonales: inhiben la ovulación",""],["Condón: único que protege de ITS",""],["Bacterias: gonorrea, clamidia · Virus: VIH, herpes",""]],
 truco:"Para las ITS, clasifica primero: ¿virus o bacteria? Eso define si hay antibiótico.",
 errores:[{bad:"La píldora protege de ITS",good:"no protege",why:"Solo evita el embarazo."},{bad:"La vasectomía impide producir semen",good:"el semen sale sin espermatozoides",why:"Se cortan los conductos deferentes."}],
 qs:[
  {lvl:1,st:"Métodos",p:`¿Qué método anticonceptivo además protege de las infecciones de transmisión sexual?`,o:["El condón","La píldora anticonceptiva","El dispositivo intrauterino (DIU)","El método del calendario"],ex:`El <b>condón</b> es una barrera física para los microorganismos.`},
  {lvl:1,st:"ITS",p:`¿Cuál de las siguientes ITS es causada por una bacteria?`,o:["Gonorrea","VIH","Herpes genital","Virus del papiloma humano"],ex:`La <b>gonorrea</b> es bacteriana. Las demás son causadas por virus.`},
  {lvl:2,st:"Métodos naturales",p:`¿En qué se basa el método de la temperatura basal?`,o:["En que la temperatura corporal sube levemente después de la ovulación","En que la temperatura del cuerpo baja mientras dura la menstruación","En que el moco cervical se vuelve más fluido cerca de la ovulación","En contar los días que duran los ciclos anteriores"],ex:`Tras la ovulación, la temperatura <b>sube unas décimas</b>.`},
  {lvl:2,st:"Hormonales",p:`¿Cómo actúan principalmente los anticonceptivos hormonales?`,o:["Inhibiendo la ovulación","Matando a los espermatozoides","Impidiendo la entrada de bacterias","Bloqueando las trompas de Falopio"],ex:`Las hormonas evitan que madure y se libere un óvulo: <b>inhiben la ovulación</b>.`},
  {lvl:2,st:"VIH",p:`¿Qué células ataca el VIH?`,o:["Linfocitos T del sistema inmune","Neuronas","Glóbulos rojos","Células del útero"],ex:`El VIH destruye <b>linfocitos T</b> y debilita las defensas.`},
  {lvl:3,st:"Vasectomía",p:`¿Qué ocurre después de una vasectomía?`,o:["El semen se eyacula sin espermatozoides","El hombre deja de producir testosterona","Se detiene por completo la producción de semen","El hombre queda protegido frente a las ITS"],ex:`Se cortan los conductos deferentes: el semen sale <b>sin espermatozoides</b>. No protege de ITS.`},
  {lvl:3,st:"Clamidia",p:`¿Cuál afirmación sobre la clamidia es correcta?`,o:["Puede no presentar síntomas y se trata con antibióticos","Es causada por un virus y hasta ahora no tiene curación","Solo afecta a las mujeres, que la transmiten a sus hijos","Se previene al usar anticonceptivos hormonales"],ex:`Es bacteriana (<b>antibióticos</b>) y muchas veces <b>no da síntomas</b>, por eso conviene hacerse exámenes.`}
 ],
 guias:[]},

{id:"mitosis",eje:"H",n:6,name:"Ciclo celular, mitosis y cáncer",inv:4,range:"2–4",mid:3,level:"frecuente",
 intro:`Cómo una célula se prepara y se divide en dos idénticas, cómo se controla ese proceso y qué pasa cuando el control falla.`,
 partes:[
  {t:"El ciclo celular",body:`<ul class="steps"><li><b>Interfase:</b> G1 (la célula crece y trabaja), <b>S (se replica el ADN)</b> y G2 (se prepara para dividirse)</li><li><b>Fase M:</b> mitosis (división del núcleo) y citocinesis (división del citoplasma)</li></ul>
  <p>Durante la división, la cromatina se compacta y forma cromosomas visibles. Un cromosoma duplicado tiene dos <b>cromátidas hermanas</b> unidas por el centrómero.</p>
  ${EX(`Si una célula tiene una cantidad x de ADN en G1, al terminar la fase S tiene 2x. Después de la mitosis, cada hija vuelve a tener x`)}`},
  {t:"Las fases de la mitosis",body:`<ol class="steps"><li><b>Profase:</b> los cromosomas se condensan, desaparece la envoltura nuclear y se forma el huso</li><li><b>Metafase:</b> los cromosomas se alinean en el centro (plano ecuatorial)</li><li><b>Anafase:</b> las cromátidas hermanas se separan hacia los polos</li><li><b>Telofase:</b> se forman dos núcleos nuevos y los cromosomas se descondensan</li></ol>
  <p>En la citocinesis, la célula animal se estrangula; la vegetal forma una placa celular en el medio.</p>
  ${EX(`Una célula humana de 46 cromosomas da dos células hijas idénticas de 46 cromosomas`)}
  <p>La mitosis sirve para el <b>crecimiento</b>, el <b>desarrollo</b> y la <b>reparación</b> de tejidos (como cuando cicatriza una herida).</p>`},
  {t:"Control del ciclo y cáncer",body:`<p>El ciclo tiene <b>puntos de control</b> que revisan que todo esté bien antes de seguir:</p>
  <ul class="steps"><li><b>G1/S:</b> ¿la célula tiene el tamaño adecuado y el ADN sin daño?</li><li><b>G2/M:</b> ¿el ADN se copió completo y bien?</li><li><b>Metafase:</b> ¿todos los cromosomas están unidos al huso?</li></ul>
  <p>Si los controles fallan, la célula se divide sin control y se forma un tumor: eso es el <b>cáncer</b>. Factores como el tabaco o la radiación UV dañan el ADN y aumentan el riesgo.</p>`}
 ],
 formulas:[["Interfase: G1 → S (copia ADN) → G2",""],["Profase → Metafase → Anafase → Telofase",""],["Mitosis: 1 célula → 2 idénticas, mismo número de cromosomas",""]],
 truco:"PMAT: Profase, Metafase (en el Medio), Anafase (se Apartan), Telofase.",
 errores:[{bad:"El ADN se copia durante la mitosis",good:"en la fase S",why:"La mitosis reparte el ADN ya copiado."},{bad:"La mitosis forma gametos",good:"los forma la meiosis",why:"La mitosis da células idénticas a la madre."}],
 qs:[
  {lvl:1,st:"Ciclo celular",p:`¿En qué etapa del ciclo celular se replica el ADN?`,o:["Fase S","Fase G1","Metafase","Anafase"],ex:`En la <b>fase S</b> (síntesis) de la interfase.`},
  {lvl:1,st:"Fases",p:`¿En qué fase de la mitosis los cromosomas se alinean en el centro de la célula?`,o:["Metafase","Profase","Anafase","Telofase"],ex:`<b>Metafase</b>: en el plano ecuatorial.`},
  {lvl:2,st:"Resultado",p:`Una célula humana de 46 cromosomas hace mitosis. ¿Qué se obtiene?`,o:["Dos células de 46 cromosomas, idénticas","Cuatro células de 23 cromosomas cada una","Dos células de 23 cromosomas, distintas","Cuatro células de 46 cromosomas cada una"],ex:`La mitosis conserva el número: <b>2 células de 46</b>.`},
  {lvl:2,st:"Fases",p:`¿Qué ocurre durante la anafase de la mitosis?`,o:["Las cromátidas hermanas se separan hacia los polos","Se replica el ADN y se duplican los centríolos","Se vuelve a formar la envoltura nuclear en cada polo","Los cromosomas se alinean en el centro de la célula"],ex:`En la <b>anafase</b> se separan las cromátidas.`},
  {lvl:2,st:"ADN",p:`Una célula tiene 10 pg de ADN en G1. ¿Cuánto ADN tiene al final de la fase S?`,o:["20 pg","10 pg","5 pg","40 pg"],ex:`En S se duplica: <b>20 pg</b>.`},
  {lvl:3,st:"Cáncer",p:`¿Qué relación tiene el cáncer con el ciclo celular?`,o:["Surge cuando fallan los controles y las células se dividen sin freno","Surge cuando las células de un tejido dejan de dividirse para siempre","Surge cuando las células del cuerpo hacen meiosis en exceso","Surge cuando la fase S dura más de lo habitual"],ex:`Falla el control: <b>división descontrolada</b>.`},
  {lvl:3,st:"Funciones",p:`¿Cuál de las siguientes NO es una función de la mitosis en el ser humano?`,o:["Formar óvulos y espermatozoides","Reparar los tejidos que han sufrido daños","Permitir el crecimiento del organismo","Reemplazar las células que van muriendo"],ex:`Los gametos se forman por <b>meiosis</b>.`}
 ],
 guias:[]},

{id:"meiosis",eje:"H",n:7,name:"Meiosis y variabilidad genética",inv:2,range:"1–3",mid:2,level:"frecuente",
 intro:`La división que forma los gametos: reduce el número de cromosomas a la mitad y produce células todas distintas.`,
 partes:[
  {t:"Qué es la meiosis",body:`<p>Ocurre en ovarios y testículos. Tiene <b>una replicación</b> del ADN y <b>dos divisiones</b> seguidas.</p>
  ${EX(`Una célula diploide (2n = 46) produce cuatro células haploides (n = 23), todas genéticamente distintas`)}`},
  {t:"Meiosis I y meiosis II",body:`${ST("Meiosis I (reduccional)")}
  <ul class="steps"><li><b>Profase I:</b> los cromosomas homólogos se aparean e intercambian trozos: <b>entrecruzamiento</b> (crossing-over)</li><li><b>Metafase I:</b> los pares de homólogos se alinean en el centro, con orientación al azar</li><li><b>Anafase I:</b> se separan los <b>homólogos</b> (no las cromátidas)</li><li><b>Telofase I:</b> quedan dos células con la mitad de cromosomas</li></ul>
  ${ST("Meiosis II (como una mitosis)")}
  <p>Se separan las <b>cromátidas hermanas</b>. Resultan cuatro células haploides.</p>
  ${EX(`2n = 8 → después de meiosis I: 2 células con 4 cromosomas (duplicados) → después de meiosis II: 4 células con 4 cromosomas`)}`},
  {t:"Variabilidad genética",body:`<ul class="steps"><li><b>Entrecruzamiento:</b> mezcla genes del cromosoma paterno y materno</li><li><b>Segregación independiente:</b> cada par de homólogos se orienta al azar. En humanos hay 2²³ (más de 8 millones) combinaciones posibles</li><li><b>Fecundación al azar:</b> cualquier óvulo con cualquier espermatozoide</li></ul>
  ${EX(`Por eso dos hermanos (que no sean gemelos idénticos) son distintos aunque tengan los mismos padres`)}
  ${ST("Mitosis y meiosis")}
  ${EX(`Mitosis: 1 división, 2 células, mismo número de cromosomas, idénticas. Meiosis: 2 divisiones, 4 células, la mitad de cromosomas, distintas`)}`}
 ],
 formulas:[["2n → 4 células n",""],["Anafase I: homólogos · Anafase II: cromátidas",""],["Variabilidad: entrecruzamiento + segregación + fecundación",""]],
 truco:"Meiosis I separa parejas (homólogos). Meiosis II separa gemelas (cromátidas).",
 errores:[{bad:"En anafase I se separan cromátidas",good:"se separan homólogos",why:"Las cromátidas se separan en la anafase II."},{bad:"La meiosis da 2 células",good:"da 4",why:"Son dos divisiones seguidas."}],
 qs:[
  {lvl:1,st:"Resultado",p:`¿Qué produce la meiosis a partir de una célula diploide?`,o:["Cuatro células haploides genéticamente distintas","Dos células diploides genéticamente idénticas","Cuatro células diploides genéticamente idénticas entre sí","Dos células haploides genéticamente idénticas"],ex:`<b>Cuatro células haploides distintas</b>.`},
  {lvl:2,st:"Fases",p:`¿En qué etapa ocurre el entrecruzamiento (crossing-over)?`,o:["Profase I","Metafase II","Anafase I","Telofase II"],ex:`En la <b>profase I</b>, cuando se aparean los homólogos.`},
  {lvl:2,st:"Fases",p:`¿Qué se separa en la anafase I?`,o:["Los cromosomas homólogos","Las cromátidas hermanas","Los centriolos","Los núcleos"],ex:`Anafase I: <b>homólogos</b>. Anafase II: cromátidas.`},
  {lvl:2,st:"Número",p:`Una célula con 2n = 8 hace meiosis. ¿Cuántos cromosomas tiene cada célula resultante?`,o:["4","8","16","2"],ex:`Quedan haploides: n = <b>4</b>.`},
  {lvl:3,st:"Variabilidad",p:`¿Qué procesos de la meiosis explican que los gametos de una persona sean distintos entre sí?`,o:["El entrecruzamiento y la segregación independiente de los cromosomas homólogos","La replicación del ADN y la división del citoplasma al final de cada etapa","La formación del huso mitótico y la condensación de los cromosomas","La fecundación y la implantación del embrión en la pared del útero"],ex:`<b>Entrecruzamiento</b> y <b>segregación independiente</b>. La fecundación agrega más variabilidad, pero no explica la diferencia entre gametos.`},
  {lvl:3,st:"Comparación",p:`¿Cuál afirmación sobre mitosis y meiosis es correcta?`,o:["La meiosis tiene dos divisiones y la mitosis una","Ambas producen células idénticas a la original","La mitosis reduce el número de cromosomas a la mitad","La meiosis ocurre en todas las células del cuerpo"],ex:`Meiosis: <b>dos divisiones</b>. Mitosis: una.`}
 ],
 guias:[]},

{id:"genetica",eje:"H",n:8,name:"Manipulación genética",inv:4,range:"2–4",mid:3,level:"frecuente",
 intro:`Cómo se modifica el ADN de un organismo y para qué: alimentos, medicamentos, detergentes y ropa.`,
 partes:[
  {t:"Genes y código universal",body:`<p>Un <b>gen</b> es un trozo de ADN con la información para fabricar una proteína. El código genético es <b>universal</b>: casi todos los seres vivos leen el ADN de la misma forma.</p>
  ${EX(`Por eso una bacteria puede leer un gen humano y fabricar la proteína humana correspondiente`)}`},
  {t:"Técnicas",body:`${ST("ADN recombinante")}
  <ol class="steps"><li>Se corta el gen de interés con <b>enzimas de restricción</b> (cortan en secuencias específicas)</li><li>Se corta un <b>plásmido</b> (ADN circular de bacterias) con la misma enzima</li><li>Se une el gen al plásmido con la enzima <b>ligasa</b></li><li>Se introduce en una bacteria, que al multiplicarse fabrica la proteína</li></ol>
  ${EX(`Así se produce la insulina humana para personas con diabetes`)}
  ${ST("Otros términos")}
  <ul class="steps"><li><b>Transgénico:</b> organismo que tiene un gen de otra especie</li><li><b>Clonación:</b> obtener copias genéticamente idénticas</li><li><b>CRISPR:</b> herramienta para editar genes en lugares precisos</li></ul>`},
  {t:"Aplicaciones y debate",body:`<ul class="steps"><li><b>Alimentos:</b> maíz resistente a insectos, arroz con más provitamina A</li><li><b>Fármacos:</b> insulina, hormona del crecimiento, vacunas</li><li><b>Detergentes:</b> enzimas producidas por microorganismos modificados que degradan manchas a baja temperatura</li><li><b>Ropa:</b> algodón transgénico; enzimas para tratar telas como la mezclilla</li></ul>
  <p>Hay debate sobre sus riesgos (efectos ambientales, biodiversidad) y aspectos éticos, especialmente en humanos.</p>`}
 ],
 formulas:[["Enzima de restricción: corta · Ligasa: une",""],["Plásmido: vector para meter el gen en la bacteria",""],["Transgénico: tiene un gen de otra especie",""]],
 truco:"Restricción corta, ligasa liga (une), plásmido transporta.",
 errores:[{bad:"Transgénico = clonado",good:"son distintos",why:"Transgénico tiene un gen ajeno; clon es una copia idéntica."},{bad:"Las enzimas de restricción unen ADN",good:"lo cortan",why:"La que une es la ligasa."}],
 qs:[
  {lvl:1,st:"Aplicación",p:`¿Cómo se logra que una bacteria produzca insulina humana?`,o:["Insertándole el gen humano de la insulina mediante técnicas de ADN recombinante","Cultivándola en un medio con insulina para que aprenda a fabricarla","Fusionándola con células humanas del páncreas en un laboratorio","Exponiéndola a radiación para que aparezcan mutaciones útiles"],ex:`Se inserta el <b>gen humano</b> en un plásmido y se introduce en la bacteria.`},
  {lvl:2,st:"Técnica",p:`¿Qué enzimas cortan el ADN en secuencias específicas?`,o:["Enzimas de restricción","Ligasas","Polimerasas","Amilasas"],ex:`Las <b>enzimas de restricción</b> cortan; las ligasas unen.`},
  {lvl:2,st:"Técnica",p:`¿Qué es un plásmido?`,o:["Una molécula de ADN circular de bacterias, usada como vector","Una proteína bacteriana que corta el ADN en secuencias específicas","Un organelo de las células vegetales que almacena material genético","Un virus que infecta bacterias y se usa para destruirlas"],ex:`Es <b>ADN circular bacteriano</b> que sirve para transportar genes.`},
  {lvl:2,st:"Aplicación",p:`¿Qué aporte hace la ingeniería genética a los detergentes?`,o:["Producir enzimas que degradan manchas a baja temperatura","Lograr que el propio detergente en polvo sea un organismo transgénico","Reemplazar el agua del lavado por una mezcla de bacterias vivas","Modificar genes de la ropa para que repela las manchas"],ex:`Microorganismos modificados producen <b>enzimas</b> que funcionan en agua fría.`},
  {lvl:3,st:"Fundamento",p:`¿Por qué una bacteria puede fabricar una proteína a partir de un gen humano?`,o:["Porque el código genético es prácticamente universal","Porque las bacterias tienen núcleo","Porque las bacterias son humanas","Porque las proteínas humanas son iguales a las bacterianas"],ex:`El ADN se lee igual en casi todos los seres vivos: <b>código universal</b>.`},
  {lvl:3,st:"Concepto",p:`¿Qué es un organismo transgénico?`,o:["Uno que tiene incorporado un gen de otra especie","Uno que es copia genética idéntica de otro organismo","Uno que se originó por reproducción sexual entre dos individuos","Uno que presenta mutaciones surgidas de forma natural"],ex:`Tiene <b>un gen ajeno</b> a su especie.`}
 ],
 guias:[]},

{id:"evolucion",eje:"H",n:9,name:"Evolución y selección natural",inv:5,range:"4–5",mid:4.5,level:"siempre",
 intro:`Las evidencias de que las especies cambian, las ideas de Lamarck, Darwin y Wallace, y cómo actúa la selección natural.`,
 partes:[
  {t:"Evidencias de la evolución",body:`<ul class="steps"><li><b>Registro fósil:</b> muestra organismos distintos a los actuales y formas de transición</li><li><b>Anatomía comparada:</b> estructuras <b>homólogas</b> (mismo origen, distinta función) y <b>análogas</b> (distinto origen, misma función)</li><li><b>Embriología:</b> los embriones de vertebrados se parecen mucho en sus primeras etapas</li><li><b>Biología molecular:</b> mientras más parecidas sean las secuencias de ADN o proteínas, más cercano el parentesco</li></ul>
  ${EX(`Homólogas: brazo humano, ala de murciélago y aleta de ballena (mismos huesos, distinta función). Análogas: ala de ave y ala de mariposa (vuelan, pero tienen distinto origen)`)}`},
  {t:"Lamarck, Darwin y Wallace",body:`<p><b>Lamarck</b> propuso que los organismos cambian por el <b>uso y desuso</b> de sus órganos y que esos cambios <b>adquiridos</b> se heredan. Hoy se sabe que los caracteres adquiridos no se heredan.</p>
  ${EX(`Según Lamarck, las jirafas estiraron el cuello para alcanzar hojas y heredaron ese cuello más largo a sus crías`)}
  <p><b>Darwin y Wallace</b> propusieron, por separado, la <b>selección natural</b>:</p>
  <ol class="steps"><li>Hay <b>variación</b> heredable entre individuos</li><li>Nacen más individuos de los que pueden sobrevivir</li><li>Los que tienen características ventajosas sobreviven y se <b>reproducen más</b></li><li>Esas características se vuelven más frecuentes en la población</li></ol>
  ${EX(`Según Darwin, entre jirafas con cuellos de distinto largo, las de cuello más largo comían más, sobrevivían y dejaban más crías`)}`},
  {t:"Ejemplos de selección natural",body:`${EX(`Resistencia a antibióticos: en una población de bacterias, algunas ya son resistentes. El antibiótico mata a las demás, las resistentes sobreviven y se multiplican`)}
  ${EX(`Polillas en Inglaterra: con la contaminación los troncos se oscurecieron; las polillas oscuras quedaron menos visibles para las aves y aumentaron`)}
  ${EX(`Pinzones de Galápagos: picos de distinta forma según el alimento de cada isla`)}
  <p class="key">El ambiente no crea la variación: selecciona entre variaciones que ya existían.</p>`}
 ],
 formulas:[["Homólogas: mismo origen · Análogas: misma función",""],["Lamarck: uso y desuso + herencia de lo adquirido",""],["Darwin: variación + selección + reproducción diferencial",""]],
 truco:"Si en la alternativa el individuo \"cambia para adaptarse\", es Lamarck. Si \"ya tenía la variación y sobrevivió\", es Darwin.",
 errores:[{bad:"Las bacterias se vuelven resistentes por usar el antibiótico",good:"las resistentes ya existían",why:"El antibiótico selecciona; no crea la resistencia."},{bad:"Homólogas = misma función",good:"mismo origen",why:"Las de igual función y distinto origen son análogas."}],
 qs:[
  {lvl:1,st:"Anatomía comparada",p:`¿Qué par corresponde a estructuras homólogas?`,o:["Brazo humano y aleta de ballena","Ala de ave y ala de mariposa","Aleta de pez y aleta de delfín","Ojo de pulpo y antena de insecto"],ex:`Mismos huesos, mismo origen, distinta función: <b>homólogas</b>.`},
  {lvl:2,st:"Lamarck",p:`¿Qué propuso Lamarck?`,o:["Que los caracteres adquiridos por uso o desuso se heredan","Que la selección natural elige a los individuos mejor adaptados al ambiente","Que las especies son fijas y no cambian desde que aparecieron","Que las mutaciones al azar son la fuente de la variación"],ex:`<b>Uso y desuso</b> y herencia de lo adquirido.`},
  {lvl:2,st:"Evidencias",p:`¿En qué consiste la evidencia molecular de la evolución?`,o:["En comparar secuencias de ADN o proteínas entre especies","En estudiar los fósiles ordenados en las distintas capas de roca","En comparar los huesos que forman las extremidades","En observar cómo se desarrollan los embriones"],ex:`Mientras más parecido el <b>ADN</b>, más cercano el parentesco.`},
  {lvl:2,st:"Análogas",p:`El ala de una mariposa y el ala de un ave son estructuras:`,o:["Análogas","Homólogas","Vestigiales","Idénticas"],ex:`Misma función, distinto origen: <b>análogas</b>.`},
  {lvl:3,st:"Selección natural",p:`¿Cómo explica la selección natural que aparezcan bacterias resistentes a un antibiótico?`,o:["Algunas ya eran resistentes: sobrevivieron al antibiótico y se multiplicaron","Las bacterias se fueron volviendo resistentes para adaptarse al medicamento","El antibiótico provocó en todas las mutaciones que necesitaban","Las bacterias aprendieron a evitarlo y lo enseñaron a sus hijas"],ex:`La resistencia <b>ya existía</b>; el antibiótico solo eliminó a las demás.`},
  {lvl:3,st:"Ejemplo",p:`En una zona industrial, los troncos se oscurecen por el hollín y aumentan las polillas de color oscuro. ¿Cuál es la explicación más adecuada?`,o:["Las oscuras se ven menos, sobreviven más y dejan más descendientes","El hollín tiñe las alas de las polillas y ese color lo heredan sus crías","Las polillas cambian de color a voluntad para camuflarse en los troncos","Las polillas claras emigran y se transforman en oscuras"],ex:`Selección natural: las oscuras tienen <b>ventaja</b> y dejan más descendencia.`}
 ],
 guias:[]},

{id:"fotosintesis",eje:"O",n:10,name:"Fotosíntesis, respiración y energía",inv:8,range:"6–8",mid:7,level:"siempre",
 intro:`Cómo se obtiene la energía en los seres vivos: la fotosíntesis la captura y la respiración celular la libera. Salieron 8 preguntas en junio, 6 de ellas en el electivo.`,
 partes:[
  {t:"Autótrofos y heterótrofos",body:`<ul class="steps"><li><b>Autótrofos:</b> fabrican su propia materia orgánica. Plantas, algas y algunas bacterias (por fotosíntesis)</li><li><b>Heterótrofos:</b> obtienen la materia orgánica al alimentarse de otros. Animales, hongos y la mayoría de las bacterias</li></ul>
  ${EX(`Un pasto es autótrofo; la vaca que lo come y el hongo que descompone la vaca son heterótrofos`)}`},
  {t:"Fotosíntesis",body:`<p class="key">6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ (glucosa) + 6 O₂</p>
  <p>Ocurre en los <b>cloroplastos</b>, gracias a la <b>clorofila</b>, que absorbe la luz.</p>
  ${ST("Etapa dependiente de la luz (en los tilacoides)")}
  <p>La luz rompe moléculas de agua (fotólisis): se libera <b>O₂</b> y se forman ATP y NADPH.</p>
  ${EX(`El oxígeno que respiramos proviene del agua que la planta absorbe, no del CO₂`)}
  ${ST("Etapa independiente de la luz o ciclo de Calvin (en el estroma)")}
  <p>Con el ATP y el NADPH se fija el <b>CO₂</b> y se forma glucosa.</p>`},
  {t:"Factores que afectan la fotosíntesis",body:`<ul class="steps"><li><b>Intensidad de luz:</b> más luz, más fotosíntesis, hasta un máximo</li><li><b>Concentración de CO₂:</b> igual, aumenta hasta un máximo</li><li><b>Temperatura:</b> hay un óptimo; si es muy alta, las enzimas se dañan y la fotosíntesis cae</li><li><b>Agua</b></li></ul>
  ${EX(`Una planta acuática bajo una lámpara produce burbujas de O₂. Al acercar la lámpara salen más burbujas, hasta que la cantidad deja de aumentar: otro factor (como el CO₂) pasó a ser el limitante`)}`},
  {t:"Respiración celular y ciclos",body:`<p class="key">C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energía (ATP)</p>
  <p>Ocurre en las <b>mitocondrias</b> de todos los eucariontes, <b>incluidas las plantas</b>, de día y de noche.</p>
  <p>Fotosíntesis y respiración son complementarias: los productos de una son los reactivos de la otra. Así circulan el <b>carbono</b> y el <b>oxígeno</b> en el ambiente.</p>
  ${EX(`La fotosíntesis retira CO₂ del aire y lo convierte en materia orgánica; la respiración (y la combustión) lo devuelven`)}
  <p>La energía, en cambio, no circula: entra como luz y se pierde como calor en cada nivel de la cadena alimentaria.</p>`}
 ],
 formulas:[["Fotosíntesis: CO₂ + H₂O + luz → glucosa + O₂",""],["Respiración: glucosa + O₂ → CO₂ + H₂O + ATP",""],["Luz: tilacoides · Calvin: estroma",""]],
 truco:"Fotosíntesis y respiración son la misma ecuación al revés.",
 errores:[{bad:"Las plantas no respiran",good:"respiran siempre",why:"De día la fotosíntesis supera a la respiración, pero ambas ocurren."},{bad:"El O₂ viene del CO₂",good:"viene del agua",why:"Se libera al romperse el agua en la etapa luminosa."}],
 qs:[
  {lvl:1,st:"Organelo",p:`¿En qué organelo ocurre la fotosíntesis?`,o:["Cloroplasto","Mitocondria","Núcleo","Ribosoma"],ex:`En el <b>cloroplasto</b>, que tiene clorofila.`},
  {lvl:1,st:"Productos",p:`¿Cuáles son los productos de la fotosíntesis?`,o:["Glucosa y oxígeno","Dióxido de carbono y agua","Glucosa y dióxido de carbono","Oxígeno y agua"],ex:`<b>Glucosa y O₂</b>. CO₂ y agua son los reactivos.`},
  {lvl:2,st:"Origen del O₂",p:`¿De qué molécula proviene el oxígeno liberado en la fotosíntesis?`,o:["Del agua","Del dióxido de carbono","De la glucosa","De la clorofila"],ex:`Se libera en la fotólisis del <b>agua</b>.`},
  {lvl:2,st:"Etapas",p:`¿Dónde ocurre el ciclo de Calvin?`,o:["En el estroma del cloroplasto","En los tilacoides","En la mitocondria","En el citoplasma"],ex:`En el <b>estroma</b>; la etapa luminosa es en los tilacoides.`},
  {lvl:2,st:"Experimento",p:`Una planta acuática produce más burbujas de oxígeno a medida que se acerca una lámpara, pero a partir de cierta distancia la cantidad deja de aumentar. ¿Qué explica esto?`,o:["Otro factor, como el CO₂, pasó a limitar la fotosíntesis","La planta agotó toda su clorofila y murió por exceso de luz","La luz dejó de influir de forma definitiva en la fotosíntesis","La planta cambió la fotosíntesis por la respiración"],ex:`Se alcanza un máximo: otro <b>factor limitante</b>.`},
  {lvl:3,st:"Respiración",p:`¿Cuándo respiran las plantas?`,o:["De día y de noche","Solo de noche","Solo de día","Nunca, solo hacen fotosíntesis"],ex:`La respiración celular ocurre <b>siempre</b> en sus mitocondrias.`},
  {lvl:3,st:"Ciclo del carbono",p:`¿Qué papel cumplen la fotosíntesis y la respiración en el ciclo del carbono?`,o:["La fotosíntesis retira CO₂ del aire y la respiración lo devuelve","Ambos procesos liberan CO₂ hacia la atmósfera sin retirarlo","Ambos procesos retiran CO₂ de la atmósfera y lo almacenan","La respiración retira CO₂ y la fotosíntesis lo devuelve"],ex:`Son procesos <b>complementarios</b>.`}
 ],
 guias:[]},

C.habilidades("K",11,`Para saber si la luz afecta la fotosíntesis, se ponen plantas iguales a distintas intensidades de luz (independiente) y se mide el oxígeno que liberan (dependiente). Todas tienen la misma temperatura y agua (controladas)`)
);
})();
