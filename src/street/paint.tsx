import type { ReactNode } from 'react'

/** Everything on the street sits on this line (world units, 900 tall). */
export const FLOOR = 690

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
export const mix = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b)
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('')
}
const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)))

/** Colour of a painted surface at a given moment of the ride (0 = dawn, 1 = night). */
export function shade(color: string, time: number) {
  const dawn = 1 - ramp(time, 0.02, 0.16)
  const dusk = ramp(time, 0.52, 0.68) * (1 - ramp(time, 0.7, 0.8))
  const night = ramp(time, 0.66, 0.84)
  let c = mix(color, '#e58a5a', dawn * 0.14)
  c = mix(c, '#d4552f', dusk * 0.24)
  return mix(c, '#0f1440', night * 0.62)
}

type Pt = [number, number]

/**
 * A small brush set. Shapes wobble slightly, always in the same way for the same
 * seed, so nothing looks ruled with a mouse and nothing moves between renders.
 */
export function brushes(time: number, seed: number) {
  let s = (seed * 9301 + 49297) % 233280
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280
  const j = (a: number) => (rnd() - 0.5) * 2 * a
  const c = (h: string) => shade(h, time)
  const night = ramp(time, 0.6, 0.74)
  /** Signs have their own light bulb: they stay readable at night. */
  const sign = (h: string) => mix(c(h), h, night * 0.8)
  const f = (n: number) => n.toFixed(1)

  const edge = (a: Pt, b: Pt, w: number) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.max(1, Math.round(len / 110))
    let d = ''
    for (let i = 1; i <= n; i++) {
      const k = i / n
      const last = i === n
      d += `L${f(a[0] + (b[0] - a[0]) * k + (last ? 0 : j(w)))} ${f(a[1] + (b[1] - a[1]) * k + (last ? 0 : j(w)))}`
    }
    return d
  }
  const polyD = (pts: Pt[], w = 1.6) => {
    const p = pts.map(([x, y]) => [x + j(w), y + j(w)] as Pt)
    return `M${f(p[0][0])} ${f(p[0][1])}` + p.map((a, i) => edge(a, p[(i + 1) % p.length], w)).join('') + 'Z'
  }

  const P = (pts: Pt[], fill: string, w?: number) => <path d={polyD(pts, w)} fill={c(fill)} />
  const R = (x: number, y: number, w: number, h: number, fill: string, wob?: number) =>
    P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, wob)
  const Raw = (x: number, y: number, w: number, h: number, fill: string) =>
    <path d={polyD([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], 1.4)} fill={fill} />
  const C = (x: number, y: number, r: number, fill: string) => <circle cx={x} cy={y} r={r} fill={c(fill)} />
  const L = (d: string, stroke: string, w: number) =>
    <path d={d} fill="none" stroke={c(stroke)} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  const blobD = (x: number, y: number, rx: number, ry: number, wob = 0.12) => {
    const n = 11
    const p: Pt[] = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2, k = 1 + j(wob)
      return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]
    })
    const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const m0 = mid(p[n - 1], p[0])
    return `M${f(m0[0])} ${f(m0[1])}` + p.map((a, i) => {
      const m = mid(a, p[(i + 1) % n])
      return `Q${f(a[0])} ${f(a[1])} ${f(m[0])} ${f(m[1])}`
    }).join('') + 'Z'
  }
  const Blob = (x: number, y: number, rx: number, ry: number, fill: string, wob?: number) =>
    <path d={blobD(x, y, rx, ry, wob)} fill={c(fill)} />

  /** Window pane: plain glass by day, lamp-lit at night. */
  const pane = (day = '#2c4a5c', lit = '#ffd27a') => (night > 0.35 ? lit : c(day))
  const Win = (x: number, y: number, w: number, h: number, frame: string, day?: string, lit?: string) => (
    <g>
      {R(x - 6, y - 6, w + 12, h + 12, frame)}
      {Raw(x, y, w, h, pane(day, lit))}
      {R(x + w / 2 - 2, y, 4, h, frame, 0.5)}
      {R(x, y + h * 0.42, w, 4, frame, 0.5)}
      {R(x - 10, y + h + 5, w + 20, 8, frame)}
    </g>
  )

  /** Hand-lettered text with a painted drop shade. */
  const T = (text: string, x: number, y: number, size: number, font: string, fill: string, drop?: string, o: { w?: number; glow?: boolean; rot?: number; anchor?: 'middle' | 'start' } = {}) => {
    const common = {
      fontFamily: `'${font}'`, fontSize: size, textAnchor: o.anchor ?? ('middle' as const),
      ...(o.w ? { textLength: o.w, lengthAdjust: 'spacingAndGlyphs' as const } : {}),
    }
    const k = Math.max(2, size * 0.055)
    return (
      <g transform={o.rot ? `rotate(${o.rot} ${x} ${y})` : undefined}>
        {drop && <text x={x + k * 1.6} y={y + k * 1.6} fill={sign(drop)} {...common}>{text}</text>}
        {drop && <text x={x + k * 0.8} y={y + k * 0.8} fill={sign(drop)} {...common}>{text}</text>}
        <text x={x} y={y} fill={o.glow ? fill : sign(fill)} {...common}>{text}</text>
      </g>
    )
  }

  /** Corrugated iron, with rust. */
  const Tin = (x: number, y: number, w: number, h: number, fill: string, over = 16) => (
    <g>
      {P([[x - over, y + h], [x + 4, y], [x + w - 4, y], [x + w + over, y + h]], fill)}
      {Array.from({ length: Math.floor(w / 17) }, (_, i) => {
        const k = (i + 0.5) / Math.floor(w / 17)
        return <g key={i}>{L(`M${f(x + 4 + (w - 8) * k)} ${y + 3}L${f(x - over + (w + 2 * over) * k)} ${y + h - 2}`, mix(fill, '#000000', 0.2), 3)}</g>
      })}
      {Blob(x + w * (0.2 + rnd() * 0.5), y + h * 0.55, 30, h * 0.24, mix(fill, '#8a3d1c', 0.65))}
      {R(x - over, y + h - 3, w + 2 * over, 7, mix(fill, '#000000', 0.35))}
    </g>
  )

  /** Red dust that climbs up every wall in town. */
  const Dust = (x: number, w: number) => (
    <path opacity={0.55} fill={c('#b8492b')}
      d={`M${x} ${FLOOR}` + Array.from({ length: 9 }, (_, i) => `L${f(x + (w * i) / 8)} ${f(FLOOR - 7 - rnd() * 17)}`).join('') + `L${x + w} ${FLOOR}Z`} />
  )

  const Awning = (x: number, y: number, w: number, h: number, a: string, b: string, n = 8) => (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x0 = x + (w * i) / n, x1 = x + (w * (i + 1)) / n
        const o0 = x - 18 + ((w + 36) * i) / n, o1 = x - 18 + ((w + 36) * (i + 1)) / n
        return (
          <path key={i} fill={c(i % 2 ? b : a)}
            d={`M${f(x0)} ${y}L${f(x1)} ${y}L${f(o1)} ${y + h}Q${f((o0 + o1) / 2)} ${y + h + 20} ${f(o0)} ${y + h}Z`} />
        )
      })}
      <path d={`M${x - 18} ${y + h}h${w + 36}`} stroke={c('#17130f')} strokeOpacity={0.22} strokeWidth={5} />
    </g>
  )

  const Lamp = (x: number, y: number, r = 90) => (
    night > 0.2 ? (
      <g>
        <circle cx={x} cy={y} r={r * 1.5} fill="url(#lamp)" opacity={night} />
        <circle cx={x} cy={y} r={6} fill="#fff6d8" />
      </g>
    ) : <circle cx={x} cy={y} r={6} fill={c('#efe3c2')} />
  )

  const Mango = (x: number, h = 330, k = 1) => (
    <g>
      {P([[x - 15 * k, FLOOR], [x - 9 * k, FLOOR - h * 0.55], [x + 10 * k, FLOOR - h * 0.55], [x + 17 * k, FLOOR]], '#5b3a26')}
      {L(`M${x} ${FLOOR - h * 0.45}L${x - 50 * k} ${FLOOR - h * 0.7}M${x + 3} ${FLOOR - h * 0.4}L${x + 52 * k} ${FLOOR - h * 0.66}`, '#5b3a26', 9)}
      {Blob(x - 52 * k, FLOOR - h * 0.7, 82 * k, 62 * k, '#1f5a31')}
      {Blob(x + 56 * k, FLOOR - h * 0.67, 80 * k, 58 * k, '#1a4f2c')}
      {Blob(x, FLOOR - h * 0.86, 96 * k, 70 * k, '#2b7440')}
      {Blob(x - 26 * k, FLOOR - h * 0.93, 48 * k, 28 * k, '#3f8f50')}
      {[[-70, 0.62], [-20, 0.68], [34, 0.6], [80, 0.64], [8, 0.8], [-46, 0.82]].map(([dx, dy], i) => (
        <ellipse key={i} cx={x + dx * k} cy={FLOOR - h * dy} rx={5} ry={7.5} fill={c('#f0a020')} />
      ))}
    </g>
  )

  const Palm = (x: number, h = 330, lean = 20) => {
    const tx = x + lean, ty = FLOOR - h
    const leaf = (a: number, l: number, col: string) => {
      const r = (a * Math.PI) / 180
      const ex = tx + Math.cos(r) * l, ey = ty + Math.sin(r) * l + l * 0.3
      const mx = tx + Math.cos(r) * l * 0.5, my = ty + Math.sin(r) * l * 0.62 - 14
      return <path key={a} d={`M${tx} ${ty}Q${f(mx)} ${f(my - 12)} ${f(ex)} ${f(ey)}Q${f(mx)} ${f(my + 18)} ${tx} ${ty}Z`} fill={c(col)} />
    }
    return (
      <g>
        <path d={`M${x - 9} ${FLOOR}Q${x + lean * 0.2} ${FLOOR - h * 0.5} ${tx - 5} ${ty}L${tx + 6} ${ty}Q${x + lean * 0.2 + 16} ${FLOOR - h * 0.5} ${x + 11} ${FLOOR}Z`} fill={c('#7a5a3c')} />
        {[-165, -120, -60, -15].map((a) => leaf(a, 118, '#1c5530'))}
        {[-178, -142, -95, -38, -2].map((a) => leaf(a, 104, '#2f7d43'))}
        {Blob(tx - 7, ty + 10, 9, 9, '#c26a1e')}{Blob(tx + 9, ty + 12, 9, 9, '#a9551a')}
      </g>
    )
  }

  const Banana = (x: number, k = 1) => (
    <g transform={`translate(${x} ${FLOOR}) scale(${k})`}>
      <path d="M-9 0Q-5 -60 -4 -118L6 -118Q8 -60 11 0Z" fill={c('#7d9a4a')} />
      {[[-86, -150, -54, -196], [-60, -206, -16, -200], [30, -222, 14, -170], [78, -178, 46, -190], [94, -122, 58, -166]].map(([ex, ey, cx, cy], i) => (
        <path key={i} d={`M0 -114Q${cx} ${cy} ${ex} ${ey}Q${cx * 0.6 + 10} ${cy * 0.72} 0 -106Z`} fill={c(i % 2 ? '#3f9450' : '#2b7440')} />
      ))}
    </g>
  )

  type Pose = 'stand' | 'wave' | 'sit' | 'kick' | 'carry'
  const Person = (x: number, o: { shirt: string; legs: string; skin?: string; pose?: Pose; dress?: boolean; hat?: string; flip?: boolean; k?: number; y?: number; hair?: 'short' | 'bun' | 'braids' } ) => {
    const skin = c(o.skin ?? '#5a3420'), shirt = c(o.shirt), legs = c(o.legs), dark = c('#17110d')
    const pose = o.pose ?? 'stand', hair = o.hair ?? 'short'
    const limb = (d: string, st: string, w: number) => <path d={d} stroke={st} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    return (
      <g transform={`translate(${x} ${o.y ?? FLOOR + 14}) scale(${(o.flip ? -1 : 1) * (o.k ?? 1)} ${o.k ?? 1})`}>
        {pose === 'sit' ? <>
          {limb('M-4 -50L24 -48L26 -6', legs, 13)}{limb('M26 -4L36 -3', dark, 8)}
        </> : pose === 'kick' ? <>
          {limb('M-3 -56L-12 -30L-15 -4', skin, 9)}{limb('M3 -56L26 -40L46 -30', skin, 9)}
          {limb('M-15 -3L-6 -2M46 -30L54 -34', dark, 8)}
          <path d="M-13 -62L14 -62L24 -42L8 -38L0 -48L-8 -38L-18 -42Z" fill={legs} />
        </> : o.dress ? <>
          {limb('M-6 -20L-7 -4M7 -20L8 -4', skin, 8)}{limb('M-8 -3L0 -2M8 -3L16 -2', dark, 7)}
          <path d="M-12 -66L12 -66L22 -14Q0 -7 -22 -14Z" fill={legs} />
        </> : <>
          {limb('M-6 -56L-8 -5M7 -56L9 -5', legs, 12)}{limb('M-9 -3L0 -2M9 -3L18 -2', dark, 8)}
        </>}
        <path d="M-15 -96Q0 -104 15 -96L14 -54Q0 -49 -14 -54Z" fill={shirt} />
        {pose === 'wave' ? <>{limb('M-14 -90L-22 -66L-18 -48', skin, 8)}{limb('M14 -90L30 -104L34 -126', skin, 8)}</>
          : pose === 'carry' ? <>{limb('M-13 -90L-22 -112L-15 -134', skin, 8)}{limb('M13 -90L22 -112L15 -134', skin, 8)}</>
            : pose === 'sit' ? limb('M10 -88L20 -66L34 -62', skin, 8)
              : pose === 'kick' ? <>{limb('M-13 -90L-32 -78', skin, 8)}{limb('M13 -90L30 -98', skin, 8)}</>
                : <>{limb('M-14 -90L-20 -68L-17 -50', skin, 8)}{limb('M14 -90L20 -68L17 -50', skin, 8)}</>}
        {limb('M0 -98L0 -108', skin, 9)}
        <ellipse cx={0} cy={-119} rx={11.5} ry={13} fill={skin} />
        {hair === 'bun' && <><ellipse cx={-3} cy={-138} rx={8} ry={8} fill={dark} /><path d="M-12 -118Q-13 -135 1 -134Q12 -133 12 -122Q0 -130 -12 -118Z" fill={dark} /></>}
        {hair === 'braids' && <path d="M-13 -96Q-15 -134 0 -134Q14 -133 12 -120Q3 -128 -6 -124Q-8 -110 -7 -96Z" fill={dark} />}
        {hair === 'short' && <path d="M-12 -119Q-12 -134 1 -134Q13 -133 12 -122Q0 -129 -12 -119Z" fill={dark} />}
        {o.hat && <path d="M-13 -124Q-12 -139 0 -139Q12 -139 13 -125L24 -122L13 -121Z" fill={c(o.hat)} />}
      </g>
    )
  }

  const Crate = (x: number, y: number, w: number, h: number, fill = '#c08a4a') => (
    <g>
      {R(x, y, w, h, fill)}
      {R(x, y, w, 5, mix(fill, '#fff0c8', 0.3))}
      {L(`M${x + 5} ${y + h - 6}L${x + w - 5} ${y + 9}`, mix(fill, '#3a1f0c', 0.4), 4)}
      {R(x, y + h - 5, w, 5, mix(fill, '#3a1f0c', 0.4))}
    </g>
  )

  return { time, night, rnd, c, sign, P, R, Raw, C, L, Blob, Win, T, Tin, Dust, Awning, Lamp, Mango, Palm, Banana, Person, Crate, pane }
}

export type Brush = ReturnType<typeof brushes>
export type Scene = (b: Brush) => ReactNode
