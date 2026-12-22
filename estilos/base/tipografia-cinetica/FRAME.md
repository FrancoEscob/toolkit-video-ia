---
version: 1
name: Tipografía Cinética
category: animated
formats: ["9:16"]
description: Reel donde el texto es la imagen, con palabras gigantes que entran al ritmo de la voz sobre fondo negro. Para frases fuertes, manifiestos y ganchos.
avoidFor: Explicaciones con pasos o datos que hay que leer con calma.
colors:
  ground: "#0B0B0B"
  ink: "#FAFAFA"
  accent: "#FF5A1F"
  muted: "#5C5C5C"
typography:
  base:
    fontFamily: Inter Tight
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 800
    cqw: 11
    lineHeight: 0.92
    tracking: -0.03
    upper: true
    color: ink
  emphasis:
    fontFamily: Instrument Serif
    fallback: "Georgia, serif"
    weight: 400
    cqw: 12
    lineHeight: 0.95
    italic: true
    color: accent
  small:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw: 3.2
    lineHeight: 1.2
    color: muted
captions:
  grouping:
    words: [1, 3]
    breakOnPauseMs: 180
  emphasis:
    triggers: [claim, contrast, number, question]
    rate: "1/3"
    neverConsecutive: true
    treatment: [italic-serif, color, scale]
  entrance:
    kind: slide
    ms: 160
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: word
    alignTo: word-onset
  exit:
    kind: fall
    ms: 120
  position:
    "9:16":
      anchor: center
      maxWidthPx: 940
      align: left
  case: upper
rhythm:
  "9:16":
    avgShotSec: 1.2
    jumpCuts: aggressive
    maxSilenceMs: 100
motion:
  transitions: [cut, mask, zoom]
  zoomOnEmphasis:
    scale: 1.12
    ms: 140
scenes:
  - id: palabra
    kind: text
    when: Una palabra o un número carga toda la frase.
    recipe: La palabra ocupa el ancho (hasta 12 cqw) y entra con slide por máscara en 160 ms; el resto de la frase va en small debajo.
  - id: contraste
    kind: split
    when: Se oponen dos ideas, como antes y después o mito y realidad.
    recipe: Pantalla partida horizontal; arriba la idea vieja en muted y tachada, abajo la nueva en ink con la clave en emphasis.
  - id: cifra
    kind: graphic
    when: Aparece un número que importa.
    recipe: El número cuenta desde 0 en 400 ms con ease-out y queda quieto 600 ms; la unidad va en small.
surfaces:
  background: solid
  grain: 0.04
  shadow: none
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: bed
  lufs: -13
  sfx: punchy
  sfxRule: Un tick seco por palabra enfatizada, nunca dos seguidos; whoosh en cada máscara.
banned:
  - Más de 7 palabras en pantalla
  - Fuentes decorativas o manuscritas
  - Rotaciones 3D
  - Más de 3 destellos por segundo
  - Subtítulos en el tercio inferior (aquí el texto es la imagen)
measured: []
estimated: [colors, typography, captions, rhythm, motion, scenes, surfaces, audio]
---
## Intención

Que la frase golpee. No hay persona ni fondo que distraiga: la voz marca el ritmo y cada palabra aparece cuando se dice, grande, en el centro.

## Cómo se ve

- Fondo negro con grano leve. Palabras en mayúsculas condensadas que ocupan el ancho y la palabra clave en serif itálica naranja, un poco más grande.
- Entran deslizándose por una máscara en 160 ms, justo con la sílaba, y salen cayendo en 120 ms.
- Un zoom corto (12%) en cada palabra enfatizada.

## Reglas

- Hasta 7 palabras a la vez en pantalla; lo ideal es de 1 a 3.
- Énfasis en uno de cada 3 grupos como mucho, nunca en dos seguidos.
- Nunca más de 3 destellos por segundo (es la regla de accesibilidad para fotosensibilidad).

## Cómo aplicarlo con HyperFrames

1. `frame.md` en la raíz y transcripción con `--engine parakeet`. Los tiempos por palabra son la cuadrícula del video.
2. Cada grupo de 1 a 3 palabras es una escena `palabra`, salvo los contrastes y las cifras.
3. Música de fondo (`bed`) a −18 dB y −13 LUFS, con un tick por énfasis.
