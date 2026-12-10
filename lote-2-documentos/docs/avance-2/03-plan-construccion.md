# Avance 2 · 03 — Plan técnico de construcción

**Estado:** propuesta para revisión. No se ha escrito código de la app. Las duraciones no se estiman; el avance se medirá por incrementos completados y verificados.

## 1. Decisiones técnicas
| Tema | Decisión | Motivo |
|---|---|---|
| Interfaz | React 19 + Vite 8, JavaScript (sin TypeScript) | Stack aprobado en la arquitectura; menos configuración para el equipo |
| Navegación | React Router; rutas `/`, `/preferencias`, `/recetas`, `/receta/:id`, `/favoritas`, `/ajustes` | 6 pantallas con historial y enlaces directos |
| Estilos y movimiento | CSS propio con *tokens* de la guía visual; animaciones solo con CSS (`transform`/`opacity`) y `prefers-reduced-motion` | Sin librerías de animación: menos peso y control total del estilo |
| Fuentes | Fraunces y Manrope alojadas en la app (@fontsource, licencia OFL) | Privacidad (sin peticiones a Google) y uso sin conexión (D-08) |
| Imágenes | Platos ilustrados en SVG propios, según el tipo de receta | No hay banco de fotos; no se presentan imágenes inventadas como reales (D-07) |
| Persistencia | `localStorage` con claves versionadas y migración; modo memoria si no está disponible | Requisito sin cuentas (D-04) |
| PWA | vite-plugin-pwa: manifiesto, ícono y service worker; favoritas y recetario disponibles sin conexión | RNF-05, HU-07, HU-08 |
| Servidor | Una Netlify Function (`sugerir`), redirigida desde `/api/sugerir` | Plan gratuito con uso comercial permitido (D-01) |
| IA | Gemini API vía REST (`fetch`, sin SDK) con salida JSON según un esquema; modelo en `GEMINI_MODEL` | Sin dependencias extra; el modelo se cambia sin tocar código (D-03) |
| Desarrollo local | Un *middleware* de Vite monta `/api/sugerir` con el mismo manejador; `IA_MODO=simulado` devuelve recetas de prueba | No requiere Netlify CLI; pruebas deterministas sin gastar cuota |
| Pruebas | Vitest + Testing Library (unitarias y de componentes) y Playwright (E2E) | Integración natural con Vite |
| Opiniones de testers | Enlace a un formulario externo gratuito creado por el equipo | Sin analítica ni rastreo (D-11) |

## 2. Estructura prevista
```
app/
├── index.html · package.json · vite.config.js · .env.example
├── public/               íconos, privacidad/index.html (URL pública)
├── src/
│   ├── main.jsx · App.jsx (rutas y barra de pestañas)
│   ├── pantallas/        Despensa, Preferencias, Sugerencias (incluye «Generando»), Detalle, Favoritas, Ajustes
│   ├── componentes/      Boton, Campo, Chip, FilaReceta, RecetaDestacada, Aviso, PlatoIlustrado, Toast…
│   ├── lib/              almacen.js, despensa.js, preferencias.js, favoritas.js, clienteIA.js, recetario.js
│   ├── estilos/          tokens.css, base.css, movimiento.css
│   └── datos/            recetario.json (borrador del agente, revisado por el equipo)
├── compartido/           validacion.js, filtros.js, alergenos.json (los usan el cliente y la función)
├── netlify/functions/sugerir.mjs
└── pruebas/              unitarias/, componentes/, e2e/
netlify.toml              (base = "app", redirección /api/sugerir)
```

## 3. Incrementos
Cada incremento termina con: pruebas en verde, `npm run build` sin errores, captura o evidencia guardada en `docs/evidencias/avance-2/`, y una entrada en la bitácora (incluidos los errores del agente que aparezcan).

