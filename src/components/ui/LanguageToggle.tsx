import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/context'
import type { Lang } from '../../i18n/translations'
import { cn } from '../../lib/cn'

const langs: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
]

export default function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.langSwitch}
      className={cn(
        'relative inline-flex items-center rounded-full glass border border-white/10',
        compact ? 'p-0.5' : 'p-1',
      )}
    >
      {langs.map((l) => {
        const active = lang === l.code
        return (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            className={cn(
              'relative px-2.5 rounded-full font-mono uppercase tracking-wider transition-colors',
              compact ? 'py-0.5 text-[10px]' : 'py-1 text-xs',
              active ? 'text-white' : 'text-ink-muted hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId="langActive"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-violet/40 to-brand-cyan/40 border border-brand-violet/40"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{l.label}</span>
          </button>
        )
      })}
    </div>
  )
}
