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
- **Dado** que declaré la alergia "maní", **cuando** recibo sugerencias, **entonces** ninguna receta mostrada nombra maní ni sus sinónimos o derivados de la lista de control (por ejemplo, "cacahuate", "mantequilla de maní"). El filtro se aplica **en el dispositivo**: la dieta y las alergias nunca se envían al servidor ni al proveedor de IA; antes de consultar se quitan de la despensa enviada los ingredientes restringidos y, al recibir las recetas, se descartan las que los nombran.
- **Dado** que declaré al menos una alergia, **cuando** veo sugerencias o un detalle, **entonces** se muestra el aviso "CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas. Revisa siempre los ingredientes y las etiquetas de los productos".
- **Dado** que marqué Vegetariano y tengo "pollo" en la despensa, **cuando** pido sugerencias, **entonces** "pollo" no se envía y ninguna receta mostrada usa pollo.
- **Dado** que una solicitud al servidor incluye dieta o alergias, **entonces** el servidor la rechaza (400) sin consultar a la IA.

### HU-05 | Alta | Obtener sugerencias de recetas con IA
Como estudiante, quiero pedir recetas con lo que tengo, para decidir rápido qué cocinar.
- **Entrada:** ingredientes de la despensa y preferencias (HU-03, HU-04). **Salida:** 3 recetas con título, tiempo, dificultad, costo extra estimado, ingredientes ("lo tienes" o "te falta"), utensilios, pasos y advertencias.
- **Dado** que tengo al menos 2 ingredientes, **cuando** pulso *¿Qué cocino?*, **entonces** veo un estado de carga con los pasos reales del proceso y, cuando responde la IA, hasta 3 recetas. La espera máxima es configurable (servidor: `IA_TIMEOUT_MS`, 20 s por defecto y como máximo 55 s, bajo el límite de 60 s de Netlify; cliente: `VITE_IA_TIMEOUT_MS`, 25 s por defecto). Si se supera, se muestra el recetario de respaldo (HU-08).
- **Dado** que tengo menos de 2 ingredientes, **cuando** pulso *¿Qué cocino?*, **entonces** veo "Agrega al menos 2 ingredientes" y no se envía ninguna solicitud.
- **Dado** que mi presupuesto extra es 0 USD, **entonces** cada receta usa solo ingredientes de mi despensa, más sal, aceite y agua, que se asumen disponibles.
- **Dado** que la IA no encuentra combinaciones posibles, **entonces** veo "No encontramos recetas con esto" y sugerencias de 1 o 2 ingredientes básicos que ampliarían las opciones.
- **Dado** que acabo de pedir sugerencias, **cuando** vuelvo a pedir antes de 10 segundos, **entonces** veo "Espera N s antes de pedir otras ideas" y no se envía la solicitud (evita gastar la cuota gratuita).
- **Dado** que la generación externa está desactivada por el equipo (`IA_HABILITADA=false`), **cuando** pido sugerencias, **entonces** veo "La generación con IA está pausada por ahora" y recetas del recetario: la app sigue siendo útil.
- **Dado** que el servidor funciona en modo simulado (`IA_MODO=simulado`), **entonces** cada receta indica "Modo demostración: no generada por IA".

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
| RNF-01 Privacidad | Sin cuentas. Al servidor y a la IA solo se envían los ingredientes permitidos y las preferencias no sensibles (tiempo, dificultad, presupuesto, utensilios). **Dieta y alergias no salen del dispositivo.** La función no registra el contenido de las solicitudes y no guarda IPs. | T-05, T-10, T-11, T-24b |
| RNF-02 Seguridad | La clave de la IA solo existe en variables de entorno del servidor; el repositorio solo incluye `.env.example` sin valores. | Buscar la clave en el código compilado y en el repositorio |
| RNF-03 Consumo | Servidor (configurable por variables de entorno): límite por IP por minuto y por día, límite global diario persistente (Netlify Blobs), tamaño máximo de 4 KB, verificación de origen, tiempo máximo e interruptor `IA_HABILITADA`. Cliente (complementario): 1 solicitud cada 10 s y 20 al día. | T-10, T-11, T-25 |
| RNF-04 Accesibilidad | Botones de al menos 44×44 px, contraste AA, etiquetas en todos los campos, uso con lector de pantalla y teclado; las animaciones respetan `prefers-reduced-motion` y anuncian los cambios con `aria-live`. | Lighthouse y revisión manual |
| RNF-05 Móvil | Diseño desde 320 px de ancho; instalable como PWA; uso sin conexión de favoritas y recetario. | T-22, T-23; dispositivo real pendiente (M-04) |
| RNF-06 Rendimiento | Primera carga liviana (JS ≈ 100 kB gzip); espera de la IA acotada por un tiempo configurable y respaldo al superarlo. | Compilación; T-10, T-21; Lighthouse pendiente (M-03) |
| RNF-07 Idioma | Toda la interfaz y las recetas en español. | Revisión manual |
| RNF-08 Costo | Objetivo: 0 USD de gasto adicional, con niveles gratuitos. Condiciones y cuotas **pendientes de verificar** antes de construir; no se registra tarjeta. | Revisión de los paneles de los proveedores |

