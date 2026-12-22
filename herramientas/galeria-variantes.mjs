#!/usr/bin/env node
// Galería local, sin servidor. Node 22+ y ffprobe.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, realpathSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";

const ayuda = `node galeria-variantes.mjs --original original.mp4 --opcion "Capas=1.mp4" --opcion "Flechas=2.mp4" --salida galeria.html

Usa clips del mismo pasaje y duración, MP4 H.264 con la mezcla de revisión.
El plan usa cuadros. Para el comparador y FFmpeg usa segundos. A 25 fps,
[50,150) empieza en 2 s y dura 4 s. Para recortar el original con cuadros B,
decodifica y vuelve a codificar la muestra. Con -c copy puede durar de más.
ffmpeg -n -ss 2 -i base.mp4 -t 4 -map 0:v:0 -map '0:a:0?' -c:v libx264 -c:a aac original.mp4

El original y los clips deben estar al lado del HTML o en subcarpetas. Repite
--opcion en el orden de la propuesta. Guarda el JSON de salida con la receta y
la huella del tramo limpio de cada variante. Abre el HTML en el navegador.
Solo se crea el HTML. No se copian ni suben videos. 0 listo, 1 fallo.`;

async function leer(raiz, archivo, nombre, numero) {
  const f = realpathSync(archivo);
  const ruta = relative(raiz, f);
  if (isAbsolute(ruta) || ruta.split(sep).includes("..") || !/\.mp4$/i.test(ruta) || !statSync(f).isFile()) {
    throw Error("Usa un MP4 local dentro de la carpeta de la galería.");
  }
  const r = spawnSync("ffprobe", ["-v", "error", "-protocol_whitelist", "file", "-f", "mov",
    "-show_entries", "stream=codec_name,codec_type,start_time,duration", "-of", "json", "file:" + f],
  { encoding: "utf8", windowsHide: true });
  if (r.status !== 0 || r.stderr || r.error) throw Error("ffprobe no pudo leer el clip " + numero + ".");
  const videos = JSON.parse(r.stdout).streams.filter(s => s.codec_type === "video");
  const [v] = videos;
  if (videos.length !== 1 || v.codec_name !== "h264" || +v.start_time !== 0 || !(+v.duration > 0)) {
    throw Error("Se necesita un video H.264 desde cero por clip.");
  }
  const hash = createHash("sha256");
  for await (const bytes of createReadStream(f)) hash.update(bytes);
  return { numero, nombre, ruta: ruta.split(sep).map(encodeURIComponent).join("/"), sha256: hash.digest("hex"), segundos: +v.duration };
}