| Inc. | Contenido | HU / RNF | Criterios de aceptación (resumen) | Pruebas |
|---|---|---|---|---|
| **0** | Skill v1.1 (`02-mejoras-skill.md`); estructura de `app/`; *tokens* y fuentes; pestañas y rutas vacías; `.env.example`; `netlify.toml`; ajustes de requisitos (D-01, D-02) en la documentación | RNF-02, RNF-07 | `npm run dev`, `npm test` y `npm run build` funcionan; `check_secrets.py` sin hallazgos; el skill no contiene datos de CocinaU | T-24 (base) |
| **1** | P1 Mi despensa: agregar, quitar, sugerencias comunes, mensajes, microinteracciones; almacenamiento persistente | HU-01, HU-02 | Criterios de HU-01 y HU-02 (duplicados, vacío, límites, recarga, modo privado) | T-01, T-02, T-03, T-14, T-20 |
| **2** | P2 Preferencias: tiempo, dificultad, presupuesto, utensilios, dieta, alergias (chips y texto) con aviso de no garantía; resumen en P1 | HU-03, HU-04 (UI) | Valores predeterminados; no guarda sin utensilios; el aviso aparece si hay alergias | T-04, T-15 |
| **3** | Función inteligente: `sugerir` (validación de entrada, prompt con restricciones, Gemini con esquema JSON, validación de salida, filtros de alérgenos, dieta, tiempo y utensilios, corte a 8 s, límite por IP); cliente con antirrebote de 10 s, tope de 20 al día y corte a 10 s; pantallas «Generando» y P3 Sugerencias | HU-04, HU-05, RNF-01, RNF-03, RNF-06 | 3 recetas válidas con ≥ 2 ingredientes; error con < 2; sin resultados → sugerencias de ingredientes; las recetas que nombran un alérgeno se descartan; la clave nunca llega al cliente | T-05 a T-11, T-19 |
| **4** | Recetario de respaldo (~20 recetas) y manejo de errores: cuota agotada, IA caída, tiempo agotado, JSON inválido, sin conexión | HU-08 | Mensajes de HU-08; respaldo en ≤ 3 s sin red; nunca texto roto | T-12, T-21, T-22 |
| **5** | P4 Detalle (plato ilustrado, «lo tienes / te falta», etiqueta de IA o recetario, aviso de cocción), favoritas con animación y P5, «La cociné» y contador | HU-06, HU-07, HU-09 | Criterios de HU-06, HU-07 y HU-09; favoritas disponibles sin conexión | T-13, T-16, T-17 |
| **6** | P6 Ajustes: datos locales frente a enviados, borrar mis datos, versión y commit, enlace a privacidad y al formulario; página pública `/privacidad/`; PWA (manifiesto, ícono, service worker) | HU-10, RNF-01, RNF-05 | Borrar y cancelar funcionan; `/privacidad/` accesible sin JavaScript; la app se puede instalar | T-18 |
| **7** | Verificación: suite completa, accesibilidad (revisión con axe en E2E y manual), 320–390 px, secretos en el compilado, revisión humana de una muestra de recetas reales | Todos | 24 pruebas automáticas en verde; informe de resultados reales en `docs/pruebas-avance-2.md` | T-19 a T-24 + manuales |
| **8** | Despliegue en Netlify (configuración preparada por el agente; cuenta, conexión y clave a cargo del equipo); comprobación de que la URL coincide con el commit probado | Etapa 6 | URL pública accesible; `/privacidad/` publicada; la versión en *Ajustes* coincide con el commit etiquetado | M-01, M-04 |
| **9** | Prueba cerrada y cierre: plan de testers, guion de demo de 5 min, bitácora (≥ 3 errores reales del agente), estado y README | — | Documentos completos; el equipo crea la etiqueta `avance-2` | M-05 |

## 4. Pruebas previstas
**Automatizadas (24).** La función se prueba con respuestas simuladas del proveedor; la IA real se verifica aparte (M-01).

