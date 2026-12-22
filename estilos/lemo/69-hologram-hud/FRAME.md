---
version: 1
name: "Lemo Opuscar 69 · Interfaz holográfica de ciencia ficción"
category: animated
formats: ["16:9", "9:16"]
description: "Escáner holográfico en malla 3D cian y ámbar sobre vacío azul oscuro, con haz de barrido volumétrico, retículas que fijan subsistemas y paneles de telemetría."
avoidFor: "Narrativas orgánicas, marcas artesanales o mensajes emocionales sin especificaciones técnicas."
colors:
  ground: "#050B14"
  ink: "#E6F8FF"
  accent: "#39E5FF"
  amber: "#FF8A3D"
  panel: "#071320"
  muted: "#9CC9DE"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.9
      "9:16": 3.8
    lineHeight: 1.25
    color: muted
  emphasis:
    fontFamily: Barlow Condensed
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.8
      "9:16": 7.4
    lineHeight: 1.0
    tracking: 0.02
    upper: true
    color: accent
  telemetry:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.2
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: amber
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 220
  emphasis:
    triggers: [number, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 170
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 108
      maxWidthPx: 900
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 430
      maxWidthPx: 840
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: tight
    maxSilenceMs: 160
  "9:16":
    avgShotSec: 1.7
    jumpCuts: tight
    maxSilenceMs: 140
motion:
  transitions: [cut, zoom, mask]
  broll:
    everySec: 5
    maxSec: 3
    kind: [product, graphic, screen]
  zoomOnEmphasis:
    scale: 1.08
    ms: 200
scenes:
  - id: barrido-malla
    kind: object
    when: Al presentar un hardware, vehículo o arquitectura por primera vez.
    recipe: Gira el objeto en malla holográfica cian (#39E5FF) sobre suelo de rejilla en perspectiva mientras un haz horizontal recorre la silueta de arriba abajo en 1,8 s.
  - id: bloqueo-reticulas
    kind: graphic
    when: Al desglosar tres piezas o subsistemas con cifras concretas.
    recipe: Encoge escuadras de objetivo sobre cada componente clave, traza líneas quebradas hacia los laterales y despliega tarjetas de telemetría con barra lateral ámbar o cian.
  - id: ficha-resumen
    kind: fullscreen
    when: Al cerrar el bloque técnico con el conjunto de métricas.
    recipe: Estabiliza la rotación del holograma en ángulo tres cuartos y abre una banda inferior con 4 datos técnicos en monoespaciada (peso, autonomía, carga y modo).
surfaces:
  background: grid
  grain: 0.03
  shadow: none
  radiusPx: 6
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: Zumbido eléctrico muy suave durante el barrido y un doble pitido limpio cada vez que una retícula fija un componente.
banned:
  - "Llenar la pantalla de ruido HUD ilegible o texto decorativo sin significado real"
  - "Usar más de dos colores emisivos principales (cian técnico y ámbar de alerta/núcleo)"
  - "Retículas que crucen por encima del titular principal"
  - "Velocidades de rotación mareantes que impidan leer las líneas guía"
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
  - typography.telemetry
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Explicar cómo funciona un producto físico, un dispositivo o un sistema complejo mediante la gramática visual de un escáner holográfico de ingeniería. Cada retícula y cada cifra sirven para aislar una pieza concreta sin abrumar al espectador.

## Cuándo usarlo y límites

- **Úsalo en:** recorridos de especificaciones técnicas, lanzamientos de hardware, ferias, videos de arquitectura de producto y comparativas de componentes.
- **Límites:** funciona mejor con 3 o 4 subsistemas bien diferenciados. Si intentas señalar 10 piezas a la vez, las líneas guía se cruzan y la telemetría deja de leerse.

## Composición, movimiento y transiciones

- **Luz y capas:** fondo abisal (`#050B14`) con foco radial azul petróleo (`#0C2136`), suelo de rejilla en perspectiva, líneas de barrido muy sutiles (cada 4 px) y malla emisiva en cian (`#39E5FF`) reservando el ámbar (`#FF8A3D`) para el núcleo energético o la métrica principal.
- **Animación de fijación:** las esquinas de cada retícula se contraen desde 38 px hasta 22 px con curva `easeOutExpo`, seguidas por la línea quebrada y el panel semitransparente (`rgba(7,19,32,0.86)`).
- **Superposición sobre video grabado:** se puede aplicar como capa HUD sobre planos oscuros de producto real usando modo de fusión `screen` para las líneas y manteniendo los paneles al 85 % de opacidad.

## Ejemplos concretos del estilo

1. **Escaneo de bicicleta eléctrica ficticia (6 s, como en la muestra):**
   - `0,0–2,0 s`: la silueta en malla 3D gira lentamente mientras el haz holográfico barre el chasis completo.
   - `2,0–4,0 s`: bloqueo escalonado cada 0,6 s sobre batería (`720 Wh · 140 km`), motor central (`85 Nm`) y freno hidráulico (`203 mm · ABS`).
   - `4,0–6,0 s`: estabilización del modelo con banda inferior de telemetría consolidada.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** el objeto ocupa el centro y las tarjetas de telemetría se abren a izquierda y derecha con líneas horizontales limpias; titular en 4,8 cqw.
- **En 9:16 (Reels):** coloca el objeto en el tercio central superior, apila las tarjetas de telemetría de una en una debajo del modelo (máximo 2 visibles simultáneamente) y sube el titular a 7,4 cqw evitando los 430 px inferiores reservados a la interfaz móvil.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases de 2,0 s).
- `typography.emphasis.cqw.16:9`: `4,8` cqw (`62 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#050B14`), `colors.ink` (`#E6F8FF`) y `colors.accent` (`#39E5FF`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `hologram-hud` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con modelo y muestra audiovisual originales.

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
