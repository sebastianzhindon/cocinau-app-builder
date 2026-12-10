// Filtros preventivos. Las alergias y la dieta se aplican SOLO en el dispositivo:
// nunca se envían al servidor ni al proveedor de IA.
import restricciones from './restricciones.js'
import { clave, mencionaTermino } from './texto.js'

/** Lista de términos prohibidos según las preferencias sensibles (dieta y alergias). */
export function terminosRestringidos(prefs = {}) {
  const lista = []
  for (const a of prefs.alergias ?? []) {
    for (const t of restricciones.alergias[a] ?? []) lista.push({ termino: t, motivo: `alergia:${a}` })
  }
  for (const otra of prefs.alergiasOtras ?? []) {
    if (clave(otra)) lista.push({ termino: otra, motivo: `alergia:${clave(otra)}` })
  }
  for (const d of prefs.dieta ?? []) {
    for (const t of restricciones.dietas[d] ?? []) lista.push({ termino: t, motivo: `dieta:${d}` })
  }
  return lista
}

/** Texto completo de una receta donde se buscan los términos (título, ingredientes y pasos). */
function textoReceta(r) {
  return [r.titulo, ...(r.ingredientes ?? []).map((i) => `${i.nombre} ${i.cantidad ?? ''}`), ...(r.pasos ?? [])].join(' \n ')
}

/** ¿La receta nombra algún término restringido? Devuelve los motivos encontrados. */
export function motivosDeExclusion(receta, prefs) {
  const texto = textoReceta(receta)
  const motivos = new Set()
  for (const { termino, motivo } of terminosRestringidos(prefs)) {
    if (mencionaTermino(texto, termino)) motivos.add(motivo)
  }
  return [...motivos]
}

/** Preferencias no sensibles: tiempo máximo y utensilios disponibles. */
export function cumpleTiempoYUtensilios(receta, prefs = {}) {
  if (prefs.tiempoMax && Number(receta.tiempoMin) > prefs.tiempoMax) return false
  if (prefs.utensilios?.length) {
    const disponibles = new Set(prefs.utensilios)
    if ((receta.utensilios ?? []).some((u) => !disponibles.has(u))) return false
  }
  return true
}

/** Aplica todos los filtros. Devuelve aceptadas y descartadas con su motivo. */
export function filtrarRecetas(recetas, prefs) {
  const aceptadas = []
  const descartadas = []
  for (const r of recetas) {
    const motivos = motivosDeExclusion(r, prefs)
    if (!cumpleTiempoYUtensilios(r, prefs)) motivos.push('tiempo_o_utensilios')
    if (motivos.length) descartadas.push({ receta: r, motivos })
    else aceptadas.push(r)
  }
  return { aceptadas, descartadas }
}

/** Quita de la despensa lo que la persona no puede comer, ANTES de consultar a la IA. */
export function despensaPermitida(despensa, prefs) {
  const terminos = terminosRestringidos(prefs)
  return despensa.filter((ing) => !terminos.some(({ termino }) => mencionaTermino(ing, termino) || mencionaTermino(termino, ing)))
}
