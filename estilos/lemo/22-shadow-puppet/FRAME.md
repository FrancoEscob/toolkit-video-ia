---
version: 1
name: "Lemo Opuscar 22 · Teatro de sombras"
category: animated
formats: ["16:9", "9:16"]
description: "Escenario retroiluminado de teatro de sombras tradicional: siluetas caladas con varillas de control, transparencias ámbar y carmesí y luz cálida de lámpara tras pergamino."
avoidFor: "Demostraciones corporativas modernas o tutoriales de software."
colors:
  ground: "#26150B"
  screen: "#DFC38D"
  ink: "#F2DCB0"
  accent: "#C9321E"
  amber: "#E8A849"
typography:
  base:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 600
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.18
    color: amber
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
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: amber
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
  transitions: [fade, cut]
scenes:
  - id: escenario-calado
    kind: fullscreen
    when: "Al presentar el lugar de la leyenda en silueta sobre la pantalla cálida."
    recipe: "Marco de proscenio madera oscura rodeando lienzo retroiluminado #DFC38D con foco central cálido, arquitectura en silueta con ventanas caladas ámbar y aves cruzando sobre varillas finas."
  - id: figura-articulada
    kind: object
    when: "En la acción principal del protagonista con movimiento de articulaciones y haz de luz."
    recipe: "Silueta articulada con capa calada carmesí #C9321E y varilla visible que eleva un farol proyectando un cono de luz cálida sobre olas oscuras."
  - id: medallon-cierre
    kind: text
    when: "Al cerrar la fábula con el título enmarcado sobre la pantalla iluminada."
    recipe: "Doble marco recortado en sombra y disco carmesí traslúcido en el centro sosteniendo el título en Cinzel mayúsculas."
surfaces:
  background: texture
  grain: 0.18
  shadow: none
  radiusPx: 12
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Percusión tradicional suave o cuerdas pulsadas marcando cada gesto articulado de la figura."
banned:
  - "Iluminar las figuras de frente como dibujos animados planos en vez de siluetas a contraluz"
  - "Ocultar el marco oscuro del teatrillo o la viñeta cálida de la lámpara trasera"
  - "Usar colores fríos neón incompatibles con cuero teñido y papel aceitado"
  - "Mover los personajes con física elástica moderna en lugar de pivotes articulados"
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

Contar mitos, relatos de patrimonio y leyendas populares con la magia física de un teatro de sombras iluminado desde atrás. La pantalla de papel aceitado irradia calor desde el centro mientras las siluetas recortadas, sus calados translúcidos y las varillas finas construyen todo el drama.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** mitología y folclore, patrimonio cultural, festivales, historias de origen artesanal, relatos épicos cortos.
- **Evitar en:** lanzamientos tecnológicos, noticias de datos o presentaciones corporativas modernas.

## Composición, movimiento y transiciones

- **Proscenio retroiluminado:** el cuadro exterior `#26150B` actúa de marco teatral alrededor de la pantalla luminosa `#DFC38D` con viñeta radial cálida.
- **Articulación por pivotes:** brazos, alas y faroles giran en torno a un pivote rígido (como marionetas de cuero) con finas varillas visibles hasta la base.
- **Color solo por transparencia:** los únicos colores dentro de la sombra son el ámbar `#E8A849` y el carmesí `#C9321E` donde el cuero calado deja pasar la luz.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): la leyenda del relojero del faro.

- **0,00 – 2,20 s (`escenario-calado`):** silueta de faro costero con ventanas ámbar caladas y aves movidas por varilla (`LUZ DE LÁMPARA Y SOMBRA`).
- **2,20 – 4,40 s (`figura-articulada`):** personaje de capa carmesí alzando su farol cuyo haz barre las olas recortadas (`TEATRO DE SOMBRAS`).
- **4,40 – 6,60 s (`medallon-cierre`):** marco recortado y disco carmesí central con `EL RELOJERO DEL FARO`.

## Límites y márgenes de exploración

- **Fijo:** lectura a contraluz real, halo radial de lámpara, siluetas oscuras con detalles calados en ámbar/carmesí y pie tipográfico fuera de la pantalla luminosa.
- **Flexible:** historia mítica, número de figuras simultáneas (1 a 3) y forma del calado ornamental.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** escenario panorámico tradicional con el faldón tipográfico en el proscenio inferior.
- **En 9:16 (vertical, Reels y Shorts):** convierte el teatrillo en ventana vertical alta (960×1 160 px centrada entre `y = 180` y `y = 1 340`) para ganar altura con torres, faroles o árboles en silueta y sitúa el título en `Cinzel` justo debajo, siempre por encima de 400 px del borde inferior.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 actos): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `shadow-puppet` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
