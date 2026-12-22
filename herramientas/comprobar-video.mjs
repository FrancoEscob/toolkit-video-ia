#!/usr/bin/env node
// Diagnóstico local. Node 22+, FFprobe y FFmpeg. Sin paquetes, red ni escrituras.
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";

const ayuda = `node comprobar-video.mjs archivo.mp4 [--completo] [--misma-imagen anterior.mp4]
Sin opciones, identifica las pistas y prueba un cuadro. --completo decodifica toda la imagen y el audio.
--misma-imagen compara los paquetes de la primera pista de vídeo y sus marcas de tiempo sin recodificar.
No comprueba la sincronía perceptual, el ritmo ni las decisiones del montaje.`;

function correr(nombre, args) {
  const r = spawnSync(nombre, ["-hide_banner", "-v", "error", ...args], {
    encoding: "utf8", windowsHide: true, stdio: ["ignore", "pipe", "pipe"],
  });
  if (r.error?.code === "ENOENT") throw Error("Falta " + nombre + " en esta terminal.");
  if (r.error || r.status !== 0 || r.stderr.trim()) {
    throw Error(nombre + " no pudo verificar el archivo. " + (r.error?.message || r.stderr.trim().slice(0, 500)));
  }
  return r.stdout;
}

function local(file) {
  const path = resolve(file);
  if (!statSync(path).isFile()) throw Error("Se necesita un archivo local.");
  return ["-protocol_whitelist", "file", "-i", `file:${path}`];
}

async function imagen(file) {
  // Cada paquete genera una línea. Una clase larga supera el búfer de spawnSync.
  const proc = spawn("ffmpeg", ["-nostdin", "-hide_banner", "-v", "error", ...local(file),
    "-map", "0:V:0", "-c:v", "copy", "-copyts", "-f", "framehash", "-hash", "sha256", "-"],
    { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
  const huella = createHash("sha256");
  let detalle = "";
  proc.stdout.on("data", bloque => huella.update(bloque));
  proc.stderr.on("data", bloque => { detalle = (detalle + bloque).slice(0, 500); });
  const [codigo] = await once(proc, "close");
  if (codigo !== 0 || detalle.trim()) throw Error("No se pudo comparar la imagen. " + detalle.trim());
  return huella.digest("hex");
}

async function comprobar() {
  const { values, positionals } = parseArgs({
    options: { completo: { type: "boolean" }, "misma-imagen": { type: "string" }, help: { type: "boolean" } },
    allowPositionals: true,
  });
  if (values.help) return console.log(ayuda);
  if (positionals.length !== 1) throw Error(ayuda);
  const [file] = positionals;
  const input = local(file);
  const { streams, format } = JSON.parse(correr("ffprobe", [...input, "-of", "json",
    "-show_entries", "format=size,duration:stream=index,codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,sample_rate,channels,start_time,duration,nb_frames,color_space,color_transfer:stream_disposition=attached_pic:stream_side_data=rotation"]));
  const video = streams.find(s => s.codec_type === "video" && !s.disposition?.attached_pic);
  if (!video) throw Error("No se encontró una pista de vídeo.");
  const audio = streams.filter(s => s.codec_type === "audio");
  const giro = video.side_data_list?.find(d => d.rotation !== undefined)?.rotation ?? 0;
  const visible = [video.width, video.height];
  if (Math.abs(giro) % 180 === 90) visible.reverse();
  const salida = {
    bytes: Number(format.size), segundos: Number(format.duration), pistas: streams, giro,
    dimensionesTrasGiro: visible, pistasDeAudio: audio.length,
    control: values.completo ? "Decodificación completa de vídeo y audio" : "Primer cuadro",
    avisos: [],
  };
  if (video.avg_frame_rate !== video.r_frame_rate) salida.avisos.push("Las tasas de cuadros difieren. Revisa los tiempos reales antes de cortar.");
  if (!audio.length) salida.avisos.push("Sin audio. Confirma si es intencional.");
  const modos = values.completo ? ["-map", "0:V", "-map", "0:a?"] : ["-map", "0:V:0", "-frames:v", "1"];
  correr("ffmpeg", ["-nostdin", "-xerror", "-abort_on", "empty_output_stream", "-threads", "2", ...input, ...modos, "-f", "null", "-"]);
  if (values["misma-imagen"] !== undefined) {
    salida.mismosPaquetesDeVideo = (await imagen(file)) === (await imagen(values["misma-imagen"]));
    if (!salida.mismosPaquetesDeVideo) {
      salida.avisos.push("Cambió la pista codificada o su reloj. El contenido visual podría coincidir.");
      process.exitCode = 2;
    }
  }
  console.log(JSON.stringify(salida, null, 2));
}

try { await comprobar(); } catch (error) { console.error(error.message); process.exitCode = 1; }
