# CocinaU — Requisitos del MVP

Formato: `HU-XX | prioridad | Como [rol], quiero [acción], para [beneficio]`. Las prioridades son Alta (imprescindible), Media (deseable) y Baja.
Rol único: **estudiante** (universitario que vive solo, con poca experiencia en la cocina).

---

### HU-01 | Alta | Registrar ingredientes
Como estudiante, quiero agregar y quitar los ingredientes que tengo en casa, para que las sugerencias partan de lo que realmente tengo.
- **Dado** que estoy en *Mi despensa*, **cuando** escribo "arroz" y pulso *Agregar*, **entonces** "arroz" aparece en la lista y el campo queda vacío.
- **Dado** que escribo las primeras letras, **cuando** hay coincidencias en la lista de ingredientes comunes, **entonces** veo hasta 5 sugerencias que puedo tocar para agregarlas.
- **Dado** que "arroz" ya está en la lista, **cuando** intento agregar "Arroz " otra vez, **entonces** no se duplica y aparece el mensaje "Ya tienes arroz en tu despensa".
- **Dado** que el campo está vacío o contiene solo espacios, **cuando** pulso *Agregar*, **entonces** no se agrega nada.
- **Dado** un ingrediente en la lista, **cuando** pulso su botón *Quitar*, **entonces** desaparece de la lista.
- Límites: hasta 40 caracteres por ingrediente y hasta 50 ingredientes.

### HU-02 | Alta | Conservar mis datos en el celular
Como estudiante, quiero que mi despensa, mis preferencias y mis favoritas se guarden sin crear una cuenta, para no volver a escribirlas cada vez.
- **Dado** que agregué 3 ingredientes, **cuando** cierro y vuelvo a abrir la app en el mismo navegador, **entonces** veo los mismos 3 ingredientes.
- **Dado** que uso la app por primera vez, **entonces** no se me pide registro ni correo.
- **Dado** que el navegador no permite almacenamiento local (por ejemplo, en modo privado), **cuando** abro la app, **entonces** veo el aviso "Tus datos no se guardarán al cerrar" y la app sigue funcionando.

### HU-03 | Alta | Configurar mis preferencias de cocina
Como estudiante, quiero indicar mi tiempo máximo, dificultad, presupuesto y utensilios, para recibir recetas que realmente pueda preparar.
- **Dado** que abro *Preferencias*, **entonces** puedo elegir el tiempo máximo (15, 30 o 45 min), la dificultad (Fácil o Media), el presupuesto extra (0 USD, hasta 3 USD o hasta 5 USD) y marcar mis utensilios (olla, sartén, microondas, horno, licuadora, arrocera).
- **Dado** que es mi primera vez, **entonces** los valores predeterminados son 30 min, Fácil, 0 USD, olla y sartén.
- **Dado** que desmarco todos los utensilios, **cuando** intento guardar, **entonces** veo "Marca al menos un utensilio" y no se guarda.
- **Dado** que guardé mis preferencias, **cuando** pido sugerencias, **entonces** ninguna receta supera mi tiempo máximo ni usa un utensilio no marcado.

### HU-04 | Alta | Declarar restricciones alimentarias y alergias
Como estudiante, quiero indicar mi dieta y mis alergias, para que nunca me sugieran algo que no puedo comer.
- **Dado** que abro *Preferencias*, **entonces** puedo marcar Vegetariano, Vegano, Sin gluten o Sin lactosa, marcar alergias comunes (maní, mariscos, huevo, leche) y escribir otras (por ejemplo, "kiwi").
- **Dado** que declaré la alergia "maní", **cuando** recibo sugerencias, **entonces** ninguna receta mostrada nombra maní ni sus sinónimos o derivados de la lista de control del servidor (por ejemplo, "cacahuate", "mantequilla de maní"). Si el modelo devuelve una receta que los nombra, el servidor la descarta antes de mostrarla.
- **Dado** que declaré al menos una alergia, **cuando** veo sugerencias o un detalle, **entonces** se muestra el aviso "CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas. Revisa siempre los ingredientes y las etiquetas de los productos".
- **Dado** que marqué Vegetariano y tengo "pollo" en la despensa, **cuando** pido sugerencias, **entonces** ninguna receta usa pollo.