| ID | Tipo | Qué comprueba | HU / RNF |
|---|---|---|---|
| T-01 | Unitaria | Normalizar ingredientes (espacios y mayúsculas) | HU-01 |
| T-02 | Unitaria | Duplicado, vacío y límites de 40 caracteres y 50 ingredientes | HU-01 |
| T-03 | Unitaria | Guardar y cargar con versión; `localStorage` bloqueado → modo memoria y aviso | HU-02 |
| T-04 | Unitaria | Preferencias predeterminadas y regla de al menos un utensilio | HU-03 |
| T-05 | Unitaria | Validación de entrada de la API (tamaños, valores permitidos, < 2 ingredientes → 400) | HU-05 |
| T-06 | Unitaria | Validación de salida (esquema; JSON inválido o incompleto → rechazo) | HU-08 |
| T-07 | Unitaria | Filtro de alérgenos con sinónimos (maní / cacahuate / mantequilla de maní) | HU-04 |
| T-08 | Unitaria | Filtro de dieta (vegetariano descarta pollo) | HU-04 |
| T-09 | Unitaria | Filtro de tiempo máximo y utensilios | HU-03 |
| T-10 | Unitaria | Manejador: 429 del proveedor → `CUOTA_AGOTADA`; corte → `TIEMPO_AGOTADO`; error → `IA_NO_DISPONIBLE` | HU-08 |
| T-11 | Unitaria | Cliente: antirrebote de 10 s y tope de 20 solicitudes diarias | HU-05, RNF-03 |
| T-12 | Unitaria | Recetario: ≥ 2 coincidencias y respeto de las restricciones | HU-08 |
| T-13 | Unitaria | Comparación «lo tienes / te falta» | HU-06 |
| T-14 | Componente | Despensa: agregar y quitar con anuncio `aria-live` | HU-01 |
| T-15 | Componente | Preferencias: no guarda sin utensilios | HU-03 |
| T-16 | Componente | Detalle: etiqueta de IA o recetario y aviso de cocción | HU-06 |
| T-17 | Componente | Favoritas: vacío, guardar y quitar con confirmación | HU-07 |
| T-18 | Componente | Ajustes: borrar y cancelar; contador de recetas cocinadas | HU-09, HU-10 |
| T-19 | E2E | Flujo principal: despensa → generando → sugerencias → detalle, con revisión axe sin errores críticos | HU-05, HU-06, RNF-04 |
| T-20 | E2E | Persistencia tras recargar | HU-02 |
| T-21 | E2E | IA caída (simulada) → recetario de respaldo | HU-08 |
| T-22 | E2E | Sin conexión → recetario y favoritas visibles | HU-07, HU-08 |
| T-23 | E2E | Sin desplazamiento horizontal a 320/360/375/390 px (`check_responsive.py`) | RNF-05 |
| T-24 | Seguridad | `check_secrets.py` sobre `src/`, `compartido/` y `dist/`; una clave falsa de control se detecta | RNF-02 |

**Manuales (con evidencia; se marcan «pendiente» si no se pueden hacer).**
| ID | Qué | Responsable |
|---|---|---|
| M-01 | IA real con la clave del equipo en la URL desplegada: 20 generaciones con despensas variadas, revisadas por una persona (formato, restricciones, coherencia, seguridad) | Equipo, con una plantilla del agente |
| M-02 | Lector de pantalla (TalkBack o VoiceOver) en el flujo principal | Equipo |
| M-03 | Lighthouse (rendimiento, accesibilidad, PWA) sobre la URL desplegada | Agente, si tiene acceso a la URL; si no, el equipo |
| M-04 | Celular real Android e iOS: instalación de la PWA y uso sin conexión | Equipo |
| M-05 | Prueba cerrada con testers según el plan | Equipo |

## 5. Dependencias
| Paquete | Uso | Tipo |
|---|---|---|
| react, react-dom, react-router | Interfaz y navegación | Producción |
| @fontsource-variable/fraunces, @fontsource/manrope | Fuentes alojadas | Producción |
| vite, @vitejs/plugin-react, vite-plugin-pwa | Compilación y PWA | Desarrollo |
| vitest, @testing-library/react, jsdom | Pruebas unitarias y de componentes | Desarrollo |
| @playwright/test, @axe-core/playwright | E2E y accesibilidad | Desarrollo |

