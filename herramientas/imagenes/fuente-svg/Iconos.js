// Íconos de línea (1,75) dibujados para CocinaU, en react-native-svg.
import Svg, { Path, Circle, Rect } from 'react-native-svg'
import { color as c } from '../tema.js'

const base = (color, tam = 22, ancho = 1.75) => ({ width: tam, height: tam, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: ancho, strokeLinecap: 'round', strokeLinejoin: 'round' })

export const IcoCasa = ({ color = c.carbon, tam }) => <Svg {...base(color, tam)}><Path d="M5 10l7-5 7 5v9H5z" /><Path d="M10 19v-5h4v5" /></Svg>
export const IcoLibro = ({ color = c.carbon, tam }) => <Svg {...base(color, tam)}><Path d="M5 5h9a4 4 0 0 1 4 4v10H9a4 4 0 0 1-4-4z" /><Path d="M9 9h5M9 13h5" /></Svg>
export const IcoCorazon = ({ color = c.carbon, tam, relleno }) => <Svg {...base(color, tam)}><Path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={relleno ? color : 'none'} /></Svg>
export const IcoPersona = ({ color = c.carbon, tam }) => <Svg {...base(color, tam)}><Circle cx="12" cy="9" r="3.5" /><Path d="M5 19c1.5-3.2 4-4.5 7-4.5s5.5 1.3 7 4.5" /></Svg>
export const IcoAjustes = ({ color = c.carbon, tam = 20 }) => <Svg {...base(color, tam)}><Path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><Circle cx="16" cy="7" r="2" /><Circle cx="10" cy="17" r="2" /></Svg>
export const IcoMas = ({ color = '#fff', tam = 20 }) => <Svg {...base(color, tam, 2.2)}><Path d="M12 5v14M5 12h14" /></Svg>
export const IcoX = ({ color = c.gris, tam = 16 }) => <Svg {...base(color, tam, 2)}><Path d="M6 6l12 12M18 6L6 18" /></Svg>
export const IcoFlecha = ({ color = '#fff', tam = 20 }) => <Svg {...base(color, tam, 2)}><Path d="M5 12h14M13 6l6 6-6 6" /></Svg>
export const IcoAtras = ({ color = c.carbon, tam = 20 }) => <Svg {...base(color, tam)}><Path d="M15 6l-6 6 6 6" /></Svg>
export const IcoSig = ({ color = c.carbon, tam = 18 }) => <Svg {...base(color, tam, 2)}><Path d="M9 6l6 6-6 6" /></Svg>
export const IcoReloj = ({ color = c.gris, tam = 16 }) => <Svg {...base(color, tam)}><Circle cx="12" cy="12" r="8" /><Path d="M12 8v4l3 2" /></Svg>
export const IcoInfo = ({ color = c.borgona, tam = 18 }) => <Svg {...base(color, tam)}><Circle cx="12" cy="12" r="9" /><Path d="M12 8v5M12 16h.01" /></Svg>
export const IcoCheck = ({ color = c.verde, tam = 14 }) => <Svg {...base(color, tam, 2.2)}><Path d="M5 12.5l4 4L19 7" /></Svg>
export const IcoCandado = ({ color = '#24502D', tam = 18 }) => <Svg {...base(color, tam)}><Rect x="5" y="11" width="14" height="9" rx="2" /><Path d="M8 11V8a4 4 0 0 1 8 0v3" /></Svg>
export const IcoRecargar = ({ color = c.rojo, tam = 18 }) => <Svg {...base(color, tam, 2)}><Path d="M20 11a8 8 0 1 0-2.3 5.7" /><Path d="M20 5v6h-6" /></Svg>
