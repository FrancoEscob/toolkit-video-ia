---
version: 1
name: "Lemo Opuscar 83 · Diorama de estilo Memphis"
category: animated
formats: ["16:9", "9:16"]
description: "Diorama geométrico vibrante inspirado en el diseño Memphis con río en S, arcos, lunares y un árbol central que se encoge y rebota para cambiar la paleta por estaciones."
avoidFor: "Documentales solemnes, noticias de crisis o marcas corporativas ultraconservadoras en tonos neutros."
colors:
  ground: "#E3EAFA"
  ink: "#171C2E"
  accent: "#FF5A5F"
  sunYellow: "#FFD234"
  riverBlue: "#2F5BFF"
  mintGreen: "#3CBE7E"
  bubblePink: "#FF7EB3"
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
    fontFamily: Space Grotesk
    fallback: "Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.7
      "9:16": 7.4
    lineHeight: 1.04
    tracking: -0.02
    color: accent
  badge:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: sunYellow
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 220
  emphasis:
    triggers: [contrast, claim, promise]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, highlight-box]
  entrance:
    kind: pop
    ms: 180
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 110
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
    avgShotSec: 1.5
    jumpCuts: tight
    maxSilenceMs: 160
  "9:16":
    avgShotSec: 1.5
    jumpCuts: tight
    maxSilenceMs: 150
motion:
  transitions: [match, cut]
scenes:
  - id: diorama-base
    kind: object
    when: Al presentar un escenario lúdico, una cabecera web o un bucle ambiental en una sola toma.
    recipe: Coloca una losa isométrica flotante con borde grueso azul marino (#171C2E), un río sinuoso con ondas animadas, arcos sólidos, bloques con lunares y esferas flotantes.
  - id: rebote-estacional
    kind: object
    when: Al pasar de una fase, estación, plan o estado de ánimo al siguiente sin cambiar de plano.
    recipe: "Comprime el árbol geométrico principal verticalmente (escala vertical 0,62) y lánzalo en rebote elástico (1,24 → 1,0); justo en el punto de expansión cambia toda la paleta de cielo, copa y terreno."
  - id: bucle-ciclico
    kind: fullscreen
    when: Al cerrar un ciclo completo (cuatro estaciones, cuatro trimestres o cuatro fases de proceso).
    recipe: Sincroniza los indicadores inferiores de fase con cada cambio de paleta de modo que el último estado pueda enlazar sin costura con el primero.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 14
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: full
  lufs: -14
  sfx: punchy
  sfxRule: Un muelle elástico breve («boing» seco y moderno) justo en el rebote del árbol que dispara el cambio de estación.
banned:
  - "Añadir degradados fotorrealistas o texturas sucias que rompan la planitud Memphis"
  - "Omitir el trazo negro/marino definido (3 px) que cohesiona las formas geométricas"
  - "Cambiar de escenario con cortes bruscos en lugar de transformar la misma maqueta en vivo"
  - "Saturar con confeti frenético que compita con el árbol y el arco principales"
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
  - typography.badge
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Dar energía inmediata a cabeceras web, bucles ambientales, campañas estacionales y transiciones de marca usando la alegría geométrica del diseño Memphis. Un solo escenario isométrico cambia entero con un gesto físico contagioso.

## Cuándo usarlo y límites

- **Úsalo en:** cabeceras de producto creativo, bucles de temporada, explicaciones de ciclos (estaciones, trimestres, fases de cliente), marcas juveniles y piezas de cultura digital.
- **Límites:** la gracia está en la simplicidad geométrica y la limpieza del trazo. Limita los objetos sobre la losa a 4–5 piezas icónicas (río, árbol, arco, bloque de lunares y esfera) para que respire.

## Composición, movimiento y transiciones

- **Estilo gráfico Memphis:** colores planos vibrantes (`#FF5A5F`, `#FFD234`, `#2F5BFF`, `#3CBE7E`, `#FF7EB3`), contornos firmes de 3 px en azul tinta (`#171C2E`), lunares y confeti geométrico suave en el cielo.
- **El disparador físico:** cada 1,5 s el árbol grande se agacha y rebota (`squash & stretch` con conservación de volumen `scaleX = 1 / √scaleY`), sirviendo de detonante visual para el cambio instantáneo de paleta sin cortar la cámara.

## Ejemplos concretos del estilo

1. **Cuatro estaciones en un solo plano (6 s, como en la muestra):**
   - `0,0–1,5 s`: Primavera — cielo azul lavanda, hierba menta, copa rosa y amarilla.
   - `1,5–3,0 s`: Verano — cielo vainilla solar, terreno turquesa y copa amarilla con arco azul.
   - `3,0–4,5 s`: Otoño — cielo melocotón, loma naranja coral y copa bermellón.
   - `4,5–6,0 s`: Invierno — cielo azul claro, terreno nevado blanco y copa azul cobalto.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** titular y etiqueta de estación arriba a la izquierda (4,7 cqw), diorama amplio centrado-abajo ocupando el 70 % del ancho.
- **En 9:16 (Reels):** coloca la etiqueta y el titular en el cuarto superior (7,4 cqw), escala la losa isométrica al 85 % del ancho en el tercio medio vertical y sitúa los puntos de estación justo encima de los 420 px inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 4 estaciones):
- `rhythm.16:9.avgShotSec`: `1,5` s (4 estaciones de 1,5 s en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,7` cqw (`60 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#E3EAFA`), `colors.ink` (`#171C2E`) y `colors.accent` (`#FF5A5F`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `memphis-diorama` (**Memphis Diorama** de **EianLu**, `https://x.com/EianLu`, incluido en **Lemo-Opuscar** de **Lemomo (LemoLab)**, `https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con diorama procedimental y muestra audiovisual originales.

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
