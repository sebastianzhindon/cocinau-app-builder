// Textos que RECOMIENDAN ingredientes fuera de la receta (consejos y sugerencias de compra).
// Los filtros de dieta y alergias excluyen recetas por su título, ingredientes y pasos; un consejo como
// «agrega un huevo duro» no debe excluir una receta vegana válida, pero tampoco debe mostrarse a quien no
// puede comer huevo. Aquí se ocultan esos textos según las preferencias, solo en el dispositivo.
// Las advertencias de seguridad NO se filtran: pueden nombrar un alérgeno justamente para avisar.
import { despensaPermitida, terminosRestringidos } from '../compartido/filtros.js'
import { mencionaTermino } from '../compartido/texto.js'

/** El consejo, o null si nombra algo que la persona no puede comer. */
export function consejoPermitido(consejo, prefs = {}) {
  if (!consejo) return null
  return terminosRestringidos(prefs).some(({ termino }) => mencionaTermino(consejo, termino)) ? null : consejo
}

/** Copia de la receta sin el consejo si no es compatible (recetas locales, simuladas o de IA). */
export function limpiarRecomendaciones(receta, prefs) {
  if (!receta?.consejo) return receta
  const consejo = consejoPermitido(receta.consejo, prefs)
  if (consejo) return receta
  const { consejo: _omitido, ...resto } = receta
  return resto
}

/** Ingredientes sugeridos para comprar (de la IA o del recetario), sin los restringidos. */
export function sugerenciasPermitidas(sugerencias = [], prefs) {
  return despensaPermitida(sugerencias, prefs)
}
