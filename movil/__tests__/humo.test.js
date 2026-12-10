import { render, screen } from '@testing-library/react-native'
import App from '../App'

test('la app monta y muestra Mi despensa', async () => {
  await render(<App movimientoReducido />)
  expect(await screen.findByLabelText('¿Qué hay en tu cocina hoy?')).toBeTruthy()
})
