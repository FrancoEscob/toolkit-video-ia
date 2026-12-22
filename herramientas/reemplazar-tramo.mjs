#!/usr/bin/env node
// Node 22+ y FFmpeg/ffprobe locales. No ejecuta el editable.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { closeSync, constants, copyFileSync, createReadStream, linkSync, mkdirSync, openSync,
  readFileSync, readSync, rmSync, rmdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const ayuda = `node reemplazar-tramo.mjs --plan --base v5.mp4 --sha256 BASE --desde 10510 --hasta 10590 --marca 10550 --salida p
node reemplazar-tramo.mjs --empalmar p/plan.json --plan-sha256 PLAN --base v5.mp4 --tramo limpio.mp4 --tramo-sha256 TRAMO --testigos png --salida v6

BASE, PLAN y TRAMO son las huellas SHA-256 guardadas al elegir la base, planificar y
crear la variante. Usa carpetas de salida nuevas. Cuadros desde cero, final excluido.
Incluye entrada y salida de la animación anterior y la nueva. --marca señala
un cuadro con cambio visible (por defecto, el del medio). Opcional --lejanos 300,12000 elige testigos alejados, uno por lado
disponible. El plan indica qué PNG completos regenerar como png/10550.png.
Los límites y la marca son cuadros globales. Para comparar en segundos, divide
por fps. En un clip recortado resta primero el cuadro de inicio de ese clip.

Renderiza con el editor original la ventana exacta del plan en MP4 H.264 avc1
progresivo yuv420p, cadencia fija, grupos cerrados y misma receta. Solo video,
tiempo local desde cero, composición en el tiempo global. El máster puede tener
AAC y subtítulos mov_text. Se copian intactos. Si cambió una dependencia compartida
o el montaje, exporta completo. Si falta material necesario, detén la entrega.
Si difiere el exterior, comprueba ambas transiciones y las fuentes compartidas.
Para ampliar, repite --plan en otra carpeta. Regenera el tramo y todos los PNG.
Salida 0 controles técnicos superados, 2 revisar avisos de informe.json, 1 fallo.
La revisión del movimiento y el sonido queda a cargo del editor.`;

function exigir(ok, mensaje) {
  if (!ok) throw Error(mensaje);
}
const json = x => JSON.stringify(x, null, 2) + "\n";
const iguales = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const estados = new Map();
function estado(f) {
  const s = statSync(f, { bigint: true });
  exigir(s.isFile() && s.size > 0, "Archivo local vacío o inválido. " + f);
  return [s.dev, s.ino, s.size, s.mtimeNs, s.ctimeNs].join("/");
}
function entrada(f) {
  const ruta = resolve(f);
  estados.set(ruta, estado(ruta));
  return ruta;
}
function comprobarEntradas() {
  for (const [f, inicial] of estados) exigir(estado(f) === inicial, "Cambió una entrada durante la operación. " + f);
}
async function huella(f) {
  const h = createHash("sha256");
  for await (const b of createReadStream(f)) h.update(b);
  return h.digest("hex");
}
function ejecutar(bin, args, cwd) {
  const r = spawnSync(bin, ["-v", "error", ...args], { cwd, windowsHide: true, maxBuffer: 96 * 1024 * 1024 });
  exigir(!r.error && r.status === 0 && !r.stderr.length, bin + " falló. " + (r.error?.message || r.stderr?.toString().slice(0, 500)));
  return r.stdout;
}
const mov = f => ["-protocol_whitelist", "file", "-f", "mov", "-i", "file:" + f];
const ff = (args, cwd) => ejecutar("ffmpeg", ["-nostdin", "-xerror", "-n", ...args], cwd);
const sonda = (f, args) => JSON.parse(ejecutar("ffprobe", [...args, "-of", "json", ...mov(f)]).toString());

function configuracion(v) {
  const datos = Buffer.from(v.extradata.trim().split("\n").map(l => l.slice(10, 49).replaceAll(" ", "")).join(""), "hex");
  exigir(datos.length === v.extradata_size && datos[0] === 1 && (datos[4] & 3) === 3, "avcC inválido.");
  const parametros = [];
  let pos = 6;
  for (const tipo of [7, 8]) {
    const n = tipo === 7 ? datos[5] & 31 : datos[pos++];
    exigir(n === 1, "Se necesita un solo SPS y PPS.");
    const len = datos.readUInt16BE(pos);
    pos += 2;
    exigir(pos + len <= datos.length && (datos[pos] & 31) === tipo, "SPS/PPS incompletos.");
    parametros.push(datos.subarray(pos, pos + len));
    pos += len;
  }
  return { parametros, avcC: datos.toString("hex") };
}

