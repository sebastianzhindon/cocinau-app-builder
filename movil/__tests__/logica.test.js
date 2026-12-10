// Lógica reutilizada de la PWA, ejecutada ahora en el entorno de React Native (jest-expo).
import { recetasDeRespaldo, RECETARIO } from '../src/lib/recetario.js'
import { pedirRecetas, comprobarLimites, registrarUso, MAX_SOLICITUDES_DIA } from '../src/lib/clienteIA.js'
import { crearAlmacen, CLAVE, estadoInicial } from '../src/lib/almacen.js'
import { PREFERENCIAS_PREDETERMINADAS as P, TIPOS_PLATO } from '../src/compartido/reglas.js'
import AsyncStorage from '@react-native-async-storage/async-storage'

const recetaIA = { titulo: 'Arroz con huevo', tiempoMin: 15, dificultad: 'facil', costoExtra: 0, ingredientes: [{ nombre: 'arroz', cantidad: '1 taza' }, { nombre: 'huevo', cantidad: '1' }], utensilios: ['sarten'], pasos: ['Uno', 'Dos', 'Tres'], advertencias: [], tipo: 'arroz' }
const resp = (obj, status = 200) => ({ ok: status < 400, status, json: async () => obj })

describe('TM-01 · HU-02 almacenamiento con AsyncStorage', () => {
  beforeEach(() => AsyncStorage.clear())
  it('guarda y recupera con versión; datos corruptos → estado inicial', async () => {
    const a = crearAlmacen()
    await a.guardar({ ...estadoInicial(), despensa: [{ id: '1', nombre: 'arroz' }] })
    expect(JSON.parse(await AsyncStorage.getItem(CLAVE)).version).toBe(1)
    expect((await crearAlmacen().cargar()).despensa[0].nombre).toBe('arroz')
    await AsyncStorage.setItem(CLAVE, '{roto')
    expect((await crearAlmacen().cargar()).despensa).toEqual([])
  })
  it('si AsyncStorage falla, lo indica (persistente = false) sin romper la app', async () => {
    const roto = { getItem: async () => { throw new Error('x') }, setItem: async () => { throw new Error('x') }, removeItem: async () => {} }
    const a = crearAlmacen(roto)
    expect((await a.cargar()).despensa).toEqual([])
    expect(await a.guardar(estadoInicial())).toBe(false)
    expect(a.persistente).toBe(false)
  })
})

describe('TM-02 · HU-08 recetario de respaldo (21 recetas) en móvil', () => {
  it('21 recetas completas, cantidades concretas y categoría con ilustración', () => {
    expect(RECETARIO).toHaveLength(21)
    for (const r of RECETARIO) {
      expect(TIPOS_PLATO).toContain(r.tipo)
      for (const i of r.ingredientes) expect(i.cantidad).toMatch(/[\d½¼¾]|pizca/)
    }
  })
  it('respeta alergias y dieta; sin coincidencias sugiere ingredientes', () => {
    const { recetas } = recetasDeRespaldo(['arroz', 'huevo', 'cebolla', 'atún'], { ...P, alergias: ['huevo'], dieta: ['vegetariano'] })
    for (const r of recetas) expect(JSON.stringify(r)).not.toMatch(/huevo|atún/i)
    expect(recetasDeRespaldo(['canela', 'limón'], P).sugerencias.length).toBeGreaterThan(0)
  })
})

