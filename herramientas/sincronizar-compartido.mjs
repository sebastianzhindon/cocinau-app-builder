// Copia la lógica compartida (fuente: servidor/compartido) a la app móvil (movil/src/compartido).
// La app móvil necesita su propia copia porque Expo Snack solo ve los archivos del proyecto móvil.
// Una prueba (servidor/pruebas/sincronia.test.js) falla si las dos copias difieren.
import { cpSync, readdirSync, rmSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const origen = join(raiz, 'servidor', 'compartido')
const destino = join(raiz, 'movil', 'src', 'compartido')
rmSync(destino, { recursive: true, force: true })
mkdirSync(destino, { recursive: true })
for (const f of readdirSync(origen)) cpSync(join(origen, f), join(destino, f))
console.log(`Copiados ${readdirSync(origen).length} archivos: servidor/compartido → movil/src/compartido`)
