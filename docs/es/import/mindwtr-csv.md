# Importar desde CSV de Mindwtr

Mindwtr puede importar un archivo CSV corriente que siga un formato de columnas documentado. Es la vía genérica para las aplicaciones que no tienen importador propio pero sí pueden exportar una hoja de cálculo.

Orígenes admitidos:

- un único archivo `.csv`
- un archivo `.zip` que contenga uno o varios archivos CSV

La importación está disponible en escritorio y en móvil desde **Ajustes → Datos → Importar desde Mindwtr CSV**. Mindwtr muestra una vista previa con recuentos y avisos antes de escribir nada.

## Cuándo usar este importador

Si tu aplicación aparece en [Importar datos desde otras aplicaciones](/es/import/), es mejor usar su importador nativo: esos importadores leen la exportación propia de la aplicación y ya conocen sus peculiaridades.

Recurre al CSV de Mindwtr cuando tu aplicación no aparezca. Exporta el CSV que genere, renombra las celdas de la cabecera con los nombres de columna que se indican más abajo en un editor de hojas de cálculo e importa el resultado. Así se conserva mucho más que pegando una lista de títulos: proyectos, secciones, áreas, estados, fechas, etiquetas, contextos, listas de comprobación y reglas de repetición sobreviven al traslado.

## Formato del archivo

- **Codificación:** UTF-8. La marca de orden de bytes se elimina automáticamente. Otras codificaciones se descodifican de forma tolerante y pueden perder caracteres acentuados, así que guarda en UTF-8 siempre que tu hoja de cálculo lo permita.
- **Delimitador:** se detecta en la primera línea no vacía. Sirven la coma, el punto y coma y el tabulador.
- **Comillas:** las habituales de CSV. Encierra un valor entre `"` cuando contenga el delimitador, un salto de línea o una comilla, y escribe una comilla interna como `""`.
- **Fila de cabecera:** obligatoria. `Title` debe estar presente o la importación se detiene con un error en vez de adivinar.
- **Nombres de columna:** se reconocen sin distinguir mayúsculas ni orden. Son siempre los nombres en inglés que figuran más abajo, sea cual sea el idioma de la interfaz de Mindwtr.
- **Columnas desconocidas:** se ignoran, con un aviso que indica el recuento y las posiciones de las columnas del encabezado.
- **Filas vacías:** se omiten en silencio. Una fila con contenido pero sin título se omite con un aviso.
- **Celdas NULL:** una celda que solo contiene `NULL` se trata como vacía. Los archivos CSV exportados desde bases de datos SQL escriben así los valores ausentes.

## Referencia de columnas

Todas las columnas salvo `Title` son opcionales: basta con incluir las que realmente uses.

| Columna | Valores admitidos | Qué hace Mindwtr |
| --- | --- | --- |
| `Title` | cualquier texto | Obligatoria. El título de la tarea. |
| `Description` | cualquier texto | La descripción de la tarea. Los saltos de línea se conservan dentro de un valor entrecomillado. |
| `Status` | `inbox`, `next`, `waiting`, `someday`, `reference`, `done`, `archived` | No distingue mayúsculas. Si se deja vacío, el estado pasa a `archived` cuando hay `Cancelled At` , a `done` cuando hay `Completed At`, a `next` cuando la fila indica un proyecto y, si no, a `inbox`. Un valor no reconocido se convierte en `inbox` con un aviso. |
| `Project` | el nombre de un proyecto | Crea el proyecto una sola vez y coloca la tarea dentro. Los nombres se comparan sin distinguir mayúsculas. |
| `Section` | el nombre de una sección del proyecto de esa fila | Necesita un `Project` en la misma fila. Sin él, el valor se ignora con un aviso. |
| `Area` | el nombre de un área | Si la fila indica un `Project`, el área contiene el proyecto. Si no, la propia tarea se archiva en el área. |
| `Contexts` | nombres separados por comas o punto y coma | Añade la `@` inicial cuando falta y descarta las repeticiones. |
| `Tags` | nombres separados por comas o punto y coma | Añade la `#` inicial cuando falta, pasa la etiqueta a minúsculas y descarta las repeticiones. |
| `Assigned To` | el nombre de una persona | Define la persona asignada, que es lo que alimenta la lista En espera. |
| `Priority` | `high`, `medium`, `low` o `1`, `2`, `3` | Cualquier otro valor deja la prioridad sin asignar. |
| `Energy` | `high`, `medium`, `low` | Cualquier otro valor deja el nivel de energía sin asignar. |
| `Start Date` | una fecha, con hora o sin ella | La fecha de inicio. La tarea permanece fuera de Enfoque hasta que llega. |
| `Due Date` | una fecha, con hora o sin ella | La fecha límite. |
| `Review Date` | una fecha, con hora o sin ella | La fecha de revisión para reconsiderar la tarea más adelante. |
| `Completed At` | una fecha con hora | La marca de finalización. Si no hay `Cancelled At`, convierte un `Status` vacío en `done`. Solo se conserva para tareas `done` o `archived` que no estén canceladas. |
| `Cancelled At` | una fecha con hora | La fecha de cancelación. Si `Status` está vacío, elige `archived` antes de considerar `Completed At`. Solo se conserva para tareas `archived`; la cancelación borra `Completed At` y no genera otra repetición. |
| `Created At` | una fecha con hora | La marca de creación. Si se deja vacía, la tarea se crea con la fecha de la importación. |
| `Checklist` | elementos separados por saltos de línea o `\|` | Se convierte en la lista de comprobación de la tarea. Un elemento escrito como `[x] Buy stamps` empieza completado; `[ ] Buy stamps` y un simple `Buy stamps` empiezan pendientes. Una tarea con elementos de comprobación se convierte en tarea de lista. |
| `Location` | cualquier texto | El campo de ubicación de la tarea. |
| `Order` | un número | Ordena la tarea entre sus hermanas del mismo proyecto, área o bandeja de entrada. Las filas sin número, o con el mismo número, mantienen el orden que tenían en el archivo. |
| `ID` | cualquier identificador estable | Da a la fila una identidad duradera para futuras importaciones. Un valor que repita una fila anterior de la misma importación se descarta con un aviso. |
| `Recurrence` | una regla de repetición como `FREQ=WEEKLY;BYDAY=MO,TH` | Define cómo se repite la tarea. Añade `;X-MINDWTR-STRATEGY=FLUID` para que la repetición cuente desde el día en que completas la tarea en vez de desde su fecha. Una regla que Mindwtr no puede expresar se omite con un aviso que nombra la fila, y esa tarea llega sin repetición. |

