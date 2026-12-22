---
version: 1
name: "Lemo Opuscar 77 · Tubos de neón de noche"
category: animated
formats: ["16:9", "9:16"]
description: "Rótulos de vidrio y gas neón sobre muro oscuro de ladrillo con parpadeo de encendido, lluvia nocturna, reflejos en asfalto mojado y contraste cian, magenta y ámbar."
avoidFor: "Informes corporativos diurnos, hojas de datos extensas o comunicaciones médicas y legales formales."
colors:
  ground: "#0A0B0F"
  ink: "#FFFFFF"
  accent: "#FF3D8A"
  cyanNeon: "#32F0FF"
  amberNeon: "#FFB84D"
  brickDark: "#121319"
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
    fontFamily: Syne
    fallback: "Arial Black, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.3
      "9:16": 8.2
    lineHeight: 1.05
    tracking: 0.02
    upper: true
    color: accent
  captionTag:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: cyanNeon
captions:
  grouping:
    words: [1, 4]
    breakOnPauseMs: 220
  emphasis:
    triggers: [claim, name, promise]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: pop
    ms: 160
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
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
  case: upper
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: tight
    maxSilenceMs: 160
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 140
motion:
  transitions: [cut, fade, mask]
  broll:
    everySec: 5
    maxSec: 3
    kind: [footage, graphic]
scenes:
  - id: encendido-gas
    kind: graphic
    when: Al arrancar el vídeo o presentar la marca con tensión nocturna.
    recipe: Muestra los tubos apagados sobre ladrillo oscuro (#121319) y enciende primero el marco cian con dos parpadeos breves de cebador antes de fijar la luz.
  - id: emblema-rotulo
    kind: object
    when: Al revelar el icono o mascota en tubo doblado junto al titular principal.
    recipe: Enciende el emblema magenta (#FF3D8A) en triple pasada (halo exterior, tubo saturado y núcleo blanco incandescente) con rebote de luz real sobre la pared.
  - id: reflejo-asfalto
    kind: fullscreen
    when: Al sostener el rótulo completo con atmósfera de calle nocturna bajo la lluvia.
    recipe: Enciende el tercer circuito ámbar (#FFB84D), añade lluvia diagonal fina y reflejos horizontales ondulantes en el suelo mojado inferior.
surfaces:
  background: texture
  grain: 0.04
  shadow: none
  radiusPx: 24
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: full
  lufs: -13
  sfx: punchy
  sfxRule: Zumbido eléctrico breve y chasquido de reactancia al encender cada circuito de neón, con lluvia suave de fondo.
banned:
  - "Usar texto con resplandor digital plano sin núcleo blanco interior ni rebote en la pared"
  - "Mantener parpadeos constantes rápidos que incomoden la vista (máximo 3 destellos al encender)"
  - "Mezclar más de tres gases de neón a la vez en el mismo cartel"
  - "Poner párrafos largos dentro de tubos luminosos ilegibles"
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
  - typography.captionTag
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Dar a aperturas de locales, eventos nocturnos, identificadores de festival o piezas musicales el atractivo táctil de un escaparate de neón bajo la lluvia. La luz real de los tubos tiñe el ladrillo y se refleja en el asfalto, haciendo que hasta una frase de tres palabras tenga presencia cinematográfica.

## Cuándo usarlo y límites

- **Úsalo en:** aperturas de negocio, identidades nocturnas, eventos, festivales, videoclips urbanos, relatos cortos con mascota en neón y rótulos superpuestos a grabaciones nocturnas.
- **Límites:** cada cartel tolera pocas palabras (2–5 en el titular). Respetar la regla de fotosensibilidad: el parpadeo de encendido ocurre solo al arrancar cada circuito y luego la luz queda estable.

## Composición, movimiento y transiciones

- **Triple capa física de tubo:** 1) halo difuso amplio (`shadowBlur 38`) teñido del color del gas, 2) cuerpo saturado del vidrio, y 3) núcleo de plasma casi blanco al 70 % del grosor. Además, cada tubo encendido proyecta un halo radial tenue sobre el muro de ladrillo detrás.
- **Tres circuitos escalonados:** cian (`#32F0FF`) en el marco y flechas, magenta (`#FF3D8A`) en el icono y palabra principal, y ámbar cálido (`#FFB84D`) en detalles y subtítulo.
- **Suelo mojado:** el cuarto inferior recoge reflejos horizontales ondulantes de los tres colores junto a gotas diagonales sutiles.

## Ejemplos concretos del estilo

1. **Encendido de escaparate nocturno bajo lluvia (6 s, como en la muestra):**
   - `0,0–1,3 s`: parpadeo eléctrico del marco cian y entrada de «DE NEÓN» sobre la fachada oscura de ladrillo.
   - `1,3–2,8 s`: ignición del emblema geométrico magenta y titular «NOCHE», con reflejos encendiéndose al instante en el pavimento mojado.
   - `2,8–6,0 s`: activación del circuito ámbar con el reclamo inferior y pulso suave de la flecha luminosa bajo lluvia continua.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** emblema a la izquierda y rótulo tipográfico a la derecha dentro de un cartel horizontal apaisado; énfasis en 5,3 cqw.
- **En 9:16 (Reels):** convierte el cartel en banderola vertical apilando el emblema arriba, el titular grande en 8,2 cqw en el centro y el reflejo mojado al pie, dejando la franja inferior libre para subtítulos y botones móviles.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases de encendido y sostén en 6,0 s).
- `typography.emphasis.cqw.16:9`: `5,3` cqw (`68 px` en `1280 px`).
- `typography.base.cqw.16:9`: `2,0` cqw (`25 px` en `1280 px`).
- `colors.ground` (`#0A0B0F`), `colors.ink` (`#FFFFFF`) y `colors.accent` (`#FF3D8A`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `neon-tubes` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT (sin glifos de terceros), con rótulos y muestra audiovisual 100 % originales.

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
