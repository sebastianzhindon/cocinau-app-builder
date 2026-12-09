# Comprobaciones del Avance 1 (revisión v1.1)

**Fecha:** 2026-12-08 · **Ejecutadas por:** el agente (Claude), con scripts de Playwright y Chromium sin interfaz, en un entorno en la nube. Los resultados son reales; las capturas de esta carpeta se generaron en esa ejecución.

**Resultado:** 47 comprobaciones automáticas · 47 correctas · 0 fallidas.

| Área | Comprobación | Resultado | Detalle |
|---|---|---|---|
| Baja fidelidad | Sin desplazamiento horizontal a 320px (6 pantallas) | ✅ OK |  |
| Baja fidelidad | Sin errores de consola a 320px | ✅ OK |  |
| Baja fidelidad | Sin desplazamiento horizontal a 360px (6 pantallas) | ✅ OK |  |
| Baja fidelidad | Sin errores de consola a 360px | ✅ OK |  |
| Baja fidelidad | Sin desplazamiento horizontal a 375px (6 pantallas) | ✅ OK |  |
| Baja fidelidad | Sin errores de consola a 375px | ✅ OK |  |
| Baja fidelidad | Sin desplazamiento horizontal a 390px (6 pantallas) | ✅ OK |  |
| Baja fidelidad | Sin errores de consola a 390px | ✅ OK |  |
| Baja fidelidad | HU-01 duplicado normalizado («  Arroz ») | ✅ OK | Ya tienes arroz en tu despensa |
| Baja fidelidad | HU-01 campo vacío no agrega | ✅ OK | 5 ingredientes |
| Baja fidelidad | HU-01 agregar nuevo | ✅ OK | 6 ingredientes |
| Baja fidelidad | HU-05 con 1 ingrediente pide «al menos 2» y no navega | ✅ OK | Agrega al menos 2 ingredientes |
| Baja fidelidad | Cada tarjeta abre su detalle (P3 éxito) | ✅ OK | Arroz salteado con huevo y arveja -> Arroz salteado con huevo y arveja / Salchicha encebollada con arroz -> Salchicha encebollada con arroz / Tortilla de huevo con cebolla -> Torti |
| Baja fidelidad | Cada tarjeta abre su detalle (P3 IA no disponible) | ✅ OK | Arroz con huevo frito -> Arroz con huevo frito / Huevos revueltos con cebolla -> Huevos revueltos con cebolla |
| Baja fidelidad | Cada favorita abre su detalle (P5) | ✅ OK | Arroz salteado con huevo y arveja -> Arroz salteado con huevo y arveja / Fideos con atún y tomate -> Fideos con atún y tomate |
| Baja fidelidad | HU-06 favorita antigua marca «te falta» | ✅ OK | 3 ingredientes faltantes |
| Baja fidelidad | Estado P3 «load» visible y exclusivo | ✅ OK |  |
| Baja fidelidad | Estado P3 «empty» visible y exclusivo | ✅ OK |  |
| Baja fidelidad | Estado P3 «err» visible y exclusivo | ✅ OK |  |
| Baja fidelidad | Estado P3 «init» visible y exclusivo | ✅ OK |  |
| Baja fidelidad | HU-07 favoritas vacío tras quitar ambas | ✅ OK |  |
| Baja fidelidad | HU-07 guardar favorita aparece en P5 | ✅ OK | ['Tortilla de huevo con cebolla'] |
| Baja fidelidad | HU-09 contador sube a 1 | ✅ OK | 1 |
| Baja fidelidad | HU-10 cancelar no borra | ✅ OK |  |
| Baja fidelidad | HU-10 borrar reinicia contador, despensa y favoritas | ✅ OK |  |
| Baja fidelidad | Aviso de simulación visible | ✅ OK |  |
| Baja fidelidad | Sin errores de JS en el recorrido | ✅ OK |  |
| Propuesta visual | Sin desplazamiento horizontal a 320px (4 pantallas) | ✅ OK |  |
| Propuesta visual | Sin errores JS a 320px | ✅ OK |  |
| Propuesta visual | Sin desplazamiento horizontal a 360px (4 pantallas) | ✅ OK |  |
| Propuesta visual | Sin errores JS a 360px | ✅ OK |  |
| Propuesta visual | Sin desplazamiento horizontal a 375px (4 pantallas) | ✅ OK |  |
| Propuesta visual | Sin errores JS a 375px | ✅ OK |  |
| Propuesta visual | Sin desplazamiento horizontal a 390px (4 pantallas) | ✅ OK |  |
| Propuesta visual | Sin errores JS a 390px | ✅ OK |  |
| Propuesta visual | Agregar ingrediente lo inserta arriba | ✅ OK |  |
| Propuesta visual | Quitar ingrediente lo elimina tras la animación | ✅ OK |  |
| Propuesta visual | Generando pasa solo a Sugerencias | ✅ OK |  |
| Propuesta visual | Cada receta abre su detalle | ✅ OK | Arroz salteado con huevo y arveja -> Arroz salteado con huevo y arveja / Salchicha encebollada con arroz -> Salchicha encebollada con arroz / Tortilla de huevo con cebolla -> Torti |
| Propuesta visual | Favorita: aria-pressed y aviso | ✅ OK |  |
| Propuesta visual | Aviso de simulación visible | ✅ OK |  |
| Propuesta visual | Sin errores JS en el recorrido | ✅ OK |  |
| Propuesta visual | prefers-reduced-motion: títulos visibles sin animar y vapor sin bucle | ✅ OK | {"op": "1", "dur": "0.001s", "vap": "1"} |
| Guía visual | Sin desplazamiento horizontal a 320px | ✅ OK | {"sw": 320, "w": 320, "bad": []} |
| Guía visual | Sin desplazamiento horizontal a 360px | ✅ OK | {"sw": 360, "w": 360, "bad": []} |
| Guía visual | Sin desplazamiento horizontal a 375px | ✅ OK | {"sw": 375, "w": 375, "bad": []} |
| Guía visual | Sin desplazamiento horizontal a 390px | ✅ OK | {"sw": 390, "w": 390, "bad": []} |

