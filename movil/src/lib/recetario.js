// Recetario local de respaldo (sin conexión, IA desactivada o fallida).
import datos from '../datos/recetario.json'
import { filtrarRecetas } from '../compartido/filtros.js'
import { estadoIngrediente } from './despensa.js'
import { LIMITES } from '../compartido/reglas.js'
import { limpiarRecomendaciones, sugerenciasPermitidas } from './recomendaciones.js'

export const RECETARIO = datos.recetas.map((r) => ({ ...r, origen: 'recetario' }))

export function buscarEnRecetario(id) {
  return RECETARIO.find((r) => r.id === id) ?? null
}

/**
 * Recetas del recetario que usan al menos 2 ingredientes de la despensa y respetan las preferencias.
 * Devuelve { recetas, sugerencias } (sugerencias: ingredientes que más opciones abrirían).
 */
export function recetasDeRespaldo(despensa, prefs, recetario = RECETARIO) {
  const { aceptadas } = filtrarRecetas(recetario, prefs)
  const puntuadas = aceptadas
    .map((r) => {
      const estados = r.ingredientes.map((i) => ({ i, e: estadoIngrediente(i.nombre, despensa, i.clave) }))
      const coinciden = estados.filter((x) => x.e === 'tiene').length
      const faltan = estados.filter((x) => x.e === 'falta' && !x.i.opcional)
      return { r, coinciden, faltan }
    })
    // Con $0 extra se tolera 1 ingrediente faltante (se marca «te falta»); con presupuesto, hasta 2.
    .filter((x) => x.coinciden >= 2 && x.faltan.length <= (prefs.presupuestoExtra > 0 ? 2 : 1))
    .sort((a, b) => a.faltan.length - b.faltan.length || b.coinciden - a.coinciden)

  const recetas = puntuadas.slice(0, LIMITES.maxMostradas).map((x) => limpiarRecomendaciones(x.r, prefs))
  let sugerencias = []
  if (!recetas.length) {
    const conteo = new Map()
    for (const r of aceptadas) {
      for (const i of r.ingredientes) {
        if (!i.opcional && estadoIngrediente(i.nombre, despensa, i.clave) === 'falta') conteo.set(i.clave, (conteo.get(i.clave) ?? 0) + 1)
      }
    }
    sugerencias = [...conteo.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k]) => k)
  }
  return { recetas, sugerencias: sugerenciasPermitidas(sugerencias, prefs) }
}
