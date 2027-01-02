# Datos y sincronización

Mindwtr almacena los datos localmente y admite varias opciones de sincronización entre dispositivos.

Mindwtr **no** opera un servicio en la nube alojado. La sincronización es local-first y la configura el usuario: tú eliges cómo se mueve el archivo `data.json` (y `attachments/`) entre dispositivos. Nada se mueve hasta que configuras una de las opciones siguientes. Una vez configurada, sigue funcionando por sí sola.

Las versiones actuales de escritorio y móvil dividen los ajustes en dos páginas:
- **Ajustes → Sincronización** para configurar el backend, las opciones de sincronización, el historial y las instantáneas de recuperación
- **Ajustes → Datos** para copias de seguridad/restauración/importación, limpieza de archivos adjuntos y diagnósticos

Esta página es la guía de configuración y recuperación para usuarios del sitio de documentación. Para consultar las reglas de fusión y los campos de diagnóstico destinados a responsables de mantenimiento, consulta [Algoritmo de sincronización](/es/data-sync/sync-algorithm).

Para la importación de bóvedas y los enlaces profundos de notas en escritorio, consulta [Integración con Obsidian](/es/power-users/obsidian).

---

## Almacenamiento de datos

### Escritorio

Los datos se almacenan en una base de datos SQLite local, con un archivo JSON de sincronización/copia de seguridad:

| Plataforma  | Base de datos (SQLite)                             | JSON (sincronización/copia de seguridad)              |
| ----------- | -------------------------------------------------- | ------------------------------------------------------ |
| **Linux**   | `~/.local/share/mindwtr/mindwtr.db`                 | `~/.local/share/mindwtr/data.json`                     |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db`                      | `%APPDATA%/mindwtr/data/data.json`                          |
| **macOS**   | `~/Library/Application Support/mindwtr/data/mindwtr.db`  | `~/Library/Application Support/mindwtr/data/data.json`      |

La configuración se almacena por separado:

| Plataforma  | Ubicación                                     |
| ----------- | --------------------------------------------- |
| **Linux**   | `~/.config/mindwtr/config.toml`               |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml`               |
| **macOS**   | `~/Library/Application Support/mindwtr/config/config.toml` |

> Las versiones heredadas de Tauri usaban `~/.config/tech.dongdongbh.mindwtr/` y `~/.local/share/tech.dongdongbh.mindwtr/` en Linux. Se migran automáticamente cuando se detectan.

### Móvil

Los datos se almacenan en una base de datos SQLite local, con un archivo JSON de sincronización/copia de seguridad:

- **Base de datos SQLite**: `mindwtr.db`
- **Copia de seguridad JSON**: `data.json`

---

## Backends de sincronización

Mindwtr admite directamente cinco backends de sincronización:

- **Sincronización nativa con iCloud / CloudKit**: sincronización nativa exclusiva de Apple para datos principales y recursos adjuntos donde esté disponible
- **Sincronización de archivos**: una carpeta/archivo seleccionado por el usuario (`data.json` + `attachments/`)
- **Sincronización OAuth con Dropbox**: sincronización directa con la carpeta de aplicación de Dropbox en las versiones compatibles
- **WebDAV**: cualquier endpoint WebDAV compatible
- **Mindwtr Cloud (autohospedado)**: tu propio endpoint `apps/cloud`

![Configurar la sincronización: elige un backend en Ajustes, introduce la carpeta, la URL del servidor o el inicio de sesión y pulsa Guardar, que prueba el destino. WebDAV necesita además una prueba de escritura y la contraseña es opcional. Las ramas laterales muestran una configuración rechazada, una sincronización en pausa y un reintento.](/assets/diagrams/sync-setup.svg)

[Abrir el diagrama interactivo](/assets/diagrams/sync-setup.html){target="_self"}

### De un vistazo

| Backend | Plataformas | Esfuerzo de configuración | Velocidad relativa | Gestión de conflictos | Ideal para |
| --- | --- | --- | --- | --- | --- |
| **Sincronización de archivos** (carpeta) | Aplicaciones nativas de escritorio/móvil | Bajo, elige una carpeta | La más rápida (sistema de archivos sin procesar) | Por archivo; el proveedor de carpetas ve un solo archivo | Syncthing, clientes de unidades en la nube existentes, LAN |
| **WebDAV** | Aplicaciones nativas; navegador/PWA con CORS | Medio, URL del servidor + credenciales | Más lenta, un ciclo HTTP por solicitud | Controlada por la aplicación, fusión por elemento | Nextcloud/ownCloud/Fastmail, BYOS remoto |
| **Mindwtr Cloud (autohospedado)** | Aplicaciones nativas + navegador/PWA | Mayor, desplegar `apps/cloud` + token | Rápida, un solo endpoint, el servidor fusiona al escribir | Fusión en la aplicación + el servidor | Varios dispositivos editando simultáneamente |
| **Dropbox** | Versiones nativas compatibles | Bajo, inicio de sesión OAuth | Moderada, API del proveedor | Controlada por la aplicación, fusión por elemento | La opción en la nube más sencilla sin servidor propio |
| **iCloud / CloudKit** | Versiones de Apple | Bajo, activar en Ajustes | Rápida, sincronización por registro | Fusión por registro de CloudKit | Conjuntos de dispositivos solo Apple |

Las diferencias de velocidad importan sobre todo con archivos adjuntos grandes, que WebDAV y Dropbox transfieren como subidas/descargas individuales. Consulta [Ciclo de vida de los datos](/es/data-sync/data-lifecycle) para saber qué se mueve realmente durante una sincronización.

### Control de los datos

| Modo | ¿Sale una copia del dispositivo? | Tú controlas | Copia remota |
| --- | --- | --- | --- |
| **Sincronización desactivada** | No | El dispositivo y sus copias de seguridad | Ninguna |
| **Sincronización de archivos** | Solo si otra herramienta replica la carpeta elegida | La carpeta y cualquier proveedor o dispositivo que la sincronice | `data.json` y los adjuntos de esa carpeta |
| **Dropbox** | Sí | La cuenta de Dropbox conectada | `/Apps/Mindwtr/data.json` y los adjuntos de la carpeta de la aplicación |
| **iCloud / CloudKit** | Sí | El Apple ID y la cuenta de iCloud | Registros de CloudKit y adjuntos |
| **WebDAV** | Sí | El endpoint, la cuenta y las credenciales | `data.json` y los adjuntos de ese servidor WebDAV |
| **Mindwtr Cloud (autohospedado)** | Sí | El despliegue, el almacenamiento y el token de acceso | Datos de sincronización y adjuntos de ese servidor |

Las aplicaciones nativas usan una base SQLite local como fuente principal. La versión de navegador/PWA guarda su conjunto de datos local en el almacenamiento del navegador vinculado al origen; borrar los datos del sitio o cambiar de origen elimina el acceso a esa copia local. La sincronización de archivos no está disponible en el navegador. WebDAV en el navegador solo funciona si la política CORS del servidor permite el origen de la PWA.

La sincronización por archivos usa JSON legible y guarda los adjuntos como archivos, así que trata la carpeta, la cuenta del proveedor o el servidor elegidos como almacenamiento de confianza. Mindwtr no ofrece un servicio de sincronización alojado. Las solicitudes directas a Dropbox no pasan por el desarrollador de Mindwtr y los tokens de Dropbox permanecen en tu dispositivo.

En **Ajustes → Sincronización**, las versiones compatibles muestran estas opciones en un único selector de backend y después explican la vía de configuración seleccionada:

- **Sincronización en la nube**: **Dropbox** e **iCloud** en plataformas Apple
- **Sincronización de carpetas/archivos**: **Archivo**
- **Servidor avanzado/personalizado**: **WebDAV** y **Autohospedado**

