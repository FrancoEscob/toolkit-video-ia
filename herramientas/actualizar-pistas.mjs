#!/usr/bin/env node
// Node 22+, FFmpeg y FFprobe. Archivo independiente.
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, mkdirSync, readFileSync, rmSync, rmdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const ayuda = `node actualizar-pistas.mjs --base v5.mp4 --sha256 HUELLA --salida carpeta-nueva
  --mezcla nueva.wav --cambio 372.2-372.5,459-460   (o --cambio total para toda la mezcla)
  o --srt nuevo.srt para reemplazar el subtítulo seleccionable existente.

Usa una sola operación cada vez. La huella corresponde al MP4 de referencia.
Solo MP4 H.264 de cadencia constante, una pista AAC mono o estéreo desde cero,
sin capítulos y como máximo un subtítulo mov_text. Para audio, WAV PCM completo
con el reloj, duración, canales y frecuencia de la mezcla anterior. Para SRT,
texto plano UTF-8 sin estilos. Si el SRT es externo, edita solo ese archivo.
Con --cambio total no queda audio de control para ubicar el cambio ni su sincronía.
Crea video.mp4 e informe.json. 0 controles técnicos superados, 1 fallo, 2 revisar
los avisos. No decide si el cambio se ve o suena bien. No publica.`;

function exigir(ok, mensaje) {
  if (!ok) throw Error(mensaje);
}
function archivo(nombre) {
  const ruta = resolve(nombre);
  exigir(statSync(ruta).isFile(), "Se necesita un archivo local.");
  return ruta;
}
async function sha256(f) {
  const hash = createHash("sha256");
  for await (const bloque of createReadStream(f)) hash.update(bloque);
  return hash.digest("hex");
}
const entrada = (ruta, formato = "mov") => ["-protocol_whitelist", "file", "-f", formato, "-i", "file:" + ruta];
const opciones = ["-hide_banner", "-v", "error"];
const ffmpeg = [...opciones, "-nostdin", "-xerror", "-n"];
function ejecutar(bin, args) {
  const r = spawnSync(bin, args, { encoding: "utf8", windowsHide: true, maxBuffer: 8 * 1024 * 1024 });
  exigir(!r.error && r.status === 0 && !r.stderr.trim(), bin + " falló. " + (r.error?.message || r.stderr?.slice(0, 400)));
  return r.stdout;
}
function pistas(ruta, formato) {
  const p = JSON.parse(ejecutar("ffprobe", [...opciones, ...entrada(ruta, formato),
    "-show_streams", "-show_chapters", "-of", "json"]));
  exigir(!p.chapters?.length, "Usa el editable para conservar los capítulos.");
  return p.streams;
}
function revisarMP4(ruta) {
  const streams = pistas(ruta);
  const [v, a, s] = ["video", "audio", "subtitle"].map(tipo => streams.find(p => p.codec_type === tipo));
  exigir(streams.length === (s ? 3 : 2) && v?.codec_name === "h264" && !v.disposition.attached_pic &&
    a?.codec_name === "aac" && [1, 2].includes(a.channels) && (!s || s.codec_name === "mov_text"),
    "Formato o pistas no compatibles. Conserva todas las pistas desde el editable.");
  // El contenedor admite hasta un cuadro entre pistas (29,97 fps deja unos 13 ms).
  // El audio nuevo se compara aparte contra la duración exacta del anterior.
  const [num, den] = v.r_frame_rate.split("/").map(Number), cuadro = den / num;
  exigir(num > 0 && den > 0 && +v.start_time === 0 && +a.start_time === 0 && +v.duration > 0 && +a.duration > 0 &&
    v.r_frame_rate === v.avg_frame_rate && Math.abs(v.duration - a.duration) <= cuadro + 0.001,
    "Los relojes de audio e imagen requieren revisión. No se copió la pista.");
  return { v, a, s };
}

