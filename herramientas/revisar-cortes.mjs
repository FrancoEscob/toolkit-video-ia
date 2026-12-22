#!/usr/bin/env node
// revisar-cortes.mjs · Prepara material de control de los cortes de un video exportado.
// Node 22+, sin paquetes. Usa ffmpeg y ffprobe del PATH, sin shell y solo con archivos locales.
// No decide cortes ni reemplaza mirar y escuchar: deja fotogramas, clips, mediciones y un informe.
import { spawn } from "node:child_process";
import { mkdirSync, readdirSync, renameSync, statSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";

const AYUDA = `Uso:
  node revisar-cortes.mjs --video clase.mp4 --cortes 2.4,6.52,17.24 --salida control-v1

Prepara material para revisar cada corte de la exportación, y también el primer y
el último cuadro. No decide nada ni certifica que alguien lo haya mirado.

Obligatorios:
  --video RUTA       video exportado (local). Tiene que ser de cuadros constantes (CFR).
  --cortes LISTA     segundos de la exportación, separados por coma y con punto decimal.
                     Vacío (--cortes "") para un solo plano. El 0 es el primer cuadro.
  --salida CARPETA   carpeta nueva. Si ya existe, no se toca nada.

Opcionales:
  --antes N          cuadros antes de cada marca (3)
  --despues N        cuadros desde la marca (3)
  --contexto S       segundos de clip a cada lado (1.5)
  --audio LISTA      uniones de sonido que no coinciden con un corte de imagen
  --dudas LISTA      momentos dentro de una toma que conviene mirar (sin corte)
  --recorte X,Y,W,H  zona en píxeles (por ejemplo el docente) para una hoja ampliada
  --help             esta ayuda

Si una lámina tapa un empalme, marca dónde se va y dónde vuelve la cámara.

Por cada marca queda una carpeta con antes-NN.jpg y despues-NN.jpg (cuadros reales a
resolución completa; antes-01 es el último antes de la marca y despues-01 el primero
desde ella), hoja.jpg (los mismos en fila; la barra roja señala despues-01),
hoja-recorte.jpg si se pidió, clip.mp4 con sonido y sonido.png (onda y espectrograma;
la línea roja es la marca). informe.json resume todo, con cobertura y avisos.

Salida: 0 sin avisos, 2 informe con avisos (lee "avisos"), 1 no se pudo preparar.`;

const fallar = (mensaje) => {
  process.stderr.write(`ERROR: ${mensaje}\n`);
  process.exit(1);
};

function correr(bin, args) {
  return new Promise((listo) => {
    const p = spawn(bin, args, { stdio: ["ignore", "pipe", "pipe"], windowsHide: true });
    const out = [];
    const err = [];
    p.stdout.on("data", (d) => out.push(d));
    p.stderr.on("data", (d) => err.push(d));
    p.on("error", (e) => listo({ codigo: -1, stdout: Buffer.alloc(0), stderr: e.message, falta: e.code === "ENOENT" }));
    p.on("close", (codigo) => listo({ codigo, stdout: Buffer.concat(out), stderr: Buffer.concat(err).toString("utf8") }));
  });
}

// ---------- Argumentos ----------
let op;
try {
  ({ values: op } = parseArgs({
    options: {
      video: { type: "string" },
      cortes: { type: "string" },
      salida: { type: "string" },
      antes: { type: "string", default: "3" },
      despues: { type: "string", default: "3" },
      contexto: { type: "string", default: "1.5" },
      audio: { type: "string", default: "" },
      dudas: { type: "string", default: "" },
      recorte: { type: "string" },
      help: { type: "boolean", short: "h" },
    },
  }));
} catch (e) {
  fallar(`${e.message.replace(/\.$/, "")}. Usa --help.`);
}
if (op.help) {
  process.stdout.write(`${AYUDA}\n`);
  process.exit(0);
}
if (!op.video || op.cortes === undefined || !op.salida) fallar("faltan --video, --cortes o --salida. Usa --help.");

const entero = (texto, nombre, min, max) => {
  if (!/^\d+$/.test(texto) || +texto < min || +texto > max) fallar(`${nombre} tiene que ser un entero entre ${min} y ${max}.`);
  return +texto;
};
const lista = (texto, nombre) => {
  if (!texto.trim()) return [];
  return texto.split(",").map((parte) => {
    const t = parte.trim();
    if (!/^\d+(\.\d+)?$/.test(t)) fallar(`${nombre}: "${t}" no es un número de segundos. Separa con coma y usa punto decimal (2.4,6.52).`);
    return +t;
  });
};
const antes = entero(op.antes, "--antes", 1, 30);
const despues = entero(op.despues, "--despues", 1, 30);
if (!/^\d+(\.\d+)?$/.test(op.contexto) || +op.contexto < 0.2 || +op.contexto > 30) fallar("--contexto va en segundos, entre 0.2 y 30.");
const contexto = +op.contexto;
const pedidas = { corte: lista(op.cortes, "--cortes"), audio: lista(op.audio, "--audio"), duda: lista(op.dudas, "--dudas") };
let recorte = null;
if (op.recorte !== undefined) {
  const p = op.recorte.split(",").map((x) => x.trim());
  if (p.length !== 4 || !p.every((x) => /^\d+$/.test(x)) || +p[2] < 2 || +p[3] < 2) fallar("--recorte va como X,Y,ANCHO,ALTO en píxeles enteros.");
  recorte = { x: +p[0], y: +p[1], ancho: +p[2], alto: +p[3] };
}

const video = resolve(op.video);
let bytes;
try {
  const st = statSync(video);
  if (!st.isFile()) throw new Error();
  bytes = st.size;
} catch {
  fallar(`no encuentro el archivo ${video}.`);
}
const salida = resolve(op.salida);
// "file:" evita que FFmpeg lea la ruta como protocolo u opción; la lista blanca impide que el
// contenido del archivo lo haga abrir otra cosa que archivos locales.
const entrada = ["-protocol_whitelist", "file", "-i", `file:${video}`];
const destino = (ruta) => `file:${ruta}`;

// ---------- Sonda ----------
const sonda = await correr("ffprobe", [
  "-v", "error", "-protocol_whitelist", "file",
  "-show_entries",
  "format=duration,start_time:stream=index,codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,nb_frames,duration,start_time,sample_rate,channels:stream_disposition=attached_pic",
  "-of", "json", `file:${video}`,
]);
if (sonda.falta) fallar("no encuentro ffprobe. Instala FFmpeg y déjalo en el PATH.");
if (sonda.codigo !== 0) fallar(`ffprobe no pudo leer el video: ${sonda.stderr.trim()}`);
const info = JSON.parse(sonda.stdout.toString("utf8"));
const vs = info.streams.find((s) => s.codec_type === "video" && !s.disposition?.attached_pic);
if (!vs) fallar("el archivo no tiene video.");
const pistasAudio = info.streams.filter((s) => s.codec_type === "audio");
const as = pistasAudio[0] ?? null;
const fraccion = (t) => {
  const [n, d] = String(t ?? "0/0").split("/").map(Number);
  return d > 0 ? n / d : 0;
};
const F = fraccion(vs.r_frame_rate);
const Fmedio = fraccion(vs.avg_frame_rate);
const s0 = Number(vs.start_time) || 0;
const inicioContenedor = Number(info.format.start_time) || 0;
const durVideo = Number(vs.duration) || Number(info.format.duration) || 0;
if (!(F > 0) || !(durVideo > 0)) fallar("no pude leer los cuadros por segundo o la duración del video.");
let N = Number.parseInt(vs.nb_frames, 10);
const cuadrosDe = Number.isFinite(N) && N > 0 ? "nb_frames" : "duracion";
if (cuadrosDe === "duracion") N = Math.round(durVideo * F);
const cfrMeta = Math.abs(Fmedio - F) / F < 0.001 && Math.abs(N - durVideo * F) <= 1.5;
if (!cfrMeta) {
  fallar(
    `el video no parece de cuadros constantes (fps nominal ${vs.r_frame_rate}, promedio ${vs.avg_frame_rate}, ` +
      `${N} cuadros en ${durVideo} s). Este auxiliar solo garantiza precisión en CFR: reexporta a fps constante.`,
  );
}
const T = (i) => s0 + i / F; // inicio del cuadro i en la línea de tiempo del archivo
const seg = (x) => Math.round(x * 1e6) / 1e6;

// ---------- Marcas ----------
const avisos = [];
const marcas = [{ id: "inicio", tipo: "inicio", k: 0, centro: 0 }];
for (const [tipo, valores] of Object.entries(pedidas)) {
  let previo = -1;
  valores.forEach((m, i) => {
    const x = m * F;
    const k = Math.round(x);
    const nombre = `--${tipo === "corte" ? "cortes" : tipo === "duda" ? "dudas" : "audio"} ${m}`;
    if (m <= previo) fallar(`${nombre}: cada lista tiene que ir en orden creciente y sin repetir.`);
    if (k <= 0 || k >= N) fallar(`${nombre} queda fuera del video (0 a ${seg(N / F)} s, sin incluir los extremos, que siempre se preparan).`);
    previo = m;
    const id = `${tipo}-${String(i + 1).padStart(2, "0")}`;
    const desvio = Math.round((x - k) * 1000) / 1000;
    if (tipo === "corte" && Math.abs(desvio) > 0.2) {
      avisos.push(`${id}: la marca ${m} s cae a ${desvio} cuadros de un borde; se usó el cuadro ${k} (${seg(k / F)} s).`);
    }
    marcas.push({ id, tipo, marca_s: m, k, desvio, centro: tipo === "corte" ? k / F : m });
  });
}
marcas.push({ id: "fin", tipo: "fin", k: N, centro: N / F });

// ---------- Preparación ----------
const enc = await correr("ffmpeg", ["-hide_banner", "-encoders"]);
if (enc.falta) fallar("no encuentro ffmpeg. Instala FFmpeg y déjalo en el PATH.");
const x264 = /\blibx264\b/.test(enc.stdout.toString("utf8"));
const codecVideo = x264 ? ["-c:v", "libx264", "-preset", "veryfast", "-crf", "20"] : ["-c:v", "mpeg4", "-q:v", "3"];

try {
  mkdirSync(resolve(salida, ".."), { recursive: true });
  mkdirSync(salida);
} catch (e) {
  fallar(e.code === "EEXIST" ? `la carpeta ${salida} ya existe. Elige una nueva para no sobrescribir nada.` : e.message);
}

const f6 = (x) => x.toFixed(6);
const db = (x) => (x > 0 ? Math.round(20 * Math.log10(x) * 10) / 10 : null);

async function preparar(m) {
  const { k } = m;
  const esFin = m.tipo === "fin";
  const fa = Math.max(0, k - antes);
  const fb = Math.min(N, k + despues);
  const ctx = Math.round(contexto * F);
  const ca = Math.max(0, k - ctx);
  const cb = Math.min(N, k + ctx);
  const ws = Math.min(fa, ca);
  const we = Math.max(fb, cb);
  const n = fb - fa;
  const dir = join(salida, m.id);
  mkdirSync(dir);
  const ancho = Math.min(480, Math.floor(3840 / n / 2) * 2);
  const marcaBarra = k > fa && k < fb ? `,drawbox=x=0:y=0:w=6:h=ih:color=red:t=fill:enable='between(t,${f6(T(k - 0.5))},${f6(T(k + 0.5))})'` : "";
  const tile = `tile=layout=${n}x1:padding=4:margin=4:color=white`;
  const conAudio = Boolean(as);
  const graf = [
    `[0:${vs.index}]split=2[v1][v2]`,
    `[v1]select='gte(t,${f6(T(fa - 0.5))})${esFin ? "" : `*lt(t,${f6(T(fb - 0.5))})`}',showinfo,split=${recorte ? 3 : 2}[img][h0]${recorte ? "[r0]" : ""}`,
    `[h0]scale=${ancho}:-2${marcaBarra},${tile}[hoja]`,
    `[v2]trim=start=${f6(T(ca - 0.5))}${esFin ? "" : `:end=${f6(T(cb - 0.5))}`},setpts=PTS-STARTPTS,scale=-2:'min(720,ih)'[cv]`,
  ];
  if (recorte) graf.push(`[r0]crop=${recorte.ancho}:${recorte.alto}:${recorte.x}:${recorte.y},scale=-2:'min(480,ih)'${marcaBarra},${tile}[rec]`);
  const durClip = (cb - ca) / F;
  const centroClip = m.centro - ca / F;
  if (conAudio) {
    const ancho2 = 1200;
    const linea = Math.max(0, Math.min(ancho2 - 2, Math.round((centroClip / durClip) * ancho2)));
    graf.push(
      `[0:${as.index}]atrim=start=${f6(T(ca))}${esFin ? "" : `:end=${f6(T(cb))}`},asetpts=PTS-STARTPTS,asplit=2[ca][am]`,
      `[am]aformat=sample_fmts=flt:channel_layouts=mono,asplit=3[pcm][aw][asp]`,
      `[aw]showwavespic=s=${ancho2}x160:colors=0x1f4e79,format=rgba[wv]`,
      `color=white:s=${ancho2}x160,format=rgba[fondo]`,
      `[fondo][wv]overlay=shortest=1,format=rgb24[w2]`,
      `[asp]showspectrumpic=s=${ancho2}x240:legend=0:fscale=log,format=rgb24[sp]`,
      `[w2][sp]vstack,drawbox=x=${linea}:y=0:w=2:h=ih:color=red:t=fill[son]`,
    );
  }
  const args = ["-nostdin", "-hide_banner", "-nostats", "-loglevel", "info", "-n"];
  // -ss se mide desde el inicio del contenedor. Los filtros con -copyts usan el reloj original.
  if (ws > 0) args.push("-ss", f6(Math.max(0, T(ws - 0.5) - inicioContenedor)));
  if (!esFin) args.push("-t", f6((we - ws + 1) / F));
  args.push("-copyts", ...entrada, "-filter_complex", graf.join(";"));
  const patron = join(dir, "cuadro-%03d.jpg").replaceAll("%", "%%").replace("%%03d", "%03d");
  args.push("-map", "[img]", "-fps_mode", "passthrough", "-q:v", "2", "-start_number", "0", destino(patron));
  args.push("-map", "[hoja]", "-frames:v", "1", "-update", "1", "-q:v", "3", destino(join(dir, "hoja.jpg")));
  if (recorte) args.push("-map", "[rec]", "-frames:v", "1", "-update", "1", "-q:v", "3", destino(join(dir, "hoja-recorte.jpg")));
  args.push("-map", "[cv]", ...(conAudio ? ["-map", "[ca]"] : []), ...codecVideo, "-pix_fmt", "yuv420p");
  if (conAudio) args.push("-c:a", "aac", "-b:a", "160k");
  args.push("-movflags", "+faststart", destino(join(dir, "clip.mp4")));
  if (conAudio) {
    args.push("-map", "[son]", "-frames:v", "1", "-update", "1", destino(join(dir, "sonido.png")));
    args.push("-map", "[pcm]", "-f", "f32le", "pipe:1");
  }

  const r = await correr("ffmpeg", args);
  const res = {
    id: m.id,
    tipo: m.tipo,
    ...(m.marca_s !== undefined ? { marca_s: m.marca_s } : {}),
    cuadro: k,
    tiempo_cuadro_s: seg(k / F),
    ...(m.desvio !== undefined ? { desvio_cuadros: m.desvio } : {}),
    fotogramas: [],
    hoja: null,
    clip: null,
    avisos: [],
  };
  if (r.codigo !== 0) {
    res.avisos.push(`FFmpeg falló: ${r.stderr.trim().split("\n").filter((l) => !/showinfo/.test(l)).slice(-3).join(" | ")}`);
    return res;
  }

  // Qué cuadros salieron de verdad, según sus marcas de tiempo.
  const vistos = [...r.stderr.matchAll(/Parsed_showinfo_\d+ @ [^\]]+\] n:\s*\d+ pts:\s*-?\d+ pts_time:(-?[\d.]+)/g)].map((x) => {
    const pos = (Number(x[1]) - s0) * F;
    return { idx: Math.round(pos), enRejilla: Math.abs(pos - Math.round(pos)) < 0.1, t: Number(x[1]) };
  });
  const archivos = readdirSync(dir).filter((f) => /^cuadro-\d{3}\.jpg$/.test(f)).sort();
  if (archivos.length !== vistos.length) res.avisos.push(`salieron ${archivos.length} imágenes y ${vistos.length} cuadros registrados.`);
  archivos.forEach((archivo, i) => {
    const v = vistos[i];
    if (!v) return;
    const lado = v.idx < k ? "antes" : "despues";
    const pos = lado === "antes" ? k - v.idx : v.idx - k + 1;
    const nombre = `${lado}-${String(pos).padStart(2, "0")}.jpg`;
    renameSync(join(dir, archivo), join(dir, nombre));
    res.fotogramas.push({ archivo: `${m.id}/${nombre}`, cuadro: v.idx, pts_s: seg(v.t), lado });
  });
  const esperados = Array.from({ length: n }, (_, i) => fa + i);
  const obtenidos = res.fotogramas.map((f) => f.cuadro);
  const faltan = esperados.filter((i) => !obtenidos.includes(i));
  const sobran = obtenidos.filter((i) => !esperados.includes(i));
  if (faltan.length) res.avisos.push(`faltan los cuadros ${faltan.join(", ")}.`);
  if (sobran.length) res.avisos.push(esFin ? `el archivo tiene más cuadros que los ${N} declarados (${sobran.join(", ")}).` : `cuadros inesperados: ${sobran.join(", ")}.`);
  if (vistos.some((v) => !v.enRejilla)) res.avisos.push("hay cuadros fuera de la rejilla CFR; la precisión de esta marca no está garantizada.");
  if (esFin && res.fotogramas.length) res.ultimo_cuadro = res.fotogramas.at(-1).archivo;
  if (m.tipo === "inicio" && res.fotogramas.length) res.primer_cuadro = res.fotogramas[0].archivo;

  const existe = (f) => {
    try {
      return statSync(join(dir, f)).size > 0;
    } catch {
      return false;
    }
  };
  res.hoja = existe("hoja.jpg")
    ? { archivo: `${m.id}/hoja.jpg`, cuadros: esperados, barra_roja: marcaBarra ? `cuadro ${k}` : null }
    : null;
  if (!res.hoja) res.avisos.push("no se generó hoja.jpg.");
  if (recorte) {
    if (existe("hoja-recorte.jpg")) res.hoja_recorte = `${m.id}/hoja-recorte.jpg`;
    else res.avisos.push("no se generó hoja-recorte.jpg (¿el recorte entra en el cuadro?).");
  }

  // El clip se comprueba leyéndolo, no por haber terminado FFmpeg.
  if (existe("clip.mp4")) {
    const c = await correr("ffprobe", ["-v", "error", "-protocol_whitelist", "file", "-show_entries", "stream=codec_type,duration", "-of", "json", destino(join(dir, "clip.mp4"))]);
    const st = c.codigo === 0 ? JSON.parse(c.stdout.toString("utf8")).streams : [];
    const dv = Number(st.find((s) => s.codec_type === "video")?.duration);
    const tieneAudio = st.some((s) => s.codec_type === "audio");
    res.clip = { archivo: `${m.id}/clip.mp4`, desde_s: seg(ca / F), hasta_s: seg(cb / F), marca_en_clip_s: seg(centroClip), con_sonido: tieneAudio };
    if (!(Math.abs(dv - durClip) <= 1.5 / F)) res.avisos.push(`el clip dura ${dv} s y se esperaban ${seg(durClip)} s.`);
    if (conAudio && !tieneAudio) res.avisos.push("el clip quedó sin sonido.");
  } else res.avisos.push("no se generó clip.mp4.");

  if (conAudio) {
    if (existe("sonido.png")) res.sonido = `${m.id}/sonido.png`;
    else res.avisos.push("no se generó sonido.png.");
    const buf = r.stdout;
    const x = new Float32Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length - (buf.length % 4)));
    res.audio = medirAudio(x, Number(as.sample_rate), centroClip, m.tipo);
    if (!res.audio) res.avisos.push("no se pudo medir el sonido de esta marca.");
  }
  return res;
}

