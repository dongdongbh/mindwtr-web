# Archivos adjuntos (archivos, enlaces y audio)

Mindwtr permite adjuntar archivos y enlaces a **tareas** y **proyectos**. Los adjuntos son opcionales y se sincronizan entre dispositivos cuando la sincronización está activada.

## Títulos de página automáticos

A partir de Mindwtr 1.4.0, al guardar una dirección web en la captura rápida se conserva el enlace original y se busca su título en segundo plano. En el móvil tiene prioridad el título que envíe la aplicación de origen. Si añades una URL como adjunto a una tarea, solo cambia la etiqueta del enlace. Se respetan los nombres que escribas.

La consulta se hace directamente al sitio web. Puedes desactivar **Obtener títulos de páginas** en Ajustes › GTD en el escritorio o en Ajustes › General en el móvil. La captura funciona sin conexión. En el navegador, el sitio debe permitir las solicitudes de origen cruzado.

---

## Qué puedes adjuntar

- **Archivos** (PDF, imágenes, documentos, etc.).
- **Enlaces** (URL, páginas web y enlaces de referencia).
- **Notas de audio** (cuando está activado «Guardar adjuntos de audio»).
- **Notas de Obsidian** en el escritorio, cuando está habilitada la integración con Obsidian.

### Navegador / PWA

Las cargas en línea desde el navegador funcionan con **Mindwtr Cloud autoalojado** y el cifrado de sincronización desactivado. Puedes seleccionar o arrastrar archivos a una tarea y pegar imágenes en Captura rápida o en la descripción. Otros backends siguen sin admitirlo; Mindwtr no cambia el backend ni desactiva el cifrado.

Los archivos permanecen en el borrador hasta **Guardar**, con un límite de **50 MiB por archivo**; el servidor o proxy puede imponer uno menor. Si falla una carga, mantén abierto el borrador y reintenta o elimina ese archivo. La captura de texto sigue funcionando sin conexión. Cerrar la pestaña pierde los archivos seleccionados sin guardar. Un fallo de sincronización no hace que la limpieza del borrador borre archivos ya referenciados por una tarea guardada.

Sincroniza y abre el adjunto en otro dispositivo actualizado. Las instalaciones entre orígenes distintos necesitan CORS para cargas autenticadas, incluido PUT y sus cabeceras. Un guardado interrumpido puede dejar archivos sin usar en el servidor. No limpies archivos huérfanos hasta que todos los dispositivos hayan sincronizado: el servidor no conoce las referencias guardadas solo en un dispositivo sin conexión.

Desde v1.3.9, el navegador muestra vistas previas de adjuntos de Cloud en PDF, imágenes rasterizadas, audio, vídeo y texto sin formato. HTML, SVG, XHTML, XML y los tipos desconocidos se descargan. Los enlaces de tareas, proyectos y la Bandeja de entrada rechazan los protocolos ejecutables del navegador.

---

## Añadir adjuntos

### Escritorio

- Abre una tarea o un proyecto.
- En **Adjuntos**, haz clic en **Añadir archivo** o **Añadir enlace**.
- O arrastra archivos desde tu gestor de archivos hasta un editor de tarea abierto para adjuntarlos.
- Para los enlaces, pega una URL o una ruta de archivo local.
- En los adjuntos de una tarea, **Adjuntar nota de Obsidian** solo aparece después de habilitar la integración con Obsidian.
- Pega una imagen, como una captura de pantalla, en la descripción de una tarea. Mindwtr la guarda como adjunto y la muestra en la descripción.
- Pega parte de un correo o de una página web en la descripción de una tarea. Desde v1.4.1, Mindwtr conserva los enlaces, el texto en negrita y cursiva, las listas, los títulos y las citas como Markdown. Las imágenes del texto copiado se guardan como adjuntos y se muestran en su lugar. Las imágenes que se cargan desde la web no se descargan: quedan como enlaces, y los píxeles de seguimiento se omiten. Las notas del proyecto y las notas de la sección también conservan las imágenes, como adjuntos del proyecto. Al procesar la bandeja de entrada, las imágenes que pegas en las notas se convierten en adjuntos del elemento. Pulsa **Ctrl+Mayús+V** (**Cmd+Mayús+V** en macOS) para pegar solo texto sin formato.

Desde v1.3.9, la aplicación de escritorio abre normalmente los documentos locales compatibles y las carpetas. Para ejecutables, scripts, accesos directos, paquetes de aplicaciones y tipos desconocidos, abre la carpeta que los contiene. Se rechazan las rutas de red y de dispositivos; si hace falta, copia el archivo localmente y adjúntalo. La comprobación usa el archivo real, no el título mostrado del adjunto.

### Dispositivos móviles

- Abre una tarea.
- Usa **Añadir adjunto** para elegir un archivo o añadir un enlace.
- Pega una imagen, o parte de un correo o de una página web, en la descripción de una tarea. La imagen pegada se guarda como adjunto y se muestra en la descripción. El texto pegado conserva sus enlaces, el texto en negrita y cursiva, las listas, los títulos y las citas como Markdown. Las imágenes de la web se convierten en enlaces y no se descargan. Las imágenes incrustadas dentro del texto copiado se omiten.
- Las notas de audio se añaden automáticamente si grabas una captura de voz y está activado **Guardar adjuntos de audio**.

**Añadir enlace** permite pegar varios enlaces a la vez en escritorio y móvil, uno por línea. Pega URL en móvil; el escritorio también admite rutas de archivo locales. Se omiten las líneas vacías y los enlaces conservan el orden. Si alguna línea no es válida, no se añade ningún enlace; un error señala esa línea y el texto pegado permanece para que puedas corregirla. En un borrador de tarea, usa **Guardar** o **Cancelar** como siempre. Una ruta de archivo individual en escritorio puede seguir conteniendo espacios.