Las configuraciones existentes de Dropbox siguen funcionando; simplemente se muestran como el backend **Dropbox** de nivel superior dentro de la explicación de **Sincronización en la nube**, en lugar de estar anidadas bajo un selector de proveedor en la nube/autohospedado.

### Compatibilidad directa e indirecta con proveedores

- **Proveedores/protocolos compatibles directamente**: iCloud / CloudKit nativo en versiones compatibles de Apple, servidores WebDAV, el endpoint autohospedado de Mindwtr y OAuth de Dropbox (versiones compatibles).
- **Proveedores compatibles indirectamente**: iCloud Drive, Google Drive, OneDrive, Syncthing, recursos compartidos de red y Dropbox mediante Sincronización de archivos.
- **Importante**: la sincronización nativa con iCloud es **exclusiva de Apple**. Android, Windows y Linux deben usar Sincronización de archivos, WebDAV, Mindwtr Cloud o Dropbox.

**Guía rápida:**
- **Dropbox**: la opción en la nube multiplataforma más sencilla en versiones compatibles; conecta mediante OAuth y Mindwtr usa su carpeta de aplicación de Dropbox.
- **Syncthing**: sincronización de archivos entre dispositivos. Funciona mejor en la misma LAN/subred. Para sincronizar de forma remota, usa un relé de Syncthing o una VPN de malla (Nebula/Tailscale).
- **WebDAV**: usa un proveedor compatible con WebDAV (p. ej., Nextcloud, ownCloud, Fastmail, uno autohospedado).
- **iCloud**: usa la sincronización nativa con iCloud en versiones compatibles de Apple, incluidos los recursos adjuntos, o iCloud Drive mediante Sincronización de archivos.
- **Google Drive/OneDrive**: usa Sincronización de archivos (y aplicaciones puente en Android cuando sean necesarias).

## Recomendaciones de sincronización

- **Sincronización en la nube más fácil y lista para usar:** OAuth de Dropbox en versiones compatibles.
- **Mejor configuración exclusiva de Apple:** iCloud / CloudKit nativo en versiones compatibles de Apple.
- **Mejor sincronización BYOS remota:** WebDAV o Mindwtr Cloud (autohospedado). La aplicación controla el ciclo de sincronización y fusiona por elemento.
- **Android + Windows sin cuenta en la nube:** sincronización de archivos con Syncthing en tu propia Wi-Fi — sigue el orden de configuración de Syncthing más abajo y deja que ambos dispositivos completen su primer intercambio de Syncthing antes de abrir Mindwtr en el segundo.
- **Sincronización de archivos (Syncthing/Dropbox/etc.):** funciona, y Mindwtr sigue fusionando por elemento cada vez que lee el archivo — pero la herramienta de carpetas replica `data.json` según su propio ritmo, y si dos dispositivos escriben antes de que converja, **esa herramienta resuelve la colisión a nivel de archivo completo** (gana el archivo más reciente o se crea una copia `sync-conflict`), de modo que la versión de un lado puede quedar apartada antes de que Mindwtr pueda fusionarla.
- **Prácticas recomendadas para la sincronización de archivos:** evita editar en dos dispositivos al mismo tiempo y espera a que termine la sincronización antes de abrir la aplicación en otro dispositivo. Si aparecen conflictos, conserva el `data.json` más reciente y elimina las copias `data.json.sync-conflict-*`.

### Proxy de escritorio

En el escritorio, Mindwtr puede usar un proxy HTTP(S) opcional para solicitudes de red como WebDAV, Dropbox, la sincronización con Cloud autohospedado y las suscripciones a calendarios externos.

Configúralo en **Ajustes → Avanzado → Red → URL del proxy**. Usa una URL completa como `http://proxy-host:port` o `https://proxy-host:port`. Déjalo en blanco para usar el comportamiento de red predeterminado, incluidas las variables de entorno `HTTP_PROXY` / `HTTPS_PROXY` compatibles.

El campo de la aplicación es deliberadamente mínimo: es una única URL de proxy, no un gestor de proxies completo. Ahí no se configuran SOCKS, archivos PAC ni reglas de proxy por backend. El ajuste no se sincroniza entre dispositivos.

## Recuperación de conflictos

Mindwtr suele resolver automáticamente los conflictos entre elementos. Si una tarea que eliminaste reaparece después de sincronizar, la causa más habitual es una edición simultánea en otro dispositivo dentro de la ventana de ambigüedad entre eliminación y elemento activo. Cuando los números de revisión empatan y las horas de las operaciones están separadas por 30 segundos o menos, Mindwtr conserva la edición activa para no descartar trabajo silenciosamente.

Qué hacer:
1. Abre **Ajustes → Sincronización** y comprueba si hay conflictos en el estado/historial de la última sincronización.
2. Si sigues sin querer la tarea devuelta, elimínala de nuevo después de que todos los dispositivos hayan terminado de sincronizar.
3. Si ambos dispositivos siguen sin coincidir, sincroniza manualmente cada dispositivo de uno en uno, conserva la versión que quieras y vuelve a eliminar/restaurar.
4. Si necesitas recuperar datos anteriores, usa **Ajustes → Datos** o **Ajustes → Sincronización → Instantáneas de recuperación** antes de hacer más cambios. En iPhone y iPad con v1.4.0 o posterior, las instantáneas de recuperación están en **Ajustes → Datos → Copia de seguridad**.

### 1. Sincronización nativa con iCloud / CloudKit (solo Apple)

Mindwtr incluye un backend nativo de **iCloud** en las versiones compatibles de Apple.

- **Guía**: [Sincronización con iCloud](/es/data-sync/icloud)
- **Ideal para**: configuraciones de dispositivos solo Apple donde quieres una experiencia más sencilla que gestionar una carpeta compartida
- **No apto para**: dispositivos Android, Windows o Linux en la misma configuración de sincronización

Este backend está disponible en iPhone, iPad y macOS. Si prefieres una configuración basada en carpetas en macOS, aún puedes usar **iCloud Drive + Sincronización de archivos**.

### 2. Sincronización de archivos

Sincroniza mediante un archivo JSON compartido con cualquier servicio de sincronización basado en carpetas:

- Dropbox
- Google Drive
- Syncthing
- OneDrive
- iCloud Drive
- Cualquier carpeta de red

#### iCloud Drive como sincronización de archivos (macOS + iOS)

iCloud Drive también funciona con Mindwtr mediante **Sincronización de archivos** si quieres sincronizar a través de una carpeta compartida en lugar del backend nativo de CloudKit.

Configuración recomendada:
1. En macOS, crea una carpeta como `iCloud Drive/Mindwtr`.
2. En Mindwtr para escritorio, configura **Backend de sincronización = Archivo** y elige esa carpeta.
3. Exporta una vez para crear `data.json` y `attachments/`.
4. Espera a que iCloud Drive termine de subir los archivos.
5. En iOS, en **Ajustes → Sincronización → Seleccionar carpeta** de Mindwtr para móvil, elige la misma carpeta de iCloud Drive en Archivos.
   - Si un proveedor aparece atenuado en el selector de carpetas de iOS, selecciona cualquier archivo JSON dentro de la carpeta de destino. Mindwtr seguirá usando esa carpeta para `data.json` y `attachments/`.

Importante:
- Sincroniza tanto `data.json` **como** `attachments/`. Los archivos adjuntos forman parte de los datos de sincronización.
- No muevas solo `data.json` sin `attachments/`, o los metadatos/archivos adjuntos pueden divergir.
- Si Optimizar almacenamiento de iCloud descarga los archivos del dispositivo, deja que Archivos vuelva a descargarlos antes de ejecutar una sincronización manual.

#### Marcadores de archivos de iOS para Google Drive, OneDrive y otros proveedores de Archivos

