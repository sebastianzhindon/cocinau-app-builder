# CocinaU — Pruebas de la app móvil (React Native/Expo, Avance 2)

Última ejecución automatizada: 2026-12-10 · Corte de pruebas reales: 2026-12-11 (hora de Ecuador) · Node 22 · expo 58.1.2 / react-native 0.88.2 en `movil/` · Snack: expo ~58.0.26 / react-native 0.88.1. Evidencias en `docs/evidencias/avance-2-movil/`.

> **Qué es y qué no es esta evidencia.** Las pruebas automatizadas se ejecutaron en el entorno del agente (Linux), **no en un iPhone ni en un Android**. El render de tamaños usa react-native-web, que comparte código pero no es el motor nativo. Las pruebas de la PWA (`pruebas-avance-2.md`) son evidencia **histórica** de la versión anterior y no se cuentan aquí.

## A. Pruebas AUTOMATIZADAS (ejecutadas por el agente) — última ejecución: 2026-12-10, revisión del recetario v3.1
Se ejecutaron en el entorno Linux del agente, sin teléfono, sin Expo Snack y sin llamadas reales a Gemini.

| Nivel | Herramienta | Resultado | Evidencia |
|---|---|---|---|
| Lógica e interfaz de `movil/` | jest-expo + Testing Library, dobles oficiales de AsyncStorage, NetInfo y áreas seguras; configuración de despliegue simulada (sin red) | **45/45** (humo, TM-01 a TM-15, TM-17 a TM-21) | `jest-movil.txt` |
| Interfaz sobre `snack/App.js` (TM-16) | Humo, TM-04 a TM-10, TM-15, TM-17, TM-18 y TM-21, ejecutadas contra el archivo que se carga en Snack | **23/23** | `jest-snack.txt` |
| Contenido de `snack/` con Metro | Exportación web + Playwright: flujo completo, doble clic en favorita, recarga | Correcto, 0 errores de JavaScript | `snack-render-web.txt` |
| Servidor (sin cambios en este cierre) | Vitest: validación, límites, CORS, sincronía con Snack y Gemini **con fetch simulado** (T-32) | **59/59** | `vitest-servidor.txt`, `vitest-gemini-simulado.txt` |
| Tamaños | Render web: 5 tamaños × 8 pantallas | **40/40** sin desborde horizontal; capturas revisadas | `tamanos/`, `otras-ideas-02-03-iphone-se-web.png` |
| Secretos | `check_secrets.py` | **0 hallazgos** | `secretos.txt` |
| SDK | `expo install --check` sin conexión | Al día (menos fiable sin conexión) | `expo-install-check.txt` |

## B. Pruebas REALES (equipo y testers) — corte: 2026-12-11

