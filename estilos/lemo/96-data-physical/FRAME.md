---
version: 1
name: "Lemo Opuscar 96 · Escultura de datos en 3D"
category: animated
formats: ["16:9", "9:16"]
description: "Una escultura muestra cuándo la energía solar supera a la eólica. Las piezas de terracota y acero se apilan en espiral sobre una base de nogal, año a año."
avoidFor: "Tablas financieras minuciosas de 30 columnas o memes informales de redes sociales."
colors:
  ground: "#EFEBE4"
  ink: "#1C1D20"
  accent: "#D4521C"
  walnut: "#68462E"
  steel: "#A9ADB2"
  cardWarm: "#F9F7F3"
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
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.2
    lineHeight: 1.04
    tracking: -0.02
    color: accent
  figure:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 2.3
      "9:16": 4.2
    color: ink
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 250
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 200
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 130
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 780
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
    maxSilenceMs: 220
  "9:16":
    avgShotSec: 1.9
    jumpCuts: none
    maxSilenceMs: 180
motion:
  transitions: [fade, match]
scenes:
  - id: dial-nogal
    kind: object
    when: Al presentar la base física de comparación y las dos magnitudes enfrentadas.
    recipe: Sitúa un dial circular de madera de nogal (#68462E) con anillos grabados sobre piedra cálida (#EFEBE4) y dos tarjetas de leyenda material a la izquierda (terracota y acero).
  - id: espiral-placas
    kind: object
    when: Al apilar año a año dos series que compiten en crecimiento o volumen.
    recipe: Haz crecer pilas de discos físicos siguiendo la espiral del dial (ordenados en profundidad de atrás adelante) mientras el medallón central avanza el año en vivo.
  - id: hito-sorpasso
    kind: graphic
    when: Al alcanzar el año en que la serie emergente supera en altura física a la dominante.
    recipe: Estabiliza la escultura completa con las torres terracota dominando el arco exterior y enciende la placa oscura inferior con el año exacto del sorpasso.
surfaces:
  background: gradient
  grain: 0.03
  shadow: soft
  radiusPx: 12
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Golpe suave de madera o cerámica por cada año que apila sus discos y una nota cálida cuando se produce el sorpasso.
banned:
  - "Usar barras digitales planas de plástico fluorescente en lugar de materiales físicos (madera, acero, terracota)"
  - "Apilar más de dos variables por dial perdiendo la lectura del cruce"
  - "Desordenar la oclusión de profundidad dejando que las pilas traseras tapen a las delanteras"
  - "Omitir el año activo en el centro del dial"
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
  - typography.figure
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir informes anuales, presentaciones a inversores y datos de transición energética en objetos físicos escultóricos. En lugar de una gráfica plana más, cada cifra se siente como una pila de placas reales de cerámica y acero sobre un dial de nogal.

## Cuándo usarlo y límites

- **Úsalo en:** memorias anuales, presentaciones de inversión, datos de energía, ventas acumuladas y comparativas de dos fuerzas donde hay un momento de adelantamiento claro.
- **Límites:** brilla con series de 8 a 15 periodos y dos materiales contrastados. Con series de 100 años o cinco variables, el dial se satura.

## Composición, movimiento y transiciones

- **Materialidad de galería:** fondo piedra caliza (`#EFEBE4`), dial de madera de nogal (`#68462E`) con sombra suave de estudio, placas en terracota (`#D4521C`) frente a acero cepillado (`#A9ADB2`) y medallón central claro con el año en `JetBrains Mono`.
- **Orden en profundidad real:** ordena cada torre por coordenada vertical (`y`) antes de dibujarla para que las pilas delanteras oculten limpiamente las traseras al crecer en altura.

## Ejemplos concretos del estilo

1. **Doce años de eólica y solar hasta el sorpasso (6 s, como en la muestra):**
   - `0,0–2,0 s`: aparecen las primeras placas de 2015–2018 con el acero (eólica) liderando en altura.
   - `2,0–4,2 s`: la espiral completa el arco hasta 2026 mientras las torres terracota (solar) aceleran exponencialmente y los marcadores laterales actualizan los GW.
   - `4,2–6,0 s`: confirmación del hito `★ SORPASSO SOLAR EN 2025` en la tarjeta oscura inferior izquierda.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** columna de titular y dos tarjetas de material a la izquierda, dial escultórico amplio a la derecha; énfasis en 4,5 cqw.
- **En 9:16 (Reels):** coloca el titular arriba (7,2 cqw), centra el dial en el tercio medio y dispone las dos tarjetas de material lado a lado en fila compacta justo encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#EFEBE4`), `colors.ink` (`#1C1D20`) y `colors.accent` (`#D4521C`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `data-physical` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT (sin tablas ni texturas externas), con serie sintética y muestra audiovisual originales.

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
