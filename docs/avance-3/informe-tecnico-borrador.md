# CocinaU y el skill app-builder: desarrollo asistido por IA de una aplicación móvil con recomendaciones inteligentes

**Borrador del informe técnico (Avance 3)** · Sistemas Inteligentes · Universidad Espíritu Santo (UEES)
**Autores:** Sebastián Zhindon y Francisco Pazmiño · **Versión del borrador:** 13 de diciembre de 2026
**Extensión prevista:** 8 a 12 páginas (a 11–12 pt). Las secciones marcadas *(completar)* las redacta el equipo.

> **Convención de datos:** **[M]** medido (con fuente y fecha) · **[E]** estimado (con método) · **[NR]** no registrado. Este borrador no contiene tiempos históricos, costos ni pruebas físicas inventados.

---

## Resumen (≈ 0,5 páginas)
CocinaU es una aplicación móvil que propone recetas sencillas para estudiantes universitarios que viven solos, a partir de los ingredientes que tienen en casa. Se desarrolló con un agente de IA guiado por **app-builder**, un skill propio que organiza el trabajo en seis etapas con criterios de aceptación y evidencias. La app (React Native + Expo SDK 58) genera recetas con Gemini a través de un servidor HTTPS en Netlify que protege la clave y limita el consumo. Cuando la IA no está disponible, ofrece un recetario local identificado como contenido del equipo. Las alergias y la dieta no salen del teléfono. En una prueba cerrada con **3 participantes [M]**, la utilidad de las recetas obtuvo **4,33/5 [M]** y la intención de uso cotidiano **3,00/5 [M]**. La versión 0.4.0 responde a esos hallazgos (más variedad, claridad visual, comunicación de límites) y el skill evolucionó a la **v2.0** para que otros equipos puedan reutilizarlo. Quedan pendientes la verificación en dispositivos de v0.4.0, la revisión gastronómica humana y la prueba de portabilidad con un equipo externo.

## 1. Introducción y problema (≈ 1 página)
- **Problema:** estudiantes que viven solos y no saben qué cocinar con lo que tienen; desperdicio de alimentos y gasto. Hipótesis del caso de negocio (Avance 1), **pendientes de validar con entrevistas**.
- **Objetivo académico:** construir conocimiento reutilizable (el skill) y demostrarlo con un caso (CocinaU).
- **Alcance:** app sin registro, 6 pantallas, 10 historias de usuario, IA con alternativa local, costo adicional objetivo de $0.
- *(completar: contexto local en Guayaquil y referencias bibliográficas)*

## 2. Metodología: el skill app-builder (≈ 1–1,5 páginas)
- **Seis etapas** con puertas de calidad: descubrimiento, requisitos, diseño, construcción, pruebas y distribución (tabla en `skill/app-builder/SKILL.md`).
- **Principios:** evidencia antes que afirmaciones; datos medidos, estimados y no registrados separados; credenciales fuera del cliente; aprobación humana para gastos y publicación; verificación fechada de plataformas.
- **Evolución [M]** (`skill/app-builder/CHANGELOG.md`): v1.0 (Avance 1) → v1.1 (verificación de servicios, controles de cuota) → v1.2 (móvil) → v1.2.1 (editores en línea) → v1.2.2 (dispositivos reales) → v1.2.3 (filtros sobre recomendaciones) → **v2.0** (reutilización por otros equipos).
- **Uso de IA en el desarrollo [M]:** bitácora con 15 registros (`docs/bitacora-ia.md`), con prompts, resultados, errores del agente y correcciones. Agentes utilizados: Claude y ChatGPT (Registro 13).
- Tiempo invertido por el equipo: **[NR]** *(completar si se registró)*.

## 3. Requisitos y diseño (≈ 1–1,5 páginas)
- **10 historias de usuario [M]** con criterios Dado/Cuando/Entonces (`docs/requisitos.md`) y requisitos técnicos móviles RTM-01…11.
- **Arquitectura v3:** cliente React Native → `/api/sugerir` (Netlify Functions) → Gemini. Tabla de flujo de datos: la dieta y las alergias se quedan en el teléfono; al servidor solo llegan los ingredientes permitidos y las preferencias de cocina.
- **Decisión de plataforma:** de PWA (Avance 2, primera versión) a React Native, porque el profesor indicó que una PWA no cumplía el propósito de app móvil. La PWA se conserva como evidencia histórica.
- **Identidad visual:** paleta propia, Fraunces y Manrope, 13 ilustraciones originales. Contraste del texto secundario de 6,9:1 sobre crema en v0.4.0 **[M]** (cálculo WCAG).
- *(completar: figura de la arquitectura y del mapa de pantallas)*

