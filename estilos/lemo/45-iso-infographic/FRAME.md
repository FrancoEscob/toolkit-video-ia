---
version: 1
name: Lemo Opuscar 45 · Infografía isométrica
category: animated
formats: ["16:9", "9:16"]
description: Maqueta isométrica a 30 grados con paleta editorial limpia, módulos conectados por cintas o tuberías y llamadas de datos precisas para explicar cadenas de suministro, procesos e informes anuales.
avoidFor: Vídeos de opinión personal a cámara, tráileres de suspense oscuro o escenas con perspectiva cónica dramática.
colors:
  ground: "#F5F2EB"
  ink: "#1E293B"
  accent: "#C2410C"
  olive: "#4D7C0F"
  gold: "#D97706"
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
      "16:9": 1.41
      "9:16": 2.4
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: accent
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
      bottomPx: 64
      maxWidthPx: 860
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
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 2.8
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [slide, cut, match]
  zoomOnEmphasis:
    scale: 1.05
    ms: 240
scenes:
  - id: origen-flujo
    kind: graphic
    when: Al mostrar el punto de partida de un producto, servicio o materia prima.
    recipe: Construye una plataforma isométrica a 30 grados sobre rejilla tenue con tres caras diferenciadas en luminosidad (superior clara, izquierda media, derecha oscura) y elementos desplazándose en bucle por cinta hacia la siguiente estación.
  - id: transformacion-datos
    kind: graphic
    when: Al pasar a la fase de procesado, logística o resultado medible.
    recipe: Encuadra la estación de transformación con tuberías de flujo, línea de llamada en ángulo recto señalando la cifra crítica y tres métricas verticales en la columna izquierda con barra de color.
surfaces:
  background: grid
  grain: 0
  shadow: none
  radiusPx: 14
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Clics mecánicos suaves al paso de cada lote por la cinta y un pulso breve al desplegarse cada cifra clave.
banned:
  - Mezclar proyección isométrica a 30 grados con perspectiva de fuga en la misma maqueta
  - Colores neón saturados sobre el fondo crema editorial
  - Etiquetas flotando sobre los volúmenes sin línea de llamada clara
  - Más de tres métricas simultáneas en la columna de datos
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

Mostrar un proceso complejo de principio a fin como una maqueta limpia a vista de pájaro. La proyección isométrica estricta a `30°` elimina la distorsión de cámara y permite que el espectador entienda a la vez el espacio físico, el recorrido del material y los números clave.

## Cuándo usarlo y límites

Imbatible para cadenas de suministro, trazabilidad alimentaria, logística, informes anuales de impacto, arquitectura de negocio y explicaciones de procesos paso a paso. Evítalo cuando el protagonista sea un rostro humano o cuando el vídeo requiera cortes ultrarrápidos cada medio segundo.

## Paleta, tipografía y superficies

- **Lienzo editorial:** papel cálido `#F5F2EB` con rejilla isométrica a `30°` en trazo muy tenue (`6 %` de opacidad).
- **Volumen por tres tonos:** cada prisma isométrico usa tres valores del mismo matiz (cara superior luminosa, cara izquierda intermedia, cara derecha sombreada) perfilados con línea fina en pizarra `#1E293B` (`1,4–1,6 px`).
- **Acentos semánticos:** verde oliva `#4D7C0F` para materia prima o producto, terracota `#C2410C` para alertas y llamadas, y oro `#D97706` para energía o fluido.
- **Tipografía:** `Space Grotesk` (`5,31 cqw` en 16:9) y `JetBrains Mono` en llamadas e indicadores numéricos.

## Composición, movimiento y transiciones

- **Flujo continuo:** cajas, botellas o paquetes avanzan a velocidad constante sobre los ejes isométricos `(x, y)` para dar vida al diagrama sin distraer de la voz.
- **Separación texto/maqueta:** reserva el tercio izquierdo al titular y las métricas y los dos tercios derechos a la isla isométrica.
- **Transiciones:** desplazamiento lateral siguiendo el eje de la cinta (`slide`) o corte limpio entre plataformas de la misma altura base.

## Ejemplos concretos del estilo

- **Trazabilidad agroalimentaria:** plataforma 1 muestra el olivar y las cajas viajando a la almazara; plataforma 2 muestra la prensa a `18 °C` y el embotellado con las métricas (`18 °C`, `24 H`, `100 %`).
- **Logística de comercio electrónico:** almacén isométrico con paquetes moviéndose del inventario al empaquetado y a la furgoneta eléctrica en ruta.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** columna editorial izquierda (`x = 64 px`) y maqueta isométrica amplia centrada en `x = 765 px`.
- **En 9:16:** sitúa el titular arriba (`8,6 cqw`), escala la maqueta al `82 %` centrada en el tercio medio y coloca las 3 métricas en una fila horizontal compacta encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Usa siempre la misma función de proyección isométrica (`cos 30°`, `sin 30°`) para todos los bloques, iconos y desplazamientos.
2. Dibuja los volúmenes ordenados de atrás hacia delante (`x + y` creciente) para que los solapes sean siempre limpios.
3. Mantén un máximo de dos líneas de llamada activas por plano para preservar el aire editorial.

## Crédito

Adaptación original inspirada en el estilo `iso-infographic` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
