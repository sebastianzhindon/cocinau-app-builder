import { useEffect, useRef, useState } from 'react'
import { AccessibilityInfo, Animated, Easing, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { useCocinaU } from '../lib/estado.js'
import { INGREDIENTES_FRECUENTES } from '../lib/despensa.js'
import { clave } from '../compartido/texto.js'
import { LIMITES, UTENSILIOS, PRESUPUESTOS, DIETAS } from '../compartido/reglas.js'
import { Marca } from '../componentes/Marca.js'
import { Aparecer, AvisoNeutro, Boton, BotonIcono, Chip, Enlace, T, Titular, franjaDelDia, useMovimientoReducido, vibrarSuave } from '../componentes/Base.js'
import { IcoAjustes, IcoFlecha, IcoMas, IcoX } from '../componentes/Iconos.js'
import { PlatoIlustrado } from '../componentes/PlatoIlustrado.js'
import { Pad, Pantalla } from '../componentes/Pantalla.js'
import { color, fuente, radio, MIN_TACTIL } from '../tema.js'

export function resumenPreferencias(p) {
  const ut = p.utensilios.map((u) => UTENSILIOS.find((x) => x.id === u)?.etiqueta.toLowerCase()).filter(Boolean)
  const utTexto = ut.length > 1 ? `${ut.slice(0, -1).join(', ')} y ${ut.at(-1)}` : ut[0]
  const partes = [`${p.tiempoMax} min`, p.dificultad === 'facil' ? 'Fácil' : 'Media', PRESUPUESTOS.find((x) => x.id === p.presupuestoExtra)?.etiqueta, utTexto]
  const restr = (p.dieta?.length ?? 0) + (p.alergias?.length ?? 0) + (p.alergiasOtras?.length ?? 0)
  if (p.dieta?.length) partes.push(p.dieta.map((d) => DIETAS.find((x) => x.id === d)?.etiqueta.toLowerCase()).join(', '))
  else if (restr) partes.push(`${restr} restricción${restr > 1 ? 'es' : ''}`)
  return partes.filter(Boolean).join(' · ')
}

/** Fila de ingrediente con entrada (destello mostaza) y salida animadas. */
function Fila({ item, nuevo, destello, onQuitar }) {
  const reducido = useMovimientoReducido()
  const entrada = useRef(new Animated.Value(nuevo && !reducido ? 0 : 1)).current
  const brillo = useRef(new Animated.Value(0)).current
  useEffect(() => {
    if (reducido) return
    if (nuevo) {
      brillo.setValue(1)
      Animated.parallel([
        Animated.timing(entrada, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(brillo, { toValue: 0, duration: 900, delay: 200, useNativeDriver: false }),
      ]).start()
    }
  }, [nuevo, entrada, brillo, reducido])
  useEffect(() => {
    if (!destello || reducido) return
    brillo.setValue(1)
    Animated.timing(brillo, { toValue: 0, duration: 800, useNativeDriver: false }).start()
  }, [destello, brillo, reducido])
  function quitar() {
    if (reducido) return onQuitar(item)
    Animated.timing(entrada, { toValue: 0, duration: 220, easing: Easing.in(Easing.quad), useNativeDriver: false }).start(() => onQuitar(item))
  }
  return (
    <Animated.View
      style={[
        estilos.fila,
        {
          opacity: entrada,
          transform: [{ translateX: entrada.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }],
          backgroundColor: brillo.interpolate({ inputRange: [0, 1], outputRange: ['rgba(246,233,204,0)', 'rgba(246,233,204,1)'] }),
        },
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
        <View style={estilos.punto} />
        <Text style={estilos.nombre}>{item.nombre}</Text>
      </View>
      <Pressable onPress={quitar} accessibilityRole="button" accessibilityLabel={`Quitar ${item.nombre}`} hitSlop={6} style={({ pressed }) => [estilos.quitar, pressed && { backgroundColor: color.rojoSuave }]}>
        <IcoX />
      </Pressable>
    </Animated.View>
  )
}

export default function Despensa({ navigation }) {
  const { estado, agregar, quitar, persistente, errorGuardado } = useCocinaU()
  const [texto, setTexto] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [nuevo, setNuevo] = useState(null)
  const [destello, setDestello] = useState(null)
  const entrada = useRef()
  const despensa = estado.despensa
  const nombres = new Set(despensa.map((i) => clave(i.nombre)))
  const rapidos = INGREDIENTES_FRECUENTES.filter((f) => !nombres.has(clave(f)))
  const suficientes = despensa.length >= LIMITES.minIngredientes

  // En iOS la región viva no se anuncia: se anuncia una vez de forma explícita (en Android la anuncia la región viva).
  function avisar(texto) {
    setMensaje(texto)
    if (texto && Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility?.(texto)
  }

  function intentar(valor) {
    const r = agregar(valor)
    avisar(r.mensaje)
    if (r.ok) {
      setNuevo(r.item.id)
      vibrarSuave()
    } else if (r.duplicado) {
      const item = despensa.find((i) => clave(i.nombre) === clave(r.duplicado))
      setDestello(item ? `${item.id}:${Date.now()}` : null)
    }
    return r.ok
  }
  function enviar() {
    if (intentar(texto)) setTexto('')
  }
  function cocinar() {
    if (!suficientes) return setMensaje(`Agrega al menos ${LIMITES.minIngredientes} ingredientes`)
    navigation.navigate('Recetas', { pedir: Date.now() })
  }

  return (
    <Pantalla
      dock={<Boton titulo="¿Qué cocino?" onPress={cocinar} desactivado={!suficientes} icono={<IcoFlecha color={suficientes ? '#fff' : color.textoDesactivado} />} accessibilityHint={suficientes ? 'Busca recetas con tu despensa' : `Necesitas al menos ${LIMITES.minIngredientes} ingredientes`} />}
    >
      <Pad style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Marca />
        <BotonIcono etiqueta="Preferencias de cocina" onPress={() => navigation.navigate('Preferencias')}><IcoAjustes /></BotonIcono>
      </Pad>
      <Pad style={{ marginTop: 18 }}>
        <Aparecer><T v="eyebrow">{franjaDelDia()}</T></Aparecer>
        <Titular partes={['¿Qué hay en tu cocina ', { em: 'hoy?' }]} />
        <Aparecer retraso={250}><T v="lead" style={{ marginTop: 8 }}>Anota lo que tienes. Nosotros pensamos el plato.</T></Aparecer>
        {!persistente || errorGuardado ? <View style={{ marginTop: 12 }}><AvisoNeutro titulo="No se pudo guardar">El almacenamiento del teléfono no respondió. Tus cambios podrían perderse al cerrar.</AvisoNeutro></View> : null}
        <View style={estilos.agregador}>
          <TextInput
            ref={entrada}
            value={texto}
            onChangeText={setTexto}
            onSubmitEditing={enviar}
            placeholder="Ej.: plátano verde"
            placeholderTextColor={color.gris}
            maxLength={LIMITES.maxLargoIngrediente}
            returnKeyType="done"
            blurOnSubmit={false}
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Agregar ingrediente"
            style={estilos.input}
          />
          <Pressable onPress={enviar} accessibilityRole="button" accessibilityLabel="Agregar" style={({ pressed }) => [estilos.mas, pressed && { transform: [{ scale: 0.9 }], backgroundColor: color.borgona }]}>
            <IcoMas />
          </Pressable>
        </View>
        <Text accessibilityLiveRegion="polite" style={estilos.mensaje}>{mensaje}</Text>
      </Pad>
      {rapidos.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 20, gap: 8, paddingVertical: 4 }} accessibilityLabel="Ingredientes frecuentes">
          {rapidos.map((r) => <Chip key={r} texto={`+ ${r}`} discontinuo onPress={() => intentar(r)} accessibilityLabel={`Agregar ${r}`} />)}
        </ScrollView>
      )}
      <Pad>
        <View style={estilos.cabecera}>
          <T v="seccion" accessibilityRole="header">Tu despensa</T>
          <T v="nota">{despensa.length} ingrediente{despensa.length === 1 ? '' : 's'}</T>
        </View>
        {despensa.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 12, gap: 6 }}>
            <PlatoIlustrado tipo="otro" tamano={120} />
            <T v="lead" style={{ textAlign: 'center' }}>Tu despensa está vacía. Agrega lo que tienes en casa.</T>
          </View>
        ) : (
          <View accessibilityLabel="Ingredientes en tu despensa">
            {despensa.map((i) => (
              <Fila key={i.id} item={i} nuevo={nuevo === i.id} destello={destello?.startsWith(`${i.id}:`) ? destello : null} onQuitar={(it) => avisar(quitar(it.id).mensaje)} />
            ))}
          </View>
        )}
        <View style={estilos.prefs}>
          <View style={{ flex: 1 }}>
            <T v="etiqueta">Cocinas con</T>
            <T style={{ fontSize: 14, lineHeight: 20 }}>{resumenPreferencias(estado.preferencias)}</T>
          </View>
          <Enlace titulo={estado.preferenciasGuardadas ? 'Cambiar' : 'Ajustar'} onPress={() => navigation.navigate('Preferencias')} accessibilityLabel="Cambiar preferencias de cocina" />
        </View>
        {!estado.preferenciasGuardadas && <T v="nota" style={{ marginTop: 8 }}>Usamos valores predeterminados hasta que ajustes tus preferencias.</T>}
      </Pad>
    </Pantalla>
  )
}

