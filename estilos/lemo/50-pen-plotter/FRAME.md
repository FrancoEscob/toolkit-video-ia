---
version: 1
name: Lemo Opuscar 50 · Trazador de pluma
category: animated
formats: ["16:9", "9:16"]
description: Un trazador mecánico con riel de aluminio y carro porta-plumas dibuja curvas topográficas, mapas o gráficos de datos trazo a trazo con tintas azul Prusia, sepia y bermellón sobre papel de algodón iluminado.
avoidFor: Montajes de corte rápido por segundo, estética neón digital o grabaciones a cámara.
colors:
  ground: "#F4EDE0"
  ink: "#1D3557"
  accent: "#C1121F"
  sepia: "#7F5539"
  rail: "#CBD5E1"
typography:
  base:
    fontFamily: JetBrains Mono
    fallback: "Menlo, Consolas, monospace"
    weight: 700
    cqw:
      "16:9": 1.88
      "9:16": 3.2
    lineHeight: 1.25
    color: accent
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.84
      "9:16": 8.0
    lineHeight: 1.05
    tracking: -0.02
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 3.4
    jumpCuts: none
    maxSilenceMs: 300
  "9:16":
    avgShotSec: 2.8
    jumpCuts: none
    maxSilenceMs: 240
motion:
  transitions: [match, fade]
  zoomOnEmphasis:
    scale: 1.04
    ms: 300
scenes:
  - id: trazado-curvas
    kind: graphic
    when: Al construir progresivamente un terreno, un mapa o una serie de datos en capas.
    recipe: Desplaza la barra mecánica vertical y el carro porta-plumas siguiendo la punta exacta de cada curva de nivel mientras se trazan alternando tintas azul Prusia y sepia sobre papel algodón cálido.
  - id: pluma-acento-cota
    kind: graphic
    when: Al rematar el dibujo con el dato protagonista, la arista principal o el récord medido.
    recipe: Cambia la punta del carro a tinta bermellón para trazar la cresta principal en línea más gruesa (`3,2 px`) y rotula al final la cota o cifra clave con su línea de llamada y pie técnico.
surfaces:
  background: texture
  grain: 0.04
  shadow: cast
  radiusPx: 6
audio:
  musicUnderVoiceDb: -24
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Zumbido suave de motores paso a paso sincronizado con el desplazamiento del carro y un leve roce de estilógrafo sobre papel.
banned:
  - Mostrar trazos que aparecen solos sin el carro o la punta del trazador recorriéndolos
  - Rellenos sólidos planos digitales que rompan la sensación de tinta de estilógrafo
  - Usar más de tres colores de pluma en la misma lámina
  - Cortes secos que interrumpan un trazo a mitad de recorrido
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.label
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Recuperar el placer hipnótico de un trazador de pluma analógico (estilo Axidraw o plotter de mesa): ver cómo un carro mecánico recorre físicamente el papel de algodón y construye un mapa, una montaña o un gráfico generativo línea a línea antes de firmar la cifra final en rojo.

## Cuándo usarlo y límites

Sobresale en cartografía y relieve, hitos y récords medibles, informes de datos con tono artesanal-tecnológico, arte generativo y marcas científicas o de ingeniería de precisión. Evítalo en anuncios de venta rápida donde el espectador no espera tres segundos a ver completarse un trazo.

## Paleta, tipografía y superficies

- **Papel bajo lámpara:** degradado radial cálido sobre papel algodón (`#FAF5EB` en el centro → `#F4EDE0` → `#DED3BF` en bordes) con grano fino (`0,04`) y marco técnico sutil.
- **Tres plumas de tinta:** azul Prusia `#1D3557` para la trama principal, sepia `#7F5539` para líneas secundarias de referencia y rojo bermellón `#C1121F` reservado al trazo culminante y la cota final.
- **Mecanismo visible:** riel de aluminio `#CBD5E1` con sombra proyectada tenue sobre el papel y carro porta-plumas oscuro con indicador del color de tinta activo.

## Composición, movimiento y transiciones

- **Fidelidad cinemática:** el carro del plotter (`penPos`) está matemáticamente acoplado a la punta exacta del último segmento dibujado en cada fotograma (`strokePolylineProgress`).
- **Continuidad en una sola toma:** en lugar de cortar a otra cámara, el cambio de escena ocurre cuando el plotter cambia de tinta (azul/sepia → bermellón) y remata la cresta y la etiqueta final.
- **Rotulación limpia:** las coordenadas y el título viven en los márgenes superior e inferior de la lámina (`4,84 cqw` en 16:9) sin invadir la zona de trazado.

## Ejemplos concretos del estilo

- **Mapa de elevación o ruta de montaña:** 14 curvas de nivel trazadas con plumas azul y sepia, arista principal en bermellón y etiqueta final `2 480 M · CUMBRE`.
- **Evolución de registros históricos:** series anuales dibujadas una tras otra con el riel avanzando hasta resaltar el año récord con tinta roja.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** lámina apaisada con riel vertical deslizándose de izquierda a derecha y título en la base izquierda con indicador de pluma a la derecha.
- **En 9:16:** rota el riel a orientación horizontal deslizándose de arriba abajo sobre una lámina vertical con `56 px` de margen, sitúa el título y las coordenadas arriba (`8,0 cqw`) y deja la cota final centrada por encima de los `410 px` inferiores.

## Cómo aplicarlo en producción

1. Genera todas las polilíneas con coordenadas deterministas antes de renderizar y calcula la posición del carro a partir de la cabeza del trazo activo.
2. Mantén grosores reales de estilógrafo técnico (`1,4 px`, `1,9 px` y `3,2 px` para la tinta roja).
3. Acompaña el movimiento con sonido sutil de motor paso a paso y deja un segundo de reposo al terminar el último número.

## Crédito

Adaptación original inspirada en el estilo `pen-plotter` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
