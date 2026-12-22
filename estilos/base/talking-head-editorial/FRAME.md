---
version: 1
name: Talking-Head Editorial
category: recorded
formats: ["9:16"]
description: Reel de una persona hablando a cámara con subtítulos sobrios y un solo acento. Para educar, opinar o contar un caso con autoridad tranquila.
avoidFor: Tendencias con ritmo de meme o videos sin una persona en cámara.
colors:
  ground: "#111111"
  ink: "#F3F3F3"
  accent: "#F2C94C"
  muted: "#BDBDBD"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw: 5.6
    lineHeight: 1.12
    tracking: -0.01
    color: ink
  emphasis:
    fontFamily: Instrument Serif
    fallback: "Georgia, serif"
    weight: 400
    cqw: 6.4
    lineHeight: 1.05
    italic: true
    color: accent
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 280
  emphasis:
    triggers: [number, claim, contrast]
    rate: "1/4"
    neverConsecutive: true
    treatment: [italic-serif, color]
  entrance:
    kind: rise-fade-blur
    ms: 220
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: word
    alignTo: word-onset
  exit:
    kind: cut
    ms: 0
  position:
    "9:16":
      anchor: lower-third
      bottomPx: 520
      maxWidthPx: 860
      align: center
  case: sentence
rhythm:
  "9:16":
    avgShotSec: 2.8
    punchInEverySec: 6
    punchInScale: 1.08
    jumpCuts: tight
    maxSilenceMs: 250
motion:
  transitions: [cut]
  broll:
    everySec: 12
    maxSec: 2.5
    kind: [proof, screen]
  zoomOnEmphasis:
    scale: 1.04
    ms: 180
audio:
  musicUnderVoiceDb: -22
  lufs: -14
  sfx: subtle
  sfxRule: Un solo golpe suave cuando cambia la idea; nunca debajo de una frase.
banned:
  - Emojis en los subtítulos
  - Mayúsculas con contorno grueso palabra por palabra
  - Más de un color de acento
  - Transiciones giratorias o con glitch
  - Música con letra debajo de la voz
measured: []
estimated: [colors, typography, captions, rhythm, motion, audio]
---
## Intención

Que se escuche a la persona, no al editor. El video se siente como una charla bien cortada: limpio, seguro y sin trucos. El único gesto de diseño es la palabra que importa, en serif itálica y en el color de acento.

## Cómo se ve

- Subtítulos en blanco roto, pequeños (unos 60 px de alto en 1080×1920), en el tercio inferior y por encima de la interfaz de Instagram.
- Grupos de 2 a 4 palabras. Cada palabra sube, aparece y se enfoca en 220 ms cuando se pronuncia.
- Una palabra enfatizada cada 4 grupos como mucho, nunca en dos grupos seguidos: números, afirmaciones fuertes o el «pero» de un contraste.
- B-roll solo para probar algo (una captura, un resultado, el producto) y nunca más de 2,5 s.

## Reglas de corte

- Se cortan los silencios de más de 250 ms y las muletillas. Los jump cuts quedan, pero no saltan de encuadre.
- Un punch-in de 8% cada 6 s aproximadamente, alternando plano abierto y cerrado para tapar los cortes.
- El primer segundo arranca en la primera palabra útil, sin «Hola, ¿qué tal?».

## Cómo aplicarlo con HyperFrames

1. Guarda este archivo como `frame.md` en la raíz del proyecto.
2. Transcribe con `npx hyperframes transcribe crudo.mp4 --engine parakeet` y usa los tiempos por palabra para los subtítulos.
3. Corta los grupos en las pausas de 280 ms o más. Marca el énfasis según `captions.emphasis`.
4. Mezcla la música a −22 dB bajo la voz y normaliza a −14 LUFS.