### HU-05 | Alta | Obtener sugerencias de recetas con IA
Como estudiante, quiero pedir recetas con lo que tengo, para decidir rápido qué cocinar.
- **Entrada:** ingredientes de la despensa y preferencias (HU-03, HU-04). **Salida:** 3 recetas con título, tiempo, dificultad, costo extra estimado, ingredientes ("lo tienes" o "te falta"), utensilios, pasos y advertencias.
- **Dado** que tengo al menos 2 ingredientes, **cuando** pulso *¿Qué cocino?*, **entonces** veo un estado de carga y, en menos de 15 segundos, 3 tarjetas de receta.
- **Dado** que tengo menos de 2 ingredientes, **cuando** pulso *¿Qué cocino?*, **entonces** veo "Agrega al menos 2 ingredientes" y no se envía ninguna solicitud.
- **Dado** que mi presupuesto extra es 0 USD, **entonces** cada receta usa solo ingredientes de mi despensa, más sal, aceite y agua, que se asumen disponibles.
- **Dado** que la IA no encuentra combinaciones posibles, **entonces** veo "No encontramos recetas con estos ingredientes" y sugerencias de 1 o 2 ingredientes básicos que ampliarían las opciones.
- **Dado** que acabo de pedir sugerencias, **cuando** vuelvo a pulsar antes de 10 segundos, **entonces** el botón está desactivado (evita gastar la cuota gratuita).

### HU-06 | Alta | Ver el detalle de una receta
Como estudiante con poca experiencia, quiero ver los pasos claros de una receta, para prepararla sin equivocarme.
- **Dado** que toco una tarjeta de receta, **entonces** veo el título, el tiempo, la dificultad, el costo extra, los ingredientes con cantidades para 1 persona (marcados como "lo tienes" o "te falta"), los utensilios y los pasos numerados.
- **Dado** que la receta fue generada por IA, **entonces** veo la etiqueta "Generada con IA: puede contener errores. Revisa ingredientes y alergias". Si viene del recetario de respaldo, veo "Del recetario de CocinaU".
- **Dado** que un ingrediente de la receta no está en mi despensa, **entonces** aparece marcado como "te falta" (aunque sea una favorita guardada antes).
- **Dado** que la receta incluye carne, pollo, pescado o huevo, **entonces** veo una advertencia de cocción completa.

### HU-07 | Media | Guardar recetas favoritas
Como estudiante, quiero guardar las recetas que me gustaron, para repetirlas sin pedirlas otra vez.
- **Dado** que estoy en el detalle de una receta, **cuando** pulso *Guardar*, **entonces** el botón cambia a *Guardada* y la receta aparece en *Favoritas*.
- **Dado** que no tengo conexión, **cuando** abro *Favoritas*, **entonces** puedo ver la lista y el detalle completo de cada favorita.
- **Dado** que no tengo favoritas, **entonces** veo "Aún no guardas recetas" y un botón para ir a *Mi despensa*.
- **Dado** una favorita, **cuando** pulso *Quitar de favoritas* y confirmo, **entonces** desaparece de la lista.

### HU-08 | Alta | Seguir teniendo opciones si la IA falla
Como estudiante, quiero recibir alguna sugerencia aunque falle internet o el servicio de IA, para no quedarme sin opciones.
- **Dado** que el servicio de IA responde con error o se agota la cuota, **cuando** pido sugerencias, **entonces** veo "La IA no está disponible ahora; te mostramos recetas de nuestro recetario" y hasta 3 recetas del catálogo local que coincidan con al menos 2 de mis ingredientes y respeten mis restricciones.
- **Dado** que no tengo conexión, **cuando** pulso *¿Qué cocino?*, **entonces** veo "Sin conexión" y las recetas del catálogo local, sin esperar más de 3 segundos.
- **Dado** que la respuesta de la IA no cumple el formato esperado, **entonces** el servidor la rechaza y se aplica el respaldo; nunca se muestra texto roto.

### HU-09 | Media | Marcar que cociné una receta
Como estudiante, quiero marcar que preparé una receta e indicar si me sirvió, para llevar la cuenta de lo que cocino.
- **Dado** que estoy en el detalle, **cuando** pulso *La cociné*, **entonces** se me pregunta "¿Te sirvió?" (Sí / No) y se guarda un registro local con la fecha.
- **Dado** que registré recetas cocinadas, **cuando** abro *Ajustes*, **entonces** veo "Has cocinado N recetas" (dato usado para la métrica secundaria).

### HU-10 | Baja | Borrar mis datos
Como estudiante, quiero borrar toda la información guardada, para controlar mi privacidad.
- **Dado** que estoy en *Ajustes*, **cuando** pulso *Borrar mis datos* y confirmo, **entonces** se eliminan la despensa, las preferencias, las favoritas y los registros, y la app vuelve al estado inicial.
- **Dado** que pulso *Borrar mis datos*, **cuando** cancelo la confirmación, **entonces** no se borra nada.

