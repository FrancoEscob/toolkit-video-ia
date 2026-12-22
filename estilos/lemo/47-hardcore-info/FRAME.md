---
version: 1
name: Lemo Opuscar 47 · Corte técnico en línea
category: animated
formats: ["16:9", "9:16"]
description: Dibujo de sección longitudinal en tinta fina sobre papel marfil con rayado de corte, lupa de aumento circular y flechas de fenómeno físico (calor, señal o presión) para explicar cómo funciona algo por dentro.
avoidFor: Piezas promocionales ligeras sin fundamento técnico o contenido de entretenimiento puro.
colors:
  ground: "#F7F5F0"
  ink: "#1A1D21"
  accent: "#EA580C"
  vacuum: "#0F766E"
  muted: "#4B5563"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.03
      "9:16": 3.6
    lineHeight: 1.25
    color: muted
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.31
      "9:16": 8.6
    lineHeight: 1.04
    tracking: -0.02
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.17
      "9:16": 2.2
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: vacuum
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
    ms: 200
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 140
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 60
      maxWidthPx: 740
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
    avgShotSec: 2.7
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [zoom, cut, mask]
  zoomOnEmphasis:
    scale: 1.06
    ms: 240
scenes:
  - id: seccion-completa
    kind: graphic
    when: Al abrir un objeto por la mitad para ubicar cada capa física.
    recipe: Dibuja la sección longitudinal en tinta negra con grosores jerárquicos sobre papel marfil, señala tres capas clave con líneas horizontales derechas y anima el fenómeno (calor, señal o fluido) dentro del corte.
  - id: lupa-mecanismo
    kind: graphic
    when: Al explicar el detalle microscópico o estructural que resuelve el problema.
    recipe: Despliega un círculo de lupa con borde grueso negro a la derecha mostrando las paredes rayadas a 45 grados, la barrera funcional resaltada en naranja y una barra de resultado medible a la izquierda.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Sonido sutil de trazo técnico al aparecer las llamadas y un pulso limpio al activar la lupa de aumento.
banned:
  - Sombreado realista o texturas metálicas 3D sobre el dibujo de línea
  - Omitir el rayado diagonal de sección en las paredes cortadas
  - Usar más de dos colores semánticos para los fenómenos físicos
  - Recargar la lupa con más de cuatro etiquetas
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

Abrir un objeto cotidiano por la mitad con el rigor de una lámina de divulgación científica: líneas claras, rayado diagonal donde la sierra corta el material y una lupa circular que amplía justo el milímetro donde ocurre la física real.

## Cuándo usarlo y límites

Ideal para vídeos de divulgación científica, explicación de ingeniería de producto, física aplicada, eficiencia energética y periodismo técnico visual. Evítalo en anuncios impulsivos de estilo de vida o narrativas donde no haya un mecanismo físico que cortar y observar.

## Paleta, tipografía y superficies

- **Lámina marfil:** papel `#F7F5F0` con marco editorial fino (`1,5 px`) y tinta grafito `#1A1D21` para todo el trazado estructural.
- **Dos tintas físicas:** naranja señal `#EA580C` para la energía activa (calor, radiación, corriente) y turquesa sobrio `#0F766E` para la barrera o medio pasivo (vacío, aislante, sellado).
- **Tipografía:** `Space Grotesk` (`5,31 cqw` en 16:9) para titulares contundentes con cifra y `JetBrains Mono` en cotas y llamadas (`A—A`, `×8`, `0 Pa`).

## Composición, movimiento y transiciones

- **Del todo al milímetro:** plano 1 enseña la sección entera para dar contexto espacial; plano 2 entra en lupa circular (`×8`) sobre la interfaz crítica para probar el porqué con una cifra y una barra comparativa.
- **Flechas vivas:** el fenómeno físico se mueve suavemente (ondas rebotando, presión desviándose) mientras la estructura permanece sólida e inmóvil.
- **Rayado técnico real:** todas las paredes sólidas cortadas llevan rayado oblicuo uniforme a `45°` para distinguirlas inmediatamente de las cámaras huecas.

## Ejemplos concretos del estilo

- **Aislamiento de un termo al vacío:** corte longitudinal mostrando doble pared y lupa `×8` donde las flechas de calor naranja rebotan en el espejo de cobre (`−94 % fuga de calor`).
- **Acústica de una ventana de doble acristalamiento:** corte transversal del marco y cámara de argón amortiguando las ondas sonoras con medidor de decibelios a la izquierda.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** texto y barra de resultado ocupan la columna izquierda; la sección o la lupa circular ocupan los dos tercios derechos.
- **En 9:16:** coloca el titular arriba (`8,6 cqw`), centra la sección vertical o la lupa circular en la parte media (`R = 290 px` en `1080×1920`) y coloca la barra de resultado inmediatamente por encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Usa siempre dos grosores de línea negra: `3 px` para bordes cortados y lupa, `1,2–1,6 px` para rayado interior y llamadas.
2. Deja que las flechas del fenómeno físico sean el único elemento en movimiento continuo del plano para que el espectador comprenda el efecto en dos segundos.
3. Remata la escena de lupa con una cifra verificable o una barra comparativa simple (`84 °C → 79 °C`).

## Crédito

Adaptación original inspirada en el estilo `hardcore-info` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