// Mediciones para orientar la escucha. No son un veredicto: un número no dice si la unión suena bien.
function medirAudio(x, sr, centroS, tipo) {
  if (!x.length || !(sr > 0)) return null;
  const c = Math.max(0, Math.min(x.length, Math.round(centroS * sr)));
  const rms = (a, b) => {
    a = Math.max(0, a);
    b = Math.min(x.length, b);
    if (b <= a) return undefined;
    let s = 0;
    for (let i = a; i < b; i++) s += x[i] * x[i];
    return Math.sqrt(s / (b - a));
  };
  const w = Math.round(0.25 * sr);
  const rA = rms(c - w, c);
  const rD = rms(c, c + w);
  let pico = 0;
  let saturadas = 0;
  for (const v of x) {
    const a = Math.abs(v);
    if (a > pico) pico = a;
    if (a >= 0.999) saturadas++;
  }
  // Nivel cada 10 ms en todo el clip; "silencio" relativo: 30 dB bajo el percentil 95 del clip.
  const paso = Math.round(0.01 * sr);
  const niveles = [];
  for (let i = 0; i + paso <= x.length; i += paso) niveles.push(rms(i, i + paso));
  const orden = niveles.filter((v) => v > 0).sort((a, b) => a - b);
  const ref = orden.length ? orden[Math.floor(orden.length * 0.95)] : 0;
  const umbral = ref * 10 ** (-30 / 20);
  const quieto = (v) => v === undefined || v <= umbral;
  const ic = Math.min(niveles.length - 1, Math.floor(c / paso));
  let pausa = null;
  if (ic >= 0 && quieto(niveles[ic])) {
    let a = ic;
    let b = ic;
    while (a > 0 && quieto(niveles[a - 1])) a--;
    while (b < niveles.length - 1 && quieto(niveles[b + 1])) b++;
    pausa = { duracion_s: seg((b - a + 1) * 0.01), desde_marca_s: seg(a * 0.01 - centroS), hasta_marca_s: seg((b + 1) * 0.01 - centroS) };
  }
  // Salto entre muestras junto a la marca comparado con el percentil 99 del clip.
  const d = new Float32Array(Math.max(0, x.length - 1));
  for (let i = 1; i < x.length; i++) d[i - 1] = Math.abs(x[i] - x[i - 1]);
  const p99 = d.length ? Float32Array.from(d).sort()[Math.floor(d.length * 0.99)] : 0;
  const r3 = Math.round(0.003 * sr);
  let salto = 0;
  for (let i = Math.max(0, c - r3); i < Math.min(d.length, c + r3); i++) salto = Math.max(salto, d[i]);
  const perfil = [];
  const p20 = Math.round(0.02 * sr);
  for (let i = c - 15 * p20; i < c + 15 * p20; i += p20) {
    const v = rms(i, i + p20);
    perfil.push(v === undefined ? null : db(v) === null ? null : Math.round(db(v)));
  }
  const res = {
    rms_250ms_antes_dbfs: rA === undefined ? undefined : db(rA),
    rms_250ms_despues_dbfs: rD === undefined ? undefined : db(rD),
    pico_clip_dbfs: db(pico),
    muestras_saturadas_clip: saturadas,
    perfil_20ms_dbfs: { desde_marca_s: -0.3, valores: perfil },
    pausa_en_la_marca: pausa ?? "la marca cae sobre sonido",
    umbral_pausa_dbfs: db(umbral),
    salto_muestras_3ms: Math.round(salto * 1000) / 1000,
    salto_tipico_p99: Math.round(p99 * 1000) / 1000,
    para_escuchar: [],
  };
  if (tipo === "corte" || tipo === "audio") {
    // Solo entre sonido y sonido: de una pausa a la voz siempre sube el nivel.
    if (rA !== undefined && rD !== undefined && !quieto(rA) && !quieto(rD) && Math.abs(db(rD) - db(rA)) >= 6) {
      res.para_escuchar.push(`la voz cambia ${Math.round(db(rD) - db(rA))} dB de un lado al otro de la marca`);
    }
    if (salto >= 0.02 && salto >= 4 * p99) res.para_escuchar.push("salto brusco entre muestras: posible chasquido");
    if (!pausa) res.para_escuchar.push("la marca cae sobre sonido: confirma que no corta una sílaba");
  }
  if (saturadas) res.para_escuchar.push(`${saturadas} muestras saturadas en el clip`);
  return res;
}

