---
version: 1
name: Lemo Opuscar 48 · Mecanismo por colores
category: animated
formats: ["16:9", "9:16"]
description: Diagrama mecánico preciso sobre papel neutro donde cada subsistema de engranajes o piezas se tiñe uno a uno según el flujo de energía, con demostración de fallo sin control y cámara lenta regulada.
avoidFor: Explicaciones sin relación causa-efecto entre piezas móviles ni sistemas de etapas funcionales.
colors:
  ground: "#F6F4EE"
  ink: "#262A30"
  accent: "#DC2626"
  impulse: "#D97706"
  drive: "#2563EB"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.03
      "9:16": 3.6
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.16
      "9:16": 8.4
    lineHeight: 1.04
    tracking: -0.02
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 250
  emphasis:
    triggers: [number, claim, contrast]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: rise
    ms: 200
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 60
      maxWidthPx: 720
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.4
    jumpCuts: none
    maxSilenceMs: 240
  "9:16":
    avgShotSec: 2.8
    jumpCuts: none
    maxSilenceMs: 200
motion:
  transitions: [cut, zoom, match]
  zoomOnEmphasis:
    scale: 1.05
    ms: 220
scenes:
  - id: tenido-sistemas
    kind: graphic
    when: Al desglosar una máquina compleja en 3 subsistemas con funciones distintas.
    recipe: Presenta el tren mecánico en tinta grafito neutra y tiñe secuencialmente cada circuito en su color asignado (ámbar impulso, azul transmisión, carmesí regulación) activando en paralelo su fila en la leyenda izquierda.
  - id: fallo-y-lento
    kind: graphic
    when: Al probar para qué sirve la pieza crítica quitándola y devolviéndola a cámara lenta.
    recipe: Acerca el encuadre al subsistema regulador, libera primero la pieza para mostrar el giro desbocado y activa después el modo cámara lenta (`1/40×`) con avance discreto diente a diente y placa de estado en carmesí.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 8
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: Un zumbido breve cuando el tren queda libre y un tic mecánico seco y espaciado en cada diente liberado en cámara lenta.
banned:
  - Pintar todo el mecanismo con colores arbitrarios sin correspondencia con la leyenda
  - Animar engranajes engranados con relaciones de giro incoherentes o sentidos opuestos equivocados
  - Más de tres colores funcionales simultáneos
  - Sombras 3D realistas que oculten el contacto entre dientes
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

Hacer legible de un vistazo un mecanismo que en realidad parece un laberinto de metal gris. Al arrancar en tinta neutra y teñir cada circuito según la dirección de la energía —impulso, transmisión y regulación—, el espectador entiende no solo qué piezas existen, sino qué pasaría si faltara una.

## Cuándo usarlo y límites

Excelente para explicar relojería, motores, cajas de cambio, sistemas hidráulicos, mecanismos industriales y analogías de arquitectura de sistemas en formación científica. No sirve para contenido de opinión rápida o relatos sin engranaje lógico entre subsistemas.

## Paleta, tipografía y superficies

- **Base neutra:** papel cálido `#F6F4EE` y línea técnica en grafito `#262A30` (`2,4–3,2 px`) antes de teñirse.
- **Código cromático estricto:** ámbar `#D97706` para fuente de energía (resorte/motor), azul acero `#2563EB` para transmisión (engranajes) y carmesí `#DC2626` para el regulador o freno (escape/áncora). Cada subsistema usa su color al `18 %` de opacidad como relleno y al `100 %` en el trazo.
- **Tipografía:** `Space Grotesk` (`5,16 cqw` en 16:9) para titular y leyenda funcional y `JetBrains Mono` en la etiqueta superior de modo (`SIN ESCAPE` / `ESCAPE ACTIVO · 1/40×`).

## Composición, movimiento y transiciones

- **Cinemática real:** los engranajes acoplados giran siempre en sentidos alternos (`+`, `−`, `+`) con velocidades inversamente proporcionales a su número de dientes.
- **Contraste temporal:** nada explica mejor una pieza reguladora que mostrar un segundo de giro desbocado seguido de un paso a cámara lenta discreta diente a diente.
- **Leyenda viva:** los tres bloques de la izquierda permanecen atenuados (`35 %`) y se iluminan al `100 %` en el fotograma exacto en que se tiñe su circuito.

## Ejemplos concretos del estilo

- **Movimiento de reloj mecánico:** barrilete en ámbar, tren de ruedas en azul y rueda de escape con áncora en carmesí; primero gira libre y después entra en `1/40×` marcando un pulso por segundo.
- **Caja de cambios de bicicleta:** platos en ámbar, cadena y desviador en azul, piñón trasero y freno en carmesí cambiando de relación en directo.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** columna izquierda con titular y las tres filas de leyenda (`x = 64 px`), mecanismo completo en los dos tercios derechos.
- **En 9:16:** coloca el titular y la placa de modo arriba (`8,4 cqw`), centra los engranajes en el cuadrado medio (`1080×900 px`) y compacta la leyenda en tres pastillas de color en fila horizontal encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Calcula el número de dientes y la distancia entre centros antes de animar para que los engranajes engranen de verdad.
2. Arranca en tinta neutra durante al menos `0,4 s` y tiñe los circuitos uno cada `0,9 s` siguiendo la cadena física de energía.
3. Añade un cambio de velocidad deliberado (acelerado → cámara lenta) para convertir un diagrama estático en una demostración inolvidable.

## Crédito

Adaptación original inspirada en el estilo `precise-mechanism` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
