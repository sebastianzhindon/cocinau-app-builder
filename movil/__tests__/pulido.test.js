// Pruebas de las correcciones de cierre del Avance 2 (TM-17) y de persistencia/navegación completas (TM-18).
// Entorno Jest (jest-expo + Testing Library). NO equivalen a probar en un iPhone ni en Expo Snack.
import { render, StyleSheet } from '@testing-library/react-native'
import { AccessibilityInfo, StyleSheet as RNStyleSheet } from 'react-native'
import App from '../App'
import { montar, guardado, escribirIngrediente, irA, screen, fireEvent, waitFor } from './utilidades.js'

const RECETARIO = require('../src/datos/recetario.json').recetas
const ESPERA = { timeout: 4000 }
const estilo = (el) => RNStyleSheet.flatten(el.props.style)

describe('TM-17 · diseño y acciones sin duplicar', () => {
  it('los números «02» y «03» de «Otras ideas» van en una sola línea y sin ancho fijo', async () => {
    const recetas = RECETARIO.slice(0, 3).map((r) => ({ ...r, origen: 'recetario' }))
    await montar({ despensa: [{ id: '1', nombre: 'arroz' }, { id: '2', nombre: 'huevo' }], ultimas: { estado: 'respaldo', origen: 'recetario', mensaje: 'Recetario', recetas } })
    await irA('Recetas')
    for (const n of ['02', '03']) {
      const t = await screen.findByText(n, { includeHiddenElements: true })
      expect(t.props.numberOfLines).toBe(1)
      expect(estilo(t).width).toBeUndefined()
      expect(estilo(t).minWidth).toBeGreaterThanOrEqual(34)
    }
  })
  it('los números de los pasos del detalle tampoco se parten', async () => {
    await montar({ favoritas: [{ ...RECETARIO[4], origen: 'recetario' }] })
    await irA('Favoritas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta:/ }))
    const uno = await screen.findByText('1')
    expect(uno.props.numberOfLines).toBe(1)
    expect(estilo(uno).width).toBeUndefined()
  })
  it('doble toque en el corazón: guarda una sola vez (no guarda y quita)', async () => {
    await montar({ favoritas: [], ultimas: { estado: 'respaldo', origen: 'recetario', mensaje: 'x', recetas: [{ ...RECETARIO[0], origen: 'recetario' }] } })
    await irA('Recetas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta:/ }))
    const corazon = await screen.findByRole('button', { name: 'Guardar en favoritas' })
    // Reloj fijo: los dos toques ocurren «a la vez» aunque el entorno de pruebas vaya lento (antes era intermitente).
    const t0 = Date.now()
    const reloj = jest.spyOn(Date, 'now').mockImplementation(() => t0)
    await fireEvent.press(corazon)
    await fireEvent.press(corazon)
    reloj.mockRestore()
    await waitFor(async () => expect((await guardado()).favoritas).toHaveLength(1))
    expect(screen.getByRole('button', { name: 'Quitar de favoritas' })).toBeTruthy()
  })
  it('doble toque en «Sí» de «¿Te sirvió?»: un solo registro', async () => {
    await montar({ favoritas: [{ ...RECETARIO[1], origen: 'recetario' }] })
    await irA('Favoritas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta:/ }))
    await fireEvent.press(await screen.findByRole('button', { name: 'La cociné' }))
    const si = await screen.findByRole('button', { name: 'Sí' })
    const t0 = Date.now()
    const reloj = jest.spyOn(Date, 'now').mockImplementation(() => t0)
    await fireEvent.press(si)
    await fireEvent.press(si)
    reloj.mockRestore()
    await waitFor(async () => expect((await guardado()).registros).toHaveLength(1))
  })
  it('cada aviso flotante se anuncia una sola vez al lector de pantalla', async () => {
    const anunciar = jest.spyOn(AccessibilityInfo, 'announceForAccessibility')
    const { Platform } = require('react-native')
    expect(Platform.OS).toBe('ios') // jest-expo simula iOS: anuncio explícito; en Android lo hace la región viva
    await montar()
    await fireEvent.press(screen.getByRole('button', { name: 'Preferencias de cocina' }))
    await fireEvent.press(await screen.findByRole('button', { name: 'Guardar preferencias' }))
    await waitFor(() => expect(anunciar.mock.calls.filter(([t]) => t === 'Preferencias guardadas')).toHaveLength(1))
    await escribirIngrediente('arroz')
    expect(anunciar.mock.calls.filter(([t]) => t === 'Agregaste arroz')).toHaveLength(1)
    anunciar.mockRestore()
  })
  it('receta del recetario: dice que no es IA y no repite el aviso de alergias', async () => {
    await montar({ favoritas: [{ ...RECETARIO[0], origen: 'recetario' }], preferencias: { ...require('../src/lib/almacen.js').estadoInicial().preferencias, alergias: ['mani'] } })
    await irA('Favoritas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta:/ }))
    expect(await screen.findByText(/no generada por inteligencia artificial/)).toBeTruthy()
    expect(screen.queryByText(/Revisa los ingredientes si tienes alergias/)).toBeNull()
    expect(screen.getAllByText(/no puede garantizar recetas libres de alérgenos/)).toHaveLength(1)
    expect(screen.queryByText(/Generada con IA/)).toBeNull()
  })
})

describe('TM-18 · persistencia y navegación de las seis pantallas', () => {
  it('ingredientes, preferencias y favoritas sobreviven a cerrar y abrir la app', async () => {
    await montar()
    await escribirIngrediente('papa')
    await escribirIngrediente('leche')
    await fireEvent.press(screen.getByRole('button', { name: 'Preferencias de cocina' }))
    await screen.findByLabelText('Cocina a tu medida.')
    await fireEvent.press(screen.getByRole('radio', { name: 'Tiempo máximo: 45 min' }))
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar preferencias' }))
    await screen.findByLabelText('¿Qué hay en tu cocina hoy?')
    await fireEvent.press(screen.getByRole('button', { name: '¿Qué cocino?' }))
    await fireEvent.press((await screen.findAllByRole('button', { name: /^Ver receta:/ }, ESPERA))[0])
    await fireEvent.press(await screen.findByRole('button', { name: 'Guardar en favoritas' }))
    await waitFor(async () => {
      const g = await guardado()
      expect(g.despensa.map((i) => i.nombre).sort()).toEqual(['leche', 'papa'])
      expect(g.preferencias.tiempoMax).toBe(45)
      expect(g.favoritas).toHaveLength(1)
    })
    const titulo = (await guardado()).favoritas[0].titulo
    await screen.unmount()
    await render(<App movimientoReducido />)
    expect(await screen.findByText('papa')).toBeTruthy()
    expect(screen.getByText('leche')).toBeTruthy()
    await irA('Favoritas')
    expect(await screen.findByText(titulo)).toBeTruthy()
    await irA('Despensa')
    await fireEvent.press(screen.getByRole('button', { name: 'Preferencias de cocina' }))
    expect(screen.getByRole('radio', { name: 'Tiempo máximo: 45 min' }).props.accessibilityState).toMatchObject({ checked: true })
  })
  it('las seis pantallas se abren y se puede volver de las apiladas', async () => {
    await montar({ favoritas: [{ ...RECETARIO[2], origen: 'recetario' }] })
    const vistas = []
    vistas.push(!!(await screen.findByLabelText('¿Qué hay en tu cocina hoy?'))) // 1 Despensa
    await fireEvent.press(screen.getByRole('button', { name: 'Preferencias de cocina' }))
    vistas.push(!!(await screen.findByLabelText('Cocina a tu medida.'))) // 2 Preferencias
    await fireEvent.press(screen.getByRole('button', { name: 'Volver' }))
    await irA('Recetas')
    vistas.push(!!(await screen.findByLabelText('Aún no pides recetas.'))) // 3 Recetas
    await irA('Favoritas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta:/ }))
    vistas.push(!!(await screen.findByText('Del recetario de CocinaU'))) // 4 Detalle
    await fireEvent.press(screen.getByRole('button', { name: 'Volver' }))
    vistas.push(!!(await screen.findByLabelText('Tus platos de siempre.'))) // 5 Favoritas
    await irA('Ajustes')
    vistas.push(!!(await screen.findByLabelText('Tu cocina, tus datos.'))) // 6 Ajustes
    expect(vistas).toEqual([true, true, true, true, true, true])
  })
})

describe('TM-21 · el detalle oculta consejos incompatibles (también en favoritas antiguas)', () => {
  it('favorita guardada con un consejo de huevo: no se muestra a una persona vegana', async () => {
    const vieja = { ...RECETARIO.find((r) => r.id === 'r-tostadas-aguacate-tomate'), origen: 'recetario', consejo: 'Agrega un huevo duro en rodajas si quieres más proteína.' }
    const prefs = { ...require('../src/lib/almacen.js').estadoInicial().preferencias, dieta: ['vegano'] }
    await montar({ favoritas: [vieja], preferencias: prefs })
    await irA('Favoritas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta:/ }))
    expect(await screen.findByText('Tostadas de aguacate y tomate')).toBeTruthy()
    expect(screen.queryByText(/huevo duro/)).toBeNull()
  })
  it('sin restricciones, el consejo actual sí se muestra', async () => {
    await montar({ favoritas: [{ ...RECETARIO.find((r) => r.id === 'r-tostadas-aguacate-tomate'), origen: 'recetario' }] })
    await irA('Favoritas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta:/ }))
    expect(await screen.findByText(/cebolla paiteña o unas hojas de cilantro/)).toBeTruthy()
  })
})
