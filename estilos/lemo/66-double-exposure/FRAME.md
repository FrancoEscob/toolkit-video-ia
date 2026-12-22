---
version: 1
name: Lemo Opuscar 66 · Doble exposición
category: recorded
formats: ["16:9", "9:16"]
description: "Composición cinematográfica de doble exposición para grabaciones: una silueta nítida en contraluz sobre papel marfil aloja en su interior un segundo plano grabado en movimiento lento (bosque, costa o ciudad) con tipografía editorial serif."
avoidFor: Vídeos de ritmo frenético, tutoriales técnicos con pantallas densas o comedia caricaturesca.
colors:
  ground: "#F3EFE7"
  ink: "#1B2430"
  accent: "#D97706"
  pine: "#1E3A2F"
  sea: "#102A43"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.19
      "9:16": 3.8
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Playfair Display
    fallback: "Georgia, serif"
    weight: 700
    cqw:
      "16:9": 5.16
      "9:16": 8.4
    lineHeight: 1.08
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.41
      "9:16": 2.4
    lineHeight: 1.2
    tracking: 0.06
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 300
  emphasis:
    triggers: [name, claim, promise]
    rate: "1/4"
    neverConsecutive: true
    treatment: [italic-serif, color]
  entrance:
    kind: fade
    ms: 340
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: line
    alignTo: group-onset
  exit:
    kind: fade
    ms: 220
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 68
      maxWidthPx: 860
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 410
      maxWidthPx: 840
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 3.4
    jumpCuts: none
    maxSilenceMs: 360
  "9:16":
    avgShotSec: 2.8
    jumpCuts: none
    maxSilenceMs: 300
motion:
  transitions: [fade, mask, match]
  zoomOnEmphasis:
    scale: 1.03
    ms: 350
scenes:
  - id: silueta-territorio
    kind: object
    when: Al vincular un personaje, un animal o un perfil de marca con el entorno que lo define.
    recipe: Recorta una silueta limpia y reconocible sobre papel marfil `#F3EFE7` y proyecta dentro de su máscara un plano grabado en movimiento lento (niebla entre pinos, tráfico nocturno o luz solar) dejando amplio espacio negativo para el titular serif.
  - id: paso-al-horizonte
    kind: fullscreen
    when: Al encadenar hacia un segundo sujeto o desembocar en el paisaje final de cierre.
    recipe: Funde suavemente hacia una segunda silueta (por ejemplo una ballena conteniendo mar nocturno, olas y faro) anclada sobre una línea fina de horizonte y una única línea monoespaciada debajo.
surfaces:
  background: footage
  grain: 0.03
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -22
  lufs: -14
  sfx: subtle
  sfxRule: Ambiente natural muy suave (viento entre árboles, oleaje lejano) fundido bajo una cama instrumental cálida; cero golpes bruscos.
banned:
  - Mezclar siluetas recargadas con paisajes caóticos donde no se lea ni el contorno ni el interior
  - Fondos grises sucios en lugar de papel marfil limpio que recorte la figura
  - Cortes rápidos por debajo de 2 segundos que impidan contemplar la fusión
  - Contornos negros gruesos alrededor de la máscara de doble exposición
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

Fundir identidad y territorio en una sola imagen inolvidable: sobre un lienzo marfil sereno, la silueta de una persona, un animal o un objeto actúa como ventana hacia un segundo plano grabado que se mueve despacio por dentro. Es el lenguaje visual clásico de las cabeceras de prestigio, películas de ciudad y piezas de marca con alma cinematográfica.

## Cuándo usarlo y límites

Sobresale en vídeos de marca y destino turístico, cabeceras de series y documentales, intros de videoclips, campañas de sostenibilidad y retratos editoriales. Evítalo en anuncios de respuesta directa agresiva o explicaciones técnicas con múltiples cajas de datos.

## Paleta, tipografía y superficies

- **Lienzo limpio:** papel marfil cálido `#F3EFE7` con grano de fotografía muy sutil (`0,03`) para que toda silueta recorte con nitidez de galería.
- **Interiores profundos:** paleta natural de alto contraste dentro de la máscara —bosque verde pino `#1E3A2F` con luz dorada `#E9B872`, o costa nocturna en azul marino `#102A43` con faro cálido— que asegura que la silueta nunca se confunda con el fondo.
- **Tipografía:** `Playfair Display` (`5,16 cqw` en 16:9) para el título poético en dos líneas, `Space Grotesk` para el subtítulo breve y `JetBrains Mono` en ámbar `#D97706` para el antetítulo y el pie mínimo.

## Composición, movimiento y transiciones

- **Regla de lectura de silueta:** la forma exterior debe reconocerse en `0,5 s` incluso vista como mancha sólida; el plano interior se desplaza despacio (`15–30 px/s`) para aportar vida sin romper los bordes.
- **Espacio negativo generoso:** al menos un `45 %` del cuadro permanece en marfil despejado para equilibrar la riqueza visual interior y alojar el texto sin cajas.
- **Transiciones:** fundidos encadenados largos (`400–600 ms`) o expansión progresiva de la máscara hasta convertirse en el paisaje final a pantalla completa.

## Ejemplos concretos del estilo

- **Película de territorio o naturaleza:** silueta de ciervo rellena de bosque con niebla encadenada a silueta de ballena rellena de mar nocturno y faro (`COSTA Y BOSQUE`).
- **Cabecera documental de ciudad:** perfil grabado de un artesano en contraluz sobre marfil, con el interior ocupado por calles y talleres moviéndose a cámara lenta.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** titular editorial en el tercio izquierdo (`x = 72 px`) y silueta amplia desplegada en los dos tercios derechos con una línea fina de horizonte debajo.
- **En 9:16:** sitúa el antetítulo y el titular `Playfair Display` arriba (`8,4 cqw`), centra la silueta grande en el tercio medio aprovechando el formato vertical (perfil humano, ciervo erguido o ballena en diagonal ascendente) y deja libre la zona inferior (`410 px`) para la interfaz de Reels.

## Cómo aplicarlo en producción

1. Graba el sujeto principal en contraluz fuerte contra cielo claro o fondo blanco para obtener una máscara limpia (`luma matte`) sin halos.
2. Elige planos interiores de movimiento continuo y sereno (niebla, copas de árboles, oleaje, nubes en time-lapse) con buena densidad oscura en los bordes para definir la figura.
3. Añade un grano fotográfico ligero (`0,03`) al conjunto final para fundir ópticamente la máscara con el lienzo marfil.

## Crédito

Adaptación original inspirada en el estilo `double-exposure` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
