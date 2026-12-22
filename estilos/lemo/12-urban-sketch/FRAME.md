---
version: 1
name: "Lemo Opuscar 12 · Cuaderno urbano tinta y agua"
category: animated
formats: ["16:9", "9:16"]
description: "Apunte arquitectónico en cuaderno de viaje: dibujo progresivo a estilográfica sobre papel cálido al que se suman lavados sueltos de acuarela que respiran fuera de la línea."
avoidFor: "Estéticas oscuras tecnológicas o anuncios de oferta agresiva con tipografía gigante."
colors:
  ground: "#F5EEDE"
  ink: "#231C1A"
  accent: "#D97757"
  teal: "#4B7F82"
  sepia: "#6E5849"
  muted: "#8C7D6E"
typography:
  base:
    fontFamily: Caveat
    fallback: "Georgia, cursive"
    weight: 500
    cqw:
      "16:9": 2.66
      "9:16": 4.6
    lineHeight: 1.15
    color: sepia
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 3.91
      "9:16": 6.0
    lineHeight: 1.1
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    tracking: 0.06
    upper: true
    color: sepia
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: none
    maxSilenceMs: 350
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 300
motion:
  transitions: [fade, slide]
scenes:
  - id: pluma-perspectiva
    kind: graphic
    when: "Al construir la arquitectura o el lugar de partida sin color todavía."
    recipe: "Sobre doble página de papel crema con pliegue central sutil, la estilográfica dibuja línea a línea fachadas, balcones, arcos y rayado rápido de sombras."
  - id: aguada-suelta
    kind: graphic
    when: "Cuando la escena cobra vida, luz o foco afectivo."
    recipe: "Lavados traslúcidos de terracota y azul petróleo florecen sobre los toldos y fachadas rebasando ligeramente el contorno de tinta, acompañados de una nota manuscrita al margen."
  - id: sello-cuaderno
    kind: text
    when: "Al fechar o situar el lugar en el cierre del apunte."
    recipe: "Entra un sello rectangular de tinta terracota ligeramente inclinado en la esquina superior derecha junto al titular editorial en serif."
surfaces:
  background: texture
  grain: 0.12
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Roce fino de plumilla al dibujarse la fachada y timbre de sello al cerrar."
banned:
  - "Colorear toda la página como un bloque cerrado sin dejar papel en blanco"
  - "Trazos geométricos rígidos sin pulso de mano"
  - "Colores fluorescentes o fondos negros"
  - "Sobrecargar con más de dos anotaciones manuscritas por lámina"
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

Capturar el encanto inmediato del *urban sketching*: primero el dibujo ágil de tinta sobre papel verjurado cálido y después solo dos o tres aguadas sueltas que iluminan los puntos importantes dejando respirar el margen en blanco del cuaderno.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** arquitectura, guías de barrio y viajes, marcas de estilo de vida, hostelería con alma, crónicas cotidianas de ciudad.
- **Evitar en:** explicaciones técnicas de código, finanzas corporativas o piezas que exigen fotografía hiperrealista.

## Composición, movimiento y transiciones

- **Soporte de cuaderno abierto:** papel `#F5EEDE` con grano fino y línea vertical central suave que sugiere el pliegue del cuaderno.
- **Secuencia tinta → aguada → nota:** primero se trazan los volúmenes en tinta marrón casi negra `#231C1A` con rayado rápido en las sombras; después brotan lavados traslúcidos de terracota `#D97757` y verde azulado `#4B7F82` que se salen unos milímetros de la línea, y al final se añade el sello de lugar y la anotación en `Caveat`.
- **Transiciones:** paso suave de página o fundido sobre el mismo papel continuo.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): apunte matinal de la Plaza del Mercado a las 09:15 h.

- **0,00 – 2,15 s (`pluma-perspectiva`):** la estilográfica traza progresivamente la línea de suelo, fachadas con balcones, toldo y arcos con rayado fino.
- **2,15 – 4,35 s (`aguada-suelta`):** entran las manchas traslúcidas terracota y petróleo sobre el toldo y las ventanas con la nota manuscrita `← toldo terracota`.
- **4,35 – 6,40 s (`sello-cuaderno`):** cae el sello inclinado `PLAZA DEL MERCADO · APUNTE AL NATURAL` y el cierre `Cuaderno urbano · tinta y agua`.

## Límites y márgenes de exploración

- **Fijo:** tinta oscura cálida antes que el color, al menos un 40 % del papel libre sin aguada, máximo dos tintes principales y notas breves al margen.
- **Flexible:** lugar dibujado (cafetería, estación, plaza, fachada), hora anotada y posición del sello.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** apunte panorámico a doble página con pliegue vertical al centro y pie editorial abajo.
- **En 9:16 (vertical, Reels y Shorts):** cambia a página única de cuaderno vertical (sin pliegue central), enfoca una sola fachada alta o esquina en perspectiva ascendente y sitúa el sello arriba a la derecha (140 px del techo) con el título a 420 px del borde inferior.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 actos): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,66` (34 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `urban-sketch` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
