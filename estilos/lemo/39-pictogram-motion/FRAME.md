---
version: 1
name: Lemo Opuscar 39 · Pictogramas en movimiento
category: animated
formats: ["16:9", "9:16"]
description: Objetos cotidianos, transporte, clima y señalética ciudadana convertidos en pictogramas geométricos limpios que se mueven al golpe exacto del compás. Narrativa visual clara y universal para ciudad, marca y explicaciones.
avoidFor: Retratos realistas, cine atmosférico oscuro o explicaciones que dependan de fotografía documental.
colors:
  ground: "#F5F2EA"
  ink: "#181C24"
  accent: "#F2B705"
  transit: "#2563EB"
  night: "#1D2430"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.5
      "9:16": 4.4
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 6.09
      "9:16": 9.2
    lineHeight: 1.02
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
    color: accent
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, claim, contrast]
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
      bottomPx: 76
      maxWidthPx: 1020
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 160
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 140
motion:
  transitions: [cut, slide, mask]
  zoomOnEmphasis:
    scale: 1.06
    ms: 140
scenes:
  - id: escena-urbana
    kind: graphic
    when: Al presentar un suceso cotidiano con transporte, edificios o señalética.
    recipe: Sitúa una barra de cabecera tipo estación arriba, una línea de suelo continua y pictogramas de trazos gruesos (vehículo, señal, objeto protagonista) que entran, paran y salen en tiempos exactos del compás.
  - id: catalogo-casillas
    kind: split
    when: Al comparar estados, objetos o pasos en paralelo.
    recipe: Organiza hasta cuatro tarjetas geométricas uniformes con un icono centrado por casilla; destaca únicamente la casilla protagonista invirtiendo su fondo a tinta oscura y su icono a amarillo señal.
  - id: patron-multiplicado
    kind: fullscreen
    when: Al pasar de un caso individual a escala colectiva o cierre estadístico.
    recipe: Cambia a fondo pizarra nocturno y multiplica el pictograma héroe en una matriz sincronizada (5×2 en 16:9 o 3×4 en 9:16) que se despliega en ola, con una banda inferior sólida para la cifra y el titular.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 18
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: full
  lufs: -14
  sfx: punchy
  sfxRule: Claps, ticks de señalética y pops cortos cuantizados a negra o corchea (120 BPM) en cada aparición de icono.
banned:
  - Iconos con diferentes grosores de trazo o mezclados de librerías incompatibles
  - Texturas fotográficas, sombras realistas o volumen 3D
  - Más de cuatro pictogramas distintos a la vez antes del cierre en patrón
  - Movimientos flotantes sin anclaje al pulso rítmico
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

Contar historias urbanas, de servicio o de producto con la claridad inmediata de la señalética de aeropuerto y el dinamismo de una partitura visual. Un solo objeto en color señal guía la mirada de principio a fin y transforma una situación cotidiana en una metáfora colectiva.

## Cuándo usarlo y límites

Excelente para campañas de servicios públicos, movilidad, sostenibilidad, identidades de evento, vídeos explicativos sin rostro humano y resúmenes de impacto. Evítalo cuando el relato exija emociones faciales sutiles o demostraciones reales de interfaz de software.

## Paleta, tipografía y superficies

- **Paleta de señalización:** lienzo crema mate `#F5F2EA`, tinta carbón `#181C24`, amarillo señal `#F2B705` para el elemento protagonista, azul transporte `#2563EB` para apoyo y pizarra nocturna `#1D2430` cuando cambia el clima o llega el clímax.
- **Geometría coherente:** todos los pictogramas comparten radio de esquina, grosor de trazo y proporción simplificada, sin texturas ni sombras proyectadas.
- **Tipografía:** `Space Grotesk` en pesos `500` y `700` con lectura limpia y `JetBrains Mono` en la cabecera para horarios, números de línea o métricas.

## Composición, movimiento y transiciones

- **Cuantización al compás:** elige un pulso fijo (por ejemplo `120 BPM`, un golpe cada `0,5 s`) y ancla cada detención de vehículo, rebote de icono (`outBack`) o cambio de escena a ese pulso.
- **Contraste uno frente a muchos:** presenta primero al protagonista aislado en su color amarillo señal y reserva la multiplicación en retícula para el último plano.
- **Transiciones:** corte directo al pulso o barrido limpio de señalética siguiendo la dirección del desplazamiento.

## Ejemplos concretos del estilo

- **Historia de movilidad ciudadana:** un billete amarillo olvidado pasa por autobús, taquilla y panel de horarios hasta multiplicarse en 200 trayectos diarios al cierre.
- **Resumen anual de servicio:** cuatro casillas de icono (envíos, bicicletas, reciclaje, ahorro) que culminan en una cuadrícula rítmica con la cifra total en banda inferior.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** barra de estación de lado a lado, 4 casillas en fila horizontal y matriz de cierre en 5 columnas × 2 filas con banda inferior de texto (`6,09 cqw`).
- **En 9:16:** convierte la fila de 4 casillas en cuadrícula `2×2` con el indicador superior centrado, usa una matriz de cierre `3×4` en la mitad superior y sube la banda de cierre por encima de los `410 px` inferiores con titular en dos líneas (`9,2 cqw`).

## Cómo aplicarlo en producción

1. Diseña la familia completa de pictogramas sobre una misma cuadrícula base (`24×24` o `32×32`) antes de animar.
2. Marca el BPM de la pista musical y coloca los keyframes de entrada exactamente sobre la rejilla rítmica.
3. Reserva el amarillo `#F2B705` exclusivamente para el hilo conductor para que el espectador lo identifique al instante en miniatura.

## Crédito

Adaptación original inspirada en el estilo `pictogram-motion` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
