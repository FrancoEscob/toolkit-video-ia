---
version: 1
name: "Lemo Opuscar 25 · Caja de luz en papel"
category: animated
formats: ["16:9", "9:16"]
description: "Diorama multicapa en caja de luz de cartulina troquelada: cinco planos en paralaje iluminados por detrás con resplandor ámbar, sombras suaves entre capas y atmósfera de viaje."
avoidFor: "Contenido rápido de humor, datos densos o tutoriales de interfaz."
colors:
  ground: "#0E1532"
  mid: "#2A3B6E"
  ink: "#FFF3DC"
  accent: "#FFB85C"
  warm: "#D49558"
typography:
  base:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 500
    cqw:
      "16:9": 2.34
      "9:16": 4.2
    lineHeight: 1.2
    color: accent
  emphasis:
    fontFamily: Cormorant Garamond
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 4.22
      "9:16": 6.4
    lineHeight: 1.05
    upper: true
    color: ink
  label:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.41
      "9:16": 2.3
    tracking: 0.06
    upper: true
    color: accent
captions: null
rhythm:
  "16:9":
    avgShotSec: 2.2
    jumpCuts: none
    maxSilenceMs: 420
  "9:16":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 360
motion:
  transitions: [fade, match]
scenes:
  - id: diorama-fondo
    kind: fullscreen
    when: "Al presentar la caja de luz y establecer la profundidad entre las capas de papel."
    recipe: "Ventana enmarcada tipo shadowbox con luz interior ámbar #FFB85C detrás de montañas recortadas, viaducto intermedio y pinos oscuros en primer término."
  - id: travesia-paralaje
    kind: fullscreen
    when: "En el avance continuo del viaje con velocidades diferenciadas por profundidad."
    recipe: "Un tren nocturno de ventanas doradas cruza el viaducto mientras el fondo se mueve a 0,2×, el puente a 0,45× y los pinos delanteros a 0,8× proyectando sombras suaves."
  - id: ventanas-despedida
    kind: fullscreen
    when: "Al concluir el trayecto con un gesto poético de calma."
    recipe: "El tren frena suavemente y sus vagones apagan sus ventanas iluminadas uno a uno dejando brillar el horizonte ámbar y el título en Cormorant Garamond."
surfaces:
  background: gradient
  grain: 0.1
  shadow: soft
  radiusPx: 14
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: "Piano cálido o guitarra acústica con un leve rumor rítmico lejano durante el trayecto."
banned:
  - "Mover todas las capas a la misma velocidad sin paralaje real"
  - "Dibujar contornos gruesos de cómic en lugar de siluetas limpias de cartulina"
  - "Eliminar el bisel del marco exterior de la caja de luz"
  - "Iluminar los planos delanteros más brillantes que el fondo retroiluminado"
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

Crear la profundidad mágica de una caja de luz artesanal hecha con capas de cartulina troquelada. La regla óptica es inconfundible: cuanto más cerca está una capa del espectador, más oscura es y más rápido se desplaza en paralaje, mientras el foco interior ámbar baña el fondo con calidez nostálgica.

## Cuándo usarlo y cuándo evitarlo

- **Usos recomendados:** historias de viajes y trayectos, despedidas y aniversarios, relatos de lugares y memorias, piezas navideñas o emotivas de marca.
- **Evitar en:** noticias rápidas, ventas agresivas o explicaciones técnicas con tablas.

## Composición, movimiento y transiciones

- **Cinco planos en gradación luminosa:** foco trasero crema-ámbar → montañas azul medio (`#4A5C94`, 0,2×) → viaducto (`#2A3B6E`, 0,45×) → elemento móvil iluminado (`#162147` con ventanas `#FFE79B`) → pinos delanteros casi negros (`#0E1532`, 0,8×).
- **Marco físico *shadowbox*:** todo vive dentro de una ventana redondeada con bisel grueso que enmarca la escena y reserva el margen inferior oscuro para el título.
- **Transiciones:** continuidad fluida sin cortes bruscos; las fases narrativas las marca el avance del vehículo y el apagado progresivo de luces.

## Ejemplo ilustrativo con tiempos

Tema de ejemplo (propio): último tren nocturno por un valle nevado.

- **0,00 – 2,20 s (`diorama-fondo`):** entrada del tren por la izquierda del viaducto entre montañas y pinos (`ÚLTIMO TREN POR EL VALLE`).
- **2,20 – 4,40 s (`travesia-paralaje`):** cruce completo en paralaje multicapa con las cuatro profundidades activas (`PROFUNDIDAD EN CAJA DE LUZ`).
- **4,40 – 6,60 s (`ventanas-despedida`):** frenada suave y apagado secuencial de las ventanas doradas (`DESPEDIDA EN PAPEL RECORTADO`).

## Límites y márgenes de exploración

- **Fijo:** gradiente luminoso del fondo al primer plano (claro atrás → oscuro delante), paralaje diferenciado real, marco de caja de luz y tipografía serif elegante.
- **Flexible:** paisaje y vehículo (tren, barco, faro, coche en carretera de costa) y temperatura del foco trasero (ámbar, rosado alba o azul luna).

## Adaptación a 16:9 y 9:16

- **En 16:9 (horizontal, referencia de portada):** ventana panorámica ancha ideal para travellings horizontales de viaductos y horizontes.
- **En 9:16 (vertical, Reels y Shorts):** enmarca una caja de luz vertical alta (940×1 180 px entre `y = 140` y `y = 1 320`), usa capas apiladas en altura (cielo estrellado arriba, cumbre al centro, puente y pinos abajo) con paralaje horizontal suave y coloca el título en el marco inferior por encima de 390 px.

## Mediciones de la muestra propia

Medido sobre `muestra.mp4` (6,60 s, 1280×720, 25 fps, 3 actos continuos): `rhythm.16:9.avgShotSec = 2,20 s`, `typography.base.cqw.16:9 = 2,34` (30 px) y `typography.emphasis.cqw.16:9 = 4,22` (54 px).

## Crédito

Adaptación propia inspirada en el estilo `paper-lantern` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada exclusivamente a partir de metadatos (`style.json`) y código bajo licencia MIT, con textos, ejemplos y muestra audiovisual originales.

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
