import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

describe('T-30 · la lógica compartida de la app móvil es idéntica a la del servidor', () => {
  const a = join(import.meta.dirname, '..', 'compartido')
  const b = join(import.meta.dirname, '..', '..', 'movil', 'src', 'compartido')
  it('mismos archivos y mismo contenido (si falla: npm run sincronizar)', () => {
    expect(readdirSync(b).sort()).toEqual(readdirSync(a).sort())
    for (const f of readdirSync(a)) expect(readFileSync(join(b, f), 'utf8'), f).toBe(readFileSync(join(a, f), 'utf8'))
  })
})

describe('T-31 · snack/ es la versión para Expo Snack SDK 58 generada desde movil/', () => {
  const raiz = join(import.meta.dirname, '..', '..')
  const leer = (...r) => readFileSync(join(raiz, ...r), 'utf8')
  it('solo 5 archivos (importación sin duplicados)', () => {
    expect(readdirSync(join(raiz, 'snack')).sort()).toEqual(['App.js', 'README.md', 'config.js', 'imagenes.js', 'package.json'])
  })
  it('config.js e imagenes.js idénticos a movil/ (si falla: node herramientas/preparar-snack.mjs)', () => {
    expect(leer('snack', 'config.js')).toBe(leer('movil', 'src', 'config.js'))
    expect(leer('snack', 'imagenes.js')).toBe(leer('movil', 'src', 'componentes', 'imagenes.js'))
  })
  it('App.js corresponde al código actual de movil/ (se omite si esbuild no está instalado)', async () => {
    let construirSnack
    try {
      ;({ construirSnack } = await import('../../herramientas/preparar-snack.mjs'))
      const { app } = await construirSnack()
      expect(leer('snack', 'App.js')).toBe(app)
    } catch (e) {
      if (!/esbuild/.test(String(e))) throw e
      console.warn('T-31: esbuild no disponible; se omite la comparación de App.js')
    }
  })
  it('package.json de Snack: versiones del SDK 58 de Snack y ninguna dependencia problemática', async () => {
    const { DEPENDENCIAS_SNACK } = await import('../../herramientas/preparar-snack.mjs')
    const p = JSON.parse(leer('snack', 'package.json'))
    expect(p.dependencies).toEqual(DEPENDENCIAS_SNACK)
    expect(p.dependencies.expo).toBe('~58.0.26')
    expect(p.dependencies['react-native']).toBe('0.88.1')
    expect(p.devDependencies).toBeUndefined()
    const todo = JSON.stringify(p) + [...leer('snack', 'App.js').matchAll(/^import .+$/gm)].join('\n')
    expect(todo).not.toMatch(/react-native-svg|react-native-screens|@react-navigation|@expo\/metro-runtime|expo-status-bar|react-native-web|react-dom|jest|testing-library|GEMINI/i)
  })
  it('todo lo que App.js importa está declarado en package.json o es un archivo de snack/', () => {
    const p = JSON.parse(leer('snack', 'package.json'))
    const imports = [...leer('snack', 'App.js').matchAll(/^import .+ from "(.+)";$/gm)].map((m) => m[1])
    for (const m of new Set(imports)) {
      if (m.startsWith('./')) expect(['./config.js', './imagenes.js']).toContain(m)
      else expect(Object.keys(p.dependencies), m).toContain(m)
    }
  })
})
