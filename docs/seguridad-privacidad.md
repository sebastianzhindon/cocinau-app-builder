# CocinaU — Seguridad, privacidad y viabilidad

Versión 1.1 · Avance 1 · Se aplica a la futura app; en el Avance 1 no hay código funcional.

## 1. Alérgenos y seguridad alimentaria
**Limitación principal:** una receta generada por IA puede tener errores. CocinaU **no garantiza** que una receta esté libre de alérgenos, trazas o ingredientes compuestos que los contengan (por ejemplo, salsas o embutidos).

| Tipo | Control | HU |
|---|---|---|
| Preventivo | Las alergias y la dieta van en el prompt como **restricciones obligatorias** | HU-04, HU-05 |
| Preventivo | El servidor descarta toda receta que **nombre** un alérgeno declarado o un sinónimo o derivado de una lista de control (p. ej. maní → cacahuate, mantequilla de maní) | HU-04 |
| Preventivo | Chips de alergias comunes, para evitar errores de escritura que el filtro no reconocería | HU-04 |
| Preventivo | Validación del formato: recetas incompletas o con un texto inválido se rechazan | HU-08 |
| Advertencia | Etiqueta "Generada con IA: puede contener errores" en cada receta | HU-06 |
| Advertencia | Si hay alergias declaradas: "CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas" | HU-04 |
| Advertencia | Aviso de cocción completa para carne, pollo, pescado y huevo | HU-06 |
| Revisión humana | En las pruebas, el equipo revisa una muestra de recetas generadas y anota los errores en la bitácora | Etapa 5 |

**Lo que el filtro no puede hacer:** detectar trazas, ingredientes que el modelo no nombra, marcas concretas o contaminación cruzada. Tampoco reemplaza el consejo médico. Por eso, ninguna pantalla ni texto promocional dirá "seguro para alérgicos".

## 2. Datos: qué se queda y qué se envía
| Se queda solo en el celular (`localStorage`) | Se envía al servidor y al proveedor de IA (solo al pulsar *¿Qué cocino?*) |
|---|---|
| Despensa, preferencias, favoritas, recetas cocinadas, contador de solicitudes | Lista de ingredientes y preferencias de cocina (tiempo, dificultad, presupuesto, utensilios, dieta, alergias) |

- **Nunca** se piden ni se envían nombre, correo, teléfono, ubicación ni identificadores del dispositivo.
- Las alergias son información de salud: viajan sin datos que identifiquen a la persona y solo para filtrar recetas.
- La función del servidor **no registra el contenido** de las solicitudes. La plataforma de hosting puede ver la IP de cada petición; la función solo la usa en memoria para el límite de solicitudes.
- **Proveedor de IA:** en niveles gratuitos, el proveedor puede usar lo que se le envía para mejorar sus productos. Las condiciones exactas se verificarán antes de construir y la app lo explicará en *Ajustes*.
- "Borrar mis datos" elimina todo lo guardado en el celular (HU-10).

## 3. Claves y secretos
- La clave de la API de IA vive **solo** en las variables de entorno de la plataforma de hosting.
- Nunca se incluye en el código del navegador ni en el repositorio: se usa `.env.example` sin valores y `.env` está en `.gitignore`.
- Comprobación prevista en el Avance 2: buscar la clave en el código compilado y en el historial de Git.

## 4. Consumo y abuso
- Cliente: espera de 10 s entre solicitudes y un máximo de 20 al día por dispositivo.
- Servidor: validación de tamaños (de 2 a 50 ingredientes de hasta 40 caracteres) y límite básico por IP.
- Inyección de prompt: los ingredientes se envían como datos estructurados, no como instrucciones, y la salida se valida contra un esquema.

## 5. Viabilidad y costos (pendientes de verificar)
| Servicio | Opción prevista | Estado |
|---|---|---|
| Hosting y función serverless | Plan gratuito de Vercel (alternativa: Netlify) | **Pendiente de verificar:** límites, tiempo máximo de ejecución y condiciones de uso |
| IA generativa | Nivel gratuito de Gemini (alternativa: Groq) | **Pendiente de verificar:** modelo disponible, cuotas diarias, uso de datos y comportamiento al agotar la cuota |
| Repositorio | GitHub | Gratuito para repositorios públicos o privados personales |

Objetivo: **0 USD de gasto adicional**, sin registrar tarjeta de crédito. Si un servicio exige pago o tarjeta, se busca la alternativa gratuita o se consulta al equipo antes de continuar.
