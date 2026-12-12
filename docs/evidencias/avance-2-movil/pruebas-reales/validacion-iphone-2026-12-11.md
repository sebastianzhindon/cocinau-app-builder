# Validación física en iPhone — 11 de diciembre de 2026

Fuente: grabación de pantalla del responsable, duración 2:52,6. Capturas extraídas del vídeo original, sin recrear pantallas. Tiempos aproximados desde el inicio. No se incluye el vídeo completo ni pantallas de inicio del teléfono con información privada.

## Resultado por prueba

| ID | Resultado | Evidencia |
|---|---|---|
| MM-01 | Aprobada en esta sesión: apertura en Expo Go y navegación | 00:05–00:08 |
| MM-02 | Parcial: teclado, desplazamiento y números 02/03 correctos; no prueba exhaustiva de gestos o áreas seguras | 00:12–00:32 |
| MM-03 | Aprobada para despensa, favoritas y preferencias: 7 ingredientes y favorita recién guardada reaparecen; resumen de preferencias conserva 30 min, fácil, hasta $3, 4 utensilios y 2 restricciones | 01:10–01:12, 01:31, 01:55–01:59, 02:28–02:30 |
| MM-04 | Pendiente: no se observa VoiceOver/TalkBack | — |
| MM-05 | No evaluada en este vídeo: teléfono del responsable | — |
| MM-06 | Aprobada en esta sesión según la etiqueta de la app: tres tandas de sugerencias IA | 00:18–00:26, 00:36–00:42, 02:31–02:37 |
| M-01 | Parcial: tres tandas visibles; no acredita 20 consultas revisadas | — |
| RG-01 | Pendiente de revisión humana; no se cocinaron físicamente las recetas en este vídeo | — |
| Filtro dieta vegana | No ejecutado: ninguna dieta seleccionada | 01:10 |
| Filtro alergias | Parcial: maní y soya seleccionados y receta de pescado sin ambos en ingredientes/pasos visibles; no prueba de exclusión con dichos ingredientes en despensa ni de alergia al pescado | 01:10, 02:28–02:45 |
| Sin conexión | No ejecutado: no se observa modo avión ni recetario de respaldo en esta sesión | — |
| Formulario | Visible en Ajustes; no se abre en esta grabación. Apertura comprobada anteriormente por el equipo | 00:59–01:14 |
| Privacidad | Aprobada: se abre política v0.5 y se recorre hasta el contacto y cambios | 01:15–01:28 |
| Registro de utilidad | Aprobado como interacción: confirmación y contador de 7 recetas/5 útiles; nueva confirmación al final. No acredita cocción real | 00:50–01:00, 02:48–02:50 |

## Hallazgos

- Flujo de despensa: añadir huevo (6 a 7), eliminar ingredientes y crear una nueva lista de 5.
- Se guardó Tortilla de Papa y Huevo en favoritas y aparece después de reabrir, junto a Panqueques de guineo.
- Se salió de la app y se volvió a abrir desde el historial de Expo Go. La carga observada tardó aproximadamente 20 segundos. No demuestra acceso con laptop apagada ni acceso externo.
- Las tres consultas muestran etiqueta de IA; no se cotejaron logs de Netlify para esta grabación.
- La primera tanda propone Arroz con Pollo Sencillo; la segunda incluye Tortilla de Papa y Huevo; la tercera, Pescado al Limón. Se muestran ingredientes, cantidades, pasos y avisos.
- Las preferencias se guardaron con maní y soya, no pescado ni mariscos. La receta de pescado no contradice esas dos restricciones. Los filtros son preventivos, no garantizan ausencia de alérgenos.
- La grabación no muestra fallos bloqueantes durante el flujo; el icono azul es el control de Expo, no parte del diseño de CocinaU.
- Mejora a evaluar en Avance 3: la receta de pollo usa señales visuales de cocción; incorporar referencia de temperatura interna segura en las advertencias. También revisar coherencia de títulos, ingredientes y costos extra de las respuestas IA (no se ha demostrado un defecto concreto en estas tres tandas).
- Las pruebas de doble toque, accesibilidad con lector, modo avión y verificación independiente de claves no se acreditan con este vídeo.

## Índice de capturas

- [10-iphone-despensa-inicial.png](10-iphone-despensa-inicial.png) — 00:08: Seis ingredientes iniciales.
- [11-iphone-agregar-huevo.png](11-iphone-agregar-huevo.png) — 00:16: Siete ingredientes después de añadir huevo.
- [12-iphone-ia-sugerencias.png](12-iphone-ia-sugerencias.png) — 00:26: Recetas identificadas como IA; números 02 y 03.
- [13-iphone-ia-detalle.png](13-iphone-ia-detalle.png) — 00:28: Detalle de salteado con etiqueta IA.
- [14-iphone-pasos-seguridad.png](14-iphone-pasos-seguridad.png) — 00:32: Pasos y advertencias del pollo.
- [15-iphone-otras-ideas.png](15-iphone-otras-ideas.png) — 00:42: Segundo conjunto de sugerencias.
- [16-iphone-registro-cocinada.png](16-iphone-registro-cocinada.png) — 00:51: Confirmación de registro de utilidad.
- [17-iphone-favorita-guardada.png](17-iphone-favorita-guardada.png) — 00:54: Corazón y confirmación de guardado.
- [18-iphone-ajustes-contador.png](18-iphone-ajustes-contador.png) — 01:00: 7 recetas registradas, 5 útiles.
- [19-iphone-preferencias-alergias.png](19-iphone-preferencias-alergias.png) — 01:10: Maní y soya seleccionados; ninguna dieta.
- [20-iphone-preferencias-guardadas.png](20-iphone-preferencias-guardadas.png) — 01:12: Confirmación de guardado.
- [21-iphone-privacidad.png](21-iphone-privacidad.png) — 01:16: Política pública v0.5.
- [22-iphone-despensa-antes-reapertura.png](22-iphone-despensa-antes-reapertura.png) — 01:31: Siete ingredientes antes de salir.
- [23-iphone-expo-reapertura.png](23-iphone-expo-reapertura.png) — 01:45: Pantalla de carga de Expo al reabrir.
- [24-iphone-despensa-persistente.png](24-iphone-despensa-persistente.png) — 01:55: Siete ingredientes tras reabrir.
- [25-iphone-favoritas-persistentes.png](25-iphone-favoritas-persistentes.png) — 01:57: Dos favoritas, incluida la tortilla recién guardada.
- [26-iphone-despensa-nueva.png](26-iphone-despensa-nueva.png) — 02:30: Cinco ingredientes nuevos tras eliminar los anteriores.
- [27-iphone-ia-pescado.png](27-iphone-ia-pescado.png) — 02:37: Tercera consulta: pescado al limón.
- [28-iphone-aviso-alergias.png](28-iphone-aviso-alergias.png) — 02:41: Aviso preventivo; pescado no estaba seleccionado como alergia.
- [29-iphone-registro-final.png](29-iphone-registro-final.png) — 02:50: Registro confirmado al final del vídeo.
