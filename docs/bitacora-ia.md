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

## Registro 5 — Avance 2: diagnóstico, mejoras del skill y plan técnico
- **Fecha y responsable:** 2026-12-09 · *(completar: integrante que envió el prompt)*
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.0 (las mejoras v1.1 están propuestas, no aplicadas)
- **Etapa y objetivo:** recuperación del estado y planificación de las etapas 4 a 6 del Avance 2, sin implementar.
- **Prompt exacto:**
  > Hemos finalizado el contenido del Avance 1 de CocinaU y publicado el repositorio de GitHub con la etiqueta avance-1.
  > Repositorio:
  > https://github.com/sebastianzhindon/cocinau-app-builder/tree/avance-1
  > Integrantes: Sebastián Zhindon y Francisco Pazmiño.
  > Universidad Espíritu Santo.
  > Materia: Sistemas Inteligentes.
  > Ahora comenzamos oficialmente el Avance 2: App funcional y prueba cerrada.
  > Utiliza el skill app-builder y recupera los documentos, requisitos, arquitectura, prototipos e identidad visual que generamos anteriormente. No rediseñes el proyecto desde cero ni repitas la entrevista de descubrimiento.
  > Los requisitos académicos del Avance 2 son:
  >
  > * Aplicación funcional en la carpeta app/.
  > * Mínimo cuatro pantallas con navegación; nosotros tenemos seis previstas.
  > * Persistencia real de datos.
  > * Función inteligente operativa.
  > * Ninguna clave de API expuesta en el código del cliente.
  > * Skill actualizado a V1.x con un CHANGELOG.md que explique las mejoras.
  > * Al menos un script o plantilla reutilizable dentro del skill.
  > * Mínimo cinco pruebas automatizadas o un plan manual ejecutado.
  > * Bitácora actualizada con al menos tres errores reales del agente, su detección y corrección.
  > * Política de privacidad publicada en una URL.
  > * Despliegue accesible para testers.
  > * Demo de cinco minutos.
  > * Repositorio con etiqueta avance-2.
  >
  > El profesor indicó en clase que podemos utilizar plataformas alternativas a Google Play, como Vercel o Netlify. Dejaremos pendiente confirmar las condiciones exactas de la prueba con testers.
  > Mantén la identidad visual aprobada de CocinaU: rojo #A6192E, borgoña #751525, crema #F8F5EF, carbón #252320 y mostaza #D9A441. Conserva el logotipo, la tipografía, las microinteracciones y el estilo editorial gastronómico.
  > La aplicación debe sentirse como un producto digital original, profesional y juvenil, no como una plantilla genérica generada por IA.
  > Nuestro objetivo es mantener el gasto adicional en cero y utilizar una arquitectura sencilla y escalable.
  > A futuro contemplamos un modelo freemium con CocinaU Plus a $2,99 mensuales, convenios universitarios y una meta de entre 1.000 y 5.000 usuarios activos. Estas son propuestas comerciales preliminares. No implementes cobros ni suscripciones en este avance.
  > Para comenzar:
  >
  > 1. Recupera y revisa los archivos existentes.
  > 2. Comprueba la coherencia entre requisitos, arquitectura y prototipo.
  > 3. Identifica las mejoras justificadas que requiere el skill V1.x.
  > 4. Define un plan de implementación por incrementos, con criterios de aceptación y pruebas.
  > 5. Identifica las dependencias, riesgos y servicios externos necesarios.
  >
  > Trabaja de manera autónoma, evita preguntas redundantes y prioriza soluciones sencillas.
  > No inventes pruebas, resultados, tiempos ni costos. No modifiques la etiqueta avance-1, no publiques en GitHub, no contrates servicios y no comiences todavía el Avance 3.
  > En esta primera ejecución, entrégame el diagnóstico del proyecto, las mejoras del skill y el plan técnico de construcción para su revisión antes de implementar la aplicación.
- **Resultado real y archivos:** se clonó la etiqueta `avance-1` y se comparó con la copia del agente (solo difieren `README.md` y la bitácora, editados por el equipo). Se verificaron en la web las condiciones de Vercel, Netlify y Gemini, y en el registro npm las versiones de las dependencias. Archivos: `docs/avance-2/01-diagnostico.md`, `02-mejoras-skill.md`, `03-plan-construccion.md`; se actualizó `docs/estado.md`. Trabajo en una rama local `avance-2`, sin commits; la etiqueta `avance-1` no se tocó.
- **Evidencia:** comparación de archivos con `diff -rq`; consultas `npm view`; fuentes web citadas en el resumen de la conversación.
- **Hallazgos que corrigen decisiones anteriores:**
  1. La arquitectura del Avance 1 (redactada por el agente) eligió Vercel sin verificar el uso comercial; el plan Hobby solo admite uso no comercial → se propone Netlify Free (D-01).
  2. HU-05 y RNF-06 (redactados por el agente) fijaban 15 s sin comprobar el límite de las funciones gratuitas (10 s en Netlify) → se propone ajustarlos a 10 s (D-02).
  - Son omisiones de verificación del agente en el Avance 1, detectadas al revisar los servicios. Se registran aquí como antecedentes; los errores del Avance 2 se registrarán durante la implementación.
- **Verificación posterior:** pendiente de la aprobación del equipo.
- **Tiempo real empleado:** no registrado.
- **Próximo paso:** el equipo aprueba o ajusta; después, incremento 0 (skill v1.1 y base de `app/`).

## Registro 6 — Avance 2: implementación de los incrementos 0 a 7
- **Fecha y responsable:** 2026-12-09 · *(completar: integrante que envió el prompt)*
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder **v1.1** (actualizado en esta ejecución)
- **Etapa y objetivo:** etapas 4 (construcción) y 5 (pruebas), y preparación de la 6 (configuración de Netlify y política de privacidad). Sin publicar, sin commits y sin etiqueta `avance-2`.
- **Prompt exacto** (enviado como archivo adjunto):
  > Hemos revisado el diagnóstico, las 14 mejoras propuestas del skill y el plan técnico de construcción. Aprobamos el inicio de la implementación del Avance 2 de CocinaU.
  > 
  > **Decisiones aprobadas:**
  > 
  > - Actualización del skill app-builder a v1.1.
  > - React + Vite + PWA.
  > - Netlify Free como plataforma de despliegue.
  > - Persistencia local mediante localStorage, sin registro obligatorio. La consigna original permite expresamente almacenamiento local o en la nube.
  > - Gemini como proveedor de IA, sujeto a comprobar el modelo y la cuota disponible.
  > - Recetario local de respaldo.
  > - Seis pantallas funcionales.
  > - Scripts y plantillas reutilizables.
  > - Plan de pruebas automatizadas y manuales.
  > 
  > **Correcciones al diagnóstico:**
  > 
  > 1. La documentación actual de Netlify indica un límite de ejecución síncrona de 60 segundos:
  > https://docs.netlify.com/build/functions/configuration/
  > 
  > Verifica esta información y no impongas innecesariamente un corte de 8 segundos basándote en documentación antigua. Mantén un objetivo razonable de respuesta rápida, con un tiempo máximo configurable y un recetario de respaldo cuando sea necesario.
  > 
  > 2. Las alergias y restricciones médicas pueden constituir información sensible. No envíes estos datos al proveedor gratuito de IA. Aplica los filtros preventivos localmente o en nuestro servidor, sin transmitir información médica identificable. Valida las recetas generadas y conserva las advertencias correspondientes.
  > 
  > 3. Establece controles de consumo de la API, límites configurables, protección contra solicitudes abusivas y un mecanismo para desactivar temporalmente la generación externa sin inutilizar la aplicación. No dependas exclusivamente de controles del navegador.
  > 
  > **Diseño y experiencia del usuario:**
  > 
  > Mantén la identidad visual creada en el Avance 1:
  > 
  > - Rojo #A6192E.
  > - Borgoña #751525.
  > - Crema #F8F5EF.
  > - Carbón #252320.
  > - Mostaza #D9A441.
  > - Tipografías Fraunces y Manrope.
  > - Logotipo original de CocinaU.
  > - Eslogan: «Menos vueltas. Más sabor».
  > 
  > Queremos una aplicación que se sienta como un producto comercial real, juvenil, original y profesional. Evita interfaces genéricas, tarjetas repetitivas, textos artificiales y exceso de elementos decorativos.
  > 
  > Implementa:
  > 
  > - Animaciones fluidas de entrada de títulos.
  > - Transiciones naturales entre pantallas.
  > - Microinteracciones al agregar ingredientes y guardar recetas.
  > - Estados de carga atractivos.
  > - Retroalimentación visual en las acciones.
  > - Ilustraciones gastronómicas cuidadas y, cuando sea viable, fotografías reales con licencia adecuada y atribución documentada.
  > - Diseño mobile-first.
  > - Accesibilidad y prefers-reduced-motion.
  > - Navegación intuitiva y buen rendimiento.
  > 
  > Las imágenes deben ser coherentes con recetas económicas y accesibles para estudiantes ecuatorianos. No utilices imágenes engañosas ni dependencias externas innecesarias.
  > 
  > **Construcción:**
  > 
  > Ejecuta los incrementos 0 a 7 del plan técnico de manera autónoma. No te detengas a solicitar aprobaciones intermedias salvo que exista un bloqueo real que requiera intervención humana.
  > 
  > Construye la aplicación completa dentro de app/, implementa las diez historias de usuario y ejecuta las comprobaciones correspondientes después de cada incremento.
  > 
  > Incluye el manifiesto PWA, instalación, almacenamiento persistente, funcionamiento sin conexión donde corresponda, generador inteligente preparado para una API real, recetario de respaldo y política de privacidad.
  > 
  > El modo simulado debe estar claramente identificado y no debe presentarse como inteligencia artificial operativa. La configuración de la clave y la comprobación de la IA real se realizarán durante el despliegue.
  > 
  > **Control académico:**
  > 
  > - Conserva intacta la etiqueta avance-1.
  > - Actualiza el skill a v1.1 sin incorporar instrucciones exclusivas de CocinaU.
  > - Actualiza CHANGELOG.md.
  > - Ejecuta pruebas reales y conserva evidencias.
  > - Registra los errores auténticos del agente, su detección, corrección y verificación.
  > - No inventes errores, resultados, tiempos, opiniones de usuarios ni costos.
  > - Actualiza la documentación y la matriz de trazabilidad.
  > - Mantén el objetivo de cero dólares de gasto adicional.
  > 
  > **Visión comercial futura:**
  > 
  > CocinaU Free será gratuito. Contemplamos CocinaU Plus por $2,99 mensuales, posibles convenios con la UEES y otras universidades, y una meta futura de 1.000 a 5.000 usuarios activos.
  > 
  > Conserva estas ideas como hipótesis comerciales. No implementes todavía sistemas de pago, suscripciones, cuentas ni funcionalidades premium.
  > 
  > **Resultado esperado de esta ejecución:**
  > 
  > - Código completo de la aplicación.
  > - Skill v1.1 actualizado.
  > - Scripts y plantillas reutilizables.
  > - Resultados reales de las pruebas.
  > - Capturas de las pantallas funcionales.
  > - Bitácora actualizada.
  > - Política de privacidad.
  > - Configuración preparada para Netlify.
  > - ZIP completo del proyecto.
  > - Instrucciones breves para ejecutar y desplegar la aplicación.
  > - Lista de pendientes que requieran intervención del equipo.
  > 
  > No publiques todavía en GitHub ni Netlify, no contrates servicios y no crees la etiqueta avance-2. Primero revisaremos la aplicación construida.
  > 
  > No comiences el Avance 3.
  > 
  > Integrantes: Sebastián Zhindon y Francisco Pazmiño.
  > Universidad Espíritu Santo.
  > Materia: Sistemas Inteligentes.
  > Proyecto: CocinaU.
  > 
  > Comienza la implementación.- **Verificaciones previas:** límite síncrono de Netlify = 60 s (documentación oficial, 2026-12-09); formato actual de salida estructurada de Gemini (`responseFormat.text.mimeType/schema`); modelos gratuitos estables (`gemini-3.1-flash-lite`, `gemini-3.5-flash`, entre otros) según la página de precios.
