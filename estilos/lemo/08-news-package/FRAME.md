---
version: 1
name: "Lemo Opuscar 08 · Informativo de televisión"
category: recorded
formats: ["16:9", "9:16"]
description: "Paquete completo de informativo televisivo: escaleta numerada, faldón de dos niveles, tablero de precios, ficha comparativa y ticker continuo al pie."
avoidFor: "Contenido informal en primera persona donde la rotulación de cadena resulta artificial."
colors:
  ground: "#121417"
  panel: "#22262C"
  ink: "#F3F1EA"
  accent: "#D93829"
  amber: "#E8A838"
  muted: "#A6ABB4"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.03
      "9:16": 3.6
    lineHeight: 1.2
    tracking: -0.01
    color: ink
  emphasis:
    fontFamily: Oswald
    fallback: "Arial Narrow, sans-serif"
    weight: 700
    cqw:
      "16:9": 3.75
      "9:16": 5.6
    lineHeight: 1.04
    tracking: 0.01
    upper: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: muted
captions:
  grouping:
    words: [4, 7]
    breakOnPauseMs: 300
  emphasis:
    triggers: [number, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 200
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: line
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 70
      maxWidthPx: 1152
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 920
      align: left
  case: upper
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 240
  "9:16":
    avgShotSec: 1.9
    jumpCuts: tight
    maxSilenceMs: 200
motion:
  transitions: [cut, slide]
  broll:
    everySec: 3.5
    maxSec: 3.0
    kind: [footage, graphic, proof]
surfaces:
  background: solid
  grain: 0.04
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  lufs: -14
  sfx: subtle
  sfxRule: "Ráfaga sobria de 250 ms al cambiar de bloque de escaleta; silencio bajo cifras densas."
banned:
  - "Mover el faldón inferior de posición entre noticias del mismo boletín"
  - "Usar esquinas muy redondeadas o estética de red social informal"
  - "Acelerar el ticker inferior hasta impedir leerlo de corrido"
  - "Superponer más de un panel lateral simultáneo sobre el video principal"
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
  - captions.entrance.ms
estimated:
  - rhythm.9:16
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - typography.label
  - motion
  - audio
  - surfaces
---
## Intención

Dar a un resumen semanal, boletín de sector o parte de mercado el empaque ordenado de un informativo de televisión. Cada noticia entra por su carril: escaleta numerada, ventana de señal + tablero lateral de cotizaciones, ficha técnica comparativa y faldón de dos niveles anclado sobre un ticker continuo.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** boletines semanales de industria, resúmenes de mercados, partes regulatorios, noticias sectoriales con cifras comparables.
- **Evitar en:** contenido personal espontáneo o marcas que huyen de cualquier código periodístico televisivo.

## Composición, movimiento y transiciones

- **Arquitectura de emisión fija:** mosca superior izquierda (`INFORMATIVO` en `#D93829` + reloj), faldón inferior de dos niveles (pestaña roja de antetítulo + banda `#1E2228` de titular en `Oswald` mayúsculas con entrada de 200 ms) y ticker inferior `#0B0D10` con etiqueta ámbar `BOLETÍN`.
- **Tres piezas modulares:** escaleta inicial de 3 bloques numerados (`01..03`), pantalla mixta (video 65 % + tablero de índices 35 %) y ficha técnica comparativa (`2024 vs 2026`).
- **Transiciones:** deslizamiento horizontal seco sobre raíles (200–350 ms) y corte limpio entre bloques.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): boletín semanal de energía y red eléctrica.

- **0,00 – 2,20 s (Escaleta):** entran tres titulares numerados (`01 TARIFAS ELÉCTRICAS`, `02 BATERÍAS DE RED`, `03 INTERCONEXIÓN`) con faldón `RESUMEN SEMANAL · ENERGÍA Y RED`.
- **2,20 – 4,40 s (Ventana + tablero de índices):** monitor principal a la izquierda y panel derecho `€/MWh` (Solar, Eólica, Media, Pico) con variaciones en verde y rojo.
- **4,40 – 6,60 s (Ficha comparativa):** tabla `2024 vs 2026` deslizando sobre raíles con potencia solar, baterías y tarifa media.

## Límites y márgenes de exploración

- **Fijo:** geometría rectangular sin radios blandos, faldón inferior de dos niveles, reloj visible y velocidad legible del ticker (≈140 px/s).
- **Flexible:** número de noticias en la escaleta (de 2 a 4), métricas del tablero lateral y acento secundario según la sección (economía en ámbar, tecnología en cian).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** monitor principal a la izquierda y tablero de índices a la derecha; ticker en la base de 46 px.
- **En 9:16 (vertical, Reels y Shorts):** apila el monitor principal en la mitad superior y el tablero de índices justo debajo (dos filas compactas); sitúa el faldón de dos niveles a 420 px del borde inferior y omite el ticker continuo en la base para no pelear con los textos de Instagram/TikTok.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 bloques): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,03` (26 px), `typography.emphasis.cqw.16:9 = 3,75` (48 px) y `captions.entrance.ms = 200 ms`.

## Crédito

Adaptación propia inspirada en el estilo `news-package` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
