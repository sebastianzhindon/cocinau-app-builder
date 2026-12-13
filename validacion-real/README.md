# Validación real y reutilización interna — Avance 3

Fecha: 2026-12-13. Responsable de pruebas físicas: Sebastián Zhindon. CocinaU v0.4.0 y skill app-builder v2.0.

## CocinaU: iPhone

| Evidencia | Observación |
|---|---|
| 01 | Ajustes: versión 0.4.0, contador local 1 de 20 y aviso de renovación a medianoche local. |
| 02 | Despensa con 16 ingredientes. |
| 03 | Tres sugerencias identificadas por la aplicación como generadas con IA; arroz con pollo y vegetales como principal. |
| 04 | Tres favoritas guardadas. |
| 05 | Contador muestra 18 consultas locales restantes. No representa la cuota del servidor. |
| 06 | Recetario de respaldo con mensaje explícito de falta de conexión. |
| 07 | Preferencias, utensilios y selección de alergia al maní. No demuestra eficacia del filtro. |

El responsable informa que los datos se conservan al cerrar y reabrir. Las capturas no prueban por sí solas la migración íntegra de todos los datos anteriores, ni que se haya producido efectivamente el reinicio a medianoche. No se revisaron logs del servidor en esta sesión.

## Android

El responsable informa apertura mediante QR, versión 0.4.0 visible en Ajustes, dispositivo conectado y datos propios conservados (pulpo, camarón, pescado y preferencias). No se dispone de captura de Android de esta versión. No se confirmó generación real de IA en Android ni reapertura con el editor cerrado.

## Reutilización interna de la skill: TareaU

Prueba realizada por el mismo equipo, en conversación nueva de Claude, sin adjuntar el código de CocinaU. Prompt: «Utiliza la skill app-builder v2.0 para desarrollar una aplicación llamada TareaU, destinada a estudiantes universitarios que necesitan organizar sus tareas, exámenes y fechas de entrega. Quiero una aplicación mínima funcional. Aplica la metodología de la skill desde el descubrimiento hasta la construcción y las pruebas.»

Se eligió PWA, tareas/exámenes con fecha, almacenamiento local y necesidad académica sin validar. Claude produjo TareaU 0.1.0, nueve historias de usuario, documentación y código. Reportó 19 pruebas de lógica y 17 de navegador aprobadas, y dos fallos de foco corregidos. El ZIP original y las capturas se adjuntan. No se repitieron las pruebas ni se validó TareaU en un dispositivo físico. No se publicó. Los datos de ejemplo de la captura no son usuarios reales.

Esta prueba **no equivale a la portabilidad externa** requerida por la consigna. Se compartió el paquete con una compañera, que informó no disponer de tiempo. Pendiente evaluación por equipo externo o autorización docente de alternativa.

## Pendientes

Filtros específicos de dietas y alergias, VoiceOver/TalkBack, apertura independiente con editor cerrado, revisión gastronómica humana, confirmación docente de publicación y portabilidad. No se modifica el código ni se declaran pruebas adicionales realizadas.
