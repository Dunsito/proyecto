# Cómo escribir preguntas para el generador

Las preguntas del generador viven en `ens/nv_*.py`. Cada archivo registra plantillas; `ens/generador.py` las convierte en
preguntas, las revisa y las suma al final del banco de "Crea tu ensayo".

## Tres formas de escribir

```python
from nv_base import *

# 1) A mano, una por una (la mejor forma para fuentes, experimentos y casos)
#    (enunciado, CORRECTA, mala, mala, mala, explicación)
lista("his", "medios", [
  ("Un diario publica… ¿Qué…?", "correcta", "mala", "mala", "mala", "Explicación con la <b>clave</b>…"),
], "Subtítulo corto")

# 2) Con números: la función recibe un azar `r`. nq(subtítulo, enunciado, valor, errores_típicos, explicación, fmt, chk)
@T("m1", "porcentaje", 3, 12)            # prueba, tema, nivel (1 básico, 2 intermedio, 3 PAES), máximo por tanda
def por_asientos(r):
    t = r.randrange(200, 900, 20); p = r.choice([15, 35, 45, 65]); q = entero(Fr(t * (100 - p), 100))
    return nq("Porcentaje inverso", f"Se vendió el {p}% de los asientos. Quedan {q}. ¿Cuántos hay en total?",
              t, [q * 100 // p, q + p, t - q], f"Quedan {100-p}%, que son {q}. Total: {q} : 0,{100-p} = <b>{t} asientos</b>.",
              fmt=con("asientos"), chk=Fr(q * 100, 100 - p))
#    `errores_típicos`: el resultado de equivocarse de una forma real, no números al azar.
#    `chk`: la misma respuesta calculada por OTRO camino. `entero(x)` y `exige(cond)` descartan combinaciones feas.
#    tq(subtítulo, enunciado, correcta, [malas], explicación) sirve si las alternativas son texto o expresiones.

# 3) Familias: conceptos con situaciones. Arma sola «situación → concepto» y «concepto → situación»
familia("bio", "celula", "Organelos", "{s} ¿Qué estructura…?", "¿Cuál de estas situaciones se relaciona con {c}?", {
  "la mitocondria": ("definición corta", ["situación 1", "situación 2"]), …mínimo 4 conceptos… })
```

Detalles útiles de las familias y de los números:

- Un concepto puede llevar un tercer elemento, con el **por qué** de cada situación: `("definición", ["sit. 1", "sit. 2"], ["por qué 1", "por qué 2"])`.
  Se suma a la explicación. Conviene ponerlo siempre.
- `juntos=[("la mitosis", "la meiosis")]` al final de `familia(…)`: parejas que se confunden y que conviene mostrar en la misma pregunta.
  Úsalo solo si ninguna situación calza con los dos conceptos.
- `nq` descarta sola una combinación de números cuando un error típico da justo la respuesta correcta. Con `neg=True` acepta respuestas negativas.
- Las probabilidades mayores que 1 no pasan la revisión, tampoco como alternativa incorrecta.
- Si sorteas cuál opción gana (el envase más barato, el grupo con más probabilidad), que no gane siempre la misma: se aprende el truco.
- Figuras: si las medidas del dibujo no calzan con los números, agrega «(La figura no está a escala.)» y mira que ningún rótulo quede encima de una línea.

**Lectora**: `texto_cl("Título", P("párrafo 1", "párrafo 2", …), [(tema, pregunta, CORRECTA, mala, mala, mala, explicación), …])`.
El cuerpo puede mezclar `P(…)`, `table(…)` y `<p>`. Ejemplos en `nv_cl.py`.

Ayudas de `nv_base.py`: `fnum` (1.234,5), `money` ($1.234), `pct`, `con("cm")`, `frac(Fr(3,4))`, `root`, `sup`, `table(encabezados, filas)`,
`table_h`, y figuras `bar_chart`, `line_chart`, `box_plot`, `plane`, `recta_xy`, `torta`. Mira ejemplos en `nv_m1.py`, `nv_cien.py` y `nv_his.py`.

