# Evidencias del Avance 3 — CocinaU v0.4.0

Generadas por el agente el 2026-12-13 en un entorno Linux en la nube (Node v22, zona America/Guayaquil). **Ninguna proviene de un teléfono.** Las huellas SHA-256 están en `MANIFIESTO.md`. Para comprobar que nada cambió:
`python3 skill/app-builder/scripts/evidence_manifest.py docs/evidencias/avance-3 --verificar docs/evidencias/avance-3/MANIFIESTO.md`

| Archivo | Qué demuestra | Tipo |
|---|---|---|
| `jest-movil.txt` | 55/55 pruebas de la app v0.4.0 | Automatizada |
| `jest-snack.txt` | 26/26 pruebas sobre el archivo único de Snack | Automatizada |
| `vitest-servidor.txt` | 59/59 del servidor sin cambios (Gemini simulado) | Automatizada |
| `servidor-sin-cambios.txt` | `servidor/` idéntico al commit d8b5d6c | Comparación |
| `compatibilidad-servidor-v040.txt` | El servidor acepta movil/0.4.0 y 0.3.0 y rechaza 0.2.9 (426) | Automatizada, servidor local |
| `zona-horaria-limites.txt` | Reinicio del tope diario: UTC (v0.3.0) frente a hora local (v0.4.0) | Cálculo |
| `secretos.txt` | 0 claves en el código y la documentación revisados | Automatizada |
| `expo-install-check.txt` | Dependencias alineadas con el SDK 58 (comprobación sin conexión) | Automatizada |
| `autoprueba-scripts-skill.txt` | Scripts de la skill v2.0 con casos positivos y negativos | Automatizada |
| `metricas-codigo.txt` | Líneas de código medidas con `wc -l` | Medición |
| `tamanos/` | 40 capturas de 5 tamaños × 8 vistas e `informe.json` (0 fallos) | Render web, no dispositivo |
| `capturas-web/01…05` | Consultas restantes, aviso único, viñetas, Ajustes y aviso del límite diario | Render web con un **servidor simulado** local |

Las pruebas físicas de v0.4.0 se guardarán en `pruebas-reales/` cuando el equipo las realice.
