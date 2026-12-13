# Estado del proyecto — CocinaU

**Última actualización:** 2026-12-13.  
**Entrega actual:** Avance 3.  
**Aplicación:** v0.4.0.  
**Skill app-builder:** v2.0.  
**Recetario:** v4.0 (27 recetas).  
**Integrantes:** Sebastián Zhindon y Francisco Pazmiño.  
**Universidad:** Universidad Espíritu Santo (UEES).  
**Materia:** Sistemas Inteligentes.  
**Presentación final:** miércoles 16 de diciembre de 2026.

## 1. Estado general

CocinaU v0.4.0 se encuentra disponible mediante Expo Snack y Expo Go. Su funcionamiento ha sido comprobado parcialmente en dispositivos físicos iPhone y Android.

La actualización incorpora mejoras derivadas de la prueba cerrada, incluyendo mayor variedad de recetas, mejor contraste visual, simplificación de advertencias y comunicación de los límites de consultas a la IA.

El servidor de Netlify permanece sin modificaciones y se comprobó la generación de recetas mediante Gemini desde la nueva versión móvil.

Los avances 1 y 2 fueron entregados en Blackboard. Sus etiquetas permanecen intactas.

Los cambios del Avance 3 están incorporados en la rama `avance-3`. La etiqueta correspondiente se creará durante el cierre académico.

## 2. Estado de las etapas del skill

| Etapa | Estado | Entregables |
|---|---|---|
| Descubrimiento | Completada documentalmente | Caso de negocio e hipótesis |
| Requisitos | Completada | 10 historias de usuario |
| Arquitectura y diseño | Completada | Arquitectura, identidad y prototipos |
| Construcción | Completada | CocinaU v0.4.0 y skill v2.0 |
| Pruebas | Automatizadas y físicas parciales | Resultados y evidencias |
| Distribución | Operativa mediante Expo Go | Ficha y guía de distribución |

La validación comercial mediante entrevistas permanece pendiente.

## 3. Avances académicos

| Entrega | Actividad | Estado |
|---|---|---|
| Avance 1 | Actividad 2 | Entregado en Blackboard |
| Avance 2 | Actividad 3 | Entregado en Blackboard |
| Avance 3 | Actividad 4 | Cierre documental |
| Evaluación entre compañeros | Por confirmar | Pendiente |
| Entrega final | Examen | En preparación |

Las etiquetas `avance-1` y `avance-2` conservan las versiones entregadas.

## 4. Resultados de la prueba cerrada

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

La prueba cerrada se realizó dentro del rango de tres a cinco participantes autorizado por el profesor, según lo comunicado por el equipo.

Una evaluación fue asistida. Los resultados son exploratorios y no constituyen una medición representativa ni una puntuación SUS.

## 5. Evolución de CocinaU

| Componente | Avance 2 | Avance 3 |
|---|---|---|
| Aplicación | v0.3.0 | v0.4.0 |
| Skill | v1.2.3 | v2.0 |
| Recetario | 21 recetas | 27 recetas |
| Contraste mínimo reportado | 5,4:1 | 6,9:1 |
| Contador visible de consultas | No | Sí |
| Reinicio del límite local | 19:00 en Ecuador | Medianoche local |
| Advertencias | Separadas | Simplificadas |
| Pruebas automatizadas aprobadas | 127 | 140 |

Las mejoras responden a observaciones de los testers y hallazgos técnicos del equipo.

Las incidencias de distribución mediante Expo Go no se consideran completamente resueltas.

## 6. Pruebas automatizadas del Avance 3

| Componente | Resultado reportado |
|---|---:|
| Aplicación móvil | 55/55 |
| Expo Snack | 26/26 |
| Servidor Netlify | 59/59 |
| Total de ejecuciones aprobadas | 140/140 |
| Render web de distintos tamaños | 40/40 |
| Detección de secretos | 0 hallazgos |

Las pruebas fueron ejecutadas por Claude y sus resultados se incorporaron al repositorio.

Las pruebas del servidor utilizaron Gemini simulado. El total incluye casos compartidos entre la aplicación móvil y Snack.

## 7. Validación física del Avance 3

Comprobaciones realizadas el 13 de diciembre de 2026:

- Apertura de CocinaU v0.4.0 en iPhone.
- Apertura de CocinaU v0.4.0 en Android, confirmada por el responsable.
- Despensa con 16 ingredientes en iPhone.
- Generación de recetas mediante IA.
- Guardado de recetas favoritas.
- Visualización del contador de consultas.
- Información sobre renovación a medianoche.
- Activación del recetario sin conexión en iPhone.
- Configuración de preferencias.
- Conservación de datos al cerrar y reabrir la aplicación, según las comprobaciones del responsable.
- Datos locales independientes entre dispositivos.

Evidencias: [Validación física](evidencias/avance-3/validacion-real/).

