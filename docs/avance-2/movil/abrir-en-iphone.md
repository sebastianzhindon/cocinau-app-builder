# Abrir CocinaU en tu iPhone

Para el equipo (Sebastián o Francisco). Hay dos caminos; **empieza por el A**. Los nombres de botones describen las pantallas de Expo al 10 de diciembre de 2026; si alguno cambió, busca la opción equivalente.

> CocinaU usa **Expo SDK 58**. Expo Go de la App Store solo abre proyectos de su mismo SDK. Si al abrir aparece «Project is incompatible with this version of Expo Go», avísanos el SDK que muestra Expo Go en su pantalla de inicio o ajustes.

## Antes de empezar (una vez)
1. Crea una cuenta gratuita en **expo.dev** (será la cuenta «dueña» del proyecto).
2. En el iPhone, instala **Expo Go** desde la App Store, ábrelo y toca el ícono de cuenta (arriba a la derecha) → **inicia sesión con esa misma cuenta**.
3. Sube el repositorio a GitHub con la carpeta `snack/` (ver `docs/avance-2/despliegue-windows-netlify.md`, paso 1). El repositorio debe ser **público** para que Snack lo importe.

## Camino A — Expo Snack (sin computador encendido después)
1. Importen la carpeta `snack/` (5 archivos) siguiendo **`importar-en-snack.md`**: desde GitHub o a mano, sin duplicados.
2. En el panel de vista previa de Snack elijan **My Device** (Mi dispositivo): aparece un **código QR**.
3. En el iPhone, abran la **Cámara**, apunten al QR y toquen el aviso para abrir en **Expo Go**. También pueden abrir Expo Go con la cuenta `sebaszhindon`: el Snack aparece en su lista de proyectos.
4. Debe abrirse CocinaU con la pantalla «¿Qué hay en tu cocina hoy?».

## Camino B — Desde el computador con Expo CLI (respaldo)
Requiere el computador y el iPhone en la **misma red Wi-Fi**. En PowerShell:
```powershell
cd C:\proyectos\cocinau-app-builder\movil
npm ci
npx expo login          # misma cuenta que Expo Go
npx expo start
```
Escanea el QR de la terminal con la Cámara del iPhone. En un iPhone físico, Expo Go exige **la misma cuenta en Expo Go y en Expo CLI**. Si la red no permite la conexión, prueba `npx expo start --tunnel` (puede pedir instalar un complemento gratuito).

## Qué verás según la configuración
| Situación | Lo que muestra CocinaU |
|---|---|
| `API_URL` vacía en `movil/src/config.js` (estado actual) | **«Modo demostración»**: recetas de ejemplo creadas en el teléfono, **no** por IA, y el recetario |
| Servidor en Netlify desplegado y `API_URL` configurada | «Generadas con IA» cuando responde Gemini; recetario con el motivo si la IA está pausada, sin cuota o sin conexión |

Para pasar a la IA real: despliega el servidor, copia su URL en `movil/src/config.js` (`API_URL = 'https://TU-SITIO.netlify.app/api/sugerir'` y `URL_PRIVACIDAD`), y edita también `config.js` en su Snack (es el único archivo que se toca allí).

## Si algo falla
| Mensaje o síntoma | Qué hacer |
|---|---|
| «You need to be signed in…» o pide la misma cuenta | Inicia sesión en Expo Go con la cuenta dueña del Snack (o la misma que en `npx expo login`) |
| «Project is incompatible with this version of Expo Go» | Anota el SDK que muestra Expo Go y avisa al equipo para ajustar el proyecto |
| Snack no importa el repositorio | Comprueba que el repo es público y que la URL termina en `/snack` |
| Se queda cargando | Cierra y abre Expo Go; revisa la conexión; prueba el Camino B |
