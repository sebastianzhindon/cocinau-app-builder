// Estado global de CocinaU móvil: mismo reductor que la PWA + carga/guardado asíncrono (AsyncStorage).
import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { crearAlmacen, estadoInicial } from './almacen.js'
import { agregarIngrediente, quitarIngrediente } from './despensa.js'
import { registrarUso } from './clienteIA.js'

const Contexto = createContext(null)

export function reductor(estado, accion) {
  switch (accion.tipo) {
    case 'cargado':
      return accion.estado
    case 'agregar': {
      const r = agregarIngrediente(estado.despensa, accion.texto, accion.ahora)
      return r.ok ? { ...estado, despensa: r.despensa } : estado
    }
    case 'quitar':
      return { ...estado, despensa: quitarIngrediente(estado.despensa, accion.id).despensa }
    case 'preferencias':
      return { ...estado, preferencias: accion.preferencias, preferenciasGuardadas: true }
    case 'uso':
      return { ...estado, uso: registrarUso(estado.uso, accion.ahora) }
    case 'resultado':
      return { ...estado, ultimas: { ...accion.resultado, fecha: accion.ahora } }
    case 'favorita': {
      const existe = estado.favoritas.some((f) => f.id === accion.receta.id)
      return {
        ...estado,
        favoritas: existe ? estado.favoritas.filter((f) => f.id !== accion.receta.id) : [{ ...accion.receta, guardadaEn: accion.ahora }, ...estado.favoritas],
      }
    }
    case 'cocinada':
      return { ...estado, registros: [{ recetaId: accion.receta.id, titulo: accion.receta.titulo, fecha: accion.ahora, util: accion.util }, ...estado.registros] }
    case 'borrar':
      return estadoInicial()
    default:
      return estado
  }
}

export function ProveedorEstado({ children, almacen: almacenExterno }) {
  const almacen = useMemo(() => almacenExterno ?? crearAlmacen(), [almacenExterno])
  const [estado, despachar] = useReducer(reductor, undefined, estadoInicial)
  const [listo, setListo] = useState(false)
  const [errorGuardado, setErrorGuardado] = useState(false)
  const cargado = useRef(false)

  useEffect(() => {
    let vivo = true
    almacen.cargar().then((e) => {
      if (!vivo) return
      cargado.current = true
      despachar({ tipo: 'cargado', estado: e })
      setListo(true)
    })
    return () => {
      vivo = false
    }
  }, [almacen])

  useEffect(() => {
    if (!cargado.current) return // no sobrescribir los datos guardados con el estado inicial
    almacen.guardar(estado).then((ok) => setErrorGuardado(!ok))
  }, [estado, almacen])

  const valor = useMemo(() => {
    const ahora = () => Date.now()
    return {
      estado,
      listo,
      errorGuardado,
      persistente: almacen.persistente,
      agregar: (texto) => {
        const r = agregarIngrediente(estado.despensa, texto, ahora())
        if (r.ok) despachar({ tipo: 'agregar', texto, ahora: r.item.agregadoEn })
        return r
      },
      quitar: (id) => {
        const r = quitarIngrediente(estado.despensa, id)
        despachar({ tipo: 'quitar', id })
        return r
      },
      guardarPreferencias: (preferencias) => despachar({ tipo: 'preferencias', preferencias }),
      registrarSolicitud: () => despachar({ tipo: 'uso', ahora: ahora() }),
      guardarResultado: (resultado) => despachar({ tipo: 'resultado', resultado, ahora: ahora() }),
      alternarFavorita: (receta) => despachar({ tipo: 'favorita', receta, ahora: ahora() }),
      esFavorita: (id) => estado.favoritas.some((f) => f.id === id),
      registrarCocinada: (receta, util) => despachar({ tipo: 'cocinada', receta, util, ahora: ahora() }),
      borrarTodo: async () => {
        await almacen.borrar()
        despachar({ tipo: 'borrar' })
      },
    }
  }, [estado, almacen, listo, errorGuardado])

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useCocinaU() {
  const v = useContext(Contexto)
  if (!v) throw new Error('useCocinaU debe usarse dentro de ProveedorEstado')
  return v
}
