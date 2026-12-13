# Instalar y usar el skill app-builder (v2.0)

Guía para cualquier equipo. No necesitas conocer el proyecto en el que nació el skill.

## 1. Requisitos
- Una cuenta de Claude en la que puedas usar **Skills**. Las Skills necesitan que la **ejecución de código** esté activada en la cuenta. En planes de empresa, un propietario de la organización puede tener que habilitarlas primero.
- El archivo `app-builder-v2.0.zip`, que contiene la carpeta `app-builder/` en su primer nivel. No lo descomprimas ni lo vuelvas a comprimir: Claude busca `app-builder/SKILL.md` dentro del ZIP.
- Opcional, para los scripts: Python 3.9 o posterior. `check_responsive.py` necesita además Playwright.

## 2. Instalar en Claude
1. Abre **Customize → Skills** (Personalizar → Skills).
2. Pulsa **«+»** y luego **Create skill → Upload** (Crear skill → Subir).
3. Elige `app-builder-v2.0.zip`.
4. Comprueba que **app-builder** aparece en tu lista y está activado.

Los nombres de los menús pueden cambiar; si no los encuentras, busca «Skills» en la ayuda de Claude. Si la subida falla, revisa que el ZIP tenga la carpeta `app-builder/` en su primer nivel y que esa carpeta contenga `SKILL.md`.

## 3. Usarlo
En una conversación nueva, describe tu necesidad con tus palabras e indica el skill, por ejemplo:
- «Usa app-builder: quiero una app para que los socios de mi club reserven canchas.»
- «Usa app-builder y llévame por la etapa de requisitos de mi idea.»
- «Usa app-builder para revisar mi app existente: este es el repositorio…»

El agente hará preguntas (como máximo cinco por turno), te propondrá valores por defecto y avanzará por etapas. Antes de construir te pedirá que valides el alcance, y antes de gastar dinero o publicar te pedirá autorización.

## 4. Qué obtendrás
Por etapa: caso de negocio, requisitos con criterios verificables, arquitectura y prototipo, código con pruebas, plan y registro de pruebas, guía para testers, política de privacidad y una bitácora con los errores del agente. Todo lo que no se pudo comprobar queda marcado como **pendiente**.

## 5. Scripts incluidos (opcionales)
| Script | Para qué | Ejemplo |
|---|---|---|
| `scripts/check_secrets.py` | Buscar claves expuestas | `python3 scripts/check_secrets.py src dist` |
| `scripts/check_responsive.py` | Desbordes en anchos móviles | `python3 scripts/check_responsive.py http://localhost:5173` |
| `scripts/check_dependencies.py` | Comparar versiones con las de la plataforma | `python3 scripts/check_dependencies.py package.json referencia.json` |
| `scripts/evidence_manifest.py` | Huellas SHA-256 de evidencias | `python3 scripts/evidence_manifest.py docs/evidencias --salida MANIFIESTO.md` |
| `scripts/check_skill.py` | Comprobar que el skill es genérico y está completo | `python3 scripts/check_skill.py . --prohibidas "MiProyecto"` |

## 6. Prueba de portabilidad
Si vas a evaluar el skill para otro equipo, sigue `assets/plantilla-protocolo-portabilidad.md` y registra tus resultados en `assets/plantilla-observaciones-portabilidad.md`.
