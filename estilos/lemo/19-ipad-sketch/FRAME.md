---
version: 1
name: "Lemo Opuscar 19 · Boceto en tableta"
category: animated
formats: ["16:9", "9:16"]
description: "Ilustración didáctica de tableta digital sobre papel crema: líneas a lápiz cálido que reciben relleno de color paso a paso, notas a mano y ficha receta limpia."
avoidFor: "Noticiarios serios, investigación forense o estéticas corporativas frías."
colors:
  ground: "#F4EBDD"
  ink: "#3B2E27"
  accent: "#C84E31"
  gold: "#E5BC4C"
  roast: "#6B3A24"
  muted: "#8C7A6B"
typography:
  base:
    fontFamily: Caveat
    fallback: "Georgia, cursive"
    weight: 600
    cqw:
      "16:9": 2.66
      "9:16": 4.6
    lineHeight: 1.15
    color: muted
  emphasis:
    fontFamily: Bricolage Grotesque
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.06
      "9:16": 6.2
    lineHeight: 1.08
    color: ink
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.05
    upper: true
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: none
    maxSilenceMs: 280
  "9:16":
    avgShotSec: 1.95
    jumpCuts: none
    maxSilenceMs: 240
motion:
  transitions: [cut, zoom, fade]
scenes:
  - id: fases-color
    kind: graphic
    when: "Al mostrar una transformación física o artesanal en 3 o 4 etapas."
    recipe: "Sobre papel crema #F4EBDD, los contornos a lápiz marrón están dibujados de inicio y cada estado se rellena de color plano con un pop secuencial (verde → dorado → tostado)."
  - id: detalle-proceso
    kind: object
    when: "Al acercarse al instrumento o punto crítico de temperatura, tiempo o técnica."
    recipe: "Ilustración central animada (jarra llenándose y vapor ondulante) flanqueada a izquierda y derecha por dos magnitudes clave en tipografía display y nota en Caveat."
  - id: ficha-resumen
    kind: graphic
    when: "Al condensar las proporciones exactas en una tarjeta guardable."
    recipe: "Tarjeta blanca crema con contorno de lápiz marrón que presenta tres medidas dentro de círculos dorados traslúcidos."
surfaces:
  background: texture
  grain: 0.1
  shadow: none
  radiusPx: 22
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: "Pop suave al rellenarse cada fase de color y leve sonido ambiente de cocina o taller."
banned:
  - "Usar negro puro #000000 en lugar de lápiz marrón cálido #3B2E27"
  - "Colorear todas las etapas a la vez sin secuencia narrativa"
  - "Mezclar fotografías sin integrarlas en la paleta cálida de cuaderno"
  - "Saturar la tarjeta receta con más de tres cifras principales"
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

Explicar procesos gastronómicos, artesanales o de estilo de vida con la frescura de un ilustrador dibujando en su tableta. El truco visual es sencillo y adictivo: las líneas ya están en la hoja y el color entra fase a fase como un interruptor que marca el avance real del proceso.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** recetas y ciencia culinaria, café y gastronomía, guías prácticas de oficio (*how-to*), bienestar y divulgación cotidiana.
- **Evitar en:** investigaciones policiales, análisis bursátil frío o piezas de estética cyberpunk.

## Composición, movimiento y transiciones

- **Lápiz cálido + color plano secuencial:** todos los contornos van en marrón oscuro `#3B2E27` sobre papel crema `#F4EBDD`. Cada etapa enciende su color con ligero rebote (*ease-out-back*) siguiendo el orden del guion.
- **Contraste tipográfico cálido:** titulares con personalidad en `Bricolage Grotesque` negrita y notas de margen en `Caveat`.
- **Transiciones:** corte suave o zoom sobre el objeto protagonista hacia la tarjeta receta final.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): del grano verde a la taza de café equilibrada.

- **0,00 – 2,15 s (`fases-color`):** tres granos dibujados a lápiz se colorean en cadena (`1. VERDE` → `2. SECADO` → `3. TOSTADO`).
- **2,15 – 4,35 s (`detalle-proceso`):** jarra de filtro llenándose de café con vapor animado entre los parámetros `28 s` y `92 °C`.
- **4,35 – 6,40 s (`ficha-resumen`):** tarjeta ilustrada `RECETA DE TAZA EQUILIBRADA` con tres círculos dorados (`18 g`, `300 ml`, `2:45 min`).

## Límites y márgenes de exploración

- **Fijo:** contorno marrón cálido (nunca negro duro), fondo crema de cuaderno, rellenos planos secuenciales y máximo 3 cifras en la ficha resumen.
- **Flexible:** temática del proceso (pan, cerámica, cosmética, bricolaje, jardinería) y paleta natural de los rellenos.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** las 3 fases van en fila horizontal y la ficha resumen muestra las 3 medidas lado a lado.
- **En 9:16 (vertical, Reels y Shorts):** apila las 3 fases en diagonal descendente o columna vertical; en el detalle de la jarra coloca `92 °C` y `28 s` en una banda horizontal justo debajo de la ilustración (encima de 420 px del pie) y muestra la ficha resumen en formato postal vertical.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 escenas): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,66` (34 px) y `typography.emphasis.cqw.16:9 = 4,06` (52 px).

## Crédito

Adaptación propia inspirada en el estilo `ipad-sketch` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
