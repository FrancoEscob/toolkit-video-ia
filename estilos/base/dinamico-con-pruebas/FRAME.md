---
version: 1
name: Dinámico con Pruebas
category: recorded
formats: ["9:16"]
description: Reel rápido a cámara que muestra la prueba de cada afirmación en pantalla. Para resultados, casos, comparaciones y ofertas.
avoidFor: Temas sensibles o personales, donde el ritmo rápido se siente frío.
colors:
  ground: "#0A0A0A"
  ink: "#FFFFFF"
  accent: "#3DDC84"
  card: "#F7F7F5"
typography:
  base:
    fontFamily: Inter Tight
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 800
    cqw: 6.8
    lineHeight: 1.0
    tracking: -0.02
    upper: true
    color: ink
  emphasis:
    fontFamily: Inter Tight
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 900
    cqw: 7.4
    lineHeight: 1.0
    tracking: -0.02
    upper: true
    color: ground
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw: 2.6
    tracking: 0.06
    upper: true
    color: ink
captions:
  grouping:
    words: [1, 3]
    breakOnPauseMs: 180
  emphasis:
    triggers: [number, claim, promise]
    rate: "1/3"
    neverConsecutive: true
    treatment: [highlight-box, scale]
  entrance:
    kind: pop
    ms: 140
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "9:16":
      anchor: lower-third
      bottomPx: 640
      maxWidthPx: 900
      align: center
  case: upper
rhythm:
  "9:16":
    avgShotSec: 1.6
    punchInEverySec: 3
    punchInScale: 1.12
    jumpCuts: aggressive
    maxSilenceMs: 120
motion:
  transitions: [cut, whip, zoom]
  broll:
    everySec: 5
    maxSec: 2
    kind: [proof, screen, product]
  zoomOnEmphasis:
    scale: 1.08
    ms: 120
surfaces:
  background: footage
  shadow: soft
  radiusPx: 24
audio:
  musicUnderVoiceDb: -18
  lufs: -13
  sfx: punchy
  sfxRule: Whoosh en cada whip con el pico en el frame más rápido; un pop corto cuando entra una prueba.
banned:
  - B-roll de stock que no prueba lo que se dice
  - Pruebas en pantalla menos de 1,2 s o sin la fuente legible
  - Más de 3 palabras por subtítulo
  - Zoom y whip en el mismo corte
  - Silencios de más de 120 ms sin cortar
measured: []
estimated: [colors, typography, captions, rhythm, motion, surfaces, audio]
---
## Intención

Cada afirmación trae su prueba a la vista. El ritmo es alto pero no caótico: corta en la palabra, no en el medio de una idea. Funciona porque quien mira nunca tiene que creer sin ver.

## Cómo se ve

- Subtítulos en mayúsculas y condensados, de 1 a 3 palabras, que aparecen con un pop corto. El número o la promesa va en una caja verde con letra negra.
- Las pruebas (captura de un resultado, un mensaje de un cliente o el panel) entran como tarjeta clara con esquinas de 24 px y sombra suave, sobre el video, durante 1,2 a 2 s.
- Un punch-in de 12% cada 3 s aproximadamente y whips entre bloques de ideas.

## Reglas de corte

- Se cortan todas las pausas de más de 120 ms. Los jump cuts son agresivos, pero los ojos siguen mirando a cámara.
- Cada prueba tiene su fuente legible (de quién es y la fecha). Si una prueba tiene datos de un cliente que no autorizó mostrarse, se tapa.
- Gancho en los primeros 1,5 s: la promesa o el resultado, con su prueba ya en pantalla.

## Cómo aplicarlo con HyperFrames

1. `frame.md` en la raíz y transcripción con `--engine parakeet`.
2. Marca en la transcripción cada afirmación que necesita prueba y ubica el B-roll en ese segundo.
3. Whoosh alineado al frame más rápido del whip. Música a −18 dB y −13 LUFS.
