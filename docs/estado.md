# Estado del proyecto — CocinaU

**Última actualización:** 2026-12-13.
**Entrega:** Avance 3 — Actualización controlada, skill v2.0 y preparación de la publicación.
**Aplicación:** v0.4.0 (código listo y con pruebas automatizadas; pendiente de verificar en dispositivos).
**Skill app-builder:** v2.0.
**Recetario:** v4.0 (27 recetas; revisión gastronómica humana pendiente).
**Integrantes:** Sebastián Zhindon y Francisco Pazmiño.
**Meta de cierre:** domingo 13 de diciembre de 2026 · **Presentación:** miércoles 16 de diciembre de 2026.

## Estado general

La v0.4.0 incorpora las correcciones derivadas de la prueba cerrada (variedad de recetas y claridad visual) y de una revisión técnica (reinicio del tope diario en hora local y comunicación de los límites de consultas). Solo cambió el cliente móvil: el servidor de Netlify no se modificó y acepta la v0.4.0 sin un nuevo despliegue. Las pruebas automatizadas están en verde (Jest 55/55, Snack 26/26, Vitest 59/59). La verificación en un iPhone y un Android reales, la revisión gastronómica humana y la prueba de portabilidad con un equipo externo están **pendientes**.

Los avances 1 y 2 se conservan en las etiquetas `avance-1` y `avance-2`. Los cambios del Avance 3 están en la rama `avance-3`, aún sin confirmar (sin commit) y sin etiqueta.

## 1. Estado de las etapas del skill

| Etapa | Estado | Entregables |
|---|---|---|
| 1. Descubrimiento | Completada documentalmente; hipótesis pendientes de validación | Caso de negocio y guion de entrevistas |
| 2. Requisitos | Completada | 10 historias de usuario, criterios de aceptación y requisitos técnicos |
| 3. Arquitectura y diseño | Completada | Arquitectura móvil, mapa de pantallas, identidad visual y prototipos |
| 4. Construcción | v0.4.0 construida | Aplicación móvil, servidor sin cambios, versión Snack y skill v2.0 |
| 5. Pruebas | Automatizadas en verde; físicas de v0.4.0 pendientes | `docs/avance-3/pruebas-avance-3.md` |
| 6. Distribución | Expo Go operativa con incidencias; tienda no publicada; aceptación del profesor pendiente | Ficha de publicación y guía de Expo Go |

## Avance 3 — Estado de los entregables

| # | Entregable | Estado | Documento |
|---|---|---|---|
| 1 | Informe de la prueba cerrada | Listo | `docs/avance-3/informe-prueba-cerrada.md` |
| 2 | Nueva versión funcional v0.4.0 | Lista; verificación física pendiente | `CHANGELOG.md`, `movil/`, `snack/` |
| 3 | Skill v2.0 | Lista | `skill/app-builder/` |
| 4 | CHANGELOG (app y skill) | Listo | `CHANGELOG.md`, `skill/app-builder/CHANGELOG.md` |
| 5 | Ficha de publicación | Lista; capturas de dispositivo pendientes | `docs/avance-3/ficha-publicacion.md` |
| 6 | Distribución alternativa con Expo Go | Lista; **aceptación del profesor pendiente** | `docs/avance-3/distribucion-expo-go.md` |
| 7 | Paquete de portabilidad | Listo; **prueba externa pendiente** | `docs/avance-3/portabilidad/` |
| 8 | Borrador del informe técnico | Borrador; secciones *(completar)* | `docs/avance-3/informe-tecnico-borrador.md` |
| 9 | Bitácora | Registro 15 añadido | `docs/bitacora-ia.md` |
| 10 | Pruebas automatizadas | 140/140 ejecuciones aprobadas | `docs/evidencias/avance-3/` |
| 11 | README, estado y pendientes | Actualizados | `README.md`, este archivo, `docs/avance-3/pendientes-equipo.md` |

> Las secciones 2 a 6 conservan el estado del Avance 2 como referencia histórica.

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

## 7. Pendientes del Avance 3

Ver `docs/avance-3/pendientes-equipo.md`. Los principales:

1. Revisar y confirmar los cambios en la rama `avance-3` (sin tocar `main`, `avance-2` ni las etiquetas).
2. Actualizar Snack y verificar v0.4.0 en un iPhone y un Android.
3. Revisión gastronómica humana de las 27 recetas.
4. Confirmar con el profesor la distribución por Expo Go.
5. Coordinar la prueba de portabilidad con un equipo externo.
6. Completar el informe técnico y crear la etiqueta `avance-3` al cerrar.

## 8. Enlaces y documentación

- Aplicación: https://snack.expo.dev/@sebaszhindon/cocinau-movil
- Repositorio: https://github.com/sebastianzhindon/cocinau-app-builder
- Privacidad: https://cocinau-app-builder.netlify.app/privacidad/
- Evaluación: https://forms.gle/1KyT3tKTb4C377Vi7

## 9. Control de versiones y costos

- `main`: trabajo original del Avance 1 (sin cambios).
- Etiquetas `avance-1` y `avance-2`: intactas.
- Rama actual: `avance-3`. Etiqueta `avance-3`: pendiente, se creará al cerrar.

Gasto adicional: $0. No se contrataron servicios ni se añadieron dependencias.

---

CocinaU — Menos vueltas. Más sabor.
