---
version: 1
name: "Lemo Opuscar 06 · Montaje constructivista"
category: recorded
formats: ["16:9", "9:16"]
description: "Montaje dialéctico inspirado en el cartel constructivista: cuñas diagonales rojas, blanco y negro de alto contraste, tipografía condensada y cortes secos de choque."
avoidFor: "Marcas de bienestar suave, lujo minimalista o historias íntimas que requieran calma."
colors:
  ground: "#141210"
  cream: "#E5D9BE"
  ink: "#EDE4D0"
  accent: "#D52B1E"
  steel: "#3D3833"
typography:
  base:
    fontFamily: Oswald
    fallback: "Arial Narrow, sans-serif"
    weight: 600
    cqw:
      "16:9": 2.66
      "9:16": 4.4
    lineHeight: 1.08
    tracking: 0.03
    upper: true
    color: ink
  emphasis:
    fontFamily: Anton
    fallback: "Impact, Arial Narrow, sans-serif"
    weight: 400
    cqw:
      "16:9": 7.19
      "9:16": 10.5
    lineHeight: 0.96
    tracking: 0.01
    upper: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    tracking: 0.08
    upper: true
    color: cream
captions: null
rhythm:
  "16:9":
    avgShotSec: 1.5
    jumpCuts: aggressive
    maxSilenceMs: 0
  "9:16":
    avgShotSec: 1.25
    jumpCuts: aggressive
    maxSilenceMs: 0
motion:
  transitions: [cut, slide, mask]
  broll:
    everySec: 2
    maxSec: 1.8
    kind: [footage, graphic]
surfaces:
  background: texture
  grain: 0.14
  shadow: none
audio:
  musicUnderVoiceDb: null
  lufs: -13
  sfx: punchy
  sfxRule: "Golpe percusivo seco en cada diagonal o sello circular; nunca colas largas de reverberación."
banned:
  - "Añadir un cuarto color fuera de negro, papel crema y rojo bermellón"
  - "Usar sombras difusas, bordes muy redondeados o degradados suaves"
  - "Dejar titulares planos horizontales durante todo el vídeo sin tensión diagonal"
  - "Bajar el contraste del metraje a tonos pastel"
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
  - audio
  - surfaces
---
## Intención

Golpear con economía geométrica. El montaje constructivista enfrenta dos planos por contraste visual o conceptual —la máquina frente a la cifra, el cartel frente al archivo— usando solo tres tintas (negro carbón, crema de prensa y rojo `#D52B1E`), diagonales cortantes y cortes rítmicos de choque.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** historias industriales, hitos de construcción, logros colectivos, manifiestos de marca, campañas de impacto con cifras contundentes.
- **Evitar en:** testimonios pausados, formación tranquila o productos de estética delicada.

## Composición, movimiento y transiciones

- **Tríada cromática estricta:** negro `#141210`, papel crema `#E5D9BE` y rojo `#D52B1E`. El material grabado se trata en blanco y negro de contraste duro para integrarse como plancha fotográfica.
- **Geometría en tensión:** cuñas diagonales rojas que irrumpen en 280 ms, pantallas partidas de contraste (texto macizo a la izquierda, engranaje o movimiento mecánico a la derecha) y sellos circulares rojos con contadores numéricos.
- **Transiciones:** corte en seco al compás y barridos diagonales por máscara; cero disolvencias lentas.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): obra colectiva levantada en 180 días.

- **0,00 – 1,50 s (Cuña diagonal):** vigas de acero en blanco y negro cortadas por una cuña roja con titular `ACERO Y RITMO · OBRA COLECTIVA EN 180 DÍAS`.
- **1,50 – 3,00 s (Choque dialéctico):** izquierda en negro con `3 TURNOS SIN PAUSA`; derecha en crema con rueda dentada girando a velocidad constante.
- **3,00 – 4,50 s (Sello de cifra):** círculo rojo central con contador rápido hasta `480 VIGAS` sobre tiras de prensa.
- **4,50 – 6,00 s (Cartel final):** barra diagonal roja cruzando el lienzo con el lema `CONSTRUIR EN CADENA`.

## Límites y márgenes de exploración

- **Fijo:** paleta de tres colores, ausencia de sombras suaves, tipografía condensada en mayúsculas (`Anton` + `Oswald`) y cortes breves de 1,2–1,8 s.
- **Flexible:** ángulo de las diagonales (entre 6° y 18°), el motivo mecánico o fotográfico del archivo y la cifra protagonista.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** división izquierda/derecha en el choque dialéctico y barra diagonal amplia de esquina a esquina.
- **En 9:16 (vertical, Reels y Shorts):** convierte el choque dialéctico en división **superior/inferior** con línea inclinada a 10°, reduce la longitud del titular a 2 palabras por línea (`ACERO / Y RITMO`) y centra el sello circular en la mitad superior para no chocar con el pie de Instagram.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,00 s, 1280×720, 25 fps, 4 cortes exactos): `rhythm.16:9.avgShotSec = 1,50 s`, `typography.base.cqw.16:9 = 2,66` (34 px) y `typography.emphasis.cqw.16:9 = 7,19` (92 px).

## Crédito

Adaptación propia inspirada en el estilo `kino-montage` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
