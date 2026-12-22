---
version: 1
name: Formación / YouTube Sobrio
category: recorded
formats: ["16:9"]
description: Clase o video largo horizontal con una persona y pantalla compartida. Para formaciones, tutoriales y explicaciones de más de 3 minutos.
avoidFor: Reels y anuncios, donde este ritmo se siente lento.
colors:
  ground: "#0F1115"
  ink: "#F5F5F2"
  accent: "#6EA8FE"
  muted: "#9AA0A6"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw: 2.6
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw: 2.6
    lineHeight: 1.25
    color: accent
  title:
    fontFamily: Source Serif 4
    fallback: "Georgia, serif"
    weight: 600
    cqw: 4.2
    lineHeight: 1.1
    color: ink
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw: 1.4
    tracking: 0.08
    upper: true
    color: muted
captions:
  grouping:
    words: [4, 8]
    breakOnPauseMs: 450
  emphasis:
    triggers: [name, number]
    rate: "1/8"
    neverConsecutive: true
    treatment: [weight, color]
  entrance:
    kind: fade
    ms: 120
    ease: ease-out
    by: line
    alignTo: group-onset
  exit:
    kind: fade
    ms: 100
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 90
      maxWidthPx: 1400
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 7
    punchInEverySec: 20
    punchInScale: 1.06
    jumpCuts: tight
    maxSilenceMs: 400
motion:
  transitions: [cut, fade]
  broll:
    everySec: 30
    maxSec: 8
    kind: [screen, graphic]
audio:
  musicUnderVoiceDb: -32
  lufs: -14
  sfx: none
banned:
  - Subtítulos animados palabra por palabra
  - Punch-in más seguido que cada 15 s
  - Música con letra
  - Placas de capítulo de más de 2 s
  - Texto en pantalla que repite literal lo que se dice
measured: []
estimated: [colors, typography, captions, rhythm, motion, audio]
---
## Intención

Que se pueda aprender sin cansarse. Nada compite con la explicación: el montaje ordena, marca los capítulos y quita los tiempos muertos, pero deja respirar a quien enseña.

## Cómo se ve

- Subtítulos opcionales en una o dos líneas abajo, con un fade suave. Solo resaltan nombres propios y números importantes.
- Placa de capítulo: título en serif sobre el fondo oscuro, 1,5 s, con fade. Un rótulo con nombre y rol al primer minuto.
- La pantalla compartida va a pantalla completa con un zoom suave al cursor cuando se lee algo pequeño. Volver a cámara es un corte.

## Reglas de corte

- Se cortan los silencios de más de 400 ms y las repeticiones. Las pausas para pensar se dejan si se entienden.
- Un punch-in leve cada 20 s aproximadamente, solo en tramos largos de cámara.
- Capítulos cada 3 a 6 minutos, con marca de tiempo para la descripción de YouTube.

## Cómo aplicarlo con HyperFrames

1. `frame.md` en la raíz y transcripción con `--engine parakeet` (sirve también para los capítulos).
2. Las placas de capítulo usan el rol `title`.
3. Música casi inaudible (−32 dB) o ninguna. Loudness −14 LUFS.
