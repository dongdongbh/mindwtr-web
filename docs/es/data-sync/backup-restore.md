# Copias de seguridad y restauración

Mindwtr guarda localmente tus datos de trabajo y permite exportar copias JSON para trasladarlos, repararlos o migrarlos.

La restauración está diseñada como un proceso de **sustitución de datos locales**:

- eliges un archivo JSON de copia de seguridad;
- Mindwtr lo valida antes de cambiar nada;
- cuando es posible, crea primero una instantánea de recuperación;
- la copia elegida sustituye el conjunto de datos local actual.

Así la restauración es sencilla y predecible. No es una operación de combinación: para eso está **Combinar copia de seguridad**.

---

## Exportar una copia de seguridad

### Escritorio

1. Abre **Ajustes → Datos**.
2. En **Backup**, elige **Exportar copia de seguridad**.
3. Guarda el archivo JSON donde quieras.

Si el archivo de la base de datos en el ordenador está dañado, la aplicación de escritorio no puede guardar los cambios. Muestra un mensaje que permanece en pantalla y ofrece **Exportar copia de seguridad**. Exporta una copia de seguridad antes de cerrar Mindwtr. La copia de seguridad contiene la última copia que la aplicación pudo leer.

A partir de v1.4.1, la aplicación también te avisa cuando no ha podido leer ninguna de tus tareas. Entonces la lista está vacía y no hay nada que exportar. No añadas tareas. Sigue los pasos de abajo.

