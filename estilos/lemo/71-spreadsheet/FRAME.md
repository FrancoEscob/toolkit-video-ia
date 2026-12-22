---
version: 1
name: "Lemo Opuscar 71 · Película en una hoja de cálculo"
category: animated
formats: ["16:9"]
description: "Narración analítica dentro de una hoja de cálculo viva donde columnas ocultas se despliegan, las fórmulas cambian y cada celda representa un caso real."
avoidFor: "Piezas verticales 9:16 o discursos puramente inspiracionales sin datos, costes ni lógica tabular."
colors:
  ground: "#FFFFFF"
  ink: "#2A2F6C"
  accent: "#2F5BFF"
  sheetChrome: "#F5F6F8"
  gridLine: "#D4D8E0"
  winGreen: "#1E7E4A"
  cardDark: "#171C2E"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw: 1.9
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw: 4.1
    lineHeight: 1.05
    tracking: -0.02
    color: accent
  cell:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw: 1.2
    color: ink
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 250
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, highlight-box]
  entrance:
    kind: fade
    ms: 180
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: upper-third
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [match, slide, zoom]
  broll:
    everySec: 8
    maxSec: 4
    kind: [screen, proof, graphic]
scenes:
  - id: total-enganoso
    kind: graphic
    when: Al plantear la cifra agregada o la creencia inicial que parece obvia.
    recipe: Muestra la hoja limpia con encabezados A-C, barra de fórmulas visible y la celda del total resaltada en azul suave junto a la tesis inicial en la tarjeta inferior.
  - id: despliegue-columnas
    kind: graphic
    when: Al revelar la variable oculta (segmento, coste real o tamaño de muestra) que invierte la conclusión.
    recipe: Anima el ancho de las columnas ocultas (D y E) de 0 a su tamaño final en 1,1 s con curva suave, actualizando la barra de fórmulas al vuelo y coloreando en verde las celdas ganadoras.
  - id: foco-evidencia
    kind: graphic
    when: Al fijar la conclusión con evidencia visual celda a celda.
    recipe: Rodea el rango clave con el marco azul de selección activa de hoja de cálculo, muestra bloques de micro-celdas por caso y actualiza el titular con la inversión comprobada.
surfaces:
  background: grid
  grain: 0
  shadow: soft
  radiusPx: 12
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Clic seco de selección de celda al cambiar fórmula y suave deslizamiento al desplegar columnas; sin música invasiva.
banned:
  - "Pegar capturas borrosas de Excel con fuentes minúsculas imposibles de leer"
  - "Mostrar más de 6 columnas activas a la vez sin enfocar el rango relevante"
  - "Cambiar resultados sin reflejar el cambio también en la barra de fórmulas"
  - "Recortar una tabla horizontal a 9:16 cortando encabezados y unidades"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw
  - typography.emphasis.cqw
  - rhythm.16:9.avgShotSec
estimated:
  - typography.cell
  - captions
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir la herramienta cotidiana de análisis —la hoja de cálculo— en un escenario narrativo exacto. En lugar de resumir los datos en un gráfico desconectado, la propia tabla se abre, calcula y demuestra por qué cambia una decisión.

## Cuándo usarlo y límites

- **Úsalo en:** alfabetización de datos, desgloses financieros y de márgenes, auditorías de costes, paradojas estadísticas (como la de Simpson) y argumentos basados en pruebas cuantitativas.
- **Límites y formato:** es un estilo **nativo en 16:9** porque requiere columnas comparadas en paralelo y una barra de fórmulas legible. Además puede insertarse como bloque de prueba de 4–6 s sobre videos grabados de finanzas o analítica.

## Composición, movimiento y transiciones

- **Autenticidad limpia:** fondo blanco puro (`#FFFFFF`), barra superior gris neutra (`#F5F6F8`), rejilla fina (`#E4E7EE`), encabezados alfabéticos y numéricos en monoespaciada y barra de fórmula siempre sincronizada con la escena.
- **El gesto firma:** desplegar columnas ocultas animando su ancho con `easeInOutCubic` (1,0–1,2 s) y rematar con el recuadro azul de selección de rango con tirador inferior derecho.
- **Tarjeta de conclusión fija:** ancla en la parte inferior una banda oscura de alto contraste (`#171C2E`) con el titular grande (4,1 cqw) para que el espectador entienda la moraleja al instante incluso en miniatura.

## Ejemplos concretos del estilo

1. **Paradoja de Simpson en ventas (6 s, como en la muestra):**
   - `0,0–2,0 s`: columnas A–C muestran que el Plan B parece ganar el total (`82,6 %` frente a `78,0 %`) con la fórmula global visible arriba.
   - `2,0–4,0 s`: se despliegan suavemente las columnas D y E (Cuentas Pequeñas y Cuentas Grandes), donde el Plan A vence en ambos grupos (`93,1 %` y `73,0 %`).
   - `4,0–6,0 s`: el marco azul selecciona el resultado final mientras las filas inferiores visualizan la distribución caso a caso y el titular sentencia «Por grupo gana Plan A en todos».

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 momentos):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 momentos en 6,0 s).
- `typography.emphasis.cqw`: `4,1` cqw (`52 px` en `1280 px`).
- `typography.base.cqw`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#FFFFFF`), `colors.ink` (`#2A2F6C`) y `colors.accent` (`#2F5BFF`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `spreadsheet` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con tabla de demostración y muestra audiovisual propias.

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