// Solo campos conocidos dentro de SEI. Son pistas para el editor, jamás argumentos ejecutables.
function opcionesX264(nal) {
  const texto = nal.subarray(0, 4096).toString("latin1").match(/x264 - core (\d+)[^\0]*? - options: ([^\0]+)/);
  if (!texto) return null;
  const opciones = { core: Number(texto[1]) };
  for (const campo of texto[2].split(" ")) {
    const par = /^(cabac|ref|subme|trellis|8x8dct|bframes|b_pyramid|b_adapt|open_gop|weightp|keyint|keyint_min|scenecut|rc_lookahead|crf|threads|mbtree)=(\d{1,6}(?:\.\d{1,3})?)$/.exec(campo);
    if (par) opciones[par[1]] = Number(par[2]);
  }
  return opciones;
}

function inspeccionar(f, soloVideo = false) {
  const { streams, chapters, format } = sonda(f, ["-show_streams", "-show_data", "-show_chapters", "-show_format"]);
  const [v, a, s] = ["video", "audio", "subtitle"].map(t => streams.find(p => p.codec_type === t));
  exigir(!chapters.length && format.tags?.major_brand !== "qt  " && v?.codec_name === "h264" &&
    v.codec_tag_string === "avc1" && v.pix_fmt === "yuv420p" && v.field_order === "progressive" &&
    !v.disposition.attached_pic && !v.side_data_list?.length && streams.length === (soloVideo ? 1 : 1 + !!a + !!s) &&
    (!a || (a.codec_name === "aac" && a.start_pts === 0 && a.duration_ts > 0)) &&
    (!s || s.codec_name === "mov_text"), "Se necesita MP4 H.264 progresivo, sin giro ni pistas extra. El tramo lleva solo imagen.");
  const [num, den] = v.avg_frame_rate.split("/").map(Number), escala = Number(v.time_base.split("/")[1]);
  const paso = escala * den / num, total = +v.nb_frames;
  exigir(v.start_pts === 0 && v.time_base === "1/" + escala && v.avg_frame_rate === v.r_frame_rate &&
    Number.isSafeInteger(paso) && paso > 0 && num > 0 && den > 0 && total > 0 &&
    v.duration_ts === total * paso, "Cadencia variable o reloj de imagen incompatible.");
  const { parametros, avcC } = configuracion(v);
  const { packets } = sonda(f, ["-show_entries", "packet=stream_index,pts,dts,duration,flags,pos,size:packet_side_data"]);
  const pistas = streams.map(() => []), idr = [], vistos = new Set();
  let receta = null, retardo, maximo = -1;
  const fd = openSync(f, "r");
  try {
    for (const p of packets) {
      const pista = pistas[p.stream_index], i = pista.length, size = Number(p.size);
      exigir(Number.isSafeInteger(+p.pos) && +p.pos >= 0 && size > 0 && size <= 64 * 1024 * 1024 &&
        Number.isSafeInteger(p.pts) && Number.isSafeInteger(p.dts) && p.duration > 0 && !p.flags.includes("C"),
        "Paquete dañado o sin tiempos.");
      const bytes = Buffer.allocUnsafe(size);
      exigir(readSync(fd, bytes, 0, size, +p.pos) === size, "Paquete incompleto.");
      pista.push([p.pts, p.dts, p.duration, p.flags, size, hash(bytes), p.side_data_list]);
      if (p.stream_index !== v.index) continue;
      if (!i) retardo = -p.dts;
      const cuadro = p.pts / paso;
      exigir(Number.isInteger(cuadro) && cuadro >= 0 && cuadro < total && !vistos.has(cuadro) &&
        p.dts === i * paso - retardo && p.duration === paso && !p.flags.includes("D") && !p.side_data_list,
        "PTS/DTS discontinuos, fps variable o cambio de configuración en el paquete " + i + ".");
      vistos.add(cuadro);
      let imagen;
      for (let j = 0; j < size;) {
        const len = bytes.readUInt32BE(j);
        j += 4;
        exigir(len && j + len <= size && !(bytes[j] & 128), "NAL H.264 incompleta.");
        const nal = bytes.subarray(j, j + len), tipo = nal[0] & 31;
        j += len;
        if (tipo === 1 || tipo === 5) {
          exigir(!imagen || imagen === tipo, "Cuadro H.264 ambiguo.");
          imagen = tipo;
        } else if (tipo === 7 || tipo === 8) {
          exigir(nal.equals(parametros[tipo - 7]), "Cambian SPS/PPS dentro de la pista.");
        } else if (tipo === 6) {
          const opts = opcionesX264(nal);
          exigir(!opts?.open_gop, "GOP abierto declarado por x264.");
          receta ??= opts;
        } else exigir([9, 10, 11, 12].includes(tipo), "Tipo de NAL no admitido.");
      }
      exigir(imagen && (imagen === 5) === p.flags.includes("K"), "GOP abierto o marca K sin IDR real.");
      if (imagen === 5) {
        exigir(i === cuadro && maximo < cuadro, "Un grupo de cuadros cruza el IDR.");
        idr.push(i);
      }
      exigir(cuadro >= idr.at(-1), "Falta IDR inicial o el grupo es abierto.");
      maximo = Math.max(maximo, cuadro);
    }
  } finally { closeSync(fd); }
  const video = pistas[v.index];
  exigir(video.length === total && idr[0] === 0 && pistas.every(p => p.length) &&
    retardo === v.has_b_frames * paso, "Conteo incompleto o profundidad de reordenamiento incompatible.");
  const formato = { ancho: v.width, alto: v.height, perfil: v.profile, nivel: v.level, pixel: v.pix_fmt,
    aspecto: v.sample_aspect_ratio, rango: v.color_range, espacio: v.color_space, primarias: v.color_primaries,
    transferencia: v.color_transfer, croma: v.chroma_location, fps: v.avg_frame_rate, reloj: v.time_base,
    paso, retardo, reordenamiento: v.has_b_frames, avcC };
  return { f, v, a, s, pistas, video, idr, receta, formato, total, escala, fps: num / den };
}