Versión de referencia: CocinaU 0.3.0, recetario v3.1, skill app-builder v1.2.3, commit de código `061f66d`. Los resultados siguientes proceden de observaciones comunicadas por el equipo y respuestas del formulario; no son una nueva ejecución automatizada.

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| MM-00 | Snack SDK 58: vista web y My Device | Vista web en incógnito sin iniciar sesión; apertura en iPhone propio y Samsung externo. Hubo una incidencia puntual de código duplicado en una sesión. | Funcional con incidencias |
| MM-01 | Abrir en iPhone con Expo Go | El responsable abrió la versión v3.1, generó recetas (ejemplo: raviolis), accedió a favoritas, preferencias, formulario y privacidad. | Correcto en el dispositivo probado |
| MM-02 | Áreas seguras, teclado, gestos y números 02/03 | En la versión anterior al recetario v3.1 se verificó visualmente la corrección de los números 02/03. En v3.1 se observó la interfaz en iPhone y Samsung. No se completó el protocolo de teclado, gestos y áreas seguras. | Parcial |
| MM-03 | Persistencia al cerrar y reabrir | Cinco ingredientes se conservaron en el iPhone en una prueba anterior; otro teléfono empezó con despensa vacía. En la versión actual, 2 de 3 encuestados marcaron que cerraron y reabrieron conservando datos. Falta verificar individualmente preferencias, favoritas y registros tras reinicio, sin sesión activa del editor. | Parcial |
| MM-04 | VoiceOver / TalkBack | No se ha documentado ejecución física con lector de pantalla. | Pendiente |
| MM-05 | iPhone externo con Expo Go | Una compañera consiguió abrir CocinaU; otros iPhone mostraron error de propiedad o quedaron cargando. No se verificó la identidad de la cuenta Expo utilizada por la compañera ni una reapertura independiente estable. | Parcial; acceso intermitente |
| MM-06 | Gemini real en teléfono | Generación con IA confirmada por el responsable en iPhone y Samsung; «Otras ideas» también funcionó en Android. Hubo respuestas 503 en pruebas previas con respaldo local. | Correcto en consultas exitosas; proveedor intermitente |
| MM-07 | Formulario y política de privacidad | Ambos enlaces abrieron desde Ajustes en el iPhone. La compañera valoró positivamente el acceso al formulario. | Correcto |
| MM-08 | Filtros de consejos y sugerencias v3.1 | Cubiertos por TM-20 y TM-21; falta comprobación específica en un teléfono real. | Pendiente de prueba física |
| M-01 | 20 consultas reales revisadas por una persona | Hay consultas exitosas y fallidas documentadas; no se dispone de un registro individual completo de 20 consultas revisadas. | Parcial |
| RG-01 | Revisión gastronómica humana v3.1 | Revisión documental asistida por IA de 21 recetas. No consta aprobación humana por receta ni cocción física de todas ellas. | Pendiente de validación humana |
| PC-01 | Prueba cerrada (meta del equipo: 5) | 3 formularios recibidos; una evaluación en iPhone fue asistida. | En curso: 3/5 |

### B.1. Evidencia de Gemini real

| Fecha | Resultado observado | Evidencia comunicada por el equipo |
|---|---|---|
| 2026-12-10 | HTTP 200; generación exitosa | Registro Netlify `13354411`: modelo gemini-3.5-flash-lite, 2421 ms de intento, 374 tokens de entrada y 539 de salida. |
| 2026-12-10 | HTTP 200; generación exitosa | Registro Netlify `d79d31d2`: mismo modelo, 7131 ms de intento, 380 tokens de entrada y 497 de salida. Receta de arroz con atún y cebolla mostrada como generada con IA. |
| 2026-12-10 | HTTP 503 por alta demanda | El equipo informó errores del proveedor y comprobó que la app mostró el recetario local de respaldo. |
| 2026-12-11 | IA real desde Android | Samsung externo: apertura tras aproximadamente cinco minutos, generación de recetas y función «Otras ideas» exitosas. |

Los tiempos de los registros corresponden al intento del proveedor, no a la latencia total percibida por el usuario. Las pruebas reales no se suman a las 127 pruebas automatizadas reportadas.

### B.2. Prueba cerrada: resultados preliminares

Formulario: https://forms.gle/1KyT3tKTb4C377Vi7

| Indicador | Resultado (n = 3) |
|---|---|
| Participación voluntaria y mayoría de edad | 3/3 |
| Dispositivos declarados | 2 iPhone, 1 Android |
| Facilidad de uso | 4,00/5 |
| Diseño visual | 4,00/5 |
| Utilidad de recetas | 4,33/5 |
| Intención de uso cotidiano | 3,00/5 |
| Promedio simple de las cuatro escalas | 76,67/100 |
| Recibieron recetas con IA | 3/3 |
| Recibieron también recetas de respaldo | 2/3 |
| Sin errores reportados en el formulario | 2/3 |
| Problemas al abrir la aplicación | 1/3 |
| Agregar ingredientes y configurar preferencias | 3/3 en cada función |
| Generar recetas, consultar detalle, guardar favoritas, marcar como cocinada y reabrir conservando datos | 2/3 en cada función, según autoinforme |

El promedio no es una puntuación SUS ni una calificación académica. Una participante evaluó CocinaU con asistencia desde el iPhone del responsable; otro participante utilizó Samsung tras un intento fallido en su propio iPhone. Las respuestas son anónimas y no acreditan por sí mismas la instalación independiente ni la ejecución de todos los casos de prueba. Se registraron sugerencias de mayor variedad de platos y claridad visual. La intención de uso moderada se analizará al completar la muestra. Faltan dos evaluaciones para alcanzar la meta de cinco.

### B.3. Incidencias de distribución y limitaciones

