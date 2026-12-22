---
version: 1
name: "Lemo Opuscar 30 · Xilografía en madera"
category: animated
formats: ["16:9", "9:16"]
description: "Estampa en relieve tallada a gubia con alto contraste negro y crema, marcas diagonales de talla en madera y una sola segunda plancha rojo bermellón."
avoidFor: "Anuncios tecnológicos digitales o gráficas de datos con muchas categorías cromáticas."
colors:
  ground: "#EFE8D8"
  ink: "#141311"
  accent: "#C8502A"
  ochre: "#B88B4A"
typography:
  base:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: accent
  emphasis:
    fontFamily: Cinzel
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 3.91
      "9:16": 5.8
    lineHeight: 1.05
    tracking: 0.04
    upper: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 360
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 320
motion:
  transitions: [cut, fade]
scenes:
  - id: taller-invierno
    kind: fullscreen
    when: "Al situar la fábula o el oficio en una estampa en relieve de alto contraste."
    recipe: "Plancha negra enmarcada sobre papel verjurado #EFE8D8 con gubias diagonales blancas en el cielo, colinas nevadas crema y taller silueteado con una sola ventana bermellón #C8502A."
  - id: campana-ondas
    kind: object
    when: "En el momento climático del sonido, golpe o resultado del oficio."
    recipe: "Gran campana tallada en crema con cortes negros de gubia oscilando al centro mientras irradia anillos discontinuos bermellón y crema."
  - id: colofon-grabado
    kind: text
    when: "Al cerrar el relato como portada de libro ilustrado."
    recipe: "Marco interior grueso de 10 px en tinta negra sobre papel crema, disco solar bermellón y titular solemne en Cinzel."
surfaces:
  background: texture
  grain: 0.18
  shadow: none
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Taido grave de campana o golpe de madera seca al entrar la plancha climática."
banned:
  - "Introducir grises suaves o degradados fotográficos imposibles en grabado en relieve"
  - "Añadir más de un color de acento junto al negro humo y el papel crema"
  - "Usar trazos finos vectoriales perfectos sin huella de gubia"
  - "Eliminar el marco grueso perimetral de plancha entintada"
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

Dar fuerza de cuento tradicional, *booktrailer* o marca artesana mediante la economía rotunda de la xilografía en madera. Solo existen tres planos tonales: el papel crema sin tinta, el negro denso de la matriz y una única segunda plancha bermellón reservada para el fuego, el sonido o el corazón de la historia.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** cuentos populares, marcas de oficio y artesanía (panaderías, bodegas, lutieres, editoriales), *booktrailers*, relatos de invierno y tradición.
- **Evitar en:** videos de software, analítica moderna o publicidad hipercolorida.

## Composición, movimiento y transiciones

- **Contraste binario + bermellón:** sin medios tonos suaves; el sombreado del cielo y los volúmenes se resuelve con líneas blancas talladas a gubia. El acento `#C8502A` aparece en menos del 15 % del cuadro.
- **Movimiento contenido de estampa:** oscilación lenta de la campana, humo que sube en volutas talladas y ondas discontinuas en expansión.
- **Transiciones:** corte firme de plancha a plancha manteniendo siempre el marco negro exterior.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): el taller del campanero en invierno.

- **0,00 – 2,20 s (`taller-invierno`):** cielo de gubias diagonales, nieve en crema, humo subiendo y ventana encendida en bermellón (`XILOGRAFÍA EN RELIEVE`).
- **2,20 – 4,40 s (`campana-ondas`):** campana oscilando en el centro con anillos sonoros tallados (`SONIDO TALLADO EN MADERA`).
- **4,40 – 6,60 s (`colofon-grabado`):** colofón enmarcado `EL TALLER DEL CAMPANERO · Dos planchas talladas`.

## Límites y márgenes de exploración

- **Fijo:** estética de grabado en relieve sin degradados, máximo dos tintas (negro `#141311` + bermellón `#C8502A`) sobre papel `#EFE8D8` y marco de plancha visible.
- **Flexible:** oficio o fábula representada y el motivo reservado para el bermellón.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** plancha apaisada de 1 144×554 px con pie editorial debajo.
- **En 9:16 (vertical, Reels y Shorts):** adapta la matriz al formato clásico de **página de libro xilografiada** (960×1 220 px entre `y = 140` y `y = 1 360`), centrando la campana o el taller en el eje vertical y situando el pie en `Cinzel` por encima de 390 px del borde inferior.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 planchas): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `woodcut` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
