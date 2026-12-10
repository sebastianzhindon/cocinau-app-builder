// Estructura de pantalla: área segura superior (notch/Dynamic Island), desplazamiento con teclado
// y «dock» opcional con el botón principal fijo abajo (por encima de la barra de pestañas).
import { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { color } from '../tema.js'

export function Pantalla({ children, dock, conPestanas = true, sinPadding = false, desplazable = true, testID }) {
  const insets = useSafeAreaInsets()
  const [altoDock, setAltoDock] = useState(0)
  const Contenedor = desplazable ? ScrollView : View
  const propsScroll = desplazable
    ? {
        keyboardShouldPersistTaps: 'handled',
        keyboardDismissMode: Platform.OS === 'ios' ? 'interactive' : 'on-drag',
        automaticallyAdjustKeyboardInsets: true,
        contentContainerStyle: { paddingTop: sinPadding ? 0 : insets.top + 8, paddingBottom: altoDock + 24 + (conPestanas ? 0 : insets.bottom) },
      }
    : { style: { flex: 1, paddingTop: insets.top + 8 } }
  return (
    <KeyboardAvoidingView style={estilos.fondo} behavior={Platform.OS === 'ios' ? 'padding' : undefined} testID={testID}>
      <Contenedor style={estilos.fondo} {...propsScroll}>
        {children}
      </Contenedor>
      {dock ? (
        <View onLayout={(e) => setAltoDock(e.nativeEvent.layout.height)} style={[estilos.dock, { paddingBottom: 12 + (conPestanas ? 0 : insets.bottom) }]}>
          {dock}
        </View>
      ) : null}
    </KeyboardAvoidingView>
  )
}

export function Pad({ children, style }) {
  return <View style={[{ paddingHorizontal: 20 }, style]}>{children}</View>
}

const estilos = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: color.crema },
  dock: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 20, paddingTop: 10, backgroundColor: 'rgba(248,245,239,0.96)' },
})