function planificar(base, baseSHA256, desde, hasta, marca, lejanos) {
  const { total, fps, formato, receta, idr } = base;
  marca ??= Math.floor((desde + hasta) / 2);
  exigir([desde, hasta, marca].every(Number.isSafeInteger) && desde >= 0 && hasta <= total &&
    desde <= marca && marca < hasta, "Indica cuadros enteros dentro de la base y una marca visible dentro del cambio.");
  const a = idr.findLast(n => n <= desde), b = idr.find(n => n >= hasta) ?? total;
  exigir(a > 0 || b < total, "La ventana ocupa toda la pieza.");
  const cerca = [a - 2, a - 1, b, b + 1].filter(n => n >= 0 && n < total);
  const lados = [[0, a - 2], [b + 2, total]].filter(([i, j]) => i < j);
  lejanos ??= lados.map(([i, j]) => Math.floor((i + j) / 2));
  exigir(lejanos.length === lados.length && lados.every(([i, j], k) =>
    Number.isSafeInteger(lejanos[k]) && lejanos[k] >= i && lejanos[k] < j), "Elige un testigo lejano por lado disponible, en orden.");
  const testigos = [...cerca, ...lejanos, marca].sort((x, y) => x - y);
  return { version: 1, baseSHA256, total, desde, hasta, marca, lejanos, testigos,
    ventana: { inicio: a, fin: b, cuadros: b - a, inicioSegundos: a / fps, finSegundos: b / fps },
    formato, x264: receta, indicaciones: [
      "Renderiza [inicio, fin) con el reloj global del proyecto. MP4 solo imagen desde cero. Usa la receta del editable. Los datos x264 pueden ser parciales.",
      "Regenera cada testigo como <cuadro>.png RGB opaco a tamaño final desde la copia editada. En la marca debe verse el cambio.",
      "Incluye la entrada y la salida completas. Si una dependencia cambió fuera, aíslala o exporta completo.",
    ] };
}

const decodificar = (m, inicio = 0) => ["-threads", "3", "-err_detect", "explode",
  ...(inicio ? ["-ss", (Math.floor(inicio / m.fps * 1e6) / 1e6).toFixed(6)] : []), ...mov(m.f)];

