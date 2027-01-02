# Tareas recurrentes

Usa tareas recurrentes para el trabajo que debe reaparecer después de completarlo: revisiones, labores domésticas, rutinas, renovaciones y mantenimiento.

La recurrencia se configura en el editor de tareas. Si usas Captura rápida, crea primero la tarea y ábrela después para editarla.

## Configurar una tarea recurrente

1. Abre la tarea.
2. Edítala.
3. Busca el campo **Recurrencia** en la sección de planificación.
4. Elige **Diaria**, **Semanal**, **Mensual** o **Anual**.
5. Ajusta los detalles de repetición.
6. Guarda la tarea.

Los controles de recurrencia aparecen en la pantalla de edición tanto en escritorio como en dispositivos móviles.

## Opciones de repetición

| Opción | Para qué usarla |
| --- | --- |
| **Diaria** | Hábitos y rutinas diarias. |
| **Semanal** | Revisiones semanales, reuniones, recados o mantenimiento. |
| **Mensual** | Facturas, revisiones mensuales, suscripciones o listas mensuales. |
| **Anual** | Renovaciones, impuestos, registros y aniversarios. |

Cada tipo permite usar **Repetir cada** para saltar intervalos, por ejemplo, cada 2 semanas o cada 3 meses.

Las tareas semanales pueden elegir días concretos. Las mensuales pueden repetirse un día de cada mes o varios días a su elección (como el 1 y el 16), o usar **Personalizada** para patrones como un día de la semana específico o el último día del mes.

Para repetir una tarea el último día de lunes a viernes de cada mes, elige **Personalizada → Último → Día entre semana (lun.–vie.)**. Se omiten los fines de semana, pero no se tienen en cuenta los festivos. Si sincronizas varios dispositivos, actualízalos todos antes de usar este patrón.

## Solo en ciertos meses

Una repetición diaria, semanal o mensual puede saltarse parte del año. En el escritorio, abre los ajustes de repetición y marca **Solo en estos meses**. En iPhone, iPad y Android, abre los ajustes de repetición de la tarea, elige **Diaria**, **Semanal** o **Mensual** y activa **Solo en estos meses**. Después elige los meses. Por ejemplo, elige **Diaria** con enero para una tarea que haces cada día de enero, o **Semanal** el sábado con julio para una tarea de verano. El mes de la fecha de la tarea aparece seleccionado primero. Al menos un mes debe permanecer seleccionado. Para volver a repetir todos los meses, desactiva la opción.

Mindwtr se salta los demás meses. Una tarea diaria limitada a enero que completas el 31 de enero vuelve el 1 de enero del año siguiente. **Termina** sigue deteniendo la serie en su fecha o tras su número de veces. Todavía no se puede limitar una repetición a años pares o impares, como cada día de enero de 2027, 2029 y 2031.

Actualiza todos los dispositivos antes de usar esta opción. Mindwtr 1.4.0 y versiones anteriores conservan los meses en la mayoría de las ediciones, pero su diálogo mensual **Personalizada** los quita, y si una de ellas completa la tarea, la siguiente tarea se repite todos los meses.

## Meses cortos y el fin de mes

Las repeticiones mensuales y anuales recuerdan como ancla el día del mes que estableciste originalmente. Cuando un mes es demasiado corto, la fecha pasa a su último día y vuelve al ancla en cuanto llega un mes más largo.

- Una tarea anclada al día 30 cae el 28 de febrero y vuelve al 30 en marzo.
- Para repetir el último día de cada mes, pon la primera fecha en el **31** de cualquier mes. Un ancla de 31 cae en el último día real de cada mes: 30 de septiembre, 31 de octubre, 30 de noviembre, 28 de febrero.

El ancla proviene de la fecha que estableces, así que una tarea creada para el 30 de septiembre se queda en el día 30 — no salta al 31 de octubre. Las repeticiones después de completar calculan cada fecha siguiente a partir del día en que completaste la tarea, por lo que no tienen ancla fija.

