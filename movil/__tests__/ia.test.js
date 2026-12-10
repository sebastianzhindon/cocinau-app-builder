// Camino con servidor configurado (API_URL definida): IA real simulada con un doble de fetch.
jest.mock('../src/config.js', () => ({ ...jest.requireActual('../src/config.js'), API_URL: 'https://cocinau.test/api/sugerir' }))
import NetInfo from '@react-native-community/netinfo'
import { montar, guardado, irA, screen, fireEvent, waitFor } from './utilidades.js'

const ESPERA = { timeout: 4000 }
const receta = (titulo, ings, extra = {}) => ({ titulo, tiempoMin: 15, dificultad: 'facil', costoExtra: 0, ingredientes: ings.map((n) => ({ nombre: n, cantidad: '1 unidad' })), utensilios: ['sarten'], pasos: ['Uno', 'Dos', 'Tres'], advertencias: [], tipo: 'arroz', ...extra })
const respuesta = (obj, status = 200) => Promise.resolve({ ok: status < 400, status, json: async () => obj })
const despensa = (nombres) => nombres.map((n, i) => ({ id: String(i), nombre: n }))

beforeEach(() => { global.fetch = jest.fn() })

describe('TM-11 · HU-05 IA a través del servidor', () => {
  it('muestra «Generadas con IA», envía la cabecera móvil y no confunde con el modo demostración', async () => {
    global.fetch.mockImplementation(() => respuesta({ origen: 'ia', recetas: [receta('Arroz con huevo', ['arroz', 'huevo']), receta('Huevo con cebolla', ['huevo', 'cebolla'])], sugerencias: [] }))
    await montar({ despensa: despensa(['arroz', 'huevo', 'cebolla']) })
    await fireEvent.press(screen.getByRole('button', { name: '¿Qué cocino?' }))
    expect(await screen.findByText(/Generadas con IA a partir de tu despensa/, {}, ESPERA)).toBeTruthy()
    expect(screen.queryByText('Modo demostración. ')).toBeNull()
    const [url, op] = global.fetch.mock.calls[0]
    expect(url).toBe('https://cocinau.test/api/sugerir')
    expect(op.headers['x-cocinau-cliente']).toBe('movil/0.3.0')
    expect(JSON.stringify(op)).not.toMatch(/GEMINI|api[_-]?key/i) // ninguna clave en el cliente
  })
})

describe('TM-12 · HU-04/RNF-01 restricciones: la dieta y las alergias no salen del teléfono', () => {
  it('con maní y vegetariano: no se envían; lo recibido con maní se descarta en el teléfono', async () => {
    global.fetch.mockImplementation(() => respuesta({ origen: 'ia', recetas: [receta('Arroz con maní', ['arroz', 'maní']), receta('Arroz con huevo', ['arroz', 'huevo'])], sugerencias: [] }))
    await montar({ despensa: despensa(['arroz', 'maní', 'pollo', 'huevo']), preferencias: { tiempoMax: 30, dificultad: 'facil', presupuestoExtra: 0, utensilios: ['olla', 'sarten'], dieta: ['vegetariano'], alergias: ['mani'], alergiasOtras: [] }, preferenciasGuardadas: true })
    await fireEvent.press(screen.getByRole('button', { name: '¿Qué cocino?' }))
    expect(await screen.findByText(/Descartamos 1 idea que no pasaron tus filtros/, {}, ESPERA)).toBeTruthy()
    const cuerpo = JSON.parse(global.fetch.mock.calls[0][1].body)
    expect(cuerpo.ingredientes).toEqual(['arroz', 'huevo'])
    expect(JSON.stringify(cuerpo)).not.toMatch(/alergi|dieta|vegetarian|man[ií]|pollo/i)
    expect(screen.queryByRole('button', { name: /Arroz con maní/ })).toBeNull()
  })
})

describe('TM-13 · HU-08 errores y sin conexión', () => {
  it('servidor con la IA pausada (503) → recetario con el motivo', async () => {
    global.fetch.mockImplementation(() => respuesta({ error: 'IA_DESACTIVADA' }, 503))
    await montar({ despensa: despensa(['arroz', 'huevo', 'cebolla']) })
    await fireEvent.press(screen.getByRole('button', { name: '¿Qué cocino?' }))
    expect(await screen.findByText(/La generación con IA está pausada/, {}, ESPERA)).toBeTruthy()
    expect(screen.getByLabelText('Del recetario, para hoy.')).toBeTruthy()
  })
  it('sin conexión (NetInfo) → recetario sin llamar al servidor', async () => {
    jest.spyOn(NetInfo, 'fetch').mockResolvedValueOnce({ isConnected: false, isInternetReachable: false })
    await montar({ despensa: despensa(['arroz', 'huevo', 'cebolla']) })
    await fireEvent.press(screen.getByRole('button', { name: '¿Qué cocino?' }))
    expect(await screen.findByText(/Sin conexión/, {}, ESPERA)).toBeTruthy()
    expect(global.fetch).not.toHaveBeenCalled()
  })
})

describe('TM-14 · RNF-03 consumo de IA: control en el teléfono (complementario al del servidor)', () => {
  it('«Ver otras ideas» antes de 10 s no consulta y avisa; el uso queda registrado', async () => {
    global.fetch.mockImplementation(() => respuesta({ origen: 'ia', recetas: [receta('Arroz con huevo', ['arroz', 'huevo'])], sugerencias: [] }))
    await montar({ despensa: despensa(['arroz', 'huevo', 'cebolla']) })
    await fireEvent.press(screen.getByRole('button', { name: '¿Qué cocino?' }))
    await screen.findByText(/Generadas con IA/, {}, ESPERA)
    await fireEvent.press(screen.getByRole('button', { name: 'Ver otras ideas de recetas' }))
    expect(await screen.findByText(/Espera \d+ s antes de pedir otras ideas/)).toBeTruthy()
    expect(global.fetch).toHaveBeenCalledTimes(1)
    await waitFor(async () => expect((await guardado()).uso.solicitudes).toBe(1))
  })
})