// Este código se incluye en el HTML. Solo los dos reproductores reciben una URL.
function galeria(clips) {
  const buscar = s => document.querySelector(s);
  const videos = [...document.querySelectorAll("video")], paneles = [...document.querySelectorAll("article")];
  const lista = buscar("ol"), play = buscar("#play"), tiempo = buscar("#tiempo"), aviso = buscar("#aviso");
  const duracion = Math.min(...clips.map(c => c.segundos));
  const seleccion = [0, 1], lados = ["A", "B"], errores = ["", ""];
  let sonido = 0, activo = false, raf, intento = 0, ultimoSalto = 0;
  const titulo = i => i ? i + " · " + clips[i].nombre : "Original";
  const reloj = s => Math.floor(s / 60) + ":" + (s % 60).toFixed(1).padStart(4, "0");
  function posicion(t) {
    tiempo.value = t;
    buscar("output").textContent = reloj(t) + " / " + reloj(duracion);
  }
  function pausar() {
    intento++;
    activo = false;
    cancelAnimationFrame(raf);
    videos.forEach(v => { v.pause(); v.playbackRate = 1; });
    if (videos.every(v => v.readyState && !v.error)) mover(videos[sonido].currentTime);
    play.textContent = "Reproducir";
  }
  function mover(t) {
    videos.forEach(v => { if (v.readyState) v.currentTime = t; });
    posicion(t);
  }
  function sincronizar() {
    if (!activo) return;
    const principal = videos[sonido], otro = videos[1 - sonido];
    const t = principal.currentTime;
    if (t >= duracion || videos.some(v => v.ended)) {
      pausar();
      mover(duracion);
      return;
    }
    // Corregir deriva pequeña sin volver a decodificar un GOP por cada ajuste.
    // El que suena siempre avanza a velocidad normal.
    const delta = t - otro.currentTime;
    if (!otro.seeking && Math.abs(delta) > 0.12 && performance.now() - ultimoSalto > 250) {
      otro.currentTime = t;
      ultimoSalto = performance.now();
    }
    const velocidad = Math.abs(delta) < 0.01 ? 1 : delta > 0 ? 1.05 : 0.95;
    if (otro.playbackRate !== velocidad) otro.playbackRate = velocidad;
    posicion(t);
    raf = requestAnimationFrame(sincronizar);
  }
  function escuchar(i) {
    videos[1 - i].muted = true;
    videos[i].playbackRate = 1;
    videos[i].muted = false;
    sonido = i;
    paneles.forEach((p, j) => {
      const b = p.querySelector("button");
      b.setAttribute("aria-pressed", String(i === j));
      b.textContent = (i === j ? "Audio " : "Escuchar ") + lados[j];
    });
  }
  function mostrarErrores() {
    aviso.textContent = errores.filter(Boolean).join(" ");
    play.disabled = errores.some(Boolean);
  }
  function elegir(lado, i) {
    pausar();
    if (seleccion[1 - lado] === i) seleccion[1 - lado] = seleccion[lado];
    seleccion[lado] = i;
    videos.forEach((v, j) => {
      const n = seleccion[j];
      paneles[j].querySelector("h2").textContent = lados[j] + " · " + titulo(n);
      v.setAttribute("aria-label", titulo(n));
      if (v.getAttribute("src") !== clips[n].ruta || (lado === j && errores[j])) {
        errores[j] = "";
        v.src = clips[n].ruta;
        v.load();
      }
    });
    mover(0);
    lista.querySelectorAll("button").forEach((boton, k) => {
      boton.setAttribute("aria-pressed", String(seleccion[k % 2] === Math.floor(k / 2)));
    });
    buscar("#pedido").textContent = "Dile al agente qué prefieres. " + seleccion.map((n, j) =>
      lados[j] + " · “" + (n ? "Usa la " + n : "Conserva el original") + "”").join("   /   ");
    mostrarErrores();
  }
  clips.forEach((clip, i) => {
    const fila = document.createElement("li"), nombre = document.createElement("span");
    nombre.textContent = titulo(i);
    fila.append(nombre);
    lados.forEach((letra, j) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = letra;
      b.setAttribute("aria-label", "Ver " + titulo(i) + " en " + letra);
      b.onclick = () => {
        elegir(j, i);
        if (buscar("section").getBoundingClientRect().top < 0) buscar("section").scrollIntoView();
      };
      fila.append(b);
    });
    lista.append(fila);
  });
  videos.forEach((v, i) => {
    paneles[i].querySelector("button").onclick = () => escuchar(i);
    v.onloadedmetadata = () => { if (+tiempo.value) v.currentTime = +tiempo.value; };
    v.onended = () => { if (activo) { pausar(); mover(duracion); } };
    v.onerror = () => {
      pausar();
      errores[i] = "No se pudo abrir " + titulo(seleccion[i]) + " en " + lados[i] +
        ". Revisa el archivo local y vuelve a pulsar " + lados[i] + " en esa fila.";
      mostrarErrores();
    };
  });
  play.onclick = async () => {
    if (activo) return pausar();
    mostrarErrores();
    if (+tiempo.value >= duracion - 0.01) mover(0);
    activo = true;
    const actual = ++intento;
    play.textContent = "Pausar";
    try {
      await Promise.all(videos.map(v => v.play()));
      if (actual === intento) sincronizar();
    } catch {
      if (actual !== intento) return;
      pausar();
      aviso.textContent = "El navegador interrumpió la reproducción. Vuelve a intentarlo.";
    }
  };
  tiempo.max = duracion;
  tiempo.oninput = () => {
    const t = +tiempo.value;
    pausar();
    mover(t);
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden) pausar(); });
  escuchar(0);
  elegir(1, 1);
}