## Calendario fijo o después de completar

De forma predeterminada, Mindwtr mantiene un calendario fijo. Úsalo para plazos o compromisos que deben seguir vinculados al calendario.

Ejemplos:

- Pagar el alquiler cada mes.
- Revisar las finanzas el primer sábado.
- Renovar el seguro cada año.

Activa **Repetir después de completar** si la siguiente tarea debe calcularse según cuándo termines la actual.

Ejemplos:

- Regar las plantas 3 días después de la última vez.
- Limpiar los filtros 2 semanas después de completarlo.
- Hacer seguimiento 1 mes después del seguimiento anterior.

En una tarea nueva, pon la fecha en la que quieres hacerla por primera vez y deja la tarea abierta. No hace falta marcarla como Terminada para iniciar la repetición. Márcala como Terminada solo cuando la hayas hecho: Mindwtr cuenta el intervalo desde ese día. Por ejemplo, una tarea que se repite cada 60 días tiene su primera fecha el 17 de enero. Si la completas ese día, la siguiente será el 18 de marzo. Si la completas el 20 de enero, la siguiente será el 21 de marzo. Si la completas antes de su fecha, Mindwtr cuenta desde esa fecha, así que la siguiente seguirá siendo el 18 de marzo.

La fecha de inicio es el día en que la tarea aparece por primera vez. Mindwtr no le suma el intervalo. Si ya hiciste la tarea una vez, por ejemplo el 18 de noviembre, haz clic derecho en el botón de completar (en móvil, mantén pulsado **Terminada**) y elige ese día como fecha de finalización. La siguiente tarea empezará entonces el 17 de enero. Una fecha sin hora solo envía una notificación si defines una hora en **Ajustes → Notificaciones → Recordatorios de inicio sin hora**.

En escritorio, iPhone y iPad, los ajustes de repetición también muestran una vista previa de la próxima fecha. Con **Repetir después de completar**, la vista previa muestra la próxima fecha que obtendrías si completaras la tarea hoy. Cuando la fecha de la tarea ya ha pasado, esta vista previa avanza un día cada día. La fecha de la tarea no se mueve. Desde la versión 1.4.2, esta vista previa se llama **Si se completa hoy, próxima fecha**.

Si una repetición posterior a la finalización también selecciona días de la semana o del mes, la tarea siguiente cae en el primer día coincidente de la última semana o el último mes del intervalo. Si completas un martes una tarea que se repite «cada 2 semanas el domingo», volverá el domingo de la semana siguiente, no el domingo inmediato.

Si terminaste antes una tarea pero solo la marcas como Terminada más tarde, complétala usando la hora real —clic derecho en el botón de completar en escritorio o pulsación larga en **Terminada** en el menú de estado móvil— y la próxima aparición se planificará desde el momento en que la terminaste.

## Omitir una aparición

En una tarea recurrente de calendario fijo con fecha de inicio, vencimiento o revisión, abre el menú de la tarea y elige **Omitir esta repetición**. Mindwtr archiva esa aparición sin marcarla como completada y crea la siguiente tarea programada. Si la serie ha llegado a su límite, no se crea otra tarea. Puedes omitir más fechas perdidas del mismo modo.

No puedes omitir una tarea de **Repetir después de completar**, porque su próxima fecha depende de cuándo completes la tarea actual.

## Finalizar una recurrencia

Usa **Termina** para controlar cuándo se detiene la serie:

| Ajuste | Significado |
| --- | --- |
| **Nunca** | Sigue creando la siguiente tarea después de cada finalización. |
| **En una fecha** | Se detiene cuando la siguiente aparición superaría la fecha seleccionada. |
| **Después de** | Se detiene tras el número de apariciones seleccionado. |

## Vista previa en el calendario

Mindwtr mantiene una sola tarea activa por serie recurrente. Crea la siguiente tarea real cuando completas la actual u omites una aparición de calendario fijo.

