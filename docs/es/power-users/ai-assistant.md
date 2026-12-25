# Asistente de IA (BYOK)

Mindwtr incluye un asistente de IA opcional que ayuda a aclarar y dividir tareas y a revisar elementos antiguos. Está **desactivado de forma predeterminada** y usa un modelo de **clave propia (BYOK)**.

## Primeros pasos con IA y GTD

Elige primero el flujo de trabajo:

- **Ayuda dentro de Mindwtr:** usa el asistente integrado para Aclarar, Desglosar o el análisis de revisión. Configura un proveedor y una clave de API más abajo; no necesitas MCP.
- **Una conversación sobre tus tareas:** conecta un cliente de IA al [servidor MCP](./mcp). MCP conecta tus datos y herramientas; no es un modelo de IA. El cliente utiliza su propio modelo y cuenta, independientemente de los ajustes de IA de Mindwtr. Claude Desktop es una opción para conversar; no necesitas un IDE ni un agente de programación. Sigue la configuración de Claude Desktop en la página de MCP y omite `--write` para empezar en modo de solo lectura.

No hay un único modelo ideal para todos los flujos de GTD. Empieza con un proveedor que ya uses y en el que confíes, y compara sus sugerencias para unas pocas tareas habituales antes de cambiar de proveedor o alojar servicios.

### Prueba un flujo pequeño

Con el asistente integrado, prueba **Aclarar** con algunos elementos de la bandeja de entrada y edita las sugerencias antes de aplicarlas. En una conversación por MCP, mantén desactivada la escritura y prueba una de estas instrucciones:

> Lee hasta cinco elementos de la bandeja de entrada. Para cada uno, haz una pregunta aclaratoria y sugiere una siguiente acción concreta. No cambies nada.

> Revisa mis tareas En espera. Sugiere cuáles podrían necesitar un seguimiento y explica por qué. No cambies nada.

Usa la respuesta como material de revisión. Comprueba los nombres, las fechas y los compromisos. Reserva las fechas de vencimiento para plazos reales; no dejes que el modelo convierta cada siguiente acción sugerida en un compromiso con fecha. Activa la escritura solo cuando quieras que el cliente aplique cambios y pídele que muestre antes las modificaciones propuestas.

### ¿Debe permanecer encendido un ordenador?

El asistente integrado con un proveedor alojado no necesita un PC adicional siempre encendido. Un servidor de modelos local debe estar en ejecución cuando solicites su ayuda.

Con MCP local, el ordenador que aloja la conexión debe estar activo mientras lo usas. El servidor MCP integrado de escritorio también necesita que Mindwtr esté abierto. [La conexión local de Claude Desktop](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop) es independiente de [sus conectores remotos](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp); no hace que tu servidor local esté disponible para Claude en la web o el móvil.

Una máquina virtual de Proxmox es opcional. Si más adelante necesitas acceso mediante servidor, consulta el modo Cloud autoalojado y la configuración de contenedores en la guía de MCP. MCP local no hace privada la inferencia en la nube: los datos que recibe un cliente de IA en la nube pueden enviarse a su proveedor. Revisa su política de datos antes de conectar tareas sensibles.

## Modelo de privacidad

- **Almacenamiento local:** tu base de datos de tareas se guarda en tu dispositivo. Al utilizar un proveedor de IA opcional, el contenido necesario para la solicitud se envía al proveedor que elegiste.
- **Bajo demanda:** las solicitudes solo se envían cuando pulsas una acción de IA o activas las sugerencias de Copilot. Al abrir los ajustes de IA con una clave configurada también se consulta la lista de modelos actual de tu proveedor, para que el selector de modelos esté al día — esa solicitud no incluye datos de tareas.
- **Qué puede contener una solicitud:** el título, las notas y las fechas de tu tarea, los títulos, el estado, las fechas y los ID de otras tareas y proyectos, los nombres de todos tus contextos y etiquetas, y los nombres e ID de las áreas. Cada solicitud lleva solo la parte que necesita. Por ejemplo, el Análisis de revisión envía hasta 16 tareas y proyectos que no han cambiado en más de 14 días.

## Proveedores compatibles

