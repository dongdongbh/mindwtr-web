# Servidor de API local

Mindwtr incluye un servidor de API REST local opcional para scripts e integraciones. En escritorio, se ejecuta dentro del binario de la aplicación y usa las mismas rutas de almacenamiento local que esta. El repositorio también incluye un asistente de Bun para desarrollo y scripts avanzados.

---

## Activación en escritorio

Las compilaciones de escritorio pueden iniciar la API REST local sin ejecutar el código fuente:

- Abre **Ajustes -> Avanzado**.
- Activa **Servidor de API local**.
- Mantén el puerto predeterminado `3456` o elige otro puerto de localhost.
- Copia el token de portador generado desde la misma tarjeta de ajustes.

La aplicación solo se vincula a `127.0.0.1` y requiere `Authorization: Bearer <token>` en cada solicitud. Los binarios móviles no exponen una API REST local.

### Asistente de desarrollo

El asistente del repositorio sigue disponible cuando quieras ejecutar la API fuera de la aplicación de escritorio o hacer que apunte a archivos explícitos.

---

## Inicio rápido

Desde la aplicación de escritorio:

```text
Settings -> Advanced -> Enable local API server
```

URL predeterminada:

```text
http://127.0.0.1:3456
```

Desde la raíz del repositorio con Bun:

```bash
bun install
MINDWTR_API_TOKEN=replace-with-a-strong-token bun run mindwtr:api -- --port 4317 --host 127.0.0.1
```

### Opciones

| Opción          | Valor predeterminado          | Descripción                 |
| --------------- | ---------------- | --------------------------- |
| `--port <n>`    | `4317`           | Puerto del servidor                 |
| `--host <host>` | `127.0.0.1`      | Dirección de enlace                |
| `--data <path>` | Valor predeterminado de la plataforma | Sobrescribe la ubicación de data.json |
| `--db <path>`   | Valor predeterminado de la plataforma | Sobrescribe la ubicación de mindwtr.db |
| `--dangerously-disable-auth` | desactivado | Ejecutar sin ningún token: inseguro y tampoco seguro para navegadores aunque sea en loopback |

### Variables de entorno

| Variable            | Descripción                                          |
| ------------------- | ---------------------------------------------------- |
| `MINDWTR_DATA`      | Sobrescribe la ubicación de data.json (si se omite `--data`) |
| `MINDWTR_DB_PATH`   | Sobrescribe la ubicación de mindwtr.db (si se omite `--db`)  |
| `MINDWTR_API_TOKEN` | **Obligatorio.** Token de portador que el asistente exige en cada solicitud; no arranca sin uno salvo que pases `--dangerously-disable-auth` |
| `MINDWTR_API_CORS_ORIGIN` | Opcional. Un origen http(s) exacto autorizado a llamar a la API; sin valor no se envían cabeceras CORS |

De forma predeterminada, la API resuelve tanto `data.json` como `mindwtr.db` mediante las rutas de plataforma de Mindwtr (con preferencia por los datos XDG en Linux).

---

## Autenticación

Las solicitudes a la API local de escritorio siempre requieren el token de portador que se muestra en **Ajustes -> Avanzado**:

```
Authorization: Bearer <token>
```

El asistente de Bun también requiere un token: sale de inmediato si no se establece `MINDWTR_API_TOKEN`, salvo que pases explícitamente `--dangerously-disable-auth` (pensado solo para pruebas de compatibilidad aisladas).

---

## Endpoints {#endpoints}

