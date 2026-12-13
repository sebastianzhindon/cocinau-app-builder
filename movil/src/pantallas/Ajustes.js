import { useState } from 'react'
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native'
import { useCocinaU } from '../lib/estado.js'
import { Boton, Dialogo, T, Titular, useToast } from '../componentes/Base.js'
import { IcoSig } from '../componentes/Iconos.js'
import { Simbolo } from '../componentes/Marca.js'
import { Pad, Pantalla } from '../componentes/Pantalla.js'
import { API_URL, URL_FORMULARIO, URL_PRIVACIDAD, VERSION_APP } from '../config.js'
import { consultasRestantes, MAX_SOLICITUDES_DIA } from '../lib/clienteIA.js'
import { color, fuente } from '../tema.js'

function FilaEnlace({ texto, onPress, desactivada }) {
  return (
    <Pressable onPress={onPress} disabled={desactivada} accessibilityRole={desactivada ? 'text' : 'button'} accessibilityState={{ disabled: !!desactivada }} style={({ pressed }) => [estilos.fila, pressed && { backgroundColor: color.papel }]}>
      <Text style={[estilos.filaTexto, desactivada && { color: color.gris, fontFamily: fuente.textoMedio, fontSize: 13.5 }]}>{texto}</Text>
      {!desactivada && <IcoSig />}
    </Pressable>
  )
}

export default function Ajustes({ navigation }) {
  const { estado, borrarTodo } = useCocinaU()
  const toast = useToast()
  const [confirmar, setConfirmar] = useState(false)
  const n = estado.registros.length
  const utiles = estado.registros.filter((r) => r.util).length
  const modo = API_URL ? 'IA a través del servidor de CocinaU' : 'Modo demostración local (sin servidor configurado)'

  return (
    <Pantalla>
      <Pad><T v="eyebrow" style={{ minHeight: 44, paddingTop: 14 }}>Ajustes</T></Pad>
      <Pad>
        <Titular partes={['Tu cocina, ', { em: 'tus datos.' }]} />
        <View style={estilos.contador} accessible accessibilityLabel={`${n} recetas cocinadas, ${utiles} te sirvieron`}>
          <Text style={estilos.numero}>{n}</Text>
          <T v="lead">receta{n === 1 ? '' : 's'} cocinada{n === 1 ? '' : 's'}{n ? ` · ${utiles} te sirvieron` : ''}</T>
        </View>
        <View style={{ marginTop: 10, borderTopWidth: 1, borderTopColor: color.linea }}>
          <FilaEnlace texto="Preferencias de cocina" onPress={() => navigation.navigate('Preferencias')} />
          <FilaEnlace texto={URL_PRIVACIDAD ? 'Política de privacidad' : 'Política de privacidad: se publicará con el servidor'} desactivada={!URL_PRIVACIDAD} onPress={() => Linking.openURL(URL_PRIVACIDAD)} />
          <FilaEnlace texto={URL_FORMULARIO ? 'Danos tu opinión (formulario)' : 'Formulario de opiniones: pendiente de configurar'} desactivada={!URL_FORMULARIO} onPress={() => Linking.openURL(URL_FORMULARIO)} />
        </View>

        <T v="seccion" accessibilityRole="header" style={{ marginTop: 26 }}>Cómo usamos tus datos</T>
        <View style={estilos.tabla}>
          <View style={estilos.col}>
            <T v="etiqueta">Se queda en este teléfono</T>
            <T style={estilos.celda}>Despensa, preferencias, <Text style={{ fontFamily: fuente.textoBold }}>dieta y alergias</Text>, favoritas y recetas cocinadas.</T>
          </View>
          <View style={estilos.col}>
            <T v="etiqueta">Se envía al pedir recetas</T>
            <T style={estilos.celda}>Solo los ingredientes que sí puedes comer, el tiempo, la dificultad, el presupuesto y tus utensilios. Van a nuestro servidor y al proveedor de IA (Google Gemini).</T>
          </View>
        </View>
        <T v="nota" style={{ marginTop: 10 }}>No pedimos nombre, correo ni ubicación. En su plan gratuito, Google puede usar lo que se le envía para mejorar sus servicios: por eso nunca enviamos datos personales ni de salud. Lo que escribas como ingrediente sí se envía: no escribas ahí datos personales.</T>
        <T v="nota" style={{ marginTop: 8 }}>Modo actual: {modo}.</T>
        {API_URL ? (
          <T v="nota" style={{ marginTop: 8 }}>
            Consultas a la IA hoy en este teléfono: {MAX_SOLICITUDES_DIA - consultasRestantes(estado.uso)} de {MAX_SOLICITUDES_DIA}. Se renuevan a medianoche (00:00, hora de tu teléfono). El servidor de CocinaU y el proveedor de IA tienen además sus propios límites.
          </T>
        ) : null}

        <Boton titulo="Borrar mis datos" variante="peligro" onPress={() => setConfirmar(true)} style={{ marginTop: 22 }} />

        <View style={{ alignItems: 'center', marginTop: 22, gap: 4 }}>
          <Simbolo tamano={22} vapor={false} />
          <T v="nota" style={{ textAlign: 'center' }}>CocinaU móvil v{VERSION_APP} · React Native + Expo{'\n'}Proyecto académico · Universidad Espíritu Santo · no es una app oficial de la universidad</T>
        </View>
      </Pad>
      <Dialogo visible={confirmar} titulo="¿Borrar todo?" onCerrar={() => setConfirmar(false)}>
        <T v="lead">Se eliminarán tu despensa, preferencias, favoritas y recetas cocinadas de este teléfono. No se puede deshacer.</T>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Boton titulo="Cancelar" variante="secundario" style={{ flex: 1 }} onPress={() => { setConfirmar(false); toast('No se borró nada') }} />
          <Boton titulo="Sí, borrar" style={{ flex: 1 }} onPress={async () => { await borrarTodo(); setConfirmar(false); toast('Datos borrados', '✓') }} />
        </View>
      </Dialogo>
    </Pantalla>
  )
}

const estilos = StyleSheet.create({
  contador: { flexDirection: 'row', alignItems: 'baseline', gap: 10, marginTop: 14, flexWrap: 'wrap' },
  numero: { fontFamily: fuente.titulo, fontSize: 64, lineHeight: 68, color: color.rojo, letterSpacing: -1.5 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 54, borderBottomWidth: 1, borderBottomColor: color.linea, paddingHorizontal: 2, gap: 8 },
  filaTexto: { fontFamily: fuente.textoSemi, fontSize: 15, color: color.carbon, flex: 1 },
  tabla: { marginTop: 10, gap: 12 },
  col: { backgroundColor: color.papel, borderWidth: 1, borderColor: color.linea, borderRadius: 12, padding: 12, gap: 4 },
  celda: { fontSize: 14, lineHeight: 20 },
})
