// Cliente de /api/sugerir para la app móvil. Reutiliza la lógica de la PWA.
// Dieta y alergias NO se envían: se usan aquí para (1) quitar de la despensa lo vetado y (2) filtrar lo recibido.
import { LIMITES } from '../compartido/reglas.js'
import { despensaPermitida, filtrarRecetas } from '../compartido/filtros.js'
import { recetasDeRespaldo } from './recetario.js'
import { recetasDemo } from './demo.js'
import { limpiarRecomendaciones, sugerenciasPermitidas } from './recomendaciones.js'
import { API_URL, CLIENTE, PLAZO_IA_MS } from '../config.js'

export const ESPERA_ENTRE_SOLICITUDES_MS = 10_000
export const MAX_SOLICITUDES_DIA = 20

const MENSAJES = {
  IA_DESACTIVADA: 'La generación con IA está pausada por ahora. Te mostramos recetas del recetario de CocinaU.',
  IA_NO_CONFIGURADA: 'La IA todavía no está configurada en el servidor. Te mostramos recetas del recetario de CocinaU.',
  CUOTA_AGOTADA: 'La IA alcanzó su límite gratuito por ahora. Te mostramos recetas del recetario de CocinaU.',
  LIMITE_GLOBAL: 'CocinaU alcanzó su límite de consultas a la IA por ahora. Te mostramos recetas del recetario.',
  LIMITE_POR_USUARIO: 'Hiciste muchas consultas seguidas. Espera un momento; mientras, aquí tienes el recetario.',
  TIEMPO_AGOTADO: 'La IA tardó demasiado. Te mostramos recetas del recetario de CocinaU.',
  SIN_CONEXION: 'Sin conexión. Te mostramos recetas del recetario de CocinaU.',
  RESPUESTA_INVALIDA: 'La IA respondió con un formato inesperado. Te mostramos recetas del recetario.',
  FILTRADAS: 'Las ideas de la IA no pasaron tus filtros de dieta o alergias. Te mostramos recetas del recetario.',
  ACTUALIZA_LA_APP: 'Hay una versión nueva de CocinaU. Pide al equipo el enlace actualizado. Mientras, aquí tienes el recetario.',
  IA_NO_DISPONIBLE: 'La IA no está disponible ahora. Te mostramos recetas del recetario de CocinaU.',
}

export function comprobarLimites(uso, ahora = Date.now()) {
  const fecha = new Date(ahora).toISOString().slice(0, 10)
  const solicitudes = uso?.fecha === fecha ? uso.solicitudes : 0
  const desde = ahora - (uso?.ultima ?? 0)
  if (uso?.ultima && desde < ESPERA_ENTRE_SOLICITUDES_MS) return { motivo: 'espera', restanteMs: ESPERA_ENTRE_SOLICITUDES_MS - desde }
  if (solicitudes >= MAX_SOLICITUDES_DIA) return { motivo: 'tope_diario' }
  return null
}

export function registrarUso(uso, ahora = Date.now()) {
  const fecha = new Date(ahora).toISOString().slice(0, 10)
  return { fecha, solicitudes: (uso?.fecha === fecha ? uso.solicitudes : 0) + 1, ultima: ahora }
}

let secuencia = 0
const conId = (recetas, origen) => recetas.map((r) => ({ ...r, id: r.id ?? `${origen}-${Date.now().toString(36)}-${++secuencia}`, origen: r.origen ?? origen }))

function respaldo(despensa, prefs, codigo) {
  const { recetas, sugerencias } = recetasDeRespaldo(despensa, prefs)
  return { estado: recetas.length ? 'respaldo' : 'vacio', origen: 'recetario', recetas, sugerencias, codigo, mensaje: MENSAJES[codigo] ?? MENSAJES.IA_NO_DISPONIBLE }
}

/**
 * Pide recetas. Nunca lanza: siempre devuelve un resultado mostrable.
 * Opciones inyectables para pruebas: fetchFn, enLinea, alFase, plazoMs, apiUrl.
 */
export async function pedirRecetas(nombresDespensa, prefs, { fetchFn = fetch, enLinea = true, alFase = () => {}, plazoMs = PLAZO_IA_MS, apiUrl = API_URL } = {}) {
  alFase('preparando')
  if (!enLinea) return respaldo(nombresDespensa, prefs, 'SIN_CONEXION')

  const permitidos = despensaPermitida(nombresDespensa, prefs)
  if (permitidos.length < LIMITES.minIngredientes) {
    const r = respaldo(nombresDespensa, prefs, 'FILTRADAS')
    return { ...r, mensaje: 'Después de aplicar tus restricciones quedan menos de 2 ingredientes. Agrega otros o revisa el recetario.' }
  }
  const preferencias = { tiempoMax: prefs.tiempoMax, dificultad: prefs.dificultad, presupuestoExtra: prefs.presupuestoExtra, utensilios: prefs.utensilios }

  // Sin servidor configurado: MODO DEMOSTRACIÓN local (no es IA; la interfaz lo indica).
  if (!apiUrl) {
    alFase('consultando')
    alFase('filtrando')
    const { aceptadas } = filtrarRecetas(recetasDemo({ ingredientes: permitidos, preferencias }), prefs)
    if (!aceptadas.length) return respaldo(nombresDespensa, prefs, 'FILTRADAS')
    return { estado: 'ok', origen: 'simulado', demoLocal: true, recetas: conId(aceptadas.slice(0, LIMITES.maxMostradas).map((x) => limpiarRecomendaciones(x, prefs)), 'simulado'), sugerencias: [] }
  }

  alFase('consultando')
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), plazoMs)
  let r
  try {
    r = await fetchFn(apiUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-cocinau-cliente': CLIENTE },
      body: JSON.stringify({ ingredientes: permitidos, preferencias }),
      signal: ctrl.signal,
    })
  } catch (e) {
    return respaldo(nombresDespensa, prefs, e?.name === 'AbortError' ? 'TIEMPO_AGOTADO' : 'SIN_CONEXION')
  } finally {
    clearTimeout(t)
  }
  let datos = null
  try {
    datos = await r.json()
  } catch {}
  if (!r.ok || !datos || !Array.isArray(datos.recetas)) return respaldo(nombresDespensa, prefs, datos?.error ?? 'IA_NO_DISPONIBLE')

  alFase('filtrando')
  const origen = datos.origen === 'simulado' ? 'simulado' : 'ia'
  if (!datos.recetas.length) {
    return { estado: 'vacio', origen, recetas: [], sugerencias: sugerenciasPermitidas(Array.isArray(datos.sugerencias) ? datos.sugerencias : [], prefs), mensaje: 'Con estos ingredientes no salió ninguna receta razonable. Prueba agregando algo más a tu despensa.' }
  }
  const { aceptadas, descartadas } = filtrarRecetas(datos.recetas, prefs)
  if (!aceptadas.length) return { ...respaldo(nombresDespensa, prefs, 'FILTRADAS'), descartadas: descartadas.length }
  return { estado: 'ok', origen, recetas: conId(aceptadas.slice(0, LIMITES.maxMostradas).map((x) => limpiarRecomendaciones(x, prefs)), origen), sugerencias: [], descartadas: descartadas.length }
}
