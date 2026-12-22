---
version: 1
name: Lemo Opuscar 42 · Cortes rápidos de texto
category: animated
formats: ["16:9", "9:16"]
description: Alternancia seca entre placas tipográficas gigantes a sangre e insertos gráficos de alto contraste en negro, blanco y carmesí. Diseñado para tráileres de suspense, manifiestos y ganchos que atrapan sin concesiones.
avoidFor: Tutoriales paso a paso, explicaciones largas con datos o temas serenos donde el corte brusco genere ansiedad.
colors:
  ground: "#0A0A0C"
  ink: "#F8F8F6"
  accent: "#E11D48"
  steel: "#1F1F26"
  muted: "#A1A1AA"
typography:
  base:
    fontFamily: Space Grotesk
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 2.66
      "9:16": 4.4
    lineHeight: 1.2
    color: muted
  emphasis:
    fontFamily: Oswald
    fallback: "Impact, Arial Narrow, sans-serif"
    weight: 700
    cqw:
      "16:9": 9.69
      "9:16": 14.5
    lineHeight: 0.94
    tracking: 0.01
    upper: true
    color: ink
  label:
    fontFamily: JetBrains Mono
    fallback: "Menlo, monospace"
    weight: 700
    cqw:
      "16:9": 1.88
      "9:16": 2.8
    lineHeight: 1.2
    tracking: 0.05
    upper: true
    color: accent
captions: null
rhythm:
  "16:9":
    avgShotSec: 1
    jumpCuts: aggressive
    maxSilenceMs: 80
  "9:16":
    avgShotSec: 0.85
    jumpCuts: aggressive
    maxSilenceMs: 60
motion:
  transitions: [cut]
  zoomOnEmphasis:
    scale: 1.06
    ms: 250
scenes:
  - id: placa-texto
    kind: text
    when: Cuando una frase corta de 1 a 4 palabras debe golpear sola en pantalla.
    recipe: Ocupa casi todo el ancho con tipografía condensada en caja alta (`9,69 cqw` en 16:9), destaca una única palabra en carmesí y aplica un micro-retroceso de escala (`1,06 → 1,0` en 250 ms) al cortar.
  - id: inserto-contraste
    kind: graphic
    when: Entre dos placas de texto para crear tensión visual o mostrar un indicio narrativo.
    recipe: Intercala una imagen gráfica reducida a dos o tres planos de color (puerta entreabierta, reloj parado, silueta de escalera) con etiqueta monoespaciada en esquina superior izquierda.
  - id: inversion-blanca
    kind: text
    when: En el punto de mayor tensión o prohibición del mensaje.
    recipe: Invierte todo el cuadro a blanco puro `#F8F8F6` con tipografía negra y la palabra clave en carmesí; mantenlo al menos 0,6 s para evitar parpadeos peligrosos.
surfaces:
  background: solid
  grain: 0.035
  shadow: none
  radiusPx: 0
audio:
  musicUnderVoiceDb: -18
  musicUnderAnimation: full
  lufs: -13
  sfx: punchy
  sfxRule: Golpes graves o secos clavados en cada corte; silencio súbito de 150 ms antes del plano de remate.
banned:
  - Más de 3 cambios de brillo extremo o destellos por segundo (regla de seguridad frente a fotosensibilidad)
  - Más de 5 palabras en una misma placa tipográfica
  - Transiciones suaves con fundido o desenfoque
  - Subtítulos tradicionales en el tercio inferior compitiendo con el titular gigante
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.label
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Convertir el montaje seco en protagonista absoluto. El texto no acompaña a la escena: *es* el golpe rítmico, intercalado con insertos gráficos mínimos que sugieren una historia de tensión sin mostrarla entera. Ideal para abrir un vídeo en los primeros tres segundos con retención máxima.

## Cuándo usarlo y límites

Funciona con enorme eficacia en tráileres, avances de documentales, manifiestos de marca, intros de pódcast de misterio y anuncios de alto contraste. Evítalo en vídeos de formación detallada o marcas de bienestar donde los cortes cada segundo resulten agresivos.

## Paleta, tipografía y superficies

- **Tricromía radical:** negro `#0A0A0C`, blanco papel `#F8F8F6` y rojo carmesí `#E11D48` (con gris grafito `#1F1F26` únicamente para geometría secundaria como peldaños).
- **Tipografía:** `Oswald` negrita en mayúsculas a escala monumental (`9,69 cqw` en 16:9, `14,5 cqw` en 9:16), acompañada de `JetBrains Mono` para sellos horarios o marcas de indicio.
- **Sin subtítulos aparte (`captions: null`):** toda la información verbal se reparte directamente en placas cortas de 1 a 4 palabras.

## Composición, movimiento y transiciones

- **Cortes secos exclusivos:** ninguna cortinilla ni fundido; el impacto nace del cambio instantáneo entre placa negra, inserto gráfico y placa blanca invertida.
- **Micro-empuje de entrada:** cada plano entra al `106 %` de escala y se asienta al `100 %` en `250 ms` (`outExpo`), dando sensación de golpe físico sin marear.
- **Seguridad visual:** nunca superar los 3 flashes o inversiones blanco/negro por segundo; en la muestra cada corte dura `1,0 s` exacto.

## Ejemplos concretos del estilo

- **Manifiesto de producto:** «TODO RUIDO» (negro) → inserto gráfico de onda saturada → «CERO FOCO» (blanco invertido) → inserto de botón único rojo → «VUELVE A LO ESENCIAL».
- **Tráiler de serie o pódcast:** «TRES SEÑALES» → puerta entreabierta → «NO MIRES ATRÁS» → reloj a las `00:13` → «TRECE PELDAÑOS» → tarjeta final con fecha de estreno.

## Adaptación real a 16:9 y 9:16

- **En 16:9:** líneas de 2–3 palabras a ancho completo con márgenes de `88 px` e insertos gráficos centrados.
- **En 9:16:** parte los titulares en dos o tres líneas apiladas al centro (`14,5 cqw`), mantén los insertos gráficos en formato vertical limpio (puerta alargada, reloj centrado) y evita colocar texto importante en el 22 % inferior tapado por botones de redes sociales.

## Cómo aplicarlo en producción

1. Recorta el guion hasta dejar golpes de 1 a 4 palabras por plano; si sobra texto, divídelo en otro corte.
2. Alterna siempre placa de texto e inserto gráfico (`texto → indicio → texto invertido → indicio → cierre`) para que el ojo descanse de leer.
3. Clava cada corte sobre un acento de batería o golpe grave y reserva un silencio breve justo antes de la última tarjeta.

## Crédito

Adaptación original inspirada en el estilo `text-flash-cuts` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
