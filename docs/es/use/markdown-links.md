# Enlaces Markdown

Mindwtr admite enlaces Markdown internos para crear referencias cruzadas entre tareas y proyectos dentro de las notas.

## Sintaxis compatible

Usa identificadores estables de Mindwtr en vez de títulos de texto:

```md
[[task:task-id|Quarterly review]]
[[project:project-id|Website launch]]
```

- Los enlaces `task:` apuntan a una tarea por su identificador.
- Los enlaces `project:` apuntan a un proyecto por su identificador.
- El texto posterior a `|` es la etiqueta que se muestra en el editor y la vista previa.

Mindwtr también normaliza esos tokens como enlaces Markdown normales al representarlos:

```md
[Quarterly review](mindwtr://task/task-id)
[Website launch](mindwtr://project/project-id)
```

## Copiar el enlace o ID de una tarea

En móvil, abre una tarea existente desde cualquier lista, incluida Enfoque, y toca **…** en la cabecera de los detalles para encontrar ambas opciones de copia. También están disponibles al ver una tarea de solo lectura.

Elige **Copiar enlace de la tarea** o **Copiar ID de la tarea** en el menú de tareas de escritorio o móvil. Copiar no modifica datos ni guarda cambios pendientes del editor. El enlace que abre la aplicación usa este formato:

```text
mindwtr://open?task=task-id
```

Ábrelo desde otra aplicación para encontrar esa tarea exacta en Mindwtr, incluso si Mindwtr está cerrado. La biblioteca actual ya debe contener la tarea. Es una referencia, no un enlace público: no sube contenido ni concede acceso a tus datos. **Copiar ID de la tarea** proporciona el identificador para scripts o una conexión API/MCP ya autorizada. Las referencias Markdown internas anteriores mantienen un formato distinto.

## Crear enlaces

Al editar un campo Markdown compatible, escribe `[[` y empieza a buscar.

- La búsqueda coincide con títulos de tareas y proyectos.
- El escritorio muestra sugerencias flotantes cerca del cursor y las coloca sobre este cuando falta espacio.
- La versión móvil muestra las mismas sugerencias en un panel inferior sobre el teclado.
- Los editores de tareas excluyen la tarea actual para evitar que la enlaces consigo misma por accidente.
- Los enlaces insertados siempre usan el token estable `[[task:...|label]]` o `[[project:...|label]]`.
- Los fragmentos y bloques de código no se modifican.

## Dónde funciona

- Descripciones de tareas en escritorio y móvil.
- Notas de proyectos en escritorio y móvil.
- Vistas previas de solo lectura, detalles ampliados de tareas y representación de «Detalles activados» en Foco/Lista en escritorio.
- Vista previa dentro de los editores móviles de tareas y proyectos.

## Qué no hace

- Los enlaces Markdown son únicamente referencias de navegación.
- No crean grafos de dependencias, completan automáticamente tareas enlazadas ni vinculan el estado de listas de comprobación entre tareas.

## Comportamiento de navegación

- Los enlaces a tareas activas abren la vista correcta de Mindwtr y resaltan la tarea.
- Los enlaces a proyectos activos abren la vista Proyectos y seleccionan el proyecto.
- Los enlaces externos siguen admitiendo `http`, `https`, `mailto`, `tel`, `upnote`, `obsidian`, `message` y `x-devonthink-item`.

## Elementos eliminados

Si se ha eliminado la tarea o el proyecto enlazado:

- Mindwtr representa la etiqueta tachada.
- El escritorio muestra una acción **Restaurar** cuando el elemento eliminado aún existe como marcador en los datos locales.
- Si el marcador ya no existe, el enlace queda como una etiqueta de elemento eliminado sin interacción.

## Ejemplo

```md
Prepare launch notes for [[project:project-123|Website launch]]

- [ ] Draft intro copy
- [ ] Review [[task:task-456|homepage checklist]]
```

## Documentación relacionada

- [Integración con Obsidian](/es/power-users/obsidian)
- [API del núcleo](/es/developers/core-api)

## Enlaces de UpNote

Puedes añadir un enlace a una nota de UpNote mediante **Añadir enlace**, o usar un enlace Markdown explícito en la descripción de una tarea o las notas de un proyecto:

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr solo abre el enlace al hacer clic o tocarlo. UpNote debe estar instalado en ese dispositivo. Si no se puede abrir, Mindwtr ofrece **Copiar enlace** para conservar la dirección original. Mindwtr guarda el enlace; UpNote gestiona la nota y su sincronización.

## Acceso rápido en escritorio

Desde v1.3.8, pasa el puntero sobre una tarea o enfoca sus acciones con el teclado para mostrar **Copiar enlace de tarea**. El icono de cadena copia el enlace existente que abre la aplicación, sin abrir ni seleccionar la tarea. El menú sigue ofreciendo el enlace y el ID.

## Enlaces de Obsidian

Desde v1.3.8, las descripciones de tareas y las notas de proyectos también admiten enlaces explícitos de Obsidian. Obsidian debe estar instalado en el dispositivo; haz clic o toca el enlace para abrir la nota.

```markdown
[Note](obsidian://open?vault=Obsidian%20Vault&file=Folder%2FNote)
```

## Enlaces a Apple Mail y DEVONthink

Desde v1.4.1, las descripciones de tareas y las notas de proyectos también abren enlaces a un correo de Apple Mail (`message://`) y a un elemento de DEVONthink (`x-devonthink-item://`). El dispositivo debe tener una aplicación que pueda abrir el enlace. Si no la hay, Mindwtr ofrece **Copiar enlace**. **Añadir enlace** también acepta estos enlaces.

```markdown
[Email](message://%3CMESSAGE_ID%3E)
[Document](x-devonthink-item://ITEM_ID)
```
