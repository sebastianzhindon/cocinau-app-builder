# Criterios de aceptación y control de calidad (v2.0)

## Criterios de aceptación
- Por historia: Dado / Cuando / Entonces, con un resultado observable e incluyendo al menos un caso negativo o límite.
- Por etapa: la puerta de calidad de `SKILL.md`.
- Por entrega: `assets/plantilla-criterios-aceptacion.md`, una lista que se marca solo con evidencia.

## Definición de terminado (por incremento)
1. La historia y los criterios están vinculados al cambio.
2. Hay pruebas nuevas o actualizadas, y todas las afectadas están en verde.
3. No hay regresiones en la navegación, la persistencia ni los filtros de seguridad.
4. `scripts/check_secrets.py` termina sin hallazgos.
5. La documentación de uso está actualizada (README, guía).
6. La entrada de la bitácora incluye los errores del agente.
7. Lo que requiere un dispositivo o una persona queda en la lista de comprobaciones humanas pendientes.

## Gravedad de defectos
| Nivel | Significado | Ejemplo genérico |
|---|---|---|
| 4 · Crítico | Inutilizable, pérdida de datos o fuga de secretos | La app no abre; clave expuesta |
| 3 · Alto | Bloquea una historia o el acceso de usuarios | No se puede completar el flujo principal |
| 2 · Medio | Funciona con dificultad o confusión | Mensaje de error poco claro |
| 1 · Bajo | Detalle visual o de redacción | Texto cortado en un tamaño poco común |

Corrige primero los niveles 4 y 3 y vuelve a probar. Un defecto no reproducible queda «no reproducido; causa no confirmada», sin inventar una causa.

## Regresiones
- Mantén un conjunto mínimo que se ejecute antes de cada entrega: flujo principal, persistencia tras reinicio, navegación entre pantallas, filtros de seguridad, consumo de IA, accesibilidad básica y ausencia de secretos.
- Si el código se transforma para otro destino (paquete para un editor en línea, compilado web), ejecuta también las pruebas sobre el artefacto transformado.

## Contenido curado (catálogos, recetas, plantillas)
- Pruebas automáticas de coherencia interna (insumos ↔ instrucciones, tiempos ↔ pasos, herramientas ↔ instrucciones) y de compatibilidad con las restricciones.
- **La revisión automatizada no sustituye la revisión experta humana**: entrega una tabla de revisión con una decisión por elemento y no la declares aprobada hasta que el equipo la complete.

## Accesibilidad mínima
Rol y nombre accesibles en cada control, áreas táctiles de al menos 44 pt, contraste AA medido (≥ 4,5:1 en texto normal), escala de texto limitada sin cortar contenido, un solo anuncio por mensaje y respeto a «reducir movimiento». Las pruebas con lector de pantalla en un dispositivo real quedan como pendientes humanos.
