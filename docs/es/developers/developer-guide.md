# Guía para desarrolladores

Esta guía abarca la configuración del entorno de desarrollo y las pautas de contribución para Mindwtr.

---

## Filosofía del producto

Mindwtr está diseñado para ser **sencillo de forma predeterminada, potente cuando lo necesitas e indulgente cuando la vida se complica**. Nos centramos en reducir la carga cognitiva, eliminar lo superfluo y mantener a los usuarios concentrados. Cada contribución se evalúa según estos principios:

- **Divulgación progresiva**: las opciones avanzadas permanecen ocultas hasta que son relevantes.
- **Menos de forma predeterminada**: menos campos, menos controles, menos distracciones.
- **Evitar la proliferación de funciones**: priorizamos la claridad frente a la saturación.
- **Lo automático supera a lo manual**: si el resultado correcto puede inferirse o predecirse —a partir de la plataforma, el canal de instalación, los datos existentes o el contexto—, la aplicación debe hacerlo sin más. Esto se aplica en todas partes, no solo a los ajustes: ningún control que configurar, ninguna pregunta cuya respuesta pueda determinar la propia aplicación, ningún toque adicional ni paso manual en un flujo de trabajo, ninguna interfaz que el usuario deba manipular para obtener el resultado obvio. Cada paso manual traslada la carga cognitiva de nosotros (una vez) a cada usuario (para siempre). El comprobador de actualizaciones es el modelo: en lugar de un interruptor para «desactivar las comprobaciones de actualizaciones», la aplicación detecta cómo se instaló y se comporta correctamente según el canal; las instalaciones mediante un gestor de paquetes dejan de mostrar avisos por sí solas, sin añadir ningún ajuste. Cuando el comportamiento correcto realmente no puede inferirse y existe una demanda real, sitúa la función detrás de un interruptor o recurso existente antes de crear uno nuevo.
- **Indulgente cuando la vida se complica**: nunca avergüences al usuario por una capacidad que no tenía. Volver tras un tiempo fuera debe ser fácil, los grandes atrasos se abordan en sesiones acotadas, los elementos estancados invitan a replantearlos y no hay rachas ni puntuaciones de productividad.

_No me muestres una cabina de avión cuando solo quiero montar en bicicleta._

Consulta [Principios de ingeniería](/es/developers/engineering-principles) para conocer las medidas de protección de los datos y la sincronización que sustentan estos principios.

---

## Inicio rápido

```bash
# Clone repository
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr

# Install dependencies
bun install

# Run desktop app (dev mode)
bun desktop:dev

# Build and check native iOS (macOS with Xcode)
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh

# Build native Android debug APK
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

---

## Requisitos previos

### Todas las plataformas

- [Bun](https://bun.sh/) — Gestor de paquetes y entorno de ejecución. Usa la versión fijada en `.bun-version` (actualmente 1.4.4) o posterior
- [Node.js](https://nodejs.org/) — Entorno de ejecución de JavaScript (para algunas herramientas). Versión 20 o posterior; `apps/mcp-server` se publica en npm y declara ese mínimo
- [Git](https://git-scm.com/) — Control de versiones

### Desarrollo para escritorio

- [Rust](https://rustup.rs/) — Necesario para Tauri

**Linux (Arch):**
```bash
sudo pacman -S rust webkit2gtk-4.1 base-devel cmake alsa-lib libayatana-appindicator
```

**Linux (Debian/Ubuntu):**
```bash
sudo apt install libwebkit2gtk-4.1-dev build-essential libssl-dev libgtk-3-dev \
  cmake perl libasound2-dev libayatana-appindicator3-dev
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

Para entornos de compilación mínimos (contenedores, Nix), el conjunto completo de dependencias nativas más allá de la pila WebKitGTK/GTK3 es: `cmake` y una cadena de herramientas C/C++ compatible con `bindgen` (transcripción local con Whisper), `perl` (la compilación de OpenSSL), las cabeceras de ALSA (audio) y `libayatana-appindicator` (icono de la bandeja del sistema).

