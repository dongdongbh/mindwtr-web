# Solución de problemas de desarrollo

Esta página reúne los problemas locales más comunes y la forma más corta de diagnosticarlos.

---

## Dependencias y espacio de trabajo

### `bun install` falla o los paquetes parecen desincronizados

- Ejecuta `bun install` desde la raíz, no desde una subcarpeta de aplicación.
- Descarta supuestos sobre un lockfile antiguo antes de investigar errores del código.
- Si acabas de cambiar versiones, comprueba que `bun install` terminara después del script de actualización.

### TypeScript no resuelve paquetes del espacio de trabajo

- Ejecuta las órdenes desde la raíz salvo que la documentación del paquete indique otra cosa.
- Vuelve a ejecutar `bun install`.
- Comprueba que el filtro coincida con el nombre del espacio (`@mindwtr/core`, `mindwtr`, `mindwtr-cloud`, `mindwtr-mcp`).

---

## Compilación de escritorio

### Tauri falla al compilar en Linux

Requisitos que suelen faltar:

- toolchain de Rust;
- paquetes de desarrollo de WebKitGTK;
- paquetes de desarrollo de OpenSSL;
- paquetes de desarrollo de GTK.

Consulta la [Guía de desarrollo](/es/developers/developer-guide) para instalar por plataforma.

### La aplicación se inicia, pero faltan diagnósticos

Los diagnósticos de una versión solo están disponibles si se compila con `diagnostics`:

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Confusión con rutas de datos o configuración

Consulta [Datos y sincronización](/es/data-sync/) para ver las rutas de la base de datos, del JSON y de la configuración en cada sistema operativo, y las pantallas de Ajustes.

---

## Desarrollo móvil

### Falta el paquete del host del núcleo o está desactualizado

Ambas aplicaciones móviles nativas cargan un paquete JavaScript generado (`core-host.js`) compilado a partir de `packages/core`:

- **Android (`apps/android-native`):** ejecuta `node apps/android-native/scripts/build-bundle.mjs` desde la raíz del repositorio antes de ejecutar Gradle si falta `core-host.js` o ha cambiado el código del núcleo.
- **iOS (`apps/ios-native`):** en macOS, ejecuta `bun apps/ios-native/scripts/build-bundle.mjs` o `bash apps/ios-native/scripts/validate.sh` desde la raíz del repositorio para regenerar `Resources/core-host.js` y `Resources/label-keys.json`.

### La compilación nativa de Android falla por NDK o CMake

- `apps/android-native` compila el bloqueo compartido C++ de sincronización de archivos (`apps/mobile/modules/sync-file-lock/android/src/main/cpp`) en `libsync-file-lock.so`.
- Instala Android NDK `27.1.12297006` (`ndk;27.1.12297006`) y CMake `3.22.1` (`cmake;3.22.1`) en el SDK de Android, y comprueba que la ruta del SDK esté configurada antes de ejecutar `./gradlew :app:assembleDebug` en `apps/android-native/android`.

### Falla la compilación nativa de iOS o la preparación del paquete local de Whisper

- Las compilaciones nativas de iOS requieren macOS con Xcode instalado. CI compila la aplicación de iOS en ejecutores de macOS hospedados cuando cambia el código de iOS o el núcleo compartido.
- Ejecuta primero `bun install` desde la raíz del repositorio y después ejecuta `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` antes de `bash apps/ios-native/scripts/validate.sh` o de abrir `apps/ios-native/MindwtrNative.xcodeproj`.
- `prepare_vendor.py` no realiza descargas de red y rechaza archivos locales modificados, por lo que `node_modules/whisper.rn` debe coincidir con las dependencias fijadas.

### Un error nativo no se reproduce en pruebas

- Añade la prueba unitaria o de integración más pequeña posible para la lógica compartida.
- Documenta en el PR los pasos manuales en dispositivo.
- Captura registros antes de cambiar el comportamiento.

---

## Depurar sincronización y almacenamiento

### Hace falta más detalle sobre fallos de sincronización

Usa el flujo de [Diagnóstico y registros](/es/data-sync/diagnostics-logs).

### Sospechas de un error de combinación o integridad

Empieza en este orden:

1. pruebas de `packages/core` para el auxiliar relevante;
2. pruebas de envoltorios de plataforma;
3. registros locales de diagnóstico.

No saltes directamente a cambios de interfaz si el fallo está en la lógica compartida.

---

## Problemas de pruebas

### Falla una prueba de paquete, pero la aplicación funciona

- Trátala como una regresión real hasta demostrar lo contrario.
- Repite primero la prueba más específica.
- Comprueba si falla el código o la infraestructura de pruebas.

---

## Cuándo añadir diagnósticos

Añade registros o instrumentación cuando:

- el fallo no se reproduce de forma constante;
- cruza límites de paquetes;
- importan los tiempos de sincronización o el estado del almacenamiento;
- un proveedor o API nativa se comporta de modo distinto según la plataforma.

Mantén los registros locales y oculta secretos y tokens.

---

## Páginas relacionadas

- [Guía de desarrollo](/es/developers/developer-guide)
- [Estrategia de pruebas](/es/developers/testing-strategy)
- [Diagnóstico y registros](/es/data-sync/diagnostics-logs)
- [Arquitectura](/es/developers/architecture)
