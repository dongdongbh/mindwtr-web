# Proceso de lanzamiento

Esta página documenta el flujo normal de lanzamiento de Mindwtr a un nivel práctico. Está destinada a quienes mantienen el repositorio.

---

## Archivos fuente

La automatización de lanzamientos y los metadatos de versión se concentran en:

- `scripts/bump-version.sh`
- `scripts/update-versions.js`
- `docs/release-notes/`
- `docs/release-notes/google-play/`
- `metadata/`
- `metadata/metadata.json`
- `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`
- `https://github.com/dongdongbh/mindwtr-web/tree/main/docs` para cambios en la documentación pública
- `wiki/` está retirado: solo contiene una página de inicio que apunta al sitio de documentación; nunca añadas páginas de contenido
- `.github/workflows/`
- `.github/workflows/release-rc.yml` para automatizar versiones candidatas

---

## Ciclo de versiones candidatas para lanzamientos quincenales

Utiliza un ciclo de versiones candidatas para los lanzamientos menores quincenales normales. No se trata de un programa beta general. Una RC es la compilación destinada a convertirse en estable salvo que quienes la prueben encuentren un problema bloqueante.

Utiliza nombres de prelanzamiento SemVer:

- primera versión candidata: `v1.1.0-rc.1`
- corrección posterior de un problema bloqueante: `v1.1.0-rc.2`
- versión estable final: `v1.1.0`

No sustituyas los artefactos de una RC que haya llegado a quienes la prueban. Corrige ese caso con el siguiente número de RC. Si una ejecución falla antes de que GitHub publique el prelanzamiento, cancélala, corrige `main`, elimina y vuelve a crear la misma etiqueta RC en el commit corregido y, después, vuelve a enviar la etiqueta.

Ejecuta `./scripts/bump-version.sh vX.Y.Z-rc.N` para una RC. El script mantiene los archivos de versión de aplicaciones y paquetes en la versión base estable (`X.Y.Z`), a la vez que escribe la versión RC completa en `apps/mobile/release-version.json` para compilaciones FOSS sin variables de entorno. El flujo de trabajo de RC comprueba ambos valores antes de iniciar las compilaciones de las plataformas.

### Cuándo utilizar el ciclo de RC

Utiliza el ciclo de RC completo para:

- lanzamientos menores quincenales programados
- lanzamientos con cambios multiplataforma
- lanzamientos que afectan a la sincronización, el almacenamiento, la captura, el empaquetado, los permisos, los metadatos del actualizador o los metadatos de las tiendas
- lanzamientos en los que han cambiado varios artefactos de distribución

Quien mantenga el proyecto puede omitir el ciclo de RC para lanzamientos de parche triviales, como una corrección limitada de una sola línea, una corrección exclusivamente de documentación o una actualización únicamente de metadatos que no afecte al comportamiento de la aplicación instalada. La omisión del ciclo debe indicarse explícitamente en las notas de la versión o en la lista de comprobación del lanzamiento.

### Matriz de canales de RC

Publica compilaciones RC únicamente en canales que puedan admitir personas encargadas de las pruebas sin generar una gran carga de mantenimiento.

| Plataforma | Canal de RC | Comportamiento estable |
| --- | --- | --- |
| Todas las descargas directas | Prelanzamiento de GitHub | La versión final de GitHub se convierte en la fuente de descarga estable. |
| iOS | TestFlight (`apps/ios-native` nativo desde `1.4.0`) | App Store sigue siendo el canal estable (la ruta de lanzamiento estable nativo aún se está conectando). |
| Apple Watch | Archivo nativo de iOS con Watch en TestFlight | El envío nativo de iOS a App Store aún se está conectando mientras `1.4.0` está en versiones candidatas. |
| Compilación para macOS App Store | TestFlight | Mac App Store sigue siendo el canal estable. |
| Compilación para Android Play | Pruebas internas de Google Play y pruebas abiertas (`beta`) de forma predeterminada (`apps/android-native` nativo desde `1.4.0`); canales cerrados/personalizados cuando estén configurados | Producción recibe subidas estables; la ruta de lanzamiento estable nativo aún se está conectando mientras `1.4.0` está en versiones candidatas. |
| Linux Flatpak | Rama beta de Flathub | Las versiones estables se publican tanto en la rama estable como en la beta para no dejar atrás a los usuarios de la beta. |
| Arch Linux | AUR `mindwtr-beta-bin` | El lanzamiento estable actualiza el paquete beta persistente. |
| Debian/Fedora Linux | Repositorios APT/RPM beta | Los paquetes estables permanecen en directorios separados de repositorios estables. |
| Descarga directa para Windows | Instalador/versión portátil del prelanzamiento de GitHub | La versión final de GitHub proporciona las descargas estables. |
| Windows Microsoft Store | Paquete piloto Mindwtr Beta | Las versiones estables actualizan el piloto configurado y el envío público de la tienda. |

