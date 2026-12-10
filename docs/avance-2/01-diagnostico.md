# Avance 2 · 01 — Diagnóstico del proyecto

**Fecha:** 9 de diciembre de 2026 · **Base revisada:** etiqueta `avance-1` (commit `9e56a7a`) de `sebastianzhindon/cocinau-app-builder`
**Agente:** Claude (Opus 5.5) con el skill app-builder v1.0 · **Estado:** propuesta para revisión del equipo; no se ha implementado código.

## 1. Archivos recuperados
Se clonó la etiqueta `avance-1` (61 archivos) y se comparó con la copia de trabajo del agente. Solo cambian dos archivos, editados por el equipo:
- `README.md`: se añadió la sección «Repositorio».
- `docs/bitacora-ia.md`: se completó el responsable (Sebastián Zhindon), los tiempos figuran como «no registrado» y hay un Registro 4 sobre la preparación del repositorio.

Se usan como base: caso de negocio, requisitos v1.1 (HU-01 a HU-10, RNF-01 a RNF-08), arquitectura, mapa de pantallas, seguridad y privacidad, prototipo de baja fidelidad, guía de identidad, propuesta visual y skill v1.0. No se repite el descubrimiento.

**Estado de validación:** las entrevistas no se hicieron. Las hipótesis H1–H5 siguen **pendientes de validación**; la prueba cerrada del Avance 2 puede aportar evidencia parcial, pero no reemplaza las entrevistas.

## 2. Verificación de servicios externos (pendiente desde el Avance 1)
| Tema | Hallazgo verificado hoy | Consecuencia |
|---|---|---|
| Vercel (plan gratuito) | El plan Hobby solo admite uso personal no comercial; cualquier uso comercial exige Pro o Enterprise | Sirve para el proyecto académico, pero **choca con el freemium previsto** (CocinaU Plus) |
| Netlify (plan gratuito) | Netlify indica que su plan Free admite proyectos comerciales, sin tarjeta y con 300 créditos al mes | Compatible con el objetivo de 0 USD y con un futuro modelo comercial |
| Duración de funciones en Netlify | Las funciones síncronas tienen un límite de 10 s (26 s solo en Pro, a pedido) | **HU-05 dice «menos de 15 s»: hay que ajustarla** (ver sección 4) |
| Gemini API | Ecuador figura entre las regiones disponibles; quien usa la API debe tener 18 años o más | Viable. La clave la crea un integrante mayor de edad |
| Gemini, cuota sin pago | En la cuota gratuita, Google usa el contenido enviado y las respuestas para mejorar sus servicios | La política de privacidad debe decirlo; no se envían datos personales (ya previsto en RNF-01) |
| Dependencias npm | El registro npm responde desde el entorno de trabajo: Vite 8.4, React 19.3, vite-plugin-pwa 2.0 (compatible con Vite 8), Vitest 5.1 y Playwright 1.65 | El stack aprobado (React + Vite + PWA) es viable sin cambios |

Las cuotas exactas de Gemini y el consumo real de créditos de Netlify **siguen pendientes**: se miran en la consola de cada servicio cuando el equipo cree las cuentas. No se registra tarjeta.

## 3. Coherencia entre requisitos, arquitectura y prototipo
| # | Hallazgo | Gravedad | Propuesta |
|---|---|---|---|
| D-01 | La arquitectura fija Vercel, pero su plan gratuito prohíbe el uso comercial y el equipo planea un freemium | Alta | **Cambiar el destino a Netlify Free** (función en `netlify/functions/`). Vercel queda como alternativa solo académica |
| D-02 | HU-05 y RNF-06 piden respuesta en menos de 15 s; la función gratuita se corta a los 10 s | Alta | Ajustar HU-05/RNF-06: la llamada a la IA se corta a los **8 s** en el servidor y el cliente muestra el respaldo a los **10 s**. Usar un modelo rápido (familia Flash/Flash-Lite) con salida acotada |
| D-03 | El modelo de IA no está fijado | Media | Elegirlo en el incremento 3 consultando la lista de modelos disponibles para la clave; dejar el nombre en una variable de entorno (`GEMINI_MODEL`) para cambiarlo sin tocar código |
| D-04 | «Persistencia real» se resuelve con `localStorage` (sin cuentas, por decisión del equipo) | Media | Mantenerla: los datos persisten entre sesiones y es coherente con la privacidad. **Confirmar con el profesor** que la persistencia local cumple el requisito. Alternativa reversible: base de datos gratuita, que exigiría cuentas y cambiaría el alcance |
| D-05 | En el prototipo, P2 Preferencias tiene controles estáticos | Baja | Implementar los controles interactivos según HU-03 y HU-04 |
| D-06 | El prototipo no define el primer uso | Baja | Primer uso: P1 con el aviso de valores predeterminados y un enlace a Preferencias (sin asistente de bienvenida, para no añadir pantallas) |
| D-07 | Las recetas generadas no traen fotos y no hay banco de fotos propio | Media | Usar **platos ilustrados en SVG** (estilo de la propuesta visual), elegidos según el tipo de plato. Sin fotos externas en el MVP |
| D-08 | La propuesta visual carga las fuentes desde Google Fonts | Media | Alojar Fraunces y Manrope dentro de la app (paquetes @fontsource, licencia OFL): sin peticiones a terceros y funcionan sin conexión |
| D-09 | El límite por IP (RNF-03) en una función serverless es aproximado: cada instancia tiene su propia memoria | Baja | Documentarlo como de mejor esfuerzo; el control principal es el límite del cliente, y la cuota del proveedor actúa como techo |
| D-10 | El recetario de respaldo (HU-08) y la lista de sinónimos de alérgenos (HU-04) son contenido que aún no existe | Alta | El agente redacta un borrador (unas 20 recetas y la lista de control); **el equipo lo revisa** antes de publicar (revisión humana) |
| D-11 | No hay forma prevista de recoger opiniones de los testers sin analítica | Media | Formulario externo gratuito (p. ej. Google Forms, creado por el equipo) enlazado desde *Ajustes*, sin datos personales obligatorios |
| D-12 | Falta definir qué versión prueban los testers | Media | Mostrar en *Ajustes* la versión y el commit desplegado, para comprobar que la versión probada es la publicada (etapa 6 del skill) |
| D-13 | La meta comercial (1.000–5.000 usuarios activos) supera previsiblemente la cuota gratuita de IA | Media (futuro) | No afecta al Avance 2. Registrarlo como riesgo de escalado: el proveedor y el modelo son configurables, y a esa escala habría que pasar a un plan de pago o a otro proveedor |
| D-14 | CocinaU Plus ($2,99/mes) y los convenios aún no figuran en el caso de negocio | Baja | Añadirlos como **hipótesis comerciales** en el caso de negocio, sin implementar cobros |

