# Importar CocinaU en Expo Snack (SDK 58) sin duplicados

La carpeta `snack/` (también en el ZIP `CocinaU-snack-sdk58.zip`) es una versión **preparada para Snack**, no una copia del proyecto: tiene **solo 5 archivos**.

| Archivo | Qué es | ¿Se edita? |
|---|---|---|
| `App.js` | La app completa en un solo archivo, generada desde `movil/` | No |
| `config.js` | URL pública del servidor, de la política y del formulario | **Sí**, cuando desplieguen Netlify |
| `imagenes.js` | Ilustraciones, íconos y logotipo (PNG en base64, ~530 KB) | No |
| `package.json` | 10 dependencias con las versiones de Snack SDK 58 | No |
| `README.md` | Nota informativa | No |

> **Estado de verificación:** el agente **no pudo abrir Snack ni Expo Go**. Comprobó lo siguiente en su entorno: las pruebas de interfaz pasan sobre `snack/App.js` (13/13), el contenido funciona con Metro en la vista web y las versiones coinciden con las que publica el propio Snack para SDK 58. Los nombres de los botones de Snack que aparecen abajo pueden variar: si algo no coincide, anoten el texto real en la bitácora.

## Opción 1 — Desde GitHub (recomendada: Snack copia los archivos exactos)
1. Suban el proyecto a GitHub en un repositorio **público** (ver `despliegue-windows-netlify.md`, paso 1).
2. En **snack.expo.dev**, con la sesión de `sebaszhindon` iniciada, busquen la opción **Import git repository**.
3. Peguen esta dirección: `https://github.com/sebastianzhindon/cocinau-app-builder/tree/avance-2/snack`
4. Comprueben que el selector de SDK (abajo) diga **58.0.0**.
5. Comprueben que la lista de archivos tenga **solo** `App.js`, `config.js`, `imagenes.js`, `package.json` y `README.md`.
6. Guarden (**Save**) con el nombre `CocinaU`.

## Opción 2 — A mano, sin GitHub (4 archivos)
Partan de un **Snack nuevo y vacío**, no del que tiene los 33 archivos anteriores (en ese, borren todo antes de seguir).
1. En snack.expo.dev creen un Snack nuevo y pongan el SDK en **58.0.0**.
2. **Borren** los archivos de ejemplo que Snack crea: la carpeta `components/` (`AssetExample.js`) y la carpeta `assets/` (`snack-icon.png`). Si hay un `README.md`, pueden dejarlo.
3. **`App.js`:** ábranlo en Snack, seleccionen todo su contenido y bórrenlo. Abran `snack/App.js` del ZIP en el Bloc de notas, copien todo y péguenlo.
4. **`package.json`:** hagan lo mismo: reemplacen **todo** su contenido por el de `snack/package.json`.
5. **`config.js` e `imagenes.js`:** creen cada archivo en la **raíz**, con el botón de archivo nuevo de la lista de archivos y con ese nombre exacto (sin carpetas). Peguen su contenido. `imagenes.js` es grande: esperen a que termine de pegarse. Si prefieren, arrastren solo estos dos archivos a la lista de archivos de Snack.
6. Revisen que no haya duplicados (`App (1).js`, `imagenes 2.js`, una carpeta `src/`, etc.). Si aparece alguno, **bórrenlo**. Deben quedar solo los 4 o 5 archivos de la tabla.
7. Guarden (**Save**).

**No suban la carpeta `movil/` ni `src/`**: la versión anterior de 33 archivos ya no se usa en Snack.

## Comprobar que carga
1. En el panel derecho, elijan **Web**. Debe aparecer la pantalla «¿Qué hay en tu cocina hoy?». La vista web no es la app nativa: sirve como primera comprobación.
2. Elijan **My Device** y escaneen el QR con la cámara del iPhone. Se abre en Expo Go, que necesita tener SDK 58.
3. Si Snack muestra un aviso de dependencias, anoten el texto exacto y el paquete. Solo si Snack ofrece corregir la versión automáticamente para SDK 58, acepten. No añadan `react-native-svg`, `react-native-screens`, `@react-navigation/*` ni `@expo/metro-runtime`: la app ya no los necesita.

## Qué cambió frente a la importación anterior (y por qué)
| Error que encontraron | Causa probable | Solución en esta versión |
|---|---|---|
| Fuentes por subruta (`@expo-google-fonts/fraunces/600SemiBold`) no se resolvían | Snack no resuelve esas subrutas | Importación desde el paquete principal (como hicieron ustedes) |
| `react-native-svg` 15.16.0 / 15.16.1 no se resolvía | La versión coincide con la del SDK de Snack, pero Snack no logró empaquetarla. La causa exacta no se pudo verificar | Se eliminó la dependencia. Las 13 ilustraciones, los 15 íconos, el logotipo y la sartén se generaron como PNG desde los dibujos originales y van dentro de `imagenes.js` |
| `react-native-screens` no se resolvía | Lo exigía React Navigation | Navegación propia: 4 pestañas, pantallas que entran desde abajo o la derecha, gesto para volver y botón «atrás» de Android, todo sin dependencias |
| `@expo/metro-runtime` no se resolvía | Solo sirve para la web en local, y Snack ya trae su propia web | Eliminado de Snack |
| Archivos duplicados | Importación manual de 33 archivos en carpetas | 5 archivos en la raíz |
| Versiones distintas del SDK | `expo ^58.1.2` / `react-native 0.88.2` frente a lo que usa Snack (`expo ~58.0.26`, `react-native 0.88.1`) | `package.json` con las versiones que publica Snack para SDK 58 |

## Conectar la IA real (después de desplegar Netlify)
En Snack, editen **solo** `config.js`: `API_URL = 'https://<su-sitio>.netlify.app/api/sugerir'` y `URL_PRIVACIDAD`. Luego guarden. Hagan el mismo cambio en `movil/src/config.js` para que el repositorio quede igual.

## Actualizar un Snack que ya funciona (cierre del 2026-12-10)
En este cierre solo cambia **`App.js`**. **No reemplacen `config.js`**: el de su Snack guarda las URL del servidor y de la política de privacidad. Tampoco cambian `imagenes.js` ni `package.json`.
1. Abran su Snack en snack.expo.dev con la cuenta del equipo y comprueben que el SDK sea **58.0.0**.
2. Abran `App.js`, seleccionen todo el texto (Ctrl+A) y bórrenlo.
3. Abran el nuevo `App.js` del ZIP en el Bloc de notas, cópienlo todo y péguenlo en Snack.
4. Comprueben que la primera línea diga `// CocinaU · Menos vueltas. Más sabor.` y que la línea «Huella» coincida con la de `snack/README.md`.
5. Guarden con **Save** y prueben en el iPhone con **My Device**.
