---
version: 1
name: "Lemo Opuscar 86 · Informe con imágenes de satélite"
category: animated
formats: ["16:9", "9:16"]
description: "Observación orbital de territorio con retícula de coordenadas, contornos vectoriales históricos, comparación temporal continua y barra de escala cartográfica."
avoidFor: "Contenido humorístico o presentaciones sin componente geográfico, ambiental ni de evolución territorial."
colors:
  ground: "#030507"
  ink: "#F2F5F6"
  accent: "#FFBE55"
  waterBlue: "#1F3F6B"
  waterBright: "#2C75B8"
  reticleBlue: "#A9D2FF"
  steppe: "#4B3D32"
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
      "9:16": 7.2
    lineHeight: 1.0
    upper: true
    color: accent
  coord:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.05
    upper: true
    color: reticleBlue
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
  - id: orbita-referencia
    kind: graphic
    when: Al situar la zona de estudio, las coordenadas y el estado base histórico.
    recipe: Encuadra el territorio desde vista cenital con retícula de latitud/longitud tenue, contorno histórico discontinuo en ámbar (#FFBE55) y panel lateral translúcido con el año en cifra gigante.
  - id: evolucion-temporal
    kind: graphic
    when: Al mostrar el cambio a lo largo de décadas (sequía, expansión urbana o deforestación).
    recipe: Anima el contorno actual reduciéndose o expandiéndose en sincronía con el contador de años y una barra de porcentaje restante en el panel lateral.
  - id: intervencion-delta
    kind: graphic
    when: Al aislar una obra humana, presa o reserva que revierte parcialmente la tendencia.
    recipe: Traza la infraestructura con línea ámbar firme, destaca el subsector recuperado en azul brillante (#2C75B8) y fija una etiqueta de variación (+42 %) sin tapar el contorno principal.
surfaces:
  background: texture
  grain: 0.03
  shadow: none
  radiusPx: 8
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Pulso de telemetría suave al cambiar de década y un tono limpio al marcar la intervención final.
banned:
  - "Usar mapas de colores infantiles o pines de navegador genéricos en lugar de contornos vectoriales sobrios"
  - "Omitir la barra de escala en kilómetros y las coordenadas de ubicación"
  - "Mezclar imágenes de satélite con derechos restringidos sin licencia (usa dominio público o relieve procedimental)"
  - "Poner el contador de años tan pequeño que no se lea mientras cambia el contorno"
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
  - typography.coord
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Explicar cambios climáticos, geografía económica, recursos hídricos o noticias internacionales desde la mirada objetiva de un satélite de observación terrestre. El contraste entre el contorno histórico discontinuo y la masa real actual cuenta la historia en dos segundos.

## Cuándo usarlo y límites

- **Úsalo en:** informes de clima y medioambiente, periodismo visual, geografía, infraestructuras, agricultura y estudios territoriales.
- **Límites:** reserva cada plano para una sola variable territorial (agua, masa forestal o huella urbana). Si superpones cinco capas distintas, la vista desde el satélite se vuelve confusa.

## Composición, movimiento y transiciones

- **Estructura de briefing orbital:** columna de datos translúcida a la izquierda (`rgba(5,9,14,0.84)`) con el año en `Barlow Condensed` gigante y barra de porcentaje; territorio cenital a la derecha con retícula orbital fina, escala en km y contorno histórico en ámbar (`#FFBE55`).
- **Sincronía absoluta:** el cambio de forma geográfica, el año (`1984 → 2026`) y la barra porcentual (`100 % → 22 %`) avanzan exactamente con la misma curva `easeInOutCubic`.

## Ejemplos concretos del estilo

1. **Retroceso de cuenca y recuperación por dique (6 s, como en la muestra):**
   - `0,0–2,2 s`: situación de partida en 1984 con lámina completa al 100 % dentro del contorno discontinuo ámbar.
   - `2,2–4,2 s`: avance continuo hasta 2026 mostrando el descenso al 22 % (`−78 %`) mientras el lecho seco queda a la vista.
   - `4,2–6,0 s`: aparición de la línea del `DIQUE NORTE` y recuperación azul de la subcuenca superior (`+42 %`).

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** panel de briefing a la izquierda y cuenca orbital a la derecha con retícula circular; énfasis en 4,5 cqw.
- **En 9:16 (Reels):** convierte el panel izquierdo en una cabecera compacta arriba (año grande + titular en 7,2 cqw), centra el mapa orbital en el bloque medio y sitúa la barra porcentual encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#030507`), `colors.ink` (`#F2F5F6`) y `colors.accent` (`#FFBE55`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `satellite-briefing` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con topografía procedimental y muestra audiovisual originales.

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