- **Resultado real y archivos:**
  - Skill v1.1: `SKILL.md`, cuatro referencias actualizadas, `scripts/check_secrets.py`, `scripts/check_responsive.py`, cuatro plantillas nuevas, plantilla de bitácora con «Errores del agente» y `CHANGELOG.md`. Se comprobó con búsqueda automática que no contiene «CocinaU», colores ni proveedores.
  - App completa en `app/`: 6 pantallas + página no encontrada, persistencia local versionada, función `/api/sugerir` (Netlify) con validación, límites configurables (IP, global persistente, tamaño, origen, plazo), interruptor `IA_HABILITADA`, modo simulado identificado, filtros de dieta y alergias en el dispositivo, recetario de respaldo (21 recetas, borrador), PWA instalable con uso sin conexión, política de privacidad estática en `/privacidad/`, `netlify.toml` con cabeceras de seguridad.
  - Pruebas: 51 de Vitest + 5 E2E, en verde; responsive 28/28; secretos 0 hallazgos. Ver `docs/pruebas-avance-2.md` y `docs/evidencias/avance-2/`.
  - Documentos actualizados: requisitos v1.2 (matriz con estado), arquitectura v2, seguridad y privacidad v1.2, mapa de pantallas, caso de negocio v1.2 (2 páginas en PDF), diagnóstico (correcciones), pendientes del equipo y estado.
- **Decisiones de diseño:** composición editorial heredada de la propuesta visual (lista con líneas finas, receta destacada con filas numeradas, foto a sangre con hoja superpuesta); fuentes alojadas (sin Google Fonts); platos ilustrados en SVG porque desde el entorno no se pueden descargar fotos con licencia; la pantalla de carga muestra las fases reales del cliente («Consulta sin tu dieta ni tus alergias»); espera mínima de 0,7 s para evitar parpadeos; mensaje de espera en lugar de botón desactivado (HU-05 v1.2).

### Errores del agente (detectados, corregidos y verificados)
| # | Error real | Cómo se detectó | Corrección | Verificación |
|---|---|---|---|---|
| E-A2-00a | En el diagnóstico afirmé que las funciones de Netlify se cortan a los 10 s y propuse cortar a los 8 s. Usé foros y páginas antiguas en vez de la documentación oficial vigente | Lo señaló el equipo con la URL oficial | Verifiqué la documentación (60 s); plazo configurable `IA_TIMEOUT_MS` (20 s por defecto, máximo 55 s) y HU-05 v1.2 | T-10 (tiempo agotado con plazo configurable); documentación actualizada |
| E-A2-00b | El plan preveía enviar alergias y dieta al servidor para filtrar allí: datos de salud fuera del dispositivo | Lo señaló el equipo (corrección 2) | Filtros solo en el dispositivo; el servidor rechaza con 400 si llegan | T-05, T-11 y T-24b (la solicitud real solo lleva ingredientes permitidos) |
| E-A2-01 | En `vite.config.js`, los ganchos `configureServer`/`configurePreviewServer` devolvían la app connect (una función) y Vite la ejecutaba como «post hook»: `vite preview` no arrancaba (*Cannot read properties of undefined (reading 'url')*) | Al ejecutar `vite preview` por primera vez | Cuerpos con llaves, sin valor de retorno | `vite preview` arranca; la API local responde (curl) y E2E en verde |
| E-A2-02 | `overflow-x: hidden` en `html, body` convertía al body en contenedor de desplazamiento y anulaba `position: sticky`: el botón «¿Qué cocino?» quedaba fuera de la vista | Revisión visual de capturas a 390 px | `overflow-x: clip` | Nuevas capturas con el botón fijo; T-23 sin desbordes |
| E-A2-03 | Prueba T-14 mal planteada: `getByRole('status')` era ambiguo (mensaje y toast) y la prueba fallaba sin defecto en la app; además, una prueba de Favoritas había quedado incompleta | Primera ejecución de Vitest | Aserción sobre el elemento concreto (`aria-live`); prueba de Favoritas reescrita con aserciones | 51/51 en verde |
| E-A2-04 | T-19 ejecutaba axe durante la animación del titular (opacidad < 1) y reportaba contraste insuficiente | Primera ejecución E2E | Esperar a que terminen las animaciones antes de analizar; se confirmó que no hay violaciones serias con el texto visible | T-19 en verde |
| E-A2-05 | El modo simulado ponía «receta de ejemplo» en `advertencias` y la interfaz lo mostraba como «Seguridad al cocinar» | Revisión visual de capturas | Advertencias vacías; el aviso «Modo demostración» ya identifica el origen | Nuevas capturas (`07`, `10`) y pruebas en verde |

- **No ejecutado / pendiente:** IA real (sin clave: M-01), despliegue en Netlify, Lighthouse, lector de pantalla, celular físico y prueba cerrada. El navegador de Playwright no se pudo descargar (CDN bloqueado): se usó el Chromium preinstalado mediante `PW_CHROMIUM`.
- **Tiempo real empleado:** no registrado.
- **Decisiones confirmadas / hipótesis:** confirmadas por el equipo: Netlify, `localStorage`, Gemini (sujeto a la cuota), recetario y skill v1.1. Hipótesis: H1–H5; CocinaU Plus a $2,99/mes, convenios y meta de 1.000–5.000 usuarios activos.
- **Próximo paso:** revisión del equipo y despliegue (incremento 8), siguiendo `docs/avance-2/pendientes-equipo.md`.

## Registro 7 — Avance 2: revisión final de calidad antes del despliegue
- **Fecha y responsable:** 2026-12-09 · *(completar: integrante que envió el prompt)*
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.1 (sin cambios en esta ejecución)
- **Etapa y objetivo:** etapas 4–5 (correcciones de calidad) y preparación de la 6 (instrucciones de despliegue). Sin publicar, sin commits y sin etiqueta `avance-2`.
- **Prompt exacto:**
  > Hemos revisado los resultados de construcción del Avance 2. Aprobamos la estructura, la identidad visual, las funcionalidades implementadas y las mejoras del skill v1.1.
  > Antes de proceder al despliegue, realiza una última revisión de calidad enfocada en los siguientes puntos:
  > 1. Revisa las 21 recetas del recetario de respaldo. Comprueba que las cantidades, unidades, porciones, ingredientes, instrucciones, tiempos y utensilios sean coherentes y apropiados para estudiantes ecuatorianos. Evita cantidades ambiguas como «1 porción de queso». Mantén pendiente la revisión humana definitiva.
  > 2. Mejora las ilustraciones SVG de los platos. Actualmente son demasiado abstractas. Queremos representaciones gastronómicas reconocibles, originales, apetecibles y coherentes con cada categoría de receta. Conserva la estética editorial de CocinaU, sin modificar la identidad visual general.
  > 3. Revisa la experiencia tanto en celulares como en computadores. Comprueba los estados vacíos, textos cortados, navegación, botones fijos, espaciado y contraste.
  > 4. Revisa la lista de alérgenos y restricciones alimentarias, incluyendo términos habituales en Ecuador. No presentes los filtros como una garantía de seguridad alimentaria.
  > 5. Revisa el contador global de solicitudes en Netlify Blobs. Identifica y mitiga las posibles condiciones de carrera por solicitudes simultáneas. No describas el límite como infalible si técnicamente no lo es. Mantén un límite conservador y configurable hasta conocer la cuota real de Gemini.
  > 6. Revisa la política de privacidad, incluyendo el tratamiento de direcciones IP, los registros técnicos, los proveedores externos y el uso de texto libre. No inventes un correo de contacto. Lo definiremos como equipo.
  > 7. Repite las pruebas afectadas por estas modificaciones y registra los resultados auténticos.
  > 8. Prepara una versión final del ZIP, lista para subir a GitHub y desplegar en Netlify. Incluye instrucciones exactas para Windows, configuración del servidor y variables de entorno.
  >
  > No implementes funcionalidades premium, cobros, suscripciones ni cuentas de usuario. No modifiques la etiqueta avance-1 ni publiques todavía el proyecto.
  > Evita ampliar innecesariamente el alcance. Esta será nuestra última revisión de construcción antes de conectar la IA real y desplegar CocinaU.
- **Resultado real y archivos:**
  1. **Recetario v2** (`app/src/datos/recetario.json`): las 21 recetas tienen cantidades con unidad (taza, cucharada, unidad, g, ml), `porciones: 1`, términos de Ecuador (cebolla paiteña, tomate riñón, papa chola, guineo, pan de sal), tiempos que cuadran con los pasos, utensilios coherentes, consejos (p. ej., arroz con menestra) y advertencias de seguridad. El prompt de la IA y el modo simulado ya no usan «1 porción» ni «al gusto». Revisión humana definitiva: **pendiente del equipo**.
  2. **Ilustraciones v2**: 13 categorías dibujadas a mano en SVG (arroz salteado con granos y arveja, huevo frito sobre arroz, tortilla con porción cortada, tallarines con salsa, sopa de fideo, arroz con menestra y maduro, bolones, salchipapa, salteado, ensalada, sánduche, avena con guineo y plato mixto). Se revisaron en una galería y se rehicieron 3 (tortilla, salteado, ensalada).
  3. **UX**: revisión con datos exigentes en 320/390/768/1280 px × 8 rutas, sin desbordes, textos cortados ni solapes. Añadidos: panel editorial lateral en escritorio (≥ 1040 px), área táctil de 44 px en el logotipo, `scroll-padding` en los chips y contraste ≥ AA en todos los pares medidos.
  4. **Restricciones v2**: términos de Ecuador (salprieta, viche, machica, humita, pan de yuca, fritada, hornado, guatita, encebollado, ceviche, picudo, chame…) y ajonjolí como alérgeno; avisos de no garantía mantenidos.
  5. **Contador global**: escritura condicional con ETag y reintentos (`servidor/contador.js`); límites globales por minuto (8) y por día (200), conservadores y configurables; `CONTADOR_ESTRICTO=true` (falla cerrada). Limitaciones documentadas.
  6. **Política de privacidad v0.3**: IP (Netlify la recibe; la función la usa solo en memoria), registros técnicos (solo evento y duración; Netlify conserva sus propios registros según su política), proveedores (Netlify, Google, formulario externo opcional; sin analítica ni fuentes de terceros), texto libre (el campo de ingredientes se envía; «Otra alergia» no) y contacto **pendiente** (sin correo inventado).
  7. **Pruebas**: ver más abajo.
  8. **Entrega**: ZIP final, guía `docs/avance-2/despliegue-windows-netlify.md`, `app/.env.example` actualizado y scripts multiplataforma.

