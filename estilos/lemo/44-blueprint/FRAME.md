---
version: 1
name: Lemo Opuscar 44 · Plano técnico cianotipo
category: animated
formats: ["16:9", "9:16"]
description: Dibujo técnico de ingeniería en blanco y cian sobre azul cianotipo con retícula milimetrada, trazado progresivo CAD, cotas exactas, cajetín y nube de revisión que cobra vida.
avoidFor: Relatos emocionales cálidos, moda o contenido de estilo de vida sin componente técnico ni estructural.
colors:
  ground: "#0E3A6E"
  ink: "#EDF6FF"
  accent: "#67E8F9"
  deep: "#0A2A52"
typography:
  base:
    fontFamily: JetBrains Mono
    fallback: "Menlo, Consolas, monospace"
    weight: 500
    cqw:
      "16:9": 2.03
      "9:16": 3.5
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5
      "9:16": 8.4
    lineHeight: 1.05
    tracking: -0.01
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
    tracking: 0.06
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: typewriter
    ms: 240
    ease: "linear"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 68
      maxWidthPx: 760
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: none
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 2.6
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [cut, mask, match]
  zoomOnEmphasis:
    scale: 1.04
    ms: 220
scenes:
  - id: trazado-alzado
    kind: graphic
    when: Al introducir la máquina, el sistema o la arquitectura del producto.
    recipe: Dibuja primero el marco con cajetín y traza las polilíneas del alzado de forma continua (`stroke-dashoffset`), revelando después el eje de simetría trazo-punto y las cotas en milímetros en cian.
  - id: revision-activa
    kind: graphic
    when: Al explicar cómo funciona la pieza o demostrar una mejora técnica.
    recipe: Separa los subconjuntos sobre guías discontinuas y rodea la zona clave con una nube de revisión técnica en cian que desencadena un efecto visual en el diagrama (flujo, condensación o carga).
surfaces:
  background: grid
  grain: 0.03
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Trazo suave de grafito o plotter durante el dibujo del alzado y un tono breve de confirmación al cerrarse las cotas.
banned:
  - Rellenos fotorrealistas o degradados multicolores sobre el azul cianotipo
  - Eliminar la retícula milimetrada o el cajetín de plano
  - Tipografías manuscritas o decorativas incompatibles con rotulación técnica
  - Sombras proyectadas blandas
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

Transformar cualquier explicación técnica o lanzamiento de hardware en una lámina de oficina técnica viva: líneas blancas trazadas con tiralíneas sobre azul cianotipo, cotas reales en milímetros, ejes de simetría y una nube de revisión que cobra vida para demostrar el principio físico.

## Cuándo usarlo y límites

Sobresale en ingeniería, lanzamientos de hardware, arquitectura, explicaciones de patentes, SaaS técnico de infraestructura y formación científica. Evítalo en productos de alimentación artesanal, bienestar o moda donde el rigor industrial resulte frío.

## Paleta, tipografía y superficies

- **Cianotipo auténtico:** radial muy suave desde azul Prusia `#134785` en el centro hasta `#0A2A52` en las esquinas, con retícula fina cada `24 px` y retícula mayor cada `120 px`.
- **Tinta y acento:** blanco técnico `#EDF6FF` para la geometría estructural y cian luminoso `#67E8F9` únicamente para cotas, ejes trazo-punto, nube de revisión y flujos activos.
- **Tipografía:** `Space Grotesk` en caja alta (`5,0 cqw` en 16:9) para el nombre del aparato y `JetBrains Mono` (`2,03 cqw`) para cotas, escala, cajetín y notas.

## Composición, movimiento y transiciones

- **Jerarquía de grosores:** `2,4 px` para contornos principales, `1,5 px` para aristas interiores y cotas, `1,2 px` en línea trazo-punto para ejes de simetría.
- **Trazado continuo:** las piezas se dibujan recorriendo su perímetro (`2,0 s` con `inOutCubic`) antes de que aparezcan las cotas.
- **Cajetín persistente:** permanece anclado en la esquina inferior derecha en todos los planos como sello de rigor técnico.

## Ejemplos concretos del estilo

- **Lanzamiento de hardware:** alzado del chasis trazándose en vivo con cotas en mm, seguido de nube de revisión destacando el módulo de ventilación con flechas cian de flujo de aire.
- **Arquitectura de sistema:** plano esquemático de servidores y colas dibujado como circuito hidráulico con cajetín de versión (`REV. 04 · PRODUCCIÓN`).

## Adaptación real a 16:9 y 9:16

- **En 16:9:** bloque de título y especificaciones en el tercio izquierdo, plano centrado a la derecha y cajetín en esquina inferior derecha.
- **En 9:16:** coloca el título arriba (`8,4 cqw`), centra el plano técnico en el tercio medio a ancho completo con márgenes de `36 px` y comprime el cajetín a una banda horizontal estrecha justo encima de la zona segura inferior (`410 px`).

## Cómo aplicarlo en producción

1. Mantén el marco doble exterior y la retícula como capas fijas desde el primer fotograma.
2. Dibuja primero el contorno, después los detalles internos y por último las cotas y la nube de revisión para guiar el ojo sin saturarlo.
3. Usa solo blanco y cian; si necesitas marcar un estado activo o un fluido, usa cian semitransparente (`rgba(103,232,249,0.28)`).

## Crédito

Adaptación original inspirada en el estilo `blueprint` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
