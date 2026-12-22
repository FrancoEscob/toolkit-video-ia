---
version: 1
name: "Lemo Opuscar 67 · Presentación tecnológica en fondo oscuro"
category: animated
formats: ["16:9", "9:16"]
description: "Escenario oscuro tipo keynote de producto con tarjetas flotantes de interfaz, luz de contorno fría, ajustes magnéticos en rejilla bento y destello especular sobre superficies oscuras."
avoidFor: "Contenido doméstico, tutoriales artesanales cálidos o piezas que exijan luz natural de día y tono cercano."
colors:
  ground: "#0A0B0F"
  ink: "#FFFFFF"
  accent: "#B7F34A"
  surface: "#141822"
  muted: "#8A90A0"
  cobalt: "#5B7CFA"
  teal: "#2FB6A6"
  coral: "#D97757"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.5
      "9:16": 4.2
    lineHeight: 1.2
    tracking: -0.01
    color: muted
  emphasis:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.6
      "9:16": 7.6
    lineHeight: 1.02
    tracking: -0.03
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.3
      "9:16": 2.4
    tracking: 0.08
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, claim, contrast, promise]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: rise
    ms: 200
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 64
      maxWidthPx: 920
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 840
      align: center
  case: sentence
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
  transitions: [cut, zoom, match]
  broll:
    everySec: 6
    maxSec: 3
    kind: [screen, product, graphic]
  zoomOnEmphasis:
    scale: 1.06
    ms: 220
scenes:
  - id: caos-ventanas
    kind: graphic
    when: Al abrir el problema o mostrar fricción operativa antes del producto.
    recipe: Superpón entre 8 y 12 ventanas oscuras desordenadas con deriva leve sobre fondo obsidiana (#0A0B0F). Un cursor luminoso cruza hacia el centro mientras el titular señala la fricción en dos tiempos.
  - id: chasquido-bento
    kind: graphic
    when: Cuando una sola acción resuelve el desorden y ordena métricas o módulos.
    recipe: Dispara una onda circular desde el clic y alinea todas las tarjetas a la vez con rebote elástico corto (650 ms) en una rejilla bento limpia. Resalta bordes activos con el acento lima (#B7F34A).
  - id: monolito-clave
    kind: object
    when: Al revelar la propuesta de valor, una novedad o tres especificaciones clave.
    recipe: Centra un monolito oscuro elevado con luz de contorno superior, barrido especular diagonal y tres módulos de cifras grandes. Añade barra de atajo inferior y deja respiro para leer.
  - id: apoyo-camara
    kind: person
    when: Si el estilo se superpone a una presentación grabada o demo de fundador.
    recipe: Oscurece el fondo grabado un 40 %, añade tarjetas translúcidas de especificación en los márgenes y conserva el mismo borde luminoso y tipografía del escenario.
surfaces:
  background: gradient
  grain: 0.03
  shadow: soft
  radiusPx: 18
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: Un clic metálico limpio en el chasquido de rejilla y un subgrave contenido en el barrido especular; nunca efectos encadenados cada medio segundo.
banned:
  - "Fondos grises planos sin iluminación radial ni contraste de profundidad"
  - "Mezclar más de tres colores de acento en la misma tarjeta"
  - "Animaciones lentas con curvas lineales sin desaceleración exponencial"
  - "Textos de interfaz diminutos ilegibles a tamaño móvil o tarjeta"
  - "Decoración neón agresiva o resplandores saturados estilo arcade"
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
  - typography.label
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir un lanzamiento de software, una presentación SaaS o un bloque de producto en una puesta en escena tecnológica limpia y de alto contraste. Cada movimiento tiene un propósito mecánico: pasar del ruido al orden en un gesto visible, con la precisión visual de un escenario de presentación nocturno.

## Cuándo usarlo y límites

- **Úsalo en:** lanzamientos de producto digital, presentaciones de novedades SaaS, resúmenes de arquitectura, comparativas de velocidad y piezas de autoridad tecnológica.
- **Límites:** exige interfaces legibles y cifras cortas. No intentes meter pantallas reales con tablas de 20 columnas sin simplificarlas primero a tarjetas bento sintéticas.

## Composición, movimiento y transiciones

- **Escenario:** fondo negro azulado (`#0A0B0F`) con foco radial superior tenue (`#161B29`) y rejilla de puntos casi invisible al 4 % de opacidad para anclar la profundidad.
- **Tarjetas y luz:** superficies `#141822` con bordes finos semitransparentes (`rgba(255,255,255,0.1)`), brillo lineal en el canto superior y barrido especular diagonal de 1,5 s sobre el monolito principal.
- **Física del movimiento:** entradas con curva exponencial (`easeOutExpo`) y encajes de rejilla con sobreimpulso controlado (`easeOutBack`, ~650 ms) escalonados 25 ms por tarjeta. Evita giros gratuitos en 3D que ensucien la lectura.
- **Transiciones:** corte limpio (`cut`) o empuje de cámara (`zoom` 6 %–8 %) coincidiendo con el clic del cursor o la llegada de una métrica clave.

## Ejemplos concretos del estilo

1. **Secuencia de orden instantáneo (6 s, como en la muestra):**
   - `0,0–2,0 s`: doce tarjetas oscuras desordenadas flotan con deriva suave mientras un cursor cruza al centro bajo el titular «42 ventanas fuera de sitio».
   - `2,0–4,0 s`: clic central con onda expansiva lima; todas las ventanas encajan en rejilla bento 4×3 con métricas en primer plano («Un gesto ordena todo»).
   - `4,0–6,0 s`: corte limpio al monolito de lanzamiento con barrido especular, tres cifras clave (`14 ms`, `100 %`, `Local`) y barra de atajo inferior.
2. **Bloque híbrido sobre vídeo grabado:** inserta durante 2–3 s un panel bento lateral en `#141822` con el dato que el ponente acaba de afirmar, entrando con desplazamiento vertical de 180 ms.

## Adaptación a 16:9 y 9:16

- **En 16:9 (orientación nativa y de portada):** rejilla bento de 4×3 o 3 columnas en el monolito principal; titular en 5,6 cqw y subtítulo en 2,5 cqw con el escenario centrado.
- **En 9:16 (Reels y Shorts):** pasa la rejilla de 4×3 a 2×3 o 1×3 tarjetas apiladas verticalmente, sube el titular a 7,6 cqw y el texto base a 4,2 cqw, y reserva los 420 px inferiores libres para subtítulos e interfaz móvil. Reduce las tarjetas simultáneas de 12 a 6 para que las cifras sigan leyéndose sin esfuerzo.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 escenas):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 escenas en 6,0 s).
- `typography.emphasis.cqw.16:9`: `5,6` cqw (`72 px` en lienzo de `1280 px`).
- `typography.base.cqw.16:9`: `2,5` cqw (`32 px` en lienzo de `1280 px`).
- `colors.ground` (`#0A0B0F`), `colors.ink` (`#FFFFFF`) y `colors.accent` (`#B7F34A`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `dark-keynote` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código bajo licencia MIT, con muestra audiovisual original.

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