// En el cotejo exacto solo se acepta error cuadrático cero en TODOS los planos.
// "0.00" está redondeado. Solo infinito acredita que no difiere ni una muestra.
function comparar(a, b, inicio, cantidad) {
  const lineas = ff([...decodificar(a, inicio), ...decodificar(b),
    "-filter_complex_threads", "3", "-filter_complex", "[0:v][1:v]psnr=stats_file=-:shortest=1:repeatlast=0",
    "-an", "-sn", "-fps_mode", "passthrough", "-f", "null", "-"]).toString().trim().split("\n");
  exigir(cantidad > 0 && lineas.length === cantidad, "Comparación decodificada incompleta.");
  return lineas.map((l, i) => {
    const valor = l.match(/\bpsnr_avg:(inf|\d+\.\d+)\b/)?.[1];
    exigir(l.startsWith("n:" + (i + 1) + " ") && valor, "Lectura de cuadros vacía o incompleta.");
    return valor === "inf";
  });
}

function muestras(m, inicio, cuantos, png) {
  const { ancho, alto, espacio, rango } = m.formato;
  const tam = ancho * alto * 3 / 2;
  const filtro = "scale=out_color_matrix=" + (espacio === "bt709" ? "bt709" : "bt601") +
    ":out_range=" + (rango === "pc" ? "pc" : "tv") + ":flags=bicubic+accurate_rnd+full_chroma_int";
  const origen = png ? ["-protocol_whitelist", "file", "-f", "png_pipe", "-i", "file:" + png, "-vf", filtro] :
    decodificar(m, inicio);
  const bytes = ff([...origen, "-map", "0:v", "-threads", "1", "-frames:v", String(cuantos),
    "-fps_mode", "passthrough", "-pix_fmt", "yuv420p", "-f", "rawvideo", "-"]);
  exigir(bytes.length === tam * cuantos, "Faltan cuadros de control o el PNG tiene otro tamaño.");
  return Array.from({ length: cuantos }, (_, i) => bytes.subarray(i * tam, (i + 1) * tam));
}

function diferencia(a, b, { ancho, alto }) {
  let max = 0, suma = 0, pos = 0, bloque;
  for (const plano of ["Y", "U", "V"]) {
    const escala = plano === "Y" ? 1 : 2, w = ancho / escala, h = alto / escala, lado = 16 / escala;
    for (let y = 0; y < h; y += lado) for (let x = 0; x < w; x += lado) {
      const finX = Math.min(x + lado, w), finY = Math.min(y + lado, h);
      let d = 0;
      for (let j = y; j < finY; j++) {
        const off = pos + j * w;
        for (let i = off + x; i < off + finX; i++) d += Math.abs(a[i] - b[i]);
      }
      suma += d;
      const media = d / ((finY - y) * (finX - x));
      if (media > max) { max = media; bloque = [plano, x * escala, y * escala]; }
    }
    pos += w * h;
  }
  return { max, bloque, media: suma / a.length };
}

// El borde copiado no se vuelve a codificar. Si hay contenido distinto ahí,
// hay que volver al editable, no atribuir la diferencia a la recompresión.
function ampliacion(base, plan, exteriores) {
  if (exteriores.some(n => plan.lejanos.includes(n))) return;
  const { inicio, fin } = plan.ventana;
  const desde = exteriores.some(n => n < inicio) ? Math.max(0, inicio - 2) : plan.desde;
  const hasta = exteriores.some(n => n >= fin) ? Math.min(base.total, fin + 2) : plan.hasta;
  if (desde < base.idr[1] && hasta > base.idr.at(-1)) return;
  const propuesto = planificar(base, plan.baseSHA256, desde, hasta, plan.marca);
  const { inicio: a, fin: b } = propuesto.ventana;
  const lejanos = propuesto.lejanos.map(n => plan.lejanos.find(v => n < a ? v < a - 2 : v >= b + 2) ?? n);
  const nuevo = planificar(base, plan.baseSHA256, desde, hasta, plan.marca, lejanos);
  return { desde, hasta, marca: nuevo.marca, lejanos, ventana: nuevo.ventana, testigos: nuevo.testigos };
}