const estilos = StyleSheet.create({
  agregador: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: color.papel, borderWidth: 1.5, borderColor: color.carbon, borderRadius: radio.pastilla, paddingLeft: 18, paddingRight: 4, paddingVertical: 4, marginTop: 20 },
  input: { flex: 1, minHeight: MIN_TACTIL, fontFamily: fuente.texto, fontSize: 16, color: color.carbon, ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : null) }, // el foco lo indica el borde del contenedor
  mas: { width: MIN_TACTIL, height: MIN_TACTIL, borderRadius: 22, backgroundColor: color.rojo, alignItems: 'center', justifyContent: 'center' },
  mensaje: { minHeight: 20, fontFamily: fuente.textoMedio, fontSize: 13, color: color.borgona, marginTop: 8, marginHorizontal: 4 },
  cabecera: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 20, marginBottom: 4 },
  fila: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 54, borderBottomWidth: 1, borderBottomColor: color.linea, gap: 10, paddingRight: 2 },
  punto: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.mostaza },
  nombre: { fontFamily: fuente.textoMedio, fontSize: 16, color: color.carbon, flexShrink: 1 },
  quitar: { width: MIN_TACTIL, height: MIN_TACTIL, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  prefs: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 18, padding: 14, borderRadius: radio.md, backgroundColor: color.papel, borderWidth: 1, borderColor: color.linea },
})