### Copias y enlaces

- **Añadir archivo** guarda una copia en el almacenamiento propio de Mindwtr. El adjunto seguirá funcionando aunque el original se mueva, cambie de nombre o se elimine. Al quitar el adjunto se borra la copia de Mindwtr, no el archivo original.
- **Añadir enlace** guarda una referencia. Pega una URL o, en escritorio, una ruta local —también puedes usar **Enlazar a archivo…**— cuando quieras hacer referencia a un archivo sin copiarlo. Si el archivo se mueve, el enlace a la ruta deja de funcionar, como es de esperar.
- Cada fila indica el tipo: un clip significa que Mindwtr guarda una copia; un icono de enlace indica que es una referencia y su descripción emergente muestra el destino completo.
- Los adjuntos añadidos en escritorio antes de v1.1.0 hacen referencia a la ruta original en vez de guardar una copia y muestran el icono de enlace. Vuelve a adjuntarlos para convertirlos en copias.
- **Los archivos adjuntos no están dentro de una copia de seguridad JSON.** La copia guarda solo los metadatos y la ruta de cada adjunto; en escritorio, las copias en sí viven en una carpeta `attachments` junto a `mindwtr.db` y tienes que copiar esa carpeta aparte. Consulta [Copia de seguridad y restauración](/es/data-sync/backup-restore).

---

## Adjuntos de audio

Al activar **Guardar adjuntos de audio** en Ajustes → General, Mindwtr conserva la nota de voz original junto con la transcripción. Resulta útil si quieres volver a escuchar o compartir la grabación.

### Dependencias para reproducir audio en Linux

La reproducción en Linux usa **GStreamer**. Si aparecen errores como `autoaudiosink not found`, instala sus complementos:

**Arch / Manjaro**
```bash
sudo pacman -S gstreamer gst-plugins-base gst-plugins-good gst-plugins-bad gst-plugins-ugly gst-libav
```

**Debian / Ubuntu / Mint**
```bash
sudo apt install gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly gstreamer1.0-libav
```

**Fedora** (algunos códecs requieren RPM Fusion)
```bash
sudo dnf install gstreamer1-plugins-base gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugins-ugly gstreamer1-libav
```

## Comportamiento de la sincronización

- Los metadatos de los adjuntos se sincronizan con las tareas y los proyectos.
- Los archivos se sincronizan después de los metadatos.
- Un adjunto no es una instantánea única: si editas el archivo después de adjuntarlo, el nuevo contenido se propaga. Cada ciclo de sincronización comprueba si los archivos que toca han cambiado de fecha de modificación y tamaño, confirma el cambio real con un hash del contenido, vuelve a subir ese archivo y los demás dispositivos lo descargan de nuevo.
- La detección de ediciones en archivos **enlazados** (con ruta externa) llega primero al escritorio. Los teléfonos vuelven a descargar los archivos actualizados en todos los backends, pero solo detectan sus propias ediciones en archivos del almacenamiento propio de la app y solo con Sincronización de archivos, WebDAV e iCloud.
- Si dos dispositivos editan el mismo archivo antes de sincronizar, gana la última escritura del archivo completo: la edición posterior sustituye a la anterior, sin fusionar nada dentro del archivo.
- Si falta un archivo local, el adjunto permanece visible y puede volver a descargarse cuando esté disponible.
- La limpieza comprueba las referencias conocidas por el dispositivo actual. Si otro dispositivo aún no se ha sincronizado, los archivos remotos compartidos no se contabilizan globalmente por referencias.

> Consejo: los archivos grandes pueden ralentizar la sincronización. Siempre que puedas, prefiere adjuntos pequeños o enlaces.

---

## Limpieza

Mindwtr limpia los **adjuntos huérfanos**, es decir, archivos a los que ya no hace referencia ninguna tarea ni proyecto. La limpieza elimina las copias locales y los metadatos de sincronización. Los backends con eliminación versionada, como WebDAV, también pueden borrar el objeto remoto.

- Escritorio: también puedes ejecutar la limpieza manualmente en **Ajustes → Datos → Limpieza de adjuntos**.
- Dispositivos móviles: la limpieza se ejecuta automáticamente durante la sincronización.

La sincronización de archivos conserva generaciones inmutables de los adjuntos en la carpeta compartida después de la limpieza porque un dispositivo retrasado puede seguir haciendo referencia a ellas. Esto protege los datos de los adjuntos, pero la carpeta puede crecer con el tiempo. Para recuperar espacio, haz una copia del sistema de archivos de toda la carpeta compartida, incluidos `data.json` y `attachments/`, y guarda esa copia fuera del servicio de sincronización. Deja que todos los dispositivos terminen de sincronizar antes de eliminar generaciones que hayas comprobado que están obsoletas. No borres otros archivos de sincronización de Mindwtr ni una generación que no puedas identificar.

---

## Páginas relacionadas

- [Datos y sincronización](/es/data-sync/)
- [Guía de escritorio](/es/use/desktop)
- [Guía para dispositivos móviles](/es/use/mobile)

## Enlaces de UpNote

Puedes añadir un enlace a una nota de UpNote mediante **Añadir enlace**, o usar un enlace Markdown explícito en la descripción de una tarea o las notas de un proyecto:

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr solo abre el enlace al hacer clic o tocarlo. UpNote debe estar instalado en ese dispositivo. Si no se puede abrir, Mindwtr ofrece **Copiar enlace** para conservar la dirección original. Mindwtr guarda el enlace; UpNote gestiona la nota y su sincronización.