### Errores del agente (nuevos en este registro)
| # | Error real | Cómo se detectó | Corrección | Verificación |
|---|---|---|---|---|
| E-A2-06 | El contador global hacía «leer → sumar → escribir» sin control de concurrencia (con solicitudes simultáneas podía perder incrementos y superar el límite) y, si Blobs fallaba, dejaba pasar la solicitud | Lo señaló el equipo en esta revisión (punto 5) | Escritura condicional (`onlyIfMatch`/`onlyIfNew`) con reintentos; rechazo sin escribir al alcanzar el límite; modo estricto por defecto; límites conservadores | T-25: 50 concurrentes con límite 10 → 10; la prueba de control confirma que el patrón anterior pierde incrementos |
| E-A2-07 | Dos falsos fallos en mis nuevas pruebas T-27: la expresión no aceptaba «½» y la búsqueda de «olla» coincidía dentro de «cebolla» | Ejecución de Vitest | Clase `[\d½¼¾]` y límites de palabra | 64/64 en verde |
| E-A2-08 | Los scripts `IA_MODO=simulado vite` y `python3 …` solo funcionaban en shells tipo Unix: en Windows habrían fallado | Al preparar las instrucciones para Windows (punto 8) | `vite --mode simulado` y lanzador `herramientas/py.mjs` (python3/python/py) | `dev` y `preview` en modo simulado responden `origen: simulado`; `check:secrets` funciona con el lanzador. **No probado en Windows real** |

- **Comprobaciones ejecutadas (resultados auténticos):** Vitest 64/64 · Playwright 5/5 · `check_responsive.py` 32/32 · multiancho 32/32 · `check_secrets.py` 0 hallazgos con el control positivo detectado · contraste ≥ AA (mínimo 5,55:1) · 19 capturas nuevas. Salidas en `docs/evidencias/avance-2/`.
- **No ejecutado:** IA real, despliegue, Windows real, lector de pantalla, Lighthouse y celular físico.
- **Tiempo real empleado:** no registrado.
- **Próximo paso:** el equipo sube la rama, despliega en Netlify con la clave y hace la revisión humana (M-01).


## Registro 8 — Avance 2: migración a app móvil React Native/Expo
- **Fecha y responsable:** 2026-12-09/10 · *(completar: integrante que envió el prompt)* · tiempo humano: *no registrado*
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.1 → **v1.2** (actualizada en esta ejecución)
- **Etapa y objetivo:** etapas 3–6 para la plataforma móvil (arquitectura v3, construcción, pruebas y preparación de la distribución). Sin publicar, sin commits, sin etiqueta `avance-2`, sin comenzar el Avance 3.
- **Prompt exacto (adjunto del equipo):**
  > Comenzamos oficialmente la adaptación del Avance 2 de CocinaU tras conversar directamente con nuestro profesor de Sistemas Inteligentes.
  >
  > **Actualización académica**
  >
  > Al profesor le pareció interesante nuestra propuesta de negocio. Sin embargo, nos explicó que desarrollar una PWA pierde parte del propósito académico de construir una aplicación móvil. Por ello, hemos decidido migrar CocinaU a React Native con Expo Go.
  >
  > El profesor confirmó que podemos trabajar con entre tres y cinco testers. Nuestra meta será cinco personas.
  >
  > Una compañera desarrolló su aplicación mediante Expo Snack y la comparte utilizando este enlace:
  >
  > https://snack.expo.dev/@ferincamera/marielisa-app
  >
  > Queremos utilizar una modalidad similar de distribución, sin copiar su código, diseño ni funcionalidades.
  >
  > El Avance 1 ya fue entregado. No modifiques su PDF ni la etiqueta avance-1.
  >
  > Todavía no hemos subido el ZIP del Avance 2 a GitHub, desplegado Netlify ni creado la clave de Gemini.
  >
  > **1. Objetivo**
  >
  > Adapta CocinaU-avance-2-final.zip a una aplicación móvil funcional con React Native y Expo Go, aprovechando todo el trabajo existente.
  >
  > No repitas el descubrimiento, no vuelvas a diseñar el negocio y no reconstruyas innecesariamente las funcionalidades que pueden reutilizarse.
  >
  > **2. Identidad y experiencia**
  >
  > Conserva:
  >
  > - Nombre: CocinaU.
  > - Eslogan: Menos vueltas. Más sabor.
  > - Logotipo original.
  > - Rojo #A6192E.
  > - Borgoña #751525.
  > - Crema #F8F5EF.
  > - Carbón #252320.
  > - Mostaza #D9A441.
  > - Tipografías Fraunces y Manrope.
  > - Estética editorial gastronómica.
  > - Las 13 ilustraciones originales.
  > - Animaciones y microinteracciones.
  >
  > Queremos una aplicación móvil original, profesional, juvenil y atractiva. No debe parecer una plantilla genérica generada por IA.
  >
  > Adapta correctamente las áreas seguras de iPhone, el teclado, las transiciones, las barras de navegación y los tamaños de pantalla.
  >
  > **3. Funcionalidades**
  >
  > Conserva las seis pantallas y las diez historias de usuario:
  >
  > - Mi despensa.
  > - Preferencias.
  > - Sugerencias inteligentes.
  > - Detalle de recetas.
  > - Favoritas.
  > - Ajustes.
  >
  > Mantén las 21 recetas de respaldo, los filtros alimentarios, la persistencia de datos, las preferencias, los controles de privacidad y la distinción entre el modo demostración y la IA real.
  >
  > Adapta localStorage a AsyncStorage y reutiliza la lógica existente cuando sea técnicamente posible.
  >
  > **4. Arquitectura**
  >
  > - React Native + Expo.
  > - Compatibilidad con Expo Go.
  > - Proyecto preparado para Expo Snack.
  > - Netlify como servidor HTTPS.
  > - Gemini API como proveedor de inteligencia artificial.
  > - GitHub como repositorio.
  > - Persistencia local sin registro obligatorio.
  >
  > No utilices WebView para envolver la PWA anterior. Debe ser una interfaz construida con componentes de React Native.
  >
  > Verifica la compatibilidad actual del SDK y las dependencias.
  >
  > Antes de completar toda la migración, comprueba documentalmente que Expo Snack ofrece una modalidad viable para compartir la aplicación con testers de iPhone que tengan cuentas diferentes. Identifica cualquier comprobación que deba realizar el equipo en dispositivos reales.
  >
  > Conserva la seguridad del servidor y adapta sus controles a solicitudes procedentes de una aplicación móvil. No confíes únicamente en cabeceras de origen o controles del cliente.
  >
  > Nunca incluyas la clave API de Gemini dentro del proyecto Expo, Snack o el código cliente.
  >
  > **5. Visión comercial**
  >
  > CocinaU busca ayudar a estudiantes universitarios a ahorrar tiempo, reducir el desperdicio de alimentos y cocinar de manera económica.
  >
  > Nuestro modelo comercial futuro será:
  >
  > CocinaU Free:
  > - Acceso gratuito.
  > - Despensa, preferencias, favoritas y recetario básico.
  > - Propuesta inicial de cinco generaciones semanales con IA.
  >
  > CocinaU Plus:
  > - Precio preliminar de $2,99 mensuales o $24,99 anuales.
  > - Propuesta de hasta 100 generaciones mensuales.
  > - Planificador semanal.
  > - Listas de compras inteligentes.
  > - Ajuste de porciones.
  > - Gestión del presupuesto alimentario.
  >
  > CocinaU Universidades:
  > - Convenios con la UEES y otras universidades.
  > - Acceso financiado institucionalmente.
  > - Tarifa preliminar de $0,50 a $1,00 por estudiante cubierto al mes, sujeta a negociación y validación.
  >
  > Mercado inicial: estudiantes universitarios de Guayaquil.
  >
  > Meta comercial futura: entre 1.000 y 5.000 usuarios activos, con posibilidad de expansión nacional.
  >
  > Estas cifras son hipótesis comerciales, no precios validados ni convenios confirmados.
  >
  > No implementes pagos, suscripciones, cuentas, restricciones comerciales ni funcionalidades premium en el Avance 2. La versión académica será gratuita.
  >
  > **6. Skill y requisitos académicos**
  >
  > Conserva el skill app-builder v1.1 y actualízalo de manera genérica cuando sea necesario para contemplar proyectos web y móviles.
  >
  > Documenta la migración en el CHANGELOG, la arquitectura, los requisitos técnicos y la bitácora.
  >
  > Mantén el skill reutilizable para cualquier negocio, sin incorporar instrucciones específicas de CocinaU.
  >
  > Conserva la evidencia de las pruebas realizadas sobre la PWA como evidencia histórica, pero no las presentes como pruebas ejecutadas sobre React Native.
  >
  > Ejecuta nuevas pruebas reales sobre la versión móvil. Verifica persistencia, navegación, restricciones, errores, consumo de IA, accesibilidad y adaptación a distintas pantallas.
  >
  > No inventes resultados, errores, pruebas, opiniones, costos ni verificaciones realizadas en dispositivos físicos.
  >
  > **7. Presupuesto y distribución**
  >
  > El objetivo sigue siendo cero dólares adicionales.
  >
  > No utilices TestFlight, cuentas de desarrollador de pago ni dependencias comerciales.
  >
  > Prioriza compartir la aplicación mediante Expo Snack y Expo Go, siguiendo una modalidad similar a la utilizada por nuestra compañera.
  >
  > No dependas de que los testers compartan una misma cuenta o contraseña.
  >
  > **8. Entregables**
  >
  > Entrega:
  >
  > 1. Código completo de CocinaU para React Native y Expo.
  > 2. Proyecto preparado para Expo Snack.
  > 3. ZIP actualizado del Avance 2.
  > 4. Servidor de Netlify adaptado.
  > 5. Skill actualizado y CHANGELOG.
  > 6. Documentación técnica.
  > 7. Resultados reales de pruebas móviles.
  > 8. Bitácora actualizada.
  > 9. Política de privacidad adaptada.
  > 10. Instrucciones exactas y sencillas para abrir CocinaU desde mi iPhone.
  > 11. Instrucciones para compartirla con cinco testers.
  > 12. Lista de pendientes que requieran intervención humana.
  >
  > Trabaja de manera autónoma, reutiliza todo lo posible y evita rondas innecesarias de planificación.
  >
  > No publiques en GitHub ni contrates servicios. No crees todavía la etiqueta avance-2. No comiences el Avance 3.
  >
  > Integrantes: Sebastián Zhindon y Francisco Pazmiño.
  > Universidad Espíritu Santo.
  > Materia: Sistemas Inteligentes.
  > Proyecto: CocinaU.
  >
  > Procede con la adaptación de la aplicación móvil.
