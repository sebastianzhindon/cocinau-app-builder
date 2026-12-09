# Bitácora de uso de IA — CocinaU

Plantilla: `skill/app-builder/assets/registro-etapa.md`. Los campos marcados como *(completar)* los llena el equipo; el agente no los inventa.

---

## Registro 1 — Descubrimiento inicial
- **Fecha y responsable:** 2026-12-08 · Sebastián Zhindon (envío a Claude)
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.0
- **Etapa y objetivo:** 1. Descubrimiento: entender la necesidad y abrir el caso de negocio.
- **Prompt exacto:**
  > Quiero crear una aplicación que ayude a estudiantes universitarios que viven solos y no saben qué cocinar con los ingredientes que tienen en casa.
- **Resultado real y archivos:** el agente activó el skill app-builder, leyó `references/discovery.md`, redactó un caso de negocio preliminar con hipótesis (H1–H5) y planteó 4 preguntas de opción múltiple: contexto, plataforma, función inteligente y recursos. Respuestas del equipo: proyecto académico · Web/PWA · IA generativa · semanas y 0 USD. Archivos: `docs/caso-negocio.md` (borrador) y `docs/estado.md`.
- **Evidencia:** historial de la conversación; primer commit del repositorio aún pendiente.
- **Error o limitación observada:** había un conflicto entre "IA generativa" y "0 USD", porque la IA suele cobrar por uso.
- **Corrección y motivo:** se registró como decisión pendiente, con tres mitigaciones: nivel gratuito, clave en el servidor y catálogo de respaldo. La hipótesis H5 se reformuló para que dejara de ser una solución y pasara a medir la fiabilidad de la IA.
- **Verificación posterior:** pendiente (validar con entrevistas).
- **Tiempo real empleado:** no registrado; pendiente de confirmar por el equipo.
- **Decisiones confirmadas / hipótesis:** confirmadas: usuario, problema, PWA, IA generativa, 0 USD. Hipótesis: H1–H5.
- **Próximo paso:** obtener los requisitos de la materia y la preferencia sobre cuentas.

## Registro 2 — Cierre de descubrimiento, requisitos y diseño (Avance 1)
- **Fecha y responsable:** 2026-12-08 · Sebastián Zhindon (envío a Claude)
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.0
- **Etapa y objetivo:** etapas 1 a 3: caso de negocio final, guion de entrevistas, historias de usuario, arquitectura, mapa de pantallas y prototipo. Sin construir la app (límite fijado por el equipo).
- **Prompt exacto:**
  > 1. Es un proyecto académico de la materia Sistemas Inteligentes de la Universidad Espíritu Santo (UEES). Los integrantes somos Sebastián Zhindon y Francisco Pazmiño. El proyecto se llama CocinaU.
  >
  > El objetivo principal de la materia es construir un skill autónomo y reutilizable que automatice el conocimiento necesario para desarrollar aplicaciones mediante lenguaje natural. CocinaU será el caso demostrativo de su funcionamiento.
  > La aplicación deberá tener al menos cuatro pantallas con navegación, persistencia de datos y una función inteligente operativa. El profesor aclaró que podemos desplegarla en plataformas como Vercel o Netlify, sin necesidad de publicarla obligatoriamente en Google Play.
  > Actualmente estamos trabajando exclusivamente en el Avance 1, que requiere:
  >
  > * Caso de negocio de máximo dos páginas, incluyendo problema, usuario objetivo, propuesta de valor, función inteligente, modelo de ingresos y métrica de éxito medible.
  > * Skill V1 con las seis etapas de desarrollo.
  > * Mínimo ocho historias de usuario con criterios de aceptación verificables.
  > * Mapa de pantallas y prototipo de baja fidelidad.
  > * Bitácora de uso de IA con prompts, resultados y correcciones.
  > * Repositorio de GitHub con la etiqueta avance-1.
  >
  > Las fechas oficiales todavía no están definidas.
  >
  > 2. Podemos realizar entrevistas cortas a estudiantes universitarios foráneos para validar el problema. Prepara un guion breve de preguntas, evitando inducir las respuestas. Por ahora, conserva las necesidades identificadas como hipótesis pendientes de validación y no inventes resultados.
  > 3. Preferimos una aplicación sin registro obligatorio, con almacenamiento local de ingredientes, preferencias y recetas favoritas. Queremos una experiencia sencilla, rápida y pensada especialmente para estudiantes con poca experiencia cocinando.
  >
  > La aplicación deberá estar en español, considerar ingredientes disponibles, tiempo de preparación, dificultad, presupuesto, utensilios y restricciones alimentarias. Queremos un producto original, práctico y fácil de utilizar.
  > Continúa siguiendo el flujo de trabajo del skill. Mantén el alcance del MVP sencillo y viable, priorizando servicios gratuitos. Por ahora no desarrolles la aplicación funcional, ya que únicamente estamos completando el Avance 1.
