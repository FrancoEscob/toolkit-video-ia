---
version: 1
name: "Lemo Opuscar 32 · Cartel serigrafiado"
category: animated
formats: ["16:9", "9:16"]
description: "Cartel turístico de mediados de siglo en serigrafía de tintas planas: siluetas simplificadas a sangre, grano de pantalla y billete troquelado que cuenta la ruta."
avoidFor: "Contenido oscuro forense o videos con muchas capturas de texto pequeño."
colors:
  ground: "#F3EAD8"
  ink: "#1F2A38"
  accent: "#D9583B"
  sea: "#2E6A94"
  sand: "#E5B567"
  pine: "#3C6B54"
typography:
  base:
    fontFamily: Oswald
    fallback: "Arial Narrow, sans-serif"
    weight: 600
    cqw:
      "16:9": 2.19
      "9:16": 3.8
    lineHeight: 1.12
    tracking: 0.04
    upper: true
    color: accent
  emphasis:
    fontFamily: Oswald
    fallback: "Arial Narrow, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.53
      "9:16": 6.8
    lineHeight: 1.0
    tracking: 0.02
    upper: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 1.95
    jumpCuts: tight
    maxSilenceMs: 220
motion:
  transitions: [slide, cut, mask]
scenes:
  - id: cartel-costa
    kind: fullscreen
    when: "Al presentar la primera parada del viaje con siluetas planas a sangre."
    recipe: "Cartel serigrafiado de cuatro tintas (arena, azul marino, terracota y crema) con faro y acantilado plano; arriba a la derecha un billete troquelado cuenta kilómetros y etapa."
  - id: barrido-montana
    kind: fullscreen
    when: "Al saltar a la siguiente etapa del itinerario como pasando un nuevo cartel."
    recipe: "Barrido limpio horizontal de 350 ms revela un segundo cartel de viaducto y sierra en verde pino y coral mientras el billete troquelado avanza a la etapa 02/03."
  - id: cierre-itinerario
    kind: fullscreen
    when: "Al rematar la campaña de destino o evento con una composición icónica."
    recipe: "Sol dorado central tras cordillera terracota sobre fondo azul mar y pie fijo de cartel en crema con titular condensado en Oswald."
surfaces:
  background: texture
  grain: 0.16
  shadow: none
  radiusPx: 6
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: "Chasquido de taladro de billete al sumar etapa y barrido corto de rasqueta en cada cambio de cartel."
banned:
  - "Usar degradados suaves o detalles fotorrealistas en los paisajes"
  - "Superar cinco tintas planas por cartel"
  - "Ocultar el zócalo tipográfico crema o mezclar fuentes ornamentales recargadas"
  - "Quitar la sensación de grano mate de pantalla serigráfica"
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

Evocar la elegancia optimista de los carteles de viaje serigrafiados de los años cincuenta y sesenta. Cada escena funciona como un póster coleccionable a sangre en 4–5 tintas planas sin degradados, unido al siguiente mediante un billete troquelado que marca la distancia o las paradas del recorrido.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** guías de destinos y turismo, cartelería animada de eventos y festivales, rutas y crónicas de viaje, campañas de marca solar y atemporal.
- **Evitar en:** informes técnicos oscuros, entrevistas largas o demostraciones de producto digital.

## Composición, movimiento y transiciones

- **Economía de tintas planas:** arena `#E5B567`, azul mar `#2E6A94`, terracota `#D9583B`, pino `#3C6B54`, tinta azul noche `#1F2A38` y papel crema `#F3EAD8`. Cero degradados, formas arquitectónicas y naturales reducidas a siluetas limpias.
- **Hilo conductor físico:** el billete troquelado con línea de puntos arriba a la derecha actualiza kilómetros y etapa (`01/03 → 03/03`) de manera continua por encima de los cambios de cartel.
- **Transiciones:** barrido limpio lateral de rasqueta (350 ms) y corte seco entre carteles.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): ruta atlántica de 1 240 km en tres carteles.

- **0,00 – 2,20 s (`cartel-costa`):** faro y acantilado plano con el billete avanzando (`ETAPA 01 · ACANTILADO DEL FARO — RUTA ATLÁNTICA`).
- **2,20 – 4,40 s (`barrido-montana`):** barrido horizontal hacia viaducto y sierra en verde pino (`ETAPA 02 · VIADUCTO DE SIERRA — TREN DE MONTAÑA`).
- **4,40 – 6,60 s (`cierre-itinerario`):** cierre icónico con sol arena sobre montañas terracota (`CARTEL SERIGRAFIADO`).

## Límites y márgenes de exploración

- **Fijo:** siluetas planas sin degradados, grano sutil de tinta mate, zócalo inferior crema con `Oswald` mayúsculas y contador de billete constante.
- **Flexible:** paleta regional de 4 tintas, paradas del itinerario y unidad del contador (kilómetros, días, ciudades o paradas).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** paisaje panorámico a sangre con billete arriba a la derecha y faldón inferior de 134 px.
- **En 9:16 (vertical, Reels y Shorts):** es el formato soñado del cartel de viaje clásico: coloca el billete troquelado a 130 px del borde superior, deja la ilustración vertical a sangre en los dos tercios superiores y sitúa el faldón crema de título justo encima de los 390 px inferiores libres de la interfaz.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 carteles): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,19` (28 px) y `typography.emphasis.cqw.16:9 = 4,53` (58 px).

## Crédito

Adaptación propia inspirada en el estilo `silkscreen-poster` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
