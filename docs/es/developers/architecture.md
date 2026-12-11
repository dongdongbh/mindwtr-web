# Arquitectura

Arquitectura técnica y decisiones de diseño de Mindwtr.

---

## Descripción general

Mindwtr es una aplicación GTD multiplataforma con:

- **Aplicación de escritorio**: Tauri v2 (Rust + React)
- **Aplicación de iOS**: Swift + SwiftUI (`apps/ios-native`), que ejecuta `@mindwtr/core` en JavaScriptCore
- **Aplicación de Android**: Kotlin + Jetpack Compose (`apps/android-native`), que ejecuta `@mindwtr/core` en QuickJS
- **Servidor MCP**: puente local del Model Context Protocol para herramientas de IA
- **Sincronización en la nube**: servidor de sincronización Node.js (Bun)
- **Núcleo compartido**: paquete de lógica de negocio en TypeScript

La aplicación de escritorio, las aplicaciones nativas de iOS y Android y el servidor MCP comparten un único paquete core que contiene el estado, las reglas de tareas y la fusión de sincronización. Cada dispositivo tiene su propia base de datos SQLite, y la sincronización escribe una instantánea de ella en el destino que elijas: una carpeta de File Sync, un servidor WebDAV, Dropbox, un Mindwtr Cloud autoalojado o iCloud. Nada sale del dispositivo hasta que se ejecuta un ciclo de sincronización, y en los tres primeros destinos una contraseña opcional lo sella antes.

## Decisiones de diseño y sus implicaciones

- **La sincronización en la nube se basa en archivos** y está optimizada para el autoalojamiento en una sola máquina.
- **Las claves foráneas de SQLite se aplican** para garantizar la integridad de los registros activos, mientras que la reparación de eliminaciones lógicas y registros de eliminación se sigue realizando en la lógica compartida de la aplicación.
- **Las eliminaciones definitivas son poco frecuentes, pero existen**. `sections.projectId` usa `ON DELETE CASCADE`, mientras que las referencias de tareas, proyectos y áreas usan principalmente `ON DELETE SET NULL`.

### Diagrama del sistema

[![Cómo encaja Mindwtr: las dos aplicaciones y el servidor MCP llaman al paquete core compartido, que guarda en una base de datos SQLite local, y desde ahí el ciclo de sincronización escribe en el destino que elijas.](/assets/diagrams/mindwtr-architecture.svg)](/assets/diagrams/mindwtr-architecture.html){target="_self"}

[Abrir el diagrama interactivo](/assets/diagrams/mindwtr-architecture.html){target="_self"}

---

## Estructura del monorepo

El proyecto usa un monorepo con espacios de trabajo de Bun:

```
Mindwtr/
├── apps/
│   ├── android-native/  # Native Android app (Kotlin + Compose)
│   ├── cloud/           # Sync server (Bun)
│   ├── desktop/         # Tauri app
│   ├── ios-native/      # Native iOS app (Swift + SwiftUI)
│   ├── mcp-server/      # Local MCP server
│   └── mobile/          # Legacy React Native app (1.3.x, frozen) and shared modules
├── packages/
│   └── core/            # Shared business logic
└── package.json         # Workspace root
```

### Ventajas

- Código compartido entre plataformas
- Una sola versión de las dependencias
- Pruebas e integración continua unificadas
- Refactorización más sencilla

---

## Paquete principal (`@mindwtr/core`)

El paquete principal contiene toda la lógica de negocio compartida:

### Módulos

