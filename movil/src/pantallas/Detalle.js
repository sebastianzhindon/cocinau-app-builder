import { useRef, useState } from 'react'
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCocinaU } from '../lib/estado.js'
import { buscarEnRecetario } from '../lib/recetario.js'
import { estadoIngrediente } from '../lib/despensa.js'
import { FotoPlato } from '../componentes/PlatoIlustrado.js'
import { AvisoCocina, AvisoDemo, AvisoIA, AvisoNeutro, Boton, BotonIcono, Dialogo, T, useMovimientoReducido, useToast, useUnaVez, vibrarSuave } from '../componentes/Base.js'
import { IcoAtras, IcoCheck, IcoCorazon, IcoReloj } from '../componentes/Iconos.js'
import { Pantalla } from '../componentes/Pantalla.js'
import { utensiliosTexto } from './Recetas.js'
import { color, fuente } from '../tema.js'
import { consejoPermitido } from '../lib/recomendaciones.js'

const ETIQUETA_ORIGEN = { ia: 'Receta generada con IA', simulado: 'Receta de ejemplo (modo demostración)', recetario: 'Del recetario de CocinaU' }
const PROTEINAS = /\b(huevos?|pollo|carne|res|cerdo|chancho|pescado|atun|atún|camar[oó]n|salchichas?|chorizo|pavo)\b/i

export function buscarReceta(id, estado) {
  return estado.ultimas?.recetas?.find((r) => r.id === id) ?? estado.favoritas.find((r) => r.id === id) ?? buscarEnRecetario(id)
}

