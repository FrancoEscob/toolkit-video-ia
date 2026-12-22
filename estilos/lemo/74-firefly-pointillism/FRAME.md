---
version: 1
name: "Lemo Opuscar 74 · Puntillismo de luciérnagas"
category: animated
formats: ["16:9", "9:16"]
description: "Cuento nocturno en puntillismo luminoso donde cientos de destellos cálidos convergen desde el bosque oscuro para formar siluetas vivas y disolverse en constelaciones."
avoidFor: "Demostraciones técnicas con tablas, comparativas de precios o mensajes urgentes de venta directa."
colors:
  ground: "#05070B"
  ink: "#FFF7DF"
  accent: "#FFE27A"
  amber: "#FF9E44"
  cyanGlow: "#7CE8FF"
  nightMid: "#101829"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.0
      "9:16": 3.8
    lineHeight: 1.3
    color: ink
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 600
    cqw:
      "16:9": 4.7
      "9:16": 7.6
    lineHeight: 1.05
    italic: true
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.08
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 320
  emphasis:
    triggers: [promise, claim, contrast]
    rate: "1/4"
    neverConsecutive: true
    treatment: [italic-serif, color]
  entrance:
    kind: fade
    ms: 360
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 260
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 42
      maxWidthPx: 920
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 430
      maxWidthPx: 820
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 420
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 380
motion:
  transitions: [fade, match]
scenes:
  - id: enjambre-disperso
    kind: graphic
    when: Al abrir una historia íntima, una metáfora de comunidad o una pregunta poética.
    recipe: Reparte entre 200 y 350 partículas cálidas con parpadeo asíncrono y deriva lenta sobre cielo nocturno (#05070B) y silueta baja de pinos.
  - id: figura-convergente
    kind: object
    when: Cuando muchas piezas pequeñas cobran sentido juntas formando un símbolo reconocible.
    recipe: Interpola las partículas con curva suave (1,9 s) hacia la silueta objetivo manteniendo una micro-oscilación orgánica para que la figura parezca viva, nunca congelada.
  - id: dispersion-constelacion
    kind: fullscreen
    when: Al cerrar con transformación, pérdida o nuevo rumbo luminoso.
    recipe: Deshace la figura en un remolino espiral expansivo con toques azul hielo minoritarios (15 %) y una sola línea editorial en serif itálica al pie.
surfaces:
  background: gradient
  grain: 0.03
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: full
  lufs: -16
  sfx: subtle
  sfxRule: Ambiente nocturno levísimo y destellos acústicos suaves al converger el enjambre; evita percusiones secas.
banned:
  - "Dibujar líneas vectoriales sólidas alrededor de las figuras de luciérnagas"
  - "Mover todas las partículas al unísono con idéntico ritmo de parpadeo"
  - "Recargar la escena con cajas de texto opacas que rompan la atmósfera nocturna"
  - "Usar colores neón fluorescentes que destruyan la calidez bioluminiscente"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
  - rhythm.16:9.avgShotSec
estimated:
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - typography.label
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Narrar historias líricas, fábulas de marca o metáforas de «muchos que se vuelven uno» sin trazos duros. La luz aditiva de cientos de pequeños puntos construye y deshace las siluetas con la delicadeza de un álbum ilustrado nocturno.

## Cuándo usarlo y límites

- **Úsalo en:** relatos de marca emotivos, piezas de naturaleza y noche, metáforas de comunidad o impacto colectivo, introducciones contemplativas y cuentos breves.
- **Límites:** funciona con siluetas icónicas de contorno claro (un ciervo, un árbol, un faro, una brújula). Objetos con detalles internos diminutos no se leen bien solo con puntos.

## Composición, movimiento y transiciones

- **Luz aditiva (`lighter`):** cada luciérnaga combina núcleo crema brillante (`#FFFCE0`), halo ámbar suave (`#FFD666`) y un 15 % de puntos secundarios azul hielo (`#7CE8FF`) para dar profundidad atmosférica.
- **Movimiento vivo:** incluso cuando la figura está formada, cada punto conserva un desplazamiento senoidal propio de 4–5 px y su fase de parpadeo independiente.
- **Tipografía respirada:** `Newsreader` en cursiva dorada para el énfasis, sin cajas ni bordes, dejando al menos un 65 % del encuadre como cielo abierto.

## Ejemplos concretos del estilo

1. **Del bosque disperso al ciervo luminoso (6 s, como en la muestra):**
   - `0,0–2,0 s`: 280 luciérnagas flotan sobre las copas oscuras del bosque mientras aparece el titular «Luz hecha de mil puntos».
   - `2,0–4,2 s`: el enjambre converge formando un ciervo completo con cornamenta luminosa y aura cálida sobre el claro.
   - `4,2–6,0 s`: las luces se abren en una constelación espiral acompañando la frase final en el pie.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** titular arriba a la izquierda y silueta de partículas centrada a media altura sobre la línea del bosque; énfasis en 4,7 cqw.
- **En 9:16 (Reels):** coloca el titular centrado en el cuarto superior (7,6 cqw), escala la silueta de partículas para ocupar el centro vertical limpio y sitúa la frase lírica por encima de los 430 px inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 momentos narrativos en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,7` cqw (`60 px` en `1280 px`).
- `typography.base.cqw.16:9`: `2,0` cqw (`25 px` en `1280 px`).
- `colors.ground` (`#05070B`), `colors.ink` (`#FFF7DF`) y `colors.accent` (`#FFE27A`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `firefly-pointillism` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con animación de partículas y muestra audiovisual originales.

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
