---
version: 1
name: "Lemo Opuscar 14 · Dibujo de un solo trazo"
category: animated
formats: ["16:9", "9:16"]
description: "Animación minimalista dibujada con una única línea continua sin levantar la pluma: un objeto se transforma en el siguiente sobre papel marfil con un solo acento terracota."
avoidFor: "Demostraciones con capturas de pantalla complejas o videos de datos con múltiples gráficos."
colors:
  ground: "#FBF8F1"
  ink: "#1A1816"
  accent: "#C84B31"
  muted: "#8A8277"
typography:
  base:
    fontFamily: Caveat
    fallback: "Georgia, cursive"
    weight: 500
    cqw:
      "16:9": 2.66
      "9:16": 4.6
    lineHeight: 1.15
    color: muted
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 600
    cqw:
      "16:9": 4.22
      "9:16": 6.2
    lineHeight: 1.1
    italic: true
    color: ink
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    tracking: 0.06
    upper: true
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: none
    maxSilenceMs: 400
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 350
motion:
  transitions: [match]
scenes:
  - id: chispa-inicial
    kind: graphic
    when: "Al arrancar la metáfora o la primera etapa de la historia."
    recipe: "Sobre papel marfil #FBF8F1 limpio, un punto terracota guía una línea negra continua de grosor constante que dibuja el primer objeto reconocible."
  - id: metamorfosis-linea
    kind: graphic
    when: "Al pasar a la segunda etapa sin cortar la continuidad visual."
    recipe: "El mismo trazo avanza horizontalmente sin interrupción y se despliega en el segundo motivo (bicicleta, mano o silueta) mientras aparece una anotación breve encima."
  - id: subrayado-cierre
    kind: text
    when: "Al rematar la pieza con la frase central de marca."
    recipe: "La línea termina en un arco limpio, baja y se convierte en el subrayado terracota #C84B31 bajo el titular en serif cursiva."
surfaces:
  background: texture
  grain: 0.08
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Roce continuo y casi imperceptible de pluma estilográfica siguiendo la velocidad del trazo."
banned:
  - "Levantar o cortar la línea principal entre objetos de la misma secuencia"
  - "Rellenar las figuras con degradados o sombras 3D"
  - "Usar más de un color de acento aparte de la tinta negra"
  - "Colocar bloques de texto densos que rompan el silencio visual del papel"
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

Contar una evolución completa —una historia de marca, un hito vital o una metáfora elegante— mediante la disciplina del trazo continuo. No hay cortes: el mismo hilo negro que dibuja la primera idea se desenrolla para formar la siguiente hasta subrayar la frase final.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** historias de origen de marca, hitos vitales y aniversarios, anuncios minimalistas de alta recordación, metáforas visuales elegantes.
- **Evitar en:** comparativas numéricas con tablas, tutoriales de software o contenidos que necesitan ritmo de corte agresivo.

## Composición, movimiento y transiciones

- **Una sola polilínea viva:** el trazo negro `#1A1816` (4,2 px en 16:9) avanza de forma continua guiado por una punta mínima en terracota `#C84B31`; más del 75 % del papel `#FBF8F1` queda libre.
- **Ritmo elástico:** la punta acelera ligeramente en los puentes rectos y desacelera en las curvas cerradas para que el ojo identifique cada icono al vuelo.
- **Transiciones:** sin cortes; la transición es la propia metamorfosis geométrica de la línea (*match* continuo).

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): cómo una chispa se convierte en movimiento continuo.

- **0,00 – 2,15 s (`chispa-inicial`):** la línea entra desde la izquierda y forma una bombilla con nota manuscrita `una chispa`.
- **2,15 – 4,35 s (`metamorfosis-linea`):** sin cortarse, el trazo sigue hacia la derecha y dibuja una bicicleta completa (`se pone en marcha`).
- **4,35 – 6,40 s (`subrayado-cierre`):** culmina en un sol naciente y regresa en terracota subrayando `Un solo trazo, toda la historia`.

## Límites y márgenes de exploración

- **Fijo:** continuidad estricta de la línea, tres tonos exactos (marfil, tinta negra y terracota), generoso espacio en blanco y tipografía `Newsreader` cursiva.
- **Flexible:** la cadena de objetos dibujados (de 2 a 4 motivos por pieza) y la dirección del recorrido según el formato.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** lectura de izquierda a derecha en una sola banda media con el título centrado en el tercio inferior.
- **En 9:16 (vertical, Reels y Shorts):** cambia el recorrido a un trazo descendente en cascada (primer objeto arriba a 280 px, segundo al centro a 760 px y subrayado terracota sobre el título a 1 320 px, siempre por encima de la zona segura de Reels).

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 actos continuos): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 2,66` (34 px) y `typography.emphasis.cqw.16:9 = 4,22` (54 px).

## Crédito

Adaptación propia inspirada en el estilo `one-line` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
