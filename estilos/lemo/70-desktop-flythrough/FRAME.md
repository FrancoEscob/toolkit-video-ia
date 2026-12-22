---
version: 1
name: "Lemo Opuscar 70 · Vuelo en 3D sobre un escritorio"
category: animated
formats: ["16:9"]
description: "Recorrido aéreo luminoso sobre un escritorio cálido donde un objeto o archivo salta entre tarjetas de aplicación inclinadas y dispositivos con sombras suaves de ventana."
avoidFor: "Contenido nocturno agresivo, piezas verticales 9:16 o tutoriales de interfaz densa donde haga falta leer formularios pequeños."
colors:
  ground: "#F3EFE7"
  ink: "#171C2E"
  accent: "#2F5BFF"
  amber: "#F2C14E"
  card: "#FBFCFF"
  orange: "#E07A38"
  green: "#1D9B6C"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw: 2.0
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Arial, sans-serif"
    weight: 700
    cqw: 4.4
    lineHeight: 1.05
    tracking: -0.02
    color: accent
  step:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw: 1.1
    tracking: 0.06
    upper: true
    color: amber
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 260
  emphasis:
    triggers: [claim, promise, number]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: rise
    ms: 210
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 140
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 46
      maxWidthPx: 880
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 240
motion:
  transitions: [match, slide]
scenes:
  - id: salida-dispositivo
    kind: object
    when: Al mostrar dónde nace el archivo, mensaje o petición del usuario.
    recipe: Sitúa un dispositivo inclinado a la izquierda sobre el escritorio soleado; el objeto se despega con arco limpio mientras una línea discontinua anticipa la ruta.
  - id: estaciones-tarjetas
    kind: graphic
    when: Al explicar los pasos intermedios de transformación o automatización.
    recipe: Coloca tarjetas de app flotando con ligera inclinación alterna y sombras proyectadas; cuando el objeto pasa sobre cada una, su borde se ilumina y su barra de progreso se llena hasta el 100 %.
  - id: entrega-destino
    kind: object
    when: Al aterrizar el resultado en el destino final (otro móvil, cliente o panel).
    recipe: La cámara desliza hasta encuadrar el segundo dispositivo, el objeto cae dentro del marco y el botón cambia a verde con confirmación visual inmediata.
surfaces:
  background: gradient
  grain: 0.02
  shadow: cast
  radiusPx: 20
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Un aire ligero en cada salto del objeto y un chasquido suave cuando se completa cada tarjeta; sin golpes estridentes.
banned:
  - "Cortes bruscos entre estaciones que rompan la sensación de mesa física única"
  - "Sombras negras duras sin difusión cálida"
  - "Tarjetas abarrotadas con más de un título, una etiqueta de paso y una barra de progreso"
  - "Recortar el recorrido horizontal en vertical 9:16 dejando fuera las estaciones"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw
  - typography.emphasis.cqw
  - rhythm.16:9.avgShotSec
estimated:
  - typography.step
  - captions
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Hacer tangible un flujo digital invisible —una foto que viaja, un archivo que se procesa o una sincronización entre apps— convirtiéndolo en una maqueta luminosa sobre un escritorio soleado que la cámara recorre sin cortes.

## Cuándo usarlo y límites

- **Úsalo en:** explicaciones de flujos entre aplicaciones, recorridos de producto SaaS amigables, integraciones y demos de ecosistema multi-dispositivo.
- **Límites y formato:** pensado para **16:9** porque la legibilidad del viaje depende de ver origen, estaciones intermedias y destino desplegados en eje horizontal. No lo fuerces en 9:16; para vertical conviene una secuencia escalonada tarjeta a tarjeta.

## Composición, movimiento y transiciones

- **Luz natural:** fondo crema cálido (`#F3EFE7` a `#E5DAC7`) cruzado por haces diagonales suaves de ventana y tapete translúcido que agrupa las estaciones.
- **Profundidad táctil:** cada tarjeta lleva un ligero ángulo alterno (`±3°`), borde claro, sombra cálida proyectada y estado activo con borde en azul cobalto (`#2F5BFF`) o naranja (`#E07A38`).
- **Trayectoria del elemento viajero:** usa arcos senoidales con ampliación sutil del 20 % en el punto más alto del salto para dar sensación de elevación física sobre la mesa, acompañados por un paneo horizontal continuo (`easeInOutCubic`).

## Ejemplos concretos del estilo

1. **Viaje de una foto entre dos móviles (6 s, como en la muestra):**
   - `0,0–2,0 s`: la ficha de imagen sale del móvil origen y salta hacia la tarjeta «PASO 01 · Ajuste de color».
   - `2,0–4,0 s`: la primera barra se completa, la ficha salta a «PASO 02 · Compresión web» y la cámara acompaña el desplazamiento.
   - `4,0–6,0 s`: aterrizaje en el móvil destino con cambio a «Recibido ✓» en verde esmeralda.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 tramos de 2,0 s).
- `typography.emphasis.cqw`: `4,4` cqw (`56 px` en `1280 px`).
- `typography.base.cqw`: `2,0` cqw (`25 px` en `1280 px`).
- `colors.ground` (`#F3EFE7`), `colors.ink` (`#171C2E`) y `colors.accent` (`#2F5BFF`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `desktop-flythrough` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con diseño visual y muestra audiovisual propios.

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
