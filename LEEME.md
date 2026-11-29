# Creador de stickers con sonido para WhatsApp

Extensión de Chrome para crear stickers con sonido y enviarlos desde WhatsApp Web.

## Instalar
1. Descomprime esta carpeta.
2. Abre `chrome://extensions` y activa el **Modo de desarrollador** (arriba a la derecha).
3. Pulsa **Cargar descomprimida** y elige la carpeta `creador-stickers-sonido`.
4. Abre WhatsApp Web: aparecerá la pestaña verde **Stickers** en el borde derecho.

## Uso
1. Elige o suelta un video, GIF o imagen.
2. Elige el sonido: el del propio video u otro audio. Recorta el tramo (máx. 10 s).
3. Ajusta el encuadre, la fluidez y, si quieres, el paquete y el autor.
4. Crea el sticker, revísalo y envíalo al chat abierto (o descárgalo).

## Archivos
- `src/media.js` — captura de cuadros, WebP animado, audio Ogg/Opus.
- `src/whatsapp.js` — envío a WhatsApp Web (usa módulos internos de WhatsApp; puede dejar de funcionar si WhatsApp cambia).
- `src/panel.js` — panel lateral y pestaña flotante.
- `src/relay.js`, `background.js` — botón de la extensión.

## Licencia
Copyright (c) 2026 dev.luna.pe (https://dev.luna.pe). Todos los derechos reservados.

Licencia doble (detalle en `LICENSE.md`):
- **dev.luna.pe** puede usarla con cualquier fin, incluido el comercial.
- **Terceros:** gratis solo para uso no comercial (PolyForm Noncommercial 1.0.0), conservando el aviso de autor.
- **Uso comercial por terceros:** requiere licencia escrita de dev.luna.pe.

Extensión no oficial, sin relación con WhatsApp ni Meta.
