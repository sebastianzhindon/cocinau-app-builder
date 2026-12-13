// Componentes base de CocinaU móvil: texto con la tipografía de la marca, botones, chips,
// avisos, toast, diálogo, animaciones de entrada y soporte de «reducir movimiento».
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AccessibilityInfo, Animated, Easing, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import * as Haptics from 'expo-haptics'
import { color, fuente, radio, MIN_TACTIL, t } from '../tema.js'
import { IcoInfo } from './Iconos.js'

/* ---------- Reducir movimiento ---------- */
const ContextoMovimiento = createContext(false)
export function ProveedorMovimiento({ children, forzado }) {
  const [reducido, setReducido] = useState(!!forzado)
  useEffect(() => {
    if (forzado !== undefined) return
    let vivo = true
    AccessibilityInfo.isReduceMotionEnabled?.().then((v) => vivo && setReducido(!!v)).catch(() => {})
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (v) => setReducido(!!v))
    return () => {
      vivo = false
      sub?.remove?.()
    }
  }, [forzado])
  return <ContextoMovimiento.Provider value={reducido}>{children}</ContextoMovimiento.Provider>
}
export const useMovimientoReducido = () => useContext(ContextoMovimiento)

export function vibrarSuave() {
  if (Platform.OS === 'web') return
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {})
}

/* ---------- Texto ---------- */
export function T({ v = 'texto', style, children, ...props }) {
  return <Text style={[estilosTexto[v], style]} maxFontSizeMultiplier={1.6} {...props}>{children}</Text>
}
export const estilosTexto = StyleSheet.create({
  texto: { fontFamily: fuente.texto, fontSize: 16, lineHeight: 23, color: color.carbon },
  lead: { fontFamily: fuente.texto, fontSize: 15, lineHeight: 22, color: color.gris },
  nota: { fontFamily: fuente.textoMedio, fontSize: 13.5, lineHeight: 19, color: color.gris },
  eyebrow: { fontFamily: fuente.textoBold, fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', color: color.rojo },
  display: { fontFamily: fuente.titulo, fontSize: 34, lineHeight: 37, letterSpacing: -0.8, color: color.carbon },
  seccion: { fontFamily: fuente.tituloCursiva, fontSize: 20, lineHeight: 25, color: color.carbon },
  titulo: { fontFamily: fuente.titulo, fontSize: 26, lineHeight: 29, letterSpacing: -0.5, color: color.carbon },
  etiqueta: { fontFamily: fuente.textoBold, fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase', color: color.gris },
  fuerte: { fontFamily: fuente.textoBold, fontSize: 16, lineHeight: 22, color: color.carbon },
})

/** Ejecuta una acción como máximo una vez cada `ms` (evita que un doble toque la repita). */
export function useUnaVez(ms = 600) {
  const ultimo = useRef(0)
  return useCallback(
    (accion) => (...args) => {
      const ahora = Date.now()
      if (ahora - ultimo.current < ms) return
      ultimo.current = ahora
      return accion(...args)
    },
    [ms],
  )
}

/* ---------- Titular con entrada por palabras ---------- */
function Palabra({ texto, indice, cursiva, reducido }) {
  const v = useRef(new Animated.Value(reducido ? 1 : 0)).current
  useEffect(() => {
    if (reducido) return
    Animated.timing(v, { toValue: 1, duration: 520, delay: indice * 55, easing: Easing.bezier(0.2, 0.7, 0.2, 1), useNativeDriver: true }).start()
  }, [v, indice, reducido])
  return (
    <Animated.Text maxFontSizeMultiplier={1.3} style={[estilosTexto.display, cursiva && { fontFamily: fuente.tituloCursiva, color: color.rojo, paddingRight: 2 }, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }]}>
      {texto}{' '}
    </Animated.Text>
  )
}
/** partes: ['¿Qué hay en tu cocina ', { em: 'hoy?' }]. Lector de pantalla: el texto completo como encabezado. */
export function Titular({ partes, style }) {
  const reducido = useMovimientoReducido()
  const completo = partes.map((p) => (typeof p === 'string' ? p : p.em)).join('')
  let i = 0
  const palabras = partes.flatMap((p) => {
    const cursiva = typeof p !== 'string'
    return (cursiva ? p.em : p).split(/\s+/).filter(Boolean).map((w) => ({ w, cursiva, i: i++ }))
  })
  return (
    <View accessible accessibilityRole="header" accessibilityLabel={completo} style={[{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 6 }, style]}>
      {palabras.map((p) => <Palabra key={p.i} texto={p.w} indice={p.i} cursiva={p.cursiva} reducido={reducido} />)}
    </View>
  )
}

/** Aparición suave (opacidad + 8 px). */
export function Aparecer({ retraso = 0, style, children }) {
  const reducido = useMovimientoReducido()
  const v = useRef(new Animated.Value(reducido ? 1 : 0)).current
  useEffect(() => {
    if (reducido) return
    Animated.timing(v, { toValue: 1, duration: 460, delay: retraso, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start()
  }, [v, retraso, reducido])
  return <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>{children}</Animated.View>
}

/* ---------- Botones ---------- */
export function Boton({ titulo, onPress, variante = 'primario', desactivado = false, icono, style, accessibilityLabel, accessibilityHint }) {
  const reducido = useMovimientoReducido()
  const escala = useRef(new Animated.Value(1)).current
  const animar = (a) => !reducido && Animated.timing(escala, { toValue: a, duration: t.rapida, useNativeDriver: true }).start()
  const v = desactivado ? estilosBoton.desactivado : estilosBoton[variante]
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animar(0.97)}
      onPressOut={() => animar(1)}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? titulo}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: desactivado }}
      style={style}
    >
      <Animated.View style={[estilosBoton.base, v, { transform: [{ scale: escala }] }]}>
        <Text style={[estilosBoton.texto, { color: desactivado ? color.textoDesactivado : variante === 'primario' ? '#fff' : variante === 'peligro' ? color.borgona : color.carbon }]} maxFontSizeMultiplier={1.4}>
          {titulo}
        </Text>
        {icono}
      </Animated.View>
    </Pressable>
  )
}
const estilosBoton = StyleSheet.create({
  base: { minHeight: 56, borderRadius: radio.pastilla, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10, paddingHorizontal: 22 },
  texto: { fontFamily: fuente.textoBold, fontSize: 17 },
  primario: { backgroundColor: color.rojo, shadowColor: color.borgona, shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  secundario: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: color.carbon },
  peligro: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: color.borgona },
  desactivado: { backgroundColor: color.desactivado },
})

