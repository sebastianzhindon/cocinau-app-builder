// Genera snack/: versión de CocinaU OPTIMIZADA para Expo Snack SDK 58 (no es una copia de movil/).
//
// Por qué así (errores reales encontrados por el equipo al importar 33 archivos en Snack):
//  · react-native-svg 15.16.x, react-native-screens y @expo/metro-runtime no se resolvían → movil/ ya no los usa
//    (imágenes PNG embebidas y navegación propia) y snack/ solo declara dependencias que Snack sabe resolver.
//  · Importar decenas de archivos a mano creaba duplicados → snack/ tiene 5 archivos:
//      App.js       todo el código de la app en un solo módulo (generado con esbuild desde movil/, JSX intacto)
//      config.js    lo único que el equipo edita (URL pública del servidor, privacidad, formulario)
//      imagenes.js  ilustraciones, íconos y logotipo en PNG base64 (generado por herramientas/imagenes/generar.py)
//      package.json dependencias con las versiones del SDK 58 de Snack (snack-content: expo ~58.0.26, react-native 0.88.1)
//      README.md
// Uso: node herramientas/preparar-snack.mjs   (requiere esbuild: `npm i -D esbuild` en movil/ o ESBUILD_PATH)
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const movil = join(raiz, 'movil')
const snack = join(raiz, 'snack')

async function cargarEsbuild() {
  const candidatos = [process.env.ESBUILD_PATH, '/opt/npm-tools/node_modules/esbuild']
  try {
    return createRequire(join(movil, 'package.json'))('esbuild')
  } catch {}
  for (const c of candidatos.filter(Boolean)) {
    try {
      return await import(pathToFileURL(join(c, 'lib', 'main.js')).href)
    } catch {}
  }
  throw new Error('No se encontró esbuild. Ejecuta `npm i -D esbuild` dentro de movil/ o define ESBUILD_PATH.')
}

// Dependencias que el código importa y que Snack (SDK 58) resuelve. Versiones: las del expo 58.0.26 que usa Snack
// (snack-content y bundledNativeModules.json de expo@58.0.26, verificados el 2026-12-10).
// expo-font, safe-area-context y async-storage están precargados en Snack ("bundledModules").
export const DEPENDENCIAS_SNACK = {
  expo: '~58.0.26',
  react: '19.3.0',
  'react-native': '0.88.1',
  'expo-font': '~58.0.12',
  'expo-haptics': '~58.0.8',
  'react-native-safe-area-context': '~5.11.1',
  '@react-native-async-storage/async-storage': '2.2.0',
  '@react-native-community/netinfo': '12.0.1',
  '@expo-google-fonts/fraunces': '^0.4.2',
  '@expo-google-fonts/manrope': '^0.4.3',
}
const EXTERNOS = Object.keys(DEPENDENCIAS_SNACK)

// config.js e imagenes.js quedan como archivos aparte, importados con ruta relativa.
const separarArchivos = {
  name: 'separar-archivos',
  setup(b) {
    b.onResolve({ filter: /(^|\/)(config|imagenes)\.js$/ }, (args) => {
      const nombre = args.path.endsWith('config.js') ? 'config.js' : 'imagenes.js'
      const esPropio = args.resolveDir.startsWith(join(movil, 'src'))
      return esPropio ? { path: `./${nombre}`, external: true } : undefined
    })
  },
}

export async function construirSnack() {
  const esbuild = await cargarEsbuild()
  const r = await esbuild.build({
    entryPoints: [join(movil, 'App.js')],
    absWorkingDir: movil,
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'neutral',
    jsx: 'preserve',
    loader: { '.js': 'jsx' },
    external: EXTERNOS.flatMap((d) => [d, `${d}/*`]),
    plugins: [separarArchivos],
    legalComments: 'none',
    charset: 'utf8',
    logLevel: 'error',
  })
  // Imports al principio del archivo (esbuild los deja junto a cada módulo original; es ESM válido, pero así se lee mejor).
  const lineas = r.outputFiles[0].text.split('\n')
  const esImport = (l) => /^import .+ from ".+";$/.test(l)
  const codigo = [...lineas.filter(esImport), '', ...lineas.filter((l) => !esImport(l))].join('\n')
  const huella = createHash('sha256').update(codigo).digest('hex').slice(0, 12)
  const cabecera = `// CocinaU · Menos vueltas. Más sabor. — versión para Expo Snack (SDK 58).
// GENERADO con \`node herramientas/preparar-snack.mjs\` a partir de movil/ (fuente de verdad, con pruebas).
// No edites este archivo en Snack: cambia movil/ y vuelve a generar. Para conectar el servidor edita config.js.
// Huella: ${huella} · Sin claves de API.
`
  // Un mismo nombre importado dos veces rompe Snack («Identifier … has already been declared», E-A2V-03).
  const nombres = lineas.filter(esImport).flatMap((l) => [...l.matchAll(/(?:\bas\s+|[{,]\s*)(\w+)(?=\s*[,}])/g)].map((m) => m[1]))
  const repetidos = nombres.filter((n, i) => nombres.indexOf(n) !== i)
  if (repetidos.length) throw new Error(`Importaciones duplicadas en App.js: ${repetidos.join(', ')}`)
  // Marca final: si al pegar en Snack aparece código después de ella, el archivo se pegó dos veces.
  const pie = `\n// ── FIN de App.js de CocinaU (huella ${huella}). No debe haber nada después de esta línea. ──\n`
  return { app: cabecera + codigo.replace(/\s*$/, '') + pie, huella }
}

async function main() {
  const { app, huella } = await construirSnack()
  rmSync(snack, { recursive: true, force: true })
  mkdirSync(snack)
  writeFileSync(join(snack, 'App.js'), app)
  copyFileSync(join(movil, 'src', 'config.js'), join(snack, 'config.js'))
  copyFileSync(join(movil, 'src', 'componentes', 'imagenes.js'), join(snack, 'imagenes.js'))
  const pkg = JSON.parse(readFileSync(join(movil, 'package.json'), 'utf8'))
  writeFileSync(join(snack, 'package.json'), JSON.stringify({ dependencies: DEPENDENCIAS_SNACK }, null, 2) + '\n')
  writeFileSync(
    join(snack, 'README.md'),
    `# CocinaU para Expo Snack (SDK 58)\n\nVersión ${pkg.version} · huella ${huella}. Generada desde \`movil/\`; no la edites a mano salvo \`config.js\`.\n\n` +
      `Archivos: \`App.js\` (app completa), \`config.js\` (URL del servidor), \`imagenes.js\` (ilustraciones), \`package.json\`.\n` +
      `Cómo importarla sin duplicados: \`docs/avance-2/movil/importar-en-snack.md\`.\n`
  )
  console.log(`snack/ listo (huella ${huella}): App.js ${Math.round(app.length / 1024)} KB, config.js, imagenes.js, package.json, README.md`)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main()
