import { LIMITES, BASICOS } from '../compartido/reglas.js'
import { normalizarIngrediente, clave, mencionaTermino } from '../compartido/texto.js'

/** Intenta agregar un ingrediente. Devuelve { ok, despensa, mensaje }. */
export function agregarIngrediente(despensa, texto, ahora = Date.now()) {
  const nombre = normalizarIngrediente(texto)
  if (!nombre) return { ok: false, despensa, mensaje: '' }
  if (nombre.length > LIMITES.maxLargoIngrediente) return { ok: false, despensa, mensaje: `Máximo ${LIMITES.maxLargoIngrediente} caracteres` }
  if (despensa.some((i) => clave(i.nombre) === clave(nombre))) return { ok: false, despensa, mensaje: `Ya tienes ${nombre} en tu despensa`, duplicado: nombre }
  if (despensa.length >= LIMITES.maxIngredientes) return { ok: false, despensa, mensaje: `Llegaste al máximo de ${LIMITES.maxIngredientes} ingredientes` }
  const item = { id: `${ahora}-${clave(nombre).replace(/\s/g, '-')}`, nombre, agregadoEn: ahora }
  return { ok: true, despensa: [item, ...despensa], mensaje: `Agregaste ${nombre}`, item }
}

export function quitarIngrediente(despensa, id) {
  const item = despensa.find((i) => i.id === id)
  return { despensa: despensa.filter((i) => i.id !== id), mensaje: item ? `Quitaste ${item.nombre}` : '' }
}

/** ¿La despensa tiene este ingrediente de receta? «básico» para sal, aceite, agua, pimienta. */
export function estadoIngrediente(nombreIngrediente, despensa, claveIng) {
  const objetivo = claveIng || nombreIngrediente
  if (BASICOS.some((b) => mencionaTermino(objetivo, b))) return 'basico'
  const tiene = despensa.some((d) => {
    const n = typeof d === 'string' ? d : d.nombre
    return mencionaTermino(objetivo, n) || mencionaTermino(n, objetivo) || mencionaTermino(nombreIngrediente, n)
  })
  return tiene ? 'tiene' : 'falta'
}

export const INGREDIENTES_FRECUENTES = ['arroz', 'huevo', 'cebolla', 'tomate', 'plátano verde', 'maduro', 'queso fresco', 'atún', 'fideos', 'papa', 'salchicha', 'choclo', 'lenteja', 'pollo', 'avena', 'guineo']