export function Enlace({ titulo, onPress, style, accessibilityLabel }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? titulo} hitSlop={8} style={[{ minHeight: MIN_TACTIL, justifyContent: 'center', paddingHorizontal: 4 }, style]}>
      <Text style={{ fontFamily: fuente.textoBold, fontSize: 14, color: color.rojo, textDecorationLine: 'underline' }}>{titulo}</Text>
    </Pressable>
  )
}

export function BotonIcono({ onPress, etiqueta, children, style, fondo = color.papel, seleccionado }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      accessibilityState={seleccionado === undefined ? undefined : { selected: seleccionado }}
      hitSlop={6}
      style={({ pressed }) => [{ width: MIN_TACTIL, height: MIN_TACTIL, borderRadius: 22, backgroundColor: fondo, borderWidth: 1, borderColor: color.linea, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pressed ? 0.92 : 1 }] }, style]}
    >
      {children}
    </Pressable>
  )
}

/* ---------- Chips y segmentos ---------- */
export function Chip({ texto, activo, onPress, rojo, discontinuo, accessibilityLabel }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={activo === undefined ? 'button' : 'checkbox'}
      accessibilityState={activo === undefined ? undefined : { checked: !!activo }}
      accessibilityLabel={accessibilityLabel ?? texto}
      style={({ pressed }) => [
        estilosChip.base,
        discontinuo && estilosChip.discontinuo,
        activo && (rojo ? estilosChip.rojo : estilosChip.activo),
        { transform: [{ scale: pressed ? 0.96 : 1 }] },
      ]}
    >
      <Text style={[estilosChip.texto, activo && { color: rojo ? '#fff' : color.crema }]} maxFontSizeMultiplier={1.4}>{activo ? `✓ ${texto}` : texto}</Text>
    </Pressable>
  )
}
const estilosChip = StyleSheet.create({
  base: { minHeight: MIN_TACTIL, paddingHorizontal: 14, borderRadius: radio.pastilla, borderWidth: 1, borderColor: color.linea, backgroundColor: color.papel, justifyContent: 'center' },
  discontinuo: { borderStyle: 'dashed', borderColor: '#B3A897', backgroundColor: 'transparent', minHeight: 40 },
  activo: { backgroundColor: color.carbon, borderColor: color.carbon },
  rojo: { backgroundColor: color.rojo, borderColor: color.rojo },
  texto: { fontFamily: fuente.textoSemi, fontSize: 14, color: color.carbon },
})

