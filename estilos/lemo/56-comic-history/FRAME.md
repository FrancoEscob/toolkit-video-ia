---
version: 1
name: Lemo Opuscar 56 · Historia animada en cómic
category: animated
formats: ["16:9", "9:16"]
description: Divulgación histórica, geopolítica o de cuota de mercado contada sobre un mapa en pergamino con contornos de rotulador, parches de papel rasgado pegados con cinta adhesiva, sellos y humor seco.
avoidFor: Temas trágicos que requieran solemnidad documental o fichas técnicas de ingeniería sin narrativa humorística.
colors:
  ground: "#EFE5CE"
  ink: "#1F1A17"
  accent: "#EF4444"
  sea: "#B8D4E3"
  blue: "#3B82F6"
  amber: "#F59E0B"
typography:
  base:
    fontFamily: Patrick Hand
    fallback: "Comic Neue, Georgia, sans-serif"
    weight: 400
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.47
      "9:16": 8.8
    lineHeight: 1.05
    tracking: -0.02
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.72
      "9:16": 2.6
    lineHeight: 1.2
    tracking: 0.04
    upper: true
    color: ink
captions:
  grouping:
    words: [3, 6]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/3"
    neverConsecutive: true
    treatment: [highlight-box, weight]
  entrance:
    kind: pop
    ms: 180
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 920
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: tight
    maxSilenceMs: 220
  "9:16":
    avgShotSec: 2.6
    jumpCuts: tight
    maxSilenceMs: 180
motion:
  transitions: [cut, slide]
  zoomOnEmphasis:
    scale: 1.06
    ms: 180
scenes:
  - id: mapa-parche
    kind: graphic
    when: Al situar un territorio, un mercado o un reparto inicial en una fecha concreta.
    recipe: Dibuja el mapa en pergamino rodeado de mar con ondas a rotulador, coloca un elemento testigo fijo en el centro (casa, tienda o personaje) y pega encima un recorte de papel rasgado con cinta translúcida y fecha.
  - id: relevo-bocadillo
    kind: graphic
    when: Al mostrar un cambio de manos, una fusión o un giro irónico que no altera lo cotidiano.
    recipe: Superpón un segundo recorte rasgado en color opuesto con leve ángulo y sello rojo (`¡NUEVO MAPA!`), mientras el elemento testigo permanece en el mismo píxel y responde con un bocadillo breve de humor seco.
surfaces:
  background: texture
  grain: 0.035
  shadow: cast
  radiusPx: 10
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: Sonido de papel rasgado y golpe seco de sello de goma al caer cada parche; un pop simpático al abrirse el bocadillo.
banned:
  - Usar mapas cartográficos reales recargados con textos ilegibles o datos de terceros sin licencia
  - Perder la posición fija del objeto testigo entre cambios de parche
  - Tono solemne que contradiga los parches rasgados y los bocadillos
  - Más de un bocadillo de diálogo simultáneo en pantalla
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.label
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

Explicar cambios de fronteras, fusiones empresariales o guerras de cuota de mercado con la ligereza de una viñeta de prensa animada: el mapa cambia de manos a base de recortes de papel pegados con cinta adhesiva y sellos rojos, mientras un testigo humilde —una casita que sigue echando humo— aporta el contrapunto irónico.

## Cuándo usarlo y límites

Excelente para divulgación histórica amena, geopolítica explicada sin dramatismo, evolución de cuotas de mercado, fusiones tecnológicas y ensayos visuales en YouTube o Reels. Evítalo en temas luctuosos o crisis humanitarias recientes donde la caricatura sería inapropiada.

## Paleta, tipografía y superficies

- **Mesa de cartografía cómic:** mar celeste apagado `#B8D4E3` con ondas de rotulador, tierra en pergamino `#EFE5CE` y contorno grueso `#1F1A17` (`3,5–4,5 px`).
- **Parches y sellos:** azul `#3B82F6`, rojo `#EF4444` y ámbar `#F59E0B` con bordes dentados de papel rasgado, sombra dura proyectada y cinta adhesiva translúcida en las esquinas.
- **Tipografía:** `Space Grotesk` rotunda (`5,47 cqw` en 16:9) para el titular superior y el sello, combinada con `Patrick Hand` manuscrita en bocadillos y cartela inferior narrativa.

## Composición, movimiento y transiciones

- **Testigo inmóvil:** el chiste visual funciona porque la casa o figura central no se mueve ni un píxel mientras cambian los parches, los colores y los sellos a su alrededor.
- **Física de collage:** cada parche entra con golpe elástico (`outBack`) y ligera rotación distinta (`0°`, `+3°`, `-2°`) para acumular capas visibles sobre el mapa.
- **Cartela inferior tipo tira de cómic:** una banda blanca o amarilla bordeada de negro abajo resume el contexto narrativo con claridad.

## Ejemplos concretos del estilo

- **Historia territorial ficticia o divulgativa:** parche azul «1892 · Tratado A» cubierto por parche rojo «1918 · Tratado B» con sello `¡NUEVO MAPA!` y la casita respondiendo «Aquí seguimos».
- **Batalla de cuota de mercado:** mapa de un sector donde los parches de color cambian de dueño año tras año mientras el pequeño cliente del centro sigue tomando café tranquilo.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** mapa horizontal amplio, parche y casa centrados, bocadillo a la izquierda, sello rojo a la derecha y cartela narrativa abajo.
- **En 9:16:** encuadra el mapa en vertical centrando la casa y el parche en el tercio medio, coloca el titular arriba (`8,8 cqw`), el sello rojo sobre la esquina superior derecha del parche y el bocadillo justo encima de la casa; sube la cartela narrativa encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Dibuja mapas esquemáticos propios con contornos simples y sin rótulos diminutos; lo importante es el gesto del papel rasgado.
2. Mantén al menos un micro-movimiento constante en el testigo (humo de chimenea, parpadeo) para que contraste con la rigidez de los sellos.
3. Acompaña cada nuevo parche con un efecto corto de papel rasgado y tampón de tinta.

## Crédito

Adaptación original inspirada en el estilo `comic-history` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