| Módulo              | Propósito                                       |
| ------------------- | ----------------------------------------------- |
| `store.ts`          | Almacén de estado Zustand con todas las acciones |
| `types.ts`          | Interfaces TypeScript (Task, Project, etc.)     |
| `i18n/i18n-loader.ts` | Carga diferida de traducciones                |
| `i18n/i18n-locales.ts` | Un descriptor por idioma: cargadores y mínimo de cobertura |
| `i18n/locales/*.ts` | Configuración regional base en inglés y sobrescrituras por idioma |
| `i18n/starter-seed-strings.ts` | Cadenas generadas de la semilla inicial (no editar a mano) |
| `contexts.ts`       | Contextos y etiquetas predefinidos              |
| `quick-add.ts`      | Analizador de tareas en lenguaje natural        |
| `recurrence.ts`     | Lógica de tareas recurrentes (RFC 5545 parcial) |
| `sync.ts` + `sync-*.ts` | Núcleo de fusión de sincronización y funciones auxiliares compartidas; consulta la lista de módulos a continuación |
| `date.ts`           | Funciones para el análisis seguro de fechas     |
| `ai/`               | Integración con IA (Gemini/OpenAI/Anthropic/compatible con OpenAI)    |
| `storage.ts`        | Interfaz del adaptador de almacenamiento local  |
| `sqlite-adapter.ts` | Implementación compartida de almacenamiento SQLite |
| `webdav.ts`         | Cliente de sincronización WebDAV                |

Los submódulos de sincronización actuales dividen el protocolo por responsabilidad: `sync-run.ts` es la máquina de estados compartida del ciclo de sincronización (secuencia de fases, comprobaciones para omitir datos sin cambios, fases de adjuntos, gestión de errores y de volver a poner en cola) que se encuentra detrás de los puertos de `sync-run-ports.ts`; las aplicaciones de escritorio y móvil proporcionan adaptadores de transporte, almacenamiento y notificaciones (ADR 0014). `sync-orchestrator.ts` serializa los ciclos y pone en cola los posteriores, `sync-normalization.ts` repara la forma de la carga útil, `sync-signatures.ts` calcula firmas de contenido comparables, `sync-merge-settings.ts` fusiona grupos de ajustes, `sync-tombstones.ts` gestiona la limpieza según la retención, `sync-revision.ts` asigna revisiones y `sync-client-helpers.ts` / `sync-service-utils.ts` contienen funciones auxiliares de los servicios de plataforma.

### Principios de diseño

1. **Independiente de la plataforma** — Sin código específico de una plataforma
2. **Patrón de adaptador de almacenamiento** — Inyección del almacenamiento en tiempo de ejecución
3. **Funciones puras** — Las utilidades no tienen estado
4. **Seguridad de tipos** — Cobertura completa de TypeScript

### Capas del estado

- **El almacén principal** conserva los datos canónicos (`all tasks/projects`).
- **Los almacenes de la interfaz** contienen filtros específicos de cada vista y el estado de la interfaz.
- **Las listas visibles** se derivan de los datos principales y los filtros de la interfaz para evitar mezclar las responsabilidades de persistencia con la presentación.

---

## Arquitectura de escritorio (Tauri)

### ¿Por qué Tauri?

| Característica | Tauri  | Electron         |
| -------------- | ------ | ---------------- |
| Tamaño del binario | ~5 MB  | ~150 MB      |
| Uso de memoria | ~50 MB | ~300 MB          |
| Backend        | Rust   | Node.js          |
| Vista web      | Sistema | Chromium incluido |

### Estructura

```
apps/desktop/
├── src/                         # React frontend
│   ├── App.tsx                  # Root component and app shell wiring
│   ├── main.tsx                 # Vite/Tauri webview entry
│   ├── components/
│   │   ├── Task/                # Task form, field, and editor components
│   │   ├── ui/                  # Shared primitive UI components
│   │   └── views/               # Feature views
│   │       ├── agenda/
│   │       ├── calendar/
│   │       ├── inbox/
│   │       ├── list/
│   │       ├── projects/
│   │       ├── review/
│   │       └── settings/
│   ├── config/                  # Desktop app constants/config
│   ├── contexts/                # React contexts
│   ├── hooks/                   # Shared React hooks
│   ├── lib/                     # Desktop services and Tauri bridges
│   ├── store/                   # UI-specific state
│   ├── test/                    # Desktop test utilities
│   └── utils/                   # Small shared utilities
│
├── src-tauri/                  # Rust backend
│   ├── src/main.rs             # Entry point
│   ├── src/platform.rs         # Native commands and path validation
│   ├── capabilities/           # Tauri command/plugin permissions
│   ├── Cargo.toml              # Rust dependencies
│   └── tauri.conf.json         # Tauri config
│
└── package.json
```

