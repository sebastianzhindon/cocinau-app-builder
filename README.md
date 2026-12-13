
# CocinaU

**Menos vueltas. Más sabor.**

Aplicación móvil inteligente que ayuda a estudiantes universitarios a preparar recetas sencillas, económicas y adaptadas a los ingredientes disponibles en casa.

> Proyecto académico independiente. No es una aplicación oficial de la Universidad Espíritu Santo.

- **Universidad:** Universidad Espíritu Santo (UEES).
- **Materia:** Sistemas Inteligentes.
- **Integrantes:** Sebastián Zhindon y Francisco Pazmiño.
- **Aplicación:** v0.4.0 (cambios en [CHANGELOG.md](CHANGELOG.md)).
- **Skill app-builder:** v2.0.
- **Recetario:** v4.0 (27 recetas; revisión gastronómica humana pendiente).
- **Etapa:** Avance 3 — Actualización controlada, skill v2.0 y preparación de la publicación (rama `avance-3`, sin etiqueta todavía).
- **Corte de resultados de la prueba cerrada:** 11 de diciembre de 2026. Cambios del Avance 3: 13 de diciembre de 2026.
## Actualización de cierre del Avance 3 — 13 de diciembre de 2026

### Estado actual

- Avances 1 y 2 entregados en Blackboard.
- CocinaU v0.4.0 disponible mediante Expo Snack y Expo Go.
- Funcionamiento comprobado parcialmente en iPhone y Android.
- Recetario v4.0 con 27 recetas.
- Skill app-builder v2.0 instalada y operativa en Claude.
- 140 ejecuciones de pruebas automatizadas aprobadas según los registros del agente.
- Bitácora actualizada con 16 registros.
- Revisión documental del recetario realizada con asistencia de IA.
- Ficha de publicación complementada con evidencias reales.
- Prueba interna de reutilización realizada mediante TareaU v0.1.0.

### Reutilización de la skill

TareaU es una aplicación web instalable (PWA) para organizar tareas y exámenes universitarios, creada mediante app-builder v2.0 en una conversación independiente de Claude.

El proyecto incluye nueve historias de usuario, almacenamiento local, código funcional y 36 pruebas automatizadas aprobadas según el agente.

Esta experiencia demuestra la reutilización interna de la skill en otro contexto y tecnología. La evaluación externa con otro equipo permanece pendiente.

### Documentación actualizada

| Entregable | Enlace |
|---|---|
| Estado consolidado del proyecto | [Consultar](docs/estado.md) |
| Informe de la prueba cerrada | [Consultar](docs/avance-3/informe-prueba-cerrada.md) |
| Evidencias físicas de CocinaU | [Consultar](docs/evidencias/avance-3/validacion-real/iphone/) |
| Reutilización con TareaU | [Consultar](docs/evidencias/avance-3/validacion-real/reutilizacion-interna-tareau/) |
| Ficha de publicación | [Consultar](docs/avance-3/ficha-publicacion.md) |
| Revisión documental del recetario | [Consultar](docs/avance-3/revision-gastronomica-recetario-v4.md) |
| Skill app-builder v2.0 | [Consultar](skill/app-builder/SKILL.md) |
| Bitácora de IA | [Consultar](docs/bitacora-ia.md) |
| Borrador del informe técnico | [Consultar](docs/avance-3/informe-tecnico-borrador.md) |

### Limitaciones pendientes

- Confirmación docente de Expo Go como alternativa de publicación.
- Validación de portabilidad mediante otro equipo o aceptación docente de la prueba interna.
- Revisión gastronómica humana definitiva.
- Recomendaciones de seguridad alimentaria pendientes de implementación.
- Comprobaciones complementarias de accesibilidad, filtros alimentarios y distribución independiente.

CocinaU no ha sido publicada en Google Play ni App Store.

Esta actualización y el documento de estado consolidado prevalecen sobre las referencias anteriores a actividades pendientes que ya fueron realizadas.

---
## 1. Propósito del proyecto

