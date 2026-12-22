---
version: 1
name: Lemo Opuscar 49 · Manual de instrucciones
category: animated
formats: ["16:9", "9:16"]
description: Hoja de montaje en blanco papel con línea negra uniforme, círculos numerados de paso, flechas de giro y viñetas de comprobación correcto/incorrecto para guías paso a paso y onboarding de producto.
avoidFor: Narrativas dramáticas, cine atmosférico o campañas de lujo emocional.
colors:
  ground: "#FAFAF8"
  ink: "#141414"
  accent: "#FACC15"
  danger: "#DC2626"
  ok: "#16A34A"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 2.19
      "9:16": 3.8
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 800
    cqw:
      "16:9": 5
      "9:16": 8.4
    lineHeight: 1.05
    tracking: -0.02
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.56
      "9:16": 2.5
    lineHeight: 1.2
    tracking: 0.04
    upper: true
    color: ink
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, claim, contrast]
    rate: "1/3"
    neverConsecutive: true
    treatment: [highlight-box, weight]
  entrance:
    kind: pop
    ms: 160
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 920
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: none
    maxSilenceMs: 240
  "9:16":
    avgShotSec: 2.6
    jumpCuts: none
    maxSilenceMs: 200
motion:
  transitions: [cut, slide]
  zoomOnEmphasis:
    scale: 1.04
    ms: 180
scenes:
  - id: pasos-paralelos
    kind: split
    when: Al mostrar dos acciones consecutivas de montaje o configuración inicial.
    recipe: Divide la hoja con marco negro exterior en dos viñetas verticales (`PASO 1` y `PASO 2`), cada una con círculo numerado negro, dibujo en trazo uniforme `3 px`, piezas descendiendo por línea discontinua y flecha curva de giro o `CLIC!`.
  - id: comprobacion-final
    kind: split
    when: Al prevenir el error más común y rematar con el resultado encendido o funcionando.
    recipe: Coloca a la izquierda dos recuadros apilados con error tachado (`✗` en rojo) y postura correcta (`✓` en verde), y a la derecha el paso final donde el único toque de color amarillo cálido señala que el producto funciona.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Un clic plástico breve al encajar cada pieza, un tono apagado en la casilla ✗ y un interruptor seco al encenderse el paso final.
banned:
  - Sombras suaves, brillos 3D o texturas fotográficas en la hoja de manual
  - Usar más de una nota de color en la ilustración fuera de rojo (✗), verde (✓) y el amarillo del estado encendido
  - Párrafos de más de una línea dentro de una viñeta
  - Variar el grosor de trazo entre piezas de la misma página
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.label
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Aprovechar la claridad universal de las hojas de instrucciones de montaje escandinavas: cero texto sobrante, línea negra constante sobre blanco limpio, números en círculos sólidos, flechas exactas de encaje y viñetas de `✗` frente a `✓` que cualquiera entiende sin sonido.

## Cuándo usarlo y límites

Ideal para guías de configuración, centros de ayuda, instrucciones de seguridad, onboarding de producto físico o digital y tutoriales breves que deben entenderse a la primera en cualquier idioma. No encaja en marcas de lujo sensorial ni en vídeos de suspense.

## Paleta, tipografía y superficies

- **Página limpia:** fondo blanco papel `#FAFAF8` y trazo negro puro `#141414` (`3 px` constante en marcos y piezas; `2,5 px` en flechas y guías).
- **Color estrictamente funcional:** rojo `#DC2626` solo para el error (`✗`), verde `#16A34A` solo para el ajuste correcto (`✓`) y amarillo plano `#FACC15` reservado al instante final de encendido o activación.
- **Tipografía:** `Inter` negrita (`800` en paso final `5,0 cqw`, `700` en encabezados de paso `2,19 cqw`) y `JetBrains Mono` en la barra superior de requisitos (`1× PERSONA · 4 MIN · LLAVE 4 MM`).

## Composición, movimiento y transiciones

- **Lenguaje de viñeta:** toda la pantalla está encerrada en un borde negro de hoja impresa con cabecera fija arriba y divisores ortogonales limpios.
- **Movimiento explicativo puro:** las piezas se desplazan exactamente a lo largo de su línea discontinua de montaje (`outCubic`, `1,2 s`) y las flechas de giro muestran el sentido sin necesidad de explicar con voz.
- **Cierre gratificante:** reservar el color amarillo plano exclusivamente para el último paso convierte la finalización del montaje en una recompensa visual obvia.

## Ejemplos concretos del estilo

- **Montaje de lámpara o mueble:** Paso 1 rosca el mástil con flecha curva, Paso 2 encaja la pantalla con `CLIC!`, Paso 3 contrasta inclinación errónea (`✗`) vs `90°` (`✓`), Paso 4 enciende el haz amarillo plano.
- **Onboarding de dispositivo doméstico:** Paso 1 enchufa, Paso 2 acerca el móvil, Paso 3 evita colocarlo detrás de un muro metálico (`✗`) vs espacio despejado (`✓`), Paso 4 piloto encendido.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** dos paneles lado a lado (`50 % / 50 %`) bajo la barra superior de requisitos.
- **En 9:16:** muestra **un paso grande por pantalla** dentro del marco impreso (o apila `✗` y `✓` uno encima del otro) manteniendo el círculo numerado arriba a la izquierda y dejando libres los `410 px` inferiores.

## Cómo aplicarlo en producción

1. Mantén fija la cabecera de hoja con modelo y requisitos desde el inicio hasta el final.
2. Comprueba que cada viñeta se entienda con el audio apagado y solo con 3–5 palabras de instrucción.
3. Limita las flechas a dos tipos: curva para giro y recta discontinua para inserción.

## Crédito

Adaptación original inspirada en el estilo `instruction-manual` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
