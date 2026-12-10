// Navegación propia de CocinaU (sin react-navigation ni react-native-screens), pensada para Expo Snack:
// · 4 pestañas que conservan su estado (las visitadas siguen montadas, ocultas).
// · Pantallas apiladas encima (Preferencias desde abajo, Detalle desde la derecha) con transición nativa
//   (Animated + useNativeDriver), gesto de volver desde el borde izquierdo y botón «atrás» de Android.
// · Sin animaciones si el sistema pide reducir el movimiento.
// Las pantallas reciben las mismas props que antes: navigation.navigate(nombre, params), navigation.goBack() y route.params.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Animated, BackHandler, Easing, Keyboard, PanResponder, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Despensa from './pantallas/Despensa.js'
import Preferencias from './pantallas/Preferencias.js'
import Recetas from './pantallas/Recetas.js'
import Detalle from './pantallas/Detalle.js'
import Favoritas from './pantallas/Favoritas.js'
import Ajustes from './pantallas/Ajustes.js'
import { IcoCasa, IcoCorazon, IcoLibro, IcoPersona } from './componentes/Iconos.js'
import { useMovimientoReducido } from './componentes/Base.js'
import { color, fuente } from './tema.js'

const PESTANAS = [
  { nombre: 'Despensa', Pantalla: Despensa, Icono: IcoCasa },
  { nombre: 'Recetas', Pantalla: Recetas, Icono: IcoLibro },
  { nombre: 'Favoritas', Pantalla: Favoritas, Icono: IcoCorazon },
  { nombre: 'Ajustes', Pantalla: Ajustes, Icono: IcoPersona },
]
const APILADAS = {
  Preferencias: { Pantalla: Preferencias, desde: 'abajo' },
  Detalle: { Pantalla: Detalle, desde: 'derecha' },
}
const DURACION = 280
let siguienteClave = 1

