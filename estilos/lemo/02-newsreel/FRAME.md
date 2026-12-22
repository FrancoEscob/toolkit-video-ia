---
version: 1
name: "Lemo Opuscar 02 · Noticiero años 20"
category: recorded
formats: ["16:9", "9:16"]
description: "Crónica histórica con estética de nitrato de los años veinte: sepia plateado a 16 fps, intertítulos ornamentales Art Déco, rayas de proyector y cierre en iris."
avoidFor: "Tutoriales modernos de software o lanzamientos tecnológicos donde el grano antiguo resta credibilidad."
colors:
  ground: "#11100E"
  sepia: "#2A2621"
  ink: "#F2ECE0"
  accent: "#D6C7A9"
  muted: "#9C9486"
typography:
  base:
    fontFamily: Oswald
    fallback: "Arial Narrow, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 3.8
    lineHeight: 1.15
    tracking: 0.04
    upper: true
    color: ink
  emphasis:
    fontFamily: Playfair Display
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.84
      "9:16": 6.6
    lineHeight: 1.06
    tracking: 0.01
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.08
    upper: true
    color: muted
captions:
  grouping:
    words: [4, 8]
    breakOnPauseMs: 400
  emphasis:
    triggers: [name, number, contrast]
    rate: "1/4"
    neverConsecutive: true
    treatment: [weight, color]
  entrance:
    kind: fade
    ms: 160
    ease: "linear"
    by: line
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 880
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 440
      maxWidthPx: 860
      align: center
  case: upper
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: tight
    maxSilenceMs: 320
  "9:16":
    avgShotSec: 1.9
    jumpCuts: tight
    maxSilenceMs: 260
motion:
  transitions: [cut, mask]
  broll:
    everySec: 3.5
    maxSec: 2.8
    kind: [footage, proof]
surfaces:
  background: footage
  grain: 0.22
  shadow: none
  radiusPx: 26
audio:
  musicUnderVoiceDb: -20
  lufs: -14
  sfx: subtle
  sfxRule: "Cliqueteo continuo de proyector muy bajo y piano ragtime suave; sin efectos modernos."
banned:
  - "Colores saturados o neón dentro de la ventanilla de archivo"
  - "Animaciones elásticas con rebote o transiciones de zoom digital"
  - "Tipografías geométricas futuristas en los intertítulos"
  - "Movimiento ultrafluido a 60 fps en el material de archivo"
  - "Mezclar intertítulos largos de más de dos líneas principales"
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
  - audio
  - surfaces
---
## Intención

Evocar la autoridad nostálgica y el humor seco de un noticiario de cine mudo de los años veinte. El espectador siente que está viendo un rollo recién rescatado del archivo: marco con esquinas redondeadas, cadencia entrecortada a 16 fps, intertítulos con filetes dobles y cierre en iris circular.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** relatos históricos, modas y efemérides de otra época, aniversarios de marca, curiosidades culturales o contrastes entre hace un siglo y hoy.
- **Evitar en:** demos de producto actual, anuncios de respuesta directa o explicaciones técnicas con capturas de pantalla modernas.

## Composición, movimiento y transiciones

- **Ventanilla académica y artefactos de nitrato:** encuadra el material en una ventanilla 4:3 centrada con esquinas redondeadas (26 px), temblor leve de compuerta (2–3 px), parpadeo de exposición, polvo fino y rayas verticales intermitentes.
- **Cadencia:** cuantiza el movimiento del archivo a 16 fotogramas por segundo para recuperar el paso acelerado de la manivela manual.
- **Intertítulos Art Déco:** fondo `#151310`, doble filete fino en `#D6C7A9`, diamantes en las cuatro esquinas, titular en `Playfair Display` negrita y subtítulo breve en `Oswald` mayúsculas.
- **Transiciones:** corte limpio entre intertítulo y plano de acción; cierre con máscara circular en iris que reduce el encuadre hacia el centro.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): crónica de 1928 sobre el primer tranvía eléctrico de una plaza.

- **0,00 – 2,10 s (Intertítulo):** tarjeta Art Déco «CRÓNICA ARCHIVADA · OCTUBRE DE 1928 — EL PRIMER TRANVÍA ELÉCTRICO DE LA PLAZA».
- **2,10 – 4,40 s (Plano de archivo a 16 fps):** paso rápido del tranvía ante arcos de piedra y peatones con sombrero; faldón inferior en mayúsculas «LOS VECINOS APLAUDEN EL PRIMER RECORRIDO SIN CARBÓN».
- **4,40 – 6,40 s (Cierre en iris):** la ventanilla se cierra en círculo sobre «1928 — 2026 · EL MISMO TRAZADO, UN SIGLO DESPUÉS».

## Límites y márgenes de exploración

- **Fijo:** paleta monocroma cálida en sepia plateado, doble marco en los intertítulos, cadencia a 16 fps y ausencia total de gráficos modernos.
- **Flexible:** intensidad del grano y las rayas, uso de perforaciones laterales en 16:9 y número de intertítulos según el guion.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** ventanilla 4:3 centrada de 940×660 px con perforaciones sutiles en los márgenes negros laterales.
- **En 9:16 (vertical, Reels y Shorts):** elimina las bandas laterales y ocupa todo el ancho con una ventanilla vertical redondeada (960×1 280 px) centrada entre 180 px del techo y 460 px del fondo para despejar la interfaz móvil; parte el titular del intertítulo en tres líneas breves.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 planos): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,34` (30 px), `typography.emphasis.cqw.16:9 = 4,84` (62 px) y `captions.entrance.ms = 160 ms`.

## Crédito

Adaptación propia inspirada en el estilo `newsreel` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