| ID | Incidencia | Resultado / acción |
|---|---|---|
| E-A2V-01 | Enlace compartido no carga en algunos teléfonos | Se comprobó que el Snack está guardado y es accesible en navegador sin sesión. Acceso nativo conseguido en algunos dispositivos. |
| E-A2V-02 | Expo Go: «This playground belongs to @sebaszhindon» | Error observado en iPhone externo. Se reintentó sin compartir credenciales; una compañera accedió, pero no se ha confirmado una solución estable. |
| E-A2V-03 | `Identifier 'useEffect6' has already been declared (3155:22)` | Posible código duplicado en una sesión. Se comprobó posteriormente la apertura de la app; no se confirmó la causa ni una corrección definitiva. |
| E-A2V-04 | Carga inicial de aproximadamente cinco minutos en Samsung | Se consiguió abrir y generar recetas. Causa exacta no confirmada. |
| E-A2V-05 | Gemini HTTP 503 | Reintento limitado y recetario local de respaldo implementados previamente. Mitigado, no eliminado. |

No se ha demostrado la disponibilidad permanente con el editor cerrado y la computadora apagada. No compartir credenciales. Antes de la demo, comprobar la conexión y preparar evidencia alternativa de las pruebas exitosas. Las capturas de dispositivos, registros Netlify y resumen de Forms fueron comunicados durante el seguimiento; queda pendiente adjuntarlas al repositorio y comprobar que no expongan información personal ni secretos.

## Pruebas de la app móvil (Jest)
| ID | Área | Qué comprueba | Resultado |
|---|---|---|---|
| Humo | Arranque | La app monta y muestra la despensa | ✅ |
| TM-01 | Persistencia | AsyncStorage guarda y recupera con versión; datos corruptos → estado inicial; fallo de almacenamiento se indica sin romper la app | ✅ (2) |
| TM-02 | Restricciones / respaldo | 21 recetas completas con ilustración; respeta alergias y dieta; sin coincidencias sugiere ingredientes | ✅ (2) |
| TM-03 | Cliente de IA | Espera de 10 s y tope diario; envía la cabecera móvil y solo datos no sensibles; sin servidor → modo demostración identificado; 503, 426, red caída y tiempo agotado → recetario con mensaje | ✅ (5) |
| TM-04 | Despensa y persistencia (UI) | Agregar, duplicados, quitar, conservar al reabrir; botón desactivado con menos de 2 ingredientes | ✅ (2) |
| TM-05 | Navegación | 4 pestañas, Preferencias y regreso | ✅ |
| TM-06 | Preferencias | No guarda sin utensilios; aviso de no garantía con alergias | ✅ |
| TM-07 | Modo demostración | Recetas de ejemplo con aviso «Modo demostración» | ✅ |
| TM-08 | Detalle, favoritas, «La cociné» | Tienes/te falta, aviso de cocción, favorita persistente, contador; confirmación al quitar; receta por id | ✅ (3) |
| TM-09 | Borrar datos | Cancelar no borra; confirmar borra todo | ✅ |
| TM-10 | Accesibilidad | Todo control pulsable con rol y nombre; pestañas con estado seleccionado | ✅ |
| TM-11 | IA vía servidor (simulado con `fetch` falso) | «Generadas con IA», cabecera móvil, sin confusión con el modo demostración | ✅ |
| TM-12 | Privacidad | Dieta y alergias no se envían; lo recibido con un alérgeno se descarta en el teléfono | ✅ |
| TM-13 | Errores | IA pausada (503) → recetario con motivo; sin conexión → no llama al servidor | ✅ (2) |
| TM-14 | Consumo de IA | «Ver otras ideas» antes de 10 s no consulta y avisa | ✅ |
| TM-17 | Diseño y duplicados | «02»/«03» en una línea y sin ancho fijo; números de pasos; doble toque en el corazón guarda una vez; doble «Sí» registra una vez; cada aviso se anuncia una vez; recetario dice «no generada por IA» sin repetir el aviso de alergias | ✅ (6) |
| TM-18 | Persistencia y navegación | Ingredientes, preferencias (45 min) y favorita sobreviven a cerrar y abrir; se abren las 6 pantallas y se vuelve de las apiladas | ✅ (2) |
| TM-19 | Recetario v3 | Tiempo total ≥ suma de los pasos; advertencias de seguridad cuando hay huevo, pollo, salchicha, atún o arroz sobrante; ids únicos y ≥ 11 categorías; nunca dice «IA»; opciones veganas y sin utensilios con los filtros activos | ✅ (4) |
| TM-20 | Consejos, sugerencias y coherencia | Consejo con huevo oculto a veganos y alérgicos; ningún consejo visible choca con 13 perfiles de dieta o alergia; consejo y sugerencias de la IA filtrados; cada ingrediente se usa en los pasos y todo lo que nombran los pasos está en los ingredientes; 1 porción | ✅ (4) |
| TM-21 | Detalle | Favorita antigua con consejo de huevo: no se muestra a una persona vegana; sin restricciones sí se muestra | ✅ (2) |
| TM-15 | Reducir movimiento | Con la preferencia, titulares visibles desde el primer fotograma; sin ella, empiezan ocultos para animarse | ✅ (2) |