## Reglas (obligatorias)

1. **Originales.** Nada copiado ni parafraseado de DEMRE, preuniversitarios, libros o sitios web. Textos y fuentes escritos por ti.
   Una fuente inventada se avisa: «Carta ficticia ambientada en 1906». Nunca se atribuyen citas inventadas a personas reales.
2. **Una sola respuesta correcta.** Las otras tres son claramente incorrectas para quien sabe, y tentadoras para quien comete un error típico.
3. **La correcta va primero** en el código (la página baraja).
4. **La correcta no se delata por el largo.** Alternativas de largo parecido; la correcta es la más larga en menos de 1 de cada 3 preguntas,
   y tampoco es siempre la más corta. Nada de «todas las anteriores» ni «ninguna».
5. **Con contexto.** Una situación, dato, gráfico, experimento, texto o fuente. No preguntas de pura definición ni cálculo suelto.
6. **Solo hechos seguros.** Fechas, cifras y nombres comprobados; si hay duda, no se usa. Los datos inventados se avisan («datos ficticios»).
7. **Español de Chile simple**, de tú, sin jerga. Coma decimal y punto de miles. Signo menos «−». Sin nombres de marcas ni de personas vivas.
8. **La explicación enseña**: por qué la correcta lo es (destacada con `<b>`) y qué error lleva a la alternativa más tentadora. 1 a 4 frases.
9. **HTML permitido:** `b i br sup sub p table` y las figuras de las ayudas. Nada de `style`, `script`, imágenes ni enlaces.
10. No se menciona la inteligencia artificial ni cuántas preguntas tiene el banco.
11. **Dentro del temario oficial.** Revisado con el de Ciencias, Admisión 2027 (mirarlo de nuevo cada año). En Física, «Ondas» es solo de ondas
    electromagnéticas (luz, radio, microondas, rayos X): nada de sonido, cuerdas ni resonancia. En Química, los modelos atómicos llegan hasta Bohr
    y las separaciones de mezclas son decantación, filtración, tamizado y destilación.

## Temas de cada prueba

- **m1** enteros, porcentaje, potencias, expresiones, proporcionalidad, ecuaciones, sistemas, lineal, cuadratica, pitagoras, cuerpos (perímetros, áreas y volúmenes), semejanza, isometrias, graficos, posicion, probabilidad
- **m2** reales, financiera, logaritmos, rectas, funciones, trigfun, trigrazones, homotecia, circunferencia, esfera, dispersion, condicional, combinatoria, modelos (binomial y normal)
- **cl** estrategia, localizar, relaciones, inferencias, ideaprincipal, funcion, argumentativos, literarios, proposito, aplicar
- **bio** celula, membrana, nervioso, reproduccion, sexualidad, mitosis, meiosis, genetica (manipulación genética), evolucion, fotosintesis, habilidades
- **fis** ondas, fenomenos, espectro, optica, movimiento, mru, newton, fuerzas, universo, tierra, circuitos, potencia, habilidades
- **qui** materia, atomo, carbono, hidrocarburos, funcionales, leyes, mol, formulas, disoluciones, concentracion, dilucion, habilidades
- **his** liberalismo, republica, economiaxix, cuestionsocial, entreguerras, posguerra, guerrafria, chilesxx, dictadura, transicion, democracia, instituciones, medios, mercado, laboral, desarrollo, habilidades

## Probar un archivo

```
python ens/generador.py probar nv_e_his.py        resumen: cuántas salen, problemas, temas y largo de la correcta
python ens/generador.py probar nv_e_his.py ver    además muestra cada pregunta con su respuesta y explicación
```

`probar` no toca el banco. Para sumar preguntas al banco: `python ens/generador.py agregar todas`.
