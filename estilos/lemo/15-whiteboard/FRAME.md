---
version: 1
name: "Lemo Opuscar 15 · Pizarra blanca explicativa"
category: animated
formats: ["16:9", "9:16"]
description: "Explicación didáctica en pizarra blanca con rotulador de borrado en seco: cajas y flechas trazadas en vivo, círculos de énfasis en rojo y conclusión subrayada en azul."
avoidFor: "Piezas cinematográficas oscuras o marcas de lujo donde la estética de aula desentone."
colors:
  ground: "#F7F8FA"
  ink: "#23262C"
  accent: "#2D6CDF"
  warn: "#D9483B"
  ok: "#2C8C5A"
  muted: "#7D8590"
typography:
  base:
    fontFamily: Patrick Hand
    fallback: "Arial, cursive, sans-serif"
    weight: 400
    cqw:
      "16:9": 2.5
      "9:16": 4.4
    lineHeight: 1.2
    color: muted
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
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
      "9:16": 2.4
    tracking: 0.05
    upper: true
    color: accent
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: none
    maxSilenceMs: 280
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 250
motion:
  transitions: [slide, cut]
scenes:
  - id: cajas-proceso
    kind: graphic
    when: "Al presentar una secuencia de pasos o fases de un sistema."
    recipe: "Sobre pizarra blanca brillante con bandeja inferior de rotuladores, se dibujan progresivamente hasta tres cajas con flechas de avance y etiquetas claras."
  - id: foco-cuello
    kind: graphic
    when: "Al señalar el dato decisivo o cuello de botella del diagrama."
    recipe: "Un rotulador rojo #D9483B rodea a mano alzada la fase crítica con un óvalo imperfecto y una nota manuscrita debajo."
  - id: regla-subrayada
    kind: text
    when: "Al cerrar la explicación con una regla memorable."
    recipe: "La cámara panea suavemente mientras entra una caja azul tenue con doble subrayado de rotulador bajo la conclusión principal."
surfaces:
  background: solid
  grain: 0.03
  shadow: none
  radiusPx: 12
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: none
  lufs: -14
  sfx: subtle
  sfxRule: "Chirrido muy suave de rotulador al cerrar una caja o trazar el círculo rojo; sin música pesada."
banned:
  - "Dibujar todo el diagrama de golpe antes de explicarlo"
  - "Mezclar más de cuatro colores de rotulador (negro, azul, rojo y verde)"
  - "Llenar la pizarra sin dejar márgenes blancos de aire alrededor de las cajas"
  - "Usar animaciones 3D o brillos digitales ajenos a una pizarra real"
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

Explicar un concepto, embudo o principio científico como el mejor profesor delante de una pizarra blanca limpia. Cada bloque se dibuja justo cuando se nombra, el rojo señala exactamente dónde está la palanca y el cierre queda subrayado dos veces para grabarse a la primera.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** cursos online, explicaciones de negocio y marketing, divulgación científica, tutoriales conceptuales de 1 a 5 minutos.
- **Evitar en:** vídeos de moda, gastronomía sensorial o relatos poéticos.

## Composición, movimiento y transiciones

- **Soporte físico reconocible:** fondo blanco frío `#F7F8FA` con ligero brillo diagonal de melamina y repisa inferior metálica con tres tapones de rotulador (negro, azul y rojo).
- **Código de rotuladores:** negro `#23262C` para estructura y texto base, azul `#2D6CDF` para el proceso y la conclusión, rojo `#D9483B` solo para alertas o cuellos de botella, verde `#2C8C5A` para el resultado final.
- **Transiciones:** trazado progresivo (`stroke-dashoffset`) caja por caja y leve paneo lateral continuo hacia la conclusión.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): cómo funciona un embudo de conversión en tres pasos.

- **0,00 – 2,15 s (`cajas-proceso`):** título subrayado `EMBUDO EN 3 PASOS` y trazado en vivo de `1. ATRAER (100 %)` → `2. EDUCAR (28 %)` → `3. CERRAR (9 %)`.
- **2,15 – 4,35 s (`foco-cuello`):** un círculo rojo a mano rodea `2. EDUCAR` con la nota manuscrita `↑ Aquí se gana o se pierde la venta`.
- **4,35 – 6,40 s (`regla-subrayada`):** leve paneo y bloque final doblemente subrayado en azul: `Duplicar la fase 2 multiplica por 2 el cierre`.

## Límites y márgenes de exploración

- **Fijo:** máximo 4 tintas de rotulador, dibujo secuencial sincronizado con la idea, al menos 35 % de pizarra blanca despejada y una sola conclusión subrayada.
- **Flexible:** tipo de esquema (embudo, ecuación, línea temporal, matriz 2×2) y nivel de detalle manuscrito.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** flujo horizontal de izquierda a derecha con 3 cajas en fila y conclusión ancha debajo.
- **En 9:16 (vertical, Reels y Shorts):** reordena las 3 cajas en **columna vertical** con flechas hacia abajo (de `y = 260` a `y = 1 180`), coloca el círculo rojo alrededor de la caja central y deja la conclusión subrayada a 400 px del borde inferior para despejar la UI móvil.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 actos): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,50` (32 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `whiteboard` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