## Requisitos técnicos móviles (v1.3 · migración a React Native/Expo)
Las 10 historias de usuario no cambian. Se añaden requisitos técnicos de la plataforma móvil:

| ID | Requisito | Criterio observable | Verificación |
|---|---|---|---|
| RTM-01 | Componentes nativos de React Native, sin WebView | `movil/` no usa WebView ni carga la PWA | Revisión de dependencias (`movil/package.json`) |
| RTM-02 | Compatible con Expo Go y Expo Snack, SDK 58 | Solo módulos del SDK; `expo install --check` sin diferencias; carpeta `snack/` fiel a `movil/` | `expo-install-check.txt`; T-31 (snack/ con 5 archivos, versiones de Snack, sin dependencias problemáticas); TM-16 · **Snack real e iPhone pendientes (MM-00, MM-01)** |
| RTM-03 | Persistencia con AsyncStorage | Despensa, preferencias, favoritas y contador sobreviven al cierre; datos corruptos no rompen la app | TM-01, TM-04 · **dispositivo pendiente (MM-03)** |
| RTM-04 | Áreas seguras, teclado y barras de navegación | Nada queda bajo la isla dinámica, la barra de gestos ni el teclado | Render web 5 tamaños (40/40) · **iPhone real pendiente (MM-02)** |
| RTM-05 | Transiciones y microinteracciones nativas, desactivables | Con «reducir movimiento» no hay animaciones de entrada ni transiciones | TM-15 |
| RTM-06 | Accesibilidad | Rol y nombre en todos los controles; áreas ≥ 44 pt; anuncios en confirmaciones | TM-10 · **VoiceOver pendiente (MM-04)** |
| RTM-07 | Modo demostración distinguible de la IA real | Sin `API_URL`, todas las recetas dicen «Modo demostración» | TM-03, TM-07 |
| RTM-08 | El servidor acepta clientes nativos sin `Origin` y aplica sus controles | Cabecera de cliente obligatoria; 426 con versión antigua; límites aplicados incluso con cabecera falsificada; CORS solo para orígenes web permitidos | T-28, T-29 |
| RTM-09 | Sin clave de IA en el cliente, Snack ni repositorio | 0 hallazgos de `check_secrets` | `secretos.txt` |
| RTM-11 | Importación en Snack sin corregir archivos a mano | `snack/` con 5 archivos en la raíz y dependencias que Snack resuelve | T-31, `importar-en-snack.md` · **pendiente en Snack real (MM-00)** |
| RTM-10 | Distribución gratuita sin cuentas compartidas | Testers abren la app sin la contraseña del equipo | **Pendiente (MM-05)** |

