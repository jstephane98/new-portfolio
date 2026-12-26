import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { projects } from '../data/projects'
import { ui } from '../data/content'
import { useLang } from '../lang'
import { brushes, FLOOR, mix, shade } from './paint'
import { fillers, heroTall, heroWide, shops } from './shops'
import { measure, plan, type Plan, type View } from './layout'
import { Saloon } from './vehicles'
import { honk } from './horn'

/** The sun sets at about six, all year round. */
const SUNSET = 0.64
const clock = (time: number) => {
  const h = time < SUNSET ? 6.2 + (11.8 * time) / SUNSET : 18 + (4 * (time - SUNSET)) / (1 - SUNSET)
  return `${String(Math.floor(h)).padStart(2, '0')} h ${String(Math.floor(((h % 1) * 60) / 5) * 5).padStart(2, '0')}`
}
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const near = (v: number, a: number, b: number, c: number, d: number) =>
  v < a || v > d ? 0 : v < b ? (v - a) / (b - a) : v <= c ? 1 : 1 - (v - c) / (d - c)

function gradient(color: string, from = 0, to = 1) {
  const n = 14
  return `linear-gradient(90deg, ${Array.from({ length: n + 1 }, (_, i) => `${shade(color, from + ((to - from) * i) / n)} ${((i / n) * 100).toFixed(1)}%`).join(', ')})`
}

/** Hills behind the town, on a slower layer. Painted twice, by day and by night, and cross-faded. */
const Hills = memo(function Hills({ v, p, speed, base, amp, color, seed, time, houses }: { time: number; v: View; p: Plan; speed: number; base: number; amp: number; color: string; seed: number; houses?: boolean }) {
  const w = v.viewW + p.maxCam * speed
  const y = (x: number) => base - amp * (0.5 + 0.5 * Math.sin(x / 290 + seed)) - amp * 0.45 * Math.sin(x / 127 + seed * 2.3) - amp * 0.12 * Math.sin(x / 41)
  let d = `M0 900L0 ${y(0).toFixed(1)}`
  for (let x = 24; x <= w + 24; x += 24) d += `L${x} ${y(x).toFixed(1)}`
  const b = brushes(0, seed * 7)
  return (
    <svg width={w} height={900} viewBox={`0 0 ${w} 900`}>
      <path d={d + `L${w} 900Z`} fill={shade(color, time)} />
      {houses && Array.from({ length: Math.floor(w / 25) }, (_, i) => {
        const x = i * 25 + b.rnd() * 16, down = 14 + b.rnd() * 120, k = 0.7 + b.rnd() * 0.6, t = time, top = y(x) + down
        const wall = ['#e8c79a', '#d99a7a', '#a9c4bd', '#efe0bd', '#c98a5a'][Math.floor(b.rnd() * 5)]
        const lit = b.rnd() > 0.35 && t > 0.7
        return (
          <g key={i} transform={`translate(${x.toFixed(0)} ${top.toFixed(0)}) scale(${k.toFixed(2)})`}>
            <rect width={26} height={17} fill={shade(mix(wall, color, 0.38), t)} />
            <path d="M-3 0L4 -9L23 -9L30 0Z" fill={shade(mix(b.rnd() > 0.4 ? '#a5482c' : '#8b8d8b', color, 0.3), t)} />
            <rect x={8} y={5} width={7} height={7} fill={lit ? '#ffd27a' : shade('#3b4a48', t)} />
          </g>
        )
      })}
      {!houses && [0.2, 0.52, 0.86].map((k) => {
        const x = w * k, c = shade('#4b5560', time)
        return <g key={k} stroke={c} strokeWidth={4} fill="none"><path d={`M${x - 15} ${y(x) + 8}L${x} ${y(x) - 120}L${x + 15} ${y(x) + 8}M${x - 10} ${y(x) - 34}h20M${x - 6} ${y(x) - 72}h12`} /><circle cx={x} cy={y(x) - 122} r={4} fill="#e5342d" stroke="none" className="blink" /></g>
      })}
    </svg>
  )
})

const Chunk = ({ x, w, time, seed, draw }: { x: number; w: number; time: number; seed: number; draw: (b: ReturnType<typeof brushes>) => React.ReactNode }) => (
  <svg className="chunk" data-x={x} data-w={w} style={{ left: x }} width={w} height={900} viewBox={`0 0 ${w} 900`}>{draw(brushes(time, seed))}</svg>
)

