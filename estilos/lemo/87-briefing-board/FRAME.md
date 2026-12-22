---
version: 1
name: "Lemo Opuscar 87 · Pizarra técnica de ingeniería"
category: animated
formats: ["16:9"]
description: "Tablón técnico de ingeniería en papel claro donde cuatro esquemas clavados se someten a la misma restricción física hasta descartar fallos y aprobar una opción."
avoidFor: "Piezas verticales 9:16 o narrativas puramente emocionales sin criterios técnicos comparables."
colors:
  ground: "#F3F1EB"
  ink: "#23272E"
  accent: "#1F4FC8"
  failRed: "#D33A21"
  sheet: "#FBFAF6"
  steel: "#4A4F57"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw: 1.8
    lineHeight: 1.25
    color: steel
  emphasis:
    fontFamily: Archivo
    fallback: "Arial Black, Arial, sans-serif"
    weight: 800
    cqw: 4.2
    lineHeight: 1.04
    tracking: -0.02
    color: accent
  code:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw: 1.1
    tracking: 0.05
    upper: true
    color: steel
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, contrast, claim]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 170
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 110
  position:
    "16:9":
      anchor: upper-third
      maxWidthPx: 860
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 200
motion:
  transitions: [cut, match]
scenes:
  - id: cuatro-opciones
    kind: graphic
    when: Al presentar simultáneamente entre 3 y 4 alternativas de diseño o ingeniería.
    recipe: Clava cuatro láminas técnicas en cuadrícula 2×2 sobre tablón crema punteado (#F3F1EB), cada una con código, parámetro clave y esquema lineal limpio sobre blanco.
  - id: ensayo-restriccion
    kind: graphic
    when: Al aplicar una prueba común (gálibo, carga, presupuesto o latencia) a todas las alternativas a la vez.
    recipe: Introduce el mismo bloque de restricción geométrica dentro de los cuatro planos en simultáneo, tiñendo en bermellón (#D33A21) donde hay colisión y en azul cobalto (#1F4FC8) donde pasa limpio.
  - id: dictamen-ganador
    kind: graphic
    when: Al sellar los descartes y dejar destacada la única opción viable.
    recipe: Estampa «DESCARTADO ✕» en rojo sobre las opciones fallidas, ilumina el borde azul de «APROBADO ✓» y resume la razón física en la franja oscura inferior.
surfaces:
  background: grid
  grain: 0.02
  shadow: soft
  radiusPx: 8
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: punchy
  sfxRule: Un clic técnico al activar la prueba de restricción y un sello seco al confirmar los descartes y la opción aprobada.
banned:
  - "Comparar opciones con esquemas a distintas escalas que falseen el ensayo visual"
  - "Usar más de dos colores de dictamen (azul cobalto para viable y rojo bermellón para fallo)"
  - "Recortar el tablero 2×2 en formato vertical 9:16 haciendo ilegibles los cuatro planos"
  - "Llenar las láminas de párrafos en lugar de diagramas técnicos claros"
measured:
  - colors.ground
  - colors.ink
  - colors.accent
  - typography.base.cqw
  - typography.emphasis.cqw
  - rhythm.16:9.avgShotSec
estimated:
  - typography.code
  - captions
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Resolver decisiones de ingeniería, arquitectura, diseño de producto o estrategia poniendo todas las opciones sobre el mismo tablón y aplicándoles una prueba física común que decide el ganador sin discusiones subjetivas.

## Cuándo usarlo y límites

- **Úsalo en:** comparativas de opciones técnicas, sesiones informativas de ingeniería, explicaciones de arquitectura, análisis de trade-offs y toma de decisiones basada en restricciones reales.
- **Límites y formato:** es un estilo **nativo en 16:9** porque su fuerza radica en ver las cuatro fichas clavadas en cuadrícula 2×2 sometiéndose al mismo ensayo en paralelo. No lo fuerces en 9:16.

## Composición, movimiento y transiciones

- **Estética de despacho técnico:** fondo crema neutro (`#F3F1EB`) con rejilla de puntos cada 32 px, fichas clavadas en papel claro (`#FBFAF6`), tipografía rotunda (`Archivo` + `IBM Plex Mono`) y dos únicas tintas de veredicto: azul cobalto (`#1F4FC8`) y bermellón (`#D33A21`).
- **Prueba visual inmediata:** la restricción (en la muestra, el bloque de gálibo de 65 m para un buque) aparece con exactamente las mismas dimensiones en las cuatro láminas, de modo que el espectador ve el choque antes siquiera de leer el sello.

## Ejemplos concretos del estilo

1. **Cuatro tipologías de puente frente al paso de un buque (6 s, como en la muestra):**
   - `0,0–2,0 s`: presentación de las 4 láminas (Viga 90 m, Arco 220 m, Colgante 840 m y Atirantado 420 m).
   - `2,0–3,5 s`: entrada simultánea de la caja `GÁLIBO 65 m` sobre el canal de agua en los cuatro esquemas.
   - `3,5–6,0 s`: descarte en rojo de las tres opciones que bloquean o rozan el gálibo y aprobación azul del puente colgante con la conclusión inferior.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw`: `4,2` cqw (`54 px` en `1280 px`).
- `typography.base.cqw`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#F3F1EB`), `colors.ink` (`#23272E`) y `colors.accent` (`#1F4FC8`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `briefing-board` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con planos esquemáticos y muestra audiovisual propios.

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
