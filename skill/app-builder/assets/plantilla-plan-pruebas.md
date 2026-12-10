# Plan y registro de pruebas — {{PROYECTO}} {{VERSION}}

**Entorno:** {{SO, navegador, Node, dispositivo}} · **Commit:** {{HASH}} · **Fecha:** {{FECHA}}

Reglas: un caso no ejecutado es **pendiente**, nunca aprobado. Copia la salida real de las herramientas como evidencia. Gravedad: 4 crítico · 3 alto · 2 medio · 1 bajo.

| ID | Tipo (unit/comp/E2E/manual) | HU / RNF | Pasos o comando | Esperado | Obtenido | Evidencia | Gravedad si falla | Estado |
|---|---|---|---|---|---|---|---|---|
| T-01 | | | | | | | | Pendiente |

## Cobertura mínima
- [ ] Flujo principal de punta a punta
- [ ] Entradas inválidas y límites
- [ ] Persistencia tras recargar
- [ ] Navegación y pantallas pequeñas (320/360/375/390 px)
- [ ] Fallo del servicio externo y sin conexión
- [ ] Función inteligente: formato, restricciones, casos sin respuesta
- [ ] Accesibilidad (teclado, lector de pantalla, contraste, movimiento reducido)
- [ ] Secretos fuera del cliente (`check_secrets.py`)
- [ ] Privacidad: lo que se envía coincide con la política

## Defectos encontrados
| ID | Descripción | Gravedad | Corrección | Prueba que lo verifica | Estado |
|---|---|---|---|---|---|
