# Atajos de teclado de escritorio

Mindwtr para escritorio permite trabajar principalmente con el teclado mediante los perfiles Estándar (al estilo Gmail/Todoist), Vim y Emacs. Pulsa `?` en la aplicación para abrir la ayuda de atajos del perfil actual.

## Inicio rápido

- En la versión de desarrollo, usa `Alt+←` para retroceder y `Alt+→` para avanzar en la ventana activa de Mindwtr. Los botones Atrás y Adelante del ratón recorren el mismo historial.
- usa **Copiar título** en el menú **Otras opciones** de una tarea, o pulsa `Ctrl+C` / `Cmd+C` con una tarea resaltada. Si hay varias tareas seleccionadas, el atajo copia sus títulos, uno por línea. Un aviso confirma la copia; copiar texto seleccionado o texto dentro de un editor sigue funcionando como siempre.
- Elige el perfil en **Ajustes → Avanzado → Teclado y ventana → Atajos de teclado**.
- Pulsa `?` para abrir la hoja de atajos del perfil actual. Al final incluye una tabla de sintaxis de adición rápida con todos los tokens (`/start:`, `/note:`, `@context`, `+Project`, …).
- Usa `/` para buscar.
- Usa `gi` para Bandeja de entrada, `gn` para Próximas acciones y `gf` para Foco (modos Estándar y Vim).
- Usa `a` para añadir una tarea cuando Mindwtr tenga el foco. Es contextual: dentro de un proyecto, el diálogo de adición se abre con ese proyecto ya seleccionado, y en las vistas con campo de adición integrado el foco pasa a ese campo.
- Usa `j` y `k` para mover la selección, e `Enter` para abrir la tarea seleccionada.
- En Proyectos, usa → desde la barra lateral principal para entrar en la lista de proyectos, ↑/↓ para elegir uno y → de nuevo para entrar en sus tareas. En modo Vim, usa `l`, `j`/`k` y `l`. Usa ← o `h` para volver de las tareas a la lista de proyectos, y otra vez para volver a la barra lateral principal. Tab también permite llegar a los proyectos, incluso en ventanas estrechas.
- En el modo Estándar, usa `e` para marcar como terminada, `x` para seleccionar tareas para acciones por lotes, `F2` para cambiarle el nombre, `Shift+Enter` para editar, `#` para eliminar y `z` para deshacer.
- En todos los modos, usa `S` (Shift+S) para añadir la tarea seleccionada al foco de hoy o quitarla.
- En el modo Vim, usa `e` para editar, `x` para alternar el estado terminado y `dd` para eliminar.
- `yy` copia el título de la tarea seleccionada; `yi` copia el título y la descripción como texto sin formato. Si no hay descripción, `yi` copia solo el título. Estos atajos funcionan en modo Vim, fuera de campos de texto y diálogos.
- Usa `Ctrl+Z` / `Cmd+Z` para deshacer la última finalización o eliminación en cualquier perfil.
- Usa `Ctrl+Shift+Z` / `Cmd+Shift+Z` para rehacer lo que acabas de deshacer, en cualquier perfil. En el modo Vim, `u` también deshace y `Ctrl+R` rehace. Si la tarea cambió después de deshacer, rehacer no la toca y te avisa.
- Usa `Shift+↑` / `Shift+↓` para ampliar la selección y `Ctrl+A` / `Cmd+A` para seleccionar todas las tareas de la lista, en cualquier perfil. `Esc` borra la selección. En el modo Vim, `V` inicia una selección por líneas que `j`, `k`, `gg` y `G` amplían. Con tareas seleccionadas, completar, eliminar y las teclas `s` actúan sobre todas, con deshacer, y `.` lleva a la barra de selección. `Shift+J` / `Shift+K` (o `Alt+↑` / `Alt+↓`) mueven juntas las tareas seleccionadas.
- Usa `Shift+K` / `Shift+J` (Estándar y Vim) o `Alt+↑` / `Alt+↓` (en cualquier perfil; `Option` en Mac, donde también funcionan `Ctrl+Cmd+↑` / `Ctrl+Cmd+↓`) para subir o bajar la tarea seleccionada. Funciona en un proyecto ordenado por Predeterminado, en el Foco de hoy, en una columna del Tablero y en la lista de proyectos. Al final de una sección del proyecto, la tarea pasa a la sección siguiente. Mantén pulsada la tecla para seguir moviéndola y pulsa `Ctrl+Z` / `Cmd+Z` para devolverla a su sitio. En una lista ordenada no se mueve nada y un mensaje lo indica.
- Pulsa `o` para añadir una tarea debajo de la seleccionada y `O` para añadirla encima (Estándar y Vim). En el modo Emacs, pulsa `Ctrl+O`. En un proyecto ordenado por Predeterminado se abre ahí mismo un campo de título, en la misma sección, que acepta la sintaxis de captura rápida. `Enter` guarda y abre el siguiente campo debajo, y `Esc` cierra el campo. En otros lugares, las teclas abren la captura rápida con el proyecto y la sección de la tarea ya rellenados.
- En cualquier perfil, pulsa `s` y después una letra para establecer el estado de la tarea seleccionada: `si` Bandeja de entrada, `sn` Próxima, `sw` En espera, `ss` Algún día, `sd` Terminada y `sa` Archivada. Una notificación confirma el cambio e incluye un botón para deshacerlo.
- Usa `Insert` para ir al campo de adición de tareas; en las vistas que no lo tengan, abre Adición rápida.
- Usa `Ctrl+Shift+L` / `Cmd+Shift+L` para bloquear Mindwtr cuando el bloqueo de la app esté activado (Windows y macOS, desde v1.3.8). También funciona dentro de los campos de texto.
- Pulsa `1`-`9` (fuera de cualquier campo de texto) para cambiar a un área según el orden de la barra lateral, o `0` para quitar el filtro de área; la combinación `Shift+A` seguida del número sigue funcionando. Una `a` sin modificadores añade una tarea en el contexto actual.
- Usa `Ctrl+F` / `Cmd+F` en cualquier esquema para poner el cursor en el cuadro de filtro de la vista actual. En Enfoque abre primero el panel de filtros. `Esc` vuelve a la lista.
- Usa `gP` (Estándar y Vim) o `Alt+Shift+P` (Emacs) para abrir el proyecto de la tarea seleccionada. Allí la tarea aparece seleccionada y resaltada.
- Usa `g1`-`g9` (Estándar y Vim) o `Alt+1`-`Alt+9` (Emacs) para abrir tus búsquedas guardadas en el orden de la barra lateral. Los dígitos solos siguen cambiando de área.
- Usa `Ctrl+Shift+N` / `Cmd+Shift+N` en cualquier esquema para empezar un proyecto nuevo.
- Contrae la sección o el grupo que contiene la tarea seleccionada. En modo Vim, `za` la contrae o expande, `zo` y `zc` la abren y la cierran, y `zR` y `zM` abren y cierran todas. En los modos Estándar y Emacs, `[` y `]` la cierran y la abren, y `{` y `}` cierran y abren todas. Funciona en las secciones de proyecto y en los grupos de Enfoque, Algún día y Siguientes acciones.
- El menú de tarea (`.`) también tiene Etiquetas… (`g`), Tiempo estimado… (`i`), Repetición… (`y`), Recordatorios… (`b`), Descripción… (`h`), Crear proyecto desde la tarea (`j`) y Hora de finalización… (`l`). Las opciones del editor abren el editor de la tarea en ese campo. Hora de finalización… indica cuándo se hizo una tarea abierta, o cambia la hora de finalización de una tarea hecha.
- Usa `Ctrl+Alt+S` para ejecutar una sincronización manual en el escritorio.
- En el menú contextual de clic derecho / `Shift+F10`: ↑/↓ se desplazan entre elementos, → abre un panel de submenú, ← vuelve, Enter activa (dentro de un panel de submenú, Enter guarda el valor y cierra el menú) y Esc cierra y devuelve el foco a la tarea.

Los atajos se ignoran mientras escribes en campos editables si entrarían en conflicto con la escritura.

La guía de escritorio sigue siendo la referencia canónica para las tablas actuales de atajos, la personalización de la adición rápida, las notas de comportamiento del teclado y los casos especiales.

## Adición rápida global

Cambia o desactiva el atajo global de Adición rápida en **Ajustes → General → Entrada**. Los atajos globales dependen de los permisos y del formato de distribución de cada plataforma de escritorio.

El atajo global de Adición rápida no es lo mismo que `a` cuando la aplicación tiene el foco. El global puede activarse desde otras aplicaciones; `a` solo funciona cuando Mindwtr tiene el foco y no estás escribiendo en un campo de texto.

## Consulta también

- [Guía de escritorio](/es/use/desktop)
- [Primeros pasos](/es/start/getting-started)
