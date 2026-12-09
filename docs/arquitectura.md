# CocinaU — Arquitectura

## 1. Plataforma: PWA frente a app nativa
| Criterio | Web/PWA | Android nativa |
|---|---|---|
| Instalación | Se abre con un enlace y es instalable | Requiere APK o Google Play |
| Exigencia de la materia | Vercel o Netlify aceptados | No obligatoria |
| Permisos necesarios | Ninguno especial | Ninguno especial |
| Sin conexión | Service worker y almacenamiento local | Nativo |
| Plazo y costo | Un solo código; objetivo de 0 USD | Más trabajo; publicar en Play implica una cuenta de desarrollador de pago (no necesaria para la materia) |

**Decisión:** PWA. Es la opción mínima suficiente: cumple los requisitos de la materia, funciona en Android e iOS y no tiene costo.

## 2. Stack propuesto
| Capa | Elección | Motivo | Alternativa |
|---|---|---|---|
| Interfaz | React + Vite | Rápida de desarrollar, conocida, buena compatibilidad con PWA | Vue + Vite |
| PWA | vite-plugin-pwa | Genera el manifiesto y el service worker | Workbox manual |
| Persistencia | `localStorage` con un módulo envoltorio | Pocos datos (< 1 MB); sin cuentas | IndexedDB, si crecen los datos |
| Servidor | Función serverless `/api/sugerir` en Vercel | Gratis, protege la clave de la API y se despliega con el front | Netlify Functions |
| IA | Google Gemini API, nivel gratuito, modelo Flash | Nivel gratuito, permite respuestas JSON estructuradas, buen español | Groq, nivel gratuito (sin tarjeta; responde 429 al pasar el límite) |
| Pruebas | Vitest + Testing Library; Playwright para el flujo principal | Integración natural con Vite | Pruebas manuales documentadas |

> El modelo concreto y los límites del nivel gratuito se verificarán en la consola del proveedor al iniciar la construcción, porque cambian con frecuencia. **Nota de privacidad:** en el nivel gratuito de Gemini, Google puede usar los datos enviados para mejorar sus productos; por eso solo se envían ingredientes y preferencias (RNF-01).

## 3. Diagrama de componentes
```
┌──────────────── Celular del estudiante (PWA) ─────────────────┐
│  Pantallas: Despensa · Preferencias · Sugerencias · Detalle   │
│             Favoritas · Ajustes                               │
│  Módulos:  almacen (localStorage) · antirrebote/cuota diaria  │
│            catalogo.json (respaldo sin conexión)              │
└───────────────┬───────────────────────────────────────────────┘
                │ POST /api/sugerir  { ingredientes, preferencias }
                ▼  (límite de confianza: el cliente NO ve la clave)
┌──────────── Función serverless (Vercel) ──────────────────────┐
│ 1. Validar entrada (esquema, tamaños)  2. Límite por IP       │
│ 3. Construir prompt  4. Llamar a la IA con GEMINI_API_KEY     │
│ 5. Validar el JSON de salida  6. Filtrar alérgenos/dieta      │
│ 7. Responder 3 recetas o un error tipado                      │
└───────────────┬───────────────────────────────────────────────┘
                ▼
        API de IA generativa (nivel gratuito)
```

## 4. Modelo de datos (almacenamiento local)
| Entidad | Campos | Notas |
|---|---|---|
| `Ingrediente` | `id`, `nombre` (normalizado: minúsculas, sin espacios extra), `agregadoEn` | Clave `cocinau.despensa` (lista) |
| `Preferencias` | `tiempoMax` (15/30/45), `dificultad` (facil/media), `presupuestoExtra` (0/3/5), `utensilios[]`, `dieta[]`, `alergias[]` | Clave `cocinau.preferencias` (objeto único) |
| `Receta` | `id`, `titulo`, `tiempoMin`, `dificultad`, `costoExtra`, `porciones` (1), `ingredientes[{nombre, cantidad, loTengo}]`, `utensilios[]`, `pasos[]`, `advertencias[]`, `origen` (ia/catalogo), `creadaEn` | Las sugerencias se guardan solo en memoria |
| `Favorita` | `Receta` + `guardadaEn` | Clave `cocinau.favoritas` (1 → N recetas) |
| `RegistroCocinado` | `recetaId`, `fecha`, `util` (bool) | Clave `cocinau.registros` |
| `Uso` | `fecha`, `solicitudesHoy`, `ultimaSolicitud` | Clave `cocinau.uso` (cuota del cliente) |