function controles(base, tramo, plan, dir, avisos) {
  const { inicio: a, fin: b } = plan.ventana;
  const pruebas = [], fallos = [], exteriores = [];
  const margenes = { cantidad: 0, peor: null };
  function revisar(n, foto, cuadros, centroIdx, sha256) {
    const marca = n === plan.marca, margen = !sha256;
    const desvios = cuadros.map(c => diferencia(c, foto, base.formato));
    const centro = desvios[centroIdx];
    const mejor = desvios.reduce((k, d, j) => d.media < desvios[k].media ? j : k, centroIdx);
    const control = { cuadro: n, origen: margen ? "margen" : "PNG", sha256, ...centro,
      medias: desvios.map(d => d.media), mejorDesfase: mejor - centroIdx };
    pruebas.push(control);
    if (margen) {
      margenes.cantidad++;
      if (!margenes.peor || centro.max > margenes.peor.max) margenes.peor = { cuadro: n, ...centro };
    }
    if (!margen && !marca && centro.max > 4) {
      exteriores.push(n);
      const lado = n < a ? "izquierdo" : "derecho";
      fallos.push("El testigo " + n + " del exterior " + lado + " difiere de la base en " + centro.max +
        " niveles por bloque. La copia podría conservar la animación anterior o perder un cambio compartido.");
      return;
    }
    if (centro.max > 12) fallos.push("El testigo " + n + " difiere en " + centro.max + " niveles por bloque.");
    else if (centro.max > 4) avisos.push("Revisa el bloque " + centro.bloque + " del cuadro " + n +
      (margen ? " del margen regenerado. Puede haber recompresión o un cambio fuera del pedido." : "."));
    // El paso por PNG RGB puede redondear un nivel.
    if ((margen || centro.max > 1) && control.mejorDesfase &&
      desvios[mejor].media < centro.media * 0.8 && desvios[mejor].max < centro.max) {
      const destino = margen || !desvios[mejor].max ? fallos : avisos;
      destino.push("Posible desfase de " + control.mejorDesfase + " cuadro en " + n + ". Revisa la transición.");
    }
    if (marca) {
      const [anterior] = muestras(base, n, 1);
      control.cambio = diferencia(anterior, foto, base.formato);
      if (control.cambio.max <= 4 || centro.max > control.cambio.max * 0.6 || anterior.equals(cuadros[centroIdx])) {
        fallos.push("Tramo viejo o cambio indistinguible. Elige una marca donde se vea la corrección.");
      }
      if (desvios.length < 2 || desvios.some((d, j) => j !== centroIdx && d.media <= centro.media * 1.25 + 0.01)) {
        avisos.push("La marca " + n + " no distingue bien los cuadros vecinos. Revisa el momento de entrada y salida.");
      }
    }
  }
  for (const n of plan.testigos) {
    const f = entrada(join(dir, n + ".png"));
    const png = readFileSync(f);
    exigir(png.readUInt32BE(16) === base.v.width && png.readUInt32BE(20) === base.v.height &&
      png[24] === 8 && [2, 6].includes(png[25]), "El PNG debe ser RGB de 8 bits a resolución final.");
    const referencia = n === plan.marca ? tramo : base;
    const i = referencia === base ? n : n - a;
    const ini = Math.max(0, i - 1), fin = Math.min(referencia.total, i + 2);
    revisar(n, muestras(base, 0, 1, f)[0], muestras(referencia, ini, fin - ini), i - ini, hash(png));
  }
  // Lotes acotados, también con vecinos. Cinco cuadros UHD YUV420 ocupan 59 MiB.
  for (const [inicio, fin] of [[a, plan.desde], [plan.hasta, b]]) {
    for (let i = inicio; i < fin; i += 3) {
      const cantidad = Math.min(3, fin - i);
      const fotos = muestras(tramo, i - a, cantidad);
      const ini = Math.max(0, i - 1);
      const vecinos = muestras(base, ini, Math.min(base.total, i + cantidad + 1) - ini);
      fotos.forEach((foto, j) => {
        const k = i + j - ini;
        revisar(i + j, foto, vecinos.slice(Math.max(0, k - 1), k + 2), Math.min(1, k));
      });
    }
  }
  if ((a && a === plan.desde) || (b < base.total && b === plan.hasta)) avisos.push("El cambio llega al corte. Revisa también los dos cuadros exteriores.");
  if (fallos.length) {
    const sugerencia = exteriores.length ? ampliacion(base, plan, exteriores) : undefined;
    if (exteriores.length) fallos.push("Revisa la entrada y la salida de ambas animaciones." +
      (sugerencia ? " Si el cambio es local, repite --plan en otra carpeta con al menos --desde " +
        sugerencia.desde + " --hasta " + sugerencia.hasta + " --marca " + plan.marca +
        (sugerencia.lejanos.length ? " --lejanos " + sugerencia.lejanos.join(",") : "") +
        ". Regenera el tramo y todos los testigos de la nueva ventana." :
        " Revisa las dependencias y exporta completo desde el editable."));
    throw Object.assign(Error(fallos.join(" ")), { pruebas, margenes, sugerencia, avisos });
  }
  return { testigos: pruebas, margenes };
}

