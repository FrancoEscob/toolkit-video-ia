---
version: 1
name: Lemo Opuscar 65 · Cine rayado directo
category: animated
formats: ["16:9", "9:16"]
description: "Animación experimental directa sobre emulsión negra de 35 mm con perforaciones laterales visibles y trazos rascados a mano a 12 fps en blanco cálido, cian y ámbar para historias nocturnas, música y paso de lo singular a lo colectivo."
avoidFor: Demostraciones comerciales de producto en fondo blanco, tablas de datos corporativos o vídeos explicativos con mucho texto.
colors:
  ground: "#08080B"
  ink: "#FFF8E7"
  accent: "#67E8F9"
  amber: "#FDBA74"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.03
      "9:16": 3.6
    lineHeight: 1.25
    color: accent
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.31
      "9:16": 8.6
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
      "9:16": 2.5
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: amber
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 280
  emphasis:
    triggers: [claim, contrast, number]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 200
    ease: "linear"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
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
    avgShotSec: 3.3
    jumpCuts: none
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 2.7
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [cut, zoom, match]
  zoomOnEmphasis:
    scale: 1.06
    ms: 220
scenes:
  - id: marca-individual
    kind: graphic
    when: Al seguir a un único organismo, señal o impulso moviéndose en la oscuridad.
    recipe: Dibuja sobre emulsión negra `#08080B` con perforaciones de película avanzando en los bordes; traza el sujeto con doble pasada nerviosa rascada a 12 fps (marfil y cian) dejando una estela de chispas en su trayectoria.
  - id: enjambre-corriente
    kind: fullscreen
    when: Al abrir el plano y revelar que esa marca individual forma parte de un sistema inmenso en movimiento.
    recipe: Aleja el encuadre para multiplicar decenas de marcas rascadas ascendiendo juntas en corriente diagonal, separando abajo una franja oscura con línea rascada cian para el titular y la tesis final.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 6
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: full
  lufs: -14
  sfx: subtle
  sfxRule: Rasgueo fino orgánico, pulsos de cuerda o sintetizador minimalista acompasados a la vibración de 12 fps.
banned:
  - Rellenos sólidos vectoriales pulidos que anulen la vibración manual del rascado
  - Fondos claros o degradados suaves tipo presentación corporativa
  - Interpolar los trazos a 60 fps sin hervido de línea (`line boil`)
  - Más de tres colores luminosos sobre la emulsión negra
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

Rendir homenaje al cine directo artesanal —rascar con aguja sobre emulsión negra de 35 mm para que pase la luz del proyector— y convertirlo en un recurso contemporáneo de alto valor poético. El trazo vibrante a `12 fps` sobre negro absoluto hace que una sola chispa de luz cobre vida y prepara el giro visual cuando el plano se abre a cientos de marcas moviéndose juntas.

## Cuándo usarlo y límites

Extraordinario para relatos sobre fenómenos nocturnos, biología marina, música experimental, ensayos poéticos, ciencia invisible y metáforas de «uno a muchos». Evítalo en guías prácticas, comercio electrónico o piezas que exijan claridad de catálogo diurno.

## Paleta, tipografía y superficies

- **Emulsión negra absoluta:** fondo `#08080B` flanqueado por perforaciones sutiles de película 35 mm desplazándose verticalmente en los márgenes izquierdo y derecho.
- **Trazos de luz rascada:** marfil luminoso `#FFF8E7` como rasgado principal, cian bioluminiscente `#67E8F9` para doble pasada y acentos, y ámbar cálido `#FDBA74` para puntos de energía y etiquetas.
- **Tipografía:** `Space Grotesk` limpia (`5,31 cqw` en 16:9) sobre una banda oscura semitransparente separada por una línea rascada cian para asegurar legibilidad impecable sin romper la estética artesanal.

## Composición, movimiento y transiciones

- **Hervido de línea a 12 fps (`line boil`):** cuantiza la generación de jitter (`±2,2 px` por vértice) a `12 fps`; cada figura vibra con energía táctil incluso cuando se mantiene en posición.
- **Arco de escala «uno → sistema»:** dedica el primer plano a un solo sujeto luminoso ascendiendo y el segundo a un alejamiento que revela toda la corriente colectiva.
- **Perforaciones continuas:** el desplazamiento vertical constante de los agujeros de arrastre en los bordes aporta sensación inmediata de proyección analógica.

## Ejemplos concretos del estilo

- **Migración vertical oceánica:** un pez linterna rascado asciende dejando fotóforos cian y ámbar; al abrir plano se revelan decenas de organismos subiendo juntos (`ASCENSO NOCTURNO`).
- **Red neuronal o señal eléctrica:** un impulso único recorre un filamento rascado en la oscuridad hasta revelar toda una constelación palpitante.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** perforaciones de `28 px` en los bordes izquierdo y derecho, corriente diagonal amplia y franja de titular en la base.
- **En 9:16:** mantén las perforaciones más estrechas (`18 px`) en ambos costados, convierte el recorrido del sujeto en un ascenso vertical limpio que aprovecha toda la altura del formato y coloca la banda de cierre con línea rascada (`8,6 cqw`) justo por encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Dibuja cada forma con al menos dos pasadas superpuestas ligeramente desplazadas (una blanca de `2,6 px` y una cian de `1,4 px`) recalculadas a `12 fps`.
2. Deja al menos un `70 %` del lienzo en negro profundo para que la luz rascada respire con fuerza.
3. Combina el movimiento con texturas sonoras mínimas y deja que el alejamiento al cardumen coincida con la apertura musical.

## Crédito

Adaptación original inspirada en el estilo `scratch-film` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
