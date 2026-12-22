---
version: 1
name: "Lemo Opuscar 23 · Grabado ukiyo-e"
category: animated
formats: ["16:9", "9:16"]
description: "Estampa japonesa en plancha de madera: degradado bokashi azul de Prusia, contornos negros tallados, olas estilizadas, cartela vertical y margen ancho de papel washi."
avoidFor: "Anuncios tecnológicos modernos o contenido corporativo sin vínculo poético ni cultural."
colors:
  ground: "#F3E7C6"
  ink: "#1F2733"
  accent: "#C8432B"
  indigo: "#264B73"
  pine: "#5E7352"
  ochre: "#C99546"
typography:
  base:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: indigo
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
      "16:9": 1.25
      "9:16": 2.2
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
    maxSilenceMs: 300
motion:
  transitions: [cut, fade]
scenes:
  - id: cumbre-niebla
    kind: fullscreen
    when: "Al presentar el horizonte lejano y el punto de partida del viaje."
    recipe: "Estampa enmarcada en línea negra sobre papel washi #F3E7C6 con cielo bokashi índigo, cumbre nevada fija al fondo, ladera verde pino, bandas de niebla deslizándose y cartela vertical con sello rojo."
  - id: gran-ola
    kind: graphic
    when: "En el clímax de movimiento, tensión o transformación natural."
    recipe: "Ola estilizada en azul de Prusia con garras de espuma crema irrumpiendo desde la izquierda delante de la cumbre inmutable."
  - id: horizonte-sello
    kind: fullscreen
    when: "Al recuperar la calma en el cierre de la serie de estampas."
    recipe: "El cielo cambia a degradado bermellón-ocre, disco solar rojo sobre mar rayado en bandas planas y cierre limpio en el margen inferior."
surfaces:
  background: texture
  grain: 0.16
  shadow: none
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Koto o flauta serena con un leve rumor de oleaje en la lámina climática."
banned:
  - "Usar iluminación 3D realista o sombreados fotorrealistas en lugar de tintas planas y bokashi"
  - "Eliminar el marco de tinta negra y el margen exterior de papel washi"
  - "Mover la cumbre o el punto de anclaje de manera errática entre estampas de una misma serie"
  - "Superponer subtítulos modernos encima de la cartela vertical"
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

Narrar un viaje o una metáfora poética como una sucesión de estampas xilográficas japonesas *ukiyo-e*. Un punto lejano del paisaje (como la cumbre) permanece constante mientras cambian el clima, la ola y la luz, todo enmarcado por tinta negra firme, degradados *bokashi* y una cartela vertical tradicional.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** relatos de viajes, cultura japonesa y gastronomía, poesía visual, marcas de artesanía o diseño con sensibilidad editorial.
- **Evitar en:** piezas de software, finanzas técnicas o videos rápidos de humor viral.

## Composición, movimiento y transiciones

- **Planchas separadas:** papel *washi* crema `#F3E7C6`, degradado superior suave (*bokashi*) en azul de Prusia `#264B73` o atardecer bermellón `#C8623B`, masas planas con contorno negro `#1F2733` de 3–4 px y cartela vertical con sello `#C8432B`.
- **Ancla espacial:** mantener un motivo de fondo estable (montaña, faro o puente) hace que cada cambio de estampa se sienta parte del mismo álbum.
- **Transiciones:** corte limpio de estampa a estampa o fundido corto conservando el marco exterior intacto.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): camino hacia la cumbre en tres estampas.

- **0,00 – 2,20 s (`cumbre-niebla`):** cielo *bokashi* índigo, cumbre nevada, colina verde pino y nubes alargadas desplazándose (`CAMINO HACIA LA CUMBRE`).
- **2,20 – 4,40 s (`gran-ola`):** gran ola estilizada con espuma en garras irrumpiendo en primer plano (`LA GRAN OLA EN ÍNDIGO`).
- **4,40 – 6,60 s (`horizonte-sello`):** atardecer ocre, sol bermellón y mar rayado sereno (`GRABADO UKIYO-E`).

## Límites y márgenes de exploración

- **Fijo:** borde negro perimetral + margen de papel *washi*, paleta mineral (índigo, bermellón, pino, ocre), cartela vertical y tintas planas sin modelado 3D.
- **Flexible:** estación del año o clima de cada estampa y título interior de la cartela vertical.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** formato de estampa apaisada *ōban yoko-e* con amplio horizonte y título en el margen inferior.
- **En 9:16 (vertical, Reels y Shorts):** adopta el formato tradicional vertical *ōban tate-e* (marco negro de 960×1 240 px entre `y = 140` y `y = 1 380`), manteniendo la cartela vertical arriba a la izquierda y colocando el titular editorial en el margen crema inferior por encima de 380 px.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 estampas): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `ukiyoe` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
