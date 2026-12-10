# CocinaU — Arquitectura (v3 · app móvil React Native/Expo, Avance 2)

> **v3 (vigente):** el profesor indicó que una PWA no cumple el propósito de una app móvil, así que la interfaz se migró a **React Native + Expo SDK 58** con componentes nativos (sin WebView). Se reutilizan la lógica, el recetario, los filtros, el servidor y la identidad visual. La **v2 (PWA)** se conserva más abajo y en `app/` como evidencia histórica; ya no se despliega. La v1 está en la etiqueta `avance-1`.

## A. Decisión de plataforma (v3)
| Criterio | PWA (v2) | React Native + Expo (v3, elegida) | Nativa por plataforma |
|---|---|---|---|
| ¿Es una app móvil? | Web en el navegador | Sí: componentes nativos iOS/Android | Sí |
| Distribución gratis | Enlace | Expo Go + Snack (sin tiendas ni TestFlight) | Requiere cuentas de pago para iPhone |
| Reutilización | — | Lógica, datos, servidor | Ninguna |
| Riesgo principal | — | Expo Go admite un solo SDK; en iPhone hay reglas de cuenta (ver §E) | Costo y plazo |

## B. Componentes (v3)
```
iPhone / Android                                  Netlify (servidor HTTPS)               Google
┌──────────────────────────────┐   POST /api/sugerir   ┌──────────────────────────────┐    ┌────────┐
│ Expo Go → CocinaU (movil/)   │ ───────────────────▶ │ Function sugerir             │ ─▶ │ Gemini │
│ · 6 pantallas, React Nav.    │  x-cocinau-cliente:  │ · cliente/versión (426)      │    └────────┘
│ · filtros dieta/alergia LOCAL│  movil/0.3.0         │ · validación + tamaño        │
│ · AsyncStorage (sin cuentas) │ ◀─────────────────── │ · límites IP y globales (CAS │
│ · recetario 21 + modo demo   │   recetas JSON       │   en Netlify Blobs)          │
└──────────────────────────────┘                      │ · plazo, interruptor IA      │
Snack (web) ─ solo vista previa ─ CORS ORIGENES_PERM. │ · /privacidad/ (política)    │
                                                      └──────────────────────────────┘
```
| Carpeta | Contenido |
|---|---|
| `movil/` | App Expo (fuente de verdad). `App.js`, `src/pantallas`, `src/componentes`, `src/lib`, `src/compartido` (copia sincronizada), `src/datos/recetario.json`, `__tests__/` |
| `snack/` | **Versión para Expo Snack SDK 58** generada con `node herramientas/preparar-snack.mjs`: 5 archivos (`App.js` único generado con esbuild, `config.js`, `imagenes.js`, `package.json` con versiones de Snack, README) |
| `herramientas/imagenes/` | Dibujos originales en react-native-svg (`fuente-svg/`) y generador de los PNG embebidos (`generar.py`) |
| `servidor/` | Sitio de Netlify: función, `lib/`, `compartido/` (fuente de verdad), `public/` (inicio y política), pruebas |
| `app/` | PWA v2 (histórica) |

## C. Stack móvil
| Capa | Elección |
|---|---|
| Plataforma | Expo SDK 58. `movil/`: expo 58.1.2, react-native 0.88.2. `snack/`: las versiones que Snack publica para SDK 58 (expo ~58.0.26, react-native 0.88.1; paquete snack-content, verificado el 2026-12-10) |
| Navegación | **Propia** (`src/navegacion.js`, sin react-navigation ni react-native-screens, que Snack no resolvía): 4 pestañas que conservan su estado, pantallas apiladas con `Animated` (Detalle desde la derecha con gesto de volver, Preferencias desde abajo), botón atrás de Android, barra oculta con el teclado; sin animación si se pide reducir el movimiento |
| Persistencia | `@react-native-async-storage/async-storage` 2.2.0, una clave versionada `cocinau:datos`, carga asíncrona sin sobrescribir antes de leer |
| Áreas seguras / teclado | react-native-safe-area-context (con medidas iniciales), `KeyboardAvoidingView`, `automaticallyAdjustKeyboardInsets`, `softwareKeyboardLayoutMode: resize` en Android |
| Ilustraciones e íconos | Dibujos originales en react-native-svg (`herramientas/imagenes/fuente-svg/`) rasterizados a PNG (platos 480 px con paleta optimizada; íconos 3x monocromos teñidos con `tintColor`) y embebidos en `src/componentes/imagenes.js`. Motivo: Snack no resolvió react-native-svg 15.16.x |
| Fuentes | Fraunces y Manrope (OFL) vía @expo-google-fonts + expo-font |
| Movimiento | API `Animated` (titulares por palabras, sartén, corazón con chispas, botones con escala), `AccessibilityInfo` para reducir movimiento, expo-haptics |
| Red | @react-native-community/netinfo para detectar «sin conexión» antes de pedir |
| Pruebas | jest-expo + @testing-library/react-native (27 pruebas sobre `movil/` + 13 de interfaz sobre `snack/App.js`) · render web del mismo código en 5 tamaños |