Mantén estos canales solo en estable salvo que exista una necesidad clara y ya se disponga de automatización (las recetas de compilación de F-Droid e IzzyOnDroid siguen apuntando al cliente heredado `1.3.x` congelado de `apps/mobile` hasta que el móvil nativo pase a ser estable):

- F-Droid
- IzzyOnDroid
- winget
- Cask estable de Homebrew
- Chocolatey
- Bucket estable de Scoop
- Repositorios APT/RPM estables

Los paquetes piloto usan la variable del repositorio `MSSTORE_FLIGHT_ID` y los secretos existentes `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET` y, opcionalmente, `MS_STORE_APP_ID`. El ID predeterminado de la aplicación es `9N0V5B0B6FRX`. Ejecuta `.github/workflows/msstore-flight-id.yml` para consultar el ID del piloto. Los participantes reciben actualizaciones desde la ficha habitual de la tienda.

La entrada RC `run_msstore_flight` está activada de forma predeterminada. Para las RC, el flujo de Windows mantiene `run_msstore=false` y usa únicamente la API de envíos piloto. Rechaza borradores pendientes ajenos, incluido un borrador inicial creado en Partner Center; revísalo y publícalo o descártalo antes de reintentar. No edites en Partner Center los envíos creados mediante la API. El resumen del flujo registra el ID del envío y el estado de procesamiento; la certificación y la instalación por los participantes se comprueban por separado.

Para recuperar un piloto de Store después de publicar una versión, `.github/workflows/release-msstore-flight.yml` acepta una etiqueta estable o RC publicada. Verifica el archivo portátil de Windows existente con el resumen SHA256 de GitHub y empaqueta el ejecutable sin cambios. El envío al piloto exige que el estado de prelanzamiento coincida con la etiqueta; no sustituye los archivos públicos de la versión ni recompila la aplicación.

Las versiones de paquetes usan `X.Y.(Z*100+N).0` para `X.Y.Z-rc.N`, con números RC de 1–98, y `X.Y.(Z*100+99).0` para la versión estable `X.Y.Z`. Cada componente debe estar entre 0–65535 y el primero debe ser positivo. Por ejemplo, `1.3.0-rc.2` pasa a `1.3.2.0` y la versión estable `1.3.0` a `1.3.99.0`. El cuarto componente permanece en cero para la tienda. Las versiones estables también actualizan el piloto configurado porque las cuentas inscritas siguen asignadas a él. Comprueba que una actualización de la tienda conserva las tareas y los adjuntos.

Para generar instaladores de Windows y versiones portátiles independientes, ejecuta **Release Windows** manualmente con `run_msstore` y `run_msstore_flight` desactivados. Seleccionar una etiqueta existente no activa la publicación en la tienda, y estas compilaciones aceptan sufijos personalizados como `1.3.0-rc.2a` sin aplicar las reglas de versiones de paquetes de la tienda. La publicación en la tienda pública se activa al enviar una etiqueta estable o solicitar explícitamente `run_msstore`; los pilotos beta usan `run_msstore_flight`.

Inicia el flujo desde `main` para usar sus últimas correcciones. El campo de etiqueta de versión selecciona el código fuente de una etiqueta que ya existe en el mismo repositorio; no crea ni envía etiquetas. Primero crea y envía la etiqueta (a tu fork si compilas desde un fork) y después introduce su nombre exacto, incluido el prefijo `v` si lo tiene.

### Automatización actual de RC

El flujo de trabajo de RC es `.github/workflows/release-rc.yml`.