En iOS, Google Drive, OneDrive y proveedores similares se pueden usar mediante **Sincronización de archivos** cuando exponen un archivo en el selector de Archivos. Si no se puede seleccionar la carpeta, elige un archivo JSON existente en la carpeta de destino; Mindwtr almacena un marcador con ámbito de seguridad y lo usa para las lecturas y escrituras posteriores.

Este modo de proveedor con ámbito de archivo sincroniza `data.json`. Las carpetas de archivos adjuntos no están disponibles a través de todos los marcadores de proveedores de Archivos, así que usa iCloud/CloudKit nativo, Dropbox, WebDAV o Cloud autohospedado cuando necesites sincronizar los archivos adjuntos de forma fiable. Si iOS informa de que el acceso del marcador ha caducado, vuelve a seleccionar el archivo de sincronización en **Ajustes → Sincronización**.

#### Notas sobre Syncthing (configuración recomendada)

Syncthing funciona bien con Mindwtr, pero el orden de la configuración inicial importa.
Los dispositivos deben poder comunicarse entre sí: funciona mejor en la misma subred/LAN o mediante un relé/VPN de malla (p. ej., Nebula o Tailscale) si quieres sincronizar de forma remota.

**Flujo recomendado:**
1. Crea una única carpeta de Syncthing (p. ej., `Mindwtr/`) y deja que se sincronice por completo.
2. En el escritorio, elige esa carpeta en **Ajustes → Sincronización** con el backend **Archivo** seleccionado.
3. Usa **Exportar copia de seguridad** a esa carpeta para crear `data.json` y `attachments/`.
4. Espera a que Syncthing termine de sincronizar con el teléfono.
5. En el móvil, selecciona la misma carpeta en **Ajustes → Sincronización**.

**Por qué ves `attachments (1)` / `attachments (2)`**
Syncthing crea carpetas duplicadas cuando ambos dispositivos crean o modifican la misma carpeta al mismo tiempo. Esto ocurre a menudo si ambos dispositivos abren Mindwtr antes de que termine la sincronización inicial.

**Cómo corregir los duplicados:**
1. Elige la carpeta `attachments/` «real» (normalmente la que tenga más archivos).
2. Mueve los archivos de `attachments (1)`/`attachments (2)` a `attachments/`.
3. Elimina las carpetas duplicadas y deja que Syncthing converja.

**Importante:** No sincronices `~/.local/share/mindwtr` directamente. El almacenamiento móvil está aislado. Usa en su lugar la carpeta de sincronización de archivos + `data.json`.
Si ya has sincronizado el directorio de datos de la aplicación, cambia a una carpeta de sincronización dedicada y vuelve a seleccionarla en Ajustes.

#### Google Drive en Android (sincronización de archivos) y alternativa de sincronización de archivos para Dropbox

Google Drive **no** proporciona WebDAV. Si quieres usar Google Drive con la sincronización de archivos en Android, necesitas una aplicación puente que mantenga sincronizada una carpeta local (para que Mindwtr pueda leer/escribir `data.json` directamente).

Los usuarios de Dropbox en Android pueden usar la sincronización nativa con Dropbox en versiones compatibles. Si prefieres la sincronización de archivos, el mismo método de la aplicación puente también funciona con Dropbox.

Ejemplos:
- **Dropsync** (Dropbox)
- **Autosync** (Google Drive)
- **FolderSync** (genérica)

Después, apunta Mindwtr a la carpeta local sincronizada en **Ajustes → Sincronización**.

#### OneDrive en Android (configuración recomendada)

La aplicación oficial de OneDrive para Android **no** mantiene una carpeta local en sincronización bidireccional continua.
Para usar OneDrive de forma fiable con Mindwtr en Android, instala una aplicación «puente»:

- **OneSync (Autosync for OneDrive)**
- **FolderSync**

Después:
1. Crea una carpeta de OneDrive para Mindwtr (en el escritorio).
2. Usa la aplicación puente para sincronizar esa carpeta con una carpeta local en Android.
3. En Mindwtr, selecciona esa carpeta local en **Ajustes → Sincronización** (Mindwtr usará el `data.json` que contiene).

#### Flatpak (Linux)

La versión Flatpak se ejecuta en un espacio aislado y no solicita ningún acceso propio al sistema de archivos. Cuando eliges una carpeta de sincronización, el portal de archivos del escritorio concede acceso solo a esa carpeta, y Mindwtr puede mostrar la ruta como algo similar a `/run/user/1000/doc/abcd/Mindwtr`.

- Esa ruta es la correspondencia que el portal hace con la carpeta que elegiste, no un directorio de datos aparte de Mindwtr.
- Apunta Syncthing y otras herramientas de sincronización a la carpeta que elegiste originalmente. No pueden ver la ruta del portal, que solo existe dentro del aislamiento de Mindwtr.

Comprueba que `data.json` aparece en la carpeta que seleccionaste. Si no aparece, la concesión del portal no funciona en tu sistema y puedes dar a Mindwtr acceso directo a una carpeta como alternativa:

```bash
flatpak override --user --filesystem="$HOME/Mindwtr" tech.dongdongbh.mindwtr
```

Reinicia Mindwtr después. Esto es un paso de resolución de problemas y no la configuración normal — el portal es la vía prevista, así que avísame si necesitas esto.

### 3. Sincronización WebDAV

Sincroniza directamente con un servidor WebDAV:

- Nextcloud
- ownCloud
- Fastmail
- Cualquier servidor compatible con WebDAV

Mindwtr ahora crea automáticamente las carpetas superiores ausentes antes del primer `PUT`, por lo que puedes apuntarlo a una carpeta nueva y vacía sin crear manualmente cada nivel de antemano.

WebDAV usa HTTPS para las URL públicas. HTTP sin cifrar se permite automáticamente para destinos locales/privados reconocidos como `localhost`, `127.0.0.1`, `10.x.x.x`, desde `172.16.x.x` hasta `172.31.x.x`, `192.168.x.x`, direcciones IPv6 de bucle invertido/privadas, `*.local` y `*.home.arpa`. Para DNS personalizados, nombres de host de VPN, Tailscale, ZeroTier y cualquier nombre que no se reconozca como local/privado, usa HTTPS o activa **Permitir conexiones no seguras (HTTP)** en los ajustes de sincronización. Los datos viajan entonces sin cifrar, así que usa la opción solo en una red de confianza. En iOS el interruptor no puede saltarse la regla de Apple: iOS bloquea HTTP sin cifrar hacia un nombre de dominio completo, como un nombre de Tailscale `*.ts.net`, aunque el interruptor esté activado. Usa HTTPS para esos nombres en iPhone y iPad; con Tailscale, `tailscale serve` da al servidor una dirección HTTPS.

### 4. Mindwtr Cloud (autohospedado)

Para usuarios avanzados, Mindwtr incluye un servidor de sincronización sencillo (`apps/cloud`) que se puede autohospedar.

- **Protocolo**: API REST sencilla (GET/PUT)
- **Autenticación**: token de portador (asignado a un archivo de datos concreto en el servidor)
- **Despliegue**: Node.js/Bun
- **Configuración de Docker**: [Despliegue con Docker](/es/power-users/docker-deployment)
- **Guía de operaciones**: [Despliegue en la nube](/es/data-sync/cloud-deployment)

Nota importante para el cliente:

- **Se requiere HTTPS para las URL públicas de Mindwtr Cloud.** HTTP sin cifrar se permite automáticamente para destinos locales/privados como `localhost`, `127.0.0.1`, `10.x.x.x`, desde `172.16.x.x` hasta `172.31.x.x`, `192.168.x.x`, direcciones IPv6 de bucle invertido/privadas, `*.local` y `*.home.arpa`.
- Si expones Cloud fuera de una LAN de confianza, coloca el servidor detrás de HTTPS con un proxy inverso como `caddy`, `nginx` o `traefik`.
- Usa HTTPS para DNS personalizados, nombres de host de VPN, Tailscale, ZeroTier y cualquier nombre que no se reconozca como local/privado, o activa **Permitir conexiones no seguras (HTTP)** en los ajustes de sincronización para aceptar ese nombre de host por HTTP sin cifrar. Los datos viajan entonces sin cifrar, así que úsala solo en una red de confianza. En iOS el interruptor no puede saltarse la regla de Apple: iOS bloquea HTTP sin cifrar hacia un nombre de dominio completo, como un nombre de Tailscale `*.ts.net`, aunque el interruptor esté activado. Usa HTTPS para esos nombres en iPhone y iPad; con Tailscale, `tailscale serve` da al servidor una dirección HTTPS.

### 5. Sincronización OAuth con Dropbox

Mindwtr también admite la sincronización directa con Dropbox en las versiones compatibles de escritorio/móvil.

- **Ámbito**: carpeta de aplicación de Dropbox (`/Apps/Mindwtr/`)
- **Datos sincronizados**: `data.json` y `attachments/*`
- **Autenticación**: OAuth 2.0 + PKCE
- **Configuración**: elige **Dropbox** en **Ajustes → Sincronización**, conecta tu cuenta y después ejecuta **Probar conexión**
- **Guía**: [Sincronización con Dropbox](/es/data-sync/dropbox)

---

## Cómo funciona la sincronización

### Sincronización automática

Mindwtr se sincroniza automáticamente en las situaciones siguientes:

- **Al iniciarse**: poco después de abrir la aplicación.
- **Al cambiar los datos**: poco después de cambiar tareas/proyectos, con una breve espera para que las ediciones rápidas se sincronicen juntas.
- **Al enfocar la aplicación**: cuando la aplicación de escritorio recupera el foco, como máximo cada 30 segundos; también se ejecuta sin ediciones locales para poder obtener rápidamente los cambios remotos.
- **Al desenfocar/enviar al fondo la aplicación**: cuando sales de la aplicación de escritorio, pero solo si hay cambios locales pendientes que enviar.
- **Pulso periódico en escritorio**: cada 15 minutos mientras Mindwtr está en ejecución.

Los reintentos automáticos tras fallos del backend empiezan al cabo de un minuto y aumentan hasta diez minutos si los fallos se repiten. El proveedor puede indicar otro tiempo de espera. La sincronización manual sigue disponible.

### Sincronización en el móvil y batería

En Android y iOS se aplican los disparadores anteriores con dos diferencias. Mindwtr sincroniza al salir de la aplicación y otra vez al volver a ella si la última sincronización tiene más de 30 segundos. Para WebDAV, la nube autoalojada, Dropbox e iCloud también registra una tarea programada en segundo plano con un intervalo mínimo de 15 minutos, incluso con la aplicación cerrada; el sistema operativo decide cuándo puede ejecutarse realmente; la sincronización de archivos nunca registra esa tarea y solo sincroniza mientras la aplicación está abierta. Después de cada ciclo automático, la aplicación espera al menos nueve veces la duración de ese ciclo antes de empezar el siguiente (mínimo 5 segundos, máximo 5 minutos), de modo que un volumen de datos grande se sincroniza con menos frecuencia en lugar de continuamente.

El coste de un ciclo crece con el tamaño de tus datos y con la cantidad de cambios. **Actualizar una biblioteca cifrada existente (v1.3.9).** Actualiza primero Mindwtr en todos los dispositivos. En **Ajustes → Sincronización → Cifrado**, elige **Actualizar cifrado de sincronización** en un dispositivo con una copia local completa y guardada e introduce la contraseña actual. Las versiones anteriores no pueden leer los archivos actualizados. Guarda antes una copia de seguridad separada de la biblioteca local y sus adjuntos.

Una actualización de formato interrumpida puede reanudarse, pero una operación antigua interrumpida de activación del cifrado o cambio de contraseña puede requerir recuperación asistida. Conserva todas las copias locales y los archivos remotos; no los elimines para forzar la actualización.

La actualización se detiene si las copias local y sincronizada difieren, no se puede verificar un adjunto o no se puede leer el almacenamiento local principal. Compara tus copias de confianza y resuelve las diferencias antes de reintentar; no borres la biblioteca remota para eludir la comprobación. Puedes reintentar una actualización interrumpida. Los dispositivos nuevos sin una copia local verificada deben esperar a que otro dispositivo termine la actualización antes de desbloquear.

**En 1.4.0, no elijas «Actualizar usando esta biblioteca local» para saltarte una actualización atascada.** Esa opción puede quitar de la ubicación de sincronización adjuntos que solo usa la biblioteca de otro dispositivo. Termina la actualización en el dispositivo que la empezó o en otro dispositivo, o espera a 1.4.1, que termina una actualización interrumpida cuando otro dispositivo ya la completó y conserva esos adjuntos.

Se conservan archivos históricos de recuperación cifrados y un inventario, que requieren espacio adicional. **Conserva la contraseña usada al actualizar:** cambiar la contraseña activa o desactivar el cifrado no modifica estos archivos. Guarda juntos los archivos y el inventario para recuperarlos; no los trates como adjuntos sin uso.

El cifrado de la sincronización no influye en la batería: cifrar o descifrar el documento lleva unos milisegundos por ciclo, y la derivación de clave, deliberadamente lenta, solo se ejecuta cuando defines, cambias o introduces la frase de contraseña.

Si la sincronización sigue gastando más batería de la que quieres:

- **Restringe el uso en segundo plano** de Mindwtr en los ajustes de batería de Android. Esto detiene solo la tarea programada; la sincronización con la aplicación abierta no se ve afectada. Es seguro para tus datos: cada ciclo es una lectura, una fusión y una escritura completas, y un ciclo que el sistema interrumpa simplemente vuelve a ejecutarse desde el principio la próxima vez que la aplicación esté abierta.
- **Usa la sincronización de archivos** con la aplicación de sincronización que prefieras si no necesitas que Mindwtr sincronice por su cuenta en segundo plano.

La programación en segundo plano es automática y se elimina el selector de intervalo. Al volver a abrir la aplicación, todos los intervalos guardados, incluida la opción Desactivada, pasarán a la misma programación automática. Desactivar por completo la sincronización seguirá desactivando las tareas en segundo plano. El sistema puede retrasar u omitir una ejecución; la sincronización manual y la sincronización con la aplicación abierta seguirán disponibles.

### Opciones de sincronización de ajustes

Mindwtr puede sincronizar determinadas preferencias entre dispositivos. Configúralas en **Ajustes → Sincronización → Opciones de sincronización de ajustes**.

Las opciones disponibles incluyen:
- **Apariencia** (tema)
- **Idioma y formato de fecha**
- **Preferencias GTD** (hora de planificación predeterminada, límite de tareas de Focus y diseño del editor de tareas)
- **URL de calendarios externos** (suscripciones ICS)
- **Ajustes de IA** (modelos/proveedores)
- **Filtros guardados** (preajustes de filtros de Focus)

> Las claves de API, las URL de endpoints de IA personalizados (incluido el endpoint de voz a texto), los parámetros de petición adicionales y las rutas de modelos locales nunca se sincronizan. Un endpoint personalizado se escribe una vez en cada dispositivo.
> La resolución de conflictos de ajustes se realiza por grupos. Si dos dispositivos editan distintos campos del mismo grupo de ajustes casi al mismo tiempo, la actualización más reciente del grupo puede sobrescribir la anterior.

### Estrategia de fusión