| Método   | Endpoint              | Descripción                   |
| -------- | --------------------- | ----------------------------- |
| `GET`    | `/health`             | Comprobación de estado → `{ ok: true }` |
| `GET`    | `/tasks`              | Enumera las tareas                    |
| `GET`    | `/tasks?status=next`  | Filtra por estado              |
| `GET`    | `/tasks?query=@work`  | Busca tareas                  |
| `GET`    | `/tasks?isFocusedToday=true` | Escritorio: filtra tareas marcadas, incluidas las futuras en espera |
| `GET`    | `/tasks?all=1`        | Incluye las completadas/archivadas         |
| `GET`    | `/tasks?deleted=1`    | Incluye las eliminadas de forma lógica          |
| `POST`   | `/tasks`              | Crea una tarea                   |
| `GET`    | `/tasks/:id`          | Obtiene una sola tarea               |
| `PATCH`  | `/tasks/:id`          | Actualiza una tarea                   |
| `DELETE` | `/tasks/:id`          | Elimina una tarea de forma lógica              |
| `POST`   | `/tasks/:id/complete` | Marca como completada                  |
| `POST`   | `/tasks/:id/archive`  | Marca como archivada              |
| `POST`   | `/tasks/:id/restore`  | Restaura una tarea eliminada de forma lógica   |
| `POST` | `/tasks/:id/reopen` | Escritorio: reabrir una tarea terminada ordinaria |
| `GET`    | `/projects`           | Enumera los proyectos                 |
| `POST` | `/projects` | Escritorio: crear proyecto |
| `GET` | `/projects/:id` | Escritorio: obtener un proyecto |
| `PATCH` | `/projects/:id` | Escritorio: actualizar proyecto |
| `DELETE` | `/projects/:id` | Escritorio: eliminar proyecto de forma lógica |
| `POST` | `/projects/:id/restore` | Escritorio: restaurar proyecto |
| `GET`    | `/areas`              | Enumera las áreas                    |
| `POST` | `/areas` | Escritorio: buscar, crear o restaurar un área |
| `GET` | `/areas/:id` | Escritorio: obtener un área |
| `PATCH` | `/areas/:id` | Escritorio: actualizar un área |
| `GET`    | `/v1/areas`           | Alias de compatibilidad para las áreas |
| `GET` | `/sections` | Listar secciones, opcionalmente `?projectId=`; compatible en escritorio |
| `GET` | `/people` | Escritorio: listar personas gestionadas |
| `POST` | `/sections` | Crear sección |
| `GET`    | `/sections/:id`       | Asistente: obtiene una sección        |
| `PATCH` | `/sections/:id` | Escritorio: renombrar sección; herramienta Bun: actualizar sección |
| `DELETE` | `/sections/:id`       | Asistente: elimina una sección        |
| `GET`    | `/search?query=...`   | Busca tareas y proyectos       |

**Completar tareas recurrentes en escritorio.** La API de escritorio reconoce las reglas base `daily`, `weekly`, `monthly` y `yearly`, con la estrategia `strict` (calendario fijo) o `fluid` (tras completar). Al completar una tarea activa con una de estas reglas, devuelve `409` / `recurrence_requires_app` si `relativeStartOffset` no es null, `byDay` o `byMonthDay` no están vacíos, o existe una cadena `rrule` no vacía, incluida `FREQ=DAILY`. Alcanzar el límite de repeticiones no evita estas restricciones.

La API también devuelve `409` / `recurrence_requires_app` cuando no puede calcular las siguientes fechas con seguridad: un número de repeticiones o un día de anclaje que no es un número entero, una fecha que no puede leer o una hora local que un cambio de horario de verano salta o repite. Una tarea vencida con fecha de inicio se completa y se pone al día como en la aplicación. El rechazo deja la tarea y sus sucesoras sin cambios; completa esa ocurrencia en la aplicación.

Una finalización aceptada no crea sucesora si count o until pone fin a la serie. Completar una tarea que ya está completada no cambia nada; completar una tarea archivada es una corrección sin sucesora. Archivar nunca crea una sucesora. Las reglas de recurrencia almacenadas que no se reconocen no generan sucesora.

Las filas marcadas con **Escritorio** solo existen en la API local de la aplicación de escritorio. Las filas marcadas con **Asistente** solo existen en el asistente de Bun, que además las responde con el prefijo `/v1/` (`/v1/sections`).

La API local de escritorio acepta `isFocusedToday=true`/`1` e `isFocusedToday=false`/`0`. Con `true` o `1`, devuelve las tareas marcadas con estrella, incluidas las próximas acciones con inicio futuro en espera de Foco. Con `false` o `0`, devuelve las tareas sin esa marca, incluidos los registros antiguos que no contienen el campo. Si omites el parámetro, la lista no se filtra por este campo. Los demás valores devuelven `400`.

