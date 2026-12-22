---
version: 1
name: Lemo Opuscar 60 · Microjuegos frenéticos
category: animated
formats: ["16:9", "9:16"]
description: "Cada reto dura dos o tres segundos. Un verbo en letras grandes indica qué hacer, una mecha marca el tiempo y un sello confirma el acierto. Al aparecer «¡VELOCIDAD ×2!», se acelera el juego."
avoidFor: Temas relajantes, explicaciones técnicas largas o marcas solemnes que huyan de la estética arcade.
colors:
  ground: "#11111A"
  ink: "#111116"
  accent: "#FACC15"
  cyan: "#06B6D4"
  coral: "#F43F5E"
  green: "#22C55E"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 800
    cqw:
      "16:9": 2.5
      "9:16": 4.2
    lineHeight: 1.15
    upper: true
    color: ink
  emphasis:
    fontFamily: Bangers
    fallback: "Impact, sans-serif"
    weight: 400
    cqw:
      "16:9": 7.66
      "9:16": 12.2
    lineHeight: 0.96
    upper: true
    color: accent
  hud:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 2.5
      "9:16": 3.4
    lineHeight: 1.1
    upper: true
    color: accent
captions: null
rhythm:
  "16:9":
    avgShotSec: 2
    jumpCuts: aggressive
    maxSilenceMs: 80
  "9:16":
    avgShotSec: 1.6
    jumpCuts: aggressive
    maxSilenceMs: 60
motion:
  transitions: [cut, zoom]
  zoomOnEmphasis:
    scale: 1.12
    ms: 140
scenes:
  - id: micro-reto
    kind: object
    when: Al mostrar una acción rápida de producto o un reto de 2–3 segundos.
    recipe: Arranca con una orden de dos palabras en `Bangers` con contorno negro de 16 px (`¡ATRAPA!`, `¡ENCAJA!`) desapareciendo a los 0,85 s mientras se resuelve la acción visual sobre fondo plano saturado con la barra contrarreloj consumiéndose abajo y un sello verde (`¡HECHO! +1`) al acertar.
  - id: velocidad-x2
    kind: text
    when: Entre bloques para acelerar el ritmo o cerrar la pieza con marcador arcade.
    recipe: Corta a fondo oscuro con rayos pop girando, vidas (`♥ ♥ ♥`) y puntuación arriba, y un cartel amarillo central entrando con rebote fuerte (`¡VELOCIDAD ×2!`).
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 22
audio:
  musicUnderVoiceDb: -16
  musicUnderAnimation: full
  lufs: -13
  sfx: punchy
  sfxRule: Timbre de orden al empezar cada reto, tic acelerado en el último tercio de la barra y fanfarria corta de acierto al caer el sello verde.
banned:
  - Copiar personajes, pantallas o sonidos de franquicias comerciales de microjuegos
  - Órdenes verbales de más de tres palabras en la cabecera del reto
  - Dejar un micro-reto más de 4 segundos en pantalla sin corte ni aceleración
  - Fondos grises apagados sin contraste pop
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.hud
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Mantener la atención al máximo convirtiendo cada función de un producto, paso de onboarding o dato rápido en un micro-reto de 2 a 3 segundos que se entiende antes de terminar de parpadear. La orden gigante en verbo imperativo, la barra de tiempo abajo y el sello verde de acierto generan un ritmo adictivo en redes sociales.

## Cuándo usarlo y límites

Imbatible en Reels, Shorts, anuncios de apps ágiles, onboarding gamificado, avances de videojuegos y recaps dinámicos. Evítalo en temas reflexivos, consultoría de alto ticket o explicaciones donde el espectador necesite leer cifras complejas con calma.

## Paleta, tipografía y superficies

- **Estallido pop arcade:** cada micro-reto cambia de color de fondo plano —cian `#06B6D4`, amarillo eléctrico `#FACC15`, coral `#F43F5E`— y alterna con pantallas intermedias en negro `#11111A` para refrescar la vista al instante.
- **Contornos gruesos:** todas las piezas, manos, botones y sellos llevan borde negro `#111116` de `6–8 px` con esquinas generosas (`22 px`).
- **Tipografía:** `Bangers` con trazo negro (`7,66 cqw` en 16:9) para órdenes de choque, `Space Grotesk` extranegrita para sellos de acierto y `JetBrains Mono` para el marcador de nivel y puntos.

## Composición, movimiento y transiciones

- **Estructura fija de 3 tiempos por reto:** `0,0–0,8 s` orden gigante con rebote (`outBack`), `0,4–1,3 s` acción física clara (atrapar, encajar, pulsar), `1,3–2,0 s` sello verde de éxito (`¡HECHO! +1`) mientras la barra inferior sigue corriendo.
- **Barra de tiempo persistente:** la barra negra con indicador de reloj/mecha abajo une todos los micro-retos como un mismo sistema aunque cambien de escenario y color.
- **Aceleración progresiva:** tras dos o tres retos, corta a una tarjeta `¡VELOCIDAD ×2!` y acorta los siguientes planos un `20 %`.

## Ejemplos concretos del estilo

- **Onboarding de app en 15 segundos:** Reto 1 «¡SUBE TU VÍDEO!» (archivo cae en la caja → `¡HECHO!`) → Reto 2 «¡ELIGE ESTILO!» (pieza encaja → `¡CLAVADO!`) → «¡VELOCIDAD ×2!» → Reto 3 «¡PUBLICA!».
- **Short de producto físico:** tres pruebas rápidas de resistencia o montaje contrarreloj rematadas con puntuación `3/3`.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** aprovecha el ancho para trayectorias laterales (encajar de izquierda a derecha) y coloca la barra de mecha pegada al borde inferior (`78 px`).
- **En 9:16:** sube la barra de mecha y el HUD de vidas por encima de la zona segura de Reels (`bottomPx = 400 px` libre debajo para botones de la plataforma), centra la orden gigante en el tercio superior (`12,2 cqw`) y ejecuta la acción en el centro vertical.

## Cómo aplicarlo en producción

1. Limita cada micro-reto a una sola acción física obvia y un verbo en imperativo en español de España (`¡ATRAPA!`, `¡ENCAJA!`, `¡PULSA!`).
2. Cambia de color de fondo en cada corte para marcar la separación entre retos sin necesidad de cortinillas largas.
3. Sube ligeramente el tempo musical tras la pantalla `¡VELOCIDAD ×2!` para reforzar la sensación de crescendo.

## Crédito

Adaptación original inspirada en el estilo `microgame` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
