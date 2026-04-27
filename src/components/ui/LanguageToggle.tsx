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
        'p-1',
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
              'relative rounded-full font-mono font-bold uppercase tracking-wider transition-colors',
              compact ? 'px-2.5 py-1 text-[11px] min-w-[34px]' : 'px-3 py-1 text-xs',
              active ? 'text-bg-base' : 'text-ink-dim hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId="langActive"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-violet to-brand-cyan shadow-[0_0_14px_-2px_rgba(168,85,247,0.7)]"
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
