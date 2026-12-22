---
version: 1
name: "Lemo Opuscar 99 · Simulación de agentes y enjambres"
category: animated
formats: ["16:9", "9:16"]
description: "Tablero claro poblado por pequeñas criaturas geométricas con reglas simples que compiten por recursos durante generaciones hasta invertir la barra de población en vivo."
avoidFor: "Historias solemnes, informes jurídicos o piezas donde las criaturas simpáticas resten seriedad."
colors:
  ground: "#ECE6DA"
  ink: "#262A3B"
  accent: "#4A6FE3"
  fastRed: "#F2604A"
  foodGreen: "#4FBF8F"
  boardWarm: "#E3DDD1"
  goldPill: "#F6BE45"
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
    fontFamily: Fredoka
    fallback: "Arial Rounded MT Bold, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.4
    lineHeight: 1.04
    color: accent
  counter:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 2.0
      "9:16": 3.6
    color: goldPill
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: pop
    ms: 180
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: upper-third
      maxWidthPx: 820
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: center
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
  transitions: [match, fade]
scenes:
  - id: arranque-reglas
    kind: graphic
    when: Al presentar las dos estrategias de agentes (por ejemplo, rápidos frente a eficientes) sobre el tablero de recursos.
    recipe: Pobla el tablero crema cuadriculado (#E3DDD1) con agentes expresivos de contorno azul marino (#262A3B) y semillas verdes, mostrando ventaja inicial del bando rojo rápido.
  - id: cambio-generaciones
    kind: graphic
    when: Al acelerar a lo largo de 10–20 generaciones mostrando el resultado emergente de las reglas.
    recipe: Avanza el contador `GEN 01 → GEN 20` arriba a la derecha mientras la velocidad distinta de los agentes altera el reparto y la barra porcentual inferior gira en tiempo real.
  - id: equilibrio-final
    kind: graphic
    when: Al consolidar el dominio de la estrategia ganadora y extraer la lección de teoría de juegos o mercados.
    recipe: Muestra el tablero dominado por los agentes azules eficientes con el porcentaje final visible (`85 % frente a 15 %`) y el subtítulo explicativo bajo la barra.
surfaces:
  background: grid
  grain: 0.02
  shadow: none
  radiusPx: 16
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: Pequeños pops orgánicos al cambiar de generación y un acorde brillante cuando la barra de población cruza el 50 %.
banned:
  - "Usar más de dos o tres estrategias de color en la misma simulación (confunde la barra de población)"
  - "Mover los agentes sin barra en vivo ni contador de generación que pruebe el cambio"
  - "Saturar el tablero con cientos de puntos sin ojos ni personalidad cuando se busca el encanto de enjambre"
  - "Cambiar las reglas a mitad de experimento sin anunciarlo en pantalla"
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
  - typography.counter
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Explicar teoría de juegos, selección natural, mercados, epidemias o comportamiento emergente mediante un laboratorio vivo adorable y comprensible al instante. El espectador ve las reglas simples actuando sobre docenas de agentes y comprueba en la barra inferior cómo cambia el equilibrio.

## Cuándo usarlo y límites

- **Úsalo en:** evolución y selección natural, teoría de juegos, modelos basados en agentes, economía de mercados, colas, incentivos y divulgación científica amena.
- **Límites:** funciona mejor con exactamente **dos bandos** claramente diferenciados (rojo rápido frente a azul eficiente) y una sola barra de proporción en vivo.

## Composición, movimiento y transiciones

- **Laboratorio amable:** fondo mesa crema (`#ECE6DA`), bandeja de arena (`#E3DDD1`) con cuadrícula muy tenue, agentes redondeados con ojos expresivos y rebote proporcional a su velocidad, y semillas verdes (`#4FBF8F`) como recurso limitado.
- **Evidencia sincronizada:** la píldora oscura superior derecha (`GEN 01 → GEN 20`) y la barra apilada inferior se actualizan en cada fotograma para que el giro evolutivo se entienda incluso con el video silenciado.

## Ejemplos concretos del estilo

1. **Rápidos frente a eficientes en 20 generaciones (6 s, como en la muestra):**
   - `0,0–2,0 s`: `GEN 01–06` — los agentes rojos corren más deprisa y dominan la barra inferior.
   - `2,0–4,0 s`: `GEN 07–14` — el mayor gasto energético agota a los rápidos y la barra se iguala y empieza a teñirse de azul.
   - `4,0–6,0 s`: `GEN 15–20` — el tablero se vuelve mayoritariamente azul eficiente (`85 %` frente a `15 %`), demostrando visualmente la selección por coste energético.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** titular arriba a la izquierda (4,5 cqw), contador `GEN` a la derecha, bandeja amplia en el centro y barra de población en la base.
- **En 9:16 (Reels):** coloca el titular y la píldora `GEN` arriba (7,4 cqw), convierte la bandeja en un cuadrado centrado con ~40 agentes (para mantenerlos grandes y expresivos) y sitúa la barra de población justo encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases generacionales en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#ECE6DA`), `colors.ink` (`#262A3B`) y `colors.accent` (`#4A6FE3`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `pip-simulation` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con simulación de agentes y muestra audiovisual originales.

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
