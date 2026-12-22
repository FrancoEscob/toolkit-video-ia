#!/usr/bin/env node
// comparar-cambio.mjs · Arma un solo MP4 con el pasaje de antes y el mismo pasaje corregido.
// Node 22+, sin paquetes. Usa ffmpeg y ffprobe del PATH, sin shell y solo con archivos locales.
// No decide si la corrección quedó bien: deja el clip y un informe para mirarlo y escucharlo.
import { spawnSync } from "node:child_process";
import { mkdirSync, renameSync, rmSync, rmdirSync, statSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";

const AYUDA = `Uso:
  node comparar-cambio.mjs --antes v5.mp4 --despues prueba.mp4 --marca-antes 372.34 \\
    --marca-despues 4 --contexto 4 --salida carpeta-nueva

Prepara comparar.mp4 con sonido. Muestra un rótulo "Antes" (0,6 s), el pasaje del vídeo
anterior, un rótulo "Después" (0,8 s) y el mismo pasaje del vídeo corregido. Los
rótulos van en cuadros propios entre los pasajes y no tapan la imagen. No cambia el
volumen de ninguna mezcla ni acelera nada: si el pasaje corregido dura distinto, cada
uno conserva su duración.

Obligatorios:
  --antes RUTA          vídeo de referencia (la versión que vio el alumno o la actual)
  --despues RUTA        vídeo corregido, entero o solo el tramo de prueba
  --marca-antes S       segundo del cambio en --antes, con punto decimal (372.34)
  --salida CARPETA      carpeta nueva. Si ya existe, no se toca nada.

Opcionales:
  --marca-despues S     segundo del mismo punto en --despues. Si falta, se usa --marca-antes.
  --contexto S          segundos a cada lado de la marca (4). Entre 0.5 y 30.
  --cambio-duracion S   cuánto cambió el pasaje corregido, en segundos. Negativo si quedó
                        más corto: --cambio-duracion=-0.8 si se quitó una pausa de 0,8 s
                        (con "=", así el signo no se lee como opción). Extiende el lado
                        más largo desde la marca y conserva contexto común a ambos lados.
  --help                esta ayuda

Ambos tramos usan el contexto disponible en común. Si no coinciden en ningún
segundo alrededor de las marcas, se muestran por separado con un aviso. El informe da siempre los
segundos reales. comparar.mp4 toma el tamaño y los cuadros por segundo de --despues
(lado mayor hasta 1920 px, hasta 60 cuadros por segundo). Si --antes tiene otra forma,
se añaden bandas negras sin recortar imagen. Un vídeo sin sonido queda en silencio en
su tramo.

Solo lee archivos locales MP4, MOV, M4V, MKV o WebM, con 1 o 2 canales de sonido.
Rechaza URLs, listas de reproducción y otros formatos.

Deja en la carpeta comparar.mp4 e informe.json, con los tramos de cada vídeo, dónde cae
cada uno en comparar.mp4 y el nivel medio de sonido antes y después de montarlo. Por la
salida estándar imprime un JSON corto con lo mismo resumido. Si falla, el JSON trae
"ok": false y "error", y no queda nada escrito.

Salida: 0 listo sin avisos, 2 listo con avisos (lee "avisos"), 1 no se pudo montar.
Falta que alguien mire y escuche el clip: este auxiliar no comprueba si el cambio se nota.`;

const SEPARACION_S = 0.8; // rótulo "Después", entre los dos pasajes
const ROTULO_INICIAL_S = 0.6; // rótulo "Antes", al principio
const LADO_MAYOR = 1920;
const FORMATOS = new Set(["mov", "mp4", "m4a", "3gp", "3g2", "mj2", "matroska", "webm"]);
const salidaJson = (obj) => process.stdout.write(`${JSON.stringify(obj, null, 2)}\n`);

let salida = "";
let carpetaCreada = false;
const fallar = (mensaje) => {
  if (carpetaCreada) {
    for (const f of ["comparar.parcial.mp4", "comparar.mp4", "informe.json"]) rmSync(join(salida, f), { force: true });
    try {
      rmdirSync(salida);
    } catch {
      // Si quedó algo inesperado adentro, no se borra.
    }
  }
  process.stderr.write(`ERROR: ${mensaje}\n`);
  salidaJson({ ok: false, error: mensaje });
  process.exit(1);
};

function correr(bin, args) {
  const r = spawnSync(bin, args, { encoding: "utf8", windowsHide: true, timeout: 600_000, maxBuffer: 8 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
  if (r.error?.code === "ENOENT") fallar(`no encuentro ${bin}. Instala FFmpeg y déjalo en el PATH.`);
  return { codigo: r.error ? -1 : r.status, stdout: r.stdout ?? "", stderr: (r.stderr ?? r.error?.message ?? "").trim() };
}
const recortado = (texto) => (texto.length > 400 ? `${texto.slice(0, 400)}…` : texto);

// ---------- Argumentos ----------
let op;
try {
  ({ values: op } = parseArgs({
    options: {
      antes: { type: "string" },
      despues: { type: "string" },
      "marca-antes": { type: "string" },
      "marca-despues": { type: "string" },
      contexto: { type: "string", default: "4" },
      "cambio-duracion": { type: "string", default: "0" },
      salida: { type: "string" },
      help: { type: "boolean", short: "h" },
    },
  }));
} catch (e) {
  fallar(`${e.message.split("\n")[0].replace(/\.$/, "")}. Un valor negativo va con "=" (--cambio-duracion=-0.8). Usa --help.`);
}
if (op.help) {
  process.stdout.write(`${AYUDA}\n`);
  process.exit(0);
}
if (!op.antes || !op.despues || op["marca-antes"] === undefined || !op.salida) {
  fallar("faltan --antes, --despues, --marca-antes o --salida. Usa --help.");
}

const segundos = (texto, nombre, conSigno = false) => {
  const t = texto.trim();
  if (!(conSigno ? /^-?\d+(\.\d+)?$/ : /^\d+(\.\d+)?$/).test(t)) {
    fallar(`${nombre} va en segundos con punto decimal (372.34, no 06:12,34). Recibí "${recortado(t)}".`);
  }
  return Number(t);
};
const marcaAntes = segundos(op["marca-antes"], "--marca-antes");
const marcaDespues = op["marca-despues"] === undefined ? marcaAntes : segundos(op["marca-despues"], "--marca-despues");
const contexto = segundos(op.contexto, "--contexto");
if (contexto < 0.5 || contexto > 30) fallar("--contexto va entre 0.5 y 30 segundos.");
const cambio = segundos(op["cambio-duracion"], "--cambio-duracion", true);
if (Math.abs(cambio) > 30) fallar("--cambio-duracion admite hasta 30 s de diferencia.");

// Una ruta con "esquema:" se leería como protocolo (http:, concat:, pipe:). Las unidades de Windows sí valen.
const esLocal = (ruta) => !/^[a-z][a-z0-9+.-]*:/i.test(ruta) || /^[a-z]:[\\/]/i.test(ruta);
const archivo = (ruta, nombre) => {
  if (!esLocal(ruta)) fallar(`${nombre} tiene que ser un archivo local, no una URL ni un protocolo.`);
  const abs = resolve(ruta);
  let st;
  try {
    st = statSync(abs);
  } catch {
    fallar(`${nombre}: no encuentro ${abs}.`);
  }
  if (!st.isFile()) fallar(`${nombre}: ${abs} no es un archivo.`);
  if (st.size === 0) fallar(`${nombre}: ${abs} está vacío.`);
  return { ruta: abs, bytes: st.size };
};
const A = archivo(op.antes, "--antes");
const D = archivo(op.despues, "--despues");
if (!esLocal(op.salida)) fallar("--salida tiene que ser una carpeta local.");
salida = resolve(op.salida);

// ---------- Sonda ----------
const fraccion = (t) => {
  const [n, d] = String(t ?? "0/0").split("/").map(Number);
  return d > 0 ? n / d : 0;
};
function sondear(f, nombre) {
  const r = correr("ffprobe", [
    "-v", "error", "-protocol_whitelist", "file",
    "-show_entries",
    "format=format_name,duration,start_time:stream=index,codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,sample_rate,channels,start_time:stream_disposition=attached_pic:stream_side_data=rotation",
    "-of", "json", `file:${f.ruta}`,
  ]);
  if (r.codigo !== 0) fallar(`${nombre}: ffprobe no pudo leerlo. ${recortado(r.stderr)}`);
  const info = JSON.parse(r.stdout);
  const formatos = String(info.format?.format_name ?? "").split(",");
  if (!formatos.some((x) => FORMATOS.has(x))) {
    fallar(`${nombre}: formato "${info.format?.format_name}" no admitido. Usa MP4, MOV, M4V, MKV o WebM.`);
  }
  const v = info.streams.find((s) => s.codec_type === "video" && !s.disposition?.attached_pic);
  if (!v) fallar(`${nombre}: no tiene pista de vídeo.`);
  const duracion = Number(info.format.duration);
  if (!(duracion > 0)) fallar(`${nombre}: no pude leer la duración.`);
  const pistasAudio = info.streams.filter((s) => s.codec_type === "audio");
  const audio = pistasAudio[0] ?? null;
  if (audio && !(audio.channels >= 1 && audio.channels <= 2)) {
    fallar(`${nombre}: el sonido tiene ${audio.channels} canales. Mézclalo a estéreo o mono antes de comparar, así no cambia el volumen.`);
  }
  const giro = Number(v.side_data_list?.find((x) => x.rotation !== undefined)?.rotation ?? 0);
  const [ancho, alto] = Math.abs(giro) % 180 === 90 ? [v.height, v.width] : [v.width, v.height];
  if (!(ancho > 0 && alto > 0)) fallar(`${nombre}: no pude leer el tamaño de la imagen.`);
  return {
    ...f, nombre, duracion, ancho, alto, fps: v.r_frame_rate, fpsNum: fraccion(v.r_frame_rate),
    inicio: (Number(v.start_time) || 0) - (Number(info.format.start_time) || 0),
    audio: audio ? { codec: audio.codec_name, hz: Number(audio.sample_rate), canales: audio.channels } : null,
    pistasAudio: pistasAudio.length, indice: v.index, subtitulos: info.streams.some(s => s.codec_type === "subtitle"),
  };
}
const a = sondear(A, "--antes");
const d = sondear(D, "--despues");

// ---------- Tramos ----------
const avisos = [];
const r6 = (x) => Math.round(x * 1e6) / 1e6;
let fps = d.fps;
let F = d.fpsNum;
if (!(F >= 1 && F <= 120)) {
  fps = "30";
  F = 30;
  avisos.push(`--despues informa ${d.fps} cuadros por segundo. Se usó 30.`);
} else if (F > 60) {
  fps = "60";
  F = 60;
}
const cuadros = (x) => Math.round(x * F) / F;
function tramo(v, marca, desdeRel, hastaRel, rotulo) {
  if (marca > v.duracion) fallar(`--marca-${rotulo} ${marca} pasa el final de ${v.nombre} (${r6(v.duracion)} s).`);
  const pedido = [marca + desdeRel, marca + hastaRel];
  // FFmpeg descarta el cuadro que empieza antes del punto pedido aunque sea el que se ve en ese
  // momento. Por eso el tramo arranca en el borde del cuadro visible, contado desde el primer cuadro.
  // Se redondea al microsegundo hacia abajo para no perderlo con ritmos como 30000/1001.
  let desde = Math.max(0, pedido[0]);
  if (v.fpsNum > 0) desde = Math.max(0, v.inicio + Math.floor((desde - v.inicio) * v.fpsNum + 1e-6) / v.fpsNum);
  desde = Math.floor(desde * 1e6) / 1e6;
  const hasta = Math.min(v.duracion, pedido[1]);
  let duracion = cuadros(hasta - desde);
  if (desde + duracion > v.duracion + 1e-6) duracion = Math.floor((v.duracion - desde) * F + 1e-6) / F;
  if (duracion < 2 / F) fallar(`el tramo de ${v.nombre} queda en ${r6(hasta - desde)} s. Revisa la marca y --cambio-duracion.`);
  if (pedido[0] < 0 || pedido[1] > v.duracion) {
    avisos.push(`El tramo de ${basename(v.ruta)} se recortó al vídeo: va de ${r6(desde)} a ${r6(desde + duracion)} s, no de ${r6(pedido[0])} a ${r6(pedido[1])} s.`);
  }
  return { rotulo, desde, duracion, marca };
}
// La marca señala el inicio del cambio. Una pausa quitada pertenece a Antes.
const extraA = Math.max(0, -cambio), extraD = Math.max(0, cambio);
const pre = Math.min(contexto, marcaAntes, marcaDespues);
const post = Math.min(contexto, a.duracion - marcaAntes - extraA, d.duracion - marcaDespues - extraD);
const comun = post >= 0 && pre + post >= 2 / F;
if (!comun) avisos.push("Sin contexto común suficiente. Revisa ambas marcas y la duración del cambio.");
else if (pre < contexto || post < contexto - 1e-6) avisos.push("Se redujo el contexto de ambos tramos para que coincidan con el material disponible.");
if (op["marca-despues"] === undefined && Math.abs(d.duracion - a.duracion - cambio) > 0.1)
  avisos.push("Las duraciones difieren. Confirma el segundo equivalente con --marca-despues.");
const tA = tramo(a, marcaAntes, comun ? -pre : -contexto, (comun ? post : contexto) + extraA, "antes");
const tD = tramo(d, marcaDespues, comun ? -pre : -contexto, (comun ? post : contexto) + extraD, "despues");

// ---------- Formato de salida ----------
let W = d.ancho;
let H = d.alto;
const escala = Math.min(1, LADO_MAYOR / Math.max(W, H));
const par = (x) => Math.max(2, Math.round(x / 2) * 2);
W = par(W * escala);
H = par(H * escala);
if (Math.abs(a.ancho / a.alto - W / H) > 0.01) avisos.push(`${basename(a.ruta)} tiene otra forma (${a.ancho}×${a.alto}). Se añadieron bandas negras para mostrarlo entero.`);
if (Math.abs(a.fpsNum - F) > 0.01) avisos.push(`Los vídeos tienen distintos cuadros por segundo (${a.fps} y ${d.fps}). comparar.mp4 usa ${fps}.`);
const hz = d.audio?.hz || a.audio?.hz || 48000;
const canales = Math.max(a.audio?.canales ?? 1, d.audio?.canales ?? 1);
for (const v of [a, d]) {
  if (!v.audio) avisos.push(`${basename(v.ruta)} no tiene sonido. Su tramo queda en silencio.`);
  if (v.pistasAudio > 1) avisos.push(`${basename(v.ruta)} tiene ${v.pistasAudio} pistas de sonido. Se usó solo la primera.`);
}

const enc = correr("ffmpeg", ["-hide_banner", "-encoders"]);
const x264 = /\blibx264\b/.test(enc.stdout);
const codecVideo = x264 ? ["-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p"] : ["-c:v", "mpeg4", "-q:v", "2"];

try {
  mkdirSync(resolve(salida, ".."), { recursive: true });
  mkdirSync(salida);
  carpetaCreada = true;
} catch (e) {
  fallar(e.code === "EEXIST" ? `la carpeta ${salida} ya existe. Elige una nueva para no sobrescribir nada.` : e.message);
}

// ---------- Armado ----------
const reloj = (s) => {
  s = Math.round(s * 100) / 100;
  const m = Math.floor(s / 60);
  const resto = (s - m * 60).toFixed(2).padStart(5, "0").replace(".", ",");
  return `${String(m).padStart(2, "0")}\\:${resto}`;
};
const capa = { antes: "0x1c1c1c", despues: "0x2b2b2b" };
function cartel(etiqueta, t, dur, id, rotulos) {
  let f = `color=c=${capa[t.rotulo]}:s=${W}x${H}:r=${fps}:d=${dur},format=yuv420p`;
  if (rotulos) {
    const grande = Math.max(12, Math.round(Math.min(W, H) / 9));
    const chico = Math.max(10, Math.round(grande / 2.4));
    f += `,drawtext=expansion=none:fontcolor=white:fontsize=${grande}:x=(w-tw)/2:y=h/2-th:text='${etiqueta}'`;
    f += `,drawtext=expansion=none:fontcolor=0xbbbbbb:fontsize=${chico}:x=(w-tw)/2:y=h/2+${Math.round(chico * 0.8)}:text='${reloj(t.marca)}'`;
  }
  return `${f},settb=AVTB[cv${id}];anullsrc=r=${hz}:cl=${canales === 2 ? "stereo" : "mono"},atrim=0:${dur}[ca${id}]`;
}
function pasaje(entrada, v, t) {
  const n = entrada;
  const video = `[${n}:${v.indice}]scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=${fps},format=yuv420p,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=1,trim=0:${t.duracion},setpts=PTS-STARTPTS,settb=AVTB[pv${n}]`;
  // pan con ganancia 1 copia canales tal cual (mono → estéreo duplica sin bajar 3 dB).
  const mapa = canales === 2 ? (v.audio?.canales === 1 ? "stereo|c0=c0|c1=c0" : "stereo|c0=c0|c1=c1") : "mono|c0=c0";
  const audio = v.audio
    ? `[${n}:a:0]aresample=${hz},pan=${mapa},asetpts=PTS-STARTPTS,apad,atrim=0:${t.duracion}[pa${n}]`
    : `anullsrc=r=${hz}:cl=${canales === 2 ? "stereo" : "mono"},atrim=0:${t.duracion}[pa${n}]`;
  // Firmar los mismos pasajes que se concatenan, antes de la compresión con pérdida.
  return `${video};${audio};[pv${n}]split[v${n}][hv${n}];[pa${n}]asplit[a${n}][ha${n}]`;
}
const parcial = join(salida, "comparar.parcial.mp4");
const final = join(salida, "comparar.mp4");
function armar(rotulos) {
  const grafo = [
    cartel("Antes", tA, ROTULO_INICIAL_S, 0, rotulos),
    pasaje(0, a, tA),
    cartel("Después", tD, SEPARACION_S, 1, rotulos),
    pasaje(1, d, tD),
    "[cv0][ca0][v0][a0][cv1][ca1][v1][a1]concat=n=4:v=1:a=1[v][a]",
  ].join(";");
  rmSync(parcial, { force: true });
  return correr("ffmpeg", [
    "-hide_banner", "-nostdin", "-v", "error", "-n",
    "-ss", String(tA.desde), "-t", String(tA.duracion + 1), "-protocol_whitelist", "file", "-i", `file:${a.ruta}`,
    "-ss", String(tD.desde), "-t", String(tD.duracion + 1), "-protocol_whitelist", "file", "-i", `file:${d.ruta}`,
    "-filter_complex", grafo, "-map", "[v]", "-map", "[a]",
    ...codecVideo, "-r", fps, "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart",
    `file:${parcial}`,
    "-map", "[hv0]", "-map", "[ha0]", "-map", "[hv1]", "-map", "[ha1]",
    "-c:v", "rawvideo", "-c:a", "pcm_f32le", "-f", "streamhash", "-hash", "sha256", "pipe:1",
  ]);
}
let r = armar(true);
let conRotulos = true;
if (r.codigo !== 0) {
  const primerError = r.stderr;
  r = armar(false);
  if (r.codigo !== 0) fallar(`ffmpeg no pudo montar la comparación. ${recortado(primerError || r.stderr)}`);
  conRotulos = false;
  avisos.push(`Este FFmpeg no pudo escribir los rótulos (${recortado(primerError.split("\n")[0])}). Los separadores quedaron sin texto: el primero es "Antes" y el segundo "Después".`);
}
renameSync(parcial, final);
const firmas = [...r.stdout.matchAll(/^\s*(\d+),\s*(?:[va]|[1-9]\d*),\s*(?:SHA256=)?([a-f0-9]{64})/gmi)];
const hashes = Object.fromEntries(firmas.map(([, i, hash]) => [i, hash]));
const cambioDetectado = [0, 1, 2, 3].every(i => hashes[i])
  ? { video: hashes[0] !== hashes[2], audio: hashes[1] !== hashes[3] } : null;
if (!cambioDetectado) avisos.push("No se pudieron comparar las señales de los dos tramos.");
else if (!cambioDetectado.video && !cambioDetectado.audio) avisos.push("Imagen y sonido idénticos en la muestra. Revisa versiones y marcas.");
const alcance = a.subtitulos || d.subtitulos
  ? "El clip omite subtítulos seleccionables. Compara sus textos y tiempos por separado."
  : "Solo se comparan la imagen y el audio de estos tramos.";

// ---------- Comprobación ----------
const enComparar = {
  antes: { desde: ROTULO_INICIAL_S, hasta: ROTULO_INICIAL_S + tA.duracion },
  despues: { desde: ROTULO_INICIAL_S + tA.duracion + SEPARACION_S, hasta: ROTULO_INICIAL_S + tA.duracion + SEPARACION_S + tD.duracion },
};
const nivel = (ruta, desde, dur) => {
  const m = correr("ffmpeg", ["-hide_banner", "-nostdin", "-nostats", "-v", "info", "-ss", String(desde), "-t", String(dur),
    "-protocol_whitelist", "file", "-i", `file:${ruta}`, "-map", "0:a:0", "-af", "volumedetect", "-f", "null", "-"]);
  const medio = m.stderr.match(/mean_volume:\s*(-?[\d.]+|-inf) dB/);
  const pico = m.stderr.match(/max_volume:\s*(-?[\d.]+|-inf) dB/);
  if (m.codigo !== 0 || !medio) return null;
  const num = (x) => (x && x[1] !== "-inf" ? Number(x[1]) : null);
  return { medio_db: num(medio), pico_db: num(pico) };
};
const sonda = correr("ffprobe", ["-v", "error", "-protocol_whitelist", "file", "-show_entries", "format=duration:stream=codec_type,width,height",
  "-of", "json", `file:${final}`]);
const infoFinal = sonda.codigo === 0 ? JSON.parse(sonda.stdout) : null;
const durFinal = Number(infoFinal?.format?.duration);
const esperado = enComparar.despues.hasta;
if (!infoFinal || Math.abs(durFinal - esperado) > 0.1) avisos.push(`comparar.mp4 dura ${r6(durFinal)} s y se esperaban ${r6(esperado)} s.`);

const tramos = [[a, tA], [d, tD]].map(([v, t]) => {
  const pos = enComparar[t.rotulo];
  const origen = v.audio ? nivel(v.ruta, t.desde, t.duracion) : null;
  // Se dejan afuera los bordes, donde AAC suaviza la unión.
  const borde = Math.min(0.05, t.duracion / 4);
  const armado = v.audio ? nivel(final, pos.desde + borde, t.duracion - 2 * borde) : null;
  const diferencia = origen?.medio_db != null && armado?.medio_db != null ? Math.round((armado.medio_db - origen.medio_db) * 10) / 10 : null;
  if (v.audio && (!origen || !armado || (diferencia === null ? origen.medio_db !== armado.medio_db : Math.abs(diferencia) > 1))) {
    avisos.push(`El nivel medio del tramo ${t.rotulo} cambió ${diferencia ?? "?"} dB al montarlo. Escúchalo antes de usarlo.`);
  }
  return {
    rotulo: t.rotulo,
    archivo: basename(v.ruta),
    marca_s: t.marca,
    desde_s: r6(t.desde),
    hasta_s: r6(t.desde + t.duracion),
    duracion_s: r6(t.duracion),
    en_comparar: { desde_s: r6(pos.desde), hasta_s: r6(pos.hasta), marca_s: r6(pos.desde + t.marca - t.desde) },
    sonido: v.audio ? { origen, en_comparar: armado, diferencia_medio_db: diferencia } : null,
  };
});

const [antes, despues] = tramos.map(t => t.sonido?.origen);
if (antes && despues) {
  const mudo = nivel => nivel.pico_db == null || nivel.pico_db <= -90;
  if (mudo(antes) !== mudo(despues)) avisos.push("Solo uno de los dos pasajes tiene sonido audible.");
  else if (Math.abs(antes.medio_db - despues.medio_db) >= 5) avisos.push("El nivel medio cambia al menos 5 dB entre los pasajes. Confirma si era intencional.");
  if (despues.pico_db != null && despues.pico_db >= -0.2 && antes.pico_db < -0.2) avisos.push("El nuevo sonido roza el máximo digital. Revisa posibles distorsiones.");
}
const informe = {
  alcance, cambio_detectado: cambioDetectado,
  herramienta: "comparar-cambio",
  version: 1,
  generado: new Date().toISOString(),
  revision: "Clip montado automáticamente. Nadie lo ha mirado ni escuchado todavía.",
  comparar: {
    archivo: "comparar.mp4",
    duracion_s: r6(durFinal),
    ancho: W,
    alto: H,
    fps,
    sonido: { hz, canales, codec: "aac" },
    rotulos: conRotulos,
    orden: [
      { parte: "rótulo Antes", desde_s: 0, hasta_s: ROTULO_INICIAL_S },
      { parte: "antes", ...tramos[0].en_comparar },
      { parte: "rótulo Después", desde_s: r6(enComparar.antes.hasta), hasta_s: r6(enComparar.despues.desde) },
      { parte: "despues", ...tramos[1].en_comparar },
    ],
  },
  videos: Object.fromEntries([a, d].map((v, i) => [i ? "despues" : "antes", {
    archivo: basename(v.ruta), bytes: v.bytes, duracion_s: r6(v.duracion), ancho: v.ancho, alto: v.alto, fps: v.fps, sonido: v.audio,
  }])),
  diferencia_duracion_total_s: r6(d.duracion - a.duracion),
  parametros: { contexto_s: contexto, cambio_duracion_s: cambio },
  tramos,
  avisos,
};
writeFileSync(join(salida, "informe.json"), `${JSON.stringify(informe, null, 2)}\n`, { flag: "wx" });

salidaJson({
  ok: true,
  comparar: final,
  alcance, cambio_detectado: cambioDetectado,
  informe: join(salida, "informe.json"),
  duracion_s: r6(durFinal),
  tramos: tramos.map((t) => ({ rotulo: t.rotulo, archivo: t.archivo, desde_s: t.desde_s, hasta_s: t.hasta_s, en_comparar: t.en_comparar, nivel: t.sonido?.origen, diferencia_medio_db: t.sonido?.diferencia_medio_db ?? null })),
  avisos,
  falta: "Mirar y escuchar comparar.mp4.",
});
for (const x of avisos) process.stderr.write(`AVISO: ${x}\n`);
process.exit(avisos.length ? 2 : 0);