### Flujo de datos

```
User Action → React Component → Zustand Store (@mindwtr/core) → Storage Adapter → SQLite + data.json
```

### Comandos de Tauri

El backend en Rust expone comandos para:
- Abrir archivos permitidos y realizar operaciones con adjuntos y almacenamiento
- Diálogos nativos
- Notificaciones del sistema

---

## Arquitectura móvil (iOS y Android nativos)

### Núcleo integrado y contrato del host (ADR 0029)

Desde `1.4.0`, las aplicaciones para iPhone/iPad y Android son clientes nativos construidos en torno al paquete compartido `@mindwtr/core` en TypeScript (consulta `docs/adr/0029-native-clients-host-the-typescript-core.md` en el repositorio de la aplicación):

- **iOS (`apps/ios-native`)**: interfaz en Swift y SwiftUI. `@mindwtr/core` se ejecuta en el mismo proceso dentro del framework JavaScriptCore de Apple a partir de un paquete generado por `apps/ios-native/scripts/build-bundle.mjs` (`Resources/core-host.js`), serializado fuera del hilo principal.
- **Android (`apps/android-native`)**: interfaz en Kotlin y Jetpack Compose. `@mindwtr/core` se ejecuta en el mismo proceso dentro de QuickJS a partir de un paquete generado por `apps/android-native/scripts/build-bundle.mjs` (`core-host.js`), combinado con el SQLite integrado de AndroidX para admitir FTS5.
- **Identidad de la aplicación**: las compilaciones de lanzamiento conservan el identificador de paquete y de aplicación `tech.dongdongbh.mindwtr` existente, de modo que se instalan como una actualización directa sobre `1.3.x` manteniendo los datos locales de SQLite, los ajustes y las credenciales.

### Reglas de frontera

1. **Un único núcleo**: las reglas de dominio GTD, el filtrado de vistas, la ordenación, el análisis de adición rápida, la recurrencia, las traducciones y la fusión de sincronización permanecen en `@mindwtr/core`. Swift y Kotlin no contienen políticas de tareas.
2. **Un motor de larga duración por proceso**: cada aplicación inicia un único entorno de ejecución JS integrado, abre SQLite tras las comprobaciones previas, reproduce cualquier diario de escrituras interrumpido y mantiene activo el host durante toda la vida del proceso.
3. **Contrato del host, sin acceso directo al almacén**: Swift y Kotlin nunca leen el almacén Zustand ni escriben directamente en las tablas de dominio de Mindwtr. Las pantallas invocan consultas versionadas por ventanas (que devuelven resúmenes simples de filas, recuentos por sección y una revisión del resultado) y comandos que se corresponden con acciones del núcleo. Los modelos completos de tareas solo se cargan al abrir el editor o la vista previa de una tarea.
4. **Invalidar y después consultar**: las escrituras emiten avisos generales de revisión y de cambio de dominio. Las pantallas visibles vuelven a ejecutar su consulta por ventanas en lugar de replicar el almacén a través de la frontera entre lenguajes.
5. **Puertos del host nativo**: Swift y Kotlin proporcionan la ejecución de SQLite, la E/S del sistema de archivos y de adjuntos, `fetch` HTTP, los secretos de Keychain y Android Keystore, los temporizadores, el formato regional (`Intl` nativo en JavaScriptCore; puente ICU de Android para QuickJS), las notificaciones, los widgets, Atajos/intents y la conectividad con Apple Watch.

### Flujo de datos

```
User Action -> SwiftUI / Compose Screen -> Host Contract Command -> @mindwtr/core (JavaScriptCore / QuickJS) -> Native SQLite Port -> Change Notice -> Windowed Query
```

### Navegación

Ambos clientes nativos mantienen el diseño de navegación móvil:

