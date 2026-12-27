# Rework "La cordillera al atardecer"

## Idea
Estudiar es subir un cerro, un tramo cada día. La cordillera es chilena y la paleta es el atardecer suave que ya está aprobado.
Un solo elemento memorable: **el paisaje** (portada) y su continuación, **el sendero** (dentro de cada prueba). Todo lo demás, tranquilo.

## Color
| Nombre | Valor | Uso |
|---|---|---|
| noche | `#1a1626` | fondo de toda la página y cerro más cercano |
| cielo | `#221b3a` → `#4a3362` → `#a8577f` → `#ffb48a` | solo el cielo de la portada |
| crema | `#fbefe6` | texto (y borde del logo, que no cambia) |
| durazno a coral | `#ffb48a` → `#ff8f7a` | botón principal, "aquí vas" |
| menta | `#7fe3c4` | hecho, correcto |
| sol | `#ffd98a` | sol con los días que faltan, banderas |
| pastel por prueba | `P_COL` | el cerro y el sendero de cada prueba |

## Tipografía
Bricolage Grotesque (títulos y cifras), Atkinson Hyperlegible (texto). Caveat solo en el logo. Sin degradado en los títulos, sin rótulos en mayúsculas sobre cada título.

## Qué cambia en cada pantalla
- **Portada**: cielo y cordillera en SVG propio a todo el ancho; el sol que se esconde muestra los días que faltan. Título corto, un botón y una pregunta que se responde ahí mismo. Parallax leve y nubes lentas (solo transform/opacity, en pausa fuera de pantalla o con la pestaña oculta, quietas con "reducir movimiento").
- **Elegir prueba**: siete cerros, cada uno con su silueta y color; el sendero de cada cerro muestra el avance real.
- **Inicio de cada prueba**: "Tu plan de hoy" primero. Después el sendero: un campamento por eje, una estación por tema (hecho, en curso, por hacer) y arriba la cumbre, que son los ensayos. En PC los campamentos suben de izquierda a derecha; en celular es una columna.
- **Lección y práctica**: texto con aire, menos cajas, acierto con un gesto menta, error con tono amable.
- **Ensayos, resultado, crear, ¿Me alcanza?, Desafío, Mini-ensayo, Repaso, Mi meta, Planes, cuenta, dudas, 404**: mismos colores, mismos íconos y un horizonte pequeño de cabecera. En el examen no hay paisaje.
- **Íconos**: SVG propios (mismo trazo) en vez de emojis.
- **Celebrar**: aviso con bandera y pocos banderines; nada más.

## Revisión: ¿podría ser cualquier otra app?
- Un fondo de degradado con tarjetas: sí, podría. Por eso el paisaje es el fondo real y las pruebas son cerros, no tarjetas iguales.
- Una ruta de nivel con círculos zigzag: es lo que hacen varias apps de estudio. Acá no hay bloqueos, mascota ni premios: los campamentos son los ejes del temario, la cumbre es el ensayo y todo está abierto.
- Un número grande de "días restantes" en una caja: lo genérico. Acá es el sol que se esconde detrás de la cordillera.

## Se mantiene
Logo, precios y oferta, textos legales, ensayos publicados, rutas, atajos, claves de `localStorage`. No se guarda ningún dato nuevo.