CocinaU es el caso demostrativo del skill **app-builder**, diseñado para guiar a un agente de inteligencia artificial durante la creación de aplicaciones mediante lenguaje natural.

El skill organiza el desarrollo en seis etapas:

1. Descubrimiento.
2. Requisitos.
3. Diseño.
4. Construcción.
5. Pruebas.
6. Despliegue (en la v2.0: Distribución).

El objetivo académico principal es desarrollar conocimiento reutilizable mediante una skill que pueda aplicarse posteriormente a otros proyectos.

## 2. Probar CocinaU

### Aplicación móvil

https://snack.expo.dev/@sebaszhindon/cocinau-movil

Para utilizar CocinaU:

1. Instalar Expo Go en un dispositivo compatible.
2. Abrir el enlace de Expo Snack.
3. Conectar la aplicación con Expo Go.
4. Agregar ingredientes a la despensa.
5. Configurar preferencias y solicitar recetas.

La distribución mediante Expo Go ha sido comprobada en dispositivos iPhone y Android, aunque se han registrado incidencias de acceso en algunos dispositivos externos.

### Política de privacidad

https://cocinau-app-builder.netlify.app/privacidad/

### Formulario de evaluación

https://forms.gle/1KyT3tKTb4C377Vi7

La prueba cerrada del Avance 2 se consolidó con tres evaluaciones reales.

## 3. Funcionalidades

CocinaU cuenta con seis pantallas principales:

| Pantalla | Funcionalidad |
|---|---|
| Mi despensa | Agregar, consultar y eliminar ingredientes. |
| Preferencias | Configurar tiempo, dificultad, presupuesto, utensilios y restricciones alimentarias. |
| Sugerencias | Obtener recetas generadas con IA o alternativas locales. |
| Detalle | Consultar cantidades, ingredientes, preparación y advertencias. |
| Favoritas | Guardar y consultar recetas. |
| Ajustes | Consultar registros, preferencias, privacidad y evaluación. |

La aplicación permite conservar datos localmente, registrar recetas cocinadas y valorar su utilidad sin necesidad de crear una cuenta.

## 4. Arquitectura tecnológica

| Componente | Tecnología |
|---|---|
| Aplicación móvil | React Native |
| Entorno móvil | Expo SDK 58 |
| Distribución de pruebas | Expo Snack y Expo Go |
| Persistencia | AsyncStorage |
| Servidor | Netlify Functions |
| Inteligencia artificial | Gemini 3.5 Flash-Lite |
| Repositorio | GitHub |
| Evaluación de usuarios | Google Forms |

La aplicación utiliza componentes de React Native y no consiste en una PWA encapsulada mediante WebView.

### Funcionamiento de la IA

La aplicación envía los ingredientes y los parámetros permitidos al servidor HTTPS mediante el endpoint `/api/sugerir`.

El servidor realiza la consulta a Gemini, controla el consumo y devuelve las recomendaciones.

Las claves API permanecen protegidas en el servidor y no forman parte del código público del cliente.

Las restricciones alimentarias se procesan localmente mediante filtros preventivos.

Cuando la IA no está disponible o se alcanza un límite de consumo, la aplicación ofrece alternativas de un recetario local con 27 recetas, identificándolas claramente como contenido no generado por IA.

Los filtros no constituyen una garantía de ausencia de alérgenos. Las recetas generadas deben revisarse antes de cocinar.

## 5. Estado del Avance 3

Cambios de v0.4.0, basados en la prueba cerrada y en una revisión técnica (detalle en el [informe de la prueba cerrada](docs/avance-3/informe-prueba-cerrada.md)):

- Recetario v4.0: 6 recetas nuevas (27 en total), utensilios coherentes y temperaturas internas de referencia.
- Mayor claridad visual: mejor contraste del texto secundario, un solo aviso de IA y alergias, y advertencias de seguridad agrupadas.
- Límite de consultas comunicado: cuántas quedan hoy en el teléfono y cuándo se renuevan. El tope del teléfono ahora se reinicia a medianoche local.
- Prevención del error de identificadores duplicados al pegar en Snack.
- Servidor **sin cambios**: no requiere un nuevo despliegue en Netlify.
- Skill app-builder v2.0, preparada para que la reutilicen otros equipos.
- Ficha de publicación, distribución por Expo Go (aceptación del profesor pendiente), paquete de portabilidad y borrador del informe técnico.

