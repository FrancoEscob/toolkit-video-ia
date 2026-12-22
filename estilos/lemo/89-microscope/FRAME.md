---
version: 1
name: "Lemo Opuscar 89 · Vista al microscopio"
category: animated
formats: ["16:9", "9:16"]
description: "Ocular circular de laboratorio en campo claro con aumento óptico continuo de 10× a 100×, tinción celular y anillos de medición cuantitativa píxel a píxel."
avoidFor: "Contenido humorístico callejero o piezas sin argumento científico, cosmético, biomédico o de materiales."
colors:
  ground: "#0B0D0F"
  ink: "#F0F4F8"
  accent: "#6C8CFF"
  slidePink: "#EADAE6"
  nucleiBlue: "#2F4898"
  panelDark: "#15191C"
  bezel: "#2A3036"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.8
      "9:16": 3.6
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Barlow Condensed
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.4
      "9:16": 7.2
    lineHeight: 1.0
    upper: true
    color: accent
  optic:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 4.0
      "9:16": 6.2
    color: ink
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, claim, contrast]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 190
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 780
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 200
  "9:16":
    avgShotSec: 1.9
    jumpCuts: none
    maxSilenceMs: 180
motion:
  transitions: [zoom, fade, match]
scenes:
  - id: campo-claro
    kind: object
    when: Al introducir la muestra general a bajo aumento (10×) antes de aislar el detalle.
    recipe: Enmarca el tejido teñido en un ocular circular con viñeteado óptico suave, retícula micrométrica fina y panel lateral oscuro (#15191C) mostrando el objetivo activo.
  - id: zoom-continuo
    kind: object
    when: Al acercarse sin cortes hasta el nivel celular, fibra o partícula cosmética (40× → 100×).
    recipe: Escala la muestra suavemente (`0,85× → 2,35×`) actualizando en tiempo real el aumento (`10× → 100×`) y la escala en micrómetros (`100 µm → 10 µm`).
  - id: recuento-comparativo
    kind: graphic
    when: Al demostrar una diferencia medible entre dos muestras o dos zonas de la preparación.
    recipe: Rodea los dos núcleos objetivo con anillos calibrados, muestra el recuento exacto de píxeles y enciende la tarjeta de relación (`2,4× más denso`) en el panel lateral.
surfaces:
  background: solid
  grain: 0.02
  shadow: none
  radiusPx: 10
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Clic mecánico fino de revólver de objetivos al pasar de 10× a 100× y un tono clínico limpio al cerrar la medición.
banned:
  - "Cortar bruscamente entre aumentos rompiendo el viaje óptico continuo"
  - "Usar colores fluorescentes falsos si se declara microscopía de campo claro teñida"
  - "Omitir la escala en micrómetros o el aumento activo"
  - "Tapar el centro del ocular con bloques opacos de texto"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
  - rhythm.16:9.avgShotSec
estimated:
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - typography.optic
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Dar rigor de laboratorio a contenidos de biomedicina, dermocosmética, nutrición o ciencia de materiales. El viaje ininterrumpido dentro del ocular circular convierte una afirmación científica en evidencia visual medible.

## Cuándo usarlo y límites

- **Úsalo en:** divulgación biomédica, ciencia cosmética y cuidado de la piel, materiales, textil, calidad alimentaria y comparativas de formulación.
- **Límites:** evita llenar el ocular de flechas y párrafos; mantén la lectura numérica en la columna lateral oscura y deja dentro del círculo solo los dos anillos de comparación.

## Composición, movimiento y transiciones

- **Contraste óptico:** carcasa negra mate (`#0B0D0F`) alrededor de un campo claro circular rosado-crema (`#FAF0F5` → `#B8A6B8`) con viñeteado periférico auténtico y núcleos teñidos en azul violáceo (`#2F4898`).
- **Aumento continuo:** el escalado de la muestra y la actualización simultánea del dial (`10× → 100×`, `100 µm → 10 µm`) producen credibilidad inmediata sin necesidad de cortes.

## Ejemplos concretos del estilo

1. **Comparación de densidad nuclear 2,4× (6 s, como en la muestra):**
   - `0,0–2,0 s`: vista inicial a 10×–35× del tejido celular completo dentro del ocular circular.
   - `2,0–4,0 s`: empuje óptico continuo hasta 100× (`10 µm`) centrando dos núcleos vecinos de distinta densidad.
   - `4,0–6,0 s`: fijación de los anillos `NÚCLEO A (1.120 px)` y `NÚCLEO B (2.688 px)` activando el veredicto `2,4× más denso`.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** columna de telemetría a la izquierda y ocular circular completo a la derecha; énfasis en 4,4 cqw.
- **En 9:16 (Reels):** coloca el titular arriba (7,2 cqw), centra el ocular circular ocupando casi todo el ancho en el tercio medio y compacta el objetivo (`100×`) y la relación (`2,4×`) en dos cajas horizontales justo encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,4` cqw (`56 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#0B0D0F`), `colors.ink` (`#F0F4F8`) y `colors.accent` (`#6C8CFF`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `microscope` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con tejido sintético y muestra audiovisual originales.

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
