// Contador global con escritura condicional (compare-and-swap) sobre un almacén clave-valor.
//
// Problema que resuelve: «leer → sumar → escribir» pierde incrementos cuando dos solicitudes
// simultáneas leen el mismo valor. Aquí cada escritura exige que el valor no haya cambiado
// desde la lectura (ETag); si otra solicitud ganó la carrera, se vuelve a leer y reintentar.
//
// Limitaciones (no es un límite infalible):
//  - Si se agotan los reintentos o el almacén falla, el manejador decide según CONTADOR_ESTRICTO
//    (por defecto se rechaza la solicitud: falla en modo cerrado).
//  - Las ventanas son por minuto y por día calendario UTC; no son ventanas deslizantes.
//  - Se cuenta ANTES de llamar al proveedor; las llamadas fallidas también consumen cupo.

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))

/**
 * @param store objeto con getWithMetadata(clave,{type:'text',consistency:'strong'}) → {data, etag} | null
 *              y set(clave, valor, {onlyIfMatch|onlyIfNew}) → {modified, etag}
 */
export function crearContadorCAS(store, { reintentos = 8, esperaBaseMs = 15 } = {}) {
  return {
    /** Consume 1 unidad si total < limite. Devuelve { permitido, total, intentos }. Lanza si no puede decidir. */
    async consumir(clave, limite) {
      for (let intento = 1; intento <= reintentos; intento++) {
        const actual = await store.getWithMetadata(clave, { type: 'text', consistency: 'strong' })
        const n = actual ? Number(actual.data) || 0 : 0
        if (n >= limite) return { permitido: false, total: n, intentos: intento }
        const r = actual
          ? await store.set(clave, String(n + 1), { onlyIfMatch: actual.etag })
          : await store.set(clave, '1', { onlyIfNew: true })
        if (r?.modified) return { permitido: true, total: n + 1, intentos: intento }
        // Otra solicitud escribió primero: espera aleatoria creciente y reintento.
        await espera(esperaBaseMs * intento * (0.5 + Math.random()))
      }
      throw new Error('CONTADOR_CONGESTIONADO')
    },
  }
}

/** Almacén en memoria con la MISMA semántica condicional (para desarrollo local y pruebas). */
export function crearAlmacenMemoriaCAS({ latenciaMs = 0 } = {}) {
  const datos = new Map()
  let version = 0
  const pausa = () => (latenciaMs ? espera(Math.random() * latenciaMs) : Promise.resolve())
  return {
    async getWithMetadata(clave) {
      await pausa()
      const e = datos.get(clave)
      return e ? { data: e.valor, etag: e.etag } : null
    },
    async set(clave, valor, { onlyIfMatch, onlyIfNew } = {}) {
      await pausa()
      const e = datos.get(clave)
      if (onlyIfNew && e) return { modified: false }
      if (onlyIfMatch && (!e || e.etag !== onlyIfMatch)) return { modified: false }
      const etag = `v${++version}`
      datos.set(clave, { valor, etag })
      return { modified: true, etag }
    },
    _leer: (clave) => datos.get(clave)?.valor,
  }
}
