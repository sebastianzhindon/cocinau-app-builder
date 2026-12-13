# Distribución alternativa de CocinaU mediante Expo Go

**Versión:** v0.4.0 · **Fecha:** 2026-12-13 · **Estado académico:** la consigna original pide evidencia de envío a producción en una tienda. Esta alternativa **está pendiente de que el profesor confirme** si la acepta para el requisito de publicación final. No hay capturas de Google Play ni de App Store porque **no se publicó** en ninguna tienda.

## 1. Qué se usa
| Componente | Enlace | Función |
|---|---|---|
| Expo Snack | https://snack.expo.dev/@sebaszhindon/cocinau-movil | Aloja el código de la app (SDK 58) y genera el QR |
| Expo Go | App Store / Google Play (gratuita) | Ejecuta la app en el teléfono |
| Servidor | https://cocinau-app-builder.netlify.app/api/sugerir | IA con límites (sin cambios en el Avance 3) |
| Política de privacidad | https://cocinau-app-builder.netlify.app/privacidad/ | v0.5 |
| Formulario | https://forms.gle/1KyT3tKTb4C377Vi7 | Evaluación de los participantes |

## 2. Pasos para quien prueba
1. Instalar **Expo Go** en el teléfono.
2. Abrir el enlace del Snack en el teléfono o escanear con la cámara el QR que muestra Snack en **My Device**.
3. Si el iPhone pide iniciar sesión o dice que el proyecto pertenece a otra cuenta: crear una cuenta gratuita propia de Expo, abrir el enlace en el navegador, **guardar una copia propia** del Snack e iniciar sesión en Expo Go con esa cuenta. **Nunca** se comparte la contraseña del equipo.
4. Plan C: vista previa web del Snack (no es la app nativa; si se usa, se anota en los resultados).
5. En la app, **Ajustes** muestra la versión (debe decir v0.4.0).

## 3. Comportamiento observado (Avance 2, datos reales del equipo)
| Situación | Resultado |
|---|---|
| iPhone del responsable | Correcto |
| iPhone de una compañera | Correcto |
| Otros iPhone externos | Intermitente: errores de propiedad o de conexión |
| Android (Samsung) | Correcto, con una demora inicial de unos 5 minutos (causa no confirmada) |
| Vista web en una ventana de incógnito | Correcta |

## 4. Ventajas y límites frente a una tienda
| Aspecto | Expo Go + Snack | Tienda (Google Play / App Store) |
|---|---|---|
| Costo | $0 | Cuentas de desarrollador de pago |
| Instalación | Requiere Expo Go y un enlace | Instalación directa |
| Estabilidad del acceso | Intermitente en algunos iPhone | Estable una vez aprobada |
| Revisión | Ninguna | Revisión de la tienda, clasificación de contenido y seguridad de los datos |
| Versión | Cambia al guardar el Snack | Versiones firmadas |

## 5. Qué faltaría para publicar en una tienda (no realizado)
Cuenta de desarrollador, compilación firmada (p. ej., con EAS Build), ficha de publicación (preparada en `ficha-publicacion.md`), cuestionario de clasificación de contenido, formulario de seguridad de los datos, política de privacidad (ya publicada) y una prueba en el canal de pruebas de la tienda.

## 6. Pendientes humanos
- Confirmar con el profesor si esta alternativa satisface el requisito de publicación final.
- Comprobar v0.4.0 desde un iPhone de terceros con el editor cerrado y anotar el resultado exacto.
