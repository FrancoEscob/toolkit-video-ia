---
version: 1
name: "Lemo Opuscar 76 · Matemáticas en un osciloscopio"
category: animated
formats: ["16:9", "9:16"]
description: "Pantalla de osciloscopio de fósforo verde P31 con retícula calibrada donde círculos giratorios trazan ondas en tiempo real y una lupa revela anomalías matemáticas."
avoidFor: "Contenido comercial blando o relatos personales sin señal, frecuencia ni concepto físico o matemático."
colors:
  ground: "#060D09"
  ink: "#E6FFF0"
  accent: "#39FF88"
  cyanScope: "#56E0FF"
  amberPeak: "#FFB84D"
  screenMid: "#0B1B12"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.9
      "9:16": 3.7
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
  readout:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.2
      "9:16": 2.3
    tracking: 0.05
    upper: true
    color: cyanScope
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, claim, question]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 170
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 110
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 860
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
  transitions: [zoom, cut, match]
  broll:
    everySec: 6
    maxSec: 3
    kind: [graphic, footage]
scenes:
  - id: epiciclos-base
    kind: graphic
    when: Al introducir la descomposición de una señal con pocos términos (N=3).
    recipe: Dibuja círculos concéntricos encadenados en la mitad izquierda sobre retícula verde al 12 % y proyecta una línea horizontal discontinua hasta el trazo fosforescente derecho.
  - id: suma-armonicos
    kind: graphic
    when: Al mostrar cómo al sumar frecuencias más altas la curva se afila hacia la forma objetivo.
    recipe: Incrementa el número de armónicos (3 → 7 → 15) manteniendo el haz con núcleo blanco y brillo verde P31 (#39FF88) mientras actualiza el contador superior.
  - id: lupa-anomalia
    kind: graphic
    when: Al revelar un detalle contraintuitivo (como el sobreimpulso de Gibbs del 8,95 %).
    recipe: Abre una ventana de aumento enmarcado en cian (#56E0FF) con la onda ideal discontinua y marca el pico exacto con un punto ámbar (#FFB84D) y su cifra.
surfaces:
  background: grid
  grain: 0.03
  shadow: none
  radiusPx: 10
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Tono sinusoidal puro muy bajo que cambia de timbre al añadir armónicos y un pulso corto al abrir la lupa.
banned:
  - "Usar gráficos vectoriales planos sin retícula de instrumento ni núcleo luminoso en el haz"
  - "Abarrotar la pantalla con fórmulas largas de tres líneas en vez de mostrar la geometría en acción"
  - "Mover los vectores demasiado rápido impidiendo ver la proyección hacia la onda"
  - "Tapar el punto de contacto entre el epiciclo y la traza"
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
  - typography.readout
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Hacer visibles las matemáticas de ondas, señales y física como si estuvieran corriendo en un osciloscopio de laboratorio real. El espectador ve la relación causal en directo: los círculos giran a la izquierda y el haz de fósforo dibuja la consecuencia a la derecha.

## Cuándo usarlo y límites

- **Úsalo en:** divulgación de matemáticas y física, electrónica, procesamiento de señal, acústica, gráficos de audio y demostraciones científicas superponibles a grabaciones de aula o laboratorio.
- **Límites:** reserva cada plano para una sola transformación matemática (como Fourier o resonancia). Si mezclas tres ecuaciones distintas en un mismo trazo, se pierde la claridad didáctica.

## Composición, movimiento y transiciones

- **Estética de tubo CRT:** fondo verde-negro (`#060D09`), retícula de 10×6 divisiones al 12 % con eje central destacado al 28 %, y haz dibujado en doble pasada (resplandor `#39FF88` + filamento central `#E6FFF0`).
- **Jerarquía de tres colores de instrumento:** verde fósforo para la señal principal, cian (`#56E0FF`) para la referencia/lupa y ámbar (`#FFB84D`) únicamente para el hallazgo o pico medido.
- **Integración sobre vídeo:** puede montarse como inserto gráfico limpio sobre planos de laboratorio o cámara de profesor usando pantalla partida o recorte calibrado.

## Ejemplos concretos del estilo

1. **Serie de Fourier y pico de Gibbs (6 s, como en la muestra):**
   - `0,0–2,2 s`: 3 armónicos impares trazan una onda casi cuadrada en vivo con su vector de proyección horizontal.
   - `2,2–3,9 s`: salto a 7 y luego 15 armónicos; los flancos se vuelven verticales mientras el contador superior actualiza `N = 15`.
   - `3,9–6,0 s`: entra el recuadro de lupa en cian demostrando que el pico del `+8,95 %` en la esquina nunca desaparece.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** epiciclos a la izquierda y onda desplegándose hacia la derecha; lupa en el cuadrante superior derecho; énfasis en 4,5 cqw.
- **En 9:16 (Reels):** coloca los epiciclos en la banda superior de la retícula proyectando hacia abajo (o en dos bloques apilados: círculos arriba, onda debajo), sube el titular a 7,2 cqw y abre la lupa sustituyendo la zona inferior sobre los 420 px seguros.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#060D09`), `colors.ink` (`#E6FFF0`) y `colors.accent` (`#39FF88`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `oscilloscope-math` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con cálculo de Fourier y muestra audiovisual 100 % propios.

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
