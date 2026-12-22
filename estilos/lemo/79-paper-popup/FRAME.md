---
version: 1
name: "Lemo Opuscar 79 · Libro desplegable de papel"
category: animated
formats: ["16:9", "9:16"]
description: "Escenarios troquelados en cartulina cálida que se despliegan al abrir un libro sobre la mesa, con pliegues marcados, sombras proyectadas y figuras de origami que saltan."
avoidFor: "Contenido técnico frío, métricas bursátiles densas o anuncios agresivos de respuesta directa."
colors:
  ground: "#FFFAF0"
  ink: "#2D241E"
  accent: "#E8413A"
  skyBlue: "#4AA3E0"
  meadow: "#4FAE4C"
  sunGold: "#FFD23F"
  kraft: "#9A6A3A"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.0
      "9:16": 3.8
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Fredoka
    fallback: "Arial Rounded MT Bold, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.7
      "9:16": 7.4
    lineHeight: 1.05
    color: accent
  folio:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: kraft
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 280
  emphasis:
    triggers: [promise, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: rise
    ms: 240
    ease: "cubic-bezier(0.34, 1.45, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 150
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 880
      align: center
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
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 1.9
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [match, mask, slide]
scenes:
  - id: apertura-pliego
    kind: object
    when: Al abrir un capítulo nuevo o presentar el escenario de una historia.
    recipe: Coloca las tapas abiertas sobre la mesa crema (#FFFAF0) con sombra central en el lomo y despliega desde el pliegue las montañas troqueladas en cartulina azul.
  - id: capas-relieve
    kind: graphic
    when: Al sumar elementos narrativos (praderas, edificios, molinos o personajes de papel).
    recipe: Levanta una segunda capa frontal con curva elástica (`easeOutBack`) dejando sombra proyectada hacia la derecha y doblez blanco brillante en cada arista central.
  - id: salto-origami
    kind: object
    when: Al romper la cuarta pared o marcar el giro principal del relato.
    recipe: Haz saltar una figura plegada de papel (como un pájaro de origami) desde el lomo hacia el aire por delante del escenario con aleteo suave.
surfaces:
  background: texture
  grain: 0.03
  shadow: cast
  radiusPx: 10
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Rozamiento real de cartulina al desplegar cada capa y un paso de página limpio al cambiar de escena.
banned:
  - "Superficies brillantes metálicas o plásticas que contradigan el papel mate"
  - "Elementos planos sin doblez central ni sombra arrojada sobre la página"
  - "Sobrecargar el pliego con más de tres planos de profundidad simultáneos"
  - "Cortar secamente sin gesto de pliegue o paso de página"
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
  - typography.folio
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir relatos de marca, tráilers de juegos, capítulos educativos o cuentos en un libro desplegable táctil. Cada escena se arma literalmente desde el pliegue central de la cartulina con sombras suaves y textura artesanal.

## Cuándo usarlo y límites

- **Úsalo en:** storytelling de marca, capítulos narrativos, trailers indie, literatura infantil, resúmenes de viaje o etapas de transformación.
- **Límites:** funciona mejor con formas geométricas claras y pocos planos (fondo, plano medio, figura móvil). Evita fotografías recortadas sin borde ni sombra de cartulina.

## Composición, movimiento y transiciones

- **Papel y dobleces:** soporte crema (`#FFFAF0` a `#E8D9BE`), tapas burdeos (`#8A2A2A`), sombra en el lomo y aristas dobladas remarcadas con una línea blanca translúcida para que cada pieza se sienta recortada y plegada.
- **Despliegue escalonado:** la capa trasera sube primero (`0,45–1,85 s`), la pradera y el molino en segundo lugar (`1,3–2,7 s`) y el elemento protagonista salta en tercer tiempo (`3,1–5,2 s`), siempre pivotando desde su bisagra en el papel.

## Ejemplos concretos del estilo

1. **Capítulo del valle y el pájaro de origami (6 s, como en la muestra):**
   - `0,0–2,0 s`: libro abierto sobre la mesa; las montañas azules con cumbres nevadas se levantan desde la costura central.
   - `2,0–3,6 s`: se despliegan las colinas verdes, el sol amarillo troquelado y un molino rojo cuyas aspas de cartulina giran suavemente.
   - `3,6–6,0 s`: un pájaro de origami rojo y amarillo despega del pliegue y vuela sobre la página abierta.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** libro apaisado completo a lo ancho del encuadre con titular arriba a la izquierda en 4,7 cqw.
- **En 9:16 (Reels):** encuadra el pliegue central del libro ocupando la mitad media-baja, deja que la capa trasera y la figura voladora suban hacia el centro vertical y coloca el titular en 7,4 cqw arriba, dejando libres los 420 px inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 capítulos visuales en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,7` cqw (`60 px` en `1280 px`).
- `typography.base.cqw.16:9`: `2,0` cqw (`25 px` en `1280 px`).
- `colors.ground` (`#FFFAF0`), `colors.ink` (`#2D241E`) y `colors.accent` (`#E8413A`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `paper-popup` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con escena troquelada y muestra audiovisual originales.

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