Al enviar una nueva etiqueta `vX.Y.Z-rc.N` se inicia el flujo de trabajo y se verifican la etiqueta, las versiones base estables, la versión FOSS confirmada y el commit de la etiqueta antes de iniciar las compilaciones de las plataformas. Una ejecución fallida sin un prelanzamiento publicado en GitHub se recupera eliminando y volviendo a crear la misma etiqueta en el commit corregido. Si ya existe una versión de GitHub para la etiqueta, el flujo de trabajo solo valida; publica los cambios con el siguiente número de RC. Utiliza `workflow_dispatch` únicamente para reintentos controlados de canales o para seleccionar canales no predeterminados.

El flujo de trabajo reutiliza, cuando resulta práctico, los trabajos de compilación de los canales estables y después crea un prelanzamiento de GitHub a partir de los artefactos exactos de Linux, macOS, Windows, Android y Android FOSS.

También publica compilaciones para pruebas en los canales respaldados por tiendas que ya están conectados. A partir de `1.4.0`, las versiones candidatas móviles compilan las aplicaciones nativas (`apps/ios-native` y `apps/android-native`), mientras que la aplicación heredada en React Native (`apps/mobile`) está congelada en `1.3.x` (última versión `1.3.9`) y nunca publica `1.4.x`:

- Android nativo (`apps/android-native`): compila `mindwtr-<version>.aab` para `internal` y pruebas abiertas (`beta`) de Google Play de forma predeterminada, además de `mindwtr-<version>.apk` y `mindwtr-<version>-foss.apk` para el prelanzamiento de GitHub. En las ejecuciones manuales de RC, `play_track` selecciona canales de prueba adicionales separados por comas; `none` significa solo pruebas internas. Usa `run_play_testing=false` para omitir todas las subidas a Play.
- iOS nativo (`apps/ios-native`): compila el archivo con Watch desde `apps/ios-native/MindwtrNative.xcodeproj` para TestFlight con el envío para revisión de App Store desactivado, espera a que se procese y distribuye esa compilación al grupo de pruebas externas configurado.
- Compilación de macOS para App Store en TestFlight con el envío para revisión de App Store desactivado.
- MSIX de Windows al piloto Mindwtr Beta de Microsoft Store; las ejecuciones manuales pueden desactivar este canal.
- Solicitudes de incorporación de cambios para actualizar la rama beta de Flathub mediante el flujo de trabajo compartido de Flathub; las ejecuciones manuales pueden desactivarlo cuando la configuración del canal no esté lista.
- Cuando existen los recursos del prelanzamiento de GitHub, el flujo compila y valida AUR `mindwtr-beta-bin`, publica los archivos exactos `PKGBUILD` y `.SRCINFO` en AUR y verifica el commit remoto de Git.
- Actualizaciones de repositorios APT/RPM beta después de que exista el prelanzamiento de GitHub; las ejecuciones manuales pueden desactivarlas.

El flujo estable `release.yml` sigue siendo el flujo de trabajo de lanzamientos estables. Está protegido para que las etiquetas de prelanzamiento no publiquen en canales exclusivamente estables, como producción de Google Play, Microsoft Store, Snap estable, repositorios APT/RPM de Linux, Flathub estable, AUR estable, Scoop, winget, Homebrew o Chocolatey. Los pasos de lanzamiento estable para móviles nativos (iOS y Android) aún se están conectando mientras `1.4.0` está en versiones candidatas, y `scripts/ci/rn-release-allowed.sh` bloquea los lanzamientos de React Native en `1.4.0` y posteriores.

Para las etiquetas RC `1.4.0` y posteriores, `release-rc.yml` selecciona la ruta nativa de iOS en `release-ios-appstore.yml` para su distribución exclusiva en TestFlight (omitiendo los pasos heredados de Expo prebuild y CocoaPods). El flujo de trabajo anterior heredado en React Native `1.3.x` usaba las entradas `include_watch` y `testflight_only` sobre `apps/mobile`; no hay un trabajo separado para subir Watch.

La beta de Flathub requiere la rama beta y permisos en `flathub/tech.dongdongbh.mindwtr`. Los lanzamientos estables publican el paquete de AUR `mindwtr-bin` desde `release.yml` después de validarlo en un contenedor limpio y comprobar la propiedad. El paquete `mindwtr` compilado desde el código fuente lo mantiene la comunidad y no forma parte del proceso de publicación. Las compilaciones RC publican `mindwtr-beta-bin` mediante `update-aur-beta.yml` con las mismas comprobaciones de seguridad. Si AUR desactiva los envíos durante el mantenimiento, vuelve a ejecutar ese canal cuando los habilite.

