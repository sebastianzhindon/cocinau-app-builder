// Platos ilustrados (react-native-svg), originales de CocinaU (v2). Vista cenital de comida casera ecuatoriana.
// Port directo de las 13 ilustraciones de la versión web: mismos trazos, solo cambian las etiquetas.
import Svg, { Circle, Ellipse, Path, Rect, G, Defs, RadialGradient, LinearGradient, Stop } from 'react-native-svg'
import { View } from 'react-native'
// Representan la CATEGORÍA del plato, no la receta exacta; nunca se presentan como fotografías.
export const TONOS = {
  arroz: '#E8D7B5', huevo: '#EADDB0', tortilla: '#EBD9AE', pasta: '#EBD3B8', sopa: '#E7CBB8', menestra: '#E3D2B8',
  platano: '#E3DBB0', papas: '#ECD9B0', salteado: '#E6CDB8', ensalada: '#D9E0C2', sanduche: '#E9D3B3', desayuno: '#E8DCC8', otro: '#E6D6C3',
}

// Generador pseudoaleatorio determinista (mismas posiciones en cada render).
function azar(semilla) {
  let s = semilla >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
}
/** Puntos dentro de una elipse (cx, cy, rx, ry). */
function puntos(n, cx, cy, rx, ry, semilla) {
  const r = azar(semilla)
  return Array.from({ length: n }, () => {
    const a = r() * Math.PI * 2
    const d = Math.sqrt(r())
    return { x: cx + Math.cos(a) * rx * d, y: cy + Math.sin(a) * ry * d, rot: Math.round(r() * 180), v: r() }
  })
}

const Defs_ = () => (
  <Defs>
    <RadialGradient id="pl-plato" cx="45%" cy="40%" r="65%"><Stop offset="0" stopColor="#FFFFFF" /><Stop offset="1" stopColor="#F0E8DC" /></RadialGradient>
    <RadialGradient id="pl-yema" cx="40%" cy="35%" r="70%"><Stop offset="0" stopColor="#FFD35A" /><Stop offset="0.6" stopColor="#F2A81D" /><Stop offset="1" stopColor="#DB8710" /></RadialGradient>
    <RadialGradient id="pl-bolon" cx="38%" cy="32%" r="75%"><Stop offset="0" stopColor="#F2CB6B" /><Stop offset="0.7" stopColor="#D9A23F" /><Stop offset="1" stopColor="#B57E26" /></RadialGradient>
    <RadialGradient id="pl-caldo" cx="45%" cy="40%" r="70%"><Stop offset="0" stopColor="#F3D48E" /><Stop offset="1" stopColor="#E0AE5A" /></RadialGradient>
    <RadialGradient id="pl-tortilla" cx="42%" cy="38%" r="70%"><Stop offset="0" stopColor="#F5D277" /><Stop offset="0.75" stopColor="#E6B347" /><Stop offset="1" stopColor="#C98F2C" /></RadialGradient>
    <RadialGradient id="pl-pan" cx="40%" cy="35%" r="75%"><Stop offset="0" stopColor="#EDB872" /><Stop offset="0.7" stopColor="#D08E45" /><Stop offset="1" stopColor="#A9692C" /></RadialGradient>
    <LinearGradient id="pl-aguacate" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#D9E58C" /><Stop offset="1" stopColor="#8DB04A" /></LinearGradient>
  </Defs>
)

function Plato({ children, hondo = false }) {
  return (
    <>
      <Ellipse cx="102" cy="108" rx="90" ry="88" fill="rgba(37,35,32,.10)" />
      <Circle cx="100" cy="100" r="90" fill="url(#pl-plato)" />
      <Circle cx="100" cy="100" r="89" fill="none" stroke="#E4D9C8" strokeWidth="1.5" />
      <Circle cx="100" cy="100" r={hondo ? 74 : 70} fill={hondo ? '#EFE6D8' : '#F7F1E7'} />
      <Circle cx="100" cy="100" r={hondo ? 74 : 70} fill="none" stroke="#E8DECF" strokeWidth="2" />
      {children}
    </>
  )
}

