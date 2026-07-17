import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../i18n/context'
import LanguageToggle from './ui/LanguageToggle'
import { cn } from '../lib/cn'

const SECTION_IDS = ['home', 'about', 'projects', 'cv', 'contact']

export default function Navigation() {
  const { t } = useLanguage()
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

  // Active section + scrolled state via IntersectionObserver: no scroll listener,
  // so nothing runs on the scroll frame.
  useEffect(() => {
    // A callback only reports sections whose intersection CHANGED, so the winner has
    // to be picked against a running tally of every section rather than that batch.
    const ratios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          ratios.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0)
        })
        let best: string | null = null
        let bestRatio = 0
        SECTION_IDS.forEach((id) => {
          const r = ratios.get(id) ?? 0
          if (r > bestRatio) {
            bestRatio = r
            best = id
          }
        })
        if (best) setActive(best)
      },
      // Thin band just under the nav: whichever section owns the top of the screen wins.
      { rootMargin: '-80px 0px -75% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    // A 1px sentinel at the top tells us when the page has left its scroll origin.
    const sentinel = document.createElement('div')
    sentinel.style.cssText = 'position:absolute;top:0;height:24px;width:1px;pointer-events:none;'
    document.body.prepend(sentinel)
    const topObserver = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    )
    topObserver.observe(sentinel)

    return () => {
      observer.disconnect()
      topObserver.disconnect()
      sentinel.remove()
    }
  }, [])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-200',
        scrolled ? 'bg-bg-base/80 backdrop-blur-md border-b border-white/[0.07]' : 'bg-transparent',
      )}
    >
      <nav className="container mx-auto px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            goTo('home')
          }}
          className="font-mono text-sm font-medium text-ink shrink-0"
        >
          joel<span className="text-accent">.</span>kamo
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => goTo(l.id)}
                className={cn(
                  'relative px-3 py-1.5 text-sm rounded-lg transition-colors',
                  active === l.id ? 'text-ink' : 'text-ink-muted hover:text-ink',
                )}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="navActive"
                    className="absolute inset-0 rounded-lg bg-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 shrink-0">
          <div className="md:hidden">
            <LanguageToggle compact />
          </div>
          <div className="hidden md:block">
            <LanguageToggle />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden grid place-items-center w-10 h-10 rounded-lg
              border border-white/15 text-ink hover:bg-bg-elevated transition-colors"
            aria-label={t.nav.menuToggle}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-bg-base/95 backdrop-blur-md border-b border-white/[0.07]"
          >
            <ul className="container mx-auto px-6 py-4 space-y-1">
              {links.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => goTo(l.id)}
                    className={cn(
                      'block w-full text-left px-3 py-3 rounded-lg text-base transition-colors',
                      active === l.id
                        ? 'bg-white/[0.06] text-ink'
                        : 'text-ink-muted hover:text-ink hover:bg-white/[0.04]',
                    )}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
