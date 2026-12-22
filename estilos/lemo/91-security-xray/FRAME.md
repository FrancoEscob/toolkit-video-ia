---
version: 1
name: "Lemo Opuscar 91 · Escáner de seguridad por rayos X"
category: animated
formats: ["16:9", "9:16"]
description: "Consola de inspección aeroportuaria por rayos X de doble energía que revela el interior translúcido por densidad (naranja orgánico, verde mixto y azul metal)."
avoidFor: "Contenido cálido familiar, moda o marcas donde la estética forense de control de equipaje resulte fría."
colors:
  ground: "#0A0B0E"
  ink: "#EBF2F8"
  accent: "#FF8A1A"
  mixedGreen: "#6BDC2E"
  metalBlue: "#2F7DFF"
  tunnelDark: "#0F1218"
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
      "16:9": 4.5
      "9:16": 7.4
    lineHeight: 1.0
    upper: true
    color: accent
  code:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.05
    upper: true
    color: mixedGreen
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 230
  emphasis:
    triggers: [number, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 170
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: upper-third
      maxWidthPx: 860
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: tight
    maxSilenceMs: 180
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 160
motion:
  transitions: [slide, cut, match]
scenes:
  - id: avance-cinta
    kind: object
    when: Al introducir el paquete, maleta o producto cerrado en el túnel de inspección.
    recipe: Haz avanzar el bulto de izquierda a derecha sobre rodillos animados en monitor oscuro (#0F1218) usando fusión translúcida (`screen`) para mostrar capas superpuestas.
  - id: barrido-doble-energia
    kind: graphic
    when: Al clasificar internamente materiales orgánicos, electrónicos o metálicos ocultos.
    recipe: "Pasa una cortina vertical blanca-verde a lo largo del objeto revelando la codificación real de rayos X: naranja (#FF8A1A) orgánico, verde (#6BDC2E) mixto y azul (#2F7DFF) metal denso."
  - id: deteccion-marcos
    kind: graphic
    when: Al aislar los 2 o 3 hallazgos internos clave para explicar qué hay dentro.
    recipe: Encuadra cada elemento con línea discontinua de su mismo color de material, fija etiquetas monoespaciadas arriba y mantén visible la leyenda de tres materiales al pie.
surfaces:
  background: grid
  grain: 0.03
  shadow: none
  radiusPx: 8
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: Zumbido leve de cinta transportadora y pitido corto de consola al fijar los recuadros de detección.
banned:
  - "Invertir o inventar la paleta de materiales (en escáner dual: naranja=orgánico, verde=mixto, azul=metal)"
  - "Dibujar los objetos opacos tapando los que quedan detrás en vez de superponer densidad translúcida"
  - "Omitir la leyenda inferior de densidad atómica para espectadores no técnicos"
  - "Abarrotar el bulto con diez objetos indistinguibles en lugar de tres piezas icónicas"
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
  - typography.code
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Desvelar qué esconde por dentro un paquete, un dispositivo, un envío o una maleta utilizando la codificación visual universal de los escáneres de rayos X de doble energía. En un vistazo se distinguen líquidos, electrónica y blindaje metálico.

## Cuándo usarlo y límites

- **Úsalo en:** divulgación sobre seguridad y aduanas, inspección logística y paquetería, anatomía interna de productos de hardware y metáforas de «radiografía de lo que hay dentro».
- **Límites:** respeta siempre la tríada de color real (naranja orgánico, verde mixto, azul metal) y limita el interior a 3–4 piezas reconocibles por silueta.

## Composición, movimiento y transiciones

- **Translucidez aditiva (`screen`):** las piezas se dibujan con rellenos semitransparentes superpuestos para que los ejes metálicos azules y el líquido naranja interactúen como en una radiografía auténtica.
- **Ritmo de túnel:** entrada en cinta transportadora (`0,0–2,3 s`), pasada de cortina vertical de análisis (`1,6–3,4 s`) y bloqueo de recuadros discontinuos de clasificación (`3,4–6,0 s`).

## Ejemplos concretos del estilo

1. **Inspección de maleta con batería, líquido y óptica (6 s, como en la muestra):**
   - `0,0–2,0 s`: la maleta entra por la cinta transportadora mostrando su estructura translúcida y ruedas metálicas azules.
   - `2,0–3,4 s`: el haz vertical barre el interior separando celdas de litio, líquido en movimiento y bloque óptico.
   - `3,4–6,0 s`: se fijan tres marcos (`BATERÍA LITIO · METAL`, `LÍQUIDO 500 ML · ORG.`, `ÓPTICA MIXTA · INORG.`) con la leyenda de materiales abajo.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** túnel apaisado completo con la maleta centrada y leyenda de tres bloques abajo; énfasis en 4,5 cqw.
- **En 9:16 (Reels):** orienta el paquete o maleta en vertical sobre la cinta, sube el titular a 7,4 cqw arriba y apila la leyenda de colores en una banda compacta de 3 píldoras sobre los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#0A0B0E`), `colors.ink` (`#EBF2F8`) y `colors.accent` (`#FF8A1A`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `security-xray` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con contenido radiográfico sintético y muestra audiovisual originales.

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
