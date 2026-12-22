---
version: 1
name: "Lemo Opuscar 17 · Apuntes visuales"
category: animated
formats: ["16:9", "9:16"]
description: "Mapa visual de una sola página (sketchnote) donde la cámara recorre de cerca cada recuadro ilustrado y se aleja al final para revelar el póster resumen completo."
avoidFor: "Relatos dramáticos oscuros o piezas de marca de lujo sobrio."
colors:
  ground: "#FBFAF6"
  ink: "#262421"
  accent: "#E8A317"
  teal: "#2B8A8A"
  coral: "#D95F43"
  muted: "#736E66"
typography:
  base:
    fontFamily: Patrick Hand
    fallback: "Arial, cursive, sans-serif"
    weight: 400
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Fredoka
    fallback: "Trebuchet MS, sans-serif"
    weight: 600
    cqw:
      "16:9": 3.75
      "9:16": 5.8
    lineHeight: 1.06
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 280
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 250
motion:
  transitions: [zoom, slide]
scenes:
  - id: bloque-objetivo
    kind: graphic
    when: "Al acercarse a la primera esquina del lienzo para fijar el tema y la meta."
    recipe: "Cámara en zoom 1,48× sobre el encabezado con cinta amarilla #E8A317 y el primer recuadro en verde azulado #2B8A8A con viñetas manuscritas."
  - id: flujo-pasos
    kind: graphic
    when: "Al recorrer los pasos prácticos conectados con flechas dibujadas."
    recipe: "Paneo continuo hacia la derecha siguiendo una flecha curva hasta tres tarjetas redondeadas codificadas por color (amarillo, coral, verde azulado) que brotan con ligero rebote."
  - id: poster-completo
    kind: fullscreen
    when: "Al cerrar la explicación mostrando cómo todas las piezas forman una sola hoja."
    recipe: "Zoom atrás suave hasta escala 1,00× desvelando la regla de cierre en coral abajo a la izquierda y la estructura íntegra del mapa de una página."
surfaces:
  background: texture
  grain: 0.08
  shadow: none
  radiusPx: 16
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: "Pop suave al brotar cada burbuja de paso y un barrido limpio al alejar la cámara al póster final."
banned:
  - "Cortar a páginas desconectadas que rompan la sensación de un único póster continuo"
  - "Usar más de tres colores de marcador aparte de la tinta gris carbón"
  - "Llenar los recuadros con párrafos largos en lugar de viñetas de 4–6 palabras"
  - "Alejar demasiado pronto antes de que el espectador lea las tarjetas"
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - rhythm.9:16
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir una charla, libro o método en un apunte visual memorable de una sola página. El espectador sigue primero los detalles de cerca —sin sentirse abrumado— y al final la cámara retrocede para regalarle la foto completa del póster que ya entiende de memoria.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** resúmenes de libros y conferencias, guías de estudio, procesos en 3–5 pasos, esquemas descargables para comunidades y cursos.
- **Evitar en:** documentales serios, noticias de última hora o historias cinematográficas emocionales.

## Composición, movimiento y transiciones

- **Lienzo único navegable:** toda la pieza ocurre sobre una misma hoja marfil `#FBFAF6` enmarcada; el montaje lo hace la cámara viajando entre zonas (zoom 1,48× → paneo lateral → plano entero 1,00×).
- **Jerarquía de tres colores:** amarillo mostaza `#E8A317` para el título y primer paso, verde azulado `#2B8A8A` para objetivo y cierre práctico, coral `#D95F43` para pivote o regla final.
- **Transiciones:** cero cortes secos; todo se enlaza con paneos fluidos (650 ms) y el zoom atrás revelador (800 ms).

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): mapa visual para leer mejor en bloques de 15 minutos.

- **0,00 – 2,20 s (`bloque-objetivo`):** zoom en esquina superior izquierda (`LEER MEJOR EN 15 MIN` + caja `01 · OBJETIVO CLARO` con 3 viñetas cortas).
- **2,20 – 4,40 s (`flujo-pasos`):** paneo hacia la derecha revelando la columna de tres burbujas (`SUBRAYAR`, `RESUMIR`, `EXPLICAR`).
- **4,40 – 6,60 s (`poster-completo`):** la cámara retrocede a 1,00× y entra la caja `REGLA DE CIERRE` completando el póster de una hoja.

## Límites y márgenes de exploración

- **Fijo:** continuidad de una sola hoja física, plano final abierto mostrando el póster entero, máximo 3 tintas de marcador y textos breves tipo apunte.
- **Flexible:** número de módulos (entre 3 y 5), iconos dibujados a mano y recorrido de la cámara (en Z o en espiral).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** póster apaisado en dos columnas equilibradas con paneo izquierda → derecha → plano entero.
- **En 9:16 (vertical, Reels y Shorts):** diseña el póster en formato vertical 9:16 real (encabezado arriba, pasos apilados en el centro y regla de cierre abajo por encima de 380 px); la cámara baja haciendo *tilt* suave de arriba abajo y retrocede al plano vertical entero en el último tercio.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 movimientos de cámara): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 3,75` (48 px).

## Crédito

Adaptación propia inspirada en el estilo `sketchnote` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
