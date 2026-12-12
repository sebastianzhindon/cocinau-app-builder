
# Estado del proyecto — CocinaU

**Última actualización:** 2026-12-11.
**Entrega:** Avance 2 — Aplicación funcional y prueba cerrada.
**Aplicación:** v0.3.0.
**Skill app-builder:** v1.2.3.
**Recetario:** v3.1.
**Integrantes:** Sebastián Zhindon y Francisco Pazmiño.

## Estado general

CocinaU cuenta con una aplicación móvil funcional desarrollada mediante React Native y Expo SDK 58, persistencia local, generación real de recetas mediante Gemini y un servidor HTTPS publicado en Netlify.

Se completaron las pruebas físicas en iPhone y Android, la validación de persistencia en iPhone, la prueba cerrada con tres evaluaciones reales y la rotación preventiva de la clave API de producción.

El proyecto se encuentra en la fase de cierre documental del Avance 2.

El Avance 1 permanece conservado mediante la etiqueta avance-1.

## 1. Estado de las etapas del skill

| Etapa | Estado | Entregables |
|---|---|---|
| 1. Descubrimiento | Completada documentalmente; hipótesis pendientes de validación | Caso de negocio y guion de entrevistas |
| 2. Requisitos | Completada | 10 historias de usuario, criterios de aceptación y requisitos técnicos |
| 3. Arquitectura y diseño | Completada | Arquitectura móvil, mapa de pantallas, identidad visual y prototipos |
| 4. Construcción | Completada para el alcance del Avance 2 | Aplicación móvil, servidor, versión Snack y skill v1.2.3 |
| 5. Pruebas | Ejecutada con limitaciones documentadas | Pruebas automatizadas, dispositivos físicos y evaluaciones de usuarios |
| 6. Despliegue | Servidor publicado y distribución de prueba operativa con incidencias | Netlify, Expo Snack, Expo Go y política de privacidad |

## 2. Avance 1 — Estado académico

- [x] Caso de negocio en PDF de dos páginas.
- [x] Skill V1 con las seis etapas.
- [x] Diez historias de usuario con criterios verificables.
- [x] Mapa de pantallas.
- [x] Prototipo de baja fidelidad.
- [x] Identidad visual y propuesta complementaria.
- [x] Bitácora de uso de IA.
- [x] Repositorio GitHub.
- [x] Etiqueta avance-1.
- [x] Entrega académica realizada según lo informado por el equipo.

Las entrevistas iniciales y la validación de las hipótesis comerciales permanecen pendientes.

El PDF original y la etiqueta avance-1 se conservaron sin modificaciones.

## 3. Avance 2 — Estado académico

- [x] Aplicación móvil con React Native y Expo SDK 58.
- [x] Seis pantallas con navegación funcional.
- [x] Persistencia mediante AsyncStorage.
- [x] Persistencia comprobada físicamente en iPhone.
- [x] Función inteligente operativa mediante Gemini.
- [x] Servidor HTTPS publicado en Netlify.
- [x] Claves API protegidas en el servidor.
- [x] Rotación preventiva de la clave API de producción.
- [x] Recetario de respaldo con 21 recetas.
- [x] Skill actualizado a v1.2.3.
- [x] Scripts, referencias y plantillas reutilizables.
- [x] CHANGELOG actualizado.
- [x] Mínimo de cinco pruebas automatizadas superado.
- [x] Errores reales del agente documentados.
- [x] Bitácora actualizada con 14 registros.
- [x] Política de privacidad publicada.
- [x] Versión compartida mediante Expo Snack.
- [x] Validación física en iPhone y Android.
- [x] Prueba cerrada consolidada con tres evaluaciones reales.
- [x] Evidencias de funcionamiento incorporadas al repositorio.
- [x] Guion de demostración de cinco minutos preparado.
- [ ] Demostración académica realizada.
- [ ] Etiqueta avance-2.
- [ ] Entrega académica del Avance 2.

La prueba cerrada se realizó con tres participantes, dentro del rango de tres a cinco autorizado por el profesor según lo comunicado por el equipo.

Una evaluación fue asistida. No se acreditan tres instalaciones independientes.

## 4. Resultados de pruebas

### Automatizadas

| Componente | Resultado reportado |
|---|---:|
| Jest móvil | 45/45 |
| Jest Snack | 23/23 |
| Vitest servidor | 59/59 |
| Total de ejecuciones aprobadas | 127/127 |
| Render web de distintos tamaños | 40/40 |
| Detección de secretos | 0 hallazgos |

Las pruebas fueron ejecutadas por el agente el 10 de diciembre de 2026.

Las pruebas del servidor utilizaron Gemini simulado. El total incluye casos compartidos entre la aplicación móvil y Snack.

Las pruebas de la PWA anterior constituyen evidencia histórica y no se incluyen en este total.

### Dispositivos físicos

