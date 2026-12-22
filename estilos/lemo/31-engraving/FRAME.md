---
version: 1
name: "Lemo Opuscar 31 · Grabado en cobre"
category: animated
formats: ["16:9", "9:16"]
description: "Lámina enciclopédica grabada al buril sobre plancha de cobre: huella de bisel en papel algodón, trazado fino diente a diente, rayado cruzado y veladura final a mano."
avoidFor: "Contenido humorístico viral o campañas de alto impacto fluorescente."
colors:
  ground: "#F4EDDB"
  plate: "#E6DAC0"
  ink: "#1F1711"
  accent: "#C86A42"
  sage: "#5B7A5E"
  muted: "#7D7060"
typography:
  base:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: muted
  emphasis:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.22
      "9:16": 6.2
    lineHeight: 1.06
    italic: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.25
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 380
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 320
motion:
  transitions: [fade, match]
scenes:
  - id: buril-contorno
    kind: graphic
    when: "Al trazar la geometría precisa del espécimen o mecanismo sobre la plancha."
    recipe: "Sobre papel algodón #F4EDDB con huella biselada de plancha de cobre y cabecera numerada (`LÁMINA IV`), el buril construye progresivamente los engranajes en tinta sepia oscura #1F1711."
  - id: rayado-llamadas
    kind: graphic
    when: "Al añadir volumen mediante trama fina y señalar las partes científicas."
    recipe: "Entra el rayado paralelo de sombreado sobre el metal en rotación lenta junto a líneas rectas finas con rótulos en cursiva (`Fig. I`, `Fig. II`)."
  - id: veladura-manual
    kind: graphic
    when: "Al dar vida final a la estampa con un toque discreto de color a la acuarela."
    recipe: "Dos veladuras suaves en ocre tostado #C86A42 y verde salvia #5B7A5E florecen suavemente detrás del grabado manteniendo íntegra la finura de las líneas."
surfaces:
  background: texture
  grain: 0.14
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Trazo metálico casi inaudible de buril y tictac mecánico suave cuando giran las ruedas."
banned:
  - "Usar trazos gruesos de rotulador que rompan la delicadeza del buril"
  - "Eliminar la huella rectangular de la plancha (plate mark) ni la numeración de lámina"
  - "Aplicar color opaco que tape el rayado cruzado de tinta sepia"
  - "Mezclar tipografía sans-serif moderna en los rótulos científicos de figura"
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - rhythm.9:16
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - typography.label
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Dotar a explicaciones científicas, piezas de museo o relatos de legado de marca de la precisión intelectual de una lámina enciclopédica del siglo XVIII. Todo se construye con paciencia: primero la línea exacta del buril, después el rayado que crea volumen y por último una veladura manual de acuarela que ilumina la plancha.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** patrimonio e historia de marca, relojería y mecánica, museos y fichas naturales, divulgación científica refinada.
- **Evitar en:** ofertas relámpago, comedia social o lanzamientos juveniles de ritmo agresivo.

## Composición, movimiento y transiciones

- **Plancha con huella biselada:** doble rectángulo sutil sobre papel `#F4EDDB` que delimita la zona entintada, encabezado monoespaciado (`LÁMINA IV · BURIL SOBRE COBRE`) y espacio generoso alrededor del objeto central.
- **Tres capas progresivas:** contorno fino (1,8 px) en tinta sepia `#1F1711` → rayado paralelo (0,85 px) + llamadas `Fig. I / Fig. II` → veladura manual translúcida (28 % opacidad) en terracota y salvia.
- **Transiciones:** evolución aditiva continua sobre la misma plancha sin saltos bruscos.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): anatomía grabada de un mecanismo de relojería.

- **0,00 – 2,20 s (`buril-contorno`):** grabado progresivo de la rueda motora y el piñón de escape diente a diente (`Grabado en cobre línea a línea`).
- **2,20 – 4,40 s (`rayado-llamadas`):** rayado paralelo fino y rótulos `Fig. I · Rueda motora` y `Fig. II · Piñón de escape`.
- **4,40 – 6,60 s (`veladura-manual`):** veladura manual ocre y salvia despertando la lámina (`Estampa científica iluminada`).

## Límites y márgenes de exploración

- **Fijo:** tinta sepia oscura (nunca negro frío puro), líneas finas de 0,8–2 px, huella de plancha visible, rótulos `Fig. I..III` en cursiva serif y color solo como veladura final translúcida.
- **Flexible:** objeto ilustrado (insecto, planta, instrumento, brújula, arquitectura) y velocidad del giro o ensamblaje.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** plancha apaisada con llamadas a izquierda y derecha y pie en `Cormorant Garamond` cursiva.
- **En 9:16 (vertical, Reels y Shorts):** adopta formato de lámina de atlas vertical (920×1 220 px), sitúa el mecanismo en el centro superior y desplaza las llamadas `Fig. I / Fig. II` con flechas cortas justo encima y debajo del grabado, librando los 400 px inferiores de la app móvil.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 actos): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 4,22` (54 px).

## Crédito

Adaptación propia inspirada en el estilo `engraving` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
