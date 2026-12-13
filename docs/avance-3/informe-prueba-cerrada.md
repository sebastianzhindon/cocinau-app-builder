# Informe de la prueba cerrada — CocinaU

**Versión probada:** v0.3.0 (React Native + Expo SDK 58), recetario v3.1 · **Periodo:** 10 y 11 de diciembre de 2026 (corte: 11-dic) · **Modalidad:** Expo Snack + Expo Go · **Autorización:** el profesor autorizó entre 3 y 5 participantes mediante Expo Go para el Avance 2, según lo comunicado por el equipo.
**Versión con correcciones:** v0.4.0 (Avance 3, 13 de diciembre de 2026).
**Fuentes:** formulario de Google Forms (respuestas consolidadas por el equipo), Registro 13 de la bitácora y capturas de `docs/evidencias/avance-2-movil/pruebas-reales/`.

## 1. Muestra
| Indicador | Valor |
|---|---|
| Participantes | **3** (meta interna inicial: 5) |
| Plataformas | 2 iPhone y 1 Android |
| Evaluaciones asistidas | 1 (desde el iPhone del responsable). No se acreditan 3 instalaciones independientes |
| Consentimiento | Los 3 confirmaron ser mayores de edad y participar voluntariamente |

**Limitaciones:** muestra muy pequeña y de conveniencia, con una evaluación asistida. Los resultados son **exploratorios** y no representan a la población universitaria.

## 2. Métricas (tal como se recogieron)
| Indicador | Escala | Resultado |
|---|---|---|
| Facilidad de uso | 1–5 | 4,00 |
| Diseño visual | 1–5 | 4,00 |
| Utilidad de las recetas | 1–5 | 4,33 |
| Intención de uso cotidiano | 1–5 | 3,00 |
| Promedio de las cuatro escalas | 0–100 | 76,67 |
| Recibieron recetas con IA | — | 3/3 |
| Recibieron también recetas locales | — | 2/3 |
| No reportaron errores | — | 2/3 |
| Reportaron problemas de apertura | — | 1/3 |

*Fórmula del promedio:* (4,00 + 4,00 + 4,33 + 3,00) / 4 = 3,83 sobre 5, que equivale a 76,67/100. **No es una puntuación SUS**, ni una nota académica.

## 3. Hallazgos, gravedad y correcciones
Gravedad según `skill/app-builder/references/quality.md`: 4 crítico · 3 alto · 2 medio · 1 bajo.

| ID | Hallazgo (fuente) | Tipo | Gravedad | Corrección | Verificación | Versión |
|---|---|---|---|---|---|---|
| PC-01 | Pidieron **más variedad de platos** (observaciones del formulario) | Contenido | 2 | Recetario v4.0: de 21 a **27** recetas (fréjol guisado, ensalada de garbanzo, tallarín con verduras, mote pillo, llapingachos y batido de guineo); más opciones sin productos animales, sin cocción y con licuadora | Automática: TM-02, TM-19 a TM-22 en verde. **Humana: revisión gastronómica pendiente** de las 27 recetas | v0.4.0 |
| PC-02 | Sugerencias sobre **claridad visual y colores** (observaciones) | App (interfaz) | 2 | Texto secundario más oscuro (contraste 5,4:1 → **6,9:1** sobre el fondo crema), nota de 13 a 13,5 px, un solo aviso rosado para «IA + alergias» (antes eran dos cajas seguidas) y una sola tarjeta de seguridad con viñetas (antes, una por advertencia). Se conservan la identidad, los colores de marca y las pantallas | Automática: 40/40 capturas de tamaños sin desborde (render web), TM-17 y TM-21. **Dispositivo: pendiente** | v0.4.0 |
| PC-03 | **Problemas de apertura** con Expo Go en 1 de 3 participantes; errores de propiedad o conexión en otros iPhone (E-A2V-01, 02) | Distribución (plataforma) | 3 | No se corrige con código: guía de distribución alternativa con pasos y plan B (`distribucion-expo-go.md`) | **Pendiente:** apertura desde un iPhone de terceros con el editor cerrado | Documentación del Avance 3 |
| PC-04 | Error «useEffect6 declarado dos veces» en una sesión de Snack (E-A2V-03) | Distribución (editor) | 3 | El archivo generado no tenía duplicados; causa probable: contenido pegado dos veces. `App.js` ahora termina con una **marca final** y el generador **rechaza importaciones duplicadas** | Automática: TM-24. **Snack: pendiente** | v0.4.0 |
| PC-05 | Demora inicial de unos 5 minutos en Android (E-A2V-04) | Distribución | 2 | Sin corrección: **no reproducido**, causa no confirmada | Pendiente | — |
| PC-06 | **Intención de uso cotidiano** moderada (3,00/5) | Producto | — | No es un defecto. Sin datos para atribuir una causa: no se añaden funciones; queda como hipótesis para entrevistas | — | — |
| PC-07 | Errores HTTP 503 del proveedor de IA (registros del servidor) | Infraestructura | 2 | Mitigado en v0.3.0 con un reintento limitado y el recetario de respaldo; Google confirmó al equipo que se debió a la alta demanda. Sin cambios en el Avance 3 | Real: 4 solicitudes HTTP 200 el 11-dic, una tras un 503 (Registro 14) | v0.3.0 |

### Hallazgo adicional de la revisión técnica (no lo reportaron los participantes)
| ID | Hallazgo | Gravedad | Corrección | Verificación | Versión |
|---|---|---|---|---|---|
| RT-01 | El tope **diario** de consultas del teléfono usaba la fecha UTC: en Ecuador se reiniciaba a las 19:00, no a medianoche. Además, la app no decía cuántas consultas quedaban ni cuándo se renovaban | 2 | Fecha local del teléfono. Aviso «Te quedan N consultas a la IA hoy». El límite diario global del servidor muestra su hora real de restablecimiento (medianoche UTC = 19:00 en Ecuador), porque sus contadores usan la fecha UTC. El límite de Google se comunica como «más tarde», porque su hora no está verificada | Automática: TM-23 y cálculo con TZ=America/Guayaquil (`evidencias/avance-3/zona-horaria-limites.txt`); render web con un servidor **simulado** | v0.4.0 |

## 4. Lo que no se pudo verificar
- Las correcciones de v0.4.0 en un iPhone o un Android reales (apariencia, avisos, contador de consultas).
- El acceso independiente de terceros con el editor de Snack cerrado.
- La revisión gastronómica humana de las 27 recetas.
- Una nueva ronda con participantes: **no se realizó** y no se presentan resultados de ella.

## 5. Decisiones para la siguiente versión
- Mantener Expo Go como modalidad académica, sujeto a que el profesor confirme si sirve para el requisito de publicación final.
- No añadir funciones nuevas hasta verificar v0.4.0 en dispositivos.
- Validar la intención de uso cotidiano con entrevistas antes de cambiar el producto.
