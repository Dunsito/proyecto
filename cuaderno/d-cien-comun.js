/* Ciencias: datos comunes a Biología, Física y Química, y el tema de habilidades científicas (se crea una copia para cada prueba). */
window.CIENCIAS = (function(){
const facts=[["80","preguntas (75 cuentan)"],["2 h 40 min","≈ 2 min c/u"],["54 + 26","común + electivo"],["4 o 5","alternativas"]];
const estructura=`La prueba de Ciencias tiene un <b>módulo común</b> de 54 preguntas (18 de Biología, 18 de Física y 18 de Química) que rinden todos, y un <b>módulo electivo</b> de 26 preguntas de la ciencia que elijas. Si eliges esta ciencia, sus temas valen 44 preguntas; si eliges otra, valen 18.`;
const habilidades=(eje,n,ejemplo)=>({id:"habilidades",eje,n,name:"Habilidades del pensamiento científico",inv:2,range:"2–4",mid:3,level:"frecuente",
 intro:`Preguntas sobre cómo se investiga: hipótesis, variables, controles, gráficos y conclusiones. Aparecen en las tres ciencias y a veces van mezcladas con contenido.`,
 partes:[
  {t:"Preguntas de investigación e hipótesis",body:`<p>Una <b>pregunta investigable</b> se puede responder con un experimento o una medición.</p>
  ${EX(`"¿Afecta la temperatura a la velocidad de germinación de los porotos?" es investigable. "¿Son bonitos los porotos?" no lo es`)}
  <p>Una <b>hipótesis</b> es una respuesta tentativa y comprobable a esa pregunta. Una <b>predicción</b> dice qué resultado se espera si la hipótesis es correcta.</p>
  ${EX(`Hipótesis: "a mayor temperatura (entre 10 y 30 °C), los porotos germinan más rápido". Predicción: "los porotos a 30 °C germinarán antes que los de 10 °C"`)}`},
  {t:"Variables y controles",body:`<ul class="steps"><li><b>Variable independiente:</b> la que el investigador cambia a propósito</li><li><b>Variable dependiente:</b> la que se mide para ver el efecto</li><li><b>Variables controladas:</b> las que se mantienen iguales para que el experimento sea justo</li><li><b>Grupo control:</b> el que no recibe el tratamiento, para comparar</li></ul>
  ${EX(ejemplo)}`},
  {t:"Analizar resultados",body:`<p>En un gráfico, la variable independiente va en el eje X y la dependiente en el eje Y. Busca la <b>tendencia</b>: si ambas suben juntas, la relación es directa; si una sube y la otra baja, inversa.</p>
  ${EX(`Si al aumentar la luz aumenta el oxígeno producido hasta cierto punto y después se mantiene constante, se concluye que sobre ese punto otro factor limita el proceso`)}
  <p>Una <b>conclusión</b> solo puede afirmar lo que muestran los datos. Si el experimento se hizo con una especie, no se puede generalizar a todas.</p>
  <p>Un resultado es más confiable si el experimento se <b>repite</b> (replicabilidad) y si otros investigadores obtienen lo mismo (reproducibilidad).</p>`},
  {t:"Ley, teoría y modelo",body:`<ul class="steps"><li><b>Ley:</b> describe una regularidad, muchas veces con una fórmula. Dice qué pasa</li><li><b>Teoría:</b> explica por qué pasa, con mucha evidencia que la respalda</li><li><b>Modelo:</b> representación simplificada de algo para entenderlo o predecir</li></ul>
  ${EX(`Ley de Hooke (fuerza y estiramiento de un resorte) · Teoría de la evolución por selección natural · Modelo atómico de Bohr`)}
  <p class="key">Una teoría no es "una suposición": es la explicación mejor respaldada que existe, y puede cambiar si aparece nueva evidencia.</p>`}
 ],
 formulas:[["Independiente: la que cambio · Dependiente: la que mido",""],["Controladas: las que mantengo iguales",""],["Ley: qué pasa · Teoría: por qué pasa",""]],
 truco:"Para encontrar la variable dependiente, pregúntate: ¿qué se está midiendo? Para la independiente: ¿qué se cambió a propósito?",
 errores:[{bad:"Confundir hipótesis con conclusión",good:"la hipótesis va antes del experimento",why:"La conclusión se obtiene después, con los datos."},{bad:"Generalizar más allá de los datos",good:"concluye solo sobre lo estudiado",why:"Un experimento con ratones no prueba lo mismo en humanos."}],
 qs:[
  {lvl:1,st:"Variables",p:`Un estudiante pone plantas iguales bajo luces de distinto color y mide cuánto crecen en dos semanas. ¿Cuál es la variable independiente?`,o:["El color de la luz","El crecimiento de las plantas","El tipo de planta","La cantidad de agua"],ex:`Es lo que el estudiante <b>cambia a propósito</b>. El crecimiento es la dependiente.`},
  {lvl:1,st:"Variables",p:`Un estudiante pone plantas iguales bajo luces de distinto color y mide cuánto crecen en dos semanas. ¿Cuál es la variable dependiente?`,p0:`En el mismo experimento de las luces de colores, ¿cuál es la variable dependiente?`,o:["El crecimiento de las plantas","El color de la luz que recibe cada planta","La temperatura de la sala del experimento","La duración total que tiene el experimento"],ex:`Es lo que se <b>mide</b>.`},
  {lvl:2,st:"Controles",p:`Un estudiante compara cuánto crecen plantas iguales bajo luces de distinto color. ¿Por qué todas deben recibir la misma cantidad de agua?`,p0:`En el experimento de las luces, ¿por qué todas las plantas deben recibir la misma cantidad de agua?`,o:["Para que la diferencia de crecimiento se deba solo al color de la luz","Para que todas las plantas crezcan más rápido durante el experimento","Porque el agua es la variable dependiente que se quiere medir","Para que el experimento termine en menos tiempo"],ex:`Es una variable <b>controlada</b>: si cambiara, no se sabría qué causó el efecto.`},
  {lvl:2,st:"Hipótesis",p:`¿Cuál de las siguientes es una hipótesis?`,o:["Si aumenta la temperatura del agua, se disolverá más azúcar en ella","¿Cuánta azúcar se puede disolver en un vaso de agua caliente?","El azúcar tiene un sabor dulce muy agradable","Ayer se disolvieron 200 g de azúcar en un litro de agua a 20 °C"],ex:`Es una <b>respuesta tentativa y comprobable</b>. La segunda es una pregunta y la última es un resultado.`},
  {lvl:3,st:"Conclusión",p:`Un estudio con 30 ratones muestra que los que hicieron ejercicio vivieron más que los sedentarios. ¿Cuál conclusión es válida?`,o:["En los ratones estudiados, el ejercicio se asoció a una vida más larga","El ejercicio alarga la vida de todos los mamíferos, sin excepción","Las personas que hacen ejercicio viven más años que las sedentarias","El ejercicio es la única causa de que un ratón viva más"],ex:`Solo se puede concluir sobre <b>lo estudiado</b>. Las demás generalizan o exageran.`},
  {lvl:3,st:"Ley y teoría",p:`¿Cuál afirmación sobre las teorías científicas es correcta?`,o:["Explican fenómenos con mucha evidencia a favor, pero pueden modificarse","Son suposiciones personales que todavía no se han puesto a prueba","Con el tiempo y las pruebas suficientes se transforman en leyes","Una vez que los científicos las aceptan, ya nunca se modifican"],ex:`Una teoría <b>explica</b> y está respaldada; si aparece nueva evidencia, puede cambiar. No "se convierte" en ley: cumplen roles distintos.`}
 ],
 guias:[]});
return {facts,estructura,habilidades};
})();
