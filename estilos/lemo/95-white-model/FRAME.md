---
version: 1
name: "Lemo Opuscar 95 · Proyección sobre maqueta blanca"
category: animated
formats: ["16:9", "9:16"]
description: "Maqueta arquitectónica blanca mate sobre sala oscura donde un proyector cenital pinta capas de datos urbanos en ámbar y azul eléctrico directamente sobre las fachadas."
avoidFor: "Contenido humorístico o relatos personales sin arquitectura, territorio ni capas urbanas."
colors:
  ground: "#05060A"
  ink: "#F2F4F6"
  accent: "#FFA13D"
  modelWhite: "#FFFFFF"
  projBlue: "#2F98FF"
  deepBlue: "#2A46FF"
  slateBase: "#D8DDE4"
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
  layer:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.05
    upper: true
    color: projBlue
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, contrast, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 190
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 780
      align: center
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
  - id: maqueta-virgen
    kind: object
    when: Al presentar la base física de una ciudad, campus o proyecto arquitectónico antes de proyectar datos.
    recipe: Ilumina suavemente una maqueta isométrica blanca mate sobre mesa gris clara en sala oscura (#05060A), con cono de luz cenital muy tenue.
  - id: proyeccion-historica
    kind: graphic
    when: Al revelar la primera capa temporal (traza histórica, zonas afectadas o tejido original).
    recipe: Enciende un barrido de rejilla viaria y tiñe selectivamente los volúmenes históricos en ámbar cálido (#FFA13D) dejando el resto blanco mate.
  - id: capa-contemporanea
    kind: graphic
    when: Al desplegar el crecimiento moderno, alturas, densidad o energía por edificios.
    recipe: Eleva las torres nuevas tiñéndolas de azul eléctrico (#2F98FF / #2A46FF) con líneas finas de planta proyectadas sobre las fachadas y leyenda de capas abajo.
surfaces:
  background: gradient
  grain: 0.02
  shadow: none
  radiusPx: 8
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Zumbido leve de proyector al encenderse y un pulso armónico limpio en cada cambio de capa proyectada.
banned:
  - "Texturizar los edificios con ventanas fotográficas (la magia requiere volumen blanco puro sobre el que cae luz)"
  - "Proyectar cinco colores a la vez (máximo dos tintas de datos por plano: ámbar y azul)"
  - "Mover la maqueta con giros rápidos en vez de dejar que el mapping cuente la evolución"
  - "Omitir la leyenda de capas cuando se comparan dos épocas"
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
  - typography.layer
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir datos urbanos, historia de ciudades, planes directores o exposiciones arquitectónicas en una maqueta blanca museográfica iluminada por proyección cenital. Los volúmenes neutros actúan como pantalla física donde las épocas y las métricas cobran luz propia.

## Cuándo usarlo y límites

- **Úsalo en:** urbanismo, arquitectura, datos municipales, ferias y exposiciones, evolución inmobiliaria y reconstrucción histórica de barrios.
- **Límites:** exige contraste nítido entre los edificios que permanecen en blanco mate y las dos capas proyectadas (ámbar para una era/variable, azul para la otra).

## Composición, movimiento y transiciones

- **Sala de exposición:** negro azulado (`#05060A`) con cono de proyector tenue desde arriba y base isométrica gris plata (`#D8DDE4`) que ancla la maqueta.
- **Capas escalonadas:** primero el volumen blanco sin proyectar (`0,0–1,6 s`), luego la traza histórica en ámbar (`1,6–3,6 s`) y finalmente el crecimiento de torres y cotas de planta en azul eléctrico (`3,6–6,0 s`).

## Ejemplos concretos del estilo

1. **Transformación urbana de 1940 a 2026 (6 s, como en la muestra):**
   - `0,0–1,8 s`: maqueta blanca pura bajo luz de sala de exposición.
   - `1,8–3,6 s`: el proyector traza la retícula de calles en ámbar y pinta las manzanas históricas de 1940.
   - `3,6–6,0 s`: las torres actuales crecen en altura teñidas de azul eléctrico con líneas blancas de forjado y leyenda `TRAZA 1940 / TORRES 2026 / BASE`.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** titular arriba a la izquierda (4,5 cqw), maqueta isométrica amplia centrada-abajo y leyenda compacta abajo a la izquierda.
- **En 9:16 (Reels):** coloca el titular arriba (7,2 cqw), acerca el encuadre sobre el núcleo principal de la maqueta en el tercio medio vertical y sitúa la leyenda de tres colores justo encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 capas en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#05060A`), `colors.ink` (`#F2F4F6`) y `colors.accent` (`#FFA13D`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `white-model` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT (sin modelos catastrales externos), con maqueta procedimental y muestra audiovisual originales.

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