## 4. Implementación (≈ 1,5 páginas)
- **Stack [M]:** Expo SDK 58 (en Snack: expo ~58.0.26, react-native 0.88.1), AsyncStorage, navegación propia sin react-navigation (react-native-screens no se resolvía en Snack), imágenes PNG embebidas en lugar de react-native-svg.
- **Función inteligente:** Gemini 3.5 Flash-Lite con salida JSON validada, 3 recetas por solicitud, razonamiento MINIMAL, un reintento solo ante 5xx o red dentro de 22 s, y límites por IP y globales con escritura condicional. La versión mínima del cliente se controla con una cabecera, que no es una medida de seguridad.
- **Seguridad:** clave solo en Netlify; rotación preventiva el 11-dic con revocación de la anterior **[M]** (Registro 14). Secretos detectados en el código: 0 **[M]**.
- **Persistencia:** una clave versionada; v0.4.0 carga los datos de v0.3.0 sin pérdida (prueba TM-23).
- **Tamaño del código [M]** (`docs/evidencias/avance-3/metricas-codigo.txt`, `wc -l`): app 2061 líneas en 22 archivos; lógica compartida 589; servidor 502; pruebas 699 + 438; recetario de 27 recetas.

## 5. Pruebas y calidad (≈ 1,5–2 páginas)
| Tipo | Resultado | Fuente |
|---|---|---|
| Automatizadas de la app v0.4.0 (Jest) | **55/55 [M]** | `evidencias/avance-3/jest-movil.txt` (13-dic) |
| Las mismas sobre el archivo de Snack | **26/26 [M]** | `jest-snack.txt` |
| Servidor (Vitest, Gemini **simulado**) | **59/59 [M]** | `vitest-servidor.txt` |
| Render web, 5 tamaños × 8 pantallas | **40/40 sin desborde [M]** (no es un dispositivo) | `tamanos/` |
| Gemini real (11-dic) | 4 solicitudes HTTP 200, media de 3301 ms; una se recuperó tras un 503; 1584 tokens de entrada y 1829 de salida **[M]** | Registro 14 |
| Gemini real (10-dic) | HTTP 200 en 2421 ms y 7131 ms; también se observaron 503 **[M]** | Registro 13 |
| Dispositivos (v0.3.0) | iPhone y Android: flujo principal, IA, favoritas, preferencias y persistencia tras reabrir en iPhone **[M]** | `pruebas-reales/` |
| Dispositivos (v0.4.0) | **Pendiente** | — |

- **Defectos:** errores del agente y de la plataforma documentados con su corrección (E-A2…, E-A3…) en la bitácora; gravedad de 1 a 4.
- **Contenido:** pruebas de coherencia del recetario (ingredientes, utensilios, tiempos) y de compatibilidad de consejos con 13 perfiles. **No sustituyen la revisión gastronómica humana, que está pendiente.**

## 6. Prueba con usuarios (≈ 1 página)
Resumen de `docs/avance-3/informe-prueba-cerrada.md`: n = 3 (2 iPhone, 1 Android, 1 asistida); facilidad 4,00; diseño 4,00; utilidad 4,33; intención de uso cotidiano 3,00; promedio 76,67/100 (no es SUS). Hallazgos: variedad, claridad visual y acceso por Expo Go. Correcciones en v0.4.0 y verificación pendiente en dispositivos. *(completar: citas textuales de los participantes, solo si el formulario las tiene y con su permiso)*

## 7. Evolución y reutilización del skill (≈ 1 página)
- Aprendizajes incorporados a la v2.0: validación previa de plataformas y dependencias, gestión de credenciales y rotación, control de consumo de IA por capas, distribución y pruebas con usuarios, persistencia entre versiones, evidencias con huellas SHA-256 y criterios de aceptación.
- **Scripts reutilizables [M]:** 5, solo con la biblioteca estándar; autoprueba con casos positivos y negativos en `evidencias/avance-3/autoprueba-scripts-skill.txt`.
- **Portabilidad:** paquete y protocolo preparados (`docs/avance-3/portabilidad/`). **La prueba con un equipo externo está pendiente**; no se presentan resultados.

## 8. Discusión y limitaciones (≈ 0,5–1 página)
- Muestra pequeña y una evaluación asistida; hipótesis de negocio sin entrevistas.
- Distribución por Expo Go intermitente en algunos iPhone; la aceptación como «publicación» depende del profesor.
- Disponibilidad variable del proveedor de IA (503 por alta demanda).
- Filtros alimentarios preventivos, sin garantía; recetario sin validación culinaria.
- Pruebas de accesibilidad con VoiceOver y TalkBack pendientes.

## 9. Conclusiones (≈ 0,5 páginas)
*(completar tras la presentación del 16 de diciembre)*

## Referencias y anexos
- Repositorio: https://github.com/sebastianzhindon/cocinau-app-builder (rama `avance-3`).
- USDA FSIS, Safe Minimum Internal Temperature Chart (consultado el 2026-12-13).
- Ayuda de Google Play Console: ficha de Play Store, ícono y gráfico destacado (consultada el 2026-12-13).
- Anexos: bitácora, informe de la prueba cerrada, ficha de publicación, evidencias.
