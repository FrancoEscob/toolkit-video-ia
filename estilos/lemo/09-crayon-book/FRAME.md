---
version: 1
name: "Lemo Opuscar 09 · Álbum ilustrado a cera"
category: animated
formats: ["16:9", "9:16"]
description: "Ilustración narrativa de cuento en ceras blandas sobre papel con diente: trazo granulado con ebullición a 8 fps, cielos índigo cálidos y rotulación manuscrita cercana."
avoidFor: "Informes financieros, demostraciones de software o marcas corporativas sobrias."
colors:
  ground: "#262B58"
  sky: "#3A437E"
  ink: "#FFF5DD"
  accent: "#F6C945"
  rose: "#EE8EA4"
  muted: "#B8BDDC"
typography:
  base:
    fontFamily: Patrick Hand
    fallback: "Comic Sans MS, cursive, sans-serif"
    weight: 400
    cqw:
      "16:9": 2.66
      "9:16": 4.6
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Fredoka
    fallback: "Trebuchet MS, sans-serif"
    weight: 600
    cqw:
      "16:9": 4.22
      "9:16": 6.4
    lineHeight: 1.05
    upper: true
    color: accent
captions:
  grouping:
    words: [3, 6]
    breakOnPauseMs: 360
  emphasis:
    triggers: [promise, contrast, name]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, scale]
  entrance:
    kind: fade
    ms: 220
    ease: "ease-out"
    by: line
    alignTo: group-onset
  exit:
    kind: fade
    ms: 160
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 48
      maxWidthPx: 920
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 430
      maxWidthPx: 880
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: none
    maxSilenceMs: 450
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 400
motion:
  transitions: [fade, cut]
scenes:
  - id: colina-nocturna
    kind: fullscreen
    when: "Al presentar el escenario inicial del cuento y el primer gesto del protagonista."
    recipe: "Papel índigo con grano de cera, luna menguante en amarillo cálido, colina en relieve y objeto principal ascendiendo con trazo granulado que vibra suavemente a 8 fps."
  - id: viaje-nubes
    kind: object
    when: "En el tramo medio de desplazamiento o descubrimiento."
    recipe: "Acercamiento al motivo central avanzando entre nubes traslúcidas de papel con un rastro dorado de cera; la frase narrativa descansa abajo en cartela suave."
  - id: cierre-pueblo
    kind: fullscreen
    when: "Al resolver la historia con un gesto cálido de cierre."
    recipe: "Silueta de tejados cuyas ventanas se encienden de forma escalonada bajo una estrella dorada de cinco puntas que marca el final."
surfaces:
  background: texture
  grain: 0.16
  shadow: none
  radiusPx: 18
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Notas suaves de celesta o marimba y roce tenue de cera sobre papel en los cambios de escena."
banned:
  - "Trazos vectoriales perfectos sin textura seca ni vibración orgánica"
  - "Cortes bruscos de ritmo publicitario o zoom agresivo"
  - "Paletas neón frías o degradados digitales metálicos"
  - "Tipografías industriales condensadas en los textos del cuento"
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
  - captions.entrance.ms
estimated:
  - rhythm.9:16
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Trasladar la calidez táctil de un álbum ilustrado infantil dibujado con ceras blandas sobre cartulina rugosa. Cada contorno tiene doble pasada ligeramente desplazada y una ebullición lenta a 8 fps que hace sentir el dibujo vivo, cercano y tranquilizador.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** cuentos breves, historias para dormir, contenido educativo infantil, fábulas de marca con tono tierno y artesanal.
- **Evitar en:** noticias, datos financieros, guías técnicas o campañas agresivas de venta directa.

## Composición, movimiento y transiciones

- **Trazo a la cera con ebullición a 8 fps:** cada línea se compone de tres pasadas superpuestas con ligera variación de posición y opacidad sobre papel índigo `#262B58` con grano visible.
- **Paleta nocturna cálida:** fondo azul noche, estrellas y texto en crema `#FFF5DD`, luz en amarillo miel `#F6C945` y foco afectivo en rosa pastel `#EE8EA4`.
- **Movimiento y transiciones:** desplazamientos suaves con curva sinusoidal, entrada de cartelas en 220 ms y fundidos breves entre láminas como al pasar una página.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): una cometa nocturna que busca una estrella.

- **0,00 – 2,15 s (`colina-nocturna`):** luna creciente dorada, colina perfilada a cera y cometa rosa y miel elevándose desde el tejado.
- **2,15 – 4,35 s (`viaje-nubes`):** plano medio de la cometa ondulando entre nubes suaves con cola de cera dorada.
- **4,35 – 6,40 s (`cierre-pueblo`):** tejados del pueblo iluminando sus ventanas una a una bajo la estrella central.

## Límites y márgenes de exploración

- **Fijo:** textura seca de cera en bordes y rellenos, ebullición discreta a 8 fps (nunca frenética), cartela redondeada de alto contraste para los textos y ritmo sosegado.
- **Flexible:** ambientación (noche estrellada, bosque de otoño o mañana soleada) y el objeto o personaje narrador de cada historia.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** composición de doble página de álbum con amplio cielo lateral y cartela de 920 px al pie.
- **En 9:16 (vertical, Reels y Shorts):** centra el objeto protagonista en la mitad superior (entre 220 y 1 050 px de altura), eleva la cartela narrativa a 430 px del borde inferior para librar la interfaz de Reels y reduce la escena de tejados a 3 casas más grandes para mantener legibilidad.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 láminas): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,66` (34 px), `typography.emphasis.cqw.16:9 = 4,22` (54 px) y `captions.entrance.ms = 220 ms`.

## Crédito

Adaptación propia inspirada en el estilo `crayon-book` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
