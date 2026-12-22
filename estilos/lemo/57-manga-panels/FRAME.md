---
version: 1
name: Lemo Opuscar 57 · Viñetas de manga
category: animated
formats: ["16:9", "9:16"]
description: Página de cómic en blanco y negro puro con callejones blancos, viñetas en cuña, líneas cinéticas radiales, tramas de puntos (screentone) y onomatopeyas monumentales rompiendo los marcos.
avoidFor: Videos corporativos serenos, presentaciones financieras con tablas densas o piezas que dependan de color de producto.
colors:
  ground: "#FAFAFA"
  ink: "#0D0D10"
  accent: "#0D0D10"
  tone: "#3F3F46"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw:
      "16:9": 2.19
      "9:16": 3.9
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Oswald
    fallback: "Impact, Arial Narrow, sans-serif"
    weight: 800
    cqw:
      "16:9": 6.72
      "9:16": 10.6
    lineHeight: 0.96
    upper: true
    color: ink
  sfx:
    fontFamily: Bangers
    fallback: "Impact, sans-serif"
    weight: 400
    cqw:
      "16:9": 10
      "9:16": 15
    lineHeight: 0.95
    upper: true
    color: ink
captions:
  grouping:
    words: [1, 3]
    breakOnPauseMs: 180
  emphasis:
    triggers: [claim, contrast, number]
    rate: "1/3"
    neverConsecutive: true
    treatment: [scale, highlight-box]
  entrance:
    kind: pop
    ms: 140
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 760
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 840
      align: center
  case: upper
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: aggressive
    maxSilenceMs: 120
  "9:16":
    avgShotSec: 1.7
    jumpCuts: aggressive
    maxSilenceMs: 100
motion:
  transitions: [cut, mask]
  zoomOnEmphasis:
    scale: 1.08
    ms: 140
scenes:
  - id: impacto-unico
    kind: graphic
    when: Al detonar la acción con un único detalle concentrado (disparo de cámara, golpe o señal).
    recipe: Llena todo el marco con líneas cinéticas radiales hacia el objeto central en tinta negra, trama de puntos al fondo, onomatopeya con grueso contorno blanco (`¡CLAC!`) y cartucho rectangular de tiempo abajo a la derecha.
  - id: triptico-cuna
    kind: split
    when: Al fragmentar un mismo segundo en tres micro-acciones rápidas (mirada, paso, despegue).
    recipe: Divide la página en tres viñetas diagonales separadas por callejones blancos de 20 px que aparecen escalonadas cada 250 ms, alternando fondos claros con trama y fondos negros sólidos.
  - id: fractura-climax
    kind: split
    when: Al rematar la secuencia con máxima energía y titular integrado en la página.
    recipe: Parte la página en 4 viñetas de alto contraste con una onomatopeya gigante (`¡ZAS!`) cruzando el callejón central y reserva la viñeta inferior izquierda para el titular en Oswald y el subtítulo breve.
surfaces:
  background: texture
  grain: 0
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: full
  lufs: -13
  sfx: punchy
  sfxRule: Disparos de obturador, cortes de papel y golpes secos sincronizados exactamente con la aparición de cada viñeta y onomatopeya.
banned:
  - Introducir colores saturados o degradados grises suaves en lugar de blanco, negro y trama de puntos
  - Copiar viñetas, personajes o tipografías registradas de mangas comerciales
  - Callejones estrechos que impidan distinguir dónde acaba una viñeta y empieza otra
  - Transiciones con fundido lento que maten la energía del corte seco
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.sfx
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

Trasladar la electricidad rítmica de una doble página de manga al video en movimiento: blanco y negro absolutos, grises construidos solo con tramas de puntos (`screentone`), líneas de velocidad que arrastran la mirada al foco y viñetas que fracturan un solo segundo en varios ángulos sucesivos.

## Cuándo usarlo y límites

Brilla en lanzamientos de producto con carácter, videoclips enérgicos, aperturas deportivas o creativas y relatos cortos donde el tiempo se dilata en un instante decisivo. Evítalo cuando el producto necesite fidelidad cromática real o un tono corporativo calmado.

## Paleta, tipografía y superficies

- **Monocromo radical:** papel blanco `#FAFAFA` y tinta negra `#0D0D10`. Cualquier tono intermedio nace exclusivamente de tramas de puntos regulares (`paso 9–12 px`, radio `2,2–3 px`).
- **Marcos y callejones:** bordes de viñeta en negro grueso (`7–8 px`) y callejones blancos limpios (`18–20 px`) que estructuran la lectura.
- **Tipografía:** `Oswald` extranegrita (`6,72 cqw` en 16:9) para títulos integrados en viñeta, `Bangers` inclinada con contorno blanco de `14–18 px` para onomatopeyas en castellano (`¡CLAC!`, `¡ZAS!`) y `Space Grotesk` para cartuchos breves.

## Composición, movimiento y transiciones

- **Descomposición temporal:** la fuerza del estilo está en convertir un segundo real en tres o cuatro planos consecutivos (enfoque → mirada → pisada → despegue).
- **Speedlines vivas:** regenera el ángulo sutil de las líneas radiales a 8 fps para dar vibración cinética constante sin marear.
- **Ruptura de callejón:** las onomatopeyas grandes sobresalen por encima de los bordes de viñeta para crear profundidad inmediata sin usar 3D.

## Ejemplos concretos del estilo

- **Lanzamiento de cámara o zapatilla:** plano 1 objetivo con líneas radiales y `¡CLAC!`; plano 2 tríptico en cuña (mirada / pisada / vuelo de palomas); plano 3 cuatro viñetas fracturadas con `¡ZAS!` cruzando el centro.
- **Videoclip o reel deportivo:** saque de partido fragmentado en cuatro viñetas escalonadas al compás de la batería.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** aprovecha la anchura para el tríptico en cuña diagonal (3 columnas) y la cuadrícula `2×2` del clímax.
- **En 9:16:** cambia el tríptico vertical por **tres franjas horizontales inclinadas** apiladas de arriba abajo (como una página de manga impresa), coloca el titular en una viñeta superior limpia (`10,6 cqw`) y centra la onomatopeya rompiendo la frontera entre la viñeta 2 y la 3, por encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Resuelve toda la composición en blanco y negro puros; no añadas ni un solo toque de color salvo que el guion lo justifique de forma excepcional.
2. Haz aparecer cada viñeta del tríptico con un desfase de `250 ms` clavado al golpe de percusión.
3. Escribe onomatopeyas naturales en español de España (`¡CLAC!`, `¡ZAS!`, `¡PUM!`) con contorno blanco generoso para que nunca se pierdan sobre tinta negra.

## Crédito

Adaptación original inspirada en el estilo `manga-panels` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
