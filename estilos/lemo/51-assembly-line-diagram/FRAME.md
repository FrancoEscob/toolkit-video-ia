---
version: 1
name: Lemo Opuscar 51 · Diagrama de cadena de montaje
category: animated
formats: ["16:9", "9:16"]
description: "Una cinta recorre la fábrica de izquierda a derecha. Las estaciones E1 a E4 muestran cómo la materia prima se transforma en el producto final."
avoidFor: Mensajes abstractos sin etapas secuenciales de entrada y salida ni relatos intimistas.
colors:
  ground: "#F1F4F7"
  ink: "#1E293B"
  accent: "#10B981"
  heat: "#EA580C"
  steel: "#64748B"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.03
      "9:16": 3.6
    lineHeight: 1.25
    color: steel
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.16
      "9:16": 8.4
    lineHeight: 1.04
    tracking: -0.02
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: heat
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 250
  emphasis:
    triggers: [number, claim, contrast]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 200
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 1020
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: left
  case: sentence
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
  transitions: [slide, cut]
  zoomOnEmphasis:
    scale: 1.04
    ms: 200
scenes:
  - id: entrada-preparacion
    kind: graphic
    when: Al mostrar la recogida, inspección y transformación inicial de la materia prima.
    recipe: Mantén la cinta transportadora horizontal con rodillos girando al mismo nivel en toda la escena y coloca las estaciones `E1` y `E2` encima con rótulos negros (`CLASIFICACIÓN`, `TRITURADO`) modificando la forma de cada unidad al cruzarlas.
  - id: proceso-salida
    kind: graphic
    when: Al explicar la etapa crítica de transformación (calor, ensamblaje o procesado) y el resultado listo.
    recipe: Conserva exactamente la altura de la cinta al pasar a `E3` (horno con indicador en naranja) y `E4` (prensa o moldeo en movimiento vertical) mientras las unidades emergen renovadas hacia la derecha junto al resumen del flujo.
surfaces:
  background: grid
  grain: 0
  shadow: none
  radiusPx: 12
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Ritmo mecánico suave de cinta y prensa sincronizado con el ciclo de cada estación; un tono limpio al salir la unidad terminada.
banned:
  - Cambiar la altura vertical de la cinta transportadora entre planos consecutivos
  - Poner más de dos estaciones detalladas en un mismo encuadre 16:9 (o más de una en 9:16)
  - Dejar que el objeto pase por una estación sin cambiar visiblemente de estado
  - Efectos de humo o chispas fotorrealistas que ensucien el diagrama técnico
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.label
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

Explicar cualquier proceso de transformación —industrial, biológico, logístico o de software— como una cadena de montaje en alzado lateral donde ves entrar el insumo por la izquierda, cambiar visiblemente al cruzar cada estación numerada y salir transformado por la derecha.

## Cuándo usarlo y límites

Brilla en explicaciones de reciclaje, manufactura, biología y digestión, pipelines de datos, logística y economía circular. Evítalo cuando el tema no tenga una secuencia lineal clara de entrada → transformación → salida.

## Paleta, tipografía y superficies

- **Planta limpia:** gris técnico claro `#F1F4F7` con cuadrícula vertical tenue (`6 %`) y maquinaria en pizarra `#1E293B`, `#334155` y `#CBD5E1`.
- **Acentos funcionales:** verde esmeralda `#10B981` para el material o producto recuperado y naranja térmico `#EA580C` para la etapa activa de energía o transformación (`1 500 °C`).
- **Tipografía:** `Space Grotesk` (`5,16 cqw` en 16:9) para el titular superior y `JetBrains Mono` en los carteles rectangulares de estación (`E1 · CLASIFICACIÓN`, `E3 · HORNO FUSIÓN`).

## Composición, movimiento y transiciones

- **Horizonte de cinta fijo:** la cinta con rodillos girando permanece exactamente en la misma coordenada `Y` en todos los planos; eso permite encadenar estaciones por desplazamiento lateral o corte limpio sin romper la lectura.
- **Transformación visible:** cada unidad cambia de silueta al atravesar la estación (botella usada → calcín triturado → masa fundida naranja → botella nueva), haciendo el proceso autoexplicativo incluso sin sonido.
- **Dos estaciones por plano en 16:9:** suficiente aire para leer los rótulos, los rodillos y la transformación intermedia.

## Ejemplos concretos del estilo

- **Reciclaje de vidrio en circuito cerrado:** `E1 Clasificación óptica` → `E2 Triturado` → `E3 Horno 1 500 °C` → `E4 Moldeo` con `100 % recuperación`.
- **Pipeline de datos o contenidos:** `E1 Ingesta` → `E2 Limpieza` → `E3 Clasificación` → `E4 Publicación`, cambiando el aspecto de cada tarjeta al cruzar cada estación.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** dos estaciones por plano sobre una cinta horizontal continua de `1136 px` con título arriba y síntesis del flujo abajo.
- **En 9:16:** muestra **una estación protagonista por plano** (con la entrada visible a la izquierda y la salida a la derecha sobre la cinta a mitad de pantalla), coloca el título arriba (`8,4 cqw`) y la barra de flujo justo por encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Define primero los 4 estados visuales del objeto a lo largo de la cinta antes de dibujar las máquinas.
2. Mantén la velocidad de rotación de los rodillos coherente con la velocidad lineal de avance de los objetos sobre la cinta.
3. Usa etiquetas cortas de máximo tres palabras por estación (`E3 · HORNO FUSIÓN`).

## Crédito

Adaptación original inspirada en el estilo `assembly-line-diagram` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