Sin SDK de IA ni librerías de estado o animación. Versiones comprobadas en el registro npm el 9 de diciembre de 2026 (Vite 8.4.2, React 19.3.1, vite-plugin-pwa 2.0.0, Vitest 5.1.2, @playwright/test 1.65.2). Pendiente: comprobar que el navegador de Playwright se descarga en el entorno de trabajo; si no, la E2E se ejecuta con el Chromium disponible y se deja constancia.

## 6. Servicios externos
| Servicio | Uso | Costo previsto | Quién lo configura | Pendiente |
|---|---|---|---|---|
| GitHub | Repositorio y etiquetas | 0 USD | Equipo | — |
| Netlify Free | Hosting, función `sugerir` y URL de la política de privacidad | 0 USD (300 créditos/mes, sin tarjeta) | Equipo crea la cuenta y conecta el repo; el agente prepara `netlify.toml` e instrucciones | Consumo real de créditos; qué pasa al agotarlos |
| Google AI Studio / Gemini API | Generación de recetas | 0 USD (cuota sin pago) | Un integrante mayor de edad crea la clave y la pone **solo** en Netlify | Modelo y cuotas exactas en la consola |
| Formulario externo (p. ej. Google Forms) | Opiniones de testers | 0 USD | Equipo | Crear el formulario y pasar el enlace |

**La clave de la API nunca se comparte en el chat ni se guarda en el repositorio.** El agente prueba con el modo simulado. La IA real la verifican el equipo en la URL desplegada (M-01) o el agente, si tiene acceso a esa URL.

## 7. Riesgos
| Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|
| Respuestas de la IA de más de 8–10 s | Media | Alto | Modelo rápido, salida acotada (3 recetas breves), corte y respaldo |
| Cuota gratuita insuficiente durante la prueba cerrada | Media | Medio | Topes en el cliente y en el servidor, recetario de respaldo, testers escalonados |
| Recetas con errores o alérgenos no nombrados | Media | Alto | Filtros, avisos, revisión humana M-01, sin garantías en ningún texto |
| Datos de testers usados por el proveedor (cuota sin pago) | Alta (es la condición del servicio) | Medio | Sin datos personales; política de privacidad clara; aviso en *Ajustes* |
| El profesor no acepta `localStorage` como persistencia | Baja–media | Alto | Confirmarlo pronto (D-04); alternativa documentada |
| Créditos de Netlify agotados → sitio pausado | Baja | Medio | Sitio liviano, sin imágenes pesadas; revisar el consumo en el panel |
| Cambios en las condiciones de los servicios | Media | Medio | Verificación fechada (skill M-02) antes de desplegar |
| Diferencias entre la versión probada y la publicada | Baja | Medio | Versión y commit visibles en *Ajustes*; comprobación en el incremento 8 |
| Los testers no reciben la URL o no la entienden | Media | Medio | Plan de prueba cerrada con instrucciones y formulario |

## 8. Acciones del equipo
1. Aprobar este plan, los ajustes de requisitos (`01-diagnostico.md`, sección 4) y las mejoras del skill.
2. Confirmar con el profesor que la persistencia local (`localStorage`) cumple el requisito y cuáles son las condiciones de la prueba con testers.
3. En el incremento 8: crear la cuenta de Netlify Free, conectar el repositorio, crear la clave de Gemini y guardarla como variable de entorno en Netlify.
4. Revisar el borrador del recetario de respaldo y de la lista de alérgenos (D-10).
5. Crear el formulario de opiniones, reclutar testers, grabar la demo y crear la etiqueta `avance-2`.

## 9. Fuera de alcance del Avance 2
Cobros, suscripciones o CocinaU Plus · cuentas e inicio de sesión · analítica de uso · publicación en tiendas de apps · funciones no incluidas en HU-01 a HU-10 · trabajo del Avance 3.
