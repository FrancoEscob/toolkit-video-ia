---
version: 1
name: "Lemo Opuscar 16 · Pizarra de tiza"
category: animated
formats: ["16:9", "9:16"]
description: "Pizarra verde oscura de pizarra natural con trazo polvoriento de tiza: plantea un mito habitual, pasa el borrador dejando rastro de polvo y redibuja la explicación real."
avoidFor: "Anuncios tecnológicos ultramodernos o catálogos comerciales de producto."
colors:
  ground: "#132219"
  ink: "#F2EDE0"
  accent: "#E8C55A"
  coral: "#E27A66"
  muted: "#9BA89E"
typography:
  base:
    fontFamily: Caveat
    fallback: "Georgia, cursive"
    weight: 600
    cqw:
      "16:9": 2.97
      "9:16": 5.0
    lineHeight: 1.15
    color: ink
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.22
      "9:16": 6.4
    lineHeight: 1.08
    color: accent
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    tracking: 0.06
    upper: true
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 320
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 280
motion:
  transitions: [mask, fade]
scenes:
  - id: mito-en-tiza
    kind: text
    when: "Al escribir en la pizarra la creencia popular o afirmación que se va a corregir."
    recipe: "Sobre pizarra verde pizarra #132219 con marco de madera, se revela el tópico en tiza blanca y se subraya en tiza coral #E27A66."
  - id: barrido-borrador
    kind: graphic
    when: "En el giro que invalida la creencia previa antes de mostrar la realidad."
    recipe: "Un borrador de fieltro barre horizontalmente el texto y deja una nube difusa de polvo blanco sobre la pizarra oscura."
  - id: verdad-esquema
    kind: graphic
    when: "Al trazar el diagrama correcto y la conclusión verificada."
    recipe: "Sobre el leve fantasma de tiza anterior se dibuja un esquema simple con tres zonas iluminadas por turnos junto al titular en tiza amarilla #E8C55A."
surfaces:
  background: texture
  grain: 0.2
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: none
  lufs: -14
  sfx: subtle
  sfxRule: "Trazos secos de tiza al escribir y barrido suave de fieltro durante el borrado."
banned:
  - "Borrar un texto con corte seco en lugar de pasar el borrador y dejar rastro de polvo"
  - "Usar blanco puro #FFFFFF digital sin textura granulada"
  - "Sobrecargar con más de tres colores de tiza (blanca, amarilla y coral)"
  - "Meter tipografía sans-serif de interfaz corporativa sobre la pizarra"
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

Desmontar mitos, explicar etimologías o dar una clase magistral breve con la fuerza física del gesto de borrar la pizarra. Ver desaparecer físicamente una idea equivocada bajo el borrador y dejar su leve mancha de polvo detrás de la explicación nueva crea una memoria visual inmediata.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** desmontaje de mitos (*myth-busting*), etimología y origen de palabras, lecciones breves de historia, ciencia o finanzas personales.
- **Evitar en:** demostraciones de aplicaciones digitales o campañas comerciales de producto físico.

## Composición, movimiento y transiciones

- **Pizarra con memoria:** base verde oscuro `#132219` con grano mineral y marco perimetral de madera; las tizas tienen tres pasadas con ligera dispersión de polvo.
- **Arco narrativo en 3 tiempos:** escribir la idea popular → barrerla con el borrador dejando un rastro tenue → trazar el diagrama real sobre la huella borrada.
- **Transiciones:** barrido físico del borrador (1,15 s) como transición protagonista en lugar de cortes secos.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): desmontar el mito de que solo usamos el 10 % del cerebro.

- **0,00 – 2,20 s (`mito-en-tiza`):** tiza blanca revela `«Solo usamos el 10 % del cerebro»` subrayada en coral.
- **2,20 – 3,90 s (`barrido-borrador`):** el borrador de madera y fieltro limpia la frase de izquierda a derecha dejando rastro de polvo.
- **3,90 – 6,60 s (`verdad-esquema`):** contorno de cerebro en tiza con zonas (`Habla`, `Memoria`, `Movimiento`) encendiéndose por turnos junto a `100 % activo · repartido por turnos`.

## Límites y márgenes de exploración

- **Fijo:** color verde pizarra oscuro, rastro de polvo visible tras el borrado, tizas suaves (blanca, amarilla y coral) y narrativa mito → borrado → verdad.
- **Flexible:** dirección del borrado (horizontal o circular), materia de la clase y esquema dibujado en el tercer acto.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** esquema a la izquierda y explicación a la derecha tras el borrado horizontal.
- **En 9:16 (vertical, Reels y Shorts):** coloca el esquema en tiza en la mitad superior (`y = 320..880 px`) y la conclusión en tiza amarilla debajo (`y = 1 020..1 360 px`), librando los 420 px inferiores de la app móvil.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 actos): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,97` (38 px) y `typography.emphasis.cqw.16:9 = 4,22` (54 px).

## Crédito

Adaptación propia inspirada en el estilo `chalkboard` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