export function Segmento({ etiqueta, opciones, valor, onCambio }) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={etiqueta} style={{ flexDirection: 'row', backgroundColor: color.papel, borderWidth: 1, borderColor: color.linea, borderRadius: radio.pastilla, padding: 4, gap: 4 }}>
      {opciones.map((o) => {
        const on = valor === o.id
        return (
          <Pressable key={String(o.id)} onPress={() => onCambio(o.id)} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={`${etiqueta}: ${o.etiqueta}`} style={{ flex: 1, minHeight: MIN_TACTIL, borderRadius: radio.pastilla, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.carbon : 'transparent' }}>
            <Text style={{ fontFamily: fuente.textoSemi, fontSize: 14, color: on ? color.crema : color.gris }} maxFontSizeMultiplier={1.3}>{o.etiqueta}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}

/* ---------- Avisos ---------- */
export function AvisoIA({ children }) {
  return (
    <View style={estilosAviso.ia} accessibilityRole="text">
      <IcoInfo color={color.borgona} />
      <Text style={[estilosAviso.textoIA]}>{children}</Text>
    </View>
  )
}
export function AvisoCocina({ titulo = 'Seguridad al cocinar', children }) {
  return (
    <View style={estilosAviso.cocina}>
      <Text style={estilosAviso.titulo}>{titulo}</Text>
      <Text style={estilosTexto.texto}>{children}</Text>
    </View>
  )
}
export function AvisoNeutro({ titulo, children }) {
  return (
    <View style={estilosAviso.neutro}>
      {titulo ? <Text style={estilosAviso.titulo}>{titulo}</Text> : null}
      <Text style={[estilosTexto.texto, { fontSize: 14, lineHeight: 20 }]}>{children}</Text>
    </View>
  )
}
export function AvisoDemo({ children }) {
  return (
    <View style={estilosAviso.demo}>
      <Text style={{ fontFamily: fuente.texto, fontSize: 13.5, lineHeight: 19, color: color.crema }}>
        <Text style={{ fontFamily: fuente.textoBold, color: color.mostaza }}>Modo demostración. </Text>
        {children}
      </Text>
    </View>
  )
}
export function AvisoPrivado({ children }) {
  return (
    <View style={[estilosAviso.ia, { backgroundColor: color.verdeSuave }]}>
      <Text style={{ fontFamily: fuente.texto, fontSize: 13.5, lineHeight: 19, color: '#24502D', flex: 1 }}>{children}</Text>
    </View>
  )
}
const estilosAviso = StyleSheet.create({
  ia: { flexDirection: 'row', gap: 10, backgroundColor: color.rojoSuave, borderRadius: radio.sm, padding: 12, alignItems: 'flex-start' },
  textoIA: { flex: 1, fontFamily: fuente.texto, fontSize: 13.5, lineHeight: 19, color: color.borgona },
  cocina: { borderLeftWidth: 4, borderLeftColor: color.mostaza, backgroundColor: color.mostazaSuave, padding: 12, borderTopRightRadius: radio.sm, borderBottomRightRadius: radio.sm },
  titulo: { fontFamily: fuente.textoBold, fontSize: 12, letterSpacing: 0.7, textTransform: 'uppercase', color: color.carbon, marginBottom: 2 },
  neutro: { backgroundColor: color.papel, borderWidth: 1, borderColor: color.linea, borderRadius: radio.sm, padding: 12 },
  demo: { backgroundColor: color.carbon, borderRadius: radio.sm, padding: 12 },
})

/* ---------- Toast con anuncio accesible ---------- */
const ContextoToast = createContext(() => {})
export function ProveedorToast({ children }) {
  const [msg, setMsg] = useState(null)
  const v = useRef(new Animated.Value(0)).current
  const timer = useRef()
  const insets = useSafeAreaInsets()
  useEffect(() => () => clearTimeout(timer.current), []) // sin temporizadores vivos tras desmontar
  const mostrar = useCallback(
    (texto, acento = '') => {
      clearTimeout(timer.current)
      setMsg((previo) => (previo && previo.texto === texto ? previo : { texto, acento }))
      // iOS: anuncio explícito. Android: lo anuncia la región viva del aviso (antes se anunciaba dos veces).
      if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility?.(texto)
      Animated.timing(v, { toValue: 1, duration: t.media, useNativeDriver: true }).start()
      timer.current = setTimeout(() => Animated.timing(v, { toValue: 0, duration: t.media, useNativeDriver: true }).start(() => setMsg(null)), 2200)
    },
    [v],
  )
  return (
    <ContextoToast.Provider value={mostrar}>
      {children}
      {msg && (
        <Animated.View
          pointerEvents="none"
          accessibilityLiveRegion="polite"
          style={{ position: 'absolute', left: 16, right: 16, bottom: insets.bottom + 84, backgroundColor: color.carbon, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }] }}
        >
          <Text maxFontSizeMultiplier={1.4} style={{ fontFamily: fuente.textoSemi, fontSize: 14, color: color.crema, flex: 1 }}>{msg.texto}</Text>
          {msg.acento ? <Text style={{ color: color.mostaza, fontFamily: fuente.textoBold }}>{msg.acento}</Text> : null}
        </Animated.View>
      )}
    </ContextoToast.Provider>
  )
}
export const useToast = () => useContext(ContextoToast)

/* ---------- Diálogo (hoja inferior) ---------- */
export function Dialogo({ visible, titulo, children, onCerrar }) {
  const insets = useSafeAreaInsets()
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onCerrar} statusBarTranslucent>
      <Pressable style={{ flex: 1, backgroundColor: 'rgba(37,35,32,.45)', justifyContent: 'flex-end' }} onPress={onCerrar} accessibilityLabel="Cerrar">
        <Pressable onPress={() => {}} accessibilityViewIsModal style={{ backgroundColor: color.crema, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 20 + insets.bottom, gap: 12 }}>
          <Text accessibilityRole="header" style={[estilosTexto.titulo, { fontSize: 24 }]}>{titulo}</Text>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  )
}

export function franjaDelDia(fecha = new Date()) {
  const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
  const h = fecha.getHours()
  const franja = h < 5 ? 'de madrugada' : h < 12 ? 'por la mañana' : h < 19 ? 'por la tarde' : 'por la noche'
  return `${dias[fecha.getDay()]} ${franja}`
}
