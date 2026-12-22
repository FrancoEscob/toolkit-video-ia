#!/usr/bin/env node
// Instala y prueba todo lo que necesita el toolkit. Se puede repetir: salta lo que ya está.
// Uso: npm run instalar. Solo pide Node 22+ y FFmpeg. Deja todo en esta carpeta y en la caché del usuario.
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { rutaYtDlp } from "./bajar.mjs";

const raiz = resolve(import.meta.dirname, "..");
process.chdir(raiz);
process.env.HYPERFRAMES_NO_UPDATE_CHECK = "1";
const cli = join(raiz, "node_modules", "hyperframes", "bin", "hyperframes.mjs");
const leerJson = (f) => JSON.parse(readFileSync(f, "utf8"));
const node = (...args) => execFileSync(process.execPath, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1e8 });

async function bajarYtDlp() {
  const destino = rutaYtDlp();
  if (existsSync(destino)) return "ya estaba";
  const nombre = { win32: "yt-dlp.exe", darwin: "yt-dlp_macos" }[process.platform]
    ?? (process.arch === "arm64" ? "yt-dlp_linux_aarch64" : "yt-dlp_linux");
  const base = "https://github.com/yt-dlp/yt-dlp/releases/latest/download/";
  const pedir = async (f) => {
    const r = await fetch(base + f);
    if (!r.ok) throw Error(`GitHub respondió ${r.status} al pedir ${f}.`);
    return Buffer.from(await r.arrayBuffer());
  };
  const [datos, sumas] = await Promise.all([pedir(nombre), pedir("SHA2-256SUMS")]);
  const huella = createHash("sha256").update(datos).digest("hex");
  if (!sumas.toString().split("\n").some((l) => l.trim() === `${huella}  ${nombre}`)) throw Error("La descarga de yt-dlp no coincide con su huella oficial.");
  mkdirSync(join(destino, ".."), { recursive: true });
  writeFileSync(destino + ".parcial", datos);
  chmodSync(destino + ".parcial", 0o755);
  renameSync(destino + ".parcial", destino);
  return execFileSync(destino, ["--version"], { encoding: "utf8" }).trim();
}

const pasos = [
  ["Node.js", "Instala Node.js 22 o posterior.", () => {
    if (Number(process.versions.node.split(".")[0]) < 22) throw Error(`Tienes la versión ${process.versions.node}.`);
    return process.versions.node;
  }],
  ["FFmpeg", "Instala FFmpeg y abre otra terminal si acabas de hacerlo.", () => {
    for (const bin of ["ffmpeg", "ffprobe"]) if (spawnSync(bin, ["-version"]).status !== 0) throw Error(`No se encuentra ${bin}.`);
    return spawnSync("ffmpeg", ["-version"], { encoding: "utf8" }).stdout.split(" ")[2];
  }],
  ["Motor de video (HyperFrames)", "Comprueba la conexión y repite.", () => {
    const pedida = leerJson("package.json").dependencies.hyperframes;
    const instalada = () => existsSync(cli) && leerJson("node_modules/hyperframes/package.json").version === pedida;
    if (instalada() && existsSync("node_modules/zod") && existsSync("node_modules/yaml")) return "ya estaba";
    const r = spawnSync("npm ci --no-audit --no-fund", { shell: true, encoding: "utf8" });
    if (r.status !== 0 || !instalada()) throw Error(r.stderr || r.stdout);
    return pedida;
  }],
  ["Navegador de render", "Comprueba la conexión y repite.", () => { node(cli, "browser", "ensure"); }],
  ["Transcripción (Parakeet, unos 640 MB)", "Sigue la sección «Si algo falla» de la guía herramientas.", () => { node(cli, "models", "install", "parakeet"); }],
  ["Descarga de enlaces (yt-dlp)", "Comprueba la conexión y repite.", bajarYtDlp],
  ["Prueba de montaje", "Si el error nombra una biblioteca del sistema, mira «Si algo falla» en la guía herramientas.", () => {
    node("herramientas/prueba-capas.mjs");
    return "un video con capas y sonido, revisado cuadro a cuadro";
  }],
  ["Prueba de voz en español", "Sigue la sección «Si algo falla» de la guía herramientas.", () => {
    const dir = mkdtempSync(join(tmpdir(), "toolkit-voz-"));
    try {
      node(cli, "transcribe", "herramientas/prueba-voz.m4a", "--dir", dir, "--engine", "parakeet", "--json");
      const texto = readFileSync(join(dir, "transcript.json"), "utf8").toLowerCase();
      if (!texto.includes("inflación") || !texto.includes("euros")) throw Error("La transcripción no coincide con la frase de prueba.");
      return "transcrita bien";
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }],
  ["Estilos y galería", "Lee el error: dice qué ficha falla.", () => node("herramientas/estilos.mjs").trim().split(".")[0]],
];

for (const [nombre, ayuda, hacer] of pasos) {
  process.stdout.write(`… ${nombre}\n`);
  try {
    const detalle = await hacer();
    console.log(`✓ ${nombre}${detalle ? `: ${detalle}` : ""}`);
  } catch (e) {
    const salida = [e.stderr, e.stdout].filter(Boolean).join("\n").trim();
    console.error(`✗ ${nombre}\n${salida || e.message}\n→ ${ayuda} Después ejecuta otra vez: npm run instalar`);
    process.exit(1);
  }
}
console.log("\nTodo listo. Los estilos se ven en estilos/galeria.html.");