- **Resultado real y archivos:**
  - `docs/caso-negocio.md`: problema, usuario, propuesta de valor, función inteligente, modelo de ingresos (hipótesis), métrica con fórmula y meta, alcance y riesgos.
  - `docs/guion-entrevistas.md`: 13 preguntas no inductivas, consentimiento, plantilla de registro y criterio para considerar apoyada cada hipótesis.
  - `docs/requisitos.md`: 10 historias de usuario (HU-01 a HU-10) con criterios Dado/Cuando/Entonces, 8 requisitos no funcionales, matriz de trazabilidad y lista de lo que queda fuera de alcance.
  - `docs/arquitectura.md`: comparación PWA/nativa, stack, modelo de datos, contrato de `/api/sugerir`, límites de la IA, seguridad y costos.
  - `docs/mapa-pantallas.md`: 6 pantallas con propósito, entradas, acciones, destinos, HU asociadas y estados.
  - `docs/prototipo/index.html`: prototipo navegable de baja fidelidad (6 pantallas y estados simulados).
  - `skill/app-builder/`: copia del Skill V1 usado.
- **Evidencia:** archivos en el repositorio; capturas del prototipo generadas con Playwright por el agente *(adjuntar las capturas propias del equipo)*.
- **Error o limitación observada:**
  1. En la primera versión del prototipo, los selectores de P2 (tiempo, dificultad, presupuesto) se veían vacíos y el botón *¿Qué cocino?* de P1 quedaba cortado: los elementos se encogían dentro del contenedor con desplazamiento.
  2. Los límites del nivel gratuito de los proveedores de IA cambian con frecuencia y no se pueden fijar en el diseño.
- **Corrección y motivo:**
  1. Se añadió `flex-shrink: 0` a los hijos del contenedor. Se volvió a capturar la pantalla y se comprobó que los selectores se ven y que no hay errores de consola.
  2. Se eligió Gemini (nivel gratuito) como opción principal y Groq como alternativa, sin fijar el modelo concreto: se verificará en la consola del proveedor al construir. Se añadió una nota de privacidad porque, en el nivel gratuito de Gemini, Google puede usar los datos enviados para mejorar sus productos.
- **Verificación posterior:** prototipo revisado visualmente (ejecutado). Entrevistas y validación del alcance por el equipo: pendientes.
- **Tiempo real empleado:** no registrado; pendiente de confirmar por el equipo.
- **Decisiones confirmadas / hipótesis:** confirmadas: sin registro, almacenamiento local, español, Vercel o Netlify, ≥ 4 pantallas. Hipótesis: H1–H5 y el modelo de ingresos.
- **Próximo paso:** el equipo revisa y aprueba el alcance; realiza 5 entrevistas; sube el repositorio a GitHub con la etiqueta `avance-1`.

