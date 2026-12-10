// Íconos de línea (1,75) dibujados para CocinaU. Se muestran como PNG monocromos teñidos con tintColor
// (sin react-native-svg, para Expo Snack). Dibujos originales: herramientas/imagenes/fuente-svg/Iconos.js.
import { Image } from 'react-native'
import { color as c } from '../tema.js'
import { ICONOS } from './imagenes.js'

const FUENTES = Object.fromEntries(Object.entries(ICONOS).map(([k, uri]) => [k, { uri }]))
const icono = (nombre, colorBase, tamBase = 22) =>
  function Icono({ color = colorBase, tam = tamBase, relleno }) {
    const fuente = FUENTES[relleno ? `${nombre}Lleno` : nombre] ?? FUENTES[nombre]
    return <Image source={fuente} resizeMode="contain" style={{ width: tam, height: tam, tintColor: color }} accessibilityElementsHidden importantForAccessibility="no" />
  }

export const IcoCasa = icono('IcoCasa', c.carbon)
export const IcoLibro = icono('IcoLibro', c.carbon)
export const IcoCorazon = icono('IcoCorazon', c.carbon)
export const IcoPersona = icono('IcoPersona', c.carbon)
export const IcoAjustes = icono('IcoAjustes', c.carbon, 20)
export const IcoMas = icono('IcoMas', '#fff', 20)
export const IcoX = icono('IcoX', c.gris, 16)
export const IcoFlecha = icono('IcoFlecha', '#fff', 20)
export const IcoAtras = icono('IcoAtras', c.carbon, 20)
export const IcoSig = icono('IcoSig', c.carbon, 18)
export const IcoReloj = icono('IcoReloj', c.gris, 16)
export const IcoInfo = icono('IcoInfo', c.borgona, 18)
export const IcoCheck = icono('IcoCheck', c.verde, 14)
export const IcoCandado = icono('IcoCandado', '#24502D', 18)
export const IcoRecargar = icono('IcoRecargar', c.rojo, 18)
