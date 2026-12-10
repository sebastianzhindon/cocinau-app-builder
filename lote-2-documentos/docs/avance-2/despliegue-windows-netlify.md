# CocinaU (app móvil) — GitHub, Netlify y Snack desde Windows

Guía paso a paso para el equipo, en **PowerShell** (Windows 10/11). Los pasos de los paneles de Netlify, Google AI Studio y Expo describen sus pantallas al 10 de diciembre de 2026; si un botón cambió de nombre, busquen la opción equivalente. Los comandos se verificaron en Linux, no en una máquina Windows.

> Nunca peguen la clave de Gemini en el chat, en `movil/`, en `snack/`, en Expo Snack ni en un archivo que se suba a GitHub. **Solo va en el panel de Netlify.**

## 0. Programas necesarios (una vez)
| Programa | Para qué | Comprobar |
|---|---|---|
| Git for Windows | Subir el código | `git --version` |
| Node.js LTS 22 | Instalar y probar | `node -v` (≥ 20) |
| Python 3 («Add python.exe to PATH») | Script de secretos del skill | `py --version` |
| Expo Go en el iPhone (App Store) | Abrir la app | Ver `movil/abrir-en-iphone.md` |

## 1. Llevar el ZIP al repositorio (rama `avance-2`)
```powershell
cd C:\proyectos
git clone https://github.com/sebastianzhindon/cocinau-app-builder.git
cd cocinau-app-builder
git switch -c avance-2
robocopy "C:\Users\<usuario>\Downloads\cocinau-a2" . /E /XD .git node_modules dist .expo
# robocopy devuelve 1 cuando copió archivos: es correcto.
git status        # NO debe aparecer ningún .env
git add -A
git commit -m "Avance 2: app móvil CocinaU (React Native/Expo) y skill app-builder v1.2"
git push -u origin avance-2
```
La etiqueta `avance-1` no cambia. El repositorio debe seguir siendo **público** para que Snack lo importe.

## 2. Probar en su computador
```powershell
cd servidor ; npm ci ; npm test ; cd ..          # 42 pruebas del servidor
cd movil ; npm ci ; npm test                      # 27 pruebas de la app móvil
npx expo start                                    # QR para Expo Go (misma red Wi-Fi y misma cuenta)
```

## 3. Crear la clave de Gemini (integrante mayor de 18 años)
1. **Google AI Studio** (aistudio.google.com) → **Get API key → Create API key**. Guárdenla temporalmente en un lugar seguro.
2. Revisen los **límites** del modelo `gemini-3.1-flash-lite` (solicitudes por minuto y por día del plan gratuito) y anótenlos con la fecha en la bitácora.
3. No activen la facturación (objetivo: 0 USD).

## 4. Crear el sitio en Netlify (servidor HTTPS)
1. **app.netlify.com** → regístrense con GitHub (plan **Free**, sin tarjeta).
2. **Add new project → Import an existing project → GitHub** → repositorio `cocinau-app-builder`, rama `avance-2` (o `main` tras fusionar).
3. Netlify lee `netlify.toml` de la raíz: **Base directory `servidor`**, publish `public`, funciones en `servidor/netlify/functions`. No cambien esos campos.
4. Configuren las variables (sección 5) y pulsen **Deploy**.

## 5. Variables de entorno en Netlify
**Project configuration → Environment variables → Add a variable** (alcance **Functions**).

| Variable | Valor recomendado | Nota |
|---|---|---|
| `GEMINI_API_KEY` | su clave | Marquen «secreto» si aparece |
| `GEMINI_MODEL` | `gemini-3.1-flash-lite` | Cámbienlo si AI Studio no lo ofrece |
| `IA_MODO` | `real` | `simulado` = recetas de ejemplo del servidor |
| `IA_HABILITADA` | `true` | `false` pausa la IA |
| `IA_TIMEOUT_MS` | `20000` | La app espera 25 s; máximo de Netlify 60 s |
| `LIMITE_GLOBAL_DIA` | ≤ 80 % de la cuota diaria (por defecto 200) | |
| `LIMITE_GLOBAL_POR_MINUTO` | por debajo de la cuota por minuto (por defecto 8) | |
| `LIMITE_IP_POR_MINUTO` / `LIMITE_IP_POR_DIA` | `5` / `40` | Varios testers en la misma red Wi-Fi comparten IP |
| `CONTADOR_ESTRICTO` | `true` | |
| `VERSION_MINIMA_APP` | `0.3.0` | Súbanla para obligar a actualizar copias antiguas |
| `ORIGENES_PERMITIDOS` | vacío, o el origen de la vista web de Snack | Solo afecta a navegadores; la app en Expo Go no envía origen. Si la vista web de Snack muestra un error de CORS, copien el origen que indique la consola del navegador y agréguenlo aquí (separados por comas) |

Tras cambiar variables: **Deploys → Trigger deploy → Deploy site**.

## 6. Conectar la app al servidor
1. Abran `movil/src/config.js` y completen (sin claves, solo direcciones públicas):
```js
export const API_URL = 'https://<su-sitio>.netlify.app/api/sugerir'
export const URL_PRIVACIDAD = 'https://<su-sitio>.netlify.app/privacidad/'
export const URL_FORMULARIO = '<enlace del formulario de testers>'
```
2. Regeneren la carpeta de Snack y comprueben:
```powershell
node herramientas\preparar-snack.mjs
cd servidor ; npm test ; npm run check:secrets ; cd ..
git add -A ; git commit -m "Conectar app móvil al servidor" ; git push
```
3. En snack.expo.dev vuelvan a importar `.../tree/avance-2/snack` (o editen `config.js` en su Snack y guarden).

## 7. Verificar
1. `https://<su-sitio>.netlify.app/` (inicio) y `/privacidad/` (política v0.4).
2. Prueba rápida desde PowerShell (debe responder JSON, no la clave):
```powershell
$h = @{ "x-cocinau-cliente" = "movil/0.3.0"; "content-type" = "application/json" }
$b = '{"ingredientes":["arroz","huevo","cebolla"],"preferencias":{"tiempoMax":30,"dificultad":"facil","presupuestoExtra":0,"utensilios":["sarten"]}}'
Invoke-RestMethod -Method Post -Uri https://<su-sitio>.netlify.app/api/sugerir -Headers $h -Body $b
```
3. En el iPhone, *Ajustes* de CocinaU debe decir que usa el servidor, y las recetas «Generadas con IA».
4. Si aparece el recetario con un mensaje, revisen **Logs → Functions → sugerir** (`ia_error:...`, `contador_global_no_disponible`; con un 400 del proveedor prueben `GEMINI_FORMATO=legacy`).

## 8. Pausar la IA
`IA_HABILITADA=false` → **Trigger deploy**. La app muestra «La generación con IA está pausada» y usa el recetario.

## 9. Etiqueta `avance-2` (solo cuando el equipo lo apruebe)
```powershell
git switch main ; git pull ; git tag avance-2 ; git push origin avance-2
```
