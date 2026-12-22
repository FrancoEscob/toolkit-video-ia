---
version: 1
name: "Lemo Opuscar 33 · Plano secuencia grabado"
category: animated
formats: ["16:9", "9:16"]
description: "Travelling ininterrumpido en técnica de scratchboard: líneas blancas esgrafiadas sobre negro mate profundo en paralaje continuo, con mínimos acentos bermellón y oro."
avoidFor: "Montajes publicitarios frenéticos o explicaciones con muchas pantallas distintas."
colors:
  ground: "#15161A"
  mid: "#2A2C33"
  ink: "#EDE5CD"
  accent: "#C4332B"
  gold: "#DFA443"
  muted: "#9A9486"
typography:
  base:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 400
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.22
    color: muted
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 600
    cqw:
      "16:9": 3.91
      "9:16": 6.0
    lineHeight: 1.08
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: gold
captions: null
rhythm:
  "16:9":
    avgShotSec: 3.4
    jumpCuts: none
    maxSilenceMs: 500
  "9:16":
    avgShotSec: 3.0
    jumpCuts: none
    maxSilenceMs: 450
motion:
  transitions: [match]
scenes:
  - id: humedal-esgrafiado
    kind: fullscreen
    when: "En el arranque del travelling continuo presentando el primer ecosistema o tramo."
    recipe: "Sobre tinta negra mate #15161A, la cámara desliza sin cortes a velocidad constante entre juncos esgrafiados en crema #EDE5CD, aves en vuelo y montañas lejanas en paralaje a 0,35×."
  - id: pinar-sol-bermellon
    kind: fullscreen
    when: "Al evolucionar el paisaje hacia el destino sin interrumpir jamás el plano secuencia."
    recipe: "Los juncos ceden paso en continuidad a un bosque de pinos tallados y a un sol bermellón #C4332B con rayos dorados mientras el contador discreto superior cierra el censo."
surfaces:
  background: texture
  grain: 0.14
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Paisaje sonoro natural muy contenido (viento, agua o alas) bajo cuerdas largas; sin golpes."
banned:
  - "Introducir cortes secos que rompan la promesa de plano secuencia único"
  - "Llenar el lienzo de color saturado en lugar de blanco sobre negro con dos acentos mínimos"
  - "Acelerar el paneo hasta provocar estroboscopia en las líneas finas blancas"
  - "Usar cajas blancas brillantes que rompan la inmersión nocturna del scratchboard"
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - rhythm.9:16
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - typography.label
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Hipnotizar con un solo plano secuencia grabado a cuchilla (*scratchboard*). En lugar de cortar entre escenas, el paisaje entero se desplaza de forma ininterrumpida en paralaje mientras la historia evoluciona de un ecosistema o momento a otro, destacando solo dos notas de color —bermellón y oro— sobre un mar de líneas crema talladas en negro mate.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** documentales de fauna y conservación, relatos de viajes largos, paisajes poéticos, evoluciones históricas o ecológicas con contador continuo.
- **Evitar en:** ventas rápidas, tutoriales paso a paso o piezas con mucha tipografía superpuesta.

## Composición, movimiento y transiciones

- **Blanco sobre negro mate:** fondo `#15161A` aterciopelado con líneas finas crema `#EDE5CD` (1,6–3 px) que imitan la rasqueta sobre cartón entintado; acentos puntuales en bermellón `#C4332B` y oro `#DFA443`.
- **Cero cortes:** velocidad de paneo constante y serena (~145 px/s en primer término, 0,35× en las crestas de fondo y 0,72× en el sol) para evitar vibración en las rayas finas.
- **Transiciones:** metamorfosis espacial continua en el mismo travelling; solo cambia el pie editorial al cruzar de un paisaje al siguiente.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): travesía de la costa al pinar en un único plano secuencia.

- **0,00 – 3,40 s (`humedal-esgrafiado`):** paneo continuo entre juncos esgrafiados con puntas doradas, aves alzando el vuelo y contador subiendo desde `34 AVES`.
- **3,40 – 6,80 s (`pinar-sol-bermellon`):** sin corte alguno, el mismo desplazamiento entra en un bosque de pinos bajo el sol bermellón hasta llegar a `1 200 AVES`.

## Límites y márgenes de exploración

- **Fijo:** continuidad absoluta sin cortes, técnica de trazo claro sobre negro mate, máximo dos acentos cálidos puntuales y ritmo contemplativo (tramos ≥ 3 s).
- **Flexible:** dirección del plano secuencia (horizontal en 16:9 o vertical ascendente/descendente en 9:16) y cifra o ruta mostrada en el testigo superior.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** travelling panorámico lateral de derecha a izquierda con horizonte amplio y zócalo inferior sobrio.
- **En 9:16 (vertical, Reels y Shorts):** mantiene el plano secuencia lateral ralentizado a ~100 px/s para no marear en pantalla estrecha —o convierte la travesía en un travelling **vertical continuo** (del fondo marino al cielo o del valle a la cumbre)— colocando el contador arriba a 140 px del techo y el título a 410 px del borde inferior.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,80 s, 1280×720, 25 fps, 2 tramos sin corte): `rhythm.16:9.avgShotSec = 3,40 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `printed-long-take` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
