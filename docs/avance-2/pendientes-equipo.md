
# Avance 2 — Cierre y pendientes del equipo

**Fecha de actualización:** 2026-12-11.
**Aplicación:** CocinaU v0.3.0.
**Skill:** app-builder v1.2.3.
**Recetario:** v3.1.
**Responsables:** Sebastián Zhindon y Francisco Pazmiño.

## 1. Actividades completadas

### Aplicación móvil

- [x] Migración a React Native y Expo SDK 58.
- [x] Importación y configuración de Expo Snack.
- [x] Actualización de App.js al recetario v3.1.
- [x] Corrección de los números 02 y 03.
- [x] Navegación funcional entre las seis pantallas.
- [x] Validación física en iPhone y Android.
- [x] Persistencia de despensa, favoritas y resumen de preferencias en iPhone.
- [x] Integración del formulario de evaluación.
- [x] Acceso a la política de privacidad.

### Servidor e inteligencia artificial

- [x] Creación del proyecto en Google AI Studio.
- [x] Configuración de Gemini en el servidor.
- [x] Publicación del servidor mediante Netlify.
- [x] Configuración de límites de consumo.
- [x] Configuración de reintentos limitados.
- [x] Sincronización de las URL de la aplicación.
- [x] Validación de consultas reales mediante Gemini.
- [x] Validación del recetario de respaldo.
- [x] Rotación preventiva de la clave API.
- [x] Revocación de la credencial anterior.
- [x] Despliegue exitoso con la nueva credencial.
- [x] Comprobación mediante registros HTTP 200.

### Seguridad y privacidad

- [x] Clave API protegida en el servidor.
- [x] Política de privacidad v0.5 publicada.
- [x] Medio de contacto definido.
- [x] Advertencias sobre recetas generadas por IA.
- [x] Advertencias sobre restricciones alimentarias.
- [x] Filtros alimentarios implementados localmente.
- [x] Detección automatizada de secretos sin hallazgos en la ejecución reportada.

### Pruebas y documentación

- [x] 45 pruebas Jest de la aplicación móvil.
- [x] 23 pruebas Jest de la versión Snack.
- [x] 59 pruebas Vitest del servidor.
- [x] 40 comprobaciones de tamaños mediante render web.
- [x] Evidencias de funcionamiento físico.
- [x] Grabación de validación del flujo principal en iPhone.
- [x] Bitácora de IA con 14 registros.
- [x] Guion de demostración de cinco minutos.
- [x] README principal actualizado.
- [x] Documento de estado actualizado.
- [x] Documentación de pruebas reales consolidada.

## 2. Prueba cerrada de usuarios

La prueba cerrada se considera finalizada con tres
evaluaciones auténticas.

El profesor autorizó entre tres y cinco participantes,
según lo comunicado por el equipo.

La meta interna de cinco evaluaciones se ajustó a tres
para cerrar esta etapa con los resultados disponibles.

- [x] Formulario creado y publicado.
- [x] Aplicación compartida con participantes.
- [x] Tres evaluaciones reales recibidas.
- [x] Resultados consolidados.
- [x] Limitaciones de la muestra documentadas.
- [x] Observaciones registradas para el Avance 3.

Dos evaluaciones se realizaron en dispositivos externos
y una fue asistida desde el dispositivo del responsable.

No se acreditan tres instalaciones independientes.

Los resultados se encuentran en:

../pruebas-avance-2-movil.md

## 3. Comprobaciones complementarias pendientes

Las siguientes actividades no se consideran ejecutadas
ni aprobadas definitivamente.