```
Root Tabs + Stack Screens
├── Bottom Tab Bar
│   ├── Focus
│   ├── Inbox
│   ├── Capture
│   ├── Quick Access (Review, Projects, Calendar, or Contexts)
│   └── Menu (More sheet)
└── Stack Screens
    ├── Projects
    ├── Board
    ├── Calendar
    ├── Review (Daily and Weekly)
    ├── Contexts
    ├── Waiting For
    ├── Someday/Maybe
    ├── Reference
    ├── History (Done and Archived)
    ├── Trash
    ├── Saved Searches
    └── Settings
```

### Aplicación heredada en React Native (`apps/mobile`)

`apps/mobile` (React Native + Expo) está congelada en `1.3.x` (última versión `1.3.9`). Nunca publica `1.4.x` ni recibe funciones nuevas; todo el trabajo móvil nuevo se realiza en `apps/ios-native` y `apps/android-native`. `apps/mobile` permanece por ahora en el repositorio porque las aplicaciones nativas aún compilan módulos compartidos de `apps/mobile/modules` (`sync-file-lock`, `attachment-file-installer`, `cloudkit-sync`, `watch-connectivity`, `whisper-engine`, `android-widget`) y el código fuente de los widgets de iOS y de Watch en `apps/mobile` (`widgets-ios`, `targets/watch`), las recetas de compilación de F-Droid e IzzyOnDroid siguen apuntando a ella hasta que cambien a la versión nativa, y los datos de prueba de paridad se capturaron a partir de ella. Se eliminará cuando las aplicaciones móviles nativas se hayan desplegado por completo durante al menos 30 días y se hayan publicado dos versiones nativas de mantenimiento.

---

## Gestión del estado

### Almacén Zustand

El almacén central (`@mindwtr/core/src/store.ts`) gestiona todo el estado de la aplicación:

```typescript
interface TaskStore {
    tasks: Task[];
    projects: Project[];
    areas: Area[];
    settings: AppData['settings'];

    // Actions
    fetchData: () => Promise<void>;
    addTask: (title: string, props?: Partial<Task>) => Promise<StoreActionResult>;
    updateTask: (id: string, updates: Partial<Task>) => Promise<StoreActionResult>;
    deleteTask: (id: string) => Promise<StoreActionResult>;
    // ... projects, areas, and settings actions
}
```

### Patrón de adaptador de almacenamiento

El almacén usa adaptadores de almacenamiento inyectados:

```typescript
// Desktop: Tauri-backed SQLite
setStorageAdapter(tauriStorage);

// Native mobile host bundle: SQLite port provided by Swift (iOS) or Kotlin (Android)
setStorageAdapter(mobileStorage);
```

### Persistencia

- **Agrupación de escrituras** — Los cambios se ponen en cola de inmediato y las escrituras superpuestas se agrupan en el siguiente volcado
- **Volcado al salir** — Los guardados pendientes se vuelcan cuando la aplicación pasa a segundo plano
- **Eliminaciones lógicas** — Los elementos se marcan con `deletedAt` para la sincronización

---

## Modelo de datos

La superficie de tipos canónica se encuentra en la [API principal](/es/developers/core-api) y en `packages/core/src/types.ts`.

- Consulta la [API principal](/es/developers/core-api) para ver la documentación actual de cada campo de `Task`, `Project`, `Section`, `Area`, `Person`, `Attachment` y `AppData`.
- Los campos sensibles a la sincronización, como `rev`, `revBy`, `purgedAt`, `orderNum`, `mimeType`, `size`, `cloudKey` y `localStatus`, evolucionan con más frecuencia que esta descripción general de la arquitectura.
- Mantener el volcado detallado de tipos en una sola página evita que la documentación de arquitectura se desvíe del código.

---

## Estrategia de sincronización

### LWW consciente de revisiones con registros de eliminación

La sincronización de datos se basa en «última escritura gana» con reconocimiento de revisiones y criterios deterministas para deshacer empates.

### Lógica de fusión