- **OpenAI**: solo la API oficial de OpenAI.
- **Google Gemini**
- **Anthropic (Claude)**
- **Compatible con OpenAI**: cualquier servidor que ofrezca la API Chat Completions de OpenAI, como llama.cpp, Ollama, LM Studio, OpenRouter, vLLM o GLM. Es el único proveedor con URL base.

Configúralo en **Ajustes → Asistente de IA** en escritorio o en **Menú → Ajustes → Avanzado → Asistente de IA** en móvil:

- activar o desactivar la IA;
- proveedor;
- modelo;
- **URL base personalizada compatible con OpenAI** (solo con Compatible con OpenAI);
- clave de API, guardada solo localmente;
- esfuerzo de razonamiento o presupuesto de pensamiento, según el proveedor;
- opción **«Activar pensamiento»** para Claude/Gemini, que añade razonamiento extendido.

F-Droid y otras compilaciones FOSS ofrecen solo **Compatible con OpenAI**.

El asistente de IA y Copilot usan el idioma actual de la aplicación para el texto que generan; si no se admite, usan el inglés. No hay un ajuste de idioma de IA aparte y los nombres existentes de contextos y etiquetas no cambiarán. La transcripción de voz seguirá usando su propio ajuste **Idioma del audio**.

## Servidores compatibles con OpenAI (locales o alojados)

Elige el proveedor **Compatible con OpenAI** para usar tu propia URL base. Una URL base es la dirección web de un servidor. Un servidor compatible con OpenAI es cualquier servicio que ofrece la API Chat Completions de OpenAI. Incluye servidores locales y algunos proveedores alojados.

Usa esta configuración para:

- **Servidores locales**: llama.cpp, Ollama, LM Studio, LocalAI, vLLM y similares.
- **Proveedores alojados compatibles con OpenAI**: por ejemplo, OpenRouter, xAI (Grok), GLM u otros que ofrezcan un endpoint compatible.
- **OpenAI oficial**: elige en su lugar el proveedor **OpenAI**. No tiene campo de URL base.

1. Si hace falta, inicia u obtén acceso a un endpoint compatible.
2. En **Ajustes → Asistente de IA** en escritorio o en **Menú → Ajustes → Avanzado → Asistente de IA** en móvil:
   - establece **Proveedor** en **Compatible con OpenAI**;
   - indica en **Modelo** el nombre expuesto por el servicio;
   - establece **URL base personalizada compatible con OpenAI** en la URL base del servicio;
   - introduce una **clave de API** si el servicio requiere autenticación al portador.
3. Deja vacía **Clave de API** únicamente si el endpoint admite solicitudes sin autenticar.

Mindwtr añade `/chat/completions` automáticamente. Usa la URL base del proveedor en vez de la ruta completa, salvo que el servicio exija esta última.

URL base habituales:

- **llama.cpp**: `http://localhost:8080/v1`
- **Ollama**: `http://localhost:11434/v1`
- **LM Studio**: `http://localhost:1234/v1`
- **LocalAI / vLLM**: `http://localhost:8080/v1`

La fila **Parámetros adicionales de la solicitud** (véase más abajo) también aparece solo con **Compatible con OpenAI**. El proveedor oficial **OpenAI** ignora la URL base y los parámetros adicionales.

Ejemplo para endpoints alojados al estilo GLM:

- **proveedor;**: `Compatible con OpenAI`
- **modelo;**: el identificador GLM expuesto, como `GLM-4.7`.
- **URL base personalizada compatible con OpenAI**: la URL base compatible con OpenAI de tu proveedor.
- **Clave de API**: la clave del proveedor, si la exige.

Ejemplo para xAI (Grok):

- **proveedor;**: `Compatible con OpenAI`
- **modelo;**: un identificador de modelo Grok de la lista de modelos de xAI, como `grok-4.6`.
- **URL base personalizada compatible con OpenAI**: `https://api.x.ai/v1`
- **Clave de API**: tu clave de API de xAI.

**Al actualizar:** si usabas **OpenAI** con una URL base personalizada, Mindwtr pasa ese dispositivo a **Compatible con OpenAI** automáticamente. Conserva tu modelo, la URL base y los parámetros adicionales de solicitud. Tu clave de API pasa al nuevo proveedor. También sigue con OpenAI mientras la transcripción de voz use OpenAI. La sincronización comparte el proveedor como «OpenAI». Cada dispositivo conserva su propia elección entre OpenAI oficial y Compatible con OpenAI, y su propia URL base.

