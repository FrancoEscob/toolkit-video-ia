---
version: 1
name: "Lemo Opuscar 78 · Maqueta de bloques de juguete"
category: animated
formats: ["16:9", "9:16"]
description: "Construcción lúdica pieza a pieza con bloques de plástico brillante con espigas, colores primarios saturados, encajes con rebote y despegues en escala juguete."
avoidFor: "Informes financieros sobrios, temas médicos delicados o comunicaciones de lujo minimalista."
colors:
  ground: "#0F2036"
  ink: "#FFF6EE"
  accent: "#F2CD37"
  brickRed: "#E03A2E"
  brickBlue: "#0055BF"
  brickGreen: "#237841"
  skySoft: "#C6DAF0"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.0
      "9:16": 3.8
    lineHeight: 1.25
    color: skySoft
  emphasis:
    fontFamily: Fredoka
    fallback: "Arial Rounded MT Bold, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.8
      "9:16": 7.6
    lineHeight: 1.04
    color: accent
  badge:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, claim, promise]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, scale]
  entrance:
    kind: pop
    ms: 190
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 48
      maxWidthPx: 860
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
    jumpCuts: tight
    maxSilenceMs: 180
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 160
motion:
  transitions: [cut, match, zoom]
  zoomOnEmphasis:
    scale: 1.07
    ms: 200
scenes:
  - id: encaje-bloques
    kind: object
    when: Al explicar cómo se construye un sistema, producto o servicio paso a paso.
    recipe: Haz caer cada bloque de arriba abajo con rebote corto (`easeOutBack`) cada 0,32 s sobre la base de espigas, incrementando un contador visible de módulos.
  - id: ignicion-modular
    kind: graphic
    when: Al activar el resultado tras completar las piezas esenciales.
    recipe: Añade una micro-vibración horizontal rápida y genera nubes hechas también con bloques blancos, amarillos y rojos para mantener la coherencia de material.
  - id: despegue-objetivo
    kind: fullscreen
    when: Al mostrar el salto hacia la meta o el lanzamiento final.
    recipe: Eleva el modelo completo hacia el cielo nocturno mientras la base desciende y una luna de espigas amarillas enmarca el destino en la esquina superior derecha.
surfaces:
  background: gradient
  grain: 0.02
  shadow: cast
  radiusPx: 12
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: Un chasquido plástico limpio en cada pieza que encaja y un soplo breve al despegar el conjunto.
banned:
  - "Mezclar bloques de juguete con fotografías realistas de stock sin coherencia de escala"
  - "Usar humo o llamas fotorrealistas en lugar de volúmenes construidos también con bloques"
  - "Apagar los colores primarios con filtros desaturados o grisáceos"
  - "Hacer caer todas las piezas a la vez perdiendo la lectura paso a paso"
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
  - typography.badge
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Explicar procesos modulares, lanzamientos o historias infantiles y de producto mediante la satisfacción táctil de construir con bloques de juguete. Cada paso es una pieza física con espigas que encaja en su sitio hasta que el conjunto cobra vida.

## Cuándo usarlo y límites

- **Úsalo en:** construcción de productos modulares, metodologías por bloques, divulgación espacial o educativa y contenidos familiares o lúdicos.
- **Límites:** evita usar marcas comerciales registradas de juguetes en el guion o en las espigas; el encanto nace del bisel plástico, el brillo superior y la física de encaje.

## Composición, movimiento y transiciones

- **Material plástico limpio:** cada bloque lleva cara principal en color primario (`#F2CD37`, `#E03A2E`, `#0055BF`, `#FFF6EE`), bisel superior e izquierdo brillante, canto inferior oscuro y espigas cilíndricas arriba.
- **Ritmo de montaje:** escalona la caída de cada módulo entre 280 y 350 ms con rebote elástico (`easeOutBack`), sincronizado con la enumeración hablada.
- **Coherencia total del mundo:** incluso la luna, la plataforma y las nubes de escape están construidas con la misma lógica de piezas y espigas.

## Ejemplos concretos del estilo

1. **Cohete modular rumbo a la luna (6 s, como en la muestra):**
   - `0,0–2,4 s`: seis módulos de colores primarios caen y encajan uno sobre otro sobre la base azul mientras el marcador avanza de `1 / 6` a `6 / 6`.
   - `2,4–4,0 s`: vibración de encendido con nubes formadas por piezas blancas, amarillas y rojas bajo las aletas.
   - `4,0–6,0 s`: despegue suave hacia la luna amarilla con espigas en el cielo estrellado.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** titular y contador a la izquierda, cohete en el eje central y luna en la esquina superior derecha; énfasis en 4,8 cqw.
- **En 9:16 (Reels):** coloca el titular centrado arriba (7,6 cqw), centra el cohete en los dos tercios medios aprovechando el recorrido vertical natural del despegue y sitúa el contador encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,8` cqw (`62 px` en `1280 px`).
- `typography.base.cqw.16:9`: `2,0` cqw (`25 px` en `1280 px`).
- `colors.ground` (`#0F2036`), `colors.ink` (`#FFF6EE`) y `colors.accent` (`#F2CD37`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `brick-toy` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con escena procedimental y muestra audiovisual originales.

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