/** Barra de pestañas propia: papel, etiqueta activa en rojo y punto mostaza. Respeta el área segura inferior. */
function BarraPestanas({ activa, alPulsar }) {
  const insets = useSafeAreaInsets()
  return (
    <View accessibilityRole="tablist" style={[estilos.barra, { paddingBottom: insets.bottom }]}>
      {PESTANAS.map(({ nombre, Icono }) => {
        const sel = activa === nombre
        return (
          <Pressable
            key={nombre}
            accessibilityRole="tab"
            accessibilityState={{ selected: sel }}
            accessibilityLabel={nombre}
            onPress={() => alPulsar(nombre)}
            style={estilos.pestana}
          >
            {sel && <View style={estilos.punto} />}
            <Icono color={sel ? color.rojo : color.gris} />
            <Text style={[estilos.etiqueta, { color: sel ? color.rojo : color.gris }]} maxFontSizeMultiplier={1.3}>{nombre}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}

/** Una pantalla apilada con su transición de entrada/salida y, si entra desde la derecha, gesto de volver. */
function Tarjeta({ entrada, saliendo, desde, reducido, alTerminarSalida, alGestoVolver, children }) {
  const { width, height } = useWindowDimensions()
  const v = useRef(new Animated.Value(entrada && !reducido ? 0 : 1)).current
  const arrastre = useRef(new Animated.Value(0)).current
  const cb = useRef({})
  cb.current = { alTerminarSalida, alGestoVolver }

  useEffect(() => {
    if (entrada && !reducido) Animated.timing(v, { toValue: 1, duration: DURACION, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start()
  }, [entrada, reducido, v])

  useEffect(() => {
    if (!saliendo) return
    if (reducido) return cb.current.alTerminarSalida()
    Animated.timing(v, { toValue: 0, duration: DURACION - 40, easing: Easing.in(Easing.cubic), useNativeDriver: true }).start(() => cb.current.alTerminarSalida())
  }, [saliendo, reducido, v])

  const gesto = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (e, g) => desde === 'derecha' && !reducido && g.x0 < 28 && g.dx > 8 && Math.abs(g.dy) < 20,
        onPanResponderMove: (e, g) => arrastre.setValue(Math.max(0, g.dx)),
        onPanResponderRelease: (e, g) => {
          if (g.dx > width * 0.33 || g.vx > 0.6) {
            Animated.timing(arrastre, { toValue: width, duration: 180, useNativeDriver: true }).start(() => cb.current.alGestoVolver())
          } else {
            Animated.spring(arrastre, { toValue: 0, useNativeDriver: true, bounciness: 0 }).start()
          }
        },
        onPanResponderTerminate: () => Animated.spring(arrastre, { toValue: 0, useNativeDriver: true, bounciness: 0 }).start(),
      }),
    [desde, reducido, width, arrastre]
  )

  const transform =
    desde === 'abajo'
      ? [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [height, 0] }) }]
      : [{ translateX: Animated.add(v.interpolate({ inputRange: [0, 1], outputRange: [width, 0] }), arrastre) }]
  return (
    <Animated.View style={[StyleSheet.absoluteFill, estilos.tarjeta, { transform }]} {...gesto.panHandlers}>
      {children}
    </Animated.View>
  )
}

export default function Navegacion() {
  const reducido = useMovimientoReducido()
  const [activa, setActiva] = useState('Despensa')
  const [visitadas, setVisitadas] = useState(['Despensa'])
  const [paramsPestana, setParamsPestana] = useState({})
  const [pila, setPila] = useState([]) // [{ clave, nombre, params, saliendo }]
  const [teclado, setTeclado] = useState(false)
  const pilaRef = useRef(pila)
  pilaRef.current = pila
  const activaRef = useRef(activa)
  activaRef.current = activa

  const irAPestana = useCallback((nombre, params) => {
    setActiva(nombre)
    setVisitadas((v) => (v.includes(nombre) ? v : [...v, nombre]))
    if (params !== undefined) setParamsPestana((p) => ({ ...p, [nombre]: params }))
    // Como en una pila nativa: ir a una pestaña cierra las pantallas apiladas.
    setPila((p) => p.map((t) => ({ ...t, saliendo: true })))
  }, [])

  const navigation = useMemo(
    () => ({
      navigate(nombre, params) {
        if (APILADAS[nombre]) {
          setPila((p) => {
            const vivas = p.filter((t) => !t.saliendo)
            const tope = vivas[vivas.length - 1]
            if (tope && tope.nombre === nombre) return p.map((t) => (t === tope ? { ...t, params } : t))
            return [...p, { clave: `p${siguienteClave++}`, nombre, params }]
          })
        } else if (PESTANAS.some((t) => t.nombre === nombre)) {
          irAPestana(nombre, params)
        }
      },
      goBack() {
        const vivas = pilaRef.current.filter((t) => !t.saliendo)
        if (!vivas.length) return false
        const tope = vivas[vivas.length - 1]
        setPila((p) => p.map((t) => (t.clave === tope.clave ? { ...t, saliendo: true } : t)))
        return true
      },
      canGoBack: () => pilaRef.current.some((t) => !t.saliendo),
    }),
    [irAPestana]
  )

  const quitar = useCallback((clave) => setPila((p) => p.filter((t) => t.clave !== clave)), [])

  // Botón «atrás» de Android: cierra la pantalla apilada; si no hay, vuelve a Despensa; si ya está ahí, sale.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (navigation.goBack()) return true
      if (activaRef.current !== 'Despensa') {
        irAPestana('Despensa')
        return true
      }
      return false
    })
    return () => sub.remove()
  }, [navigation, irAPestana])

  // Oculta la barra de pestañas mientras el teclado está abierto (más espacio para escribir).
  useEffect(() => {
    const ev = Platform.OS === 'ios' ? ['keyboardWillShow', 'keyboardWillHide'] : ['keyboardDidShow', 'keyboardDidHide']
    const a = Keyboard.addListener(ev[0], () => setTeclado(true))
    const b = Keyboard.addListener(ev[1], () => setTeclado(false))
    return () => {
      a.remove()
      b.remove()
    }
  }, [])

  const hayPila = pila.some((t) => !t.saliendo)
  return (
    <View style={[estilos.raiz, { overflow: 'hidden' }]}>
      <View style={estilos.raiz} aria-hidden={hayPila} accessibilityElementsHidden={hayPila} importantForAccessibility={hayPila ? 'no-hide-descendants' : 'auto'}>
        <View style={estilos.raiz}>
          {PESTANAS.filter((t) => visitadas.includes(t.nombre)).map(({ nombre, Pantalla }) => (
            <View key={nombre} style={[estilos.raiz, { display: activa === nombre ? 'flex' : 'none' }]}>
              <Pantalla navigation={navigation} route={{ name: nombre, params: paramsPestana[nombre] }} />
            </View>
          ))}
        </View>
        {!teclado && <BarraPestanas activa={activa} alPulsar={(n) => n !== activa && irAPestana(n)} />}
      </View>
      {pila.map((t, i) => {
        const { Pantalla, desde } = APILADAS[t.nombre]
        const tapada = pila.slice(i + 1).some((o) => !o.saliendo)
        return (
          <View key={t.clave} style={StyleSheet.absoluteFill} pointerEvents={t.saliendo ? 'none' : 'auto'} aria-hidden={tapada || !!t.saliendo} accessibilityElementsHidden={tapada || !!t.saliendo} importantForAccessibility={tapada || t.saliendo ? 'no-hide-descendants' : 'auto'}>
            <Tarjeta entrada desde={desde} reducido={reducido} saliendo={!!t.saliendo} alTerminarSalida={() => quitar(t.clave)} alGestoVolver={() => quitar(t.clave)}>
              <Pantalla navigation={navigation} route={{ name: t.nombre, params: t.params }} />
            </Tarjeta>
          </View>
        )
      })}
    </View>
  )
}

const estilos = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: color.crema },
  tarjeta: { backgroundColor: color.crema, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: -2, height: 0 }, elevation: 8 },
  barra: { flexDirection: 'row', backgroundColor: color.papel, borderTopWidth: 1, borderTopColor: color.linea },
  pestana: { flex: 1, minHeight: 60, alignItems: 'center', justifyContent: 'center', gap: 3 },
  punto: { position: 'absolute', top: 8, right: '32%', width: 6, height: 6, borderRadius: 3, backgroundColor: color.mostaza },
  etiqueta: { fontFamily: fuente.textoSemi, fontSize: 11.5 },
})