Como una subida a las pruebas de Play consume un `versionCode` de Android, cada RC que se suba a Play necesita un `versionCode` nuevo. `scripts/ci/android-version-code-policy.js` determina ese código una sola vez antes de iniciar las compilaciones de Android y otorga a las RC nativas `1.4.0` una ventaja de al menos 15 códigos sobre el canal heredado en React Native `1.3.x` para que quienes prueban la beta permanezcan en las compilaciones nativas. La compilación de Play y la de Android FOSS consumen la misma salida de comprobación previa y se ejecutan en paralelo, compartiendo un único `versionCode` entre el AAB de Play, el APK de GitHub y el APK FOSS.

Las pruebas internas usan el mismo AAB estándar, sin perfilado habilitado, y el mismo `versionCode` que las pruebas abiertas. Las versiones RC asignan esa única subida a `internal` y `beta` de forma predeterminada. Después de `1.3.9`, los lanzamientos estables heredados en React Native se publicaron únicamente en `production` para no sustituir las RC nativas `1.4.0` en los canales de pruebas. Mantén separadas las compilaciones estándar de APK y AAB. Las compilaciones con perfilado subidas anteriormente siguen contando para el código de versión máximo actual de Play.


### Cronología

Los canales con latencia de revisión necesitan empezar antes. Utiliza este calendario predeterminado:

| Día | Acción |
| --- | --- |
| T-7 a T-5 | Congelación de funciones. Solo se permiten correcciones de errores, notas de la versión, metadatos y problemas bloqueantes del lanzamiento. |
| T-5 | Crea la rama de lanzamiento, ejecuta `./scripts/bump-version.sh vX.Y.Z-rc.1`, genera notas específicas de la RC, como `docs/release-notes/X.Y.Z-rc.1.md`, y etiqueta `vX.Y.Z-rc.1` para que `release-rc.yml` suba los canales de pruebas habilitados. |
| T-4 | Ejecuta comprobaciones rápidas de los artefactos de cada canal a medida que estén disponibles las compilaciones revisadas. Corrige únicamente los problemas bloqueantes. |
| T-3 | Confirma el prelanzamiento de GitHub de `release-rc.yml`, verifica la solicitud de incorporación de cambios de la beta de Flathub y la actualización de AUR `mindwtr-beta-bin` cuando esas entradas estuvieran habilitadas, y anuncia la RC a quienes vayan a probarla. |
| T-2 a T-1 | Clasifica los comentarios. Publica `rc.2` únicamente para problemas bloqueantes. Los demás pasan al siguiente ciclo. |
| Día del lanzamiento | Etiqueta `vX.Y.Z`, publica la versión estable en todas partes y actualiza también a la versión estable cualquier canal de pruebas persistente que exista. |
| T+1 a T+2 | Supervisa bloqueos, incidencias de GitHub, Discord, comentarios de las tiendas e informes de paquetes de terceros. Aplica un parche con la siguiente etiqueta de parche, como `v1.1.1` después de `v1.1.0`, si es necesario. |

### Umbral de problemas bloqueantes para rc.2

Publica otra RC únicamente por uno de estos problemas bloqueantes:

- bloqueo al iniciar
- pérdida o corrupción de datos
- corrupción de la sincronización o fallo reproducible de sincronización
- fallo de instalación, actualización, firma, permisos o empaquetado
- captura, creación, edición o finalización de tareas averiada
- migración averiada desde la versión estable anterior
- regresión grave específica de una plataforma en un canal compatible

Todo lo demás espera al siguiente lanzamiento programado o a un parche posterior. Así se evita que el ciclo quincenal se convierta en un bucle beta sin fin.

### Comprobaciones rápidas obligatorias de la RC

Cada canal de distribución es un entorno de ejecución diferente. La RC no está lista hasta que el artefacto de cada canal de RC se haya iniciado de forma básica en un entorno fiel al canal, en la medida en que lo permitan la CI o las pruebas locales.

Comprobaciones rápidas mínimas:

- iniciar el artefacto exacto que reciben los usuarios
- crear, editar, completar y eliminar una tarea
- verificar que la captura o la adición rápida se abre y guarda
- verificar que la aplicación puede leer los datos existentes de la versión estable anterior
- verificar que los ajustes de sincronización se abren sin bloquearse
- verificar el comportamiento de inicio específico del actualizador, la tienda o el entorno aislado cuando corresponda
- verificar que los registros no muestran errores de inicio fatales

