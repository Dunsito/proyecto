# Encargo: materia completa para DalePAES (una prueba por agente)

Sitio: C:\Users\Usuario\paes\proyecto-main (preu online gratis para la PAES de Chile, Admisión 2027; la prueba es a inicios de diciembre 2026).
Problema: cada tema tiene "partes" con explicaciones que hoy son más bien resúmenes. Queremos MATERIA COMPLETA:
teoría desarrollada, muchos ejemplos resueltos paso a paso, errores típicos y una mini guía de ejercicios con solución.

## Qué escribes
SOLO el archivo `cuaderno/d-materia-<prueba>.js` que te asignaron (ya existe con 2 líneas). No toques ningún otro archivo.
Formato (JS plano, se carga en el navegador):

```js
window.MATERIA = window.MATERIA || {};
Object.assign(window.MATERIA, {
  "<prueba>:<idTema>": {
    add: [ "html que se agrega al FINAL de la parte 0", "html para la parte 1", ... ],   // opcional, puede tener menos entradas o "" para saltar
    nuevas: [ {t:"Título de parte nueva", body:"html"}, ... ]                           // partes completas que se suman al final del tema
  },
  ...
});
```
- Los ids de tema y el orden/título de las partes existentes están en los datos de tu prueba (ver abajo). Lee el tema completo (partes + explicaciones ya agregadas por `d-explica-*.js`) ANTES de escribir, para no repetir y para profundizar lo que falta.
- Cubre TODOS los temas de tu prueba (excepto el tema "habilidades" si existe, que es opcional).
- Por tema, como mínimo: 
  1. `add`: profundizar cada parte existente (lo que falta para que sea materia completa, no resumen).
  2. `nuevas`, al menos estas 3 partes:
     - "Materia completa: …" (desarrollo teórico ordenado de todo el contenido del temario 2027 para ese tema que aún no esté cubierto: definiciones, propiedades, fórmulas, casos, ejemplos).
     - "Ejemplos resueltos estilo PAES" (4 a 6 problemas con situación/contexto como en la PAES real, resueltos paso a paso, explicando por qué se descartan las alternativas incorrectas cuando aplique).
     - "Guía de ejercicios" (8 a 12 ejercicios graduados de básico a nivel PAES, cada uno con su respuesta y desarrollo escondidos en `<details><summary>Ver solución</summary>…</details>`).
  Agrega "Errores típicos y trampas" u otras partes si el tema lo merece.
- Extensión: escribe MUCHO y con calidad. Un tema bien hecho son varios miles de caracteres. Prioriza los temas que más salen en la PAES.

## HTML permitido (estilos ya existen en el sitio)
- `<p>`, `<b>`, `<i>`, `<mark>`, `<sup>`, `<sub>`, `<br>`, `<h4>`, `<ul>`, `<ol>`, `<li>`, `<table class="qtable"><tr><th>…</th><td>…</td></tr></table>`, `<details><summary>…</summary>…</details>`.
- Ejemplo resuelto: `<div class="ex"><span class="ex-l">paso a paso</span><p><b>Enunciado</b></p><ol class="steps"><li>…</li></ol><p>Respuesta: <b>…</b></p></div>`
- Dato clave / trampa: `<p class="key"><b>Ojo:</b> …</p>`
- Fórmulas: `<div class="formulas"><h4>Fórmulas</h4><ul><li>…</li></ul></div>`
- Fracciones (matemática): `<span class="fr"><span>num</span><span>den</span></span>`; raíz: `√<span class="rad">x</span>`; menos tipográfico "−".
- PROHIBIDO: `<script>`, atributos `on…`, `style=`, `<img>`, `<a href>` a sitios externos, iframes. (Hay una política de seguridad CSP estricta.)
- Usa template literals con backticks o strings normales; si usas backticks, no uses `${` en el texto.

## Reglas de contenido (obligatorias)
- Todo ORIGINAL. NO copies preguntas, textos ni explicaciones del DEMRE, Mineduc, preuniversitarios (Preu30m, Filadd, Puntaje Nacional, etc.) ni libros. Puedes usar como referencia de QUÉ contenidos entran el temario oficial 2027 y las guías descargadas en `C:\Users\Usuario\paes\dalepaesguias\` (solo para saber cobertura y estilo; nunca copiar ni parafrasear de cerca preguntas). No pongas enlaces al DEMRE.
- Exactitud: verifica cada número, fórmula, fecha y dato. En matemática, recalcula cada resultado. En historia, solo hechos seguros (si dudas de una fecha exacta, no la pongas). Cero errores conceptuales.
- Español de Chile, claro y cercano, para estudiantes de 4° medio. Nada de "IA".
- Preguntas de ejemplo al estilo PAES real: con situación, datos, gráficos descritos en tabla, "¿cuál(es) de las siguientes afirmaciones es (son) correcta(s)?" con I, II, III, etc.
- Lectora (cl): escribe textos de lectura ORIGINALES y cortos dentro de los ejemplos/guías, con preguntas de localizar, relacionar, interpretar y evaluar.

## Al terminar
1. Valida que el archivo carga: `node -e "global.window={};require('./cuaderno/d-materia-<prueba>.js');const M=window.MATERIA;console.log(Object.keys(M).length, JSON.stringify(M).length)"` desde la carpeta del proyecto.
2. Revisa que todas las claves coincidan con ids de tema reales y que `add` no tenga más entradas que partes existentes.
3. Revisa que no haya etiquetas prohibidas: `grep -nE "<script|onclick|onerror|style=|<img|href=" cuaderno/d-materia-<prueba>.js` debe salir vacío.
4. NO hagas git commit ni push, ni corras builds que modifiquen otros archivos. Informa: temas cubiertos, partes nuevas, tamaño en KB y cualquier duda.