## Modelos lentos y tiempo de espera

Abre **Avanzado → Tiempo de espera** dentro de los ajustes del asistente de IA, tanto en escritorio como en móvil. Puedes elegir **30, 60, 120 o 300 segundos**; el valor predeterminado sigue siendo 30 segundos. Para un modelo local lento, prueba primero con 120 segundos.

El límite se aplica a las respuestas del asistente y de Copilot, no a la transcripción ni a la consulta de modelos. Las solicitudes canceladas o que agoten el tiempo no se reintentan automáticamente. Los errores temporales de red o del servidor pueden seguir teniendo un número limitado de reintentos. El tiempo de espera sigue tu preferencia actual de sincronización de los ajustes de IA.

### Respuestas más cortas de modelos locales

Un tiempo de espera mayor da más tiempo al modelo, pero no reduce lo que genera. Algunos modelos consumen tokens de razonamiento antes de producir la respuesta breve que ves.

Con **Proveedor → Compatible con OpenAI**, abre **Parámetros adicionales de la solicitud** en los ajustes del asistente de IA, pega un objeto JSON y guarda los parámetros. Mindwtr incorpora estos campos directamente a las solicitudes del asistente y de Copilot; no los envuelvas en `extra_body`. Mindwtr sigue controlando `model`, `messages` y `response_format`.

Para **llama.cpp con un modelo Qwen cuya plantilla de chat permita desactivar el razonamiento**, prueba este punto de partida:

```json
{
  "max_tokens": 512,
  "chat_template_kwargs": {
    "enable_thinking": false
  }
}
```

El parámetro anidado sigue la [documentación del servidor llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). Otros servidores pueden necesitar otro campo o un ajuste del servidor; un `enable_thinking` en el nivel superior no es intercambiable con este objeto. Comprueba la versión del servidor y la plantilla del modelo.

- **512 es un límite inicial, no un objetivo.** Si la respuesta se corta o Mindwtr no puede interpretarla, prueba 1024 o elimina el límite. El análisis de revisión puede necesitar más espacio que la división de una tarea sencilla.
- **Cambia un ajuste cada vez.** Compara la misma tarea con el razonamiento desactivado y después ajusta el límite. Reducir `temperature` cambia el muestreo; no limita la longitud.
- **Si sigue agotándose el tiempo**, prueba un modelo más pequeño o 300 segundos. Borra los parámetros adicionales y guarda para volver a los valores predeterminados de Mindwtr.

