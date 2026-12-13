# Pruebas del Avance 3 — CocinaU v0.4.0

**Fecha de ejecución:** 2026-12-13 (zona America/Guayaquil) · **Quién:** agente de IA, en un entorno Linux en la nube con Node v22 · **Lo que NO es:** una prueba en teléfono. Todas las pruebas físicas de v0.4.0 están en la sección B, **pendientes**.

## A. Pruebas automatizadas (ejecutadas)
| # | Verificación pedida | Cómo se comprobó | Resultado | Evidencia (`docs/evidencias/avance-3/`) |
|---|---|---|---|---|
| A1 | Se mantienen las funciones | Suite Jest completa de la app: 6 pantallas, flujo principal, favoritas, registros, preferencias, IA (TM-01…TM-24) | **55/55** | `jest-movil.txt` |
| A2 | La persistencia sigue funcionando | TM-01 y TM-04 (almacenamiento y persistencia de la despensa), TM-08 (favoritas y «La cociné») y TM-23: datos guardados por v0.3.0 (despensa, preferencias, favoritas, incluida una receta retirada, registros y contador) cargan sin pérdida; la versión del almacén no cambia | Aprobada | `jest-movil.txt` |
| A3 | No hay claves | Búsqueda de patrones de claves de Google (`AIza…`), `GEMINI_API_KEY=` con valor y claves privadas en `movil/src`, `movil/App.js`, `movil/app.json`, `snack/`, `herramientas/`, `skill/` y `docs/avance-3`; TM-24 revisa `snack/config.js` | **0 hallazgos** | `secretos.txt`, `jest-movil.txt` |
| A4 | Los filtros alimentarios funcionan | TM-12 (dieta y alergias no salen del teléfono; respuesta con maní descartada), TM-19 y TM-20 (recetas y consejos compatibles en 13 perfiles de dieta y alergias, incluidas las 6 recetas nuevas) | Aprobada | `jest-movil.txt` |
| A5 | El recetario es coherente | TM-02 (27 recetas válidas), TM-20 (cada ingrediente aparece en los pasos), TM-22 (utensilios ↔ pasos, temperaturas en las recetas de pollo, huevo y sobras, variedad mínima) | Aprobada. **No sustituye la revisión gastronómica humana** | `jest-movil.txt`, `../../avance-3/revision-gastronomica-recetario-v4.md` |
| A6 | Snack es compatible con SDK 58 | Las mismas pruebas sobre el archivo único `snack/App.js` (26/26); `expo install --check` sobre `movil/` (sin conexión, contra la tabla de versiones del SDK 58 instalada); TM-24 (sin duplicados, marca final, huella) | **26/26**, dependencias al día | `jest-snack.txt`, `expo-install-check.txt` |
| A7 | No hay regresiones | Servidor idéntico al commit d8b5d6c (diff vacío) y su suite completa con Gemini **simulado**; el servidor acepta `movil/0.4.0` y `movil/0.3.0` y rechaza `0.2.9` con HTTP 426 | **59/59** | `servidor-sin-cambios.txt`, `vitest-servidor.txt`, `compatibilidad-servidor-v040.txt` |
| A8 | Tamaños de pantalla | Render web (react-native-web) a 5 tamaños × 8 vistas, sin desborde horizontal ni textos cortados detectables | **40/40** (no es un dispositivo) | `tamanos/informe.json` |
| A9 | Límites comunicados | TM-23 y cálculo con TZ=America/Guayaquil: el tope del teléfono se renueva a las 00:00 locales; el límite global del servidor, a las 19:00 de Ecuador (medianoche UTC). Render web con un **servidor simulado** local (no producción) | Aprobada | `zona-horaria-limites.txt`, `capturas-web/01…05` |
| A10 | Scripts de la skill | Casos positivos y negativos de `check_dependencies.py`, `evidence_manifest.py` y `check_skill.py`; 0 términos del caso CocinaU en la skill | Aprobada | `autoprueba-scripts-skill.txt` |

Total: **140/140 ejecuciones aprobadas** (55 + 26 + 59). La app y Snack comparten casos, por lo que no son 140 casos independientes.

## B. Pruebas físicas y humanas (pendientes)
| # | Comprobación | Quién | Resultado |
|---|---|---|---|
| B1 | Abrir v0.4.0 en un iPhone con Expo Go; Ajustes muestra v0.4.0 | Equipo | *(completar)* |
| B2 | Abrir v0.4.0 en un Android; anotar el tiempo de la primera carga | Equipo | *(completar)* |
| B3 | Contraste y legibilidad del texto gris y de las notas en el teléfono | Equipo | *(completar)* |
| B4 | «Te quedan N consultas…» disminuye tras pedir recetas con IA | Equipo | *(completar)* |
| B5 | Datos de v0.3.0 conservados al actualizar en el mismo teléfono | Equipo | *(completar)* |
| B6 | Perfil vegano + alergia a maní: ninguna receta ni consejo incompatible | Equipo | *(completar)* |
| B7 | Modo avión: el recetario local aparece con un aviso claro | Equipo | *(completar)* |
| B8 | VoiceOver (iPhone) y TalkBack (Android): lectura de botones y avisos | Equipo | *(completar)* |
| B9 | Apertura desde un iPhone de terceros con el editor de Snack cerrado | Equipo + tercero | *(completar)* |
| B10 | Revisión gastronómica humana de las 27 recetas | Persona con criterio culinario | *(completar)* |
| B11 | Reinicio real del tope diario tras la medianoche | Equipo | *(completar)* |

No se ejecutó ninguna prueba en dispositivos en el Avance 3; no se presentan resultados de la sección B.
