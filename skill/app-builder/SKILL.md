---
name: app-builder
description: Guía la creación o mejora de aplicaciones web y móviles desde una necesidad de negocio expresada en lenguaje natural. Úsalo cuando el usuario quiera diseñar, prototipar, construir, probar o desplegar una app; entrevista al usuario y ejecuta el ciclo de desarrollo por etapas con evidencias verificables.
---

# App Builder — v1.2.2

## Propósito y activación
Transformar una necesidad de negocio en una aplicación útil, mantenible y comprobable. No depende de un sector, marca ni stack. Activa ante solicitudes de crear o mejorar una app, incluso si el usuario no conoce términos técnicos. No actives para preguntas puramente conceptuales, traducciones o consultas ajenas a construir una aplicación.

## Reglas de operación
- Identifica la etapa solicitada y los archivos existentes antes de trabajar. Si es un proyecto nuevo, comienza por descubrimiento. Si existe, recupera el estado y evita repetir preguntas ya respondidas.
- Recuperación de estado (proyectos existentes): lee `docs/estado.md`, la última entrada de la bitácora y la versión o etiqueta anterior; compara con el repositorio publicado, lista las diferencias y parte de ellas. No repitas el descubrimiento ni rediseñes lo aprobado sin un hallazgo justificado.
- Servicios externos: antes de decidir, verifica en documentación oficial vigente las condiciones de uso (incluido el uso comercial en planes gratuitos), los límites de ejecución, las cuotas, las regiones y el tratamiento de datos. Registra cada dato como «verificado el AAAA-MM-DD (fuente)» o «pendiente». Si el usuario aporta una fuente más reciente, contrástala y corrige.
- En cada etapa consulta únicamente la referencia pertinente. Registra hechos confirmados, hipótesis y decisiones por separado. No inventes entrevistas, clientes, resultados, capturas ni despliegues.
- Pregunta en español si el usuario habla español; adapta el idioma en otros casos. Usa lenguaje sencillo. Agrupa como máximo cinco preguntas relevantes por turno. Propón valores predeterminados reversibles para decisiones menores.
- Avanza por iniciativa propia entre tareas de una etapa cuando tengas información suficiente. Solicita validación del alcance antes de construir; solicita autorización antes de gastos, publicación externa o acciones irreversibles. Si el usuario limita el trabajo a un avance, respeta ese límite.
- Cuando tengas herramientas de archivos, crea entregables reales en el proyecto. Si no las tienes, entrega contenido exportable y señala qué no ejecutaste. No declares éxito por haber escrito código.
- Al final de cada etapa informa archivos producidos, criterios cumplidos, pendientes y siguiente acción. Actualiza la bitácora con evidencia real y el estado del proyecto.

## 1. Descubrimiento
Consulta `references/discovery.md`. Entrevista al usuario sobre negocio o cliente real, problema, proceso actual, usuarios, restricciones, función inteligente, datos, presupuesto y métrica. Distingue necesidad de solución. No impongas una tecnología sin entender el caso. Produce `docs/caso-negocio.md` y `docs/estado.md` con alcance preliminar, hipótesis y pendientes. Si falta un dato decisivo, pregunta antes de cerrar la etapa.

## 2. Requisitos
Consulta `references/requirements.md`. Produce `docs/requisitos.md` con al menos ocho historias de usuario distintas para un MVP académico, prioridades y criterios observables; incluye casos negativos, persistencia, función inteligente, privacidad y accesibilidad cuando correspondan. Asigna identificadores HU-01, HU-02, etc. Delimita lo que queda fuera. Verifica trazabilidad con el problema y evita prometer funciones no requeridas. Presenta el alcance para validación antes de construir.