describe('TM-19 · recetario v3: tiempos, seguridad, variedad y origen', () => {
  const minutos = (p) => [...p.matchAll(/(\d+)(?:[–-](\d+))?\s*minutos?( por lado)?/g)].reduce((s, m) => s + Number(m[2] ?? m[1]) * (m[3] ? 2 : 1), 0)
  it('el tiempo total de cada receta cubre la suma de los tiempos de sus pasos', () => {
    for (const r of RECETARIO) {
      const suma = r.pasos.filter((p) => !p.startsWith('Mientras tanto')).reduce((s, p) => s + minutos(p), 0)
      expect([r.id, r.tiempoMin >= suma]).toEqual([r.id, true])
    }
  })
  it('las recetas con huevo, pollo, salchicha, atún o arroz sobrante incluyen una advertencia de seguridad', () => {
    for (const r of RECETARIO) {
      const texto = r.ingredientes.map((i) => i.nombre).join(' ')
      if (/huevo|pollo|salchicha|atún|arroz cocido/i.test(texto)) expect([r.id, r.advertencias.length > 0]).toEqual([r.id, true])
    }
    expect(RECETARIO.find((r) => r.id === 'r-pollo-salteado').advertencias.join(' ')).toMatch(/No laves el pollo crudo/)
  })
  it('ids únicos, variedad de categorías y nunca se presentan como IA', () => {
    expect(new Set(RECETARIO.map((r) => r.id)).size).toBe(21)
    expect(new Set(RECETARIO.map((r) => r.tipo)).size).toBeGreaterThanOrEqual(11)
    for (const r of RECETARIO) {
      expect(r.origen).toBe('recetario')
      expect(JSON.stringify(r)).not.toMatch(/inteligencia artificial|\bIA\b|generad/i)
    }
  })
  it('hay opciones sin productos animales y sin utensilios (filtros siguen funcionando)', () => {
    const veganas = recetasDeRespaldo(['pan', 'aguacate', 'tomate', 'lenteja', 'cebolla'], { ...P, dieta: ['vegano'] }).recetas
    expect(veganas.length).toBeGreaterThan(0)
    for (const r of veganas) expect(JSON.stringify(r.ingredientes)).not.toMatch(/huevo|leche|queso|mantequilla|pollo|atún|salchicha/i)
    const sinUtensilios = recetasDeRespaldo(['pan', 'aguacate', 'tomate'], { ...P, utensilios: [] }).recetas
    for (const r of sinUtensilios) expect(r.utensilios).toEqual([])
  })
})

describe('TM-03 · HU-05/RNF-01/RNF-03 cliente de IA móvil', () => {
  it('límites locales: espera de 10 s y tope diario', () => {
    const ahora = Date.parse('2026-12-10T12:00:00Z')
    const uso = registrarUso(null, ahora)
    expect(comprobarLimites(uso, ahora + 5000).motivo).toBe('espera')
    expect(comprobarLimites({ fecha: '2026-12-10', solicitudes: MAX_SOLICITUDES_DIA, ultima: 0 }, ahora).motivo).toBe('tope_diario')
  })
  it('envía cabecera de cliente móvil y SOLO datos no sensibles; filtra lo recibido en el teléfono', async () => {
    const fetchFn = jest.fn(async () => resp({ origen: 'ia', recetas: [recetaIA, { ...recetaIA, titulo: 'Arroz con cebolla', ingredientes: [{ nombre: 'arroz', cantidad: '' }, { nombre: 'cebolla', cantidad: '' }] }] }))
    const r = await pedirRecetas(['arroz', 'huevo', 'cebolla'], { ...P, alergias: ['huevo'] }, { fetchFn, apiUrl: 'https://x.test/api/sugerir' })
    const [, op] = fetchFn.mock.calls[0]
    expect(op.headers['x-cocinau-cliente']).toBe('movil/0.3.0')
    expect(JSON.parse(op.body)).toEqual({ ingredientes: ['arroz', 'cebolla'], preferencias: { tiempoMax: 30, dificultad: 'facil', presupuestoExtra: 0, utensilios: ['olla', 'sarten'] } })
    expect(op.body).not.toMatch(/alergi|dieta/)
    expect(r.recetas.map((x) => x.titulo)).toEqual(['Arroz con cebolla'])
    expect(r.origen).toBe('ia')
  })
  it('sin servidor configurado → modo demostración local identificado (no IA)', async () => {
    const fetchFn = jest.fn()
    const r = await pedirRecetas(['arroz', 'huevo'], P, { fetchFn, apiUrl: '' })
    expect(fetchFn).not.toHaveBeenCalled()
    expect(r.origen).toBe('simulado')
    expect(r.demoLocal).toBe(true)
  })
  it('errores → recetario con mensaje: 503 pausa, 426 actualizar, red caída', async () => {
    let r = await pedirRecetas(['arroz', 'huevo'], P, { fetchFn: async () => resp({ error: 'IA_DESACTIVADA' }, 503), apiUrl: 'https://x.test' })
    expect(r.mensaje).toMatch(/pausada/)
    r = await pedirRecetas(['arroz', 'huevo'], P, { fetchFn: async () => resp({ error: 'ACTUALIZA_LA_APP' }, 426), apiUrl: 'https://x.test' })
    expect(r.mensaje).toMatch(/versión nueva/)
    r = await pedirRecetas(['arroz', 'huevo'], P, { fetchFn: async () => { throw new TypeError('Network request failed') }, apiUrl: 'https://x.test' })
    expect(r.codigo).toBe('SIN_CONEXION')
  })
  it('tiempo agotado → recetario', async () => {
    const lento = (_u, { signal }) => new Promise((_, no) => signal.addEventListener('abort', () => no(Object.assign(new Error('a'), { name: 'AbortError' }))))
    const r = await pedirRecetas(['arroz', 'huevo'], P, { fetchFn: lento, apiUrl: 'https://x.test', plazoMs: 50 })
    expect(r.codigo).toBe('TIEMPO_AGOTADO')
  })
})

