# Historial de versiones de CocinaU

Historial de la **aplicación**. El del skill está en `skill/app-builder/CHANGELOG.md`.

## v0.4.0 — Avance 3 (2026-12-13)
Actualización controlada a partir de la prueba cerrada (3 participantes) y de una revisión técnica. Solo cambia el cliente móvil: el servidor no se modifica y acepta v0.4.0 sin redesplegar.

### Mejorado
- **Claridad visual:** texto secundario más oscuro (contraste 5,4:1 → 6,9:1 sobre el fondo crema) y notas un poco más grandes. Un solo aviso para «generada con IA + alergias», en lugar de dos cajas seguidas. Las advertencias de seguridad van en una sola tarjeta con viñetas. Se conservan la identidad visual, las 6 pantallas y las ilustraciones.
- **Límite de consultas a la IA:**
  - El tope diario del teléfono se reinicia a **medianoche local** (antes, a medianoche UTC, que en Ecuador son las 19:00).
  - La pantalla de recetas muestra «Te quedan N consultas a la IA hoy en este teléfono» y Ajustes muestra cuántas se usaron.
  - El límite diario global del servidor indica su hora real de restablecimiento en la hora del teléfono, porque el servidor cuenta por día UTC. Si el límite es por minuto, la app pide esperar 1 minuto.
  - Si se agota la cuota del proveedor de IA, la app dice que no sabemos cuándo se renueva.
- **Recetario v4.0 (27 recetas, antes 21):**
  - 6 recetas nuevas: fréjol guisado, ensalada de garbanzo, tallarín con verduras, mote pillo, llapingachos y batido de guineo con avena.
  - Temperaturas internas de referencia de USDA FSIS cuando hay termómetro: pollo y sobras a 74 °C, platos con huevo a 71 °C.
  - Utensilios coherentes con los pasos.
  - **Revisión gastronómica humana pendiente.**
- **Snack:** `App.js` termina con una marca final y el generador rechaza importaciones duplicadas, para prevenir el error «identificador declarado dos veces» al pegar.

### Conservado
- Los datos guardados por v0.3.0 (despensa, preferencias, favoritas, registros y contador) se cargan sin pérdida, incluidas las favoritas de recetas retiradas.
- Las URL de producción, la política de privacidad v0.5, el formulario, las cuotas, los límites, los reintentos y el recetario de respaldo.

### Pruebas
Jest 55/55 (app) · 26/26 sobre el archivo de Snack · Vitest 59/59 (servidor sin cambios, Gemini simulado) · 40/40 tamaños en render web · 0 secretos. Dispositivos físicos: pendientes.

## v0.3.0 — Avance 2 (2026-12-09 a 2026-12-11)
- Migración de la PWA a React Native + Expo SDK 58 (6 pantallas, AsyncStorage, sin WebView).
- Versión optimizada para Expo Snack (5 archivos, sin react-native-svg ni react-navigation).
- Servidor en Netlify con Gemini, límites, un reintento limitado y registros saneados.
- Recetario v3.1 (21 recetas), filtros de dieta y alergias locales, y ocultación de consejos incompatibles.
- Prueba cerrada con 3 participantes y rotación de la clave de la API.

## Antes de v0.3.0
- Prototipo y PWA del Avance 2: evidencia histórica en `docs/evidencias/avance-2/`.
