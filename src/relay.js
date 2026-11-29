// Creador de stickers con sonido — pasa la orden del botón de la extensión a la página (el panel vive en la página).
// Copyright (c) 2026 dev.luna.pe (https://dev.luna.pe). Todos los derechos reservados. Licencia doble: ver LICENSE.md.
(async () => {
  const scripts = ["src/i18n.js", "src/media.js", "src/whatsapp.js", "src/panel.js"];
  const runtime = typeof browser !== "undefined" ? browser.runtime : chrome.runtime;
  for (const file of scripts) {
    await new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = runtime.getURL(file);
      s.onload = () => { s.remove(); resolve(); };
      (document.head || document.documentElement).appendChild(s);
    });
  }
})();