import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import SectionTitle from '../ui/SectionTitle'
import SkillCluster from '../ui/SkillCluster'
import { skillGroups, techOrbit } from '../../data/skills'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useLanguage } from '../../i18n/context'

const TechSphere = lazy(() => import('../three/TechSphere'))

export default function About() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const show3D = !reducedMotion && !isMobile
  const { t } = useLanguage()

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle title={t.about.title} description={t.about.intro} />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <ul className="space-y-0">
              {t.about.capabilities.map((cap, i) => (
                <motion.li
                  key={cap}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline gap-4 py-2.5"
                >
                  <span className="font-mono text-xs text-accent shrink-0">{'//'}</span>
                  <span className="text-ink-muted">{cap}</span>
                </motion.li>
              ))}
            </ul>

            <div className="grid sm:grid-cols-2 gap-4">
              {skillGroups.slice(0, 4).map((g, i) => (
                <SkillCluster key={g.key} group={g} index={i} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            {show3D ? (
              <Suspense
                fallback={<div className="aspect-square max-w-[420px] mx-auto rounded-xl bg-bg-surface" />}
              >
                <TechSphere />
              </Suspense>
            ) : (
              <TechCloudFallback />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// Static stand-in for the WebGL sphere on mobile and under reduced motion.
function TechCloudFallback() {
  return (
    <div className="panel p-6 max-w-[420px] mx-auto">
      <div className="flex flex-wrap gap-1.5">
        {techOrbit.map((tech, i) => (
          <motion.span
            key={tech.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
            className="chip"
          >
            {tech.label}
          </motion.span>
        ))}
      </div>
    </div>
  )
}