## Registro 3 — Revisión técnica, conceptual y visual del Avance 1 (v1.1)
- **Fecha y responsable:** 2026-12-08 · Sebastián Zhindon (envío a Claude)
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.0 (sin modificar)
- **Etapa y objetivo:** revisión de las etapas 1 a 3: identidad visual, corrección del prototipo, seguridad y privacidad, coherencia documental y evidencias. Sin construir la app, sin commits y sin publicar.
- **Prompt exacto:**
  > Hemos revisado los entregables generados y aprobamos preliminarmente el alcance del MVP de CocinaU, sujeto a la validación con estudiantes universitarios.
  >
  > Queremos continuar trabajando exclusivamente en el Avance 1. Antes de cerrarlo, necesitamos realizar una revisión técnica, conceptual y visual de los entregables.
  >
  > **1. Identidad visual y dirección creativa**
  >
  > Queremos que CocinaU tenga una personalidad propia y que su futura interfaz parezca un producto digital profesional, diseñado específicamente para estudiantes universitarios ecuatorianos, especialmente aquellos que viven solos.
  >
  > Evita la estética genérica de aplicaciones generadas por IA, los degradados excesivos, las tarjetas repetitivas, los emojis decorativos innecesarios, los textos artificiales y la saturación visual.
  >
  > Utiliza como punto de partida la siguiente identidad:
  >
  > - Nombre: CocinaU.
  > - Eslogan provisional: «Menos vueltas. Más sabor».
  > - Estilo: juvenil, editorial, gastronómico, contemporáneo, minimalista y cercano.
  > - Rojo principal: #A6192E.
  > - Borgoña secundario: #751525.
  > - Fondo crema: #F8F5EF.
  > - Texto carbón: #252320.
  > - Acento mostaza: #D9A441.
  >
  > La paleta está inspirada en el entorno universitario de la UEES, pero CocinaU debe tener una identidad independiente. No debe presentarse como una aplicación oficial de la universidad ni utilizar su logotipo sin autorización.
  >
  > Considera una combinación tipográfica con personalidad, como Fraunces para títulos y Manrope para textos e interfaces, siempre que resulte legible y viable.
  >
  > Para la futura aplicación funcional, contempla:
  >
  > - Animaciones sutiles de entrada de títulos y textos.
  > - Transiciones fluidas entre pantallas.
  > - Microinteracciones al agregar y eliminar ingredientes.
  > - Animación al guardar recetas favoritas.
  > - Estados de carga atractivos durante la generación de recetas.
  > - Retroalimentación visual al presionar botones.
  > - Fotografías de comida cotidiana y accesible.
  > - Composición visual variada, evitando que todas las pantallas parezcan una plantilla.
  > - Diseño mobile-first, accesible, rápido y adaptable.
  > - Compatibilidad con prefers-reduced-motion para usuarios que prefieran reducir las animaciones.
  >
  > Las animaciones deben aportar claridad y personalidad, no dificultar la navegación ni afectar significativamente el rendimiento.
  >
  > Conserva el prototipo de baja fidelidad como evidencia académica obligatoria. Adicionalmente, crea una pequeña guía visual y una propuesta complementaria de mayor fidelidad que permita visualizar la identidad futura de CocinaU, sin desarrollar todavía la aplicación funcional. No es necesario duplicar las seis pantallas en alta fidelidad: prioriza una muestra representativa del flujo principal.
  >
  > **2. Revisión técnica del prototipo**
  >
  > - Revisa la adaptación a pantallas de 320, 360, 375 y 390 píxeles, evitando desplazamientos horizontales.
  > - Haz que cada tarjeta de receta muestre su correspondiente detalle simulado.
  > - Comprueba los estados de carga, ausencia de resultados, favoritas y servicio de IA no disponible.
  > - Revisa la coherencia entre las historias de usuario, la arquitectura, el mapa de navegación y el prototipo.
  > - Conserva una indicación visible de que se trata de una simulación y que todavía no existe generación real mediante IA ni persistencia funcional.
  >
  > **3. Seguridad, privacidad y viabilidad**
  >
  > - Evita garantizar la ausencia absoluta de alérgenos en recetas generadas por IA.
  > - Define controles preventivos, advertencias y limitaciones.
  > - Distingue claramente los datos almacenados localmente de los enviados al proveedor de IA.
  > - No envíes información personal innecesaria.
  > - Mantén las claves de API fuera del navegador y del repositorio.
  > - Conserva los costos y cuotas gratuitas como condiciones pendientes de verificar antes del desarrollo.
  > - Mantén el MVP sencillo, viable y con un objetivo de cero dólares de gasto adicional.
  >
  > **4. Calidad académica y reutilización del skill**
  >
  > - Mantén intacto el skill V1 utilizado originalmente, para conservar la evidencia auténtica de su ejecución.
  > - No incorpores colores, nombres ni instrucciones exclusivas de CocinaU dentro del skill universal.
  > - Si identificas oportunidades de mejora del skill, regístralas como propuestas para futuras versiones.
  > - Conserva las diez historias de usuario y sus criterios de aceptación, realizando ajustes únicamente si detectas inconsistencias justificadas.
  > - Mantén el caso de negocio preparado para un PDF de máximo dos páginas.
  > - No inventes resultados de entrevistas, métricas, costos, tiempos ni evidencias.
  > - Mantén las hipótesis pendientes de validación claramente identificadas.
  >
  > **5. Bitácora y evidencias**
  >
  > Actualiza la bitácora con este prompt, los cambios realmente realizados, las decisiones de diseño, los problemas detectados y las comprobaciones ejecutadas.
  >
  > Realiza capturas reales del prototipo actualizado cuando las herramientas disponibles lo permitan. Si alguna comprobación no puede ejecutarse, indícalo expresamente.
  >
  > **6. Entregables**
  >
  > Entrega:
  >
  > - ZIP actualizado con todos los documentos del Avance 1.
  > - Prototipo navegable de baja fidelidad corregido.
  > - Guía de identidad visual de CocinaU.
  > - Propuesta visual complementaria del flujo principal.
  > - Capturas de las comprobaciones realizadas.
  > - Resumen breve de cambios, resultados y pendientes del equipo.
  >
  > Trabaja de forma autónoma siguiendo las etapas correspondientes del skill. Evita preguntarme detalles que ya hemos definido. Toma decisiones de diseño justificadas cuando no afecten significativamente el alcance del proyecto.
  >
  > No realices commits, no publiques en GitHub, no contrates servicios y no comiences el Avance 2. El propósito de esta ejecución es dejar los entregables del Avance 1 listos para nuestra revisión final.
  >
  > Integrantes: Sebastián Zhindon y Francisco Pazmiño.
  > Universidad Espíritu Santo.
  > Materia: Sistemas Inteligentes.
  > Proyecto: CocinaU.