## 5.1. Estado del Avance 2 (histórico)

La aplicación móvil funcional cuenta con:

- Seis pantallas con navegación.
- Persistencia local de datos.
- Generación real de recetas mediante Gemini.
- Recetario local de respaldo.
- Preferencias y filtros alimentarios.
- Política de privacidad publicada.
- Skill actualizado a v1.2.3.
- Scripts y plantillas reutilizables.
- CHANGELOG actualizado.
- Pruebas automatizadas y físicas.
- Bitácora de uso de IA.
- Evaluaciones de usuarios.
- Evidencias de funcionamiento.
- Guion de demostración de cinco minutos.

El código móvil se encuentra en `movil/` y la versión optimizada para Expo Snack en `snack/`.

La implementación PWA anterior se considera una etapa histórica del desarrollo y sus pruebas no se contabilizan como pruebas de la aplicación móvil actual.

## 6. Pruebas y validación

### Pruebas automatizadas

Última ejecución: 13 de diciembre de 2026, sobre v0.4.0 ([evidencias](docs/evidencias/avance-3/)). En el Avance 2 eran 45/45, 23/23 y 59/59.

| Componente | Resultado |
|---|---:|
| Aplicación móvil (Jest) | 55/55 |
| Versión Expo Snack (Jest) | 26/26 |
| Servidor (Vitest) | 59/59 |
| Total de ejecuciones aprobadas | 140/140 |
| Comprobaciones de tamaños en render web | 40/40 |
| Detección automatizada de secretos | 0 hallazgos |

Las pruebas del servidor utilizaron simulaciones de Gemini. Las pruebas de la versión Snack y de la aplicación móvil incluyen casos compartidos, por lo que el total no representa 140 casos independientes.

### Pruebas físicas

Se comprobó el funcionamiento de CocinaU en iPhone y Android.

La validación documentada en iPhone incluye:

- Agregar y eliminar ingredientes.
- Generar recetas mediante IA.
- Solicitar otras ideas.
- Consultar ingredientes y preparación.
- Guardar favoritas.
- Registrar recetas cocinadas.
- Modificar preferencias.
- Consultar la política de privacidad.
- Cerrar y reabrir Expo Go.
- Conservar ingredientes, favoritas y el resumen de preferencias.

### Validación real del servidor

El 11 de diciembre se completó una rotación preventiva de la clave API de producción.

Se registraron cuatro solicitudes exitosas a Gemini con HTTP 200, incluyendo una recuperación automática después de un error HTTP 503.

El tiempo promedio registrado para estas cuatro generaciones fue de aproximadamente 3,30 segundos, incluyendo el reintento.

También se comprobó el funcionamiento del recetario de respaldo ante límites de consumo.

## 7. Prueba cerrada con usuarios

La prueba cerrada se consolidó con tres evaluaciones reales, dentro del rango de tres a cinco participantes autorizado por el profesor según lo comunicado por el equipo.

| Indicador | Resultado |
|---|---:|
| Participantes | 3 |
| Facilidad de uso | 4,00/5 |
| Diseño visual | 4,00/5 |
| Utilidad de las recetas | 4,33/5 |
| Intención de uso cotidiano | 3,00/5 |
| Promedio de las cuatro escalas | 76,67/100 |
| Participantes que recibieron recetas con IA | 3/3 |
| Participantes que recibieron recetas locales | 2/3 |
| Participantes sin errores reportados | 2/3 |

Se realizaron dos evaluaciones en dispositivos externos y una evaluación asistida desde el dispositivo del responsable.

La utilidad de las recetas fue el indicador mejor valorado. La intención de uso cotidiano presenta oportunidades de mejora.