- **Verificaciones documentales (con fecha 2026-12-09, fuentes web):**
  - Expo SDK 58 vigente (expo 58.1.2, react-native 0.88.2, react 19.3.0); Snack actualizado a SDK 58 (repositorio expo/snack).
  - Expo Go en la App Store: retenido en SDK 54 durante 2026 y actualizado a SDK 57 en septiembre; repositorios públicos de noviembre indican SDK 58 (**fuente no oficial; verificar en el iPhone**).
  - Desde el 3 de septiembre de 2026, Expo Go en iPhone exige la misma cuenta que Expo CLI para proyectos de un servidor de desarrollo; la documentación indica que las actualizaciones publicadas no se ven afectadas. **No se encontró documentación sobre Snacks de otra cuenta** → comprobación obligatoria MM-05 y alternativa sin cuentas compartidas.
  - Snack permite importar un repositorio git público, incluida una subcarpeta.
  - El entorno del agente no alcanza `api.expo.dev`: las versiones se fijaron con `EXPO_OFFLINE=1` desde `bundledNativeModules.json` del propio SDK.
- **Resultado real y archivos:**
  1. `movil/`: app Expo con las 6 pantallas, 10 HU, 21 recetas, filtros locales, AsyncStorage, preferencias, privacidad, modo demostración identificado, 13 ilustraciones en react-native-svg, Fraunces/Manrope, animaciones con `Animated`, áreas seguras, teclado, navegación nativa y reducir movimiento. Sin WebView.
  2. `servidor/`: sitio Netlify separado; acepta clientes sin `Origin`, exige cabecera de cliente (400), retira versiones antiguas (426), CORS solo para orígenes web permitidos; se conservan validación, límites con escritura condicional, plazo e interruptor. Política v0.4.
  3. `snack/`: carpeta mínima generada por `herramientas/preparar-snack.mjs`.
  4. Skill v1.2 genérico: `references/mobile.md`, plantilla de guía de testers, cambios en SKILL.md y deployment.md, CHANGELOG (comprobado con grep: sin términos de CocinaU).
  5. Documentos: arquitectura v3, requisitos técnicos móviles RTM y matriz móvil, seguridad §6, `pruebas-avance-2-movil.md`, `modelo-comercial.md` (solo hipótesis), guías de iPhone y testers, guía de despliegue y pendientes actualizados. La PWA y sus pruebas se conservan como evidencia histórica. El PDF del Avance 1 y la etiqueta `avance-1` no se tocaron.
- **Pruebas ejecutadas (resultados reales en el entorno del agente):** Jest móvil 27/27 · Vitest servidor 42/42 · render web 5 tamaños × 8 pantallas 40/40 · secretos 0 hallazgos · `expo install --check` sin conexión al día · función ejecutada en Node con `IA_MODO=simulado` → 200. **No se ejecutó nada en iPhone, Android ni Snack real.**

### Errores del agente (nuevos en este registro)
| # | Error real | Cómo se detectó | Corrección | Verificación |
|---|---|---|---|---|
| E-A2M-01 | El temporizador del aviso flotante seguía vivo tras desmontar la app («require after environment torn down») | Advertencia de Jest | Limpieza del temporizador al desmontar | TM-04 a TM-10 en verde |
| E-A2M-02 | Pruebas escritas con la API síncrona antigua de Testing Library: `render`/`unmount` sin `await` (10 fallos en cascada), `expect` con dos argumentos, `findAll` inexistente en TM-15 | Fallos de Jest | `await`, filtros explícitos y `within(...).getByText` | 27/27 |
| E-A2M-03 | Favicon SVG rechazado por la exportación web de Expo | Error «Invalid mimeType» | Favicon PNG | Exportación correcta |
| E-A2M-04 | Contorno de foco del navegador en los campos de texto de la vista web | Revisión visual de capturas | `outlineStyle: 'none'` solo en web | Capturas revisadas |
| E-A2M-05 | `npx expo install` intentó consultar `api.expo.dev`, bloqueado en el entorno | Error de red | Modo sin conexión con las versiones del SDK | `expo-install-check.txt` (con su advertencia) |
| E-A2M-06 | La guía de despliegue tenía el campo `presupuesto` en el ejemplo de PowerShell; el servidor espera `presupuestoExtra` | Validación del cuerpo de ejemplo con `validarSolicitud` antes de entregar | Campo corregido | `ok: true` |

- **Pendiente humano:** ver `docs/avance-2/pendientes-equipo.md` (prioridad: iPhone real con otra cuenta, SDK de Expo Go, clave de Gemini, Netlify, `API_URL`, push público, Snack, 5 testers, contacto, M-01).

### Nota sobre el PDF del Avance 1
Al revisar el repositorio antes de empaquetar, el agente detectó que `docs/caso-negocio.pdf` había sido regenerado en una revisión anterior del Avance 2 (versión 1.2) y ya no coincidía con el de la etiqueta `avance-1`. Para cumplir la instrucción «No modifiques su PDF», se restauró el archivo **idéntico** al de `avance-1` (md5 635c02d6…) y la versión 1.2 se conserva aparte en `docs/avance-2/caso-negocio-v1.2-avance-2.pdf`.


## Registro 9 — Avance 2: versión optimizada para Expo Snack SDK 58
- **Fecha y responsable:** 2026-12-10 · *(completar: integrante que envió el prompt)* · tiempo humano: *no registrado*
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.2 → **v1.2.1**
- **Etapa y objetivo:** etapas 4–6, compatibilidad con Expo Snack. Sin publicar, sin commits, sin etiqueta `avance-2`; el Avance 1 no se tocó.
- **Hechos aportados por el equipo:** cuenta de Expo `sebaszhindon`; Snack admite SDK 58; importaron los 33 archivos de la `snack/` anterior y aparecieron los errores E-A2S-01 a E-A2S-05.
- **Prompt exacto:**
  > Ya creamos nuestra cuenta de Expo (sebaszhindon), guardamos CocinaU en Expo Snack y confirmamos que Snack admite SDK 58.
  > Importamos los 33 archivos de la carpeta snack/, pero encontramos errores de compatibilidad.
  > Problemas detectados:
  >
  > * Las importaciones individuales de Fraunces y Manrope fallaban. Las cambiamos por importaciones desde el paquete principal.
  > * react-native-svg 15.16.0 y 15.16.1 presentan errores de resolución.
  > * @expo/metro-runtime presenta errores de resolución.
  > * react-native-screens presenta errores de resolución.
  > * Snack creó archivos duplicados durante la importación manual.
  >
  > Necesito que prepares una versión específicamente optimizada para Expo Snack SDK 58, no simplemente una copia del proyecto Expo convencional.
  > Verifica las dependencias realmente necesarias, elimina las innecesarias y utiliza versiones compatibles verificadas. Simplifica la importación del proyecto para evitar que tengamos que corregir archivos manualmente.
  > Conserva el diseño, las seis pantallas, las ilustraciones, las animaciones, el almacenamiento persistente y todas las funcionalidades de CocinaU.
  > Entrégame un ZIP específico para Snack, el package.json definitivo, el App.js corregido y las instrucciones exactas para importarlo sin duplicados.
  > Documenta estos errores reales en la bitácora del Avance 2. No afirmes que funciona en Snack o Expo Go si no pudiste comprobarlo.
  > No reconstruyas el proyecto completo ni modifiques el Avance 1. Prioriza solucionar la compatibilidad con Expo Snack.
- **Verificaciones documentales (2026-12-10):**
  - El paquete `snack-content` (unpkg) define el SDK 58.0.0 de Snack con expo `~58.0.26`, react `19.3.0`, react-native `0.88.1`. Módulos precargados: expo-font, react-native-safe-area-context, @react-native-async-storage/async-storage, expo-asset, expo-constants, react-native-gesture-handler, react-native-reanimated, expo-router y otros. react-native-svg y react-native-screens **no** están precargados.
  - `bundledNativeModules.json` de expo@58.0.26: react-native-svg 15.16.0, react-native-screens ~4.30.1, expo-haptics ~58.0.8, netinfo 12.0.1, async-storage 2.2.0, safe-area-context ~5.11.1, expo-font ~58.0.12.
  - La documentación de Expo para SDK 58 recomienda react-native-svg 15.16.0 (incluido en Expo Go). Es decir, la versión era la correcta y aun así Snack no la resolvió. **La causa exacta no se pudo verificar**: no fue posible abrir Snack.
  - No se pudo leer la lista de archivos del PR expo/snack #731, porque el servicio de consulta alcanzó su límite en GitHub.
- **Resultado real y archivos:**
  1. `movil/` (fuente de verdad, cambios acotados): sin react-native-svg, react-navigation, react-native-screens ni expo-status-bar. Navegación propia (`src/navegacion.js`); íconos, logotipo, sartén y 13 ilustraciones como PNG embebidos (`src/componentes/imagenes.js`, generado por `herramientas/imagenes/generar.py` desde los dibujos originales, que se conservan en `herramientas/imagenes/fuente-svg/`); fuentes importadas desde el paquete principal.
  2. `snack/`: 5 archivos. `App.js` es un archivo único generado con esbuild, con el JSX intacto. Además `config.js`, `imagenes.js`, `package.json` con 10 dependencias en las versiones de Snack SDK 58, y `README.md`.
  3. Guía `docs/avance-2/movil/importar-en-snack.md` (desde GitHub o a mano, sin duplicados).
  4. Pruebas: T-31 ampliada y TM-16 nueva (interfaz sobre `snack/App.js`).
- **Pruebas ejecutadas (entorno del agente):** Jest `movil/` 27/27 · Jest sobre `snack/App.js` 13/13 · Vitest 45/45 · tamaños 40/40 (render web) · contenido de `snack/` con Metro web: flujo completo sin errores · secretos: 0. **No se probó en Expo Snack, Expo Go ni en un iPhone.**

