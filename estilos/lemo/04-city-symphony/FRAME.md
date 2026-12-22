---
version: 1
name: "Lemo Opuscar 04 · Sinfonía urbana"
category: recorded
formats: ["16:9", "9:16"]
description: "Montaje musical urbano en time-lapse cortado a compás exacto: estelas de luz, columnas sincronizadas por pulso y comparativas paralelas entre pasado y presente."
avoidFor: "Explicaciones habladas con mucha información técnica donde el ritmo musical distrae de la voz."
colors:
  ground: "#0C0D11"
  dusk: "#2B4C7E"
  ink: "#F4EFE6"
  accent: "#F5A623"
  muted: "#9D9890"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.19
      "9:16": 3.8
    lineHeight: 1.15
    tracking: -0.01
    color: ink
  emphasis:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 5.63
      "9:16": 8.0
    lineHeight: 1.0
    tracking: -0.02
    upper: true
    color: ink
  label:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    tracking: 0.06
    upper: true
    color: muted
captions: null
rhythm:
  "16:9":
    avgShotSec: 1.5
    jumpCuts: aggressive
    maxSilenceMs: 0
  "9:16":
    avgShotSec: 1.25
    jumpCuts: aggressive
    maxSilenceMs: 0
motion:
  transitions: [cut, match, slide]
  broll:
    everySec: 2
    maxSec: 2.0
    kind: [footage, graphic]
surfaces:
  background: footage
  grain: 0.05
  shadow: none
audio:
  musicUnderVoiceDb: null
  lufs: -13
  sfx: subtle
  sfxRule: "Todos los cortes y columnas se clavan a la rejilla de semicorcheas del tema principal."
banned:
  - "Cortar fuera de compás musical"
  - "Encadenar fundidos largos que apaguen el pulso rítmico"
  - "Colocar bloques de texto denso que impidan sentir el movimiento de la ciudad"
  - "Mezclar orientaciones de tráfico o horizontes sin emparejar el eje en cortes paralelos"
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

Convertir la rutina de una ciudad o un espacio vivo en una partitura visual. El corte deja de seguir frases y obedece al compás musical: primero panorámicas en time-lapse con ríos de luz, después rejillas de columnas que parpadean a ritmo de semicorchea y contrastes lado a lado entre ayer y hoy.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** vídeos de ciudad y arquitectura, cabeceras de eventos, montajes musicales de marca, resúmenes de un día en un taller o empresa.
- **Evitar en:** piezas explicativas con locución larga o entrevistas donde la música no puede liderar el corte.

## Composición, movimiento y transiciones

- **Estructura en cuatro movimientos:** amanecer panorámico con estelas cálidas, cuadrícula de 4 columnas activadas en secuencia por cada pulso del compás, pantalla partida cronológica (`1924 / HOY`) y cierre nocturno con perspectiva luminosa y titular centrado.
- **Tipografía seca y horaria:** marcas de hora (`06:00`, `12:00`, `24 HORAS`) en `Space Grotesk` negrita mayúsculas; subtítulos breves en una sola línea.
- **Transiciones:** corte seco exactamente en el primer tiempo del compás y emparejamiento de movimiento (*match cut*) entre trenes, pasos de peatones y relojes.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): un día completo en una ciudad en 4 pulsos de 1,50 s.

- **0,00 – 1,50 s (Amanecer):** horizonte azul cobalto y ámbar con estelas de tráfico cruzando la avenida (`06:00 · DESPERTAR`).
- **1,50 – 3,00 s (Pulso en 4 columnas):** cuatro tiras verticales sincronizadas (metro, paso de cebra, grúa torre y reloj) iluminándose por turno a cada cuarto de segundo.
- **3,00 – 4,50 s (Espejo histórico):** pantalla partida `1924` en monocromo frío frente a `HOY` en ámbar cálido.
- **4,50 – 6,00 s (Cierre nocturno):** líneas de fuga luminosas, ecualizador gráfico inferior y titular `24 HORAS EN LA CIUDAD`.

## Límites y márgenes de exploración

- **Fijo:** montaje clavado al tempo, máximo 4 columnas simultáneas, paleta nocturna con acento ámbar `#F5A623` y títulos breves sin párrafos.
- **Flexible:** tempo base (entre 100 y 132 BPM), motivos urbanos grabados y contraste temporal (archivo vs presente o vacío vs lleno).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** 4 columnas verticales en el movimiento rítmico y división izquierda/derecha en la comparativa temporal.
- **En 9:16 (vertical, Reels y Shorts):** cambia las 4 columnas por una rejilla **2×2** o 3 bandas horizontales apiladas; coloca la comparativa `1924 / HOY` en división **arriba/abajo** y sitúa el titular nocturno en el tercio central para librar los iconos de Reels.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,00 s, 1280×720, 25 fps, 4 secciones exactas): `rhythm.16:9.avgShotSec = 1,50 s`, `typography.base.cqw.16:9 = 2,19` (28 px) y `typography.emphasis.cqw.16:9 = 5,63` (72 px).

## Crédito

Adaptación propia inspirada en el estilo `city-symphony` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
