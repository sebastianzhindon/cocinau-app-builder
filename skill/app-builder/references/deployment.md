# Despliegue y distribución (v2.0)
Ver también `references/user-testing.md` (pruebas con usuarios y distribución alternativa a las tiendas) y `references/security.md` (variables secretas, rotación y entornos secundarios).

Confirma destino y requisitos académicos antes de elegir. Para web/PWA, comprueba build, variables de servidor, HTTPS, navegación directa, instalación si aplica y URL pública. Para Android/iOS, verifica documentación vigente de firma, cuentas, pruebas y tiendas; no asumas que una prueba web sustituye una prueba cerrada de tienda sin aprobación docente.
Publica política de privacidad coherente con datos realmente tratados, identifica contenido de IA cuando exista y revisa permisos. No afirmes que una política está publicada sin URL verificada.
Prepara acceso a testers, instrucciones, formulario o issues de GitHub y versión identificable. Registra errores, correcciones y versiones. Solicita permiso para publicación externa, cuentas, pagos o envío a producción. Si el agente no puede efectuar el paso, proporciona instrucciones concretas y deja constancia del bloqueo.

## Lista de comprobación de publicación (v1.1)
- Condiciones del plan verificadas con fecha (uso comercial, límites, qué pasa al agotar la cuota).
- Variables de entorno solo en la plataforma; `check_secrets.py` sin hallazgos sobre el compilado.
- Política de privacidad publicada en una URL y coherente con la tabla de flujo de datos.
- Versión y commit visibles en la app; comprobar que la URL sirve la versión probada.
- Interruptor de la función externa documentado y probado.
- Plan de prueba cerrada y guion de demo a partir de las plantillas de `assets/`.

## Distribución móvil sin costo (v1.2)
- Verifica qué SDK admite hoy la app cliente de pruebas en cada tienda y si el editor en línea lo soporta.
- Documenta para testers: instalación del cliente, cómo abrir el proyecto, qué hacer si el iPhone pide la misma cuenta (alternativa: copia propia con cuenta gratuita), sin compartir contraseñas.
- Publica el servidor (API, política de privacidad) aparte del cliente móvil; la app solo guarda la URL pública.
- Ver `references/mobile.md` y `assets/plantilla-guia-testers-movil.md`.

## Antes de cada entrega (v2.0)
- La versión visible en la app coincide con la del manifiesto y con la del paquete distribuido.
- Los cambios del cliente que no requieren redesplegar el servidor se separan de los que sí; un cambio de servidor se justifica por escrito.
- Compatibilidad hacia atrás: el servidor sigue aceptando la versión anterior del cliente mientras haya usuarios con ella.
- Archivos para editores en línea con marca final y comprobación de duplicados (un pegado doble produce errores de «identificador ya declarado»).