### Errores (nuevos en este registro)
| # | Error real | Quién lo detectó | Corrección | Verificación |
|---|---|---|---|---|
| E-A2S-01 | Subrutas de @expo-google-fonts no resueltas en Snack | Equipo, en Snack | Importación desde el paquete principal | 27/27 |
| E-A2S-02 | react-native-svg 15.16.0/15.16.1 no resuelto en Snack | Equipo, en Snack | Imágenes PNG embebidas; dependencia eliminada | Capturas comparadas; T-31 |
| E-A2S-03 | @expo/metro-runtime no resuelto | Equipo, en Snack | Fuera de `snack/` | T-31 |
| E-A2S-04 | react-native-screens no resuelto | Equipo, en Snack | Navegación propia | TM-05 a TM-09, TM-16 |
| E-A2S-05 | Archivos duplicados al importar 33 archivos | Equipo, en Snack | 5 archivos en la raíz | T-31 |
| E-A2S-06 | El agente generó `snack/package.json` con las versiones de `movil/` (expo ^58.1.2, RN 0.88.2) en lugar de las de Snack (~58.0.26, 0.88.1), y con dependencias solo para web | Agente, al revisar snack-content | Lista explícita de dependencias para Snack | T-31 |
| E-A2S-07 | En la primera versión de la navegación propia, en web la pantalla de debajo seguía accesible y la transición ensanchaba la página (5/40 capturas fallaron) | Agente, con la prueba de tamaños | `aria-hidden` y `overflow: hidden` | 40/40 |
| E-A2S-08 | El generador incluía comentarios con rutas que dependían de la carpeta desde donde se ejecutaba, y T-31 fallaba | Agente, con T-31 | `absWorkingDir` fijo | 45/45 |


## Registro 10 — Avance 2: error 503 de Gemini (servidor)
- **Fecha y responsable:** 2026-12-10 · *(completar)* · tiempo humano: *no registrado*
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.2.1
- **Hechos aportados por el equipo:** la app funciona en iPhone con Expo Go desde Snack SDK 58; Netlify recibe las solicitudes; AI Studio registra tokens de entrada; Gemini 3.1 y 3.5 Flash-Lite devolvían 503 desde Netlify (también con `GEMINI_FORMATO=legacy`); en el Playground, 3.5 Flash-Lite sí respondía.
- **Prompt exacto:**
  > Necesitamos solucionar un problema específico de integración con Gemini en CocinaU móvil.
  > Estado actual:
  >
  > * Expo Snack SDK 58 funciona correctamente en iPhone mediante Expo Go.
  > * Netlify recibe correctamente las solicitudes de la aplicación.
  > * La API key está protegida en Netlify y pertenece al nivel gratuito.
  > * Google AI Studio registra solicitudes y tokens de entrada.
  > * Gemini 3.1 Flash-Lite y Gemini 3.5 Flash-Lite devuelven HTTP 503 desde Netlify.
  > * Probamos GEMINI_FORMATO=legacy sin éxito.
  > * Gemini 3.5 Flash-Lite funciona directamente en Playground tanto con texto normal como con Structured Output y un esquema JSON simplificado.
  > * El recetario de respaldo funciona correctamente.
  >
  > Último registro de Netlify:
  > {"evento":"ia_error:IA_NO_DISPONIBLE","ms":10768,"proveedorStatus":503,"modelo":"gemini-3.5-flash-lite","formato":"legacy"}
  > Repositorio actual:
  > https://github.com/sebastianzhindon/cocinau-app-builder
  > Rama: avance-2.
  > Necesito que:
  >
  > 1. Revises la implementación actual de servidor/lib/sugerir.js y servidor/compartido/validacion.js.
  > 2. Verifiques la compatibilidad de la solicitud REST con Gemini 3.5 Flash-Lite utilizando documentación oficial actualizada.
  > 3. Identifiques posibles causas del error 503 sin asumir que necesariamente es un problema del código.
  > 4. Revises la complejidad del esquema, prompt, tokens máximos y formato de respuesta.
  > 5. Implementes una solución robusta, con reintentos limitados si corresponde, respetando las cuotas gratuitas y el tiempo máximo de respuesta.
  > 6. Mantengas la validación de recetas, seguridad, privacidad, límites de consumo y recetario de respaldo.
  > 7. Mejores los registros de diagnóstico sin exponer secretos ni información personal.
  > 8. Ejecuta las pruebas correspondientes y distingue las pruebas simuladas de las pruebas reales.
  >
  > No reconstruyas la aplicación móvil. No cambies su diseño. No utilices servicios de pago. No modifiques main ni avance-1.
  > Entrégame únicamente los archivos que deban reemplazarse, las instrucciones exactas para actualizar GitHub y las variables de Netlify que deban cambiarse, si corresponde.
- **Verificaciones documentales (2026-12-10):** la guía de errores de Google describe el 503 UNAVAILABLE como sobrecarga temporal o falta de capacidad del servicio y recomienda reintentos con espera exponencial solo ante errores transitorios. Los esquemas demasiado complejos devuelven 400, no 503. Para Gemini 3 se recomienda no cambiar `temperature`. `responseFormat.text.mimeType` usa valores como `APPLICATION_JSON`. El nivel de razonamiento por defecto de 3.5 Flash-Lite es `minimal`.
- **Resultado:** `servidor/lib/sugerir.js` con una solicitud más liviana (3 recetas, `systemInstruction`, sin `temperature`, `thinkingLevel` MINIMAL, 3072 tokens), 1 reintento limitado solo ante 5xx o red, dentro de 22 s y consumiendo cupo global, un modelo de respaldo opcional y registros por intento (HTTP, estado de Google, mensaje saneado, finishReason y tokens; sin clave, ingredientes ni IP). Herramienta `npm run diagnostico`. Publicado por el equipo en Netlify (commit 2888020).
- **Pruebas:** 14 pruebas nuevas (T-32), **todas con fetch simulado**; el servidor queda en 59/59. **El agente no hizo llamadas reales a Gemini.**
- **Resultado real informado por el equipo:** Google confirmó, según sus registros, que el 503 se debía a la alta demanda del modelo. **No hay registro de una generación exitosa con Gemini** hecha o verificada por el agente.

| # | Error real | Quién lo detectó | Corrección |
|---|---|---|---|
| E-A2G-01 | 503 de Gemini desde Netlify | Equipo (registros de Netlify) | Causa externa (alta demanda, confirmada por Google según el equipo); se añadieron reintentos limitados y el recetario sigue como respaldo |
| E-A2G-02 | El registro no guardaba el estado ni el mensaje de Google | Agente | Registro por intento, saneado |
| E-A2G-03 | `temperature: 0.7` en un modelo Gemini 3 | Agente, revisando la documentación | Se dejó de enviar |
| E-A2G-04 | `responseFormat` con `application/json` en lugar del valor `APPLICATION_JSON` | Agente, revisando la documentación | Corregido; el formato por defecto es `legacy` |

## Registro 11 — Avance 2: cierre (diseño, recetario y verificación)
- **Fecha y responsable:** 2026-12-10 · *(completar)* · tiempo humano: *no registrado*
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.2.1 → **v1.2.2**
- **Hechos aportados por el equipo:** servidor publicado (commit 2888020); los números «02» y «03» se veían partidos en dos líneas en iPhone.
- **Prompt exacto:**
  > Vamos a finalizar CocinaU para la entrega del Avance 2 de Sistemas Inteligentes.
  > El servidor actualizado ya está publicado en Netlify, commit 2888020. Google confirmó mediante sus registros que el error 503 se debe a la alta demanda del modelo. No modifiques nuevamente el servidor de Gemini.
  > Necesito que trabajes sobre la última versión móvil existente y realices lo siguiente:
  > 1. Diseño y experiencia de usuario
  >
  > * Corregir los números 02 y 03 que aparecen partidos verticalmente.
  > * Revisar márgenes, espaciados, botones y elementos que se desbordan en iPhone.
  > * Mantener la identidad visual actual.
  > * Evitar que se dupliquen acciones o mensajes de confirmación.
  >
  > 2. Recetas y seguridad
  >
  > * Revisar las 21 recetas de respaldo.
  > * Mejorar la variedad, cantidades, instrucciones y tiempos de preparación.
  > * Incorporar instrucciones seguras de cocción.
  > * Mantener los filtros de alergias, preferencias y utensilios.
  > * No presentar recetas de respaldo como generadas por IA.
  >
  > 3. Funcionamiento
  >
  > * Revisar la persistencia de ingredientes, preferencias y recetas favoritas.
  > * Comprobar la navegación de las seis pantallas.
  > * Mantener compatibilidad con Expo Snack SDK 58 y Expo Go.
  > * Conservar las URL actuales del servidor y la política de privacidad.
  >
  > 4. Entrega académica
  >
  > * Actualizar la skill reutilizable, su CHANGELOG y la bitácora.
  > * Documentar los errores reales encontrados y sus correcciones.
  > * Actualizar el README y el plan de pruebas.
  > * Diferenciar claramente las pruebas automatizadas de las pruebas reales pendientes.
  > * No inventar resultados de testers ni generaciones exitosas de Gemini.
  >
  > Condiciones:
  >
  > * No reconstruir la aplicación.
  > * No utilizar servicios de pago.
  > * No modificar el servidor actualizado.
  > * No modificar main ni avance-1.
  > * Mantener el proyecto compatible con la versión actual de Expo Go.
  >
  > Entrégame los archivos actualizados organizados en un ZIP, un listado de cambios y las instrucciones exactas para actualizar Expo Snack y GitHub desde el navegador. Ejecuta las pruebas que puedas realizar.
- **Resultado (sin cambios en el servidor ni en `snack/config.js`):**
  1. Diseño: números de «Otras ideas» y de los pasos sin ancho fijo y en una línea; escala de letra limitada en títulos, números y avisos; margen para la cursiva de los titulares.
  2. Duplicados: un aviso flotante se anuncia una sola vez (iOS anuncia; Android usa la región viva); el mismo aviso no se repite; un doble toque no guarda y quita la favorita, ni registra dos veces «La cociné» ni quita dos veces; el aviso de alergias ya no se repite en las recetas del recetario.
  3. Accesibilidad iOS: los mensajes de la despensa («Agregaste…», «Quitaste…») ahora se anuncian con VoiceOver.
  4. Recetario v3: siguen siendo 21 recetas. Tiempos realistas (incluyen hervir agua y picar), gramos aproximados, advertencias de manipulación segura (arroz sobrante, pollo crudo, vapor, aceite, ensaladas sin cocción) y más variedad: «Locro de papa exprés» y «Tostadas de aguacate y tomate» reemplazan a «Arroz con atún» y «Sánduche de huevo y queso», que repetían ingredientes. Las recetas se identifican como del equipo, no de IA. Pendiente: revisión humana.
  5. `snack/App.js` regenerado; `config.js`, `imagenes.js` y `package.json` sin cambios.
- **Pruebas automatizadas (entorno del agente):** Jest `movil/` 39/39 (nuevas: TM-17 diseño y duplicados, TM-18 persistencia y 6 pantallas, TM-19 recetario) · Jest sobre `snack/App.js` 21/21 · Vitest del servidor 59/59 (sin cambios en el servidor; T-32 simuladas) · tamaños 40/40 en render web · contenido de `snack/` con Metro web: favorita con doble clic guardada una sola vez y conservada tras recargar · secretos: 0.
- **Pruebas reales pendientes:** no se ejecutaron en iPhone, Android ni Snack. No hay resultados de testers ni generaciones exitosas de Gemini registradas por el agente.

