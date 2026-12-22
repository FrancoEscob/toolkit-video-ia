---
version: 1
name: "Lemo Opuscar 20 · Rotulador sobre papel"
category: animated
formats: ["16:9", "9:16"]
description: "Resolución de problemas a rotulador de punta biselada sobre cuaderno de puntos: fórmula paso a paso, curva dibujada en azul, subrayador amarillo y círculo rojo de conclusión."
avoidFor: "Campañas emocionales cinematográficas o piezas sin desarrollo lógico ni cálculos."
colors:
  ground: "#F9F8F3"
  ink: "#1B1C20"
  accent: "#D94E28"
  blue: "#2764B8"
  highlight: "#F5DC5B"
  muted: "#6E7078"
typography:
  base:
    fontFamily: Caveat
    fallback: "Georgia, cursive"
    weight: 600
    cqw:
      "16:9": 2.81
      "9:16": 4.8
    lineHeight: 1.15
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 3.91
      "9:16": 6.0
    lineHeight: 1.08
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [fade, slide]
scenes:
  - id: planteamiento-curva
    kind: graphic
    when: "Al escribir la ecuación o regla inicial junto a unos ejes sencillos."
    recipe: "Sobre hoja de cuaderno de puntos con margen rojo vertical, entra la fórmula en rotulador negro mientras un rotulador azul traza la curva sobre ejes dibujados a mano."
  - id: resaltado-hito
    kind: text
    when: "Al destacar el punto exacto donde el resultado cambia de orden."
    recipe: "Un subrayador amarillo traslúcido #F5DC5B barre de izquierda a derecha detrás del hito clave sin tapar la tinta negra."
  - id: circulo-conclusion
    kind: graphic
    when: "Al señalar el tramo decisivo de la gráfica y cerrar la lección."
    recipe: "Rotulador naranja rojizo #D94E28 rodea en óvalo el despegue de la curva y subraya al pie la conclusión en una sola frase."
surfaces:
  background: grid
  grain: 0.08
  shadow: none
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: none
  lufs: -14
  sfx: subtle
  sfxRule: "Trazo seco de rotulador sobre papel al dibujar la curva y barrido corto del subrayador amarillo."
banned:
  - "Sustituir los ejes dibujados a mano por gráficas vectoriales de hoja de cálculo"
  - "Usar subrayador opaco que tape el texto en vez de multiplicarse en transparencia"
  - "Meter más de una ecuación principal por hoja"
  - "Añadir fondos oscuros que destruyan el aire de cuaderno de estudio"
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

Resolver una cuenta, una regla financiera o un problema de física delante del espectador como si estuviéramos haciendo números juntos en un cuaderno de puntos con tres rotuladores y un subrayador amarillo. La cercanía del papel desarma la intimidación de las matemáticas.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** problemas resueltos paso a paso, finanzas prácticas, ciencia cotidiana, explicaciones de geometría o lógica para clase y redes.
- **Evitar en:** piezas de marca de lujo, relatos poéticos o noticias sin cálculo ni gráfica.

## Composición, movimiento y transiciones

- **Cuaderno de puntos con margen:** papel marfil `#F9F8F3` con rejilla fina de puntos cada 28 px y línea de margen vertical rojiza a la izquierda.
- **Cuatro tintas funcionales:** negro `#1B1C20` para fórmula y ejes, azul `#2764B8` para la curva o cálculo, amarillo traslúcido `#F5DC5B` para subrayar el dato pivote y rojo `#D94E28` para rodear el giro final.
- **Transiciones:** todo evoluciona de forma aditiva sobre la misma hoja sin cortes distractores.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): cómo el tiempo dispara el interés compuesto.

- **0,00 – 2,20 s (`planteamiento-curva`):** fórmula `100 € × (1,08)ⁿ` a la izquierda y curva exponencial azul trazándose sobre ejes a la derecha.
- **2,20 – 4,40 s (`resaltado-hito`):** barrido de subrayador amarillo detrás de `Año 10 → 216 €` y entrada de `Año 20 → 466 €`.
- **4,40 – 6,60 s (`circulo-conclusion`):** óvalo rojo rodeando el despegue final con nota `↑ Aquí despega la curva` y conclusión subrayada `El tiempo multiplica más que el aporte`.

## Límites y márgenes de exploración

- **Fijo:** soporte de cuaderno de puntos claro, resolución aditiva en una sola hoja, subrayador amarillo traslúcido y círculo final en rojo.
- **Flexible:** tipo de problema (interés compuesto, distancia al horizonte, márgenes de negocio, física básica) y tipo de diagrama (curva, triángulo o tabla corta).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** desarrollo numérico a la izquierda del cuaderno y gráfica a la derecha, con la frase final abajo.
- **En 9:16 (vertical, Reels y Shorts):** desplaza el margen rojo a 64 px del borde izquierdo, coloca la fórmula y los tres hitos arriba (`y = 220..620 px`), la gráfica azul debajo (`y = 680..1 180 px`) y la conclusión subrayada en `y = 1 340 px`, librando la zona inferior de la interfaz.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 fases): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,81` (36 px) y `typography.emphasis.cqw.16:9 = 3,91` (50 px).

## Crédito

Adaptación propia inspirada en el estilo `marker-paper` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
