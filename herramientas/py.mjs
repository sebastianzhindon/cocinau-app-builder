// Ejecuta un script de Python con el intérprete disponible (python3, python o py).
// Permite usar los mismos scripts npm en Windows, macOS y Linux.
import { spawnSync } from 'node:child_process'

const args = process.argv.slice(2)
for (const cmd of ['python3', 'python', 'py']) {
  const prueba = spawnSync(cmd, ['--version'], { stdio: 'ignore', shell: process.platform === 'win32' })
  if (prueba.status === 0) {
    const r = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' })
    process.exit(r.status ?? 1)
  }
}
console.error('No se encontró Python (python3, python o py). Instálalo desde https://www.python.org/ y vuelve a intentar.')
process.exit(127)
