# Funciones con IA y control de consumo (v2.0)

## Arquitectura mínima
Cliente → **servidor propio** (clave, validación, límites) → proveedor de IA. El cliente nunca llama al proveedor directamente.

## Solicitud al modelo
- Verifica con fecha en la documentación oficial el identificador del modelo, los campos de salida estructurada y los parámetros recomendados (p. ej., si se desaconseja cambiar `temperature`).
- Instrucciones fijas aparte de los datos del usuario, que se tratan como datos y no como órdenes.
- Pide **lo justo**: menos elementos, un esquema sencillo y un máximo de tokens acorde; más salida significa más latencia y más exposición a sobrecargas.
- Valida la respuesta contra el esquema en el servidor y otra vez en el cliente; descarta lo que no cumpla.

## Control de consumo (capas)
| Capa | Control | Dónde |
|---|---|---|
| Cliente | Espera mínima entre consultas y tope diario por dispositivo (reinicio a medianoche **local**) | App |
| Servidor | Límite por cliente o IP (minuto y día) | Servidor |
| Servidor | Límite global persistente (minuto y día) con escritura condicional, sin carreras | Servidor + almacenamiento |
| Servidor | Interruptor para desactivar la IA sin desplegar código | Variable de entorno |
| Proveedor | Cuota del plan gratuito | Proveedor |

Fija los límites globales **por debajo** de la cuota real del proveedor, verificada con fecha.

## Errores y reintentos
- Reintenta solo errores transitorios (5xx, red) con espera exponencial más una variación aleatoria, un número máximo bajo (1–2) y **dentro del tiempo total** que espera el cliente.
- Cada reintento consume cupo de los límites globales.
- No reintentes 400, 401, 403, 404 ni 429 de cuota.
- Un 503 del proveedor suele indicar capacidad o alta demanda, no un error de código. Distingue la causa con el estado y el mensaje del proveedor en los registros antes de cambiar código.

## Alternativa y comunicación al usuario
- Alternativa local útil (contenido curado) **identificada como no generada por IA**. Un modo de demostración nunca se presenta como IA.
- Mensajes de límite: di qué límite se alcanzó y **cuándo se restablece solo si puede determinarse de forma fiable** (p. ej., medianoche local para el tope del dispositivo; medianoche UTC si el contador del servidor usa la fecha UTC). Si depende del proveedor y no está verificado, di «más tarde».
- Muestra el consumo restante cuando ayude a decidir («te quedan N consultas hoy en este teléfono»).

## Seguridad del contenido generado
- Filtra en el dispositivo según las restricciones del usuario: el contenido principal se **excluye** y las recomendaciones accesorias (consejos, sugerencias de compra) se **ocultan** si chocan con una restricción.
- No filtres las advertencias de seguridad.
- Avisa que el contenido generado puede contener errores y pide revisión humana en temas de alto impacto (salud, alimentación, dinero).

## Evidencia
- Pruebas con dobles del proveedor (simuladas) **etiquetadas como simuladas**.
- Pruebas reales con fecha, identificador de solicitud, código HTTP, tiempo y tokens, sin contenido personal.
- Herramienta de diagnóstico que pruebe variantes mínimas para aislar si la causa es la solicitud o el servicio.
