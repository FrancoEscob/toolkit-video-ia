#!/usr/bin/env node
// Baja un video de Instagram, TikTok, YouTube, X y otros sitios para estudiarlo o editarlo.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const raiz = resolve(import.meta.dirname, "..");
export const rutaYtDlp = () => join(raiz, "herramientas", "bin", process.platform === "win32" ? "yt-dlp.exe" : "yt-dlp");

const AYUDA = `Uso: node herramientas/bajar.mjs ENLACE [más enlaces] [--carpeta referencias] [--navegador chrome]

Guarda cada video en MP4 (hasta 1080p) y, al lado, un .info.json con autor, título y texto.
--carpeta    dónde guardarlo. Por defecto, referencias/ en la raíz del toolkit.
--navegador  usa la sesión abierta en ese navegador (chrome, firefox, edge, safari, brave). Solo si
             el sitio pide entrar con una cuenta y la persona da permiso.`;

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { carpeta: { type: "string" }, navegador: { type: "string" }, help: { type: "boolean" } },
  });
  if (values.help || !positionals.length) {
    console.log(AYUDA);
    process.exit(values.help ? 0 : 1);
  }
  if (!positionals.every((u) => /^https?:\/\//.test(u))) {
    console.error("Cada enlace tiene que empezar por https://");
    process.exit(1);
  }
  const bin = rutaYtDlp();
  if (!existsSync(bin)) {
    console.error("Falta yt-dlp. Ejecuta: npm run instalar");
    process.exit(1);
  }
  const carpeta = values.carpeta ? resolve(values.carpeta) : join(raiz, "referencias");
  mkdirSync(carpeta, { recursive: true });
  const bajar = () => spawnSync(bin, [
    "--ignore-config", "--no-update", "--quiet", "--no-warnings", "--no-playlist", "--playlist-items", "1:10",
    "--js-runtimes", `node:${process.execPath}`,
    "--format", "bv*+ba/bv*", "--format-sort", "res:1080,vcodec:h264,acodec:aac", "--merge-output-format", "mp4", "--remux-video", "mp4",
    "--write-info-json", "--restrict-filenames", "--output", join(carpeta, "%(extractor_key)s-%(id)s.%(ext)s"),
    "--print", "after_move:%(filepath)s",
    ...(values.navegador ? ["--cookies-from-browser", values.navegador] : []),
    "--", ...positionals,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  let r = bajar();
  const sinVideo = () => r.stderr.includes("Requested format is not available");
  if (r.status !== 0 && !sinVideo()) {
    // Los sitios cambian seguido. Casi siempre se arregla con la última versión.
    spawnSync(bin, ["--ignore-config", "-U"], { stdio: "ignore" });
    r = bajar();
  }
  if (r.stdout) process.stdout.write(r.stdout);
  if (r.status !== 0) {
    if (sinVideo()) console.error("Alguno de los enlaces no tiene video. Suele ser una publicación de fotos con música.");
    else console.error(`${r.stderr.trim()}
→ Si el video es privado o el sitio pide una cuenta, la persona puede guardarlo desde su app y pasarte el archivo, o darte permiso para usar --navegador.`);
    process.exit(1);
  }
}
