// Prueba de punta a punta: crea un video, una capa transparente y sonido, los monta con
// HyperFrames y comprueba cada cuadro y la sincronía. No usa cuentas ni material tuyo.
// Con --guardar conserva los archivos para verlos.
import { strict as assert } from "node:assert";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({ options: { guardar: { type: "boolean" } } });
const cli = resolve(import.meta.dirname, "..", "node_modules", "hyperframes", "bin", "hyperframes.mjs");
if (!existsSync(cli)) {
  throw new Error("Falta HyperFrames. Ejecuta npm ci en la carpeta del toolkit.");
}

const temporal = mkdtempSync(join(tmpdir(), "toolkit-capas-"));
const dir = join(temporal, "proyecto");
mkdirSync(dir);

function ejecutar(bin, args, input) {
  return execFileSync(bin, args, {
    cwd: dir,
    input,
    stdio: ["pipe", "pipe", "inherit"],
    env: {
      ...process.env,
      HYPERFRAMES_HISTORY_ROOT: join(temporal, "historial"),
      HYPERFRAMES_NO_TELEMETRY: "1",
      HYPERFRAMES_NO_UPDATE_CHECK: "1",
    },
  });
}
const ffmpeg = (...args) => ejecutar("ffmpeg", ["-v", "error", ...args]);
const hf = (...args) => ejecutar(process.execPath, [cli, ...args]);

// Dos segundos a 30 fps. La posición, los colores y la opacidad son conocidos
// para poder contrastarlos con los píxeles del MP4, incluso con compresión.
function crearCapa() {
  const rgba = Buffer.alloc(360 * 640 * 4 * 60);
  for (let f = 0; f < 60; f++) {
    const centro = 80 + Math.round((200 * f) / 59);
    for (let y = 414; y <= 486; y++) {
      for (let x = centro - 36; x <= centro + 36; x++) {
        const radio = Math.hypot(x - centro, y - 450);
        if (radio > 36) continue;
        const pos = 4 * ((f * 640 + y) * 360 + x);
        rgba.set([80, 232, 196, radio < 17 ? 255 : 128], pos);
      }
    }
  }
  ejecutar(
    "ffmpeg",
    [
      "-v",
      "error",
      "-f",
      "rawvideo",
      "-video_size",
      "360x640",
      "-pix_fmt",
      "rgba",
      "-framerate",
      "30",
      "-i",
      "-",
      "-c:v",
      "prores_ks",
      "-profile:v",
      "4444",
      "-pix_fmt",
      "yuva444p10le",
      "-threads",
      "2",
      "capa.mov",
    ],
    rgba,
  );
}

function componer(formato) {
  const salida = join(dir, `montaje-${formato}.mp4`);
  writeFileSync(
    join(dir, "index.html"),
    `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>Prueba de capas</title>
<style>
  body { margin: 0 }
  #root { position: relative; width: 360px; height: 640px; overflow: hidden }
  .clip { position: absolute; inset: 0; width: 100%; height: 100% }
  #capa { z-index: 1 }
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="3"
     data-width="360" data-height="640" data-fps="30">
  <video id="base" class="clip" src="base.mp4" playsinline data-has-audio="true"
         data-start="0" data-duration="3" data-track-index="0"></video>
  <video id="capa" class="clip" src="capa.${formato}" playsinline muted
         data-start="0.5" data-duration="2" data-track-index="1"></video>
</div></body></html>`,
  );
  hf(
    "render",
    ".",
    "--workers",
    "1",
    "--video-frame-format",
    "png",
    "--frames-cache-dir",
    "off",
    "--output",
    salida,
    "--quiet",
  );
  return salida;
}

function verificar(archivo) {
  const { streams } = JSON.parse(
    ejecutar("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "stream=codec_name,start_time,duration,avg_frame_rate",
      "-of",
      "json",
      archivo,
    ]),
  );
  assert.deepEqual(streams.map((s) => s.codec_name).sort(), ["aac", "h264"]);
  assert.equal(streams.find((s) => s.codec_name === "h264").avg_frame_rate, "30/1");
  for (const s of streams) {
    assert.equal(Number(s.start_time), 0);
    assert.ok(Math.abs(Number(s.duration) - 3) < 1 / 30, `Duración de ${s.codec_name} fuera de tolerancia`);
  }

  // Una franja cruza el centro de la trayectoria. Se excluyen los bordes de
  // cada círculo para tolerar el submuestreo de color y el redondeo del códec.
  const pixels = ffmpeg(
    "-i",
    archivo,
    "-vf",
    "crop=360:8:0:446",
    "-fps_mode",
    "passthrough",
    "-pix_fmt",
    "rgb24",
    "-f",
    "rawvideo",
    "-",
  );
  assert.equal(pixels.length, 90 * 360 * 8 * 3);
  for (let f = 0; f < 90; f++) {
    const activo = f >= 15 && f < 75;
    const centro = 80 + (200 * (f - 15)) / 59;
    for (let x = 0; x < 360; x++) {
      const d = Math.abs(x - centro);
      if (activo && (Math.abs(d - 17) < 6 || Math.abs(d - 36) < 6)) continue;
      let esperado = [36, 32, 53];
      if (activo && d < 36) esperado = d < 17 ? [80, 232, 196] : [58, 132, 125];
      const offset = ((f * 8 + 4) * 360 + x) * 3;
      assert.ok(
        esperado.every((v, c) => Math.abs(pixels[offset + c] - v) <= 18),
        `Color o transparencia incorrectos en el cuadro ${f}, x=${x}`,
      );
    }
  }

  const pcm = ffmpeg("-i", archivo, "-map", "0:a:0", "-ac", "1", "-ar", "48000", "-f", "s16le", "-");
  let i = 0;
  while (i < pcm.length && Math.abs(pcm.readInt16LE(i)) < 1000) i += 2;
  const inicio = i / 2 / 48000;
  assert.ok(Math.abs(inicio - 1.5) < 1 / 30, "Falta el pulso de audio o está fuera de tiempo");
  console.log(`90 cuadros verificados. Capa del 15 al 74 inclusive. Pulso en ${inicio.toFixed(5)} s.`);
}

try {
  console.log("HyperFrames", hf("--version").toString().trim());
  ffmpeg(
    "-f",
    "lavfi",
    "-i",
    "color=c=0x242035:s=360x640:r=30:d=3",
    "-f",
    "lavfi",
    "-i",
    "sine=f=960:r=48000:d=0.06,adelay=1500:all=1,apad=whole_dur=3",
    "-c:a",
    "aac",
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-g",
    "30",
    "base.mp4",
  );
  crearCapa();
  console.log("MOV con ProRes 4444");
  verificar(componer("mov"));
  ffmpeg(
    "-i",
    "capa.mov",
    "-threads",
    "2",
    "-c:v",
    "libvpx-vp9",
    "-lossless",
    "1",
    "-pix_fmt",
    "yuva420p",
    "-auto-alt-ref",
    "0",
    "capa.webm",
  );
  console.log("WebM con VP9");
  verificar(componer("webm"));
} finally {
  if (values.guardar) console.log("Archivos de la prueba en", temporal);
  else rmSync(temporal, { recursive: true, force: true });
}