## Pruebas nuevas del servidor (Vitest)
| ID | Qué comprueba | Resultado |
|---|---|---|
| T-28 | Cliente móvil sin `Origin` aceptado; sin cabecera de cliente → 400; versión antigua → 426; cabecera falsificada sigue limitada | ✅ |
| T-29 | CORS solo para orígenes permitidos, preflight 204, origen ajeno 403 | ✅ |
| T-30 | `servidor/compartido` idéntico a `movil/src/compartido` | ✅ |
| T-31 | `snack/`: solo 5 archivos; `config.js`/`imagenes.js` idénticos a `movil/`; `App.js` igual al que genera el código actual; `package.json` con las versiones de Snack SDK 58 y sin react-native-svg, react-native-screens, react-navigation ni metro-runtime; todo import declarado | ✅ (5) |

## Tamaños (render web, no nativo)
iPhone SE (375), iPhone 15 (393), iPhone 15 Pro Max (430), Android 360 y caso extremo 320 px · pantallas: despensa vacía y con datos, generando, sugerencias, detalle, preferencias, favoritas y ajustes. Los textos largos se ajustan sin cortar; el botón principal queda sobre la barra de pestañas.

## Manuales pendientes (detalle de cómo completarlas)

Los resultados ya observados están en la sección B. Esta tabla recoge únicamente comprobaciones aún pendientes o parciales.

| ID | Comprobación restante | Cómo |
|---|---|---|
| MM-02 | Teclado, gestos y áreas seguras en ambos sistemas | Escribir ingredientes, abrir/cerrar teclado, recorrer pantallas y volver con gesto. |
| MM-03 | Persistencia de preferencias, favoritas y registros; reapertura independiente | Guardar datos, cerrar Expo Go y el editor, reabrir y contrastar cada dato. |
| MM-04 | VoiceOver / TalkBack | Activar lector de pantalla y comprobar anuncios, etiquetas y navegación. |
| MM-05 | Acceso y reapertura estable en iPhone de terceros | Probar desde otra cuenta, sin compartir credenciales; registrar mensajes y resultado exactos. |
| MM-08 | Filtros de consejos y sugerencias en dispositivo físico | Probar restricciones ficticias, comprobar consejos y sugerencias; no utilizar la prueba como garantía de seguridad alimentaria. |
| M-01 | Completar registro individual de 20 consultas reales | Registrar despensa, resultado, origen, tiempo y revisión, respetando las cuotas. |
| RG-01 | Revisión gastronómica humana | Revisar y anotar decisiones en `docs/avance-2/revision-gastronomica-recetario.md`. |
| PC-01 | Completar cinco evaluaciones | Recibir dos formularios adicionales, distinguir pruebas asistidas e independientes y consolidar resultados. |

## Defectos encontrados en la migración
| ID | Defecto | Corrección | Estado |
|---|---|---|---|
| E-A2M-01 | El temporizador del aviso flotante seguía activo al desmontar la app | Limpieza al desmontar | Corregido; TM-04 a TM-10 en verde |
| E-A2M-02 | Errores del agente al escribir pruebas con la API asíncrona de Testing Library 14 (render/unmount sin `await`, `expect` con dos argumentos, `findAll` inexistente) | Pruebas reescritas | Corregido |
| E-A2M-03 | La exportación web fallaba con un favicon SVG | Favicon PNG | Corregido |
| E-A2M-04 | Contorno de foco del navegador visible en los campos de texto en la vista web | `outlineStyle: 'none'` solo en web (el foco sigue indicado por el borde) | Corregido |

