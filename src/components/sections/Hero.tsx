import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useLanguage } from '../../i18n/context'

const HeroVisual = lazy(() => import('../three/HeroVisual'))

// Below xl the container is narrower than the viewport, so a viewport-anchored visual
// would cross the copy. Under that width the type carries the hero alone, which also
// keeps three.js off the download path for laptops and phones.
const VISUAL_MIN_WIDTH = 1280

export default function Hero() {
  const tooNarrow = useIsMobile(VISUAL_MIN_WIDTH)
  const reducedMotion = useReducedMotion()
  const show3D = !reducedMotion && !tooNarrow
  const { t } = useLanguage()

  const enter = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        }

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center overflow-hidden pt-20 pb-12 lg:pt-24 lg:pb-16"
    >
      {/* Inside the container, not the section: the copy is container-relative, so the
          visual has to be too or the two drift apart as the viewport grows. */}
      <div className="container mx-auto px-6 relative">
        {show3D && (
          <Suspense fallback={null}>
            <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[46%] aspect-square opacity-60 pointer-events-none">
              <HeroVisual />
            </div>
          </Suspense>
        )}

        <div className="relative z-10 max-w-[46rem]">
          <motion.p {...enter(0)} className="font-mono text-xs md:text-sm text-ink-dim">
            {t.hero.byline}
          </motion.p>

          {/* max-w in ch sits on the h1 itself so it scales with the headline's own
              font-size. On the wrapper it would resolve against 16px and wrap to shreds. */}
          <motion.h1
            {...enter(0.08)}
            className="mt-6 max-w-[20ch] text-[2.5rem] sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-[-0.035em] leading-[0.95]"
          >
            <span className="text-ink">{t.hero.headline}</span>{' '}
            <span className="text-ink-dim">{t.hero.kicker}</span>
          </motion.h1>

          <motion.div {...enter(0.2)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary">
              {t.hero.cta1}
            </a>
            <a href="#cv" className="btn-ghost">
              {t.hero.cta2}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
