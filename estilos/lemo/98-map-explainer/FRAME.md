---
version: 1
name: "Lemo Opuscar 98 · Mapa explicativo en 3D"
category: animated
formats: ["16:9", "9:16"]
description: "Cartografía geopolítica con relieve sombreado y batimetría oceánica profunda, rutas marítimas luminosas animadas, calibres de estrecho y oleoductos alternativos."
avoidFor: "Historias íntimas o tutoriales de software sin geografía, rutas comerciales ni geopolítica."
colors:
  ground: "#0A1D33"
  ink: "#F2F5F8"
  accent: "#FFB84D"
  seaMid: "#173C63"
  laneCyan: "#5CE0FF"
  bypassRed: "#E85545"
  reliefSand: "#B8A582"
typography:
  base:
    fontFamily: Inter
    fallback: "Helvetica Neue, Arial, sans-serif"
    weight: 500
    cqw:
      "16:9": 1.8
      "9:16": 3.6
    lineHeight: 1.25
    color: ink
  emphasis:
    fontFamily: Barlow Condensed
    fallback: "Arial Narrow, Arial, sans-serif"
    weight: 700
    cqw:
      "16:9": 4.5
      "9:16": 7.4
    lineHeight: 1.0
    upper: true
    color: accent
  callout:
    fontFamily: IBM Plex Mono
    fallback: "Menlo, monospace"
    weight: 600
    cqw:
      "16:9": 1.1
      "9:16": 2.2
    tracking: 0.05
    upper: true
    color: accent
captions:
  grouping:
    words: [2, 5]
    breakOnPauseMs: 240
  emphasis:
    triggers: [number, name, contrast]
    rate: "1/4"
    neverConsecutive: true
    treatment: [color, weight]
  entrance:
    kind: fade
    ms: 190
    ease: "cubic-bezier(0.22, 1, 0.36, 1)"
    by: group
    alignTo: group-onset
  exit:
    kind: fade
    ms: 120
  position:
    "16:9":
      anchor: lower-third
      bottomPx: 44
      maxWidthPx: 740
      align: left
    "9:16":
      anchor: lower-third
      bottomPx: 420
      maxWidthPx: 820
      align: left
  case: sentence
rhythm:
  "16:9":
    avgShotSec: 2.0
    jumpCuts: none
    maxSilenceMs: 200
  "9:16":
    avgShotSec: 1.9
    jumpCuts: none
    maxSilenceMs: 180
motion:
  transitions: [zoom, fade, match]
scenes:
  - id: descenso-relieve
    kind: graphic
    when: Al acercarse desde la escala regional hacia un estrecho, frontera o corredor clave.
    recipe: Haz un descenso suave de cámara (`0,92× → 1,14×`) sobre océano batimétrico (#0A1D33) y costas sombreadas con borde claro que enmarquen el cuello de botella geográfico.
  - id: carriles-trafico
    kind: graphic
    when: Al explicar el volumen de comercio, energía o navegación que atraviesa el paso.
    recipe: Traza dos carriles discontinuos luminosos en sentido opuesto (ámbar #FFB84D y cian #5CE0FF), coloca un calibre de anchura en el punto más estrecho y abre la tarjeta con la cuota global (`20 %`).
  - id: desvio-alternativo
    kind: graphic
    when: Al contrastar por qué las rutas terrestres o alternativas no sustituyen al corredor principal.
    recipe: Enciende un trazado terrestre rojo (#E85545) con nodos circulares blancos y una tarjeta inferior que cuantifique el límite real de capacidad (`SOLO ABSORBE EL 28 %`).
surfaces:
  background: gradient
  grain: 0.02
  shadow: soft
  radiusPx: 8
audio:
  musicUnderVoiceDb: -20
  musicUnderAnimation: bed
  lufs: -14
  sfx: subtle
  sfxRule: Pulso grave contenido durante el descenso de cámara y un clic limpio al encender cada ruta y su tarjeta de datos.
banned:
  - "Abarrotar el mapa con nombres de decenas de ciudades irrelevantes para el argumento"
  - "Usar trazos sin contraste sobre relieve oscuro"
  - "Incorporar datos cartográficos con licencias incompatibles sin atribución ni permisos (usa relieve procedimental o dominio público)"
  - "Omitir la escala numérica o el porcentaje de flujo que justifica el cuello de botella"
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
  - typography.callout
  - captions
  - rhythm.9:16
  - motion
  - scenes
  - surfaces
  - audio
---
## Intención

Explicar geopolítica, comercio internacional, energía, fronteras o rutas marítimas con la fuerza visual de un mapa explicativo en relieve. Un buen descenso de cámara sobre un estrecho y dos rutas con porcentaje ahorran cinco minutos de contexto verbal.

## Cuándo usarlo y límites

- **Úsalo en:** actualidad y geopolítica, comercio marítimo y cadenas de suministro, energía, geografía económica, logística internacional e historia militar o territorial.
- **Límites:** cada mapa debe responder a una sola pregunta espacial (cuello de botella, frontera o alternativa) con un máximo de dos tarjetas flotantes simultáneas.

## Composición, movimiento y transiciones

- **Contraste mar-tierra limpio:** océano azul abisal (`#0A1D33` → `#173C63`) con anillos batimétricos sutiles frente a relieve sombreado arena-pizarra con filo costero brillante.
- **Tres capas de vector:** carriles marítimos animados en ámbar (`#FFB84D`) y cian (`#5CE0FF`), calibre blanco en el punto más estrecho (`39 KM`) y desvío terrestre rojo (`#E85545`).

## Ejemplos concretos del estilo

1. **Estrecho estratégico frente a oleoducto terrestre (6 s, como en la muestra):**
   - `0,0–2,0 s`: descenso suave sobre el estrecho sombreado midiendo la anchura crítica de `39 KM`.
   - `2,0–4,0 s`: se encienden los carriles marítimos de ida y vuelta junto a la tarjeta `20 % DEL TRÁFICO GLOBAL`.
   - `4,0–6,0 s`: aparece el trazado rojo del desvío terrestre revelando el cuello de botella (`SOLO ABSORBE EL 28 % DEL FLUJO`).

## Adaptación a 16:9 y 9:16

- **En 16:9 (nativo y portada):** caja de titular arriba a la izquierda (4,5 cqw), corredor marítimo cruzando el centro y tarjetas de dato a la derecha.
- **En 9:16 (Reels):** coloca la caja de titular arriba a ancho completo (7,4 cqw), encuadra el estrecho en el centro vertical y muestra una sola tarjeta flotante a la vez por encima de los 420 px libres inferiores.

## Mediciones de la muestra propia

Valores medidos directamente en `muestra.mp4` (`1280×720`, 25 fps, 6,0 s, 3 fases):
- `rhythm.16:9.avgShotSec`: `2,0` s (3 fases en 6,0 s).
- `typography.emphasis.cqw.16:9`: `4,5` cqw (`58 px` en `1280 px`).
- `typography.base.cqw.16:9`: `1,8` cqw (`23 px` en `1280 px`).
- `colors.ground` (`#0A1D33`), `colors.ink` (`#F2F5F8`) y `colors.accent` (`#FFB84D`).

## Crédito y procedencia

Adaptación propia inspirada en el estilo `map-explainer` del repositorio **Lemo-Opuscar** de **Lemomo (LemoLab)** (`https://github.com/lemomo-ai/lemo-opuscar`), redactada originalmente en español a partir exclusivamente de metadatos (`style.json`) y código MIT (sin coordenadas ODbL ni imágenes satelitales de terceros), con relieve procedimental y muestra audiovisual originales.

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
