# Evidencias verificables (v2.0)

## Qué cuenta como evidencia
| Tipo | Ejemplos | Debe incluir |
|---|---|---|
| Automatizada | Salida de pruebas, informes JSON, comprobación de secretos | Comando, fecha y hora, versiones (lenguaje, SDK) y resultado literal |
| Render o simulación | Capturas de un render web, respuestas de un servidor simulado | La etiqueta **«render web» o «simulado»** en el nombre o el encabezado |
| Real del sistema | Registros del servidor, respuestas HTTP reales | Fecha, identificador, código, tiempos; sin secretos ni datos personales |
| Humana | Capturas de dispositivos, respuestas de formularios, revisión de expertos | Quién, cuándo, en qué dispositivo; si fue asistida |

## Reglas
- Cada evidencia se guarda en una carpeta por etapa o avance (p. ej., `docs/evidencias/<avance>/`) con un README que diga qué es y cómo se obtuvo.
- Genera un manifiesto con huellas: `python3 scripts/evidence_manifest.py docs/evidencias/<avance> --salida MANIFIESTO.md`. Permite comprobar después que nadie alteró los archivos.
- Las cifras de los documentos (pruebas aprobadas, tiempos, valoraciones) deben coincidir con la evidencia; si no hay evidencia, la cifra no se publica.
- Un documento académico separa en secciones: **medido**, **estimado (método)** y **no registrado**.
- Cuando una evidencia se vuelve obsoleta (otra versión, otra plataforma), se conserva como **histórica** y no se suma a la nueva.
