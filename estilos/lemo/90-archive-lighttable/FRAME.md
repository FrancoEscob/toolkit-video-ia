---
version: 1
name: "Lemo Opuscar 90 · Mesa de luz de archivo"
category: animated
formats: ["16:9"]
description: "Mesa de luz retroiluminada de cuarto oscuro con negativos, telegramas, actas y una lupa que se desliza para destapar contradicciones y rodear la prueba con lápiz graso."
avoidFor: "Piezas verticales 9:16 o anuncios modernos rápidos sin documentos, historia de marca ni archivo."
colors:
  ground: "#15171A"
  ink: "#F4F2EC"
  accent: "#FF5A1F"
  glassWarm: "#F2EDE1"
  paperSlip: "#F7F0DE"
  filmDark: "#1C1E22"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw: 1.8
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 700
    cqw: 4.2
    lineHeight: 1.04
    italic: true
    color: accent
  archive:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw: 1.1
    tracking: 0.05
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [italic-serif, color]
  entrance:
    kind: fade
    ms: 200
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 140
  position:
    "16:9":
      anchor: upper-third
      maxWidthPx: 820
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 240
motion:
  transitions: [fade, match]
scenes:
  - id: mesa-documentos
    kind: object
    when: Al desplegar las fuentes primarias (telegramas, negativos, recibos o actas) sobre la mesa iluminada.
    recipe: Coloca el vidrio esmerilado retroiluminado (#F2EDE1) enmarcado en pizarra oscura (#15171A) con regla milimetrada inferior y tres documentos levemente girados (±1°–2°).
  - id: recorrido-lupa
    kind: object
    when: Al cotejar la versión oficial frente al documento original para localizar la discrepancia.
    recipe: Desliza una lupa oscura de aro grueso con reflejo en media luna desde el dato erróneo hasta el registro original en un recorrido arqueado continuo.
  - id: marca-lapiz-graso
    kind: graphic
    when: Al señalar de forma inequívoca el dato que corrige la historia.
    recipe: Tacha con un trazo de lápiz graso naranja (#FF5A1F) la cifra equivocada y dibuja a mano un óvalo alrededor de la prueba real en 0,7 s.
surfaces:
  background: texture
  grain: 0.04
  shadow: soft
  radiusPx: 10
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Deslizamiento suave de vidrio sobre mesa al mover la lupa y trazo ceroso breve al dibujar el círculo de lápiz graso.
banned:
  - "Apilar documentos completamente rectos como una rejilla web moderna (pierde el tacto de mesa física)"
  - "Usar subrayadores fluorescentes digitales en vez de lápiz graso naranja/rojo de laboratorio fotográfico"
  - "Recortar la mesa horizontal a 9:16 ocultando el cotejo cara a cara entre dos documentos"
  - "Usar escaneos borrosos donde las cifras clave no se lean con claridad"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw
  - typography.emphasis.cqw
  - rhythm.16:9.avgShotSec
estimated:
  - typography.archive
  - captions
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Contar historias de marca, museos, investigación histórica o periodismo de archivo con la credibilidad táctil de una mesa de luz fotográfica. El espectador ve las pruebas originales, sigue la lupa y descubre la discrepancia con sus propios ojos.

## Cuándo usarlo y límites

- **Úsalo en:** historia de marca, archivo documental, museos, periodismo de verificación y relatos donde contrastas dos fuentes primarias.
- **Límites y formato:** es un estilo **nativo en 16:9** porque necesita desplegar al menos dos documentos y una tira de negativos simultáneamente sobre la mesa iluminada para que la lupa viaje de una prueba a otra. No lo fuerces en 9:16.

## Composición, movimiento y transiciones

- **Luz desde abajo:** entorno oscuro de laboratorio (`#15171A`) rodeando un cristal esmerilado cálido (`#FDFBF5` → `#DED7C6`) que hace que las tiras de negativos y los papeles ligeramente inclinados tengan presencia física real.
- **El único acento:** naranja bermellón de lápiz graso (`#FF5A1F`) para tachar el dato falso, rodear la cifra cierta y marcar la muesca superior de la lupa.

## Ejemplos concretos del estilo

1. **Cotejo entre telegrama de prensa y acta original (6 s, como en la muestra):**
   - `0,0–2,0 s`: sobre la mesa de luz aparecen el telegrama («57 SEGUNDOS»), la tira de negativos de 1903 y el acta original («59 SEGUNDOS»).
   - `2,0–3,7 s`: la lupa cruza suavemente desde el telegrama hasta detenerse justo sobre la cifra del acta original.
   - `3,7–6,0 s`: el lápiz graso naranja tacha «57 SEGUNDOS» y rodea «59 SEGUNDOS» confirmando la diferencia de `+2 SEGUNDOS REALES`.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw`: `4,2` cqw (`54 px` en `1280 px`).
- `typography.base.cqw`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#15171A`), `colors.ink` (`#F4F2EC`) y `colors.accent` (`#FF5A1F`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `archive-lighttable` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con documentos ficticios y muestra audiovisual propios.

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
