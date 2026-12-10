// Pruebas de interfaz de la app móvil completa (React Native + navegación nativa + AsyncStorage).
import { render } from '@testing-library/react-native'
import App from '../App'
import { montar, guardado, escribirIngrediente, irA, screen, fireEvent, waitFor } from './utilidades.js'

const recetaIA = { id: 'ia-1', origen: 'ia', titulo: 'Arroz con huevo', tiempoMin: 15, dificultad: 'facil', costoExtra: 0, ingredientes: [{ nombre: 'arroz', cantidad: '1 taza' }, { nombre: 'huevo', cantidad: '1 unidad' }, { nombre: 'tomate', cantidad: '1 unidad' }], utensilios: ['sarten'], pasos: ['Uno', 'Dos', 'Tres'], advertencias: [], tipo: 'arroz' }
const ESPERA = { timeout: 4000 }

describe('TM-04 · HU-01/HU-02 despensa y persistencia', () => {
  it('agrega, avisa duplicados, quita y conserva tras reabrir la app', async () => {
    await montar()
    await escribirIngrediente('Arroz')
    expect(screen.getByText('Agregaste arroz')).toBeTruthy()
    await escribirIngrediente('  arroz ')
    expect(screen.getByText('Ya tienes arroz en tu despensa')).toBeTruthy()
    await escribirIngrediente('huevo')
    await waitFor(async () => expect((await guardado()).despensa.map((i) => i.nombre)).toEqual(['huevo', 'arroz']))
    await screen.unmount()
    await render(<App movimientoReducido />)
    expect(await screen.findByText('huevo')).toBeTruthy()
    expect(screen.getByText('arroz')).toBeTruthy()
    await fireEvent.press(screen.getByRole('button', { name: 'Quitar arroz' }))
    await waitFor(async () => expect((await guardado()).despensa).toHaveLength(1))
  })
  it('con menos de 2 ingredientes, «¿Qué cocino?» está desactivado y lo explica', async () => {
    await montar({ despensa: [{ id: '1', nombre: 'arroz' }] })
    const cta = screen.getByRole('button', { name: '¿Qué cocino?' })
    expect(cta.props.accessibilityState.disabled).toBe(true)
    await fireEvent.press(cta)
    expect(screen.getByText('Agrega al menos 2 ingredientes')).toBeTruthy()
  })
})

describe('TM-05 · navegación: pestañas y pantallas apiladas', () => {
  it('recorre las 4 pestañas, abre Preferencias y vuelve', async () => {
    await montar()
    await irA('Recetas')
    expect(await screen.findByLabelText('Aún no pides recetas.')).toBeTruthy()
    await irA('Favoritas')
    expect(await screen.findByLabelText('Aún no guardas recetas.')).toBeTruthy()
    await irA('Ajustes')
    expect(await screen.findByLabelText('Tu cocina, tus datos.')).toBeTruthy()
    await irA('Despensa')
    await fireEvent.press(screen.getByRole('button', { name: 'Preferencias de cocina' }))
    expect(await screen.findByLabelText('Cocina a tu medida.')).toBeTruthy()
    await fireEvent.press(screen.getByRole('button', { name: 'Volver' }))
    expect(await screen.findByLabelText('¿Qué hay en tu cocina hoy?')).toBeTruthy()
  })
})

describe('TM-06 · HU-03/HU-04 preferencias y restricciones', () => {
  it('no guarda sin utensilios; con alergias muestra el aviso de no garantía; guarda', async () => {
    await montar()
    await fireEvent.press(screen.getByRole('button', { name: 'Preferencias de cocina' }))
    await screen.findByLabelText('Cocina a tu medida.')
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Olla' }))
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Sartén' }))
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar preferencias' }))
    expect(screen.getByText('Marca al menos un utensilio')).toBeTruthy()
    expect((await guardado())?.preferenciasGuardadas ?? false).toBe(false)
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Maní' }))
    expect(screen.getByText(/no puede garantizar recetas libres de alérgenos/)).toBeTruthy()
    expect(screen.getByText(/no salen de este teléfono/)).toBeTruthy()
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Microondas' }))
    await fireEvent.press(screen.getByRole('radio', { name: 'Tiempo máximo: 15 min' }))
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar preferencias' }))
    await waitFor(async () => expect((await guardado()).preferencias).toMatchObject({ utensilios: ['microondas'], alergias: ['mani'], tiempoMax: 15 }))
  })
})

describe('TM-07 · HU-05 sin servidor: modo demostración claramente identificado', () => {
  it('«¿Qué cocino?» → recetas de ejemplo con aviso «Modo demostración» (no IA)', async () => {
    await montar({ despensa: [{ id: '1', nombre: 'arroz' }, { id: '2', nombre: 'huevo' }, { id: '3', nombre: 'cebolla' }] })
    await fireEvent.press(screen.getByRole('button', { name: '¿Qué cocino?' }))
    expect(await screen.findByText('Modo demostración. ', {}, ESPERA)).toBeTruthy()
    expect(screen.getByText(/no hay servidor configurado/)).toBeTruthy()
    expect(screen.queryByText(/Generadas con IA/)).toBeNull()
    await fireEvent.press(screen.getAllByRole('button', { name: /^Ver receta:/ })[0])
    expect(await screen.findByText('Receta de ejemplo (modo demostración)')).toBeTruthy()
  })
})

