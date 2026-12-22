---
version: 1
name: Diagramas en blanco
category: animated
formats: ["16:9"]
description: Una idea por pantalla, con trazos simples y títulos cortos. Puede usarse sin narración o como apoyo de una clase.
avoidFor: Material que necesita subtítulos de voz o donde el producto real es la prueba.
colors: {ground: "#FFFFFF", ink: "#182532", accent: "#2859BC"}
typography:
  base: {fontFamily: Inter, fallback: "Arial, sans-serif", weight: 500, cqw: 3.2, color: ink}
  emphasis: {fontFamily: Inter, fallback: "Arial, sans-serif", weight: 700, cqw: 4, color: accent}
captions: null
rhythm:
  "16:9": {avgShotSec: 6, jumpCuts: none, maxSilenceMs: 0}
motion: {transitions: [cut, fade]}
surfaces: {background: solid, shadow: none}
scenes:
  - id: aparicion
    kind: graphic
    when: Al presentar los elementos por separado.
    recipe: Haz que los elementos aparezcan de uno en uno. Reserva espacio para las relaciones que se van a explicar después.
  - id: relacion
    kind: graphic
    when: Cuando se revela el vínculo entre dos elementos conocidos.
    recipe: Traza la conexión entre ambos y destaca únicamente la relación que cambia la lectura.
audio: {musicUnderVoiceDb: null, musicUnderAnimation: none, lufs: -16, sfx: none}
banned: ["Duplicar toda la explicación en texto", "Tapar un dato con la línea que lo explica"]
measured: []
estimated: [rhythm.16:9.avgShotSec]
---
## Intención

El espectador debería entender qué cambió incluso con el sonido apagado. En una clase, sincroniza cada cambio con la explicación. Si el cuadro se entiende en silencio, déjalo así. Los valores de mezcla y pausa solo importan si se añade audio.

## Ejemplo

Muestra cuatro puntos. Cuando aparezca el último, conéctalos en orden inverso y mantén el diagrama completo para que se pueda leer. Adapta el ritmo a la idea. Guarda los trazos y los títulos separados del fondo para poder retocarlos.
