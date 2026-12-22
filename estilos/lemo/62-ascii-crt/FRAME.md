---
version: 1
name: Lemo Opuscar 62 · Terminal ASCII en CRT
category: animated
formats: ["16:9", "9:16"]
description: "Monitor retro de fósforo verde sobre negro profundo con líneas de barrido CRT, halo luminoso, registros escritos carácter a carácter, ondas de telemetría y dibujos en arte ASCII con cursor parpadeante."
avoidFor: Campañas de alimentación, moda cálida o vídeos dirigidos a público general que rechace estética técnica de consola.
colors:
  ground: "#040C07"
  ink: "#39FF88"
  accent: "#86EFAC"
  dim: "#176B3A"
typography:
  base:
    fontFamily: JetBrains Mono
    fallback: "Courier New, monospace"
    weight: 700
    cqw:
      "16:9": 1.88
      "9:16": 3.0
    lineHeight: 1.4
    color: ink
  emphasis:
    fontFamily: JetBrains Mono
    fallback: "Courier New, monospace"
    weight: 700
    cqw:
      "16:9": 4.53
      "9:16": 7.2
    lineHeight: 1.15
    upper: true
    color: ink
  terminal:
    fontFamily: VT323
    fallback: "Courier New, monospace"
    weight: 400
    cqw:
      "16:9": 2.19
      "9:16": 3.4
    lineHeight: 1.2
    upper: true
    color: ink
captions: null
rhythm:
  "16:9":
    avgShotSec: 3.3
    jumpCuts: none
    maxSilenceMs: 260
  "9:16":
    avgShotSec: 2.7
    jumpCuts: none
    maxSilenceMs: 220
motion:
  transitions: [cut, fade]
  zoomOnEmphasis:
    scale: 1.03
    ms: 180
scenes:
  - id: arranque-telemetria
    kind: text
    when: Al abrir la pieza con un registro del sistema, una conexión remota o datos en vivo.
    recipe: Muestra la cabecera de consola `80×25`, escribe cuatro líneas de registro carácter por carácter y anima debajo una onda de señal construida solo con caracteres (`#`, `~`, `.`) y cursor bloque `█`.
  - id: dibujo-ascii
    kind: graphic
    when: Al revelar un concepto visual, un objeto o un cierre emotivo dibujado íntegramente en texto.
    recipe: Imprime línea a línea una ilustración ASCII limpia centrada en la mitad superior y remata debajo con una respuesta en cuerpo grande (`> EN CASA █`) iluminada con resplandor fósforo y scanlines horizontales.
surfaces:
  background: solid
  grain: 0
  shadow: none
  radiusPx: 24
audio:
  musicUnderVoiceDb: -22
  musicUnderAnimation: bed
  lufs: -15
  sfx: subtle
  sfxRule: Tecleo mecánico suave al escribir cada línea, leve zumbido de tubo CRT de fondo y un pitido breve al imprimirse el dibujo final.
banned:
  - Usar fuentes proporcionales o imágenes fotográficas sin convertirlas a caracteres
  - Omitir las líneas de barrido horizontales (`scanlines`) o el resplandor de fósforo
  - Mezclar más de dos matices de fósforo en la misma pantalla (verde principal y verde atenuado)
  - Llenar el terminal con texto ilegible a tamaño móvil
measured:
  - rhythm.16:9.avgShotSec
  - typography.base.cqw.16:9
  - typography.emphasis.cqw.16:9
estimated:
  - colors
  - typography.terminal
  - typography.base.cqw.9:16
  - typography.emphasis.cqw.9:16
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Aprovechar la fuerza poética y técnica de una pantalla de tubo de rayos catódicos en fósforo verde: cuando todo se reduce a caracteres monoespaciados brillando sobre oscuridad absoluta, una simple línea de registro o una casa dibujada con barras y paréntesis emociona mucho más que un gráfico recargado.

## Cuándo usarlo y límites

Perfecto para herramientas de desarrollo, lanzamientos de software técnico, ciencia ficción, ciberseguridad, registros de hitos de ingeniería y marcas tecnológicas con herencia hacker. Evítalo en productos lifestyle, hostelería o públicos que asocien una terminal con frialdad o dificultad.

## Paleta, tipografía y superficies

- **Fósforo auténtico:** fondo `#040C07` con halo radial verde muy tenue al centro (`11 %`), tinta fósforo `#39FF88`, resaltado `#86EFAC` y verde apagado `#176B3A` para separadores y marcos.
- **Óptica CRT:** `shadowBlur = 10` en verde sobre los caracteres, líneas de barrido horizontales cada `4 px` (`rgba(0,0,0,0.34)`), marco interior con esquinas de tubo (`24 px`) y viñeta profunda (`0,62`).
- **Tipografía:** `JetBrains Mono` (`4,53 cqw` en el cierre, `1,88 cqw` en registros) y `VT323` en la barra de cabecera para el sabor exacto de terminal clásica.

## Composición, movimiento y transiciones

- **Escritura en tiempo real:** las líneas de registro avanzan a ~42 caracteres por segundo; el cursor bloque `█` parpadea de forma constante (`1,75 Hz`).
- **Movimiento puramente textual:** las ondas de señal, barras de carga o diagramas se animan recalculando caracteres ASCII cada fotograma sin usar formas vectoriales suaves.
- **Arte ASCII progresivo:** en el cierre, la ilustración aparece línea a línea de arriba abajo como una impresión de módem clásico antes de rematar con la frase final.

## Ejemplos concretos del estilo

- **Lanzamiento de CLI o SDK:** plano 1 registra la instalación y muestra una onda de latencia en caracteres `# ~ .`; plano 2 dibuja el logotipo del proyecto en ASCII y remata `> LISTO PARA DESPLEGAR █`.
- **Relato breve de ciencia ficción:** `ESTACIÓN_LUNA.LOG` detecta una señal desde `384 400 km` y responde dibujando la Tierra y una pequeña casa en ASCII (`> EN CASA █`).

## Adaptación real a 16:9 y 9:16

- **En 16:9:** consola de `48–64` columnas cómodas dentro del bisel CRT con márgenes de `88 px`.
- **En 9:16:** estrecha la rejilla a `28–32` columnas para que ningún carácter quede diminuto en pantalla de móvil, centra el dibujo ASCII compacto en la mitad superior y sube el remate (`7,2 cqw`) por encima de los `410 px` seguros inferiores.

## Cómo aplicarlo en producción

1. Comprueba siempre que tu arte ASCII usa una fuente estrictamente monoespaciada y alinea espacios con exactitud.
2. Mantén las scanlines finas (`2 px` oscuros cada `4 px`) para que la compresión H.264 no genere muaré molesto.
3. Acompaña la escritura con tecleo sutil y deja `0,8 s` de calma con el cursor parpadeando al final del vídeo.

## Crédito

Adaptación original inspirada en el estilo `ascii-crt` de **Lemo-Opuscar** por **Lemomo (LemoLab)** (<https://github.com/lemomo-ai/lemo-opuscar>), elaborada a partir de sus metadatos y código MIT con instrucciones, diseño visual y muestra propios.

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
