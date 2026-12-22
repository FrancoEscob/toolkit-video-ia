---
version: 1
name: "Lemo Opuscar 29 · Expediente en semitono"
category: animated
formats: ["16:9", "9:16"]
description: "Expediente retro en trama de semitono con humor ágil: carpeta manila, foto instantánea ladeada, lista de pruebas con golpe y gran sello de goma inclinado al cierre."
avoidFor: "Temas solemnes, condolencias o informes corporativos serios donde el humor de expediente desentone."
colors:
  ground: "#F4ECDD"
  ink: "#1D2340"
  accent: "#FF5A87"
  gold: "#FFC628"
  crimson: "#E8384F"
  muted: "#777268"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw:
      "16:9": 2.19
      "9:16": 4.0
    lineHeight: 1.18
    color: ink
  emphasis:
    fontFamily: Anton
    fallback: "Impact, Arial Narrow, sans-serif"
    weight: 400
    cqw:
      "16:9": 5.63
      "9:16": 8.4
    lineHeight: 0.98
    upper: true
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
    color: ink
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 220
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/3"
    neverConsecutive: true
    treatment: [highlight-box, scale]
  entrance:
    kind: pop
    ms: 140
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 86
      maxWidthPx: 1020
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 430
      maxWidthPx: 880
      align: center
  case: upper
rhythm:
  "16:9":
    avgShotSec: 2
    jumpCuts: aggressive
    maxSilenceMs: 160
  "9:16":
    avgShotSec: 1.7
    jumpCuts: aggressive
    maxSilenceMs: 140
motion:
  transitions: [cut, slide]
scenes:
  - id: portada-expediente
    kind: split
    when: "Al abrir el caso humorístico con la «prueba fotográfica» y el cargo principal."
    recipe: "Carpeta manila perfilada en azul marino #1D2340 con puntos de semitono en las esquinas, ficha fotográfica inclinada a la izquierda, titular en Anton y sello rosa #FF5A87 cayendo en ángulo."
  - id: lista-pruebas
    kind: graphic
    when: "Al enumerar dos o tres evidencias rápidas con ritmo cómico."
    recipe: "Tres filas enmarcadas con letras A, B y C sobre bloques amarillo, rosa y rojo entrando escalonadas cada 240 ms con hora y frase corta."
  - id: veredicto-sello
    kind: text
    when: "Al rematar el chiste o conclusión con un golpe visual rotundo."
    recipe: "Gran sello de goma amarillo con doble marco rojo #E8384F cayendo en ángulo con ligero rebote sobre el centro de la carpeta."
surfaces:
  background: texture
  grain: 0.14
  shadow: cast
  radiusPx: 12
audio:
  musicUnderVoiceDb: -19
  musicUnderAnimation: bed
  lufs: -13
  sfx: punchy
  sfxRule: "Golpe seco de tampón de tinta en cada sello y clic de carpeta al pasar de prueba."
banned:
  - "Usar ritmo lento o fundidos largos que maten el tempo cómico"
  - "Quitar los bordes gruesos azul marino ni la trama de semitono en esquinas"
  - "Cargar cada prueba con más de una línea de texto"
  - "Usar colores apagados en los sellos de veredicto"
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
  - captions.entrance.ms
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

Convertir anécdotas cotidianas, contenido de mascotas o píldoras de humor en un falso expediente policial pop con ritmo endiablado. La combinación de carpeta manila, puntos de semitono, contornos azul marino y sellos de goma que caen de golpe sostiene la comedia visual incluso sin audio.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** humor cotidiano, contenido de mascotas, cápsulas cortas para redes sociales, resúmenes irónicos de hábitos o manías del público.
- **Evitar en:** temas trágicos, comunicación institucional solemne o lujo sobrio.

## Composición, movimiento y transiciones

- **Carpeta pop de alto contraste:** fondo crema `#F4ECDD` con tramas de puntos en esquinas opuestas, carpeta con pestaña numerada perfilada en `#1D2340` de 4 px y acentos saturados (rosa `#FF5A87`, amarillo `#FFC628`, rojo `#E8384F`).
- **Golpe de tampón:** todos los sellos caen con ligera rotación (`−4°` a `−7°`) y curva *ease-out-back* de 220–250 ms.
- **Transiciones:** corte seco cada 2 s exactos (o 1,7 s en vertical) y entradas laterales rápidas para las filas de pruebas.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): expediente n.º 42 por trasnochar un martes.

- **0,00 – 2,00 s (`portada-expediente`):** ficha inclinada con reloj a las `03:15 H`, titular `EL CASO DEL SUEÑO PERDIDO` y sello rosa `CASO ABIERTO`.
- **2,00 – 4,00 s (`lista-pruebas`):** tres filas `A / B / C` entrando en cascada (`03:15 H`, `08:02 H`, `09:10 H`).
- **4,00 – 6,00 s (`veredicto-sello`):** caída del gran tampón amarillo y rojo `ABSUELTO CON CAFÉ`.

## Límites y márgenes de exploración

- **Fijo:** carpeta con pestaña numerada, contorno azul marino firme, trama de semitono visible y golpe de sello al cierre.
- **Flexible:** temática del «juicio» (mascotas, clientes, hábitos, viajes) y texto de las tres pruebas.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** foto instantánea a la izquierda y titular + sello a la derecha dentro de una carpeta apaisada.
- **En 9:16 (vertical, Reels y Shorts):** convierte la carpeta en formato archivador vertical (margen lateral de 48 px), coloca la instantánea inclinada arriba (`y = 240..760`), el titular debajo (`y = 840..1 080`) y el sello de veredicto centrado a media altura para librar los 400 px inferiores de la interfaz móvil.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,00 s, 1280×720, 25 fps, 3 actos de 2,00 s): `rhythm.16:9.avgShotSec = 2,00 s`, `typography.base.cqw.16:9 = 2,19` (28 px), `typography.emphasis.cqw.16:9 = 5,63` (72 px) y `captions.entrance.ms = 140 ms`.

## Crédito

Adaptación propia inspirada en el estilo `halftone-dossier` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