| ID | Comprobación | Estado |
|---|---|---|
| MM-02 | Protocolo completo de teclado, gestos y áreas seguras en ambos sistemas | Parcial |
| MM-03 | Persistencia de todos los registros y reapertura independiente del editor | Parcial |
| MM-04 | VoiceOver y TalkBack en dispositivos físicos | Pendiente |
| MM-05 | Acceso estable desde otras cuentas de Expo | Parcial |
| MM-08 | Filtrado físico de consejos y sugerencias | Pendiente |
| M-01 | Registro individual de 20 consultas reales revisadas | Meta interna parcialmente ejecutada |
| RG-01 | Revisión gastronómica humana de las 21 recetas | Pendiente |
| SC-01 | Funcionamiento sin conexión en dispositivo físico | Pendiente |
| SG-01 | Verificación de entornos secundarios de Netlify | Pendiente |
| SG-02 | Activación física del interruptor IA_HABILITADA=false | Pendiente |

Existe evidencia de consultas exitosas y fallidas,
persistencia física, reintentos reales y funcionamiento
del recetario ante límites de consumo.

Las comprobaciones complementarias deberán priorizarse
según los riesgos y requisitos de la siguiente etapa.

La revisión gastronómica humana sigue siendo necesaria
antes de considerar las recetas definitivamente validadas.

Los filtros alimentarios no garantizan la ausencia
de alérgenos ni sustituyen la revisión de ingredientes.

## 4. Pendientes académicos inmediatos

- [x] Consolidación de documentación.
- [x] Preparación del guion de demostración.
- [ ] Revisión final de los requisitos académicos.
- [ ] Creación de la etiqueta avance-2.
- [ ] Preparación de los enlaces de entrega.
- [ ] Demostración académica de cinco minutos.
- [ ] Entrega académica correspondiente.

Los campos de tiempo no medidos deben mantenerse como
no registrados, sin inventar cifras retrospectivas.

La grabación de validación funcional disponible puede
utilizarse como respaldo de la demostración.

No se requieren cambios de código ni nuevos despliegues
para completar el cierre documental.

## 5. Actividades previstas para el Avance 3

- Analizar las observaciones de los tres participantes.
- Priorizar mejoras según impacto y viabilidad.
- Revisar la estabilidad del acceso mediante Expo Go.
- Evaluar mejoras en variedad y claridad de las recetas.
- Revisar la seguridad y coherencia gastronómica.
- Completar las comprobaciones técnicas pertinentes.
- Evolucionar el skill hacia su versión v2.
- Validar la reutilización del skill por otro equipo.
- Documentar los resultados de portabilidad.
- Confirmar las condiciones académicas de publicación.
- Preparar el borrador del informe técnico final.
- Crear la etiqueta avance-3 cuando corresponda.

Estas actividades corresponden a una planificación
preliminar y todavía no se consideran ejecutadas.

## 6. Actividades fuera del alcance actual

- Implementación de suscripciones y pagos.
- Funcionalidades premium.
- Contratación de servicios adicionales.
- Lanzamiento comercial.
- Validación de convenios universitarios.
- Validación de precios e ingresos proyectados.

Las entrevistas iniciales del Avance 1 y las hipótesis
del modelo comercial permanecen pendientes de validación.

## 7. Control de versiones

- Rama principal: main.
- Rama de trabajo: avance-2.
- Etiqueta histórica conservada: avance-1.
- Etiqueta del segundo avance: pendiente de creación.

El Avance 1 permanece intacto.

La etiqueta avance-2 deberá apuntar al commit que
contenga la documentación definitiva de esta etapa.

## 8. Enlaces principales

Aplicación:
https://snack.expo.dev/@sebaszhindon/cocinau-movil

Repositorio:
https://github.com/sebastianzhindon/cocinau-app-builder

Política de privacidad:
https://cocinau-app-builder.netlify.app/privacidad/

Formulario:
https://forms.gle/1KyT3tKTb4C377Vi7

## Decisión de cierre

El equipo considera concluida la construcción y la
recolección de evaluaciones del Avance 2.

Las limitaciones y comprobaciones pendientes quedan
documentadas de manera transparente, sin presentar
resultados inexistentes.

El proyecto mantiene el objetivo de cero dólares
de gasto adicional.

CocinaU — Menos vueltas. Más sabor.