/* ---------- Piezas reutilizables ---------- */
function Arroz({ cx, cy, rx, ry, n = 120, semilla = 7 }) {
  return (
    <G>
      <Ellipse cx={cx} cy={cy + 2} rx={rx + 2} ry={ry + 2} fill="rgba(120,96,60,.12)" />
      <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FBF6EA" />
      {puntos(n, cx, cy, rx - 2, ry - 2, semilla).map((p, i) => (
        <Ellipse key={i} cx={p.x} cy={p.y} rx="3.3" ry="1.5" transform={`rotate(${p.rot} ${p.x} ${p.y})`} fill={p.v > 0.7 ? '#F1E7D2' : '#FFFDF7'} stroke="#E3D6BC" strokeWidth=".6" />
      ))}
    </G>
  )
}
const Arveja = ({ x, y, r = 4.2 }) => (
  <G><Circle cx={x} cy={y} r={r} fill="#6E9E3F" /><Circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#A9CC70" /></G>
)
const Zanahoria = ({ x, y, rot = 0 }) => <Rect x={x - 3} y={y - 3} width="6" height="6" rx="1.6" fill="#E7792F" transform={`rotate(${rot} ${x} ${y})`} />
const Cilantro = ({ x, y, rot = 0, s = 1 }) => (
  <G transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Path d="M0 0c-4-2-6-6-3-8 2 1 3 3 3 5 0-3 1-6 4-6 2 3 0 7-4 9z" fill="#5E9B3E" />
  </G>
)
const CebollaPaitena = ({ x, y, r = 7, rot = 0 }) => (
  <Path d={`M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0`} fill="none" stroke="#A84E7C" strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${rot} ${x} ${y})`} />
)
function HuevoFrito({ cx, cy, s = 1 }) {
  return (
    <G transform={`translate(${cx} ${cy}) scale(${s})`}>
      <Path d="M-30 4c-6-16 6-30 22-30 8-6 22-4 28 6 12 4 16 18 8 28-4 12-20 18-32 14-14 4-28-4-26-18z" fill="rgba(120,96,60,.15)" transform="translate(2 3)" />
      <Path d="M-30 4c-6-16 6-30 22-30 8-6 22-4 28 6 12 4 16 18 8 28-4 12-20 18-32 14-14 4-28-4-26-18z" fill="#FFFFFF" stroke="#EBCB8E" strokeWidth="2.2" />
      <Circle cx="2" cy="-2" r="13" fill="url(#pl-yema)" />
      <Ellipse cx="-3" cy="-7" rx="4.5" ry="2.6" fill="#FFF3C4" opacity=".85" transform="rotate(-25 -3 -7)" />
    </G>
  )
}
const Queso = ({ x, y, rot = 0, s = 1 }) => (
  <G transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><Rect x="-5" y="-4" width="10" height="8" rx="1.5" fill="#FFF8E6" stroke="#EADFC4" strokeWidth=".8" /></G>
)

/* ---------- Dibujos por categoría ---------- */
const DIBUJOS = {
  arroz: () => (
    <Plato>
      <Arroz cx={100} cy={102} rx={50} ry={42} n={150} semilla={11} />
      {[[78, 88, 18], [112, 80, -30], [122, 112, 40]].map(([x, y, r], i) => (
        <Path key={i} d="M-9 0c3-4 9-5 13-2 3 3 1 7-3 7-4 1-9-1-10-5z" fill="#F4C94E" stroke="#F8E39A" strokeWidth="1" transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
      {[[90, 112], [104, 96], [126, 96], [84, 98], [110, 124], [98, 82], [72, 110]].map(([x, y], i) => <Arveja key={i} x={x} y={y} />)}
      {[[96, 120, 10], [118, 88, 30], [80, 80, 60], [130, 120, 15]].map(([x, y, r], i) => <Zanahoria key={i} x={x} y={y} rot={r} />)}
      {[[108, 108], [88, 92]].map(([x, y], i) => <Circle key={i} cx={x} cy={y} r="3.2" fill="none" stroke="#9CC56B" strokeWidth="1.6" />)}
    </Plato>
  ),
  huevo: () => (
    <Plato>
      <Arroz cx={92} cy={110} rx={40} ry={30} n={90} semilla={3} />
      <HuevoFrito cx={108} cy={92} s={1.05} />
      {[[70, 82], [140, 122], [64, 124]].map(([x, y], i) => <Cilantro key={i} x={x} y={y} rot={i * 70} />)}
      {[[118, 84], [96, 96], [112, 104]].map(([x, y], i) => <Circle key={i} cx={x} cy={y} r=".9" fill="#5B5045" />)}
    </Plato>
  ),
  tortilla: () => (
    <Plato>
      <Ellipse cx="102" cy="104" rx="50" ry="49" fill="rgba(120,80,30,.16)" />
      <Path d="M100 100 L141.6 76 A48 48 0 1 1 100 52 Z" fill="url(#pl-tortilla)" stroke="#C98F2C" strokeWidth="1.4" />
      <Path d="M100 100 L141.6 76 M100 100 L100 52" stroke="#FBEBB8" strokeWidth="3" strokeLinecap="round" />
      {puntos(16, 96, 108, 34, 32, 21).map((p, i) => <Ellipse key={i} cx={p.x} cy={p.y} rx={1.6 + p.v * 3} ry={1.2 + p.v * 2} fill="#C6872A" opacity=".5" />)}
      <G transform="translate(5 -9)">
        <Path d="M100 100 L100 52 A48 48 0 0 1 141.6 76 Z" fill="url(#pl-tortilla)" stroke="#C98F2C" strokeWidth="1.4" />
        <Path d="M100 100 L100 53 M100 100 L140.7 76.5" stroke="#FBEBB8" strokeWidth="3" strokeLinecap="round" />
        {[[110, 70], [120, 78], [112, 84]].map(([x, y], i) => <Ellipse key={i} cx={x} cy={y} rx="2.4" ry="1.6" fill="#C6872A" opacity=".5" />)}
      </G>
      <Cilantro x={70} y={138} rot={-20} s={1.2} />
      <Cilantro x={136} y={128} rot={40} s={1} />
    </Plato>
  ),
  pasta: () => {
    const r = azar(5)
    const hebras = Array.from({ length: 26 }, (_, i) => {
      const a = (i / 26) * Math.PI * 2
      const r1 = 18 + r() * 10
      const r2 = 40 + r() * 10
      const x1 = 100 + Math.cos(a) * r1, y1 = 100 + Math.sin(a) * r1
      const x2 = 100 + Math.cos(a + 1.4) * r2, y2 = 100 + Math.sin(a + 1.4) * r2
      const cx = 100 + Math.cos(a + 0.6) * (r2 + 8), cy = 100 + Math.sin(a + 0.6) * (r2 + 8)
      return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
    })
    return (
      <Plato>
        <Circle cx="100" cy="102" r="50" fill="rgba(120,96,60,.12)" />
        <G fill="none" strokeLinecap="round">
          {hebras.map((d, i) => <Path key={i} d={d} stroke={i % 3 ? '#F1CE7E' : '#E6B961'} strokeWidth="3.6" />)}
        </G>
        <Path d="M80 96c4-14 26-18 38-8 10 8 6 24-8 28-14 4-32-6-30-20z" fill="#C8402F" />
        <Path d="M86 94c6-8 18-10 26-4" fill="none" stroke="#E0644F" strokeWidth="3" strokeLinecap="round" />
        {[[94, 100], [106, 96], [100, 108], [112, 106]].map(([x, y], i) => <Path key={i} d={`M${x} ${y}l5-2 2 4-5 2z`} fill="#E8CDB0" />)}
        {[[90, 92], [108, 112], [116, 98]].map(([x, y], i) => <Cilantro key={i} x={x} y={y} rot={i * 90} s={0.8} />)}
      </Plato>
    )
  },
  sopa: () => (
    <Plato hondo>
      <Circle cx="100" cy="100" r="66" fill="url(#pl-caldo)" />
      <Circle cx="100" cy="100" r="66" fill="none" stroke="#A6192E" strokeWidth="3" opacity=".85" />
      <G fill="none" stroke="#FBEBC1" strokeWidth="2.6" strokeLinecap="round">
        {['M66 92c6-4 10 4 16 0', 'M112 70c6-4 10 4 16 0', 'M120 118c6-4 10 4 16 0', 'M78 126c6-4 10 4 16 0', 'M96 100c6-4 10 4 16 0', 'M70 112c5-3 8 3 13 0'].map((d, i) => <Path key={i} d={d} />)}
      </G>
      {[[84, 80], [118, 96], [92, 116], [130, 82]].map(([x, y], i) => <Rect key={i} x={x} y={y} width="13" height="12" rx="3" fill="#F7E6B8" stroke="#E7CF92" strokeWidth=".8" transform={`rotate(${i * 20} ${x + 6} ${y + 6})`} />)}
      {[[104, 82], [76, 104], [112, 128]].map(([x, y], i) => <G key={i}><Circle cx={x} cy={y} r="6" fill="#E7792F" /><Circle cx={x} cy={y} r="3" fill="#F2A15F" /></G>)}
      {[[98, 92], [122, 110], [86, 132], [70, 86], [136, 98]].map(([x, y], i) => <Cilantro key={i} x={x} y={y} rot={i * 60} s={0.9} />)}
      <Ellipse cx="88" cy="74" rx="10" ry="4" fill="#FFF6D8" opacity=".55" transform="rotate(-20 88 74)" />
    </Plato>
  ),
  menestra: () => (
    <Plato>
      <Arroz cx={78} cy={92} rx={32} ry={28} n={80} semilla={9} />
      <Ellipse cx="122" cy="112" rx="34" ry="28" fill="#7C4E25" />
      <Ellipse cx="122" cy="112" rx="34" ry="28" fill="none" stroke="#66401E" strokeWidth="1.5" />
      {puntos(55, 122, 112, 30, 24, 17).map((p, i) => <Ellipse key={i} cx={p.x} cy={p.y} rx="2.6" ry="2" fill={p.v > 0.5 ? '#A86E37' : '#94602F'} />)}
      <Ellipse cx="114" cy="104" rx="8" ry="3" fill="#B98552" opacity=".5" />
      <G transform="rotate(-25 82 132)"><Ellipse cx="82" cy="132" rx="18" ry="8" fill="#E2A436" stroke="#B9782A" strokeWidth="1.2" /><Ellipse cx="80" cy="130" rx="10" ry="3" fill="#F2C766" /></G>
      {[[128, 74, 10], [140, 80, 40], [134, 70, -10]].map(([x, y, r], i) => <CebollaPaitena key={i} x={x} y={y} r={6} rot={r} />)}
      <Cilantro x={146} y={92} rot={30} />
    </Plato>
  ),
  platano: () => (
    <Plato>
      {[[82, 94, 26], [122, 110, 24]].map(([x, y, r], i) => (
        <G key={i}>
          <Circle cx={x + 2} cy={y + 4} r={r} fill="rgba(120,80,30,.18)" />
          <Circle cx={x} cy={y} r={r} fill="url(#pl-bolon)" />
          {puntos(16, x, y, r - 4, r - 4, 30 + i).map((p, k) => <Circle key={k} cx={p.x} cy={p.y} r={0.8 + p.v * 1.6} fill={p.v > 0.6 ? '#B07A26' : '#F6D98A'} opacity=".8" />)}
          {puntos(4, x, y, r - 8, r - 8, 50 + i).map((p, k) => <Queso key={k} x={p.x} y={p.y} rot={p.rot} s={0.6} />)}
          <Ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.3} ry={r * 0.16} fill="#FCE6A8" opacity=".7" transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} />
        </G>
      ))}
      {[[70, 128], [138, 76], [90, 140]].map(([x, y], i) => <Queso key={i} x={x} y={y} rot={i * 35} s={0.9} />)}
      <Cilantro x={136} y={142} rot={-30} s={1.1} />
    </Plato>
  ),
  papas: () => {
    const r = azar(13)
    const papas = Array.from({ length: 16 }, () => ({ x: 70 + r() * 56, y: 72 + r() * 52, rot: r() * 180, l: 26 + r() * 14 }))
    return (
      <Plato>
        {papas.map((p, i) => (
          <G key={i} transform={`rotate(${p.rot} ${p.x} ${p.y})`}>
            <Rect x={p.x - p.l / 2} y={p.y - 3.5} width={p.l} height="7" rx="2.5" fill={i % 4 ? '#F4C95A' : '#E9B343'} stroke="#D49A30" strokeWidth=".8" />
            <Rect x={p.x - p.l / 2 + 2} y={p.y - 2.5} width={p.l * 0.6} height="1.6" rx=".8" fill="#FBE29A" />
          </G>
        ))}
        {[[86, 96], [118, 88], [104, 118], [128, 116], [78, 120]].map(([x, y], i) => (
          <G key={i}><Circle cx={x} cy={y} r="8.5" fill="#B8462F" /><Circle cx={x} cy={y} r="6" fill="#D8735A" /><Circle cx={x - 1} cy={y - 1} r="2" fill="#E9967F" /></G>
        ))}
        <Path d="M134 70c6-2 12 2 10 8-4 4-12 2-10-8z" fill="#C8402F" />
        <Path d="M60 104c5-3 11 0 10 6-4 3-11 1-10-6z" fill="#FFF6DD" stroke="#EADFC4" strokeWidth=".8" />
      </Plato>
    )
  },
  salteado: () => (
    <Plato>
      <Arroz cx={74} cy={104} rx={26} ry={34} n={70} semilla={19} />
      {[[112, 84, 25], [128, 100, -20], [108, 108, 40], [124, 122, 5], [104, 130, -35], [138, 84, 70]].map(([x, y, r], i) => (
        <G key={i} transform={`rotate(${r} ${x} ${y})`}>
          <Rect x={x - 15} y={y - 6} width="30" height="12" rx="6" fill="#E9BE86" stroke="#C99456" strokeWidth="1" />
          <Path d={`M${x - 10} ${y - 2}h9M${x + 1} ${y + 2}h8`} stroke="#B97F42" strokeWidth="1.8" strokeLinecap="round" />
        </G>
      ))}
      {[[118, 94, 70, '#C8402F'], [134, 112, -10, '#C8402F'], [100, 118, 20, '#5E9B3E'], [116, 136, 60, '#5E9B3E'], [142, 96, 30, '#E2A436']].map(([x, y, r, c], i) => (
        <Path key={i} d={`M${x - 13} ${y}q13 -7 26 0`} fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {[[128, 72, 20], [96, 96, -30], [140, 126, 50]].map(([x, y, r], i) => <CebollaPaitena key={i} x={x} y={y} r={7} rot={r} />)}
      {[[112, 98], [130, 132], [148, 108]].map(([x, y], i) => <Zanahoria key={i} x={x} y={y} rot={i * 25} />)}
      <Cilantro x={66} y={72} rot={10} />
    </Plato>
  ),
  ensalada: () => (
    <Plato>
      {[[100, 100, 0, 1.5], [78, 90, -40, 1.1], [120, 82, 30, 1.1], [130, 114, 80, 1.1], [92, 124, -80, 1.1], [70, 112, -110, 1], [108, 70, 10, 1]].map(([x, y, r, k], i) => (
        <G key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
          <Path d="M-22 0c6-13 34-15 44 0-10 13-38 13-44 0z" fill={['#6A9E3B', '#7FAF4A', '#5E9135'][i % 3]} />
          <Path d="M-18 0h36M-8 0l-5-5M2 0l-5 5M10 0l-4-5" stroke="#A9CC70" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </G>
      ))}
      {[[88, 96, 200], [116, 104, 330], [100, 120, 90], [124, 84, 260]].map(([x, y, r], i) => (
        <G key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <Path d="M0 0l18-6a19 19 0 0 1-2 20z" fill="#D3402F" />
          <Path d="M3 1l12-3a14 14 0 0 1-1 12z" fill="#E86450" />
          <Circle cx="10" cy="2" r="1.4" fill="#F7D46A" /><Circle cx="12" cy="6" r="1.4" fill="#F7D46A" />
        </G>
      ))}
      {puntos(14, 104, 98, 12, 10, 41).map((p, i) => <Rect key={i} x={p.x - 2.6} y={p.y - 2.6} width="5.2" height="5.2" rx="1.6" fill="#F4CB45" stroke="#E3B232" strokeWidth=".5" />)}
      {[[80, 78, 15], [130, 128, -25]].map(([x, y, r], i) => (
        <G key={i} transform={`rotate(${r} ${x} ${y})`}><Path d={`M${x - 15} ${y}c4-9 26-9 30 0-4 9-26 9-30 0z`} fill="url(#pl-aguacate)" stroke="#5F7E2E" strokeWidth="1" /></G>
      ))}
      {[[110, 112], [94, 108], [118, 94], [100, 86]].map(([x, y], i) => <Path key={i} d={`M${x} ${y}l7-2 2 6-7 1z`} fill="#E1C4A6" stroke="#CDAE8C" strokeWidth=".5" />)}
      {[[140, 96, 40], [66, 132, -30], [86, 140, 10]].map(([x, y, r], i) => <CebollaPaitena key={i} x={x} y={y} r={7} rot={r} />)}
    </Plato>
  ),
  sanduche: () => (
    <Plato>
      <Ellipse cx="102" cy="108" rx="48" ry="34" fill="rgba(120,80,30,.18)" />
      <Path d="M58 112c0-26 22-46 44-46s44 20 44 46c0 8-6 12-14 12H72c-8 0-14-4-14-12z" fill="#F7E6B0" />
      <Path d="M60 116c8 6 16 2 22 6s14-2 22 2 14-4 22 0 12-2 16-6v6c-4 4-10 6-16 6H76c-8 0-14-4-16-8z" fill="#F4C542" />
      <Path d="M62 110c10-4 18 4 28 0s18 4 28 0 18 4 26 0" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      <Path d="M64 106c10-3 18 3 28 0s18 3 28 0 18 3 24 0" fill="none" stroke="#6E9E3F" strokeWidth="3" strokeLinecap="round" />
      <Path d="M60 104c0-24 20-42 42-42s42 18 42 42c0 4-4 6-8 6H68c-4 0-8-2-8-6z" fill="url(#pl-pan)" />
      {puntos(9, 102, 84, 30, 14, 61).map((p, i) => <Ellipse key={i} cx={p.x} cy={p.y} rx="2" ry="1" fill="#F6E2B8" transform={`rotate(${p.rot} ${p.x} ${p.y})`} />)}
      <Ellipse cx="88" cy="78" rx="12" ry="5" fill="#F5CD8E" opacity=".55" transform="rotate(-20 88 78)" />
    </Plato>
  ),
  desayuno: () => (
    <Plato hondo>
      <Circle cx="100" cy="100" r="64" fill="#EDDDC0" />
      {puntos(70, 100, 100, 58, 58, 71).map((p, i) => <Ellipse key={i} cx={p.x} cy={p.y} rx="4.4" ry="3" fill={p.v > 0.5 ? '#E2CDA6' : '#F3E6CC'} transform={`rotate(${p.rot} ${p.x} ${p.y})`} />)}
      {[[86, 84], [106, 78], [124, 92], [94, 104], [116, 112], [80, 118], [104, 128]].map(([x, y], i) => (
        <G key={i}>
          <Circle cx={x} cy={y} r="10" fill="#FBF0C8" stroke="#E8D489" strokeWidth="1.2" />
          {[0, 120, 240].map((a) => <Circle key={a} cx={x + Math.cos((a * Math.PI) / 180) * 3} cy={y + Math.sin((a * Math.PI) / 180) * 3} r=".9" fill="#8E7442" />)}
        </G>
      ))}
      {puntos(18, 100, 100, 46, 46, 81).map((p, i) => <Circle key={i} cx={p.x} cy={p.y} r=".9" fill="#8A4F22" />)}
    </Plato>
  ),
  otro: () => (
    <Plato>
      <Arroz cx={84} cy={96} rx={30} ry={26} n={70} semilla={23} />
      {[[124, 92, 15], [118, 116, -25]].map(([x, y, r], i) => (
        <G key={i} transform={`rotate(${r} ${x} ${y})`}><Rect x={x - 16} y={y - 9} width="32" height="18" rx="8" fill="#C8784A" /><Path d={`M${x - 10} ${y - 3}h20M${x - 8} ${y + 3}h16`} stroke="#A75A30" strokeWidth="1.6" strokeLinecap="round" /></G>
      ))}
      {[[76, 128], [92, 132], [104, 134]].map(([x, y], i) => <Path key={i} d={`M${x - 8} ${y}c2-6 14-6 16 0-2 6-14 6-16 0z`} fill="#7FAF4A" transform={`rotate(${i * 20 - 20} ${x} ${y})`} />)}
      {[[140, 108], [96, 76]].map(([x, y], i) => <Arveja key={i} x={x} y={y} />)}
      <Cilantro x={136} y={76} rot={20} />
    </Plato>
  ),
}

export function PlatoIlustrado({ tipo = 'otro', tamano = 180, estilo }) {
  const Dibujo = DIBUJOS[tipo] ?? DIBUJOS.otro
  return (
    <Svg width={tamano} height={tamano} viewBox="0 0 200 200" style={estilo} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Defs_ />
      <Dibujo />
    </Svg>
  )
}

/** Fondo de color de la categoría con el plato centrado (equivale a la «foto» editorial). */
export function FotoPlato({ tipo, alto = 260, radio = 24, tamano, children }) {
  return (
    <View style={{ backgroundColor: TONOS[tipo] ?? TONOS.otro, height: alto, borderRadius: radio, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <PlatoIlustrado tipo={tipo} tamano={tamano ?? Math.round(alto * 0.8)} />
      {children}
    </View>
  )
}