- Apertura y navegación en iPhone y Android.
- Agregar y eliminar ingredientes.
- Generación real de recetas.
- Consulta de ingredientes y preparación.
- Guardado de favoritas.
- Registro de recetas cocinadas.
- Modificación de preferencias.
- Acceso a política de privacidad y formulario.
- Persistencia de despensa, favoritas y resumen de preferencias en iPhone.
- Activación del recetario de respaldo ante indisponibilidad o límites de consultas.

### Servidor e inteligencia artificial

El 11 de diciembre de 2026 se realizó un nuevo despliegue de producción tras sustituir la clave API.

Se registraron cuatro consultas exitosas con HTTP 200 y un tiempo promedio de generación de aproximadamente 3,30 segundos.

Una consulta recibió inicialmente HTTP 503 y se recuperó mediante el mecanismo automático de reintento.

La credencial anterior fue revocada y se comprobó posteriormente el funcionamiento de Gemini.

## 5. Resultados de la prueba cerrada

| Indicador | Resultado |
|---|---:|
| Participantes | 3 |
| Facilidad de uso | 4,00/5 |
| Diseño visual | 4,00/5 |
| Utilidad de las recetas | 4,33/5 |
| Intención de uso cotidiano | 3,00/5 |
| Promedio de las cuatro escalas | 76,67/100 |
| Recibieron recetas con IA | 3/3 |
| Recibieron recetas locales | 2/3 |
| Sin errores reportados | 2/3 |
| Problemas de apertura | 1/3 |

La recolección de respuestas del Avance 2 se considera cerrada por decisión del equipo.

La meta interna inicial de cinco participantes se sustituyó por tres evaluaciones auténticas, dentro del rango académico comunicado.

Los resultados son exploratorios y no constituyen una medición representativa ni una puntuación SUS.

## 6. Limitaciones técnicas y de validación

Las siguientes comprobaciones permanecen pendientes o parciales:

- Revisión gastronómica humana definitiva de las 21 recetas.
- Pruebas físicas específicas de filtros veganos y alergia al pescado.
- Pruebas físicas de filtrado de consejos y sugerencias.
- Funcionamiento sin conexión en un dispositivo físico.
- Accesibilidad mediante VoiceOver y TalkBack.
- Distribución independiente y estable con el editor cerrado.
- Verificación de entornos secundarios de Netlify.
- Registro individual completo de la meta interna de 20 consultas reales.
- Validación de las hipótesis mediante entrevistas.

Los filtros alimentarios son preventivos y no garantizan la ausencia de alérgenos.

Las incidencias de acceso mediante Expo Go y la disponibilidad variable de Gemini permanecen documentadas.

Estas limitaciones no se presentan como verificaciones completadas.

## 7. Pendientes inmediatos de cierre

1. Consolidar el documento de pendientes del equipo.
2. Revisar la correspondencia entre los requisitos académicos y los entregables.
3. Crear la etiqueta avance-2 sobre el commit definitivo.
4. Preparar los enlaces y el documento de entrega.
5. Realizar la demostración académica cuando corresponda.

No se requieren nuevas funcionalidades ni despliegues para continuar con el cierre documental.

## 8. Plan preliminar del Avance 3

- Analizar las observaciones de los participantes.
- Priorizar las mejoras de experiencia de usuario.
- Revisar la estabilidad de la distribución.
- Completar las verificaciones técnicas pertinentes.
- Evaluar mejoras en la variedad y coherencia de las recetas.
- Evolucionar el skill hacia su versión v2.
- Validar la reutilización del skill mediante otro equipo.
- Preparar los resultados de la prueba de reutilización.
- Avanzar en el informe técnico final.
- Confirmar las condiciones académicas de publicación y distribución.
- Crear la etiqueta avance-3 al finalizar esa etapa.

Este apartado constituye una planificación preliminar y no acredita actividades ejecutadas del Avance 3.

## 9. Enlaces y documentación

- Aplicación: https://snack.expo.dev/@sebaszhindon/cocinau-movil
- Repositorio: https://github.com/sebastianzhindon/cocinau-app-builder
- Privacidad: https://cocinau-app-builder.netlify.app/privacidad/
- Evaluación: https://forms.gle/1KyT3tKTb4C377Vi7

### Documentos de referencia

- README.md
- docs/arquitectura.md
- docs/requisitos.md
- docs/seguridad-privacidad.md
- docs/bitacora-ia.md
- docs/pruebas-avance-2-movil.md
- docs/guion-demo-avance-2.md
- docs/avance-2/pendientes-equipo.md
- docs/evidencias/avance-2-movil/
- skill/app-builder/SKILL.md
- skill/app-builder/CHANGELOG.md

## 10. Control de versiones y costos

- Rama principal: main.
- Rama actual: avance-2.
- Etiqueta histórica: avance-1.
- Etiqueta del segundo avance: pendiente de creación.

El proyecto mantiene el objetivo de cero dólares de gasto adicional.

No se han contratado servicios de pago ni implementado suscripciones comerciales.

---

CocinaU — Menos vueltas. Más sabor.