// Una pasada de solo audio por umbral: cada una tiene un único silencedetect, así sus líneas no se
// confunden. FFmpeg 6 las etiqueta `[silencedetect @ 0x…]` y FFmpeg 7+ `[Parsed_silencedetect_N @ …]`.
const pasadaAudio = (filtros) => correr("ffmpeg", [
  "-nostdin", "-hide_banner", "-nostats", "-loglevel", "info", ...entrada,
  "-map", `0:${as.index}`, "-vn", "-sn", "-dn", "-af", filtros, "-f", "null", "-",
]);

async function audioGlobal() {
  const [bajo, digital] = await Promise.all([
    pasadaAudio("ebur128=peak=true:framelog=verbose,silencedetect=noise=-50dB:d=1"),
    pasadaAudio("silencedetect=noise=-90dB:d=0.3"),
  ]);
  const fallida = [bajo, digital].find((r) => r.codigo !== 0);
  if (fallida) return { error: fallida.stderr.trim().split("\n").slice(-2).join(" | ") };
  const num = (re) => {
    const v = bajo.stderr.match(re);
    return v ? Number(v[1]) : null;
  };
  // FFmpeg sin -copyts cuenta desde el inicio del contenedor; se pasa a segundos de la exportación.
  const corr = inicioContenedor - s0;
  const tramos = (stderr) => {
    const out = [];
    let ini = null;
    for (const l of stderr.split("\n")) {
      const a = l.match(/\bsilence_start: (-?[\d.]+)/);
      const b = l.match(/\bsilence_end: (-?[\d.]+)/);
      if (a) ini = Number(a[1]) + corr;
      if (b) out.push({ desde_s: seg(Math.max(0, ini ?? 0)), hasta_s: seg(Number(b[1]) + corr) });
      if (b) ini = null;
    }
    if (ini !== null) out.push({ desde_s: seg(Math.max(0, ini)), hasta_s: seg(N / F) });
    return out;
  };
  return {
    sonoridad_integrada_lufs: num(/I:\s+(-?[\d.]+) LUFS/),
    rango_lu: num(/LRA:\s+(-?[\d.]+) LU/),
    pico_verdadero_dbtp: num(/Peak:\s+(-?[\d.]+|-inf) dBFS/),
    silencios_bajo_50dbfs_1s: tramos(bajo.stderr),
    silencio_digital_0_3s: tramos(digital.stderr),
  };
}

