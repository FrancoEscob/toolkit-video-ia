---
version: 1
name: "Lemo Opuscar 07 · Pizarra táctica deportiva"
category: recorded
formats: ["16:9", "9:16"]
description: "Análisis deportivo televisivo sobre plano real: congelado de jugada, foco amarillo al jugador, flechas cian de desmarque, pantalla dividida con radar 2D y mapa de remates."
avoidFor: "Contenido emocional o narrativas sin acción espacial que analizar."
colors:
  ground: "#0B1217"
  pitch: "#184D33"
  ink: "#F4F7FA"
  accent: "#FFD400"
  cyan: "#3FD8FF"
  danger: "#FF3B30"
typography:
  base:
    fontFamily: Oswald
    fallback: "Arial Narrow, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.03
      "9:16": 3.5
    lineHeight: 1.15
    tracking: 0.02
    color: ink
  emphasis:
    fontFamily: Oswald
    fallback: "Arial Narrow, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.22
      "9:16": 6.2
    lineHeight: 1.02
    tracking: 0.01
    upper: true
    color: accent
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: cyan
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: tight
    maxSilenceMs: 220
  "9:16":
    avgShotSec: 1.9
    jumpCuts: tight
    maxSilenceMs: 180
motion:
  transitions: [cut, zoom]
  broll:
    everySec: 3.0
    maxSec: 2.8
    kind: [footage, graphic, proof]
surfaces:
  background: footage
  grain: 0.04
  shadow: none
  radiusPx: 6
audio:
  musicUnderVoiceDb: -22
  lufs: -14
  sfx: punchy
  sfxRule: "Clic seco al congelar el fotograma y barrido corto al trazarse la flecha táctica."
banned:
  - "Dibujar más de tres trazos tácticos simultáneos sobre el mismo congelado"
  - "Usar trazos sin halo oscuro de respaldo sobre césped muy iluminado"
  - "Ocultar el marcador o el minuto cuando cambia la cámara"
  - "Poner colores tácticos del mismo tono que el césped"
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

Explicar en segundos por qué ocurre una jugada decisiva. El video alterna acción real con congelados limpios donde el césped se oscurece ligeramente para que el foco amarillo, el espacio libre en rojo y la trayectoria en cian se lean al instante como en una retransmisión de análisis profesional.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** análisis de fútbol, baloncesto o tenis, resúmenes tácticos de jornada, videos de entrenadores, desgloses de errores y aciertos espaciales.
- **Evitar en:** vlogs personales o charlas sin jugadas ni diagramas de posición.

## Composición, movimiento y transiciones

- **Marcador fijo superior izquierdo:** pastilla compacta `#0F171F` con barra lateral amarilla `#FFD400`, resultado y minuto de la jugada.
- **Congelado con telestrator:** tras 0,7 s de movimiento real, el plano se congela con un velo oscuro del 48 %; aparece un aro elíptico amarillo bajo el jugador clave, un polígono rojo translúcido marcando el hueco defensivo y una curva cian animada indicando el pase.
- **Doble vista y cierre estadístico:** paso a pantalla dividida (radar táctico 2D + métricas de desmarque) y cierre con mapa de remates proporcional al peligro (`xG`).
- **Transiciones:** corte en seco al pasar del congelado al radar y zoom rápido sobre el corredor analizado.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): desglose de un pase a la espalda en el minuto 78.

- **0,00 – 2,30 s (Acción y congelado):** avance de los atacantes hasta congelarse en 0,70 s; aro amarillo en el dorsal 9, hueco rojo en defensa, flecha curva cian y rótulo `ESPACIO A LA ESPALDA`.
- **2,30 – 4,40 s (Pantalla dividida):** radar táctico 2D a la izquierda con desmarque discontinuo y panel derecho `+18 METROS GANADOS` con velocidad punta y separación.
- **4,40 – 6,40 s (Mapa de remates):** área rival con 4 ocasiones escaladas por peligro y resumen `4 OCASIONES · 2,1 xG`.

## Límites y márgenes de exploración

- **Fijo:** código de color inequívoco (amarillo = jugador foco, cian = trayectoria/pase, rojo = vulnerabilidad), oscurecimiento ligero al congelar y marcador estable.
- **Flexible:** deporte analizado (campo de fútbol, pista de baloncesto o tenis), número de métricas en el panel derecho y duración del congelado según la locución.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** campo apaisado completo en el congelado y división izquierda/derecha para radar + métricas.
- **En 9:16 (vertical, Reels y Shorts):** recorta el plano real en encuadre vertical siguiendo al portador del balón; coloca el radar 2D en la mitad superior y las métricas debajo (por encima de 380 px del borde inferior), y desplaza el marcador a 120 px del techo para librar la barra superior móvil.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 bloques): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,03` (26 px) y `typography.emphasis.cqw.16:9 = 4,22` (54 px).

## Crédito

Adaptación propia inspirada en el estilo `telestrator` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