// Procesa en flujo para no retener en memoria todos los cuadros ni las tres pistas PCM.
async function leer(args, consumir) {
  const p = spawn("ffmpeg", [...ffmpeg, ...args], { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
  let detalle = "";
  p.stderr.on("data", b => { detalle = (detalle + b).slice(0, 400); });
  const fin = new Promise(resolve => {
    p.on("error", e => { detalle = e.message; });
    p.on("close", resolve);
  });
  try {
    for await (const b of p.stdout) consumir(b);
  } finally {
    if (p.exitCode === null && !p.stdout.readableEnded) p.kill();
    exigir(await fin === 0 && !detalle, "Falló la comprobación. " + detalle);
  }
}
async function paquetes(f, tipo) {
  const hash = createHash("sha256");
  let n = 0, resto = "";
  await leer([...entrada(f), "-copyts", "-map", "0:" + tipo + ":0", "-c", "copy",
    "-f", "framehash", "-hash", "sha256", "-"], b => {
    const lineas = (resto + b.toString()).split("\n");
    resto = lineas.pop();
    for (const linea of lineas) {
      // Al reempaquetar mov_text, FFmpeg puede añadir otro btrt a la cabecera.
      // Para esa pista contrastamos paquetes, reloj y texto, sin la cabecera duplicada.
      if (tipo === "s" && linea.startsWith("#extradata ")) continue;
      hash.update(linea + "\n");
      if (/^\s*\d+,/.test(linea)) n++;
    }
  });
  exigir(n > 0 && !resto.trim(), "Comparación de paquetes incompleta.");
  return hash.digest("hex");
}
function intervalos(texto, duracion) {
  if (texto === "total") return [[0, duracion]];
  const rangos = texto.split(",").map(r => {
    exigir(/^\d+(?:\.\d+)?-\d+(?:\.\d+)?$/.test(r), "Indica inicio-fin en segundos o total.");
    const [a, b] = r.split("-").map(Number);
    exigir(a < b && b <= duracion, "El cambio debe estar dentro de la mezcla.");
    return [a, b];
  });
  exigir(rangos.length <= 100 && rangos.every(([a], i) => !i || a >= rangos[i - 1][1]),
    "Usa hasta 100 intervalos ordenados y sin superposición.");
  return rangos;
}

// Ventanas de 20 ms: un silencio o daño breve no se diluye en una clase larga.
const VENTANA = 0.02;
// Calibrado con un WAV original contra su AAC de 96k a 192k: en 20 ms la diferencia
// relativa llegó a 0,26 y el nivel a 0,8 dB, siempre por debajo de 15 y 6 veces su
// mediana. Con más pérdida, el umbral sigue a la mediana medida fuera de las zonas
// pedidas, que no se altera si unos pocos tramos cambiaron. El tope evita que un
// desfase general esconda los cambios: un silencio da 1 de diferencia relativa.
const RUIDO_AAC = { relativo: 0.35, db: 1.5 };
const MARGEN = { relativo: 25, db: 10 };
const TOPE = { relativo: 1, db: 6 };
const redondear = (x, d = 4) => Math.round(x * 10 ** d) / 10 ** d;
function mediana(valores) {
  const orden = Float64Array.from(valores).sort();
  return orden[Math.floor((orden.length - 1) / 2)];
}

// En cada canal se compara la misma muestra de base, WAV y AAC nuevo.
// Los niveles de diferencia son indicios para revisar, no un juicio auditivo.
async function señal(base, wav, nuevo, audio, rangos, total, avisos) {
  const hz = +audio.sample_rate, canales = audio.channels, paso = canales * 3 * 4;
  const muestras = Math.round(+audio.duration * hz), largo = Math.round(hz * VENTANA);
  const antes = new Float64Array(canales), mezcla = new Float64Array(canales), dif = new Float64Array(canales);
  const relativo = [], nivel = [], colapso = [], activa = [];
  let cola = Buffer.alloc(0), n = 0, k = 0, ladoAntes = 0, ladoMezcla = 0;
  let energia = 0, error = 0, cambioWav = 0;
  function cerrarVentana() {
    const piso = k * 1e-6; // unos -60 dBFS: el silencio en ambas no cuenta como cambio
    let r = 0, d = 0, suena = false;
    for (let c = 0; c < canales; c++) {
      const mayor = Math.max(antes[c], mezcla[c]);
      if (mayor <= piso) continue;
      suena = true;
      r = Math.max(r, dif[c] / mayor);
      d = Math.max(d, Math.abs(10 * Math.log10((mezcla[c] + piso) / (antes[c] + piso))));
    }
    // Colapso estéreo: el audio previo tenía ancho y la mezcla perdió casi toda la diferencia L-R.
    // Un silencio no cuenta como colapso: lo detecta el nivel.
    const ancho = canales === 2 ? ladoAntes / (antes[0] + antes[1] + piso) : 0;
    const conSeñal = mezcla[0] + mezcla[1] > (antes[0] + antes[1]) / 10;
    colapso.push(ancho > 0.02 && conSeñal && ladoMezcla / (mezcla[0] + mezcla[1] + piso) < ancho / 4);
    relativo.push(r);
    nivel.push(d);
    activa.push(suena);
    for (const e of [antes, mezcla, dif]) e.fill(0);
    ladoAntes = ladoMezcla = k = 0;
  }
  const layout = canales === 1 ? "mono" : "stereo";
  const filtros = [0, 1, 2].map(i => "[" + i + ":a:0]aformat=sample_fmts=flt:channel_layouts=" + layout + "[p" + i + "]");
  await leer([...entrada(base), ...entrada(wav, "wav"), ...entrada(nuevo),
    "-filter_complex", [...filtros, "[p0][p1][p2]amerge=inputs=3[out]"].join(";"),
    "-map", "[out]", "-f", "f32le", "-"], b => {
    const buf = cola.length ? Buffer.concat([cola, b]) : b;
    let pos = 0;
    for (; pos + paso <= buf.length; pos += paso, n++) {
      for (let c = 0; c < canales; c++) {
        const offset = pos + c * 4;
        const a = buf.readFloatLE(offset), m = buf.readFloatLE(offset + 4 * canales);
        const despues = buf.readFloatLE(offset + 8 * canales);
        energia += m ** 2;
        error += (despues - m) ** 2;
        cambioWav += (a - m) ** 2;
        antes[c] += a ** 2;
        mezcla[c] += m ** 2;
        dif[c] += (a - m) ** 2;
      }
      if (canales === 2) {
        ladoAntes += (buf.readFloatLE(pos) - buf.readFloatLE(pos + 4)) ** 2;
        ladoMezcla += (buf.readFloatLE(pos + 8) - buf.readFloatLE(pos + 12)) ** 2;
      }
      if (++k === largo) cerrarVentana();
    }
    cola = buf.subarray(pos);
  });
  if (k) cerrarVentana();
  exigir(!cola.length && Math.abs(n - muestras) <= Math.ceil(hz * 0.002), "Faltan muestras de audio.");
  exigir(energia > 0 && Number.isFinite(error), "La mezcla está muda o contiene muestras inválidas.");
  const errorAAC = Math.sqrt(error / energia);

  // Una ventana pertenece a una zona si se superpone con ella aunque sea en parte.
  const tiempo = i => redondear(i * largo / hz, 3);
  const zonas = rangos.map(([inicio, fin]) => ({ inicio, fin, relativo: 0, db: 0 }));
  const fuera = [];
  for (let i = 0; i < relativo.length; i++) {
    const z = zonas.find(({ inicio, fin }) => i * largo < fin * hz && (i + 1) * largo > inicio * hz);
    if (!z) fuera.push(i);
    else {
      z.relativo = Math.max(z.relativo, relativo[i]);
      z.db = Math.max(z.db, nivel[i]);
    }
  }
  const conSeñal = fuera.filter(i => activa[i]);
  const ruido = conSeñal.length >= 25
    ? { relativo: mediana(conSeñal.map(i => relativo[i])), db: mediana(conSeñal.map(i => nivel[i])) }
    : null;
  const umbral = Object.fromEntries(["relativo", "db"].map(k =>
    [k, Math.min(TOPE[k], Math.max(RUIDO_AAC[k], MARGEN[k] * (ruido?.[k] ?? 0)))]));
  const exceso = i => Math.max(relativo[i] / umbral.relativo, nivel[i] / umbral.db, colapso[i] ? 2 : 0);
  const tramos = [];
  let peor = null;
  for (const i of fuera) {
    if (peor === null || exceso(i) > exceso(peor)) peor = i;
    if (exceso(i) <= 1) continue;
    const ultimo = tramos.at(-1);
    if (ultimo && ultimo.hasta === i) ultimo.hasta = i + 1;
    else tramos.push({ desde: i, hasta: i + 1, colapso: false });
    if (colapso[i]) tramos.at(-1).colapso = true;
  }

  if (cambioWav / energia < 1e-10) avisos.push("El WAV equivale a la señal anterior. Revisa que hayas aplicado el cambio.");
  if (errorAAC > 0.2) avisos.push("El audio codificado se aparta del WAV. Revisa sincronía y distorsión.");
  if (total) avisos.push("Con --cambio total no queda audio de control: el informe no muestra dónde cambió la mezcla " +
    "ni comprueba su sincronía con la imagen. Revisa la pieza completa con imagen y sonido.");
  if (ruido && (ruido.relativo > RUIDO_AAC.relativo || ruido.db > RUIDO_AAC.db)) avisos.push("Fuera de las zonas pedidas, " +
    "la mayor parte del audio difiere más que la pérdida habitual de AAC. Puede haber un desfase, otra versión " +
    "de la mezcla o una base muy comprimida.");
  if (tramos.length) avisos.push("Fuera de las zonas pedidas hay " + tramos.length + " tramo(s) con diferencias " +
    "mayores que la pérdida de AAC (silencio, daño, cambio de nivel o colapso estéreo). El peor empieza en " +
    tiempo(peor) + " s. Revisa esos puntos.");
  for (const z of zonas) if (z.relativo <= umbral.relativo && z.db <= umbral.db) avisos.push("En " + z.inicio + "-" + z.fin +
    " s la diferencia no supera la pérdida habitual de AAC. Comprueba las marcas y que el cambio esté en el WAV.");
  return {
    muestrasPorCanal: n, errorAAC: redondear(errorAAC), ventanaSegundos: VENTANA,
    umbral: { relativo: redondear(umbral.relativo), db: redondear(umbral.db) },
    medianaFuera: ruido && { relativo: redondear(ruido.relativo), db: redondear(ruido.db) },
    peorMomentoFuera: peor === null ? null : {
      inicio: tiempo(peor), fin: tiempo(peor + 1), relativo: redondear(relativo[peor]),
      db: redondear(nivel[peor]), colapsoEstereo: colapso[peor],
    },
    tramosFuera: tramos.slice(0, 20).map(t => ({ inicio: tiempo(t.desde), fin: tiempo(t.hasta), colapsoEstereo: t.colapso })),
    cambioPorIntervalo: zonas.map(z => ({ ...z, relativo: redondear(z.relativo), db: redondear(z.db) })),
  };
}

function textoSrt(f, tipo) {
  return ejecutar("ffmpeg", [...ffmpeg, ...entrada(f, tipo), "-map", "0:s:0", "-f", "srt", "-"])
    .replace(/\r/g, "").trim();
}

function subtitulos(ruta, duracion) {
  exigir(statSync(ruta).size <= 4 * 1024 * 1024, "Para un SRT grande usa el editor del proyecto.");
  const texto = new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(ruta)).replace(/\r\n?/g, "\n").trim();
  let fin = 0;
  const marca = t => {
    const partes = /^(\d{2}):([0-5]\d):([0-5]\d),(\d{3})$/.exec(t);
    exigir(partes, "Revisa los tiempos del SRT.");
    const [, h, m, s, ms] = partes.map(Number);
    return 3600 * h + 60 * m + s + ms / 1000;
  };
  const bloques = texto.split(/\n[ \t]*\n+/).map((b, i) => {
    const [numero, tiempo, ...lineas] = b.split("\n");
    exigir(/^\d+$/.test(numero) && tiempo && lineas.join("").trim() && !lineas.some(l => l.includes("-->")),
      "Bloque de SRT incompleto. Revisa el bloque " + (i + 1) + ".");
    const limites = tiempo.trim().split(/\s+-->\s+/);
    exigir(limites.length === 2, "Usa SRT de texto plano.");
    const [a, bFin] = limites.map(marca);
    exigir(a >= fin && bFin > a && bFin <= duracion, "Revisa orden, superposición y duración de los subtítulos.");
    fin = bFin;
    return [i + 1, limites.join(" --> "), ...lineas].join("\n");
  });
  return bloques.join("\n\n");
}

function estado(ruta) {
  const st = statSync(ruta, { bigint: true });
  return [st.dev, st.ino, st.size, st.mtimeNs, st.ctimeNs].join("/");
}

async function main() {
  const { values: op } = parseArgs({ options: {
    base: { type: "string" }, sha256: { type: "string" }, salida: { type: "string" },
    mezcla: { type: "string" }, cambio: { type: "string" }, srt: { type: "string" }, help: { type: "boolean" },
  } });
  if (op.help) return console.log(ayuda);
  exigir(op.base && op.salida && op.sha256 && !!op.mezcla !== !!op.srt && !!op.mezcla === !!op.cambio, ayuda);
  const base = archivo(op.base), recurso = archivo(op.mezcla || op.srt);
  const inicial = [base, recurso].map(estado);
  const huella = await sha256(base);
  exigir(huella === op.sha256.toLowerCase(), "La huella no coincide con el MP4 de la versión elegida.");
  const prev = revisarMP4(base);
  let rangos, srt;
  if (op.mezcla) {
    const [wav] = pistas(recurso, "wav");
    exigir(wav?.codec_name.startsWith("pcm_") && wav.sample_rate === prev.a.sample_rate &&
      wav.channels === prev.a.channels && Math.abs(wav.duration - prev.a.duration) <= 0.002,
      "El WAV debe conservar duración, frecuencia y canales del audio anterior.");
    rangos = intervalos(op.cambio, +wav.duration);
  } else {
    exigir(prev.s, "No hay pista de subtítulos. Conserva el SRT externo junto al video.");
    srt = subtitulos(recurso, +prev.v.duration);
    exigir(srt !== textoSrt(base), "El subtítulo no cambió.");
  }
  const dir = resolve(op.salida), video = join(dir, "video.mp4"), informe = join(dir, "informe.json");
  mkdirSync(dir);
  try {
    const reemplazo = op.mezcla ? "audio" : "subtitle";
    const mapa = [prev.v, prev.a, prev.s].filter(Boolean).flatMap(p => ["-map", p.codec_type === reemplazo ? "1:0" : "0:" + p.index]);
    const previo = op.mezcla ? prev.a : prev.s;
    const pista = op.mezcla ? "a:0" : "s:0";
    const flags = Object.keys(previo.disposition).filter(k => previo.disposition[k]);
    ejecutar("ffmpeg", [...ffmpeg, ...entrada(base), ...entrada(recurso, op.mezcla ? "wav" : "srt"),
      ...mapa, "-c", "copy", ...(op.mezcla ? ["-c:a", "aac", "-b:a", "192k"] : ["-c:s", "mov_text"]),
      "-metadata:s:" + pista, "language=" + (previo.tags?.language || "und"),
      "-disposition:" + pista, flags.join("+") || "0", "-movflags", "+faststart", video]);
    const post = revisarMP4(video);
    for (const tipo of ["v", "a", "s"]) {
      const a = prev[tipo], b = post[tipo];
      if (!a && !b) continue;
      exigir(a && b && a.tags?.language === b.tags?.language && JSON.stringify(a.disposition) === JSON.stringify(b.disposition),
        "Se modificaron las pistas, el idioma o la selección predeterminada.");
      if (a.codec_type !== reemplazo) exigir(await paquetes(base, tipo) === await paquetes(video, tipo),
        "Cambió una pista que debía quedar intacta o sus tiempos.");
    }
    const giro = v => v.side_data_list?.find(d => d.rotation != null)?.rotation ?? 0;
    exigir(giro(prev.v) === giro(post.v) && prev.a.channels === post.a.channels &&
      prev.a.sample_rate === post.a.sample_rate && Math.abs(prev.a.duration - post.a.duration) <= 0.002,
      "Cambió el giro o el formato de audio.");
    const avisos = [];
    let audio;
    if (op.mezcla) {
      audio = await señal(base, recurso, video, prev.a, rangos, op.cambio === "total", avisos);
    } else exigir(textoSrt(video) === srt, "El texto o los tiempos difieren tras integrar el SRT.");
    exigir([base, recurso].every((p, i) => estado(p) === inicial[i]), "Una entrada cambió durante el proceso. Vuelve a comprobar la versión.");
    const salida = { video, baseSHA256: huella, videoSHA256: await sha256(video), operacion: reemplazo,
      paquetesVideoIdenticos: true, duracion: +post.v.duration, rangos, audio, avisos,
      pendiente: "Revisar el cambio y sus bordes con imagen y sonido antes de entregar." };
    const json = JSON.stringify(salida, null, 2);
    writeFileSync(informe, json + "\n", { flag: "wx" });
    console.log(json);
    if (avisos.length) process.exitCode = 2;
  } catch (e) {
    rmSync(video, { force: true });
    try { rmdirSync(dir); } catch { /* No borrar archivos ajenos. */ }
    throw e;
  }
}
main().catch(e => { console.error(JSON.stringify({ error: e.message })); process.exitCode = 1; });
