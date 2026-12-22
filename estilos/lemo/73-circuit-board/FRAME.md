---
version: 1
name: "Lemo Opuscar 73 · Placa de circuito impreso"
category: animated
formats: ["16:9", "9:16"]
description: "Placa electrónica verde soldadura con pistas de cobre a 45°, vías doradas, serigrafía técnica y pulsos luminosos que recorren sistemas de energía o logística."
avoidFor: "Historias íntimas, retrato personal o contenidos donde las metáforas industriales resulten frías."
colors:
  ground: "#05190F"
  ink: "#F2EEE1"
  accent: "#D9B25B"
  copper: "#B58E3C"
  solderMid: "#2B8158"
  traceGreen: "#4AA977"
  pulseWarm: "#F2B184"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.9
      "9:16": 3.7
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.2
    lineHeight: 1.04
    tracking: -0.02
    color: accent
  silkscreen:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: traceGreen
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 180
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 92
      maxWidthPx: 860
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: tight
    maxSilenceMs: 180
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 160
motion:
  transitions: [zoom, match, cut]
  broll:
    everySec: 6
    maxSec: 3
    kind: [graphic, product, footage]
  zoomOnEmphasis:
    scale: 1.12
    ms: 280
scenes:
  - id: red-troncal
    kind: graphic
    when: Al plantear el mapa completo de un sistema conectado (energía, suministro o pagos).
    recipe: Dibuja pistas de cobre con quiebros estrictos de 45° y 90° sobre máscara verde oscura (#05190F), vías perforadas doradas y serigrafía blanca (#F2EEE1) con tensiones o hitos.
  - id: pulso-corriente
    kind: graphic
    when: Al seguir el viaje de la señal, el dinero o la electricidad entre etapas.
    recipe: Haz viajar paquetes de luz cálida a velocidad constante por el bus principal iluminando sucesivamente el módulo origen, el conversor intermedio y el destino.
  - id: detalle-chip
    kind: object
    when: Al explicar qué pasa dentro del eslabón decisivo o la transformación final.
    recipe: Empuja la cámara suavemente (1,18×) hacia el encapsulado con patillas doradas, enciende su borde en cobre brillante y muestra la magnitud de salida.
surfaces:
  background: grid
  grain: 0.02
  shadow: none
  radiusPx: 8
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Pulso eléctrico grave muy contenido cuando arranca la corriente y un relé limpio al activarse cada integrado.
banned:
  - "Trazar líneas curvas libres en lugar de ángulos electrónicos de 45° y 90°"
  - "Usar verde neón chillón en vez de verde máscara de soldadura profundo"
  - "Acumular decenas de pistas sin jerarquía entre bus principal y ramas secundarias"
  - "Colocar serigrafía encima de las pistas activas donde se cruza con el pulso"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
  - rhythm.16:9.avgShotSec
estimated:
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - typography.silkscreen
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir redes de energía, cadenas de suministro o arquitecturas técnicas en una placa de circuito impreso legible de un vistazo. La geometría estricta a 45° y el recorrido visible de la corriente explican causa y efecto sin necesidad de flechas genéricas.

## Cuándo usarlo y límites

- **Úsalo en:** divulgación energética, cadenas de valor, hardware, redes eléctricas, automatizaciones con varios nodos y esquemas sobre metraje de fábrica o laboratorio.
- **Límites:** limita cada plano a 3 o 4 nodos principales (como Presa → Conversor → Cargador). Más bloques obligan a reducir la serigrafía por debajo de lo legible.

## Composición, movimiento y transiciones

- **Materialidad PCB:** fondo verde esmeralda muy oscuro (`#05190F`) con plano de masa cuadriculado al 8 %, pistas primarias gruesas (`5,5 px`) en cobre dorado (`#B58E3C`) y pistas auxiliares en verde soldadura (`#2B8158`).
- **Energía en movimiento:** los pulsos se renderizan con halo radial cálido (`#FFF9D9` → `#F2B184`) que sigue exactamente la polilínea de la pista principal.
- **Cámara y transición:** movimiento continuo de plano general a acercamiento sobre el integrado protagonista (`1,0× → 1,18×` en `1,3 s`, `easeInOutCubic`), ideal también como capa gráfica sobre grabaciones de instalaciones reales.

## Ejemplos concretos del estilo

1. **Del salto hidroeléctrico al cargador doméstico (6 s, como en la muestra):**
   - `0,0–2,0 s`: plano general del circuito con la central `PRESA U1 (400 kV CA)` activa y primeros pulsos saliendo por el bus principal.
   - `2,0–4,0 s`: los haces atraviesan `CONVERSOR (HVDC · 96 %)` iluminando su marco dorado y la serigrafía `2.080 KM`.
   - `4,0–6,0 s`: empuje suave de cámara sobre `CARGADOR (5 V · 3 A)` mientras se enciende la etiqueta de revisión final.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** el bus corre de izquierda a derecha en tres nodos horizontales; titular superior en 4,5 cqw.
- **En 9:16 (Reels):** rota el flujo a eje vertical (de arriba abajo: origen arriba, conversor en centro, entrega debajo) manteniendo quiebros a 45°, sube el titular a 7,2 cqw y deja libres los 420 px inferiores para subtítulos e interfaz.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases de 2,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#05190F`), `colors.ink` (`#F2EEE1`) y `colors.accent` (`#D9B25B`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `circuit-board` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con circuito y muestra audiovisual propios.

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
