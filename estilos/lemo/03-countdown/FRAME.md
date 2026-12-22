---
version: 1
name: "Lemo Opuscar 03 · Cuenta atrás en mosaico"
category: recorded
formats: ["16:9", "9:16"]
description: "Cuenta atrás en tiempo real sin cortes que se abre de una cámara central a un mosaico de 9 señales de telemetría y vuelve a fundirse en un único plano en el instante cero."
avoidFor: "Relatos pausados sin reloj real ni eventos donde la tensión temporal carezca de sentido."
colors:
  ground: "#090C10"
  surface: "#12171E"
  ink: "#F2F5F7"
  accent: "#FF5B1F"
  tele: "#38D6FF"
  muted: "#7C878D"
typography:
  base:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, Consolas, monospace"
    weight: 500
    cqw:
      "16:9": 1.72
      "9:16": 2.9
    lineHeight: 1.2
    tracking: 0.04
    upper: true
    color: ink
  emphasis:
    fontFamily: Oswald
    fallback: "Arial Narrow, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.16
      "9:16": 7.6
    lineHeight: 1.0
    tracking: 0.02
    upper: true
    color: accent
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.02
      "9:16": 2.0
    tracking: 0.06
    upper: true
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.13
    jumpCuts: none
    maxSilenceMs: 0
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 0
motion:
  transitions: [zoom, mask]
  broll:
    everySec: 2.5
    maxSec: 3.5
    kind: [footage, screen, graphic]
surfaces:
  background: solid
  grain: 0.04
  shadow: none
  radiusPx: 4
audio:
  musicUnderVoiceDb: null
  lufs: -14
  sfx: punchy
  sfxRule: "Pitidos sobrios en los últimos cinco segundos y golpe grave limpio en T=00:00."
banned:
  - "Cortar o reiniciar el reloj maestro durante la secuencia"
  - "Usar tipografías proporcionales que salten de ancho al cambiar los dígitos"
  - "Rellenar las celdas del mosaico con video repetido o decorativo sin etiqueta"
  - "Tapar la cámara central cuando el reloj llega a cero"
  - "Añadir subtítulos largos sobre la rejilla de nueve cámaras"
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

Generar máxima tensión documental sin un solo corte artificial. Un único reloj maestro corre en tiempo real de principio a fin mientras la pantalla se multiplica en señales sincronizadas de control (cámaras, radar, presión, térmica) y se colapsa de golpe en la imagen principal al llegar a cero.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** lanzamientos de producto, cuentas atrás en directo, estrenos, pruebas técnicas, eventos con múltiples cámaras o hitos cronometrados.
- **Evitar en:** explicaciones conceptuales sin reloj real o charlas a cámara donde dividir la pantalla disperse la atención.

## Composición, movimiento y transiciones

- **Cabecera inamovible:** barra superior `#0E1319` con línea cian (`#38D6FF`) que cambia a naranja encendido (`#FF5B1F`) al cruzar `T−00:00.00`. El reloj maestro usa dígitos tabulares fijos en la esquina superior derecha.
- **Expansión 1 → 9 → 1:** la cámara principal arranca ocupando el lienzo entero; en un deslizamiento interpolado (550 ms) se encoge hasta la celda central de una cuadrícula 3×3 mientras aparecen las 8 señales periféricas con etiquetas `CAM/TEL/SYS`. Justo antes del cero, la celda central vuelve a llenar el cuadro entero en 250 ms.
- **Transiciones:** sin cortes duros; todo el cambio ocurre mediante zoom continuo de la rejilla y máscaras limpias.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): secuencia continua de encendido de un cohete experimental.

- **0,00 – 1,50 s (Cámara única):** vista completa de la plataforma con el reloj descendiendo desde `T−00:05.20`.
- **1,50 – 5,05 s (Mosaico 3×3):** la plataforma pasa al centro rodeada por 8 módulos sincronizados (radar, propelente, acústica, viento, trayectoria, lista de verificación, térmica y potencia).
- **5,05 – 6,40 s (Fusión en T=0):** el mosaico se cierra sobre la cámara principal justo al encender motores (`T+00:00.00 · ENCENDIDO PRINCIPAL`).

## Límites y márgenes de exploración

- **Fijo:** continuidad estricta del reloj maestro, cifras tabulares sin vibración horizontal, identificación técnica en cada celda y regreso a plano completo en el clímax.
- **Flexible:** número de celdas (4, 6 o 9 según las fuentes reales disponibles) y qué indicadores rodean la acción principal.

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** mosaico 3×3 con celdas panorámicas y cabecera superior de 68 px.
- **En 9:16 (vertical, Reels y Shorts):** sustituye el 3×3 por una rejilla **2×3** (6 celdas) o banda central grande + 2 celdas arriba y 2 abajo para que cada etiqueta siga siendo legible en el móvil; baja la cabecera del reloj a 120 px del techo y deja libres los 360 px inferiores para la interfaz de Reels.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,40 s, 1280×720, 25 fps, 3 fases estructurales): `rhythm.16:9.avgShotSec = 2,13 s`, `typography.base.cqw.16:9 = 1,72` (22 px) y `typography.emphasis.cqw.16:9 = 5,16` (66 px).

## Crédito

Adaptación propia inspirada en el estilo `countdown` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
