# Primeros pasos

¡Te damos la bienvenida a Mindwtr! Esta guía te ayudará a empezar rápidamente.

## Instalación

### Escritorio

| Plataforma | Instalación |
| --- | --- |
| **Arch Linux** | Paquete AUR precompilado `mindwtr-bin` (también existe un paquete fuente `mindwtr` mantenido por la comunidad) |
| **Debian/Ubuntu** | Añade el repositorio APT (recomendado) o descarga el archivo `.deb` desde [Releases](https://github.com/dongdongbh/Mindwtr/releases) |
| **Fedora/RHEL** | Añade el repositorio DNF (recomendado) o descarga el archivo `.rpm` desde [Releases](https://github.com/dongdongbh/Mindwtr/releases) |
| **Flatpak** | Instálalo desde [Flathub](https://flathub.org/apps/tech.dongdongbh.mindwtr) |
| **AppImage** | Descarga el archivo `.AppImage` para `x86_64` o `arm64`, ejecuta `chmod +x` y ábrelo |
| **Windows** | Microsoft Store, Winget, Chocolatey, Scoop, ZIP portátil o instalador de [Releases](https://github.com/dongdongbh/Mindwtr/releases) |
| **macOS** | [Mac App Store](https://apps.apple.com/app/mindwtr/id6758597144), beta de TestFlight, Homebrew o archivo `.dmg` de [Releases](https://github.com/dongdongbh/Mindwtr/releases) |

Consulta [Instalación en escritorio](/es/start/desktop-installation) para ver las instrucciones detalladas.

### Dispositivos móviles

| Plataforma | Instalación |
| --- | --- |
| **Android** | Google Play, F-Droid, IzzyOnDroid o APK de [Releases](https://github.com/dongdongbh/Mindwtr/releases) |
| **iOS** | App Store, beta de TestFlight o simulador/compilación propia para desarrollo |

Consulta [Instalación en dispositivos móviles](/es/start/mobile-installation) para ver las instrucciones detalladas.

¿Quieres probar nuevas compilaciones antes? Consulta [Participar en los canales beta](/es/start/beta-channels).

### Docker y aplicación web

Ejecuta la aplicación web (PWA) y el servidor de sincronización autohospedado con Docker cuando quieras un despliegue accesible desde el navegador:

- [Despliegue con Docker](/es/power-users/docker-deployment)
- [Aplicación web (PWA)](/es/power-users/web-app-pwa)

---

## Primer inicio

En una instalación nueva, la primera opción es **Empezar a usar Mindwtr**. Crea el proyecto **Primeros pasos** en tu idioma y lo abre de inmediato. También puedes importar tareas, conectar la sincronización u omitir la introducción. No necesitas configurar la sincronización ni importar datos para capturar una tarea.

En móvil y escritorio, Primeros pasos ofrece acciones para capturar en la **Bandeja**, abrirla para procesar y abrir **Enfoque**. Las indicaciones sobre proyectos, enfoque y fechas aparecen donde las necesitas. Al descartarlas, se contraen; el control de **Ayuda** permite volver a abrirlas y consultar la sección correspondiente de la guía. Su estado se guarda en el dispositivo y no se sincroniza con las tareas.

En los siguientes inicios, Mindwtr abre **Enfoque** de forma predeterminada. Captura nuevas ideas en la **Bandeja** cuando lo necesites.

### Flujo de trabajo básico

1. **Captura** todo en la Bandeja de entrada.
2. **Aclara** cada elemento con el asistente de procesamiento.
3. **Organiza** en Próximas acciones, Proyectos o Algún día/Tal vez.
4. **Reflexiona** durante la Revisión semanal.
5. **Actúa** con confianza.

### ¿Prefieres un recorrido en vídeo?

Dos tutoriales en inglés de la [lista de reproducción de recorridos en vídeo de Mindwtr](https://youtube.com/playlist?list=PLLwV6zeTfB_k) recorren todo el flujo de trabajo, desde la captura hasta la Revisión semanal, además de los ajustes y la sincronización.

- [Mindwtr Desktop Demo & Tutorial — Complete Local-First GTD Workflow](https://youtu.be/c-1Fxx5gFlo) (unos 23 minutos)
- [Mindwtr Mobile Demo & Tutorial: Complete Local-First GTD Workflow](https://youtu.be/FApCFhViwJE) (unos 26 minutos)

---

## Sintaxis de adición rápida

Mindwtr admite lenguaje natural al añadir elementos rápidamente. Escribe directamente en el campo de tareas. La misma sintaxis funciona en la pregunta «¿Cuál es la próxima acción?» que aparece al completar la última acción de un proyecto (por ejemplo, termina con `/waiting` para dejar el seguimiento En espera):

| Sintaxis | Ejemplo | Resultado |
| --- | --- | --- |
| `@context` | `Buy milk @errands` | Añade el contexto @errands; `@person/todd` añade uno anidado |
| `#tag` | `Research topic #creative` | Añade la etiqueta #creative |
| `+Project` | `Call vendor +HomeReno` | Asigna al proyecto |
| `+Multi Word` | `+New Project Name` | Asigna a «New Project Name» |
| `+"Quoted Name"` | `+"New Project" call Bob` | Las comillas delimitan un nombre de varias palabras dentro de una frase (también `!"Area Name"`, `@"Two words"` y `#"two words"`) |
| `!Area` | `Plan roadmap !Work` | Asigna al área |
| `%Person` | `Ask %Jim for the budget /waiting` | Establece Asignada a (la persona que involucra la tarea); añade `/waiting` cuando estés esperándola |
| `%"Full Name"` | `%"Jim Smith" send report` | Las comillas delimitan el nombre completo de una persona (los nombres conocidos también se reconocen sin comillas) |
| `/area:<name>` | `/area:Personal` | Asigna al área (sin espacios) |
| `/start:date` | `Task /start:monday` | Establece la fecha de inicio |
| `/due:date` | `Report /due:friday` | Establece la fecha límite |
| `/review:date` | `Task /review:next week` | Establece la fecha de revisión |
| `/energy:<level>` | `Task /energy:low` | Establece el nivel de energía (`low`, `medium`, `high`) |
| `/priority:<level>` | `Task /priority:high`     | Establece la prioridad (`low`, `medium`, `high`, `urgent`) |
| `/note:text` | `Task /note:remember X` | Añade una descripción |
| `/status` | `/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox` | Establece el estado |

**Ejemplos de fechas:**

- `/due:today`, `/due:tomorrow`
- `/due:friday`, `/due:next week`
- `/due:in 3 days`, `/due:2025-01-15`
- `/start:tomorrow`, `/review:next week`

Las fechas absolutas usan el formato ISO fijo `YYYY-MM-DD` (por ejemplo, `/due:2026-03-15`), independientemente del idioma o el formato de fecha de la interfaz.

**Fecha de inicio y estado:** una tarea nueva con fecha de inicio va a **Próximas acciones** cuando no eliges un estado, igual que al añadir una fecha de inicio a una tarea de la Bandeja de entrada. Funciona en la adición rápida, la ventana de captura, las filas para añadir de las listas, los widgets y Atajos. Un estado que eliges, como `/inbox`, tiene prioridad, y al añadir desde una lista Algún día o En espera se mantiene ese estado. Una fecha de vencimiento o de revisión por sí sola no cambia el estado.

**Caracteres de escape**

- Usa una barra invertida para conservar los símbolos como texto: `\@`, `\#`, `\+`, `\!`, `\%`, `\/`.
- Ejemplo: `Call \@support /due:tomorrow` → el título pasa a ser `Call @support`.

**Compatibilidad con Unicode**

- Los nombres de contextos y etiquetas aceptan letras y números Unicode (por ejemplo, caracteres CJK y acentuados).

**Vista previa en directo:** Mientras escribes en cualquier campo de captura del escritorio o del móvil, unas fichas bajo el campo muestran lo que Mindwtr ha reconocido: las fechas resueltas, el proyecto, el área, los contextos, las etiquetas, la persona asignada y el estado, además de una ficha de advertencia cuando no puede leer un comando de fecha. Las fichas permanecen ocultas hasta que se reconoce algo y proceden del mismo análisis que usa el guardado, así que la tarea se crea exactamente como las fichas la describen.

> **Consejo:** También puedes usar la **captura de audio** para dictar tareas. Actívala en **Ajustes → Asistente de IA** para usar la conversión de voz a texto con análisis inteligente.

---

## Modelo de organización

Mindwtr usa cuatro herramientas de agrupación diferentes. Usa cada una para aquello que mejor resuelve:

- **Proyectos**: resultados que requieren varios pasos y que quieres completar (por ejemplo, «Publicar el sitio web v2»).
- **Áreas**: ámbitos de responsabilidad continuos y sin un final definido (por ejemplo, «Salud», «Familia» o «Carrera»).
- **Contextos**: dónde o cómo puede hacerse una tarea (por ejemplo, `@home`, `@phone` o `@errands`).
- **Etiquetas**: rótulos flexibles para la energía, el tema o agrupaciones personalizadas (por ejemplo, `#focused` o `#lowenergy`).

Regla práctica:

- Si tiene un estado final, usa un **Proyecto**.
- Si es un ámbito duradero de la vida o el trabajo, usa un **Área**.
- Si depende de un lugar, una herramienta o una persona, usa un **Contexto**.
- Si quieres un filtro opcional, usa una **Etiqueta**.

---

## Siguientes pasos

- Conoce la [introducción a GTD](/es/use/gtd-overview).
- Explora la [guía de escritorio](/es/use/desktop) o la [guía para dispositivos móviles](/es/use/mobile).
- Configura [Datos y sincronización](/es/data-sync/).
- Activa el [Asistente de IA](/es/power-users/ai-assistant) (opcional).

---

## ¿Necesitas ayuda?

- El mejor lugar para informar de un error o pedir ayuda es una [incidencia de GitHub](https://github.com/dongdongbh/Mindwtr/issues), ya que permite hacer seguimiento de todo.
- ¿Ya estás en la aplicación? Usa **Enviar comentarios** en la página **Ajustes → Acerca de**.
- ¿Quieres compartir capturas de pantalla o grabaciones? Usa el [espacio de ejemplo del entorno de prueba](/es/data-sync/diagnostics-logs#grabar-con-datos-de-ejemplo) para que tus tareas no aparezcan en ellas.
- Para una consulta privada, escribe a [support@mindwtr.app](mailto:support@mindwtr.app).
- Consulta las [preguntas frecuentes](/es/start/faq) o lee la guía completa del [flujo de trabajo GTD en Mindwtr](/es/use/gtd-workflow).
