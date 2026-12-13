import { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import NetInfo from '@react-native-community/netinfo'
import { MARCA } from '../componentes/imagenes.js'
import { useCocinaU } from '../lib/estado.js'
import { pedirRecetas, comprobarLimites, consultasRestantes, MAX_SOLICITUDES_DIA } from '../lib/clienteIA.js'
import { API_URL } from '../config.js'
import { recetasDeRespaldo } from '../lib/recetario.js'
import { estadoIngrediente } from '../lib/despensa.js'
import { UTENSILIOS } from '../compartido/reglas.js'
import { AvisoDemo, AvisoIA, AvisoNeutro, Boton, BotonIcono, Chip, Enlace, T, Titular, useMovimientoReducido, useToast } from '../componentes/Base.js'
import { IcoAtras, IcoReloj, IcoSig } from '../componentes/Iconos.js'
import { FotoPlato, PlatoIlustrado, TONOS } from '../componentes/PlatoIlustrado.js'
import { Pad, Pantalla } from '../componentes/Pantalla.js'
import { color, fuente, radio, MIN_TACTIL } from '../tema.js'

export const utensiliosTexto = (ids = []) => ids.map((u) => UTENSILIOS.find((x) => x.id === u)?.etiqueta).filter(Boolean).join(' y ') || 'Sin utensilios'
const costo = (c) => (c > 0 ? `≈ $${Number(c).toFixed(2)} extra` : '$0 extra')
const FASES = [
  { id: 'preparando', titulo: ['Revisando tu ', { em: 'despensa…' }] },
  { id: 'consultando', titulo: ['Pensando ', { em: 'ideas' }, ' con lo que tienes…'] },
  { id: 'filtrando', titulo: ['Cuidando tus ', { em: 'restricciones…' }] },
]

const VAPOR = { uri: MARCA['sarten-vapor'] }
const SARTEN = { uri: MARCA['sarten-cuerpo'] }

function Sarten() {
  const reducido = useMovimientoReducido()
  const v = useRef(new Animated.Value(0)).current
  useEffect(() => {
    if (reducido) return
    const bucle = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]))
    bucle.start()
    return () => bucle.stop()
  }, [v, reducido])
  return (
    <View style={{ width: 120, height: 120, marginBottom: 18 }}>
      <Animated.View style={{ position: 'absolute', inset: 0, opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.25, 1] }), transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [6, -6] }) }] }}>
        <Image source={VAPOR} style={{ width: 120, height: 120 }} accessibilityElementsHidden importantForAccessibility="no" />
      </Animated.View>
      <Animated.View style={{ position: 'absolute', inset: 0, transform: [{ rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-3deg'] }) }] }}>
        <Image source={SARTEN} style={{ width: 120, height: 120 }} accessibilityElementsHidden importantForAccessibility="no" />
      </Animated.View>
    </View>
  )
}

function Generando({ fase, n }) {
  const idx = Math.max(0, FASES.findIndex((f) => f.id === fase))
  const pasos = [`${n} ingrediente${n === 1 ? '' : 's'} leídos`, 'Consulta sin tu dieta ni tus alergias', 'Filtrando las recetas en tu teléfono']
  return (
    <Pantalla desplazable={false}>
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 28 }} accessibilityLiveRegion="polite" accessibilityLabel={`Generando recetas: ${pasos[idx]}`}>
        <Sarten />
        <Titular key={fase} partes={FASES[idx].titulo} />
        <View style={{ marginTop: 22, gap: 12 }}>
          {pasos.map((p, i) => (
            <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={[estilos.circulo, i < idx && { backgroundColor: color.rojo, borderColor: color.rojo }, i === idx && { borderColor: color.rojo }]}>
                {i < idx ? <Text style={{ color: '#fff', fontSize: 11, fontFamily: fuente.textoBold }}>✓</Text> : null}
              </View>
              <T style={{ fontSize: 14, color: i <= idx ? color.carbon : color.gris }}>{p}</T>
            </View>
          ))}
        </View>
      </View>
    </Pantalla>
  )
}

function Origen({ r }) {
  if (r.origen === 'simulado') return <AvisoDemo>{r.demoLocal ? 'Aún no hay servidor configurado: son recetas de ejemplo generadas en el teléfono, ' : 'Son recetas de ejemplo para probar la app: '}<Text style={{ fontFamily: fuente.textoBold }}>no</Text> fueron creadas por inteligencia artificial.</AvisoDemo>
  if (r.origen === 'recetario') return <AvisoNeutro titulo="Recetario de CocinaU">{r.mensaje}</AvisoNeutro>
  return <AvisoIA>Generadas con IA a partir de tu despensa. Pueden tener errores: revisa ingredientes y alergias antes de cocinar.{r.descartadas ? ` Descartamos ${r.descartadas} idea${r.descartadas > 1 ? 's' : ''} que no pasaron tus filtros.` : ''}</AvisoIA>
}

