import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, FileText, Sparkles } from 'lucide-react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/context'
import LanguageToggle from './ui/LanguageToggle'
import { cn } from '../lib/cn'

export default function Navigation() {
  const { lang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  const links = useMemo(
    () => [
      { id: 'home', label: t.nav.home },
      { id: 'about', label: t.nav.about },
      { id: 'projects', label: t.nav.projects },
      { id: 'cv', label: t.nav.cv },
      { id: 'contact', label: t.nav.contact },
    ],
    [t],
  )

  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'cv', 'contact']
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 120 && rect.bottom >= 120) {
          current = id
          break
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-bg-base/70 backdrop-blur-xl border-b border-white/5' : 'bg-transparent',
      )}
    >
      <nav className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            goTo('home')
          }}
          className="flex items-center gap-2 group"
        >
          <span className="grid place-items-center w-9 h-9 rounded-xl
            bg-gradient-to-br from-brand-violet to-brand-cyan shadow-glow-violet
            group-hover:shadow-glow-cyan transition-shadow">
            <Sparkles className="w-4 h-4 text-bg-base" />
          </span>
          <span className="font-mono font-semibold text-ink hidden sm:block">
            joel<span className="text-brand-violet-glow">.</span>kamo
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 rounded-full glass px-2 py-1">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => goTo(l.id)}
                className={cn(
                  'relative px-3 py-1.5 text-sm rounded-full transition-colors',
                  active === l.id ? 'text-white' : 'text-ink-muted hover:text-ink',
                )}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="navActive"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-violet/30 to-brand-cyan/30 border border-brand-violet/30"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Always-visible language toggle (compact on mobile, full on desktop) */}
          <div className="md:hidden">
            <LanguageToggle compact />
          </div>
          <div className="hidden md:block">
            <LanguageToggle />
          </div>
          <a
            href={profile.resumeDownloadUrl[lang]}
            download={profile.resumeFileName[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-primary !py-2 !px-4 !text-sm"
          >
            <FileText className="w-4 h-4" />
            {t.nav.resumeBtn}
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden grid place-items-center w-10 h-10 rounded-lg
              bg-white/5 border border-white/10 text-ink hover:bg-brand-violet/10 transition-colors"
            aria-label={t.nav.menuToggle}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-bg-base/95 backdrop-blur-xl border-b border-white/5"
          >
            <ul className="container mx-auto px-6 py-4 space-y-1">
              {links.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => goTo(l.id)}
                    className={cn(
                      'block w-full text-left px-4 py-3 rounded-lg text-base transition-colors',
                      active === l.id
                        ? 'bg-brand-violet/15 text-white border border-brand-violet/30'
                        : 'text-ink-muted hover:text-ink hover:bg-white/5',
                    )}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={profile.resumeDownloadUrl[lang]}
                  download={profile.resumeFileName[lang]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                >
                  <FileText className="w-4 h-4" />
                  {t.nav.resumeBtn}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
