---
version: 1
name: "Lemo Opuscar 26 · Vidriera gótica"
category: animated
formats: ["16:9", "9:16"]
description: "Vidriera emplomada de catedral con teselas de vidrio cobalto, rubí, ámbar y esmeralda recorridas de izquierda a derecha por un haz de luz solar que despierta cada panel."
avoidFor: "Tutoriales modernos, vídeos de oficina o estética minimalista blanca."
colors:
  ground: "#141519"
  ink: "#F2E6CC"
  accent: "#E3A735"
  cobalt: "#1F44A8"
  ruby: "#B62432"
  emerald: "#1E7A56"
typography:
  base:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 600
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.18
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
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: accent
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 400
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 350
motion:
  transitions: [fade, match]
scenes:
  - id: alba-teselas
    kind: fullscreen
    when: "Al iniciar el recorrido luminoso desde el extremo izquierdo de la vidriera."
    recipe: "Red de plomo negro #111216 dividiendo vidrios cobalto, rubí, ámbar y esmeralda; el rayo solar del alba enciende los paneles orientales dejando el resto en penumbra."
  - id: roseton-cenit
    kind: graphic
    when: "En el punto central del relato cuando el sol alcanza el rosetón."
    recipe: "El haz dorado ilumina el rosetón gótico central de 12 pétalos, encendiendo destellos diagonales en cada vidrio emplomado."
  - id: ocaso-nave
    kind: fullscreen
    when: "Al cerrar la secuencia cuando el haz completa su viaje hacia el oeste."
    recipe: "El rayo dorado recorre los paneles derechos mientras la banda inferior oscura sostiene el cierre solemne en Cinzel."
surfaces:
  background: texture
  grain: 0.14
  shadow: none
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Acordes corales u órgano suave que crecen al encenderse el rosetón central."
banned:
  - "Iluminar todos los vidrios al 100 % planos sin recorrido direccional de luz"
  - "Quitar los perfiles gruesos de plomo negro entre los colores"
  - "Mezclar colores pastel deslavados en lugar de tonos joya profundos"
  - "Poner textos directos sobre las teselas sin banda oscura de contraste"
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

Convertir un relato legendario, histórico o festivo en una vidriera viva que cambia conforme avanza el sol. En lugar de mover personajes de un lado a otro, es la luz del día la que viaja sobre el vidrio emplomado despertando cada capítulo como en una nave gótica.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** leyendas y epopeyas, historia y patrimonio, historias navideñas o de temporada, piezas solemnes de marca y cultura.
- **Evitar en:** demos prácticas de producto, noticias diarias o vídeos humorísticos rápidos.

## Composición, movimiento y transiciones

- **Plomo negro y vidrio joya:** cada pieza de color (cobalto `#1F44A8`, rubí `#B62432`, ámbar `#E3A735`, esmeralda `#1E7A56`) queda separada por varillas oscuras de 7–8 px y lleva una faceta diagonal interior más luminosa.
- **Narrativa por barrido solar:** el haz radial de sol cruza el cuadro de izquierda a derecha modulando la luminosidad de cada vidrio (de 24 % en penumbra a 100 % en foco).
- **Transiciones:** desplazamiento continuo del haz solar sin cortes abruptos; los títulos descansan abajo sobre piedra oscura `#101116`.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): del alba al ocaso sobre una nave gótica.

- **0,00 – 2,20 s (`alba-teselas`):** la luz entra por la izquierda despertando los primeros vidrios (`VIDRIERA AL AMANECER`).
- **2,20 – 4,40 s (`roseton-cenit`):** el sol ilumina el rosetón central de doce pétalos (`RELATO EN CRISTAL EMPLOMADO`).
- **4,40 – 6,60 s (`ocaso-nave`):** la luz avanza hacia la derecha cerrando la jornada (`VIDRIERA GÓTICA`).

## Límites y márgenes de exploración

- **Fijo:** red de plomo negro gruesa, paleta de cuatro vidrios joya, modulación real por haz de luz viajero y zócalo oscuro inferior para tipografía.
- **Flexible:** diseño de los paneles (rosetón, ventanal ojival o tríptico narrativo) y velocidad del paso solar.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** muro ancho de vidrieras con gran rosetón central y viaje horizontal del sol.
- **En 9:16 (vertical, Reels y Shorts):** adopta la proporción natural de un **ventanal ojival alto** (arco apuntado arriba + rosetón en el tercio superior + tres escenas apiladas debajo) y haz que el rayo de sol descienda en diagonal de arriba izquierda a abajo derecha, manteniendo la banda tipográfica por encima de 390 px del pie.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 actos de luz): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `stained-glass` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
