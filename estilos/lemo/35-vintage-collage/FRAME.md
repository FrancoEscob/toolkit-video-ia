---
version: 1
name: "Lemo Opuscar 35 · Collage editorial retro"
category: animated
formats: ["16:9", "9:16"]
description: "Collage de revista en papel de archivo: sellos dentados, tiras recortadas con sombra proyectada real, hilo rojo conectando pistas y tipografía editorial clásica."
avoidFor: "Interfaces digitales futuristas o anuncios minimalistas planos sin textura."
colors:
  ground: "#ECDFC2"
  paper: "#F6EEDB"
  ink: "#221C17"
  accent: "#C65F3A"
  teal: "#2F7F7A"
  muted: "#857968"
typography:
  base:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: ground
  emphasis:
    fontFamily: Playfair Display
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.22
      "9:16": 6.2
    lineHeight: 1.06
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: teal
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 280
  "9:16":
    avgShotSec: 2.0
    jumpCuts: tight
    maxSilenceMs: 240
motion:
  transitions: [cut, slide]
scenes:
  - id: recortes-mesa
    kind: object
    when: "Al presentar el objeto histórico y los primeros fragmentos de archivo."
    recipe: "Sobre mesa de papel envejecido #ECDFC2 caen con rebote corto dos sellos dentados en terracota y verde azulado junto a una tira de titular impreso con sombra proyectada real."
  - id: hilo-pistas
    kind: graphic
    when: "Al conectar fechas, lugares o episodios dispersos de la historia."
    recipe: "Un hilo rojo #C65F3A se tensa entre tres alfileres sobre sellos de archivo mientras una lupa recortada se desliza sobre el fragmento central."
  - id: portada-revista
    kind: split
    when: "Al cerrar el ensayo visual con el aire de una revista cultural."
    recipe: "Pliego crema enmarcado con sombra profunda combinando sello coleccionable a la izquierda y titular editorial en Playfair Display a la derecha."
surfaces:
  background: texture
  grain: 0.18
  shadow: cast
  radiusPx: 0
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: "Crujido suave de papel al caer cada recorte y golpe sordo de chincheta al fijar el hilo."
banned:
  - "Quitar las sombras proyectadas bajo los recortes de papel"
  - "Mezclar colores neón digitales con la paleta envejecida de archivo"
  - "Animar los recortes con suavizado elástico blando en vez de golpes secos de papel"
  - "Amontonar más de cinco recortes superpuestos ilegibles a la vez"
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

Contar la biografía de un objeto, un episodio curioso de historia o un ensayo cultural con el pulso táctil de un collage de revista impresa. Cada pieza entra como papel real recortado —con perforaciones, ligeras inclinaciones de 3° a 9° y sombra proyectada sobre la mesa— conectado por hilos y lupas.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** historia de un objeto o invento, ensayos culturales tipo revista, coleccionismo y archivo, artículos visuales sobre ideas y sociedad.
- **Evitar en:** demos de software en tiempo real, anuncios deportivos o minimalismo extremo sin textura.

## Composición, movimiento y transiciones

- **Física de recorte sobre mesa:** base ocre papel `#ECDFC2`, recortes crema `#F6EEDB` con sombra proyectada cálida (`offset 6, 9 px`), acentos de archivo en terracota `#C65F3A` y verde petróleo `#2F7F7A`.
- **Ritmo de *stop-motion* editorial:** los sellos y tiras entran en 350 ms con un golpe limpio; el hilo rojo traza la conexión en 850 ms y la lupa recorre el detalle con calma.
- **Transiciones:** corte directo sobre la misma mesa de trabajo manteniendo el zócalo inferior oscuro `#221C17` para las frases de guion.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): historia coleccionable de un sello postal de 1919.

- **0,00 – 2,20 s (`recortes-mesa`):** tira impresa `CORREO AÉREO · EDICIÓN 1919` flanqueada por dos sellos dentados cayendo en ángulo (`HISTORIA DE UN SELLO POSTAL`).
- **2,20 – 4,40 s (`hilo-pistas`):** tres sellos unidos por hilo rojo con chinchetas (`1919 → 100 u. → N.º 66`) bajo el paso de la lupa (`COLLAGE EDITORIAL RETRO`).
- **4,40 – 6,60 s (`portada-revista`):** pliego de revista enmarcado `Recortes que cuentan un siglo entero` (`COMPOSICIÓN EN RECORTES`).

## Límites y márgenes de exploración

- **Fijo:** sombras proyectadas reales en todos los recortes, ligera rotación orgánica (nunca todo recto a 0°), paleta envejecida de prensa y zócalo oscuro de lectura al pie.
- **Flexible:** tipo de fragmentos (sellos, billetes, grabados, recortes de periódico, mapas antiguos) y color del hilo conector.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** mesa ancha de doble página con tres sellos en fila horizontal y pliego final de dos columnas.
- **En 9:16 (vertical, Reels y Shorts):** organiza los tres fragmentos en **zigzag vertical** unidos por el hilo rojo descendente (`y = 260 → 640 → 1 020 px`), apila el sello sobre el titular en el pliego final y mantiene el zócalo oscuro por encima de 390 px del borde inferior.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 escenas): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 4,22` (54 px).

## Crédito

Adaptación propia inspirada en el estilo `vintage-collage` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