En los canales con antecedentes de fallos, mantén comprobaciones específicas:

- el APK FOSS y el APK/AAB de Play son conjuntos de dependencias distintos
- Flatpak debe iniciarse dentro del entorno de ejecución de Flatpak
- los paquetes AUR deben compilarse en un contenedor Arch limpio antes de publicarlos
- los paquetes MSIX/Microsoft Store no deben fallar irremediablemente por la bandeja, los accesos directos o las funciones limitadas por el entorno aislado
- las compilaciones de App Store y TestFlight deben conservar los permisos necesarios

### Anuncio para quienes prueben la versión

El anuncio de la RC debe ser breve y práctico:

- versión y enlaces de los canales
- principales cambios visibles para los usuarios
- riesgos conocidos o áreas que requieren pruebas
- vía exacta para enviar comentarios: incidencia de GitHub, canal de Discord o correo electrónico
- recordatorio de que se trata de una versión candidata, no de una vista previa de funciones

---

## Flujo de lanzamiento estable

> **Nota sobre móvil (`1.4.0`):** iOS nativo (`apps/ios-native`) y Android nativo (`apps/android-native`) se encuentran actualmente en versiones candidatas `1.4.0` en TestFlight, los canales de pruebas de Google Play y los APK de prelanzamiento de GitHub. La automatización del lanzamiento estable para móviles nativos en `release.yml` aún se está conectando. Las comprobaciones de `apps/mobile` que siguen solo se aplicaban a la línea de lanzamientos heredada en React Native `1.3.x` (congelada en `1.3.9`).

1. Asegúrate de que `main` se encuentre en el estado previsto para el lanzamiento y confirma primero cualquier trabajo previo al lanzamiento.
   - Si la versión anterior ya se ha publicado, añade las correcciones posteriores en `docs/release-notes/unreleased.md` y enlázalo desde `CHANGELOG.md` hasta que se prepare la siguiente versión de parche, por ejemplo `v0.9.1` después de `v0.9.0`.
2. Incrementa la versión con:

```bash
./scripts/bump-version.sh 0.x.y
```

Esto actualiza las versiones de los paquetes del espacio de trabajo e incrementa el `versionCode` de Android bajo control de versiones.

Para compilaciones heredadas en React Native `1.3.x`, si producción de Google Play tenía un `versionCode` superior, proporciona ese máximo de producción (nunca un código de RC nativa) al script de incremento antes de etiquetar:

```bash
ANDROID_REMOTE_MAX_VERSION_CODE=85 ./scripts/bump-version.sh 0.x.y
```

El script escribe en `apps/mobile/app.json` un valor bajo control de versiones superior a ese máximo de producción. La CI del lanzamiento estable rechaza las sustituciones de `versionCode` exclusivas de la CI.

3. Ejecuta las comprobaciones obligatorias del lanzamiento antes de etiquetar:
   - Comprobación de tipos/pruebas:
     - `bun run test`
     - `bun run test:native-bundle`
     - `bun run typecheck`
     - `bun run native:test`
   - Comprobación FOSS/estática:
     - revisa `python3 scripts/ci/repair-package-lock.py --check apps/desktop/package-lock.json`
     - solo para compilaciones heredadas `1.3.x` de `apps/mobile`, revisa `git diff vPREV..HEAD -- apps/mobile/package.json` y los archivos de configuración de F-Droid/FOSS (`apps/mobile/plugins/android-manifest-fixes.js`, `apps/mobile/scripts/`, `.github/workflows/release-android-foss.yml`, `config/izzyonandroid.yml`)
   - Comprobación del esquema de CloudKit:
     - revisa los archivos de esquema sincronizados frente a la etiqueta anterior
     - si se añadió un nuevo campo o tipo de registro respaldado por CloudKit, actualiza/despliega el esquema de producción antes del lanzamiento
4. Prepara o actualiza las notas de la versión y los metadatos:
   - `docs/release-notes/<version>.md`
   - `docs/release-notes/google-play/<version>.txt`
   - `metadata/*/release_notes.txt`
   - `metadata/*/changelogs/<androidVersionCode>.txt`
   - `metadata/metadata.json`
   - `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`