// ---------- Ejecución ----------
const resultados = [];
for (const m of marcas) {
  process.stderr.write(`Preparando ${m.id}...\n`);
  resultados.push(await preparar(m));
}
const global = as ? await audioGlobal() : null;
if (global?.error) avisos.push(`no se pudo medir el audio completo: ${global.error}`);
if (pistasAudio.length > 1) avisos.push(`el video tiene ${pistasAudio.length} pistas de audio; se usó la primera.`);
for (const r of resultados) for (const a of r.avisos) avisos.push(`${r.id}: ${a}`);

const cobertura = {
  marcas: resultados.length,
  cortes: pedidas.corte.length,
  marcas_completas: resultados.filter((r) => !r.avisos.length).length,
  fotogramas: resultados.reduce((s, r) => s + r.fotogramas.length, 0),
  clips: resultados.filter((r) => r.clip).length,
  clips_con_sonido: resultados.filter((r) => r.clip?.con_sonido).length,
  completa: avisos.length === 0,
};
const informe = {
  herramienta: "revisar-cortes",
  version: 1,
  generado: new Date().toISOString(),
  revision: "Material de control preparado automáticamente. Nadie lo miró ni lo escuchó todavía, y este informe no decide qué cortes quedan.",
  video: {
    archivo: basename(video),
    bytes,
    ancho: vs.width,
    alto: vs.height,
    fps: vs.r_frame_rate,
    cuadros: N,
    cuadros_segun: cuadrosDe,
    duracion_s: seg(N / F),
    inicio_video_s: seg(s0),
    audio: as
      ? {
          codec: as.codec_name,
          frecuencia_hz: Number(as.sample_rate),
          canales: as.channels,
          duracion_s: as.duration ? seg(Number(as.duration)) : null,
          desfase_inicio_s: seg((Number(as.start_time) || 0) - s0),
          diferencia_duracion_s: as.duration ? seg(Number(as.duration) - N / F) : null,
        }
      : null,
    primer_cuadro: resultados[0].primer_cuadro ?? null,
    ultimo_cuadro: resultados.at(-1).ultimo_cuadro ?? null,
  },
  precision: {
    modo: "CFR",
    regla: "Cada marca va al borde de cuadro más cercano (cuadro = redondeo de segundos × fps, contando desde el primer cuadro, 0). El corte queda entre el cuadro anterior y ese.",
    comprobacion: "Los cuadros de cada ventana se identifican por su marca de tiempo decodificada; si alguno no cae en la rejilla, hay aviso.",
    audio: "Niveles en dBFS de una mezcla mono; null es silencio digital. Las marcas de --audio y --dudas se miden en el segundo exacto; sus cuadros, en el borde más cercano.",
  },
  parametros: { antes, despues, contexto_s: contexto, recorte },
  audio_global: global,
  marcas: resultados,
  cobertura,
  avisos,
};
writeFileSync(join(salida, "informe.json"), `${JSON.stringify(informe, null, 2)}\n`, { flag: "wx" });

const resumen = [
  `Informe: ${join(salida, "informe.json")}`,
  `Marcas completas: ${cobertura.marcas_completas} de ${resultados.length} (inicio, fin y ${resultados.length - 2} marcas) · ${cobertura.fotogramas} fotogramas · ${cobertura.clips} clips, ${cobertura.clips_con_sonido} con sonido.`,
];
if (global && !global.error) resumen.push(`Audio completo: ${global.sonoridad_integrada_lufs} LUFS, pico verdadero ${global.pico_verdadero_dbtp} dBTP.`);
if (!as) resumen.push("El video no tiene sonido.");
resumen.push(avisos.length ? `${avisos.length} avisos (ver informe).` : "Sin avisos. Falta mirar y escuchar el material: el informe no lo reemplaza.");
process.stdout.write(`${resumen.join("\n")}\n`);
for (const a of avisos) process.stderr.write(`AVISO: ${a}\n`);
process.exit(avisos.length ? 2 : 0);