describe('TM-08 · HU-06/07/09 detalle, favoritas y «La cociné»', () => {
  it('detalle de IA: tienes / te falta / aviso de cocción; favorita persistente; contador en Ajustes', async () => {
    await montar({ despensa: [{ id: '1', nombre: 'arroz' }, { id: '2', nombre: 'huevo' }], ultimas: { estado: 'ok', origen: 'ia', recetas: [recetaIA] } })
    await irA('Recetas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta: Arroz con huevo/ }))
    expect(await screen.findByText('Receta generada con IA')).toBeTruthy()
    expect(screen.getAllByText('Tienes')).toHaveLength(2)
    expect(screen.getByText('Te falta')).toBeTruthy()
    expect(screen.getByText(/Cocina por completo carnes, pollo, pescado y huevo/)).toBeTruthy()
    await fireEvent.press(screen.getByRole('button', { name: 'Guardar en favoritas' }))
    await waitFor(async () => expect((await guardado()).favoritas[0].titulo).toBe('Arroz con huevo'))
    expect(screen.getByRole('button', { name: 'Quitar de favoritas' })).toBeTruthy()
    await fireEvent.press(screen.getByRole('button', { name: 'La cociné' }))
    await fireEvent.press(await screen.findByRole('button', { name: 'Sí' }))
    await waitFor(async () => expect((await guardado()).registros).toHaveLength(1))
  })
  it('favoritas: lista, confirmación antes de quitar', async () => {
    await montar({ favoritas: [recetaIA] })
    await irA('Favoritas')
    expect(await screen.findByText('Arroz con huevo')).toBeTruthy()
    await fireEvent.press(screen.getByRole('button', { name: 'Quitar Arroz con huevo de favoritas' }))
    await fireEvent.press(screen.getByRole('button', { name: 'Cancelar' }))
    expect((await guardado()).favoritas).toHaveLength(1)
    await fireEvent.press(screen.getByRole('button', { name: 'Quitar Arroz con huevo de favoritas' }))
    await fireEvent.press(screen.getByRole('button', { name: 'Quitar' }))
    await waitFor(async () => expect((await guardado()).favoritas).toHaveLength(0))
  })
  it('receta del recetario abierta desde su id', async () => {
    await montar({ ultimas: { estado: 'respaldo', origen: 'recetario', mensaje: 'x', recetas: [] }, favoritas: [] })
    await montar({ favoritas: [{ ...require('../src/datos/recetario.json').recetas[0], origen: 'recetario' }] })
    await irA('Favoritas')
    await fireEvent.press(await screen.findByRole('button', { name: /^Ver receta: Arroz con huevo frito/ }))
    expect(await screen.findByText('Del recetario de CocinaU')).toBeTruthy()
    expect(screen.queryByText(/Generada con IA/)).toBeNull()
  })
})

describe('TM-09 · HU-10 borrar mis datos', () => {
  it('cancelar no borra; confirmar borra todo', async () => {
    await montar({ despensa: [{ id: '1', nombre: 'arroz' }], registros: [{ recetaId: 'x', util: true }], favoritas: [recetaIA] })
    await irA('Ajustes')
    await screen.findByLabelText('1 recetas cocinadas, 1 te sirvieron')
    await fireEvent.press(screen.getByRole('button', { name: 'Borrar mis datos' }))
    await fireEvent.press(await screen.findByRole('button', { name: 'Cancelar' }))
    expect((await guardado()).despensa).toHaveLength(1)
    await fireEvent.press(screen.getByRole('button', { name: 'Borrar mis datos' }))
    await fireEvent.press(await screen.findByRole('button', { name: 'Sí, borrar' }))
    await waitFor(async () => expect((await guardado()).despensa).toHaveLength(0))
    expect((await guardado()).favoritas).toHaveLength(0)
  })
})

describe('TM-10 · RNF-04 accesibilidad', () => {
  it('todo control pulsable tiene rol y nombre accesible; pestañas con estado seleccionado', async () => {
    await montar({ despensa: [{ id: '1', nombre: 'arroz' }, { id: '2', nombre: 'huevo' }] })
    const botones = screen.getAllByRole('button')
    expect(botones.length).toBeGreaterThan(5)
    expect(botones.filter((b) => !b.props.accessibilityLabel)).toHaveLength(0)
    const tabs = screen.getAllByRole('tab')
    expect(tabs).toHaveLength(4)
    expect(tabs.filter((t) => t.props.accessibilityState?.selected)).toHaveLength(1)
    expect(screen.getByRole('header', { name: '¿Qué hay en tu cocina hoy?' })).toBeTruthy()
  })
})
