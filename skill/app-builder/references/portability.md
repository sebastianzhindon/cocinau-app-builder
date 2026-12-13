# Reutilización por otros equipos (v2.0)

## Objetivo
Comprobar que otro equipo puede aplicar el skill a un caso de **otro dominio** sin ayuda de sus autores y registrar dónde se atascó.

## Preparación (equipo autor)
1. Comprueba que el skill es genérico con `python3 scripts/check_skill.py . --prohibidas "<nombres y términos de tu proyecto>"`, que debe terminar sin hallazgos.
2. Empaqueta la carpeta del skill con la carpeta `app-builder/` como primer nivel del ZIP (requisito para subirlo como skill).
3. Entrega al otro equipo el ZIP, `INSTALAR.md`, el protocolo (`assets/plantilla-protocolo-portabilidad.md`) y la plantilla de observaciones (`assets/plantilla-observaciones-portabilidad.md`).

## Ejecución (equipo externo)
- Conversación nueva, sin historial del proyecto original.
- Caso de otro dominio, elegido por el equipo externo.
- Al menos las etapas 1 y 2 completas, y la 3 si hay tiempo.
- El equipo autor no interviene; si es imprescindible, la intervención se registra como «ayuda externa».

## Qué se mide
Etapas completadas, preguntas del agente por etapa, ayudas externas, archivos producidos, errores del agente, tiempo real (o «no registrado») y valoración del equipo externo (escala de 1 a 5) sobre la claridad y la utilidad.

## Reglas
- Las observaciones las escribe el equipo externo. El equipo autor no las completa, resume ni corrige.
- Si la prueba no se hizo, el informe dice **«prueba de portabilidad pendiente»**.
- Las mejoras derivadas entran en el `CHANGELOG.md` citando la observación.