## Otras comprobaciones

| Comprobación | Resultado |
|---|---|
| Contraste WCAG 2.1 de la paleta (cálculo de luminancia relativa) | Ejecutada. Todas las combinaciones de texto usadas superan AA; mostaza sobre crema (2,07:1) queda restringida a decoración |
| Caso de negocio exportado a PDF A4 (pandoc + Chromium) | Ejecutada: **2 páginas** (`docs/caso-negocio.pdf`) |
| Skill V1 sin cambios (`diff -r` contra la copia original) | Ejecutada: idéntico |
| Revisión visual de capturas por el agente | Ejecutada. Se corrigieron: etiqueta de foto tapada en el detalle, botón «+» estirado en la guía y un símbolo del logotipo que se leía como una cara |

## No ejecutadas o con limitaciones

- **Tipografías reales:** el entorno no tenía acceso a internet ni Fraunces/Manrope instaladas. Las capturas muestran las fuentes de respaldo (serif y sans del sistema). Con conexión, las páginas cargan las fuentes desde Google Fonts.
- **Dispositivos reales:** no se probó en celulares físicos ni en Safari/iOS; solo Chromium con viewports de 320, 360, 375 y 390 px.
- **Lector de pantalla:** no se probó con NVDA, VoiceOver ni TalkBack. Solo se revisaron atributos ARIA y anuncios `aria-live` en el código.
- **Lighthouse y rendimiento:** no ejecutados (no aplican a prototipos sin la app real).
- **Entrevistas con estudiantes:** pendientes; no hay resultados.
- **Costos y cuotas de proveedores:** no verificados en consola; quedan pendientes antes del Avance 2.

## Capturas

- `caso-negocio-pdf-2-paginas.png`
- `guia-360px.png`
- `guia-escritorio.png`
- `hifi-375px-a-agregar-animacion.png`
- `hifi-375px-a-movimiento-reducido.png`
- `hifi-375px-a-quitar-animacion.png`
- `hifi-375px-a.png`
- `hifi-375px-b-generando.png`
- `hifi-375px-b.png`
- `hifi-375px-c.png`
- `hifi-375px-d-favorita-animacion.png`
- `hifi-375px-d.png`
- `hifi-escritorio-flujo.png`
- `lofi-320px-p1.png`
- `lofi-320px-p3.png`
- `lofi-320px-p4.png`
- `lofi-360px-p1.png`
- `lofi-360px-p3.png`
- `lofi-360px-p4.png`
- `lofi-375px-p1.png`
- `lofi-375px-p3.png`
- `lofi-375px-p4.png`
- `lofi-390px-p1-menos-de-2.png`
- `lofi-390px-p1.png`
- `lofi-390px-p3-empty.png`
- `lofi-390px-p3-err.png`
- `lofi-390px-p3-init.png`
- `lofi-390px-p3-load.png`
- `lofi-390px-p3.png`
- `lofi-390px-p4-recetario.png`
- `lofi-390px-p4-te-falta.png`
- `lofi-390px-p4-tortilla.png`
- `lofi-390px-p4.png`
- `lofi-390px-p5-vacio.png`
- `lofi-390px-p6-datos-ia.png`
- `lofi-escritorio-todas.png`
