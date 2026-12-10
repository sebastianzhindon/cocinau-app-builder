# CocinaU — Seguridad, privacidad y viabilidad

Versión 1.2 · Avance 2 (implementada). Política pública: `app/public/privacidad/index.html` → URL `/privacidad/` cuando se despliegue.

## 1. Alérgenos y seguridad alimentaria
**Limitación:** CocinaU **no garantiza** que una receta esté libre de alérgenos, trazas o ingredientes compuestos.

| Tipo | Control implementado | Dónde | Prueba |
|---|---|---|---|
| Preventivo | Antes de consultar, se quitan de la despensa enviada los ingredientes que la dieta o las alergias vetan | `compartido/filtros.js` → `despensaPermitida` (dispositivo) | T-07, T-11, T-24b |
| Preventivo | Se descartan las recetas recibidas que nombran un término restringido (alérgeno, sinónimo, derivado o alergia escrita por la persona) en el título, los ingredientes o los pasos | `filtrarRecetas` (dispositivo) | T-07, T-08 |
| Preventivo | Las recetas del recetario pasan por los mismos filtros | `src/lib/recetario.js` | T-12 |
| Preventivo | Validación del formato de la respuesta de la IA | `compartido/validacion.js` (servidor) | T-06, T-10 |
| Advertencia | Etiqueta de origen visible en cada receta: IA, modo demostración o recetario | Detalle y Recetas | T-16, T-19 |
| Advertencia | Aviso de no garantía si hay alergias declaradas (Preferencias y Detalle) | UI | T-15 |
| Advertencia | Aviso de cocción completa si aparecen carnes, pollo, pescado o huevo | Detalle | T-16 |
| Revisión humana | Muestra de 20 generaciones reales revisadas por el equipo | M-01 | **Pendiente** |

La lista de control (`compartido/restricciones.json`, v2 con términos de Ecuador: paiteña, machica, humita, viche, salprieta, fritada, hornado, guatita, encebollado, etc., y ajonjolí como alérgeno) y el recetario (`src/datos/recetario.json`, v2 con cantidades concretas) fueron revisados por el agente y siguen **pendientes de la revisión humana definitiva del equipo**. Son controles preventivos, no una garantía de seguridad alimentaria. El filtro no detecta trazas ni ingredientes que el modelo no nombra, y produce falsos positivos (por ejemplo, «pasta de tomate» queda vetada con sin gluten). Se prefirió excluir de más.

## 2. Datos: qué se queda y qué se envía
| Se queda solo en el celular | Se envía al servidor y a la IA (solo al pedir recetas) |
|---|---|
| Despensa completa, **dieta, alergias**, favoritas, registros, contador de uso | Ingredientes permitidos y tiempo, dificultad, presupuesto y utensilios |

- El servidor **rechaza** (400) cualquier solicitud que traiga `dieta` o `alergias` (T-05).
- No se piden nombre, correo ni ubicación. La función no registra el contenido; sus registros solo guardan el evento y la duración.
- La IP solo se usa en memoria para el límite por usuario; el contador global persistente guarda un número por fecha.
- Proveedor: en la cuota sin pago de Gemini, Google usa el contenido para mejorar sus servicios. La política pública lo explica.

## 3. Claves y secretos
- `GEMINI_API_KEY` solo en las variables de entorno de Netlify. `.env.example` sin valores; `.env` en `.gitignore`.
- Verificado: `check_secrets.py` con 0 hallazgos en `src`, `compartido`, `servidor`, `netlify` y `dist`. Una clave falsa en el entorno de compilación no aparece en `dist/`, y el control positivo sí se detecta (`docs/evidencias/avance-2/secretos.txt`).

## 4. Consumo y abuso (controles en el servidor, configurables)
| Control | Variable | Por defecto |
|---|---|---|
| Interruptor de la IA (la app sigue con el recetario) | `IA_HABILITADA` | `true` |
| Límite por IP por minuto / por día (memoria de la instancia) | `LIMITE_IP_POR_MINUTO` / `LIMITE_IP_POR_DIA` | 5 / 40 |
| Límites globales persistentes por minuto y por día (Netlify Blobs, escritura condicional con reintentos) | `LIMITE_GLOBAL_POR_MINUTO` / `LIMITE_GLOBAL_DIA` | 8 / 200 (conservadores; **ajustar por debajo de la cuota real**) |
| Falla cerrada si el contador no responde | `CONTADOR_ESTRICTO` | `true` |
| Tiempo máximo de espera a la IA | `IA_TIMEOUT_MS` | 20 000 ms (máximo 55 000) |
| Tamaño máximo de la solicitud | — | 4 KB |
| Verificación de origen | `ORIGENES_PERMITIDOS` | Solo el propio dominio |
| Validación estricta y rechazo de textos con forma de instrucción | — | Siempre |

Complementarios en el cliente: 1 solicitud cada 10 s y 20 al día. Limitaciones conocidas (**ningún límite es infalible**): el límite por IP vive en la memoria de cada instancia; los límites globales usan ventanas fijas (minuto y día UTC) y cuentan también las llamadas fallidas; dependen de la escritura condicional de Netlify Blobs. Detalle en `arquitectura.md` §8 bis. Prueba: T-25.

## 5. Viabilidad y costos
| Servicio | Estado |
|---|---|
| Netlify Free | Uso comercial permitido y límite síncrono de 60 s, verificados el 9 de diciembre de 2026. **Pendiente:** consumo real de créditos (300/mes) en el panel |
| Gemini API | Modelo `gemini-3.1-flash-lite` listado como gratuito y estable el 9 de diciembre de 2026. **Pendiente:** cuota diaria real de la clave del equipo y prueba real (M-01) |
| Netlify Blobs | Incluido en Netlify; consumo pendiente de observar |

Objetivo: **0 USD**, sin tarjeta. No se han medido costos ni consumos reales: se registrarán tras el despliegue.

## 6. App móvil (v3, Avance 2)
- **Datos en el teléfono:** AsyncStorage (almacenamiento privado de la app dentro de Expo Go). Se borran con «Borrar mis datos», al eliminar Expo Go o, en Snack, según cómo el sistema gestione el proyecto. La dieta y las alergias **nunca** se envían (TM-12).
- **Datos enviados:** igual que la v2 (ingredientes permitidos, tiempo, dificultad, presupuesto, utensilios) más la cabecera `x-cocinau-cliente` con la versión de la app; nada personal.
- **Proveedores nuevos:** Expo (Expo Go y Snack) para cargar la app; su propia política aplica a las cuentas de Expo que creen el equipo o los testers. CocinaU no pide cuenta propia.
- **Servidor:** las apps nativas no envían `Origin`, así que la defensa no depende de él; ver `arquitectura.md` §D. La cabecera de versión no es un control de seguridad.
- **Filtros de alérgenos:** siguen siendo una ayuda, no una garantía (aviso visible en Preferencias y en cada receta).
- **Política publicada:** `servidor/public/privacidad/index.html` (v0.4, móvil). Contacto: **pendiente de definir por el equipo**.
