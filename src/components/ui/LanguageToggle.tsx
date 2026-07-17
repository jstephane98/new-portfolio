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
      className="relative inline-flex items-center rounded-lg border border-white/15 p-0.5"
    >
      {langs.map((l) => {
        const active = lang === l.code
        return (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            className={cn(
              'relative rounded-[6px] font-mono font-medium transition-colors',
              compact ? 'px-2 py-1 text-[11px] min-w-[32px]' : 'px-2.5 py-1 text-xs',
              active ? 'text-bg-base' : 'text-ink-dim hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId="langActive"
                className="absolute inset-0 rounded-[6px] bg-accent"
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
