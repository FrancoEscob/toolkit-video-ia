---
version: 1
name: "Lemo Opuscar 88 · Escaneo LiDAR con nube de puntos"
category: animated
formats: ["16:9", "9:16"]
description: "Nube de puntos 3D sobre fondo nocturno donde un plano de barrido láser retira capas de vegetación para destapar estructuras ocultas en ámbar sobre suelo desnudo."
avoidFor: "Contenidos lúdicos luminosos o explicaciones donde el volumen sólido tradicional importe más que el escaneo por capas."
colors:
  ground: "#05080A"
  ink: "#E2F3DC"
  accent: "#FFB347"
  canopy: "#5C9A7A"
  laserMint: "#D4FFF0"
  deepForest: "#0D1A18"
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
    fontFamily: Barlow Condensed
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.4
    lineHeight: 1.0
    upper: true
    color: accent
  meta:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.05
    upper: true
    color: canopy
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, claim, name]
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
      maxWidthPx: 820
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
    maxSilenceMs: 200
  "9:16":
    avgShotSec: 1.9
    jumpCuts: none
    maxSilenceMs: 180
motion:
  transitions: [fade, zoom, match]
scenes:
  - id: nube-dosel
    kind: graphic
    when: Al mostrar una superficie cubierta (bosque, ciudad o capa superficial) antes de revelar lo que oculta.
    recipe: Proyecta miles de puntos 3D girando lentamente sobre negro abisal (#05080A), coloreando la capa superior en verde salvia (#5C9A7A) y el suelo base en gris verdoso tenue.
  - id: barrido-laser
    kind: graphic
    when: Al pelar una capa física o digital para dejar al descubierto la estructura subyacente.
    recipe: Pasa una cortina láser menta brillante (#D4FFF0) a través de la nube de puntos durante 2,5 s; tras ella desaparecen los puntos de dosel y los muros enterrados se iluminan en ámbar (#FFB347).
  - id: hallazgo-terreno
    kind: graphic
    when: Al cuantificar el descubrimiento revelado en el modelo digital de terreno.
    recipe: Estabiliza el giro 3D con la geometría ámbar completamente expuesta, mantiene la leyenda de clasificación abajo y abre una tarjeta de hallazgo con la medida principal.
surfaces:
  background: gradient
  grain: 0.02
  shadow: none
  radiusPx: 6
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Barrido sintético suave sincronizado con la cortina láser y un pulso sutil al fijarse la tarjeta del hallazgo.
banned:
  - "Usar superficies poligonales opacas en vez de puntos discretos de nube láser"
  - "Mezclar escalas arcoíris caóticas que impidan separar dosel, suelo y hallazgo"
  - "Mover la cámara tan rápido que la nube de puntos parezca ruido estático"
  - "Omitir la leyenda de colores de clasificación (dosel, suelo, estructura)"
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
  - typography.meta
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Mostrar descubrimientos arqueológicos, topografía, patrimonio o auditorías ocultas con la magia científica del escaneo LiDAR: retirar una capa superficial ante los ojos del espectador para que la estructura enterrada emerja en luz ámbar.

## Cuándo usarlo y límites

- **Úsalo en:** patrimonio y arqueología, estudios medioambientales, levantamientos topográficos, arquitectura, inspección de terreno y metáforas de «ver bajo la superficie».
- **Límites:** exige una geometría oculta con forma muy clara (muros rectos, terrazas, cauces, cimientos) para que destaque de inmediato al retirar el ruido de la capa superior.

## Composición, movimiento y transiciones

- **Tres clases cromáticas limpias:** vegetación superior en verde esmeralda apagado (`#5C9A7A`), suelo desnudo en menta pálido (`#C8E0CD`) y hallazgo en ámbar intenso (`#FFB347`), todo flotando sobre negro frío (`#05080A`).
- **El barrido como narrativa:** la cortina láser (`#D4FFF0`) cruza de izquierda a derecha mientras la nube rota lentamente en torno a su eje vertical, aportando paralaje real sin marear.

## Ejemplos concretos del estilo

1. **Retirada de bosque sobre muros antiguos (6 s, como en la muestra):**
   - `0,0–1,6 s`: nube 3D completa cubierta por puntos verdes de copa forestal girando suavemente.
   - `1,6–4,1 s`: la cortina láser barre de 0 % a 100 % eliminando el dosel y encendiendo en ámbar un recinto de muros enterrados.
   - `4,1–6,0 s`: modelo de terreno desnudo completamente expuesto con tarjeta `3,4 KM DE MUROS OCULTOS` y leyenda inferior.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** titular arriba a la izquierda (4,5 cqw), nube centrada-derecha, tarjeta de hallazgo a la derecha y leyenda abajo a la izquierda.
- **En 9:16 (Reels):** coloca el titular arriba (7,4 cqw), encuadra la nube de puntos centrada en la mitad media con barrido de arriba abajo y sitúa la tarjeta de hallazgo encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#05080A`), `colors.ink` (`#E2F3DC`) y `colors.accent` (`#FFB347`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `lidar-survey` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con nube de puntos sintética y muestra audiovisual originales.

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