| # | Error real | Quién lo detectó | Corrección | Verificación |
|---|---|---|---|---|
| E-A2F-01 | «02» y «03» partidos en dos líneas en iPhone (ancho fijo de 36 px con cursiva de 26 px) | Equipo, en iPhone | `minWidth`, `numberOfLines=1`, sin ancho fijo, escala limitada | TM-17; captura web · **iPhone pendiente** |
| E-A2F-02 | Aviso flotante anunciado dos veces en Android (región viva + anuncio) | Agente, revisando el código | Anuncio explícito solo en iOS | TM-17 |
| E-A2F-03 | Doble toque en el corazón guardaba y quitaba la favorita | Agente, revisando el código | Temporizador por acción | TM-17; recorrido web con doble clic |
| E-A2F-04 | Doble toque en «Sí» de «¿Te sirvió?» podía registrar dos veces | Agente | Temporizador por acción | TM-17 |
| E-A2F-05 | Aviso de alergias repetido en el detalle de recetas del recetario | Agente | Un solo aviso | TM-17 |
| E-A2F-06 | VoiceOver no anunciaba los mensajes de la despensa (la región viva solo funciona en Android) | Agente | Anuncio explícito en iOS | TM-17 |
| E-A2F-07 | Tiempos del recetario por debajo de la suma de los pasos (p. ej., bolón 30 min frente a unos 38) | Agente (su propia versión v2) | Tiempos revisados y prueba TM-19 | TM-19 |
| E-A2F-08 | (agente) Un primer intento de protección contra doble toque compartía un solo temporizador para dos acciones y TM-08 falló | Agente, con Jest | Un temporizador por acción | 39/39 |
| E-A2F-09 | (agente) Opciones mal pasadas a `findByText` en una prueba nueva | Agente, con Jest | Corregido | 39/39 |
| E-A2F-10 | (agente) La prueba del doble toque falló 1 de 4 veces (20/21) con la máquina cargada: entre los dos toques pasaban más de 600 ms | Agente, al regenerar las evidencias | Reloj fijo en la prueba; la protección de la app no cambia | 3 ejecuciones seguidas y otra en paralelo, todas en verde |


## Registro 12 — Avance 2: última revisión del recetario antes de la prueba cerrada
- **Fecha y responsable:** 2026-12-10 · *(completar)* · tiempo humano: *no registrado*
- **Agente y versión del skill:** Claude (Opus 5.5) · app-builder v1.2.2 → **v1.2.3**
- **Punto de partida:** rama `avance-2` de GitHub (commit `23b7d1f`), con las URL de Netlify y del formulario ya puestas por el equipo en `config.js` y con la política de privacidad v0.5. **No se modificó** ningún `config.js`, ni el servidor, ni la política, ni el formulario, ni el diseño o la navegación.
- **Prompt exacto:**
  > Necesito realizar la última revisión del recetario de CocinaU antes de iniciar la prueba cerrada con cinco testers.
  > Trabaja sobre la última versión entregada, con la skill app-builder v1.2.2.
  > Realiza lo siguiente:
  >
  > 1. Revisa las 21 recetas de respaldo: cantidades, porciones, tiempos, ingredientes, utensilios, preparación y seguridad alimentaria.
  > 2. Corrige los consejos que recomiendan ingredientes adicionales sin considerar las restricciones alimentarias. Por ejemplo, las tostadas de aguacate recomiendan añadir huevo.
  > 3. Revisa que los filtros de dieta y alergias también consideren los consejos de las recetas, tanto locales como generadas por IA.
  > 4. Verifica la coherencia entre los ingredientes y los pasos de preparación.
  > 5. Genera una tabla con las 21 recetas para que yo pueda realizar la revisión gastronómica humana.
  > 6. Ejecuta nuevamente las pruebas automatizadas y documenta los resultados reales.
  > 7. Actualiza la bitácora y la skill con los aprendizajes reutilizables, si corresponde.
  >
  > Restricciones importantes:
  >
  > * No modificar el diseño ni la navegación.
  > * No modificar el servidor de Gemini ni Netlify.
  > * No modificar ningún archivo config.js. Las URL ya están configuradas en GitHub y Expo Snack.
  > * No modificar la política de privacidad v0.5 ni el formulario de testers.
  > * No reconstruir la aplicación desde cero.
  > * No declarar completadas las pruebas humanas que todavía no se han realizado.
  >
  > Entrégame únicamente los archivos modificados, el App.js completo actualizado para Expo Snack, un ZIP organizado para subir a GitHub y la tabla de revisión gastronómica.
- **Resultado:**
  1. Recetario v3.1 (21 recetas, 1 porción): el agua aparece en los ingredientes cuando se usa (5 recetas); los pasos indican batir el huevo donde faltaba (arroz salteado, tortilla, tigrillo); el huevo frito se cocina hasta que la yema esté firme, como dice su advertencia; «con arroz» pasó del paso al consejo en el pollo; aviso de **queso fresco pasteurizado** (Listeria) en 5 recetas; aviso de pan sin gluten; aviso de revolver el huevo al microondas; redacción de cantidades.
  2. Consejos: el de las tostadas («agrega un huevo duro») se reemplazó por cebolla o cilantro; nuevo consejo de avena con agua o bebida vegetal; el del arroz aclara que necesita olla.
  3. Filtros: nuevo `movil/src/lib/recomendaciones.js`. El consejo se **oculta** (la receta no se excluye) si nombra algo restringido, en recetas locales, simuladas o de IA, y también al abrir favoritas guardadas antes. Las **sugerencias de compra** de la IA ahora pasan por el filtro (antes llegaban sin filtrar). Las advertencias no se filtran a propósito.
  4. Pruebas independientes de la configuración: como `config.js` ya tiene la URL real, `jest.setup.js` simula una configuración vacía. Sin ese cambio, TM-07 y TM-18 fallaban (intentaban usar el servidor real).
  5. Tabla de revisión gastronómica: hoja de Claude con casillas y menú de decisión, más `docs/avance-2/revision-gastronomica-recetario.md`. **La revisión humana sigue pendiente.**
- **Pruebas automatizadas (entorno del agente):** Jest `movil/` **45/45** (nuevas: TM-20 consejos, sugerencias y coherencia; TM-21 consejo oculto en el detalle) · Jest sobre `snack/App.js` **23/23** · Vitest del servidor **59/59** (sin cambios, Gemini simulado) · flujo del contenido de `snack/` con Metro web, sin errores · secretos: 0. Se comprobó que TM-20 **falla con el recetario anterior** (detecta el consejo de huevo y las incoherencias) y pasa con el v3.1.
- **Pruebas reales:** ninguna nueva. La revisión gastronómica, el iPhone y los 5 testers siguen pendientes.

| # | Error real | Quién lo detectó | Corrección | Verificación |
|---|---|---|---|---|
| E-A2R-01 | El consejo de las tostadas recomendaba huevo, sin tener en cuenta veganos ni alérgicos | Equipo | Consejo nuevo, y la app oculta consejos incompatibles | TM-20, TM-21 |
| E-A2R-02 | Los filtros no revisaban consejos ni sugerencias de compra de la IA | Agente, al revisar el punto 3 | `recomendaciones.js` en recetario, IA, modo demostración y detalle | TM-20 |
| E-A2R-03 | El agua y el huevo batido se usaban en los pasos sin estar en la lista o sin indicarse | Agente, con la nueva prueba de coherencia | Ingredientes y pasos corregidos | TM-20 |
| E-A2R-04 | El huevo frito de 3–4 min contradecía la advertencia de yema firme | Agente | Vuelta y cocción hasta yema firme | Revisión + TM-19 |
| E-A2R-05 | Faltaba el aviso de queso fresco sin pasteurizar | Agente | Advertencia en 5 recetas y queso pasteurizado en los fideos | TM-19 |
| E-A2R-06 | (agente) Las pruebas dependían de `config.js`: con la URL real del equipo, 2 pruebas intentaron usar el servidor real | Agente, al sincronizar con GitHub | Configuración simulada en `jest.setup.js`, sin tocar `config.js` | 45/45 |

## Registro 13 — Validación real, distribución móvil y prueba cerrada

- **Fecha:** 10 y 11 de diciembre de 2026.
- **Responsable:** Sebastián Zhindon.
- **Agentes utilizados:** ChatGPT y Claude.
- **Etapa del skill:** pruebas, validación y publicación.
- **Versión de la app:** 0.3.0.
- **Versión del skill:** app-builder v1.2.3.
- **Recetario:** v3.1.
- **Commit de referencia:** 061f66d.
- **Objetivo:** comprobar el funcionamiento real de CocinaU en dispositivos móviles, habilitar la prueba cerrada y detectar problemas de distribución.

### Solicitudes realizadas a la IA

Se solicitó asistencia para:

1. Sincronizar la configuración de Expo Snack y GitHub.
2. Actualizar la política de privacidad con un contacto institucional.
3. Diseñar e integrar un formulario de evaluación.
4. Revisar las recetas y recomendaciones alimentarias.
5. Diagnosticar los problemas de acceso mediante Expo Go.
6. Analizar los resultados preliminares de los testers.

### Resultados de implementación

- Política de privacidad actualizada a la versión 0.5, con correo institucional y descripción de los registros técnicos, reintentos de Gemini y recetario de respaldo.
- Formulario de evaluación integrado en Ajustes.
- Configuración sincronizada entre Expo Snack y el código fuente del repositorio.
- Recetario v3.1 y skill v1.2.3 incorporados a GitHub.
- Revisión documental asistida por IA de las 21 recetas. No se realizó una comprobación culinaria física de todas ellas.
- Aplicación compartida con usuarios externos para iniciar la prueba cerrada.

### Pruebas reales en dispositivos

| Prueba | Dispositivo | Resultado |
|---|---|---|
| Apertura de CocinaU | iPhone del responsable | Correcto |
| Generación de recetas mediante Gemini | iPhone del responsable | Correcto |
| Guardado y acceso a favoritas | iPhone del responsable | Correcto |
| Persistencia de despensa | iPhone del responsable | Correcto en una prueba anterior |
| Modificación de preferencias | iPhone del responsable | Correcto |
| Apertura del formulario | iPhone del responsable | Correcto |
| Apertura de política de privacidad | iPhone del responsable | Correcto |
| Acceso público sin iniciar sesión | Chrome incógnito | Correcto en vista web |
| Apertura mediante Expo Go | Samsung Android | Correcto, con demora inicial aproximada de cinco minutos |
| Generación real de recetas | Samsung Android | Correcto |
| Generación de otras ideas | Samsung Android | Correcto |
| Acceso de tester externo | iPhone de una compañera | Correcto |
| Acceso desde otros iPhone | Dispositivos externos | Intermitente; errores de propiedad o conexión |

### Incidencias detectadas