[HeikoMarkgraf compartió una configuración funcional de Qwen3.5-4B en la discusión #1188](https://github.com/dongdongbh/Mindwtr/discussions/1188#discussioncomment-18448971), con unos 6,45 segundos para sugerencias y 37 segundos para dividir una tarea. Son resultados de la comunidad para esa configuración, no mediciones del ejemplo reducido anterior. La discusión conserva la configuración completa; algunos campos pueden ser específicos de ese servidor o ignorarse en otros.

## Funciones

### Aclarar

Convierte una tarea imprecisa en una próxima acción concreta y sugiere contextos o etiquetas.

En las versiones de desarrollo, Aclarar y las sugerencias del editor pueden proponer un ámbito existente para una tarea sin asignar. Selecciona el ámbito para añadirlo al borrador. El proveedor recibe los nombres e identificadores de los ámbitos disponibles. Si eliges un proyecto o un ámbito, se respeta tu elección.

### Dividir

Genera una breve lista de próximos pasos para tareas grandes. Tú eliges cuáles aplicar.

### Análisis de revisión

Durante la revisión semanal, puede señalar tareas estancadas y sugerir acciones como:

- mover a Algún día/Tal vez;
- archivar;
- dividir;
- conservar.

### Sugerencias de Copilot

Disponibles en el editor de tareas, en la fila de Adición rápida de las listas de escritorio y en la Captura rápida del móvil.

Mientras escribes, Mindwtr puede sugerir:

- contextos;
- etiquetas;
- estimaciones de tiempo.

Copilot nunca aplica cambios sin tu aprobación.

### Conversión de voz a texto

Transcribe notas de voz como tareas.

- **Sin conexión (Whisper):** descarga un modelo —unos 75 MB para Tiny o 150 MB para Base— y transcribe totalmente sin conexión.
  El modelo se descarga de Hugging Face (huggingface.co). Si ese servidor no responde, algo habitual en China continental, Mindwtr prueba después el espejo hf-mirror.com. En ambos casos el archivo se comprueba con su SHA-256 conocido antes de usarlo. Si los dos fallan, prueba otra red o usa un proveedor en la nube o autoalojado.
- **En la nube (OpenAI/Gemini):** usa tu clave para una transcripción de alta precisión.
- **Autoalojado (compatible con OpenAI):** configura una URL base personalizada en el proveedor de voz OpenAI para transcribir en tu propio servidor en lugar de api.openai.com. Sirve cualquier servidor que exponga `/v1/audio/transcriptions` de OpenAI (whisper.cpp, Speaches, LocalAI, vLLM); ahí la clave de API es opcional y el campo de modelo acepta el nombre de modelo de tu servidor.
- **Modos:**
  - **Análisis inteligente:** extrae fechas límite, proyectos y prioridades del habla natural, por ejemplo «Comprar leche mañana prioridad alta».
  - **Solo transcripción:** únicamente el texto.

#### Transcripción autoalojada

Configura el proveedor de voz en OpenAI y luego completa la URL base: la raíz de tu servidor, terminada en `/v1` (por ejemplo, `http://localhost:8000/v1`). Mindwtr envía la grabación a `/v1/audio/transcriptions` en esa dirección, igual que hace con OpenAI.

- Deja la clave de API vacía si tu servidor no la usa.
- El selector de modelos muestra lo que tu servidor informa en `/v1/models` cuando responde; si no, recurre a sugerencias. Siempre puedes escribir cualquier nombre de modelo — la lista no es un conjunto fijo.
- **Análisis inteligente** también necesita un modelo de lenguaje en el servidor de voz. El análisis usa la URL base de voz para el análisis y los reintentos, con el modelo seleccionado en el asistente de IA cuando su proveedor es OpenAI o Compatible con OpenAI. Para un servidor que solo transcribe, usa **Solo transcripción**.

En v1.3.8, el análisis inteligente envía por error solicitudes a OpenAI incluso con una URL de voz personalizada; pueden incluir la transcripción y la credencial de API del servidor personalizado. Usa **Solo transcripción** con servidores personalizados hasta instalar una versión con la corrección.

## Notas

- La IA es **opcional**. Mindwtr funciona sin ella.
- Las respuestas se analizan como JSON estructurado; si falla el análisis, no se aplica ningún cambio.

## Códigos de idioma de Whisper

Si usas el modelo Whisper sin conexión, establece el código de idioma en **Ajustes → Asistente de IA → Idioma del audio** en escritorio o en **Menú → Ajustes → Avanzado → Asistente de IA → Idioma del audio** en móvil. Consulta la [lista de idiomas de Whisper](https://whisper-api.com/docs/languages/).

## Evaluaciones de modelos de Apple (solo compilaciones de desarrollo)

Apple Foundation Models aún no es un proveedor de IA en producción. El prototipo de desarrollo de iOS ofrece aclaración opcional de Inbox en el dispositivo, si es compatible. Las sugerencias siguen siendo editables y requieren aprobación explícita; un modelo no disponible no bloquea el procesamiento manual ni cambia silenciosamente a inferencia en la nube.

Un evaluador de Private Cloud Compute (PCC), activado por separado, compara ejemplos sintéticos fijos con el modelo local. No lee ni sube tus tareas, aplica sugerencias ni cambia ajustes sincronizados. Cada solicitud PCC requiere consentimiento explícito y puede usar la red y la cuota diaria de Apple; los errores no provocan reintentos automáticos locales ni en la nube.

La evaluación PCC requiere iOS 27 o posterior, un dispositivo compatible y una compilación de desarrollo firmada con el aprovisionamiento correcto. El acceso del equipo al entitlement no demuestra que una compilación pueda realizar solicitudes. El acceso en producción, la calidad y la validación en dispositivos físicos siguen pendientes. Consulta la [lista de evaluación para desarrolladores](https://github.com/dongdongbh/Mindwtr/blob/main/docs/development/apple-pcc-evaluation.md).