En [TheRealGramdalf/mindwtr-flake](https://github.com/TheRealGramdalf/mindwtr-flake) hay disponible un flake de Nix mantenido por la comunidad que empaqueta la aplicación de escritorio, el servidor de sincronización y la aplicación web. Se mantiene fuera de este repositorio y no forma parte del proceso oficial de publicación.

**macOS:**
```bash
xcode-select --install
brew install rust
```

**Windows:**
Instala [Rust](https://rustup.rs/), [Visual Studio 2022 Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) con el conjunto de herramientas C++ **MSVC v143**, [CMake](https://cmake.org/) y [LLVM](https://releases.llvm.org/) (`whisper-rs` `bindgen` necesita `libclang`). Fija MSVC v143 en lugar del conjunto de herramientas C++ de Visual Studio 2026, que actualmente falla al enlazar `whisper-rs` (`LNK1120` externos de C-runtime sin resolver). Windows 10 y 11 normalmente incluyen WebView2.

### Desarrollo para móviles

**iOS (`apps/ios-native`):**
- macOS con Xcode instalado
- Python 3 (prepara el paquete local de Whisper desde `node_modules/whisper.rn`)
- No hace falta ningún paso de Expo prebuild ni de CocoaPods

**Android (`apps/android-native`):**
- Android Studio o las herramientas de línea de comandos del SDK de Android y un JDK
- Android NDK `27.1.12297006` (`ndk;27.1.12297006`) y CMake `3.22.1` (`cmake;3.22.1`) para compilar el bloqueo compartido C++ de sincronización de archivos en `apps/mobile/modules/sync-file-lock/android/src/main/cpp`

---

## Estructura del proyecto

```
Mindwtr/
├── apps/
│   ├── ios-native/        # Native iOS app (Swift + SwiftUI)
│   │   ├── MindwtrNative.xcodeproj
│   │   ├── Resources/     # Generated core-host.js and label-keys.json
│   │   └── scripts/       # build-bundle.mjs, validate.sh
│   │
│   ├── android-native/    # Native Android app (Kotlin + Jetpack Compose)
│   │   ├── android/       # Gradle project (:app, :widget)
│   │   ├── bundle/        # QuickJS host entry and bridges
│   │   └── scripts/       # build-bundle.mjs and device checks
│   │
│   ├── desktop/           # Tauri v2 + React + Vite
│   │   ├── src/           # React source
│   │   │   ├── components/
│   │   │   ├── contexts/
│   │   │   ├── lib/
│   │   │   └── App.tsx
│   │   ├── src-tauri/     # Rust backend
│   │   └── package.json
│   │
│   ├── cloud/             # Sync server (Bun)
│   ├── mcp-server/        # MCP server for AI tools
│   └── mobile/            # Legacy React Native app (1.3.x, frozen) and shared modules
│
├── packages/
│   └── core/              # Shared business logic
│       └── src/
│           ├── store.ts   # Zustand store
│           ├── types.ts   # TypeScript types
│           ├── i18n/      # Translation loader and locales
│           └── ...
│
├── scripts/               # Utility scripts (CLI, API, release)
├── docs/                  # Repository-local docs: ADRs, release notes, contribution docs
├── wiki/                  # Retired GitHub Wiki landing page (points to the docs site)
├── .github/               # CI/CD workflows
└── package.json           # Monorepo root
```

El [árbol `mindwtr-web/docs`](https://github.com/dongdongbh/mindwtr-web/tree/main/docs) es la fuente canónica de la documentación pública para usuarios y desarrolladores y se publica en https://docs.mindwtr.app/. El directorio `docs/` del repositorio de la aplicación contiene artefactos de ingeniería y publicación, como ADR, guías de contribución y procesos, y notas de versión.

---

## Scripts disponibles

### Nivel raíz (`package.json`)

| Comando                        | Descripción                                              |
| ------------------------------ | -------------------------------------------------------- |
| `bun install`                  | Instalar todas las dependencias del espacio de trabajo   |
| `bun desktop:dev`              | Ejecutar la aplicación de escritorio en modo desarrollo  |
| `bun desktop:build`            | Compilar la aplicación de escritorio para producción     |
| `bun desktop:web`              | Ejecutar el servidor de desarrollo de la aplicación web (PWA) |
| `bun desktop:web:build`        | Compilar la aplicación web (PWA)                         |
| `bun run test`                 | Ejecutar las pruebas unitarias del espacio de trabajo    |
| `bun run test:native-bundle`   | Ejecutar las pruebas compartidas del paquete del núcleo para hosts móviles nativos |
| `bun run typecheck`            | Comprobar los tipos de todos los espacios de trabajo y contratos del host nativo |
| `bun run typecheck:native-host`| Comprobar los tipos en TypeScript del host móvil nativo (`tsconfig.host.json`) |
| `bun run lint:all`             | Ejecutar el linter en los paquetes core, cloud, desktop, mobile y MCP |
| `bun run native:test`          | Ejecutar las pruebas en Rust de escritorio (Tauri)       |
| `bun run verify`               | Ejecutar comprobación de tipos, linter, pruebas, pruebas en Rust, gobernanza y comprobaciones de esquema |
| `bun mindwtr:cli`              | Ejecutar la herramienta CLI                              |
| `bun mindwtr:api`              | Ejecutar el servidor de API local                        |
| `bun mindwtr:mcp`              | Ejecutar el servidor MCP                                 |

### iOS nativo (`apps/ios-native`)

Ejecuta desde la raíz del repositorio en un Mac con Xcode instalado:

| Comando | Descripción |
| --- | --- |
| `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` | Copiar y verificar el paquete local fijado de Whisper |
| `bun apps/ios-native/scripts/build-bundle.mjs` | Compilar el paquete del host para JavaScriptCore (`Resources/core-host.js`) |
| `bash apps/ios-native/scripts/validate.sh` | Compilar el paquete del núcleo, ejecutar las pruebas en Swift de JavaScriptCore/SQLite y compilar la aplicación para el simulador |

### Android nativo (`apps/android-native`)

| Comando | Descripción |
| --- | --- |
| `node apps/android-native/scripts/build-bundle.mjs` | Compilar el paquete del host para QuickJS (`core-host.js`) desde la raíz del repositorio |
| `./gradlew :app:assembleDebug` | Compilar el APK de depuración (ejecutar dentro de `apps/android-native/android`) |
| `./gradlew :app:testDebugUnitTest` | Ejecutar las pruebas unitarias en JVM de Android (ejecutar dentro de `apps/android-native/android`) |
| `./gradlew :app:checkVariantIdentity` | Verificar el manifiesto combinado, los accesos directos y la identidad de almacenamiento (ejecutar dentro de `apps/android-native/android`) |

### Escritorio (`apps/desktop`)

| Comando     | Descripción                              |
| ----------- | ---------------------------------------- |
| `bun dev`   | Modo de desarrollo con recarga en caliente |
| `bun run build` | Compilar para producción                 |
| `bun run test` | Ejecutar las pruebas                     |

### Nube (`apps/cloud`)

| Comando   | Descripción                         |
| --------- | ----------------------------------- |
| `bun dev` | Ejecutar el servidor de sincronización |

### Núcleo (`packages/core`)

| Comando     | Descripción                       |
| ----------- | --------------------------------- |
| `bun run test` | Ejecutar las pruebas unitarias    |
| `bun run build` | Compilar el paquete               |

### Aplicación heredada en React Native (1.3.x, congelada)

`apps/mobile` (y los scripts `mobile:*` de la raíz en `package.json`) es la aplicación heredada en React Native y Expo. Está congelada en `1.3.x` (última versión `1.3.9`), nunca publica `1.4.x` ni recibe funciones nuevas. Todos los cambios móviles nuevos van a `apps/ios-native` y `apps/android-native`. `apps/mobile` permanece por ahora en el repositorio porque las aplicaciones nativas aún compilan módulos compartidos de `apps/mobile/modules` (`sync-file-lock`, `attachment-file-installer`, `cloudkit-sync`, `watch-connectivity`, `whisper-engine`, `android-widget`) y el código fuente de los widgets de iOS y de Watch en `apps/mobile` (`widgets-ios`, `targets/watch`), las recetas de compilación de F-Droid e IzzyOnDroid siguen apuntando a ella hasta que cambien a la versión nativa, y los datos de prueba de paridad se capturaron a partir de ella. Se eliminará cuando las aplicaciones móviles nativas se hayan desplegado por completo durante al menos 30 días y se hayan publicado dos versiones nativas de mantenimiento.

---

## Pila tecnológica

| Capa                     | Escritorio                   | iOS (`apps/ios-native`)         | Android (`apps/android-native`) | Nube              |
| ------------------------ | ---------------------------- | ------------------------------- | ------------------------------- | ----------------- |
| **Interfaz**             | React + Vite + Tailwind CSS  | SwiftUI                         | Jetpack Compose                 | N/A               |
| **Ejecución del núcleo** | WebView JS (`@mindwtr/core`) | JavaScriptCore (`core-host.js`) | QuickJS (`core-host.js`)        | Bun (HTTP nativo) |
| **Estado**               | Zustand (compartido)         | Núcleo compartido vía contrato del host | Núcleo compartido vía contrato del host | N/A       |
| **Plataforma**           | Tauri v2 (Rust)              | iOS / iPadOS / watchOS          | Android SDK + NDK               | Bun               |
| **Lenguaje**             | TypeScript + Rust            | Swift + TypeScript              | Kotlin + TypeScript             | TypeScript        |

---

## Decisiones de arquitectura

Registramos las decisiones técnicas clave como ADR en `docs/adr/`. Consulta:
- `docs/adr/README.md`

ADR actuales sobre sincronización que debes conocer antes de cambiar el comportamiento de fusión o transporte:
- ADR 0003 define metadatos de sincronización que tienen en cuenta las revisiones (`rev`, `revBy`) y una fusión determinista que tiene en cuenta los marcadores de eliminación.
- ADR 0007 define la regla publicada en la que prevalece el elemento activo para conflictos ambiguos entre un elemento eliminado y uno activo.
- ADR 0008 deja constancia de que Mindwtr mantiene intencionadamente la sincronización basada en instantáneas por ahora, en lugar de añadir un registro de diferencias.
- ADR 0029 define cómo las aplicaciones nativas de iOS y Android integran el núcleo compartido en TypeScript dentro de JavaScriptCore y QuickJS detrás de un contrato del host versionado.

Quienes contribuyan deben tratar el transporte de instantáneas como una elección deliberada del producto, no como infraestructura ausente. Reconsidera ADR 0008 únicamente si los archivos de instantáneas superan habitualmente los 5 MB, los viajes de ida y vuelta de la sincronización superan los 5 segundos en redes habituales o Mindwtr necesita transmisión multidispositivo en tiempo real.

---

## Flujo de trabajo de desarrollo

### Realizar cambios

1. Crea una rama de función
2. Realiza cambios en el paquete correspondiente
3. Ejecuta las pruebas: `bun run test` y `bun run test:native-bundle`
4. Prueba en escritorio: `bun desktop:dev`
5. Prueba en móvil nativo: `bash apps/ios-native/scripts/validate.sh` (macOS) o `./gradlew :app:testDebugUnitTest` en `apps/android-native/android`
6. Haz un commit con un mensaje descriptivo
7. Abre una solicitud de incorporación de cambios

Al añadir un nuevo tipo de entidad de nivel superior, actualiza toda la superficie de persistencia y sincronización en el mismo cambio: los tipos y la normalización de `AppData` del núcleo, el esquema SQLite de escritorio y sus pruebas de ida y vuelta del almacenamiento, el contrato del host móvil nativo y las pruebas de SQLite y restauración de copias de seguridad, la validación y normalización en la nube, las herramientas MCP si se exponen, y la fuente de la documentación de la API principal en https://github.com/dongdongbh/mindwtr-web/tree/main/docs.

### Estilo del código

- TypeScript para los paquetes del núcleo compartido, la interfaz de escritorio, la nube y MCP
- Swift y SwiftUI para `apps/ios-native`; Kotlin y Jetpack Compose para `apps/android-native`
- Componentes funcionales de React en escritorio y web
- Se prefieren las exportaciones con nombre en TypeScript
- Comentarios JSDoc para las API públicas

### Pruebas

```bash
# Run workspace tests and native core-bundle tests
bun run test
bun run test:native-bundle

# Run desktop tests
cd apps/desktop && bun run test

# Run core tests
cd packages/core && bun run test

# Run native Android JVM unit tests
cd apps/android-native/android && ./gradlew :app:testDebugUnitTest

# Run native iOS JavaScriptCore/SQLite tests and simulator compile (macOS)
bash apps/ios-native/scripts/validate.sh
```

---

## Compilar para producción

### Escritorio

```bash
cd apps/desktop
bun run build
# Output: src-tauri/target/release/
```

### Escritorio (Windows)

En Windows, desactiva el paso automático de parcheo de `query-string` de Bun antes de instalar dependencias (el script postinstall de móvil aplica el mismo parche):

```powershell
node scripts/ci/prepare-windows-bun-install.js
bun install --frozen-lockfile --backend copyfile
```

`prepare-windows-bun-install.js` modifica `package.json` y `bun.lock` localmente. Revierte esos dos archivos antes de confirmar cambios.

Compila el ejecutable de Windows desde `apps/desktop`:

```powershell
cd apps/desktop
bunx tauri build --no-bundle
```

Esto genera `apps/desktop/src-tauri/target/release/mindwtr.exe`. Ejecuta `bun run build` en su lugar para compilar también el instalador NSIS, o `bun desktop:dev` desde la raíz del repositorio para una compilación de desarrollo.

Las compilaciones locales se ejecutan sin empaquetar y guardan los datos en `%APPDATA%\mindwtr\`, no en la carpeta redirigida `LocalCache\Roaming` del paquete de Microsoft Store. Para probar localmente el comportamiento de Microsoft Store (MSIX), empaqueta `apps/desktop/src-tauri/target/release` con `scripts/ci/build-msstore-package.ps1` (requiere `makeappx.exe` del SDK de Windows), firma el archivo `.msix` con un certificado autofirmado local cuyo sujeto coincida con `-Publisher` e instálalo manualmente. Como el editor difiere, Windows lo instala junto a la aplicación de la Store con su propio directorio de datos del paquete.

### Escritorio (compilación de diagnóstico)

Las compilaciones de lanzamiento desactivan las herramientas de desarrollo de forma predeterminada. Para activar los diagnósticos y las herramientas de desarrollo, compila con la función
`diagnostics` y habilítala explícitamente durante la ejecución:

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Compilaciones de desarrollo para móviles nativos

Desde `1.4.0`, los clientes móviles son aplicaciones nativas en `apps/ios-native` y `apps/android-native`. Las compilaciones de lanzamiento conservan la identidad de aplicación `tech.dongdongbh.mindwtr` para que las actualizaciones sobre `1.3.x` mantengan los datos locales y los ajustes. Las compilaciones de desarrollo locales usan identidades aisladas y bases de datos separadas para no sobrescribir nunca una compilación instalada desde una tienda. `1.4.0` se encuentra actualmente en versiones candidatas (TestFlight en iOS; canales de pruebas de Google Play y APK de prelanzamiento en GitHub en Android).

**iOS (`apps/ios-native`, macOS con Xcode):**

```bash
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

`validate.sh` compila `Resources/core-host.js` y `Resources/label-keys.json`, ejecuta las pruebas de JavaScriptCore y SQLite del paquete Swift, y compila `apps/ios-native/MindwtrNative.xcodeproj` para el simulador. Los artefactos de compilación permanecen en `apps/ios-native/.build/`. Las compilaciones y pruebas nativas de iOS se ejecutan en equipos macOS, no en ejecutores de CI con Linux.

**Android (`apps/android-native`):**

```bash
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

Esto genera `core-host.js` a partir de `packages/core` y escribe el APK de depuración en `apps/android-native/android/app/build/outputs/apk/play/debug/app-play-debug.apk` (o `apk/foss/debug/app-foss-debug.apk` para la variante FOSS), usando el paquete aislado `tech.dongdongbh.mindwtr.nativeclient.dev` y la base de datos `mindwtr-native-dev.db`. CI compila Android nativo y ejecuta sus pruebas en JVM y del paquete del núcleo.

Consulta [Instalación móvil](/es/start/mobile-installation) para ver los canales de instalación para usuarios finales.

---

## Resumen de la arquitectura

Consulta [Arquitectura](/es/developers/architecture) para ver el diseño técnico detallado.

### Conceptos clave

- **Monorepositorio:** un único repositorio con dependencias compartidas
- **Núcleo compartido:** lógica de negocio en `@mindwtr/core`
- **Aplicaciones de plataforma:** las aplicaciones de escritorio y móvil utilizan el núcleo compartido
- **Almacenamiento local:** los datos se conservan localmente
- **Sincronización múltiple:** sincronización por archivo, WebDAV o nube

---

## Herramienta CLI

Interfaz de línea de comandos para scripts y automatización:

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

**Opciones:**
- `--data <path>` — Sustituir la ubicación de data.json
- `--db <path>` — Sustituir la ubicación de mindwtr.db
- `MINDWTR_DATA` — Variable de entorno para la ruta de datos
- `MINDWTR_DB_PATH` — Variable de entorno para la ruta de la base de datos

En rutas compatibles con el escritorio, la CLI mantiene `mindwtr.db` y `data.json` alineados para que los cambios sigan siendo visibles antes y después de iniciar la aplicación.

---

## API REST local

Ejecuta un servidor de API local para scripts e integraciones:

```bash
# Start API server (MINDWTR_API_TOKEN is required)
MINDWTR_API_TOKEN=replace-with-a-strong-local-token bun mindwtr:api -- --port 4317

# Without auth - unsafe, isolated compatibility testing only
bun mindwtr:api -- --port 4317 --dangerously-disable-auth
```

La API local utiliza el mismo contrato de almacenamiento que la CLI y mantiene `mindwtr.db` y `data.json` sincronizados en rutas compatibles con el escritorio.

Si no se proporciona ninguno de los dos, el asistente sale al arrancar. Define `MINDWTR_API_CORS_ORIGIN` con un origen http(s) exacto si una página del navegador debe llamarla; sin ese valor no se envían cabeceras CORS.

### Puntos de acceso

| Método   | Endpoint              | Descripción                    |
| -------- | --------------------- | ------------------------------ |
| `GET`    | `/health`             | Comprobación de estado         |
| `GET`    | `/tasks`              | Enumerar tareas                |
| `GET`    | `/tasks?status=next`  | Filtrar por estado             |
| `GET`    | `/tasks?query=@work`  | Buscar tareas                  |
| `POST`   | `/tasks`              | Crear una tarea                |
| `PATCH`  | `/tasks/:id`          | Actualizar una tarea           |
| `DELETE` | `/tasks/:id`          | Eliminar una tarea de forma lógica |
| `POST`   | `/tasks/:id/complete` | Marcar una tarea como completada |
| `POST`   | `/tasks/:id/archive`  | Marcar una tarea como archivada |
| `POST`   | `/tasks/:id/restore`  | Restaurar una tarea eliminada  |
| `GET`    | `/projects`           | Enumerar proyectos             |
| `GET`    | `/search?query=...`   | Buscar tareas y proyectos      |

**Ejemplo:**
```bash
# Add task via API
curl -X POST http://localhost:4317/tasks \
  -H "Authorization: Bearer replace-with-a-strong-local-token" \
  -H "Content-Type: application/json" \
  -d '{"input": "Review PR @work /due:tomorrow"}'

# Complete task
curl -X POST "http://localhost:4317/tasks/<id>/complete" \
  -H "Authorization: Bearer replace-with-a-strong-local-token"
```

Sustituye el marcador del token local en el comando de inicio y en las solicitudes por el mismo token seguro. Sustituye `<id>` por el ID devuelto al crear la tarea.

---

## Servidor en la nube

Backend de sincronización en la nube autoalojado:

```bash
# From monorepo root
MINDWTR_CLOUD_AUTH_TOKENS=replace-with-a-strong-cloud-token bun run --filter mindwtr-cloud dev -- --port 8787
```

Sustituye el marcador del token de Cloud por un token seguro y usa ese token en tus clientes.

### Puntos de acceso

| Método | Endpoint   | Descripción    |
| ------ | ---------- | -------------- |
| `GET`  | `/health`  | Comprobación de estado |
| `HEAD` | `/v1/data` | Obtener los metadatos de la instantánea |
| `GET`  | `/v1/data` | Obtener los datos del usuario |
| `PUT`  | `/v1/data` | Fusionar y guardar los datos del usuario; devuelve estadísticas de la fusión |
| `GET`, `POST` | `/v1/tasks` | Enumerar o crear tareas |
| `GET`, `PATCH`, `DELETE` | `/v1/tasks/:id` | Leer, actualizar o eliminar de forma lógica una tarea |
| `POST` | `/v1/tasks/:id/complete` | Marcar una tarea como completada |
| `POST` | `/v1/tasks/:id/archive` | Archivar una tarea |
| `GET`, `POST` | `/v1/projects` | Enumerar o crear proyectos |
| `GET`, `PATCH`, `DELETE` | `/v1/projects/:id` | Leer, actualizar o eliminar de forma lógica un proyecto |
| `GET`, `POST` | `/v1/sections` | Enumerar o crear secciones |
| `GET`, `PATCH`, `DELETE` | `/v1/sections/:id` | Leer, actualizar o eliminar de forma lógica una sección |
| `GET`, `POST` | `/v1/areas` | Enumerar o crear áreas |
| `GET`, `PATCH`, `DELETE` | `/v1/areas/:id` | Leer, actualizar o eliminar de forma lógica un área |
| `GET` | `/v1/search` | Buscar tareas y proyectos |
| `GET`, `PUT`, `DELETE` | `/v1/attachments/*` | Descargar, subir o eliminar archivos adjuntos |
| `POST`, `DELETE` | `/v1/attachments/orphans` | Examinar o eliminar archivos adjuntos huérfanos |

**Autenticación:** `Authorization: Bearer <token>`

Cada token obtiene su propio archivo de datos (nombre de archivo con hash SHA-256).

**Entorno:**
- `PORT` — Puerto del servidor (predeterminado: 8787)
- `HOST` — Dirección de escucha (predeterminada: 0.0.0.0)
- `MINDWTR_CLOUD_DATA_DIR` — Directorio de datos
- `MINDWTR_CLOUD_AUTH_TOKENS` — Lista de tokens de portador permitidos, separados por comas
- `MINDWTR_CLOUD_CORS_ORIGIN` — Origen de navegador permitido; sin él, el arranque en producción falla

[Despliegue en la nube](/es/data-sync/cloud-deployment) enumera todas las variables de entorno de la nube con sus valores predeterminados.

---

## Aplicación web (PWA)

Ejecuta la interfaz de escritorio en un navegador con compatibilidad con PWA:

```bash
# Development
bun desktop:web

# Production build
bun desktop:web:build
```

Utiliza localStorage para almacenar los datos e incluye compatibilidad sin conexión mediante un service worker.

---

## Véase también

- [Arquitectura](/es/developers/architecture)
- [API principal](/es/developers/core-api)
- [Contribuir (guía del repositorio)](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