1. **Resolución**:
    - Si ambos lados tienen revisiones, gana el `rev` más alto antes de recurrir a las marcas de tiempo.
    - `rev` es un contador de ediciones por entidad, no un reloj vectorial, por lo que un lado con más ediciones sin conexión puede imponerse a una única edición más reciente de otro dispositivo.
    - Si las revisiones empatan, se compara `updatedAt`.
    - Si las marcas de tiempo también empatan, se comparan firmas deterministas del contenido normalizado para que todos los dispositivos elijan al mismo ganador.
    - Las entidades heredadas sin metadatos de revisión tratan los valores de `updatedAt` dentro del umbral de 5 minutos de desfase del reloj como un empate determinista; fuera de esa ventana, gana el `updatedAt` más reciente.
2. **Registros de eliminación**:
    - Los elementos eliminados conservan su registro con `deletedAt` establecido.
    - Evita que reaparezcan durante la sincronización.
    - Permite una fusión correcta entre dispositivos.
    - Los conflictos entre eliminación y registro activo usan el momento de la operación (`max(updatedAt, deletedAt)` para los registros de eliminación).
    - Si las operaciones de eliminación y registro activo tienen lugar dentro de la ventana de ambigüedad de 30 segundos, Mindwtr conserva el elemento activo en lugar de eliminarlo inmediatamente.
3. **Conflictos**:
    - Los conflictos de metadatos se resuelven automáticamente.
    - Los ajustes se fusionan por grupos de sincronización (`appearance`, `language`, `gtd`, `externalCalendars`, `ai`, `savedFilters`) en lugar de usar una única marca de tiempo para un objeto enorme.
    - Los conflictos entre filtros guardados activos usan estrictamente el `updatedAt` de cada filtro, con una alternativa determinista solo cuando las marcas de tiempo son iguales o inutilizables.
    - Las advertencias de gran desfase del reloj se activan cuando la diferencia de fusión supera el umbral actual de 5 minutos.

### Ciclo de sincronización

```
1. Read Local Data
2. Read Remote Data (Cloud/WebDAV/File)
3. Merge (Memory) -> Generate Stats (conflicts, updates)
4. Write Local with pending-remote-write marker
5. Write Remote
6. Clear pending-remote-write marker locally
```

Si la escritura remota falla después de la persistencia local, Mindwtr guarda metadatos de reintento y aumenta progresivamente la espera desde 5 segundos hasta 5 minutos antes de volver a intentarlo.

### Transporte de instantáneas

Actualmente, la sincronización de Mindwtr transporta instantáneas completas de forma intencionada. No se trata de un sustituto provisional de un sistema de deltas ausente.

- Los ADR 0003 y ADR 0007 definen las reglas de fusión conscientes de revisiones que se aplican a esas instantáneas.
- El ADR 0008 registra la decisión de transporte actual: mantener la fusión de instantáneas y no añadir todavía un registro de deltas.
- Para las cargas de trabajo actuales de GTD personal, la sincronización mediante instantáneas simplifica la implementación, conserva la atomicidad de todo el archivo y evita estados adicionales de reproducción y compactación.
- Si esto cambia en el futuro, el diseño de deltas debe ampliar el modelo existente de `rev` y `revBy` en lugar de sustituirlo por un nuevo sistema de secuencias.

La decisión sobre el registro de deltas solo debe revisarse si los archivos de instantáneas superan habitualmente los 5 MB, los ciclos completos de sincronización tardan más de 5 segundos en redes habituales o el producto necesita transmisión multidispositivo en tiempo real.

La cobertura de pruebas y las condiciones de publicación se registran por separado en [Estrategia de pruebas](/es/developers/testing-strategy) para que esta página pueda centrarse en la arquitectura en tiempo de ejecución.

---

## Internacionalización

### Estructura

Las traducciones se distribuyen dentro de la carpeta `packages/core/src/i18n/`:

```typescript
// packages/core/src/i18n/i18n-loader.ts
// packages/core/src/i18n/i18n-locales.ts
// packages/core/src/i18n/locales/*.ts
```

### Uso

La aplicación de escritorio proporciona un contexto de idioma de React con una función `t()`. Las aplicaciones nativas de iOS y Android cargan mapas de etiquetas traducidas desde `@mindwtr/core` (`setLanguage` y `getStrings`) para que todas las cadenas de la interfaz provengan de las configuraciones regionales compartidas.
