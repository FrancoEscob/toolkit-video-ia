---
version: 1
name: "Lemo Opuscar 72 · Trama de un bit por difusión"
category: animated
formats: ["16:9", "9:16"]
description: "Estética de prensa, radiofax y señal histórica reducida a dos tintas puras mediante tramado ordenado Bayer de 1 bit, revelación línea a línea y sellos de archivo."
avoidFor: "Catálogos de moda a todo color, gastronomía o piezas donde los matices cromáticos suaves sean el argumento."
colors:
  ground: "#E9E6D6"
  ink: "#0B0B0B"
  accent: "#B83B28"
  charcoal: "#22211E"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.0
      "9:16": 3.8
    lineHeight: 1.3
    color: charcoal
  emphasis:
    fontFamily: Archivo
    fallback: "Arial Black, Arial, sans-serif"
    weight: 800
    cqw:
      "16:9": 5.2
      "9:16": 8.0
    lineHeight: 1.0
    tracking: -0.02
    upper: true
    color: ink
  stamp:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.2
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, contrast, claim, name]
    rate: "1/4"
    neverConsecutive: true
    treatment: [highlight-box, weight]
  entrance:
    kind: typewriter
    ms: 190
    ease: "steps(8, end)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 860
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: left
  case: upper
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: tight
    maxSilenceMs: 180
  "9:16":
    avgShotSec: 1.8
    jumpCuts: tight
    maxSilenceMs: 160
motion:
  transitions: [cut, mask, slide]
scenes:
  - id: recepcion-fax
    kind: graphic
    when: Al reconstruir la llegada de una imagen, señal o documento histórico paso a paso.
    recipe: Revela la imagen tramada en matriz Bayer 4×4 de arriba abajo con un cabezal rojo bermellón marcando la línea activa y un contador de líneas en monoespaciada.
  - id: calibracion-aspecto
    kind: graphic
    when: Al corregir una distorsión de transmisión, comparar fuentes o ajustar proporciones.
    recipe: Corrige el estiramiento vertical de 1,24× a 1,00× en 1,2 s manteniendo los píxeles de 1 bit nítidos sin difuminar los bordes.
  - id: plancha-archivo
    kind: text
    when: Al cerrar una tesis histórica o técnica con sello de verificación.
    recipe: Presenta el bloque tramado junto a fichas técnicas en cajas de borde negro de 1,6 px, barra de degradado dithered y sello inclinado en rojo lacre (#B83B28).
surfaces:
  background: texture
  grain: 0.04
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: none
  lufs: -15
  sfx: punchy
  sfxRule: Pulsos de teleimpresora durante el barrido línea a línea y un golpe seco de cuño de tinta al estampar el sello final.
banned:
  - "Usar grises antialias o degradados suaves en la imagen principal (todo tono debe salir del tramado de 1 bit)"
  - "Añadir sombras paralelas modernas o esquinas redondeadas de app móvil"
  - "Colorear la imagen tramada con más de dos tintas además del rojo puntual de sello o cabezal"
  - "Comprimir con bitrate bajo que convierta la trama Bayer en bloques borrosos"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
  - rhythm.16:9.avgShotSec
estimated:
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - typography.stamp
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Contar historias de ciencia, prensa, espacio o tecnología antigua a través de la materialidad de la señal binaria: sin escalas de grises, toda la luz y la sombra nacen de la densidad matemática de puntos negros sobre papel prensa.

## Cuándo usarlo y límites

- **Úsalo en:** relatos históricos contados a través de medios (radio, fax, imprenta, teletexto), piezas sobre espacio o escenas nocturnas y ensayos visuales con sabor documental retro.
- **Límites:** exige buena compresión de vídeo (CRF 18–19 en H.264) para que la trama no parpadee ni se empaste al subirla a redes. Evita movimientos de cámara rápidos sobre tramas de 1 px.

## Composición, movimiento y transiciones

- **Dos tintas estrictas:** soporte papel hueso (`#E9E6D6`) y tinta carbón (`#0B0B0B`), con un único acento bermellón (`#B83B28`) reservado para el cabezal de impresión, el código de estado y el sello final.
- **Tramado ordenado real:** aplica una matriz Bayer 4×4 (o difusión Floyd-Steinberg estática por escena) en bloques de 2–3 px para que sobreviva a la compresión en redes y sea nítida a tamaño tarjeta.
- **Maquetación de imprenta:** doble filete negro perimetral, cajas tabulares con cabecera invertida en negro y tipografía rotunda sin adornos (`Archivo` ExtraBold + `JetBrains Mono`).

## Ejemplos concretos del estilo

1. **Transmisión lunar por radiofax (6 s, como en la muestra):**
   - `0,0–2,4 s`: recepción línea a línea (000 a 220) de una superficie lunar iluminada lateralmente en tramado Bayer 4×4, con cabezal bermellón activo.
   - `2,4–4,0 s`: corrección progresiva de la relación de aspecto estirada (`1,24× → 1,00×`) mostrando cómo se calibraba la copia impresa.
   - `4,0–6,0 s`: consolidación de la plancha técnica con degradado tramado y cuño «VERIFICADO».

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** composición en dos columnas —cuadro tramado cuadrado a la izquierda y ficha editorial a la derecha— con titular en 5,2 cqw.
- **En 9:16 (Reels):** apila el cuadro tramado en el bloque superior (ancho completo con margen de 48 px), sube el titular a 8,0 cqw justo debajo y limita las cajas de metadatos a dos filas compactas por encima de la zona segura inferior.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `5,2` cqw (`66 px` en `1280 px`).
- `typography.base.cqw.16:9`: `2,0` cqw (`25 px` en `1280 px`).
- `colors.ground` (`#E9E6D6`), `colors.ink` (`#0B0B0B`) y `colors.accent` (`#B83B28`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `one-bit-dither` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con imagen lunar procedimental y muestra audiovisual 100 % originales.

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
