# Credenciales, privacidad y datos (v2.0)

## Gestión segura de credenciales
- **Dónde viven:** solo en las variables de entorno de la plataforma del servidor, marcadas como secretas. Nunca en el cliente (web, app, editor en línea), en el repositorio, en capturas ni en mensajes al agente.
- **El agente no pide ni recibe claves.** Si el usuario pega una, indícale que la revoque y la sustituya, y no la repitas en ningún archivo.
- **`.env.example`** con nombres de variables sin valores. Ejecuta `scripts/check_secrets.py` sobre código fuente, compilado y paquetes antes de cada entrega; código de salida 0 = sin hallazgos.
- **Rotación:** crear la clave nueva → sustituirla en la plataforma → desplegar → comprobar una llamada real → revocar la anterior → comprobar otra vez. Registra fechas e identificadores de despliegue, nunca la clave.
- **Despliegues que no detectan cambios:** si la plataforma solo vigila una carpeta, un cambio de variables puede requerir un despliegue manual; documenta cómo se hizo.
- **Entornos secundarios** (previas, ramas): verifica que no expongan funciones con la clave de producción, o márcalo como pendiente.

## Servidor ante clientes
- Las apps nativas no envían `Origin`: no uses esa cabecera como control. CORS solo para navegadores permitidos.
- Una cabecera de versión del cliente sirve para retirar versiones antiguas, **no** es autenticación.
- Controles reales en el servidor: validación estricta, tamaño máximo, límites por cliente y globales, tiempo máximo e interruptor de la función externa.

## Datos personales y sensibles
- Tabla obligatoria «dato → se queda en el dispositivo / se envía a nuestro servidor / se envía al proveedor».
- Por defecto, los datos de salud (alergias, dietas), la ubicación y los datos de menores **no salen del dispositivo**. Se usan localmente para filtrar.
- Registros del servidor saneados: sin claves, sin contenido del usuario, sin IP en disco; solo metadatos técnicos (códigos, tiempos, tokens).
- Política de privacidad publicada en una URL, coherente con la tabla, con contacto real definido por el equipo (`assets/plantilla-politica-privacidad.md`).
- Los filtros de seguridad se describen como **preventivos**, nunca como garantía.
