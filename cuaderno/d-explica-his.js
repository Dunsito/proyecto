/* Historia y Ciencias Sociales: explicación ampliada. Cada texto se agrega al final de la parte correspondiente
   (mismo orden que en d-his-a.js, d-his-b.js y d-his-c.js): una pregunta al estilo PAES razonada paso a paso,
   una conexión para entender el proceso y la confusión típica. Clave: "his:<id del tema>". */
window.EXPLICA = window.EXPLICA || {};
(function(){
const PP=(e,pasos,r)=>`<div class="ex"><span class="ex-l">paso a paso</span><p><b>${e}</b></p><ol class="steps">${pasos.map(s=>`<li>${s}</li>`).join("")}</ol>${r?`<p>Respuesta: <b>${r}</b></p>`:""}</div>`;
const OJO=x=>`<p class="key"><b>Ojo:</b> ${x}</p>`;
Object.assign(window.EXPLICA,{

"his:liberalismo":[
`${PP("¿Qué principio liberal busca evitar que una sola persona concentre todo el poder?",["El absolutismo concentraba el poder en el rey","El liberalismo propone dividirlo en ejecutivo, legislativo y judicial","Así cada poder controla a los otros"],"la separación de los poderes del Estado")}
<p>Para entender: el liberalismo pone en el centro al <b>individuo y sus derechos</b>; la república pone en el centro a la <b>ley</b> y a autoridades elegidas que duran un tiempo limitado.</p>
${OJO("liberalismo y democracia no son lo mismo: en el siglo XIX muchos liberales defendían el voto solo para hombres con propiedades.")}`,
`${PP("¿Qué contradicción muestra el voto censitario en una república liberal?",["El liberalismo proclama la igualdad ante la ley","El voto censitario exige renta o propiedad para votar","La mayoría (pobres y mujeres) queda fuera"],"se proclama igualdad, pero se excluye a la mayoría de la participación política")}
${OJO("en las preguntas de \"contradicciones\", busca la alternativa que contraste un principio (igualdad, libertad) con una práctica (exclusión, esclavitud).")}`,
`${PP("¿Por qué los Estados del siglo XIX crearon escuelas públicas, himnos y fiestas patrias?",["Había un Estado (instituciones), pero la población no siempre se sentía parte de una nación","La educación, los símbolos y las conmemoraciones crean identidad común"],"para construir una identidad nacional")}
${OJO("Estado y nación no son sinónimos: el Estado es la organización política; la nación, la comunidad que se siente unida.")}`
],
"his:republica":[
`${PP("¿Por qué el período 1823–1830 se llama \"de ensayos constitucionales\"?",["Tras la abdicación de O'Higgins hubo varias constituciones en pocos años","Federalistas, liberales y conservadores probaban distintos modelos","Ninguno logró estabilidad duradera"],"porque se probaron varios modelos de organización sin consolidar uno")}
${OJO("no lo veas solo como \"anarquía\": fue un período de debate sobre cómo organizar la república.")}`,
`${PP("¿Qué característica de la Constitución de 1833 muestra el orden conservador?",["Daba al presidente amplias facultades (podía declarar estados de excepción)","Permitía la reelección inmediata por un período (gobiernos de 10 años)","El catolicismo era la religión oficial"],"un Ejecutivo fuerte (presidencialismo autoritario)")}
${OJO("el \"orden portaliano\" busca un gobierno fuerte e impersonal: se obedece al cargo, no a la persona que lo ocupa.")}`,
`${PP("¿Para qué el Estado creó la Universidad de Chile y la Escuela Normal de Preceptores en 1842?",["La Universidad: formar profesionales y supervisar la educación","La Escuela Normal: formar profesores para la educación primaria","Objetivo: ciudadanos educados y una élite dirigente"],"para formar ciudadanos y una élite capaz de dirigir el país")}
${OJO("las cuestiones entre la Iglesia y el Estado (como la del sacristán, 1856) muestran el inicio del conflicto que llevó a las reformas liberales.")}`
],
"his:economiaxix":[
`${PP("¿Qué caracteriza al modelo primario exportador?",["Se exportan materias primas (trigo, plata, cobre, luego salitre)","Se importan productos manufacturados","La economía depende de la demanda y los precios externos"],"exportar materias primas e importar manufacturas")}
${OJO("la dependencia de un solo producto hace vulnerable a la economía: si cae el precio en el mundo, cae la economía del país.")}`,
`${PP("¿Para qué se construyó el primer ferrocarril de Chile (Caldera–Copiapó, 1851)?",["Copiapó tenía minas de plata","Había que llevar el mineral al puerto de Caldera para exportarlo"],"para transportar minerales hacia el puerto")}
${OJO("los ferrocarriles y el telégrafo no se hicieron para el turismo: respondían a las necesidades de la exportación.")}`,
`${PP("¿Qué consecuencia económica tuvo para Chile la Guerra del Pacífico?",["Chile incorporó Tarapacá y Antofagasta, con el salitre","El Estado cobró impuestos a la exportación del salitre","Esos ingresos financiaron obras públicas y educación"],"el ciclo del salitre, que enriqueció al Estado")}
${OJO("buena parte de las salitreras quedó en manos de capitales británicos; la riqueza para el Estado venía principalmente de los impuestos.")}`
],
"his:cuestionsocial":[
`${PP("¿Qué problema forma parte de la cuestión social?",["Viviendas precarias como conventillos","Alta mortalidad infantil y enfermedades","Jornadas largas, pago en fichas y sin protección laboral"],"las malas condiciones de vida y trabajo de los sectores populares")}
${OJO("la cuestión social no fue solo pobreza: incluye la falta de derechos y la organización de los trabajadores para reclamarlos.")}`,
`${PP("¿Qué grupo creció con la expansión del Estado y la educación a comienzos del siglo XX?",["Más escuelas → más profesores","Más servicios públicos → más empleados públicos","También comerciantes y profesionales"],"la clase media")}
${OJO("oligarquía no es lo mismo que clase media: la oligarquía era la élite rica que concentraba el poder político y económico.")}`,
`${PP("¿Qué respuesta del Estado buscó mejorar la situación de los trabajadores?",["Primeras leyes sociales: habitaciones obreras (1906), descanso dominical (1907), accidentes del trabajo (1916)","En 1924 se aprobaron leyes laborales más amplias, y en 1931 el Código del Trabajo"],"las leyes sociales y laborales")}
${OJO("las respuestas fueron distintas según el grupo: los trabajadores se organizaron, la Iglesia hizo obras de caridad y el Estado legisló (y a veces reprimió).")}`
],
"his:entreguerras":[
`${PP("¿Por qué la crisis de 1929 afectó tanto a Chile?",["Chile dependía de exportar salitre y cobre","Al caer la demanda mundial, las exportaciones se desplomaron","Hubo cesantía masiva y cierre de salitreras"],"porque su economía dependía de las exportaciones")}
${OJO("después de la crisis, muchos países abandonaron el \"dejar hacer\" y el Estado pasó a intervenir más en la economía.")}`,
`${PP("¿Qué rasgo comparten el fascismo, el nazismo y el estalinismo?",["Partido único y represión de la oposición","Control de la prensa y la educación","Culto al líder"],"son regímenes totalitarios")}
${OJO("comparten métodos totalitarios, pero sus ideologías son distintas: el fascismo y el nazismo eran nacionalistas y anticomunistas; el estalinismo, comunista.")}`,
`${PP("¿Qué propone el modelo keynesiano frente a una crisis?",["Que el Estado gaste e invierta (obras públicas, subsidios)","Así se crea empleo y se reactiva la demanda"],"un Estado activo que impulse la economía")}
${OJO("populismo (como el de Perón en Argentina o Vargas en Brasil) se caracteriza por un líder carismático que se dirige directamente a las masas; no es lo mismo que Estado de bienestar.")}`
],
"his:posguerra":[
`${PP("¿Qué buscaba la Declaración Universal de los Derechos Humanos (1948)?",["Tras los horrores de la guerra y el Holocausto","Establecer derechos que tiene toda persona por el solo hecho de serlo","Que todos los Estados los respeten"],"un piso común de derechos para todas las personas")}
${OJO("la Declaración no era obligatoria al principio; su fuerza fue moral y política, y después se crearon pactos y tratados que sí obligan.")}`,
`${PP("¿Qué objetivo tenía el Plan Marshall?",["Reconstruir Europa occidental con ayuda económica de EE.UU.","Evitar que la pobreza favoreciera al comunismo"],"reconstruir Europa y frenar la influencia soviética")}
${OJO("el mundo bipolar significa dos polos de poder (EE.UU. y la URSS), no dos países en guerra directa.")}`,
`${PP("¿Qué factor ayudó a la descolonización de Asia y África?",["Las potencias europeas quedaron debilitadas por la guerra","Crecieron los movimientos nacionalistas","La ONU apoyó la autodeterminación de los pueblos"],"el debilitamiento europeo y el nacionalismo local, entre otros")}
${OJO("muchos países nuevos heredaron fronteras trazadas por los europeos, lo que causó conflictos internos.")}`
],
"his:guerrafria":[
`${PP("¿Por qué se llama \"fría\" a esta guerra?",["EE.UU. y la URSS nunca se enfrentaron directamente","El riesgo nuclear hacía impensable un choque directo","Compitieron por otros medios: carrera armamentista, espacial, propaganda y guerras en otros países (Corea, Vietnam)"],"porque no hubo guerra directa entre las superpotencias")}
${OJO("sí hubo guerras \"calientes\", pero en otros países y con las superpotencias apoyando a bandos distintos.")}`,
`${PP("¿Por qué Estados Unidos creó la Alianza para el Progreso en 1961?",["Tras la revolución cubana (1959) temía que otros países siguieran ese camino","Ofreció ayuda para reformas sociales (agraria, educación, vivienda)"],"para evitar nuevas revoluciones en América Latina mediante reformas")}
${OJO("la reforma agraria en Chile comenzó con Alessandri (1962), se amplió con Frei Montalva y se profundizó con Allende.")}`,
`${PP("¿Qué hecho simboliza el fin de la Guerra Fría?",["La caída del Muro de Berlín (1989)","Luego, la disolución de la URSS (1991)"],"la caída del Muro de Berlín")}
${OJO("la globalización no empezó en 1991, pero se aceleró con el fin de la Guerra Fría, internet y la apertura de los mercados.")}`
],
"his:chilesxx":[
`${PP("¿Qué rol tuvo la CORFO en el modelo ISI?",["El Estado quería producir lo que antes importaba","La CORFO creó y financió empresas como ENDESA, CAP y ENAP"],"impulsar la industrialización desde el Estado")}
${OJO("ISI = Industrialización por Sustitución de Importaciones: \"sustituir\" lo importado por producción nacional.")}`,
`${PP("¿Qué consecuencia tuvo la migración campo-ciudad a mediados del siglo XX?",["Las ciudades crecieron más rápido que la vivienda disponible","Aparecieron poblaciones callampa y tomas de terreno"],"crecimiento urbano con viviendas precarias")}
${OJO("la toma de La Victoria (1957) es un ejemplo de organización de los pobladores para conseguir vivienda.")}`,
`${PP("¿Qué medidas ampliaron la democracia en Chile entre 1949 y 1970?",["Voto femenino en todas las elecciones (1949)","Cédula única (1958), que dificultó el cohecho","Una reforma constitucional de 1970 extendió el voto a los mayores de 18 años y a los analfabetos"],"más personas pudieron votar y con más libertad")}
${OJO("la cédula única no amplió quiénes votaban: hizo el voto más libre al dificultar la compra de votos.")}`
],
"his:dictadura":[
`${PP("Un historiador destaca la polarización política como causa del quiebre de 1973; otro, la crisis económica. ¿Qué muestra esto?",["Ambos analizan el mismo hecho","Destacan factores distintos según su enfoque"],"que hay distintas interpretaciones historiográficas de un mismo proceso")}
${OJO("en estas preguntas no se pide tu opinión: se pide identificar qué factor destaca cada interpretación.")}`,
`${PP("¿Qué medida muestra la supresión del Estado de derecho tras 1973?",["Se cerró el Congreso","Se prohibieron los partidos y se quemaron los registros electorales","Se gobernó por decretos de la Junta"],"el cierre del Congreso y la prohibición de partidos")}
${OJO("la Constitución de 1980 se aprobó en un plebiscito sin registros electorales ni libertades públicas, lo que cuestiona su legitimidad de origen.")}`,
`${PP("¿Por qué se dice que las violaciones a los DD.HH. fueron sistemáticas?",["Las ejecutaron organismos del Estado (DINA, luego CNI)","Respondían a una planificación, no a hechos aislados"],"porque fueron planificadas y ejecutadas por agentes del Estado")}
${OJO("los informes Rettig (1991) y Valech (2004) documentaron oficialmente estas violaciones; el Museo de la Memoria es parte de la reparación simbólica.")}`
],
"his:transicion":[
`${PP("¿Qué medida es característica del modelo neoliberal aplicado desde 1975?",["Privatización de empresas públicas","Apertura comercial con aranceles bajos","Menor rol del Estado en la economía"],"privatizaciones y apertura comercial")}
${OJO("en el modelo neoliberal el Estado no desaparece: cambia su rol (regula, focaliza ayudas) y el mercado asigna la mayoría de los recursos.")}`,
`${PP("¿Qué factor debilitó al régimen a comienzos de los 80?",["La crisis económica de 1982 (quiebras y desempleo alto)","Llevó a las protestas nacionales desde 1983"],"la crisis de 1982 y las protestas")}
${OJO("la recuperación democrática tuvo varios factores (económicos, sociales, políticos e internacionales): es un buen ejemplo de multicausalidad.")}`,
`${PP("¿Qué resultado tuvo el plebiscito del 5 de octubre de 1988?",["Ganó el \"No\" con cerca del 56%","Eso obligó a convocar elecciones libres en 1989"],"el triunfo del \"No\", que abrió paso a elecciones")}
${OJO("Patricio Aylwin asumió en marzo de 1990, pero se mantuvieron \"enclaves autoritarios\" (como senadores designados), que se eliminaron con la reforma de 2005.")}`
],
"his:democracia":[
`${PP("¿Qué atributo de la democracia se vulnera si se prohíbe un partido por sus ideas?",["La democracia requiere pluralismo","Distintas ideas deben poder competir en elecciones"],"el pluralismo político")}
${OJO("democracia no es solo votar: también incluye respeto a los derechos, Estado de derecho, alternancia en el poder y libertad de expresión.")}`,
`${PP("¿Qué diferencia hay entre nacionalidad y ciudadanía?",["Nacionalidad: vínculo jurídico con un Estado (se puede tener desde el nacimiento)","Ciudadanía: derechos políticos, como votar y ser elegido (desde los 18 años)"],"un niño chileno tiene nacionalidad pero aún no es ciudadano")}
${OJO("en Chile la inscripción electoral es automática desde 2012 y el voto volvió a ser obligatorio en 2022; los extranjeros con 5 años de residencia también pueden votar.")}`,
`${PP("¿Qué busca la ley de cuotas de género en las listas de candidatos?",["Que ningún sexo supere el 60% de los candidatos de un partido","Aumentar la representación de las mujeres en el Congreso"],"más igualdad de género en la representación política")}
${OJO("una cuota en las CANDIDATURAS no asegura cuántas personas de cada sexo resultan electas.")}`
],
"his:instituciones":[
`${PP("¿Qué poder del Estado puede acusar constitucionalmente a un ministro?",["La Cámara de Diputados acusa","El Senado actúa como jurado y resuelve"],"el Poder Legislativo (Cámara acusa, Senado resuelve)")}
${OJO("el presidente participa en la formación de las leyes (propone y veta), pero las aprueba el Congreso.")}`,
`${PP("¿Qué institución controla que los actos de la administración del Estado se ajusten a la ley?",["Revisa decretos y resoluciones (toma de razón)","Fiscaliza el uso de recursos públicos"],"la Contraloría General de la República")}
${OJO("la Contraloría fiscaliza la administración; el Ministerio Público investiga delitos; el Banco Central cuida la inflación. No los confundas.")}`,
`${PP("En el sistema penal actual, ¿quién investiga, quién defiende y quién decide?",["Investiga y acusa: el fiscal (Ministerio Público)","Defiende: el defensor (Defensoría Penal Pública, gratis si no hay abogado)","Decide: un juez o tribunal distinto"],"fiscal, defensor y juez son personas distintas")}
${OJO("antes de la reforma un mismo juez investigaba, acusaba y dictaba sentencia; separar esas funciones da más garantías al imputado.")}`
],
"his:medios":[
`${PP("Un medio publica información falsa que daña la honra de una persona. ¿Qué principio permite que responda después?",["No hay censura previa: se pudo publicar","Pero existe responsabilidad ulterior: se responde por los abusos"],"la responsabilidad ulterior")}
${OJO("la libertad de expresión no es absoluta, pero sus límites no pueden ser censura previa (salvo excepciones como la protección de menores).")}`,
`${PP("¿Por qué la concentración de la propiedad de los medios puede afectar a la democracia?",["Pocos dueños controlan qué temas y enfoques aparecen","Se reduce el pluralismo de voces"],"porque disminuye la diversidad de información")}
${OJO("que existan muchos medios no garantiza pluralismo si todos pertenecen al mismo grupo.")}`,
`${PP("¿Qué es una cámara de eco en redes sociales?",["Los algoritmos muestran contenidos parecidos a lo que ya te gusta","Interactúas solo con quienes piensan igual","Se refuerzan las propias ideas y se polariza el debate"],"un espacio donde solo circulan opiniones parecidas a las tuyas")}
${OJO("para enfrentar la desinformación: revisa la fuente, la fecha y si otros medios confiables informan lo mismo.")}`
],
"his:mercado":[
`${PP("Una helada destruye parte de la cosecha de paltas. ¿Qué pasa con el precio?",["Baja la oferta de paltas","Con la misma demanda, hay más compradores que paltas","El precio sube"],"el precio sube")}
${OJO("el costo de oportunidad es lo que dejas de hacer al elegir algo, no el precio que pagas.")}`,
`${PP("Tres farmacias acuerdan subir juntas el precio de un remedio. ¿Qué falla de mercado es y por qué es grave?",["Deberían competir, pero se ponen de acuerdo","Los consumidores no tienen alternativa más barata"],"colusión: perjudica a los consumidores y hoy es delito")}
${OJO("monopolio = un solo vendedor; colusión = varios que fingen competir pero se coordinan.")}`,
`${PP("¿Qué institución recibe el reclamo de un consumidor por un producto defectuoso?",["Protege los derechos del consumidor","Puede mediar y presentar demandas colectivas"],"el SERNAC")}
${OJO("la FNE investiga la colusión y el Tribunal de Defensa de la Libre Competencia la sanciona; el SERNAC protege a los consumidores.")}`
],
"his:laboral":[
`${PP("¿Cuál de estos es un derecho colectivo del trabajo: vacaciones, sueldo mínimo o huelga?",["Vacaciones y sueldo mínimo son derechos de cada trabajador (individuales)","La huelga la ejercen los trabajadores organizados"],"la huelga (junto a la sindicalización y la negociación colectiva)")}
${OJO("la ley de 40 horas (2023) reduce la jornada semanal de forma gradual, desde 45 hasta 40 horas.")}`,
`${PP("Un trabajador no recibe el pago de sus cotizaciones. ¿Dónde puede denunciarlo?",["La Dirección del Trabajo fiscaliza el cumplimiento de la ley laboral"],"en la Dirección del Trabajo (o ante los tribunales laborales)")}
${OJO("la OIT no aplica sanciones en Chile: fija normas internacionales que los países se comprometen a cumplir.")}`,
`${PP("¿Qué derecho asegura la ley de teletrabajo?",["Trabajar a distancia no significa estar disponible siempre","Se reconoce el derecho a desconexión (horas sin responder)"],"el derecho a desconexión, entre otros")}
${OJO("la subcontratación no elimina los derechos: la empresa principal es responsable si el contratista no paga.")}`
],
"his:desarrollo":[
`${PP("Ordena los modelos de desarrollo de Chile",["Primario exportador: siglo XIX hasta 1930","ISI: 1930 a 1973","Neoliberal o de economía abierta: desde 1975"],"primario exportador → ISI → neoliberal")}
${OJO("el modelo actual también exporta materias primas (cobre, fruta, celulosa), pero con apertura comercial y tratados de libre comercio.")}`,
`${PP("¿Qué práctica corresponde a la economía circular?",["Modelo lineal: extraer, producir, usar, botar","Circular: reducir, reutilizar, reparar y reciclar para que los materiales vuelvan a usarse"],"reutilizar y reciclar los materiales (por ejemplo, la Ley REP)")}
${OJO("desarrollo sustentable tiene tres dimensiones: económica, social y ambiental. Una alternativa que solo menciona una suele estar incompleta.")}`,
`${PP("¿Qué compromiso asumieron los países en el Acuerdo de París (2015)?",["Limitar el calentamiento global muy por debajo de 2 °C","Reducir emisiones de gases de efecto invernadero"],"reducir emisiones para limitar el aumento de la temperatura")}
${OJO("en Chile, la Ley Marco de Cambio Climático (2022) fija la meta de carbono neutralidad al 2050.")}`
],
"his:habilidades":[
`${PP("Una carta escrita por un soldado durante la Guerra del Pacífico, ¿qué tipo de fuente es y qué cuidado hay que tener?",["Se escribió en la época → fuente primaria","Muestra la visión de una persona, con sus emociones y su bando","Hay que contrastarla con otras fuentes"],"primaria; es valiosa, pero muestra un punto de vista")}
${OJO("una fuente secundaria no es \"menos verdadera\": analiza muchas fuentes con distancia. Lo importante es preguntarse quién escribe y con qué propósito.")}`,
`${PP("¿Qué proceso ocurrió de forma simultánea a la Gran Depresión de 1929?",["Busca qué pasaba en esos mismos años","El ascenso de los totalitarismos en Europa (Hitler llega al poder en 1933)"],"el auge de los totalitarismos")}
${OJO("hay procesos de corta duración (un golpe de Estado) y de larga duración (la urbanización): la PAES pregunta por ambos ritmos.")}`,
`${PP("¿Cuál es una causa profunda y cuál el detonante de la Guerra del Pacífico?",["Profunda: la disputa por los territorios del salitre y las riquezas del desierto","Detonante: el impuesto de 10 centavos que cobró Bolivia en 1878"],"profunda: control del salitre; detonante: el impuesto")}
${OJO("una alternativa que da una sola causa como \"la única\" suele ser incorrecta: los procesos históricos son multicausales.")}`
]
});
})();