Aquí `query` es una búsqueda de texto plano: el valor se pasa a minúsculas y se comprueba como subcadena contra el título, la descripción, el estado, las etiquetas, los contextos, los identificadores de proyecto y área y las notas de apoyo de la tarea. No es el lenguaje de operadores. `status:`, `context:`, `tag:`, `due:<=7d`, las frases entre comillas y la `-negación` pertenecen al buscador de la aplicación, al `--query` de la CLI y al listado de tareas del servidor MCP; enviados aquí se comparan como caracteres literales y normalmente no devuelven nada.

### Formas de las respuestas

**Tarea (parcial)**
```json
{
  "id": "uuid",
  "title": "Task title",
  "status": "inbox",
  "projectId": "uuid",
  "dueDate": "2026-01-25T12:00:00.000Z",
  "tags": ["#work"],
  "contexts": ["@email"],
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**Proyecto (parcial)**
```json
{
  "id": "uuid",
  "title": "Project name",
  "status": "active",
  "color": "#94a3b8",
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**Área**
```json
{
  "id": "uuid",
  "name": "Area name",
  "color": "#94a3b8",
  "icon": "briefcase",
  "order": 0,
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z"
}
```

### Cuerpo para crear una tarea

```json
{
  "input": "Call Alice",
  "title": "Alternative title",
  "props": {
    "status": "next",
    "contexts": ["@phone"],
    "tags": ["#errands"]
  }
}
```

En escritorio se usa `title` cuando está presente; de lo contrario, se usa `input`, y se aplican las `props` explícitas. El asistente de Bun ejecuta además `parseQuickAdd` para `input`.

### Escrituras seguras de tareas en escritorio (v1.3.8) {#safe-writes}

La API integrada de escritorio admite los controles de escritura segura siguientes. El asistente Bun actualizado también admite versiones en listas de tareas, PATCH/complete/archive condicionales, reintentos seguros de creación y detección de PATCH sin cambios. Estas garantías no se extienden a la CLI ni a la API de Cloud.

**Asistente Bun.** Obtén cada versión opaca del servidor y espacio de trabajo que recibirá la escritura; los tokens de escritorio y del asistente no son intercambiables. El asistente usa las mismas respuestas, rutas protegidas `/v1/tasks` para crear/PATCH y `/v2/tasks/:id/complete` o `/archive`, códigos de conflicto y límites de siete días/10.000 recibos vigentes descritos aquí. Sus recibos son registros SQLite locales separados, excluidos del espejo JSON y de la sincronización entre dispositivos. El estado autenticado añade `implementation: "bun-helper"`, `apiVersion: 2` y las cuatro capacidades de escritura/versiones; no anuncia `conditionalTaskListGet` ni `referenceLists`. Los servidores antiguos pueden devolver solo `{ "ok": true }`; eso no demuestra compatibilidad.

**Actualizaciones condicionales.** La lectura de una tarea individual devuelve `{ "task": { ... }, "version": "sha256-..." }` con una cabecera `ETag` que contiene la versión entre comillas. Las respuestas de creación y PATCH también devuelven una versión. Trátala como un valor opaco; el valor numérico `rev` de una tarea por sí solo no es el validador.

Al actualizar, envía en `If-Match` la versión que realmente has revisado:

```bash
curl -s -X PATCH "http://127.0.0.1:3456/v1/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'If-Match: "<version-from-read>"' \
  -d '{"description":"Revised description"}'
```

Si la tarea ha cambiado, el servidor devuelve `412` con `code: "task_version_conflict"` y no aplica el parche. Vuelve a leerla y concilia los cambios antes de intentar otra actualización. Omitir `If-Match` mantiene el comportamiento incondicional. Se acepta una lista de etiquetas de entidad separadas por comas; las etiquetas débiles nunca satisfacen la comparación fuerte. `If-Match: *` solo comprueba la existencia, por lo que no protege frente a ediciones de una tarea existente.

`GET /tasks` también devuelve un mapa `versions` al mismo nivel, cuyas claves son los ID de las tareas: `{ "tasks": [ ... ], "versions": { "task-id": "sha256-..." } }`. Cada token coincide con el de la misma tarea al leerla individualmente; los objetos de tarea no cambian. Antes de preparar una edición, use el token de la instantánea de la lista que revisó.

**Completar y archivar con condición.** La API de escritorio acepta `If-Match` en `POST /tasks/:id/complete` y `/archive`. Una solicitud obsoleta devuelve `412` / `task_version_conflict` sin modificar la tarea ni crear la siguiente instancia recurrente. Las respuestas correctas incluyen `version` al mismo nivel y un `ETag` fuerte. Se mantienen las restricciones de recurrencia existentes.

Para exigir esta protección cuando se desconoce la versión de escritorio, use `POST /v2/tasks/:id/complete` o `/v2/tasks/:id/archive`; estas rutas requieren un `If-Match` válido. Las versiones antiguas devuelven `404`. Nunca recurra después a la acción sin protección. El alias existente `/v1/tasks/:id/complete` no basta: la versión 1.3.8 lo acepta sin comprobar `If-Match`.

**Detección de capacidades.** `GET /health` autenticado informa de `apiVersion: 2` y `capabilities: { "taskListVersions": true, "conditionalTaskPatch": true, "idempotentTaskCreate": true, "conditionalTaskActions": true, "conditionalTaskListGet": true, "referenceLists": true, "ordinaryTaskReopen": true, "sectionCreate": true, "sectionRename": true, "areaCreate": true }`. Esto describe el contrato de la API de escritorio, no la versión de la aplicación. Los servidores antiguos pueden devolver solo `{ "ok": true }`; esa respuesta no implica protección.

**Reintentos seguros de creación.** Incluye un `Idempotency-Key` al crear una tarea:

```bash
curl -s -X POST 'http://127.0.0.1:3456/v1/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: capture-2026-11-04-001' \
  -d '{"title":"Call Alice","props":{"status":"next"}}'
```

Usa una clave nueva para cada creación que quieras realizar. Si se pierde la respuesta, reintenta con la misma clave y el mismo contenido JSON. El orden de los campos del objeto no importa; los valores modificados o el orden de los elementos de los arrays sí. El servidor devuelve el resultado de creación original sin crear otra tarea. Reutilizar una clave con un contenido diferente devuelve `409` con `code: "idempotency_conflict"`.

Las claves deben contener entre 1 y 128 caracteres ASCII visibles. Los comprobantes sobreviven a los reinicios de la aplicación y su ámbito se limita al espacio de trabajo y a la credencial de la API. Rotar el token o cambiar de espacio de trabajo inicia un ámbito diferente. Los comprobantes siguen siendo válidos durante siete días, con un máximo de 10.000 comprobantes sin caducar por espacio de trabajo; al alcanzar ese límite, se rechazan las nuevas creaciones con clave con `409` / `idempotency_capacity` en vez de descartar comprobantes válidos. Una vez caducado el comprobante, un reintento puede crear una tarea nueva. Esto no es una garantía ilimitada de ejecución exactamente una vez.

Los comprobantes almacenan localmente la respuesta de creación original. Caducan a los siete días; las filas caducadas se eliminan durante transacciones posteriores de creación con clave que finalicen correctamente. Una repetición devuelve la respuesta original aunque la tarea se haya editado, eliminado o purgado desde entonces. Nunca restaura la tarea antigua ni sobrescribe esos cambios posteriores; vuelve a leerla para consultar su estado actual.

Las rutas habituales de `/tasks` también aceptan estas cabeceras. Los alias `/v1/tasks` para crear y `/v1/tasks/:id` para PATCH permiten a los clientes exigir esta implementación de escritorio más reciente: las versiones antiguas de escritorio devuelven `404` en vez de ignorar las cabeceras de forma silenciosa. No recurras a una escritura sin protección tras esa respuesta.

**Actualizaciones sin cambios.** Un PATCH válido cuyo estado final normalizado no haya cambiado se completa correctamente sin reescribir la tarea ni incrementar `rev`, `revBy` o `updatedAt`. Una normalización que realmente repare o cambie un campo sigue siendo una edición.

**Listas de tareas condicionales.** `GET /tasks` y `/v1/tasks` devuelven un `ETag` fuerte con el prefijo `task-list-sha256-` y `Cache-Control: private, no-cache`. Envía esa etiqueta entre comillas en `If-None-Match` para la misma consulta. Si no hay cambios, la respuesta es `304` sin cuerpo; de lo contrario, devuelve la lista completa y una etiqueta nueva. Se aceptan etiquetas débiles, listas de etiquetas y `*`. La autenticación sigue siendo obligatoria; las cabeceras o filtros inválidos devuelven `400`.

La etiqueta cubre los filtros efectivos y toda la instantánea devuelta, incluidas las versiones de las tareas. Usa `?all=1&deleted=1` para incluir los registros de eliminación conservados. Esto ahorra transferencia, pero sigue leyendo y calculando el hash de la instantánea en O(n); no es un flujo incremental de cambios ni paginación REST. Las etiquetas de colección no sirven como versiones para escribir tareas.

**Listas de referencias.** `GET /sections` devuelve `{ "sections": [ ... ] }`, con un filtro opcional por `projectId` exacto; `GET /people` devuelve `{ "people": [ ... ] }`. Ambas excluyen registros eliminados salvo con `deleted=1`, aceptan alias `/v1/` y funcionan con las escrituras desactivadas. Los registros conservan sus campos; no se filtran por el estado del proyecto padre.

**Editar secciones en escritorio (a partir de la versión 1.4.0).** Con la escritura habilitada, envía `POST /sections` con `{"projectId":"p1","title":"Planificación"}` o `PATCH /sections/:id` con `{"title":"Investigación"}`. Ambos devuelven `{"section": ...}`. La comparación dentro del proyecto ignora mayúsculas y espacios exteriores. Repetir la creación devuelve el mismo ID con `existing: true`. Si otra sección ya usa el nuevo título, la respuesta es `409 section_name_conflict` y las tareas conservan su sección. Consulta `sectionCreate` y `sectionRename` en la respuesta autenticada de `/health`.

**Reabrir tareas.** `POST /tasks/:id/reopen` acepta el cuerpo opcional `{ "status": "next" }`. El estado de destino predeterminado es `next`; también admite `inbox`, `waiting` y `someday`. Reabre una tarea ordinaria en estado `done` o `archived`, incluida una tarea cancelada, conservando su identidad y contenido. Borra sus marcas de finalización, cancelación y archivo y restablece su orden en el tablero como un cambio de estado normal. No restaura elementos de la Papelera ni contenedores inexistentes o eliminados.

Si es necesario, reabrir reactiva el proyecto padre archivado y restaura las secciones elegibles eliminadas por ese archivo, en una sola transacción. Las demás tareas terminadas siguen terminadas; se retiran sus marcas de pertenencia al archivado del proyecto. No se restauran las secciones eliminadas de forma independiente ni las modificadas después del archivo. Una tarea en estado final con metadatos de recurrencia devuelve `409` / `recurrence_requires_app` sin tocar su sucesora; este endpoint no deshace una serie recurrente.

Usa `If-Match` opcionalmente para protegerte frente a ediciones simultáneas. Una respuesta correcta devuelve `{ "task": { ... }, "version": "sha256-..." }` y un ETag. Repetir el estado activo solicitado no cambia nada, pero otro estado activo provoca un conflicto; usa PATCH para la clasificación normal. Una versión obsoleta sigue devolviendo `412`, incluso al reintentar el mismo estado. Los servidores antiguos devuelven `404`; nunca recurras a PATCH para reabrir.

**Crear áreas.** `POST /areas` acepta `{ "name": "Work", "props": { "color": "#3b82f6", "icon": "Briefcase" } }`; `props` es opcional. Una respuesta correcta devuelve `200` con `{ "area": { ... } }`. Se quitan los espacios al principio y al final de los nombres y se comparan sin distinguir mayúsculas de minúsculas. Si coincide un área no eliminada, se devuelve sin cambios con `existing: true` solo en la respuesta, ignorando el color y el icono enviados. Si no, se restaura una coincidencia eliminada con el mismo ID o se crea un área nueva.

La restauración sigue las reglas existentes de la aplicación: solo se restauran los elementos secundarios eliminados por la misma cascada antigua; los eliminados de forma independiente siguen eliminados, y las tareas o proyectos desvinculados no se reasignan. Los cambios de metadatos solicitados respetan los colores personalizados de los proyectos. Todas las filas afectadas se guardan juntas.

### Escritura de proyectos en escritorio

La API integrada de escritorio permite crear, obtener, actualizar, eliminar de forma lógica y restaurar proyectos. Para crear un proyecto, `title` es obligatorio; `areaId`, `color`, `status`, `isSequential` y `order` son opcionales. Las actualizaciones aceptan los mismos campos editables. Crear, obtener, actualizar y restaurar devuelven el proyecto guardado como `{ "project": { ... } }`; eliminar devuelve `{ "ok": true }`.

Envía las opciones de creación dentro de `props`, por ejemplo `{ "title": "Plan the move", "props": { "isSequential": true } }`; los campos PATCH van directamente en el cuerpo. `sequentialScope` acepta `project` o `section`. El `status` del proyecto acepta `active`, `someday`, `waiting` o `archived`. Usa `areaId: null` para quitar el área. Archivar y reactivar un proyecto sigue las reglas de la aplicación para tareas y secciones. En PATCH, los proyectos inexistentes devuelven `404`; los eliminados o purgados devuelven `409`.

`GET /projects/:id` también devuelve un proyecto almacenado que se eliminó de forma lógica, para que un script pueda inspeccionarlo antes de restaurarlo. `DELETE /projects/:id` elimina de forma lógica el proyecto y sus secciones activas, y desvincula las tareas activas en vez de eliminarlas o cambiar su estado. `POST /projects/:id/restore` restaura el proyecto y los elementos secundarios eliminados por la misma cascada antigua, pero no vuelve a vincular las tareas desvinculadas por una eliminación actual. Repetir la eliminación o restauración es seguro y no cambia el estado actual. Los cambios de ciclo de vida de un proyecto purgado devuelven `409`.

**Crear un proyecto secuencial:**

```bash
curl -s -X POST "http://127.0.0.1:3456/projects" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Plan the move","props":{"isSequential":true}}' | jq .
```

**Cambiar un proyecto existente a paralelo:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/projects/$PROJECT_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"isSequential":false}' | jq .
```

### Editar áreas en escritorio

`GET /areas/:id` y `PATCH /areas/:id` devuelven `{ "area": { ... } }`. Ambos devuelven `404` para áreas desconocidas o eliminadas. Estos endpoints pertenecen a la API integrada de escritorio, no al auxiliar Bun.

PATCH acepta un objeto no vacío que contenga únicamente `name`, `color`, `icon` y `order`. `name` debe ser una cadena no vacía; se recortan los espacios de los extremos. `color` e `icon` aceptan cadenas o `null` para borrar el campo. `order` debe ser un número finito; se permiten fracciones y valores negativos. Los campos desconocidos, tipos inválidos, nombres en blanco y objetos vacíos devuelven `400`.

Si el nombre coincide con otra área no eliminada tras recortar espacios e ignorar mayúsculas y minúsculas, se devuelve `409` sin cambios. La API nunca fusiona áreas implícitamente. Los cambios de nombre y color mantienen el comportamiento de la app para los metadatos de proyectos relacionados y se guardan juntos. Borrar el color del área también restablece el color predeterminado (`#94a3b8`) de sus proyectos vinculados. `order` modifica la posición numérica de esta área; no es una operación de reordenación por lotes. La creación y eliminación de áreas quedan fuera de estos endpoints.

