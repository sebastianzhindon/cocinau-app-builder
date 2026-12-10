// Logotipo original de CocinaU: tazón con forma de «U» y tres líneas de vapor (guía visual v0.1).
import Svg, { Rect, Path } from 'react-native-svg'
import { Text, View } from 'react-native'
import { color, fuente } from '../tema.js'

export function Simbolo({ tamano = 30, vapor = true }) {
  return (
    <Svg width={tamano} height={tamano} viewBox="0 0 80 80" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Rect width="80" height="80" rx="22" fill="#A6192E" />
      <Path d="M18 32h44a22 22 0 0 1-44 0z" fill="#F8F5EF" />
      {vapor && <Path d="M30 27c-3-3 3-5 0-8s3-5 0-8M40 27c-3-3 3-5 0-8s3-5 0-8M50 27c-3-3 3-5 0-8s3-5 0-8" stroke="#D9A441" strokeWidth="3" fill="none" strokeLinecap="round" />}
    </Svg>
  )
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
