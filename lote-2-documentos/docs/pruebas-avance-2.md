# CocinaU — Plan y registro de pruebas del Avance 2 (PWA, evidencia histórica)

> **Evidencia histórica de la versión PWA (`app/`).** Estas pruebas no se aplican a la app React Native. Las pruebas de la versión móvil están en [`pruebas-avance-2-movil.md`](pruebas-avance-2-movil.md).

**Versión:** app 0.2.0 (rama local `avance-2`, sin commit) · **Fecha:** 2026-12-09 · **Entorno:** Linux (nube del agente), Node 22.23.5, Vitest 5.1.2, Playwright 1.65.2 con Chromium 1243 preinstalado (el CDN de Playwright está bloqueado en el entorno), viewport Pixel 7 en E2E.
**Plantilla:** `skill/app-builder/assets/plantilla-plan-pruebas.md`. Salidas reales en `docs/evidencias/avance-2/`.

**Resultado (revisión final, 2026-12-09):** 64 pruebas de Vitest (T-01 a T-18 y T-25 a T-27) y 5 pruebas E2E (T-19 a T-22 y T-24b) en verde; T-23 con 32 comprobaciones sin desbordes (8 rutas × 4 anchos); revisión multiancho con datos exigentes (320/390/768/1280 px × 8 rutas) sin desbordes, textos cortados ni solapes; T-24 sin hallazgos y con el control positivo detectado. **La IA real no se probó** (sin clave en el entorno; M-01 pendiente): la función se verificó con respuestas simuladas del proveedor y en modo simulado.

