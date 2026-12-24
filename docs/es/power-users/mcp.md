# Servidor MCP

Mindwtr ofrece un servidor opcional de **MCP (Model Context Protocol)**. Esto te permite conectar agentes de IA (como **Claude Desktop**, **Claude Code**, **OpenAI Codex** o **Gemini CLI**) a tu base de datos local de Mindwtr, a la API local de escritorio o a un endpoint autoalojado de Mindwtr Cloud.

El asistente independiente usa **stdio** de forma predeterminada.

> Referencia de implementación: [apps/mcp-server/README.md](https://github.com/dongdongbh/Mindwtr/blob/main/apps/mcp-server/README.md). Si ese README difiere del código actual del servidor o de los esquemas generados de las herramientas MCP, prevalecen el código y los esquemas.

---

## Binarios de la aplicación frente al asistente MCP

El asistente MCP independiente sigue disponible como [`mindwtr-mcp`](https://www.npmjs.com/package/mindwtr-mcp) y figura en el [Registro MCP](https://registry.modelcontextprotocol.io/) público.

[![npm](https://img.shields.io/npm/v/mindwtr-mcp?logo=npm&color=cb3837)](https://www.npmjs.com/package/mindwtr-mcp)

**No** necesitas ejecutar toda la aplicación desde el código fuente para usar MCP. Usa el binario normal de la aplicación de escritorio para tus tareas y deja que tu cliente MCP inicie `mindwtr-mcp` con `npx`, o instálalo globalmente con npm. Haz que el asistente apunte al archivo `mindwtr.db` local de la aplicación de escritorio, o usa el backend de API local que se describe a continuación.

En escritorio, las rutas predeterminadas de la base de datos aparecen más abajo, en [Ubicaciones predeterminadas de la base de datos](#ubicaciones-predeterminadas-de-la-base-de-datos). Los binarios móviles no exponen un servidor MCP local.

## MCP integrado en escritorio

La aplicación de escritorio incluye un servidor MCP en **Ajustes → Integraciones → Servidor MCP local (avanzado)**. Se ejecuta dentro de la aplicación y comparte las operaciones internas con la API local. No se necesita Node, npm, Bun ni un asistente independiente, y el interruptor de la API local puede permanecer desactivado. MCP está desactivado y es de solo lectura de forma predeterminada.

Activa el servidor y mantén Mindwtr abierto. Cerrar a la bandeja lo mantiene disponible; desactivar MCP o salir de la aplicación lo detiene. Los clientes deben admitir Streamable HTTP autenticado. El endpoint predeterminado es:

```text
http://127.0.0.1:8722/mcp
```

Los controles siguientes añaden la copia de la configuración de Codex, un puerto configurable y permisos de escritura separados. Las versiones anteriores usan un puerto fijo y un único interruptor **Permitir cambios**.

### Conectar Codex

Selecciona **Copiar para Codex** y añade el TOML copiado a `~/.codex/config.toml`. Si ese archivo ya contiene `mcp_servers.mindwtr`, reemplaza esa entrada en lugar de añadir una duplicada. Conserva el resto de tu configuración. Mindwtr copia el texto; no edita los archivos de Codex.

La configuración copiada tiene esta estructura, con tu endpoint y token actuales:

```toml
[mcp_servers.mindwtr]
url = "http://127.0.0.1:8722/mcp"

[mcp_servers.mindwtr.http_headers]
Authorization = "Bearer <token from Mindwtr>"
```

Reinicia o vuelve a conectar tu cliente Codex después de cambiar su configuración. **Copiar datos de conexión** proporciona JSON para los clientes que usan `mcpServers`; los clientes que solo admiten stdio siguen necesitando el asistente independiente.

### Permisos y puerto

**Permitir editar tareas y proyectos** permite crear, editar, completar y restaurar tareas, y crear o editar proyectos. En **Avanzado**, activa **Permitir archivar** y **Permitir eliminar** por separado si los necesitas. Cada permiso es independiente y todos empiezan desactivados en una instalación nueva. Las instalaciones existentes que activaron **Permitir cambios** conservan su permiso de eliminación anterior; puedes desactivarlo sin desactivar la edición. Archivar requiere una nueva autorización explícita.

La herramienta integrada `mindwtr_archive_task` archiva mediante la operación existente de la aplicación. No completa una tarea ni genera su siguiente recurrencia. Una actualización que combine ediciones habituales con cambios de archivo o cancelación requiere ambos permisos. La eliminación es lógica. Estos ajustes se aplican al servidor integrado, no al asistente independiente ni a la API local separada.

**Avanzado** también permite elegir un puerto entre 1024 y 65535. Guárdalo y copia los datos de conexión actualizados para tu cliente. Si otro proceso ocupa el puerto, elige uno libre o resuelve el conflicto y usa **Volver a intentar**. El servidor siempre se vincula a `127.0.0.1`.

Los clientes de IA conectados pueden leer los datos expuestos por estas herramientas y enviarlos a su proveedor. Mantén privado el token copiado. Regenerarlo desconecta los clientes existentes, que necesitarán el nuevo token.

Este endpoint sirve a clientes del mismo ordenador. No proporciona acceso remoto desde ChatGPT, un túnel ni un servicio alojado. Las aplicaciones móviles no lo alojan.

---

## Requisitos

Estos requisitos se aplican al asistente independiente.

- **Node.js 22+** para instalaciones sin compilador: la dependencia de SQLite incluye binarios precompilados para Node 22 y versiones posteriores. Node 20 aún puede ejecutar el servidor, pero las instalaciones necesitan herramientas de compilación de C++
- Las instalaciones que solo usan la API pueden omitir el complemento SQLite opcional con `--omit=optional`.
- **npm** u otro ejecutor de paquetes de Node para el paquete `mindwtr-mcp` publicado
- Una base de datos local de Mindwtr (`mindwtr.db`) para el modo SQLite, una API local de escritorio en ejecución y su token de portador para el modo API, o una URL autoalojada de Mindwtr Cloud y un token de portador para el modo Cloud
- **Bun** solo si ejecutas el asistente desde el árbol de código fuente

Para el **modo SQLite con npm 12**, autoriza el script de instalación de la dependencia SQLite; de lo contrario, una instalación correcta puede fallar al iniciar por la ausencia del módulo nativo. Para `npx` o instalaciones globales, autoriza solo `better-sqlite3`:

```bash
npx --allow-scripts=better-sqlite3 -y mindwtr-mcp --db "/path/to/mindwtr.db"
npm install -g --allow-scripts=better-sqlite3 mindwtr-mcp
```

En las configuraciones MCP con `npx`, añade `"--allow-scripts=better-sqlite3"` antes de `"mindwtr-mcp"` en `args`. Para una instalación local existente, ejecuta `npm install-scripts approve better-sqlite3` y después `npm rebuild better-sqlite3` desde ese proyecto. Revisa la dependencia antes de autorizarla; no habilites todos los scripts.

### Ubicaciones predeterminadas de la base de datos

- **Linux:** `~/.local/share/mindwtr/mindwtr.db`
- **Linux (Snap):** `~/snap/mindwtr/current/.local/share/mindwtr/mindwtr.db`
- **macOS:** `~/Library/Application Support/mindwtr/data/mindwtr.db`
- **Windows:** `%APPDATA%\mindwtr\data\mindwtr.db`

Ruta adicional de macOS para compilaciones aisladas:

- `~/Library/Containers/tech.dongdongbh.mindwtr/Data/Library/Application Support/mindwtr/data/mindwtr.db`

Las rutas de macOS y Windows de arriba son para v1.3.2 y posteriores. Antes de v1.3.2 la base de datos estaba directamente en la carpeta `mindwtr`, por ejemplo `%APPDATA%\mindwtr\mindwtr.db`. En Linux no cambió nada.

Espacios de trabajo de escritorio: cuando la app de escritorio tiene abierto otro espacio de trabajo, el servidor abre la base de datos de ese espacio (`workspaces/<id>/mindwtr.db` dentro de la carpeta de datos) e indica su ruta en stderr. El servidor lee el espacio abierto al iniciarse, así que reinícialo después de cambiar de espacio en la app.

Puedes sobrescribir la ubicación de la base de datos local con:

- `--db /path/to/mindwtr.db`
- Variable de entorno: `MINDWTR_DB_PATH` o `MINDWTR_DB`

Para el modo Cloud autoalojado, usa:

- `--cloud-url https://mindwtr.example.com` o `MINDWTR_MCP_CLOUD_URL`
- `--cloud-token <token>` o `MINDWTR_MCP_CLOUD_TOKEN`
- `--cloud-allow-insecure-http=true` opcional para despliegues HTTP privados de confianza

---

## Instalación y configuración

Con el asistente independiente, los clientes MCP ejecutan el servidor como subproceso. Debes indicarles **el comando** y pasar los argumentos.

Comando recomendado sin instalación para clientes MCP:

```json
{
  "command": "npx",
  "args": [
    "-y",
    "mindwtr-mcp",
    "--db",
    "/path/to/mindwtr.db"
  ]
}
```

El paquete es de solo lectura de forma predeterminada. Añade `--write` únicamente cuando quieras explícitamente que un cliente de IA añada, actualice, complete o elimine datos de Mindwtr. Desde MCP 1.1.17, `MINDWTR_MCP_WRITE=true` también habilita las escrituras. Si se definen ambos, prevalece la opción `--write`, por lo que `--write=false` mantiene el servidor en solo lectura.

### Escrituras seguras de tareas (v1.3.8)

El servidor MCP integrado de escritorio y el **modo de API local** del asistente independiente admiten lo siguiente:

- `mindwtr_get_task` devuelve un campo `version` al mismo nivel que `task`. Las respuestas de creación y actualización de tareas también lo incluyen.
- `mindwtr_update_task` acepta el argumento opcional `expectedVersion`. Pasa la versión de la lectura que usaste para preparar la edición. Una discrepancia devuelve `task_version_conflict`; vuelve a leer la tarea y concilia los cambios en vez de reintentar automáticamente con una versión recién obtenida.
- `mindwtr_list_tasks` devuelve `versions` al mismo nivel, con los ID de tarea como claves, sin modificar los objetos de tarea. `mindwtr_complete_task` acepta el argumento opcional `expectedVersion` tanto en MCP de escritorio como en el modo Local API independiente; también lo acepta `mindwtr_archive_task` del servidor integrado. Si no coincide, la tarea y sus siguientes instancias recurrentes no cambian. La finalización protegida del asistente usa una nueva ruta `/v2` y nunca recurre a una acción sin protección en versiones antiguas.
- `mindwtr_add_task` acepta el argumento opcional `idempotencyKey`. Si se pierde una respuesta, reutiliza la misma clave y los mismos argumentos para obtener el resultado de creación original sin duplicar la tarea. Una entrada diferente con esa clave devuelve `idempotency_conflict`.
- Una actualización de tarea que realmente no cambie nada mantiene intactas su revisión y su fecha de modificación.

Los comprobantes de creación duran siete días, su ámbito se limita al espacio de trabajo y a la credencial, y sobreviven a los reinicios. Hay un límite de 10.000 comprobantes sin caducar por espacio de trabajo. Una repetición no deshace ediciones posteriores ni restaura una tarea eliminada. Consulta [escrituras seguras de tareas](/es/power-users/local-api#safe-writes) para conocer los detalles sobre retención, capacidad y HTTP.

Estos argumentos no se admiten en los modos SQLite directo ni Cloud del asistente. El asistente usa rutas versionadas para las escrituras protegidas de la API local, de modo que una versión antigua de escritorio falla sin realizar silenciosamente una escritura sin protección. Sin estos argumentos opcionales, las escrituras mantienen su comportamiento actual; el asistente nunca reintenta una escritura automáticamente.

### Modo de API local de escritorio

En modo Local API, el asistente API Bun actualizado también proporciona escrituras protegidas y versiones en listas. Conserva los tokens con su servidor y espacio de trabajo originales; los recibos son registros locales separados, con siete días de retención y un máximo de 10.000 vigentes. Consulta las capacidades del servidor conectado.

> Requiere mindwtr-mcp 1.1.11 o posterior.

Activa la **API local** de la aplicación de escritorio en Ajustes y copia su token de portador. Mantén la aplicación y la API en ejecución. Este backend usa los endpoints REST de la aplicación y nunca abre una base de datos ni recurre a SQLite.

Para una instalación que solo use la API, omite el complemento nativo SQLite opcional:

```bash
npm install -g --omit=optional mindwtr-mcp
```

Configura tu cliente MCP para pasar el token mediante su entorno, en lugar de incluirlo en los argumentos de la línea de comandos:

```json
{
  "command": "mindwtr-mcp",
  "args": ["--api-url", "http://127.0.0.1:3456"],
  "env": {
    "MINDWTR_MCP_API_TOKEN": "<token from desktop settings>"
  }
}
```

Usa el puerto que aparece en Ajustes. `MINDWTR_MCP_API_URL` puede sustituir a `--api-url`. Las URL deben usar literalmente `127.0.0.1` (la API local de escritorio solo escucha ahí), sin credenciales, ruta, consulta ni fragmento; se rechazan las redirecciones. No combines las opciones de API con las de Cloud/`--db`. En el modo API se ignoran las variables de entorno existentes para rutas de bases de datos.

Las escrituras permanecen desactivadas salvo que se activen explícitamente con `--write` (o, desde MCP 1.1.17, con `MINDWTR_MCP_WRITE=true`). Si la aplicación está cerrada o el token no es válido, el asistente devuelve un error. Una escritura cuyo tiempo de espera se haya agotado puede haber llegado a la aplicación: revisa la tarea antes de volver a intentarlo, ya que el asistente no reintenta las escrituras automáticamente.

| Capacidad MCP | Compatibilidad de la API local de escritorio |
| --- | --- |
| Listar/obtener tareas | Compatible, incluidos operadores de búsqueda avanzados, filtros de fecha, ordenación y paginación |
| Crear tareas | Título y campos explícitos; `quickAdd` no está disponible |
| Actualizar/completar/eliminar/restaurar tareas | Compatible mediante los endpoints correspondientes de la API; los cambios a estados finales no pueden enviarse como ediciones ordinarias |
| Reabrir tareas terminadas ordinarias | `mindwtr_reopen_task` en escritorio; las tareas recurrentes en estado final requieren la aplicación |
| Listar/obtener/crear/actualizar/eliminar proyectos | Compatible con los campos básicos de proyecto de la API: título, color, estado, área y comportamiento secuencial |
| Listar/crear áreas | Compatible; `mindwtr_add_area` acepta `name` y, opcionalmente, `color` e `icon` (creación en escritorio) |
| Listar secciones de proyectos y personas gestionadas | Compatible en escritorio: `mindwtr_list_sections` acepta `projectId` e `includeDeleted`; `mindwtr_list_people` acepta `includeDeleted` |
| Lecturas individuales y escrituras de secciones/personas, actualización/eliminación de áreas | No disponibles; estas herramientas siguen ocultas en el modo API |
| Disponibilidad GTD `view` | No disponible en este backend |
| Sustituir enlaces de adjuntos | No disponible porque la API no proporciona actualizaciones condicionales de adjuntos |

Los demás campos no compatibles se rechazan antes de escribir. El modo API local de escritorio aplica los [límites para completar tareas recurrentes](/es/power-users/local-api#endpoints): los desplazamientos relativos de inicio, las programaciones por día de la semana o del mes y las cadenas RRULE almacenadas requieren la aplicación. Este backend no garantiza una equivalencia total con las herramientas SQLite/Cloud.

`--api-url` selecciona la **fuente de datos** del asistente. En cambio, `--http` selecciona cómo se conecta un cliente MCP **al asistente**; puede usarse con cualquier backend y tiene un token de autenticación independiente.

### Modo Cloud autoalojado

Usa el modo Cloud cuando ejecutes tu propio servidor Mindwtr Cloud y quieras disponer de herramientas MCP sin exponer un archivo SQLite local:

```bash
export MINDWTR_MCP_CLOUD_URL="https://mindwtr.example.com"
export MINDWTR_MCP_CLOUD_TOKEN="$MINDWTR_TOKEN"
npx -y mindwtr-mcp
```

O usa variables de entorno en la configuración de un cliente MCP:

```json
{
  "command": "npx",
  "args": ["-y", "mindwtr-mcp"],
  "env": {
    "MINDWTR_MCP_CLOUD_URL": "https://mindwtr.example.com",
    "MINDWTR_MCP_CLOUD_TOKEN": "your-token"
  }
}
```

El modo Cloud lee la instantánea actual de `/v1/data` desde tu servidor Cloud autoalojado y expone herramientas de lectura para tareas, proyectos, secciones, áreas y personas. Con `--write`, las escrituras de tareas, proyectos, secciones y áreas pasan por los [endpoints REST](/es/developers/cloud-api) por recurso del servidor Cloud (`POST /v1/tasks`, `PATCH /v1/tasks/:id`, etc.), por lo que cada edición recibe la misma validación y seguimiento de revisiones que las ediciones realizadas desde tus aplicaciones. Sin `--write`, las herramientas de escritura devuelven `read_only`. La edición de personas y la restauración de tareas eliminadas aún no están disponibles en el modo Cloud. Usa el backend de base de datos local para esas operaciones. Desde MCP 1.1.17, el modo Cloud ya no muestra estas herramientas.

Actualizar enlaces adjuntos mediante MCP en modo Cloud requiere Mindwtr Cloud 1.2.8 o posterior. El asistente usa escrituras condicionales para conservar los archivos adjuntos que otro cliente haya cambiado y realiza hasta tres intentos ante cambios concurrentes. Si el servidor no proporciona un `ETag` del registro, actualízalo antes de modificar los enlaces; el asistente rechaza la actualización sin escribir. Las modificaciones de otros campos y la creación de tareas o proyectos mantienen su comportamiento anterior.

Este no es el conector multiusuario alojado que está bloqueado. Sigues ejecutando tú mismo el servidor Cloud y el asistente MCP; Mindwtr no opera un servicio que almacene los datos de tareas de todo el mundo.

Si prefieres una instalación global:

```bash
npm install -g mindwtr-mcp
mindwtr-mcp --db "/path/to/mindwtr.db"
```

### Argumentos principales

- `--db "/path/to/mindwtr.db"`: Ruta a tu base de datos SQLite para el modo local.
- `--write`: Habilita operaciones de escritura (añadir, actualizar, completar y eliminar) en modo local o Cloud. **Sin esta opción, el servidor es de solo lectura.** También puede definir la variable de entorno `MINDWTR_MCP_WRITE=true`. Si están las dos, manda la opción.
- `--write=inbox`: Desde MCP 1.1.17, permite que el cliente de IA añada tareas a la bandeja de entrada y nada más. `MINDWTR_MCP_WRITE=inbox` hace lo mismo. Consulta [Escrituras solo en la bandeja de entrada](#inbox-only-writes).
- `--cloud-url "https://mindwtr.example.com"`: Usa un endpoint autoalojado de Mindwtr Cloud en lugar de una base de datos local.
- `--cloud-token "<token>"`: Token de portador para el endpoint Cloud autoalojado.
- `--cloud-allow-insecure-http=true`: Permite URL HTTP privadas de confianza cuando se ejecuta intencionadamente sin HTTPS.
- `--debug`: Desde MCP 1.1.17, registra en stderr cada solicitud a Cloud o a la Local API y cada llamada a herramientas. `MINDWTR_MCP_DEBUG=1` hace lo mismo; si se definen ambos, prevalece la opción. Estas líneas nunca contienen tokens, texto de tareas ni argumentos de herramientas.

### 1. Claude Desktop

Añade una entrada de servidor al archivo de configuración de Claude Desktop.

- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "~/.local/share/mindwtr/mindwtr.db",
        "--write"
      ]
    }
  }
}
```

_Nota: Sustituye la ruta de la base de datos por la ruta real de tu base de datos local de Mindwtr._

### 2. Claude Code (CLI)

Puedes añadir el servidor mediante la CLI:

```bash
claude mcp add mindwtr -- \
  npx -y mindwtr-mcp --db "/path/to/mindwtr.db" --write
```

### 3. OpenAI Codex (CLI/extensión del IDE)

Codex lee la configuración del servidor MCP desde `~/.codex/config.toml`. También puedes usar un archivo `.codex/config.toml` limitado al proyecto dentro de un proyecto de confianza. La CLI de Codex y la extensión del IDE comparten esta configuración.

**Línea de comandos:**

```bash
codex mcp add mindwtr -- \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db"
```

Añade `--write` solo si quieres que Codex modifique datos locales de Mindwtr:

```bash
codex mcp add mindwtr -- \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db" --write
```

En la TUI de Codex, ejecuta `/mcp` para confirmar que el servidor está activo.

**Configuración manual:**

```toml
[mcp_servers.mindwtr]
command = "npx"
args = [
  "-y",
  "mindwtr-mcp",
  "--db",
  "/path/to/mindwtr.db"
]
```

Con acceso de escritura:

```toml
[mcp_servers.mindwtr]
command = "npx"
args = [
  "-y",
  "mindwtr-mcp",
  "--db",
  "/path/to/mindwtr.db",
  "--write"
]
```

### 4. Gemini CLI

Gemini CLI usa `settings.json` (usuario: `~/.gemini/settings.json` o proyecto: `.gemini/settings.json`).

**Línea de comandos:**

```bash
gemini mcp add mindwtr \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db" --write
```

**Configuración manual:**

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "/path/to/mindwtr.db",
        "--write"
      ]
    }
  }
}
```

### 5. Aplicación Gemini (apps personalizadas)

Las aplicaciones web y móvil de Gemini pueden conectarse a un servidor MCP remoto mediante una URL ("apps personalizadas" en gemini.google.com). Esto funciona con `mindwtr-mcp` en [modo HTTP](#acceso-remoto-http): aloja el servidor en un lugar accesible para los servidores de Google (una URL HTTPS pública detrás de un proxy inverso; Gemini se conecta desde el lado de Google, así que `localhost` no funciona) y añade esa URL como app personalizada junto con tu token bearer. Google ofrece actualmente las apps personalizadas de Gemini solo a usuarios en Estados Unidos (mayores de 18 años, en inglés); consulta la [página de ayuda de Google](https://support.google.com/gemini/answer/17209137).

### 6. Google Antigravity

Antigravity (el IDE agéntico de Google) lee los servidores MCP locales de un archivo de configuración JSON; no hay comando CLI para añadirlos. Abre el archivo desde el panel lateral del agente mediante **MCP Servers** -> **Manage MCP Servers** -> **View raw config**, o edítalo directamente:

- **Versiones actuales:** `~/.gemini/config/mcp_config.json` (por espacio de trabajo: `.agents/mcp_config.json`)
- **Versiones antiguas:** `~/.gemini/antigravity/mcp_config.json` (Windows: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`)

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "C:\\Users\\YOUR_USERNAME\\AppData\\Roaming\\mindwtr\\data\\mindwtr.db",
        "--write"
      ]
    }
  }
}
```

Sustituye la ruta por la de tu base de datos local (las rutas de Windows necesitan barras invertidas dobles en JSON). Omite `--write` para acceso de solo lectura. Reinicia Antigravity y comprueba que `mindwtr` aparece en su configuración de servidores MCP. La configuración MCP local de Antigravity es independiente del `settings.json` de Gemini CLI y de las apps personalizadas de la aplicación Gemini.

---

## Acceso remoto (HTTP)

> Requiere una versión de `mindwtr-mcp` posterior a 1.1.1 (o ejecutar desde el código fuente).

De forma predeterminada, el servidor habla stdio. Pasa `--http` para servir en su lugar un endpoint MCP de HTTP transmisible, de modo que los clientes MCP remotos puedan conectarse por URL. El modo HTTP funciona con los tres backends (SQLite local, API local de escritorio o Cloud autoalojado).

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"
mindwtr-mcp --http --db "/path/to/mindwtr.db"
```

Usa variables de entorno para los secretos, de modo que no aparezcan en los argumentos del proceso. Genera un token aleatorio en lugar de elegir un valor fácil de recordar. Los fallos de autenticación pueden recibir `429`, pero los tokens válidos siguen funcionando y se comprueba cada solicitud; esto no bloquea los intentos de adivinar tokens.

Flags (todas tienen variables de entorno `MINDWTR_MCP_HTTP*` equivalentes):

| Flag | Variable de entorno | Significado |
| --- | --- | --- |
| `--http` | `MINDWTR_MCP_HTTP` | Activa el modo HTTP. También queda implícito con cualquiera de las flags siguientes. |
| `--http-token <token>` | `MINDWTR_MCP_HTTP_TOKEN` | **Obligatorio** siempre que el modo HTTP esté activo; mínimo 16 caracteres. Genera uno con `openssl rand -hex 32`. Sin token, el servidor se niega a arrancar. |
| `--http-host <host>` | `MINDWTR_MCP_HTTP_HOST` | Dirección de enlace, por defecto `127.0.0.1`. |
| `--http-port <port>` | `MINDWTR_MCP_HTTP_PORT` | Puerto de enlace, por defecto `8722`. |

El servidor MCP integrado de la aplicación de escritorio también usa el puerto `8722`. Si está activado, indica otro puerto con `--http-port`, por ejemplo `--http-port 8723`.

El endpoint MCP es `POST /mcp` y exige `Authorization: Bearer <token>` en cada petición. `GET /healthz` devuelve `200 ok` sin autenticación para las comprobaciones de salud del proxy inverso. Las peticiones sin token válido reciben `401`; los fallos repetidos de autenticación reciben `429` con una cabecera `Retry-After`. Los cuerpos de más de 1 MiB reciben `413`. En modo HTTP el servidor sigue vivo mientras escucha (stdio no se conecta), y el comportamiento de `--write`/solo lectura no cambia.

No hay TLS ni limitación de velocidad integrados para las peticiones autenticadas. Para exponer el servidor más allá de localhost, coloca delante un proxy inverso (Caddy, nginx) para HTTPS y entrega la URL `https://` resultante junto con tu token al cliente MCP remoto.

### Añadir una tarea por voz desde el móvil {#mobile-voice-capture}

Puedes apagar el ordenador si Mindwtr Cloud y el servidor MCP se ejecutan en un servidor que sigue encendido. Sincroniza el móvil con la misma cuenta de Mindwtr Cloud autoalojada. Si solo usas almacenamiento local, Dropbox o WebDAV, las tareas no llegarán por esta vía.

Configura la URL y el token de Cloud como se indica arriba. Genera una sola vez un token HTTP distinto, guárdalo en el entorno del servicio e inicia el servidor MCP con permiso de escritura.

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"
npx -y mindwtr-mcp --http --write
```

Configura un proxy inverso para que reenvíe HTTPS público en el puerto 443 a `127.0.0.1:8722`. En los conectores de Claude, añade tu URL pública, por ejemplo `https://mcp.example.com/mcp`. En **Request headers**, configura `Authorization` con el valor `Bearer <token HTTP de MCP>`. El token de Cloud se queda en el servidor. [Claude MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

Activa el conector en Claude. Prueba primero por texto y luego por voz: «Añade Comprar café a mi bandeja de entrada de Mindwtr». Autoriza la acción si se solicita, sincroniza el móvil y comprueba la bandeja de entrada. Anthropic documenta el uso de herramientas conectadas en el modo de voz móvil. Este flujo de Mindwtr aún no se ha probado de principio a fin. [Claude Voice](https://support.claude.com/en/articles/11101966-use-voice-mode)

En ChatGPT, los servidores MCP personalizados se configuran en la web y dependen del plan y los permisos del espacio de trabajo. [ChatGPT MCP](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

---

## Contenedores (Docker / Podman)

La imagen `ghcr.io/dongdongbh/mindwtr-mcp:1.1.17` usa la versión del paquete MCP, independiente de la versión de la aplicación. Solo admite backends API/Cloud y no incluye el complemento nativo de SQLite. No necesita un volumen de datos; no montes la base de datos de escritorio. En la red del contenedor, usa un punto de acceso Cloud autoalojado accesible.

La etiqueta `latest` apunta a la imagen estable más reciente. Usa la etiqueta de versión, como en estos ejemplos, cuando necesites una versión fija.

Establece `MINDWTR_MCP_CLOUD_TOKEN` en el entorno que inicia el cliente MCP y configura el cliente para ejecutar este comando. Puedes sustituir `docker` por `podman`:

```bash
export MINDWTR_MCP_CLOUD_URL="https://mindwtr.example.com"

docker run --rm -i --read-only --cap-drop=ALL \
  --security-opt=no-new-privileges \
  -e MINDWTR_MCP_CLOUD_URL -e MINDWTR_MCP_CLOUD_TOKEN \
  ghcr.io/dongdongbh/mindwtr-mcp:1.1.17
```

Stdio es el modo predeterminado: conserva `-i`, omite `-t` y no publiques ningún puerto. El acceso es de solo lectura; añade `--write` después de la imagen únicamente para permitir cambios. Usa HTTPS en la URL de Cloud. Para un punto de acceso HTTP interno de confianza, añade `--cloud-allow-insecure-http=true`.

### Transporte HTTP opcional

Para clientes que se conectan por URL, usa el modo HTTP existente con un token de entrada independiente:

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"

docker run --rm --read-only --cap-drop=ALL \
  --security-opt=no-new-privileges \
  -p 127.0.0.1:8722:8722 \
  -e MINDWTR_MCP_CLOUD_URL -e MINDWTR_MCP_CLOUD_TOKEN \
  -e MINDWTR_MCP_HTTP_TOKEN \
  ghcr.io/dongdongbh/mindwtr-mcp:1.1.17 \
  --http --http-host 0.0.0.0 --http-port 8722
```

Conecta a `http://127.0.0.1:8722/mcp` con `Authorization: Bearer <MINDWTR_MCP_HTTP_TOKEN>`. El token de Cloud autentica las peticiones salientes al backend de datos; el token HTTP autentica los clientes MCP entrantes. El proceso escucha en todas las interfaces del contenedor, pero el puerto publicado del host permanece en la interfaz de bucle local. Usa un proxy inverso HTTPS para el acceso remoto.

### ToolHive en Kubernetes

Con un [operador ToolHive](https://github.com/stacklok/toolhive/blob/main/cmd/thv-operator/README.md) existente, adapta el [ejemplo MCPServer de Mindwtr](https://github.com/dongdongbh/Mindwtr/blob/main/docker/mcp/toolhive.yaml). Usa `transport: stdio`, entradas `env` con `name`/`value` y entradas `secrets` con `name`/`key`/`targetEnvName`. Proporciona el token de Cloud mediante un Secret de Kubernetes. Mindwtr no necesita otro operador ni un chart de Helm.

### Registros y solución de problemas

Estos registros requieren MCP 1.1.17 o posterior. El servidor escribe sus registros en stderr, nunca en stdout, porque stdout transporta el protocolo MCP. En un contenedor, léelos con `docker logs <container>` o `kubectl logs <pod>`. Al iniciarse, el servidor escribe una línea con su versión, el backend, el transporte y si la escritura está activada. Para Cloud y la API local muestra solo el origen de la URL (esquema, host y puerto), nunca el token.

Añade `--debug` después del nombre de la imagen, o define `MINDWTR_MCP_DEBUG=1`, para registrar también cada solicitud a Cloud o a la API local (método, ruta, estado HTTP o tipo de error, duración) y cada llamada a una herramienta (nombre de la herramienta, `ok` o el código de error, duración). Los registros nunca contienen tokens, texto de tareas ni argumentos de herramientas.

Si las herramientas no devuelven tareas pero tus aplicaciones muestran datos, busca el aviso `The Cloud server returned no data for this token`. Cada token abre una cuenta, y el servidor mantiene separados los datos de cada cuenta. Usa un token de la misma cuenta con la que sincronizan tus aplicaciones.

---

## Ejecución manual

Normalmente no necesitas ejecutarlo de forma manual (el cliente MCP se encarga), pero resulta útil para hacer pruebas.

### Desde npm

```bash
# Read-only
npx -y mindwtr-mcp --db "/path/to/mindwtr.db"

# With write access
npx -y mindwtr-mcp --db "/path/to/mindwtr.db" --write
```

### Desde el código fuente (Bun)

```bash
# Read-only
bun run mindwtr:mcp -- --db "/path/to/mindwtr.db"

# With write access
bun run mindwtr:mcp -- --db "/path/to/mindwtr.db" --write
```

### Compilar y ejecutar (Node)

```bash
# Build
bun run --filter mindwtr-mcp build

# Run
node apps/mcp-server/dist/cli.js --db "/path/to/mindwtr.db"
```

---

## Migración: cambio de nombre de las herramientas (`mindwtr.*` → `mindwtr_*`)

Los nombres de las herramientas ahora usan la notación con guion bajo, como `mindwtr_list_tasks`; los nombres antiguos con notación de punto ya no se documentan.

---

## Herramientas disponibles

Una vez conectado, el agente de IA tiene acceso a estas herramientas. De forma predeterminada, el servidor es de **solo lectura**; pasa `--write` para habilitar cualquier herramienta de escritura.
El acceso de escritura requiere `--write` o, desde MCP 1.1.17, `MINDWTR_MCP_WRITE=true`. No hay otros alias. Desde MCP 1.1.17, `--readonly=false` no habilita las escrituras.

| Herramienta                    | Operación            | Requiere `--write` |
| ----------------------- | -------------------- | ------------------ |
| `mindwtr_list_tasks`    | Enumerar tareas           | No                 |
| `mindwtr_list_projects` | Enumerar proyectos        | No                 |
| `mindwtr_get_project`   | Obtener un proyecto    | No                 |
| `mindwtr_list_view_sections` | Enumerar secciones de vistas | No |
| `mindwtr_list_sections` | Enumerar secciones        | No                 |
| `mindwtr_get_section`   | Obtener una sección    | No                 |
| `mindwtr_list_areas`    | Enumerar áreas           | No                 |
| `mindwtr_list_people`   | Enumerar personas          | No                 |
| `mindwtr_get_person`    | Obtener una persona     | No                 |
| `mindwtr_get_task`      | Obtener una tarea por ID | No                 |
| `mindwtr_get_review_summary` | Resumen de revisión semanal | No |
| `mindwtr_add_task`      | Crear una tarea          | Sí, o `--write=inbox` |
| `mindwtr_update_task`   | Actualizar una tarea          | Sí                |
| `mindwtr_complete_task` | Marcar como completada            | Sí                |
| `mindwtr_reopen_task` | Reabrir tarea ordinaria (modo API local) | Sí |
| `mindwtr_delete_task`   | Eliminar una tarea de forma lógica     | Sí                |
| `mindwtr_restore_task`  | Restaurar una tarea         | Sí                |
| `mindwtr_add_project`   | Crear un proyecto       | Sí                |
| `mindwtr_update_project`| Actualizar un proyecto       | Sí                |
| `mindwtr_delete_project`| Eliminar un proyecto de forma lógica  | Sí                |
| `mindwtr_add_section`   | Crear una sección       | Sí                |
| `mindwtr_update_section`| Actualizar una sección       | Sí                |
| `mindwtr_delete_section`| Eliminar una sección de forma lógica  | Sí                |
| `mindwtr_add_area`      | Crear un área          | Sí                |
| `mindwtr_update_area`   | Actualizar un área          | Sí                |
| `mindwtr_delete_area`   | Eliminar un área de forma lógica     | Sí                |
| `mindwtr_add_person`    | Crear una persona        | Sí                |
| `mindwtr_update_person` | Actualizar una persona        | Sí                |
| `mindwtr_rename_person` | Cambiar el nombre de una persona        | Sí                |
| `mindwtr_delete_person` | Eliminar una persona de forma lógica   | Sí                |

### Escrituras solo en la bandeja de entrada {#inbox-only-writes}

Desde MCP 1.1.17, inicia el servidor con `--write=inbox` o `MINDWTR_MCP_WRITE=inbox` cuando un cliente de IA solo deba capturar tareas para que las proceses más tarde.

- El servidor enumera únicamente las herramientas de lectura y `mindwtr_add_task`. Rechaza cualquier otra herramienta de escritura.
- `mindwtr_add_task` acepta `title`, `dueDate`, `startTime`, `reviewAt`, `recurrence`, `contexts`, `tags`, `description`, `priority`, `energyLevel`, `assignedTo`, `timeEstimate`, `attachments`, `taskMode`, `relativeStartOffset`, `checklist`, `textDirection`, `location` y los campos de recordatorio. El modo de API local también acepta `idempotencyKey`.
- El servidor rechaza una llamada con `status`, `projectId`, `sectionId`, `areaId`, `viewSectionIds`, `cancelledAt`, `isFocusedToday` o `quickAdd` y no escribe nada.
- La tarea recibe siempre el estado `inbox`.

Esto funciona igual con la base de datos local, la API local y Cloud. El token del backend sigue teniendo acceso completo de escritura, así que mantenlo privado. `--readonly` desactiva la opción.

### Herramientas de lectura

- **`mindwtr_list_tasks`**: Enumera tareas con filtros (estado, proyecto, intervalo de fechas, búsqueda, `isFocusedToday` para el foco de hoy y `view` para la disponibilidad GTD).
- **`mindwtr_list_projects`**: Enumera todos los proyectos.
- **`mindwtr_get_project`**: Obtiene los detalles de un proyecto concreto por ID.
- **`mindwtr_list_sections`**: Enumera las secciones de los proyectos, con filtro opcional por proyecto.
- **`mindwtr_get_section`**: Obtiene los detalles de una sección concreta por ID.
- **`mindwtr_list_areas`**: Enumera todas las áreas.
- **`mindwtr_list_people`**: Enumera los registros de personas gestionadas.
- **`mindwtr_get_person`**: Obtiene los detalles de una persona concreta por ID.
- **`mindwtr_get_task`**: Obtiene los detalles de una tarea concreta por ID.
- **`mindwtr_get_review_summary`**: Desde MCP 1.1.17, obtiene un resumen de revisión semanal: tareas completadas esta semana, tareas vencidas, tareas en espera sin cambios durante más de 14 días, proyectos activos sin próxima acción ni tarea en espera, y fechas de inicio y de vencimiento desde hoy hasta los próximos 6 días. `limit` limita los elementos por lista (de 1 a 1000, predeterminado 200).

### Herramientas de escritura (requieren `--write`)

Las herramientas de escritura funcionan tanto con la base de datos local como con un backend Cloud autoalojado, con dos excepciones en modo Cloud: las herramientas de escritura de personas y `mindwtr_restore_task` devuelven un error claro en modo Cloud porque la API de Cloud aún no dispone de endpoints para ellas. Desde MCP 1.1.17, el modo Cloud ya no muestra estas herramientas.

mindwtr-mcp permite conservar o cambiar el título de un enlace existente a un recurso compartido de red al actualizar una tarea o un proyecto. Mantén la URI exactamente igual y reutiliza el ID del adjunto, u omite el ID para buscar la coincidencia por URI. El enlace debe seguir activo en ese mismo elemento. MCP seguirá rechazando enlaces nuevos a recursos compartidos de red, cambios de sus URI y la restauración de enlaces de red eliminados.

- **`mindwtr_add_task`**: Crea una tarea nueva. Admite lenguaje natural en `quickAdd` (por ejemplo, "Buy milk @errands /due:tomorrow"). También admite adjuntos de enlace mediante `attachments`.
- **`mindwtr_update_task`**: Actualiza una tarea existente, incluidos campos de programación como `dueDate`, `startTime`, `reviewAt` e `isFocusedToday` (permite borrar campos con `null`). `attachments` define los adjuntos de enlace: la lista que envías es el conjunto completo de enlaces, los enlaces que omitas se eliminan, los adjuntos de archivo nunca se tocan y `null` borra todos los enlaces.
- **`mindwtr_complete_task`**: Marca una tarea como completada.
- **`mindwtr_reopen_task`**: Reabre una tarea ordinaria completada o archivada (API local y MCP integrado de escritorio; las tareas recurrentes en estado final requieren la app).
- **`mindwtr_delete_task`**: Elimina una tarea de forma lógica.
- **`mindwtr_restore_task`**: Restaura una tarea eliminada de forma lógica.
- **`mindwtr_add_project`**: Crea un proyecto nuevo, incluidos `startDate`, `dueDate` y `reviewAt` opcionales. También acepta adjuntos de enlace mediante `attachments`.
- **`mindwtr_update_project`**: Actualiza un proyecto, incluidos `startDate`, `dueDate` y `reviewAt` opcionales. Los adjuntos de enlace en `attachments` siguen la misma regla de lista completa que al actualizar una tarea.
- **`mindwtr_delete_project`**: Elimina un proyecto de forma lógica.
- **`mindwtr_add_section`**: Crea una sección dentro de un proyecto.
- **`mindwtr_update_section`**: Actualiza una sección de un proyecto.
- **`mindwtr_delete_section`**: Elimina una sección de un proyecto de forma lógica. Las tareas de esa sección se conservan y core las mueve para que no pertenezcan a ninguna sección.
- **`mindwtr_add_area`**: Crea un área nueva.
- **`mindwtr_update_area`**: Actualiza un área.
- **`mindwtr_delete_area`**: Elimina un área de forma lógica.
- **`mindwtr_add_person`**: Crea una persona gestionada para responsables y tareas en espera.
- **`mindwtr_update_person`**: Actualiza los metadatos de una persona gestionada.
- **`mindwtr_rename_person`**: Cambia el nombre de una persona gestionada y, opcionalmente, actualiza las asignaciones exactas de tareas.
- **`mindwtr_delete_person`**: Elimina una persona gestionada de forma lógica sin borrar las asignaciones de tareas.

Nota sobre el esquema:
- Las herramientas de escritura de tareas cubren `dueDate`, `startTime` y `reviewAt` (al actualizar).
- Las herramientas de escritura de proyectos cubren tanto `dueDate` como `reviewAt`.
- Las herramientas de escritura de personas cubren `name`, `note`, `referenceLink` y actualizaciones opcionales de asignaciones al cambiar el nombre.
- Para consultar las entradas canónicas exactas, usa [apps/mcp-server/README.md](https://github.com/dongdongbh/Mindwtr/blob/main/apps/mcp-server/README.md).

## Matriz de permisos

Usa esta matriz para decidir si ejecutar el servidor en modo de solo lectura o con `--write`.

| Herramienta                    | Acceso a datos          | Tipo de modificación       | Modo de solo lectura | Modo `--write` |
| ----------------------- | -------------------- | ------------------- | -------------- | -------------- |
| `mindwtr_list_tasks`    | Filas de tareas (filtradas) | Ninguna                | Permitido        | Permitido        |
| `mindwtr_list_projects` | Filas de proyectos         | Ninguna                | Permitido        | Permitido        |
| `mindwtr_get_project`   | Un proyecto por ID | Ninguna                | Permitido        | Permitido        |
| `mindwtr_list_view_sections` | Definiciones de secciones de vistas | Ninguna | Permitido | Permitido |
| `mindwtr_list_sections` | Filas de secciones         | Ninguna                | Permitido        | Permitido        |
| `mindwtr_get_section`   | Una sección por ID | Ninguna                | Permitido        | Permitido        |
| `mindwtr_list_areas`    | Filas de áreas            | Ninguna                | Permitido        | Permitido        |
| `mindwtr_list_people`   | Filas de personas          | Ninguna                | Permitido        | Permitido        |
| `mindwtr_get_person`    | Una persona por ID  | Ninguna                | Permitido        | Permitido        |
| `mindwtr_get_task`      | Una tarea por ID    | Ninguna                | Permitido        | Permitido        |
| `mindwtr_get_review_summary` | Tareas y proyectos | Ninguna | Permitido | Permitido |
| `mindwtr_add_task`      | Tabla de tareas           | Inserción              | Denegado         | Permitido        |
| `mindwtr_update_task`   | Tabla de tareas           | Actualización              | Denegado         | Permitido        |
| `mindwtr_complete_task` | Tabla de tareas           | Actualización del estado       | Denegado         | Permitido        |
| `mindwtr_reopen_task`   | Tabla de tareas (API local / MCP de escritorio) | Reapertura de estado | Denegado | Permitido |
| `mindwtr_delete_task`   | Tabla de tareas           | Eliminación lógica         | Denegado         | Permitido        |
| `mindwtr_restore_task`  | Tabla de tareas           | Restauración de eliminación lógica | Denegado         | Permitido        |
| `mindwtr_add_project`   | Tabla de proyectos        | Inserción              | Denegado         | Permitido        |
| `mindwtr_update_project`| Tabla de proyectos        | Actualización              | Denegado         | Permitido        |
| `mindwtr_delete_project`| Tabla de proyectos        | Eliminación lógica         | Denegado         | Permitido        |
| `mindwtr_add_section`   | Tabla de secciones        | Inserción              | Denegado         | Permitido        |
| `mindwtr_update_section`| Tabla de secciones        | Actualización              | Denegado         | Permitido        |
| `mindwtr_delete_section`| Tabla de secciones        | Eliminación lógica         | Denegado         | Permitido        |
| `mindwtr_add_area`      | Tabla de áreas           | Inserción              | Denegado         | Permitido        |
| `mindwtr_update_area`   | Tabla de áreas           | Actualización              | Denegado         | Permitido        |
| `mindwtr_delete_area`   | Tabla de áreas           | Eliminación lógica         | Denegado         | Permitido        |
| `mindwtr_add_person`    | Tabla de personas         | Inserción              | Denegado         | Permitido        |
| `mindwtr_update_person` | Tabla de personas         | Actualización              | Denegado         | Permitido        |
| `mindwtr_rename_person` | Tabla de personas/tareas   | Cambio de nombre/actualización de referencias  | Denegado         | Permitido        |
| `mindwtr_delete_person` | Tabla de personas         | Eliminación lógica         | Denegado         | Permitido        |

Orientación práctica:

- Usa el modo de solo lectura de forma predeterminada para la exploración y los informes.
- Habilita `--write` solo para backends que confíes al cliente de IA para su edición: una base de datos local o tu propio servidor Cloud.
- Para flujos de trabajo con agentes, es preferible pedir confirmación explícita antes de las operaciones de eliminación o finalización.

## Ejemplos de uso avanzado

### 1) Revisión semanal guiada

1. `mindwtr_get_review_summary` para el resumen semanal (MCP 1.1.17 y posteriores).
2. `mindwtr_list_tasks` con `status: "waiting"` y `status: "someday"`.
3. Resume los elementos estancados por proyecto.
4. Para los elementos seleccionados, llama a `mindwtr_update_task` para establecer `reviewAt`.

### 2) Sesión de clasificación de la bandeja de entrada

1. `mindwtr_list_tasks` con `status: "inbox"` y `sortBy: "createdAt"`.
2. Para cada tarea, clasifícala con `mindwtr_update_task` (`next`, `waiting`, `reference`, etc.).
3. Añade los metadatos que falten (proyecto, contextos y etiquetas) en una segunda pasada.

### 3) Patrón seguro para cierres masivos

Para automatizaciones potencialmente destructivas:

1. Ejecuta la fase de lectura: enumera únicamente los ID candidatos.
2. Presenta un resumen de confirmación (cantidad y títulos).
3. Ejecuta las escrituras (`complete_task` / `delete_task`) solo después de recibir la aprobación explícita del usuario.
4. Conserva los ID para poder revertir mediante `restore_task`.

### 4) Captura rápida con lenguaje natural

Usa `mindwtr_add_task` + `quickAdd`:

```json
{
  "quickAdd": "Follow up with Alex +Hiring @work #ops /due:tomorrow 10am"
}
```

Úsalo para flujos de captura rápida en los que analizar comandos sea más eficiente que establecer cada campo manualmente.

Una tarea añadida con fecha de inicio y sin `status` va a `next`, como en la app. Un estado explícito, en `status` o como token, por ejemplo `/inbox`, se mantiene. Una fecha de vencimiento o de revisión por sí sola deja la tarea en `inbox`.

---

## Referencia de herramientas

Todas las herramientas devuelven JSON en el campo `content.text`. Analiza el JSON para obtener la carga útil real.

## Límites operativos

Estos límites son útiles al integrar Mindwtr en flujos de trabajo con agentes:

- `mindwtr_list_tasks` usa `limit: 200` de forma predeterminada y limita `limit` a `500`.
- Los títulos de las tareas están limitados a `500` caracteres en la validación de creación/actualización de tareas mediante MCP.
- Las entradas de adición rápida están limitadas a `2000` caracteres al crear tareas mediante MCP, igual que el límite de adición rápida de la API de tareas de Cloud.
- La capa de SQLite usa un `busy_timeout` de 5 segundos, por lo que una base de datos bloqueada debería fallar en vez de quedar colgada indefinidamente.

Si necesitas más de 500 tareas, pagina con `limit` + `offset` en lugar de esperar una única respuesta sin límite.

### `mindwtr_list_tasks`

**Campos de entrada**

- `status`: `inbox | next | waiting | someday | reference | done | archived | all`
- `projectId`: string
- `includeDeleted`: boolean
- `limit`: number
- `offset`: number
- `search`: string
- `dueDateFrom`: ISO date or datetime string (comparada por fecha del calendario)
- `dueDateTo`: ISO date or datetime string (comparada por fecha del calendario)
- `isFocusedToday`: boolean
- `view`: `available | deferred | blocked` — Disponibilidad GTD. `available` = accionable ahora mismo (una próxima acción, o una tarea cuya fecha de revisión ya venció, en un proyecto activo, pasada cualquier fecha de inicio y sin esperar detrás de un paso anterior de un proyecto secuencial). `deferred` = la fecha de inicio todavía está en el futuro. `blocked` = un paso anterior de un proyecto secuencial ocupa el turno.
- `sortBy`: `updatedAt | createdAt | dueDate | title | priority`
- `sortOrder`: `asc | desc`

**Ejemplo**

```json
{
  "status": "next",
  "limit": 20,
  "offset": 0,
  "sortBy": "updatedAt",
  "sortOrder": "desc"
}
```

**Respuesta**

```json
{
  "tasks": [
    {
      "id": "task-uuid",
      "title": "Follow up with design",
      "status": "next",
      "updatedAt": "2026-01-25T03:45:57.246Z"
    }
  ]
}
```

### `mindwtr_list_projects`

**Campos de entrada**

- ninguno

**Respuesta**

```json
{
  "projects": [
    {
      "id": "project-uuid",
      "title": "Mindwtr",
      "status": "active"
    }
  ]
}
```

### `mindwtr_get_project`

**Campos de entrada**

- `id`: string (UUID del proyecto)
- `includeDeleted`: boolean (opcional)

**Ejemplo**

```json
{ "id": "project-uuid" }
```

### `mindwtr_list_view_sections`

MCP 1.1.13 aún no incluye esta función; usa una compilación con [la corrección de #1439](https://github.com/dongdongbh/Mindwtr/issues/1439).

Lee los ID y nombres de las secciones de Algún día, En espera y Enfoque. Disponible en los modos de base de datos local y Cloud, también en modo de solo lectura; oculto en el modo Local API. Solo devuelve las definiciones de secciones, no todos los ajustes. `mindwtr_list_sections` sigue enumerando las secciones de proyectos.

Entrada opcional: `view` (`someday`, `waiting` o `focus`); omítela para enumerar las tres vistas. Las filas siguen el orden de las secciones de la aplicación.

Las herramientas para crear y actualizar tareas y proyectos aceptan `viewSectionIds`, por ejemplo `{"someday":"section-uuid"}`. La asignación no cambia el estado. Las actualizaciones reemplazan el mapa completo: incluye las demás asignaciones que quieras conservar. Omitir el campo conserva su valor; `{}` o `null` lo borra al actualizar. El modo Local API admite asignaciones de tareas, pero rechaza las de proyectos y no puede enumerar las definiciones de secciones de vistas.

```json
{ "view": "someday" }
```

```json
{
  "viewSections": [
    { "view": "someday", "id": "section-uuid", "title": "Ideas", "order": 0 }
  ]
}
```

### `mindwtr_list_sections`

**Campos de entrada**

- `projectId`: string (opcional)
- `includeDeleted`: boolean (opcional)

**Respuesta**

```json
{
  "sections": [
    {
      "id": "section-uuid",
      "projectId": "project-uuid",
      "title": "Planning"
    }
  ]
}
```

### `mindwtr_get_section`

**Campos de entrada**

- `id`: string (UUID de la sección)
- `includeDeleted`: boolean (opcional)

**Ejemplo**

```json
{ "id": "section-uuid" }
```

### `mindwtr_list_areas`

**Campos de entrada**

- ninguno

**Respuesta**

```json
{
  "areas": [
    {
      "id": "area-uuid",
      "name": "Work"
    }
  ]
}
```

### `mindwtr_list_people`

**Campos de entrada**

- `includeDeleted`: boolean (opcional)

**Respuesta**

```json
{
  "people": [
    {
      "id": "person-uuid",
      "name": "Alex"
    }
  ]
}
```

### `mindwtr_get_person`

**Campos de entrada**

- `id`: string (UUID de la persona)
- `includeDeleted`: boolean (opcional)

**Ejemplo**

```json
{ "id": "person-uuid" }
```

### `mindwtr_get_task`

**Campos de entrada**

- `id`: string (UUID de la tarea)
- `includeDeleted`: boolean (opcional)

**Ejemplo**

```json
{ "id": "task-uuid" }
```

### `mindwtr_add_task` (escritura)

**Campos de entrada**

- `title`: string (obligatorio si se omite `quickAdd`)
- `quickAdd`: string (obligatorio si se omite `title`)
- `status`: `inbox | next | waiting | someday | reference | done | archived`
- `projectId`: string
- `sectionId`: string
- `dueDate`: ISO string
- `startTime`: ISO string
- `recurrence`: objeto de recurrencia o cadena RRULE de RFC 5545
- `contexts`: string[]
- `tags`: string[]
- `description`: string
- `priority`: `low | medium | high | urgent`
- `energyLevel`: `low | medium | high`
- `assignedTo`: string
- `timeEstimate`: `5min | 10min | 15min | 30min | 1hr | 2hr | 3hr | 4hr | 4hr+`
- Otros campos editables: `areaId`, `reviewAt`, `cancelledAt`, `taskMode`, `relativeStartOffset`, `showFutureRecurrence`, `pushCount`, `checklist`, `textDirection`, `location`, `isFocusedToday`, `timeSpentMinutes`, `suppressMindwtrReminders`, `reminderPolicy` (`inherit | send | skip | start | due`), `repeatReminderMinutes`, `dueReminderLeadMinutes`, `startReminderLeadMinutes`, `viewSectionIds`, `attachments`

**Ejemplo**

```json
{
  "quickAdd": "Send invoice +Acme /due:tomorrow 9am #finance"
}
```

### `mindwtr_update_task` (escritura)

**Campos de entrada**

- `id`: string (UUID de la tarea)
- `title`, `status`, `projectId`, `sectionId`, `areaId`, `dueDate`, `startTime`, `cancelledAt`, `contexts`, `tags`, `description`, `priority`, `energyLevel`, `assignedTo`, `timeEstimate`, `reviewAt`, `taskMode`, `relativeStartOffset`, `showFutureRecurrence`, `pushCount`, `checklist`, `textDirection`, `location`, `isFocusedToday`, `timeSpentMinutes`, `suppressMindwtrReminders`, `reminderPolicy` (`inherit | send | skip | start | due`), `repeatReminderMinutes`, `dueReminderLeadMinutes`, `startReminderLeadMinutes`, `order`, `boardOrder`, `focusOrder`, `viewSectionIds`, `attachments`
- `recurrence`: objeto de recurrencia, cadena RRULE de RFC 5545 o `null` para borrarla

**Notas**

- Usa `null` para borrar campos que admiten valores nulos. Esto se aplica a campos de tarea como `projectId`, `dueDate`, `startTime`, `contexts` y `tags`; campos de proyecto como `areaId`, `startDate`, `dueDate`, `reviewAt` y `supportNotes`; el campo `description` de las secciones; los campos `color` e `icon` de las áreas; y los campos `note` y `referenceLink` de las personas.

**Ejemplo**

```json
{
  "id": "task-uuid",
  "status": "waiting",
  "reviewAt": "2026-01-27T09:00:00.000Z"
}
```

### `mindwtr_complete_task` (escritura)

**Campos de entrada**

- `id`: string (UUID de la tarea)

### `mindwtr_reopen_task` (escritura)

Disponible en el MCP integrado de escritorio y en el modo API local independiente en escritorio. Entrada: `id` (obligatorio), `status` (opcional: `inbox`, `next`, `waiting`, `someday`; predeterminado `next`) y `expectedVersion` (opcional). Reabre tareas ordinarias completadas o archivadas; rechaza los metadatos de recurrencia en tareas con estado final. El proyecto padre archivado y las secciones elegibles eliminadas por su archivo se reactivan de forma atómica, mientras las demás tareas terminadas siguen terminadas. No restaura la Papelera. Los servidores antiguos fallan sin recurrir a PATCH. Consulta las [reglas de ciclo de vida de la API local](/es/power-users/local-api#safe-writes).

### `mindwtr_delete_task` (escritura)

**Campos de entrada**

- `id`: string (UUID de la tarea)

### `mindwtr_restore_task` (escritura)

**Campos de entrada**

- `id`: string (UUID de la tarea)

### `mindwtr_add_project` (escritura)

**Campos de entrada**

- `title`: string
- `color`: string (opcional)
- `colorOverride`: cadena hexadecimal `#RRGGBB` o `null` para seguir el color del Área (opcional; modos SQLite y Cloud)
- `status`: `active | someday | waiting | archived` (opcional)
- `areaId`: string or `null`
- `isSequential`: boolean (opcional)
- `isFocused`: boolean (opcional)
- `startDate`: ISO string or `null`
- `dueDate`: ISO string or `null`
- `reviewAt`: ISO string or `null`
- `supportNotes`: string or `null`
- `viewSectionIds`: `{ "someday": "section-uuid" }`

### `mindwtr_update_project` (escritura)

**Campos de entrada**

- `id`: string (UUID del proyecto)
- `title`, `color`, `colorOverride`, `status`, `areaId`, `isSequential`, `isFocused`, `startDate`, `dueDate`, `reviewAt`, `supportNotes`, `viewSectionIds`, `attachments`

### `mindwtr_delete_project` (escritura)

**Campos de entrada**

- `id`: string (UUID del proyecto)

### `mindwtr_add_section` (escritura)

**Campos de entrada**

- `projectId`: string
- `title`: string
- `description`: string or `null` (opcional)
- `order`: number (opcional)
- `isCollapsed`: boolean (opcional)

### `mindwtr_update_section` (escritura)

**Campos de entrada**

- `id`: string (UUID de la sección)
- `title`, `description`, `order`, `isCollapsed`

### `mindwtr_delete_section` (escritura)

**Campos de entrada**

- `id`: string (UUID de la sección)

### `mindwtr_add_area` (escritura)

**Campos de entrada**

- `name`: string
- `color`: string (opcional)
- `icon`: string (opcional)

### `mindwtr_update_area` (escritura)

**Campos de entrada**

- `id`: string (UUID del área)
- `name`, `color`, `icon`

### `mindwtr_delete_area` (escritura)

**Campos de entrada**

- `id`: string (UUID del área)

### `mindwtr_add_person` (escritura)

**Campos de entrada**

- `name`: string
- `note`: string or `null` (opcional)
- `referenceLink`: string or `null` (opcional)

### `mindwtr_update_person` (escritura)

**Campos de entrada**

- `id`: string (UUID de la persona)
- `name`, `note`, `referenceLink`

### `mindwtr_rename_person` (escritura)

**Campos de entrada**

- `id`: string (UUID de la persona)
- `name`: string
- `updateTasks`: boolean (opcional)

### `mindwtr_delete_person` (escritura)

**Campos de entrada**

- `id`: string (UUID de la persona)

---

## Notas sobre el formato de salida

- Las salidas de las herramientas son cadenas JSON, no valores MCP estructurados. Tu cliente debe analizar `content[0].text`.
- Los ID de tareas/proyectos son UUID de la base de datos SQLite local.
- Las fechas son cadenas ISO 8601 (UTC).

---

## Seguridad y notas

- **Concurrencia (modo SQLite local):** El servidor usa el modo WAL de SQLite y reintenta los conflictos de bloqueo transitorios ejecutando de nuevo la escritura con los datos actuales. El cliente solo necesita reintentar si se agotan esos intentos.
- **Lógica compartida:** Las operaciones de escritura usan la biblioteca compartida `@mindwtr/core` para garantizar que se apliquen las reglas de negocio.
- **Persistencia:** En modo stdio, el servidor permanece activo mientras stdin esté abierto. En modo HTTP, permanece activo mientras el listener esté en ejecución.

## `cancelledAt`

Task y Project admiten `cancelledAt`, una marca de tiempo ISO opcional con zona horaria. Archiva el compromiso como cancelado. La tarea no tiene `completedAt` ni genera otra repetición. Al cancelar un proyecto se conservan los pasos completados y se cancelan las acciones restantes. Actualiza todos los clientes que escriban datos antes de sincronizar. Consulta el [flujo GTD](/es/use/gtd-workflow).

`cancelledAt: null` por sí solo borra la marca sin reactivar el elemento. Para reactivarlo, establece explícitamente un `status` no archivado.

## Solución de problemas

- **"Command not found"**: Usa `npx -y mindwtr-mcp` en las configuraciones de los clientes MCP o instala el paquete globalmente con `npm install -g mindwtr-mcp`.
- **Problemas de conexión del cliente**: Asegúrate de NO usar `bun run` como comando en la configuración del cliente MCP, ya que puede generar texto adicional. Es preferible usar `npx -y mindwtr-mcp`; para copias del código fuente, ejecuta `bun` directamente sobre el archivo fuente o `node` sobre el archivo compilado.
