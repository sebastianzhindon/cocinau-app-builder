// Logotipo original de CocinaU: tazón con forma de «U» y tres líneas de vapor (guía visual v0.1).
// PNG generado desde el dibujo original (herramientas/imagenes/fuente-svg/Marca.js).
import { Image, Text, View } from 'react-native'
import { color, fuente } from '../tema.js'
import { MARCA } from './imagenes.js'

const CON_VAPOR = { uri: MARCA['simbolo-vapor'] }
const SIN_VAPOR = { uri: MARCA['simbolo-sinvapor'] }

export function Simbolo({ tamano = 30, vapor = true }) {
  return <Image source={vapor ? CON_VAPOR : SIN_VAPOR} style={{ width: tamano, height: tamano }} accessibilityElementsHidden importantForAccessibility="no" />
}

export function Marca() {
  return (
    <View accessible accessibilityRole="header" accessibilityLabel="CocinaU" style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 }}>
      <Simbolo />
      <Text style={{ fontFamily: fuente.titulo, fontSize: 20, letterSpacing: -0.4, color: color.carbon }}>
        Cocina<Text style={{ color: color.rojo }}>U</Text>
      </Text>
    </View>
  )
}