## Errores reales al importar en Expo Snack (informados por el equipo el 2026-12-10)
| ID | Error (equipo) | Corrección | Comprobación del agente |
|---|---|---|---|
| E-A2S-01 | Las fuentes importadas por subruta (`@expo-google-fonts/*/600SemiBold`) no se resolvían | Importación desde el paquete principal | 27/27 Jest; exportación web correcta |
| E-A2S-02 | `react-native-svg` 15.16.0 y 15.16.1 con errores de resolución | Dependencia eliminada; imágenes PNG embebidas generadas desde los dibujos originales | Revisión visual de las capturas (iguales a las anteriores); T-31 |
| E-A2S-03 | `@expo/metro-runtime` con errores de resolución | Fuera de `snack/package.json` (solo se usa para la web local) | T-31 |
| E-A2S-04 | `react-native-screens` con errores de resolución | Navegación propia sin React Navigation | TM-05 a TM-09 y TM-16 en verde; recorrido web |
| E-A2S-05 | Archivos duplicados al importar 33 archivos a mano | `snack/` de 5 archivos en la raíz | T-31 |
| E-A2S-06 | (agente) `snack/package.json` declaraba expo ^58.1.2 y react-native 0.88.2, distintos de los de Snack (~58.0.26 / 0.88.1) | Versiones tomadas del paquete snack-content y del bundledNativeModules de expo@58.0.26 | T-31 |
| E-A2S-07 | (agente) En la vista web, la pantalla de debajo seguía siendo accesible y bloqueaba los clics; además, la pantalla apilada ensanchaba la página durante la transición | `aria-hidden` en lo que queda debajo y `overflow: hidden` en la raíz | 40/40 capturas de tamaños |

## Servidor: integración con Gemini (T-32, solo simuladas)
14 pruebas con **fetch simulado**: formato REST (`responseJsonSchema`, `responseFormat` con `APPLICATION_JSON`, sin esquema), sin `temperature`, `thinkingLevel` MINIMAL, 1 reintento solo ante 5xx/red, sin reintentar 400/403/404/429, reintento bloqueado por cupo global o por falta de tiempo, respuesta cortada por MAX_TOKENS, registros sin la clave, ingredientes ni IP, y la herramienta de diagnóstico. **Ninguna llamó a Google.**

## Defectos del cierre (2026-12-10)
Ver Registro 11 de la bitácora: E-A2F-01 (números partidos en iPhone, informado por el equipo) a E-A2F-09.

## Seguimiento del cierre (2026-12-11)
Ver Registro 13 de `docs/bitacora-ia.md` para incidencias de Expo Go, resultados reales de Gemini y evaluación preliminar. No se modificó el código ni se ejecutaron nuevamente las pruebas automatizadas al actualizar este documento.

## Validación complementaria en iPhone (2026-12-11)

Se realizó una prueba real mediante una grabación de pantalla de 2 minutos y 52 segundos, utilizando CocinaU v0.3.0 en Expo Go.

| Prueba | Resultado |
|---|---|
| Apertura y navegación | Correcto |
| Agregar y eliminar ingredientes | Correcto |
| Generación de recetas identificadas como IA | Correcto: tres tandas observadas |
| Generación de otras ideas | Correcto |
| Consulta de ingredientes y preparación | Correcto |
| Advertencias de seguridad alimentaria | Visibles |
| Guardado de favoritas | Correcto |
| Registro de recetas cocinadas | Correcto |
| Modificación de preferencias | Correcto |
| Acceso a política de privacidad | Correcto |
| MM-02: diseño y teclado | Correcto en el recorrido observado |
| MM-03: persistencia de despensa | Correcto: 7 ingredientes conservados |
| MM-03: persistencia de favoritas | Correcto: 2 favoritas conservadas |
| MM-03: persistencia de preferencias | Resumen conservado al reabrir |
| Restricciones alimentarias | Maní y soya seleccionados y conservados |
| Estabilidad durante el recorrido | Sin errores bloqueantes observados |