## Matriz de trazabilidad móvil (v1.3)
| HU | Pantalla móvil | Módulos (`movil/src/`) | Pruebas | Estado |
|---|---|---|---|---|
| HU-01 | Despensa | `lib/despensa.js`, `pantallas/Despensa.js` | TM-04 | Implementada · pruebas en verde |
| HU-02 | Todas | `lib/almacen.js`, `lib/estado.js` | TM-01, TM-04 | Implementada · pruebas en verde |
| HU-03 | Preferencias | `pantallas/Preferencias.js`, `compartido/filtros.js` | TM-06 | Implementada · pruebas en verde |
| HU-04 | Preferencias, Recetas, Detalle | `compartido/filtros.js`, `compartido/restricciones.js`, `lib/clienteIA.js` | TM-02, TM-03, TM-06, TM-12 (+ T-05 a T-09, T-26 en el servidor) | Implementada · lista pendiente de revisión del equipo |
| HU-05 | Despensa → Generando → Recetas | `lib/clienteIA.js`, `servidor/lib/sugerir.js` | TM-03, TM-07, TM-11 (+ T-10, T-28) | Implementada · **IA real pendiente (M-01)** |
| HU-06 | Detalle | `pantallas/Detalle.js` | TM-08 | Implementada · pruebas en verde |
| HU-07 | Detalle, Favoritas | `lib/estado.js`, `pantallas/Favoritas.js` | TM-08 | Implementada · pruebas en verde |
| HU-08 | Recetas | `lib/recetario.js`, `datos/recetario.json`, `lib/clienteIA.js` | TM-02, TM-03, TM-13 | Implementada · recetario pendiente de revisión del equipo |
| HU-09 | Detalle, Ajustes | `lib/estado.js`, `pantallas/Ajustes.js` | TM-08 | Implementada · pruebas en verde |
| HU-10 | Ajustes | `lib/almacen.js`, `pantallas/Ajustes.js` | TM-09 | Implementada · pruebas en verde |

La matriz v1.2 de abajo describe la PWA (histórica).

## Matriz de trazabilidad (v1.2 · implementación del Avance 2, PWA histórica)
| HU | Pantalla / ruta | Módulos | Pruebas | Estado |
|---|---|---|---|---|
| HU-01 | P1 `/` | `src/lib/despensa.js`, `pantallas/Despensa.jsx` | T-01, T-02, T-14 | Implementada · pruebas en verde |
| HU-02 | Todas | `src/lib/almacen.js`, `src/lib/estado.jsx` | T-03, T-20 | Implementada · pruebas en verde |
| HU-03 | P2 `/preferencias` | `pantallas/Preferencias.jsx`, `compartido/filtros.js` | T-04, T-09, T-15 | Implementada · pruebas en verde |
| HU-04 | P2, P3, P4 | `compartido/filtros.js`, `restricciones.json`, `src/lib/clienteIA.js` | T-05, T-07, T-08, T-11, T-15, T-24b, T-26 | Implementada · pruebas en verde · lista de control pendiente de revisión del equipo |
| HU-05 | P1 → «Generando» → P3 `/recetas` | `servidor/sugerir.js`, `netlify/functions/sugerir.mjs`, `src/lib/clienteIA.js` | T-05, T-10, T-11, T-19 | Implementada · probada con proveedor simulado · **IA real pendiente (M-01)** |
| HU-06 | P4 `/receta/:id` | `pantallas/Detalle.jsx` | T-13, T-16, T-19 | Implementada · pruebas en verde |
| HU-07 | P4, P5 `/favoritas` | `estado.jsx`, `pantallas/Favoritas.jsx`, service worker | T-17, T-22 | Implementada · pruebas en verde |
| HU-08 | P3 | `src/lib/recetario.js`, `src/datos/recetario.json`, `clienteIA.js` | T-06, T-10, T-12, T-21, T-22, T-27 | Implementada · recetario pendiente de revisión del equipo |
| HU-09 | P4, P6 `/ajustes` | `estado.jsx`, `pantallas/Ajustes.jsx` | T-18 | Implementada · pruebas en verde |
| HU-10 | P6 | `almacen.js`, `pantallas/Ajustes.jsx` | T-18 | Implementada · pruebas en verde |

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

## Cambios de la versión 1.2 (Avance 2)
| Requisito | Cambio | Motivo |
|---|---|---|
| HU-04 | Filtro de dieta y alergias **solo en el dispositivo**; el servidor rechaza solicitudes con datos de salud | Corrección del equipo: no enviar información sensible al proveedor gratuito de IA |
| HU-05 | Espera máxima configurable bajo el límite de 60 s de Netlify (en vez de 15 s fijos); mensaje de espera en lugar de botón desactivado; criterios para el interruptor y el modo simulado | El límite real verificado es de 60 s; el diagnóstico del agente usó documentación antigua (10 s) |
| RNF-01, RNF-03, RNF-05, RNF-06 | Privacidad reforzada, controles en el servidor, 320 px | Correcciones del equipo y resultados de las pruebas |
| Matriz | Estado de implementación y pruebas reales | Etapa 4–5 del skill |
