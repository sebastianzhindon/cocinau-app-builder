# Construcción y verificación
Inspecciona el entorno antes de instalar. Elige dependencias mantenidas y consulta documentación vigente cuando sea necesario. Mantén configuración reproducible y README con comandos reales.
Por incremento: identifica HU, implementa, ejecuta comprobaciones disponibles y registra resultado. No sobrescribas trabajo ajeno. No almacenes secretos ni datos personales de prueba reales. Valida entradas y maneja errores; aplica permisos mínimos.
Plan mínimo: flujo principal, entrada inválida, persistencia tras recarga/reinicio, navegación y pantalla pequeña, fallo de servicio o desconexión. Añade pruebas específicas para la función inteligente, accesibilidad y privacidad. Registro: ID, HU, versión, entorno, pasos, esperado, obtenido, resultado, evidencia. Un resultado no ejecutado es pendiente, no aprobado.
Gravedad: 4 crítico (inutilizable o fuga), 3 alto (bloquea historia), 2 medio, 1 bajo. Corrige primero críticos/altos y vuelve a probar. Registra errores reales del agente y cómo fueron detectados; no fabriques casos para completar una cuota.

## Incrementos (v1.1)
Antes de programar, escribe una tabla: incremento → historias → criterios → pruebas → comando de verificación. Al cerrar cada incremento: pruebas en verde, compilación sin errores, evidencia guardada y entrada en la bitácora.

## Comprobaciones reutilizables
- `scripts/check_secrets.py <rutas…>`: patrones de claves de API y archivos `.env`; código de salida 1 si hay hallazgos. Ejecútalo sobre el código fuente y sobre el compilado antes de desplegar.
- `scripts/check_responsive.py <url> [--anchos 320,360,375,390]`: desplazamiento horizontal y elementos desbordados; capturas e informe JSON. Si falta Playwright, termina con un aviso; no simules el resultado.

## Servicios con cuota o costo
Aplica límites en el servidor (por cliente y globales, configurables por variables de entorno), un tamaño máximo de petición, un tiempo máximo configurable por debajo del límite de la plataforma, un interruptor para desactivar la llamada externa y una alternativa local que mantenga la app útil. Los controles del navegador son complementarios, no suficientes. Un modo simulado para pruebas debe identificarse en la interfaz y nunca presentarse como IA operativa.

## Notas de pruebas
- Un control con `aria-disabled` puede no ser pulsable para la herramienta de pruebas: verifica el mensaje y el estado, sin forzar comportamientos irreales.
- Si un resultado depende de un servicio externo no disponible, márcalo como pendiente y prueba el contrato con dobles (respuestas simuladas).

## Persistencia y manejo de errores (v2.0)
- **Una clave de almacenamiento versionada** y una función de migración tolerante a datos incompletos o corruptos; si falla la lectura, la app arranca con un estado inicial y lo indica, sin bloquearse.
- **Las actualizaciones no borran datos del usuario.** Antes de publicar una versión, prueba que los datos guardados por la versión anterior se cargan sin pérdida, incluidos elementos que ya no existen en el catálogo nuevo (p. ej., favoritos de contenido retirado).
- No escribas en el almacenamiento antes de terminar de leerlo (evita sobrescribir con el estado vacío).
- Cada fallo externo (sin conexión, tiempo agotado, límite, respuesta inválida) tiene un mensaje concreto, una acción posible y, si existe, una alternativa local.
- Las pruebas no dependen de la configuración de producción: simula la configuración (URL vacía o servidor de prueba) en el entorno de pruebas, sin editar el archivo del equipo.
- Las fechas de los límites «diarios» usan la zona horaria que el usuario entiende (la del dispositivo) o se explica cuál se usa.
