---
version: 1
name: "Lemo Opuscar 82 · Producto de vidrio en 3D"
category: animated
formats: ["16:9", "9:16"]
description: "Estudio oscuro minimalista para objetos translúcidos y tecnología de consumo, con barridos de caja de luz, dispersión cromática en aristas y cáusticas sobre el pedestal."
avoidFor: "Contenido humorístico, tutoriales rápidos con mucha interfaz o marcas populares de bajo coste."
colors:
  ground: "#101318"
  ink: "#E6EDF3"
  accent: "#62DCFF"
  violetDisp: "#A98BFF"
  silverCore: "#CFD8E0"
  muted: "#A4B2C2"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 400
    cqw:
      "16:9": 1.9
      "9:16": 3.7
    lineHeight: 1.3
    color: muted
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Arial, sans-serif"
    weight: 600
    cqw:
      "16:9": 4.7
      "9:16": 7.6
    lineHeight: 1.05
    tracking: -0.02
    color: accent
  spec:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.0
      "9:16": 2.1
    tracking: 0.08
    upper: true
    color: ink
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 280
  emphasis:
    triggers: [claim, name, promise]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 260
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 180
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 48
      maxWidthPx: 820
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
    maxSilenceMs: 320
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 280
motion:
  transitions: [fade, zoom, match]
scenes:
  - id: apertura-estuche
    kind: object
    when: Al revelar un producto físico, perfume, cosmético o dispositivo de diseño cuidado.
    recipe: Mantén el objeto centrado en un ciclorama oscuro (#101318) y separa sus piezas en flotación lenta mientras la luz de contorno perfila el vidrio translúcido.
  - id: barrido-causticas
    kind: object
    when: Al lucir la calidad del material, el cristal, el metal interior o el acabado óptico.
    recipe: Haz deslizar una caja de luz alargada sobre la superficie curva del producto generando destellos especulares suaves y cáusticas cian y violeta sobre el pedestal inferior.
  - id: plano-macro
    kind: object
    when: Al cerrar con un detalle escultórico y tres especificaciones mínimas.
    recipe: Amplía el encuadre suavemente (1,3×) sobre la cápsula translúcida dejando el lateral izquierdo limpio para un titular en tres líneas cortas y tres píldoras técnicas.
surfaces:
  background: gradient
  grain: 0.02
  shadow: soft
  radiusPx: 24
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Resonancia vítrea cristalina al deslizarse la luz y un suave aire grave al abrirse el estuche; cero golpes secos.
banned:
  - "Iluminar el vidrio con luz plana sin borde Fresnel ni reflejo de caja de luz"
  - "Saturar el fondo con textos o etiquetas promocionales agresivas tipo oferta"
  - "Mover la cámara con sacudidas rápidas que destruyan la sensación de lujo táctil"
  - "Usar colores cálidos chispazos que choquen con la dispersión fría cian-violeta"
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
  - typography.spec
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Presentar tecnología de consumo, cosmética, fragancias o diseño industrial con la precisión de un plató fotográfico de estudio. El protagonismo absoluto lo tienen la refracción, el barrido de la caja de luz y el silencio compositivo.

## Cuándo usarlo y límites

- **Úsalo en:** lanzamientos de producto de gama alta, electrónica personal, belleza, relojería, envases de vidrio y teasers aspiracionales.
- **Límites:** pide copias extremadamente breves (3–6 palabras de titular y 3 datos cortos). Si necesitas explicar pasos complejos de uso, combina este bloque solo para el gancho y el cierre.

## Composición, movimiento y transiciones

- **Plató oscuro:** fondo radial grafito-azulado (`#1E2532` → `#0B0D12`) con pedestal sutil en el cuarto inferior donde bailan las cáusticas luminosas (`#62DCFF` y `#A98BFF`).
- **Vidrio creíble:** combina núcleo metálico interno visible a través de una carcasa semitransparente, borde luminoso Fresnel y un reflejo de *strip-light* que barre suavemente la curva cada 3 segundos.
- **Asimetría limpia:** reserva el tercio izquierdo para la tipografía vertical de tres líneas en `Space Grotesk` SemiBold y los dos tercios derechos para el producto flotante.

## Ejemplos concretos del estilo

1. **Desembalaje de auriculares de vidrio ficticios «Brisa S1» (6 s, como en la muestra):**
   - `0,0–2,0 s`: el estuche esmerilado se abre y las dos cápsulas de vidrio comienzan a levitar dejando ver el transductor metálico interior.
   - `2,0–4,0 s`: la caja de luz barre ambas piezas proyectando cáusticas cian y violeta sobre el pedestal inferior.
   - `4,0–6,0 s`: acercamiento macro (`1,32×`) manteniendo nítidos el titular «Luz que atraviesa la forma» y las tres especificaciones ópticas.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** composición horizontal asimétrica —texto a la izquierda, producto a la derecha— con énfasis en 4,7 cqw.
- **En 9:16 (Reels):** coloca el titular centrado en el tercio superior (7,6 cqw), el producto flotante y su pedestal con cáusticas en el tercio central y las especificaciones en una sola fila limpia por encima de los 420 px inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,7` cqw (`60 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#101318`), `colors.ink` (`#E6EDF3`) y `colors.accent` (`#62DCFF`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `glass-product` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con producto ficticio y muestra audiovisual originales.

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
