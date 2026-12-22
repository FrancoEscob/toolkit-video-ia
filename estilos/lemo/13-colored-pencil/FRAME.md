---
version: 1
name: "Lemo Opuscar 13 · Lápiz de color científico"
category: animated
formats: ["16:9", "9:16"]
description: "Lámina naturalista a lápiz de color sobre papel crema con cortes en sección que revelan mecanismos internos, sombreado rayado direccional y llamadas científicas limpias."
avoidFor: "Anuncios de ritmo agresivo o contenidos nocturnos de alto impacto urbano."
colors:
  ground: "#F8F4EA"
  ink: "#2B2520"
  accent: "#C85A32"
  leaf: "#4D7B4A"
  soil: "#6B4C35"
  sky: "#5C8FB0"
typography:
  base:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.19
      "9:16": 3.8
    lineHeight: 1.22
    color: soil
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 3.75
      "9:16": 5.8
    lineHeight: 1.08
    color: ink
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.05
    upper: true
    color: accent
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 350
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 300
motion:
  transitions: [fade, zoom, mask]
scenes:
  - id: exterior-sujeto
    kind: object
    when: "Al presentar el organismo u objeto natural completo antes de abrirlo."
    recipe: "Ilustración centrada sobre papel crema #F8F4EA con rayado paralelo de lápiz de color y nervaduras en grafito oscuro; escala suave para preparar el corte."
  - id: seccion-interna
    kind: graphic
    when: "Al atravesar la superficie y mostrar el mecanismo oculto."
    recipe: "Corte anatómico en capas diferenciadas (epidermis, células, conductos) sombreadas con trazo de lápiz y partículas animadas que muestran el flujo físico real."
  - id: lamina-anotada
    kind: graphic
    when: "Al nombrar las tres piezas clave del proceso."
    recipe: "Sobre la sección activa entran flechas finas horizontales y etiquetas limpias en color codificado (cloroplastos, flujo de savia, estoma) sin tapar el dibujo."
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
  sfxRule: "Sonido suave de lápiz sobre papel al aparecer cada capa y un pulso tenue al entrar las etiquetas."
banned:
  - "Esquemas vectoriales fríos sin grano de papel ni rayado de lápiz"
  - "Más de cuatro etiquetas simultáneas sobre el mismo corte"
  - "Colores sintéticos saturados fuera de paleta botánica o mineral"
  - "Tapar el proceso en movimiento con cajas opacas"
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

Explicar procesos invisibles de la naturaleza, el cuerpo o la ciencia con la claridad paciente de un cuaderno de campo ilustrado a lápiz de color. El espectador ve primero el objeto cotidiano y después baja por un corte anatómico vivo donde cada partícula y cada rótulo tienen un papel exacto.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** divulgación científica, cortes anatómicos y botánicos, explicaciones de procesos subterráneos o microscópicos, contenido educativo de calidad editorial.
- **Evitar en:** ventas impulsivas, noticias políticas o videos de entretenimiento rápido.

## Composición, movimiento y transiciones

- **Sombreado de lápiz direccional:** cada capa del corte rellena con textura semitransparente más trazos paralelos ligeramente irregulares sobre papel crema `#F8F4EA`.
- **De fuera hacia dentro:** primero el objeto completo; luego el corte en sección con movimiento continuo de flujos (luz solar, aire, savia o nutrientes); finalmente aparecen hasta 3 etiquetas con líneas rectas hacia los márgenes libres.
- **Transiciones:** acercamiento limpio o máscara vertical que «corta» el exterior para desvelar el interior.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): cómo respira una hoja de olivo por dentro.

- **0,00 – 2,20 s (`exterior-sujeto`):** hoja verde dibujada con rayado diagonal de lápiz y nervadura central («Bajo la superficie de una hoja común · se esconde una fábrica solar»).
- **2,20 – 4,40 s (`seccion-interna`):** corte transversal con epidermis, células en empalizada, cloroplastos, rayos solares cayendo y partículas de aire entrando por el estoma.
- **4,40 – 6,60 s (`lamina-anotada`):** aparecen las llamadas `CLOROPLASTOS`, `FLUJO DE SAVIA` y `ESTOMA ABIERTO` en el margen derecho.

## Límites y márgenes de exploración

- **Fijo:** soporte crema de cuaderno naturalista, rayado visible de lápiz, etiquetas en los márgenes (nunca encima de las células) y jerarquía editorial en `Newsreader`.
- **Flexible:** disciplina (botánica, geología, arquitectura bioclimática, cuerpo humano) y dirección del corte (vertical u horizontal).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** corte ancho en el centro y llamadas científicas alineadas en la columna derecha.
- **En 9:16 (vertical, Reels y Shorts):** aprovecha el eje vertical para hacer un corte descendente profundo (por ejemplo, superficie arriba → capas internas al medio → raíz o poro abajo) y agrupa las 3 etiquetas con flechas cortas justo encima o debajo del corte, dejando libres los 400 px inferiores.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 fases): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,19` (28 px) y `typography.emphasis.cqw.16:9 = 3,75` (48 px).

## Crédito

Adaptación propia inspirada en el estilo `colored-pencil` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
