---
version: 1
name: "Lemo Opuscar 85 · Mundo en 3D dibujado con ceras"
category: animated
formats: ["16:9", "9:16"]
description: "Paisaje en capas pintado con trazos de cera sobre papel rugoso: colinas en paralaje, casitas dibujadas a mano y un acercamiento suave hasta un detalle íntimo."
avoidFor: "Presentaciones técnicas B2B, analítica de datos o productos tecnológicos fríos."
colors:
  ground: "#9ED1EE"
  ink: "#2B2F5E"
  accent: "#8C1F12"
  petals: "#C8452F"
  meadow: "#6CB24A"
  sunWax: "#F2D43A"
  ochre: "#D9932F"
  paperCream: "#FFF7E2"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.0
      "9:16": 3.8
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Patrick Hand
    fallback: "Comic Sans MS, cursive"
    weight: 400
    cqw:
      "16:9": 4.8
      "9:16": 7.8
    lineHeight: 1.05
    color: accent
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: ink
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 300
  emphasis:
    triggers: [promise, name, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, scale]
  entrance:
    kind: fade
    ms: 280
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 180
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 860
      align: center
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 340
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 300
motion:
  transitions: [fade, zoom, match]
scenes:
  - id: colinas-cera
    kind: fullscreen
    when: Al abrir un relato emotivo, homenaje o viaje con calidez artesanal.
    recipe: Superpone tres colinas onduladas con rayado diagonal de cera y contornos irregulares en azul cobalto (#2B2F5E), desplazándolas a distintas velocidades de paralaje bajo un cielo pintado.
  - id: aldea-relieve
    kind: object
    when: Al atravesar un lugar querido, una etapa vital o el contexto de la historia.
    recipe: Sitúa pequeñas casas de paredes crema y tejados rojos sobre la loma intermedia con ventanas amarillas cálidas y un sol radiante girando despacio.
  - id: detalle-jardin
    kind: object
    when: Al aterrizar la cámara en el símbolo emocional del cierre (una flor, un objeto o un gesto).
    recipe: Haz un empuje continuo y suave (`1,0× → 1,32×`) hacia la flor roja en primer plano que se mece con la brisa, manteniendo visible la textura de la cera.
surfaces:
  background: texture
  grain: 0.06
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: full
  lufs: -16
  sfx: subtle
  sfxRule: Guitarra acústica o piano íntimo con brisa suave y un roce muy leve de cera sobre papel al abrir la escena.
banned:
  - "Vectores limpios de borde quirúrgico sin trazo manual ni textura de la cera"
  - "Paletas oscuras neón o grises metálicos"
  - "Cortes rápidos tipo videoclip que rompan el viaje contemplativo"
  - "Tipografías tecnológicas geométricas en el titular principal (usa trazo manuscrito legible)"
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
  - typography.label
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Devolver la ternura del dibujo infantil con ceras de colores a relatos breves, homenajes y viajes emocionales, pero con profundidad espacial real en capas de paralaje y dirección de cámara cinematográfica.

## Cuándo usarlo y límites

- **Úsalo en:** historias cortas emotivas, homenajes familiares o de fundador, relatos de origen, proyectos educativos y viajes narrativos.
- **Límites:** evita intentar explicar cifras financieras o diagramas complejos en este estilo; su fuerza vive en la emoción, el recorrido visual y frases cortas y sinceras.

## Composición, movimiento y transiciones

- **Trazo de las ceras:** rellena cada superficie con rayado diagonal superpuesto de cera clara y oscura y remata las crestas con un contorno tembloroso de 4 px en azul tinta (`#2B2F5E`) en vez de negro puro.
- **Viaje en una toma:** desplaza las colinas a tres velocidades distintas (0,4×, 0,7× y 1,0×) mientras la cámara desciende suavemente hacia el detalle protagonista del primer plano en el último tercio.
- **Contraste:** reserva el rojo vivo (`#C8452F`) para las flores y los tejados. El texto sobre el cielo lleva un rojo más oscuro.
- **Tipografía cálida:** `Patrick Hand` para el titular en contraste índigo y rojo oscuro (`#8C1F12`), apoyado en `Inter` limpio para subtítulos.

## Ejemplos concretos del estilo

1. **Vuelo sobre la aldea hacia la flor del jardín (6 s, como en la muestra):**
   - `0,0–2,2 s`: planeo sereno sobre las tres colinas verdes rayadas a cera bajo un cielo azul con sol giratorio.
   - `2,2–4,0 s`: paso sobre las tres casitas de tejado rojo y ventanas amarillas de la loma media.
   - `4,0–6,0 s`: acercamiento continuo (`1,32×`) hacia la gran flor roja que se mece junto a flores silvestres en el jardín.

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** cielo amplio arriba a la izquierda para el titular (4,8 cqw), aldea en el tercio medio-izquierdo y flor protagonista a la derecha.
- **En 9:16 (Reels):** encuadra el cielo azul en el tercio superior con el titular centrado (7,8 cqw), las casitas en el centro y la flor roja brotando desde el tercio medio-bajo por encima de los 420 px libres de interfaz móvil.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases de vuelo en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,8` cqw (`62 px` en `1280 px`).
- `typography.base.cqw.16:9`: `2,0` cqw (`25 px` en `1280 px`).
- `colors.ground` (`#9ED1EE`), `colors.ink` (`#2B2F5E`) y `colors.accent` (`#8C1F12`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `crayon-world` (**Crayon World 3D** de **2nd1st**, `https://github.com/2nd1st`, incluido en **Lemo-Opuscar** de **Lemomo (LemoLab)**, `https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con paisaje de cera procedimental y muestra audiovisual originales.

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
