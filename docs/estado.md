# Estado del proyecto — CocinaU

**Última actualización:** 2026-12-10 · **Entrega en curso:** Avance 2 (app funcional y prueba cerrada). Fase actual: **app migrada a React Native/Expo (SDK 58) a pedido del profesor; lista para probar en iPhone, desplegar el servidor y compartir con testers** (acciones del equipo). La PWA anterior queda como evidencia histórica en `app/`. 2026-12-10: `snack/` rehecha para Expo Snack SDK 58 (5 archivos, sin react-native-svg ni react-navigation) tras los errores que el equipo encontró al importarla; **pendiente comprobarla en Snack**. Cierre del 2026-12-10: servidor publicado (commit 2888020); correcciones de diseño y duplicados, recetario v3 y nuevas pruebas (TM-17 a TM-19); `snack/App.js` regenerado. Avance 1 cerrado con la etiqueta `avance-1` (sin cambios).

| Etapa del skill | Estado | Entregables |
|---|---|---|
| 1. Descubrimiento | ✅ (hipótesis pendientes de validar con entrevistas) | `caso-negocio.md` / `.pdf` (v1.2, 2 páginas) |
| 2. Requisitos | ✅ v1.2 con matriz de implementación | `requisitos.md`, `seguridad-privacidad.md` |
| 3. Arquitectura y diseño | ✅ v2 implementada | `arquitectura.md`, `mapa-pantallas.md`, `identidad/`, `propuesta-visual/` |
| 4. Construcción | ✅ App móvil React Native/Expo en `movil/` (6 pantallas, 10 HU) + servidor Netlify en `servidor/` + `snack/` · PWA histórica en `app/` | `movil/README.md`, `arquitectura.md` v3 |
| 5. Pruebas | ✅ Móvil: 27 Jest + 42 Vitest servidor + 40 capturas de tamaños (render web) + secretos · ⏳ dispositivos físicos MM-01 a MM-06 y M-01 pendientes · PWA: evidencia histórica | `pruebas-avance-2-movil.md`, `evidencias/avance-2-movil/` |
| 6. Despliegue | ⏳ `netlify.toml` (base `servidor`), política v0.4, guías de iPhone y testers listas; publicación, Snack y testers a cargo del equipo | `avance-2/pendientes-equipo.md`, `avance-2/movil/` |

## Checklist del Avance 1
- [x] Caso de negocio (2 páginas en PDF) con problema, usuario, propuesta de valor, función inteligente, ingresos y métrica
- [x] Skill V1 con las seis etapas, sin modificar (`skill/app-builder/`) + propuestas de mejora (`propuestas-mejora-skill.md`)
- [x] ≥ 8 historias de usuario con criterios verificables (hay 10)
- [x] Mapa de pantallas y prototipo de baja fidelidad (corregido y verificado entre 320 y 390 px)
- [x] Guía de identidad visual y propuesta visual del flujo principal (complementarias)
- [x] Bitácora de uso de IA con 3 registros: faltan responsable y tiempos
- [ ] Repositorio en GitHub con la etiqueta `avance-1` (lo hará el equipo)

## Pendientes del equipo
1. Revisión final de los entregables.
2. Hacer 5 entrevistas con el guion y registrar los resultados reales; actualizar las hipótesis y la línea base de la métrica.
3. Completar los campos *(completar)* de la bitácora (responsable y tiempo real).
4. Opcional: tomar capturas propias con las fuentes reales cargadas (con conexión a internet).
5. Subir el proyecto a GitHub, hacer el commit y crear la etiqueta `avance-1`.
6. Antes del Avance 2: verificar las condiciones y cuotas de Vercel y del proveedor de IA (`seguridad-privacidad.md`, sección 5).

## Avance 2: checklist académico (versión móvil)
- [x] App móvil con componentes nativos (React Native + Expo SDK 58, sin WebView) y 6 pantallas
- [x] Persistencia real (AsyncStorage versionado)
- [x] Función inteligente vía servidor (probada con `fetch` simulado) · [ ] verificación con la IA real (M-01)
- [x] Sin claves en el cliente, Snack ni repositorio
- [x] Skill v1.2 con `references/mobile.md` y plantilla de testers
- [x] ≥ 5 pruebas automatizadas (27 móviles + 42 servidor) con evidencias
- [x] Bitácora con errores reales del agente (Registros 6 a 8)
- [x] Política de privacidad móvil v0.4 · [ ] publicada en una URL
- [ ] Prueba en iPhone real, también con otra cuenta (equipo)
- [ ] Servidor desplegado y Snack publicado (equipo)
- [ ] 5 testers (equipo) · [ ] Demo de 5 minutos · [ ] Etiqueta `avance-2`

Pendientes detallados: `docs/avance-2/pendientes-equipo.md`.
