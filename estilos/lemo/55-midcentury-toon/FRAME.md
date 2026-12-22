---
version: 1
name: Lemo Opuscar 55 · Dibujo plano años 50
category: animated
formats: ["16:9", "9:16"]
description: Ilustración plana estilo película educativa de los años 50 con formas atómicas asimétricas, colores mate mostaza, turquesa y coral desplazados ligeramente respecto al trazo negro y tarjetas claras de tres pasos.
avoidFor: Tráileres oscuros de acción, estética futurista cibernética o contenido de lujo nocturno.
colors:
  ground: "#F6EFE2"
  ink: "#262322"
  accent: "#E76F51"
  teal: "#2A9D8F"
  mustard: "#E9C46A"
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
    fontFamily: Fraunces
    fallback: "Georgia, serif"
    weight: 800
    cqw:
      "16:9": 5.47
      "9:16": 8.8
    lineHeight: 1.05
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
    color: teal
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, claim, promise]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: pop
    ms: 180
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 140
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 60
      maxWidthPx: 980
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: center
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
  transitions: [cut, slide]
  zoomOnEmphasis:
    scale: 1.04
    ms: 200
scenes:
  - id: salon-atomico
    kind: object
    when: Al presentar un producto doméstico, una app o un servicio en un entorno amable y cotidiano.
    recipe: Construye un decorado plano años 50 (óvalo mostaza de fondo, muebles con patas cónicas, estrellas atómicas) con relleno de color desplazado 6–10 px respecto al contorno negro y anima el objeto protagonista cumpliendo su tarea.
  - id: guia-tres-pasos
    kind: graphic
    when: Al resumir el funcionamiento o la puesta en marcha en tres pasos inolvidables.
    recipe: Despliega tres figuras distintas (círculo turquesa, triángulo mostaza, rectángulo redondeado coral) con registro litográfico desplazado, número grande dentro y verbo corto debajo (`ENCHUFA`, `PULSA`, `DESCANSA`).
surfaces:
  background: texture
  grain: 0.04
  shadow: none
  radiusPx: 22
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Punteo alegre de pizzicato o vibráfono en cada paso y un timbre cálido al completarse el tercer icono.
banned:
  - Rellenos perfectamente encajados en degradado brillante que borren el registro impreso años 50
  - Más de cuatro colores además del crema de papel y el café oscuro de trazo
  - Pasos explicativos con párrafos largos en lugar de un verbo y una frase corta
  - Perspectiva 3D realista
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

Convertir guías de puesta en marcha, centros de ayuda y demostraciones de uso en pequeñas películas educativas encantadoras inspiradas en la animación plana de los años 50 (estilo UPA). El leve desfase entre las manchas de color mate y el trazo negro aporta calidez artesanal instantánea sin perder ni un ápice de claridad didáctica.

## Cuándo usarlo y límites

Perfecto para guías de configuración, centros de ayuda, tutoriales de electrodomésticos, onboarding de apps amables y videos explicativos familiares. Evítalo en campañas de tecnología agresiva o en narrativas oscuras de suspense.

## Paleta, tipografía y superficies

- **Paleta mid-century mate:** papel crema cálido `#F6EFE2`, tinta café oscuro `#262322` (más cálida que el negro puro), turquesa `#2A9D8F`, mostaza `#E9C46A` y coral terracota `#E76F51`.
- **Registro litográfico desplazado:** desplaza cada relleno de color entre `6` y `10 px` respecto a su contorno de tinta (`3–3,5 px`) y remata con grano de papel fino (`0,04`).
- **Tipografía:** `Fraunces` negrita (`5,47 cqw` en 16:9) para titulares y números de paso con sabor retro, junto a `Space Grotesk` para instrucciones breves y `JetBrains Mono` en el sello de guía.

## Composición, movimiento y transiciones

- **Motivos atómicos:** estrellas de 8 puntas, elipses inclinadas y patas cónicas sitúan la época al instante sin recargar el cuadro.
- **Animación limpia y amable:** desplazamientos suaves (`inOutCubic`) en el entorno y entrada escalonada con rebote ligero (`outBack`) en los tres pasos finales.
- **Un verbo por paso:** cada bloque del cierre condensa la acción en una sola palabra en caja alta (`ENCHUFA`, `PULSA`, `DESCANSA`) más una línea de apoyo de 5 palabras como máximo.

## Ejemplos concretos del estilo

- **Puesta en marcha de robot doméstico:** salón atómico donde «Nora» limpia el suelo de izquierda a derecha, seguido de la tarjeta `TRES PASOS SENCILLOS` con círculo, triángulo y rectángulo en registro desplazado.
- **Ayuda de aplicación financiera familiar:** sobre crema mate, tres tarjetas numeradas (`01 CONECTA`, `02 ORGANIZA`, `03 AHORRA`) explicando el uso diario en 20 segundos.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** salón panorámico con título a la izquierda y mueble/robot a la derecha; los 3 pasos finales se alinean en fila horizontal.
- **En 9:16:** coloca el título arriba (`8,8 cqw`), el salón en la mitad central y transforma la tarjeta de 3 pasos en una columna vertical espaciada (círculo, triángulo y rectángulo a la izquierda con su verbo y descripción a la derecha) por encima de los `410 px` inferiores.

## Cómo aplicarlo en producción

1. Aplica el mismo vector de desfase litográfico (`dx = -8 px, dy = +6 px`) a todas las formas de color de la pieza para que parezca una serigrafía coherente.
2. Mantén los fondos muy despejados (`60 %` crema libre) y usa las estrellas atómicas solo en esquinas opuestas como contrapeso.
3. Cierra siempre con un resumen de tres pasos accionables que el espectador recuerde sin esfuerzo.

## Crédito

Adaptación original inspirada en el estilo `midcentury-toon` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
