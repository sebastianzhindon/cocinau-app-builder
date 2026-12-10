# Avance 2 (app móvil) — Pendientes que requieren al equipo

Lo que el agente no puede o no debe hacer: cuentas, claves, publicación, dispositivos físicos, revisión humana y decisiones. En orden de prioridad.

## Antes de la prueba cerrada (hacer primero)
- **Revisión gastronómica humana** de las 21 recetas v3.1 con la tabla (`revision-gastronomica-recetario.md` o la hoja de Claude): decisión y observaciones por receta.
- En Snack: reemplazar **solo** `App.js` (huella a53a663eda55). No tocar `config.js`.

## Cierre del 2026-12-10
- En Snack: reemplazar **solo** `App.js` (se conservan `config.js` con sus URL, `imagenes.js` y `package.json`) y comprobar en el iPhone que «02» y «03» se ven en una línea (MM-02).
- Revisión humana del recetario v3 (21 recetas; dos nuevas: «Locro de papa exprés» y «Tostadas de aguacate y tomate»).
- Completar las pruebas reales MM-00 a MM-06 y la prueba con testers, solo con resultados reales (`docs/pruebas-avance-2-movil.md`, sección B).

## Prioridad alta
0. **Importar la nueva `snack/` (5 archivos) en Snack SDK 58** siguiendo `movil/importar-en-snack.md` y anotar en la bitácora el resultado real (MM-00): si cargan la vista web y My Device, o el mensaje exacto de error.
1. **Comprobar en un iPhone real con OTRA cuenta de Expo** que el Snack del equipo se abre (MM-05). La documentación de Expo no lo aclara para Snacks. Anotar el resultado exacto en la bitácora; de eso depende qué instrucciones reciben los testers (`movil/compartir-con-testers.md`).
2. **Comprobar el SDK de Expo Go** en su iPhone: debe admitir SDK 58. Si muestra otro, avisar para ajustar `movil/` (el agente solo pudo verificarlo con fuentes no oficiales).
3. Revisar la app en el computador (`npm test` en `movil/` y `servidor/`) y en su iPhone con `npx expo start` (`movil/abrir-en-iphone.md`, camino B).
4. Hacer el commit y `git push` de la rama `avance-2` (repositorio **público**). La etiqueta `avance-1` no se toca.

## Servidor e IA (guía: `despliegue-windows-netlify.md`)
5. Crear la clave en **Google AI Studio** (mayor de 18 años) y anotar la cuota gratuita real con la fecha.
6. Crear el sitio en **Netlify Free** (base `servidor`) y configurar las variables, con límites por debajo de la cuota.
7. Poner `API_URL`, `URL_PRIVACIDAD` y `URL_FORMULARIO` en `movil/src/config.js`, ejecutar `node herramientas/preparar-snack.mjs` (requiere `npm i -D esbuild` en `movil/`), pasar las pruebas y hacer push.
8. En el Snack guardado, editar solo `config.js` con la URL del servidor (`movil/importar-en-snack.md`).
9. **M-01:** 20 consultas reales revisadas por una persona; anotar errores.
10. Probar el interruptor `IA_HABILITADA=false`.

## Revisión humana de contenido
11. Recetario (`movil/src/datos/recetario.json`, 21 recetas): cantidades, tiempos, pasos y seguridad.
12. Lista de alergias y dietas (`servidor/compartido/restricciones.js`; luego `npm run sincronizar` en `servidor/`).
13. Definir el **medio de contacto** de la política (`servidor/public/privacidad/index.html`, hoy «pendiente»).

## Prueba con testers (meta: 5)
14. Crear el formulario (preguntas en `movil/compartir-con-testers.md`).
15. Enviar el mensaje a los 5 testers y registrar solo resultados reales.
16. Pruebas en dispositivo MM-01 a MM-06 (`docs/pruebas-avance-2-movil.md`), incluidas VoiceOver/TalkBack y un Android si hay alguno disponible.

## Cierre
17. Grabar la demo de 5 minutos (`skill/app-builder/assets/plantilla-guion-demo.md`) desde el iPhone.
18. Completar en la bitácora responsables y tiempos («no registrado» si no se midieron).
19. Crear la etiqueta `avance-2` cuando todo esté aprobado.

## Fuera del Avance 2
- Visión comercial (`modelo-comercial.md`): solo hipótesis; no implementar.
- Entrevistas de validación pendientes desde el Avance 1.
