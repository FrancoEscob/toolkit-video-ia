---
version: 1
name: Editorial Minimalista Animado
category: animated
formats: ["9:16"]
description: Reel animado sobre papel con cuadrícula, tres tonos, sans y serif itálica, combinado con tramos a cámara. Para explicar una idea con calma y diseño cuidado.
avoidFor: Ofertas agresivas o contenido de tendencia con ritmo de meme.
colors:
  ground: "#F4F2EE"
  ink: "#141414"
  accent: "#C8553D"
  grid: "#E3DFD8"
  shade: "#CFC9BF"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw: 6
    lineHeight: 1.05
    tracking: -0.02
    color: ink
  emphasis:
    fontFamily: Instrument Serif
    fallback: "Georgia, serif"
    weight: 400
    cqw: 7.2
    lineHeight: 1.0
    italic: true
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw: 2.4
    tracking: 0.08
    upper: true
    color: ink
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 260
  emphasis:
    triggers: [claim, contrast, number]
    rate: "1/4"
    neverConsecutive: true
    treatment: [italic-serif, color]
  entrance:
    kind: rise-fade-blur
    ms: 240
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: word
    alignTo: word-onset
  exit:
    kind: fade
    ms: 120
  position:
    "9:16":
      anchor: lower-third
      bottomPx: 560
      maxWidthPx: 820
      align: left
  case: sentence
rhythm:
  "9:16":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 200
motion:
  transitions: [cut, mask, slide]
scenes:
  - id: texto
    kind: text
    when: Una idea que tiene que quedar sola, en una frase de hasta 6 palabras.
    recipe: Frase en base sobre la cuadrícula y la palabra clave en emphasis. Entra palabra por palabra con rise-fade-blur, en 1,5 s como mucho en total. Máximo 3 objetos.
  - id: persona
    kind: person
    when: La persona habla a cámara y lo que dice no necesita apoyo visual.
    recipe: Vídeo a pantalla completa con subtítulos en el tercio inferior. Si hace falta mostrar una interfaz, va al 75 % de escala con el fondo atenuado y desenfocado detrás.
  - id: objeto
    kind: object
    when: Se nombra algo concreto, como una app, un producto o un dato.
    recipe: El objeto recortado sobre la cuadrícula con sombra proyectada, entrando desde abajo en 300 ms, y una etiqueta en label al lado.
  - id: grafico
    kind: graphic
    when: Se compara o se muestra una evolución.
    recipe: Hasta 3 barras o 2 columnas en los tres tonos, con el valor que importa en accent. Sin ejes ni leyendas.
surfaces:
  background: grid
  grain: 0.06
  shadow: cast
  radiusPx: 20
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: none
  lufs: -14
  sfx: subtle
  sfxRule: Un golpe por escena; el whoosh tiene su pico en el frame más rápido de la transición.
banned:
  - Más de 3 objetos en pantalla a la vez
  - Más de 3 tonos (fondo, tinta y acento)
  - Degradados saturados o neón
  - Iconos 3D de stock
  - Texto que entra todo junto
  - Música debajo de las animaciones
measured: []
estimated: [colors, typography, captions, rhythm, motion, scenes, surfaces, audio]
---
## Intención

Que una idea se entienda como en una buena revista: poco en pantalla, cada cosa en su lugar y una sola palabra que brilla. Inspirado en el método editorial minimalista de Joseph (cuadrícula clara, sombra proyectada, cuatro tipos de escena y la regla de tres objetos), con paleta y tipografía propias.

## Cómo se ve

- Papel blanco roto con cuadrícula fina y un grano leve. Tinta casi negra y un único acento terracota.
- Sans para el texto y serif itálica para la palabra que importa, en el acento.
- Las escenas animadas se alternan con tramos a cámara. Cuando hay animación no hay música, solo un golpe por escena.

## Reglas

- Tres objetos como máximo por escena: el texto, un objeto o gráfico y una etiqueta.
- Cada escena dura lo que tarda en decirse su frase. Nada queda quieto más de 2 s sin motivo.
- La transición entre escenas es un corte, una máscara o un deslizamiento corto, siempre en la misma dirección dentro del vídeo.

## Cómo aplicarlo con HyperFrames

1. `frame.md` en la raíz: los roles `base`, `emphasis` y `label` son las clases del proyecto.
2. Transcribe con `--engine parakeet` y asigna a cada frase una de las 4 escenas (`scenes`).
3. Fondo de cuadrícula con el color `grid` y sombras con el color `shade`. Sin música bajo las animaciones y −20 dB bajo los tramos a cámara.