### Evidencias

Se incorporaron 20 capturas extraídas de la grabación original, numeradas del 10 al 29, junto con un informe de validación en:

`docs/evidencias/avance-2-movil/pruebas-reales/`

### Conclusiones

La prueba confirma el funcionamiento del flujo principal de CocinaU en un dispositivo iPhone real, incluyendo la persistencia de datos después de salir y reabrir Expo Go.

Los resultados complementan y actualizan los estados anteriores de MM-02, MM-03 y MM-06.

### Limitaciones y pruebas pendientes

- Filtro específico de dieta vegana.
- Filtro específico de alergia al pescado.
- Funcionamiento sin conexión en dispositivo físico.
- Accesibilidad mediante VoiceOver y TalkBack.
- Distribución independiente con la computadora apagada.
- Revisión gastronómica humana del recetario.
- Confirmación de rotación de la clave API.
- Completar las cinco evaluaciones de usuarios.
- Completar la meta interna de 20 consultas reales.

Las recetas mostradas como generadas con IA no se contrastaron individualmente con los registros del servidor durante esta grabación.

Esta validación no representa una nueva evaluación externa ni modifica el número de testers registrados.

No se modificó el código de la aplicación ni se ejecutaron nuevamente las pruebas automatizadas.

## Cierre de la prueba cerrada — Avance 2

**Fecha de cierre:** 2026-12-11.
**Aplicación:** CocinaU v0.3.0.
**Skill:** app-builder v1.2.3.
**Participantes:** 3 evaluaciones reales.

### Alcance

El profesor autorizó una prueba cerrada de entre
tres y cinco participantes mediante Expo Go.

Aunque la meta inicial del equipo era alcanzar
cinco evaluaciones, se decidió cerrar esta etapa
con tres respuestas auténticas.

Dos participantes realizaron pruebas en dispositivos
externos y una participante realizó una evaluación
asistida desde el dispositivo del responsable.

### Resultados definitivos

| Indicador | Resultado |
|---|---|
| Participantes | 3 |
| Dispositivos declarados | 2 iPhone y 1 Android |
| Facilidad de uso | 4,00/5 |
| Diseño visual | 4,00/5 |
| Utilidad de las recetas | 4,33/5 |
| Intención de uso cotidiano | 3,00/5 |
| Promedio general de las cuatro escalas | 76,67/100 |
| Participantes que recibieron recetas con IA | 3/3 |
| Participantes que recibieron recetas locales | 2/3 |
| Participantes sin errores reportados | 2/3 |
| Participantes con problemas de apertura | 1/3 |

### Interpretación

La utilidad de las recetas fue el indicador mejor
valorado, seguido de la facilidad de uso y el diseño.

La intención de uso cotidiano obtuvo una valoración
moderada, lo que representa una oportunidad de mejora.

Los participantes aportaron observaciones relacionadas
con la variedad de recetas y la claridad visual.

### Propuestas para el Avance 3

- Mejorar la estabilidad del acceso mediante Expo Go.
- Evaluar la ampliación de la variedad de recetas.
- Revisar la claridad visual de las pantallas.
- Investigar qué funcionalidades aumentarían la
  intención de uso frecuente.
- Completar las comprobaciones complementarias de
  accesibilidad y restricciones alimentarias.
- Verificar la portabilidad de la skill mediante
  su utilización por otro equipo.

### Limitaciones

La muestra es pequeña y no representa estadísticamente
a toda la población universitaria.

Una evaluación fue asistida, por lo que no se
acreditan tres instalaciones independientes.

Los resultados corresponden a una evaluación
exploratoria del producto y no constituyen una
puntuación SUS ni una calificación académica.

### Cierre

Se cierra la recolección de respuestas del Avance 2
con tres evaluaciones reales, dentro del rango
autorizado por el profesor según lo comunicado
por el equipo.

Este cierre sustituye las referencias anteriores
a dos evaluaciones adicionales pendientes.

Las pruebas técnicas del responsable se mantienen
separadas de las evaluaciones de los participantes.

La rotación de la clave API de producción también
queda completada y documentada en el Registro 14
de la bitácora de IA.

No se modificó el código de la aplicación.
