# Matriz de Eisenhower

La matriz de Eisenhower ordena el trabajo con dos preguntas: ¿es importante y es urgente? Mindwtr puede leer la prioridad de una tarea como una de las cuatro respuestas. Es una forma opcional de ver tus próximas acciones.

La matriz está **desactivada** de forma predeterminada.

---

## Activarla

1. Asegúrate de que **Prioridades** está activado. En escritorio está en **Ajustes → GTD → Funciones**. En iOS y Android, muestra el campo Prioridad en **Ajustes → GTD → Editor de tareas**.
2. Abre **Ajustes → GTD → Funciones** y activa **Matriz de Eisenhower**. El interruptor solo aparece mientras Prioridades está activado.
3. En **Enfoque**, abre **Agrupar** (en teléfonos: el botón de opciones de vista y después **Agrupar**) y elige **Matriz de Eisenhower**.

Si desactivas Prioridades, la matriz también se desactiva.

## Cómo se asignan las prioridades a los cuadrantes

Mientras la matriz está activada, cada lugar de la app que muestra una prioridad muestra en su lugar el nombre del cuadrante. El campo se sigue llamando **Prioridad**.

| Prioridad | Cuadrante | Qué hacer |
|---|---|---|
| Urgente | **Importante y urgente** | Hazlas primero. |
| Alta | **Importante, no urgente** | Planifica un momento para ellas. |
| Media | **Urgente, no importante** | Hazlas breves o delégalas. |
| Baja | **Ninguna** | Descártalas o déjalas para después. |

::: warning Tareas que ya tienen prioridad Media
Una tarea que ya tiene prioridad Media aparece como **Urgente, no importante** en cuanto activas la matriz. Revisa esas tareas una vez y mueve las que deban ir a otro cuadrante.
:::

### Tareas sin prioridad

Una tarea sin prioridad va a **Urgente, no importante** cuando está en Hoy: vence hoy, está vencida o empieza hoy (las fechas de inicio cuentan mientras Enfoque las incluya). Cualquier otra tarea sin prioridad va a **Ninguna**.

Una prioridad que asignas siempre gana a las fechas. Una tarea Baja que vence hoy se queda en **Ninguna**.

## Poner una tarea en un cuadrante

- **Selector de prioridad**: cada opción muestra el nombre de su cuadrante y un significado de una línea.
- **Adición rápida**: escribe un token de cuadrante. El token solo funciona mientras la matriz está activada; si no, se queda en el título.

  | Token | Cuadrante | Prioridad guardada |
  |---|---|---|
  | `/q1` | Importante y urgente | Urgente |
  | `/q2` | Importante, no urgente | Alta |
  | `/q3` | Urgente, no importante | Media |
  | `/q4` | Ninguna | Baja |

  `/priority:<level>` sigue funcionando y gana si escribes ambos.
- **Arrastrar en escritorio**: en la cuadrícula de 2×2, arrastra una tarea por su asa a otro cuadrante. Solo cambia la prioridad. Las fechas, el estado y todo lo demás se quedan como estaban. Soltarla en **Ninguna** asigna Baja.

## Qué muestra Enfoque

Con **Agrupar → Matriz de Eisenhower**, Enfoque reúne Hoy y Próximas acciones en una sola sección **Próximas acciones** y la divide en los cuatro cuadrantes. El encabezado de cada cuadrante tiene una nota breve sobre qué hacer con él.

- En una ventana de escritorio ancha, los cuadrantes forman una cuadrícula de 2×2 y cada uno se desplaza por su cuenta. Un cuadrante vacío indica cómo llenarlo.
- En una ventana estrecha y en teléfonos, los cuadrantes se apilan como grupos que puedes plegar. Los cuadrantes vacíos se ocultan.
- **Foco de hoy** se queda arriba. **Revisión pendiente** y **Próximas** se quedan debajo.
- Los filtros, el orden y los filtros guardados de Enfoque funcionan como siempre. Un widget muestra un filtro guardado con esta agrupación como una lista simple.

## Otros dispositivos, versiones anteriores, MCP y exportaciones

- El interruptor se sincroniza con tus otros ajustes de GTD cuando la sincronización de ajustes de GTD está activada.
- Un dispositivo con Mindwtr 1.4.0 o anterior muestra los nombres simples de prioridad y no ofrece la agrupación de la matriz. Cuando ese dispositivo guarda sus ajustes, tu dispositivo más nuevo conserva su agrupación de la matriz.
- MCP, las exportaciones CSV y JSON y el texto de tareas compartido siempre usan los nombres simples de prioridad (`low`, `medium`, `high`, `urgent`). El valor guardado nunca cambia; solo cambia el nombre que muestra la app.

## Cómo encaja en GTD

GTD elige la próxima acción por contexto, tiempo disponible, energía y, por último, prioridad. La matriz da palabras más claras a ese último paso. Úsala después de filtrar Enfoque a lo que puedes hacer aquí y ahora. Sigue capturando, aclarando y revisando como antes. Las tareas en **Ninguna** son buenas candidatas para Algún día/Tal vez en tu próxima revisión semanal.

## Páginas relacionadas

- [Flujo de trabajo GTD: Cómo ordena Enfoque las acciones disponibles](/es/use/gtd-workflow#como-ordena-enfoque-las-acciones-disponibles)
- [Foco Pomodoro](/es/use/pomodoro-focus)