const Scenery = memo(function Scenery({ v, p }: { v: View; p: Plan }) {
  // An object is seen when the camera is roughly half a screen before it
  const at = (x: number) => clamp((x - v.viewW * 0.6) / p.maxCam, 0, 1)
  const poles = [p.heroW - 60, ...p.stops.map((s) => s.x + s.w + p.gap * 0.5 + 34)]
  const wires = brushes(0, 5)
  return (
    <>
      {/* ground */}
      <div className="ground" style={{ top: FLOOR - 6, height: 60, width: p.width, background: gradient('#c8653c', 0, 1) }} />
      <div className="ground" style={{ top: 738, height: 12, width: p.width, background: gradient('#e2d6b8', 0, 1) }} />
      <div className="ground" style={{ top: 750, height: 160, width: p.width, background: gradient('#4a4748', 0, 1) }} />
      {/* wires run behind the shops, poles stand between them */}
      <svg className="wires" width={p.width} height={900} viewBox={`0 0 ${p.width} 900`}>
        {poles.slice(0, -1).map((x, i) => {
          const n = poles[i + 1], m = (x + n) / 2
          return [0, 1, 2, 3].map((k) => <path key={`${i}${k}`} d={`M${x - 26 + k * 17} ${212 + (k % 2) * 16}Q${m + wires.rnd() * 90 - 45} ${262 + k * 15 + wires.rnd() * 26} ${n - 26 + k * 17} ${212 + (k % 2) * 16}`} fill="none" stroke={shade('#2a2523', at(m))} strokeWidth={2.4} />)
        })}
      </svg>
      <Chunk key={`hero${v.compact}`} x={0} w={p.heroW} time={0.02} seed={3} draw={v.compact ? heroTall : heroWide} />
      {p.stops.map((s, i) => <Chunk key={s.id} x={s.x} w={s.w} time={at(s.center)} seed={11 + i * 7} draw={shops[s.id].draw} />)}
      {!v.compact && p.stops.slice(0, -2).map((s, i) => <Chunk key={'f' + s.id} x={s.x + s.w + 4} w={190} time={at(s.x + s.w)} seed={40 + i} draw={fillers[i % fillers.length]} />)}
      {poles.map((x, i) => {
        const b = brushes(at(x), 70 + i)
        return (
          <svg key={i} className="chunk" data-x={x - 160} data-w={320} style={{ left: x - 160 }} width={320} height={900} viewBox="-160 0 320 900">
            {b.R(-7, 190, 14, 536, '#6b4e38')}{b.R(-36, 208, 72, 9, '#4a3526')}{b.R(-30, 236, 60, 8, '#4a3526')}
            {b.R(9, 270, 24, 40, '#7d837f')}
            {i % 2 === 0 && <g>{b.L('M4 330Q44 306 62 330', '#4a3526', 5)}{b.Lamp(64, 338, 120)}</g>}
            {i % 4 === 1 && <g>{b.R(-34, 470, 68, 46, '#fff3d6')}{b.T('À LOUER', 0, 499, 14, 'Bungee', '#c3262a')}</g>}
          </svg>
        )
      })}
      {/* road */}
      {Array.from({ length: Math.floor(p.width / 150) }, (_, i) => {
        const x = i * 150 + 30
        return <i key={i} className="dash" style={{ left: x, background: shade('#e9dfc4', at(x)), transform: `skewX(-24deg) scaleX(${0.8 + ((i * 37) % 10) / 28})` }} />
      })}
      {p.bumps.map((u, i) => (
        <svg key={i} className="chunk" data-x={u.x - 90} data-w={180} style={{ left: u.x - 90 }} width={180} height={900} viewBox="-90 0 180 900">
          {u.h > 0
            ? <g><path d="M-52 900L-30 752Q-18 742 -4 752L6 900Z" fill={shade('#5d5957', at(u.x))} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-46 + 19 * (1 - k / 4) - k * 1.5} ${762 + k * 38}l25 0l-2 17l-28 0Z`} fill={shade('#f7b500', at(u.x))} />)}</g>
            : <g><ellipse cx={0} cy={838} rx={56} ry={13} fill={shade('#a5482c', at(u.x))} /><ellipse cx={4} cy={841} rx={42} ry={8} fill={shade('#7a3320', at(u.x))} /></g>}
        </svg>
      ))}
      {/* end of the line */}
      <Chunk x={p.endX} w={p.width - p.endX} time={1} seed={99} draw={(b) => {
        const m = v.compact ? 330 : Math.max(420, p.width - p.endX - v.viewW * 0.36)
        return <g>
          {b.Mango(m + 330, 360)}
          {b.R(m - 230, 330, 20, 372, '#c9582c')}{b.R(m + 210, 330, 20, 372, '#c9582c')}
          {b.Raw(m - 262, 262, 524, 112, '#17130f')}{b.Raw(m - 252, 272, 504, 92, b.sign('#f7b500'))}
          {b.T('TERMINUS', m, 344, 72, 'Bungee', '#17130f', undefined, { w: 440 })}
          {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={m - 246 + i * 41} cy={386} r={6.5} fill="#ffd27a" className={i % 2 ? 'blink' : 'blink late'} />)}
          {b.Person(m - 90, { shirt: '#c3262a', legs: '#2b3346', pose: 'wave' })}{b.Person(m - 20, { shirt: '#fff3d6', legs: '#12877f', dress: true, hair: 'bun' })}{b.Person(m + 90, { shirt: '#4a3fb5', legs: '#17130f', flip: true })}{b.Person(m + 140, { shirt: '#f7b500', legs: '#c3262a', k: 0.72, dress: true, hair: 'braids', flip: true })}
          {b.Lamp(m, 402, 150)}
        </g>
      }} />
    </>
  )
})

const Stars = memo(function Stars() {
  const b = brushes(0, 21)
  return <svg className="stars" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMin slice">{Array.from({ length: 90 }, (_, i) => <circle key={i} cx={b.rnd() * 1000} cy={b.rnd() * 330} r={0.6 + b.rnd() * 1.3} fill="#fff6d8" className={i % 5 === 0 ? 'blink late' : undefined} />)}</svg>
})
const Clouds = memo(function Clouds() {
  const b = brushes(0.3, 8)
  return <svg viewBox="0 0 3000 400" width={3000} height={400}>{[[260, 110, 1], [900, 190, 0.7], [1420, 90, 1.15], [2050, 170, 0.85], [2660, 100, 1]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`} fill="#fff8e6">{b.Blob(0, 0, 90, 24, '#ffffff')}{b.Blob(-30, -18, 46, 26, '#ffffff')}{b.Blob(34, -22, 54, 32, '#ffffff')}</g>)}</svg>
})

const Taxi = memo(() => <svg width={340} height={160} viewBox="0 -152 340 160" overflow="visible"><g className="beam"><path d="M328 -60L900 -120L900 26L328 -50Z" fill="url(#beam)" /></g><defs><linearGradient id="beam"><stop offset="0" stopColor="#ffeeb0" stopOpacity=".62" /><stop offset="1" stopColor="#ffeeb0" stopOpacity="0" /></linearGradient></defs><Saloon c={(h) => h} color="#f7b500" taxi /></svg>)

export function Street({ onOpen, paused }: { onOpen: (i: number) => void; paused: boolean }) {
  const { t } = useLang()
  const [size, setSize] = useState(() => ({ vw: document.documentElement.clientWidth, vh: window.innerHeight }))
  const [calm, setCalm] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [stop, setStop] = useState(0)
  const v = useMemo(() => measure(size.vw, size.vh), [size])
  const p = useMemo(() => plan(v), [v])
  const root = useRef<HTMLElement>(null)
  const el = useRef<Record<string, HTMLElement | null>>({})
  const set = (k: string) => (n: HTMLElement | null) => { el.current[k] = n }
  const live = useRef({ cam: 0, last: -1, frame: 0, kick: 0, stop: 0 })
  const ride = calm ? 0 : p.maxCam * v.s * (v.compact ? 1.15 : 0.92)
  const last = projects.length + 1

  useEffect(() => {
    const onResize = () => setSize((s) => {
      const vw = document.documentElement.clientWidth, vh = window.innerHeight
      // Phones resize the window when the address bar slides away: ignore that
      return vw === s.vw && Math.abs(vh - s.vh) < 130 ? s : { vw, vh }
    })
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const onCalm = () => setCalm(mq.matches)
    addEventListener('resize', onResize); mq.addEventListener('change', onCalm)
    return () => { removeEventListener('resize', onResize); mq.removeEventListener('change', onCalm) }
  }, [])

  const paint = useCallback((cam: number) => {
    const e = el.current, l = live.current, time = p.maxCam ? cam / p.maxCam : 0
    const tx = v.compact ? v.viewW * 0.5 - 200 : v.viewW * 0.075
    const move = (k: string, x: number) => { if (e[k]) e[k]!.style.transform = `scale(${v.s}) translate3d(${-x}px,0,0)` }
    move('world', cam); move('far', cam * 0.1); move('near', cam * 0.3)
    if (e.clouds) e.clouds.style.transform = `translate3d(${-cam * 0.04}px,0,0)`
    // the four skies
    const op = (k: string, o: number) => { if (e[k]) e[k]!.style.opacity = o.toFixed(3) }
    op('day', near(time, 0.03, 0.2, 0.5, 0.66)); op('dusk', near(time, 0.5, 0.63, 0.7, 0.84)); op('night', clamp((time - 0.68) / 0.16, 0, 1))
    const hills = clamp((time - 0.56) / 0.26, 0, 1)
    op('farNight', hills); op('nearNight', hills)
    op('sun', 1 - clamp((time - 0.68) / 0.06, 0, 1)); op('moon', clamp((time - 0.7) / 0.08, 0, 1))
    op('clouds', 1 - clamp((time - 0.6) / 0.15, 0, 1) * 0.85)
    const sun = clamp(time / 0.72, 0, 1)
    if (e.sun) e.sun.style.transform = `translate3d(${(0.06 + sun * 0.84) * v.vw}px, ${(0.42 - Math.sin(sun * Math.PI) * 0.33 + Math.max(0, sun - 0.85) * 1.2) * v.vh}px,0)`
    if (e.moon) { const m = clamp((time - 0.7) / 0.3, 0, 1); e.moon.style.transform = `translate3d(${(0.93 - m * 0.13) * v.vw}px, ${(0.46 - m * 0.33) * v.vh}px,0)` }
    // the taxi follows the profile of the road, wheel by wheel
    const road = (x: number) => p.bumps.reduce((h, u) => h + u.h * Math.exp(-(((x - u.x) / u.r) ** 2)), 0)
    const rear = road(cam + tx + 68), front = road(cam + tx + 258)
    const angle = (-Math.atan2(front - rear, 190) * 180) / Math.PI
    const dark = clamp((time - 0.6) / 0.2, 0, 1)
    if (e.taxi) {
      e.taxi.style.transform = `translate3d(${tx * v.s}px, ${-(rear + front) * 0.5 * v.s}px,0) scale(${v.s}) rotate(${angle.toFixed(2)}deg)`
      e.taxi.style.setProperty('--spin', `${((cam / 28) * 180) / Math.PI}deg`)
      e.taxi.style.setProperty('--beam', dark.toFixed(2))
      e.taxi.style.setProperty('--dim', (1 - dark * 0.3).toFixed(2))
    }
    if (e.clock) e.clock.textContent = clock(time)
    // keep only what is close to the screen
    if (Math.abs(cam - l.last) > 60 || l.last < 0) {
      l.last = cam
      e.world?.querySelectorAll<SVGElement>('.chunk').forEach((n) => {
        const x = Number(n.dataset.x), w = Number(n.dataset.w)
        n.style.visibility = x + w > cam - 500 && x < cam + v.viewW + 500 ? 'visible' : 'hidden'
      })
    }
    let best = 0
    p.cams.forEach((c, i) => { if (Math.abs(c - cam) < Math.abs(p.cams[best] - cam)) best = i })
    if (best !== l.stop) { l.stop = best; setStop(best) }
  }, [p, v])

  useLayoutEffect(() => {
    const l = live.current
    l.last = -1
    if (calm) { l.cam = p.cams[l.stop]; paint(l.cam); return }
    const target = () => {
      const top = root.current!.getBoundingClientRect().top
      return clamp(-top / Math.max(1, ride), 0, 1) * p.maxCam
    }
    let before = 0
    // Same glide on a 60 Hz phone and on a 144 Hz screen
    const tick = (now: number) => {
      const dt = before ? Math.min(64, now - before) : 16
      before = now
      const goal = target(), gap = goal - l.cam
      l.cam = Math.abs(gap) < 0.4 ? goal : l.cam + gap * (1 - Math.exp(-dt / 115))
      paint(l.cam)
      l.frame = l.cam === goal ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => { if (!l.frame) { before = 0; l.frame = requestAnimationFrame(tick) } }
    l.cam = target(); paint(l.cam)
    addEventListener('scroll', wake, { passive: true })
    return () => { removeEventListener('scroll', wake); cancelAnimationFrame(l.frame); l.frame = 0 }
  }, [p, ride, calm, paint])

  const go = useCallback((i: number) => {
    const k = clamp(i, 0, last)
    if (calm) { live.current.cam = p.cams[k]; live.current.last = -1; paint(p.cams[k]); return }
    const top = root.current!.getBoundingClientRect().top + scrollY
    scrollTo({ top: top + (p.cams[k] / p.maxCam) * ride, behavior: 'smooth' })
  }, [calm, last, p, paint, ride])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (paused || e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return
      if ((e.target as HTMLElement).closest('input, textarea, select')) return
      const r = root.current!.getBoundingClientRect()
      if (r.bottom < innerHeight * 0.6) return
      e.preventDefault(); go(live.current.stop + (e.key === 'ArrowRight' ? 1 : -1))
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [go, paused])

  const project = projects[stop - 1]
  return (
    <section ref={root} id="rue" className="ride" style={{ height: calm ? size.vh : ride + size.vh }} aria-label={t(ui.route)}>
      <h1 className="sr">{t(ui.h1)}</h1>
      <div className={`stage${v.compact ? ' compact' : ''}`} style={{ height: size.vh, '--lift': `${v.lift}px` } as React.CSSProperties}>
        <div aria-hidden="true">
          <svg width="0" height="0" className="defs"><defs><radialGradient id="lamp"><stop offset="0" stopColor="#ffe0a0" stopOpacity=".62" /><stop offset=".45" stopColor="#ffcb70" stopOpacity=".2" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient></defs></svg>
          <div className="sky dawn" />
          <div className="sky day" ref={set('day')} />
          <div className="sky dusk" ref={set('dusk')} />
          <div className="sky night" ref={set('night')}><Stars /></div>
          <div className="sun" ref={set('sun')} />
          <div className="moon" ref={set('moon')} />
          <div className="clouds" ref={set('clouds')}><Clouds /></div>
          <div className="layer" ref={set('far')}><Hills v={v} p={p} time={0.3} speed={0.1} base={520} amp={150} color="#7fa39a" seed={1} /><div className="after" ref={set('farNight')}><Hills v={v} p={p} time={1} speed={0.1} base={520} amp={150} color="#5f7f8f" seed={1} /></div></div>
          <div className="layer" ref={set('near')}><Hills v={v} p={p} time={0.3} speed={0.3} base={600} amp={95} color="#4f8259" seed={2} houses /><div className="after" ref={set('nearNight')}><Hills v={v} p={p} time={1} speed={0.3} base={600} amp={95} color="#4f8259" seed={2} houses /></div></div>
          <div className="layer" ref={set('world')}><Scenery v={v} p={p} /></div>
        </div>

        <div className="taxi" ref={set('taxi')} style={{ bottom: 54 * v.s + v.lift }}>
          <button type="button" aria-label={t(ui.horn)} onClick={(e) => { honk(); const n = e.currentTarget; n.classList.remove('hop'); void n.offsetWidth; n.classList.add('hop') }}><Taxi /></button>
        </div>

        {stop === 0 && (
          <div className="intro">
            <p className="lead">{t(ui.introLead)}</p>
            <p>{t(ui.introText)}</p>
            <p className="go"><button type="button" className="btn" onClick={() => go(1)}>{t(ui.start)}</button><span>{calm ? '' : t(ui.startHint)}</span></p>
          </div>
        )}
        {project && (
          <article key={project.id} className="plate" style={{ '--bg': project.paint[0], '--ink': project.paint[1], '--hot': project.paint[2] } as React.CSSProperties}>
            <p className="kind">{t(project.kind)}<span>{project.year}</span></p>
            <h2 style={{ fontFamily: `'${project.font}'` }}>{project.name}</h2>
            <p className="what">{t(project.what)}</p>
            <button type="button" className="btn" onClick={() => onOpen(stop - 1)}>{t(ui.enter)}<span className="sr"> : {project.name}</span></button>
          </article>
        )}
        {stop === last && (
          <article className="plate" style={{ '--bg': '#f7b500', '--ink': '#17130f', '--hot': '#17130f' } as React.CSSProperties}>
            <h2 style={{ fontFamily: "'Bungee'" }}>{t(ui.endName)}</h2>
            <p className="what">{t(ui.endText)}</p>
            <a className="btn" href="#contact">{t(ui.endCta)}</a>
          </article>
        )}

        <nav className="route" aria-label={t(ui.route)}>
          <span className="clock" ref={set('clock')} aria-hidden="true">06 h 10</span>
          <button type="button" className="arrow" disabled={stop === 0} onClick={() => go(stop - 1)} aria-label={t(ui.prev)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" /></svg></button>
          <ol>
            {projects.map((q, i) => (
              <li key={q.id}><button type="button" className={i + 1 < stop ? 'done' : undefined} aria-current={i + 1 === stop ? 'step' : undefined} onClick={() => go(i + 1)} aria-label={q.name}><span>{q.name}</span></button></li>
            ))}
          </ol>
          <span className="count" aria-hidden="true">{clamp(stop, 0, projects.length)} / {projects.length}</span>
          <button type="button" className="arrow" disabled={stop === last} onClick={() => go(stop + 1)} aria-label={t(ui.next)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></button>
        </nav>
      </div>
    </section>
  )
}