/** Corazón con latido y seis chispas mostaza (respeta «reducir movimiento»). */
function Corazon({ activo, onPress }) {
  const reducido = useMovimientoReducido()
  const escala = useRef(new Animated.Value(1)).current
  const chispas = useRef(new Animated.Value(0)).current
  function tocar() {
    const activar = !activo
    onPress()
    if (!activar || reducido) return
    vibrarSuave()
    escala.setValue(1)
    chispas.setValue(0)
    Animated.parallel([
      Animated.sequence([
        Animated.timing(escala, { toValue: 1.35, duration: 150, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.spring(escala, { toValue: 1, friction: 4, useNativeDriver: true }),
      ]),
      Animated.timing(chispas, { toValue: 1, duration: 560, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start()
  }
  return (
    <BotonIcono etiqueta={activo ? 'Quitar de favoritas' : 'Guardar en favoritas'} seleccionado={activo} onPress={tocar} fondo="rgba(255,253,249,0.94)" style={{ borderColor: 'transparent' }}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <Animated.View key={a} pointerEvents="none" style={[estilos.chispa, { opacity: chispas.interpolate({ inputRange: [0, 0.1, 1], outputRange: [0, 1, 0] }), transform: [{ rotate: `${a}deg` }, { translateY: chispas.interpolate({ inputRange: [0, 1], outputRange: [0, -26] }) }] }]} />
      ))}
      <Animated.View style={{ transform: [{ scale: escala }] }}>
        <IcoCorazon color={activo ? color.rojo : color.carbon} relleno={activo} tam={21} />
      </Animated.View>
    </BotonIcono>
  )
}

export default function Detalle({ navigation, route }) {
  const { estado, alternarFavorita, esFavorita, registrarCocinada } = useCocinaU()
  const insets = useSafeAreaInsets()
  const toast = useToast()
  const [preguntar, setPreguntar] = useState(false)
  // Un doble toque no guarda y quita la favorita, ni registra dos veces «La cociné» (un temporizador por acción).
  const unaVezFavorita = useUnaVez(600)
  const unaVezRespuesta = useUnaVez(600)
  const receta = buscarReceta(route?.params?.id, estado)

  if (!receta) {
    return (
      <Pantalla conPestanas={false}>
        <View style={{ paddingHorizontal: 20, paddingTop: 40, gap: 14 }}>
          <T v="display">Esta receta ya no está aquí.</T>
          <T v="lead">Puede que hayas pedido nuevas ideas o borrado tus datos.</T>
          <Boton titulo="Volver" onPress={() => navigation.goBack()} />
        </View>
      </Pantalla>
    )
  }

  const nombres = estado.despensa.map((i) => i.nombre)
  const favorita = esFavorita(receta.id)
  const hayAlergias = estado.preferencias.alergias.length + estado.preferencias.alergiasOtras.length > 0
  // También para favoritas guardadas antes de cambiar las preferencias: el consejo se oculta si nombra algo restringido.
  const consejo = consejoPermitido(receta.consejo, estado.preferencias)
  const texto = [receta.titulo, ...receta.ingredientes.map((i) => i.nombre)].join(' ')
  const advertencias = [...(receta.advertencias ?? [])]
  if (PROTEINAS.test(texto) && !advertencias.some((a) => /cocci|cocin/i.test(a))) advertencias.push('Cocina por completo carnes, pollo, pescado y huevo antes de comer.')

  const guardar = unaVezFavorita(function guardar() {
    alternarFavorita(receta)
    toast(favorita ? 'Quitada de Favoritas' : 'Guardada en Favoritas', favorita ? '' : '★')
  })
  const responder = unaVezRespuesta(function responder(util) {
    registrarCocinada(receta, util)
    setPreguntar(false)
    toast('¡Registrado! Lo verás en Ajustes', '✓')
  })

  return (
    <Pantalla conPestanas={false} sinPadding dock={<Boton titulo="La cociné" onPress={() => setPreguntar(true)} accessibilityHint="Registra que preparaste esta receta" />}>
      <View>
        <FotoPlato tipo={receta.tipo} alto={280 + insets.top} radio={0} tamano={200} />
        <View style={[estilos.flotantes, { top: insets.top + 10 }]}>
          <BotonIcono etiqueta="Volver" onPress={() => navigation.goBack()} fondo="rgba(255,253,249,0.94)" style={{ borderColor: 'transparent' }}><IcoAtras /></BotonIcono>
          <Corazon activo={favorita} onPress={guardar} />
        </View>
      </View>
      <View style={estilos.hoja}>
        <T v="eyebrow">{ETIQUETA_ORIGEN[receta.origen] ?? 'Receta'}</T>
        <T v="titulo" accessibilityRole="header" style={{ fontSize: 30, lineHeight: 33 }}>{receta.titulo}</T>
        <View style={estilos.meta}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}><IcoReloj /><T v="nota" style={{ fontSize: 13.5 }}>{receta.tiempoMin} min</T></View>
          <T v="nota" style={{ fontSize: 13.5 }}>{receta.dificultad === 'media' ? 'Media' : 'Fácil'}</T>
          <T v="nota" style={{ fontSize: 13.5 }}>{receta.costoExtra > 0 ? `≈ $${Number(receta.costoExtra).toFixed(2)} extra` : '$0 extra'}</T>
          <T v="nota" style={{ fontSize: 13.5 }}>1 porción</T>
          <T v="nota" style={{ fontSize: 13.5 }}>{utensiliosTexto(receta.utensilios)}</T>
        </View>
        {/* v0.4.0: un solo aviso rosado para IA + alergias (antes eran dos cajas seguidas; observación de claridad visual de la prueba cerrada). */}
        {receta.origen === 'ia' && (
          <AvisoIA>
            {hayAlergias
              ? 'Generada con IA: puede contener errores. CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas: revisa siempre los ingredientes antes de cocinar.'
              : 'Generada con IA: puede contener errores. Revisa ingredientes y alergias antes de cocinar.'}
          </AvisoIA>
        )}
        {receta.origen === 'simulado' && <AvisoDemo>Receta de ejemplo: no fue generada por inteligencia artificial.</AvisoDemo>}
        {receta.origen === 'recetario' && <AvisoNeutro titulo="Recetario de CocinaU">Receta escrita por el equipo, no generada por inteligencia artificial.{hayAlergias ? '' : ' Revisa los ingredientes si tienes alergias.'}</AvisoNeutro>}
        {hayAlergias && receta.origen !== 'ia' && <AvisoIA>CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas. Revisa siempre los ingredientes.</AvisoIA>}

        <T v="seccion" accessibilityRole="header" style={{ marginTop: 10 }}>Ingredientes <Text style={{ fontFamily: fuente.texto, fontSize: 13, color: color.gris }}>· 1 porción</Text></T>
        <View>
          {receta.ingredientes.map((i) => {
            const e = estadoIngrediente(i.nombre, nombres, i.clave)
            const etiqueta = e === 'tiene' ? 'Tienes' : e === 'basico' ? 'Básico' : 'Te falta'
            return (
              <View key={i.nombre} style={estilos.ing} accessible accessibilityLabel={`${i.nombre}${i.opcional ? ', opcional' : ''}, ${i.cantidad ?? ''}. ${etiqueta}`}>
                <View style={{ flex: 1 }}>
                  <T style={{ fontFamily: fuente.textoSemi, fontSize: 15 }}>{i.nombre}{i.opcional ? <Text style={{ fontFamily: fuente.textoMedio, fontSize: 13, color: color.gris }}> · opcional</Text> : null}</T>
                  {i.cantidad ? <T v="nota" style={{ fontSize: 13.5 }}>{i.cantidad}</T> : null}
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  {e === 'tiene' && <IcoCheck />}
                  <Text maxFontSizeMultiplier={1.3} style={[estilos.estado, e === 'tiene' && { color: color.verde }, e === 'falta' && { color: color.borgona }]}>{etiqueta}</Text>
                </View>
              </View>
            )
          })}
        </View>

        <T v="seccion" accessibilityRole="header" style={{ marginTop: 10 }}>Paso a paso</T>
        <View>
          {receta.pasos.map((p, k) => (
            <View key={k} style={estilos.paso} accessible accessibilityLabel={`Paso ${k + 1}: ${p}`}>
              <Text style={estilos.numPaso} numberOfLines={1} maxFontSizeMultiplier={1.2}>{k + 1}</Text>
              <T style={{ flex: 1, fontSize: 15.5, lineHeight: 23 }}>{p}</T>
            </View>
          ))}
        </View>
        {/* Una sola tarjeta de seguridad con viñetas (antes, una tarjeta repetida por cada advertencia). */}
        {advertencias.length > 0 && <AvisoCocina>{advertencias.length === 1 ? advertencias[0] : advertencias.map((a) => `• ${a}`).join('\n')}</AvisoCocina>}
        {consejo ? <AvisoNeutro titulo="Consejo">{consejo}</AvisoNeutro> : null}
      </View>
      <Dialogo visible={preguntar} titulo="¿Te sirvió?" onCerrar={() => setPreguntar(false)}>
        <T v="lead">Lo guardamos solo en este teléfono para contar las recetas que preparas.</T>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Boton titulo="No mucho" variante="secundario" onPress={() => responder(false)} style={{ flex: 1 }} />
          <Boton titulo="Sí" onPress={() => responder(true)} style={{ flex: 1 }} />
        </View>
      </Dialogo>
    </Pantalla>
  )
}

const estilos = StyleSheet.create({
  flotantes: { position: 'absolute', left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' },
  hoja: { marginTop: -26, backgroundColor: color.crema, borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: 20, paddingTop: 24, gap: 14 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 4, alignItems: 'center' },
  ing: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: color.linea },
  estado: { fontFamily: fuente.textoBold, fontSize: 12, color: color.gris },
  paso: { flexDirection: 'row', gap: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.linea },
  numPaso: { fontFamily: fuente.tituloCursiva, fontSize: 30, lineHeight: 32, color: color.rojo, minWidth: 30, paddingRight: 2, flexShrink: 0 },
  chispa: { position: 'absolute', width: 6, height: 6, borderRadius: 3, backgroundColor: color.mostaza },
})