function armar(base, tramo, plan, tmp, parcial) {
  const { inicio: a, fin: b } = plan.ventana;
  const cortes = [a, b].filter(n => n > 0 && n < base.total);
  // Nombres locales fijos. No se interpola ninguna ruta del usuario en la lista concat.
  ff([...mov(base.f), "-map", "0:v", "-c", "copy", "-f", "segment", "-segment_format", "mp4",
    "-segment_format_options", "video_track_timescale=" + base.escala + ":movie_timescale=" + base.escala,
    "-segment_frames", cortes.join(","), "-reset_timestamps", "1", "parte%d.tmp"], tmp);
  copyFileSync(tramo.f, join(tmp, "nuevo.tmp"), constants.COPYFILE_EXCL);
  const partes = [...(a ? [["parte0.tmp", a]] : []), ["nuevo.tmp", b - a],
    ...(b < base.total ? [["parte" + cortes.length + ".tmp", base.total - b]] : [])];
  writeFileSync(join(tmp, "lista.txt"), partes.map(([f, n]) =>
    "file " + f + "\nduration " + (n / base.fps).toFixed(6) + "\n").join(""), { flag: "wx" });
  const mapa = [base.v, base.a, base.s].filter(Boolean).sort((x, y) => x.index - y.index).flatMap(p => [
    "-map", p === base.v ? "0:v:0" : "1:" + p.index,
    "-metadata:s:" + p.index, "language=" + (p.tags?.language || "und"),
    ...(p.tags?.name ? ["-metadata:s:" + p.index, "title=" + p.tags.name] : []),
    "-disposition:" + p.index, Object.keys(p.disposition).filter(k => p.disposition[k]).join("+") || "0",
  ]);
  // Sin conversión Annex B ni otro btrt encima del que ya trae mov_text.
  ff(["-protocol_whitelist", "file", "-f", "concat", "-safe", "1", "-auto_convert", "0", "-i", "lista.txt",
    ...mov(base.f), ...mapa, "-map_metadata", "1", "-map_chapters", "-1", "-c", "copy",
    "-video_track_timescale", String(base.escala), "-write_btrt", "0", "-movflags", "+faststart",
    "-f", "mp4", "file:" + parcial], tmp);
}

