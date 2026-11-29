// Creador de stickers con sonido — conexión con WhatsApp Web.
// Copyright (c) 2026 dev.luna.pe (https://dev.luna.pe). Todos los derechos reservados. Licencia doble: ver LICENSE.md.
// WhatsApp Web no tiene una API pública para esto: se usan sus módulos internos, que pueden cambiar
// con cualquier actualización. Si algo deja de existir, el error dice qué módulo falta.
(() => {
  const Creador = (window.Creador = window.Creador || {});
  const WA = (Creador.wa = {});

  function find(name) {
    if (typeof window.importNamespace === "function") {
      try { const m = window.importNamespace(name); if (m) return m; } catch (e) { /* probar require */ }
    }
    if (typeof window.require === "function") {
      try { const m = window.require(name); if (m) return m; } catch (e) { /* no está */ }
    }
    return null;
  }
  function get(name) {
    const m = find(name);
    if (!m) throw new Error(`WhatsApp Web cambió o no terminó de cargar: falta «${name}»`);
    return m;
  }
  const main = (name) => { const m = get(name); return m.default !== undefined ? m.default : m; };
  // Algunos módulos (como el diálogo de Reenviar) se cargan solo cuando se usan.
  async function load(name, ms = 15000) {
    const m = find(name);
    if (m) return m;
    if (typeof window.requireLazy !== "function") throw new Error(`No se pudo cargar «${name}»`);
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error(`Tiempo agotado cargando «${name}»`)), ms);
      window.requireLazy([name], () => { clearTimeout(t); resolve(); });
    });
    return get(name);
  }

  const chats = () => get("WAWebChatCollection").ChatCollection;
  WA.isReady = () => { try { return !!chats(); } catch (e) { return false; } };

  WA.openChat = () => {
    try {
      const C = chats();
      return (typeof C.getActive === "function" && C.getActive()) || C.find?.((c) => c.active) || null;
    } catch (e) { return null; }
  };
  WA.chatLabel = (chat) => {
    if (!chat) return "";
    try { return String(chat.formattedTitle || chat.name || chat.contact?.pushname || chat.contact?.name || "chat"); } catch (e) { return "chat"; }
  };

  // Tu propio chat ("Tú" / "Mensajes para mí"): sirve para guardar el sticker y reenviarlo.
  WA.selfChat = async () => {
    const me = get("WAWebUserPrefsMeUser");
    const C = chats();
    let wid = null;
    for (const fn of ["getMaybeMePnUser", "getMeUserOrThrow", "getMaybeMeLidUser", "getMaybeMeUser"]) {
      try {
        const w = typeof me[fn] === "function" ? me[fn]() : null;
        if (!w) continue;
        wid = wid || w;
        const chat = C.get(w) || C.get(String(w._serialized || w));
        if (chat) return chat;
      } catch (e) { /* siguiente */ }
    }
    if (!wid) throw new Error("No se pudo identificar tu número");
    const r = await get("WAWebFindChatAction").findOrCreateLatestChat(wid, "forwardSelectedModals");
    return (r && (r.chat || r)) || null;
  };

  // Los stickers con sonido aún no están activos para todas las cuentas. Esto los activa solo en esta pestaña.
  let unlocked = false;
  function unlockSoundStickers() {
    if (unlocked) return;
    const flags = ["sound_stickers_creation_enabled", "sound_stickers_consumption_enabled", "sound_stickers_audio_playing_enabled"];
    const ab = find("WAWebABProps");
    if (ab && typeof ab.getABPropConfigValue === "function") {
      const original = ab.getABPropConfigValue;
      ab.getABPropConfigValue = function (key) { return flags.includes(key) ? true : original.apply(this, arguments); };
    }
    const gate = find("WAWebSoundStickerGating");
    if (gate) for (const fn of ["isSoundStickerCreationEnabled", "isSoundStickerConsumptionEnabled", "isSoundStickerPlaybackEnabled"]) {
      if (typeof gate[fn] === "function") gate[fn] = () => true;
    }
    unlocked = true;
  }

  const toBase64 = (v) => {
    if (v == null || typeof v === "string") return v;
    const bytes = v instanceof Uint8Array ? v : new Uint8Array(v.buffer || v);
    let s = "";
    for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(s);
  };

  // Sube el audio cifrado a los servidores de WhatsApp (igual que cualquier nota de voz).
  async function uploadSound(ogg, seconds, chat) {
    const types = get("WAWebMmsMediaTypes").MEDIA_TYPES;
    let origin = 1;
    try { origin = main("WAWebMediaGetUploadOriginForChat")(chat); } catch (e) { /* valor por defecto */ }
    const silentQpl = new Proxy({}, { get: () => () => undefined });
    const req = {
      blob: ogg, type: types.AUDIO, signal: new AbortController().signal, uploadQpl: silentQpl, uploadOrigin: origin,
      fileOrigin: undefined, userUploadAttemptCount: 0, forwardedFromWeb: false, isViewOnce: false, isHdPhoto: false,
    };
    let up;
    try {
      up = await main("WAWebUploadManagerMainThread").encryptAndUpload(req, main("WAWebCreateMediaUploadMetrics")(req));
    } catch (e) {
      up = await main("WAWebUploadManager").encryptAndUpload(req);
    }
    if (!up || !up.directPath) throw new Error("La subida del audio no devolvió una ruta válida");
    const bytes = new Uint8Array(await ogg.arrayBuffer());
    const audio = {
      deprecatedMms3Url: up.url || undefined,
      directPath: up.directPath,
      mediaKey: toBase64(up.mediaKey),
      mediaKeyTimestamp: up.mediaKeyTimestamp,
      filehash: await Creador.sha256(bytes),
      encFilehash: toBase64(up.encFilehash),
      size: bytes.length,
      mimetype: "audio/ogg; codecs=opus",
      duration: Math.max(1, Math.round(seconds)), // WhatsApp espera segundos enteros
    };
    const check = find("WAWebSoundStickerUtils");
    if (check && typeof check.isCompleteStickerAudio === "function" && check.isCompleteStickerAudio(audio) === false) {
      throw new Error("WhatsApp no aceptó los datos del audio subido");
    }
    return audio;
  }

  async function waitSent(msg, ms = 30000) {
    const ACK = get("WAWebAck").ACK;
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (msg.ack >= ACK.SENT) return true;
      if (msg.ack < 0) throw new Error("El mensaje quedó con error");
      await new Promise((r) => setTimeout(r, 300));
    }
    return false;
  }

  async function openForward(msg) {
    const React = get("react");
    const modals = get("WAWebModalManager");
    const flow = await load("WAWebForwardMessageFlowLoadable");
    let model = msg;
    try { model = get("WAWebMsgCollection").MsgCollection.get(msg.id) || msg; } catch (e) { /* usar msg */ }
    const unproxy = find("WAWebStateUtils");
    const close = modals.closeModalManager || (() => modals.ModalManager.close());
    modals.ModalManager.open(
      React.createElement(flow.ForwardMessageFlowLoadable, { msgs: [unproxy ? unproxy.unproxy(model) : model], onClose: close }),
      { transition: "modal-flow" },
    );
  }

  // Mientras se envía, guarda los avisos internos de WhatsApp para poder explicar un error.
  function listenWhatsAppLog() {
    const notes = [];
    const L = find("WALogger");
    const restore = [];
    if (L) for (const lvl of ["ERROR", "WARN"]) {
      const orig = L[lvl];
      if (typeof orig !== "function") continue;
      L[lvl] = function (strings, ...vals) {
        try {
          const text = strings && strings.raw ? strings.map((t, i) => t + (i < vals.length ? String(vals[i]) : "")).join("") : String(strings);
          if (/sticker|media|upload|send|prep|audio|msg/i.test(text)) notes.push(text.slice(0, 200));
        } catch (e) { /* nunca romper el registro de WhatsApp */ }
        return orig.apply(this, arguments);
      };
      restore.push(() => { L[lvl] = orig; });
    }
    return { notes, stop: () => restore.forEach((f) => f()) };
  }

  // dest: "open" (chat abierto) | "open+forward" | "self+forward" (tu chat y luego Reenviar)
  WA.send = async function (sticker, dest = "self+forward", onStep = () => {}) {
    const log = listenWhatsAppLog();
    try {
      return await sendInner(sticker, dest, onStep);
    } catch (e) {
      const detail = log.notes.slice(-3).join(" | ");
      WA.lastError = { message: e.message, detail, at: new Date().toISOString() };
      throw new Error(e.message + (detail ? " · Detalle: " + detail : ""));
    } finally {
      log.stop();
    }
  };

  async function sendInner({ webp, ogg, seconds, side, animated }, dest, onStep) {
    onStep("Buscando el chat…");
    const chat = dest.startsWith("self") ? await WA.selfChat() : WA.openChat();
    if (!chat) throw new Error(dest.startsWith("self") ? "No se encontró tu chat propio" : "Abre primero el chat al que quieres enviarlo");
    // Sin audio se envía como sticker normal.
    let stickerAudio = null;
    if (ogg) {
      unlockSoundStickers();
      onStep("Subiendo el audio…");
      stickerAudio = await uploadSound(ogg, seconds, chat);
    }
    onStep("Enviando el sticker…");
    const media = await main("WAWebMediaOpaqueData").createFromData(webp, "image/webp");
    const Prep = main("WAWebMediaPrep");
    const prep = new Prep("sticker", Promise.resolve({
      type: "sticker", mediaBlob: media, mimetype: "image/webp", size: webp.size,
      fullWidth: side || 512, fullHeight: side || 512, isAnimated: animated !== false, emojis: stickerAudio ? ["🔊"] : [],
    }));
    const res = await prep.sendToChat({ chat, options: stickerAudio ? { stickerAudio } : {} });
    const OK = get("WAWebSendMsgResultAction").SendMsgResult.OK;
    if (!res || res.messageSendResult !== OK) throw new Error("WhatsApp no pudo enviarlo (" + (res && res.messageSendResult) + ")");
    const label = WA.chatLabel(chat);
    if (dest.endsWith("+forward") && res.msg) {
      onStep("Esperando confirmación…");
      await waitSent(res.msg);
      onStep("Abriendo Reenviar…");
      await openForward(res.msg);
      return { label, forwarded: true };
    }
    return { label, forwarded: false };
  }

  // Revisa qué piezas de WhatsApp Web están disponibles (sirve para saber por qué algo no funciona).
  WA.diagnose = () => {
    const need = ["WAWebChatCollection", "WAWebUserPrefsMeUser", "WAWebFindChatAction", "WAWebMmsMediaTypes",
      "WAWebUploadManagerMainThread", "WAWebUploadManager", "WAWebCreateMediaUploadMetrics", "WAWebMediaOpaqueData",
      "WAWebMediaPrep", "WAWebSendMsgResultAction", "WAWebAck", "WAWebModalManager", "WAWebStateUtils",
      "WAWebSoundStickerUtils", "WAWebSoundStickerGating", "WAWebABProps", "react"];
    const lines = [];
    lines.push("Cargador de módulos: " + (typeof window.require === "function" || typeof window.importNamespace === "function" ? "sí" : "NO"));
    const open = WA.openChat();
    lines.push("Chat abierto: " + (open ? WA.chatLabel(open) : "ninguno"));
    for (const n of need) lines.push((find(n) ? "✓ " : "✗ ") + n);
    lines.push("Reenviar: " + (find("WAWebForwardMessageFlowLoadable") ? "cargado" : typeof window.requireLazy === "function" ? "se carga al usarlo" : "NO disponible"));
    if (WA.lastError) lines.push("", "Último error (" + WA.lastError.at + "): " + WA.lastError.message, WA.lastError.detail ? "Detalle: " + WA.lastError.detail : "");
    return lines.join("\n");
  };
})();