## Fechas y horas

- Una fecha sin más, como `2026-09-01`, se mantiene como fecha simple. Mindwtr no le inventa una hora de medianoche.
- Una fecha con hora y sin zona, como `2026-09-05 14:30`, conserva exactamente esa hora de reloj.
- Un valor terminado en `Z` o con un desplazamiento como `+02:00` se guarda como el instante preciso que indica.
- `Created At`, `Completed At` y `Cancelled At` se guardan siempre como un instante preciso, porque registran cuándo ocurrió algo realmente.
- Un valor que Mindwtr no puede interpretar se deja vacío, y la vista previa indica el recuento y las posiciones de las celdas afectadas.
- Se aceptan marcas de tiempo de estilo SQL como `2026-02-21 22:44:00.6390000 +00:00`: los dígitos fraccionarios adicionales y el espacio antes del desfase se normalizan automáticamente.

ISO 8601 (`YYYY-MM-DD`) es la forma más segura de escribirlas. Se intentan otros formatos, pero una columna de la hoja de cálculo con fechas en formato local es el motivo más frecuente de valores omitidos.

## Ejemplo completo

```csv
Title,Description,Status,Project,Section,Area,Contexts,Tags,Priority,Start Date,Due Date,Checklist,ID
Book the venue,Needs 60 seats,next,Team Offsite,Logistics,Work,@phone,#offsite,high,2026-09-01,2026-09-12,[x] Shortlist venues|[ ] Call first choice,offsite-1
Draft the agenda,,next,Team Offsite,Programme,Work,@computer,"#offsite, #writing",medium,,2026-09-20,,offsite-2
Buy a whiteboard,,inbox,,,,@errands,,,,,,offsite-3
```

Ese archivo crea un área, un proyecto dentro de ella con dos secciones, dos tareas en ese proyecto, una lista de comprobación de dos elementos en la primera y una tarea suelta en la bandeja de entrada.

## Proceso de importación

1. Abre **Ajustes → Datos → Importar desde Mindwtr CSV**.
2. Elige tu archivo `.csv` o `.zip`.
3. Lee la vista previa. Indica cuántas tareas, áreas, proyectos, secciones y elementos de comprobación se crearán, cuántas tareas quedarán fuera de proyectos, los primeros proyectos con su recuento de tareas y todos los avisos.
4. Confirma la importación, o cancélala si los recuentos no cuadran.

Mindwtr guarda una instantánea de recuperación antes de escribir. Si el resultado no es el que buscabas, restáurala desde **Ajustes → Sincronización → Instantáneas de recuperación**. En iPhone y iPad con v1.4.0 o posterior, usa **Ajustes → Datos → Copia de seguridad → Instantáneas de recuperación**.

## Volver a importar el mismo archivo

Mindwtr da a cada fila una identidad estable, así que importar dos veces el mismo archivo no duplica nada.

- Con una columna `ID`, la identidad sigue ese valor. Cambiar un título u otro contenido conservando el mismo `ID` no crea una tarea nueva.
- Sin columna `ID`, la identidad usa una huella del contenido del documento y la posición de la fila (además de su archivo de origen dentro de un ZIP). Al reimportar el mismo archivo, Mindwtr omite sus tareas. Cambiar el contenido del archivo, incluido un título, o añadir o eliminar filas puede crear identidades nuevas y tareas duplicadas.
- Mindwtr omite las identidades de tareas coincidentes, incluidas las tareas que hayas eliminado. No actualiza tareas existentes ni restaura tareas eliminadas.
- Si borras un proyecto importado y vuelves a importar el archivo, Mindwtr no recrea el proyecto; las tareas nuevas llegan sin él.
- Usa valores `ID` nuevos y únicos solo cuando quieras importar copias nuevas. Esto puede duplicar tareas que ya tienes.
- Si el nombre de un área o un proyecto importado ya pertenece a otro elemento, el nuevo recibe `(Mindwtr CSV)` al final del nombre y un aviso lo indica.

