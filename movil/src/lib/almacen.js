// Persistencia local con AsyncStorage (equivalente móvil del localStorage de la PWA).
// Misma forma de datos, una sola clave versionada y migración tolerante a datos incompletos.
import AsyncStorage from '@react-native-async-storage/async-storage'
import { PREFERENCIAS_PREDETERMINADAS } from '../compartido/reglas.js'

export const CLAVE = 'cocinau:datos'
export const VERSION = 1

export const estadoInicial = () => ({
  version: VERSION,
  despensa: [],
  preferencias: { ...PREFERENCIAS_PREDETERMINADAS },
  preferenciasGuardadas: false,
  favoritas: [],
  registros: [],
  uso: { fecha: '', solicitudes: 0, ultima: 0 },
  ultimas: null,
})

export function migrar(datos) {
  const base = estadoInicial()
  if (!datos || typeof datos !== 'object') return base
  return {
    ...base,
    ...datos,
    version: VERSION,
    preferencias: { ...base.preferencias, ...(datos.preferencias ?? {}) },
    uso: { ...base.uso, ...(datos.uso ?? {}) },
    despensa: Array.isArray(datos.despensa) ? datos.despensa : [],
    favoritas: Array.isArray(datos.favoritas) ? datos.favoritas : [],
    registros: Array.isArray(datos.registros) ? datos.registros : [],
  }
}

/** Almacén asíncrono. `storage` es inyectable para pruebas. */
export function crearAlmacen(storage = AsyncStorage) {
  let persistente = true
  return {
    get persistente() {
      return persistente
    },
    async cargar() {
      try {
        const crudo = await storage.getItem(CLAVE)
        return crudo ? migrar(JSON.parse(crudo)) : estadoInicial()
      } catch {
        persistente = false // almacenamiento no disponible o datos corruptos
        return estadoInicial()
      }
    },
    async guardar(estado) {
      try {
        await storage.setItem(CLAVE, JSON.stringify(estado))
        persistente = true
        return true
      } catch {
        persistente = false
        return false
      }
    },
    async borrar() {
      try {
        await storage.removeItem(CLAVE)
      } catch {}
    },
  }
}
