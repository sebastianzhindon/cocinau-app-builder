# CocinaU — Caso de negocio

**Materia:** Sistemas Inteligentes · Universidad Espíritu Santo (UEES)
**Integrantes:** Sebastián Zhindon, Francisco Pazmiño
**Entrega:** Avance 2 · versión 1.2 · 9 de diciembre de 2026

> Convención: **[Confirmado]** = dato dado por el equipo. **[Hipótesis]** = supuesto pendiente de validar con entrevistas (ver `guion-entrevistas.md`). Aún no hay resultados de entrevistas.

## 1. Problema
Muchos estudiantes universitarios que viven solos, sobre todo los foráneos, abren la refrigeradora y no saben qué preparar con lo que tienen. **[Hipótesis]** Como consecuencia, repiten siempre las mismas comidas, piden delivery (gasto extra), comen mal o dejan que los ingredientes se dañen. Las recetas en internet suelen pensarse para familias, piden ingredientes o utensilios que el estudiante no tiene y no tienen en cuenta su poca experiencia en la cocina.

## 2. Usuario objetivo
- **Principal [Confirmado]:** estudiante universitario que vive solo, con poca experiencia cocinando.
- **Rasgos [Hipótesis]:** presupuesto ajustado; poco tiempo entre clases; cocina básica (una olla, un sartén, quizá microondas); cocina para una persona; usa el celular para todo.

## 3. Propuesta de valor
**"Dime qué tienes y CocinaU te dice qué cocinar hoy: recetas sencillas, para una persona, con tu tiempo, tu presupuesto y tus utensilios."**

Lo que distingue a CocinaU de un buscador de recetas:

1. Parte de lo que el estudiante **ya tiene**, no de lo que debería comprar.
2. Ajusta cada receta a **tiempo, dificultad, presupuesto, utensilios y restricciones alimentarias**.
3. Explica los pasos para principiantes e indica qué falta, si falta algo.
4. **Sin registro:** abre y usa; los datos se quedan en el celular **[Confirmado]**.

## 4. Función inteligente
**IA generativa [Confirmado]** que recibe la lista de ingredientes y las preferencias, y devuelve 3 recetas estructuradas (título, tiempo, dificultad, costo estimado, ingredientes que se tienen y que faltan, utensilios, pasos y advertencias).

- **Restricciones al modelo:** priorizar ingredientes disponibles; porción para 1 persona; usar solo los utensilios marcados; la dieta y las alergias **no se envían**: se filtran en el celular antes y después de consultar; pasos claros para principiantes; español neutro.
- **Controles:** la clave de la API vive en una función del servidor, no en el navegador; se valida la entrada y la salida; se descartan las recetas que nombran un alérgeno declarado o sus sinónimos. Es un control preventivo, no una garantía: la app avisa que no puede asegurar la ausencia de alérgenos o trazas.
- **Si la IA falla o se agota la cuota gratuita:** se muestran recetas de un catálogo local de respaldo.
- **Revisión humana:** cada receta indica que fue generada por IA y recuerda revisar alergias y cocción. El equipo revisará una muestra de recetas generadas durante las pruebas.

## 5. Modelo de ingresos y sostenibilidad
Para el estudiante, la app es **gratuita** y el objetivo del MVP académico es **0 USD** de gasto adicional usando niveles gratuitos de hosting y de IA **[Confirmado como objetivo; condiciones y cuotas pendientes de verificar]**. Posibles fuentes de ingreso a futuro **[Hipótesis]**:

1. **Convenio institucional:** con la UEES u otras universidades (bienestar estudiantil).
2. **Afiliación local:** enlaces patrocinados, siempre etiquetados, a tiendas o supermercados cercanos para los ingredientes que faltan.
3. **Freemium:** CocinaU Free gratuito y **CocinaU Plus a $2,99 al mes** (propuesta preliminar del equipo; p. ej., plan semanal o lista de compras inteligente). Meta futura: 1.000–5.000 usuarios activos. No implementado.

## 6. Métrica de éxito
| | Definición |
|---|---|
| **Métrica principal** | **Tasa de éxito de la tarea** = sesiones en que el estudiante elige una receta que puede preparar con lo que tiene, en ≤ 2 minutos ÷ sesiones de prueba × 100 |
| Línea base | Pendiente: se medirá en las entrevistas cuánto tardan hoy en decidir qué cocinar |
| Meta | ≥ 80 % en pruebas con 8 estudiantes foráneos |
| Método | Prueba moderada con la app desplegada: se cronometra desde que abre la app con su despensa real hasta que elige una receta |
| **Métrica secundaria** | **Tasa de cocinado** = recetas marcadas "La cociné" ÷ recetas abiertas en el detalle, durante una semana de uso (contador local que el tester reporta). Meta inicial ≥ 30 % |

## 7. Alcance del MVP
- **Imprescindible:** despensa de ingredientes; preferencias y restricciones; sugerencias con IA; detalle de receta; favoritas; almacenamiento local; respaldo ante fallos.
- **Deseable:** marcar "La cociné"; borrar mis datos; instalar como app (PWA).
- **Fuera de alcance:** cuentas de usuario, pagos, red social, escaneo de tickets o fotos, plan semanal, información nutricional detallada, publicación en Google Play.

## 8. Riesgos principales
| Riesgo | Mitigación |
|---|---|
| Receta insegura o con alérgenos | Filtro preventivo en el servidor, aviso de que no hay garantía, advertencias de cocción, revisión de muestras |
| Cuota gratuita insuficiente o con condiciones distintas a las previstas (pendiente de verificar) | Límite de solicitudes por usuario y por día; catálogo de respaldo |
| Privacidad: el nivel gratuito del proveedor puede usar los datos enviados | Solo se envían ingredientes y preferencias, nunca datos personales; se informa en la app |
| La necesidad no se confirma | Entrevistas antes de construir; ajustar el alcance según los hallazgos |