function comprobarPistas(base, salida, tramo, plan) {
  const { inicio: a, fin: b } = plan.ventana;
  exigir(iguales(base.formato, salida.formato) && base.total === salida.total &&
    base.pistas.length === salida.pistas.length, "Cambió el formato o la duración del máster.");
  for (const tipo of ["v", "a", "s"]) {
    const p = base[tipo], q = salida[tipo];
    if (!p && !q) continue;
    exigir(p && q && ["index", "codec_name", "extradata", "time_base", "start_pts", "duration_ts", "channels", "sample_rate"]
      .every(k => p[k] === q[k]) && p.tags?.language === q.tags?.language && iguales(p.disposition, q.disposition),
      "Cambió la descripción, el reloj, el idioma o la disposición de la pista " + tipo + ".");
    if (tipo === "v") continue;
    const original = base.pistas[p.index], final = salida.pistas[q.index];
    exigir(original.length > 0 && original.length === final.length, "Cambió el conteo de la pista " + tipo + ".");
    for (let i = 0; i < original.length; i++) {
      const x = original[i], y = final[i];
      // Algunas versiones de mov escriben la duración del último AAC con el
      // relleno incluido. Exigimos el mismo descarte y el mismo PCM decodificado.
      if (tipo === "a" && i === original.length - 1) {
        const descarte = x[6]?.find(d => d.side_data_type === "Skip Samples")?.discard_padding;
        if (descarte && y[2] === x[2] + descarte) y[2] -= descarte;
      }
      exigir(iguales(x, y), "Cambió el paquete " + i + " de la pista " + tipo + ".");
    }
  }
  for (let i = 0; i < salida.total; i++) {
    const nuevo = i >= a && i < b;
    const esperado = [...(nuevo ? tramo.video[i - a] : base.video[i])];
    if (nuevo) {
      esperado[0] += a * base.formato.paso;
      esperado[1] += a * base.formato.paso;
    }
    exigir(iguales(esperado, salida.video[i]), "Cambió contenido o tiempo del paquete de video " + i + ".");
  }
  const datos = { copiados: base.total - tramo.total, reemplazados: tramo.total };
  if (base.a) {
    function pcm(m) {
      const r = ff([...mov(m.f), "-map", "0:a", "-c:a", "pcm_f32le", "-f", "hash", "-hash", "sha256", "-"]).toString().trim();
      exigir(/^SHA256=[a-f0-9]{64}$/.test(r) && r !== "SHA256=" + hash(""), "PCM vacío.");
      return r;
    }
    datos.pcm = pcm(base);
    exigir(datos.pcm === pcm(salida), "Cambió el audio decodificado.");
    datos.aac = base.pistas[base.a.index].length;
  }
  if (base.s) {
    const srt = m => ff([...mov(m.f), "-map", "0:s", "-f", "srt", "-"]).toString().trim();
    const texto = srt(base);
    exigir(texto.includes(" --> ") && texto === srt(salida), "Cambió el texto o los tiempos de los subtítulos.");
    datos.subtitulos = texto.split(" --> ").length - 1;
  }
  return datos;
}

async function publicarLocal(parcial, video, videoSHA256) {
  try {
    linkSync(parcial, video);
    return;
  } catch (e) {
    if (!["EPERM", "ENOTSUP", "EOPNOTSUPP", "EXDEV"].includes(e.code)) throw e;
  }
  // Discos sin enlaces duros. Nunca borrar un destino que ya existía.
  copyFileSync(parcial, video, constants.COPYFILE_EXCL);
  try {
    exigir(await huella(video) === videoSHA256, "La copia final no coincide con el MP4 verificado.");
  } catch (e) {
    rmSync(video, { force: true });
    throw e;
  }
}

