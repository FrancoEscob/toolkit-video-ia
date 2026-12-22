---
version: 1
name: "Lemo Opuscar 28 · Impresión risografía"
category: animated
formats: ["16:9", "9:16"]
description: "Estampación risográfica en tres tintas de soja (azul cobalto, rosa fluorescente y amarillo) con mezcla multiply, desajuste de registro deliberado y grano táctil de fanzine."
avoidFor: "Marcas bancarias conservadoras o presentaciones donde el desfase de tintas se perciba como error."
colors:
  ground: "#F6EFE2"
  ink: "#1F2D5C"
  accent: "#FF4F6D"
  yellow: "#FFC929"
  teal: "#1D9A8A"
  muted: "#7A7368"
typography:
  base:
    fontFamily: Bricolage Grotesque
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.18
    color: muted
  emphasis:
    fontFamily: Bricolage Grotesque
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 800
    cqw:
      "16:9": 4.53
      "9:16": 6.6
    lineHeight: 1.02
    upper: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: tight
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 1.9
    jumpCuts: tight
    maxSilenceMs: 220
motion:
  transitions: [cut, slide]
scenes:
  - id: plancha-azul
    kind: graphic
    when: "Al estampar la primera tinta base estructural sobre el papel."
    recipe: "Sobre papel crema grueso #F6EFE2 con marcas de corte en las esquinas entra la plancha 01 en azul cobalto #1F2D5C dibujando los volúmenes principales."
  - id: plancha-rosa
    kind: graphic
    when: "Al añadir una segunda capa de acción que sobreimprime sobre la primera."
    recipe: "Plancha 02 en rosa fluorescente #FF4F6D con mezcla multiply y desplazamiento de registro (+7 px, −5 px), generando violetas intensos donde pisa el azul."
  - id: sobreimpresion-tres-tintas
    kind: graphic
    when: "Al completar el recorrido con la tercera tinta luminosa."
    recipe: "Entra la plancha 03 en amarillo girasol #FFC929 desplazada (−6 px, +6 px) que produce verdes y naranjas al cruzar las tintas anteriores, coronada por titular con doble registro."
surfaces:
  background: texture
  grain: 0.2
  shadow: none
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: punchy
  sfxRule: "Golpe mecánico seco de rodillo de imprenta al caer cada nueva plancha de tinta."
banned:
  - "Mezclar más de tres tintas planas en una misma secuencia"
  - "Alinear las planchas al píxel sin el pequeño desfase característico de la risografía"
  - "Usar rellenos opacos normales en lugar de mezcla multiply entre tintas"
  - "Aplicar sombras 3D suaves o degradados digitales lisos"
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
  - scenes
  - surfaces
  - audio
---
## Intención

Dar a marcas independientes, editoriales y proyectos creativos la vibración artesanal de una imprenta risográfica. El encanto nace de la limitación física: solo tres tintas planas translúcidas se estampan una tras otra en modo *multiply* con un ligero desfase de registro que genera violetas, naranjas y verdes inesperados.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** marcas *indie* y de diseño, fanzines y publicaciones culturales, anuncios de estilo de vida, eventos creativos, lanzamientos de productos artesanales.
- **Evitar en:** despachos jurídicos tradicionales, medicina clínica o informes corporativos ultraconservadores.

## Composición, movimiento y transiciones

- **Estampación por pasadas:** comienza con la plancha azul (`01/03`), añade la plancha rosa fluorescente (`02/03`) con desfase `+7, −5 px` y completa con amarillo girasol (`03/03`) con desfase `−6, +6 px` y trama de puntos.
- **Testigos de imprenta:** marcas de corte finas en las cuatro esquinas y tres cuadrados testigo arriba a la izquierda que se colorean según entran las tintas.
- **Transiciones:** caída seca de cada plancha (550 ms con desaceleración fuerte) simulando el golpe de tambor del duplicador.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): recorrido urbano estampado en tres pasadas de tinta.

- **0,00 – 2,15 s (`plancha-azul`):** bloques geométricos y ruedas en azul cobalto (`PLANCHA UNO · BASE`).
- **2,15 – 4,35 s (`plancha-rosa`):** toldo, cuadro de bicicleta y sol rosa que crean violetas al pisar el azul (`SOBREIMPRESIÓN EN DOS TINTAS`).
- **4,35 – 6,40 s (`sobreimpresion-tres-tintas`):** entra el amarillo en sobreimpresión con titular de registro doble (`IMPRESIÓN RISOGRAFÍA`).

## Límites y márgenes de exploración

- **Fijo:** máximo 3 tintas planas en modo *multiply*, desfase visible de 3–7 px, papel crema texturizado y testigos de registro.
- **Flexible:** tríada de tintas (azul/rosa/amarillo o verde/naranja/negro) y motivos geométricos ilustrados.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** composición ancha con testigo de 3 planchas arriba a la izquierda y titular ancho centrado abajo.
- **En 9:16 (vertical, Reels y Shorts):** centra la ilustración apilada en formato cartel vertical entre `y = 260` y `y = 1 220`, coloca las tres pastillas testigo a 140 px del techo y parte el titular con doble registro en dos líneas cortas a 400 px del borde inferior.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 planchas): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 4,53` (58 px).

## Crédito

Adaptación propia inspirada en el estilo `risograph` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
