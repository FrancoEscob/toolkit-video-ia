---
version: 1
name: "Lemo Opuscar 80 · Miniatura con enfoque selectivo"
category: animated
formats: ["16:9", "9:16"]
description: "Ciudad a escala maqueta con perspectiva isométrica elevada, colores saturados, bandas ópticas de desenfoque tilt-shift y tráfico en ritmo timelapse."
avoidFor: "Retratos a cámara en primer plano o interfaces donde toda la altura de la pantalla deba verse nítida a la vez."
colors:
  ground: "#F4F1EA"
  ink: "#2A2D33"
  accent: "#D8412F"
  tramGold: "#F2B705"
  parkGreen: "#2F8A5A"
  asphalt: "#3E434D"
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
    fontFamily: Overpass
    fallback: "Arial, sans-serif"
    weight: 800
    cqw:
      "16:9": 4.5
      "9:16": 7.2
    lineHeight: 1.04
    tracking: -0.02
    color: accent
  optic:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.05
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 230
  emphasis:
    triggers: [number, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 180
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
    jumpCuts: tight
    maxSilenceMs: 180
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 160
motion:
  transitions: [cut, zoom, match]
scenes:
  - id: avenida-maqueta
    kind: fullscreen
    when: Al abrir una ciudad, barrio, campus o desarrollo inmobiliario como una maqueta viva.
    recipe: Encuadra el cruce en ángulo elevado con edificios claros y coches de color saturado, aplicando desenfoque óptico arriba y abajo y dejando la franja central nítida.
  - id: cruce-timelapse
    kind: object
    when: Al mostrar ritmo urbano, transporte público o flujo de personas y vehículos.
    recipe: Cuantiza el avance del tranvía amarillo y los vehículos a 12 pasos por segundo para lograr el tacto mecánico de stop-motion en miniatura.
  - id: foco-estrecho
    kind: graphic
    when: Al subrayar un edificio, una línea de transporte o un hito concreto de la ciudad.
    recipe: Estrecha la banda focal hacia el eje de interés, señala el plano de foco con una escuadra `f/2.0` lateral y limpia la zona superior para el titular.
surfaces:
  background: solid
  grain: 0.02
  shadow: cast
  radiusPx: 8
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Campanilla suave de tranvía y ambiente urbano acelerado muy discreto; nunca cláxones molestos.
banned:
  - "Desenfoque borroso duro con corte recto sin gradiente de transición"
  - "Mover el tráfico a 60 fps ultrasuave que rompa la ilusión de maqueta en timelapse"
  - "Colocar texto pequeño sobre zonas desenfocadas sin velo claro de respaldo"
  - "Paletas apagadas o nubladas en vez de luz solar viva y saturación de maqueta"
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
  - typography.optic
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Transformar ciudades, proyectos inmobiliarios, redes de transporte o logística urbana en una maqueta soleada que parece caber sobre una mesa. El truco óptico de enfoque selectivo junto al paso acelerado a 12 fps produce encanto inmediato y claridad espacial.

## Cuándo usarlo y límites

- **Úsalo en:** promoción de ciudades, inmobiliaria y urbanismo, movilidad y transporte, turismo, logística y resúmenes de territorio.
- **Límites:** exige punto de vista elevado (picado isométrico o aéreo). A ras de suelo el efecto tilt-shift deja de creerse como miniatura.

## Composición, movimiento y transiciones

- **Banda focal óptica:** renderiza la escena con saturación viva (+20 %), desenfoca las franjas superior e inferior (`blur 7 px`) y mantén completamente nítida la franja horizontal central (~35 % de la altura) donde cruza la acción principal.
- **Ritmo stop-motion:** cuantizar la posición de tranvías y coches a 12 pasos por segundo crea el pulso juguetón característico del timelapse miniatura sin perder fluidez en el video de 25 fps.
- **Reserva tipográfica:** aprovecha la zona superior desenfocada con un velo crema degradado (`#F4F1EA`) para que el titular en `Overpass` ExtraBold contraste con total limpieza.

## Ejemplos concretos del estilo

1. **Hora punta en avenida miniatura (6 s, como en la muestra):**
   - `0,0–2,0 s`: vista aérea en ángulo con el tranvía amarillo entrando en el cruce sobre el paso de cebra.
   - `2,0–4,0 s`: vehículos rojos, verdes y azules cruzan en ambos sentidos con cadencia de 12 fps entre árboles esféricos y edificios claros.
   - `4,0–6,0 s`: la banda focal se estrecha sobre la intersección marcando `f/2.0 FOCO` en el borde derecho.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** avenida en diagonal cruzando toda la franja focal horizontal; titular arriba a la izquierda en 4,5 cqw.
- **En 9:16 (Reels):** mantiene la banda focal horizontal en el tercio central (donde cruza el tranvía), coloca el titular en 7,2 cqw en el cuarto superior desenfocado y reserva los 420 px inferiores desenfocados para subtítulos e interfaz móvil.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#F4F1EA`), `colors.ink` (`#2A2D33`) y `colors.accent` (`#D8412F`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `tilt-shift` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con ciudad miniatura y muestra audiovisual originales.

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
