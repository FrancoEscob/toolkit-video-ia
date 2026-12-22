---
version: 1
name: "Lemo Opuscar 97 · Mapa de transporte en expansión"
category: animated
formats: ["16:9", "9:16"]
description: "Plano clásico de metro sobre papel crema plegado con líneas octilineales a 45° que crecen año a año conectando intercambiadores en cápsula y contador de kilómetros."
avoidFor: "Contenido intimista sin red, cronología de expansión ni conexiones entre nodos."
colors:
  ground: "#EFE8D8"
  ink: "#1B1C1E"
  accent: "#E3002B"
  lineBlue: "#0094D8"
  lineGreen: "#82BF25"
  lineGold: "#F2A900"
  lineViolet: "#7D4BB8"
  river: "#5F88AD"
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
    fontFamily: Space Grotesk
    fallback: "Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.2
    lineHeight: 1.04
    tracking: -0.02
    color: accent
  odometer:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 2.8
      "9:16": 4.8
    color: ground
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, name, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 180
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 82
      maxWidthPx: 820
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
    jumpCuts: none
    maxSilenceMs: 200
  "9:16":
    avgShotSec: 1.9
    jumpCuts: none
    maxSilenceMs: 180
motion:
  transitions: [match, slide, cut]
  broll:
    everySec: 6
    maxSec: 3
    kind: [graphic, footage]
scenes:
  - id: linea-fundacional
    kind: graphic
    when: Al arrancar la cronología desde el origen pequeño (la primera línea, servicio o sede).
    recipe: Dibuja sobre papel crema plegado (#EFE8D8) con río suave la primera línea roja a ángulos de 45° y 90° mientras el odómetro superior marca el año inicial y los kilómetros.
  - id: expansion-malla
    kind: graphic
    when: Al encadenar décadas de crecimiento sumando ramas, mercados o productos interconectados.
    recipe: Lanza progresivamente nuevas líneas de color sólido (azul, verde, amarillo, violeta) con trazado continuo y enciende sus insignias en la leyenda inferior.
  - id: nodos-intercambio
    kind: graphic
    when: Al resaltar los puntos neurálgicos donde confluyen varias líneas de la red.
    recipe: Haz brotar cápsulas blancas con contorno negro grueso (3,5 px) en cada cruce clave con su etiqueta en mayúsculas monoespaciadas.
surfaces:
  background: texture
  grain: 0.03
  shadow: none
  radiusPx: 10
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Nota breve ascendente cuando se inaugura cada línea y un clic limpio al brotar cada estación intercambiador.
banned:
  - "Usar trazos orgánicos curvos libres en lugar de geometría octilineal clásica de plano de metro (0°/45°/90°)"
  - "Mezclar más de 6 colores de línea saturados que se confundan entre sí"
  - "Tapar los intercambiadores con etiquetas de texto mal alineadas"
  - "Omitir el contador de año y extensión total que da escala al crecimiento"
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
  - typography.odometer
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Visualizar crecimiento acumulado en el tiempo —redes de transporte, expansión comercial, ecosistemas de producto o líneas de aprendizaje— con la claridad instantánea de un plano de metro impreso que se dibuja vivo sobre el papel.

## Cuándo usarlo y límites

- **Úsalo en:** transporte y urbanismo, historias de crecimiento empresarial, mapas de currículo o producto, redes logísticas e insertos explicativos sobre metraje de ciudad.
- **Límites:** mantén el trazado estrictamente octilineal (horizontal, vertical y diagonales a 45°) y limita las etiquetas visibles a 4–6 nodos principales para conservar la legibilidad a tamaño tarjeta.

## Composición, movimiento y transiciones

- **Estética de plano de bolsillo:** soporte papel crema (`#EFE8D8`) con leves marcas de doblez en cruz, banda de río azul pálido detrás y líneas sólidas de 11 px en cinco colores bien separados (`#E3002B`, `#0094D8`, `#82BF25`, `#F2A900`, `#7D4BB8`).
- **Odómetro sincronizado:** el bloque oscuro superior derecho muestra año (`1993 → 2026`), kilómetros totales (`6 → 248 KM`) y número de líneas activas en perfecta sintonía con la tira inferior de insignias (`L1`–`L5`).

## Ejemplos concretos del estilo

1. **Expansión metropolitana de 1993 a 2026 (6 s, como en la muestra):**
   - `0,0–1,8 s`: nace la línea `L1` roja atravesando la ciudad desde el suroeste hasta `AEROPUERTO`.
   - `1,8–4,2 s`: brotan sucesivamente `L2` azul, `L3` verde, `L4` amarilla y `L5` violeta tejiendo la red sobre el río.
   - `4,2–6,0 s`: los cinco intercambiadores (`CENTRAL`, `SOLAR`, `PUERTO`, `NORTE`, `AEROPUERTO`) quedan sellados con la cifra final `2026 · 248 KM · 5 LÍNEAS`.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** red desplegada en formato panorámico con titular arriba a la izquierda (4,5 cqw), odómetro arriba a la derecha e insignias abajo.
- **En 9:16 (Reels):** coloca el titular y el odómetro compacto arriba (7,2 cqw), recompone la red con eje principal vertical en el centro del lienzo y sitúa la tira de insignias `L1–L5` justo encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases de expansión en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#EFE8D8`), `colors.ink` (`#1B1C1E`) y `colors.accent` (`#E3002B`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `transit-map` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con red sintética y muestra audiovisual originales.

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