Mindwtr usa **Last-Write-Wins (LWW) basado en revisiones** para cada elemento:
- Cada tarea, proyecto, sección y área contiene una marca de tiempo `updatedAt`.
- Cuando están disponibles, los metadatos de revisión (`rev` y `revBy`) se usan antes de recurrir únicamente a las marcas de tiempo.
- Los elementos eliminados de forma lógica (marcas de eliminación) se conservan para que las eliminaciones se propaguen correctamente entre dispositivos.

Los conflictos entre eliminación y elemento activo usan la **hora de la última operación**, no solo el `updatedAt` sin procesar:
- Para los elementos eliminados, Mindwtr compara `deletedAt` con la última actualización del elemento activo.
- Si la eliminación y la edición activa están separadas por más de 30 segundos, gana la operación más reciente.
- Dentro de esa ventana de ambigüedad de 30 segundos, sigue ganando un número de revisión mayor cuando está disponible. De lo contrario, Mindwtr conserva el elemento activo en lugar de dejar que la marca de eliminación gane de inmediato.
- Efecto práctico: si eliminas una tarea en un dispositivo unos 30 segundos antes o después de editarla en otro, la tarea editada y activa puede reaparecer tras la sincronización. Elimínala de nuevo después de que los dispositivos se hayan sincronizado si querías quitarla.

Las marcas de tiempo futuras desviadas más de 5 minutos respecto al reloj de fusión se limitan durante las comprobaciones de seguridad de la fusión para que un reloj incorrecto de un dispositivo no domine para siempre. Si ambos lados se limitan por estar en el futuro, Mindwtr sigue conservando su orden relativo en lugar de tratarlos como un empate falso.

Los desempates detallados de la fusión, el comportamiento de los reintentos y los ejemplos de conflictos están en [Algoritmo de sincronización](/es/data-sync/sync-algorithm). Esta página conserva únicamente el resumen operativo y de almacenamiento.

### Visibilidad de conflictos y desviación del reloj

Después de cada sincronización, Mindwtr almacena estadísticas de sincronización en los ajustes:

- **Conflictos**: número total de conflictos y una pequeña muestra de ID en conflicto
- **Desviación del reloj**: desviación máxima observada entre las marcas de tiempo de los dispositivos
- **Correcciones de marcas de tiempo**: cuando `updatedAt < createdAt`, las marcas de tiempo se corrigen durante la fusión

Puedes ver estos detalles en **Ajustes → Sincronización** (escritorio y móvil). Los valores grandes de desviación suelen indicar que los relojes de los dispositivos no están sincronizados.
En el móvil, las entradas del historial de sincronización están contraídas de forma predeterminada; tócalas para expandirlas.

### Sincronización y limpieza de archivos adjuntos

- Los archivos adjuntos se sincronizan **después** de fusionar los metadatos.
- Los archivos adjuntos ausentes permanecen como marcadores hasta que se descargan.
- Mindwtr limpia las copias locales y los metadatos de los archivos adjuntos huérfanos. En el escritorio también puedes iniciar la limpieza desde **Ajustes → Datos**.
- WebDAV y otros backends con eliminación versionada pueden borrar también el objeto remoto. Esta limpieza usa las referencias conocidas por el dispositivo actual, no un recuento global. Deja que los dispositivos se sincronicen antes de eliminar archivos adjuntos compartidos y vuelve a adjuntar el archivo si la limpieza borra una copia remota que otro dispositivo todavía necesita.
- La sincronización de archivos elimina los metadatos huérfanos y los registros locales, pero conserva generaciones inmutables de los adjuntos en la carpeta compartida. Un dispositivo retrasado puede seguir haciendo referencia a uno de esos archivos, por lo que Mindwtr no puede demostrar que su eliminación automática sea segura. La carpeta puede crecer con el tiempo.

Para recuperar espacio de la sincronización de archivos, haz primero una copia del sistema de archivos de toda la carpeta compartida, incluidos `data.json` y `attachments/`, y guarda esa copia fuera del servicio de sincronización. Después, deja que todos los dispositivos terminen de sincronizar. Elimina solo generaciones de adjuntos que hayas comprobado que ningún dispositivo necesita. Borrar el documento de datos de Mindwtr, los archivos de bloqueo o una generación que no puedas identificar puede causar pérdida de datos.

---

## Configuración de la sincronización en escritorio

### Sincronización de archivos

1. Abre **Ajustes → Sincronización**
2. Configura **Backend de sincronización** como **Archivo**
3. Haz clic en **Examinar…** y selecciona una carpeta de tu servicio de sincronización
4. Haz clic en **Guardar**

Mindwtr se sincronizará automáticamente al iniciarse y cuando cambien los datos.

### Sincronización WebDAV

1. Abre **Ajustes → Sincronización**
2. Configura **Backend de sincronización** como **WebDAV**
3. Introduce los datos de tu servidor WebDAV:
   - **URL**: URL de la carpeta; Mindwtr almacenará `data.json` dentro (p. ej., `https://nextcloud.example.com/remote.php/dav/files/user/Mindwtr`)
   - **Nombre de usuario**: tu nombre de usuario de WebDAV
   - **Contraseña**: tu contraseña de WebDAV
4. Haz clic en **Guardar WebDAV**

Si la ruta de la carpeta de destino aún no existe, Mindwtr intentará crear automáticamente las colecciones superiores ausentes antes de subir `data.json`.

Mindwtr comprueba la seguridad de escritura del servidor antes de iniciar la sincronización. El servidor debe devolver un ETag fuerte para `data.json` y respetar las condiciones `If-None-Match` e `If-Match` al crear, reemplazar y eliminar archivos. Las configuraciones WebDAV guardadas que no tengan una prueba de seguridad registrada pasan por la misma comprobación antes de sincronizar. Si la comprobación falla, Mindwtr detiene la sincronización e informa de que el servidor es incompatible. Usa un servidor o una configuración que admita estas condiciones antes de volver a intentarlo.

> **Nota para Linux:** Si tu sesión de escritorio no proporciona un llavero de Secret Service (por ejemplo, `org.freedesktop.secrets` no está disponible), Mindwtr recurre al almacenamiento local de secretos en `~/.config/mindwtr/secrets.toml`.

> **Flatpak (v1.3.3):** Las credenciales usan el portal Secret y un almacén local cifrado, sin acceso directo al llavero del sistema anfitrión. Las copias locales en texto plano solo se eliminan después de verificar la escritura cifrada. Si antes habilitaste el acceso al llavero mediante Flatseal y guardaste las credenciales únicamente allí, vuelve a conectar Dropbox o introduce de nuevo las contraseñas afectadas una vez. Las entradas antiguas no se eliminan. Si el portal no está disponible o se deniega el acceso, Mindwtr conserva el almacenamiento local en texto plano y muestra una advertencia. Este cambio no está incluido en v1.3.2.

> **Snap (a partir de v1.3.10):** Mindwtr usa el portal Secret del escritorio para cifrar las credenciales guardadas localmente. Si el portal no está disponible o se deniega el acceso, Mindwtr muestra una advertencia cuando guarda una credencial en texto plano.

> **Consejo:** Para Nextcloud, el formato de la URL es:
> `https://your-server.com/remote.php/dav/files/USERNAME/path/to/folder`
>
> Se admiten URL con puertos explícitos (p. ej., `https://example.com:5000/mindwtr`).

## Configuración de la sincronización en móvil

La sincronización móvil requiere seleccionar manualmente una carpeta de sincronización debido a las restricciones de almacenamiento de Android/iOS.

En iOS, es posible que algunos proveedores en la nube no permitan seleccionar carpetas en Archivos. En ese caso, selecciona cualquier archivo JSON dentro de la carpeta de sincronización de destino; Mindwtr resolverá y usará la ruta de la carpeta para sincronizar.

