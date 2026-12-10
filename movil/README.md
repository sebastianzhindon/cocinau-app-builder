# CocinaU — app móvil (React Native + Expo SDK 58)

App nativa para iPhone y Android que se abre con **Expo Go**. Sin cuentas: todo se guarda en el teléfono (AsyncStorage).

## Ejecutar
```bash
npm ci
npm test            # 39 pruebas (jest-expo + Testing Library)
npm run test:snack  # 21 pruebas de interfaz sobre ../snack/App.js
npx expo start      # escanea el QR con la cámara del iPhone (misma red y misma cuenta en Expo Go y en `npx expo login`)
```

## Configuración (`src/config.js`)
- `API_URL` vacía → **modo demostración** local (recetas de ejemplo identificadas, no IA).
- `API_URL = 'https://<sitio>.netlify.app/api/sugerir'` → IA real a través del servidor (`../servidor`). **Nunca** pongas aquí la clave de Gemini.
- Tras cambiar algo en `src/` o `App.js`, regenera la versión para Snack: `npm i -D esbuild` (una vez) y `node ../herramientas/preparar-snack.mjs`. Comprueba con `npm run test:snack`.
- Sin dependencias que Snack no resuelve: no uses react-native-svg, react-navigation ni react-native-screens. Las imágenes se regeneran con `python ../herramientas/imagenes/generar.py` desde `../herramientas/imagenes/fuente-svg/`.

## Estructura
`App.js` (fuentes, áreas seguras, proveedores) · `src/navegacion.js` (pila + pestañas) · `src/pantallas/` (Despensa, Preferencias, Recetas, Detalle, Favoritas, Ajustes) · `src/componentes/` (tipografía, botones, avisos, 13 ilustraciones SVG, marca) · `src/lib/` (almacén, estado, cliente de IA, recetario, demostración) · `src/compartido/` (copia de `../servidor/compartido`, no editar aquí: `npm run sincronizar` en `servidor/`).

Guías: `../docs/avance-2/movil/abrir-en-iphone.md` y `compartir-con-testers.md`.
