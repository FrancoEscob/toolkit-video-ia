---
version: 1
name: "Lemo Opuscar 75 · Líneas de flujo y viento"
category: animated
formats: ["16:9", "9:16"]
description: "Cartografía de tinta crema sobre pizarra oscura donde cientos de trazos vectoriales dibujan corrientes o tormentas frente a un umbral rojo y se pliegan en una curva."
avoidFor: "Contenido humorístico ligero o explicaciones sin magnitud física, flujo continuo ni umbral medible."
colors:
  ground: "#26221F"
  ink: "#EFE3C6"
  accent: "#B8432A"
  slateSea: "#353C42"
  coastDark: "#362F29"
  coralHot: "#E86F52"
  sandMuted: "#C9BEA5"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.9
      "9:16": 3.7
    lineHeight: 1.25
    color: sandMuted
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.2
    lineHeight: 1.04
    tracking: -0.02
    color: coralHot
  metric:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 2.5
      "9:16": 4.4
    color: ink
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
      anchor: lower-third
      bottomPx: 48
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
  transitions: [fade, match]
scenes:
  - id: campo-espiral
    kind: graphic
    when: Al mostrar el movimiento vivo de un viento, corriente oceánica, tráfico o caudal.
    recipe: Genera cientos de trazos cortos de tinta crema (#EFE3C6) moviéndose por un campo vectorial sobre rejilla cartográfica oscura y costa esquemática.
  - id: cruce-umbral
    kind: graphic
    when: Cuando el fenómeno supera un límite crítico medible (velocidad, temperatura o capacidad).
    recipe: Traza un contorno discontinuo bermellón (#B8432A) y cambia automáticamente a rojo coral los trazos que superen el umbral mientras sube el indicador numérico superior.
  - id: linea-resumen
    kind: graphic
    when: Al condensar días o semanas de evolución en una única lectura comprensible.
    recipe: Disuelve el mapa en un gráfico limpio de 7 hitos donde la línea horizontal roja marca el mismo umbral y los puntos críticos quedan teñidos de bermellón.
surfaces:
  background: texture
  grain: 0.04
  shadow: none
  radiusPx: 8
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Brisa filtrada que gana cuerpo al cruzar el umbral rojo y se apaga limpiamente al plegarse la gráfica final.
banned:
  - "Arcoíris meteorológicos saturados que oculten dónde está el umbral crítico"
  - "Trazos tan gruesos que tapen la geometría del ojo o la costa"
  - "Mezclar mapas reales con licencias restrictivas sin autorización (usa contornos sintéticos o dominio público)"
  - "Dejar el contador numérico quieto cuando el flujo acelera"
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
  - typography.metric
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Visualizar fenómenos dinámicos —tormentas, corrientes marinas, crecidas o flujos de red— con la elegancia sobria de una carta náutica grabada a tinta. El espectador siente la intensidad en el giro de los trazos y detecta al instante cuándo se cruza el umbral rojo.

## Cuándo usarlo y límites

- **Úsalo en:** meteorología y clima, corrientes y caudales, flujos de demanda o cualquier fenómeno continuo que tenga un umbral de alerta bien definido.
- **Límites:** requiere una variable continua clara (km/h, m³/s, MW) y un único umbral de referencia. Con tres umbrales simultáneos la lectura de color se enturbia.

## Composición, movimiento y transiciones

- **Paleta cartográfica sobria:** pizarra cálida (`#26221F`) y mar grafito (`#353C42`), líneas de flujo en crema arena (`#EFE3C6`) y alerta en bermellón (`#B8432A` / `#E86F52`).
- **Trazos advectados:** cada línea se integra varios pasos a lo largo del campo tangencial acelerando cerca del núcleo (`velocidad ∝ 1 / radio`), tiñéndose de coral únicamente dentro de la zona crítica.
- **Cierre analítico:** en el último tercio, el campo vectorial funde suavemente hacia una serie temporal limpia que mantiene exactamente la misma línea discontinua roja del umbral para conectar intuición espacial y dato exacto.

## Ejemplos concretos del estilo

1. **Vórtice frente al umbral de 180 km/h (6 s, como en la muestra):**
   - `0,0–2,2 s`: 340 trazos de tinta crema rotan alrededor del ojo aproximándose a una costa sintética mientras la racha sube de 96 a 170 km/h.
   - `2,2–4,2 s`: el núcleo cruza el umbral crítico de 180 km/h; el anillo interior se ilumina en bermellón y el marcador superior se enmarca en rojo (`214 km/h`).
   - `4,2–6,0 s`: el mapa se pliega en una gráfica de 7 días mostrando los dos picos por encima de la línea discontinua roja.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** titular arriba a la izquierda, marcador de racha arriba a la derecha y vórtice desplegado en el centro-derecha; énfasis en 4,5 cqw.
- **En 9:16 (Reels):** centra el vórtice en la mitad central, coloca el contador numérico justo debajo del titular (7,2 cqw) y muestra la gráfica final en formato compacto de 5 o 7 puntos sobre el tercio medio, respetando los 420 px inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#26221F`), `colors.ink` (`#EFE3C6`) y `colors.accent` (`#B8432A`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `flow-field` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT (sin reutilizar conjuntos de datos meteorológicos externos), con campo vectorial y muestra audiovisual propios.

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