| ID | Problema | Diagnóstico | Acción aplicada | Estado |
|---|---|---|---|---|
| E-A2V-01 | El enlace compartido no cargaba en algunos dispositivos | Problema de acceso o conexión de Expo Go | Comprobar proyecto guardado, acceso público y conexión mediante QR | Parcialmente resuelto |
| E-A2V-02 | Expo Go indicaba que el proyecto pertenecía a otra cuenta | Restricción de propiedad o autenticación observada en iOS | Reintentar la conexión sin compartir credenciales | Intermitente |
| E-A2V-03 | Error de identificador useEffect6 declarado dos veces | Posible duplicación temporal del código durante una sesión de ejecución | Comprobar el archivo guardado y abrir una nueva sesión | No reproducido posteriormente; causa no confirmada |
| E-A2V-04 | Demora inicial de aproximadamente cinco minutos en Android | Causa exacta no confirmada; posible carga inicial de Expo | Esperar la conexión y comprobar la generación de recetas | Acceso conseguido |
| E-A2V-05 | Gemini devolvía errores HTTP 503 | Indisponibilidad temporal del proveedor | Reintento limitado y recetario local de respaldo, implementados previamente | Mitigado; no eliminado |

### Evidencia de funcionamiento de la IA

En las pruebas reales del 10 de diciembre se registraron respuestas HTTP 200 de Gemini, con tiempos de generación de 2421 ms y 7131 ms.

También se observaron respuestas HTTP 503 del proveedor. La aplicación mostró su recetario de respaldo en lugar de presentar las recetas locales como generadas por IA.

El 11 de diciembre se confirmó nuevamente la generación real de recetas y la función «Otras ideas» desde un teléfono Samsung externo.

### Resultados preliminares de la prueba cerrada

Fecha de corte: 11 de diciembre de 2026.

Evaluaciones recibidas: 3 de 5 previstas.

- Dos evaluaciones en iPhone y una en Android.
- Una evaluación en iPhone fue asistida desde el dispositivo del responsable.
- Todos los participantes confirmaron ser mayores de edad y aceptar participar voluntariamente.

| Indicador | Resultado preliminar |
|---|---|
| Facilidad de uso | 4,00/5 |
| Diseño visual | 4,00/5 |
| Utilidad de las recetas | 4,33/5 |
| Intención de uso cotidiano | 3,00/5 |
| Promedio simple de valoraciones | 76,67/100 |
| Recibieron recetas generadas con IA | 3/3 |
| Recibieron también recetas de respaldo | 2/3 |
| No reportaron errores | 2/3 |
| Reportaron problemas de apertura | 1/3 |

El promedio simple de valoraciones no corresponde a una puntuación SUS ni a una calificación académica.

### Observaciones de los usuarios

- Solicitud de mayor variedad de platos.
- Sugerencias para mejorar la claridad visual y los colores.
- Valoración favorable de la integración del formulario.
- Intención de uso cotidiano moderada.
- Necesidad de mejorar la experiencia de acceso mediante Expo Go.

Los resultados son preliminares y no permiten generalizar conclusiones debido al tamaño reducido de la muestra.

### Aprendizajes reutilizables para el skill

1. Comprobar la distribución desde dispositivos de terceros, no únicamente desde la cuenta del desarrollador.
2. Diferenciar errores de la aplicación, problemas de infraestructura y restricciones de las plataformas de distribución.
3. Verificar el acceso público antes de compartir una aplicación con los testers.
4. No considerar una conexión exitosa como garantía de disponibilidad permanente.
5. Registrar separadamente las pruebas asistidas y las independientes.
6. Distinguir las pruebas automatizadas de las pruebas realizadas en dispositivos físicos.
7. Mantener una alternativa funcional cuando un proveedor de IA presenta errores temporales.

### Decisiones del equipo

- Conservar la arquitectura móvil React Native/Expo.
- Mantener Gemini y Netlify sin modificaciones innecesarias.
- Continuar utilizando Expo Go como modalidad de prueba académica autorizada por el profesor.
- No compartir credenciales personales con los testers.
- Evitar nuevas funcionalidades hasta finalizar la recopilación de resultados.
- Incorporar las mejoras justificadas por los testers durante el Avance 3.

### Pendientes

- Recibir las dos evaluaciones restantes.
- Consolidar los resultados finales de la prueba cerrada.
- Verificar la reapertura independiente de la aplicación sin una sesión activa del editor.
- Completar las comprobaciones humanas de seguridad alimentaria y persistencia pendientes.
- Confirmar la rotación de cualquier clave API compartida accidentalmente durante el desarrollo.
- Preparar la demostración de cinco minutos.
- Crear la etiqueta avance-2.

**Estado:** validación real en curso. Aplicación funcional en los dispositivos probados, con limitaciones intermitentes de distribución mediante Expo Go.

## Registro 14 — Rotación de credenciales y validación real de seguridad

**Fecha:** 2026-12-11.
**Responsable:** Sebastián Zhindon.
**Aplicación:** CocinaU v0.3.0.
**Skill:** app-builder v1.2.3.
**Commit desplegado:** 02ee1d3.
**Deploy ID:** 6b1cc4c3d092121c756f55bb.

### Objetivo

Realizar una rotación preventiva de la clave API de Gemini y comprobar que la aplicación continúa funcionando después de revocar la credencial anterior.

### Procedimiento

1. Creación de una nueva clave en Google AI Studio.
2. Sustitución de GEMINI_API_KEY en el entorno de producción de Netlify.
3. Conservación de la variable como secreto.
4. Despliegue manual sin caché desde la rama avance-2.
5. Comprobación de generación de recetas desde un iPhone.
6. Revocación de la clave anterior.
7. Nueva validación de generación de recetas.
8. Revisión de los registros reales del servidor.

### Incidencia de despliegue

Los despliegues automáticos anteriores fueron cancelados porque Netlify no detectó cambios en el directorio base del servidor.

Se realizó un despliegue manual mediante la opción
"Retry without cache with latest branch commit".

Todas las etapas del despliegue finalizaron correctamente.

### Resultados reales de Gemini

| Hora Ecuador | ID | Tiempo IA | Resultado |
|---|---|---|---|
| 22:52:42 | 37e174c9 | 1691 ms | HTTP 200 |
| 22:54:34 | e4f6354b | 1529 ms | HTTP 200 |
| 22:54:49 | 2e3fa857 | 7331 ms | HTTP 200 tras reintento |
| 22:55:49 | 38c3f6a3 | 2653 ms | HTTP 200 |

Modelo: gemini-3.5-flash-lite.
Formato: legacy.
Nivel de razonamiento: MINIMAL.

Cuatro consultas exitosas, con un tiempo promedio
de generación de 3301 ms.

Tokens registrados en las consultas exitosas:
1584 de entrada y 1829 de salida.

### Validación del mecanismo de reintentos

La solicitud 2e3fa857 recibió inicialmente HTTP 503
con el mensaje "Authentication backend unavailable".

El segundo intento obtuvo HTTP 200, confirmando
el funcionamiento del mecanismo de recuperación
ante errores temporales del proveedor.

### Protección contra consumo excesivo

La aplicación mostró el recetario local de respaldo
al realizar consultas consecutivas por encima del
límite permitido.

Se observó una identificación clara de las recetas
locales y de las recetas generadas mediante IA.

### Resultado

Rotación de seguridad completada en producción.

La clave anterior fue revocada y se comprobó la
generación posterior de recetas mediante IA,
respaldada por registros HTTP 200.

No se modificó el código fuente ni se contrataron
servicios adicionales.

Los entornos secundarios de Netlify no fueron
verificados durante esta intervención.

No se publicaron claves API completas.

### Aprendizajes

- Los cambios de credenciales requieren verificar
  el funcionamiento del servidor publicado.
- Los cambios exclusivamente documentales pueden
  provocar que Netlify omita compilaciones.
- Los reintentos limitados permiten recuperar
  consultas ante errores temporales de Gemini.
- El recetario de respaldo permite conservar la
  funcionalidad cuando se limitan las consultas.
- Las evidencias visuales deben complementarse
  con registros técnicos del servidor.

---

## Registro 15 — Avance 3: actualización controlada a v0.4.0 y skill v2.0

**Fecha:** 2026-12-13.
**Responsables:** Sebastián Zhindon y Francisco Pazmiño (solicitud y revisión); agente de IA Claude (ejecución).
**Punto de partida:** rama `avance-3`, commit d8b5d6c (CocinaU v0.3.0, skill v1.2.3, recetario v3.1, privacidad v0.5, Expo SDK 58).
**Resultado:** CocinaU v0.4.0, skill v2.0 y recetario v4.0, **sin commit ni etiqueta** (por instrucción del equipo).

### Prompt (completo, tal como lo envió el equipo)

