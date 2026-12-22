---
version: 1
name: Lemo Opuscar 40 · Geometría Bauhaus
category: animated
formats: ["16:9", "9:16"]
description: Círculo rojo, triángulo amarillo y cuadrado azul cobalto sobre papel cálido y ejes negros para explicar principios matemáticos, finanzas, proporciones y sistemas con claridad constructivista.
avoidFor: Contenido fotográfico, testimonios a cámara o narrativas que necesiten detalle ilustrativo orgánico.
colors:
  ground: "#F3ECE0"
  ink: "#141414"
  accent: "#D93829"
  yellow: "#EAB308"
  cobalt: "#1D4ED8"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Futura, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.66
      "9:16": 4.4
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Futura, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 6.88
      "9:16": 10.2
    lineHeight: 1.0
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
    tracking: 0.05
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
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 220
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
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
      bottomPx: 420
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 180
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 150
motion:
  transitions: [cut, mask, slide]
  zoomOnEmphasis:
    scale: 1.05
    ms: 180
scenes:
  - id: duplicacion
    kind: graphic
    when: Al demostrar multiplicación, crecimiento por etapas o descomposición de un sistema.
    recipe: Traza un eje horizontal negro y despliega etapas de formas primarias (`×1`, `×2`, `×4`, `×8`) entrando con rebote breve (`outBack`) de izquierda a derecha, con la cifra debajo de cada columna.
  - id: comparativa-partida
    kind: split
    when: Al oponer dos mecanismos (por ejemplo lineal frente a compuesto o antes frente a después).
    recipe: Divide la pantalla exactamente por la mitad entre papel claro (izquierda, barras azules) y negro sólido (derecha, barras rojas con la última rematada en amarillo) y coloca la cifra gigante debajo de cada gráfico.
  - id: cartel-cierre
    kind: text
    when: Al cerrar una idea o abrir un capítulo con sello geométrico memorable.
    recipe: Compón un tótem constructivo con barra azul vertical, triángulo amarillo apoyado en la base, círculo rojo y barra negra de anclaje junto al titular en caja alta y las tres muestras de color primario.
surfaces:
  background: solid
  grain: 0.03
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Golpes de madera o percusión geométrica seca cada vez que una forma se duplica o sube una barra; silencio en el remate.
banned:
  - Colores secundarios pastel o degradados suaves
  - Ilustraciones figurativas detalladas o iconos complejos
  - Bordes redondeados en bloques o barras
  - Más de tres figuras geométricas básicas por idea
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

Convertir conceptos abstractos —interés compuesto, efecto red, escalado, equilibrio de cartera— en relaciones físicas imposibles de malinterpretar usando solo tres formas (círculo, triángulo, cuadrado) y tres primarios puros sobre papel cálido. La forma *es* el argumento.

## Cuándo usarlo y límites

Sobresale en piezas educativas de economía, finanzas, estrategia empresarial, ciencia divulgativa y separadores de capítulos. No es adecuado si necesitas enseñar un producto real, una interfaz detallada o retratos humanos.

## Paleta, tipografía y superficies

- **Primarios Bauhaus:** rojo bermellón `#D93829`, amarillo cadmio `#EAB308` y azul cobalto `#1D4ED8`, anclados por tinta negra `#141414` sobre papel crema `#F3ECE0`.
- **Geometría pura:** líneas rectas, ángulos exactos de `90°` y `45°`, círculos perfectos, cero radio de esquina y cero sombras. Grano de papel leve (`0,03`).
- **Tipografía:** geométrica rotunda (`Space Grotesk` o `Futura`) en pesos `500` y `700`, acompañada de `JetBrains Mono` para etiquetas y factores multiplicadores.

## Composición, movimiento y transiciones

- **Lógica constructiva:** las barras crecen desde la línea base, los círculos escalan desde su centro y las divisiones de pantalla se deslizan como paneles de madera pintada (`outExpo`, `450–900 ms`).
- **Contraste binario:** la mitad clara frente a la mitad negra hace obvia la diferencia entre dos modelos sin necesidad de explicar con párrafos largos.
- **Disciplina de color:** cada color tiene un papel fijo dentro del video (por ejemplo azul = lineal/base, rojo = compuesto/crecimiento, amarillo = punto de inflexión).

## Ejemplos concretos del estilo

- **Explicación de interés compuesto:** un círculo rojo se multiplica en `1 → 2 → 4 → 8`, luego pantalla partida comparando `6,02×` lineal en azul contra `128×` compuesto en rojo y amarillo.
- **Principio de Pareto (80/20):** una cuadrícula de 10 bloques donde 2 cuadrados amarillos generan el área de un gran círculo rojo mientras 8 cuadrados azules apenas avanzan.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** las 4 etapas de duplicación se despliegan en horizontal sobre un único eje y la comparativa divide el lienzo en izquierda (claro) y derecha (negro).
- **En 9:16:** apila las etapas en una matriz `2×2` o en columna descendente, divide la comparativa horizontalmente (mitad superior clara, mitad inferior negra sobre el margen seguro) y coloca el tótem geométrico del cierre arriba del titular (`10,2 cqw`).

## Cómo aplicarlo en producción

1. Asigna un significado constante a rojo, amarillo y azul antes de montar la primera escena y no lo cambies a mitad del video.
2. Mantén los números grandes (`6,88 cqw` en 16:9) y limita las frases de apoyo a una sola línea por bloque.
3. Usa cortes limpios al compás entre el desarrollo, la comparativa y el cartel final.

## Crédito

Adaptación original inspirada en el estilo `bauhaus-shapes` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
