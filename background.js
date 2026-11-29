// Creador de stickers con sonido — botón de la barra de Chrome: abre WhatsApp Web o muestra/oculta el panel.
// Copyright (c) 2026 dev.luna.pe (https://dev.luna.pe). Todos los derechos reservados. Licencia doble: ver LICENSE.md.
const WA = "https://web.whatsapp.com/";

chrome.action.onClicked.addListener(async (tab) => {
  let target = tab && tab.url && tab.url.startsWith(WA) ? tab : null;
  if (!target) {
    [target] = await chrome.tabs.query({ url: WA + "*" });
    if (!target) { await chrome.tabs.create({ url: WA }); return; }
    await chrome.tabs.update(target.id, { active: true });
    await chrome.windows.update(target.windowId, { focused: true });
  }
  try {
    await chrome.tabs.sendMessage(target.id, { creadorStickers: "toggle" });
  } catch (e) {
    // La pestaña se abrió antes de instalar la extensión: se recarga para que cargue el panel.
    await chrome.tabs.reload(target.id);
  }
});
