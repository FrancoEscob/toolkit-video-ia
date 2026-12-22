---
version: 1
name: "Lemo Opuscar 11 · Óleo impasto"
category: animated
formats: ["16:9", "9:16"]
description: "Pintura al óleo espesa construida con cientos de pinceladas de espátula en relieve: aristas iluminadas, microsombras físicas y floración radial de color cálido."
avoidFor: "Tablas densas de datos, tutoriales paso a paso o gráficos técnicos que necesiten líneas finas."
colors:
  ground: "#231E26"
  slate: "#3E4861"
  ink: "#FBF4E4"
  accent: "#F4B93E"
  crimson: "#C93B2B"
typography:
  base:
    fontFamily: Playfair Display
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.18
    color: ink
  emphasis:
    fontFamily: Playfair Display
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.69
      "9:16": 6.8
    lineHeight: 1.05
    italic: true
    color: accent
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: none
    maxSilenceMs: 350
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 300
motion:
  transitions: [fade, zoom]
scenes:
  - id: plaza-penumbra
    kind: fullscreen
    when: "Al establecer el contraste inicial entre frialdad ambiental y el primer foco emocional."
    recipe: "Campo de más de 400 pinceladas direccionales en azul pizarra con arista de luz y sombra proyectada; en el centro se enciende una sola fuente ámbar."
  - id: expansion-cromatica
    kind: fullscreen
    when: "En el giro emocional donde el color se contagia al resto del cuadro."
    recipe: "Una onda radial convierte progresivamente los trazos fríos en remolinos espesos de ocre, carmesí y dorado con rotación suave."
  - id: plenitud-oleo
    kind: fullscreen
    when: "Al culminar la pieza con la escena completamente iluminada."
    recipe: "El lienzo entero vibra en croma cálido bajo la farola central; la placa inferior oscura sostiene el título en serif cursiva dorada."
surfaces:
  background: texture
  grain: 0.16
  shadow: cast
  radiusPx: 10
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: full
  lufs: -14
  sfx: none
  sfxRule: "La música orquestal, piano o vals guía la expansión cromática sin efectos añadidos."
banned:
  - "Superficies vectoriales lisas sin relieve de espátula"
  - "Colocar texto directo sobre pinceladas vivas sin cartela oscura de respaldo"
  - "Sobrecargar con más de una frase por escena"
  - "Cortes rápidos tipo montaje de noticias"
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

Aportar peso pictórico, textura física y carga emocional a historias breves de arte, cultura o marca. Toda la imagen se compone de pinceladas gruesas orientadas en flujo curvo —cada una con su pequeña sombra y brillo de arista— que pasan del gris azulado frío al dorado y carmesí conforme crece el relato.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** vídeos musicales, campañas emocionales, relatos culturales, anuncios de autor, piezas de marca con fuerte atmósfera.
- **Evitar en:** explicaciones con muchos pasos, comparativas numéricas o vídeos didácticos con esquemas finos.

## Composición, movimiento y transiciones

- **Pincelada con relieve:** cada trazo de espátula combina micro-sombra inferior oscura, cuerpo saturado y arista especular clara en el borde superior.
- **Flujo direccional:** los trazos rodean el foco central de luz en espirales concéntricas, evitando el ruido aleatorio.
- **Lectura tipográfica protegida:** sobre una materia visual tan rica, los títulos van siempre dentro de una placa oscura semitransparente `#161118` con borde fino dorado para mantener el contraste intacto.
- **Transiciones:** transformación cromática continua en onda y fundidos suaves; nada de cortes secos abruptos.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): una farola solitaria que enciende una plaza lluviosa.

- **0,00 – 2,15 s (`plaza-penumbra`):** plaza nocturna en azules pizarra con la farola central encendiendo el primer halo dorado.
- **2,15 – 4,35 s (`expansion-cromatica`):** el radio cálido crece hacia los bordes tiñendo los trazos de ámbar, naranja y carmesí con ligero giro pictórico.
- **4,35 – 6,40 s (`plenitud-oleo`):** todo el cuadro brilla en óleo cálido sobre el cierre «Toda la noche vibra en luz cálida · *Materia, trazo y emoción*».

## Límites y márgenes de exploración

- **Fijo:** sensación táctil de pintura espesa con luz rasante, transición de temperatura frío → cálido (o inversa con intención clara) y placa de contraste para el texto.
- **Flexible:** paleta emocional elegida, foco de luz (farola, paraguas, ventana, horizonte) y cadencia según el tempo musical.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** composición centrada con gran amplitud de remolinos a ambos lados y placa tipográfica inferior de 960 px.
- **En 9:16 (vertical, Reels y Shorts):** sube el foco de la farola al tercio superior (y ≈ 580 px) para que la onda de color caiga hacia abajo en vertical, y coloca la placa tipográfica a 420 px del borde inferior en dos líneas compactas.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 actos visuales): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 4,69` (60 px).

## Crédito

Adaptación propia inspirada en el estilo `impasto` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
