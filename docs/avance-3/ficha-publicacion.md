# Ficha de publicación — CocinaU v0.4.0

> Preparada para una futura publicación. **CocinaU no está publicada en ninguna tienda.** Los límites de texto y de tamaño de los gráficos se verificaron en la ayuda de Google Play Console el 2026-12-13. Las capturas incluidas son del **render web** del mismo código y deben sustituirse por capturas de un dispositivo antes de publicar.

## 1. Textos
- **Nombre (≤ 30 caracteres):** CocinaU: cocina con lo que hay (30 caracteres)
- **Descripción corta (≤ 80 caracteres):** Recetas fáciles y baratas con lo que ya tienes en casa. Sin registro. (69 caracteres)
- **Descripción larga (≤ 4000 caracteres):**

> ¿Abriste la refrigeradora y no sabes qué cocinar? CocinaU te propone recetas sencillas para una persona con los ingredientes que ya tienes.
>
> **Cómo funciona**
> • Anota lo que hay en tu cocina.
> • Ajusta tu tiempo, tu presupuesto, tus utensilios, tu dieta y tus alergias.
> • Recibe ideas con cantidades, pasos claros y consejos de seguridad al cocinar.
>
> **Pensada para estudiantes que viven solos**
> • Recetas de 5 a 45 minutos, con ingredientes comunes en Ecuador.
> • Indica qué ingredientes tienes y cuáles te faltan.
> • Guarda tus favoritas y registra lo que cocinaste.
>
> **Con IA y con un recetario propio**
> Las ideas se generan con inteligencia artificial cuando está disponible. Si no hay conexión o se alcanza el límite de consultas, CocinaU te muestra su recetario propio de 27 recetas, identificado como contenido del equipo. Las recetas generadas con IA pueden contener errores: revisa siempre los ingredientes.
>
> **Tu privacidad**
> No hay registro ni cuentas. Tu despensa, tus preferencias, tu dieta y tus alergias se guardan en tu teléfono. Para pedir recetas solo se envían los ingredientes que sí puedes comer y tus preferencias de cocina. Los filtros de alergias son preventivos y no garantizan la ausencia de alérgenos.
>
> Proyecto académico independiente. No es una aplicación oficial de ninguna universidad.

- **Categoría propuesta:** Comida y bebida · **Etiquetas:** recetas, cocina fácil, estudiantes.

## 2. Recursos gráficos (carpeta `ficha-publicacion/`)
| Recurso | Requisito (Google Play) | Archivo | Estado |
|---|---|---|---|
| Ícono | 512 × 512 px, PNG de 32 bits con alfa, ≤ 1024 KB | `icono-512x512.png` (512 × 512, RGBA, 18 KB; a sangre completa, porque la tienda aplica su propia máscara) | Listo |
| Gráfico destacado | 1024 × 500 px, JPEG o PNG de 24 bits sin alfa | `grafico-destacado-1024x500.png` (1024 × 500, RGB) | Listo |
| Capturas de teléfono | Según la consola de la tienda | `captura-1…4-render-web-*.png` (786 × 1704, render web del modo demostración) | **Provisionales**: sustituir por capturas de un dispositivo con v0.4.0 y revisar los requisitos de proporción |

Capturas **reales** de iPhone con v0.3.0 (no aptas para la tienda sin revisar): `docs/evidencias/avance-2-movil/pruebas-reales/10…29`.

## 3. Clasificación de contenido (propuesta, sin enviar)
El cuestionario oficial (IARC) lo responde el equipo en la consola. Propuesta:
| Pregunta | Respuesta propuesta | Motivo |
|---|---|---|
| Violencia, sexualidad, lenguaje soez, apuestas | No | No hay contenido de ese tipo |
| Referencias a alcohol, tabaco o drogas | No | El recetario no incluye alcohol; revisar el contenido generado por IA |
| Contenido generado por usuarios compartido con otros | No | No hay funciones sociales |
| Compras o anuncios | No | Sin pagos ni anuncios |
| Contenido generado por IA | Sí | Recetas generadas con Gemini, filtradas y con aviso |
| **Resultado esperado** | Para todo público, a confirmar con el cuestionario | — |

## 4. Seguridad de los datos (propuesta, sin enviar)
| Dato | ¿Se recoge fuera del teléfono? | ¿Se comparte? | Finalidad | ¿Obligatorio? | Cifrado en tránsito |
|---|---|---|---|---|---|
| Ingredientes que sí puede comer | Sí, se envía al pedir recetas; el servidor no lo guarda en registros | Con el proveedor de IA (Google Gemini) para generar la respuesta | Funcionalidad | Solo al pedir recetas con IA | Sí (HTTPS) |
| Preferencias de cocina (tiempo, dificultad, presupuesto, utensilios) | Igual que lo anterior | Igual | Funcionalidad | Igual | Sí |
| Dieta y alergias | **No**: solo en el teléfono | No | Filtrado local | No | — |
| Despensa completa, favoritas, recetas cocinadas | **No**: solo en el teléfono | No | Funcionalidad | No | — |
| Dirección IP | Se procesa en memoria para los límites de uso; no se guarda en disco ni en registros | No | Seguridad y prevención de abuso | Técnico | Sí |
| Nombre, correo, ubicación, identificadores de cuenta | No se recogen | — | — | — | — |

Eliminación: **Ajustes → Borrar mis datos** borra los datos del teléfono. Política: https://cocinau-app-builder.netlify.app/privacidad/ (v0.5). Las categorías exactas del formulario de la tienda deben confirmarse con la ayuda vigente de Google Play antes de enviarlo.

## 5. Estado real
- Publicada en una tienda: **no** (sin cuentas de desarrollador de pago, por el objetivo de $0).
- Distribución actual: Expo Snack + Expo Go (`distribucion-expo-go.md`). **Aceptación del profesor: pendiente.**
## 6. Actualización de evidencias — 13 de diciembre de 2026

CocinaU v0.4.0 fue actualizada en Expo Snack y probada en dispositivos físicos iPhone y Android.

Las evidencias reales complementan las capturas provisionales del render web:

- [Despensa](../evidencias/avance-3/validacion-real/iphone/02-iphone-despensa.png)
- [Recetas generadas con IA](../evidencias/avance-3/validacion-real/iphone/03-iphone-recetas-ia.png)
- [Recetas favoritas](../evidencias/avance-3/validacion-real/iphone/04-iphone-favoritas.png)
- [Contador de consultas](../evidencias/avance-3/validacion-real/iphone/05-iphone-consultas-restantes.png)
- [Recetario sin conexión](../evidencias/avance-3/validacion-real/iphone/06-iphone-recetario-sin-conexion.png)
- [Preferencias de usuario](../evidencias/avance-3/validacion-real/iphone/07-iphone-preferencias.png)

### Distribución actual

- Aplicación: https://snack.expo.dev/@sebaszhindon/cocinau-movil
- Versión: 0.4.0.
- Tecnología: React Native + Expo SDK 58.
- Servidor: Netlify.
- Inteligencia artificial: Google Gemini.
- Costo de publicación en tiendas: USD 0, al no haberse realizado dicho envío.

La ficha cuenta con recursos gráficos, textos y propuestas de clasificación y seguridad de datos. Las capturas físicas constituyen evidencia de funcionamiento y deberán adecuarse a los requisitos de la tienda antes de una eventual publicación.

La aplicación se distribuye mediante Expo Go. No se ha enviado a producción en Google Play ni App Store. La aceptación académica de esta alternativa para el Avance 3 permanece pendiente de confirmación docente.
