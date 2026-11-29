# 🎵 Sticker Sound Studio — Multiplataforma

Extensión para **WhatsApp Web** que permite crear, personalizar y enviar stickers con sonido directamente desde tu navegador en Windows, Linux, macOS y navegadores móviles compatibles.

> **Estado del proyecto:** Versión final publicada (`v1.2.1`). Los paquetes listos para instalar se encuentran disponibles de forma permanente en la sección [**Releases**](https://github.com/NicoTech25/sticker-sound-studio/releases).

---

## 📦 Descargas disponibles

Entrá a [**Releases (v1.2.1)**](https://github.com/NicoTech25/sticker-sound-studio/releases/latest) y bajá el paquete correspondiente a tu navegador:

| Plataforma / Navegador | Archivo a descargar | Formato |
| :--- | :--- | :--- |
| **Google Chrome, Brave, Opera, Vivaldi** | `Sticker Sound Studio(chrome).crx` | Chromium Extension |
| **Microsoft Edge** | `Sticker Sound Studio(Edge).crx` | Edge Extension |
| **Mozilla Firefox, LibreWolf, Waterfox** | `Sticker Sound Studio(firefox).xpi` | Firefox Add-on |
| **Apple Safari (macOS 11+ / Safari 14+)** | `Sticker-Sound-Studio-macOS.zip` | macOS `.app` Wrapper |

---

## 🛠️ Guía de instalación paso a paso

### 1. Google Chrome, Brave, Opera y Vivaldi
1. Descargá `Sticker Sound Studio(chrome).crx`.
2. Abrí una pestaña nueva y entrá a `chrome://extensions` (o `brave://extensions`).
3. Activá el interruptor **Modo de desarrollador** en la esquina superior derecha.
4. Arrastrá el archivo `.crx` descargado dentro de la ventana del navegador y confirmá en **Añadir extensión**.
5. Abrí o recargá [web.whatsapp.com](https://web.whatsapp.com).

### 2. Microsoft Edge
1. Descargá `Sticker Sound Studio(Edge).crx`.
2. Entrá a `edge://extensions` en la barra de direcciones.
3. Activá el **Modo de desarrollador** (menú lateral izquierdo o parte inferior).
4. Arrastrá el archivo `.crx` dentro de la página de extensiones y aceptá la instalación.
5. Abrí o recargá [web.whatsapp.com](https://web.whatsapp.com).

### 3. Mozilla Firefox (y derivados Gecko)
1. Descargá `Sticker Sound Studio(firefox).xpi`.
2. Entrá a `about:addons` en la barra de direcciones.
3. Hacé clic en el ícono del **engranaje ⚙️** (arriba a la derecha) y elegí **Instalar complemento desde archivo...**
4. Seleccioná el archivo `.xpi` descargado y confirmá los permisos.
5. Abrí o recargá [web.whatsapp.com](https://web.whatsapp.com).

### 4. Apple Safari (macOS)
Como la aplicación está empaquetada sin certificado pago de Apple Developer, requiere habilitar las extensiones locales una única vez:
1. Descargá y descomprimí `Sticker-Sound-Studio-macOS.zip`.
2. Mové **`Sticker Sound Studio.app`** a tu carpeta *Aplicaciones* y abrila una vez (si macOS avisa que es de un desarrollador no identificado: *clic derecho > Abrir*).
3. Abrí **Safari**, entrá a **Safari > Ajustes (o Preferencias) > Avanzado** y marcá la casilla **Mostrar funcionalidades para desarrolladores web**.
4. En la barra superior de macOS, abrí el menú **Desarrollo** y activá **Permitir extensiones sin firmar** (ingresá tu contraseña de Mac).
5. Volvé a **Safari > Ajustes > Extensiones**, activá **Sticker Sound Studio** y otorgale permiso para `web.whatsapp.com`.

### 5. Android (Opcional / Uso avanzado)
Si querés usarlo desde un celular Android mediante WhatsApp Web:
1. Instalá **Mises Browser** o **Kiwi Browser** (compatible con `Sticker Sound Studio(chrome).crx`) o **Firefox** (compatible con `Sticker Sound Studio(firefox).xpi`).
2. Cargá la extensión siguiendo los pasos de Chrome o Firefox de arriba.
3. Activá **Sitio de escritorio** en el menú del navegador y entrá a `web.whatsapp.com`.
4. Tocá **Vincular con el número de teléfono** para enlazar tu cuenta con el código de 8 dígitos sin necesitar otra cámara.

---

## 💡 Cómo usar la extensión
1. Ingresá a [web.whatsapp.com](https://web.whatsapp.com) con la extensión activa.
2. Abrí el panel de **Sticker Sound Studio** integrado en la interfaz del chat.
3. Seleccioná una imagen o video corto junto con el archivo de audio que quieras adjuntar.
4. Ajustá el recorte/duración y envialo directamente al chat como sticker con sonido.

---

## ❓ Solución de problemas frecuentes
* **No aparece el ícono en WhatsApp Web:** Refrescá la pestaña (`F5` o `Ctrl + R`) después de instalar la extensión para que se inyecten los scripts en la página.
* **Chrome/Edge desactiva el `.crx` al reiniciar:** Asegurate de mantener activado el *Modo de desarrollador* en `chrome://extensions` o `edge://extensions`.
* **Safari desactiva la extensión al cerrar el navegador:** En macOS, Safari reinicia la opción *Permitir extensiones sin firmar* cada vez que cerrás por completo la aplicación Safari; basta con volver a tildarla en el menú *Desarrollo*.

---

## 🙌 Créditos y atribuciones
* **Autora original del código y concepto:** [**dev.luna.pe**](https://dev.luna.pe) — Todos los derechos y méritos del desarrollo original pertenecen a su creadora.
* **Adaptación de manifiestos, compilación macOS (WebExtension) y distribución multiplataforma:** [@NicoTech25](https://github.com/NicoTech25).
