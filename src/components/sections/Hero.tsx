import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, FileText, Mail, Github, Linkedin } from 'lucide-react'
import { profile } from '../../data/profile'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useLanguage } from '../../i18n/context'
import SocialLink from '../ui/SocialLink'
import XIcon from '../ui/icons/XIcon'
import MobileHeroFx from '../MobileHeroFx'

const HeroScene = lazy(() => import('../three/HeroScene'))

export default function Hero() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const show3D = !reducedMotion && !isMobile
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {show3D && (
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      )}

      {!show3D && <MobileHeroFx />}

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-bg-surface/80 backdrop-blur border border-brand-violet/30 mb-6"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-brand-cyan animate-ping" />
            <span className="relative w-2 h-2 rounded-full bg-brand-cyan" />
          </span>
          <span className="text-xs font-mono text-ink-muted">{t.hero.pill}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]"
        >
          <span className="block text-ink">{profile.firstName}</span>
          <span className="block text-gradient">{profile.lastName}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed"
        >
          <span className="text-ink font-medium">{t.hero.role}</span>
          {' — '}
          <span className="font-mono text-brand-violet-glow">Laravel</span>
          {' · '}
          <span className="font-mono text-brand-cyan-glow">Vue / Angular</span>
          {' · '}
          <span className="font-mono text-brand-amber">{t.hero.stack.realtime}</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4 text-base text-ink-dim max-w-xl mx-auto"
        >
          {t.hero.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#contact" className="btn-primary">
            <Mail className="w-4 h-4" />
            {t.hero.cta1}
          </a>
          <a
            href="#cv"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('cv')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-ghost"
          >
            <FileText className="w-4 h-4" />
            {t.hero.cta2}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex justify-center gap-3"
        >
          <SocialLink icon={Github} href={profile.social.github} label={t.hero.socialLabels.github} />
          <SocialLink icon={Linkedin} href={profile.social.linkedin} label={t.hero.socialLabels.linkedin} />
          <SocialLink icon={XIcon} href={profile.social.x} label={t.hero.socialLabels.x} />
          <SocialLink
            icon={Mail}
            href={`mailto:${profile.email}`}
            label={t.hero.socialLabels.email}
            external={false}
          />
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2
            flex-col items-center gap-2 text-ink-dim hover:text-brand-violet-glow transition-colors"
        >
          <span className="text-xs font-mono uppercase tracking-widest">{t.hero.scroll}</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  )
}
