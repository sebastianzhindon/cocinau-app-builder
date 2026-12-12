
# CocinaU — Guion de demostración del Avance 2

## Información general

- Proyecto: CocinaU.
- Integrantes: Sebastián Zhindon y Francisco Pazmiño.
- Universidad: UEES.
- Materia: Sistemas Inteligentes.
- Duración: 5 minutos.
- Aplicación: v0.3.0.
- Skill app-builder: v1.2.3.
- Recetario: v3.1.

## Objetivo

Demostrar el funcionamiento de una aplicación móvil desarrollada mediante una skill reutilizable de inteligencia artificial, presentando sus funcionalidades, arquitectura, pruebas y proceso de desarrollo.

## 1. Introducción (0:00–0:40)

CocinaU surge de una necesidad cotidiana de los estudiantes universitarios: no saber qué cocinar con los ingredientes disponibles en casa.

Nuestra propuesta es una aplicación móvil que permite registrar ingredientes, configurar preferencias alimentarias y obtener recomendaciones de recetas mediante inteligencia artificial.

El proyecto busca demostrar tanto la utilidad de la aplicación como la capacidad de nuestra skill para desarrollar soluciones móviles reutilizables.

## 2. Desarrollo mediante la skill (0:40–1:10)

Desarrollamos una skill denominada app-builder, actualmente en su versión 1.2.3.

Esta skill proporciona instrucciones, recursos, procedimientos y criterios de validación para guiar a un agente de inteligencia artificial durante el desarrollo de aplicaciones.

Durante el proyecto identificamos errores, documentamos correcciones y mejoramos progresivamente la skill.

Mostrar brevemente:

- SKILL.md.
- CHANGELOG.md.
- Recursos reutilizables.
- Bitácora de inteligencia artificial.

## 3. Demostración funcional (1:10–3:10)

Realizar el siguiente recorrido desde un dispositivo móvil:

1. Abrir CocinaU mediante Expo Go.
2. Agregar arroz, pollo, tomate y cebolla a la despensa.
3. Configurar preferencias de tiempo y utensilios.
4. Solicitar recetas mediante inteligencia artificial.
5. Mostrar el origen de las recetas generadas.
6. Abrir una receta y consultar sus ingredientes y preparación.
7. Mostrar las advertencias de seguridad alimentaria.
8. Guardar una receta como favorita.
9. Mostrar la sección de favoritas.
10. Acceder a Ajustes y mostrar las opciones de privacidad y evaluación.

La persistencia de datos puede demostrarse mediante las evidencias de cierre y reapertura de Expo Go, evitando consumir tiempo innecesario durante la presentación.

## 4. Arquitectura e inteligencia artificial (3:10–4:00)

La aplicación fue desarrollada con React Native y Expo, utilizando AsyncStorage para conservar los datos localmente.

La generación inteligente utiliza Gemini mediante un servidor desplegado en Netlify. La clave API permanece en el servidor y no forma parte del código público de la aplicación.

El sistema incorpora límites de consumo, gestión de errores y un recetario local de respaldo con 21 recetas.

Cuando Gemini no está disponible, CocinaU puede ofrecer alternativas locales, diferenciándolas de las recomendaciones generadas mediante inteligencia artificial.

Los filtros alimentarios son preventivos y no constituyen una garantía de ausencia de alérgenos.

## 5. Pruebas y validación (4:00–4:40)

Presentar las evidencias del funcionamiento de CocinaU.

- 45 pruebas automatizadas de la aplicación móvil.
- 23 pruebas automatizadas sobre la versión Snack.
- 59 pruebas automatizadas del servidor.
- 127 ejecuciones de pruebas aprobadas, según los registros del agente.
- Validaciones físicas en iPhone y Android.
- Persistencia comprobada en iPhone.
- Pruebas exitosas de integración real con Gemini.
- Evaluaciones de usuarios mediante Google Forms.

Mostrar los resultados disponibles de la prueba cerrada y explicar las principales observaciones de los participantes.

Reconocer las incidencias de distribución mediante Expo Go y la disponibilidad intermitente del proveedor de inteligencia artificial.

## 6. Conclusión (4:40–5:00)

CocinaU demuestra la capacidad de nuestra skill para desarrollar una aplicación móvil funcional con inteligencia artificial, almacenamiento local y mecanismos de respaldo.

La siguiente etapa se enfocará en incorporar las observaciones de los usuarios, mejorar la experiencia y comprobar que otro equipo pueda utilizar nuestra skill para desarrollar una aplicación diferente.

## Distribución sugerida entre integrantes

### Sebastián Zhindon

- Introducción.
- Demostración funcional.
- Conclusión.

### Francisco Pazmiño

- Explicación de la skill.
- Arquitectura e inteligencia artificial.
- Pruebas y validación.

La distribución puede ajustarse según las necesidades del equipo.

## Plan de contingencia

Si Expo Go presenta problemas de conexión:

- Mostrar las evidencias de funcionamiento en dispositivos reales.
- Utilizar la grabación de validación en iPhone.
- Explicar la incidencia sin presentar resultados simulados como reales.

Si Gemini devuelve un error de disponibilidad:

- Mostrar el funcionamiento del recetario local de respaldo.
- Explicar la diferencia entre recetas locales y generadas con IA.
- Mostrar las evidencias de consultas reales exitosas.

## Lista de preparación

- [ ] Computadora y teléfono cargados.
- [ ] Expo Go instalado y conectado.
- [ ] Aplicación abierta antes de presentar.
- [ ] Conexión a internet comprobada.
- [ ] Grabación de respaldo disponible.
- [ ] Repositorio abierto.
- [ ] Skill y bitácora disponibles.
- [ ] Resultados actualizados del formulario.
- [ ] Política de privacidad disponible.
- [ ] Ensayo de la presentación de cinco minutos.

## Enlaces

### Aplicación móvil

https://snack.expo.dev/@sebaszhindon/cocinau-movil

### Repositorio

https://github.com/sebastianzhindon/cocinau-app-builder/tree/avance-2

### Política de privacidad

https://cocinau-app-builder.netlify.app/privacidad/

### Formulario de evaluación

https://forms.gle/1KyT3tKTb4C377Vi7

### Evidencias

docs/evidencias/avance-2-movil/

### Documento de pruebas

docs/pruebas-avance-2-movil.md

### Bitácora de inteligencia artificial

docs/bitacora-ia.md

## Nota de actualización

El guion no incorpora cifras definitivas de participantes para permitir su utilización cuando se complete la prueba cerrada, sin necesidad de modificar el documento.

Los resultados finales deberán consultarse en el documento de pruebas y en el formulario de evaluación.