Lo que sí es coherente y se mantiene: las 6 pantallas y la navegación por pestañas, el modelo de datos, el contrato de `/api/sugerir`, los controles de alérgenos sin garantía absoluta, la separación entre datos locales y datos enviados, y la identidad visual.

## 4. Ajustes de requisitos que se proponen (para aprobar)
| Requisito | Actual | Propuesto | Motivo |
|---|---|---|---|
| HU-05, criterio 2 | 3 tarjetas en menos de 15 s | 3 recetas en menos de 10 s; si no llegan, recetario de respaldo (HU-08) | Límite de 10 s de las funciones gratuitas (D-02) |
| RNF-06 | IA en menos de 15 s | IA en menos de 10 s, o se aplica el respaldo | D-02 |
| RNF-08 / arquitectura | Vercel | Netlify Free; Vercel como alternativa académica | D-01 |
| HU-02 | — | Se añade: «la app muestra la versión desplegada en *Ajustes*» como criterio de apoyo | D-12 |

Se mantienen las 10 historias; no se añaden funciones nuevas.

## 5. Requisitos académicos del Avance 2 y cómo se cubren
| Requisito | Cobertura prevista | Quién |
|---|---|---|
| App funcional en `app/` | React + Vite, 6 pantallas | Agente |
| ≥ 4 pantallas con navegación | P1–P6, pestañas e historial | Agente |
| Persistencia real | `localStorage` con versión y migración (D-04) | Agente |
| Función inteligente operativa | `/api/sugerir` → Gemini, con validación y filtros | Agente (la clave la pone el equipo) |
| Sin claves en el cliente | Clave solo en Netlify; comprobación automática del código compilado | Agente |
| Skill v1.x + CHANGELOG | v1.1 (ver `02-mejoras-skill.md`) | Agente |
| Script o plantilla reutilizable | `check_secrets.py`, `check_responsive.py` y plantillas | Agente |
| ≥ 5 pruebas automatizadas | Unitarias, de componentes y E2E: 24 previstas (ver plan) | Agente |
| Bitácora con ≥ 3 errores reales del agente | Se registran a medida que ocurran, con detección y corrección; no se inventan | Agente y equipo |
| Política de privacidad en una URL | Página pública `/privacidad` de la app desplegada | Agente (redacción); el equipo la revisa |
| Despliegue para testers | Netlify Free | **Equipo** (crear cuenta, conectar el repo, poner la clave); el agente prepara la configuración |
| Demo de 5 minutos | Guion del agente; grabación del equipo | Ambos |
| Etiqueta `avance-2` | — | **Equipo** |

## 6. Correcciones del equipo al diagnóstico (9 de diciembre de 2026)
| Hallazgo del diagnóstico | Corrección | Verificación |
|---|---|---|
| D-02: límite de 10 s en Netlify, corte a 8 s | **Error del agente:** se basó en foros y páginas antiguas. La documentación oficial actual indica **60 s** para funciones síncronas | Verificado en docs.netlify.com/build/functions/configuration el 2026-12-09. Implementado: `IA_TIMEOUT_MS` configurable (20 s por defecto, máximo 55 s) y respaldo |
| Plan: el servidor filtraba alergias (las recibía) | **Error del agente:** la dieta y las alergias son información sensible y no deben salir del dispositivo | Implementado: filtros solo en el dispositivo; el servidor rechaza solicitudes con esos datos (T-05, T-11, T-24b) |
| D-09: controles de consumo mayormente en el navegador | Se piden controles en el servidor, configurables, y un interruptor | Implementado: límites por IP y global persistente, tamaño, origen, plazo e `IA_HABILITADA` (T-10) |
