---
version: 1
name: Lemo Opuscar 46 · Despiece técnico explosionado
category: animated
formats: ["16:9", "9:16"]
description: Un producto físico se separa capa por capa a lo largo de un eje vertical limpio sobre fondo estudio pizarra, mostrando electrónica, chasis y llamadas numeradas antes de cerrarse con sus cotas reales.
avoidFor: Servicios intangibles sin arquitectura modular o contenido emocional de retrato humano.
colors:
  ground: "#ECF0F5"
  ink: "#18202C"
  accent: "#EA580C"
  aluminum: "#CBD5E1"
  pcb: "#0F766E"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.03
      "9:16": 3.6
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.31
      "9:16": 8.8
    lineHeight: 1.02
    tracking: -0.02
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.17
      "9:16": 2.2
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, name, claim]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: slide
    ms: 200
    ease: "cubic-bezier(0.16, 1, 0.3, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 56
      maxWidthPx: 720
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
    maxSilenceMs: 220
  "9:16":
    avgShotSec: 2.7
    jumpCuts: none
    maxSilenceMs: 180
motion:
  transitions: [match, cut, zoom]
  zoomOnEmphasis:
    scale: 1.06
    ms: 240
scenes:
  - id: explosion-axial
    kind: object
    when: Al revelar la ingeniería interior de un dispositivo o producto multicapa.
    recipe: Separa de 4 a 6 capas a lo largo de un eje vertical único (`outExpo`, 1,6 s) unidas por líneas discontinuas naranja señal y acompaña cada capa con su línea de llamada horizontal numerada a la derecha.
  - id: cierre-cotas
    kind: object
    when: Al concluir con las dimensiones reales, el peso y el acabado compacto del conjunto.
    recipe: Repliega las capas en sentido inverso (`inOutCubic`) hasta encajar el cuerpo cerrado y despliega la cota exacta en milímetros junto a la ficha de especificaciones en tarjeta blanca.
surfaces:
  background: grid
  grain: 0
  shadow: none
  radiusPx: 12
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Deslizamiento mecánico suave al abrirse las capas y un clic firme de cierre al recomponerse el chasis.
banned:
  - Reproducir dispositivos, placas o marcas comerciales reconocibles de terceros sin autorización
  - Dispersar piezas en direcciones aleatorias sin eje común ni guías de alineación
  - Superponer más de seis etiquetas simultáneas
  - Efectos de partículas o destellos artificiales sobre el fondo técnico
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

Mostrar qué hay dentro de un producto de ingeniería con la elegancia de un manual de diseño industrial: el objeto flota sobre un fondo gris estudio neutro, se abre en capas alineadas con precisión quirúrgica para revelar el núcleo y vuelve a cerrarse demostrando lo compacto que es.

## Cuándo usarlo y límites

Perfecto para lanzamientos de hardware, páginas de producto, fichas técnicas en video, comparativas de materiales y explicaciones de arquitectura modular. Evítalo en servicios puros donde forzar un despiece físico resulte artificioso.

## Paleta, tipografía y superficies

- **Estudio industrial:** fondo gris frío `#ECF0F5` con cuadrícula técnica discreta (`6 %`), tinta antracita `#18202C` y aluminio `#CBD5E1`.
- **Diferenciación de capas:** placa electrónica en verde PCB `#0F766E`, óptica o cristal en azul cielo y un único acento naranja ingeniería `#EA580C` para el botón disparador, las guías axiales y la capa destacada.
- **Tipografía:** `Space Grotesk` (`5,31 cqw` en 16:9) para el modelo de producto y `JetBrains Mono` para etiquetas de capas, milímetros y ficha de especificaciones.

## Composición, movimiento y transiciones

- **Un solo eje:** todas las capas se separan sobre el eje `Z` compartiendo cuatro líneas discontinuas en las esquinas que prueban que todo encaja.
- **Respiración en el pico:** tras abrirse en `1,6 s`, sostén el despiece al menos `1,2 s` para que el espectador lea las 5 capas antes de iniciar el cierre.
- **Portada óptima:** captura el fotograma del despiece totalmente abierto con las cinco llamadas legibles; funciona mucho mejor en tarjeta que el objeto cerrado.

## Ejemplos concretos del estilo

- **Cámara o sensor compacto:** 5 capas (lente, obturador, placa con sensor, chasis de aluminio, tapa) abriéndose y cerrándose con la cota `112 × 64 × 28 mm`.
- **Calzado técnico o colchón multicapa:** separación axial de suela, cámara de amortiguación, malla transpirable y plantilla con grosores exactos en milímetros.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** columna izquierda para título y ficha técnica, objeto en el centro-derecha (`x = 820 px`) y llamadas numeradas saliendo hacia la derecha.
- **En 9:16:** aprovecha la altura vertical para un despiece aún más generoso: titular arriba (`8,8 cqw`), objeto centrado en la zona media con llamadas cortas alternadas a izquierda/derecha (`01 Lente`, `03 PCB`) y ficha de dimensiones encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Limita el despiece a entre 4 y 6 capas clave; demasiadas piezas pequeñas pierden lectura en pantalla móvil.
2. Destaca solo una capa clave (por ejemplo el sensor o la batería) con el acento naranja para orientar la mirada.
3. Cierra siempre el bucle volviendo al objeto ensamblado con sus medidas reales en milímetros y gramos.

## Crédito

Adaptación original inspirada en el estilo `teardown` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
