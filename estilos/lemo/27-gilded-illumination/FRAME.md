---
version: 1
name: "Lemo Opuscar 27 · Manuscrito iluminado"
category: animated
formats: ["16:9", "9:16"]
description: "Códice medieval iluminado sobre vitela envejecida, paneles mate en verde bosque y lapislázuli y pan de oro metálico recorrido por un destello especular continuo."
avoidFor: "Contenido informal urbano, noticias de última hora o tutoriales rápidos."
colors:
  ground: "#1D3C27"
  vellum: "#EBDDBB"
  lapis: "#23417A"
  crimson: "#9E2B25"
  ink: "#F5ECD7"
  accent: "#E5B94C"
typography:
  base:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 600
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: crimson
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
    color: accent
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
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
    maxSilenceMs: 420
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 360
motion:
  transitions: [fade, cut]
scenes:
  - id: capitular-dorada
    kind: text
    when: "Al iniciar la fábula o capítulo con una gran letra capitular ornamentada."
    recipe: "Folio de vitela #EBDDBB con doble filete dorado, miniatura verde bosque #1D3C27 y caja carmesí a la izquierda albergando una capitular gigante en pan de oro con brillo móvil."
  - id: miniatura-lapislazuli
    kind: fullscreen
    when: "En el momento luminoso central de la historia."
    recipe: "Fondo mate azul lapislázuli #23417A donde un sol dorado con rayos radiales asciende tras una colina verde mientras el destello metálico cruza solo las superficies áureas."
  - id: cartela-folio
    kind: text
    when: "Al cerrar el relato con solemnidad de códice."
    recipe: "Cartela redondeada fileteada en pan de oro sobre panel verde bosque con título en Cinzel y rúbrica carmesí en el margen inferior de vitela."
surfaces:
  background: texture
  grain: 0.14
  shadow: none
  radiusPx: 18
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Arpa o cuerda medieval suave y pase discreto de pergamino al cambiar de folio."
banned:
  - "Aplicar brillos metálicos sobre los pigmentos mates (solo el oro refleja la luz)"
  - "Usar amarillos planos sin barrido especular móvil en el pan de oro"
  - "Eliminar el margen exterior de vitela envejecida y la rúbrica carmesí"
  - "Introducir tipografías modernas geométricas dentro del códice"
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

Evocar la preciosa jerarquía material de un códice iluminado: pigmentos minerales profundamente mates (verde bosque, lapislázuli, carmesí sobre vitela) donde **únicamente el pan de oro brilla** al inclinarse la página bajo la luz.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** fábulas, historias de origen de marca con legado, campañas festivas y culturales, cuentos ilustrados solemnes.
- **Evitar en:** piezas tecnológicas rápidas, humor informal o análisis de datos actuales.

## Composición, movimiento y transiciones

- **Contraste mate frente a metal:** solo filetes, capitular, disco solar y títulos dorados llevan el gradiente especular móvil (`#A87C22 → #E5B94C → #FFF4C2`); todo lo demás permanece opaco y aterciopelado.
- **Arquitectura de folio:** margen exterior de vitela `#EBDDBB`, doble marco, ventana de miniatura al centro y rúbrica narrativa en carmesí `#9E2B25` al pie.
- **Transiciones:** paso pausado de folio a folio conservando intactos los márgenes de pergamino.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): el códice de la luz perdida en tres folios.

- **0,00 – 2,20 s (`capitular-dorada`):** letra capitular `L` gigante en caja carmesí junto a `A LUZ DEL CÓDICE` sobre verde bosque.
- **2,20 – 4,40 s (`miniatura-lapislazuli`):** sol dorado radiante ascendiendo sobre colina verde bajo cielo azul lapislázuli.
- **4,40 – 6,60 s (`cartela-folio`):** cartela dorada `MANUSCRITO ILUMINADO` con rúbrica inferior en carmesí.

## Límites y márgenes de exploración

- **Fijo:** vitela clara en márgenes, pigmentos mates profundos, brillo especular reservado exclusivamente al pan de oro y letra capitular de apertura.
- **Flexible:** letra inicial y escena de la miniatura central según la fábula o historia de marca.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** folio apaisado con capitular a la izquierda y texto a la derecha.
- **En 9:16 (vertical, Reels y Shorts):** reproduce la proporción auténtica de una página de códice medieval vertical: coloca la letra capitular centrada arriba (`y = 220..520 px`), el texto y la miniatura en el bloque medio y la rúbrica carmesí justo encima de los 400 px inferiores libres para la app móvil.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 folios): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `gilded-illumination` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