describe('TM-20 · consejos y sugerencias respetan dieta y alergias; coherencia del recetario', () => {
  const { consejoPermitido, limpiarRecomendaciones, sugerenciasPermitidas } = require('../src/lib/recomendaciones.js')
  const { filtrarRecetas, terminosRestringidos } = require('../src/compartido/filtros.js')
  const { mencionaTermino } = require('../src/compartido/texto.js')
  const restricciones = require('../src/compartido/restricciones.js').default
  const TODAS = [
    ...Object.keys(restricciones.alergias).map((a) => ({ ...P, alergias: [a] })),
    ...Object.keys(restricciones.dietas).map((d) => ({ ...P, dieta: [d] })),
  ]

  it('un consejo con huevo se oculta para veganos y alérgicos al huevo, y se muestra a los demás', () => {
    const c = 'Agrega un huevo duro en rodajas si quieres más proteína.'
    expect(consejoPermitido(c, { ...P, dieta: ['vegano'] })).toBeNull()
    expect(consejoPermitido(c, { ...P, alergias: ['huevo'] })).toBeNull()
    expect(consejoPermitido(c, { ...P, dieta: ['sin_gluten'] })).toBe(c)
    expect(limpiarRecomendaciones({ titulo: 'x', consejo: c }, { ...P, dieta: ['vegano'] })).not.toHaveProperty('consejo')
  })

  it('ningún consejo del recetario nombra algo restringido cuando la receta sí es apta (13 perfiles de dieta/alergia)', () => {
    for (const prefs of TODAS) {
      for (const r of filtrarRecetas(RECETARIO, { ...prefs, tiempoMax: 0, utensilios: [] }).aceptadas) {
        if (!r.consejo) continue
        const choca = terminosRestringidos(prefs).filter(({ termino }) => mencionaTermino(r.consejo, termino))
        expect([r.id, JSON.stringify(prefs.alergias.concat(prefs.dieta)), choca]).toEqual([r.id, JSON.stringify(prefs.alergias.concat(prefs.dieta)), []])
      }
    }
  })

  it('IA: el consejo que nombra un alérgeno se quita y las sugerencias de compra se filtran', async () => {
    const conConsejo = { ...recetaIA, consejo: 'Espolvorea maní tostado.' }
    let r = await pedirRecetas(['arroz', 'huevo'], { ...P, alergias: ['mani'] }, { fetchFn: async () => resp({ origen: 'ia', recetas: [conConsejo], sugerencias: [] }), apiUrl: 'https://x.test' })
    expect(r.estado).toBe('ok')
    expect(r.recetas[0]).not.toHaveProperty('consejo')
    r = await pedirRecetas(['arroz', 'agua'], { ...P, alergias: ['mani', 'leche'] }, { fetchFn: async () => resp({ origen: 'ia', recetas: [], sugerencias: ['maní', 'queso', 'cebolla'] }), apiUrl: 'https://x.test' })
    expect(r.sugerencias).toEqual(['cebolla'])
    expect(sugerenciasPermitidas(['huevo', 'papa'], { ...P, dieta: ['vegano'] })).toEqual(['papa'])
  })

  it('coherencia: cada ingrediente se usa en los pasos y lo que nombran los pasos está en los ingredientes', () => {
    const clave = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    const ALIMENTOS = ['huevo', 'queso', 'leche', 'cebolla', 'tomate', 'ajo', 'arroz', 'papa', 'fideo', 'atun', 'salchicha', 'pollo', 'arveja', 'choclo', 'zanahoria', 'pimiento', 'cilantro', 'limon', 'aguacate', 'avena', 'guineo', 'canela', 'mantequilla', 'lenteja', 'verde', 'maduro', 'agua']
    for (const r of RECETARIO) {
      const ings = clave(r.ingredientes.map((i) => `${i.nombre} ${i.clave}`).join(' '))
      const pasos = clave(r.pasos.join(' '))
      for (const a of ALIMENTOS) if (new RegExp(`\\b${a}`).test(pasos)) expect([r.id, a, new RegExp(`\\b${a}`).test(ings)]).toEqual([r.id, a, true])
      for (const i of r.ingredientes) {
        const raiz = clave(i.clave).split(' ').map((w) => w.slice(0, 5))
        expect([r.id, i.nombre, raiz.some((w) => pasos.includes(w))]).toEqual([r.id, i.nombre, true])
      }
      expect([r.id, r.porciones]).toEqual([r.id, 1])
    }
  })
})
