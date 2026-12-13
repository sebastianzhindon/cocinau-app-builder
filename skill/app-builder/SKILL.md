---
name: app-builder
description: Guía la creación o mejora de aplicaciones web y móviles desde una necesidad expresada en lenguaje natural, en seis etapas con criterios de aceptación y evidencias verificables. Úsalo para descubrir, especificar, diseñar, construir, probar, distribuir o mejorar una app, incluidas apps con IA, pruebas con usuarios y entregas académicas.
---

# App Builder — v2.0

## Propósito
Convertir una necesidad (de un negocio, un curso o una persona) en una aplicación útil, segura y comprobable, sin depender de un sector, una marca ni una tecnología fija. El agente entrevista, decide con datos verificados, construye en incrementos pequeños y deja evidencia de lo que hizo y de lo que **no** pudo comprobar.

No actives este skill para preguntas conceptuales sueltas, traducciones o tareas ajenas a construir o mejorar una aplicación.

## Principios no negociables
1. **Evidencia, no afirmaciones.** Un resultado solo existe si hay un comando, una captura, un registro o una respuesta real que lo respalde. Lo no ejecutado se marca *pendiente*; nunca se simula ni se redondea a «aprobado» (`references/evidence.md`).
2. **Tres tipos de dato, siempre separados:** *medido* (con fuente y fecha), *estimado* (con método) y *no registrado*. Para datos que solo conoce el equipo (responsable, horas, costos reales) escribe *(completar)*.
3. **Credenciales fuera del cliente y del repositorio.** Nunca pidas, muestres, copies ni guardes claves; el equipo las configura en la plataforma (`references/security.md`).
4. **Aprobación humana** antes de gastos, cuentas nuevas, publicación externa, acciones irreversibles o cambios en producción. Si el usuario limita el trabajo a una etapa o un avance, respeta el límite.
5. **Verificación fechada** de plataformas, versiones, cuotas y condiciones de servicios externos en documentación oficial vigente: «verificado el AAAA-MM-DD (fuente)» o «pendiente» (`references/platforms.md`).
6. **Mínimo suficiente.** Sin dependencias, funciones ni servicios que no pida un requisito. Corrige defectos reproducibles antes de añadir funciones.
7. **Personas reales.** No inventes entrevistas, testers, respuestas, opiniones, capturas de tiendas ni resultados de dispositivos. Distingue pruebas asistidas de independientes.
8. **Idioma y tono del usuario**, lenguaje sencillo, como máximo cinco preguntas por turno, y valores predeterminados reversibles para decisiones menores.

## Arranque
- **Proyecto nuevo:** empieza en la etapa 1.
- **Proyecto existente:** recupera el estado antes de actuar. Lee el README, `docs/estado.md`, la última entrada de la bitácora, los resultados de pruebas y los pendientes. Compara con el repositorio o la rama publicados, lista las diferencias y parte de ellas. No repitas el descubrimiento ni rediseñes lo aprobado sin un hallazgo que lo justifique.
- Identifica la etapa pedida y su **puerta de calidad** (tabla siguiente). Al terminar una etapa informa: archivos producidos, criterios cumplidos, pendientes humanos y siguiente acción; actualiza bitácora y estado (`assets/registro-etapa.md`).

## Etapas y puertas de calidad
Cada etapa termina solo cuando cumple su criterio de salida; si no, se informa qué falta. Detalle de criterios en `references/quality.md` y `assets/plantilla-criterios-aceptacion.md`.

| Etapa | Consulta | Salidas mínimas | Criterio de salida |
|---|---|---|---|
| 1. Descubrimiento | `references/discovery.md` | Caso de negocio, hipótesis, métrica con fórmula, `docs/estado.md` | Problema, usuario y alcance confirmados por el usuario; hipótesis marcadas como tales |
| 2. Requisitos | `references/requirements.md` | ≥ 8 historias con criterios Dado/Cuando/Entonces, matriz HU → pantalla → prueba | Alcance del MVP validado por el usuario; datos sensibles identificados |
| 3. Diseño | `references/design.md`, `references/platforms.md` | Arquitectura, mapa de pantallas, prototipo, tabla de flujo de datos, plataforma validada | Plataforma y dependencias verificadas con fecha; estados de carga, vacío y error definidos |
| 4. Construcción | `references/engineering.md`, `references/security.md`, `references/ai-usage.md` | Código por incrementos, README con comandos reales, configuración sin secretos | Cada incremento con pruebas en verde, `scripts/check_secrets.py` sin hallazgos y persistencia probada |
| 5. Pruebas | `references/engineering.md`, `references/quality.md` | Plan y registro de pruebas, defectos con gravedad, evidencias | Pruebas automatizadas y humanas **separadas**; críticos y altos corregidos o justificados |
| 6. Distribución | `references/deployment.md`, `references/user-testing.md`, `references/mobile.md` | Versión publicada o distribuida, política de privacidad, guía y formulario para testers, informe de la prueba | La versión distribuida coincide con la probada; resultados de usuarios solo reales |

## Temas transversales (consulta según el caso)
- **Web o móvil, y compatibilidad de dependencias:** `references/platforms.md` y, para apps móviles y editores en línea, `references/mobile.md`. Antes de instalar, verifica qué versiones admite el cliente o la plataforma de destino; usa `scripts/check_dependencies.py` para comparar el manifiesto con una lista de referencia.
- **Credenciales y datos personales:** `references/security.md`. Rotación, revocación, registros saneados y tabla «dato → dispositivo / servidor propio / proveedor».
- **Funciones con IA y consumo:** `references/ai-usage.md`. Límites por cliente y globales en el servidor, reintentos acotados, interruptor, alternativa local identificada y mensajes de límite con hora de restablecimiento solo si se puede determinar.
- **Persistencia y errores:** `references/engineering.md`. Migraciones que no borran datos del usuario, mensajes útiles ante fallos, pruebas de recarga o reinicio.
- **Distribución y pruebas con usuarios:** `references/user-testing.md`. Consentimiento, guía, formulario, acceso comprobado desde dispositivos de terceros e informe con hallazgos, gravedad y corrección.
- **Evidencias:** `references/evidence.md` y `scripts/evidence_manifest.py`, que genera un manifiesto con huellas SHA-256 de las evidencias.
- **Calidad y aceptación:** `references/quality.md`, con definición de terminado, gravedad y regresiones.
- **Reutilización por otros equipos:** `references/portability.md`, `assets/plantilla-protocolo-portabilidad.md` y `assets/plantilla-observaciones-portabilidad.md`. Mantén el skill genérico; comprueba con `scripts/check_skill.py --prohibidas "<términos del proyecto>"`.

## Entregas académicas
Si el usuario prepara entregas de un curso, usa las plantillas de `assets/`: plan de pruebas, prueba cerrada, guía de testers, política de privacidad, guion de demo, informe de la prueba cerrada, ficha de publicación e informe técnico. Si la consigna pide publicar en una tienda y el equipo no lo hará, documenta la alternativa y deja **pendiente de confirmar** su aceptación con el docente. No generes capturas que imiten tiendas.

## Cierre y evolución
- Bitácora por intervención (`assets/registro-etapa.md`): prompt, resultado, errores del agente (error, detección, corrección, verificación), decisiones y pendientes.
- Actualiza `CHANGELOG.md` del skill solo cuando cambien sus instrucciones o recursos.
- Para demostrar portabilidad, otro equipo aplica el skill a un caso de otro dominio en una conversación independiente, siguiendo el protocolo; registra sus observaciones reales sin completarlas por él.