Estos resultados son exploratorios y no representan estadísticamente a toda la población universitaria. El promedio presentado no constituye una puntuación SUS.

## 8. Skill app-builder

La skill evolucionó desde su versión inicial v1.0 hasta la versión v2.0, que añade puertas de calidad por etapa, referencias de plataformas, seguridad, consumo de IA, pruebas con usuarios, evidencias, calidad y portabilidad, además de scripts de verificación e instrucciones de instalación ([INSTALAR.md](skill/app-builder/INSTALAR.md)).

Incorpora instrucciones generales, referencias técnicas, plantillas, scripts y procedimientos reutilizables para proyectos de desarrollo de aplicaciones.

- [SKILL.md](skill/app-builder/SKILL.md)
- [CHANGELOG.md](skill/app-builder/CHANGELOG.md)
- [Carpeta completa de la skill](skill/app-builder/)
- [Propuestas de mejora](docs/propuestas-mejora-skill.md)
- [Bitácora de uso de IA](docs/bitacora-ia.md)

La prueba de reutilización por otro equipo está preparada en el [paquete de portabilidad](docs/avance-3/portabilidad/), y sus resultados están **pendientes**.

## 9. Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| `movil/` | Código fuente de la aplicación React Native. |
| `snack/` | Versión optimizada para Expo Snack. |
| `servidor/` | Backend y política de privacidad. |
| `skill/app-builder/` | Skill reutilizable, referencias, scripts y plantillas. |
| `herramientas/` | Herramientas auxiliares de desarrollo. |
| `docs/` | Documentación académica y técnica. |
| `docs/evidencias/` | Evidencias de pruebas y desarrollo. |

## 10. Documentación académica

### Avance 1

| Entregable | Documento |
|---|---|
| Caso de negocio | [Documento](docs/caso-negocio.md) |
| PDF original del Avance 1 | [PDF de dos páginas](docs/caso-negocio.pdf) |
| Caso de negocio actualizado | [PDF v1.2](docs/avance-2/caso-negocio-v1.2-avance-2.pdf) |
| Guion de entrevistas | [Documento](docs/guion-entrevistas.md) |
| Historias de usuario | [Requisitos](docs/requisitos.md) |
| Mapa de pantallas | [Documento](docs/mapa-pantallas.md) |
| Prototipo de baja fidelidad | [Prototipo](docs/prototipo/index.html) |
| Identidad visual | [Guía](docs/identidad/guia-visual.html) |
| Propuesta visual | [Prototipo complementario](docs/propuesta-visual/index.html) |

### Avance 2

| Entregable | Documento |
|---|---|
| Arquitectura | [Documentación técnica](docs/arquitectura.md) |
| Seguridad y privacidad | [Documento](docs/seguridad-privacidad.md) |
| Código móvil | [React Native](movil/) |
| Versión Snack | [Expo Snack](snack/) |
| Servidor | [Netlify](servidor/) |
| Pruebas y resultados | [Validación móvil](docs/pruebas-avance-2-movil.md) |
| Evidencias reales | [Capturas y validaciones](docs/evidencias/avance-2-movil/pruebas-reales/) |
| Evidencias automatizadas | [Carpeta](docs/evidencias/avance-2-movil/) |
| Bitácora | [Registros de IA](docs/bitacora-ia.md) |
| Demostración | [Guion de cinco minutos](docs/guion-demo-avance-2.md) |
| Skill | [app-builder v1.2.3](skill/app-builder/SKILL.md) |
| Revisión gastronómica | [Recetario v3.1](docs/avance-2/revision-gastronomica-recetario.md) |
| Estado del proyecto | [Documento](docs/estado.md) |

### Avance 3