La validación física es parcial. No se consideran verificadas todas las combinaciones de restricciones alimentarias, accesibilidad ni distribución independiente.

## 8. Reutilización de la skill

Se realizó una prueba interna utilizando app-builder v2.0 en una conversación independiente de Claude.

El resultado fue TareaU v0.1.0, una PWA destinada a organizar tareas y exámenes universitarios.

| Indicador | Resultado |
|---|---|
| Aplicación generada | TareaU v0.1.0 |
| Historias de usuario | 9 |
| Pruebas de lógica | 19/19 reportadas |
| Pruebas de navegador | 17/17 reportadas |
| Errores corregidos | 2 |
| Infraestructura adicional contratada | Ninguna |

Se conservaron el código, las capturas, la documentación y los resultados de pruebas.

Esta experiencia demuestra la reutilización interna de la skill en otro contexto y tecnología. No sustituye automáticamente la prueba externa exigida en la consigna original.

La portabilidad con otro equipo permanece pendiente o sujeta a la aceptación de una modalidad alternativa por el profesor.

## 9. Revisión gastronómica

Se efectuó una revisión documental asistida por ChatGPT de las 27 recetas del recetario v4.0.

- 16 recetas presentan coherencia general.
- 11 presentan observaciones o recomendaciones de mejora.
- Se documentaron recomendaciones sobre temperaturas, tiempos de cocción y alérgenos.

Las recomendaciones no se presentan como correcciones implementadas.

La revisión no incluyó preparación física de las recetas ni certificación gastronómica humana definitiva.

Los filtros alimentarios son preventivos y no garantizan la ausencia de alérgenos.

## 10. Entregables del Avance 3

| Entregable | Estado |
|---|---|
| Informe de prueba cerrada | Preparado |
| CocinaU v0.4.0 | Actualizada y probada parcialmente |
| Skill app-builder v2.0 | Actualizada e instalada en Claude |
| CHANGELOG | Actualizado |
| Ficha de publicación | Preparada con referencias a evidencias reales |
| Distribución mediante Expo Go | Operativa; aceptación final pendiente |
| Paquete de portabilidad | Preparado |
| Reutilización interna con TareaU | Documentada |
| Portabilidad externa | Pendiente |
| Borrador del informe técnico | Preparado, pendiente de consolidación |
| Bitácora de IA | Registros 15 y 16 incorporados |
| Evidencias físicas | Incorporadas |
| Revisión documental del recetario | Realizada |
| Etiqueta avance-3 | Pendiente |
| Entrega en Blackboard | Pendiente |

## 11. Limitaciones y pendientes

- Confirmar con el profesor la aceptación de Expo Go como alternativa a la publicación en tiendas.
- Confirmar la modalidad aceptada para la prueba de portabilidad.
- Completar la revisión gastronómica humana.
- Atender las recomendaciones de seguridad alimentaria documentadas.
- Comprobar VoiceOver y TalkBack.
- Verificar filtros específicos de dieta y alergias en dispositivos físicos.
- Verificar la distribución independiente con el editor de Expo Snack cerrado.
- Completar la validación de las hipótesis comerciales mediante entrevistas.
- Consolidar el informe técnico y la presentación final.
- Confirmar las condiciones de la evaluación individual entre compañeros.

No se ha publicado CocinaU en Google Play ni App Store.

## 12. Enlaces principales

- [Repositorio GitHub](https://github.com/sebastianzhindon/cocinau-app-builder)
- [Aplicación CocinaU](https://snack.expo.dev/@sebaszhindon/cocinau-movil)
- [Política de privacidad](https://cocinau-app-builder.netlify.app/privacidad/)
- [Formulario de evaluación](https://forms.gle/1KyT3tKTb4C377Vi7)
- [Informe de prueba cerrada](avance-3/informe-prueba-cerrada.md)
- [Ficha de publicación](avance-3/ficha-publicacion.md)
- [Skill app-builder](../skill/app-builder/SKILL.md)
- [Bitácora de IA](bitacora-ia.md)
- [Evidencias reales](evidencias/avance-3/validacion-real/)
- [Borrador del informe técnico](avance-3/informe-tecnico-borrador.md)

## 13. Control de versiones y costos

- `main`: versión original del Avance 1.
- Etiqueta `avance-1`: conservada.
- Etiqueta `avance-2`: conservada.
- Rama `avance-3`: código, documentación y evidencias actualizados.
- Etiqueta `avance-3`: pendiente de creación durante el cierre.

Costo adicional reportado de infraestructura: USD 0.

No se contrataron servicios adicionales ni se modificaron las credenciales del servidor durante el Avance 3.

Se conserva CocinaU v0.4.0 como versión prevista para la presentación académica, salvo que se detecten errores que requieran corrección.

---

**CocinaU — Menos vueltas. Más sabor.**
