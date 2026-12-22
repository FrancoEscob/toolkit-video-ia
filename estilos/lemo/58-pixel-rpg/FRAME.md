---
version: 1
name: Lemo Opuscar 58 · RPG en píxel 16-bit
category: animated
formats: ["16:9", "9:16"]
description: "Arte en píxel 16-bit renderizado a baja resolución (320×180) y escalado 4× sin suavizado, con paleta cerrada de consola, cuadro de diálogo azul con borde blanco, cursor parpadeante y pantalla de mapa y guardado."
avoidFor: Videos corporativos sobrios, marcas de lujo clásico o tutoriales que requieran mostrar interfaces web modernas en alta definición.
colors:
  ground: "#131836"
  ink: "#FFF1E8"
  accent: "#FFEC27"
  dialog: "#1D2B53"
  sky: "#29ADFF"
  emerald: "#00E436"
typography:
  base:
    fontFamily: Press Start 2P
    fallback: "Courier New, monospace"
    weight: 400
    cqw:
      "16:9": 1.88
      "9:16": 3.0
    lineHeight: 1.5
    color: ink
  emphasis:
    fontFamily: Press Start 2P
    fallback: "Courier New, monospace"
    weight: 400
    cqw:
      "16:9": 3.75
      "9:16": 5.6
    lineHeight: 1.25
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, name, claim]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color]
  entrance:
    kind: typewriter
    ms: 280
    ease: "linear"
    by: word
    alignTo: word-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 48
      maxWidthPx: 1080
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 880
      align: left
  case: upper
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: none
    maxSilenceMs: 240
  "9:16":
    avgShotSec: 2.6
    jumpCuts: none
    maxSilenceMs: 200
motion:
  transitions: [cut, fade]
  zoomOnEmphasis:
    scale: 1.04
    ms: 160
scenes:
  - id: dialogo-escena
    kind: fullscreen
    when: Al situar una historia, un hito de recorrido o una pregunta de elección del espectador.
    recipe: Dibuja el entorno y el personaje sobre un lienzo real de 320×180 px escalado 4× sin interpolación (`nearest-neighbor`), coloca el cuadro de diálogo azul con doble borde blanco en el tercio inferior y anima un cursor `▶` parpadeando.
  - id: pantalla-guardado
    kind: graphic
    when: Al resumir etapas superadas, estadísticas del año o el progreso de un proyecto.
    recipe: Abre una pantalla de estado con doble marco azul y cian, mini-mapa pixelado con ruta punteada a la derecha, barra de progreso verde llenándose a pasos discretos y estadísticas en `Press Start 2P` a la izquierda.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: full
  lufs: -14
  sfx: punchy
  sfxRule: Pitidos chiptune al escribir cada bloque de texto y un arpegio brillante de 3 notas al guardar la partida o completar la barra.
banned:
  - Usar sprites, personajes, mapas o logotipos reconocibles de videojuegos comerciales
  - Mezclar píxeles de diferentes tamaños o activar suavizado bilineal al escalar
  - Degradados suaves de 24 bits o tipografías sans modernas dentro de los cuadros de diálogo
  - Esquinas redondeadas en los menús 16-bit
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Transformar resúmenes anuales, hitos de proyecto, lanzamientos o relatos de progreso en la nostalgia limpia de un RPG de consola de 16 bits. La magia no está en imitar un juego existente, sino en respetar las reglas físicas reales del medio: cuadrícula de píxeles estricta (`320×180` ampliado `4×` con `imageSmoothingEnabled = false`), paleta cerrada de 16 colores y menús azules de bordes dobles blancos.

## Cuándo usarlo y límites

Funciona con enorme cercanía en resúmenes anuales («tu año en 16 bits»), avances de videojuegos independientes, historias de hitos de comunidad, campañas nostálgicas y formación gamificada. Evítalo cuando necesites mostrar capturas detalladas de software actual o productos de lujo sobrio.

## Paleta, tipografía y superficies

- **Paleta 16-bit coherente:** índigo nocturno `#131836`, azul menú `#1D2B53`, crema píxel `#FFF1E8`, amarillo tesoro `#FFEC27`, cian cielo `#29ADFF` y verde barra `#00E436`.
- **Píxel entero obligatorio:** renderiza escenarios, olas, personajes y mapas en un lienzo interno `320×180` y blitea a `1280×720` desactivando todo suavizado (`nearest-neighbor`) para que cada bloque mida exactamente `4×4 px`.
- **Tipografía:** `Press Start 2P` exclusivamente (`3,75 cqw` en títulos, `1,88 cqw` en cuerpo), con interlineado generoso (`1,5`) porque las fuentes bitmap son anchas.

## Composición, movimiento y transiciones

- **Animación discreta:** mueve personajes y olas en incrementos de píxeles enteros (`Math.floor`) para evitar subpíxeles borrosos.
- **Cuadro de diálogo clásico:** bloque azul oscuro con borde doble blanco en el tercio inferior, cursor triangular `▶` parpadeando a `2 Hz` y texto entrando por escritura progresiva.
- **Pantalla de estado/mapa:** el segundo plano aprovecha el formato de menú de guardado para resumir hitos (`CAPÍTULO IV`, `NIVEL 18`, barra de ruta al `100 %` y mini-mapa con puntos de control).

## Ejemplos concretos del estilo

- **Resumen de año de empresa o creador:** plano 1 llega a un faro pixelado con «¿Guardar progreso de 2026? ▶ SÍ»; plano 2 muestra el mapa con 3 hitos del año y la barra de avance completándose.
- **Presentación de curso por módulos:** cada módulo aparece como un punto de control en la isla pixelada con su nivel y barra de experiencia.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** lienzo base `320×180` escalado `4×`; en la pantalla de estado, estadísticas a la izquierda y mini-mapa a la derecha.
- **En 9:16:** usa lienzo base `180×320` escalado `6×` (`1080×1920`) manteniendo píxeles cuadrados perfectos, apila el título arriba (`5,6 cqw`), el mini-mapa en el centro y el cuadro de diálogo azul justo por encima de los `420 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Dibuja todos los fondos y sprites propios sobre el canvas de baja resolución antes de escalar; jamás mezcles vectores suaves en la misma capa de escena.
2. Reduce los textos de los menús a frases cortísimas: `Press Start 2P` ocupa casi el doble de ancho que una sans convencional.
3. Añade sonidos chiptune de 16 bits muy contenidos al avanzar el texto y al confirmar el menú.

## Crédito

Adaptación original inspirada en el estilo `pixel-rpg` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

---

## Aviso legal y licencia

> Aviso legal informativo de procedencia y licencia (no son instrucciones de edición ni de montaje).

```text
MIT License

Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
USE OR OTHER DEALINGS IN THE SOFTWARE.
```
