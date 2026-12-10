import { useState } from 'react'
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { useCocinaU } from '../lib/estado.js'
import { TIEMPOS, DIFICULTADES, PRESUPUESTOS, UTENSILIOS, DIETAS, ALERGIAS_COMUNES } from '../compartido/reglas.js'
import { normalizarIngrediente, clave } from '../compartido/texto.js'
import { AvisoIA, AvisoPrivado, Boton, BotonIcono, Chip, Segmento, T, Titular, useToast } from '../componentes/Base.js'
import { IcoAtras, IcoMas, IcoX } from '../componentes/Iconos.js'
import { Pad, Pantalla } from '../componentes/Pantalla.js'
import { color, fuente, radio, MIN_TACTIL } from '../tema.js'

function Grupo({ titulo, children }) {
  return (
    <View style={{ marginTop: 24 }}>
      <T v="etiqueta" accessibilityRole="header" style={{ marginBottom: 10 }}>{titulo}</T>
      {children}
    </View>
  )
}

function Chips({ opciones, valores, onCambio, rojo }) {
  const alternar = (id) => onCambio(valores.includes(id) ? valores.filter((v) => v !== id) : [...valores, id])
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {opciones.map((o) => <Chip key={o.id} texto={o.etiqueta} activo={valores.includes(o.id)} rojo={rojo} onPress={() => alternar(o.id)} />)}
    </View>
  )
}

export default function Preferencias({ navigation }) {
  const { estado, guardarPreferencias } = useCocinaU()
  const toast = useToast()
  const [p, setP] = useState(estado.preferencias)
  const [otra, setOtra] = useState('')
  const [error, setError] = useState('')
  const cambiar = (k) => (v) => {
    setP((prev) => ({ ...prev, [k]: v }))
    if (k === 'utensilios' && v.length) setError('')
  }
  const hayAlergias = p.alergias.length > 0 || p.alergiasOtras.length > 0

  function agregarOtra() {
    const v = normalizarIngrediente(otra).slice(0, 30)
    if (v && !p.alergiasOtras.some((a) => clave(a) === clave(v))) setP((prev) => ({ ...prev, alergiasOtras: [...prev.alergiasOtras, v] }))
    setOtra('')
  }
  function guardar() {
    if (!p.utensilios.length) return setError('Marca al menos un utensilio')
    guardarPreferencias(p)
    toast('Preferencias guardadas', '✓')
    navigation.goBack()
  }

  return (
    <Pantalla conPestanas={false} dock={<Boton titulo="Guardar preferencias" onPress={guardar} />}>
      <Pad style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <BotonIcono etiqueta="Volver" onPress={() => navigation.goBack()}><IcoAtras /></BotonIcono>
        <T v="eyebrow">Preferencias</T>
        <View style={{ width: MIN_TACTIL }} />
      </Pad>
      <Pad style={{ marginTop: 14 }}>
        <Titular partes={['Cocina a ', { em: 'tu medida.' }]} />
        <T v="lead" style={{ marginTop: 8 }}>Así ajustamos cada receta a tu tiempo, tu bolsillo y lo que tienes en la cocina.</T>
        <Grupo titulo="Tiempo máximo"><Segmento etiqueta="Tiempo máximo" opciones={TIEMPOS.map((x) => ({ id: x, etiqueta: `${x} min` }))} valor={p.tiempoMax} onCambio={cambiar('tiempoMax')} /></Grupo>
        <Grupo titulo="Dificultad"><Segmento etiqueta="Dificultad" opciones={DIFICULTADES} valor={p.dificultad} onCambio={cambiar('dificultad')} /></Grupo>
        <Grupo titulo="Presupuesto extra">
          <Segmento etiqueta="Presupuesto extra" opciones={PRESUPUESTOS} valor={p.presupuestoExtra} onCambio={cambiar('presupuestoExtra')} />
          <T v="nota" style={{ marginTop: 8 }}>Con $0 extra solo usamos lo que tienes, más sal, aceite, agua y pimienta.</T>
        </Grupo>
        <Grupo titulo="Mis utensilios">
          <Chips opciones={UTENSILIOS} valores={p.utensilios} onCambio={cambiar('utensilios')} />
          {error ? <Text accessibilityRole="alert" accessibilityLiveRegion="assertive" style={estilos.error}>{error}</Text> : null}
        </Grupo>
        <Grupo titulo="Dieta"><Chips opciones={DIETAS} valores={p.dieta} onCambio={cambiar('dieta')} /></Grupo>
        <Grupo titulo="Alergias">
          <Chips opciones={ALERGIAS_COMUNES} valores={p.alergias} onCambio={cambiar('alergias')} rojo />
          <View style={estilos.agregador}>
            <TextInput value={otra} onChangeText={setOtra} onSubmitEditing={agregarOtra} maxLength={30} placeholder="Otra alergia (ej.: kiwi)" placeholderTextColor={color.gris} returnKeyType="done" autoCapitalize="none" accessibilityLabel="Otra alergia" style={estilos.input} />
            <Pressable onPress={agregarOtra} accessibilityRole="button" accessibilityLabel="Agregar alergia" style={estilos.mas}><IcoMas /></Pressable>
          </View>
          {p.alergiasOtras.length > 0 && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
              {p.alergiasOtras.map((a) => (
                <Pressable key={a} onPress={() => setP((prev) => ({ ...prev, alergiasOtras: prev.alergiasOtras.filter((x) => x !== a) }))} accessibilityRole="button" accessibilityLabel={`Quitar alergia ${a}`} style={estilos.chipOtra}>
                  <Text style={{ fontFamily: fuente.textoSemi, fontSize: 14, color: color.carbon }}>{a}</Text>
                  <IcoX />
                </Pressable>
              ))}
            </View>
          )}
          <View style={{ marginTop: 12 }}>
            <AvisoPrivado><Text style={{ fontFamily: fuente.textoBold }}>Tu dieta y tus alergias no salen de este teléfono.</Text> No se envían a nuestro servidor ni a la IA: filtramos las recetas aquí mismo.</AvisoPrivado>
          </View>
          {hayAlergias && <View style={{ marginTop: 10 }}><AvisoIA>CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas. Revisa siempre los ingredientes y las etiquetas de los productos.</AvisoIA></View>}
        </Grupo>
      </Pad>
    </Pantalla>
  )
}

const estilos = StyleSheet.create({
  error: { color: color.borgona, fontFamily: fuente.textoSemi, fontSize: 13.5, marginTop: 8 },
  agregador: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: color.papel, borderWidth: 1.5, borderColor: color.carbon, borderRadius: radio.pastilla, paddingLeft: 18, paddingRight: 4, paddingVertical: 4, marginTop: 12 },
  input: { flex: 1, minHeight: MIN_TACTIL, fontFamily: fuente.texto, fontSize: 16, color: color.carbon, ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : null) }, // el foco lo indica el borde del contenedor
  mas: { width: MIN_TACTIL, height: MIN_TACTIL, borderRadius: 22, backgroundColor: color.rojo, alignItems: 'center', justifyContent: 'center' },
  chipOtra: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: MIN_TACTIL, paddingHorizontal: 14, borderRadius: radio.pastilla, borderWidth: 1, borderColor: color.linea, backgroundColor: color.papel },
})