```bash
curl -s -X PATCH "http://127.0.0.1:3456/areas/$AREA_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"name":"Work","color":"#94a3b8","order":2}' | jq .
```

### Clasificación de tareas en escritorio

Usa `PATCH /tasks/:id` con `status` para mover una tarea activa entre `inbox`, `next`, `waiting`, `someday` y `reference`. Sigue usando las acciones específicas `/complete`, `/archive` y `/restore` para esas operaciones. PATCH no acepta estados terminales.

PATCH no puede reabrir una tarea completada o archivada (`409`); vuelve a abrirla primero en la aplicación. Restaura una tarea eliminada con `/restore` antes de clasificarla. Las tareas purgadas no se pueden clasificar.

Establecer `relativeStartOffset`, o cambiar `dueDate` en una tarea que ya tiene ese desplazamiento, hace que la API calcule el inicio a partir de la fecha de vencimiento. Si no puede leer esa fecha de vencimiento, por ejemplo `2026-12-25 09:00` o `soon`, devuelve `409` con un texto `error` y sin `code`. La tarea permanece sin cambios. Establece el inicio en la aplicación o envía una fecha de vencimiento como `2026-12-25` o `2026-12-25T09:00`. Un desplazamiento en minutos u horas necesita una fecha de vencimiento con hora; si solo hay fecha, la API borra el desplazamiento.

