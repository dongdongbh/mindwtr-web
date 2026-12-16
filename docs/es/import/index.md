# Importar datos desde otras aplicaciones

Esta guía explica cómo trasladar tareas a Mindwtr desde otro gestor. Está pensada para migraciones completas, no para capturas rápidas puntuales.

## Antes de importar

Una migración es un buen momento para dejar atrás el contenido obsoleto. Si tu aplicación anterior contiene cientos de tareas antiguas, considera trasladar solo tus proyectos actuales, próximas acciones activas y elementos de referencia fiables.

Mindwtr puede importar exportaciones completas de las aplicaciones compatibles, pero una migración más pequeña y deliberada suele encajar mejor con GTD que copiar todas las tareas antiguas a un sistema nuevo.

## Importadores disponibles

Mindwtr ofrece importadores específicos para un pequeño grupo de aplicaciones cuyos formatos de exportación son lo bastante estructurados como para adaptarlos con seguridad:

- [Importar desde TickTick](/es/import/ticktick): copias CSV o ZIP de TickTick.
- [Importar desde Todoist](/es/import/todoist): exportaciones CSV o copias ZIP.
- [Importar desde DGT GTD](/es/import/dgt-gtd): exportaciones JSON o copias ZIP.
- [Importar desde OmniFocus](/es/import/omnifocus): exportaciones CSV, JSON o ZIP.
- [Importar desde Microsoft To Do](/es/import/microsoft-to-do) con un CSV de tareas de Outlook clásico para Windows
- [Importar Recordatorios de Apple](/es/data-sync/#importacion-de-recordatorios-de-apple-ios): importación exclusiva de iOS para recordatorios incompletos de una lista seleccionada., manual o automáticamente cada vez que se abre la app
- [Importar desde CSV de Mindwtr](/es/import/mindwtr-csv): un formato de columnas documentado para cualquier aplicación que no tenga importador propio.

Abre **Ajustes → Datos** y elige la acción de importación para tu archivo. Al importar un archivo, Mindwtr muestra una vista previa antes de añadir datos.

Los importadores nativos son la mejor opción cuando aparece tu aplicación. Conservan más estructura que el texto sin formato y procesan detalles específicos como carpetas, listas, etiquetas, fechas, listas de comprobación y recurrencias, cuando la exportación de origen los incluye.

## Fidelidad de importación de un vistazo

Los importadores anteriores se revisaron el 9 de agosto de 2026 con el código de importación del commit [e787c2e](https://github.com/dongdongbh/Mindwtr/commit/e787c2e8cbe1ac93330a55d89fe5edc677f0eefe) de Mindwtr. Los datos de prueba cubren CSV y ZIP de Todoist, CSV y ZIP de TickTick 7.1, JSON y ZIP del esquema 3 de DGT, CSV, CSV UTF-16, JSON y ZIP de OmniFocus, y el CSV de Mindwtr como archivo suelto y dentro de un ZIP. Los formatos de exportación pueden cambiar. Revisa la vista previa y la guía específica antes de confirmar.

| Origen | Mejor entrada | Mindwtr conserva | Qué comprobar después |
| --- | --- | --- | --- |
| [TickTick](/es/import/ticktick) | Copia CSV o ZIP | Carpetas como áreas, listas como proyectos, etiquetas, prioridades, fechas, listas de comprobación, estado de finalización y recurrencias compatibles | Adjuntos, detalles de presentación, avisos y relación entre tareas principales y secundarias |
| [Todoist](/es/import/todoist) | Copia CSV o ZIP | Proyectos, secciones, tareas activas, descripciones y comentarios, prioridades, fechas límite, etiquetas y subtareas como elementos de comprobación | Recurrencias, que se importan una vez con el texto original; filas omitidas o dañadas |
| [DGT GTD](/es/import/dgt-gtd) | Copia JSON o ZIP | Carpetas como áreas, proyectos, contextos, etiquetas, listas de comprobación, prioridades, fechas límite, estado de finalización y recurrencias compatibles | Recurrencias no compatibles y entradas omitidas del archivo |
| [OmniFocus](/es/import/omnifocus) | JSON o ZIP de Omni Automation para mayor fidelidad; admite CSV | Carpetas como áreas, proyectos, etiquetas, contextos, notas, fechas, estado de finalización, anidación simple y recurrencias compatibles | Anidación profunda, fechas planificadas y texto de duración, reglas de repetición conservadas literalmente como nota, y pérdidas propias de CSV |
| [Microsoft To Do](/es/import/microsoft-to-do) | CSV de tareas de Outlook clásico para Windows | Tareas en un proyecto con el nombre del archivo, notas, categorías como etiquetas, prioridades, estado y fechas | Fechas omitidas y tareas de listas fuera de la carpeta exportada |
| [Recordatorios de Apple](/es/data-sync/#importacion-de-recordatorios-de-apple-ios) | Una lista seleccionada en iOS | Títulos y notas de recordatorios incompletos | Fechas y otros campos, elementos omitidos y la opción de borrar el origen |
| [CSV de Mindwtr](/es/import/mindwtr-csv) | Un archivo CSV, o un ZIP de archivos CSV, con los nombres de columna documentados | Áreas, proyectos, secciones, estados, contextos, etiquetas, personas asignadas, prioridad, energía, fechas de inicio, límite, revisión y finalización, listas de comprobación, ubicación, orden manual y recurrencias admitidas | Las reglas de repetición que Mindwtr no puede expresar, que se informan junto con su fila; fechas ilegibles; identificadores repetidos; y filas omitidas por no tener título |

## Verificar o deshacer

1. Conserva la exportación original y crea una [copia de Mindwtr](/es/data-sync/backup-restore) reciente antes de importar.
2. Revisa los recuentos y avisos de la vista previa. Cancela si los totales de proyectos o tareas parecen incorrectos.
3. Tras importar, compara un proyecto y varias tareas representativas con el origen. Comprueba títulos, proyecto o estado, fechas, etiquetas o contextos, notas, listas de comprobación y recurrencias.
4. Si la asignación es incorrecta, toca **Deshacer importación** en el mensaje de resultado, o restaura la instantánea más tarde desde **Ajustes → Sincronización → Instantáneas de recuperación** (en iPhone y iPad con v1.4.0 o posterior, desde **Ajustes → Datos → Copia de seguridad → Instantáneas de recuperación**), corrige la exportación de origen e inténtalo de nuevo. Algunos importadores pueden duplicar tareas si cargas dos veces el mismo archivo.

## Métodos de migración alternativos

Si tu aplicación no aparece, usa una de las alternativas siguientes. Son deliberadamente más sencillas que los importadores nativos y resultan útiles para las muchas aplicaciones que exportan texto sin formato, CSV o JSON.

### Copiar y pegar

La alternativa más rápida es copiar una lista de tareas y pegarla en Adición rápida o Captura rápida.

Mindwtr usa las líneas vacías para decidir si crea una sola tarea o un lote:

- Si el texto pegado contiene alguna línea vacía, Mindwtr conserva todo como una sola tarea y une las líneas no vacías en un único título.
- Si no contiene líneas vacías, cada línea no vacía se convierte en una tarea independiente.

Desde la v1.4.1, la pregunta **¿Crear N tareas?** también ofrece **Crear como una sola tarea**. Así el texto pegado queda en una sola tarea: la primera línea es el título, y la sintaxis de adición rápida de esa línea sigue funcionando. Las demás líneas pasan a la descripción con sus saltos de línea. Si el texto contiene `/note:`, el texto anterior es el título y todo lo que sigue, en todas las líneas, pasa a la descripción. También cuenta el texto que ya escribiste, así que puedes escribir `Notas de la reunión /note:` y luego pegar las notas.

Escritorio:

1. Abre Adición rápida.
2. Pega varias líneas en el campo de tareas.
3. Si Mindwtr detecta un lote, confirma **Crear tareas**.

Dispositivo móvil:

1. Abre Captura rápida.
2. Pega varias líneas en el campo de tareas.
3. Toca Guardar y confirma la creación en bloque si Mindwtr detecta un lote.

En un lote, cada línea se analiza con la sintaxis de adición rápida de Mindwtr, por lo que puedes incluir metadatos en la propia línea:

```text
Email Bob about Q3 report +Work @computer #followup /due:friday
Book dentist appointment @phone
Outline conference talk +Speaking #ideas /note:Draft the rough structure first
```

Este método no reconstruye jerarquías profundas ni recurrencias, pero a menudo es la forma más limpia de trasladar las tareas que todavía importan.

### Texto sin formato

Si tu aplicación anterior puede exportar un archivo `.txt`, usa la importación de texto de Mindwtr desde la interfaz de captura.

Escritorio:

1. Abre Adición rápida.
2. Haz clic en **Importar .txt**.
3. Elige un archivo de texto sin formato.
4. Confirma la creación en bloque.

Dispositivo móvil:

1. Abre Captura rápida.
2. Toca **Más**.
3. Toca **Importar .txt**.
4. Elige un archivo de texto sin formato.
5. Confirma la creación en bloque.

Escribe una tarea por línea. Añade tokens de adición rápida en la misma línea cuando quieras que Mindwtr establezca metadatos durante la importación:

```text
Pay water bill +Home /due:2026-07-01
Renew passport +Personal @errands #admin
Send slides to Ana +Work /note:Use the final deck from the shared folder
```

Mindwtr usa órdenes explícitas de adición rápida como `/note:` en vez de un formato oculto de notas separadas por tabulaciones. Así, el archivo se puede leer antes de importarlo y usa el mismo analizador que la captura normal.

### Script para convertir CSV en texto de adición rápida

Para aplicaciones que exportan CSV pero no tienen un importador nativo en Mindwtr, convierte el CSV en un archivo de texto de adición rápida e importa después ese archivo `.txt`.

Mindwtr incluye un pequeño script auxiliar sin dependencias:

```bash
node scripts/migration/csv-to-quickadd-text.mjs export.csv \
  --output mindwtr-import.txt \
  --title "Title" \
  --project "Project" \
  --tags "Tags" \
  --contexts "Contexts" \
  --due "Due" \
  --note "Note"
```

El script escribe una línea de adición rápida por cada fila del CSV. Puede asignar:

- una columna de título al título de la tarea;
- una columna de proyecto o lista a `+Project`;
- etiquetas separadas por comas o punto y coma a `#tag`;
- contextos separados por comas o punto y coma a `@context`;
- una columna de fecha límite a `/due:...`;
- una columna de nota a `/note:...`.

Si tu CSV usa otros nombres de columna, pásalos mediante las opciones anteriores. Por ejemplo:

```bash
node scripts/migration/csv-to-quickadd-text.mjs tasks.csv \
  --output mindwtr-import.txt \
  --title "Task" \
  --project "List" \
  --tags "Categories" \
  --due "Due Date" \
  --note "Notes"
```

Este script es un punto de partida, no un importador específico compatible oficialmente. No conservará tareas anidadas, adjuntos, recurrencias ni campos propios de una aplicación a menos que lo adaptes. La [importación nativa desde CSV de Mindwtr](/es/import/mindwtr-csv) ya cubre casi todo aquello para lo que se escribió el script, y además conserva secciones, estados, listas de comprobación y áreas que el texto de adición rápida no puede expresar, así que recurre al script solo cuando necesites exactamente su salida.

### CLI, API local y MCP

Quienes tengan conocimientos técnicos pueden crear su propio importador sobre las superficies de automatización de Mindwtr:

- [API local](/es/power-users/local-api)
- [Servidor MCP](/es/power-users/mcp)
- `bun run mindwtr:cli -- --help` desde el repositorio.

Usa esta vía cuando tu aplicación anterior exporte JSON o CSV estructurado y necesites más control del que ofrece el texto sin formato. Estas herramientas pasan por el modelo de datos normal de Mindwtr, pero los scripts de migración personalizados son responsabilidad de quien los usa.

### Migración asistida por IA (MCP)

Si ya usas un agente de IA (Claude Desktop, Claude Code, Codex, Gemini CLI), el [Servidor MCP](/es/power-users/mcp) lo convierte en el importador más flexible de todos. Conecta el agente a Mindwtr, entrégale los datos de tu antigua aplicación en la forma en que existan (un CSV, una exportación JSON o incluso el archivo de base de datos SQLite de la aplicación) y describe la migración que quieres:

```text
Aquí está la base de datos SQLite de mi antigua aplicación. Lee sus
proyectos y tareas y créalos en Mindwtr: las listas como proyectos,
conserva fechas límite y notas, omite las tareas completadas.
```

El agente deduce el formato de origen por sí mismo, asigna los campos al modelo de datos de Mindwtr y crea áreas, proyectos y tareas con las mismas herramientas que una captura normal. Sin script de conversión y sin renombrar columnas: esta vía cubre aplicaciones que no tienen importador ni una exportación limpia.

Tres notas prácticas:

- Haz primero una [copia de seguridad](/es/data-sync/backup-restore). Las escrituras por MCP siguen el modelo de datos normal de Mindwtr, pero en esta vía no hay vista previa de importación ni deshacer directo; la recuperación se hace restaurando un snapshot.
- Migra primero un proyecto pequeño y revisa el resultado antes de entregar la base de datos completa.
- El contenido de la exportación pasa por el modelo de IA que utilices; comprueba antes que la política de datos de tu proveedor te resulta aceptable para tareas privadas.

## Si tu aplicación no aparece

Sigue este orden:

1. Comprueba si tu aplicación exporta a un formato que Mindwtr ya importe.
2. Exporta un CSV, renombra sus columnas con los nombres del [CSV de Mindwtr](/es/import/mindwtr-csv) e impórtalo de forma nativa. Es la alternativa con mayor fidelidad.
3. Prueba a copiar y pegar o usa texto sin formato para las tareas activas que aún necesites.
4. Usa el script auxiliar para CSV si quieres texto de adición rápida que puedas retocar a mano antes de importarlo.
5. Usa la API local, la CLI o MCP si necesitas una migración estructurada personalizada.

Si quieres un importador nativo para una aplicación concreta, abre una conversación o incidencia en GitHub e incluye:

- el nombre de la aplicación;
- el formato de exportación que ofrece;
- una muestra pequeña y anonimizada;
- los campos que más te importa conservar.

Los importadores nativos se priorizan según la demanda y la claridad con la que el formato de origen se pueda adaptar al modelo GTD de Mindwtr.