function Cabecera({ navigation, texto }) {
  return (
    <Pad style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <BotonIcono etiqueta="Volver a la despensa" onPress={() => navigation.navigate('Despensa')}><IcoAtras /></BotonIcono>
      <T v="eyebrow">{texto}</T>
      <View style={{ width: MIN_TACTIL }} />
    </Pad>
  )
}

export default function Recetas({ navigation, route }) {
  const { estado, registrarSolicitud, guardarResultado, agregar } = useCocinaU()
  const toast = useToast()
  const [fase, setFase] = useState(null)
  const [aviso, setAviso] = useState('')
  const enCurso = useRef(false)
  const ultimoPedido = useRef(null)
  const nombres = estado.despensa.map((i) => i.nombre)
  const r = estado.ultimas

  const pedir = useCallback(async () => {
    if (enCurso.current) return
    if (nombres.length < 2) return setAviso('Agrega al menos 2 ingredientes en tu despensa.')
    const limite = comprobarLimites(estado.uso)
    if (limite?.motivo === 'espera') return setAviso(`Espera ${Math.ceil(limite.restanteMs / 1000)} s antes de pedir otras ideas.`)
    setAviso('')
    if (limite?.motivo === 'tope_diario') {
      const { recetas, sugerencias } = recetasDeRespaldo(nombres, estado.preferencias)
      return guardarResultado({ estado: recetas.length ? 'respaldo' : 'vacio', origen: 'recetario', recetas, sugerencias, mensaje: `Usaste las ${MAX_SOLICITUDES_DIA} consultas a la IA de hoy en este teléfono. Se renuevan a medianoche (00:00, hora de tu teléfono). Mientras, aquí tienes el recetario.` })
    }
    enCurso.current = true
    setFase('preparando')
    const inicio = Date.now()
    let enLinea = true
    try {
      const red = await NetInfo.fetch()
      enLinea = red.isConnected !== false && red.isInternetReachable !== false
    } catch {}
    if (enLinea) registrarSolicitud()
    const resultado = await pedirRecetas(nombres, estado.preferencias, { enLinea, alFase: setFase })
    const minimo = 900 - (Date.now() - inicio) // evita un parpadeo si la respuesta es instantánea
    if (minimo > 0) await new Promise((ok) => setTimeout(ok, minimo))
    guardarResultado(resultado)
    setFase(null)
    enCurso.current = false
  }, [nombres, estado.uso, estado.preferencias, registrarSolicitud, guardarResultado])

  useEffect(() => {
    const p = route?.params?.pedir
    if (p && p !== ultimoPedido.current) {
      ultimoPedido.current = p
      pedir()
    }
  }, [route?.params?.pedir, pedir])

  if (fase) return <Generando fase={fase} n={nombres.length} />

  if (!r) {
    return (
      <Pantalla>
        <Cabecera navigation={navigation} texto="Recetas" />
        <Pad style={{ marginTop: 14, gap: 14 }}>
          <Titular partes={['Aún no pides ', { em: 'recetas.' }]} />
          <T v="lead">Anota lo que tienes en tu despensa y toca «¿Qué cocino?».</T>
          {aviso ? <Text style={estilos.aviso}>{aviso}</Text> : null}
          <Boton titulo="Ir a mi despensa" onPress={() => navigation.navigate('Despensa')} />
        </Pad>
      </Pantalla>
    )
  }

  if (r.estado === 'vacio') {
    return (
      <Pantalla>
        <Cabecera navigation={navigation} texto="Recetas" />
        <Pad style={{ marginTop: 14, gap: 14 }}>
          <Titular partes={['No encontramos ', { em: 'recetas' }, ' con esto.']} />
          {r.origen === 'recetario' ? <Origen r={r} /> : <T v="lead">{r.mensaje}</T>}
          {r.sugerencias?.length > 0 && (
            <>
              <T v="lead">Agregar alguno de estos ampliaría tus opciones:</T>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {r.sugerencias.map((s) => <Chip key={s} texto={`+ ${s}`} onPress={() => { const x = agregar(s); toast(x.mensaje || `Ya tienes ${s}`) }} accessibilityLabel={`Agregar ${s} a la despensa`} />)}
              </View>
            </>
          )}
          <Boton titulo="Editar mi despensa" variante="secundario" onPress={() => navigation.navigate('Despensa')} />
        </Pad>
      </Pantalla>
    )
  }

  const [primera, ...otras] = r.recetas
  const conteo = primera.ingredientes.filter((i) => estadoIngrediente(i.nombre, nombres, i.clave) === 'tiene').length
  const abrir = (receta) => navigation.navigate('Detalle', { id: receta.id })

  return (
    <Pantalla>
      <Cabecera navigation={navigation} texto={`${r.recetas.length} idea${r.recetas.length > 1 ? 's' : ''} para ti`} />
      <Pad style={{ marginTop: 10 }}>
        <Titular partes={r.origen === 'recetario' ? ['Del recetario, ', { em: 'para hoy.' }] : ['Con lo que tienes, ', { em: 'sale esto.' }]} />
        <Pressable onPress={() => abrir(primera)} accessibilityRole="button" accessibilityLabel={`Ver receta: ${primera.titulo}, ${primera.tiempoMin} minutos`} style={({ pressed }) => ({ marginTop: 16, transform: [{ scale: pressed ? 0.985 : 1 }] })}>
          <FotoPlato tipo={primera.tipo} alto={250}>
            {conteo > 0 && <View style={estilos.sello}><Text style={estilos.selloTexto} maxFontSizeMultiplier={1.3}>Usa {conteo} de tus {nombres.length} ingredientes</Text></View>}
          </FotoPlato>
          <T v="titulo" style={{ marginTop: 14, marginBottom: 8 }}>{primera.titulo}</T>
          <View style={estilos.meta}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}><IcoReloj /><T v="nota" style={{ fontSize: 13.5 }}>{primera.tiempoMin} min</T></View>
            <T v="nota" style={{ fontSize: 13.5 }}>{primera.dificultad === 'media' ? 'Media' : 'Fácil'}</T>
            <T v="nota" style={{ fontSize: 13.5 }}>{costo(primera.costoExtra)}</T>
            <T v="nota" style={{ fontSize: 13.5 }}>{utensiliosTexto(primera.utensilios)}</T>
          </View>
        </Pressable>
        <View style={{ marginTop: 16 }}><Origen r={r} /></View>
        {otras.length > 0 && (
          <View style={estilos.otras}>
            <T v="etiqueta" style={{ marginTop: 12, marginBottom: 2 }}>Otras ideas</T>
            {otras.map((o, i) => (
              <Pressable key={o.id} onPress={() => abrir(o)} accessibilityRole="button" accessibilityLabel={`Ver receta: ${o.titulo}, ${o.tiempoMin} minutos`} style={({ pressed }) => [estilos.fila, pressed && { backgroundColor: color.papel }]}>
                <Text style={estilos.numero} numberOfLines={1} maxFontSizeMultiplier={1.2} accessibilityElementsHidden importantForAccessibility="no">{String(i + 2).padStart(2, '0')}</Text>
                <View style={[estilos.mini, { backgroundColor: TONOS[o.tipo] ?? TONOS.otro }]}><PlatoIlustrado tipo={o.tipo} tamano={36} /></View>
                <View style={{ flex: 1 }}>
                  <T v="fuerte">{o.titulo}</T>
                  <T v="nota">{o.tiempoMin} min · {o.dificultad === 'media' ? 'Media' : 'Fácil'} · {utensiliosTexto(o.utensilios).toLowerCase()}</T>
                </View>
                <IcoSig />
              </Pressable>
            ))}
          </View>
        )}
        <View style={{ alignItems: 'center', marginTop: 16, gap: 4 }}>
          <Enlace titulo="↻ Ver otras ideas" onPress={pedir} accessibilityLabel="Ver otras ideas de recetas" />
          {API_URL ? <T v="nota" style={{ textAlign: 'center' }}>{textoRestantes(consultasRestantes(estado.uso))}</T> : null}
          <Text accessibilityLiveRegion="polite" maxFontSizeMultiplier={1.4} style={estilos.aviso}>{aviso}</Text>
        </View>
      </Pad>
    </Pantalla>
  )
}

