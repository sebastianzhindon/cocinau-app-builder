# Historial

## 1.2.3 — Filtros sobre recomendaciones y revisión humana del contenido (2026-12-10)
### Añadido
- `references/mobile.md` §9: los filtros de restricciones cubren también consejos y sugerencias (locales y de IA); ocultar la recomendación en lugar de excluir el contenido; no filtrar advertencias; pruebas con todos los perfiles; prueba de coherencia entre instrucciones e insumos; pruebas independientes de la configuración desplegada; tabla de revisión humana sin declararla aprobada.
### Cambiado
- `SKILL.md`: versión 1.2.3.

## 1.2.2 — Pulido para dispositivos reales (2026-12-10)
### Añadido
- `references/mobile.md` §8: textos cortos sin ancho fijo (cursivas que se parten en iOS), un solo anuncio por mensaje según la plataforma, protección contra doble toque con un temporizador por acción, no repetir avisos, revisión de contenido de respaldo (tiempos, cantidades, seguridad, variedad, nunca presentado como IA), entregar actualizaciones para editores en línea indicando qué archivos conservar, y tratar los problemas vistos solo en dispositivo con prueba automatizada más verificación humana pendiente.
### Cambiado
- `SKILL.md`: versión 1.2.2.

## 1.2.1 — Compatibilidad con editores en línea (2026-12-10)
### Añadido
- `references/mobile.md` §7: usar las versiones que precarga el editor en línea (no las del proyecto local), preferir módulos precargados o código propio cuando el empaquetador del editor falla, evitar importaciones por subruta, entregar pocos archivos en la raíz para evitar duplicados, probar el archivo generado y no declarar que funciona sin abrirlo en el editor.

## 1.2 — Avance 2, migración a móvil (2026-12-10)
Mejoras derivadas de migrar un proyecto real de PWA a React Native/Expo. Todas son genéricas.

### Añadido
- `references/mobile.md`: elección de plataforma (sin WebView para apps nativas), reutilización de lógica al migrar, verificación fechada del SDK de la app cliente de pruebas y del editor en línea, restricciones de cuentas en iOS como comprobación obligatoria en dispositivo, estructura para Expo Go/Snack, experiencia móvil (áreas seguras, teclado, navegación, accesibilidad), servidor para clientes nativos (Origin ausente, cabecera de cliente ≠ seguridad, CORS solo para la vista web, NAT de operadoras) y pirámide honesta de pruebas móviles.
- `assets/plantilla-guia-testers-movil.md`: guía para testers con alternativas que no exigen compartir cuentas.
### Cambiado
- `SKILL.md`: la etapa 3 remite a la referencia móvil; la etapa 5 exige declarar el render web como tal y conservar las evidencias de una plataforma anterior como históricas; la etapa 6 pide verificar la distribución gratuita por plataforma y dejar los dispositivos físicos como pendientes.
- `references/deployment.md`: sección de distribución móvil sin costo.

## 1.1 — Avance 2 (2026-12-09)
Mejoras derivadas de la ejecución real del skill en un proyecto académico (Avances 1 y 2). Todas son genéricas.

### Añadido
- Recuperación del estado antes de actuar: `docs/estado.md`, bitácora, etiqueta anterior y diferencias con el repositorio publicado.
- Verificación fechada de servicios externos: uso comercial en planes gratuitos, límites de ejecución, cuotas, regiones y uso de datos; contraste con fuentes que aporte el usuario.
- Tabla obligatoria de flujo de datos (dispositivo / servidor propio / proveedor) y criterio por defecto de no enviar datos sensibles a terceros.
- Plan de incrementos con historias, criterios, pruebas y comandos de verificación antes de programar.
- Controles para APIs con cuota: límites en el servidor configurables, tamaño máximo, tiempo máximo bajo el límite de la plataforma, interruptor de desactivación y alternativa local; modo simulado siempre identificado.
- `scripts/check_secrets.py`: detección de claves y archivos `.env` en código fuente y compilado (solo biblioteca estándar).
- `scripts/check_responsive.py`: desbordes horizontales en 320/360/375/390 px con capturas e informe JSON (Playwright; si falta, marca la comprobación como pendiente).
- Plantillas: política de privacidad, plan de pruebas, prueba cerrada y guion de demo de 5 minutos.
- Sección «Errores del agente» en la plantilla de bitácora y convención *(completar)* / «no registrado».
- Dirección visual opcional; distinción entre baja fidelidad (obligatoria) y alta fidelidad (simulación marcada).
- Comprobación de límites de extensión exportando a PDF.

### Cambiado
- Requisitos de funciones inteligentes: controles verificables y avisos en lugar de garantías absolutas.
- Despliegue: lista de comprobación con política en URL, versión visible, secretos y verificación de condiciones del plan.
- Notas de pruebas: controles con `aria-disabled` y uso de dobles cuando un servicio externo no está disponible.

### Pendiente
- Prueba de portabilidad con un caso de otro dominio en una conversación independiente.

## 1.0 — borrador inicial
- Flujo de seis etapas, entrevista adaptativa, requisitos trazables y referencias modulares.
- Plantilla de bitácora y reglas de verificación, seguridad y despliegue.
- Pendiente: pruebas reales de activación, ejecución y portabilidad en Claude.
