---
version: 1
name: "Lemo Opuscar 24 · Papel recortado rojo"
category: animated
formats: ["16:9", "9:16"]
description: "Artesanía simétrica de papel recortado carmesí (jianzhi) con sombras proyectadas nítidas sobre fondo azul noche y ventanas iluminadas en oro cálido."
avoidFor: "Contenido técnico corporativo, investigación sobria o estética minimalista monocroma."
colors:
  ground: "#232B52"
  deep: "#161C38"
  ink: "#FFF1D6"
  accent: "#C41E22"
  gold: "#F0BE59"
typography:
  base:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: gold
  emphasis:
    fontFamily: Cinzel
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 3.91
      "9:16": 5.8
    lineHeight: 1.05
    tracking: 0.04
    upper: true
    color: ink
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: gold
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: none
    maxSilenceMs: 300
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 260
motion:
  transitions: [cut, mask, fade]
scenes:
  - id: roseton-desplegado
    kind: graphic
    when: "Al abrir la pieza con un despliegue simétrico de papel recortado."
    recipe: "Sobre papel azul medianoche #232B52 se despliega desde el centro un medallón calado carmesí #C41E22 con sombra proyectada dura y núcleo dorado, flanqueado por dos rosetones menores."
  - id: ventanas-farol
    kind: fullscreen
    when: "Al pasar del motivo ornamental a una escena festiva de pueblo o celebración."
    recipe: "Tres ventanas cuadradas con celosía roja recortada irradiando luz dorada pulsante sobre siluetas nocturnas."
  - id: escudo-festivo
    kind: text
    when: "Al enmarcar el mensaje de felicitación o cierre."
    recipe: "Dos franjas recortadas rojas arriba y abajo con rosetones laterales custodiando el titular central en dorado y crema."
surfaces:
  background: texture
  grain: 0.14
  shadow: cast
  radiusPx: 12
audio:
  musicUnderVoiceDb: -21
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: "Chasquido limpio de papel desplegándose en la apertura y campana cálida en el cierre."
banned:
  - "Aplanar los recortes sin sombra proyectada sobre el fondo azul noche"
  - "Romper la simetría radial o axial de los calados principales"
  - "Usar rojos fluorescentes sin textura de papel ni armonía con el oro cálido"
  - "Colocar texto largo encima de celosías muy tupidas"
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

Evocar la celebración artesanal del papel recortado tradicional (*jianzhi*) con fuerza gráfica inmediata. Cada pieza se comporta como cartulina roja troquelada con tijera sobre un fondo nocturno profundo: sus huecos dejan ver el azul noche o la luz dorada de detrás y proyectan una sombra física definida.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** felicitaciones festivas, campañas de temporada e invierno, folclore y cuentos populares, celebraciones culturales de comunidad.
- **Evitar en:** informes corporativos, ciencia técnica o estética minimalista neutra.

## Composición, movimiento y transiciones

- **Simetría y relieve real:** todos los medallones rojos `#C41E22` giran con calma y proyectan sombra corta (`6 px, 8 px`) sobre el fondo `#232B52`, revelando que son hojas troqueladas separadas del fondo.
- **Contraste festivo:** tríada exacta azul medianoche, carmesí papel y oro farol `#F0BE59`, con textos limpios en crema `#FFF1D6`.
- **Transiciones:** despliegue radial desde el pliegue central (*ease-out-back*) y cortes limpios entre escenas de celosía.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): noche de farolillos y celosías de papel.

- **0,00 – 2,15 s (`roseton-desplegado`):** despliegue simétrico del medallón rojo central y sus dos satélites (`PAPEL RECORTADO ROJO`).
- **2,15 – 4,35 s (`ventanas-farol`):** tres ventanas caladas encendiendo un pulso cálido dorado (`CALADO Y CONTRALUZ`).
- **4,35 – 6,40 s (`escudo-festivo`):** franjas rojas y rosetones laterales enmarcando `NOCHE DE PAPEL Y LUZ`.

## Límites y márgenes de exploración

- **Fijo:** sombra proyectada nítida en cada capa recortada, simetría limpia, paleta azul noche + carmesí + oro y banda oscura estable para el pie tipográfico.
- **Flexible:** motivo calado (flores, nubes, animales, linternas) y número de ventanas iluminadas.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** tres medallones o tres ventanas alineados en horizontal.
- **En 9:16 (vertical, Reels y Shorts):** centra un gran medallón protagonista en la mitad superior (`y = 620 px`) con dos rosetones pequeños arriba y abajo, o apila dos ventanas iluminadas en columna vertical, manteniendo la banda tipográfica por encima de 390 px del borde inferior.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 escenas): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `papercut-red` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
