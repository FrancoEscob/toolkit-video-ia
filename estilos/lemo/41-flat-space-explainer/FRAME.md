---
version: 1
name: Lemo Opuscar 41 · Zoom de escala plano
category: animated
formats: ["16:9", "9:16"]
description: Ilustración vectorial plana y luminosa que enlaza órdenes de magnitud con un zoom continuo y una mirilla guía, pasando del cosmos a lo cotidiano y al mundo microscópico con barra de escala siempre legible.
avoidFor: Relatos íntimos a cámara, estética fotográfica realista o videos sin relación espacial entre escalas.
colors:
  ground: "#0B192C"
  ink: "#F4F8FB"
  accent: "#F9614F"
  mint: "#38D9A9"
  gold: "#FBBF24"
  ocean: "#133B5C"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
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
      "16:9": 5.78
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
      "16:9": 1.56
      "9:16": 2.6
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: mint
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, claim, contrast]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: rise
    ms: 220
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 140
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 980
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.27
    jumpCuts: none
    maxSilenceMs: 240
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 200
motion:
  transitions: [zoom, mask, match]
  zoomOnEmphasis:
    scale: 1.08
    ms: 260
scenes:
  - id: orbita-mira
    kind: graphic
    when: Al situar la escala mayor (galaxia, planeta, ciudad o infraestructura global).
    recipe: Dibuja el cuerpo mayor en ilustración vectorial plana sin bordes negros y haz que una sonda o lente dispare una línea discontinua coral hacia el punto exacto donde ocurrirá el siguiente zoom.
  - id: transicion-lupa
    kind: graphic
    when: Al bajar varios órdenes de magnitud hacia el objeto o entorno intermedio.
    recipe: Amplía el punto de mira en un encuadre circular rodeado de borde coral y realiza un match-cut por zoom hacia la nueva escala, actualizando la barra inferior de potencia de diez (`10⁷ m` → `10⁻³ m`).
  - id: detalle-micro
    kind: fullscreen
    when: Al revelar el nivel microscópico, molecular o interno donde reside la explicación.
    recipe: Coloca el elemento central (célula, chip, fibra) rodeado de anillos concéntricos sutiles y elementos orbitales lentos, manteniendo la barra de escala fija abajo a la izquierda.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 16
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Un ping agudo al fijar la línea de mira y un barrido suave de aire sincronizado con cada descenso de escala.
banned:
  - Contornos negros gruesos estilo cómic sobre la ilustración plana
  - Saltos de escala sin indicar el orden de magnitud en pantalla
  - Paletas apagadas o sucias sin contraste entre sujeto y fondo
  - Mover la posición de la barra de escala entre planos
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

Hacer comprensibles las distancias y tamaños imposibles de imaginar a simple vista. Un visor geométrico apunta al siguiente destino con una línea discontinua, la cámara se sumerge en ese círculo y una tarjeta fija de escala traduce cada salto a metros o potencias de diez.

## Cuándo usarlo y límites

Ideal para divulgación científica, biología, astronomía, tecnología de semiconductores, ingeniería y clases educativas donde el tamaño relativo explica el fenómeno. Evítalo en historias centradas en diálogo personal o cuando todos los elementos pertenezcan a la misma escala física.

## Paleta, tipografía y superficies

- **Capas de profundidad cromática:** cada orden de magnitud adopta un fondo plano distinto pero armónico —azul cósmico `#0B192C`, océano profundo `#133B5C`, verde abisal `#0F2F38`— para señalar el salto sin perder cohesión.
- **Acentos luminosos:** coral `#F9614F` para la línea de mira y el núcleo activo, menta `#38D9A9` para etiquetas técnicas y membranas, y oro `#FBBF24` para detalles de estrellas o partículas.
- **Tipografía:** `Space Grotesk` limpia en titulares (`5,78 cqw` en 16:9) y `JetBrains Mono` en la tarjeta inferior de escala para que los exponentes (`10⁷ m`, `10⁻⁶ m`) no bailen al cambiar.

## Composición, movimiento y transiciones

- **Continuidad por objetivo:** la línea punteada y el anillo de mira actúan como guía ocular antes de cada zoom, evitando desorientación.
- **Zoom orgánico:** combina empuje lento (`1,0 → 1,3×`) durante la explicación con aceleración en el cierre del plano (`inOutCubic`) hacia el círculo de destino.
- **Ancla persistente:** la tarjeta translúcida de escala permanece en el mismo rincón durante todo el video; solo cambia el número y el subtítulo descriptivo.

## Ejemplos concretos del estilo

- **Cómo funciona un filtro de agua:** de un embalse (`10³ m`) al grifo doméstico (`10⁻¹ m`), a la membrana porosa (`10⁻⁴ m`) y al atrapado de bacterias (`10⁻⁶ m`).
- **Viaje dentro de un microchip:** de un centro de datos a la placa, al encapsulado y a una puerta lógica nanométrica.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** coloca el titular a la izquierda, el objeto principal en los dos tercios derechos y la barra de escala en la esquina inferior izquierda.
- **En 9:16:** sitúa el titular arriba (`8,8 cqw`), el planeta o célula centrado en el tercio medio, la sonda apuntando desde la parte superior izquierda y la barra de escala compacta justo por encima de los `410 px` seguros de Reels.

## Cómo aplicarlo en producción

1. Define la escalera completa de tamaños antes de dibujar (mínimo tres escalones separados por varios órdenes de magnitud).
2. Usa formas vectoriales puras con esquinas redondeadas y sin trazo negro; separa planos por luminosidad y saturación.
3. Mantén el indicador numérico de escala actualizado exactamente en el fotograma donde se completa cada inmersión.

## Crédito

Adaptación original inspirada en el estilo `flat-space-explainer` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
