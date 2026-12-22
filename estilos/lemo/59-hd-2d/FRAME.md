---
version: 1
name: Lemo Opuscar 59 · Píxel art 2.5D con luz
category: animated
formats: ["16:9", "9:16"]
description: "Diorama 2.5D que combina sprites y arquitectura pixelada nítida en el plano medio con iluminación volumétrica cálida (bloom), partículas flotantes y desenfoque de profundidad tilt-shift en primer plano y horizonte."
avoidFor: Infografías técnicas planas, anuncios de oferta rápida en fondo claro o tutoriales de oficina.
colors:
  ground: "#080E1E"
  ink: "#FFFFFF"
  accent: "#FDE68A"
  amber: "#FBBF24"
  crimson: "#B91C1C"
  slate: "#162032"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.19
      "9:16": 3.8
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Cinzel
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 5.31
      "9:16": 8.4
    lineHeight: 1.08
    tracking: 0.04
    upper: true
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.56
      "9:16": 2.5
    lineHeight: 1.2
    tracking: 0.06
    upper: true
    color: amber
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 280
  emphasis:
    triggers: [name, promise, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 320
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: line
    alignTo: group-onset
  exit:
    kind: fade
    ms: 200
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 920
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.4
    jumpCuts: none
    maxSilenceMs: 320
  "9:16":
    avgShotSec: 2.8
    jumpCuts: none
    maxSilenceMs: 260
motion:
  transitions: [fade, match]
  zoomOnEmphasis:
    scale: 1.04
    ms: 300
scenes:
  - id: travesia-diorama
    kind: fullscreen
    when: Al acompañar a un personaje en un recorrido atmosférico por bosque, puente o sendero.
    recipe: Coloca siluetas de fondo y primer plano desenfocadas (`blur 5–8 px`), deja el plano medio nítido con sprite pixelado portando una fuente de luz cálida y aplica un halo aditivo (`lighter`) más motas doradas flotantes.
  - id: faro-volumetrico
    kind: fullscreen
    when: Al culminar el relato con un hito arquitectónico iluminado y el título principal en serif.
    recipe: Construye la torre o monumento en bloques pixelados nítidos a la derecha, barre el encuadre con un haz de luz volumétrico dorado y sitúa el título en `Cinzel` a la izquierda sobre la noche azul.
surfaces:
  background: gradient
  grain: 0
  shadow: cast
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: full
  lufs: -14
  sfx: subtle
  sfxRule: Brisa nocturna suave, pasos sobre piedra sincronizados con el sprite y un acorde orquestal cálido al encenderse el faro.
banned:
  - Reproducir personajes, escenarios o marcas de juegos 2.5D comerciales existentes
  - Aplicar blur al plano medio donde camina el sprite (solo fondo y primer plano llevan desenfoque)
  - Iluminación plana sin contraste entre sombra azul fría y foco dorado cálido
  - Tipografía pixelada gruesa compitiendo con el titular cinematográfico en serif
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

Unir dos mundos que parecen opuestos —la nitidez nostálgica del píxel art y la iluminación cinematográfica moderna de un diorama en miniatura— para contar relatos épicos, fantásticos o de marca con alma artesanal. La clave visual está en el contraste: noche azul fría frente a luz cálida dorada, y plano medio nítido rodeado de desenfoque `tilt-shift`.

## Cuándo usarlo y límites

Brilla en tráileres de videojuegos, relatos de marca narrativos, lanzamientos editoriales de fantasía, capítulos de pódcast de historia y piezas donde la atmósfera emociona más que el dato duro. Evítalo en tutoriales prácticos de software o presentaciones de ventas rápidas.

## Paleta, tipografía y superficies

- **Contraste térmico:** atmósfera nocturna en azul abisal `#080E1E` y `#152542` cortada por luz de farol y haces volumétricos en dorado `#FDE68A` y ámbar `#FBBF24` mezclados en modo aditivo (`lighter`).
- **Profundidad en tres planos:** horizonte boscoso con `blur(5 px)`, plano medio 100 % nítido en bloques pixelados enteros (`6–8 px`), y siluetas oscuras en primer plano con `blur(8 px)`.
- **Tipografía:** `Cinzel` en mayúsculas elegantes (`5,31 cqw` en 16:9) para el título cinematográfico, `Space Grotesk` para subtítulos sobrios y `JetBrains Mono` en la etiqueta superior.

## Composición, movimiento y transiciones

- **Luz que cuenta la historia:** la fuente cálida (farol, hoguera, faro) no es decorativa: ilumina el camino del personaje y guía el ojo hacia el siguiente destino.
- **Paralaje lento y solemne:** el fondo se desplaza a una fracción (`15 %`) de la velocidad del personaje; las partículas bokeh doradas suben despacio creando sensación de escala miniatura.
- **Transiciones:** fundido encadenado suave o match de luz (del farol en mano al faro en el acantilado).

## Ejemplos concretos del estilo

- **Relato de marca sobre propósito:** una portadora pixelada recorre un bosque en penumbra con su farol cálido y al final enciende el faro del acantilado cuyo haz ilumina el nombre del proyecto.
- **Tráiler de libro o juego indie:** tres biomas breves en diorama 2.5D (bosque, puente de piedra, torre costera) unidos por motas doradas continuas.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** recorrido horizontal de izquierda a derecha en el plano 1; en el plano 2, título en la mitad izquierda y faro con haz hacia la izquierda en la mitad derecha.
- **En 9:16:** encuadra al personaje subiendo o caminando en el tercio medio con árboles desenfocados arriba y abajo, coloca el faro alto ocupando los dos tercios derechos y centra el título `Cinzel` arriba (`8,4 cqw`), dejando libres los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Mantén siempre nítidos los bordes de los bloques pixelados del plano medio y reserva `ctx.filter = "blur(...)"` exclusivamente para el fondo lejano y las siluetas del primer plano.
2. Usa composición aditiva (`lighter`) con gradientes radiales muy suaves para el bloom del farol y el haz del faro.
3. Combina música de piano o cuerda pausada con sonido ambiental de viento o mar.

## Crédito

Adaptación original inspirada en el estilo `hd-2d` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
