# Plataformas y compatibilidad (v2.0)

## 1. Validación previa de la plataforma (antes de construir)
Compara las opciones con el usuario y registra la decisión con su motivo:

| Criterio | Web / PWA | Móvil multiplataforma (p. ej., React Native + Expo) | Nativa por plataforma |
|---|---|---|---|
| ¿Cuenta como «app móvil» para el cliente o curso? | Confirmar | Normalmente sí | Sí |
| Distribución gratuita | Enlace HTTPS | App cliente de pruebas o editor en línea | Suele requerir cuentas de pago en iOS |
| Publicación en tiendas | No aplica | Requiere compilación y cuentas | Requiere cuentas |
| Reutilización de código | — | Alta | Baja |
| Riesgo típico | Percepción de «no es app» | Versión del cliente de pruebas y reglas de cuentas | Costo y plazo |

Lista de comprobación, cada punto con fecha y fuente:
- Requisito del cliente o del curso sobre el tipo de app y la publicación.
- Versión de la plataforma o del SDK que admite **hoy** el cliente de destino (tienda, app cliente de pruebas, editor en línea).
- Reglas de cuentas y acceso de terceros: ¿otra persona puede abrirla sin compartir contraseñas?
- Límites del hospedaje (tiempo máximo de ejecución, cuotas, regiones) y del proveedor de IA.
- Costo: plan gratuito, qué ocurre al agotar la cuota y si permite uso comercial.

Si un punto no puede verificarse, se marca **pendiente** y se diseña una alternativa (p. ej., vista web de respaldo o copia propia del tester).

## 2. Compatibilidad de dependencias
- Instala con la herramienta del SDK o del framework, que conoce las versiones compatibles, y no con «la última» del registro.
- Si el destino es un editor en línea o un cliente con versiones fijas, usa **sus** versiones publicadas, aunque sean anteriores a las locales.
- Compara el manifiesto con una referencia (lista oficial de versiones del SDK o del editor) con `scripts/check_dependencies.py package.json referencia.json`, y guarda el informe como evidencia.
- Cada dependencia nueva debe justificarse con un requisito. Prefiere módulos ya incluidos en la plataforma o código propio pequeño cuando el empaquetador de destino falla.
- Sin conexión a los servicios de versiones, usa el modo sin conexión de la herramienta y anota que la validación es menos fiable.

## 3. Web
- HTTPS, navegación directa a rutas, recarga sin perder datos, instalación si es PWA, CSP y cabeceras de seguridad.
- Prueba de anchos 320/360/375/390 px con `scripts/check_responsive.py`.

## 4. Móvil
Ver `references/mobile.md`: áreas seguras, teclado, navegación, accesibilidad, editores en línea, clientes nativos sin cabecera `Origin` y pirámide honesta de pruebas.

## 5. Cambios de plataforma a mitad del proyecto
Reutiliza lógica, datos y servidor; reescribe solo la interfaz. Conserva las pruebas de la versión anterior como **evidencia histórica** y no las sumes a las de la nueva.
