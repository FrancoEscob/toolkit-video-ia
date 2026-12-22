---
version: 1
name: "Lemo Opuscar 81 · Isla isométrica de polígonos"
category: animated
formats: ["16:9", "9:16"]
description: "Isla hexagonal low-poly que emerge baldosa a baldosa del mar facetado, poblándose de casas y pinos mientras la luz transita del día dorado a la noche estrellada."
avoidFor: "Demostraciones urgentes de venta agresiva o piezas corporativas que necesiten gráficos estadísticos exactos."
colors:
  ground: "#23354D"
  ink: "#FFF6E8"
  accent: "#FFC676"
  terracotta: "#D9544A"
  pineGreen: "#539E63"
  seaDay: "#3B6F94"
  twilight: "#141D33"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.9
      "9:16": 3.7
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Quicksand
    fallback: "Arial Rounded MT Bold, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.2
    lineHeight: 1.05
    color: accent
  phase:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 300
  emphasis:
    triggers: [promise, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 260
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 180
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 860
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 340
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 300
motion:
  transitions: [fade, match]
scenes:
  - id: baldosas-mar
    kind: object
    when: Al iniciar la construcción de un ecosistema, proyecto o comunidad desde cero.
    recipe: Haz emerger hexágonos isométricos del mar facetado con escalonamiento musical (cada 150 ms) y rebote elástico suave (`easeOutBack`).
  - id: aldea-facetas
    kind: object
    when: Al poblar la estructura con hitos, casas, árboles o módulos funcionales.
    recipe: Despliega tejados terracota (#D9544A), pinos piramidales y un faro sobre cada baldosa conforme alcanza su altura definitiva.
  - id: faro-anochecer
    kind: fullscreen
    when: Al cerrar con atmósfera serena, permanencia o visión a largo plazo.
    recipe: Transiciona cielo y mar del azul diurno al crepúsculo estrellado (#141D33), enciende ventanas cálidas (#FFC676) y barre el mar con el haz del faro.
surfaces:
  background: gradient
  grain: 0.02
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: full
  lufs: -16
  sfx: subtle
  sfxRule: Una nota marimba o piano suave en escala pentatónica por cada baldosa que brota, más brisa marina muy tenue.
banned:
  - "Añadir texturas fotográficas realistas sobre polígonos low-poly planos"
  - "Cortar bruscamente entre el día y la noche en lugar de fundir la temperatura de color"
  - "Saturar la isla con más de 15 piezas pequeñas que se empasten en miniatura"
  - "Cambiar la cámara a perspectiva salvaje rompiendo el sosiego isométrico"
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
  - typography.phase
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Construir mundos serenos, ecosistemas de marca o metáforas de crecimiento orgánico con la geometría amable de un diorama isométrico low-poly. Cada baldosa que brota del mar se siente como una nota musical hasta iluminarse al anochecer.

## Cuándo usarlo y límites

- **Úsalo en:** tráilers de videojuegos o proyectos creativos, construcción de mundos, contenido calmado, metáforas de comunidad o ecosistemas digitales que crecen por piezas.
- **Límites:** funciona por acumulación rítmica y silencio visual; evita llenarlo de bocadillos de texto o flechas técnicas que rompan el hechizo.

## Composición, movimiento y transiciones

- **Facetas puras:** cada hexágono y cada pino muestra dos o tres caras de color plano bien diferenciadas por luz lateral, sin degradados barrocos.
- **Legibilidad:** oscurece la parte alta del cielo con un degradado azul zafiro detrás del texto claro. Fúndelo con el cielo al anochecer.
- **Arco lumínico completo:** la paleta viaja suavemente en 3 s del cielo azul claro y verde pradera al índigo nocturno (`#141D33`) donde destacan las ventanas cálidas (`#FFC676`) y el haz giratorio del faro.
- **Tipografía amable:** `Quicksand` Bold para el titular en crema y dorado sobre la zona despejada del cielo.

## Ejemplos concretos del estilo

1. **Isla y faro del día a la noche estrellada (6 s, como en la muestra):**
   - `0,0–2,4 s`: once baldosas hexagonales de arena y pradera emergen escalonadas del mar facetado.
   - `2,4–4,2 s`: aparecen las casas de tejado terracota, los pinos y el faro mientras el cielo se tiñe de atardecer.
   - `4,2–6,0 s`: brotan las estrellas, se iluminan las ventanas en ámbar cálido y el faro barre el horizonte.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** cielo abierto a la izquierda para el titular (4,5 cqw) e isla flotando en el centro-derecha sobre el mar facetado.
- **En 9:16 (Reels):** coloca el titular centrado en el cuarto superior del cielo estrellado (7,2 cqw), encuadra la isla centrada en el tercio medio y deja el mar nocturno inferior libre para subtítulos y botones móviles.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#23354D`), `colors.ink` (`#FFF6E8`) y `colors.accent` (`#FFC676`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `lowpoly-island` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con isla procedimental y muestra audiovisual originales.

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
