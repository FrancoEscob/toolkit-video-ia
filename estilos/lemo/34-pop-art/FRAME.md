---
version: 1
name: "Lemo Opuscar 34 · Arte pop en trama"
category: animated
formats: ["16:9", "9:16"]
description: "Serigrafía Pop Art con repetición en rejilla tipo Warhol, tramas de puntos Ben-Day, contornos negros gruesos de cómic y ondas cromáticas que voltean el color."
avoidFor: "Relatos íntimos, lujo discreto o piezas institucionales conservadoras."
colors:
  ground: "#FFE02E"
  ink: "#171B26"
  accent: "#FF2E63"
  cyan: "#18C8F2"
  violet: "#7A3CF0"
  paper: "#FFF7E6"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.15
    upper: true
    color: ink
  emphasis:
    fontFamily: Anton
    fallback: "Impact, Arial Narrow, sans-serif"
    weight: 400
    cqw:
      "16:9": 5.94
      "9:16": 8.6
    lineHeight: 0.96
    upper: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 2
    jumpCuts: aggressive
    maxSilenceMs: 140
  "9:16":
    avgShotSec: 1.75
    jumpCuts: aggressive
    maxSilenceMs: 120
motion:
  transitions: [cut, zoom]
scenes:
  - id: cuadricula-warhol
    kind: graphic
    when: "Al presentar el objeto cotidiano repetido en variaciones cromáticas."
    recipe: "Rejilla 2×2 separada por filetes negros de 6 px donde el mismo icono perfilado en trazo grueso alterna fondos amarillo #FFE02E, cian #18C8F2, fucsia #FF2E63 y violeta #7A3CF0 con trama de puntos."
  - id: zoom-ben-day
    kind: object
    when: "Al lanzar una cifra sorprendente o giro de guion sobre el objeto."
    recipe: "Un único objeto gigante a pantalla completa rodeado por puntos Ben-Day en expansión y una estrella dentada fucsia con el porcentaje en Anton."
  - id: ola-cromatica
    kind: fullscreen
    when: "Al rematar multiplicando el objeto en muro repetido con cambio de color en ola."
    recipe: "Muro 3×3 donde una ola diagonal voltea los colores de izquierda a derecha sobre una banda negra inferior con el titular amarillo."
surfaces:
  background: solid
  grain: 0.04
  shadow: none
audio:
  musicUnderVoiceDb: -19
  musicUnderAnimation: full
  lufs: -13
  sfx: punchy
  sfxRule: "Golpe pop seco al entrar la estrella de dato y chasquidos rápidos siguiendo la ola de color."
banned:
  - "Usar colores apagados, degradados realistas o sombras difusas"
  - "Quitar los contornos negros gruesos de 6–8 px alrededor del objeto"
  - "Superar tres palabras en las explosiones de cómic"
  - "Hacer cambios de color aleatorios sin dirección clara de ola"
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

Convertir un objeto cotidiano, un dato curioso o un producto de consumo en un golpe visual imposible de ignorar al pasar el dedo por el *feed*. La repetición seriada tipo serigrafía Pop Art, los puntos Ben-Day y los contornos negros gruesos hacen que una idea simple cobre fuerza de cartel icónico.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** historias sobre objetos cotidianos, carteles animados de producto y marca, microhistorias de datos, anuncios con energía pop.
- **Evitar en:** temáticas delicadas, lujo sobrio o explicaciones técnicas con mucho texto seguido.

## Composición, movimiento y transiciones

- **Lenguaje gráfico contundente:** 4 colores puros (amarillo `#FFE02E`, fucsia `#FF2E63`, cian `#18C8F2`, violeta `#7A3CF0`), tinta negra `#171B26` en trazos de 6–8 px, trama de puntos Ben-Day y tipografía maciza `Anton`.
- **Arco de repetición → dato → multiplicación:** primero cuadrícula 2×2 con cartel central; después zoom al icono único con estrella de dato (`80 %`); por último muro 3×3 atravesado por una ola cromática ordenada.
- **Transiciones:** cortes secos cada 2 s y entrada con rebote en la estrella de cifra.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): cómo una misma receta se repite en mil formatos.

- **0,00 – 2,00 s (`cuadricula-warhol`):** cuadrícula 2×2 de tazas serigrafiadas con cartel central `MISMA FORMA, MIL COPIAS`.
- **2,00 – 4,00 s (`zoom-ben-day`):** plano gigante en cian con trama Ben-Day expandiéndose y explosión fucsia `80 % MISMA RECETA`.
- **4,00 – 6,00 s (`ola-cromatica`):** muro 3×3 volteando colores en diagonal sobre faldón negro `ARTE POP EN TRAMA BEN-DAY`.

## Límites y márgenes de exploración

- **Fijo:** contornos negros gruesos uniformes, trama de puntos Ben-Day visible, colores primarios/pop saturados y repetición en rejilla.
- **Flexible:** el objeto protagonista (taza, botella, zapatilla, bombilla, disco) y el tamaño de la rejilla final (2×2, 3×3 o 2×4).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** cuadrículas 2×2 y 3×3 apaisadas con faldón negro en la base.
- **En 9:16 (vertical, Reels y Shorts):** usa rejilla **2×2** en el arranque y **2×3** (o **2×4**) en el muro de ola cromática para que cada celda mantenga proporciones cuadradas generosas; coloca la estrella de dato en la esquina superior derecha (`y = 320 px`) y sube el faldón negro final a 380 px del borde inferior.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,00 s, 1280×720, 25 fps, 3 actos de 2,00 s): `rhythm.16:9.avgShotSec = 2,00 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 5,94` (76 px).

## Crédito

Adaptación propia inspirada en el estilo `pop-art` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