En Android, elige una carpeta local del dispositivo para la sincronización de archivos. Para usar Google Drive, haz que una aplicación independiente de sincronización de carpetas refleje la carpeta de la nube en esa carpeta local y selecciona la carpeta local en Mindwtr; no selecciones directamente la ubicación en la nube de Google Drive. Consulta más arriba **Google Drive en Android (sincronización de archivos) y alternativa de sincronización de archivos para Dropbox**. Dropbox o WebDAV son alternativas directas.

### 1. Exporta primero tus datos

1. Ve a **Ajustes → Datos**
2. Toca **Exportar copia de seguridad**
3. Guarda el archivo en tu carpeta de sincronización. En Android, usa la misma carpeta local del dispositivo que seleccionarás en Mindwtr

### 2. Selecciona la carpeta de sincronización

1. En **Ajustes → Sincronización**
2. Toca **Seleccionar carpeta**
3. Ve a tu carpeta de sincronización
4. Selecciona la carpeta que contiene (o contendrá) `data.json`

### 3. Sincronización automática

Ahora el móvil se sincroniza automáticamente:
- Cuando la aplicación pasa a segundo plano
- Después de cambiar los datos, con una espera según el backend (remoto: 2 segundos para el primer cambio y 5 segundos para cambios continuos; archivo: 8 y 15 segundos) y un ritmo basado en la duración de las sincronizaciones recientes
- Al volver a la aplicación después de más de 30 segundos con backends remotos o 45 segundos con sincronización de archivos

También puedes tocar **Sincronizar** manualmente en cualquier momento desde Ajustes.

---

## Puente de sincronización SQLite + JSON

Mindwtr usa SQLite como almacén local principal. `data.json` es la instantánea de sincronización y copia de seguridad, no una segunda fuente de verdad equivalente.

- **Inicio en frío/lecturas normales**: la aplicación lee el almacenamiento local respaldado por SQLite.
- **Sincronización saliente**: primero se escriben los guardados locales pendientes y después se exporta la instantánea actual a `data.json` / almacenamiento remoto.
- **Sincronización entrante**: el JSON externo se valida, normaliza y fusiona con los datos locales, y se vuelve a guardar en el almacenamiento respaldado por SQLite.
- **Diagnósticos de sincronización locales del dispositivo**: campos como `lastSyncStats`, `lastSyncHistory` y los metadatos de recuperación de escrituras remotas pendientes permanecen en el dispositivo y se eliminan de las cargas remotas.

El escritorio y el móvil **no** bloquean la edición durante la sincronización. En su lugar, si los datos locales cambian mientras hay una escritura de sincronización en curso, la aplicación cancela ese ciclo y pone en cola uno nuevo para que no se sobrescriba la instantánea local más reciente.

