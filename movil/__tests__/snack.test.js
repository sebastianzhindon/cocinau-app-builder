// TM-24 · Integridad del archivo único de Expo Snack (prevención de E-A2V-03: código duplicado al pegar).
const fs = require('fs')
const path = require('path')
const leer = (...r) => fs.readFileSync(path.join(__dirname, '..', '..', ...r), 'utf8')

describe('TM-24 · snack/App.js listo para pegar en Expo Snack', () => {
  const app = leer('snack', 'App.js')
  it('ningún nombre importado se declara dos veces', () => {
    const imports = app.split('\n').filter((l) => /^import .+ from ".+";$/.test(l))
    const nombres = imports.flatMap((l) => [...l.matchAll(/(?:\bas\s+|[{,]\s*)(\w+)(?=\s*[,}])/g)].map((m) => m[1]))
    expect(nombres.filter((n, i) => nombres.indexOf(n) !== i)).toEqual([])
    expect(imports.length).toBeGreaterThan(10)
  })
  it('una sola cabecera, una sola exportación y la marca final como última línea', () => {
    expect(app.match(/^\/\/ CocinaU · Menos vueltas/gm)).toHaveLength(1)
    expect(app.match(/^export \{/gm)).toHaveLength(1)
    const huella = app.match(/Huella: (\w+)/)[1]
    expect(app.trimEnd().split('\n').pop()).toBe(`// ── FIN de App.js de CocinaU (huella ${huella}). No debe haber nada después de esta línea. ──`)
    expect(leer('snack', 'README.md')).toContain(`huella ${huella}`)
  })
  it('config.js de Snack conserva las URL de producción de movil/ y no contiene claves', () => {
    const snackCfg = leer('snack', 'config.js')
    expect(snackCfg).toBe(leer('movil', 'src', 'config.js'))
    expect(snackCfg).toMatch(/https:\/\/cocinau-app-builder\.netlify\.app\/api\/sugerir/)
    expect(snackCfg).not.toMatch(/AIza|GEMINI|api[_-]?key/i)
  })
})