5. Actualiza la documentación pública en la [fuente de la documentación web de Mindwtr](https://github.com/dongdongbh/mindwtr-web/tree/main/docs) cuando cambien los detalles del proceso de lanzamiento o documentación. La wiki de GitHub está retirada; no añadas ni actualices páginas de contenido en `wiki/` ni ejecutes git en un checkout `.wiki` separado.
6. Revisa detenidamente los cambios resultantes de versión y metadatos.
7. Confirma la preparación del lanzamiento:

```bash
git add -A
git commit -m "chore(release): v0.x.y"
```

8. Etiqueta el lanzamiento:

```bash
git tag v0.x.y
```

9. Envía `main` y la etiqueta:

```bash
git push origin main --tags
```

10. Deja que GitHub Actions publique los artefactos de las plataformas y cualquier trabajo de empaquetado posterior.

---

## Despliegues escalonados en las tiendas

Los lanzamientos estables llegan a Google Play y a Microsoft Store como despliegues escalonados: 5 %, luego 20 %, 50 % y 100 %. El flujo de trabajo **Manage Store Rollout** (`rollout.yml`) avanza como mucho una etapa por ejecución diaria, así que un despliegue queda abierto varios días. Cada tienda solo admite un despliegue de producción abierto, por lo que el anterior debe finalizarse o detenerse antes de subir la siguiente etiqueta estable; si no, los trabajos de publicación de Play y Microsoft Store fallan y no se crea la versión de GitHub. Consulta [Despliegues en las tiendas](https://github.com/dongdongbh/Mindwtr/blob/main/docs/development/store-rollouts.md) para ver el calendario, las acciones manuales y cómo detenerlo.

---

## Firma de código en Windows

El flujo de lanzamiento está preparado para firmar las compilaciones de Windows con Authenticode a través de SignPath Foundation, pero actualmente ninguna descarga publicada está confirmada como firmada. Cuando estén listos el certificado de lanzamiento y la configuración de artefactos de SignPath, el bloque de firma de `.github/workflows/release-windows.yml` ejecutará dos rondas de firma por lanzamiento, y el orden importa:

1. `tauri build --no-bundle` se detiene en el `mindwtr.exe` suelto, que se firma primero. El instalador NSIS incrusta su propia copia de ese binario, así que un instalador empaquetado antes de firmar dejaría un exe sin firmar en cada equipo. El exe firmado también alimenta el ZIP portátil y el diseño MSIX.
2. `tauri bundle` construye después el instalador alrededor del exe firmado, y `mindwtr-setup.exe` se firma en una segunda ronda.

Cada ronda es un envío propio a SignPath de un zip con exactamente un archivo, por lo que la política `release-signing` pide dos aprobaciones manuales por lanzamiento, cada una con un tiempo límite de 30 minutos antes de que falle la compilación. Las rondas no se pueden fusionar: el instalador no existe hasta que el exe está firmado. Tanto el flujo estable como el de RC llaman a este trabajo, así que una etiqueta RC cuesta las mismas dos aprobaciones.

Todo el bloque depende de que el repositorio sea `dongdongbh/Mindwtr`, de que la variable del repositorio `SIGNPATH_SIGNING_ENABLED` sea `true`, de que estén presentes ambos secretos de SignPath y de que haya una etiqueta. Las bifurcaciones, las solicitudes de incorporación y las ejecuciones manuales sin etiqueta se compilan sin firma por diseño. La variable es el interruptor maestro: si no está definida, los pasos de firma se omiten en silencio y la versión se publica sin firmar, sin ninguna comprobación que falle para avisarlo.

Antes del próximo lanzamiento firmado hay que actualizar la configuración de artefactos en la interfaz de SignPath para que coincida con los dos envíos de un solo archivo. Es una acción de mantenimiento externa a este repositorio — el cambio del flujo de trabajo por sí solo no basta — e invalida la validación anterior con certificado de prueba, que usaba el envío único con ambos archivos.

---

## Antes de etiquetar

Como mínimo, verifica:

- que las notas de la versión existan y coincidan con los cambios reales
- que las versiones de los paquetes estén alineadas en todo el monorepositorio
- que `apps/mobile/release-version.json` contenga la versión RC completa para una etiqueta RC
- que se haya incrementado el `versionCode` de Android
- que el archivo de bloqueo de paquetes de escritorio supere `repair-package-lock.py --check`
- que la configuración FOSS siga eliminando los permisos bloqueados y conserve solo los intencionados
- que el esquema respaldado por CloudKit no haya cambiado o que el esquema de producción se haya actualizado primero
- que los cambios en los metadatos de tiendas/lanzamiento sean intencionados y estén limitados a cada plataforma
- que las categorías de las tiendas móviles en las consolas sigan siendo correctas: Google Play `Productivity > Task Management` y la categoría principal de App Store `Productivity`
- que el contenido de las configuraciones regionales de Google Play respete el límite de 500 caracteres de la API
- que la configuración de artefactos de SignPath coincida con el flujo actual de firma de Windows con dos envíos
- que no siga abierto ningún despliegue de producción del lanzamiento estable anterior en Google Play o Microsoft Store; finalízalo o detenlo primero

Para lanzamientos de mayor envergadura, verifica también:

- los metadatos del actualizador de escritorio
- los metadatos de las tiendas móviles/entradas de Fastlane
- los cambios del sitio de documentación para funciones visibles para los usuarios en la [fuente de la documentación web de Mindwtr](https://github.com/dongdongbh/mindwtr-web/tree/main/docs)
- una comprobación rápida de sincronización entre backends con un pequeño conjunto inicial de datos: añadir, actualizar, eliminar y transferir adjuntos debe converger entre la nube, la sincronización por WebDAV/archivo y cualquier backend nativo de la plataforma disponible para quien pruebe el lanzamiento; una segunda sincronización no debe indicar nuevos conflictos

---

## Notas de la versión

Las notas de versión con número de versión se encuentran en `docs/release-notes/`.

Pautas:

- mantén el resumen inicial orientado a los usuarios
- incluye primero las correcciones/funciones importantes
- enumera commits relevantes cuando sea útil
- para las RC, utiliza `docs/release-notes/X.Y.Z-rc.N.md` o `docs/release-notes/vX.Y.Z-rc.N.md` e incluye la versión RC completa en el primer encabezado; reserva `docs/release-notes/X.Y.Z.md` para la versión estable final
- para las versiones estables, la primera línea debe ser exactamente `# Mindwtr X.Y.Z` o `# Mindwtr vX.Y.Z`; `release.yml` rechaza otros encabezados
- mantén alineados los fragmentos de Google Play en `docs/release-notes/google-play/` cuando sea necesario
- actualiza `metadata/*/release_notes.txt` para las notas de la versión de App Store
- añade el nuevo archivo de registro de cambios de Android en `metadata/*/changelogs/<versionCode>.txt`
- mantén las notas de la versión de Microsoft Store en `metadata/metadata.json` alineadas con el mismo lanzamiento
- añade o actualiza la primera entrada de AppStream en `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`

---

## Comprobaciones posteriores al lanzamiento

Después de enviar la etiqueta:

- verifica la creación de la versión en GitHub
- verifica que se hayan adjuntado los artefactos de escritorio/móvil esperados
- verifica que los flujos de trabajo específicos de las tiendas hayan finalizado correctamente cuando corresponda
- comprueba de forma puntual las superficies de actualización/descarga con la nueva versión
- verifica que la versión estable también se haya publicado en los canales de pruebas persistentes existentes, para que quienes prueban la aplicación mantengan la compilación más reciente

---

## Enfoque para revertir problemas

Si se detecta un lanzamiento defectuoso:

- detén la creación de etiquetas posteriores hasta comprender el modo de fallo
- prefiere una versión de corrección rápida hacia delante antes que reescribir el historial publicado
- explica claramente el parche correctivo en las notas de la versión

---

## Relacionado

- [Guía para desarrolladores](/es/developers/developer-guide)
- [Despliegue con Docker](/es/power-users/docker-deployment)
- [Despliegue en la nube](/es/data-sync/cloud-deployment)
- [Notas de las versiones del repositorio](https://github.com/dongdongbh/Mindwtr/tree/main/docs/release-notes)
- [Versionado semántico](https://semver.org/)
- [Prelanzamientos de GitHub](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [Canales de pruebas de Google Play](https://support.google.com/googleplay/android-developer/answer/9845334)
- [Apple TestFlight](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/)
- [Repositorio beta de Flathub](https://docs.flathub.org/docs/for-app-authors/maintenance)
- [Paquetes piloto de Microsoft Store](https://learn.microsoft.com/en-us/windows/apps/publish/package-flights)
