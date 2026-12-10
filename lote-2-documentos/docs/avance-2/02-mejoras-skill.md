# Avance 2 · 02 — Mejoras del skill app-builder (v1.0 → v1.1)

**Principio:** el skill sigue siendo genérico. No incluye colores, nombres, proveedores ni datos de CocinaU. La versión 1.0 queda conservada como evidencia en la etiqueta `avance-1`; la 1.1 se edita en `skill/app-builder/` en la rama del Avance 2 y se documenta en su `CHANGELOG.md`.

**Estado:** propuesta. Se aplicará en el incremento 0, tras la aprobación del equipo.

## 1. Mejoras seleccionadas para la v1.1
Origen: **A1** = observada en el Avance 1 (`docs/propuestas-mejora-skill.md`); **A2** = detectada al preparar el Avance 2.

| ID | Mejora | Origen | Archivo del skill |
|---|---|---|---|
| M-01 | **Recuperar el estado antes de actuar:** leer `docs/estado.md`, la última entrada de la bitácora y la etiqueta anterior; listar las diferencias con el repositorio publicado y no repetir el descubrimiento | A2 | `SKILL.md` (reglas de operación) |
| M-02 | **Verificar servicios externos con fecha:** condiciones de uso (incluido el uso comercial en planes gratuitos), límites de ejecución, cuotas y regiones, registrados como «verificado el …» o «pendiente» | A1 n.º 6 + A2 (Vercel/Netlify) | `references/design.md`, `references/deployment.md` |
| M-03 | **Requisitos inteligentes como controles, no como garantías:** prohibir criterios absolutos de seguridad en funciones de IA; exigir aviso de limitación y revisión humana | A1 n.º 4 | `references/requirements.md` |
| M-04 | **Tabla de flujo de datos** (se queda / se envía / a quién) cuando hay un proveedor externo | A1 n.º 5 | `references/design.md` |
| M-05 | **Dirección visual opcional** y distinción entre baja fidelidad (obligatoria) y alta fidelidad (muestra marcada como simulación) | A1 n.º 1 y 2 | `references/design.md` |
| M-06 | **Lista de anchos móviles** (320/360/375/390 px) y comprobación automática de desplazamiento horizontal | A1 n.º 3 | `references/engineering.md` + script |
| M-07 | **Plan de incrementos con salida verificable:** cada incremento declara sus historias, criterios, pruebas y comandos de comprobación antes de escribir código | A2 | `references/engineering.md` |
| M-08 | **Comprobación de secretos** en el código fuente y en el compilado antes de cada despliegue | A2 | `references/engineering.md` + script |
| M-09 | **Errores del agente en la bitácora:** sección obligatoria con error, cómo se detectó, corrección y verificación; convención *(completar)* o «no registrado» para lo que solo sabe el equipo | A1 n.º 7 + A2 | `assets/registro-etapa.md` |
| M-10 | **Política de privacidad** como entregable de despliegue, con plantilla basada en la tabla de flujo de datos | A2 | `references/deployment.md` + plantilla |
| M-11 | **Prueba cerrada y demo:** plantilla de plan de testers (consentimiento, tareas, métricas, formulario) y guion de demo con tiempos | A2 | `references/deployment.md` + plantillas |
| M-12 | **Nota de pruebas accesibles:** un control con `aria-disabled` puede no ser pulsable por la herramienta de pruebas; probar el mensaje y no forzar el estado | A1 n.º 8 | `references/engineering.md` |
| M-13 | **Comprobar límites de extensión** exportando a PDF y contando páginas | A1 n.º 9 | `references/discovery.md` |
| M-14 | **Versión visible:** la app muestra la versión y el commit desplegados para comprobar que se prueba lo publicado | A2 | `references/deployment.md` |

**Se queda pendiente para después** (A1 n.º 10): la prueba de portabilidad con un caso de otro dominio en una conversación independiente.

## 2. Recursos reutilizables nuevos
| Archivo | Tipo | Qué hace | Dependencias |
|---|---|---|---|
| `scripts/check_secrets.py` | Script | Busca patrones de claves de API (Google, OpenAI, Anthropic, GitHub, claves privadas genéricas) y archivos `.env` en las carpetas indicadas, por ejemplo `dist/` y `src/`. Devuelve código 1 si encuentra algo. Admite lista blanca | Solo Python estándar |
| `scripts/check_responsive.py` | Script | Abre una URL o un archivo en 320/360/375/390 px (configurable) y detecta desplazamiento horizontal y elementos que se salen; guarda capturas y un informe JSON | Python + Playwright (opcional; si no está, lo indica y termina sin simular) |
| `assets/plantilla-politica-privacidad.md` | Plantilla | Política de privacidad para apps sin cuentas con un proveedor de IA externo: secciones con marcadores `{{…}}` | — |
| `assets/plantilla-plan-pruebas.md` | Plantilla | Matriz de casos (ID, HU, pasos, esperado, obtenido, evidencia, gravedad, estado) | — |
| `assets/plantilla-prueba-cerrada.md` | Plantilla | Consentimiento, perfil de testers, tareas, métricas y formulario | — |
| `assets/plantilla-guion-demo.md` | Plantilla | Guion de 5 minutos por bloques con tiempos y evidencias a mostrar | — |
| `assets/registro-etapa.md` (actualizada) | Plantilla | Añade «Errores del agente» y la convención para datos que el agente no conoce | — |

## 3. Borrador del CHANGELOG
```markdown
## 1.1 — Avance 2
### Añadido
- Recuperación del estado del proyecto antes de actuar (estado, bitácora, etiqueta previa).
- Verificación fechada de servicios externos: uso comercial, límites de ejecución, cuotas y regiones.
- Tabla obligatoria de flujo de datos con proveedores externos.
- Plan de incrementos con historias, criterios, pruebas y comandos de verificación.
- Scripts reutilizables: check_secrets.py y check_responsive.py.
- Plantillas: política de privacidad, plan de pruebas, prueba cerrada y guion de demo.
- Sección «Errores del agente» en la bitácora.
### Cambiado
- Requisitos de funciones inteligentes: controles verificables y avisos en lugar de garantías absolutas.
- Diseño: baja fidelidad obligatoria; alta fidelidad opcional y marcada como simulación; anchos móviles mínimos.
- Despliegue: política de privacidad en URL, versión visible y comprobación de secretos antes de publicar.
### Pendiente
- Prueba de portabilidad con un caso de otro dominio.
```

## 4. Cómo se comprobará el skill v1.1
1. Los dos scripts se ejecutan sobre la app de CocinaU y sobre un caso de prueba controlado: un archivo con una clave falsa debe detectarse, y una página con un elemento desbordado debe fallar.
2. Se revisa que ningún archivo del skill contenga «CocinaU», colores hexadecimales del proyecto ni nombres de proveedores como obligatorios (búsqueda automática).
3. Se compara `skill/app-builder/` con la versión de `avance-1` (`git diff avance-1 -- skill/`) y se adjunta el resultado a la bitácora.
