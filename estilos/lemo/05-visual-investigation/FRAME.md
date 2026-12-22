---
version: 1
name: "Lemo Opuscar 05 · Investigación visual"
category: recorded
formats: ["16:9", "9:16"]
description: "Reconstrucción forense que cruza varias fuentes documentales (planos, registros y mapas) sobre un único reloj maestro inferior hasta señalar el punto exacto."
avoidFor: "Contenido humorístico ligero o piezas promocionales sin pruebas verificables."
colors:
  ground: "#0B0C0E"
  surface: "#16191D"
  ink: "#ECEAE4"
  accent: "#E04F3E"
  pin: "#F2B84B"
  muted: "#9E9A8E"
typography:
  base:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.72
      "9:16": 2.9
    lineHeight: 1.25
    tracking: 0.02
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 3.59
      "9:16": 5.4
    lineHeight: 1.08
    tracking: -0.01
    upper: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.25
      "9:16": 2.2
    tracking: 0.06
    upper: true
    color: pin
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: tight
    maxSilenceMs: 250
  "9:16":
    avgShotSec: 2.0
    jumpCuts: tight
    maxSilenceMs: 220
motion:
  transitions: [cut, zoom, slide]
  broll:
    everySec: 3.0
    maxSec: 3.0
    kind: [proof, screen, graphic]
surfaces:
  background: grid
  grain: 0.05
  shadow: none
  radiusPx: 6
audio:
  musicUnderVoiceDb: -22
  lufs: -14
  sfx: subtle
  sfxRule: "Un pulso tenue cuando aparece una nueva fuente y un clic seco al fijar una cota."
banned:
  - "Ocultar o desincronizar la regla de tiempo inferior entre planos"
  - "Dibujar líneas de llamada sin citar a qué fuente pertenece cada prueba"
  - "Usar música épica exagerada en lugar de tensión contenida"
  - "Recargar la mesa con más de tres ventanas simultáneas"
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
  - audio
  - surfaces
---
## Intención

Hacer visible cómo encajan distintas pruebas sobre un mismo segundo exacto. Inspirado en el periodismo visual de investigación, el estilo mantiene siempre una regla cronológica maestra al pie y cruza mapas, plantas arquitectónicas y registros con líneas rojas de verificación.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** reconstrucciones de incidentes, verificaciones de hechos (*fact-checking*), auditorías técnicas, casos de estudio con cronología precisa.
- **Evitar en:** vídeos de opinión sin evidencia documental o relatos poéticos donde el rigor forense sobra.

## Composición, movimiento y transiciones

- **Mesa forense y reloj maestro:** fondo negro pizarra `#0B0C0E` con retícula fina de 40 px y regla cronológica fija en los 118 px inferiores recorrida por una aguja roja continua.
- **Triangulación de fuentes:** hasta tres tarjetas `#16191D` con etiqueta ámbar (`FUENTE 01..03`) conectadas mediante líneas rectas `#E04F3E` hacia el nodo central de coincidencia.
- **Zoom de medición:** paso a plano ampliado con vector discontinuo rojo y cota exacta (`14,2 METROS`), seguido de tabla de convergencia cronológica.
- **Transiciones:** corte directo al abrir el plano ampliado y deslizamiento breve (300 ms) al desplegar cada fila de prueba.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): reconstrucción técnica de una caída de presión a las 04:17 h.

- **0,00 – 2,20 s (Triangulación):** tres ventanas (`PLANO DE PLANTA`, `REGISTRO SENSOR`, `SECTOR AÉREO`) trazan líneas rojas que convergen en `PUNTO B · 04:17:08`.
- **2,20 – 4,40 s (Medición en planta):** plano ampliado del conducto con vector discontinuo entre acceso A y válvula B (`14,2 METROS`).
- **4,40 – 6,60 s (Matriz de verificación):** tres filas cronológicas (`04:17:04`, `04:17:08`, `04:17:11`) confirman la coincidencia mientras la aguja completa la regla inferior.

## Límites y márgenes de exploración

- **Fijo:** regla de tiempo continua abajo, contraste alto sobre fondo oscuro, un color de alerta (`#E04F3E`) y otro de etiqueta (`#F2B84B`), máximo 3 fuentes a la vez.
- **Flexible:** tipo de documento en cada ventana (plano, captura de registro, foto de archivo, transcripción) y escala de tiempo del reloj maestro.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** tres ventanas en fila horizontal arriba y regla temporal ancha al pie.
- **En 9:16 (vertical, Reels y Shorts):** apila dos fuentes en columna (o muestra las tres en carrusel secuencial de 2 en 2), sube la regla temporal maestra justo por encima de la zona segura inferior (a 380 px del borde bajo) y presenta la matriz final con una marca horaria por línea.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 escenas): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 1,72` (22 px) y `typography.emphasis.cqw.16:9 = 3,59` (46 px).

## Crédito

Adaptación propia inspirada en el estilo `visual-investigation` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
