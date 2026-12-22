---
version: 1
name: "Lemo Opuscar 93 · Cámara térmica de infrarrojos"
category: animated
formats: ["16:9", "9:16"]
description: "Termografía infrarroja en paleta Ironbow calibrada (-4 °C a +34 °C) con retícula puntual de temperatura y comparativa directa antes y después de una intervención."
avoidFor: "Contenido gastronómico apetitoso, retratos de belleza o piezas donde la escala de falso color térmico confunda al espectador."
colors:
  ground: "#05070D"
  ink: "#FFFBE6"
  accent: "#FFB703"
  hotRed: "#E63946"
  midViolet: "#6A1B9A"
  coldBlue: "#12183A"
  coolOk: "#7DFFA0"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.8
      "9:16": 3.6
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Barlow Condensed
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.4
      "9:16": 7.2
    lineHeight: 1.0
    upper: true
    color: accent
  sensor:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.2
      "9:16": 2.3
    tracking: 0.04
    upper: true
    color: ink
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 180
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 760
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 200
  "9:16":
    avgShotSec: 1.9
    jumpCuts: none
    maxSilenceMs: 180
motion:
  transitions: [fade, match, cut]
scenes:
  - id: diagnostico-ir
    kind: object
    when: Al revelar fugas de calor, sobrecargas eléctricas o fauna nocturna invisibles al ojo humano.
    recipe: Renderiza la escena con paleta Ironbow (índigo frío → púrpura → rojo → amarillo → blanco incandescente) manteniendo fija la barra vertical calibrada en °C a la derecha.
  - id: medicion-puntual
    kind: graphic
    when: Al cuantificar un foco concreto (ventana mal aislada, motor caliente o tubería).
    recipe: Fija la cruceta puntual sobre el foco más brillante y despliega una etiqueta oscura con borde ámbar mostrando la temperatura exacta (`+29,4 °C`).
  - id: comparativa-ahorro
    kind: object
    when: Al demostrar el impacto de una rehabilitación, reparación o mejora energética.
    recipe: Enfría progresivamente las fugas en 1,1 s hacia azul-índigo estable, baja la lectura puntual (`+29,4 °C → +6,2 °C`) y cambia el indicador a verde menta (`−62 % DE FUGA TÉRMICA`).
surfaces:
  background: gradient
  grain: 0.03
  shadow: none
  radiusPx: 6
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Clic de obturador de calibración NUC de cámara térmica al pasar del estado inicial al estado rehabilitado.
banned:
  - "Omitir la barra lateral calibrada con mínimo y máximo en grados Celsius"
  - "Usar filtros térmicos aleatorios sin coherencia física entre focos calientes y entorno frío"
  - "Esconder la emisividad o la lectura puntual cuando se afirma una mejora energética"
  - "Colocar texto amarillo sobre focos blancos incandescentes sin caja de respaldo oscura"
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
  - typography.sensor
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Hacer visible lo invisible —fugas térmicas, sobrecargas eléctricas, eficiencia energética o actividad nocturna— mediante el lenguaje inmediato de una cámara infrarroja calibrada. Un antes y después térmico convence en dos segundos sin necesidad de jerga técnica.

## Cuándo usarlo y límites

- **Úsalo en:** inspección energética y rehabilitación de edificios, instalaciones industriales y eléctricas, sostenibilidad, climatización y divulgación de fauna nocturna.
- **Límites:** exige mantener siempre la misma escala calibrada (`−4 °C` a `+34 °C`) en el antes y el después para que el enfriamiento visual sea honesto y comparable.

## Composición, movimiento y transiciones

- **Paleta Ironbow fiel:** azul noche muy frío (`#05070D` / `#12183A`) para el exterior invernal, púrpura (`#6A1B9A`) en muros templados, rojo (`#E63946`) y amarillo (`#FFB703`) en puentes térmicos, y blanco crema (`#FFFBE6`) en los picos de fuga.
- **Instrumento real:** barra vertical de escala a la derecha, lectura de emisividad (`ε = 0,95 · 8–14 µm`) abajo a la izquierda y cruceta puntual con tarjeta de temperatura viva.

## Ejemplos concretos del estilo

1. **Bloque residencial antes y después del aislamiento (6 s, como en la muestra):**
   - `0,0–2,4 s`: fachada nocturna en invierno mostrando fugas brillantes en ventanas, cubierta y tubería interior, más el capó caliente de un coche aparcado.
   - `2,4–4,0 s`: cruceta sobre el puente térmico principal marcando `FUGA DE CALOR · +29,4 °C`.
   - `4,0–6,0 s`: transición directa a la misma fachada rehabilitada: las ventanas pasan a azul frío (`+6,2 °C`) y el titular cambia a verde `EFICIENCIA MEDIDA · −62 %`.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** edificio a la izquierda-centro, coche térmico a la derecha y escala vertical en el margen derecho; énfasis en 4,4 cqw.
- **En 9:16 (Reels):** coloca el titular arriba (7,2 cqw), encuadra la fachada en el centro con la escala Ironbow en barra horizontal fina justo debajo del titular y sitúa la lectura puntual por encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,4` cqw (`56 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#05070D`), `colors.ink` (`#FFFBE6`) y `colors.accent` (`#FFB703`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `thermal-camera` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con escena térmica procedimental y muestra audiovisual originales.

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