async function main() {
  const inicio = performance.now(), segundos = {};
  let anterior = inicio;
  function medir(etapa) {
    const ahora = performance.now();
    segundos[etapa] = Math.round(ahora - anterior) / 1000;
    anterior = ahora;
    segundos.total = Math.round(ahora - inicio) / 1000;
  }
  const { values: op } = parseArgs({ options: {
    plan: { type: "boolean" }, help: { type: "boolean" },
    ...Object.fromEntries(["base", "sha256", "desde", "hasta", "marca", "lejanos", "salida",
      "empalmar", "plan-sha256", "tramo", "tramo-sha256", "testigos"].map(k => [k, { type: "string" }])),
  } });
  if (op.help) return console.log(ayuda);
  const modos = op.plan ? ["plan", "sha256", "desde", "hasta", "marca", "lejanos"] :
    ["empalmar", "plan-sha256", "tramo", "tramo-sha256", "testigos"];
  exigir(op.base && op.salida && Object.keys(op).every(k => ["base", "salida", ...modos].includes(k)) &&
    (op.plan ? op.sha256 && op.desde && op.hasta : modos.every(k => op[k])), ayuda);
  const dir = resolve(op.salida), f = entrada(op.base);
  let pedido, planSHA256;
  if (op.plan) {
    const numero = s => {
      exigir(/^\d+$/.test(s), "Usa números enteros de cuadro.");
      return Number(s);
    };
    pedido = { desde: numero(op.desde), hasta: numero(op.hasta), marca: op.marca && numero(op.marca),
      lejanos: op.lejanos?.split(",").map(numero), baseSHA256: op.sha256.toLowerCase() };
  } else {
    const guardado = readFileSync(entrada(op.empalmar));
    planSHA256 = hash(guardado);
    exigir(planSHA256 === op["plan-sha256"].toLowerCase(), "La huella del plan no coincide.");
    pedido = JSON.parse(guardado.toString());
  }
  const baseSHA256 = await huella(f);
  exigir(baseSHA256 === pedido.baseSHA256, "La huella de la base cambió. Revisa la versión y conserva el trabajo posterior.");
  const base = inspeccionar(f);
  const plan = planificar(base, baseSHA256, pedido.desde, pedido.hasta, pedido.marca, pedido.lejanos);
  medir("baseYPlan");
  if (op.plan) {
    comprobarEntradas();
    const archivo = join(dir, "plan.json");
    mkdirSync(dir);
    writeFileSync(archivo, json(plan), { flag: "wx" });
    return console.log(json({ archivo, planSHA256: hash(json(plan)), ...plan, segundos }));
  }
  exigir(hash(json(plan)) === planSHA256, "El plan no reproduce la ventana de esta base.");
  const g = entrada(op.tramo), tramoSHA256 = await huella(g);
  exigir(tramoSHA256 === op["tramo-sha256"].toLowerCase(), "La huella del tramo no coincide con la variante elegida.");
  const tramo = inspeccionar(g, true);
  exigir(tramo.total === plan.ventana.cuadros, "El conteo de cuadros del tramo no coincide con la ventana.");
  const diferencias = Object.keys(base.formato).filter(k => base.formato[k] !== tramo.formato[k]);
  exigir(!diferencias.length, "Tramo incompatible. " + diferencias.map(k =>
    k + " (base " + (base.formato[k] ?? "sin dato") + ", tramo " + (tramo.formato[k] ?? "sin dato") + ")").join(", "));
  medir("tramo");
  const avisos = [];
  const { testigos, margenes } = controles(base, tramo, plan, op.testigos, avisos);
  medir("testigos");
  const tmp = join(dir, ".trabajo"), parcial = join(tmp, "verificando.tmp"), video = join(dir, "video.mp4");
  const informe = join(dir, "informe.json");
  mkdirSync(dir);
  mkdirSync(tmp);
  let registrado = false;
  try {
    armar(base, tramo, plan, tmp, parcial);
    medir("empalme");
    const salida = inspeccionar(parcial);
    const paquetes = comprobarPistas(base, salida, tramo, plan);
    medir("paquetesYPistas");
    const { inicio: a, fin: b } = plan.ventana;
    const coincidencias = comparar(base, salida, 0, base.total);
    const distintos = coincidencias.filter((igual, i) => {
      exigir(igual || (i >= a && i < b), "Cambió el cuadro exterior " + i + ".");
      return !igual;
    }).length;
    exigir(distintos && !coincidencias[plan.marca], "No se encontró la corrección en la salida.");
    medir("decodificarBaseYSalida");
    exigir(comparar(salida, tramo, a, tramo.total).every(Boolean), "La salida difiere del tramo decodificado.");
    medir("decodificarTramoYSalida");
    const videoSHA256 = await huella(parcial);
    comprobarEntradas();
    medir("huellaFinal");
    const resultado = { video, videoSHA256, baseSHA256, planSHA256, tramoSHA256, ventana: plan.ventana, paquetes,
      decodificados: { total: base.total, exterioresIdenticos: paquetes.copiados, interioresIdenticosAlTramo: tramo.total,
        distintosDeLaBase: distintos }, testigos, margenes, avisos, segundos,
      pendiente: "Revisa la animación con sonido y ambos bordes. Los testigos no descartan cambios entre muestras ni prueban su procedencia." };
    writeFileSync(informe, json(resultado), { flag: "wx" });
    registrado = true;
    await publicarLocal(parcial, video, videoSHA256);
    console.log(json(resultado));
    if (avisos.length) process.exitCode = 2;
  } catch (e) {
    if (registrado) rmSync(informe, { force: true });
    throw e;
  } finally {
    rmSync(tmp, { recursive: true, force: true });
    try { rmdirSync(dir); } catch { /* La carpeta con resultados se conserva. */ }
  }
}
main().catch(e => {
  console.error(json({ error: e.message, testigos: e.pruebas, margenes: e.margenes, avisos: e.avisos, sugerencia: e.sugerencia,
    accion: "No entregues. Ante incompatibilidad o cambios compartidos sin aislar, exporta completo desde el editable. Si falta material, pide la cámara o la fuente original y el intervalo necesario." }));
  process.exitCode = 1;
});
