---
version: 1
name: Lemo Opuscar 53 · Anime cel años 80
category: animated
formats: ["16:9", "9:16"]
description: "Estética de animación nocturna en celuloide de los años 80: cielos crepusculares índigo y magenta, lluvia sobre asfalto con reflejos de neón, sombreado plano en dos tonos, grano analógico y subtítulos amarillos con contorno negro."
avoidFor: Presentaciones corporativas diurnas en fondo blanco o vídeos de producto minimalista clínico.
colors:
  ground: "#0B1026"
  ink: "#FFFFFF"
  accent: "#F43F5E"
  cyan: "#22D3EE"
  amber: "#FBBF24"
  subtitle: "#FDE047"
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
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.63
      "9:16": 9.0
    lineHeight: 1.04
    tracking: -0.02
    upper: true
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.56
      "9:16": 2.5
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: cyan
captions:
  grouping:
    words: [3, 6]
    breakOnPauseMs: 280
  emphasis:
    triggers: [name, claim, promise]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: none
    ms: 0
    ease: "linear"
    by: line
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 1080
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 880
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: none
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 2.6
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [cut, fade, match]
  zoomOnEmphasis:
    scale: 1.05
    ms: 240
scenes:
  - id: travesia-nocturna
    kind: fullscreen
    when: Al construir atmósfera urbana en movimiento con paralaje, lluvia y luces de neón.
    recipe: Apila cuatro capas en paralaje (cielo degradado índigo-púrpura, edificios lejanos con ventanas de sodio, carteles de neón cercanos y asfalto con reflejos verticales) mientras el vehículo avanza con cono de faro halógeno y lluvia diagonal.
  - id: objeto-detalle-ova
    kind: object
    when: Al presentar un objeto analógico clave (casete, radio, reloj) junto al título de cierre.
    recipe: Encuadra el objeto en primer plano con sombra cel dura y borde iluminado en cian, anima un detalle mecánico en bucle (bobinas girando) y remata con titular estilo OVA ochentero y subtítulo amarillo bordeado de negro.
surfaces:
  background: gradient
  grain: 0.04
  shadow: cast
  radiusPx: 16
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: full
  lufs: -14
  sfx: subtle
  sfxRule: Lluvia fina de fondo, zumbido suave de cinta analógica y un clic mecánico de reproductor al pasar al plano detalle.
banned:
  - Copiar personajes, vehículos, pósteres o secuencias reconocibles de películas o series anime comerciales
  - Iluminación 3D fotorrealista o degradados suaves dentro de las sombras de los personajes
  - Subtítulos modernos en caja blanca o sin contorno oscuro
  - Colores pastel lavados sin contraste nocturno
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

Evocar la nostalgia cinematográfica de los OVA nocturnos de finales de los años 80: cielos pintados con aerógrafo del índigo al magenta, siluetas urbanas con carteles de neón reflejados en el asfalto mojado, sombras cel duras en dos tonos y el inconfundible subtítulo amarillo de cinta VHS con borde negro.

## Cuándo usarlo y límites

Ideal para videoclips synthwave o electrónicos, lanzamientos de música y pódcast nocturnos, avances de videojuegos independientes, narrativas de ciencia ficción retro y campañas nostálgicas. Evítalo en tutoriales luminosos o comunicación institucional conservadora.

## Paleta, tipografía y superficies

- **Noche analógica:** fondo de azul noche `#0B1026` a violeta urbano `#4C1D4F`, con reflejos en cian `#22D3EE`, rosa neón `#F43F5E` y ventanas de sodio en ámbar `#FBBF24`.
- **Sombreado cel:** sombras recortadas sin difuminado (`cast` duro) y luces de borde nítidas en cian o magenta sobre los objetos de primer plano.
- **Tipografía:** `Space Grotesk` limpia (`5,63 cqw` en 16:9) para títulos, `JetBrains Mono` para fechas/horas (`02:40`, `1986`) y subtítulos en amarillo `#FDE047` con contorno negro de `6 px` que entran por corte directo.

## Composición, movimiento y transiciones

- **Paralaje en 4 velocidades:** cielo casi estático, rascacielos lentos (`42 px/s`), carteles medios (`140 px/s`) y marcas viales rápidas (`520 px/s`) crean sensación inmediata de velocidad nocturna.
- **Plano detalle táctil:** alternar un plano general en movimiento con un primer plano de un objeto analógico con piezas girando (bobinas de casete, aguja de dial) multiplica el impacto cinematográfico.
- **Atmósfera viva:** lluvia diagonal ligera y grano analógico discreto (`0,04`) unifican todas las capas.

## Ejemplos concretos del estilo

- **Lanzamiento de disco o sesión musical:** recorrido nocturno en bicicleta por la avenida lluviosa con carteles en español (`CAFÉ SUR`, `ESTUDIO`) seguido de primer plano del casete `CARA A · 1986` con las bobinas girando.
- **Tráiler de evento nocturno:** horizonte urbano en paralaje que corta a un reloj digital de coche marcando la hora de apertura.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** aprovecha la panorámica para el cono de luz del faro y los carteles desfilando; en el cierre coloca el título a la izquierda y el objeto analógico a la derecha.
- **En 9:16:** da más protagonismo al cielo nocturno y a los edificios verticales altos, coloca el titular arriba (`9,0 cqw`), centra el objeto analógico (casete o dial) en el tercio medio y sube el subtítulo amarillo con borde negro por encima de los `420 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Diseña escenarios, carteles y objetos completamente originales (en español de España) inspirados en la técnica cel, nunca en obras concretas.
2. Mantén los subtítulos amarillos con corte seco (`0 ms`), sin animaciones modernas de rebote que rompan la ilusión de cinta de 1986.
3. Combina música de sintetizador cálido con lluvia sutil y un clic analógico al cambiar de plano.

## Crédito

Adaptación original inspirada en el estilo `cel-anime-80s` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
