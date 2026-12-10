import { render, screen, fireEvent, waitFor } from '@testing-library/react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import App from '../App'
import { CLAVE, estadoInicial } from '../src/lib/almacen.js'

export async function montar(datos) {
  await AsyncStorage.clear()
  if (datos) await AsyncStorage.setItem(CLAVE, JSON.stringify({ ...estadoInicial(), ...datos }))
  await render(<App movimientoReducido />)
  await screen.findByLabelText('¿Qué hay en tu cocina hoy?')
}
export async function guardado() {
  return JSON.parse((await AsyncStorage.getItem(CLAVE)) ?? 'null')
}
export async function escribirIngrediente(texto) {
  const campo = screen.getByLabelText('Agregar ingrediente')
  await fireEvent.changeText(campo, texto)
  await fireEvent(campo, 'submitEditing')
}
export async function irA(pestana) {
  await fireEvent.press(screen.getByRole('tab', { name: pestana }))
}
export { screen, fireEvent, waitFor }
