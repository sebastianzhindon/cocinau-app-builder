// Platos ilustrados originales de CocinaU (v2): vista cenital de comida casera ecuatoriana, 13 categorías.
// Se muestran como PNG (480 px) generados desde los dibujos originales en react-native-svg
// (herramientas/imagenes/fuente-svg/PlatoIlustrado.js), para no depender de react-native-svg en Expo Snack.
// Representan la CATEGORÍA del plato, no la receta exacta; nunca se presentan como fotografías.
import { Image, View } from 'react-native'
import { PLATOS } from './imagenes.js'

export const TONOS = {
  arroz: '#E8D7B5', huevo: '#EADDB0', tortilla: '#EBD9AE', pasta: '#EBD3B8', sopa: '#E7CBB8', menestra: '#E3D2B8',
  platano: '#E3DBB0', papas: '#ECD9B0', salteado: '#E6CDB8', ensalada: '#D9E0C2', sanduche: '#E9D3B3', desayuno: '#E8DCC8', otro: '#E6D6C3',
}
const FUENTES = Object.fromEntries(Object.entries(PLATOS).map(([k, uri]) => [k, { uri }]))

export function PlatoIlustrado({ tipo = 'otro', tamano = 180, estilo }) {
  return (
    <Image
      source={FUENTES[tipo] ?? FUENTES.otro}
      resizeMode="contain"
      style={[{ width: tamano, height: tamano }, estilo]}
      accessibilityElementsHidden
      importantForAccessibility="no"
    />
  )
}

/** Fondo de color de la categoría con el plato centrado (equivale a la «foto» editorial). */
export function FotoPlato({ tipo, alto = 260, radio = 24, tamano, children }) {
  return (
    <View style={{ backgroundColor: TONOS[tipo] ?? TONOS.otro, height: alto, borderRadius: radio, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <PlatoIlustrado tipo={tipo} tamano={tamano ?? Math.round(alto * 0.8)} />
      {children}
    </View>
  )
}
