---
version: 1
name: "Lemo Opuscar 68 · Grabación de pantalla con mascota"
category: animated
formats: ["16:9"]
description: "Demo de producto en una sola toma continua donde una mascota pixelada propia salta de una consola a una interfaz de trabajo y marca cada comprobación en vivo."
avoidFor: "Piezas verticales 9:16 o aplicaciones con pantallas muy recargadas donde no haya sitio para que el personaje se desplace."
colors:
  ground: "#1F1D1A"
  ink: "#FFF8F0"
  accent: "#F2C14E"
  teal: "#2FB6A6"
  paper: "#FFF8F0"
  console: "#16181C"
  muted: "#D6C9B8"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw: 2.0
    lineHeight: 1.25
    color: muted
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Arial, sans-serif"
    weight: 700
    cqw: 4.2
    lineHeight: 1.05
    tracking: -0.02
    color: accent
  mono:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw: 1.4
    color: teal
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 260
  emphasis:
    triggers: [claim, contrast, promise]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: pop
    ms: 180
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 48
      maxWidthPx: 880
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [match, slide, zoom]
  zoomOnEmphasis:
    scale: 1.06
    ms: 260
scenes:
  - id: consola-plan
    kind: graphic
    when: Al iniciar la tarea desde línea de comandos o disparar un flujo automático.
    recipe: Muestra la consola oscura a la izquierda con líneas que se escriben rápido mientras la mascota original bota en el borde esperando la señal.
  - id: salto-interfaz
    kind: object
    when: Al pasar de la orden técnica a la interfaz visual donde ocurre el resultado.
    recipe: Haz un paneo continuo de cámara hacia la ventana principal mientras la mascota describe un arco parabólico con estiramiento vertical (squash & stretch) hasta posarse sobre la lista de pasos.
  - id: autochequeo-vivo
    kind: graphic
    when: Al comprobar cada paso del flujo y confirmar que todo funciona.
    recipe: La mascota salta fila a fila activando marcas de verificación y etiquetas OK con rebote elástico, cerrando con un bocadillo breve de confirmación.
surfaces:
  background: solid
  grain: 0.02
  shadow: soft
  radiusPx: 16
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: Sonidos cortos de teclado al escribir, un rebote suave por salto y un tintineo limpio en cada casilla completada.
banned:
  - "Usar personajes, nombres o interfaces registradas de terceros (crea siempre tu propia mascota y UI ficticia o propia)"
  - "Cortes secos que rompan la continuidad espacial entre la consola y la app"
  - "Tapar el botón o la línea de texto que la mascota está señalando"
  - "Forzar formato vertical 9:16 recortando ventanas apaisadas de escritorio"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw
  - typography.emphasis.cqw
  - rhythm.16:9.avgShotSec
estimated:
  - typography.mono
  - captions
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir una demostración de software o un recorrido de bienvenida en una escena con personalidad sin perder claridad. Una mascota pixelada original actúa como guía física: cruza entre ventanas en una sola toma continua para que el espectador siga el flujo sin perder la referencia espacial.

## Cuándo usarlo y límites

- **Úsalo en:** tutoriales de producto, lanzamientos de funciones nuevas, flujos guiados de bienvenida y explicaciones de automatizaciones entre consola y panel web.
- **Límites y formato:** es un estilo **nativo en 16:9** porque necesita dos superficies de escritorio conviviendo en el mismo plano continuo. Evita forzarlo en 9:16; si necesitas versión vertical, divide el recorrido en tarjetas independientes con otro estilo.
- **Propiedad intelectual:** diseña siempre un personaje propio y una interfaz tuya o ficticia (como el búho pixelado y «Taller Nube» de la muestra). Nunca incluyas mascotas ni interfaces registradas ajenas.

## Composición, movimiento y transiciones

- **Continuidad en una sola toma:** no hay cortes entre consola y panel. La cámara panea horizontalmente (`easeInOutCubic` en ~1,6 s) siguiendo el arco parabólico del personaje, con un empuje final del 6 % al completarse las verificaciones.
- **Física del personaje:** aplica compresión al aterrizar (`scaleX: 1,16, scaleY: 0,86`) y estiramiento en el impulso (`0,88 / 1,15`), con sombra elíptica anclada al plano donde pisa.
- **Contraste de superficies:** fondo cálido oscuro (`#1F1D1A`) que separa la consola nocturna (`#16181C`) del papel claro del panel (`#FFF8F0`), dejando el amarillo ámbar (`#F2C14E`) para el titular y los estados completados.

## Ejemplos concretos del estilo

1. **Recorrido de consola a lista verificada (6 s, como en la muestra):**
   - `0,0–2,0 s`: la consola escribe cuatro comandos del planificador mientras la mascota bota al pie anunciando «¡Preparo el plan!».
   - `2,0–4,0 s`: salto parabólico sobre el hueco entre ventanas mientras la cámara panea hacia «Taller Nube» y activa el indicador «MODO PLAN ACTIVO».
   - `4,0–6,0 s`: la mascota desciende por los tres hitos marcándolos con tics verde agua y cierra celebrando «¡Todo verificado!».

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 momentos encadenados):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases de acción en 6,0 s).
- `typography.emphasis.cqw`: `4,2` cqw (`54 px` en `1280 px`).
- `typography.base.cqw`: `2,0` cqw (`26 px` en `1280 px`).
- `colors.ground` (`#1F1D1A`), `colors.ink` (`#FFF8F0`) y `colors.accent` (`#F2C14E`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `living-screencast` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), creada originalmente en español a partir exclusivamente de metadatos (`style.json`) y lógica MIT permitida, con personaje original, interfaz ficticia y muestra audiovisual 100 % propia (sin personajes, marcas ni fuentes de terceros).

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
