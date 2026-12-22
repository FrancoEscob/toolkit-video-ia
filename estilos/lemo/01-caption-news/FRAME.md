---
version: 1
name: "Lemo Opuscar 01 · Noticias con subtítulos"
category: recorded
formats: ["16:9", "9:16"]
description: "Crónica breve de datos y actualidad pensada para entenderse con el sonido apagado: rótulos de alto contraste, cifra resaltada en caja amarilla y tarjetas de prueba."
avoidFor: "Historias íntimas o relatos contemplativos donde los rótulos informativos rompen la atmósfera."
colors:
  ground: "#0E0E0C"
  panel: "#171713"
  ink: "#F7F5EF"
  accent: "#FFC21A"
  alert: "#FF4A3D"
  muted: "#A8A49B"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw:
      "16:9": 2.66
      "9:16": 4.4
    lineHeight: 1.18
    tracking: -0.01
    color: ink
  emphasis:
    fontFamily: Oswald
    fallback: "Arial Narrow, Impact, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.22
      "9:16": 5.8
    lineHeight: 1.02
    tracking: 0.01
    upper: true
    color: ground
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    tracking: 0.06
    upper: true
    color: muted
captions:
  grouping:
    words: [3, 6]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, claim, contrast]
    rate: "1/3"
    neverConsecutive: true
    treatment: [highlight-box, scale]
  entrance:
    kind: rise
    ms: 180
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 72
      maxWidthPx: 1120
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 460
      maxWidthPx: 900
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.13
    punchInEverySec: 4.5
    punchInScale: 1.05
    jumpCuts: tight
    maxSilenceMs: 220
  "9:16":
    avgShotSec: 1.9
    punchInEverySec: 3.5
    punchInScale: 1.07
    jumpCuts: tight
    maxSilenceMs: 180
motion:
  transitions: [cut, slide]
  broll:
    everySec: 4
    maxSec: 2.6
    kind: [proof, graphic, footage]
  zoomOnEmphasis:
    scale: 1.05
    ms: 180
surfaces:
  background: footage
  grain: 0.05
  shadow: soft
  radiusPx: 8
audio:
  musicUnderVoiceDb: -21
  lufs: -14
  sfx: subtle
  sfxRule: "Un golpe seco y breve al entrar una tarjeta de dato; sin efectos sobre los subtítulos."
banned:
  - "Subtítulos sin caja oscura ni degradado de contraste sobre plano luminoso"
  - "Más de un dato numérico destacado en la misma frase"
  - "Animaciones de rebote infantil o brillos de neón en los titulares"
  - "Cortar un plano de prueba gráfica antes de 1,8 s de lectura"
  - "Dejar la pantalla sin contexto escrito cuando el video se ve en silencio"
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
  - captions.entrance.ms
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

Contar una noticia o un hallazgo con datos de modo que cualquier espectador lo entienda en el metro con el móvil en silencio. La imagen documental sostiene la escena mientras la banda inferior de subtítulos marca el dato decisivo con una caja amarilla de lectura instantánea.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** noticias breves para redes sociales, resúmenes de informes sectoriales, cápsulas de datos urbanos o económicos, piezas de actualidad que combinan plano grabado con tarjetas verificadas.
- **Evitar en:** testimonios personales muy emocionales, entrevistas largas en plano fijo sin apoyos gráficos o piezas de marca donde el estilo de telediario resulte frío.

## Composición, movimiento y transiciones

- **Estructura en capas:** plano real o documental con zoom lento continuo (entre 1,00 y 1,05× para dar vida sin marear), degradado oscuro en el tercio inferior para asegurar contraste, barra superior discreta con testigo rojo y progreso de bloques, y rótulo principal centrado abajo.
- **Subtítulo con dato destacado:** frase corta en `Inter` blanco roto sobre píldora oscura semitransparente; el número o contraste clave salta a `Oswald` condensada en mayúsculas negras dentro de una caja `#FFC21A` que se despliega en 180 ms.
- **Tarjetas de prueba:** cuando una frase aporta una comparación, entra una tarjeta `#171713` con borde sutil y barras horizontales animadas; el porcentaje diferencial lleva una insignia `#FF4A3D`.
- **Transiciones:** corte limpio en cada cambio de idea y deslizamiento corto (180–260 ms) al abrir una gráfica o tabla. Nada de fundidos lentos ni giros.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): ahorro comunitario de agua de lluvia en un barrio.

- **0,00 – 2,15 s (Plano de contexto):** vista urbana de azoteas con depósitos bajo lluvia fina; rótulo inferior «Un barrio entero recoge lluvia y ahorra **42 % DE AGUA** al año».
- **2,15 – 4,35 s (Tarjeta de prueba):** comparativa en dos barras horizontales (148 L frente a 86 L) y etiqueta roja «−42 %»; subtítulo «El gasto diario cae de 148 litros a **86 LITROS** por hogar».
- **4,35 – 6,40 s (Escala visual):** retícula de 40 manzanas donde se iluminan 34 progresivamente; subtítulo «En tres inviernos, **34 MANZANAS** ya funcionan en red».

## Límites y márgenes de exploración

- **Fijo:** contraste estricto del subtítulo sobre fondo oscuro, un único color de énfasis (`#FFC21A`) y uno de alerta (`#FF4A3D`), barra de progreso limpia y corte seco entre ideas.
- **Flexible:** la forma de visualizar la prueba (barras, retícula de unidades, mapa esquemático o ficha comparativa) y el ritmo exacto de los planos según la densidad de las cifras.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** rótulo en una sola línea amplia (hasta 1 120 px) a 72 px del borde inferior; las tarjetas de datos ocupan el bloque central superior con barras horizontales largas.
- **En 9:16 (vertical, Reels y Shorts):** divide el subtítulo en dos líneas (máximo 900 px) y súbelo a 460 px del borde inferior para librar los botones y la descripción de Instagram; apila las barras comparativas en vertical y coloca el testigo de sección a 140 px del borde superior para salvar la cabecera de la app.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 planos): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,66` (34 px), `typography.emphasis.cqw.16:9 = 4,22` (54 px) y `captions.entrance.ms = 180 ms`. Los parámetros de `9:16`, mezcla de audio y `motion` son estimaciones operativas.

## Crédito

Adaptación propia inspirada en el estilo `caption-news` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
