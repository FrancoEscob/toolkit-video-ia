---
version: 1
name: "Lemo Opuscar 18 · Explicación con monigotes"
category: animated
formats: ["16:9", "9:16"]
description: "Divulgación minimalista con monigotes expresivos sobre papel cálido, tipografía geométrica clara y escalas de red que crecen de una pareja a docenas de nodos."
avoidFor: "Marcas de lujo clásico o historias que exijan retrato realista de personas."
colors:
  ground: "#F3F0EA"
  ink: "#24242C"
  accent: "#E0523C"
  blue: "#3B74B8"
  muted: "#8A8479"
typography:
  base:
    fontFamily: Jost
    fallback: "Futura, Helvetica Neue, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.0
    lineHeight: 1.2
    color: muted
  emphasis:
    fontFamily: Jost
    fallback: "Futura, Helvetica Neue, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.31
      "9:16": 7.8
    lineHeight: 1.0
    tracking: -0.01
    upper: true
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
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: tight
    maxSilenceMs: 240
  "9:16":
    avgShotSec: 1.9
    jumpCuts: tight
    maxSilenceMs: 200
motion:
  transitions: [cut, zoom]
scenes:
  - id: intercambio-uno-a-uno
    kind: object
    when: "Al presentar la interacción mínima entre dos personas antes de escalarla."
    recipe: "Dos monigotes de trazo uniforme sobre papel cálido #F3F0EA se pasan un objeto coral en arco parabólico bajo una fórmula corta (`1 PERSONA → 2`)."
  - id: anillos-red
    kind: graphic
    when: "Al mostrar crecimiento exponencial, redes sociales o alcance en cadena."
    recipe: "Plano cenital con anillos concéntricos que se expanden desde el nodo central coral conectando 6 y luego 18 monigotes mediante líneas finas."
  - id: cifra-escala
    kind: split
    when: "Al rematar con la magnitud del resultado."
    recipe: "Cifra gigante en coral (`×25 ALCANCE REAL`) a la izquierda equilibrada por un pequeño grupo de monigotes saludando a la derecha."
surfaces:
  background: texture
  grain: 0.08
  shadow: none
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: "Clicks suaves al desplegar cada anillo de red y un pop limpio al aparecer la cifra final."
banned:
  - "Añadir detalles faciales complejos o sombreados 3D a los monigotes"
  - "Mezclar fotos reales de personas dentro de los anillos de monigotes"
  - "Usar fondos oscuros o saturados que resten claridad geométrica"
  - "Cargar el diagrama con más de dos colores de grupo aparte del negro"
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

Hacer comprensibles ideas abstractas sobre redes humanas, probabilidad, economía o escala social usando la unidad visual más universal que existe: el monigote de cinco líneas. Al quitar todo adorno, el espectador ve al instante cómo un gesto individual se multiplica en sistema.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** divulgación científica y sociológica, explicación de efectos red y referidos, comparaciones de escala poblacional o de clientes, ensayos visuales tipo charla.
- **Evitar en:** testimonios íntimos, vídeos de lujo o piezas donde el producto físico deba ser protagonista.

## Composición, movimiento y transiciones

- **Estética geométrica limpia:** papel beige suave `#F3F0EA`, figuras de trazo redondo uniforme (`#24242C`, `#3B74B8` y `#E0523C`) y tipografía geométrica `Jost` en pesos 500 y 700.
- **Progresión de escala:** arranca siempre en lo pequeño y reconocible (2 figuras grandes), pasa al zoom atrás sistémico (anillos concéntricos de nodos) y cierra con el multiplicador en tamaño cartel.
- **Transiciones:** corte limpio entre cambios de escala y expansión radial fluida en los anillos.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): cómo funciona el efecto red en seis pasos.

- **0,00 – 2,15 s (`intercambio-uno-a-uno`):** dos monigotes se pasan un sobre coral (`1 PERSONA → 2`).
- **2,15 – 4,35 s (`anillos-red`):** anillos concéntricos expandiéndose desde el centro (`1 → 6 → 18 → 54 · Cada anillo triplica el alcance sin pagar más`).
- **4,35 – 6,40 s (`cifra-escala`):** cifra grande `×25 ALCANCE REAL` junto a cinco monigotes celebrando.

## Límites y márgenes de exploración

- **Fijo:** monigotes de 5 trazos sin rostro complejo, fondo cálido claro, paleta de 3 tintas y progresión de escala clara (micro → macro → cifra).
- **Flexible:** objeto que circula entre las figuras (sobre, moneda, idea, mensaje) y geometría de agrupación (anillos, filas, pirámide o balanza).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** pareja holgada a izquierda y derecha en la apertura, anillos centrados en el medio y cifra/grupo lado a lado al cierre.
- **En 9:16 (vertical, Reels y Shorts):** acerca la pareja inicial para que quepa holgada en 1 080 px, centra los anillos en la mitad superior (`y = 660 px`) y en el cierre apila `×25 ALCANCE REAL` encima del grupo de monigotes por encima de los 400 px inferiores.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 escenas): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 5,31` (68 px).

## Crédito

Adaptación propia inspirada en el estilo `stick-explainer` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
