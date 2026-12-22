---
version: 1
name: Lemo Opuscar 61 · Concurso rítmico en escena
category: animated
formats: ["16:9", "9:16"]
description: "Cronologías, comparativas y resúmenes del año montados como un plató de concurso rítmico en diseño plano: focos geométricos, marcador superior, carril de notas al compás y boletín final con medalla."
avoidFor: Relatos solemnes, documentales dramáticos o videos sin estructura de hitos, rondas o puntuación.
colors:
  ground: "#13172B"
  ink: "#F8FAFC"
  accent: "#FACC15"
  teal: "#14B8A6"
  pink: "#EC4899"
  panel: "#1E2542"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw:
      "16:9": 2.19
      "9:16": 3.8
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 800
    cqw:
      "16:9": 5.94
      "9:16": 9.2
    lineHeight: 1.02
    tracking: -0.02
    upper: true
    color: ink
  hud:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.88
      "9:16": 2.8
    lineHeight: 1.2
    tracking: 0.04
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 220
  emphasis:
    triggers: [number, name, claim]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, scale]
  entrance:
    kind: pop
    ms: 160
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: upper-third
      maxWidthPx: 920
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: center
  case: upper
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 140
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 120
motion:
  transitions: [cut, slide, zoom]
  zoomOnEmphasis:
    scale: 1.06
    ms: 160
scenes:
  - id: hito-escenario
    kind: graphic
    when: Al presentar cada fecha, producto o candidato individual saltando al escenario al compás.
    recipe: Ilumina el centro con tres focos planos desde arriba, deja entrar la tarjeta redondeada con rebote (`outBack`) sincronizado con el paso de la nota por la diana dorada del carril inferior y actualiza el marcador superior.
  - id: podios-ronda
    kind: split
    when: Al comparar tres etapas o competidores en paralelo al ritmo de la música.
    recipe: Coloca tres tarjetas de distinto color (turquesa, oro, rosa) botando por turno en cada golpe de compás sobre el mismo carril rítmico inferior.
  - id: boletin-final
    kind: graphic
    when: Al cerrar el video con las métricas de resumen y una nota global memorable.
    recipe: Reemplaza el carril por un panel con borde dorado, tres barras horizontales de porcentaje animadas a la izquierda y una medalla circular gigante con la calificación (`S`, `A+` o `98 %`) a la derecha.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 26
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: full
  lufs: -13
  sfx: punchy
  sfxRule: Palma o golpe de caja exacto cada vez que una nota cruza la diana dorada y fanfarria corta de concurso al aparecer la medalla final.
banned:
  - Incluir marcas, logotipos o nombres comerciales de terceros sin permiso en el podio
  - Desincronizar el bote de las tarjetas respecto al carril rítmico inferior
  - Mezclar sombras fotorrealistas 3D con el diseño plano del plató
  - Sobrecargar el boletín final con más de tres barras de puntuación
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.hud
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir una cronología técnica, un resumen anual o una comparativa de hitos en un programa de televisión rítmico que da gusto ver hasta el último segundo. Cada fecha salta al escenario clavada al compás, el carril de notas inferior hace visible el pulso musical y el boletín final con medalla sella el cierre con energía de espectáculo.

## Cuándo usarlo y límites

Excelente para líneas temporales de tecnología o sector, resúmenes del año (*year in review*), rankings, comparativas divertidas y lanzamientos comunitarios. Evítalo en noticias graves, temas médicos o análisis reposados donde un formato de concurso frivolice el mensaje.

## Paleta, tipografía y superficies

- **Plató nocturno vivo:** azul marino profundo `#13172B` y paneles `#1E2542` atravesados por haces translúcidos de foco en turquesa `#14B8A6`, oro `#FACC15` y rosa eléctrico `#EC4899`.
- **Tarjetas planas contundentes:** esquinas redondeadas generosas (`24–28 px`), colores sólidos saturados y tipografía oscura de alto contraste dentro de cada podio.
- **Tipografía:** `Space Grotesk` extranegrita (`5,94 cqw` en 16:9) para titulares y calificaciones, junto a `JetBrains Mono` en la barra HUD superior (`RONDA 02 · COMBO ×3`).

## Composición, movimiento y transiciones

- **Pulso visual explícito:** el carril inferior tiene una diana circular dorada a la izquierda y notas que se deslizan a velocidad constante; cada tarjeta salta `14 px` justo cuando la nota toca el anillo.
- **Crescendo por rondas:** empieza con un hito protagonista en plano 1, muestra tres podios alternándose en plano 2 y culmina con el boletín final en plano 3.
- **Boletín de cierre legible en miniatura:** tres barras cortas (`PRECISIÓN`, `RITMO`, `ENERGÍA`) y una medalla grande `S` forman una portada reconocible al instante.

## Ejemplos concretos del estilo

- **Evolución de la comunicación (1995 → 2026):** tarjetas `1995 WEB`, `2007 MÓVIL`, `2026 ESTUDIO` entrando al compás y cerrando con el boletín `EN COMPÁS · S`.
- **Resumen del año de un equipo:** cada trimestre entra como ronda con su cifra destacada y el cierre muestra las tres metas cumplidas y la calificación anual.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** barra HUD arriba, tres podios en fila horizontal en el centro y carril rítmico abajo (`155 px`).
- **En 9:16:** apila los tres podios en escalera vertical (o muéstralos uno a uno a pantalla completa con corte al compás), sitúa el carril rítmico compacto justo encima de los `410 px` seguros inferiores y coloca la medalla del boletín final encima de las tres barras (`9,2 cqw`).

## Cómo aplicarlo en producción

1. Fija el BPM de la pista antes de montar y calcula `beat = (t * bpm / 60) % 1` para que focos, podios y carril compartan el mismo reloj.
2. Usa siempre etiquetas originales y evita nombres o logotipos de terceros si no cuentas con derechos o necesidad editorial.
3. Limita cada tarjeta de podio a un año, una palabra grande y una etiqueta corta (`¡EN COMPÁS!`).

## Crédito

Adaptación original inspirada en el estilo `game-show` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
