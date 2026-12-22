---
version: 1
name: Lemo Opuscar 54 · Comedia animada de ciencia ficción
category: animated
formats: ["16:9", "9:16"]
description: Dibujo animado contemporáneo de humor y ciencia ficción con contornos negros uniformes, colores planos saturados, portales verdes burbujeantes y saltos instantáneos entre lo cotidiano y mundos absurdos.
avoidFor: Marcas sobrias de lujo, comunicación médica o corporativa formal donde el humor irreverente desentone.
colors:
  ground: "#312E81"
  ink: "#111318"
  accent: "#4ADE80"
  lime: "#BEF264"
  kitchen: "#E0F2FE"
  pink: "#F472B6"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 600
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 800
    cqw:
      "16:9": 5.94
      "9:16": 9.4
    lineHeight: 1.04
    tracking: -0.02
    upper: true
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.72
      "9:16": 2.6
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: lime
captions:
  grouping:
    words: [2, 4]
    breakOnPauseMs: 200
  emphasis:
    triggers: [claim, contrast, question]
    rate: "1/3"
    neverConsecutive: true
    treatment: [color, scale]
  entrance:
    kind: pop
    ms: 150
    ease: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: cut
    ms: 0
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 54
      maxWidthPx: 1000
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: tight
    maxSilenceMs: 160
  "9:16":
    avgShotSec: 2.4
    jumpCuts: tight
    maxSilenceMs: 140
motion:
  transitions: [cut, zoom]
  zoomOnEmphasis:
    scale: 1.08
    ms: 160
scenes:
  - id: cotidiano-portal
    kind: object
    when: Al arrancar con una situación doméstica normal que se rompe de golpe con tecnología absurda.
    recipe: Dibuja un entorno cotidiano limpio (cocina, despacho) con contornos negros de 4 px y abre en el lateral un portal verde ácido en remolino con rebote (`outBack`) del que asoma el objeto protagonista.
  - id: dimension-absurda
    kind: fullscreen
    when: Al cortar sin aviso a un escenario paralelo disparatado que remata el chiste o la metáfora.
    recipe: Cambia de golpe a un cielo violeta-magenta con planetas anillados y objetos cotidianos flotando con ojos de cómic, manteniendo el portal girando y el titular con contorno negro grueso a la izquierda.
surfaces:
  background: gradient
  grain: 0
  shadow: none
  radiusPx: 14
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: bed
  lufs: -13
  sfx: punchy
  sfxRule: Un zumbido electrónico líquido al abrirse el portal y un pop elástico al cortar a la nueva dimensión.
banned:
  - Copiar personajes, diseños faciales o chistes reconocibles de series animadas comerciales
  - Mezclar dibujos con fotografía real sin motivo satírico claro
  - Sombras realistas difuminadas sobre los personajes de contorno negro
  - Ritmo lento que deje caer el remate cómico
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

Usar el contraste cómico entre lo más cotidiano —hacerse un café, buscar una factura, arreglar un bug— y la ciencia ficción desbordada para contar historias ágiles en redes sociales y marcas tecnológicas con sentido del humor. El portal verde ácido funciona como excusa visual instantánea para saltar de escenario sin explicaciones largas.

## Cuándo usarlo y límites

Genial para marcas tecnológicas desenfadadas, anuncios cortos para redes sociales, sátira de producto, ganchos humorísticos y explicaciones con metáforas disparatadas. Evítalo en comunicación institucional, temas delicados o marcas serias donde el tono caricaturesco reste credibilidad.

## Paleta, tipografía y superficies

- **Contraste entre mundos:** plano cotidiano en tonos claros luminosos (`#E0F2FE`, `#FDE68A`) frente a dimensiones paralelas en violeta-magenta saturado (`#312E81` → `#A21CAF`) y planetas rosa `#F472B6`.
- **Hilo conductor ácido:** verde portal `#4ADE80` y lima `#BEF264` presentes en ambos mundos para enlazar visualmente el salto.
- **Línea uniforme:** contorno negro puro `#111318` de `4 px` en todos los objetos, muebles, planetas y títulos de cierre (`10 px` en el titular display `5,94 cqw`).

## Composición, movimiento y transiciones

- **Rebote y ondulación:** el portal aparece con escala elástica (`outBack`) y mantiene anillos concéntricos ondulantes en sentidos opuestos.
- **Corte seco de impacto:** el paso de la cocina a la dimensión paralela es un corte limpio sin fundido para maximizar el efecto cómico.
- **Gravedad cero en el segundo plano:** los objetos cotidianos (tazas, sillas, teclados) flotan suavemente con oscilación sinusoidal (`Math.sin(t * 3)`) y expresiones caricaturescas simples.

## Ejemplos concretos del estilo

- **Anuncio de software de automatización:** un oficinista abre un portal verde junto a su cafetera para recoger un café y acaba en una dimensión donde las hojas de cálculo flotan con ojos saltones.
- **Short humorístico de producto:** «Cuando solo querías un café sin azúcar» — cocina normal → portal #42 → Dimensión B-7 con tazas gigantes en órbita.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** cocina con cafetera a la izquierda y portal grande a la derecha; en el segundo plano, titular con contorno negro a la izquierda y portal + objetos flotantes a la derecha.
- **En 9:16:** coloca el titular de comedia arriba (`9,4 cqw`), el portal grande en el tercio central y los objetos flotantes alrededor, manteniendo los subtítulos pop por encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Crea siempre personajes y objetos 100 % originales; evita rasgos faciales o vestuarios que remitan a series comerciales.
2. Mantén el grosor de línea negro constante en toda la escena para que parezca animación televisiva coherente.
3. Clava el corte al segundo mundo justo en el remate verbal de la frase de gancho.

## Crédito

Adaptación original inspirada en el estilo `scifi-toon` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
