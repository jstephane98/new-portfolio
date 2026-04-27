import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import SkillCluster from '../ui/SkillCluster'
import { profile } from '../../data/profile'
import { skillGroups } from '../../data/skills'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const TechSphere = lazy(() => import('../three/TechSphere'))

export default function About() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const show3D = !reducedMotion && !isMobile

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <SectionTitle
          eyebrow="À propos"
          title="Plus qu'un développeur. Un architecte de systèmes."
          description={profile.intro}
        />

        <div className="grid lg:grid-cols-2 gap-10 items-center mt-12">
          {/* Capabilities + skills */}
          <div className="space-y-8 order-2 lg:order-1">
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-3"
            >
              {profile.capabilities.map((cap, i) => (
                <motion.li
                  key={cap}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3 text-ink-muted"
                >
                  <span className="mt-1 grid place-items-center w-5 h-5 rounded-full
                    bg-brand-violet/20 border border-brand-violet/40">
                    <Check className="w-3 h-3 text-brand-violet-glow" />
                  </span>
                  <span>{cap}</span>
                </motion.li>
              ))}
            </motion.ul>

            <div className="grid sm:grid-cols-2 gap-4">
              {skillGroups.map((g, i) => (
                <SkillCluster key={g.title} group={g} index={i} />
              ))}
            </div>
          </div>

          {/* 3D Tech sphere */}
          <div className="order-1 lg:order-2">
            {show3D ? (
              <Suspense
                fallback={
                  <div className="aspect-square max-w-[420px] mx-auto rounded-full bg-grid-fade animate-pulse" />
                }
              >
                <TechSphere />
              </Suspense>
            ) : (
              <MobileTechCloud />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function MobileTechCloud() {
  const items = [
    { label: 'Laravel', color: '#ff2d20', size: 'lg' },
    { label: 'Vue', color: '#42b883', size: 'md' },
    { label: 'Angular', color: '#dd0031', size: 'md' },
    { label: 'React', color: '#61dafb', size: 'sm' },
    { label: 'PHP', color: '#777bb4', size: 'md' },
    { label: 'TypeScript', color: '#3178c6', size: 'sm' },
    { label: 'MySQL', color: '#00758f', size: 'sm' },
    { label: 'Tailwind', color: '#38bdf8', size: 'sm' },
    { label: 'Stripe', color: '#635bff', size: 'sm' },
    { label: 'Reverb', color: '#a855f7', size: 'md' },
  ]
  const sizeClass = { lg: 'text-base px-4 py-2', md: 'text-sm px-3 py-1.5', sm: 'text-xs px-2.5 py-1' }
  return (
    <div className="relative w-full aspect-square max-w-[360px] mx-auto rounded-full bg-grid-fade
      flex items-center justify-center p-8">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {items.map((it, i) => (
          <motion.span
            key={it.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            className={`font-mono font-medium rounded-full border bg-bg-surface/80 backdrop-blur ${sizeClass[it.size as 'lg' | 'md' | 'sm']}`}
            style={{
              color: it.color,
              borderColor: `${it.color}55`,
              boxShadow: `0 0 12px ${it.color}22`,
            }}
          >
            {it.label}
          </motion.span>
        ))}
      </div>
    </div>
  )
}