Algunas versiones guardan la carpeta de datos en otro lugar. La versión de la Mac App Store usa `~/Library/Containers/tech.dongdongbh.mindwtr/Data/Library/Application Support/mindwtr/data/`. La versión Snap usa `~/snap/mindwtr/current/.local/share/mindwtr/`. La versión portátil de Windows usa `profile\data\` junto a `mindwtr.exe`. Si usas un espacio de trabajo distinto del predeterminado, sus archivos están en `workspaces/<id>/`, dentro de la carpeta de datos.

::: warning
Sigue estos pasos solo con v1.4.1 o posterior. En versiones anteriores, un inicio sin la base de datos puede eliminar tus tareas sincronizadas en todos tus dispositivos. Si tu versión es anterior, actualiza primero Mindwtr.
:::

1. Sal de Mindwtr. Si sigue abierto en la bandeja, sal de él desde allí.
2. Abre la [carpeta de datos](/es/start/desktop-installation#ubicacion-de-los-datos). Mueve `data.json` y todos los archivos que empiezan por `mindwtr.db` a una carpeta nueva en tu escritorio. Deja los demás archivos y carpetas donde están. Conserva los archivos movidos hasta que tus tareas hayan vuelto.
3. Abre Mindwtr. La lista está vacía.
4. Si usas la sincronización, espera a que termine. En **Ajustes → Sincronizar**, **Última sincronización** muestra entonces una hora nueva y **Sincronización completada**. Si muestra **Sincronización fallida**, resuelve primero ese problema y elige **Sincronizar ahora**. Si tus tareas han vuelto, has terminado. En ese caso, no restaures una instantánea ni una copia de seguridad: una restauración elimina las tareas más recientes en todos tus dispositivos.
5. Solo si tus tareas no vuelven, restaura una instantánea (**Ajustes → Sincronizar → Instantáneas de recuperación**) o una copia de seguridad (**Ajustes → Datos → Restaurar copia de seguridad**).

### Dispositivos móviles

1. Abre **Ajustes → Datos**.
2. Toca **Exportar copia de seguridad**.
3. Guarda o comparte el archivo JSON.

El formato de la copia es compatible con la estructura interna `data.json` de Mindwtr.

---

## Restaurar desde una copia

### Escritorio

1. Abre **Ajustes → Datos**.
2. En **Backup**, elige **Restaurar copia de seguridad**.
3. Selecciona un archivo JSON de copia de Mindwtr.
4. Revisa el resumen y confirma la restauración.

Antes de restaurar, el escritorio crea una instantánea de datos en el directorio local correspondiente cuando está disponible el entorno de ejecución de Tauri.

### Dispositivos móviles

1. Abre **Ajustes → Datos**.
2. Toca **Restaurar copia de seguridad**.
3. Selecciona un archivo JSON de copia de Mindwtr.
4. Revisa el resumen y confirma la restauración.

Antes de restaurar, el móvil guarda una instantánea de recuperación local en el almacenamiento de la aplicación.

---

## Combinar desde una copia

**Combinar copia de seguridad** está junto a Restaurar en ambas plataformas y une un archivo de copia con tus datos actuales en lugar de sustituirlos. Sigue las mismas reglas que la sincronización:

- los elementos que solo están en la copia se añaden;
- cuando existen las dos versiones, gana la más reciente;
- los elementos que solo están en este dispositivo se conservan;
- los elementos que borraste en este dispositivo siguen borrados, aunque la copia todavía tenga una versión activa.

Al terminar, Mindwtr indica cuántas tareas se añadieron y cuántas se actualizaron. Cuando es posible se guarda antes una instantánea de recuperación, así que una combinación se puede revertir igual que una restauración.

Usa la combinación para volcar una segunda instancia de Mindwtr (un móvil de trabajo, un portátil de viaje) en la principal, o para llevar cambios de un dispositivo a otro sin vaciar ninguno de los dos. Usa la restauración cuando quieras que la copia sustituya lo que hay en el dispositivo.

---

## Instantáneas de recuperación

Las aplicaciones nativas de escritorio y móvil crean instantáneas de recuperación automáticamente antes de restaurar copias y de las importaciones de datos compatibles, incluidas las importaciones de Ajustes y la captura masiva de texto confirmada. La versión de navegador/PWA no tiene un directorio local de instantáneas.

- **Escritorio:** aparecen en **Ajustes → Sincronizar → Instantáneas de recuperación**.
- **Android:** aparecen en **Ajustes → Sincronizar → Instantáneas de recuperación**.
- **iPhone y iPad:** a partir de v1.4.0 aparecen en **Ajustes → Datos → Copia de seguridad → Instantáneas de recuperación**. Las versiones anteriores las muestran en **Ajustes → Sincronizar → Instantáneas de recuperación**.

Úsalas si restauraste el archivo equivocado o quieres revertir una importación o restauración local.

Las instantáneas solo contienen datos de Mindwtr. No pueden restaurar elementos de origen eliminados de otra aplicación, incluidos los recordatorios borrados de Recordatorios de Apple después de importarlos.

---

## Reglas de validación

Mindwtr valida el archivo JSON elegido antes de restaurar:

- debe ser JSON válido;
- debe coincidir con la estructura de datos de Mindwtr;
- cuando están disponibles, se muestran el número de elementos y los metadatos de la copia;
- las diferencias de versión generan avisos en vez de fallar silenciosamente.

Si la validación falla, se bloquea la restauración y tus datos actuales no cambian.

---

## Qué no hace la restauración

- **No** combina la copia con tus datos locales actuales (para eso está **Combinar copia de seguridad**).
- **No** restaura una sola tarea o un solo proyecto.
- **No** restaura tus archivos adjuntos: un JSON de copia de seguridad guarda los metadatos y la ruta de cada adjunto, nunca el contenido del archivo.
- **No** sobrescribe por sí sola los servicios de sincronización remotos hasta el siguiente ciclo de sincronización.

Si usas sincronización, considera la restauración como la sustitución inicial del estado local. Lo que ocurra después dependerá del backend y del dispositivo que se sincronice a continuación.

Los archivos adjuntos viven fuera de la copia de seguridad y hay que copiarlos aparte. En escritorio están en una carpeta `attachments` junto a `mindwtr.db` (consulta [Datos y sincronización](/es/data-sync/) para la ruta de cada sistema operativo). Respalda esa carpeta junto con el JSON o una restauración devolverá adjuntos que apuntan a archivos que ya no tienes. [Adjuntos](/es/use/attachments) explica qué se guarda y dónde.

---

## Restauración y sincronización

Una restauración se trata como una decisión deliberada, no como una edición más que deba combinarse:

- Los registros que contiene la copia se reescriben con una revisión superior a la del servidor remoto, de modo que la versión restaurada gana la siguiente combinación.
- Los registros que el dispositivo conocía pero que la copia no contiene se marcan como eliminados, para que el servidor remoto no los devuelva en la siguiente sincronización.

Ese segundo punto es lo que hace que una restauración se mantenga. Sin él, todo lo creado después de hacer la copia sigue existiendo en el servidor remoto, y la siguiente sincronización interpreta su ausencia como un registro nuevo y lo restaura.

Los registros que este dispositivo nunca vio no se tocan. Si otro dispositivo creó tareas mientras este estaba sin conexión, restaurar una copia aquí no las elimina.

Como la restauración propaga esas eliminaciones a todos los dispositivos sincronizados, restaura en un dispositivo y deja que se sincronice antes de usar los demás.

---

## Consejos

- Conserva exportaciones manuales periódicas además de la sincronización.
- Restaura únicamente copias de confianza.
- Si sincronizas mediante archivos, espera a que el `data.json` correcto termine de replicarse antes de sincronizar otro dispositivo.

Consulta también [Datos y sincronización](/es/data-sync/).