Todas las claves llevan un campo `version` para migraciones futuras.

## 4 bis. Flujo de datos y privacidad
| Dato | Dónde vive | ¿Sale del celular? |
|---|---|---|
| Despensa (ingredientes) | `localStorage` | Sí: se envía a `/api/sugerir` y al proveedor de IA solo al pulsar *¿Qué cocino?* |
| Preferencias (tiempo, dificultad, presupuesto, utensilios, dieta, alergias) | `localStorage` | Sí: igual que la despensa, para filtrar las recetas |
| Favoritas, recetas cocinadas, contador de uso | `localStorage` | No |
| Nombre, correo, ubicación, identificadores del dispositivo | No se piden | No |
| Dirección IP | La ve la plataforma de hosting en cada petición | La función la usa en memoria para el límite de solicitudes y no la guarda |

Las alergias son datos relacionados con la salud: se envían sin ningún dato que identifique a la persona, solo para filtrar las recetas, y la app lo explica en *Ajustes*.

## 5. Contrato de `/api/sugerir`
**Solicitud**
```json
{ "ingredientes": ["arroz", "huevo", "cebolla"],
  "preferencias": { "tiempoMax": 30, "dificultad": "facil", "presupuestoExtra": 0,
                    "utensilios": ["olla", "sarten"], "dieta": [], "alergias": ["mani"] } }
```
Validación: de 2 a 50 ingredientes de hasta 40 caracteres; los valores enumerados deben ser permitidos; se rechaza el texto con instrucciones ajenas (mitigación básica de inyección de prompt: los ingredientes se envían como datos dentro del prompt, nunca como instrucciones).

**Respuesta 200:** `{ "recetas": [Receta, Receta, Receta], "origen": "ia" }`
**Errores:** `400 ENTRADA_INVALIDA` · `429 CUOTA_AGOTADA` · `502 IA_NO_DISPONIBLE` · `504 TIEMPO_AGOTADO`. Ante cualquiera de ellos, el cliente muestra el catálogo de respaldo (HU-08).

## 6. Límites del sistema inteligente
- La IA **propone**; el servidor **valida**: esquema JSON, tiempo ≤ máximo, utensilios permitidos y que no aparezcan nombrados los alérgenos declarados (con sinónimos y derivados de una lista de control) ni ingredientes que contradigan la dieta. Es un control preventivo, **no una garantía**: no detecta trazas ni ingredientes compuestos que el modelo no nombre. Detalle en `seguridad-privacidad.md`.
- No da consejos médicos ni nutricionales ni indica calorías.
- Las recetas siempre llevan la etiqueta de IA y advertencias de cocción.
- Si se descarta todo lo que devolvió la IA, se usa el respaldo.

## 7. Seguridad y costos
- Secretos: `GEMINI_API_KEY` solo en las variables de entorno de Vercel; `.env.example` sin valores; `.env` incluido en `.gitignore`.
- Consumo: antirrebote de 10 s y 20 solicitudes por día en el cliente, más un límite básico por IP en la función (mejor esfuerzo, sin base de datos).
- Costo: **objetivo de 0 USD** de gasto adicional (plan gratuito de Vercel y nivel gratuito de la IA). **Pendiente de verificar antes del Avance 2:** condiciones vigentes, cuotas, uso comercial o académico permitido y comportamiento al agotar la cuota de cada servicio. No se registrará tarjeta de crédito. Si se agota la cuota, se usa el recetario de respaldo.

## 8. Despliegue (adelanto de la etapa 6)
Repositorio de GitHub → despliegue automático en Vercel con cada push a `main`. Las etiquetas `avance-1`, `avance-2`, etc. marcan las versiones entregadas.