Consulta [ADR 0009](https://github.com/dongdongbh/Mindwtr/blob/main/docs/adr/0009-sqlite-json-sync-bridge.md) para conocer el contrato completo.

---

## Flujo de trabajo de sincronización

### Dos dispositivos

**Configuración inicial:**
1. Configura el escritorio con la carpeta de sincronización
2. Exporta una copia de seguridad y guárdala en la carpeta de sincronización
3. En el móvil, selecciona esa carpeta

**Uso diario:**
1. Haz cambios en el dispositivo A
2. Espera a que el servicio de sincronización los replique
3. En el dispositivo B, activa la sincronización (Ajustes → Sincronización)

### Varios dispositivos

Se aplica el mismo flujo de trabajo. Evita editar simultáneamente en varios dispositivos para prevenir conflictos.

---

## Lista de comprobación para solucionar problemas

- **Confirma que `data.json` existe** en tu carpeta de sincronización y se está actualizando.
- **Lee el mensaje de configuración.** Cuando configuras WebDAV, Cloud autohospedado, Dropbox o Sincronización de archivos y la ubicación aún no tiene datos, Mindwtr dice «Aquí no se encontraron datos de Mindwtr». Esto es normal en tu primer dispositivo. En un segundo dispositivo, comprueba que la dirección, la carpeta o la cuenta sean las mismas que en el primero. El mensaje no detiene la configuración.
- **Espera a que Syncthing termine de sincronizar** antes de abrir Mindwtr en el segundo dispositivo.
- **Usa «Sincronizar» manualmente** en Ajustes si quieres enviar y obtener cambios de inmediato.
- **Busca carpetas de archivos adjuntos duplicadas** (`attachments (1)`, etc.) y combínalas.
- **Asegúrate de que los relojes de los dispositivos sean correctos** (una desviación grande causa conflictos).
- **Comprueba los permisos de la carpeta** (el SAF de Android puede bloquear el acceso de escritura a algunas carpetas).

---

## Copia de seguridad y exportación

### Exportar datos

**Escritorio:**
- Usa **Ajustes → Datos → Exportar copia de seguridad**
- Los backends de sincronización también mantienen `data.json` actualizado automáticamente cuando la sincronización está activada

**Móvil:**
1. Ve a **Ajustes → Datos**
2. Toca **Exportar copia de seguridad**
3. Guarda el archivo en la ubicación que quieras

Para una exportación de tareas legible o portátil, abre la sección **Copia de seguridad** en **Ajustes → Datos** y elige:

- **Exportar CSV** para guardar un archivo de tareas apto para hojas de cálculo que Mindwtr puede volver a importar sin duplicar identificadores existentes.
- **Exportar como TaskNotes** para guardar un ZIP con un archivo Markdown por tarea y metadatos YAML, listo para el complemento TaskNotes de Obsidian y compatible con la importación de Obsidian de Mindwtr.

Las exportaciones, restauraciones e importaciones crean una instantánea de recuperación cuando es posible. Después de importar, restaurar o fusionar, usa **Deshacer** en el mensaje de resultado para revertir la operación de inmediato.

### Restaurar desde una copia de seguridad

Mindwtr puede restaurar los datos locales directamente desde un archivo JSON de copia de seguridad tanto en el escritorio como en el móvil.

Flujo:
1. Abre **Ajustes → Datos**
2. Elige **Restaurar copia de seguridad**
3. Selecciona un archivo JSON de copia de seguridad de Mindwtr
4. Revisa el resumen de la copia de seguridad y confirma

Antes de restaurar, Mindwtr valida el archivo y crea una instantánea de recuperación cuando la plataforma lo permite. La restauración sustituye por completo los datos locales, no es una fusión.

- **Escritorio**: se crea una instantánea de recuperación en la carpeta de instantáneas de datos de la aplicación antes de restaurar
- **Móvil**: se crea una instantánea de recuperación local en el almacenamiento de la aplicación antes de restaurar
- **Si el archivo no es válido**: la restauración se bloquea y tus datos actuales no se modifican

Consulta [Copia de seguridad y restauración](/es/data-sync/backup-restore) para conocer el flujo detallado.

## Importaciones y migraciones

Usa estas guías cuando incorpores a Mindwtr datos de tareas de otra aplicación. Las importaciones añaden datos a Mindwtr; no configuran la sincronización.

### Importación CSV / ZIP de Mindwtr

Usa **Ajustes → Datos → Importar datos → Importar CSV de Mindwtr** para importar una hoja de tareas documentada o un ZIP con archivos CSV. El formato incluye estado, proyectos, secciones, áreas, contextos, etiquetas, responsables, prioridad, energía, fechas de inicio/vencimiento/revisión, finalización, listas, reglas de repetición y orden manual. Al volver a importar una exportación de Mindwtr se omiten los identificadores ya existentes en vez de duplicarlos o sobrescribirlos.

### Importación CSV / ZIP de TickTick

Mindwtr puede importar copias de seguridad de TickTick desde **Ajustes → Datos → Importar desde TickTick**.

- Admite copias de seguridad **CSV** de TickTick y copias de seguridad **ZIP** que contengan la exportación CSV
- Crea áreas de Mindwtr a partir de las carpetas de TickTick
- Crea proyectos de Mindwtr a partir de las listas de TickTick
- Conserva el estado, las fechas, las prioridades, las etiquetas, las notas y la recurrencia de las tareas compatibles
- Convierte los datos de listas de comprobación/subtareas compatibles en elementos de lista de comprobación de Mindwtr

Consulta [Importación de TickTick](/es/import/ticktick) para obtener detalles y las asignaciones compatibles.

### Importación CSV / ZIP de Todoist

Mindwtr puede importar exportaciones de Todoist desde **Ajustes → Datos → Importar desde Todoist**.

- Admite una única exportación CSV de Todoist o una copia de seguridad ZIP que contenga varios CSV de proyectos
- Crea proyectos de Mindwtr a partir de los proyectos de Todoist
- Conserva las secciones de Todoist como secciones de Mindwtr
- Convierte las subtareas de Todoist en elementos de lista de comprobación
- Coloca cada tarea activa importada en el proyecto generado como **Próxima acción**

Las planificaciones recurrentes de Todoist no se recrean automáticamente. Mindwtr importa la tarea una vez y conserva el texto original de recurrencia en la descripción.

Consulta [Importación de Todoist](/es/import/todoist) para obtener detalles y las asignaciones compatibles.

### Importación JSON / ZIP de DGT GTD

Mindwtr puede importar exportaciones de DGT GTD desde **Ajustes → Datos → Importar desde DGT GTD**.

- Admite una exportación JSON de DGT GTD o un archivo ZIP que contenga el archivo JSON exportado
- Crea áreas de Mindwtr a partir de las carpetas de DGT
- Crea proyectos de Mindwtr a partir de los proyectos de DGT
- Conserva las listas de comprobación de DGT como tareas de lista de comprobación de Mindwtr
- Conserva los contextos y las etiquetas de DGT en las tareas importadas
- Mantiene las reglas de repetición compatibles y advierte cuando un patrón de repetición de DGT debe importarse una vez conservando el texto original

Las tareas independientes de DGT permanecen en Mindwtr sin tener que incluirlas en proyectos nuevos, para que puedas organizarlas después si es necesario.

Consulta [Importación de DGT GTD](/es/import/dgt-gtd) para obtener detalles y las asignaciones compatibles.

### Importación CSV / JSON / ZIP de OmniFocus

Mindwtr puede importar exportaciones de OmniFocus desde **Ajustes → Datos → Importar desde OmniFocus**.

- Admite exportaciones **CSV** de OmniFocus, incluidos archivos CSV UTF-8 y UTF-16
- Admite exportaciones **JSON** de Omni Automation / Atajos y archivos **ZIP**
- Crea áreas de Mindwtr a partir de las carpetas de OmniFocus cuando hay metadatos disponibles
- Crea proyectos de Mindwtr a partir de los proyectos de OmniFocus o de los nombres de proyectos referenciados
- Mantiene las acciones independientes de OmniFocus fuera de proyectos para que puedas organizarlas más tarde
- Conserva las notas, etiquetas, fechas de aplazamiento, fechas de vencimiento, estado de finalización y recurrencia compatibles de OmniFocus de la ruta JSON
- Convierte las tareas anidadas sencillas en elementos de lista de comprobación cuando es posible y aplana las jerarquías más profundas conservando la ruta original

Si la fidelidad de la recurrencia o la jerarquía es importante, usa la ruta JSON / ZIP de Omni Automation en lugar de CSV. Las fechas planificadas y el texto de duración se conservan en la descripción importada cuando Mindwtr no tiene un campo directo para ellos.

Consulta [Importación de OmniFocus](/es/import/omnifocus) para obtener detalles y las asignaciones compatibles.

### Importación de CSV desde Microsoft To Do

En Mindwtr para escritorio, importa un CSV de tareas exportado desde Outlook clásico para Windows. La guía explica cómo exportar el archivo y qué datos se conservan. [Importar desde Microsoft To Do](/es/import/microsoft-to-do)

### Importación de Recordatorios de Apple (iOS)

En iPhone y iPad, Mindwtr puede importar recordatorios incompletos de Apple. A partir de v1.4.0, abre **Ajustes → Sincronización → Recordatorios de Apple**. En versiones anteriores, abre **Ajustes → Datos → Importar desde Recordatorios de Apple**.

- Elige la lista de Recordatorios de Apple que usarás como fuente de captura
- Añade recordatorios incompletos nuevos a la **Bandeja de entrada** de Mindwtr
- Conserva los títulos y las notas de los recordatorios como títulos y descripciones de tareas
- Omite los recordatorios completados, sin título y ya importados
- Opcionalmente, puede eliminar los recordatorios importados de Recordatorios de Apple después de que Mindwtr los añada a la Bandeja de entrada
- **Importar automáticamente**: una vez elegida una lista, este interruptor ejecuta la misma importación cada vez que Mindwtr se abre o vuelve al primer plano, de modo que los recordatorios capturados sobre la marcha llegan a la Bandeja de entrada sin pulsar nada. iOS no permite que las apps lean Recordatorios en segundo plano, así que la comprobación solo ocurre con la app abierta. Aparece un aviso breve cuando se importa algo.

La importación de Recordatorios de Apple es una vía de importación unidireccional, no un backend de sincronización.

### Estrategia de copias de seguridad

- Exporta periódicamente a la carpeta de sincronización
- Mantén una copia de seguridad de la carpeta local de configuración
- El archivo de sincronización sirve como copia de seguridad
- Las instantáneas de recuperación se guardan automáticamente antes de las operaciones de restauración/importación

---

## Solución de problemas

### La sincronización no funciona

1. **Comprueba la ruta de la carpeta de sincronización**
   - Asegúrate de que la ruta exista y sea accesible
   - Comprueba los permisos

2. **Comprueba el servicio de sincronización**
   - ¿Dropbox/Google Drive está en ejecución?
   - ¿El archivo se ha sincronizado entre los dispositivos?

3. **Errores de archivo temporal**
   - Si un servicio de sincronización está escribiendo en ese momento (p. ej., Syncthing), el JSON puede ser temporalmente no válido.
   - Espera un momento y vuelve a sincronizar.

4. **Sincronización manual**
   - Haz clic en Sincronizar ahora (escritorio) o Sincronizar (móvil)
   - Comprueba si hay mensajes de error

### Conflictos de datos

Si ves datos inesperados:
1. Exporta una copia de seguridad de los datos actuales
2. Busca el archivo más reciente en la carpeta de sincronización
3. Revísalo y fusiónalo manualmente si es necesario

### No se encuentra el archivo de sincronización en el móvil

1. Asegúrate de que el archivo exista en tu carpeta en la nube
2. Vuelve a seleccionar el archivo en Ajustes → Sincronización
3. Comprueba los permisos del archivo

### Restablecer la sincronización

Sigue estos pasos cuando una carpeta de sincronización dañada no se pueda reparar de otra manera. Son para una carpeta sin cifrado de la sincronización. Cada dispositivo guarda su propia biblioteca completa, así que no hay que importar nada.

1. Si la sincronización todavía funciona, sincroniza cada dispositivo una vez.
2. En cada dispositivo, usa **Exportar copia de seguridad** y guarda el archivo fuera de la carpeta de sincronización.
3. Cierra Mindwtr en todos los dispositivos.
4. Mueve `data.json` y `data.json.bak` de la carpeta de sincronización a un lugar seguro. Deja la carpeta `attachments` donde está, porque una copia de seguridad no contiene los archivos adjuntos.
5. Abre Mindwtr en el dispositivo con los datos más completos y sincroniza. Cuando termine, haz lo mismo en los demás dispositivos, uno por uno. Cada dispositivo añade lo que solo él tiene.

No uses **Restaurar copia de seguridad** para esto. Sustituye los datos de ese dispositivo, y la siguiente sincronización puede eliminar tareas más recientes en los demás.

---

## Formato de datos

La estructura del archivo `data.json`:

```json
{
  "tasks": [
    {
      "id": "uuid",
      "title": "Task title",
      "status": "next",
      "contexts": ["@home"],
      "tags": ["#focused"],
      "dueDate": "2025-01-15T09:00:00Z",
      "recurrence": {
        "rule": "weekly",
        "strategy": "strict",
        "byDay": ["MO", "WE"]
      },
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z",
      "deletedAt": null
    }
  ],
  "projects": [
    {
      "id": "uuid",
      "title": "Project name",
      "status": "active",
      "color": "#3B82F6",
      "areaId": "area-uuid",
      "tagIds": ["#client", "#feature"],
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "sections": [
    {
      "id": "uuid",
      "projectId": "project-uuid",
      "title": "Section title",
      "order": 1,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "areas": [
    {
      "id": "uuid",
      "name": "Research",
      "color": "#3B82F6",
      "icon": "🔬",
      "order": 0,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "people": [
    {
      "id": "uuid",
      "name": "Alex",
      "note": "Design lead",
      "referenceLink": "https://example.com/alex",
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "settings": {
    "theme": "dark",
    "language": "en"
  }
}
```

---

## Privacidad

- Todos los datos se almacenan localmente en tu dispositivo
- La sincronización se realiza mediante tu propio servicio en la nube
- Los datos de tareas y proyectos, las notas, los archivos adjuntos y el contenido de sincronización no se envían a los servidores de Mindwtr
- Las versiones configuradas con análisis de pulso pueden enviar un pequeño evento sobre el estado de la aplicación; no incluye contenido de tareas, proyectos, notas, archivos, indicaciones para la IA ni cuentas. Consulta la [Política de privacidad](https://mindwtr.app/privacy).
- Tú controlas completamente tus datos

## Seguridad y cifrado

### Cifrado de la sincronización

La sincronización de archivos, WebDAV y Dropbox se pueden proteger con una frase de contraseña que tú elijas. Todo lo que Mindwtr escribe en el destino de sincronización — el archivo de datos, sus copias de seguridad e instantáneas de recuperación y los archivos adjuntos — se cifra en tu dispositivo antes de escribirlo o subirlo, con AES-256-GCM y una clave derivada de tu frase de contraseña mediante Argon2id. Los archivos cifrados llevan la marca `.enc` en su nombre; los adjuntos conservan sus nombres y contienen bytes cifrados. La fusión y lo que cada dispositivo muestra en la aplicación no cambian.

Se activa en **Ajustes → Sincronización → Cifrado**, apartado que aparece mientras uno de esos tres backends está seleccionado. Desde el mismo sitio se cambia la frase de contraseña o se desactiva el cifrado. Cada una de esas operaciones reescribe los datos activos de sincronización y continúa donde se quedó si se interrumpe. La frase de contraseña también puede definirse antes de la primera sincronización: la clave se guarda en el dispositivo y la primera sincronización sube todo ya cifrado.

Léelo antes de activarlo:

- **WebDAV necesita un servidor que aplique escrituras condicionales.** Antes de activarlo, Mindwtr comprueba que el servidor devuelva ETags fuertes y rechace una creación o sustitución cuya condición previa falle. Los servidores que aceptan esas escrituras de todos modos no pueden alojar la sincronización cifrada y la activación se rechaza allí; la sincronización sin cifrar sigue funcionando. Se sabe que no superan esta comprobación: Fastmail, Koofr, Jianguoyun, dufs. Nextcloud la aplica.
- **Actualiza primero todos los dispositivos.** Las versiones sin soporte de cifrado no pueden leer un destino de sincronización cifrado. Sus datos locales están a salvo y se fusionan con normalidad en cuanto se actualizan y se desbloquean.
- **La frase de contraseña no se puede recuperar.** Anótala o guárdala en un gestor de contraseñas. Si se pierde, las copias sincronizadas no se podrán volver a leer nunca; los datos que ya están en tus dispositivos siguen siendo legibles.
- **Las versiones anteriores que guarda el proveedor se quedan como están.** El historial de versiones que Dropbox, tu servidor WebDAV o tu herramienta de sincronización de archivos conservara de antes del cifrado sigue siendo legible con la clave antigua o como texto plano.
- **El proveedor sigue viendo la forma de la carpeta**: cuántos archivos contiene, qué tamaño aproximado tienen y cuándo cambiaron.

Un dispositivo que no tenga la frase de contraseña pausa la sincronización automática y la pide una vez; si la rechazas, la sincronización sigue en pausa hasta que la introduzcas. Una frase de contraseña incorrecta solo vuelve a preguntar y nunca modifica los archivos guardados, y los archivos que no se pueden leer nunca se reparan ni se borran.

El cifrado de la sincronización no cubre la nube Mindwtr autoalojada, iCloud/CloudKit ni la base de datos local de la aplicación en cada dispositivo.

Si administras tu propio servidor y no quieres que pueda leer tus tareas, la elección está entre la nube Mindwtr autoalojada y un servidor WebDAV con cifrado de la sincronización. La nube Mindwtr lee los datos de las tareas para fusionar, capturar, publicar el feed de calendario y servir MCP; WebDAV cifrado mantiene al servidor a ciegas y renuncia a esos extras.

| | Nube Mindwtr autoalojada | WebDAV con cifrado de la sincronización |
| --- | :---: | :---: |
| Sincronización entre dispositivos | Sí | Sí |
| Adjuntos | Sí | Sí |
| El servidor no puede leer las tareas | No | Sí |
| Punto de captura | Sí | No |
| Feed de calendario desde el servidor | Sí | No |
| MCP desde el servidor | Sí | No |


### Protección del almacenamiento

Donde no llega el cifrado de la sincronización, la protección en reposo depende del dispositivo, servidor o proveedor que guarda los datos:

- **En el dispositivo**: los datos se almacenan en SQLite dentro del espacio privado de la aplicación. Usa el cifrado del sistema operativo — FileVault (macOS), BitLocker (Windows), LUKS (Linux) o el cifrado estándar de iOS y Android — para proteger la copia local.
- **iCloud (CloudKit)**: los registros sincronizados se cifran en tránsito y en los servidores de Apple, pero con claves gestionadas por Apple. Mindwtr no usa las API de campos cifrados de CloudKit, así que los campos de las tareas no están cifrados de extremo a extremo, tampoco con la Protección de datos avanzada.
- **Dropbox y WebDAV sin cifrado de la sincronización**: las transferencias usan TLS y los proveedores suelen cifrar su almacenamiento, pero el proveedor posee las claves y técnicamente puede leer el documento de sincronización.
- **Nube autoalojada**: la privacidad depende de cómo se administre el servidor. Una VPN protege el acceso y el tráfico; lo que protege la copia almacenada es cifrar el disco del servidor (por ejemplo con LUKS).

Para un backend que el cifrado de la sincronización no cubre, o mientras algunos dispositivos sigan en una versión antigua, apunta la sincronización de carpeta a una carpeta que otro sistema cifre — un sistema de archivos cifrado o un montaje gocryptfs/Cryptomator — o combínala con el modo de dispositivos no confiables de Syncthing para que los intermediarios solo guarden texto cifrado (una función beta de Syncthing; los dispositivos de confianza siguen teniendo copias legibles).

---

## Consulta también

- [Guía de usuario para escritorio](/es/use/desktop)
- [Guía de usuario para móvil](/es/use/mobile)
- [Primeros pasos](/es/start/getting-started)
- [Archivos adjuntos](/es/use/attachments)
