---
version: 1
name: VSL Conversión
category: recorded
formats: ["16:9"]
description: Vídeo de ventas horizontal con subtítulos siempre visibles y pruebas en pantalla. Para páginas de venta, webinars cortos y anuncios largos.
avoidFor: Contenido orgánico de valor, donde la estructura de venta espanta.
colors:
  ground: "#000000"
  ink: "#FFFFFF"
  accent: "#FFD400"
  alert: "#E5484D"
  muted: "#A1A1AA"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw: 3.4
    lineHeight: 1.15
    color: ink
  emphasis:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 800
    cqw: 3.4
    lineHeight: 1.15
    color: ground
  title:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 800
    cqw: 5.2
    lineHeight: 1.05
    tracking: -0.02
    color: ink
captions:
  grouping:
    words: [3, 6]
    breakOnPauseMs: 300
  emphasis:
    triggers: [promise, number, claim, contrast]
    rate: "1/3"
    neverConsecutive: true
    treatment: [highlight-box, weight]
  entrance:
    kind: fade
    ms: 90
    ease: linear
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 120
      maxWidthPx: 1500
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 4
    punchInEverySec: 8
    punchInScale: 1.1
    jumpCuts: tight
    maxSilenceMs: 200
motion:
  transitions: [cut, zoom]
  broll:
    everySec: 10
    maxSec: 4
    kind: [proof, product, graphic]
  zoomOnEmphasis:
    scale: 1.06
    ms: 200
audio:
  musicUnderVoiceDb: -24
  lufs: -14
  sfx: subtle
  sfxRule: Un golpe grave al revelar la oferta y otro al mostrar el precio; nada más.
banned:
  - Contadores de urgencia falsos
  - Testimonios sin nombre o sin permiso por escrito
  - Resultados con números sin la prueba en pantalla
  - Música épica de tráiler
  - Pantallas con más de 12 palabras
measured: []
estimated: [colors, typography, captions, rhythm, motion, audio]
---
## Intención

Llevar a alguien de «esto no es para mí» a «quiero saber el precio» sin que se sienta un truco. Cada parte gana el derecho a la siguiente con una prueba, no con presión.

## Cómo se ve

- Subtítulos siempre visibles (mucha gente lo mira sin sonido): blancos, en negrita, con la promesa o el número en una caja amarilla con letra negra.
- Pantallas de título grandes para cada bloque y pruebas (capturas, testimonios con nombre, gráficos) que ocupan la mitad o todo el cuadro.
- El rojo `alert` solo aparece en el bloque del problema, nunca en la oferta.

## Estructura

1. Gancho (0–15 s): el resultado o el problema, con la prueba ya en pantalla.
2. Problema: por qué lo que probó no le funcionó.
3. Mecanismo: la idea nueva, con un gráfico simple.
4. Pruebas: 2 o 3 casos con nombre.
5. Oferta y garantía: placa de título; precio con su golpe de sonido.
6. Llamada a la acción: una sola acción, repetida al final.

## Cómo aplicarlo con HyperFrames

1. `frame.md` en la raíz y transcripción con `--engine parakeet`.
2. Un subtítulo de 3 a 6 palabras y énfasis en una de cada 3 frases como mucho.
3. Música a −24 dB y −14 LUFS. Sin efectos salvo los dos golpes.
