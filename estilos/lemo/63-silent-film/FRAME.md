---
version: 1
name: Lemo Opuscar 63 · Cine mudo años 20
category: recorded
formats: ["16:9", "9:16"]
description: "Edición de grabaciones en estética de cine mudo de los años 20: blanco y negro sepia de alto contraste, cadencia a 18 fps, trepidación de ventanilla, rayas verticales, viñeta profunda y cartelas ornamentales de intertítulo."
avoidFor: Vídeos con locución rápida continua a cámara, demostraciones de software o marcas tecnológicas futuristas.
colors:
  ground: "#151310"
  ink: "#F4EEDB"
  accent: "#E6DEC8"
  sepia: "#DED5C2"
  muted: "#C7BFA9"
typography:
  base:
    fontFamily: Playfair Display
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.19
      "9:16": 3.8
    lineHeight: 1.3
    color: muted
  emphasis:
    fontFamily: Playfair Display
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.38
      "9:16": 7.0
    lineHeight: 1.25
    italic: true
    color: ink
  heading:
    fontFamily: Cinzel
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 1.72
      "9:16": 2.8
    lineHeight: 1.2
    tracking: 0.12
    upper: true
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: none
    maxSilenceMs: 0
  "9:16":
    avgShotSec: 2.8
    jumpCuts: none
    maxSilenceMs: 0
motion:
  transitions: [cut, fade, mask]
  zoomOnEmphasis:
    scale: 1.02
    ms: 300
scenes:
  - id: metraje-mudo
    kind: fullscreen
    when: Al editar planos grabados de acción física, comedia gestual o narrativa visual sin voz.
    recipe: Convierte la grabación a monocromo sepia ortocromático, remuestrea a 18 fps con trepidación leve (`±1,5 px`), parpadeo suave de obturador, rayas verticales finas y viñeta ovalada intensa.
  - id: cartela-intertitulo
    kind: text
    when: Tras una mirada, un gesto cómico o un giro narrativo para mostrar el diálogo sin audio.
    recipe: Corta en seco a una cartela carbón `#151310` con doble marco ornamental marfil y esquinas geométricas de los años 20, título superior en `Cinzel` espaciado y la réplica en `Playfair Display` cursiva entre comillas latinas (`«...»`).
surfaces:
  background: footage
  grain: 0.045
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: null
  lufs: -15
  sfx: none
  sfxRule: Solo piano de salón o música de acompañamiento mudo; si hay pista de audio, cero diálogos hablados ni efectos modernos.
banned:
  - Mezclar locución hablada o subtítulos modernos con las cartelas de intertítulo
  - Dejar los planos grabados a 60 fps fluidos sin cadencia de película muda (18 fps)
  - Colores saturados o transiciones digitales tipo glitch
  - Cartelas con más de dos líneas de diálogo difíciles de leer en tres segundos
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.heading
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Transformar grabaciones cotidianas o piezas de humor gestual en un cortometraje de 1924 que funciona igual de bien con el sonido silenciado. La comedia y la emoción viven en la acción física de los planos grabados; cada frase clave corta en seco a una cartela ornamental de intertítulo con sabor de época.

## Cuándo usarlo y límites

Ideal para anuncios retro, comedia física, marcas centenarias o artesanas (panaderías, sastrerías, bodegas, cafés) y narrativa silenciosa para redes sociales que se ven sin audio. Evítalo en tutoriales hablados a cámara, entrevistas o demostraciones de productos digitales actuales.

## Paleta, tipografía y superficies

- **Emulsión sepia ortocromática:** negros cálidos `#151310` (nunca negro digital puro `#000000`), luces en marfil `#F4EEDB` y medios tonos sepia `#DED5C2`.
- **Imperfección controlada:** cadencia real a `18 fps`, micro-trepidación de ventanilla (`±1,5 px`), parpadeo de exposición discreto (`±5 %`), 2 o 3 rayas verticales muy finas, grano (`0,045`) y viñeta profunda (`0,72`).
- **Tipografía de cartela:** `Playfair Display` cursiva (`4,38 cqw` en 16:9) para la réplica entre comillas latinas `«...»` y `Cinzel` espaciada para el encabezado del título.

## Composición, movimiento y transiciones

- **Edición por ritmo de gesto:** corta al intertítulo justo cuando el personaje termina el gesto o la mirada que provoca la frase, nunca a mitad de una acción.
- **Duración de cartela legible:** mantén cada intertítulo en pantalla entre `2,5` y `3,5 s` (unas `10` palabras máximo en dos líneas) para que se lea cómodamente una vez y media.
- **Transiciones de época:** corte seco entre metraje y cartela, fundido a negro breve entre actos y cierre en iris circular para el remate final.

## Ejemplos concretos del estilo

- **Comedia de marca artesana:** plano grabado de un cliente persiguiendo su sombrero por el andén → corte a cartela ornamental `«¡Señor, su sombrero viaja en primera clase!»` → cierre en iris.
- **Anuncio de cafetería para ver sin sonido:** tres gestos matutinos exagerados sin café intercalados con dos intertítulos irónicos y plano final del primer sorbo.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** respeta el encuadre amplio de estación o estancia con viñeta ovalada; en la cartela, marco doble con márgenes de `86 px` y diálogo en dos líneas centradas (`4,38 cqw`).
- **En 9:16:** reencuadra las grabaciones al centro manteniendo la acción física a la altura de los ojos y construye una cartela vertical estilizada con esquinas ornamentales simétricas, centrando la cita cursiva (`7,0 cqw`) en la mitad superior-media por encima de los `420 px` libres inferiores.

## Cómo aplicarlo en producción

1. Graba con gestos claros y sin depender de la voz; si hace falta explicar algo, escríbelo en una cartela de máximo dos líneas.
2. Etalona el metraje en blanco y negro de contraste medio-alto con virado cálido sepia, baja la cadencia a `18 fps` y añade trepidación y grano sutil.
3. Añade música de piano solo de acompañamiento (`−15 LUFS`) o deja la pieza pensada para reproducirse en silencio total.

## Crédito

Adaptación original inspirada en el estilo `silent-film` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
