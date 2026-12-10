# CocinaU — Pruebas de la app móvil (React Native/Expo, Avance 2)

Última ejecución: 2026-12-10 (hora de Ecuador) · Node 22 · expo 58.1.2 / react-native 0.88.2 en `movil/` · Snack: expo ~58.0.26 / react-native 0.88.1. Evidencias en `docs/evidencias/avance-2-movil/`.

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

## B. Pruebas REALES pendientes (las ejecuta el equipo; no inventar resultados)
| ID | Prueba | Estado |
|---|---|---|
| MM-00 | Snack SDK 58 carga la versión actual (web y My Device) | El equipo informó que la versión anterior funcionaba en iPhone con Expo Go · **versión de cierre: pendiente** |
| MM-01 | Abrir en iPhone con Expo Go | Informado por el equipo (versión anterior) · *(completar con la versión de cierre)* |
| MM-02 | Áreas seguras, teclado, gestos; **«02»/«03» en una línea** (E-A2F-01) | *(completar)* |
| MM-03 | Persistencia real: cerrar Expo Go y reabrir (despensa, preferencias, favoritas) | *(completar)* |
| MM-04 | VoiceOver / TalkBack: cada aviso se oye una sola vez | *(completar)* |
| MM-05 | iPhone con otra cuenta de Expo abre el Snack | *(completar)* |
| MM-06 | Generación real con Gemini desde el teléfono | **Sin registro de éxito.** Último dato del equipo: 503 por alta demanda, confirmado por Google · *(completar)* |
| M-01 | 20 consultas reales revisadas por una persona | *(completar)* |
| RG-01 | **Revisión gastronómica humana del recetario v3.1** (`docs/avance-2/revision-gastronomica-recetario.md` u hoja de Claude) | *(completar: decisión por receta)* |
| PC-01 | Prueba cerrada con testers (meta: 5) | **Sin resultados.** *(completar solo con datos reales)* |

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

## Manuales pendientes (detalle de cómo hacerlas)
| ID | Prueba | Cómo | Resultado |
|---|---|---|---|
| MM-00 | **Importar `snack/` en Snack SDK 58 y que cargue** (web y My Device) sin errores de dependencias | `docs/avance-2/movil/importar-en-snack.md` | *(completar con el resultado y el mensaje exacto)* |
| MM-01 | Abrir en iPhone con Expo Go (SDK compatible) | `docs/avance-2/movil/abrir-en-iphone.md` | *(completar)* |
| MM-02 | Áreas seguras, teclado y gestos en iPhone con isla dinámica y en un Android | Escribir ingredientes, abrir/cerrar teclado, volver con gesto | *(completar)* |
| MM-03 | Persistencia real: cerrar Expo Go por completo y reabrir | Despensa y favoritas siguen | *(completar)* |
| MM-04 | VoiceOver (iPhone) / TalkBack (Android) en el flujo principal | Activar en Ajustes de accesibilidad | *(completar)* |
| MM-05 | **iPhone con OTRA cuenta de Expo** abre el Snack del equipo | Camino A; si falla, camino B (copia propia) | *(completar con el mensaje exacto)* |
| MM-06 | IA real desde el teléfono tras desplegar Netlify | Recetas con «Generadas con IA» | *(completar)* |
| M-01 | 20 consultas reales revisadas por una persona | Ver guía de despliegue | *(completar)* |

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
