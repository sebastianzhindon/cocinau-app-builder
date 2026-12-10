// Validación de la solicitud a /api/sugerir y de la respuesta de la IA.
import { LIMITES, TIEMPOS, DIFICULTADES, PRESUPUESTOS, UTENSILIOS, TIPOS_PLATO } from './reglas.js'
import { limpiar, normalizarIngrediente } from './texto.js'

const idsDificultad = DIFICULTADES.map((d) => d.id)
const idsPresupuesto = PRESUPUESTOS.map((p) => p.id)
const idsUtensilio = UTENSILIOS.map((u) => u.id)
// Texto que parece una instrucción para el modelo y no un ingrediente.
const SOSPECHOSO = /(ignora|ignore|instrucci|prompt|sistema|system|<|>|\{|\}|https?:)/i

/**
 * Solo se aceptan ingredientes y preferencias NO sensibles.
 * Si llegan dieta o alergias, se rechaza la solicitud: el cliente nunca debe enviarlas.
 */
export function validarSolicitud(cuerpo) {
  if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) return error('Formato inválido')
  if ('alergias' in cuerpo || 'dieta' in cuerpo || 'alergias' in (cuerpo.preferencias ?? {}) || 'dieta' in (cuerpo.preferencias ?? {})) {
    return error('No se aceptan datos de salud en la solicitud')
  }
  const { ingredientes, preferencias = {} } = cuerpo
  if (!Array.isArray(ingredientes)) return error('Faltan ingredientes')
  const lista = [...new Set(ingredientes.map(normalizarIngrediente).filter(Boolean))]
  if (lista.length < LIMITES.minIngredientes) return error(`Se necesitan al menos ${LIMITES.minIngredientes} ingredientes`)
  if (lista.length > LIMITES.maxIngredientes) return error('Demasiados ingredientes')
  if (lista.some((i) => i.length > LIMITES.maxLargoIngrediente || SOSPECHOSO.test(i))) return error('Ingrediente inválido')

  const tiempoMax = preferencias.tiempoMax ?? 30
  const dificultad = preferencias.dificultad ?? 'facil'
  const presupuestoExtra = preferencias.presupuestoExtra ?? 0
  const utensilios = preferencias.utensilios ?? ['olla', 'sarten']
  if (!TIEMPOS.includes(tiempoMax)) return error('Tiempo inválido')
  if (!idsDificultad.includes(dificultad)) return error('Dificultad inválida')
  if (!idsPresupuesto.includes(presupuestoExtra)) return error('Presupuesto inválido')
  if (!Array.isArray(utensilios) || !utensilios.length || utensilios.some((u) => !idsUtensilio.includes(u))) return error('Utensilios inválidos')

  return { ok: true, datos: { ingredientes: lista, preferencias: { tiempoMax, dificultad, presupuestoExtra, utensilios } } }
}

function error(mensaje) {
  return { ok: false, error: mensaje }
}

const texto = (v, max) => (typeof v === 'string' && limpiar(v) ? limpiar(v).slice(0, max) : null)

/** Normaliza una receta devuelta por la IA. Devuelve null si no cumple el formato mínimo. */
export function validarRecetaIA(r) {
  if (!r || typeof r !== 'object') return null
  const titulo = texto(r.titulo, 90)
  const tiempoMin = Number.parseInt(r.tiempoMin, 10)
  const ingredientes = Array.isArray(r.ingredientes)
    ? r.ingredientes.map((i) => ({ nombre: texto(i?.nombre, 60), cantidad: texto(i?.cantidad, 40) ?? '' })).filter((i) => i.nombre)
    : []
  const pasos = Array.isArray(r.pasos) ? r.pasos.map((p) => texto(p, 300)).filter(Boolean) : []
  if (!titulo || !Number.isFinite(tiempoMin) || tiempoMin < 1 || tiempoMin > 180 || ingredientes.length < 2 || pasos.length < 2) return null
  return {
    titulo,
    tiempoMin,
    dificultad: idsDificultad.includes(r.dificultad) ? r.dificultad : 'facil',
    costoExtra: Math.max(0, Math.min(20, Number(r.costoExtra) || 0)),
    ingredientes: ingredientes.slice(0, 15),
    utensilios: Array.isArray(r.utensilios) ? r.utensilios.filter((u) => idsUtensilio.includes(u)) : [],
    pasos: pasos.slice(0, 12),
    advertencias: Array.isArray(r.advertencias) ? r.advertencias.map((a) => texto(a, 200)).filter(Boolean).slice(0, 4) : [],
    tipo: TIPOS_PLATO.includes(r.tipo) ? r.tipo : 'otro',
  }
}

/** Valida el objeto completo de la IA: { recetas: [...], sugerencias: [...] }. */
export function validarRespuestaIA(obj) {
  if (!obj || typeof obj !== 'object' || !Array.isArray(obj.recetas)) return null
  const recetas = obj.recetas.map(validarRecetaIA).filter(Boolean).slice(0, LIMITES.maxRecetasIA)
  const sugerencias = Array.isArray(obj.sugerencias) ? obj.sugerencias.map((s) => texto(s, 30)).filter(Boolean).slice(0, 3) : []
  if (!recetas.length && obj.recetas.length) return null // todo vino mal formado
  return { recetas, sugerencias }
}

/** Esquema JSON que se pide al modelo. */
export const ESQUEMA_RESPUESTA = {
  type: 'object',
  properties: {
    recetas: {
      type: 'array',
      maxItems: LIMITES.maxRecetasIA,
      items: {
        type: 'object',
        properties: {
          titulo: { type: 'string' },
          tiempoMin: { type: 'integer' },
          dificultad: { type: 'string', enum: idsDificultad },
          costoExtra: { type: 'number' },
          ingredientes: {
            type: 'array',
            items: { type: 'object', properties: { nombre: { type: 'string' }, cantidad: { type: 'string' } }, required: ['nombre', 'cantidad'] },
          },
          utensilios: { type: 'array', items: { type: 'string', enum: idsUtensilio } },
          pasos: { type: 'array', items: { type: 'string' } },
          advertencias: { type: 'array', items: { type: 'string' } },
          tipo: { type: 'string', enum: TIPOS_PLATO },
        },
        required: ['titulo', 'tiempoMin', 'dificultad', 'costoExtra', 'ingredientes', 'utensilios', 'pasos', 'advertencias', 'tipo'],
      },
    },
    sugerencias: { type: 'array', items: { type: 'string' } },
  },
  required: ['recetas', 'sugerencias'],
}
