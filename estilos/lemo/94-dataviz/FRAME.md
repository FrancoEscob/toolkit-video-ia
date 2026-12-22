---
version: 1
name: "Lemo Opuscar 94 · Historias con datos"
category: animated
formats: ["16:9", "9:16"]
description: "Periodismo de datos editorial sobre papel crema con serif clásica, barras de anomalía en azul y carmesí, trazo cronológico vivo y anotaciones manuscritas al margen."
avoidFor: "Anuncios de entretenimiento rápido o discursos de opinión sin series temporales ni cifras contrastables."
colors:
  ground: "#F6F3EC"
  ink: "#2B2723"
  accent: "#A8283A"
  terracotta: "#D97757"
  slateBlue: "#2F5D8A"
  muted: "#6E665C"
  rule: "#DDD6C9"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.8
      "9:16": 3.6
    lineHeight: 1.25
    color: muted
  emphasis:
    fontFamily: Newsreader
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.2
      "9:16": 7.0
    lineHeight: 1.05
    italic: true
    color: accent
  axis:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.0
      "9:16": 2.1
    color: muted
  note:
    fontFamily: Caveat
    fallback: "Georgia, cursive"
    weight: 700
    cqw:
      "16:9": 2.3
      "9:16": 4.0
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 260
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [italic-serif, color]
  entrance:
    kind: fade
    ms: 200
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 140
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 860
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 240
  "9:16":
    avgShotSec: 1.9
    jumpCuts: none
    maxSilenceMs: 200
motion:
  transitions: [fade, match]
  broll:
    everySec: 8
    maxSec: 4
    kind: [graphic, proof, footage]
scenes:
  - id: trazo-historico
    kind: graphic
    when: Al recorrer una serie temporal larga mostrando la estabilidad o línea base inicial.
    recipe: Dibuja ejes limpios sobre papel crema (#F6F3EC) con la línea del cero destacada en tinta oscura (#2B2723), revelando la curva y las barras verticales año a año junto a un contador en caja oscura.
  - id: punto-inflexion
    kind: graphic
    when: Al señalar exactamente en qué año o hito se dispara o rompe la tendencia.
    recipe: Traza una guía vertical discontinua en el año de quiebro y escribe una nota editorial directa con tipografía manuscrita (`Caveat`) señalando el cambio de pendiente.
  - id: circulo-pico
    kind: graphic
    when: Al cerrar el argumento destacando el extremo actual o la brecha acumulada.
    recipe: Dibuja a mano un círculo carmesí (#A8283A) alrededor del último punto y una flecha curva hacia la cifra de cierre manteniendo visible la fuente al pie.
surfaces:
  background: solid
  grain: 0.03
  shadow: none
  radiusPx: 8
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Trazo suave de tinta al aparecer la anotación manuscrita y pulso discreto al cruzar el punto de inflexión.
banned:
  - "Usar gráficos 3D con perspectiva distorsionada que engañen sobre las proporciones"
  - "Llenar el eje de etiquetas solapadas o rejillas negras pesadas"
  - "Dejar la curva sin anotaciones editoriales que indiquen qué debe mirar el espectador"
  - "Omitir las unidades del eje vertical o la línea de referencia base"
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
  - typography.axis
  - typography.note
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Elevar gráficos de informes, estudios climáticos, macroeconomía o periodismo de datos al nivel de una portada de revista seria. La propia curva se dibuja al ritmo del relato y las notas a mano guían el ojo exactamente al quiebro que importa.

## Cuándo usarlo y límites

- **Úsalo en:** periodismo de datos, informes anuales, divulgación científica y climática, análisis de mercado e insertos gráficos sobre vídeo de análisis.
- **Límites:** cada gráfico cuenta **una sola historia** (una curva principal y dos anotaciones máximas). Si necesitas comparar seis variables a la vez, divídelo en dos planos consecutivos.

## Composición, movimiento y transiciones

- **Papel de prensa fina:** fondo hueso (`#F6F3EC`), filete negro superior de 3 px, rejilla horizontal tenue (`#DDD6C9`) y tres tipografías con papeles claros: `Newsreader` para la tesis, `IBM Plex Mono` para ejes y cifras, y `Caveat` para los apuntes al margen.
- **Semántica cromática directa:** azul pizarra (`#2F5D8A`) bajo la media, terracota (`#D97757`) en subida moderada y carmesí (`#A8283A`) en anomalía alta.

## Ejemplos concretos del estilo

1. **Cien años de anomalía en una sola curva (6 s, como en la muestra):**
   - `0,0–2,0 s`: la serie avanza de 1926 a 1978 oscilando cerca de la línea base de `0,0 °C` con barras azules y cálidas suaves.
   - `2,0–4,1 s`: al pasar 1978 aparece la línea vertical discontinua con la nota manuscrita «Aquí cambia la pendiente (1978)» mientras el contador superior acelera hacia `+1,4 °C`.
   - `4,1–6,0 s`: el círculo carmesí encierra el último punto con flecha curva manuscrita «+1,4 °C en el último tramo».

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** gráfica apaisada de ancho completo con contador en la esquina superior derecha y titular en 4,2 cqw.
- **En 9:16 (Reels):** coloca el titular (`7,0 cqw`) y el contador compacto arriba, usa una gráfica cuadrada o 4:3 en el tercio medio mostrando solo las décadas clave (4 etiquetas X) y deja libres los 420 px inferiores para subtítulos e interfaz.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,2` cqw (`54 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#F6F3EC`), `colors.ink` (`#2B2723`) y `colors.accent` (`#A8283A`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `dataviz` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT (sin series de datos externas), con serie sintética y muestra audiovisual originales.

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