## Exportar desde Mindwtr

Mindwtr escribe este mismo formato, así que el viaje de ida y vuelta está completo. **Ajustes → Datos → Copia de seguridad → Exportar CSV** guarda tus tareas actuales en un único archivo CSV, tanto en escritorio como en móvil.

- La exportación CSV de escritorio está entre las acciones de selección múltiple. Filtra una lista de tareas o la vista Contextos, pulsa **Seleccionar**, marca las tareas que quieras y elige **Exportar tareas seleccionadas como CSV**. Solo se exportan las tareas seleccionadas, incluidas las que están fuera de la pantalla. Para incluir toda la lista filtrada, despliega los grupos que quieras antes de seleccionar todas las tareas. La exportación no modifica las tareas ni la selección. La exportación completa sigue en Ajustes.
- La columna `ID` se escribe siempre, así que reimportar un archivo exportado omite las tareas coincidentes, incluidas las eliminadas, con un aviso. Los cambios hechos en un archivo exportado **no** se devuelven a la aplicación; edita esas tareas dentro de ella. Las notas sobre identidad de más arriba se aplican tal cual.
- Las tareas eliminadas no se exportan. CSV no conserva el historial de eliminaciones.
- La recurrencia se escribe como la regla de repetición que el importador vuelve a leer, así que las repeticiones sobreviven al viaje de ida y vuelta. Cuánto ha avanzado ya una serie contada no se escribe, así que una repetición importada empieza una serie nueva.
- Para una copia completa con ajustes e historial de elementos eliminados, usa la [copia de seguridad](/es/data-sync/backup-restore) en JSON.

## Lo que este importador no hace

- **Reglas de repetición que Mindwtr no puede expresar.** Una regla basada en `BYSETPOS`, o una que se repite más de una vez al día, se informa junto con su fila y su tarea llega sin repetición, nunca como una aproximación de la regla que escribiste.
- **Jerarquía de subtareas.** No hay columna de tarea principal. Usa `Checklist` para los pasos dentro de una tarea y `Section` para agrupar dentro de un proyecto.
- **Adjuntos.** Las rutas de archivo o las URL de un CSV son texto; no se descarga ni se copia nada.

## Avisos que puedes ver

Los avisos se agrupan por tipo con recuentos totales. Los de columnas desconocidas y fechas ilegibles muestran las primeras cinco ubicaciones y cuántas ubicaciones más se omitieron. Los números de entrada, fila y columna empiezan en 1; el encabezado es la fila 1. Las filas cuentan registros CSV, por lo que una celda entrecomillada con saltos de línea sigue en una sola fila. En un ZIP, la ubicación también incluye el número de entrada CSV, sin contar archivos que no sean CSV. Estos detalles omiten los nombres de archivo y el contenido de las celdas. Las reglas de repetición ilegibles añaden una línea que indica las tres primeras filas afectadas:

- se ignoraron columnas desconocidas
- hubo estados que no se pudieron asignar y se importaron a la Bandeja de entrada
- se ignoraron valores de `Section` porque sus filas no tenían `Project`
- no se entendieron reglas de `Recurrence`, y esas tareas llegaron sin repetición
- hubo fechas que no se pudieron interpretar y se omitieron
- se descartaron filas porque su `ID` repetía una fila anterior
- se omitieron filas sin título
- se renombró un área o un proyecto importado para evitar un conflicto de nombres
- se omitieron archivos que no eran CSV dentro de un ZIP
- se omitieron archivos ZIP anidados dentro del archivo comprimido
- un CSV terminó con un campo entrecomillado sin cerrar y se importó lo mejor posible
- no se pudo interpretar un archivo CSV y se omitió

## Consejos

- Importa primero un archivo de prueba con cinco filas y comprueba la correspondencia antes de traer cientos de filas.
- Añade una columna `ID` si hay alguna posibilidad de que afines la exportación y la importes de nuevo.
- Deja `Status` en blanco cuando tu origen no tenga nada equivalente. El valor predeterminado coloca el trabajo de proyecto en Siguiente y todo lo demás en la Bandeja de entrada, listo para que lo aclares.
- Conserva la exportación original y la instantánea de recuperación hasta que hayas verificado el resultado.
- Las tareas importadas como `done` o `archived` aparecen en las vistas Hechas y Archivo, no en la lista de tareas de su proyecto — las páginas de proyecto muestran solo el trabajo abierto.

Consulta también [Importar datos desde otras aplicaciones](/es/import/) y [Copia de seguridad y restauración](/es/data-sync/backup-restore).
