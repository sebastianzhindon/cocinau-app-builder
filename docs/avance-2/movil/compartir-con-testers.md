# Compartir CocinaU con cinco testers

Basada en `skill/app-builder/assets/plantilla-guia-testers-movil.md`. Meta acordada con el profesor: **5 testers** (mínimo 3). Sin TestFlight, sin cuentas de pago y **sin compartir la contraseña del equipo**.

## Lo que hay que comprobar primero (equipo, 15 minutos)
La documentación de Expo no aclara si un Snack de **otra cuenta** se abre en un iPhone físico. Antes de invitar a los testers:
1. Pide a una persona con iPhone y **otra cuenta de Expo** (o sin cuenta) que abra el enlace del Snack del equipo con el **Camino A** de abajo.
2. Anota el resultado real en la bitácora: se abrió / pidió iniciar sesión / se bloqueó, con el mensaje exacto.
3. Según el resultado, envía a los testers de iPhone las instrucciones A o B. En Android normalmente funciona A.

## Mensaje para enviar a cada tester (copiar y completar)
> Hola, gracias por ayudarnos a probar **CocinaU**, una app académica de la UEES que sugiere recetas con lo que tienes en casa. Te tomará unos 15 minutos.
> Tu código de tester es **T_** (no necesitamos tu nombre).
> Privacidad: la app no te pide cuenta propia. Si usas la IA, envía a nuestro servidor solo los ingredientes que sí puedes comer y tus preferencias de cocina; tu dieta y tus alergias se quedan en tu teléfono. Política: {{URL_PRIVACIDAD}}
> 1. Instala **Expo Go** (App Store o Google Play).
> 2. Abre este enlace: **https://snack.expo.dev/@CUENTA-DEL-EQUIPO/cocinau**
> 3. Sigue el camino A; si tu iPhone te pide iniciar sesión, usa el camino B.
> 4. Haz las 5 tareas y responde el formulario: {{URL_FORMULARIO}}

## Caminos para abrirla
- **A · Enlace o QR (sin cuenta):** abre el enlace en el teléfono y toca abrir en Expo Go, o escanea con la cámara el QR que el equipo muestra desde Snack («My Device»).
- **B · Copia propia (si el iPhone exige cuenta):** crea una **cuenta gratuita propia** en expo.dev → abre el enlace del Snack en el navegador → **Save** (o «Remix»/«Fork», según la pantalla) para guardar **tu copia** → en Expo Go inicia sesión con **tu** cuenta → abre tu copia desde la lista de proyectos. Tu copia usa el mismo servidor de CocinaU; no ves ni tocas la cuenta del equipo.
- **C · Respaldo:** vista previa **web** del Snack en el navegador. No es la app nativa: si se usa, anótalo en los resultados.

## Las 5 tareas (mismas para todos)
| # | Tarea | Éxito si… | Qué medimos |
|---|---|---|---|
| 1 | Agrega 4 ingredientes reales de tu cocina | Aparecen en «Tu despensa» | Sí / no |
| 2 | Ajusta tus preferencias (tiempo, utensilios y, si aplica, una alergia) | Se guardan | Sí / no |
| 3 | Pide recetas y elige una que podrías cocinar | Abres el detalle de una receta | Tiempo desde abrir la app (meta ≤ 2 min) |
| 4 | Guarda una receta en Favoritas y ábrela otra vez | Aparece en Favoritas | Sí / no |
| 5 | Cierra la app, vuelve a abrirla y revisa tu despensa | Los ingredientes siguen ahí | Sí / no |

## Formulario (Google Forms u otro gratuito; creado por el equipo)
1. Código de tester (T1–T5) · 2. Teléfono y sistema (opcional) · 3. ¿Cómo la abriste? (A/B/C) · 4. ¿Completaste cada tarea? (sí/no por tarea) · 5. Tiempo aproximado de la tarea 3 · 6. ¿Las recetas decían «Generadas con IA», «Modo demostración» o «Recetario»? · 7. ¿Qué fue lo más confuso? · 8. Utilidad de las recetas (1–5) · 9. ¿Encontraste algún error? ¿Qué hiciste antes?

## Registro de resultados (solo datos reales)
| Tester | Plataforma | Camino | T1 | T2 | T3 (tiempo) | T4 | T5 | Origen de recetas | Comentario | Defecto |
|---|---|---|---|---|---|---|---|---|---|---|
| T1 | | | | | | | | | | |

## Antes de la prueba, el equipo debe
- Desplegar el servidor en Netlify, crear la clave de Gemini y configurar `API_URL` (si se quiere probar la IA real; si no, la prueba usa el modo demostración y debe decirse así).
- Confirmar `LIMITE_GLOBAL_DIA` y `LIMITE_GLOBAL_POR_MINUTO` por debajo de la cuota real; con 5 testers bastan límites bajos.
- Tener `IA_HABILITADA=true` y saber cómo pausarla (`false` + nuevo despliegue).
