---
version: 1
name: Lemo Opuscar 37 · Títulos de espionaje años 60
category: animated
formats: ["16:9", "9:16"]
description: Cabecera de intriga sesentera con franjas geométricas, siluetas recortadas, cortes diagonales en carbón, mandarina y carmesí y tipografía condensada en mayúsculas. Ideal para aperturas de eventos, tráileres y títulos con nervio.
avoidFor: Explicaciones técnicas pausadas, tutoriales de software o marcas minimalistas de estética clínica.
colors:
  ground: "#111014"
  ink: "#F4EFE6"
  accent: "#E85D2A"
  crimson: "#C9302C"
  brass: "#E9B949"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Bebas Neue
    fallback: "Impact, Arial Narrow, sans-serif"
    weight: 400
    cqw:
      "16:9": 8.13
      "9:16": 12.4
    lineHeight: 0.94
    tracking: 0.04
    upper: true
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.56
      "9:16": 2.6
    lineHeight: 1.2
    tracking: 0.06
    upper: true
    color: brass
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 220
  emphasis:
    triggers: [name, claim, contrast]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, scale]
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
      bottomPx: 84
      maxWidthPx: 920
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 430
      maxWidthPx: 860
      align: left
  case: upper
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 160
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 140
motion:
  transitions: [cut, mask, slide]
  zoomOnEmphasis:
    scale: 1.06
    ms: 160
scenes:
  - id: persianas
    kind: graphic
    when: Al abrir la pieza y presentar el objeto simbólico o el gancho visual.
    recipe: Despliega franjas verticales alternando carbón y mandarina que recortan una banda horizontal crema por la que se desliza una silueta limpia (llave, sello o dossier) mientras los créditos condensados entran por máscara.
  - id: persecucion-diagonal
    kind: split
    when: Para presentar nombres, capítulos o bloques de equipo en movimiento.
    recipe: Parte el cuadro con una diagonal brusca entre carbón y carmesí; a la izquierda escalona créditos con etiqueta dorada y nombre en Bebas Neue, y a la derecha desplaza pilares en paralaje y una silueta en zancada.
  - id: encaje-titulo
    kind: text
    when: En la revelación del título principal o el cierre de campaña.
    recipe: Haz confluir bloques geométricos desde bordes opuestos hasta encajar en un icono central (bocallave o emblema) que da paso al título principal en caja alta y subtítulo de fecha o ciudad.
surfaces:
  background: solid
  grain: 0.055
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: full
  lufs: -14
  sfx: punchy
  sfxRule: Golpes secos de percusión jazz o latón al cerrar cada diagonal y un clic metálico exacto cuando las piezas encajan en el título.
banned:
  - Personajes, logotipos, música o secuencias reconocibles de películas de espías comerciales
  - Degradados suaves, brillos 3D o biseles modernos
  - Tipografías manuscritas o redondeadas
  - Sombras blandas detrás de las siluetas
  - Transiciones con desenfoque lento o giro 3D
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

Recrear la tensión elegante de los títulos de crédito gráficos de los años 60: planos de color recortados con cuchilla, siluetas planas sin contorno y tipografía condensada que entra al golpe de la percusión. Cada plano cuenta una micro-persecución geométrica hasta que las piezas se bloquean en el título final.

## Cuándo usarlo y límites

Es idóneo para aperturas de eventos presenciales, tráileres de producto con intriga, presentaciones de ponentes y videos de lanzamiento donde buscas ritmo cinematográfico inmediato sin rodar con actores. No encaja en contenido educativo sosegado ni en mensajes de cercanía cotidiana, donde el dramatismo de las diagonales sobra.

## Paleta, tipografía y superficies

- **Paleta cerrada:** fondo carbón `#111014`, tinta crema `#F4EFE6`, mandarina intenso `#E85D2A`, carmesí `#C9302C` y latón `#E9B949` solo para etiquetas técnicas o detalles de foco (maletín, archivo).
- **Tipografía:** `Bebas Neue` en mayúsculas condensadas (`8,13 cqw` en 16:9) para nombres y títulos, `Space Grotesk` (`2,34 cqw`) para líneas de apoyo y `JetBrains Mono` en latón para cargos o códigos.
- **Textura:** colores planos con grano de emulsión de cine (`0,055`) refrescado al compás del montaje; cero sombras ni esquinas redondeadas.

## Composición, movimiento y transiciones

- **Cortes arquitectónicos:** las escenas no se funden; entran por persianas verticales, barridos diagonales o encaje mecánico de bloques (`outExpo`, `450–850 ms`).
- **Siluetas con intención:** todas las figuras (llave, sombrero, maletín, corredor) se reducen a formas geométricas puras de lectura instantánea, siempre en plano sólido sobre contraste extremo.
- **Bloqueo final:** la animación converge desde trayectorias opuestas hacia un cierre estático firme que funciona como cartel.

## Ejemplos concretos del estilo

- **Apertura de cumbre o congreso:** plano 1 recorre una tarjeta de acceso deslizando por persianas mandarina; plano 2 presenta tres ponentes con créditos diagonales; plano 3 encaja el logotipo del evento dentro de un marco geométrico negro y crema.
- **Lanzamiento de función oculta:** tres pistas numeradas («Expediente 01», «02», «03») en cortes diagonales antes de desvelar el nombre del producto al bloquearse la cerradura gráfica.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** aprovecha la división izquierda/derecha en planos diagonales (`58 %` oscuro / `42 %` carmesí) y coloca el emblema a la izquierda del título principal en el cierre para leer de izquierda a derecha.
- **En 9:16:** sustituye la diagonal vertical por un corte en ángulo de `25°` entre la mitad superior (acción de siluetas y persianas) y la mitad inferior (créditos y título en `12,4 cqw`), manteniendo el bloque principal por encima de los `430 px` inferiores.

## Cómo aplicarlo en producción

1. Define un único objeto hilo conductor (llave, sobre, brújula, tarjeta) que aparezca como silueta plana en todos los planos.
2. Marca el pulso de la música antes de animar y sincroniza cada entrada de persiana o crédito exactamente en los acentos del compás.
3. Mantén el grano activo en todo el clip y exporta sin suavizados de borde para conservar el aspecto de celuloide recortado.

## Crédito

Adaptación original inspirada en el estilo `spy-titles` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