## D. Seguridad del servidor ante clientes móviles
- Las apps nativas **no envían `Origin`**: no se usa como control. Los navegadores (vista web de Snack) sí lo envían y solo se aceptan los de `ORIGENES_PERMITIDOS` (CORS + preflight); un origen no permitido recibe 403.
- Cabecera `x-cocinau-cliente: movil/0.3.0` obligatoria (400 si falta). Sirve para retirar versiones antiguas con `VERSION_MINIMA_APP` (426 ACTUALIZA_LA_APP). **No es seguridad**: se puede copiar; una solicitud falsificada sigue sometida a todos los límites (T-28).
- Controles reales sin cambios: validación y tamaño, límites por IP y globales con escritura condicional, plazo, `IA_HABILITADA`, `CONTADOR_ESTRICTO`. Riesgo nuevo: varios estudiantes detrás de la misma IP de operadora (NAT) comparten el límite por IP; se mantiene 5/min y 40/día y se revisará con los testers.
- La clave de Gemini solo existe en Netlify. `movil/src/config.js` solo guarda la URL pública; `check_secrets` sobre `movil/`, `snack/` y `servidor/`: 0 hallazgos.

## E. Distribución y restricción de cuentas (verificado el 2026-12-09)
- Expo Go de las tiendas admite un único SDK. La App Store estuvo retenida en SDK 54 durante 2026 y en septiembre recibió SDK 57; repositorios públicos de noviembre de 2026 indican SDK 58 (fuente no oficial). Snack admite SDK 58. **Verificar en el iPhone.**
- Desde el 3 de septiembre de 2026, en iPhone, Expo Go exige la misma cuenta que Expo CLI para proyectos servidos desde un servidor de desarrollo; según la documentación, las actualizaciones publicadas no se ven afectadas. **No hay documentación explícita sobre Snacks de otras cuentas**: se deja como comprobación obligatoria y se prepararon alternativas que no requieren compartir contraseñas (`docs/avance-2/movil/compartir-con-testers.md`).

---

# Versión 2 (PWA, histórica)


> La v1 (Avance 1) se conserva en la etiqueta `avance-1`. Cambios principales: despliegue en Netlify en lugar de Vercel, filtros de dieta y alergias solo en el dispositivo, controles de consumo en el servidor e interruptor de la IA.

## 1. Plataforma: PWA frente a app nativa
| Criterio | Web/PWA | Android nativa |
|---|---|---|
| Instalación | Se abre con un enlace y es instalable | Requiere APK o Google Play |
| Exigencia de la materia | Vercel o Netlify aceptados | No obligatoria |
| Sin conexión | Service worker y almacenamiento local | Nativo |
| Plazo y costo | Un solo código; objetivo de 0 USD | Más trabajo; cuenta de desarrollador de pago |

**Decisión:** PWA, la opción mínima suficiente.

## 2. Stack implementado
| Capa | Elección | Motivo |
|---|---|---|
| Interfaz | React 19 + Vite 8 (JavaScript), React Router 8 | Stack aprobado; 6 rutas con historial |
| Estilos y movimiento | CSS propio con *tokens* de la guía visual; animaciones CSS con `prefers-reduced-motion` | Sin dependencias de animación |
| Fuentes | Fraunces (variable) y Manrope alojadas con @fontsource (licencia OFL) | Sin peticiones a terceros; funcionan sin conexión |
| Imágenes | Platos ilustrados en SVG originales, 13 categorías | Ver §8 |
| PWA | vite-plugin-pwa (manifiesto, íconos, service worker con precache de unos 590 KiB) | Instalación y uso sin conexión |
| Persistencia | `localStorage`, una sola clave versionada `cocinau:datos`, migración y modo memoria si está bloqueado | Sin cuentas (aprobado) |
| Servidor | Netlify Function `sugerir` en `/api/sugerir` (Node 22) | Plan Free con uso comercial permitido; límite síncrono de 60 s (verificado el 2026-12-09) |
| Contador global | Netlify Blobs (`cocinau-cuotas`, un número por minuto y otro por día) con **escritura condicional** (ETag: `onlyIfMatch`/`onlyIfNew`) y reintentos | Límites persistentes que no dependen del navegador y no pierden incrementos con solicitudes simultáneas |
| IA | Gemini API vía REST (`fetch`, sin SDK), salida JSON con esquema (`responseFormat`, alternativa `legacy`), modelo `GEMINI_MODEL` (por defecto `gemini-3.1-flash-lite`) | Gratuito y estable según la página de precios (9 de diciembre de 2026); **cuota exacta pendiente de verificar en la consola** |
| Desarrollo local | *Middleware* de Vite que monta el mismo manejador en `/api/sugerir` | Sin Netlify CLI |
| Pruebas | Vitest + Testing Library; Playwright + axe | 69 pruebas automatizadas (64 + 5 E2E), en verde |