Mover una tarea a `inbox`, `next`, `waiting` o `someday` dentro de un proyecto archivado devuelve `409`. Reactiva primero el proyecto con `PATCH /projects/:id` y `{"status":"active"}`, o mueve la tarea fuera de ese proyecto en el mismo PATCH de la tarea.

**Mover una tarea de la bandeja de entrada a próximas acciones:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"status":"next"}' | jq .
```

---

## Ejemplos

**Enumerar las siguientes acciones:**

```bash
curl -s 'http://127.0.0.1:3456/tasks?status=next' \
  -H 'Authorization: Bearer <token>' | jq .
```

**Crear con propiedades explícitas:**

```bash
curl -s -X POST 'http://127.0.0.1:3456/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Call Alice","props":{"status":"next","contexts":["@phone"],"tags":["#errands"]}}' | jq .
```

**Completar una tarea:**

```bash
curl -s -X POST "http://127.0.0.1:3456/tasks/$TASK_ID/complete" \
  -H 'Authorization: Bearer <token>' | jq .
```

---

## Herramienta de CLI

También está disponible una interfaz de línea de comandos más sencilla:

```bash
# Add a task
bun mindwtr:cli -- add "Call mom @phone #family"

# List active tasks
bun mindwtr:cli -- list

# List with filters
bun mindwtr:cli -- list --status next --query "due:<=7d"

