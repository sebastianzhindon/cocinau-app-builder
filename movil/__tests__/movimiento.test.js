import { render, screen, within } from '@testing-library/react-native'
import { StyleSheet } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import App from '../App'

const opacidadPrimeraPalabra = () => {
  const titular = screen.getByRole('header', { name: '¿Qué hay en tu cocina hoy?' })
  const palabra = within(titular).getByText(/^¿Qué/)
  return StyleSheet.flatten(palabra.props.style).opacity
}

describe('TM-15 · accesibilidad: «reducir movimiento»', () => {
  beforeEach(() => AsyncStorage.clear())
  it('con reducir movimiento, los titulares se ven desde el primer fotograma (sin animación)', async () => {
    await render(<App movimientoReducido />)
    await screen.findByLabelText('¿Qué hay en tu cocina hoy?')
    expect(opacidadPrimeraPalabra()).toBe(1)
  })
  it('sin la preferencia, los titulares empiezan ocultos para animar su entrada', async () => {
    await render(<App movimientoReducido={false} />)
    await screen.findByLabelText('¿Qué hay en tu cocina hoy?')
    expect(opacidadPrimeraPalabra()).toBeLessThan(1)
  })
})