- **Resultado real y archivos:**
  - `docs/prototipo/index.html` (v1.1): ancho fluido entre 320 y 390 px; datos simulados para que **cada tarjeta abra su propio detalle**; despensa interactiva en memoria (agregar, duplicado, quitar, mínimo de 2 ingredientes); favoritas dinámicas con estado vacío; estado nuevo «Sin pedir aún» en P3; «te falta» en el detalle; contador de «La cociné»; panel «Cómo usamos la IA y tus datos»; chips de alergias comunes con aviso de que no hay garantía; aviso de simulación reforzado.
  - `docs/identidad/guia-visual.html` y `docs/identidad/logo-cocinau.svg`: esencia, logotipo propio (tazón con forma de «U»), paleta con roles y contraste medido, tipografía, componentes, fotografía, movimiento, voz y accesibilidad.
  - `docs/propuesta-visual/index.html`: flujo Despensa → Generando → Sugerencias → Detalle en alta fidelidad, con microinteracciones, transiciones, animación de favorita, estado de carga y compatibilidad con `prefers-reduced-motion`.
  - `docs/seguridad-privacidad.md` (nuevo): controles preventivos, avisos, limitaciones, tabla de datos que se quedan y que se envían, claves y costos pendientes de verificar.
  - `docs/requisitos.md` v1.1: ajustes justificados en HU-04 y HU-06, y en RNF-01, RNF-04 y RNF-08 (tabla de cambios al final del documento). Se mantienen las 10 historias.
  - `docs/arquitectura.md`, `docs/caso-negocio.md`, `docs/mapa-pantallas.md`: coherencia con lo anterior. El caso de negocio también se entrega como `docs/caso-negocio.pdf` (2 páginas).
  - `docs/propuestas-mejora-skill.md` (nuevo): 10 propuestas genéricas para una futura v1.1 del skill.
  - `docs/evidencias/`: 36 capturas reales y `comprobaciones.md`.
