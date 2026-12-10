// Netlify Function: POST /api/sugerir (clientes: app móvil Expo y vista web de Snack)
// Variables de entorno (en el panel de Netlify, nunca en el repositorio): ver app/.env.example
import { getStore } from '@netlify/blobs'
import { crearManejador, crearContadorMemoria } from '../../lib/sugerir.js'
import { crearContadorCAS } from '../../lib/contador.js'

const contadorLocal = crearContadorMemoria() // persiste mientras viva la instancia

// Contador global persistente con escritura condicional (ver servidor/contador.js).
// Solo guarda números por minuto y por día, sin datos de usuarios.
let contadorGlobal = null
function obtenerContador() {
  if (!contadorGlobal) {
    try {
      contadorGlobal = crearContadorCAS(getStore({ name: 'cocinau-cuotas', consistency: 'strong' }))
    } catch (e) {
      console.log(JSON.stringify({ evento: 'blobs_no_disponible' }))
      return null // con CONTADOR_ESTRICTO=true (por defecto) la IA no se consulta
    }
  }
  return contadorGlobal
}

export default async (req, context) => {
  const manejar = crearManejador({
    env: process.env,
    contadorLocal,
    contadorGlobal: obtenerContador(),
    registrar: (evento, datos) => console.log(JSON.stringify({ evento, ...datos })),
  })
  return manejar(req, { ip: context?.ip })
}

export const config = { path: '/api/sugerir' }
