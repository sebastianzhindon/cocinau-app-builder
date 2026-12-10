# CocinaU

**Menos vueltas. Más sabor.** Recetas sencillas con lo que ya tienes en casa, para estudiantes universitarios que viven solos.

> Proyecto académico independiente: no es una aplicación oficial de la Universidad Espíritu Santo.

Proyecto de la materia **Sistemas Inteligentes**, Universidad Espíritu Santo (UEES).
Integrantes: **Sebastián Zhindon** y **Francisco Pazmiño**.

CocinaU es el caso demostrativo del skill **app-builder**, que guía la creación de aplicaciones a partir de lenguaje natural en seis etapas: descubrimiento, requisitos, diseño, construcción, pruebas y despliegue.

## Estado: Avance 2 (app móvil funcional, cierre del 2026-12-10)
- **App móvil** React Native + Expo SDK 58, con 6 pantallas y sin WebView. Código fuente en [`movil/`](movil/README.md); versión para Expo Snack en [`snack/`](snack/README.md), con 5 archivos ([cómo importarla](docs/avance-2/movil/importar-en-snack.md)). Según el equipo, funciona en iPhone con Expo Go desde Snack.
- **Servidor HTTPS** en Netlify ([`servidor/`](servidor/), commit `2888020`): `/api/sugerir` con Gemini, límites de consumo, reintentos limitados y política de privacidad. El último 503 de Gemini se debió a la alta demanda del modelo, según confirmó Google al equipo. Si la IA no responde, la app usa el recetario de respaldo (21 recetas v3.1 escritas por el equipo, identificadas como tales; [tabla de revisión gastronómica](docs/avance-2/revision-gastronomica-recetario.md), pendiente de la revisión humana).
- **Pruebas** ([plan y resultados](docs/pruebas-avance-2-movil.md)): **automatizadas** del agente (Jest 45/45 en `movil/`, 23/23 sobre `snack/App.js`, servidor 59/59 con Gemini simulado, 40 capturas en render web) separadas de las **reales pendientes** (iPhone, VoiceOver, otra cuenta de Expo, generación real con Gemini y prueba con testers, sin resultados todavía).
- Guías: [abrir en iPhone](docs/avance-2/movil/abrir-en-iphone.md) · [testers](docs/avance-2/movil/compartir-con-testers.md) · [despliegue](docs/avance-2/despliegue-windows-netlify.md) · [pendientes del equipo](docs/avance-2/pendientes-equipo.md). La PWA anterior se conserva en [`app/`](app/README.md) como evidencia histórica.

### Ejecutar las pruebas
```bash
cd movil && npm ci && npm test && npm run test:snack
cd ../servidor && npm ci && npm test
```

## Documentos (Avance 1, actualizados en el Avance 2)
| Entregable | Archivo |
|---|---|
| Caso de negocio | [`docs/caso-negocio.md`](docs/caso-negocio.md) · [PDF de 2 páginas entregado en el Avance 1](docs/caso-negocio.pdf) · [PDF v1.2 actualizado en el Avance 2](docs/avance-2/caso-negocio-v1.2-avance-2.pdf) |
| Guion de entrevistas | [`docs/guion-entrevistas.md`](docs/guion-entrevistas.md) |
| Historias de usuario | [`docs/requisitos.md`](docs/requisitos.md) |
| Arquitectura | [`docs/arquitectura.md`](docs/arquitectura.md) |
| Mapa de pantallas | [`docs/mapa-pantallas.md`](docs/mapa-pantallas.md) |
| Prototipo de baja fidelidad (evidencia obligatoria) | [`docs/prototipo/index.html`](docs/prototipo/index.html) (abrir en el navegador) |
| Seguridad, privacidad y viabilidad | [`docs/seguridad-privacidad.md`](docs/seguridad-privacidad.md) |
| Guía de identidad visual | [`docs/identidad/guia-visual.html`](docs/identidad/guia-visual.html) |
| Propuesta visual del flujo principal | [`docs/propuesta-visual/index.html`](docs/propuesta-visual/index.html) |
| Comprobaciones y capturas | [`docs/evidencias/comprobaciones.md`](docs/evidencias/comprobaciones.md) |
| Propuestas de mejora del skill | [`docs/propuestas-mejora-skill.md`](docs/propuestas-mejora-skill.md) |
| Bitácora de uso de IA | [`docs/bitacora-ia.md`](docs/bitacora-ia.md) |
| Estado del proyecto | [`docs/estado.md`](docs/estado.md) |
| Skill (v1.2.3) | [`skill/app-builder/`](skill/app-builder/SKILL.md) · [`CHANGELOG`](skill/app-builder/CHANGELOG.md) |


## Stack
React Native + Expo SDK 58 (Expo Go / Snack) · AsyncStorage (sin cuentas) · Netlify Function `/api/sugerir` · Gemini 3.5 Flash-Lite (nivel gratuito) · objetivo de 0 USD. Visión comercial (solo hipótesis): [`docs/avance-2/modelo-comercial.md`](docs/avance-2/modelo-comercial.md).

## Repositorio
https://github.com/sebastianzhindon/cocinau-app-builder

Ramas: `avance-2` (trabajo actual). La etiqueta `avance-1` no se modifica. Las entrevistas no se han ejecutado; las hipótesis permanecen pendientes de validación.
