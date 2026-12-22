---
version: 1
name: "Lemo Opuscar 10 · Acuarela en pincelada"
category: animated
formats: ["16:9", "9:16"]
description: "Acuarela orgánica sobre papel de algodón prensado en frío: manchas húmedas que se expanden con borde de pigmento, veladuras traslúcidas y serif editorial serena."
avoidFor: "Anuncios de ritmo frenético o interfaces tecnológicas de alto contraste oscuro."
colors:
  ground: "#F1E9DA"
  ink: "#23332C"
  accent: "#3F7FA8"
  moss: "#2F5A45"
  ochre: "#CF7C4F"
  sage: "#8FBF5A"
typography:
  base:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 400
    cqw:
      "16:9": 2.5
      "9:16": 4.3
    lineHeight: 1.24
    color: ink
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 600
    cqw:
      "16:9": 4.22
      "9:16": 6.4
    lineHeight: 1.08
    italic: true
    color: accent
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    tracking: 0.06
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 400
  "9:16":
    avgShotSec: 2.1
    jumpCuts: none
    maxSilenceMs: 350
motion:
  transitions: [fade, mask]
scenes:
  - id: tierra-seca
    kind: fullscreen
    when: "Al abrir el recorrido con el estado inicial o el paisaje árido."
    recipe: "Manchas húmedas de ocre y siena que florecen lentamente sobre papel algodón #F1E9DA dejando borde oscuro de secado y un leve trazo de cauce."
  - id: llegada-agua
    kind: graphic
    when: "Al introducir el cambio o fenómeno natural que transforma el entorno."
    recipe: "Veladura azul cerúleo que sangra sobre el ocre anterior mientras gotas translúcidas despiertan aguadas verde salvia y musgo."
  - id: valle-panoramico
    kind: fullscreen
    when: "Al mostrar el resultado completo en un plano abierto respirado."
    recipe: "Tres cordilleras en veladuras superpuestas de transparencia creciente cruzadas por un río azul continuo y pie editorial en serif itálica."
surfaces:
  background: texture
  grain: 0.14
  shadow: none
  radiusPx: 12
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Cuerda acústica o piano suave con leves ambientes naturales; nunca golpes digitales."
banned:
  - "Rellenos opacos y planos sin transparencia ni borde húmedo"
  - "Bordes negros gruesos estilo cómic alrededor de las manchas"
  - "Cortes bruscos con destellos o transiciones de barrido mecánico"
  - "Texto blanco sin respaldo cálido sobre manchas muy claras"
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

Recorrer una transformación geográfica, natural o científica como si el pigmento húmedo se extendiera en vivo sobre un cuaderno de papel de algodón. Las formas nacen mediante veladuras traslúcidas con halos de secado y se funden entre sí sin cortar la continuidad orgánica del viaje.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** documentales de naturaleza, divulgación científica y climática, relatos de viajes, ensayos visuales pausados.
- **Evitar en:** piezas de alta velocidad comercial, interfaces de software o comparativas de precios con muchas tablas.

## Composición, movimiento y transiciones

- **Papel de algodón y manchas húmedas:** base `#F1E9DA` con moteado sutil y fibras; cada forma se construye con 3–4 capas concéntricas de baja opacidad y un borde ligeramente más pigmentado que imita el secado en húmedo.
- **Evolución cromática:** la narrativa avanza cambiando la temperatura del pigmento (ocre `#CF7C4F` → azul agua `#3F7FA8` → verde musgo `#2F5A45` y salvia `#8FBF5A`).
- **Transiciones:** expansión orgánica de manchas y fundidos suaves; la cartela de texto inferior conserva el tono del papel con ligera transparencia para no cortar la lámina.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): cómo la lluvia transforma un valle seco.

- **0,00 – 2,20 s (`tierra-seca`):** florecen manchas ocre y terracota con un trazo fino de cauce seco («Primero la tierra seca absorbe el ocre · *el cauce espera la tormenta*»).
- **2,20 – 4,40 s (`llegada-agua`):** aguada azul cerúleo que sangra sobre el ocre con lluvia translúcida despertando manchas verdes.
- **4,40 – 6,60 s (`valle-panoramico`):** paisaje estratificado de montañas en veladura y río continuo («La lluvia devuelve el color al valle · *en una sola pincelada continua*»).

## Límites y márgenes de exploración

- **Fijo:** soporte claro de papel de algodón, transparencia real entre pigmentos, serif editorial (`Newsreader`) con énfasis en cursiva y ausencia de contornos negros duros.
- **Flexible:** paleta naturalista según la historia (costa, bosque, botánica o astronomía) y ritmo de expansión de cada mancha.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** paisajes apaisados con tres bandas de horizonte y pie editorial de 1 020 px centrado abajo.
- **En 9:16 (vertical, Reels y Shorts):** aprovecha la altura para mostrar una caída vertical del agua desde el cielo superior hasta el valle inferior; coloca el bloque de texto en `Newsreader` a 420 px del borde inferior con salto en dos líneas breves.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 fases): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,50` (32 px) y `typography.emphasis.cqw.16:9 = 4,22` (54 px).

## Crédito

Adaptación propia inspirada en el estilo `watercolor` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