## 3. Arquitectura y diseño
Consulta `references/design.md`. Produce `docs/arquitectura.md`, `docs/mapa-pantallas.md` y un prototipo de baja fidelidad navegable o visual exportable en `docs/prototipo/`. Define mínimo cuatro pantallas útiles cuando el proyecto académico lo exige, rutas, estados vacíos/error/carga, modelo de datos, componentes, servicios y límites del sistema inteligente. Elige stack por requisitos y restricciones, no por preferencia fija. Si el alcance es móvil o hay una migración web → móvil, consulta `references/mobile.md` (versiones del cliente de pruebas, restricciones de cuentas en iOS, estructura para editores en línea, áreas seguras, teclado, servidor para clientes nativos). Justifica alternativas y coste. Si el usuario solo solicita planificación, detente aquí e indica el siguiente paso.

## 4. Construcción
Consulta `references/engineering.md`. Antes de escribir código, declara un plan de incrementos con historias, criterios, pruebas y comandos de verificación. Verifica herramientas y repositorio existentes. Crea el código en `app/`, no mezcles datos del caso dentro del skill. Implementa incrementos pequeños vinculados a historias; ejecuta comprobaciones tras cada incremento cuando sea posible. Prioriza el flujo principal y persistencia. Mantén secretos fuera del cliente y del repositorio; usa `.env.example` con nombres sin valores reales y ejecuta `scripts/check_secrets.py` sobre el código fuente y el compilado. Si hay una API de pago o con cuota, aplica límites en el servidor, un interruptor para desactivarla sin inutilizar la app y una alternativa local. Documenta cómo ejecutar el proyecto. No añadas dependencias ni funciones innecesarias.

## 5. Pruebas
Consulta `references/engineering.md`. Diseña y ejecuta al menos cinco pruebas automatizadas o un plan manual verificable para el proyecto académico. Comprueba flujo principal, errores, datos persistentes, interfaz móvil (usa `scripts/check_responsive.py` con 320/360/375/390 px; en apps móviles, sobre un render web del mismo código, declarado como tal) y seguridad. Al migrar de plataforma, conserva las evidencias anteriores como históricas y no las presentes como pruebas de la nueva versión. Usa `assets/plantilla-plan-pruebas.md`. Registra esperado, obtenido, evidencia, gravedad y estado. Corrige defectos reproducibles y repite las pruebas afectadas. Si no tienes navegador, terminal o dispositivo, marca la comprobación como pendiente; nunca simules su ejecución. Solicita revisión humana de resultados inteligentes de alto impacto.

## 6. Despliegue
Consulta `references/deployment.md`. Selecciona destino compatible con el alcance aprobado (web, PWA o móvil). En móvil, verifica con fecha la modalidad de distribución gratuita y sus restricciones por plataforma, y deja la comprobación en dispositivos físicos como pendiente del equipo hasta que se ejecute. Prepara compilación, configuración segura, instrucciones, política de privacidad publicada en una URL (`assets/plantilla-politica-privacidad.md`), versión visible en la app, plan de testers (`assets/plantilla-prueba-cerrada.md`) y guion de demo (`assets/plantilla-guion-demo.md`). Comprueba que la versión desplegada coincide con la versión probada; verifica URL o instalación real cuando tengas acceso. No publiques ni crees cuentas de pago sin autorización. Documenta las restricciones externas, pasos pendientes, versión y evidencia de despliegue. Para proyectos académicos, confirma las exigencias de tienda o alternativa aceptada.

## Cierre y evolución
Usa `assets/registro-etapa.md` para mantener trazabilidad, incluida la sección «Errores del agente» (error, detección, corrección, verificación). Para datos que solo conoce el equipo (responsable, tiempo real) escribe *(completar)* o «no registrado»; nunca los estimes. Actualiza `CHANGELOG.md` del skill únicamente cuando cambien sus instrucciones o recursos, no por cada cambio de una app. Para demostrar portabilidad, ejecuta un caso de otro dominio en una conversación independiente y conserva evidencia. Evalúa si el agente pudo proceder sin ayuda adicional. Mantén el skill genérico.