```text
Comenzamos oficialmente el Avance 3 de CocinaU, proyecto de Sistemas Inteligentes de la Universidad Espíritu Santo (UEES).

Integrantes: Sebastián Zhindon y Francisco Pazmiño.

## 1. Estado actual

Los avances 1 y 2 ya fueron entregados en Blackboard.

Repositorio:
https://github.com/sebastianzhindon/cocinau-app-builder

Rama de trabajo:
https://github.com/sebastianzhindon/cocinau-app-builder/tree/avance-3

Commit de partida: d8b5d6c.

Versiones actuales:

- CocinaU v0.3.0.
- Skill app-builder v1.2.3.
- Recetario v3.1.
- Política de privacidad v0.5.
- React Native y Expo SDK 58.

Recupera el repositorio y utiliza la skill app-builder existente. Lee primero el README, la bitácora, el documento de estado, los resultados de pruebas y los pendientes del equipo.

No reconstruyas el proyecto desde cero.

## 2. Resultados reales de la prueba cerrada

El profesor autorizó entre tres y cinco participantes mediante Expo Go para el Avance 2. Cerramos la prueba con tres evaluaciones auténticas, una de ellas asistida.

Resultados:

- Facilidad de uso: 4,00/5.
- Diseño visual: 4,00/5.
- Utilidad de las recetas: 4,33/5.
- Intención de uso cotidiano: 3,00/5.
- Promedio de las cuatro escalas: 76,67/100.
- Tres participantes recibieron recetas con IA.
- Dos recibieron también recetas locales.
- Dos no reportaron errores.
- Uno reportó problemas de apertura.

Las principales observaciones fueron la variedad de recetas, la claridad visual y las dificultades de acceso mediante Expo Go.

No inventes respuestas adicionales ni resultados de usuarios.

## 3. Mejoras de CocinaU

Realiza una actualización controlada a v0.4.0, priorizando:

- Mayor claridad visual y facilidad de uso.
- Mayor variedad de recetas locales, siempre que puedan revisarse adecuadamente.
- Coherencia entre ingredientes, cantidades, tiempos, utensilios y preparación.
- Revisión de restricciones alimentarias y consejos incompatibles con alergias o dietas.
- Advertencias de seguridad alimentaria, incluyendo temperaturas internas seguras cuando corresponda.
- Comunicación más clara del límite diario de consultas y del momento de restablecimiento, si este puede determinarse de manera fiable.
- Revisión de accesibilidad, áreas seguras y navegación.
- Corrección de problemas reproducibles sin introducir funcionalidades innecesarias.

Conserva la identidad visual, las seis pantallas, las ilustraciones y las funcionalidades actuales.

No elimines los datos persistentes de los usuarios al actualizar la aplicación.

No presentes la revisión automatizada del recetario como validación gastronómica humana.

## 4. Seguridad e infraestructura

El servidor de producción está operativo:

https://cocinau-app-builder.netlify.app/api/sugerir

Política de privacidad:
https://cocinau-app-builder.netlify.app/privacidad/

Formulario:
https://forms.gle/1KyT3tKTb4C377Vi7

Snack actual:
https://snack.expo.dev/@sebaszhindon/cocinau-movil

La clave API de Gemini fue rotada y validada exitosamente. No solicites claves ni modifiques credenciales.

Conserva las URL, las cuotas, los límites de consumo, los reintentos y el mecanismo de respaldo existentes.

Prioriza cambios del cliente móvil que no requieran desplegar nuevamente Netlify. Si detectas una modificación imprescindible del servidor, justifícala y sepárala del resto.

No contrates servicios ni incorpores dependencias innecesarias.

## 5. Skill app-builder v2.0

Evoluciona la skill incorporando los aprendizajes reales de los avances anteriores:

- Desarrollo web y móvil.
- Compatibilidad de dependencias.
- Validación previa de plataformas.
- Gestión segura de credenciales.
- Distribución y pruebas con usuarios.
- Persistencia y manejo de errores.
- Control de consumo de IA.
- Evidencias verificables.
- Reutilización por otros equipos.
- Criterios de aceptación y control de calidad.

Mantén la skill genérica e independiente de CocinaU.

Actualiza SKILL.md, CHANGELOG.md, referencias, scripts y plantillas según corresponda.

Prepara un paquete ZIP independiente de la skill v2.0, con instrucciones sencillas de instalación y utilización por otro equipo.

Prepara también un protocolo de portabilidad y una plantilla para recoger observaciones reales. No simules ni declares realizada la prueba externa.

## 6. Entregables académicos del Avance 3

Prepara:

1. Informe de la prueba cerrada con hallazgos, gravedad, correcciones aplicadas, verificación y versión correspondiente.
2. Nueva versión funcional de CocinaU.
3. Skill app-builder v2.0.
4. CHANGELOG actualizado.
5. Ficha de publicación con descripción corta y larga, ícono de 512 × 512 px, gráfico destacado de 1024 × 500 px, capturas y propuesta de clasificación de contenido y seguridad de datos.
6. Documentación de distribución alternativa mediante Expo Go, dejando pendiente confirmar su aceptación para el requisito de publicación final.
7. Paquete independiente para la prueba de portabilidad.
8. Borrador del informe técnico con estructura de 8 a 12 páginas y métricas disponibles.
9. Bitácora actualizada con prompts, errores, correcciones, decisiones y resultados reales.
10. Resultados de pruebas automatizadas de la nueva versión.
11. README, estado del proyecto y pendientes actualizados.

La consigna original solicita evidencia de envío a producción en una tienda. No inventes capturas de Google Play ni App Store. La adaptación de publicación final todavía debe confirmarse con el profesor.

No inventes tiempos históricos, costos, métricas de código ni pruebas físicas. Distingue las métricas medidas de las estimaciones y de los datos no registrados.

## 7. Pruebas y control de calidad

Ejecuta las pruebas automatizadas afectadas por las modificaciones.

Comprueba que:

- Se mantienen las funcionalidades existentes.
- La persistencia sigue funcionando.
- No hay claves API en los archivos.
- Los filtros alimentarios funcionan en los casos probados.
- El recetario es coherente.
- La versión Snack es compatible con SDK 58.
- No existen regresiones relevantes de navegación o diseño.

Separa las pruebas automatizadas de las comprobaciones que debemos realizar físicamente.

## 8. Forma de entrega del trabajo

Trabaja de manera autónoma y evita solicitar aprobaciones intermedias salvo que exista un bloqueo real.

Entrega:

- ZIP completo actualizado del proyecto.
- ZIP independiente de la skill v2.0.
- Archivos modificados de Expo Snack listos para reemplazar.
- Documentos académicos del Avance 3.
- Evidencias auténticas de las pruebas.
- Lista exacta de archivos modificados.
- Instrucciones de actualización en GitHub y Expo Snack.
- Lista breve de comprobaciones humanas pendientes.

No realices commits ni publiques cambios directamente. No crees todavía la etiqueta avance-3.

No modifiques main, la rama avance-2 ni las etiquetas avance-1 y avance-2.

El objetivo es terminar el Avance 3 y preparar la entrega final durante el domingo 13 de diciembre de 2026, dejando CocinaU estable para la presentación del miércoles 16.

Comienza recuperando el proyecto y ejecuta las mejoras de manera integral, sin reconstruir innecesariamente la aplicación.```

### Procedimiento del agente
1. Lectura del README, la bitácora, el estado, las pruebas y los pendientes. Línea base en d8b5d6c: Jest 45/45 y Vitest 59/59.
2. Análisis de los resultados de la prueba cerrada (3 evaluaciones) y revisión técnica del cliente.
3. Cambios solo en el cliente móvil (`movil/`) y regeneración de `snack/`. El servidor no se modificó (diff vacío).
4. Recetario v4.0 con 6 recetas nuevas y temperaturas de referencia de USDA FSIS (consultadas el 2026-12-13).
5. Skill v2.0: nuevas referencias, scripts, plantillas, INSTALAR.md y CHANGELOG, con 0 términos del caso CocinaU.
6. Documentos académicos, evidencias con huellas SHA-256 y paquetes de entrega.

### Hallazgos de la revisión del agente
| ID | Defecto | Gravedad | Corrección |
|---|---|---|---|
| E-A3-01 | Dos avisos rosados seguidos («generada con IA» y «alergias») en el detalle | 1 | Un solo aviso combinado |
| E-A3-02 | Una tarjeta de seguridad repetida por cada advertencia | 1 | Una tarjeta con viñetas |
| E-A3-03 | El tope diario del teléfono usaba la fecha UTC: en Ecuador se reiniciaba a las 19:00 | 2 | Fecha local; el límite global del servidor se comunica en la hora del teléfono |
| E-A3-04 | Contraste del texto secundario mejorable (5,4:1) | 1 | Gris #5A544C (6,9:1) |
| E-A2V-03 (prevención) | Riesgo de pegar `App.js` dos veces en Snack | 3 | Marca final, error en el generador y prueba TM-24 |

### Errores del propio agente durante el trabajo
- Escribió el dato de prueba de TM-23 con un formato de almacén que no existe (`{version, datos}`); la prueba falló y se corrigió al formato real.
- La receta de tallarín nueva no mencionaba «fideo» en los pasos; la prueba de coherencia TM-20 lo detectó y se corrigió el texto.
- El render web intentó llamar a la URL de producción (bloqueada desde el entorno). Se usó una copia temporal sin URL y otra con un servidor **simulado** local; **la producción no se llamó** en este avance.
- Un selector de Playwright ambiguo y un código de salida mal capturado en la autoprueba de los scripts; ambos se corrigieron antes de guardar las evidencias.

### Decisiones
- Sin despliegue en Netlify: el servidor acepta `movil/0.4.0` mientras `VERSION_MINIMA_APP` ≤ 0.4.0 (valor en producción no verificable por el agente).
- Hora de reinicio: solo se muestra cuando se puede saber con certeza (el tope del teléfono y el límite diario del servidor). Para la cuota de Google se dice «más tarde».
- No se añadieron funciones por la intención de uso de 3,00/5: no hay datos sobre su causa.
- La revisión automática del recetario **no** se presenta como validación gastronómica.
- No se simuló la prueba de portabilidad ni se crearon capturas de tiendas.

### Resultados verificables
| Prueba | Resultado |
|---|---|
| Jest app | 55/55 |
| Jest Snack | 26/26 |
| Vitest servidor (Gemini simulado) | 59/59 |
| Tamaños en render web | 40/40 |
| Secretos | 0 |
| Skill: términos del caso | 0 en 33 archivos |
| Dispositivos físicos con v0.4.0 | **No realizados (pendiente)** |

Tiempo invertido por el equipo y costo: no registrado / $0 adicional.

### Aprendizajes
- Las fechas de los límites deben calcularse en la misma zona horaria en que se comunican al usuario.
- Un archivo largo para pegar necesita una marca final verificable.
- Las pruebas de coherencia del contenido detectan errores reales, pero no sustituyen el criterio humano.
```
## Registro 16 — Validación física, reutilización y cierre documental del Avance 3

**Fecha:** 13 de diciembre de 2026.

**Responsable:** Sebastián Zhindon.

**Herramientas:** ChatGPT, Claude, Expo Snack, Expo Go y GitHub.

**Versiones:** CocinaU v0.4.0, app-builder v2.0 y recetario v4.0.

### Objetivo

Validar las mejoras del Avance 3, comprobar el funcionamiento en dispositivos físicos y evaluar la reutilización de la skill en una aplicación diferente.

### Acciones y resultados

- Actualización del código y la documentación en la rama `avance-3`.
- Actualización de Expo Snack a CocinaU v0.4.0.
- Apertura comprobada en iPhone y Android.
- Generación de recetas con Gemini en iPhone.
- Verificación del contador de consultas y del recetario sin conexión.
- Persistencia de datos confirmada por el responsable.
- Actualización de la skill app-builder v2.0 en Claude.
- Creación de TareaU v0.1.0 en una conversación independiente, utilizando la misma skill.
- TareaU generó nueve historias de usuario y reportó 36 pruebas automatizadas aprobadas.
- Revisión documental asistida por IA de las 27 recetas de CocinaU.
- Incorporación de capturas físicas a las evidencias de la ficha de publicación.

### Errores y correcciones

Durante la carga de evidencias en GitHub, la carpeta `validacion-real` se ubicó inicialmente en la raíz del repositorio. Se corrigió su ubicación y se eliminó la copia duplicada.

En TareaU, Claude reportó dos errores relacionados con la pérdida del foco del teclado al editar o completar entregas. Ambos fueron corregidos durante sus pruebas automatizadas.

### Evidencias

`docs/evidencias/avance-3/validacion-real/`

### Aprendizajes

La skill puede adaptarse a diferentes problemas y tecnologías. La reutilización con TareaU permitió aplicar la metodología a una PWA de organización académica, sin depender del código de CocinaU.

La revisión humana y las pruebas físicas siguen siendo necesarias para complementar los resultados automatizados.

### Limitaciones

- TareaU constituye una prueba interna de reutilización, no una evaluación externa independiente.
- La aceptación de Expo Go como alternativa de publicación final permanece pendiente de confirmación docente.
- La revisión gastronómica fue documental y asistida por IA, sin preparación física de las recetas.
- Las comprobaciones de VoiceOver, TalkBack y acceso con el editor cerrado permanecen pendientes.
- Tiempo total de trabajo: no registrado con precisión.

### Decisión

Conservar CocinaU v0.4.0 como versión estable para la presentación académica, evitando cambios innecesarios en el código y el servidor.