/** Consultas con IA que quedan hoy en este teléfono; se renuevan a medianoche local. */
export function textoRestantes(n) {
  if (n <= 0) return 'Sin consultas a la IA por hoy en este teléfono · se renuevan a las 00:00'
  return `Te ${n === 1 ? 'queda 1 consulta' : `quedan ${n} consultas`} a la IA hoy en este teléfono`
}

const estilos = StyleSheet.create({
  circulo: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: '#C9BFB1', alignItems: 'center', justifyContent: 'center' },
  aviso: { fontFamily: fuente.textoMedio, fontSize: 13, color: color.borgona, textAlign: 'center' },
  sello: { position: 'absolute', top: 12, left: 12, backgroundColor: color.mostaza, borderRadius: radio.pastilla, paddingHorizontal: 10, paddingVertical: 6 },
  selloTexto: { fontFamily: fuente.textoBold, fontSize: 12, color: color.carbon },
  meta: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 4, alignItems: 'center' },
  otras: { marginTop: 22, borderTopWidth: 1.5, borderTopColor: color.carbon },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.linea, minHeight: 66 },
  // Sin ancho fijo: con 36 px, «02» y «03» en cursiva se partían en dos líneas en iPhone (E-A2F-01).
  numero: { fontFamily: fuente.tituloCursiva, fontSize: 24, lineHeight: 30, color: color.rojo, minWidth: 34, paddingRight: 2, flexShrink: 0 },
  mini: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
})