## Automatizadas
| ID | Tipo | HU / RNF | Qué se comprobó | Resultado | Evidencia |
|---|---|---|---|---|---|
| T-01 | Unitaria | HU-01 | Normalización; plurales y tildes; «tres» no coincide con «res» | ✅ | `vitest.txt` |
| T-02 | Unitaria | HU-01 | Duplicado normalizado, vacío, 40 caracteres, 50 ingredientes, quitar | ✅ | `vitest.txt` |
| T-03 | Unitaria | HU-02 | Versión guardada; modo memoria si `localStorage` está bloqueado; datos corruptos → estado inicial | ✅ | `vitest.txt` |
| T-04 | Unitaria | HU-03 | Preferencias predeterminadas | ✅ | `vitest.txt` |
| T-05 | Unitaria | HU-05, RNF-01 | Validación de entrada; **rechazo de dieta/alergias**; rechazo de textos con forma de instrucción | ✅ | `vitest.txt` |
| T-06 | Unitaria | HU-08 | Validación de la respuesta de la IA; lista vacía con sugerencias | ✅ | `vitest.txt` |
| T-07 | Unitaria | HU-04 | Maní/cacahuate/mantequilla de maní; alergia escrita; despensa filtrada antes de enviar | ✅ | `vitest.txt` |
| T-08 | Unitaria | HU-04 | Vegetariano descarta pollo; vegano descarta huevo | ✅ | `vitest.txt` |
| T-09 | Unitaria | HU-03 | Tiempo máximo y utensilios | ✅ | `vitest.txt` |
| T-10 | Unitaria | HU-08, RNF-02/03 | Manejador: 200 ia (clave en cabecera, sin datos de salud en el cuerpo), 429 cuota, tiempo agotado, JSON inválido, **interruptor 503 sin llamar al proveedor**, límite por IP, límite global, 403 origen, 405, 413, sin clave, modo simulado, prompt con ingredientes como datos | ✅ (9 casos) | `vitest.txt` |
| T-11 | Unitaria | HU-05, RNF-01/03 | Espera de 10 s y tope diario; **cuerpo enviado sin dieta ni alergias**; filtrado local; sin conexión → recetario sin red; error 503 → mensaje de pausa | ✅ | `vitest.txt` |
| T-12 | Unitaria | HU-08 | Recetario: ≥ 2 coincidencias, respeta restricciones, sugerencias; 21 recetas completas | ✅ | `vitest.txt` |
| T-13 | Unitaria | HU-06 | Tienes / Te falta / Básico | ✅ | `vitest.txt` |
| T-14 | Componente | HU-01/02 | Agregar con `aria-live`, duplicado, persistencia, quitar, vacío; < 2 ingredientes | ✅ | `vitest.txt` |
| T-15 | Componente | HU-03/04 | No guarda sin utensilios; aviso de no garantía; aviso «no salen de este celular»; guarda | ✅ | `vitest.txt` |
| T-16 | Componente | HU-06 | Etiqueta de IA, «Te falta», aviso de cocción; etiqueta del recetario | ✅ | `vitest.txt` |
| T-17 | Componente | HU-07 | Estado vacío; guardar; confirmar antes de quitar | ✅ | `vitest.txt` |
| T-18 | Componente | HU-09/10 | «La cociné» suma; borrar: cancelar y confirmar | ✅ | `vitest.txt` |
| T-19 | E2E | HU-05/06, RNF-04 | Flujo completo en modo simulado; axe sin violaciones serias o críticas (tras las animaciones) en Despensa y Detalle | ✅ | `e2e.txt` |
| T-20 | E2E | HU-02 | Persistencia al recargar | ✅ | `e2e.txt` |
| T-21 | E2E | HU-08 | API con 502 → recetario con mensaje | ✅ | `e2e.txt` |
| T-22 | E2E | HU-07/08 | Sin conexión: recarga servida por el service worker, favorita visible, recetario en < 3 s | ✅ | `e2e.txt` |
| T-23 | Script | RNF-05 | `check_responsive.py`: 8 rutas × 320/360/375/390 px = 32 comprobaciones, 0 desbordes | ✅ | `responsive.txt`, `responsive/` |
| T-25 | Unitaria | RNF-03 | Contador global con escritura condicional: 50 solicitudes simultáneas con límite 10 → exactamente 10; control: el patrón ingenuo pierde incrementos; modo estricto (503 sin llamar al proveedor) y no estricto; límite global por minuto | ✅ | `vitest.txt` |
| T-26 | Unitaria | HU-04 | Términos de Ecuador: humita, viche, máchica, fritada, ajonjolí, encebollado se descartan; «tomate riñón» y «cebolla paiteña» no son falsos positivos | ✅ | `vitest.txt` |
| T-27 | Unitaria | HU-08 | Recetario v2: cantidades concretas (sin «porción» ni «al gusto»), 1 porción, categoría con ilustración, utensilios declarados coherentes con los pasos | ✅ | `vitest.txt` |
| UX | Script | RNF-04/05 | Multiancho con datos exigentes (ingrediente de 40 caracteres, títulos largos, 9 favoritas, 128 registros): desbordes, textos cortados, solape botón fijo/pestañas, áreas táctiles | ✅ 32/32 | `multiancho.txt`, `multiancho/` |
| T-24 | Script | RNF-02 | `check_secrets.py`: 0 hallazgos en el código y en `dist/`; clave falsa de compilación ausente en `dist/`; control positivo detectado (código 1) | ✅ | `secretos.txt` |
| T-24b | E2E | RNF-01 | `/privacidad/` responde 200; con maní y vegetariano marcados, la solicitud real del navegador solo lleva `["huevo","arroz"]` y ningún dato de salud | ✅ | `e2e.txt` |

## Manuales
| ID | Qué | Estado |
|---|---|---|
| M-01 | IA real con clave en Netlify: 20 generaciones revisadas por una persona (formato, restricciones, coherencia, seguridad) | **Pendiente** (requiere el despliegue y la clave del equipo) |
| M-02 | Lector de pantalla (TalkBack/VoiceOver) | **Pendiente** |
| M-03 | Lighthouse sobre la URL desplegada | **Pendiente** |
| M-04 | Celular real: instalación de la PWA y uso sin conexión | **Pendiente** |
| M-05 | Prueba cerrada con testers | **Pendiente** (condiciones por confirmar con el profesor) |
| Revisión visual | 19 capturas de pantallas y estados a 390 px (`pantallas/`) y galería de las 13 ilustraciones, revisadas por el agente | Ejecutada; corrigió E-A2-02, E-A2-05 y 3 ilustraciones (tortilla, salteado, ensalada) |
| Contraste | Pares de color de la interfaz calculados con la fórmula WCAG 2.1 (mínimo 5,55:1, botón desactivado) | Ejecutada: todos ≥ AA |
| Windows | Scripts multiplataforma (`--mode simulado`, `herramientas/py.mjs`) | Verificados en Linux; **no probados en una máquina Windows real** |

## Defectos encontrados durante la construcción
Ver la bitácora: Registro 6 (E-A2-00a a E-A2-05) y Registro 7 (E-A2-06 a E-A2-08), todos corregidos y verificados con nuevas ejecuciones.
