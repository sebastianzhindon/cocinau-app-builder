# Instrucciones de actualización — Avance 3 (v0.4.0)

## 1. GitHub (rama `avance-3`)
**No** tocar `main` ni `avance-2`, ni las etiquetas `avance-1` y `avance-2`. **No** crear todavía la etiqueta `avance-3`.

**Opción A — Git en la computadora (recomendada)**
1. `git checkout avance-3` y `git pull` (debe estar en d8b5d6c).
2. Descomprimir `cocinau-avance-3-v0.4.0.zip` en otra carpeta y copiar su contenido encima del repositorio (reemplazar). No se elimina ningún archivo: la lista solo tiene cambios **M** y **A**.
3. `git status` debe coincidir con `ARCHIVOS-MODIFICADOS.txt` (122 archivos; `servidor/` sin cambios).
4. Ejecutar `cd movil && npm test` (55/55) antes del commit.
5. `git add -A && git commit -m "Avance 3: CocinaU v0.4.0, skill app-builder v2.0, documentos"` y `git push origin avance-3`.

**Opción B — Navegador**
1. En GitHub, cambiar a la rama `avance-3`.
2. *Add file → Upload files*, arrastrando las carpetas en lotes de hasta 100 archivos: primero `movil/`, `snack/`, `herramientas/` y la raíz (`README.md`, `CHANGELOG.md`), luego `skill/` y por último `docs/`.
3. Confirmar cada lote en la rama `avance-3` (no en `main`).

## 2. Expo Snack (https://snack.expo.dev/@sebaszhindon/cocinau-movil)
1. Abrir el Snack con la sesión del equipo.
2. `App.js`: seleccionar todo (Ctrl/Cmd + A), borrar y pegar **una sola vez** el `App.js` de la carpeta `expo-snack-v0.4.0`. La última línea debe ser `// ── FIN de App.js de CocinaU (huella d7e6fe780dbc)…`. Si aparece algo después de esa línea, se pegó dos veces.
3. `config.js`: cambiar **solo** `VERSION_APP = '0.3.0'` por `'0.4.0'`. Las URL no cambian.
4. `imagenes.js` y `package.json`: **no tocar**.
5. Guardar (*Save*), abrir en Expo Go y comprobar que **Ajustes** dice v0.4.0.

## 3. Netlify
No hace falta desplegar. Solo comprobar en *Site configuration → Environment variables* que `VERSION_MINIMA_APP` no exista o sea ≤ `0.4.0`. No cambiar `GEMINI_API_KEY` ni ninguna cuota.

## 4. Skill en Claude (opcional)
Seguir `skill/app-builder/INSTALAR.md` con `app-builder-v2.0.zip`. Si ya está la v1.x, reemplazarla.
