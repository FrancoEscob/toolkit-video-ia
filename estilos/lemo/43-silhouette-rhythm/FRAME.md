---
version: 1
name: Lemo Opuscar 43 · Siluetas con ritmo
category: animated
formats: ["16:9", "9:16"]
description: Siluetas negras recortadas a contraluz sobre degradados cálidos de atardecer y reflejos en el agua, coreografiadas al pulso musical con ondas expansivas y sincronía grupal.
avoidFor: Demostraciones técnicas de producto, pantallas de software o mensajes que requieran detalle facial.
colors:
  ground: "#EA580C"
  ink: "#0E0D12"
  accent: "#FFF3C4"
  amber: "#FBBF24"
  crimson: "#B91C1C"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.5
      "9:16": 4.2
    lineHeight: 1.2
    color: accent
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 6.56
      "9:16": 9.4
    lineHeight: 1.02
    tracking: -0.02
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
    tracking: 0.05
    upper: true
    color: ground
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 280
  emphasis:
    triggers: [claim, contrast, promise]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, scale]
  entrance:
    kind: rise
    ms: 240
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 160
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 52
      maxWidthPx: 1080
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
    maxSilenceMs: 300
  "9:16":
    avgShotSec: 2.6
    jumpCuts: none
    maxSilenceMs: 240
motion:
  transitions: [cut, match, fade]
  zoomOnEmphasis:
    scale: 1.04
    ms: 260
scenes:
  - id: contratiempo
    kind: graphic
    when: Al presentar un grupo sincronizado frente a un individuo o elemento fuera de fase.
    recipe: Coloca el horizonte en el 64 % de altura con cielo degradado carmesí-ámbar y agua reflectante; anima al grupo de siluetas negras exactamente en fase sobre el pulso y desfasa al protagonista medio compás (`π rad`).
  - id: sincronia-vuelo
    kind: fullscreen
    when: Al resolver el conflicto visual con el grupo unido en movimiento ascendente.
    recipe: Propaga ondas concéntricas luminosas por el agua hasta igualar la fase de todas las siluetas y lanza el desplazamiento diagonal frente al disco solar, reservando una franja negra de primer plano abajo para el titular.
surfaces:
  background: gradient
  grain: 0.035
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: full
  lufs: -14
  sfx: subtle
  sfxRule: Percusión orgánica (marimba, palmas o tambor suave) alineada al movimiento del grupo y ondas de agua sutiles al sincronizarse.
banned:
  - Dibujar rasgos faciales o texturas internas dentro de las siluetas negras
  - Fondos fríos grises sin luminosidad de contraluz
  - Desincronizar el movimiento de las siluetas respecto al compás musical
  - Colocar texto oscuro sobre las zonas bajas en sombra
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

Narrar ritmo, pertenencia y coordinación mediante el recurso más expresivo del cine gráfico: siluetas puras recortadas contra un cielo encendido. Sin rasgos internos ni distracciones, cualquier desfase de medio tiempo se lee al instante y el momento en que todo entra en compás emociona de forma inmediata.

## Cuándo usarlo y límites

Perfecto para videos musicales, campañas deportivas y de equipo, aperturas de festivales culturales, piezas de naturaleza y relatos sobre sincronía colectiva. No conviene cuando el espectador necesita leer interfaces, ver expresiones de rostros o inspeccionar detalles de un producto.

## Paleta, tipografía y superficies

- **Contraluz cálido:** degradado vertical de cielo del carmesí `#B91C1C` al naranja `#EA580C` y ámbar `#FBBF24` con disco solar en crema luminoso `#FFF3C4`, reflejado en el tercio inferior del agua.
- **Siluetas absolutas:** negro tinta `#0E0D12` para figuras, horizonte lejano y franja de vegetación en primer plano que actúa como soporte limpio para el texto.
- **Tipografía:** `Space Grotesk` en crema solar `#FFF3C4` sobre la base oscura (`6,56 cqw` en 16:9) con etiqueta en naranja coral (`JetBrains Mono`) para contraste impecable.

## Composición, movimiento y transiciones

- **Coreografía de fase:** fija un ciclo sinusoidal limpio ligado a los BPM de la pista (`phase = t * π * 3`). El contraste narrativo nace de desfasar una figura y acercarla progresivamente a la fase común.
- **Reflejos y ondas:** las elipses expansivas en el agua hacen visible el pulso musical incluso cuando el video se reproduce en silencio.
- **Transiciones:** corte limpio o encadenado manteniendo la línea de horizonte constante para que la mirada nunca pierda el plano de apoyo.

## Ejemplos concretos del estilo

- **Campaña de equipo deportivo:** cinco remeros o corredores en silueta contra el amanecer; uno pierde el ritmo y lo recupera al seguir las ondas del agua antes de acelerar juntos.
- **Apertura de festival musical:** bandada de aves zancudas moviéndose al compás hasta levantar el vuelo frente al sol con el nombre y las fechas del festival en la franja inferior.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** despliega hasta 5 siluetas en línea horizontal sobre el horizonte al `64 %` de altura, dejando amplitud lateral para el vuelo diagonal.
- **En 9:16:** sube el disco solar al tercio superior, reduce el grupo a 3 siluetas escalonadas en profundidad para no apretarlas en horizontal y coloca la banda oscura del titular por encima de los `410 px` seguros inferiores (`9,4 cqw`).

## Cómo aplicarlo en producción

1. Comprueba siempre la lectura de cada silueta en blanco y negro puro: si el perfil no se reconoce sin relleno, simplifica la postura.
2. Anima las ondas del agua y las oscilaciones corporales a partir de la misma variable de compás para que respiren juntas.
3. Añade un grano suave (`0,035`) para evitar bandas de color en el degradado del cielo al comprimir en H.264.

## Crédito

Adaptación original inspirada en el estilo `silhouette-rhythm` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