function html(clips) {
  const datos = JSON.stringify(clips.map(({ nombre, ruta, segundos }) => ({ nombre, ruta, segundos }))).replaceAll("<", "\\u003c");
  // El parser HTML convierte CRLF a LF antes de validar la política de scripts.
  const script = ("(" + galeria.toString() + ")(" + datos + ");").replace(/\r\n?/g, "\n");
  const digest = createHash("sha256").update(script).digest("base64");
  const panel = `<article><header><h2></h2><button></button></header><video playsinline preload="auto" muted></video></article>`;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; media-src file:; script-src 'sha256-${digest}'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>Comparar variantes</title>
<style>
:root{color-scheme:light dark;--fondo:#f6f7f9;--tinta:#111318;--texto:#474b57;--hoja:#fff;--borde:#a1a5af;--acento:#432489;--sobre:#fff}
@media(prefers-color-scheme:dark){:root{--fondo:#101115;--tinta:#f1f2f5;--texto:#d1d4db;--hoja:#1d1f26;--borde:#686c79;--acento:#c8b6ff;--sobre:#211736}}
*{box-sizing:border-box}
body{background:var(--fondo);color:var(--tinta);font:16px/1.45 system-ui,sans-serif;margin:0}
main{width:min(1200px,94%);margin:clamp(14px,4vw,48px) auto 64px}
h1{font-size:clamp(24px,3vw,36px);letter-spacing:-.035em;margin:0 0 14px}
h2{font-size:17px;line-height:1.3;margin:0;overflow-wrap:anywhere}
section,ol{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}
header,footer,li{display:flex;align-items:center;justify-content:space-between;gap:10px}
header{margin-bottom:8px}
video{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#101115;border-radius:8px}
footer{padding:12px 0}
button,input{min-height:44px;min-width:44px;font:inherit;cursor:pointer;touch-action:manipulation}
button{border:1px solid var(--borde);border-radius:8px;padding:6px 12px;color:var(--tinta);background:var(--hoja);font-weight:550;white-space:nowrap;user-select:none}
button[aria-pressed=true]{border-color:var(--tinta);background:var(--tinta);color:var(--fondo)}
#play{background:var(--acento);color:var(--sobre);border-color:transparent;width:128px}
button:disabled{cursor:wait}
:focus-visible{outline:3px solid var(--acento);outline-offset:2px}
@media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 1px var(--tinta)}}
@media(prefers-reduced-motion:no-preference){button:active{transform:scale(.97)}}
input{flex:1;width:100%;accent-color:var(--acento);margin:0;border:1px solid var(--borde);border-radius:8px;padding:0 10px}
output{white-space:nowrap;font:15px ui-monospace,monospace}
p{color:var(--texto);margin:4px 0 12px}
#aviso:empty{display:none}
ol{padding:0;margin:0;list-style:none}
li{border-top:1px solid var(--borde);padding:7px 0}
li span{margin-right:auto;overflow-wrap:anywhere}
@media(max-width:700px){
section,ol{grid-template-columns:1fr;row-gap:0}
article+article{margin-top:12px}
video{max-height:25svh}
h2{font-size:16px}
footer{flex-wrap:wrap}
input{order:3;flex-basis:100%}
}
</style></head>
<body><main>
<h1>Comparar variantes</h1>
<section>${panel}${panel}</section>
<footer><button id="play">Reproducir</button><input type="range" min="0" step="0.001" value="0" id="tiempo" aria-label="Posición de ambos videos"><output></output></footer>
<p id="aviso" role="alert"></p>
<p id="pedido" aria-live="polite"></p>
<ol aria-label="Elige qué ver en A y B"></ol>
</main><script>${script}</script></body></html>\n`;
}

async function main() {
  const { values: op } = parseArgs({ options: { original: { type: "string" }, opcion: { type: "string", multiple: true },
    salida: { type: "string" }, help: { type: "boolean" } } });
  if (op.help) return console.log(ayuda);
  if (!op.original || !op.opcion?.length || !op.salida?.endsWith(".html")) throw Error(ayuda);
  const salida = resolve(op.salida), raiz = realpathSync(dirname(salida));
  const clips = [await leer(raiz, op.original, "Original", 0)];
  for (const texto of op.opcion) {
    const partes = /^([^=\r\n]{1,80})=(.+)$/.exec(texto);
    if (!partes?.[1].trim()) throw Error("Cada opción necesita Nombre=archivo.mp4.");
    const clip = await leer(raiz, partes[2], partes[1].trim(), clips.length);
    if (Math.abs(clip.segundos - clips[0].segundos) > 0.001) throw Error("Usa la misma duración en todos los clips.");
    if (clips.some(c => c.ruta === clip.ruta)) throw Error("Se repite un archivo.");
    clips.push(clip);
  }
  writeFileSync(salida, html(clips), { flag: "wx" });
  console.log(JSON.stringify({ clips }, null, 2));
}
main().catch(e => { console.error(JSON.stringify({ error: e.message })); process.exitCode = 1; });
