import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useCocinaU } from '../lib/estado.js'
import { Boton, T, Titular, useToast, useUnaVez } from '../componentes/Base.js'
import { PlatoIlustrado, TONOS } from '../componentes/PlatoIlustrado.js'
import { IcoX } from '../componentes/Iconos.js'
import { Pad, Pantalla } from '../componentes/Pantalla.js'
import { color, fuente, radio, MIN_TACTIL } from '../tema.js'

const ORIGEN = { ia: 'generada con IA', simulado: 'ejemplo (demo)', recetario: 'recetario' }

export default function Favoritas({ navigation }) {
  const { estado, alternarFavorita } = useCocinaU()
  const [confirmando, setConfirmando] = useState(null)
  const toast = useToast()
  const unaVez = useUnaVez(600)
  const favs = estado.favoritas
  return (
    <Pantalla>
      <Pad><T v="eyebrow" style={{ minHeight: 44, textAlignVertical: 'center', paddingTop: 14 }}>Favoritas</T></Pad>
      <Pad>
        <Titular partes={favs.length ? ['Tus platos ', { em: 'de siempre.' }] : ['Aún no guardas ', { em: 'recetas.' }]} />
        {favs.length === 0 ? (
          <View style={{ gap: 14, marginTop: 14 }}>
            <T v="lead">Toca el corazón en una receta para guardarla. Tus favoritas se ven sin conexión.</T>
            <Boton titulo="Ir a mi despensa" variante="secundario" onPress={() => navigation.navigate('Despensa')} />
          </View>
        ) : (
          <>
            <T v="lead" style={{ marginTop: 8 }}>{favs.length} guardada{favs.length > 1 ? 's' : ''} en este teléfono · disponibles sin conexión</T>
            <View style={{ marginTop: 12 }}>
              {favs.map((f) => (
                <View key={f.id} style={estilos.item}>
                  <Pressable onPress={() => navigation.navigate('Detalle', { id: f.id })} accessibilityRole="button" accessibilityLabel={`Ver receta: ${f.titulo}`} style={({ pressed }) => [estilos.fila, pressed && { opacity: 0.7 }]}>
                    <View style={[estilos.mini, { backgroundColor: TONOS[f.tipo] ?? TONOS.otro }]}><PlatoIlustrado tipo={f.tipo} tamano={46} /></View>
                    <View style={{ flex: 1 }}>
                      <T v="fuerte">{f.titulo}</T>
                      <T v="nota">{f.tiempoMin} min · {ORIGEN[f.origen] ?? 'receta'}</T>
                    </View>
                  </Pressable>
                  {confirmando === f.id ? (
                    <View style={{ flexDirection: 'row', gap: 6 }} accessibilityLabel={`Confirmar quitar ${f.titulo}`}>
                      <Pressable onPress={() => setConfirmando(null)} accessibilityRole="button" accessibilityLabel="Cancelar" style={estilos.mini2}><Text style={estilos.mini2Texto}>Cancelar</Text></Pressable>
                      <Pressable onPress={unaVez(() => { alternarFavorita(f); setConfirmando(null); toast('Quitada de Favoritas') })} accessibilityRole="button" accessibilityLabel="Quitar" style={[estilos.mini2, { backgroundColor: color.borgona, borderColor: color.borgona }]}><Text style={[estilos.mini2Texto, { color: '#fff' }]}>Quitar</Text></Pressable>
                    </View>
                  ) : (
                    <Pressable onPress={() => setConfirmando(f.id)} accessibilityRole="button" accessibilityLabel={`Quitar ${f.titulo} de favoritas`} hitSlop={6} style={estilos.quitar}><IcoX /></Pressable>
                  )}
                </View>
              ))}
            </View>
          </>
        )}
      </Pad>
    </Pantalla>
  )
}

const estilos = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', gap: 6, borderBottomWidth: 1, borderBottomColor: color.linea },
  fila: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, minHeight: 72 },
  mini: { width: 56, height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  quitar: { width: MIN_TACTIL, height: MIN_TACTIL, alignItems: 'center', justifyContent: 'center', borderRadius: 22 },
  mini2: { minHeight: 40, paddingHorizontal: 12, borderRadius: radio.pastilla, borderWidth: 1, borderColor: color.linea, backgroundColor: color.papel, justifyContent: 'center' },
  mini2Texto: { fontFamily: fuente.textoBold, fontSize: 13, color: color.carbon },
})