## 3. Componentes y flujo
```
┌──────────────────────── Celular (PWA) ─────────────────────────┐
│ Despensa · Preferencias · Recetas(Generando) · Detalle         │
│ Favoritas · Ajustes                                            │
│ estado.jsx ⇄ almacen.js (localStorage «cocinau:datos»)         │
│ clienteIA.js:                                                  │
│   1. límites locales (10 s, 20/día) · sin conexión → recetario │
│   2. despensaPermitida(): quita lo que la dieta/alergias vetan │
│   3. envía SOLO ingredientes permitidos + tiempo, dificultad,  │
│      presupuesto, utensilios                                   │
│   4. filtrarRecetas(): descarta lo que nombre algo restringido │
│   5. error, tiempo agotado o todo filtrado → recetario local   │
└───────────────┬────────────────────────────────────────────────┘
                │ POST /api/sugerir (≤ 4 KB, mismo origen)
                ▼   límite de confianza: la clave nunca sale de aquí
┌──────────── Netlify Function «sugerir» ────────────────────────┐
│ método → origen → tamaño → JSON → validarSolicitud (rechaza    │
│ dieta/alergias) → interruptor IA_HABILITADA → límite por IP    │
│ (memoria) → modo simulado | clave presente → límites globales  │
│ por minuto y día (Blobs, CAS) → Gemini (IA_TIMEOUT_MS) → JSON  │
│ → respuesta tipada. Registros: solo evento y duración.         │
└───────────────┬────────────────────────────────────────────────┘
                ▼
        Gemini API (cuota sin pago)
```

## 4. Modelo de datos (`localStorage`, clave `cocinau:datos`, `version: 1`)
| Campo | Contenido |
|---|---|
| `despensa[]` | `{ id, nombre, agregadoEn }` (nombre normalizado) |
| `preferencias` | `tiempoMax` (15/30/45), `dificultad`, `presupuestoExtra` (0/3/5), `utensilios[]`, `dieta[]`, `alergias[]`, `alergiasOtras[]` |
| `preferenciasGuardadas` | Si la persona ya ajustó sus preferencias |
| `favoritas[]` | Receta completa + `guardadaEn` (sin conexión) |
| `registros[]` | `{ recetaId, titulo, fecha, util }` («La cociné») |
| `uso` | `{ fecha, solicitudes, ultima }` (límite del cliente) |
| `ultimas` | Último resultado: `estado` (ok/respaldo/vacio), `origen` (ia/simulado/recetario), `recetas[]`, `sugerencias[]`, `mensaje` |

**Receta:** `id, titulo, tiempoMin, dificultad, costoExtra, ingredientes[{nombre, cantidad, clave?, opcional?}], utensilios[], pasos[], advertencias[], tipo, origen`.

## 5. Flujo de datos y privacidad
| Dato | Se queda en el dispositivo | Nuestro servidor (Netlify) | Proveedor de IA (Google) |
|---|---|---|---|
| Despensa completa | ✔ | Solo los ingredientes permitidos | Solo los ingredientes permitidos |
| Tiempo, dificultad, presupuesto, utensilios | ✔ | ✔ | ✔ |
| **Dieta y alergias** | ✔ | ✘ (se rechaza si llega) | ✘ |
| Favoritas, registros, contador de uso | ✔ | ✘ | ✘ |
| IP | — | En memoria para el límite; no se guarda | ✘ |
| Nombre, correo, ubicación | No se piden | ✘ | ✘ |

Nota: al quitar de la despensa los ingredientes vetados, un observador del servidor podría inferir algo por ausencia (p. ej., que no se envió «maní» aunque la persona lo tenga). No se envía ningún identificador personal, por lo que no es información médica identificable.

## 6. Contrato de `/api/sugerir`
**Solicitud:** `{ "ingredientes": ["arroz","huevo"], "preferencias": { "tiempoMax": 30, "dificultad": "facil", "presupuestoExtra": 0, "utensilios": ["olla","sarten"] } }`
**200:** `{ "origen": "ia" | "simulado", "modelo"?, "recetas": [...], "sugerencias": [...] }`
**Errores:** `400 ENTRADA_INVALIDA` · `403 ORIGEN_NO_PERMITIDO` · `405` · `413 SOLICITUD_DEMASIADO_GRANDE` · `429 LIMITE_POR_USUARIO | LIMITE_GLOBAL | CUOTA_AGOTADA` · `502 IA_NO_DISPONIBLE | RESPUESTA_INVALIDA` · `503 IA_DESACTIVADA | IA_NO_CONFIGURADA` · `504 TIEMPO_AGOTADO`. Ante cualquier error, el cliente muestra el recetario con un mensaje claro.

