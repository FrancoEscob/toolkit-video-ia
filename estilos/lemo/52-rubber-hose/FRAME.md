---
version: 1
name: Lemo Opuscar 52 · Dibujo animado años 30
category: animated
formats: ["16:9", "9:16"]
description: "Animación clásica estilo años 30 en tinta y crema sepia a cadencia de 12 fotogramas por segundo: personajes con extremidades elásticas tipo manguera, ojos en porción de tarta, guantes blancos, rebote musical y cierre en iris."
avoidFor: Explicaciones corporativas serias, demostraciones de software o marcas minimalistas modernas.
colors:
  ground: "#EFE7D4"
  ink: "#181412"
  accent: "#FAF7EE"
  sepia: "#DCD0B8"
typography:
  base:
    fontFamily: Fraunces
    fallback: "Georgia, serif"
    weight: 600
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Fraunces
    fallback: "Georgia, serif"
    weight: 800
    cqw:
      "16:9": 5.94
      "9:16": 9.0
    lineHeight: 1.05
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.56
      "9:16": 2.4
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: ink
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 260
  emphasis:
    triggers: [claim, name, question]
    rate: "1/3"
    neverConsecutive: true
    treatment: [scale, weight]
  entrance:
    kind: pop
    ms: 160
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: upper-third
      maxWidthPx: 860
      align: center
    "9:16":
      anchor: upper-third
      maxWidthPx: 840
      align: center
  case: upper
rhythm:
  "16:9":
    avgShotSec: 3.2
    jumpCuts: none
    maxSilenceMs: 240
  "9:16":
    avgShotSec: 2.6
    jumpCuts: none
    maxSilenceMs: 200
motion:
  transitions: [mask, cut]
  zoomOnEmphasis:
    scale: 1.08
    ms: 180
scenes:
  - id: persecucion-rebote
    kind: object
    when: Al presentar un gag visual, un producto personificado o una persecución humorística.
    recipe: Cuantiza toda la animación a 12 fps sobre papel crema con suelo ajedrezado, dibuja extremidades curvas sin rodillas (`rubber hose`) con aplastamiento y estiramiento rítmico y coloca el diálogo breve en un bocadillo ovalado superior.
  - id: remate-iris
    kind: fullscreen
    when: Al cerrar el gag con una acción celebratoria, notas musicales y título retro.
    recipe: Resuelve el movimiento con un salto parabólico y salpicadura en tinta negra, revela el título en serif rotunda a la derecha y cierra los últimos 0,8 s con un iris circular clásico centrado en el personaje.
surfaces:
  background: texture
  grain: 0.04
  shadow: none
  radiusPx: 46
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: full
  lufs: -14
  sfx: punchy
  sfxRule: Silbato deslizante en los saltos, percusión de xilófono al botar y acorde de jazz antiguo al cerrarse el iris.
banned:
  - Copiar o parodiar personajes protegidos de estudios históricos de los años 30
  - Colores saturados modernos o degradados digitales brillantes
  - Interpolación fluida a 60 fps que destruya el salto artesanal a 12 fps
  - Sombras realistas o volumen 3D sobre los personajes planos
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

Dar personalidad lúdica y entrañable a objetos cotidianos —una taza, un pan, una herramienta, un envase— usando la gramática clásica de los cortometrajes de principios de los años 30: tinta negra sobre papel crema, extremidades elásticas en arco continuo, rebote perpetuo al compás y cierre en iris.

## Cuándo usarlo y límites

Funciona estupendamente en marcas de alimentación y bebidas, cafeterías, anuncios retro, contenido familiar y vídeos cortos donde un objeto propio cobra vida con humor. Evítalo en temas técnicos serios, finanzas B2B o marcas que necesiten fotografía real del producto.

## Paleta, tipografía y superficies

- **Monocromo sepia cálido:** papel crema `#EFE7D4`, suelo ajedrezado en `#DCD0B8`, tinta negra `#181412` y blanco hueso `#FAF7EE` para guantes, bocadillos y superficies destacadas.
- **Textura de película antigua:** viñeta radial suave (`0,42`), motas de polvo aleatorias por fotograma, parpadeo muy ligero de luminosidad (`±2,5 %`) y grano fino (`0,04`).
- **Tipografía:** `Fraunces` negrita (`5,94 cqw` en 16:9) por su sabor de cartela impresa vintage, con apoyo técnico discreto en `JetBrains Mono`.

## Composición, movimiento y transiciones

- **Cadencia a 12 fps:** cuantiza el tiempo (`Math.floor(t * 12) / 12`) aunque el archivo se exporte a `25 fps`; ese paso «a dos» da el encanto inmediato de celuloide dibujado a mano.
- **Manguera sin articulaciones rígidas:** brazos y piernas son curvas Bézier continuas (`quadraticCurveTo`) rematadas en guantes circulares blancos y zapatos ovalados negros.
- **Rebote constante:** todo personaje respira con aplastamiento vertical y estiramiento horizontal (`squash & stretch` del `12 %`) al ritmo de la música.
- **Cierre en iris:** usa una máscara circular cerrándose sobre el protagonista en los últimos `0,8 s` como transición o final.

## Ejemplos concretos del estilo

- **Anuncio de café de especialidad:** una taza con guantes blancos persigue a un terrón de azúcar saltando por la barra hasta que cae dentro con notas musicales y título `EL CAFÉ DE LAS OCHO`.
- **Panadería artesanal:** una hogaza con ojos en porción de tarta escapa del mostrador bailando hasta saltar dentro de una bolsa de papel con cierre en iris.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** aprovecha la encimera horizontal para persecuciones izquierda → derecha y reserva el tercio derecho del segundo plano para la cartela de título.
- **En 9:16:** sube el suelo ajedrezado al `62 %` de altura, encuadra al personaje protagonista grande en el centro con el bocadillo ovalado arriba y coloca la cartela de cierre por encima de los `420 px` seguros inferiores (`9,0 cqw`) antes del iris centrado.

## Cómo aplicarlo en producción

1. Diseña personajes propios a partir de objetos cotidianos del cliente; nunca uses mascotas reconocibles de terceros.
2. Mantén el trazo negro grueso y uniforme (`4–5 px` en cuerpos, `10 px` en extremidades).
3. Acompaña siempre con música swing/ragtime libre de derechos y efectos sonoros de dibujos clásicos en los saltos.

## Crédito

Adaptación original inspirada en el estilo `rubber-hose` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
