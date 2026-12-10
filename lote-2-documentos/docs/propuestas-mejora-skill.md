# Propuestas de mejora para el skill app-builder (v1.1 o posterior)

El skill V1 se conserva **sin cambios** en `skill/app-builder/` como evidencia de la ejecución original. Se comprobó con `diff -r` que es idéntico a la copia original. Estas propuestas son genéricas: no incluyen colores, nombres ni datos de CocinaU.

| # | Observación durante el Avance 1 | Propuesta genérica | Etapa |
|---|---|---|---|
| 1 | El skill no pide identidad visual; el equipo la tuvo que aportar después | Añadir una tarea opcional de "dirección visual": personalidad, paleta con verificación de contraste, tipografía, movimiento y fotografía, guardada en `docs/identidad/` | 3 |
| 2 | No distingue entre prototipo de baja fidelidad y propuesta de alta fidelidad | Indicar que la baja fidelidad es la evidencia obligatoria y que la alta fidelidad es una muestra opcional del flujo principal, siempre marcada como simulación | 3 |
| 3 | La revisión responsive dependió de una petición explícita | Incluir una lista de anchos mínimos (320/360/375/390 px) y una comprobación automática de desplazamiento horizontal cuando haya navegador disponible | 3 y 5 |
| 4 | Una primera versión de requisitos prometía "ninguna receta incluye X" | Regla general: en funciones inteligentes, redactar los criterios como controles verificables más avisos, nunca como garantías absolutas de seguridad | 2 |
| 5 | La separación entre datos locales y datos enviados a terceros se añadió en la revisión | Pedir siempre una tabla de flujo de datos ("se queda / se envía / a quién") cuando haya un proveedor externo | 3 |
| 6 | Los costos y cuotas de servicios gratuitos cambian a menudo | Exigir que los costos de terceros se registren como "pendiente de verificar" con fecha, hasta comprobarlos en la consola del proveedor | 1 y 3 |
| 7 | La bitácora necesitó campos que el agente no puede conocer (responsable, tiempo real) | Añadir a la plantilla la convención *(completar)* para los datos que solo el equipo conoce | Cierre |
| 8 | Las pruebas de una página de prototipo con `aria-disabled` necesitan forzar el clic | Añadir a `engineering.md` una nota sobre las pruebas de accesibilidad: un estado desactivado accesible no siempre es clicable por la herramienta de pruebas | 5 |
| 9 | El límite "máximo dos páginas" del caso de negocio se comprobó generando un PDF | Sugerir que se verifiquen los límites de extensión exportando y contando páginas | 1 |
| 10 | La portabilidad del skill aún no se ha probado | Mantener como pendiente: ejecutar el skill con un caso de otro dominio en una conversación independiente | Cierre |

**Proceso propuesto:** aplicar los cambios en una copia `app-builder` v1.1, registrar el cambio en su `CHANGELOG.md` y volver a probarla con un caso de otro dominio antes de reemplazar la versión 1.0.