## 7. Configuración (variables de entorno, ver `app/.env.example`)
| Variable | Por defecto | Para qué |
|---|---|---|
| `GEMINI_API_KEY` | — | Clave (solo en Netlify) |
| `GEMINI_MODEL` | `gemini-3.1-flash-lite` | Modelo |
| `GEMINI_FORMATO` | `response_format` | `legacy` si el proveedor no acepta el formato actual |
| `IA_MODO` | `real` | `simulado` = recetas de ejemplo identificadas (no es IA) |
| `IA_HABILITADA` | `true` | **Interruptor**: `false` apaga la IA y la app usa el recetario |
| `IA_TIMEOUT_MS` | 20000 | Espera máxima (máximo 55000) |
| `LIMITE_IP_POR_MINUTO` / `LIMITE_IP_POR_DIA` | 5 / 40 | 0 = sin límite por IP |
| `LIMITE_GLOBAL_DIA` | 200 | Conservador. 0 = bloquear la IA. **Ajustar por debajo de la cuota real** |
| `LIMITE_GLOBAL_POR_MINUTO` | 8 | Conservador; por debajo de la cuota por minuto |
| `CONTADOR_ESTRICTO` | `true` | Si el contador falla o se congestiona, no se consulta a la IA (503 → recetario) |
| `ORIGENES_PERMITIDOS` | — | Orígenes extra (el propio dominio ya está permitido) |
| `VITE_FORMULARIO_URL` | — | Enlace público al formulario de testers |
| `VITE_IA_TIMEOUT_MS` | 25000 | Espera del cliente antes del respaldo |

En Netlify, los cambios de variables se aplican en el siguiente despliegue: para pausar la IA, poner `IA_HABILITADA=false` y relanzar el despliegue desde el panel.

## 8. Imágenes
No fue posible descargar fotografías desde el entorno de trabajo (red restringida). El MVP usa **platos ilustrados en SVG originales** (13 categorías: arroz, huevo, tortilla, pasta, sopa, menestra, plátano, papas, salteado, ensalada, sánduche, desayuno y otro; v2 rediseñada en la revisión final), que representan el tipo de plato sin presentarse como fotos reales. Las fotografías con licencia y atribución quedan como mejora pendiente del equipo (ver `docs/avance-2/pendientes-equipo.md`).

## 8 bis. Contador global: condiciones de carrera y límites
- **Problema:** «leer → sumar → escribir» pierde incrementos si dos solicitudes leen el mismo valor (la v1 de la función lo hacía así).
- **Solución:** `servidor/contador.js` escribe solo si el valor no cambió desde la lectura (ETag). Si otra solicitud ganó, vuelve a leer y reintenta (hasta 8 veces, con espera aleatoria). Si el total ya alcanzó el límite, rechaza **sin** escribir.
- **Verificado:** 50 solicitudes simultáneas con límite 10 → exactamente 10 permitidas (T-25). Una prueba de control demuestra que el patrón ingenuo sí pierde incrementos.
- **No es infalible:** las ventanas son por minuto y por día UTC (no deslizantes); se cuenta antes de llamar al proveedor (los fallos también consumen cupo); con `CONTADOR_ESTRICTO=false` y Blobs caído, no habría límite global; la garantía de exclusión depende de la semántica condicional de Netlify Blobs. La cuota del propio proveedor sigue siendo el techo último.

## 9. Seguridad
- Cabeceras en `netlify.toml`: CSP restrictiva (solo el propio origen), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` y `Permissions-Policy`.
- La clave solo está en el servidor. `check_secrets.py` sobre el código y el compilado: 0 hallazgos. Compilando con una clave falsa en el entorno, esta no aparece en `dist/`.
- El prompt trata los ingredientes como datos y el servidor rechaza textos con forma de instrucción.

## 10. Escalabilidad (hipótesis comercial: 1.000–5.000 usuarios activos)
La arquitectura sin estado escala horizontalmente en Netlify. El cuello de botella previsible es la **cuota gratuita de la IA**; el límite global diario la protege y el recetario mantiene la app útil. A esa escala harían falta un plan de pago del proveedor (o uno alternativo, cambiando `GEMINI_MODEL` o el adaptador) y revisar los créditos de Netlify. No se estiman costos aquí: se calcularán con las cuotas reales.
