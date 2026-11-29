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
| **Mozilla Firefox, Zen Browser, LibreWolf, Waterfox** | `Sticker Sound Studio(firefox).xpi` | Firefox Add-on |
| **Apple Safari (macOS 11+ / Safari 14+)** | `Sticker-Sound-Studio-macOS.zip` | macOS `.app` Wrapper |

---

## 🛠️ Guía de instalación paso a paso

### 1. Google Chrome, Brave, Opera y Vivaldi
1. Descargá `Sticker Sound Studio(chrome).crx`.
2. Abrí una pestaña nueva y entrá a `chrome://extensions` (o `brave://extensions`).
3. Activá el interruptor **Modo de desarrollador** en la esquina superior derecha.
4. Arrastrá el archivo `.crx` descargado dentro de la ventana del navegador y confirmá en **Añadir extensión** (si el navegador bloquea el `.crx`, renombralo a `.zip`, descomprimilo en una carpeta y usá el botón **Cargar descomprimida**).
5. Abrí o recargá [web.whatsapp.com](https://web.whatsapp.com).

### 2. Microsoft Edge
Edge bloquea la instalación directa de archivos `.crx` externos por políticas de seguridad, pero podés instalarlo en segundos cargándolo descomprimido:
1. Descargá `Sticker Sound Studio(Edge).crx`.
2. Cambiale la extensión del archivo de `.crx` a **`.zip`** (o abrilo directo con WinRAR / 7-Zip) y extraé su contenido en una carpeta fija en tu PC (no la borres después de instalar).
3. Abrí Edge, entrá a `edge://extensions` en la barra de direcciones y activá el **Modo de desarrollador** (panel lateral izquierdo o abajo).
4. Hacé clic en el botón **Cargar descomprimida** (*Load unpacked*) y seleccioná la carpeta donde extrajiste los archivos.
5. Abrí o recargá [web.whatsapp.com](https://web.whatsapp.com).

### 3. Mozilla Firefox, Zen Browser, LibreWolf y Waterfox
Como el archivo `.xpi` no está firmado en la tienda oficial de Mozilla (AMO), tenés que habilitar los complementos sin firmar antes de instalarlo:

* **Instalación permanente (Zen Browser, Firefox Developer/Nightly, LibreWolf, Waterfox):**
  1. Descargá `Sticker Sound Studio(firefox).xpi`.
  2. Abrí una pestaña y entrá a `about:config` (hacé clic en **Aceptar el riesgo y continuar**).
  3. Buscá `xpinstall.signatures.required` y cambialo de `true` a **`false`** (doble clic).
  4. Entrá a `about:addons` > ícono del **engranaje ⚙️** > **Instalar complemento desde archivo...** y elegí el `.xpi`.
  5. Abrí o recargá [web.whatsapp.com](https://web.whatsapp.com).

* **Alternativa si tu edición bloquea `about:config` (Firefox Estable):**
  1. Entrá a `about:debugging#/runtime/this-firefox`.
  2. Hacé clic en **Cargar complemento temporal...** y seleccioná el archivo `.xpi` descargado.

### 4. Apple Safari (macOS)
Como la aplicación está empaquetada sin certificado pago de Apple Developer, requiere habilitar las extensiones locales una única vez:
1. Descargá y descomprimí `Sticker-Sound-Studio-macOS.zip`.
2. Mové **`Sticker Sound Studio.app`** a tu carpeta *Aplicaciones* y abrila una vez (si macOS avisa que es de un desarrollador no identificado: *clic derecho > Abrir*).
3. Abrí **Safari**, entrá a **Safari > Ajustes (o Preferencias) > Avanzado** y marcá la casilla **Mostrar funcionalidades para desarrolladores web**.
4. En la barra superior de macOS, abrí el menú **Desarrollo** y activá **Permitir extensiones sin firmar** (ingresá tu contraseña de Mac).
5. Volvé a **Safari > Ajustes > Extensiones**, activá **Sticker Sound Studio** y otorgale permiso para `web.whatsapp.com`.

### 5. Android (Opcional / Uso avanzado)
Si querés usarlo desde un celular Android mediante WhatsApp Web:
1. Instalá **Mises Browser** o **Kiwi Browser** (compatible con `Sticker Sound Studio(chrome).crx`) o **Firefox / Iceraven** (compatible con `Sticker Sound Studio(firefox).xpi`).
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
- **Edge o Chrome rechaza el `.crx` (*"Extensiones de sitios externos no permitidas"*):** Renombrá el archivo `.crx` a `.zip`, extraelo en una carpeta permanente y cargalo usando **Cargar descomprimida** con el *Modo de desarrollador* activado.
- **Firefox / Zen dice *"Este complemento no pudo ser instalado porque no ha sido verificado"*:** Asegurate de haber cambiado `xpinstall.signatures.required` a `false` en `about:config` o cargalo desde `about:debugging#/runtime/this-firefox`.
- **No aparece el ícono en WhatsApp Web:** Refrescá la pestaña (`F5` o `Ctrl + R`) después de instalar la extensión para que se inyecten los scripts en la página.
- **Safari desactiva la extensión al cerrar el navegador:** En macOS, Safari reinicia la opción *Permitir extensiones sin firmar* cada vez que cerrás por completo la aplicación Safari; basta con volver a tildarla en el menú *Desarrollo*.

---

## 🙌 Créditos y atribuciones
- **Autora original del código y concepto:** [**dev.luna.pe**](https://dev.luna.pe) — Todos los derechos y méritos del desarrollo original pertenecen a su creadora.
- **Adaptación de manifiestos, compilación macOS (WebExtension) y distribución multiplataforma:** [@NicoTech25](https://github.com/NicoTech25).
