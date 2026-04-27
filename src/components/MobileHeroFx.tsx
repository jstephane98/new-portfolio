import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/context'

type Panel = {
  file: string
  lang: string
  accent: string
  code: string
  position: 'tl' | 'br' | 'bk'
  depth: number
}

const panels: Panel[] = [
  {
    file: 'pay.php',
    lang: 'php',
    accent: '#a855f7',
    depth: 1.4,
    position: 'tl',
    code: `<span class="t-c">// Stripe</span>
<span class="t-k">return</span> <span class="t-cl">Stripe</span>::<span class="t-f">charge</span>([
  <span class="t-s">'amount'</span> =&gt; <span class="t-v">$amt</span>,
  <span class="t-s">'currency'</span> =&gt; <span class="t-st">'eur'</span>,
]);`,
  },
  {
    file: 'live.ts',
    lang: 'ts',
    accent: '#fbbf24',
    depth: 1.0,
    position: 'br',
    code: `<span class="t-cl">Echo</span>.<span class="t-f">private</span>(<span class="t-st">'orders'</span>)
  .<span class="t-f">listen</span>(<span class="t-st">'Paid'</span>, (e) =&gt; {
    <span class="t-f">notify</span>(e)<span class="t-cur">▍</span>
  })`,
  },
  {
    file: 'tx.sql',
    lang: 'sql',
    accent: '#22d3ee',
    depth: 0.6,
    position: 'bk',
    code: `<span class="t-k">SELECT</span> u.id, <span class="t-f">COUNT</span>(*)
<span class="t-k">FROM</span> users u
<span class="t-k">JOIN</span> tx t <span class="t-k">ON</span> t.user_id = u.id;`,
  },
]

const glyphs = ['{}', '=>', '<>', '$', '()', ';', '/*', '++']

export default function MobileHeroFx() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      el.style.setProperty('--mx', currentX.toFixed(3))
      el.style.setProperty('--my', currentY.toFixed(3))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return
      const t = e.touches[0]
      targetX = (t.clientX / window.innerWidth - 0.5) * 2
      targetY = (t.clientY / window.innerHeight - 0.5) * 2
    }

    const onTouchEnd = () => {
      targetX = 0
      targetY = 0
    }

    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      const gx = Math.max(-1, Math.min(1, e.gamma / 25))
      const gy = Math.max(-1, Math.min(1, (e.beta - 30) / 25))
      targetX = gx
      targetY = gy
    }

    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('deviceorientation', onOrient, { passive: true })

    return () => {
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('deviceorientation', onOrient)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="mobile-hero-fx">
      {/* Code panels */}
      {panels.map((p) => (
        <div
          key={p.file}
          className={`mobile-panel-wrap mp-${p.position}`}
          style={{
            ['--accent' as never]: p.accent,
            ['--accent-soft' as never]: `${p.accent}33`,
            ['--accent-glow' as never]: `${p.accent}66`,
            ['--depth' as never]: p.depth,
          }}
        >
          <div className="mobile-panel-float">
            <div className="mobile-panel">
              <div className="mp-header">
                <span className="mp-dots">
                  <span style={{ background: '#fb7185' }} />
                  <span style={{ background: '#fbbf24' }} />
                  <span style={{ background: '#34d399' }} />
                </span>
                <span className="mp-file">{p.file}</span>
                <span className="mp-lang">{p.lang}</span>
              </div>
              <pre dangerouslySetInnerHTML={{ __html: p.code }} />
            </div>
          </div>
        </div>
      ))}

      {/* Floating code glyphs */}
      {glyphs.map((g, i) => (
        <span key={i} className={`mobile-glyph mg-${i}`}>
          {g}
        </span>
      ))}

      {/* Tap hint */}
      <div className="mobile-hero-hint">
        <span>👆</span> {t.mobileHint}
      </div>
    </div>
  )
}
