// Creador de stickers con sonido — motor multimedia.
// Copyright (c) 2026 dev.luna.pe (https://dev.luna.pe). Todos los derechos reservados. Licencia doble: ver LICENSE.md.
// Todo ocurre en el navegador: captura de cuadros, WebP animado, recorte de audio y Ogg/Opus.
(() => {
  const Creador = (window.Creador = window.Creador || {});
  const te = new TextEncoder();

  const LIMITS = {
    side: 512,             // WhatsApp exige stickers de 512 × 512
    maxBytes: 1000000,     // peso máximo del sticker
    maxSeconds: 10,        // duración máxima del tramo
    sampleRate: 48000,     // Opus trabaja a 48 kHz
  };
  Creador.LIMITS = LIMITS;

  // ------------------------------------------------------------------ bytes
  const join = (parts) => {
    let n = 0;
    for (const p of parts) n += p.length;
    const out = new Uint8Array(n);
    let at = 0;
    for (const p of parts) { out.set(p, at); at += p.length; }
    return out;
  };
  const le24 = (v) => [v & 0xff, (v >> 8) & 0xff, (v >> 16) & 0xff];
  const tag = (bytes, at) => String.fromCharCode(bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]);

  function riff(fourcc, payload) {
    const pad = payload.length & 1;
    const out = new Uint8Array(8 + payload.length + pad);
    out.set(te.encode(fourcc), 0);
    new DataView(out.buffer).setUint32(4, payload.length, true);
    out.set(payload, 8);
    return out;
  }

  function webpChunks(bytes) {
    if (tag(bytes, 0) !== "RIFF" || tag(bytes, 8) !== "WEBP") throw new Error("El navegador no devolvió un WebP válido");
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const list = [];
    for (let at = 12; at + 8 <= bytes.length;) {
      const size = dv.getUint32(at + 4, true);
      list.push({ fourcc: tag(bytes, at), body: bytes.subarray(at + 8, at + 8 + size) });
      at += 8 + size + (size & 1);
    }
    return list;
  }

  async function sha256(bytes, asBase64 = true) {
    const h = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    if (!asBase64) return h;
    let s = "";
    for (const b of h) s += String.fromCharCode(b);
    return btoa(s);
  }
  Creador.sha256 = sha256;

  // ------------------------------------------------------------------ lectura de archivos
  const kindOf = (file) => {
    const t = (file.type || "").toLowerCase();
    const n = file.name.toLowerCase();
    if (t === "image/gif" || n.endsWith(".gif")) return "anim";
    if (t.startsWith("video/") || /\.(mp4|mov|webm|mkv|m4v)$/.test(n)) return "video";
    if (t.startsWith("image/")) return "image";
    if (t.startsWith("audio/")) return "audio";
    return "video";
  };
  Creador.kindOf = kindOf;

  function openVideo(file) {
    return new Promise((resolve, reject) => {
      const v = document.createElement("video");
      v.muted = true;
      v.playsInline = true;
      v.preload = "auto";
      v.onloadeddata = () => resolve(v);
      v.onerror = () => reject(new Error("Chrome no puede leer este video"));
      v.src = URL.createObjectURL(file);
    });
  }
  const seek = (v, t) => new Promise((resolve) => {
    v.addEventListener("seeked", () => resolve(), { once: true });
    v.currentTime = Math.max(0, Math.min(t, v.duration - 0.001));
  });

  async function openAnimation(file) {
    if (typeof ImageDecoder === "undefined") throw new Error("Este navegador no puede leer animaciones (falta ImageDecoder)");
    const type = file.type || "image/gif";
    const dec = new ImageDecoder({ data: await file.arrayBuffer(), type });
    await dec.tracks.ready;
    const count = dec.tracks.selectedTrack.frameCount;
    return { dec, count };
  }

  // Información básica de lo que eligió la persona.
  Creador.probe = async function (file) {
    const kind = kindOf(file);
    if (kind === "video") {
      const v = await openVideo(file);
      const info = { kind, duration: v.duration, width: v.videoWidth, height: v.videoHeight };
      URL.revokeObjectURL(v.src);
      return info;
    }
    if (kind === "anim") {
      const { dec, count } = await openAnimation(file);
      let ms = 0, w = 0, h = 0;
      for (let i = 0; i < count; i++) {
        const { image } = await dec.decode({ frameIndex: i });
        ms += (image.duration || 100000) / 1000;
        w = image.displayWidth; h = image.displayHeight;
        image.close();
      }
      dec.close();
      if (count < 2) return { kind: "image", duration: 0, width: w, height: h };
      return { kind, duration: ms / 1000, frames: count, width: w, height: h };
    }
    if (kind === "image") {
      const bmp = await createImageBitmap(file);
      const info = { kind, duration: 0, width: bmp.width, height: bmp.height };
      bmp.close();
      return info;
    }
    throw new Error("Formato no reconocido");
  };

  // ------------------------------------------------------------------ composición de cada cuadro
  // style = { zoom, panX, panY, shape, outline, outlineColor, filter, brightness, contrast, saturate, layers: [...] }
  const FONTS = {
    meme: 'Impact, "Arial Black", "Helvetica Neue", sans-serif',
    redonda: '"Arial Rounded MT Bold", "Nunito", "Varela Round", system-ui, sans-serif',
    mano: '"Marker Felt", "Comic Sans MS", "Chalkboard SE", cursive',
    elegante: 'Georgia, "Times New Roman", serif',
    maquina: '"Courier New", Courier, monospace',
    moderna: 'system-ui, "Segoe UI", Roboto, sans-serif',
  };
  const EMOJI_FONT = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  const FILTERS = {
    none: "", bw: "grayscale(1) contrast(1.08)", vintage: "sepia(.55) contrast(1.05) saturate(.85)",
    vivid: "saturate(1.65) contrast(1.12)", cold: "hue-rotate(-14deg) saturate(1.15) brightness(1.04)", warm: "sepia(.28) saturate(1.35)",
  };
  Creador.FONTS = FONTS;
  Creador.FILTERS = FILTERS;

  function shapePath(g, shape, S, inset) {
    const w = S - inset * 2;
    const P = (x, y) => [inset + x * w, inset + y * w];
    g.beginPath();
    if (shape === "circle") g.arc(S / 2, S / 2, w / 2, 0, Math.PI * 2);
    else if (shape === "rounded") g.roundRect(inset, inset, w, w, w * 0.2);
    else if (shape === "heart") {
      g.moveTo(...P(0.5, 0.93));
      g.bezierCurveTo(...P(0.1, 0.67), ...P(-0.02, 0.38), ...P(0.2, 0.16));
      g.bezierCurveTo(...P(0.36, 0.02), ...P(0.5, 0.12), ...P(0.5, 0.27));
      g.bezierCurveTo(...P(0.5, 0.12), ...P(0.64, 0.02), ...P(0.8, 0.16));
      g.bezierCurveTo(...P(1.02, 0.38), ...P(0.9, 0.67), ...P(0.5, 0.93));
    } else if (shape === "star") {
      for (let i = 0; i < 10; i++) {
        const r = (i % 2 ? 0.23 : 0.5) * w, ang = -Math.PI / 2 + (i * Math.PI) / 5;
        const x = S / 2 + Math.cos(ang) * r, y = S / 2 + 0.03 * w + Math.sin(ang) * r;
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
    } else g.rect(inset, inset, w, w);
    g.closePath();
  }

  function filterOf(st) {
    const parts = [FILTERS[st.filter || "none"] || ""];
    if (st.brightness != null && st.brightness !== 1) parts.push(`brightness(${st.brightness})`);
    if (st.contrast != null && st.contrast !== 1) parts.push(`contrast(${st.contrast})`);
    if (st.saturate != null && st.saturate !== 1) parts.push(`saturate(${st.saturate})`);
    return parts.join(" ").trim() || "none";
  }

  function drawLayer(g, L, S) {
    let size = (L.size / 100) * S;
    g.save();
    g.translate(L.x * S, L.y * S);
    g.rotate(((L.rot || 0) * Math.PI) / 180);
    g.textAlign = "center";
    g.textBaseline = "middle";
    if (L.type === "emoji") {
      g.font = `${size}px ${EMOJI_FONT}`;
      g.fillText(L.text, 0, size * 0.05);
    } else {
      const lines = String(L.text || "").split("\n");
      const fontAt = (px) => `${L.bold === false ? 500 : 800} ${px}px ${FONTS[L.font] || FONTS.meme}`;
      g.font = fontAt(size);
      // Si una línea no cabe en el sticker, se achica el texto (nunca se sale por los lados).
      const widest = Math.max(...lines.map((t) => g.measureText(t).width), 1);
      if (widest > S * 0.94) { size = (size * S * 0.94) / widest; g.font = fontAt(size); }
      const lh = size * 1.12, y0 = -((lines.length - 1) * lh) / 2;
      // Sombra nítida (sin mucho difuminado): se ve igual y pesa mucho menos en el sticker.
      if (L.shadow) { g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = size * 0.03; g.shadowOffsetX = size * 0.04; g.shadowOffsetY = size * 0.06; }
      if (L.stroke > 0) {
        g.lineJoin = "round"; g.miterLimit = 2;
        g.lineWidth = (size * L.stroke) / 100 * 2;
        g.strokeStyle = L.strokeColor || "#000";
        lines.forEach((t, i) => g.strokeText(t, 0, y0 + i * lh));
        g.shadowColor = "transparent";
      }
      g.fillStyle = L.color || "#fff";
      lines.forEach((t, i) => g.fillText(t, 0, y0 + i * lh));
    }
    g.restore();
  }

  // Dibuja un cuadro del sticker: encuadre + zoom, forma, filtros, borde blanco y capas de texto/emoji.
  function compose(source, sw, sh, fit, S = LIMITS.side, st = {}) {
    const pad = st.outline ? Math.round((S * st.outline) / 100) : 0;
    const inner = S - pad * 2;
    const pic = new OffscreenCanvas(S, S);
    const g = pic.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.save();
    const shaped = st.shape && st.shape !== "none";
    if (shaped) { shapePath(g, st.shape, S, pad); g.clip(); }
    else if (pad) { g.beginPath(); g.rect(pad, pad, inner, inner); g.clip(); }
    g.filter = filterOf(st);
    const base = fit === "cover" || shaped ? Math.max(inner / sw, inner / sh) : Math.min(inner / sw, inner / sh);
    const k = base * (st.zoom || 1);
    const w = sw * k, h = sh * k;
    g.drawImage(source, (S - w) / 2 + ((st.panX || 0) * inner) / 2, (S - h) / 2 + ((st.panY || 0) * inner) / 2, w, h);
    g.restore();
    let out = pic;
    if (pad) {
      // Borde tipo sticker de papel: la silueta engordada en todas direcciones, pintada de blanco.
      out = new OffscreenCanvas(S, S);
      const o = out.getContext("2d");
      for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; o.drawImage(pic, Math.cos(a) * pad, Math.sin(a) * pad); }
      o.globalCompositeOperation = "source-in";
      o.fillStyle = st.outlineColor || "#ffffff";
      o.fillRect(0, 0, S, S);
      o.globalCompositeOperation = "source-over";
      o.drawImage(pic, 0, 0);
    }
    const og = out.getContext("2d");
    for (const L of st.layers || []) drawLayer(og, L, S);
    return out;
  }
  Creador.compose = compose;

  function paint(source, sw, sh, fit, S = LIMITS.side, style) {
    return compose(source, sw, sh, fit, S, style).transferToImageBitmap();
  }

  // Al revés o ida y vuelta (la ida y vuelta toma un cuadro de cada dos para no duplicar la duración).
  function applyMotion(frames, motion) {
    if (motion === "reverse") return frames.slice().reverse();
    if (motion === "boomerang" && frames.length > 3) {
      const half = frames.filter((_, i) => i % 2 === 0);
      return half.concat(half.slice(1, -1).reverse());
    }
    return frames;
  }

  // Devuelve [{ bmp, ms }] con la animación tal cual (sin ajustar al audio).
  async function grabFrames({ file, kind, start = 0, end = 0, fps, fit, side, style, speed = 1, signal, onProgress }) {
    if (kind === "image") {
      const src = await createImageBitmap(file);
      const bmp = paint(src, src.width, src.height, fit, side, style);
      src.close();
      return [{ bmp, ms: 1000 }];
    }
    if (kind === "anim") {
      const { dec, count } = await openAnimation(file);
      const out = [];
      for (let i = 0; i < count; i++) {
        if (signal && signal.aborted) throw new DOMException("Cancelado", "AbortError");
        const { image } = await dec.decode({ frameIndex: i });
        out.push({ bmp: paint(image, image.displayWidth, image.displayHeight, fit, side, style), ms: Math.max(20, (image.duration || 100000) / 1000 / speed) });
        image.close();
        onProgress && onProgress((i + 1) / count);
      }
      dec.close();
      return out;
    }
    const v = await openVideo(file);
    try {
      const step = speed / fps; // segundos de video entre cuadros
      const n = Math.max(1, Math.round((end - start) / step));
      const out = [];
      const grab = () => out.push({ bmp: paint(v, v.videoWidth, v.videoHeight, fit, side, style), ms: 1000 / fps });
      if (typeof v.requestVideoFrameCallback === "function") {
        // Reproduce el tramo (sin sonido) y toma el cuadro visible en cada instante: mucho más rápido que saltar.
        await seek(v, start);
        v.playbackRate = Math.min(4, Math.max(0.25, speed));
        await new Promise((resolve, reject) => {
          let next = 0;
          const stopAt = () => { v.pause(); resolve(); };
          const onFrame = (_, meta) => {
            if (signal && signal.aborted) { v.pause(); reject(new DOMException("Cancelado", "AbortError")); return; }
            const t = meta.mediaTime;
            while (next < n && t + step / 2 >= start + next * step) {
              grab(); next++;
              onProgress && onProgress(next / n);
            }
            if (next >= n || v.ended) stopAt();
            else v.requestVideoFrameCallback(onFrame);
          };
          v.requestVideoFrameCallback(onFrame);
          v.onended = stopAt;
          v.play().catch(reject);
        });
        // Si el reproductor se saltó cuadros al final, se completa con el último.
        while (out.length < n && out.length) out.push({ bmp: out[out.length - 1].bmp, ms: 1000 / fps });
        return out;
      }
      for (let i = 0; i < n; i++) {
        if (signal && signal.aborted) throw new DOMException("Cancelado", "AbortError");
        await seek(v, start + i * step);
        grab();
        onProgress && onProgress((i + 1) / n);
      }
      return out;
    } finally {
      v.pause();
      URL.revokeObjectURL(v.src);
      v.removeAttribute("src");
    }
  }

  // Ajusta la animación a la duración del audio: repetir o quedarse en el último cuadro.
  function fitTimeline(frames, targetMs, mode) {
    const total = frames.reduce((s, f) => s + f.ms, 0);
    const out = [];
    let t = 0;
    if (frames.length === 1) return [{ bmp: frames[0].bmp, ms: Math.max(100, Math.round(targetMs)) }];
    if (mode === "once") {
      // Cada uno dura lo suyo: la animación se muestra una vez (se corta solo si es más larga que el audio).
      for (const f of frames) { if (t >= targetMs - 1) break; const ms = Math.min(f.ms, targetMs - t); out.push({ bmp: f.bmp, ms }); t += ms; }
      return out;
    }
    for (let i = 0; t < targetMs - 1; i++) {
      if (i >= frames.length && mode === "hold") {
        out[out.length - 1].ms += targetMs - t;
        break;
      }
      const f = frames[i % frames.length];
      const ms = Math.min(f.ms, targetMs - t);
      out.push({ bmp: f.bmp, ms });
      t += ms;
      if (total <= 0) break;
    }
    return out;
  }

  // ------------------------------------------------------------------ WebP animado
  // Codifica cada cuadro con el codificador WebP de Chrome y los une en un contenedor animado.
  async function encodeStill(bmp, quality) {
    const c = new OffscreenCanvas(bmp.width, bmp.height);
    c.getContext("2d").drawImage(bmp, 0, 0);
    const blob = await c.convertToBlob({ type: "image/webp", quality });
    const parts = webpChunks(new Uint8Array(await blob.arrayBuffer()));
    const keep = parts.filter((p) => p.fourcc === "ALPH" || p.fourcc === "VP8 " || p.fourcc === "VP8L");
    if (!keep.some((p) => p.fourcc !== "ALPH")) throw new Error("Chrome no pudo codificar el cuadro como WebP");
    return join(keep.map((p) => riff(p.fourcc, p.body)));
  }

  function stickerExif(meta) {
    const json = te.encode(JSON.stringify(meta));
    // TIFF little-endian con una sola etiqueta (0x5741) que guarda el JSON de WhatsApp.
    const head = new Uint8Array([0x49, 0x49, 0x2a, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00,
      0, 0, 0, 0, 0x16, 0x00, 0x00, 0x00]);
    new DataView(head.buffer).setUint32(14, json.length, true);
    return join([head, json]);
  }

  function packWebp(frames, exif, S = LIMITS.side) {
    const flags = 0x10 | 0x02 | (exif ? 0x08 : 0); // alfa + animación (+ EXIF)
    const vp8x = new Uint8Array([flags, 0, 0, 0, ...le24(S - 1), ...le24(S - 1)]);
    const anim = new Uint8Array([0, 0, 0, 0, 0, 0]); // fondo transparente, repetición infinita
    const body = [te.encode("WEBP"), riff("VP8X", vp8x), riff("ANIM", anim)];
    let clock = 0; // redondeo acumulado: la suma de duraciones coincide con el audio
    for (const f of frames) {
      const ms = Math.max(1, Math.round(clock + f.ms) - Math.round(clock));
      clock += f.ms;
      const head = new Uint8Array([...le24(0), ...le24(0), ...le24(S - 1), ...le24(S - 1), ...le24(ms), 0x02]);
      body.push(riff("ANMF", join([head, f.data])));
    }
    if (exif) body.push(riff("EXIF", exif));
    const inner = join(body);
    const out = new Uint8Array(8 + inner.length);
    out.set(te.encode("RIFF"), 0);
    new DataView(out.buffer).setUint32(4, inner.length, true);
    out.set(inner, 8);
    return out;
  }

  // Sticker fijo (sin animación): un solo cuadro con sus metadatos.
  function packStill(data, exif, S = LIMITS.side) {
    const hasAlpha = tag(data, 0) === "ALPH";
    const vp8x = new Uint8Array([(hasAlpha ? 0x10 : 0) | (exif ? 0x08 : 0), 0, 0, 0, ...le24(S - 1), ...le24(S - 1)]);
    const inner = join([te.encode("WEBP"), riff("VP8X", vp8x), data, exif ? riff("EXIF", exif) : new Uint8Array(0)]);
    const out = new Uint8Array(8 + inner.length);
    out.set(te.encode("RIFF"), 0);
    new DataView(out.buffer).setUint32(4, inner.length, true);
    out.set(inner, 8);
    return out;
  }

  // Une cuadros consecutivos idénticos para ahorrar peso.
  function mergeRepeats(list) {
    const out = [];
    for (const f of list) {
      const last = out[out.length - 1];
      if (last && last.data === f.data) last.ms += f.ms;
      else out.push({ ...f });
    }
    return out;
  }

  // Busca la mejor calidad que entra en el límite. Primero estima con una muestra de cuadros
  // (rápido) y luego codifica todo una sola vez; si no entra, baja calidad o cuadros por segundo.
  const QUALITIES = [0.82, 0.68, 0.55, 0.42, 0.3, 0.2, 0.12];
  async function encodeSticker(timeline, { meta, side = LIMITS.side, still = false, signal, onProgress }) {
    const exif = stickerExif(meta);
    if (still) {
      for (const q of QUALITIES) {
        const bytes = packStill(await encodeStill(timeline[0].bmp, q), exif, side);
        if (bytes.length <= LIMITS.maxBytes) return { bytes, quality: q, frames: 1 };
      }
      throw new Error("La imagen supera 1 MB incluso con la calidad mínima.");
    }
    const budget = LIMITS.maxBytes - exif.length - 2000;
    let tl = timeline;
    for (let round = 0; round < 4; round++) {
      const unique = [...new Set(tl.map((f) => f.bmp))];
      const sample = unique.filter((_, i) => i % Math.max(1, Math.floor(unique.length / 6)) === 0).slice(0, 8);
      let start = QUALITIES.length;
      for (let i = 0; i < QUALITIES.length; i++) {
        if (signal && signal.aborted) throw new DOMException("Cancelado", "AbortError");
        onProgress && onProgress("Calculando el peso…", 0);
        let bytes = 0;
        for (const bmp of sample) bytes += (await encodeStill(bmp, QUALITIES[i])).length + 32;
        if ((bytes / sample.length) * unique.length <= budget * 0.95) { start = i; break; }
      }
      for (let i = start; i < QUALITIES.length; i++) {
        const q = QUALITIES[i];
        const cache = new Map();
        let n = 0;
        for (const bmp of unique) {
          if (signal && signal.aborted) throw new DOMException("Cancelado", "AbortError");
          cache.set(bmp, await encodeStill(bmp, q));
          onProgress && onProgress(`Codificando (calidad ${Math.round(q * 100)})…`, ++n / unique.length);
        }
        const list = tl.map((f) => ({ data: cache.get(f.bmp), ms: f.ms }));
        const bytes = packWebp(mergeRepeats(list), exif, side);
        if (bytes.length <= LIMITS.maxBytes) return { bytes, quality: q, frames: list.length };
      }
      // Ni con la calidad mínima: un cuadro de cada dos, con el doble de duración.
      if (tl.length < 4) break;
      const thin = [];
      for (let i = 0; i < tl.length; i += 2) thin.push({ bmp: tl[i].bmp, ms: tl[i].ms + (tl[i + 1] ? tl[i + 1].ms : 0) });
      tl = thin;
    }
    throw new Error("El sticker supera 1 MB incluso con la calidad mínima. Acorta el tramo o usa algo más simple.");
  }

  // ------------------------------------------------------------------ audio
  Creador.decodeAudio = async function (file) {
    const ctx = new AudioContext();
    try {
      return await ctx.decodeAudioData(await file.arrayBuffer());
    } catch (e) {
      throw new Error("No se pudo leer el sonido de " + file.name);
    } finally {
      ctx.close();
    }
  };

  Creador.peaks = function (buf, n = 600) {
    const ch = buf.getChannelData(0);
    const size = Math.max(1, Math.floor(ch.length / n));
    const out = new Float32Array(n);
    let max = 0;
    for (let i = 0; i < n; i++) {
      let p = 0;
      for (let j = i * size, e = Math.min(ch.length, j + size); j < e; j++) { const a = Math.abs(ch[j]); if (a > p) p = a; }
      out[i] = p;
      if (p > max) max = p;
    }
    return { values: out, max: max || 1 };
  };

  // seconds = tramo del original; con rate ≠ 1 el resultado dura seconds / rate (y cambia el tono).
  async function clipMono(buf, start, seconds, { rate = 1, volume = 1, fadeIn = 0, fadeOut = 0 } = {}) {
    const sr = LIMITS.sampleRate;
    const outSec = seconds / rate;
    const len = Math.max(1, Math.round(outSec * sr));
    const ctx = new OfflineAudioContext(1, len, sr);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const gain = ctx.createGain();
    const gv = gain.gain;
    gv.setValueAtTime(fadeIn > 0 ? 0 : volume, 0);
    if (fadeIn > 0) gv.linearRampToValueAtTime(volume, Math.min(outSec, fadeIn));
    if (fadeOut > 0) { gv.setValueAtTime(volume, Math.max(fadeIn, outSec - fadeOut)); gv.linearRampToValueAtTime(0, outSec); }
    src.connect(gain).connect(ctx.destination);
    src.start(0, start, seconds);
    const out = await ctx.startRendering();
    return out.getChannelData(0);
  }

  async function opusPackets(pcm, bitrate) {
    if (typeof AudioEncoder === "undefined") throw new Error("Este navegador no puede codificar Opus (falta WebCodecs). Actualiza Chrome.");
    const sr = LIMITS.sampleRate;
    const packets = [];
    let failure = null;
    const encoder = new AudioEncoder({
      output: (chunk) => { const b = new Uint8Array(chunk.byteLength); chunk.copyTo(b); packets.push(b); },
      error: (e) => { failure = e; },
    });
    encoder.configure({ codec: "opus", sampleRate: sr, numberOfChannels: 1, bitrate });
    const BLOCK = sr; // un segundo por bloque
    for (let i = 0; i < pcm.length; i += BLOCK) {
      const part = pcm.slice(i, Math.min(pcm.length, i + BLOCK));
      const data = new AudioData({ format: "f32-planar", sampleRate: sr, numberOfChannels: 1, numberOfFrames: part.length, timestamp: Math.round((i / sr) * 1e6), data: part });
      encoder.encode(data);
      data.close();
    }
    await encoder.flush();
    encoder.close();
    if (failure) throw failure;
    return packets;
  }

  // Contenedor Ogg (RFC 3533) con cabeceras Opus (RFC 7845).
  const OGG_CRC = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let r = i << 24;
      for (let k = 0; k < 8; k++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1;
      t[i] = r >>> 0;
    }
    return t;
  })();
  function oggCrc(bytes) {
    let c = 0;
    for (let i = 0; i < bytes.length; i++) c = ((c << 8) ^ OGG_CRC[((c >>> 24) ^ bytes[i]) & 0xff]) >>> 0;
    return c;
  }
  function oggPage(packets, { serial, seq, granule, flags }) {
    const lacing = [];
    for (const p of packets) {
      let n = p.length;
      while (n >= 255) { lacing.push(255); n -= 255; }
      lacing.push(n);
    }
    const head = new Uint8Array(27 + lacing.length);
    const dv = new DataView(head.buffer);
    head.set(te.encode("OggS"), 0);
    head[5] = flags;
    dv.setBigUint64(6, BigInt(granule), true);
    dv.setUint32(14, serial, true);
    dv.setUint32(18, seq, true);
    head[26] = lacing.length;
    head.set(lacing, 27);
    const page = join([head, ...packets]);
    new DataView(page.buffer).setUint32(22, oggCrc(page), true);
    return page;
  }
  function muxOgg(packets, samples) {
    const PRESKIP = 312;
    const FRAME = 960; // 20 ms a 48 kHz
    const serial = (Math.random() * 0xffffffff) >>> 0;
    const opusHead = new Uint8Array(19);
    opusHead.set(te.encode("OpusHead"), 0);
    const hv = new DataView(opusHead.buffer);
    opusHead[8] = 1; opusHead[9] = 1;
    hv.setUint16(10, PRESKIP, true);
    hv.setUint32(12, LIMITS.sampleRate, true);
    const vendor = te.encode("Creador de stickers con sonido");
    const opusTags = join([te.encode("OpusTags"), new Uint8Array(new Uint32Array([vendor.length]).buffer), vendor, new Uint8Array(4)]);

    const pages = [oggPage([opusHead], { serial, seq: 0, granule: 0, flags: 0x02 }), oggPage([opusTags], { serial, seq: 1, granule: 0, flags: 0 })];
    let seq = 2, done = 0, batch = [], laces = 0;
    const flush = (last) => {
      const granule = last ? PRESKIP + samples : PRESKIP + Math.min(samples, done * FRAME);
      pages.push(oggPage(batch, { serial, seq: seq++, granule, flags: last ? 0x04 : 0 }));
      batch = []; laces = 0;
    };
    packets.forEach((p, i) => {
      const need = Math.floor(p.length / 255) + 1;
      if (laces + need > 255 || batch.length >= 50) flush(false);
      batch.push(p); laces += need; done++;
      if (i === packets.length - 1) flush(true);
    });
    return join(pages);
  }

  async function encodeAudio(buf, start, seconds, fx = {}, bitrate = 48000) {
    const pcm = await clipMono(buf, start, seconds, fx);
    const packets = await opusPackets(pcm, bitrate);
    if (!packets.length) throw new Error("El audio quedó vacío");
    return { bytes: muxOgg(packets, pcm.length), seconds: pcm.length / LIMITS.sampleRate, kbps: bitrate / 1000 };
  }

  // ------------------------------------------------------------------ metadatos (paquete y autor)
  async function makeMeta(pack = "", author = "") {
    pack = String(pack).trim().slice(0, 128);
    author = String(author).trim().slice(0, 128);
    const id = (await sha256(te.encode("creador|" + pack + "|" + author))).replace(/[^a-zA-Z0-9]/g, "").slice(0, 32);
    const meta = { "sticker-pack-id": id, emojis: ["🔊"] };
    if (pack) meta["sticker-pack-name"] = pack;
    if (author) meta["sticker-pack-publisher"] = author;
    return meta;
  }

  // Cambia paquete y autor de un sticker ya creado, sin volver a codificar la imagen.
  Creador.retag = async function (blob, pack, author) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const parts = webpChunks(bytes).filter((c) => c.fourcc !== "EXIF");
    const vp8x = parts.find((c) => c.fourcc === "VP8X");
    if (vp8x) { const d = new Uint8Array(vp8x.body); d[0] |= 0x08; vp8x.body = d; }
    const exif = stickerExif(await makeMeta(pack, author));
    const inner = join([te.encode("WEBP"), ...parts.map((c) => riff(c.fourcc, c.body)), riff("EXIF", exif)]);
    const out = new Uint8Array(8 + inner.length);
    out.set(te.encode("RIFF"), 0);
    new DataView(out.buffer).setUint32(4, inner.length, true);
    out.set(inner, 8);
    return new Blob([out], { type: "image/webp" });
  };

  // ------------------------------------------------------------------ stickers con sonido hechos en el iPhone
  // La app Sticker Sound Studio para iPhone guarda el audio (AAC) dentro del WebP, en un bloque "SSAU".
  // Aquí se separa: el WebP queda limpio y el audio se pasa a Opus, como espera WhatsApp.
  Creador.importSoundSticker = async function (file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let parts;
    try { parts = webpChunks(bytes); } catch (e) { return null; }
    const sound = parts.find((c) => c.fourcc === "SSAU");
    if (!sound) return null;
    const keep = parts.filter((c) => c.fourcc !== "SSAU");
    const inner = join([te.encode("WEBP"), ...keep.map((c) => riff(c.fourcc, c.body))]);
    const out = new Uint8Array(8 + inner.length);
    out.set(te.encode("RIFF"), 0);
    new DataView(out.buffer).setUint32(4, inner.length, true);
    out.set(inner, 8);
    const buffer = await Creador.decodeAudio(new File([sound.body], "sonido.m4a", { type: "audio/mp4" }));
    const audio = await encodeAudio(buffer, 0, Math.min(LIMITS.maxSeconds, buffer.duration));
    return {
      webp: new Blob([out], { type: "image/webp" }),
      ogg: new Blob([audio.bytes], { type: "audio/ogg; codecs=opus" }),
      seconds: audio.seconds, animated: keep.some((c) => c.fourcc === "ANIM"), side: 512,
      fps: null, pack: "", author: "", quality: null, frames: null, ms: 0, imported: true,
    };
  };

  // ------------------------------------------------------------------ estimación de pesos
  // Toma unos pocos cuadros de muestra, los codifica en cada resolución con calidad alta y mínima,
  // y calcula cuánto pesaría cada combinación de resolución × fps. Es rápido porque no captura todo.
  Creador.SIDES = [512, 448, 384, 320, 256];
  Creador.FPS = [10, 12, 15, 20, 25, 30];
  const HI = 0.82, LO = 0.12;
  Creador.estimate = async function ({ visual, fit, style = {}, audioSeconds, loop, signal, onProgress = () => {} }) {
    const t0 = performance.now();
    const samples = [];
    const SAMPLES = 6;
    if (visual.kind === "image") {
      const src = await createImageBitmap(visual.file);
      samples.push(paint(src, src.width, src.height, fit, 512, style));
      src.close();
    } else if (visual.kind === "anim") {
      const { dec, count } = await openAnimation(visual.file);
      for (let i = 0; i < SAMPLES; i++) {
        const { image } = await dec.decode({ frameIndex: Math.min(count - 1, Math.floor((i + 0.5) * count / SAMPLES)) });
        samples.push(paint(image, image.displayWidth, image.displayHeight, fit, 512, style));
        image.close();
      }
      dec.close();
    } else {
      const v = await openVideo(visual.file);
      try {
        for (let i = 0; i < SAMPLES; i++) {
          if (signal && signal.aborted) throw new DOMException("Cancelado", "AbortError");
          await seek(v, visual.start + (i + 0.5) * (visual.end - visual.start) / SAMPLES);
          samples.push(paint(v, v.videoWidth, v.videoHeight, fit, 512, style));
          onProgress("Tomando muestras…", (i + 1) / SAMPLES * 0.4);
        }
      } finally { URL.revokeObjectURL(v.src); v.removeAttribute("src"); }
    }
    const per = {};
    let done = 0;
    for (const side of Creador.SIDES) {
      let hi = 0, lo = 0;
      for (const bmp of samples) {
        if (signal && signal.aborted) throw new DOMException("Cancelado", "AbortError");
        const c = new OffscreenCanvas(side, side);
        c.getContext("2d").drawImage(bmp, 0, 0, side, side);
        const small = c.transferToImageBitmap();
        hi += (await encodeStill(small, HI)).length + 32;
        lo += (await encodeStill(small, LO)).length + 32;
        small.close();
      }
      per[side] = { hi: hi / samples.length, lo: lo / samples.length };
      onProgress("Calculando pesos…", 0.4 + (++done / Creador.SIDES.length) * 0.6);
    }
    samples.forEach((b) => b.close());

    // Cuántos cuadros tendrá el sticker con cada fps (contando repeticiones al ajustarse al audio).
    const clip = (visual.kind === "video" ? visual.end - visual.start : visual.duration || 0) / (visual.speed || 1);
    const audioMs = audioSeconds * 1000;
    const framesFor = (fps) => {
      if (visual.kind === "image") return 1;
      const n = visual.kind === "anim" ? visual.frames : Math.max(1, Math.round(clip * fps));
      const clipMs = clip * 1000;
      if (loop === "loop" && clipMs > 0 && audioMs > clipMs) return Math.ceil(n * audioMs / clipMs);
      if (clipMs > audioMs && clipMs > 0) return Math.ceil(n * audioMs / clipMs);
      return n;
    };
    const fpsList = visual.kind === "video" ? Creador.FPS : [null];
    const cells = [];
    const room = LIMITS.maxBytes * 0.94;
    for (const side of Creador.SIDES) for (const fps of fpsList) {
      const n = framesFor(fps || 15);
      const est = per[side].hi * n + 600, estMin = per[side].lo * n + 600;
      cells.push({ side, fps, est, estMin, state: est <= room ? "ok" : estMin <= room ? "low" : "no" });
    }
    // Recomendada: la más nítida y fluida que cabe sin bajar calidad (o, si ninguna, bajándola).
    const score = (c) => c.side * 1000 + (c.fps || 0) * (c.fps && c.fps <= 20 ? 3 : 1);
    const pick = (st) => cells.filter((c) => c.state === st).sort((a, b) => score(b) - score(a))[0];
    const best = pick("ok") || pick("low") || null;
    return { cells, best, fpsList, ms: Math.round(performance.now() - t0) };
  };

  // ------------------------------------------------------------------ todo junto
  // visual: { file, kind, start, end }   audio: { buffer, start, seconds }
  // visual: { file, kind, start, end, speed, motion }   audio: { buffer, start, seconds, rate, volume, fadeIn, fadeOut }
  Creador.build = async function ({ visual, audio, fit = "contain", loop = "loop", fps = 15, side = LIMITS.side, style = {}, delayMs = 0, still = false, pack = "", author = "", signal, onProgress = () => {} }) {
    const t0 = performance.now();
    onProgress("Leyendo cuadros…", 0);
    const raw = await grabFrames({ ...visual, fps, fit, side, style, signal, onProgress: (f) => onProgress("Leyendo cuadros…", f * 0.3) });
    const frames = applyMotion(raw, visual.motion);
    try {
      // Sin sonido: la animación dura lo suyo y una imagen queda fija.
      let sound = null;
      if (audio) {
        onProgress("Preparando el audio…", 0.3);
        sound = await encodeAudio(audio.buffer, audio.start, audio.seconds, { rate: audio.rate || 1, volume: audio.volume ?? 1, fadeIn: audio.fadeIn || 0, fadeOut: audio.fadeOut || 0 });
      }
      if (!audio && visual.kind === "image") still = true;
      const animMs = frames.reduce((s, f) => s + f.ms, 0);
      const timeline = sound ? fitTimeline(frames, sound.seconds * 1000, visual.kind === "image" ? "loop" : loop) : frames;
      if (delayMs > 0 && timeline.length > 1) timeline[0] = { ...timeline[0], ms: timeline[0].ms + delayMs };
      const meta = await makeMeta(pack, author);
      const sticker = await encodeSticker(timeline, { meta, side, still: still && visual.kind === "image", signal, onProgress: (txt, f) => onProgress(txt, 0.35 + f * 0.6) });
      onProgress("Listo", 1);
      return {
        webp: new Blob([sticker.bytes], { type: "image/webp" }),
        ogg: sound ? new Blob([sound.bytes], { type: "audio/ogg; codecs=opus" }) : null,
        seconds: sound ? sound.seconds : animMs / 1000,
        animated: !(still && visual.kind === "image"),
        side, fps: visual.kind === "video" ? fps : null,
        pack: pack.trim(), author: author.trim(),
        quality: sticker.quality,
        frames: sticker.frames,
        ms: Math.round(performance.now() - t0),
      };
    } finally {
      for (const bmp of new Set(raw.map((f) => f.bmp))) bmp.close();
    }
  };
})();
