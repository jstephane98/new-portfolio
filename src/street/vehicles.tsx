import { mix, type Brush } from './paint'

const Wheel = ({ x, c }: { x: number; c: (h: string) => string }) => (
  <g transform={`translate(${x} -27)`}>
    <circle r={28} fill={c('#17130f')} />
    <g className="wheel">
      <circle r={16.5} fill={c('#c9ccc8')} />
      {[0, 60, 120].map((a) => <rect key={a} x={-15} y={-2.6} width={30} height={5.2} fill={c('#6d706e')} transform={`rotate(${a})`} />)}
      <circle r={5} fill={c('#17130f')} />
    </g>
  </g>
)

/** A saloon seen from the side, facing right. Origin: ground level, rear bumper. */
export function Saloon({ c, color, taxi = false }: { c: (h: string) => string; color: string; taxi?: boolean }) {
  const dark = c(mix(color, '#3a1200', 0.28)), light = c(mix(color, '#ffffff', 0.38)), body = c(color)
  return (
    <g>
      <ellipse cx={166} cy={1} rx={172} ry={9} fill="#0b0806" opacity={0.34} />
      <path d="M14 -30L330 -30L326 -18L22 -18Z" fill={c('#17130f')} />
      {/* cabin */}
      <path d="M84 -82L113 -121Q119 -128 132 -129L202 -129Q216 -129 225 -120L262 -82Z" fill={body} />
      <path d="M103 -86L124 -116Q127 -119 134 -119L164 -119L164 -86Z" fill={c('#22323b')} />
      <path d="M172 -86L172 -119L202 -119Q212 -119 219 -112L245 -86Z" fill={c('#22323b')} />
      <path d="M112 -90L130 -115L141 -115L123 -90ZM180 -90L190 -116L200 -116L190 -90Z" fill={c('#5d7f8c')} opacity={0.75} />
      {taxi && (
        <g>
          {/* driver, elbow out of the window */}
          <path d="M196 -84Q194 -99 208 -99Q221 -98 222 -84Z" fill={c('#12877f')} />
          <ellipse cx={209} cy={-107} rx={8.5} ry={9.5} fill={c('#5a3420')} />
          <path d="M200 -108Q200 -119 210 -118Q219 -117 218 -109Q209 -114 200 -108Z" fill={c('#17110d')} />
          <path d="M202 -88L186 -80L170 -83" stroke={c('#5a3420')} strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
      {/* body */}
      <path d="M8 -36L6 -62Q7 -77 26 -80L86 -86L262 -86L308 -77Q328 -72 330 -56L332 -36Q332 -27 322 -27L18 -27Q9 -27 8 -36Z" fill={body} />
      <path d="M10 -70Q14 -78 28 -80L86 -86L262 -86L306 -78Q318 -75 323 -69Q200 -78 10 -70Z" fill={light} />
      <path d="M8 -44L331 -44L332 -35Q331 -27 322 -27L18 -27Q9 -27 8 -36Z" fill={dark} />
      <path d="M168 -84L168 -32M94 -84L98 -58M255 -84L252 -58" stroke={dark} strokeWidth={2.4} fill="none" />
      <path d="M146 -68h14M226 -68h14" stroke={c('#17130f')} strokeWidth={4} strokeLinecap="round" />
      <path d="M31 -27a37 35 0 0 1 74 0ZM221 -27a37 35 0 0 1 74 0Z" fill={c('#17130f')} />
      <rect x={6} y={-68} width={11} height={17} rx={2} fill={c('#c3262a')} />
      <path d="M318 -69L329 -62L330 -51L314 -53Z" fill={c('#fff0c0')} />
      <rect x={0} y={-44} width={20} height={11} rx={4} fill={c('#3a3733')} />
      <rect x={316} y={-44} width={20} height={11} rx={4} fill={c('#3a3733')} />
      <path d="M247 -88L254 -97L262 -95L260 -86Z" fill={dark} />
      {taxi && (
        <g>
          <path d="M146 -130L150 -147L188 -147L192 -130Z" fill={c('#fff3d6')} />
          <text x={169} y={-134} fontFamily="'Bungee'" fontSize={12.5} textAnchor="middle" fill={c('#17130f')}>TAXI</text>
          <circle cx={130} cy={-60} r={13} fill={c('#fff3d6')} />
          <text x={130} y={-55} fontFamily="'Bungee'" fontSize={13} textAnchor="middle" fill={c('#17130f')}>98</text>
          <text x={162} y={-31} fontFamily="'Knewave'" fontSize={15} textAnchor="middle" fill={c('#fff3d6')}>Ça va aller</text>
        </g>
      )}
      <Wheel x={68} c={c} /><Wheel x={258} c={c} />
    </g>
  )
}

/** Moto-taxi. Origin: ground, rear wheel edge. */
export function Moto({ b, x, color, y }: { b: Brush; x: number; color: string; y: number }) {
  const { c } = b
  const wheel = (cx: number) => (
    <g><circle cx={cx} cy={-22} r={21} fill="none" stroke={c('#17130f')} strokeWidth={8} /><circle cx={cx} cy={-22} r={13} fill="none" stroke={c('#a9aaa5')} strokeWidth={2.5} /><circle cx={cx} cy={-22} r={5} fill={c('#a9aaa5')} /></g>
  )
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={72} cy={1} rx={78} ry={6} fill="#0b0806" opacity={0.3} />
      {wheel(24)}{wheel(122)}
      <path d="M24 -22L52 -46L92 -46L74 -20L46 -20Z" fill={c('#4c4a46')} />
      <path d="M46 -18h40" stroke={c('#b9bab5')} strokeWidth={6} strokeLinecap="round" />
      <path d="M122 -22L104 -72L94 -80" stroke={c('#b9bab5')} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M92 -80L82 -84" stroke={c('#17130f')} strokeWidth={6} strokeLinecap="round" />
      <path d="M62 -52Q70 -70 94 -68L102 -56L92 -44L62 -46Z" fill={c(color)} />
      <path d="M8 -54Q36 -66 66 -54L64 -46L14 -46Z" fill={c('#17130f')} />
      <path d="M100 -28Q122 -58 146 -30L140 -26Q122 -46 106 -24Z" fill={c(color)} />
      <circle cx={110} cy={-66} r={8} fill={c('#fff0c0')} />
    </g>
  )
}
