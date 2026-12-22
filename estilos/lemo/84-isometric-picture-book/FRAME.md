---
version: 1
name: "Lemo Opuscar 84 · Escena isométrica ilustrada"
category: animated
formats: ["16:9", "9:16"]
description: "Ilustración editorial isométrica sobre papel crema cálido con tinta oscura y figuritas en movimiento para comparar colas, reglas cotidianas y procesos cara a cara."
avoidFor: "Lanzamientos de alta tecnología oscura o contenido frenético con cortes cada segundo."
colors:
  ground: "#F2E6D0"
  ink: "#231A2C"
  accent: "#C95B3C"
  cardCream: "#FBF4E6"
  sage: "#3E7A65"
  mustard: "#E9C46A"
  oliveMuted: "#5E6660"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.9
      "9:16": 3.7
    lineHeight: 1.25
    color: oliveMuted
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
  timer:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.6
      "9:16": 3.0
    color: sage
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
      anchor: upper-third
      maxWidthPx: 860
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: center
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.0
    jumpCuts: none
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 2.5
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [fade, match]
scenes:
  - id: duelo-paralelo
    kind: split
    when: Al enfrentar dos hábitos, métodos de fila o decisiones cotidianas con el mismo punto de partida.
    recipe: Divide la página en dos paneles crema enmarcados (A y B) con sendas escenas isométricas idénticas en geometría y cronómetros independientes abajo. Anima los personajes mostrando el atasco en A frente al flujo limpio en B.
  - id: veredicto-editorial
    kind: text
    when: Al cerrar la comparación con el ahorro de tiempo o la regla práctica aprendida.
    recipe: Cambia el panel ganador a estado completado en verde salvia (#3E7A65) y despliega una banda inferior oscura (#231A2C) con la conclusión medible en una sola frase.
surfaces:
  background: texture
  grain: 0.03
  shadow: none
  radiusPx: 16
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Un tic suave de reloj durante la carrera paralela y una campanilla discreta cuando termina el método ganador.
banned:
  - "Usar escenas asimétricas en tamaño o escala entre la opción A y la opción B"
  - "Dibujar personajes complejos que impidan leer al instante dónde se produce el atasco"
  - "Usar colores neón sobre papel crema editorial"
  - "Esconder el cronómetro o el indicador de ventaja"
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
  - typography.timer
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Explicar reglas cotidianas, eficiencia operativa, comportamiento en colas y comparaciones «método A frente a método B» con el encanto claro de un libro ilustrado editorial. Ver a los pequeños personajes moverse en paralelo ahorra párrafos enteros de explicación.

## Cuándo usarlo y límites

- **Úsalo en:** divulgación de procesos cotidianos, psicología de colas, productividad, comparativas de logística, educación y piezas de curiosidad práctica.
- **Límites:** funciona de maravilla para comparar exactamente **dos** sistemas a la vez. Con tres o más escenarios simultáneos los personajes se vuelven demasiado pequeños.

## Composición, movimiento y transiciones

- **Paleta de álbum impreso:** papel pergamino (`#F2E6D0`), tarjetas crema (`#FBF4E6`), tinta berenjena oscura (`#231A2C`) para contornos de 2 px, terracota (`#C95B3C`) para atasco o fricción y verde salvia (`#3E7A65`) para fluidez.
- **Lectura simultánea:** ambos paneles comparten la misma orientación isométrica y el mismo cronómetro inferior en `JetBrains Mono` para que el ojo perciba al segundo cuál termina antes.

## Ejemplos concretos del estilo

1. **Embarque de avión por filas frente a ventanilla-centro-pasillo (6 s, como en la muestra):**
   - `0,0–3,2 s`: ambos fuselajes comienzan a embarcar a la vez; en A los pasajeros se amontonan con el aviso `ATASCO`, mientras en B se distribuyen por todo el pasillo.
   - `3,2–6,0 s`: el panel B marca `COMPLETADO · 7 MIN` en verde salvia y emerge la banda inferior comparativa (`7 min frente a 14 min`).

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** los dos paneles A y B van lado a lado con el titular `Newsreader` arriba (4,2 cqw) y el veredicto abajo.
- **En 9:16 (Reels):** apila el panel A (atasco) arriba y el panel B (ganador) justo debajo en el tercio central, sube el titular a 7,0 cqw arriba y deja los 420 px inferiores libres para subtítulos e interfaz móvil.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 2 bloques narrativos):
- `rhythm.16:9.avgShotSec`: `3,0` s (2 momentos en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,2` cqw (`54 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,9` cqw (`24 px` en `1280 px`).
- `colors.ground` (`#F2E6D0`), `colors.ink` (`#231A2C`) y `colors.accent` (`#C95B3C`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `isometric-picture-book` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT, con ilustración comparativa y muestra audiovisual originales.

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
