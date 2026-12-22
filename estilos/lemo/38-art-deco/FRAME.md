---
version: 1
name: Lemo Opuscar 38 · Art Déco dorado
category: animated
formats: ["16:9", "9:16"]
description: Simetría axial, marcos escalonados en latón, abanicos radiales y azul noche profundo. Eleva invitaciones, galas, hostelería de lujo y anuncios ceremoniales con paso pausado y precisión geométrica.
avoidFor: Vídeos de ritmo frenético, marcas juveniles informales o contenido técnico de pantalla compartida.
colors:
  ground: "#0B1324"
  ink: "#F8F3E6"
  accent: "#D4AF37"
  champagne: "#F3DE8A"
  deep: "#070C18"
typography:
  base:
    fontFamily: Playfair Display
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.19
      "9:16": 3.9
    lineHeight: 1.25
    color: champagne
  emphasis:
    fontFamily: Cinzel
    fallback: "Trajan Pro, Georgia, serif"
    weight: 800
    cqw:
      "16:9": 5.94
      "9:16": 8.6
    lineHeight: 1.05
    tracking: 0.08
    upper: true
    color: ink
  label:
    fontFamily: Cinzel
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 1.56
      "9:16": 2.5
    lineHeight: 1.2
    tracking: 0.14
    upper: true
    color: champagne
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 320
  emphasis:
    triggers: [name, promise, number]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, scale]
  entrance:
    kind: fade
    ms: 360
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: line
    alignTo: group-onset
  exit:
    kind: fade
    ms: 240
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 88
      maxWidthPx: 900
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.4
    jumpCuts: none
    maxSilenceMs: 400
  "9:16":
    avgShotSec: 2.8
    jumpCuts: none
    maxSilenceMs: 320
motion:
  transitions: [mask, slide, fade]
  zoomOnEmphasis:
    scale: 1.03
    ms: 320
scenes:
  - id: dial-mecanico
    kind: graphic
    when: Al construir anticipación o marcar una cuenta atrás, una hora o una subida de nivel.
    recipe: Centra un semicírculo de latón con marcas radiales simétricas y una aguja geométrica que barre despacio hasta el valor objetivo, enmarcado por esquinas escalonadas y rayos radiales suaves al fondo.
  - id: puertas-gala
    kind: text
    when: Al desvelar el titular de un evento, una invitación o el producto principal.
    recipe: Abre dos hojas simétricas grabadas con abanicos dorados hacia izquierda y derecha en 1,4 s (`inOutCubic`) para revelar el texto centrado dentro de un rombo fino con chevrones superiores y filete con diamante.
surfaces:
  background: gradient
  grain: 0.035
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: full
  lufs: -14
  sfx: subtle
  sfxRule: Campanilla discreta de latón al llegar la aguja al destino y deslizamiento sedoso al abrirse las puertas simétricas.
banned:
  - Composiciones asimétricas o elementos desalineados respecto al eje central
  - Colores neón, saturación chillona o degradados arcoíris
  - Esquinas redondeadas tipo tarjeta web
  - Cortes bruscos sin transición mecánica ni respiraciones
  - Tipografía sans condensada moderna en los titulares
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

Evocar la solemnidad arquitectónica de los años 20 y 30: simetría exacta, filigrana geométrica en latón sobre azul noche y movimientos mecánicos pausados que se abren como las puertas de un gran vestíbulo. Cada plano respira lujo sereno sin caer en recargamiento visual.

## Cuándo usarlo y límites

Brilla en invitaciones de gala, lanzamientos de hostelería, bodegas, perfumería, premios anuales y aperturas de eventos exclusivos. Evítalo en tutoriales rápidos, ofertas de descuento agresivo o marcas cotidianas donde tanta ceremonia resulte distante.

## Paleta, tipografía y superficies

- **Base nocturna:** degradado radial muy contenido del centro azul zafiro `#152340` al perímetro `#070C18` para crear foco teatral.
- **Metales y marfil:** dorado latón `#D4AF37` en marcos y filetes, champán `#F3DE8A` en etiquetas y detalles iluminados, y marfil `#F8F3E6` en el titular principal para garantizar contraste nítido.
- **Tipografía:** `Cinzel` en mayúsculas con generoso interletraje (`0,08–0,14 em`) para títulos y rótulos, combinada con `Playfair Display` para fecha, hora o subtítulo.
- **Ornamento disciplinado:** esquinas escalonadas, abanicos radiales de baja opacidad (`0,16–0,24`), chevrones y rombos finos; cero sombras difusas ni radios redondeados.

## Composición, movimiento y transiciones

- **Simetría absoluta:** toda la escena gira alrededor del eje vertical central (`x = w / 2`).
- **Movimiento señorial:** curvas `inOutCubic` de `1,2–2,5 s`, sin rebotes ni latigazos. Las puertas correderas, agujas de indicador y telones geométricos funcionan como transiciones orgánicas del propio decorado.
- **Jerarquía clara:** máximo tres niveles de texto por pantalla (antetítulo espaciado, título principal y línea de hora/lugar).

## Ejemplos concretos del estilo

- **Invitación a cena de premios:** plano 1 muestra un dial de reloj o ascensor recorriendo las horas hasta las `21:00`; plano 2 abre las puertas de latón revelando el nombre de la gala, la ciudad y la etiqueta.
- **Aniversario de marca:** marco escalonado con rayos dorados suaves revelando «1926 — 2026» y un lema breve en marfil.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** las puertas abren horizontalmente (`45 %` por lado) descubriendo un rombo apaisado y el titular en una sola línea (`5,94 cqw`).
- **En 9:16:** alarga el marco escalonado en vertical con `36 px` de margen, reduce el radio del abanico para que no choque con los laterales, parte el titular en dos líneas simétricas (`8,6 cqw`) en el tercio central y sitúa el pie informativo por encima de los `420 px` inferiores.

## Cómo aplicarlo en producción

1. Construye primero el marco exterior escalonado como capa persistente para dar cohesión a todos los planos.
2. Mantén la opacidad de los rayos radiales por debajo de `0,25` para no comprometer la legibilidad de la tipografía serif.
3. Usa música orquestal o jazz suave con cama completa bajo la animación (`−14 LUFS`) y un único toque metálico por revelación.

## Crédito

Adaptación original inspirada en el estilo `art-deco` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