Activa **Mostrar próximas apariciones en el Calendario** si quieres una vista previa de planificación de la serie. El calendario muestra cada aparición dentro del rango visible de mes, semana o agenda: una tarea diaria llena todos los días visibles. Estas vistas previas ayudan a planificar, pero no son tareas activas adicionales.

## Qué ocurre al completarla

Al completar una tarea recurrente, Mindwtr crea la siguiente con el mismo título, proyecto, área, contextos, etiquetas, notas, recordatorios y demás detalles. Los elementos de su lista de comprobación se restablecen.

Si tiene fecha límite, fecha de inicio o fecha de revisión, Mindwtr hace avanzar esos campos según la regla de recurrencia. Los valores que solo contienen una fecha siguen sin hora.

Si se establecen fechas de inicio y límite, la repetición sigue la fecha límite y conserva la separación con el inicio. Por ejemplo, una regla de días laborables con inicio un día antes del vencimiento puede generar un inicio el domingo para un vencimiento el lunes. Para una rutina que debe empezar entre semana y no tiene plazo, usa una fecha de inicio sin fecha límite.

Antes de v1.3.5, una tarea de calendario fijo con fecha de inicio y sin fecha límite avanzaba un intervalo tras completarla tarde, aunque la siguiente fecha ya hubiera pasado. A partir de v1.3.5, completarla tarde omite las apariciones perdidas y conserva el ritmo original. Una fecha de inicio sin hora puede caer en el día en que la completaste; si incluye una hora, debe ser posterior al momento de finalización. **Omitir esta repetición** sigue avanzando solo un intervalo. Activa **Repetir después de completar** para calcular la siguiente aparición desde el momento en que termines: si completas una tarea diaria hoy, la siguiente queda para mañana. Ningún modo completa ni descarta una tarea pendiente al llegar la medianoche. Las fechas de inicio, límite y revisión conservan sus intervalos al avanzar.

La tarea siguiente no aparece en Foco ni en Próximas acciones hasta que llega su fecha. Una fecha de inicio futura la aplaza como de costumbre; una tarea recurrente sin fecha de inicio queda aplazada hasta su próxima fecha, la primera entre la fecha límite y la de revisión. Por tanto, una aparición programada para un día futuro queda fuera de esas listas. Las apariciones aplazadas siguen visibles en **Proyectos** y **Buscar**.

Esta regla se aplica a toda tarea recurrente desde el momento en que existe, no solo a la siguiente aparición tras completarla. Una tarea puntual con fecha límite sigue visible antes de su vencimiento para que puedas adelantarla, pero una tarea recurrente trata esa misma fecha como el día en que debe reaparecer — así que dos tareas con la misma fecha límite pueden comportarse de forma distinta en Foco cuando una de ellas se repite. Para que una tarea recurrente aparezca antes de su fecha, asígnale una fecha de inicio: aparecerá en Foco y en Próximas acciones desde ese día sin perder su fecha límite.

Las tareas recurrentes normales con lista incluyen **Restablecer la lista para la próxima repetición**, activado por defecto, en el editor de la lista. Desactívalo para conservar el estado de los elementos en la siguiente repetición, incluso al omitir una. Cambiar esta opción no modifica la lista actual. Cada repetición recibe una copia independiente; los cambios posteriores no modifican otras repeticiones ya creadas. Marcar toda la lista no completa automáticamente una rutina normal. Las tareas en modo lista siempre se restablecen. Actualiza las aplicaciones en todos los dispositivos y el servidor autoalojado: las versiones anteriores pueden perder la opción o restablecer el progreso al crear la siguiente repetición.

## Páginas relacionadas

- [Flujo de trabajo GTD en Mindwtr](/es/use/gtd-workflow)
- [Revisión diaria](/es/use/daily-review)
- [Integración con calendarios](/es/use/calendar-integration)
