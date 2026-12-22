---
version: 1
name: Lemo Opuscar 36 · Gráfica suiza en movimiento
category: animated
formats: ["16:9", "9:16"]
description: Tipografía neogrotesca sobre retícula modular estricta, papel cálido, tinta negra y un solo acento bermellón. Todo se alinea con precisión salvo una ruptura deliberada que concentra la atención.
avoidFor: Videos con estilo artesanal, texturas pintadas a mano o grabaciones espontáneas donde la geometría rígida reste naturalidad.
colors:
  ground: "#F2EFE9"
  ink: "#141414"
  accent: "#D62828"
  grid: "#C9C2B6"
  muted: "#5C5852"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw:
      "16:9": 2.97
      "9:16": 4.8
    lineHeight: 1.15
    tracking: -0.01
    color: ink
  emphasis:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 800
    cqw:
      "16:9": 7.19
      "9:16": 10.2
    lineHeight: 0.96
    tracking: -0.03
    upper: true
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    lineHeight: 1.2
    tracking: 0.06
    upper: true
    color: muted
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, claim, contrast]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 260
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: line
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 88
      maxWidthPx: 980
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 880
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
    maxSilenceMs: 140
motion:
  transitions: [cut, mask, slide]
  zoomOnEmphasis:
    scale: 1.04
    ms: 180
scenes:
  - id: reticula
    kind: graphic
    when: Al presentar la tesis, el título o la estructura de un proyecto.
    recipe: Traza primero las líneas finas de la retícula de 6 columnas en 16:9 (4 en 9:16) y deja entrar los titulares desde máscara vertical alineados a la izquierda, contrapesados por un bloque bermellón con cifra o número de módulo.
  - id: bandas-reglas
    kind: split
    when: Al enumerar principios, pasos, beneficios o hitos en orden.
    recipe: Divide el cuadro en una columna izquierda bermellón con el número total y cuatro bandas horizontales a la derecha sobre fondo negro, entrando escalonadas por riel cada 220 ms con su índice monoespaciado.
  - id: ruptura
    kind: text
    when: En el giro argumental, la conclusión o el cierre de impacto.
    recipe: Mantén el cartel recto y ordenado durante medio segundo y cruza una única banda diagonal bermellón inclinada unos 10 grados con la frase clave en mayúsculas; nada más rompe el ángulo en todo el video.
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
  sfxRule: Un clic seco o golpe de máquina de escribir al encajar cada bloque en la retícula; nunca efectos resonantes ni barridos largos.
banned:
  - Sombras difuminadas, degradados o esquinas redondeadas
  - Centrar bloques cuando la retícula dicta alineación a la izquierda
  - Romper el ángulo de más de un elemento por escena
  - Usar más de una familia tipográfica display más allá de la etiqueta monoespaciada
  - Rebotes elásticos o curvas lentas al entrar texto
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

Llevar la disciplina del cartel suizo de posguerra al video editorial moderno: retícula matemática visible, jerarquía asimétrica y claridad inmediata sin decoración sobrante. El ojo entiende qué manda en menos de un segundo porque cada elemento se apoya en una columna real y la única licencia —un corte diagonal o un cambio de polaridad— ocurre una sola vez para sellar la idea principal.

## Cuándo usarlo y límites

Funciona muy bien para identidad de marca, presentaciones de eventos, piezas formativas sobre diseño o negocio, manifiestos de producto y lanzamientos B2B donde la precisión transmite autoridad. Evítalo en vlogs íntimos, reseñas informales o marcas artesanales cuya personalidad dependa de trazos imperfectos y calidez orgánica.

## Paleta, tipografía y superficies

- **Fondo y contraste:** papel cálido `#F2EFE9` como lienzo principal y tinta carbón `#141414` para titulares y filetes. En escenas de lista o contraste se invierte el lienzo a `#141414` con texto en `#F2EFE9`.
- **Acento único:** rojo bermellón `#D62828` reservado a bloques geométricos, numeradores y la palabra o banda que concentra la tensión.
- **Superficie:** cuadrícula de filetes de `1 px` en `#C9C2B6`, grano de papel muy sutil (`0,03`), cero sombras y radio `0 px` en todas las cajas.
- **Tipografía:** `Inter` (o neogrotesca equivalente como Helvetica Neue) con pesos `600` y `800`, interletraje apretado en titulares (`-0.03 em`) y `JetBrains Mono` en cuerpo pequeño para índices de columna, fechas y metadatos.

## Composición, movimiento y transiciones

- **Retícula viva:** dibuja las columnas y filas antes o al compás de la entrada de texto (`outExpo`, `260–450 ms`), como si el cartel se montara sobre una mesa de composición.
- **Entradas por máscara:** las líneas de texto se descubren saliendo de una caja invisible (`clip`), sin desvanecimientos blandos ni rebotes.
- **Transiciones:** corte seco al compás entre polaridades (papel claro ↔ carbón oscuro) y barridos horizontales alineados a la columna exacta del módulo.
- **Regla de la ruptura:** en todo el plano de cierre solo un elemento —por ejemplo una banda diagonal a `-10,5°`— rompe la ortogonalidad; el resto permanece inmóvil sobre la retícula para que el gesto tenga peso.

## Ejemplos concretos del estilo

- **Presentación de metodología:** plano 1 traza las 6 columnas y anuncia «3 fases de arquitectura»; plano 2 pasa a fondo carbón con las tres reglas entrando por riel; plano 3 vuelve al papel crema y cruza la banda diagonal con «SIN RUIDO» y el número de edición.
- **Apertura de congreso o taller:** fechas y sede en `JetBrains Mono` arriba a la derecha, cifra gigante recortada en el bloque rojo y titular apilado a la izquierda en mayúsculas condensadas.

## Adaptación real a 16:9 y 9:16

- **En 16:9 (1280×720 / 1920×1080):** usa 6 columnas × 4 filas con márgenes de `64 px` laterales y `52 px` verticales. El titular principal ocupa las columnas 1–3 (`7,19 cqw`) y el bloque rojo contrapesa las columnas 4–6; en la escena de lista, la columna roja ocupa un tercio izquierdo y las bandas ocupan los dos tercios derechos.
- **En 9:16 (1080×1920):** reduce la retícula a 4 columnas × 6 filas con márgenes laterales de `64 px` y respeta la zona segura inferior (`420 px` libres para la interfaz de Reels). Apila el bloque rojo arriba (`28 %` de altura), el titular en el tercio medio (`10,2 cqw`) y la lista de bandas en vertical sin dividir el ancho en columnas estrechas.

## Cómo aplicarlo en producción

1. Define primero la retícula base en el lienzo y bloquea todas las coordenadas de texto y filetes a múltiplos de columna.
2. Alterna polaridad (claro → oscuro → claro) cada 1,8–2,4 s para sostener el ritmo sin añadir efectos innecesarios.
3. Si incluyes locución, alinea cada revelación por máscara al inicio de frase y mantén la música de cama a `−22 dB` con `−14 LUFS` finales.

## Crédito

Adaptación original inspirada en el estilo `swiss-motion` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
