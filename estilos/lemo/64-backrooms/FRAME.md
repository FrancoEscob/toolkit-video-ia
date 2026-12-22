---
version: 1
name: Lemo Opuscar 64 · Metraje hallado liminal
category: recorded
formats: ["16:9", "9:16"]
description: "Cinta doméstica en VHS de finales de los noventa. La cámara en mano recorre pasillos vacíos bajo fluorescentes amarillentos. Se ven las interferencias de la cinta y los indicadores «SP PLAY» y «REC»."
avoidFor: Marcas corporativas amables, anuncios familiares luminosos o tutoriales de producto donde la inquietud reste confianza.
colors:
  ground: "#C9BE7A"
  ink: "#FFFFFF"
  accent: "#EF4444"
  floor: "#73693E"
  shadow: "#1E1B0F"
  fluorescent: "#F9FAD6"
typography:
  base:
    fontFamily: JetBrains Mono
    fallback: "Courier New, monospace"
    weight: 600
    cqw:
      "16:9": 2.03
      "9:16": 3.4
    lineHeight: 1.35
    color: shadow
  emphasis:
    fontFamily: Special Elite
    fallback: "Courier New, monospace"
    weight: 700
    cqw:
      "16:9": 4.22
      "9:16": 6.8
    lineHeight: 1.15
    upper: true
    color: shadow
  osd:
    fontFamily: VT323
    fallback: "Courier New, monospace"
    weight: 400
    cqw:
      "16:9": 2.97
      "9:16": 4.4
    lineHeight: 1.1
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: none
    maxSilenceMs: 500
  "9:16":
    avgShotSec: 2.8
    jumpCuts: none
    maxSilenceMs: 420
motion:
  transitions: [cut]
  zoomOnEmphasis:
    scale: 1.03
    ms: 350
scenes:
  - id: pasillo-camara-mano
    kind: fullscreen
    when: Al recorrer grabaciones en primera persona por espacios vacíos, pasillos, garajes u oficinas desiertas.
    recipe: Aplica etalonaje amarillo-verdoso fluorescente, balanceo natural de cámara en mano, líneas horizontales sutiles de cinta VHS, banda ocasional de tracking y superposición fija `SP PLAY ▶ / REC ● / fecha 1998` en esquinas.
  - id: aviso-pared
    kind: object
    when: Al detener la cámara sobre unas normas impresas, un cartel de orientación o una pista narrativa.
    recipe: Encuadra frontalmente la hoja pegada con cinta adhesiva sobre papel pintado amarillo con leve temblor de pulso y deja leer las tres reglas cortas antes de un corte seco con interferencia de cinta.
surfaces:
  background: footage
  grain: 0.045
  shadow: cast
  radiusPx: 0
audio:
  musicUnderVoiceDb: -28
  lufs: -16
  sfx: subtle
  sfxRule: Zumbido eléctrico continuo de fluorescentes (50 Hz), pasos apagados sobre moqueta y chasquido breve de cinta VHS en cada corte; nunca música épica.
banned:
  - Sobrepasar el efecto VHS hasta volver ilegible la imagen o los avisos impresos
  - Usar música de terror estridente o sustos gratuitos con volumen al límite
  - Tipografías modernas geométricas en el OSD de la videocámara
  - Estabilizar por completo el plano (debe respirar como cámara en mano real)
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.osd
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Crear inquietud sutil y atmósfera de misterio mediante la gramática del metraje hallado (*found footage*) grabado en cinta doméstica de los años 90: arquitectura repetitiva vacía, luz fluorescente amarillo verdosa, cámara en mano que respira y avisos burocráticos pegados en la pared que dicen demasiado poco.

## Cuándo usarlo y límites

Perfecto para avances de videojuegos de misterio, campañas de realidad alternativa (ARG), relatos de terror psicológico, vídeos de suspense y ganchos virales de intriga. Evítalo en marcas cotidianas, anuncios comerciales tradicionales o contenidos educativos que necesiten claridad amable.

## Paleta, tipografía y superficies

- **Luz fluorescente enfermiza:** dominante amarillo-ocre `#C9BE7A`, paredes sombreadas `#9A9056`, moqueta oscura `#73693E`, blanco frío de tubo `#F9FAD6` y fondo profundo `#1E1B0F`.
- **Textura de cinta magnética:** líneas finas de entrelazado cada `3 px`, grano cromático discreto (`0,045`), viñeta de objetivo doméstico (`0,58`) y banda esporádica de tracking VHS cruzando el encuadre.
- **Tipografía:** `VT323` blanca con sombra dura para el OSD de videocámara (`SP PLAY ▶`, `REC ●`, contador de tiempo y fecha de 1998) y `Special Elite` / `JetBrains Mono` dentro de los carteles impresos diegéticos.

## Composición, movimiento y transiciones

- **Primera persona creíble:** añade un balanceo sinusoidal compuesto en `X` e `Y` (`±10 px` lento + microtemblor rápido) para que el plano se sienta grabado a pulso real.
- **Narrativa sin subtítulos externos:** todo el texto vive dentro del mundo grabado (carteles en la pared, etiquetas de pasillo, fecha del OSD), manteniendo `captions: null`.
- **Planos sostenidos:** evita cortes nerviosos cada segundo; el desasosiego crece cuando la cámara sostiene `3–4 s` un pasillo vacío o una lista de normas.

## Ejemplos concretos del estilo

- **Teaser de misterio o juego indie:** recorrido lento por un pasillo de oficinas vacías bajo un fluorescente que parpadea, seguido de giro hacia un aviso pegado con cinta (`01. No apagues los fluorescentes / 02. No sigas el zumbido`).
- **Campaña ARG de lanzamiento:** grabación «encontrada» de un almacén nocturno con fecha `1998` revelando una coordenada o contraseña escrita en una pizarra.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** aprovecha la perspectiva de pasillo completo y coloca `SP PLAY ▶` arriba izquierda, `REC ●` arriba derecha y reloj/fecha abajo.
- **En 9:16:** acerca la fuga del corredor para acentuar la sensación claustrofóbica, reubica el contador `03:14:08` y la fecha en la parte superior o justo encima de los `410 px` seguros inferiores para que la interfaz de Reels no los tape, y encuadra la hoja de normas en vertical (`6,8 cqw`).

## Cómo aplicarlo en producción

1. Graba en primera persona con planos estables pero sin gimbal, preferiblemente en interiores iluminados por fluorescentes o pasillos simétricos.
2. Empuja ligeramente los medios tonos hacia amarillo-verde, aplica suavizado leve de croma y superpone el OSD de fecha con un reloj que avance segundo a segundo real.
3. Deja que el diseño sonoro (zumbido eléctrico de `50 Hz`, pasos amortiguados, silencio) haga el trabajo de tensión sin necesidad de música.

## Crédito

Adaptación original inspirada en el estilo `backrooms` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
