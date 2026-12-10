// CocinaU · Menos vueltas. Más sabor. — App móvil (React Native + Expo SDK 58, compatible con Expo Go y Expo Snack).
// Proyecto académico (UEES · Sistemas Inteligentes). No contiene ninguna clave de API.
// Compatible con Expo Snack SDK 58: sin react-native-svg, react-navigation, react-native-screens ni expo-status-bar.
import { useEffect } from 'react'
import { ActivityIndicator, StatusBar, View } from 'react-native'
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context'
import { useFonts } from 'expo-font'
// Importación desde el paquete principal (las subrutas no se resolvían en Snack).
import { Fraunces_600SemiBold, Fraunces_500Medium_Italic } from '@expo-google-fonts/fraunces'
import { Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold } from '@expo-google-fonts/manrope'
import { ProveedorEstado, useCocinaU } from './src/lib/estado.js'
import { ProveedorMovimiento, ProveedorToast } from './src/componentes/Base.js'
import { Simbolo } from './src/componentes/Marca.js'
import Navegacion from './src/navegacion.js'
import { color } from './src/tema.js'

function Contenido() {
  const { listo } = useCocinaU()
  if (!listo) {
    return (
      <View style={{ flex: 1, backgroundColor: color.crema, alignItems: 'center', justifyContent: 'center', gap: 16 }} accessibilityLabel="Cargando CocinaU">
        <Simbolo tamano={64} />
        <ActivityIndicator color={color.rojo} />
      </View>
    )
  }
  return <Navegacion />
}

export default function App({ almacen, movimientoReducido }) {
  const [fuentesListas, errorFuentes] = useFonts({ Fraunces_600SemiBold, Fraunces_500Medium_Italic, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold })
  useEffect(() => {
    if (errorFuentes) console.warn('CocinaU: no se cargaron las fuentes; se usan las del sistema.')
  }, [errorFuentes])
  if (!fuentesListas && !errorFuentes) return <View style={{ flex: 1, backgroundColor: color.crema }} />
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ProveedorMovimiento forzado={movimientoReducido}>
        <ProveedorEstado almacen={almacen}>
          <ProveedorToast>
            <StatusBar barStyle="dark-content" backgroundColor={color.crema} />
            <Contenido />
          </ProveedorToast>
        </ProveedorEstado>
      </ProveedorMovimiento>
    </SafeAreaProvider>
  )
}
