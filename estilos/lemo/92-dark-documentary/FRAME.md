---
version: 1
name: "Lemo Opuscar 92 · Documental con barrido de radar"
category: animated
formats: ["16:9", "9:16"]
description: "Documental histórico monocromo en plata y grafito donde un barrido radar giratorio ilumina siluetas técnicas de ingeniería o espacio junto a telemetría sobria."
avoidFor: "Contenido festivo, marcas infantiles o lanzamientos de consumo basados en color vibrante."
colors:
  ground: "#121315"
  ink: "#E6E6E6"
  accent: "#CFCFCF"
  panelDark: "#181A1E"
  steelMid: "#858585"
  borderDim: "#32353B"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.8
      "9:16": 3.6
    lineHeight: 1.25
    color: steelMid
  emphasis:
    fontFamily: Barlow Condensed
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.4
    lineHeight: 1.0
    upper: true
    color: ink
  telemetry:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.4
      "9:16": 2.6
    tracking: 0.04
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, name, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [weight, underline]
  entrance:
    kind: fade
    ms: 210
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 140
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 760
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
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [fade, cut, match]
scenes:
  - id: barrido-estacion
    kind: graphic
    when: Al situar la fecha, la instalación técnica y la tensión inicial del episodio histórico.
    recipe: Dibuja anillos polares concéntricos sobre grafito (#121315) con un haz de barrido plateado rotando lentamente mientras la columna izquierda fija fecha, titular y cuatro parámetros base.
  - id: tension-limite
    kind: object
    when: Al recrear el punto crítico físico (tormenta, inclinación límite o fallo inminente).
    recipe: Añade vectores diagonales de viento sobre el radar, micro-vibración en la silueta de la antena o estructura e incrementa en directo el parámetro crítico en la telemetría.
  - id: captura-senal
    kind: graphic
    when: Al resolver la crisis y fijar el logro científico o técnico.
    recipe: Emite frentes de onda blancos entrando en el receptor de la antena y cambia la última caja de telemetría a estado fijado en blanco puro (`SEÑAL FIJADA · +18 dB`).
surfaces:
  background: solid
  grain: 0.04
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Pulso tenue de radar cada rotación, viento filtrado durante el pico de tormenta y tono limpio de portadora al fijarse la señal.
banned:
  - "Romper la disciplina monocroma añadiendo colores neón o degradados cálidos"
  - "Acelerar el giro del radar como un videojuego arcade (debe girar con peso documental)"
  - "Usar esquinas redondeadas de tarjeta SaaS en los bloques de telemetría"
  - "Omitir fecha, código de tiempo o parámetros físicos verificables"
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
  - typography.telemetry
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Evocar la solemnidad cinematográfica de los documentales de historia de la ciencia, ingeniería aeroespacial y arqueología técnica. La renuncia total al color concentra toda la tensión en el contraste entre el grafito profundo, el haz plateado del radar y los datos en vivo.

## Cuándo usarlo y límites

- **Úsalo en:** historia de la ciencia e ingeniería, astronomía y espacio profundo, reconstrucciones técnicas, expedientes históricos y relatos de hazañas bajo presión.
- **Límites:** exige disciplina monocroma absoluta (escala de grises y plata). Cualquier icono de color o emoji destruye instantáneamente el tono documental.

## Composición, movimiento y transiciones

- **División editorial 35 / 65:** columna izquierda fija (`#181A1E`) con expediente, titular en `Barlow Condensed`, cuatro cajas de telemetría con bordes rectos de 1 px y código de tiempo abajo; a la derecha, el radar polar circular (`4` anillos + `12` acimutes) iluminando la silueta técnica.
- **Tensión física medida:** las ráfagas de viento (`54 → 112 km/h`) y la inclinación límite (`42° → 60°`) hacen vibrar levemente la parábola de 64 metros hasta que los arcos blancos de señal confirman la captura.

## Ejemplos concretos del estilo

1. **Antena parabólica resistiendo una tormenta (6 s, como en la muestra):**
   - `0,0–2,2 s`: el barrido radar descubre la antena de 64 metros inclinándose hacia su límite con ráfagas crecientes.
   - `2,2–4,2 s`: pico de tormenta a `112 km/h` con vectores de viento cruzando la retícula y temblor controlado de la estructura.
   - `4,2–6,0 s`: llegada de las ondas de radio sobre el foco de la antena y confirmación en blanco puro `FIJADA · +18 dB`.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** columna de expediente a la izquierda y ámbito radar a la derecha; énfasis en 4,5 cqw.
- **En 9:16 (Reels):** coloca el expediente y el titular arriba (7,4 cqw), centra el radar con la silueta en el tercio medio y compacta los 4 datos de telemetría en una rejilla 2×2 justo encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#121315`), `colors.ink` (`#E6E6E6`) y `colors.accent` (`#CFCFCF`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `dark-documentary` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con escena radar procedimental y muestra audiovisual originales.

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
