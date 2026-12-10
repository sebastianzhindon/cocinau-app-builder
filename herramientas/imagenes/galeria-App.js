import { View } from 'react-native'
import Svg, { Path, G, Rect, Ellipse } from 'react-native-svg'
import * as I from './src/componentes/Iconos.js'
import { Simbolo } from './src/componentes/Marca.js'
import { PlatoIlustrado, TONOS } from './src/componentes/PlatoIlustrado.js'
const Caja = ({ id, children }) => <View testID={id} style={{ alignSelf: 'flex-start', margin: 4 }}>{children}</View>
export default function App() {
  const iconos = Object.keys(I).filter((k) => k.startsWith('Ico'))
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', backgroundColor: 'transparent' }}>
      {Object.keys(TONOS).map((t) => <Caja key={t} id={`plato-${t}`}><PlatoIlustrado tipo={t} tamano={160} /></Caja>)}
      {iconos.map((k) => { const C = I[k]; return <Caja key={k} id={`ico-${k}`}><C color="#000000" tam={24} /></Caja> })}
      <Caja id="ico-IcoCorazonLleno"><I.IcoCorazon color="#000000" tam={24} relleno /></Caja>
      <Caja id="simbolo-vapor"><Simbolo tamano={80} /></Caja>
      <Caja id="simbolo-sinvapor"><Simbolo tamano={80} vapor={false} /></Caja>
      <Caja id="sarten-vapor"><Svg width={120} height={120} viewBox="0 0 120 120"><G stroke="#D9A441" strokeWidth="3" fill="none" strokeLinecap="round"><Path d="M46 44c-6-8 6-12 0-20" /><Path d="M60 40c-6-8 6-12 0-20" /><Path d="M74 44c-6-8 6-12 0-20" /></G></Svg></Caja>
      <Caja id="sarten-cuerpo"><Svg width={120} height={120} viewBox="0 0 120 120"><Path d="M18 66h84a42 22 0 0 1-84 0z" fill="#A6192E" /><Rect x="100" y="64" width="18" height="6" rx="3" fill="#751525" /><Ellipse cx="60" cy="66" rx="42" ry="5" fill="#751525" /></Svg></Caja>
    </View>
  )
}