- **Decisiones de diseño:**
  1. Composición distinta en cada pantalla (lista editorial, receta destacada con filas numeradas, foto a sangre con hoja superpuesta) para evitar la plantilla de tarjetas repetidas.
  2. La mostaza no se usa para texto sobre crema (2,07:1); se añadió un gris cálido `#6B645B` (5,36:1) para el texto secundario.
  3. Avisos con dos códigos de color: rojo suave para la IA y mostaza para la cocción.
  4. La pantalla de carga muestra los pasos reales del servidor, no frases de relleno.
  5. Las fotografías son espacios reservados con un plato ilustrado y la etiqueta «Foto pendiente», para no presentar imágenes inventadas como reales.
  6. Solo se animan `transform` y `opacity`, con duraciones de 140 a 520 ms; con movimiento reducido no hay desplazamientos ni bucles.
- **Problemas detectados y corrección:**
  1. HU-04 prometía una garantía absoluta («ninguna receta incluye maní») → se reformuló como un control verificable más un aviso de que no hay garantía.
  2. La arquitectura afirmaba que «no hay cobros porque no hay tarjeta» → se cambió a «pendiente de verificar».
  3. En el estado «Sin resultados», el prototipo sugería ingredientes que la despensa ya tenía → se anotó que ese estado se simula con otra despensa.
  4. La tarjeta destacada decía «la más rápida» con 15 min, pero había otra receta de 15 min y el detalle decía 20 → se unificó en 20 min y el sello pasó a «Usa 4 de tus 5 ingredientes».
  5. El script de prueba no podía pulsar el botón marcado con `aria-disabled` → se forzó el clic en la prueba y se añadió el estilo visual de botón desactivado, que faltaba.
  6. Un error del propio script (contaba las tarjetas después de navegar) dio un falso fallo → se corrigió el script y se volvió a ejecutar.
  7. Revisión visual: la etiqueta de foto quedaba tapada en el detalle; el botón «+» de la guía se estiraba; el símbolo con dos trazos de vapor se leía como una cara → corregidos y verificados con nuevas capturas.
- **Comprobaciones ejecutadas:** 47 comprobaciones automáticas (0 fallidas), contraste WCAG, PDF de 2 páginas y `diff` del skill. Detalle en `docs/evidencias/comprobaciones.md`.
- **No ejecutado:** fuentes reales en las capturas (sin acceso a internet; se ven las fuentes de respaldo), dispositivos físicos, Safari/iOS, lectores de pantalla, Lighthouse, entrevistas y verificación de costos.
- **Tiempo real empleado:** no registrado; pendiente de confirmar por el equipo.
- **Decisiones confirmadas / hipótesis:** confirmadas: identidad visual (paleta, eslogan y tipografías propuestas por el equipo), alcance preliminar aprobado. Hipótesis: H1–H5 y modelo de ingresos; costos y cuotas pendientes de verificar.
- **Próximo paso:** revisión final del equipo, conservar las entrevistas como actividad de validación futura y crear la etiqueta `avance-1` en GitHub (lo hará el equipo).

## Registro 4 — Preparación del repositorio
- Responsable: Sebastián Zhindon (creación de repositorio) y ChatGPT (preparación del paquete).
- Resultado: repositorio creado según captura del usuario; archivos y etiqueta aún no publicados.
- Corrección: se documenta la falta de registro de tiempos sin inventar cifras.
- Tiempo: no registrado.
