# Toolkit de edición de vídeo con IA

Guías, herramientas y 106 estilos para que Claude Code edite vídeo en tu ordenador. Sirve para montar reels, clases y vídeos de venta, sacar clips de un podcast, hacer animaciones desde cero y copiar el estilo de un vídeo que te guste.

No necesita servidor, cuenta ni clave propia. Solo Claude Code, o un agente parecido que lea `AGENTS.md`.

## Empezar

Pega el prompt de **[PROMPT.md](PROMPT.md)** en Claude Code. Instala lo que falte, hace una prueba y te pregunta qué quieres editar. Funciona con Windows, macOS y Linux. Reserva unos 3 GB de disco.

## Estilos

![Muestras de los 99 estilos de Lemo Opuscar](estilos/vista-general.jpg)

- **99 estilos de Lemo Opuscar** adaptados al español, cada uno con su ficha, una imagen y un clip de muestra.
- **7 estilos base** para vídeos hablados, clases, ventas y tipografía en movimiento.
- **Los tuyos**, que Claude guarda en `estilos/propios/` cuando le pides copiar o crear uno.

Para elegir, abre `estilos/galeria.html` (se crea al instalar) o mira el [índice](estilos/INDICE.md). Cada ficha `FRAME.md` fija colores, tipografía, subtítulos, ritmo, movimiento y sonido, y dice qué puede inventar Claude en cada pieza.

## Qué trae

| Guía | Para qué |
| --- | --- |
| [`edicion`](.claude/skills/edicion/SKILL.md) | Montar, subtitular, animar, retomar y corregir |
| [`clips`](.claude/skills/clips/SKILL.md) | Encontrar y cortar los mejores momentos de algo largo |
| [`crear-estilo`](.claude/skills/crear-estilo/SKILL.md) | Copiar, crear o mezclar estilos |
| [`recursos`](.claude/skills/recursos/SKILL.md) | Conseguir imágenes, música, tipografías y 3D con permisos claros |
| [`entrega`](.claude/skills/entrega/SKILL.md) | Preparar editables para Premiere, Resolve u otra persona |
| [`herramientas`](.claude/skills/herramientas/SKILL.md) | Instalar, actualizar y arreglar |

Claude elige la guía según lo que le pidas. También usa estos auxiliares de `herramientas/`:

| Auxiliar | Qué hace |
| --- | --- |
| `revisar-cortes.mjs` | Prepara imágenes y clips de cada corte para revisarlos |
| `comparar-cambio.mjs` | Junta el antes y el después en un solo vídeo |
| `reemplazar-tramo.mjs` | Cambia una animación de un vídeo largo sin exportarlo entero |
| `actualizar-pistas.mjs` | Cambia el sonido o los subtítulos sin tocar la imagen |
| `galeria-variantes.mjs` | Muestra varias opciones para elegir |
| `comprobar-video.mjs` | Revisa que un archivo esté sano |
| `estilos.mjs` | Comprueba los estilos y rehace el índice y la galería |
| `prueba-capas.mjs` | Prueba que la instalación funciona |

El montaje se hace con [FFmpeg](https://ffmpeg.org) y [HyperFrames](https://github.com/heygen-com/hyperframes), y la transcripción con Parakeet en tu ordenador.

## Licencias

Lee [LICENCIAS.md](LICENCIAS.md) antes de compartir o vender el toolkit.
