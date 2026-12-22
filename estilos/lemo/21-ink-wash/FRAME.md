---
version: 1
name: "Lemo Opuscar 21 · Tinta china y aguada"
category: animated
formats: ["16:9", "9:16"]
description: "Aguada oriental sumi-e sobre papel de arroz cálido con amplio vacío compositivo, montañas en tinta diluida, pincelada seca rápida y sello bermellón cuadrado."
avoidFor: "Anuncios de descuento rápido, tecnología de consumo o gráficos de datos densos."
colors:
  ground: "#E8DFCC"
  mist: "#CFC5AE"
  wash: "#595248"
  ink: "#23201C"
  accent: "#B02E22"
  muted: "#877D6B"
typography:
  base:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.66
      "9:16": 4.6
    lineHeight: 1.2
    color: wash
  emphasis:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.38
      "9:16": 6.6
    lineHeight: 1.05
    upper: true
    color: ink
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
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
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 500
  "9:16":
    avgShotSec: 2.1
    jumpCuts: none
    maxSilenceMs: 450
motion:
  transitions: [fade, match]
scenes:
  - id: niebla-montes
    kind: fullscreen
    when: "Al establecer la atmósfera serena y dejar que el vacío del papel respire."
    recipe: "Tres cadenas montañosas en aguadas progresivas de tinta diluida flotan en la mitad inferior sobre papel de arroz #E8DFCC dejando el tercio superior casi vacío."
  - id: trazo-seco
    kind: graphic
    when: "En el gesto decisivo o punto de inflexión poético del relato."
    recipe: "Una única pincelada rápida de tinta seca (con fibras separadas tipo feibai) cruza el lienzo en menos de un segundo contrastando con la quietud de la niebla."
  - id: sello-bermellon
    kind: text
    when: "Al firmar el cierre con sobriedad editorial."
    recipe: "En el espacio vacío superior derecho cae un sello cuadrado rojo bermellón #B02E22 que equilibra el titular en Cormorant Garamond."
surfaces:
  background: texture
  grain: 0.16
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -16
  sfx: subtle
  sfxRule: "Rozadura rápida de pincel de cerda al cruzar el trazo seco y golpe mudo de sello."
banned:
  - "Llenar más del 60 % del cuadro con tinta oscura sin espacio negativo (liubai)"
  - "Añadir colores brillantes fuera de la tinta negra, sus aguadas grises y el sello bermellón"
  - "Usar tipografías sans-serif gruesas o cajas opacas de subtítulos"
  - "Acelerar la deriva de las montañas con cortes nerviosos"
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

Dejar que el espacio en blanco hable tanto como la tinta. Este estilo bebe de la pintura oriental *sumi-e* y *shanshui*: tres profundidades de gris diluido sobre papel de arroz cálido, un único gesto veloz de pincel seco cuando llega el clímax y el acento mínimo de un sello bermellón para cerrar.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** marcas culturales y artesanales, poesía visual, relatos épicos sobrios, cabeceras contemplativas, filosofía o ensayo.
- **Evitar en:** ofertas comerciales agresivas, tutoriales de pantallas o boletines de cifras rápidas.

## Composición, movimiento y transiciones

- **Espacio negativo obligatorio:** reserva al menos el 40 % del papel `#E8DFCC` libre de tinta en la parte superior para alojar la tipografía editorial `Cormorant Garamond` sin cajas ni contornos.
- **Contraste de velocidades:** niebla y cordilleras casi inmóviles frente a una sola pincelada enérgica con cerdas abiertas (*flying-white*) en 850 ms.
- **Transiciones:** disolvencias suaves y evolución continua sobre el mismo papel; el sello `#B02E22` entra con rebote mínimo al final.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): montaña, niebla y un solo gesto sobre el río.

- **0,00 – 2,20 s (`niebla-montes`):** tres cordilleras en aguada gris desplazándose suavemente bajo el titular `NIEBLA SOBRE LA CUMBRE`.
- **2,20 – 4,40 s (`trazo-seco`):** pincelada seca en arco rápido dividiendo el agua (`TRAZO SECO DE TINTA`).
- **4,40 – 6,60 s (`sello-bermellon`):** cae el sello bermellón `TINTA VIVA` arriba a la derecha cerrando el cuadro (`MONTES EN AGUADA`).

## Límites y márgenes de exploración

- **Fijo:** monocromo cálido en tintas de negro humo + único sello bermellón `#B02E22`, papel de arroz visible y respeto estricto al vacío compositivo.
- **Flexible:** motivo natural (montaña, bambú, agua, pájaro o caligrafía abstracta) y texto del sello.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** cordilleras apaisadas abajo, titular arriba a la izquierda y sello en la esquina superior derecha.
- **En 9:16 (vertical, Reels y Shorts):** adopta proporción de pergamino vertical (*kakemono*): montañas bajas cerca del tercio inferior (encima de 380 px), enorme cielo vacío en el centro con el trazo seco descendiendo en diagonal y sello bermellón junto al titular en la zona superior segura (a 200 px del techo).

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 actos): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,66` (34 px) y `typography.emphasis.cqw.16:9 = 4,38` (56 px).

## Crédito

Adaptación propia inspirada en el estilo `ink-wash` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