---

## Requisitos no funcionales
| ID | Requisito | Verificación prevista |
|---|---|---|
| RNF-01 Privacidad | Sin cuentas. Al servidor solo se envían ingredientes y preferencias de cocina, sin datos personales ni identificadores. La función no guarda el contenido de las solicitudes en registros propios. La app explica en Ajustes qué se queda en el celular y qué se envía (ver `seguridad-privacidad.md`). | Revisar el contenido de la solicitud en las herramientas del navegador |
| RNF-02 Seguridad | La clave de la IA solo existe en variables de entorno del servidor; el repositorio solo incluye `.env.example` sin valores. | Buscar la clave en el código compilado y en el repositorio |
| RNF-03 Consumo | Máximo de solicitudes por dispositivo: 1 cada 10 s y 20 al día (en el cliente), más un límite básico por IP en el servidor. | Pruebas de solicitudes repetidas |
| RNF-04 Accesibilidad | Botones de al menos 44×44 px, contraste AA, etiquetas en todos los campos, uso con lector de pantalla y teclado; las animaciones respetan `prefers-reduced-motion` y anuncian los cambios con `aria-live`. | Lighthouse y revisión manual |
| RNF-05 Móvil | Diseño desde 360 px de ancho; instalable como PWA. | Prueba en un celular real |
| RNF-06 Rendimiento | Primera carga en menos de 3 s en 4G; respuesta de la IA en menos de 15 s o se aplica el respaldo. | Lighthouse y cronómetro |
| RNF-07 Idioma | Toda la interfaz y las recetas en español. | Revisión manual |
| RNF-08 Costo | Objetivo: 0 USD de gasto adicional, con niveles gratuitos. Condiciones y cuotas **pendientes de verificar** antes de construir; no se registra tarjeta. | Revisión de los paneles de los proveedores |

## Matriz de trazabilidad
| HU | Pantalla | Servicio / módulo | Prueba prevista |
|---|---|---|---|
| HU-01 | P1 Mi despensa | `despensa` (almacenamiento local) | Agregar, duplicado, vacío, quitar |
| HU-02 | Todas | `almacen` (localStorage) | Recargar la app; modo privado |
| HU-03 | P2 Preferencias | `preferencias` | Valores predeterminados; sin utensilios; respeto en recetas |
| HU-04 | P2 Preferencias, P3, P4 | `preferencias` + filtro en `/api/sugerir` | Receta que nombra un alérgeno o sinónimo descartada; aviso de no garantía visible |
| HU-05 | P1 → P3 Sugerencias | `/api/sugerir` (IA) | Respuesta válida; < 2 ingredientes; sin resultados; antirrebote |
| HU-06 | P4 Detalle | `recetas` | Campos completos; etiqueta IA o recetario; «te falta»; advertencia de cocción |
| HU-07 | P4, P5 Favoritas | `favoritas` | Guardar; sin conexión; vacío; quitar |
| HU-08 | P3 Sugerencias | `catalogo` (respaldo) | Error 429/500 simulado; sin red; JSON inválido |
| HU-09 | P4, P6 Ajustes | `registros` | Registrar y contar |
| HU-10 | P6 Ajustes | `almacen` | Borrar y cancelar |

## Fuera de alcance del MVP
Cuentas e inicio de sesión · sincronización entre dispositivos · reconocimiento de ingredientes por foto · lista de compras · plan semanal · información nutricional · pagos o patrocinios · publicación en tiendas de apps · varios idiomas.

## Validación
Alcance **aprobado de forma preliminar** por el equipo el 8 de diciembre de 2026, sujeto a la validación con estudiantes (entrevistas pendientes).

## Cambios de la versión 1.1 (revisión del Avance 1)
Se conservan las 10 historias. Solo se hicieron estos ajustes justificados:
| Historia | Cambio | Motivo |
|---|---|---|
| HU-04 | El criterio "ninguna receta incluye maní" pasa a ser un criterio verificable de descarte (alérgeno, sinónimos y derivados de una lista de control), y se añade un aviso de que no se garantiza la ausencia de alérgenos | La versión anterior prometía una garantía absoluta que una IA generativa no puede dar |
| HU-04 | Se añaden chips de alergias comunes | Reduce errores de escritura que el filtro no reconocería |
| HU-06 | Texto de la etiqueta de IA, distinción con el recetario y criterio "te falta" | Coherencia con HU-08 y con el prototipo |
| RNF-01, RNF-04, RNF-08 | Registros sin contenido, movimiento reducido y costos pendientes de verificar | Requisitos de seguridad y de diseño de la revisión |