| Entregable | Documento |
|---|---|
| Informe de la prueba cerrada | [Documento](docs/avance-3/informe-prueba-cerrada.md) |
| Nueva versión v0.4.0 | [Historial de versiones](CHANGELOG.md) · [Código](movil/) · [Snack](snack/) |
| Skill v2.0 | [SKILL.md](skill/app-builder/SKILL.md) · [CHANGELOG](skill/app-builder/CHANGELOG.md) · [Instalación](skill/app-builder/INSTALAR.md) |
| Ficha de publicación | [Ficha](docs/avance-3/ficha-publicacion.md) · [Gráficos y capturas](docs/avance-3/ficha-publicacion/) |
| Distribución alternativa | [Expo Go](docs/avance-3/distribucion-expo-go.md) |
| Prueba de portabilidad | [Paquete](docs/avance-3/portabilidad/) (resultados pendientes) |
| Informe técnico | [Borrador](docs/avance-3/informe-tecnico-borrador.md) |
| Pruebas | [Resultados](docs/avance-3/pruebas-avance-3.md) · [Evidencias](docs/evidencias/avance-3/) |
| Revisión gastronómica | [Recetario v4.0](docs/avance-3/revision-gastronomica-recetario-v4.md) |
| Pendientes | [Lista del equipo](docs/avance-3/pendientes-equipo.md) |

## 11. Guías técnicas

- [Abrir CocinaU en iPhone](docs/avance-2/movil/abrir-en-iphone.md).
- [Importar el proyecto en Expo Snack](docs/avance-2/movil/importar-en-snack.md).
- [Compartir con testers](docs/avance-2/movil/compartir-con-testers.md).
- [Desplegar en Netlify](docs/avance-2/despliegue-windows-netlify.md).
- [Documentación de pendientes del equipo](docs/avance-2/pendientes-equipo.md).

### Ejecutar las pruebas

Desde la raíz del repositorio:

```bash
cd movil
npm ci
npm test
npm run test:snack

cd ../servidor
npm ci
npm test
```

## 12. Seguridad, privacidad y costos

CocinaU funciona sin registro obligatorio.

Los ingredientes, preferencias y favoritas se conservan localmente. Los datos necesarios para generar recetas se transmiten mediante HTTPS.

La clave API de Gemini permanece protegida en las variables de entorno del servidor.

La credencial anterior fue revocada y el funcionamiento de producción fue validado después de su sustitución.

El proyecto mantiene el objetivo de cero dólares de gasto adicional mediante servicios gratuitos y límites de consumo.

No se han implementado pagos, suscripciones ni funcionalidades premium.

## 13. Limitaciones y trabajo futuro

- Acceso intermitente mediante Expo Go en algunos dispositivos externos.
- Disponibilidad variable del proveedor de IA.
- Comprobaciones físicas adicionales de filtros alimentarios.
- Validación con VoiceOver y TalkBack.
- Revisión gastronómica humana definitiva (27 recetas).
- Verificación de distribución independiente con el editor cerrado.
- Validación de entornos secundarios del servidor.
- Muestra exploratoria reducida de usuarios.
- Entrevistas iniciales e hipótesis comerciales pendientes de validación.
- Prueba de portabilidad de la skill con un equipo externo.
- Confirmación del profesor sobre Expo Go como alternativa de publicación.

Estas limitaciones se documentan para orientar las siguientes etapas y no se presentan como pruebas completadas.

## 14. Visión comercial

CocinaU contempla un posible modelo freemium y convenios universitarios.

Las propuestas comerciales son hipótesis pendientes de validación y no representan ingresos, convenios ni precios confirmados.

[Consultar modelo comercial](docs/avance-2/modelo-comercial.md).

## 15. Control de versiones

Repositorio:

https://github.com/sebastianzhindon/cocinau-app-builder

- `main`: conserva el trabajo original del Avance 1.
- `avance-1`: etiqueta histórica del primer avance.
- `avance-2`: rama de desarrollo y cierre del segundo avance (etiqueta `avance-2`).
- `avance-3`: rama del tercer avance. La etiqueta `avance-3` se creará después de la revisión del equipo.

Las etiquetas `avance-1` y `avance-2` permanecen intactas.

---

**CocinaU — Menos vueltas. Más sabor.**

Proyecto académico de Sebastián Zhindon y Francisco Pazmiño.