# Read or update a task
bun mindwtr:cli -- get <taskId>
bun mindwtr:cli -- update <taskId> '{"status":"next"}'

# Complete a task
bun mindwtr:cli -- complete <taskId>

# Archive, delete, or restore
bun mindwtr:cli -- archive <taskId>
bun mindwtr:cli -- delete <taskId>
bun mindwtr:cli -- restore <taskId>

# Search
bun mindwtr:cli -- search "@work"

# List projects
bun mindwtr:cli -- projects
```

### Referencia de la CLI

| Comando      | Ejemplo                                      | Notas                                |
| ------------ | -------------------------------------------- | ------------------------------------ |
| `add`        | `mindwtr:cli -- add "Call mom @phone"`       | Usa el análisis de adición rápida               |
| `list`       | `mindwtr:cli -- list --status next`          | Admite `--all`, `--deleted`, `--query` |
| `get`        | `mindwtr:cli -- get <taskId>`                | Imprime el JSON completo de la tarea                |
| `update`     | `mindwtr:cli -- update <taskId> '{"status":"next"}'` | Aplica un parche JSON         |
| `search`     | `mindwtr:cli -- search "@work due:<=7d"`     | Busca tareas/proyectos              |
| `complete`   | `mindwtr:cli -- complete <taskId>`           | Marca la tarea como completada                   |
| `archive`    | `mindwtr:cli -- archive <taskId>`            | Marca la tarea como archivada               |
| `delete`     | `mindwtr:cli -- delete <taskId>`             | Elimina la tarea de forma lógica                    |
| `restore`    | `mindwtr:cli -- restore <taskId>`            | Restaura una tarea eliminada              |
| `projects`   | `mindwtr:cli -- projects`                    | Enumera los proyectos activos                |

---

## Notas de seguridad

- El servidor está pensado para ejecutarse en `127.0.0.1` (localhost). No lo expongas públicamente salvo que comprendas los riesgos.
- El acceso a la API de escritorio requiere el token de portador generado en Ajustes. Mantén ese token en privado.
- Si necesitas acceso remoto al asistente de Bun, establece `MINDWTR_API_TOKEN` y coloca el servidor detrás de un proxy inverso autenticado.

---

## Véase también

- [Guía para desarrolladores](/es/developers/developer-guide)
- [API de Cloud](/es/developers/cloud-api)
